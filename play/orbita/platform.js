'use strict';
const gameVK=(()=>{
 const api=window.vkBridge, args=new URLSearchParams(location.search);
 const id='orbita161', key=id+'_'+['vk_app_id','vk_user_id','ok_user_id'].map(k=>(args.get(k)||'').replace(/\D/g,'').slice(0,22)).join('_');
 let ready=false,ads=false,cloud=false,hidden=false,blocking=false,local=false,state=null,pending=false,writing=false,timer,paused=()=>{};
 function call(method,params={},delay=3500){
  let tid;
  return Promise.race([Promise.resolve().then(()=>api.send(method,params)),new Promise((_,fail)=>tid=setTimeout(()=>fail(Error('timeout')),delay))]).finally(()=>clearTimeout(tid))
 }
 function decode(value){
  if(!value)return null;
  try{
   const record=JSON.parse(value);
   if(!Number.isSafeInteger(record?.saved)||record.saved<0||record.saved>Date.now()+86400000||typeof record.value!=='string')return null;
   const obj=JSON.parse(record.value);
   if(!obj||typeof obj!=='object'||Array.isArray(obj)||Object.hasOwn(obj,'__proto__'))return null;
   if(id==='slovo34'&&(!Number.isInteger(obj.n)||obj.n<0||!Number.isSafeInteger(obj.coins)||obj.coins<0))return null;
   if(id==='orbita161'&&obj.v!==2)return null;
   return record
  }catch{return null}
 }
 function cache(){try{if(state)localStorage.setItem(key,JSON.stringify(state));local=true}catch{local=false}}
 async function flush(){
  if(!cloud||!pending||writing||!state)return;
  clearTimeout(timer);writing=true;pending=false;
  try{
   const value=JSON.stringify(state);
   if(new Blob([value]).size>4096){cloud=false;return}
   if((await call('VKWebAppStorageSet',{key:id,value}))?.result!==true)throw Error('save')
  }catch{pending=true;timer=setTimeout(flush,15000);return}
  finally{writing=false}
  if(pending)flush()
 }
 function save(value,urgent=false){
  if(state?.value===value){if(urgent)flush();return}
  state={value,saved:Date.now()};cache();pending=true;
  if(urgent||document.hidden)flush();else {clearTimeout(timer);timer=setTimeout(flush,1800)}
 }
 function sync(){paused(hidden||document.hidden);flush()}
 addEventListener('pagehide',flush);addEventListener('online',flush);document.addEventListener('visibilitychange',sync);
 async function boot(){
  try{state=decode(localStorage.getItem(key));if(!state){localStorage.setItem(key,'');localStorage.removeItem(key)}local=true}catch{}
  if(!api?.isEmbedded?.())return;
  try{
   api.subscribe(({detail})=>{
    if(detail?.type==='VKWebAppViewHide'||detail?.type==='VKWebAppViewRestore'){hidden=detail.type==='VKWebAppViewHide';sync()}
   });
   ready=(await call('VKWebAppInit'))?.result===true;if(!ready)return;
   const check=Promise.all(['VKWebAppCheckNativeAds','VKWebAppShowNativeAds'].map(m=>Promise.resolve().then(()=>api.supportsAsync(m)))).then(x=>ads=x.every(Boolean)).catch(()=>{});
   await Promise.all([Promise.race([check,new Promise(r=>setTimeout(r,1500))]),(async()=>{
    const res=await call('VKWebAppStorageGet',{keys:[id]});
    const raw=res.keys.find(k=>k.key===id)?.value;
    const remote=decode(raw);
    if(raw&&!remote)return;
    cloud=true;
    if(remote&&(!state||remote.saved>=state.saved)){state=remote;cache()}
    else if(state){pending=true;flush()}
   })()])
  }catch{}
 }
 const started=boot(),last=['none','none'];
 async function show(video,opened=()=>{}){
  if(!ads||blocking||hidden||document.hidden)return false;
  blocking=true;last[+video]='requested';flush();
  try{
   const params={ad_format:video?'reward':'interstitial'};
   if((await call('VKWebAppCheckNativeAds',params,video?3500:1500))?.result!==true||hidden||document.hidden)return false;
   opened();
   const ok=(await call('VKWebAppShowNativeAds',params,180000))?.result===true;
   if(ok)last[+video]=video?'rewarded':'closed';
   return ok
  }catch{return false}
  finally{if(last[+video]==='requested')last[+video]='failed';blocking=false}
 }
 return {started,save,flush,show,last,lang:args.get('vk_language')==='en'?'en':'ru',onPause(fn){paused=fn;sync()},get data(){return state?.value},get paused(){return hidden||document.hidden},get ready(){return ready},get ads(){return ads},get writable(){return cloud||local}}
})();
const adGate={
 winsLeft:1,nextAd:0,
 win(){this.winsLeft=Math.max(0,this.winsLeft-1);return this.winsLeft===0},
 ready(){return !this.winsLeft&&Date.now()>=this.nextAd&&!document.hidden},
 cooldown(){this.nextAd=Date.now()+30000}
};
const PG=(()=>{
 let playing=false;
 async function ad(video,grant){
  if(playing||!gameVK.ads||PG.blocked||(!video&&!adGate.ready()))return false;
  PG.mute?.();
  const ok=await gameVK.show(video,()=>{adGate.cooldown();if(!video)adGate.winsLeft=3});
  if(ok&&video)grant();
  return ok
 }
 return {
  lang:gameVK.lang,get online(){return gameVK.ready},audio:true,ranking:false,
  status(){return {ready:gameVK.ready,loaded:gameVK.writable,interstitial:gameVK.ads,lastAd:gameVK.last}},
  async init(){await gameVK.started;gameVK.onPause(v=>{if(v){PG.mute?.();PG.onPause?.()}})},
  get:k=>k==='orbita-v2'?gameVK.data:null,
  set(k,v,urgent){if(k==='orbita-v2')gameVK.save(v,urgent)},
  get blocked(){return gameVK.paused},get canReward(){return gameVK.ads},
  ready(){},play(run){playing=run},score(){},top:async()=>[],
  ad:()=>ad(false),rewarded:(placement,grant)=>ad(true,grant)
 }
})();
