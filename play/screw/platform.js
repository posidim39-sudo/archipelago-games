'use strict';
const screwVK=(()=>{
 const api=window.vkBridge, args=new URLSearchParams(location.search);
 const id='screws311', local=id+'_'+['vk_app_id','vk_user_id','ok_user_id'].map(k=>(args.get(k)||'').replace(/\D/g,'').slice(0,22)).join('_');
 const keyMap={'arch-bolts-01':'normal','arch-bolts-race-03':'race','arch-bolts-ad-session':'ads'};
 let data={},cloud=false,hasLocal=false,writing=false,pending=false,ready=false,hidden=false,available=false;
 function call(name,params={},timeout=3500){
  let tid;
  return Promise.race([Promise.resolve().then(()=>api.send(name,params)),new Promise((_,fail)=>tid=setTimeout(()=>fail(new Error('timeout')),timeout))]).finally(()=>clearTimeout(tid))
 }
 function decode(value){
  if(!value)return {};
  let input;
  try{input=JSON.parse(value)}catch{return null}
  if(!input||typeof input!=='object'||Array.isArray(input))return null;
  const out={};
  for(const name of Object.values(keyMap)){
   const r=input[name];if(!r)continue;
   if(!Number.isSafeInteger(r.saved)||r.saved<0||r.saved>Date.now()+86400000)return null;
   if(name==='ads'){
    if(!Number.isInteger(r.due)||r.due<0||r.due>3)return null;
    out.ads={due:r.due,saved:r.saved};continue
   }
   if(!Array.isArray(r.done)||r.done.length>100||!r.done.every(i=>Number.isInteger(i)&&i>=0&&i<100)||!Number.isInteger(r.n)||r.n<0||r.n>100000100||!Number.isSafeInteger(r.coins)||r.coins<0)return null;
   let clean={saved:r.saved,done:[...new Set(r.done)],n:r.n,coins:r.coins};
   for(const k of ['en','sound','vibe','v2','v3','record'])if(typeof r[k]==='boolean')clean[k]=r[k];
   if(name==='race')for(const k of ['begin','finish','best'])if(Number.isFinite(r[k])&&r[k]>=0)clean[k]=r[k];
   if(name==='normal'){if(r.v4&&typeof r.v4==='object'&&!Array.isArray(r.v4))clean.v4=r.v4;
 if(Number.isSafeInteger(r.infinite)&&r.infinite>=0)clean.infinite=r.infinite}
 out[name]=clean
  }
  return out
 }
 function cache(){try{localStorage.setItem(local,JSON.stringify(data));hasLocal=true}catch{hasLocal=false}}
 let retry;
 async function flush(){
  if(!cloud||!pending||writing)return;
  clearTimeout(retry);writing=true;pending=false;
  try{
   const r=await call('VKWebAppStorageSet',{key:id,value:JSON.stringify(data)});
   if(r?.result!==true)throw new Error('Failed');
  }catch{pending=true;writing=false;retry=setTimeout(flush,15000);return}
  writing=false;if(pending)flush()
 }
 function save(k,value){
  let name=keyMap[k];if(!name)return;
  data[name]={...value,saved:Date.now()};
  cache();pending=true;flush()
 }
 async function advertising(){
  try{
   if(typeof api.supportsAsync!=='function')return;
   if(!await api.supportsAsync('VKWebAppCheckNativeAds')||!await api.supportsAsync('VKWebAppShowNativeAds'))return;
   available=true;window.dispatchEvent(new Event('screwadready'))
  }catch{}
 }
 function pause(){
  window.dispatchEvent(new Event('screwpause'));flush()
 }
 addEventListener('pagehide',flush);addEventListener('online',flush);document.addEventListener('visibilitychange',pause);
 async function boot(){
  try{data=decode(localStorage.getItem(local))||{};cache()}catch{}
  if(api?.isEmbedded()){
   api.subscribe(({detail})=>{
    if(detail?.type==='VKWebAppViewHide'||detail?.type==='VKWebAppViewRestore'){hidden=detail.type==='VKWebAppViewHide';pause()}
   });
   try{
    ready=(await call('VKWebAppInit'))?.result===true;
    if(ready){
     advertising();
     const res=await call('VKWebAppStorageGet',{keys:[id]});
     const stored=decode(res.keys.find(k=>k.key===id)?.value);
     if(stored){
      cloud=true;
      for(const name of Object.values(keyMap)){
       const remote=stored[name],here=data[name];
       if(remote&&(!here||remote.saved>=here.saved))data[name]=remote;
       else if(here)pending=true;
       if(name==='normal'&&remote&&here){
        const union=[...new Set([...data.normal.done,...remote.done,...here.done])];
        if(union.length!==data.normal.done.length){data.normal.done=union;pending=true}
       }
      }
      cache();flush()
     }
    }
   }catch{}
  }
  return {normal:data.normal,race:data.race,due:data.ads?.due,lang:args.get('vk_language')==='en'?'en':'ru',ready}
 }
 return {boot,save,call,get paused(){return hidden||document.hidden},get available(){return available},get cloud(){return cloud},get saved(){return cloud||hasLocal}}
})();

