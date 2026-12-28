'use strict';
const gardenVK=(()=>{
 const api=window.vkBridge, args=new URLSearchParams(location.search), id='garden_v1';
 const local=id+['vk_app_id','vk_user_id','ok_user_id'].map(k=>'_'+(args.get(k)||'').replace(/\D/g,'').slice(0,22)).join('');
 let cloud=false, available=false, pending=false, writing=false, ready=false, data='', retry;
 function call(name,params={},timeout=3500){
  let tid;
  return Promise.race([Promise.resolve().then(()=>api.send(name,params)),new Promise((_,fail)=>tid=setTimeout(()=>fail(new Error('timeout')),timeout))]).finally(()=>clearTimeout(tid))
 }
 function decode(value){
  if(!value)return null;
  try{
   const r=JSON.parse(value);
   if(!Number.isSafeInteger(r.time)||!Number.isInteger(r.level)||r.level<1||r.level>500||!Array.isArray(r.owned)||!r.owned.length||r.owned.some(k=>!Number.isInteger(k)||k<0||k>8)||!(r.skin===-1||r.owned.includes(r.skin)))return null;
   if(!/^[0-3]{500}$/.test(r.stars)||typeof r.tiles!=="string"||r.tiles.length>1600)return null;
   const best={};for(let i=0;i<500;i++)if(+r.stars[i])best[i+1]=+r.stars[i];
   const binary=atob(r.tiles);
   if(binary.length%10)return null;
   const board=Array.from({length:binary.length/5},(_,i)=>{
    const [id,u,v,z,face]=Array.from(binary.slice(5*i,5*i+5),c=>c.charCodeAt(0)),x=(u-64)/2,y=(v-64)/2;
    if(![id,x,y,z,face].every(Number.isFinite)||!Number.isInteger(face)||face<0||face>15)throw Error('tile')
    return {id,x,y,z,face}
   });
   for(let k of ['aid','extra','shield'])if(!Number.isSafeInteger(r[k]??0))return null;
   return {time:r.time,level:r.level,best,board,owned:r.owned,skin:r.skin,aid:r.aid||0,extra:r.extra||0,shield:r.shield||0,mute:!!r.mute,learned:!!r.learned}
  }catch{return null}
 }
 async function flush(){
  if(!cloud||!pending||writing)return;
  clearTimeout(retry);writing=true;pending=false;
  try{
   const r=await call('VKWebAppStorageSet',{key:id,value:data});
   if(r?.result!==true)throw new Error('Failed');
  }catch{pending=true;writing=false;retry=setTimeout(flush,15000);return}
  writing=false;if(pending)flush()
 }
 function persist(s){
  if(!ready)return;
  const {best,board,...rest}=s;
  data=JSON.stringify({...rest,time:Date.now(),stars:Array.from({length:500},(_,i)=>best[i+1]||0).join(''),tiles:btoa((board||[]).map(t=>String.fromCharCode(t.id,t.x*2+64,t.y*2+64,t.z,t.face)).join(""))});
  try{localStorage.setItem(local,data)}catch{}
  pending=true;clearTimeout(retry);retry=setTimeout(flush,250)
 }
 async function boot(){
  let current;
  try{current=decode(localStorage.getItem(local))}catch{}
  if(api?.isEmbedded()){
   api.subscribe(({detail})=>{
    if(['VKWebAppViewHide','VKWebAppViewRestore'].includes(detail?.type)){gpPaused=detail.type==='VKWebAppViewHide';refreshPlay();flush()}
   });
   try{
    if((await call('VKWebAppInit'))?.result===true){
     Promise.all(['VKWebAppCheckNativeAds','VKWebAppShowNativeAds'].map(k=>api.supportsAsync(k))).then(v=>{
      available=v.every(Boolean);if(ready){if(screenId==='shop')shop();if(screenId==='home')home()}
     }).catch(()=>{});
     const res=await call('VKWebAppStorageGet',{keys:[id]});
     const raw=res.keys.find(k=>k.key===id)?.value,remote=decode(raw);
     if(!raw||remote)cloud=true;
     if(remote&&(!current||remote.time>=current.time))current=remote
    }
   }catch{}
  }
  if(current)Object.assign(save,current);
  ready=true;
  start(save.level,true);home();refreshPlay()
 }
 async function show(ad_format){
  if(!available||gpPaused||document.hidden)return false;
  try{
   const args={ad_format};
   if((await call('VKWebAppCheckNativeAds',args))?.result!==true||gpPaused||document.hidden)return false;
   return (await call('VKWebAppShowNativeAds',args,120000))?.result===true
  }catch{return false}
 }
 addEventListener('pagehide',flush);addEventListener('online',flush);document.addEventListener('visibilitychange',flush);
 return {boot,persist,show,get available(){return available},get cloud(){return cloud}}
})();
