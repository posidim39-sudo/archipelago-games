(()=>{
'use strict';
const app=document.currentScript.dataset.game, vk=window.vkBridge, args=new URLSearchParams(location.search);
const key='progress_'+app, local=key+'_'+['vk_app_id','vk_user_id','ok_user_id'].map(n=>(args.get(n)||'').replace(/\D/g,'').slice(0,22)).join('_');
let base=null,online=false,active=false,busy=false,away=false,ads=false,consent=false,pending=false,sending=false,timer;
function call(m,p={},ms=3000){
 let t;return Promise.race([Promise.resolve().then(()=>vk.send(m,p)),new Promise((_,no)=>t=setTimeout(()=>no(Error('timeout')),ms))]).finally(()=>clearTimeout(t))
}
function read(raw){
 try{const x=JSON.parse(raw);if(!x||!Number.isSafeInteger(x.time)||x.time>Date.now()+60000||typeof x.body!=='string')return null;
 const obj=JSON.parse(x.body);if(!obj||typeof obj!=='object'||Array.isArray(obj))return null;
 if(app==='tyaga'&&(!obj.best||!obj.stars))return null;
 if(app==='laguna'&&(!Number.isInteger(obj.done)||obj.done<0||obj.done>100))return null;
 return x}catch{return null}
}
function persist(){try{localStorage.setItem(local,JSON.stringify(base));return true}catch{return false}}
async function flush(){
 if(!pending||!online||sending||!base)return;
 const snapshot={...base};if(app==='laguna'){const obj=JSON.parse(snapshot.body);obj.log=[];snapshot.body=JSON.stringify(obj)}
 const value=JSON.stringify(snapshot);if(new TextEncoder().encode(value).length>4000)return;
 sending=true;pending=false;
 try{if((await call('VKWebAppStorageSet',{key,value})).result!==true)throw Error()}catch{pending=true;clearTimeout(timer);timer=setTimeout(flush,15000);return}finally{sending=false}
 if(pending)flush()
}
function save(body){base={time:Date.now(),body};let ok=persist();pending=true;clearTimeout(timer);timer=setTimeout(flush,650);return ok||online}
function suspend(){window.tyagaLifecycle?.(away);window.dispatchEvent(new Event('vkvisibility'));if(away||document.hidden)flush()}
async function ad(reward,started){
 if(!ads||busy||away||document.hidden)return false;
 busy=true;window.dispatchEvent(new Event('vkvisibility'));
 try{
 const options={ad_format:reward?'reward':'interstitial'};
 if((await call('VKWebAppCheckNativeAds',options,2200))?.result!==true||away||document.hidden)return false;
 started();return (await call('VKWebAppShowNativeAds',options,170000))?.result===true
 }catch{return false}finally{busy=false;window.dispatchEvent(new Event('vkvisibility'))}
}
try{base=read(localStorage.getItem(local));consent=localStorage.getItem(local+'_ad')==='yes'}catch{}
const profile={readProgress:()=>base?.body||null,writeProgress:save,get paused(){return away||busy||document.hidden},adReady:()=>ads&&!busy&&!away,
 async showAd(kind,id){const reward=kind==='rewarded',ok=await ad(reward,()=>{});if(ok&&reward)window.tyagaAdEvent(id,'rewarded');window.tyagaAdEvent(id,ok?'closed':'failed')}};
window.gameHost=profile;
if(app==='laguna')window.LagunaAds={chosen:()=>{try{return !!localStorage.getItem(local+'_ad')}catch{return false}},allowed:()=>consent&&ads,setConsent(val){consent=val;try{localStorage.setItem(local+'_ad',val?'yes':'no')}catch{}},
 async show(kind,id){let reward=kind==='reward',ok=consent&&await ad(reward,()=>window.lagunaResult(id,'shown'));if(ok&&reward)window.lagunaResult(id,'reward');window.lagunaResult(id,ok?'close':'skip')}};
async function init(){
 if(!vk?.isEmbedded?.())return;
 vk.subscribe(({detail})=>{if(['VKWebAppViewHide','VKWebAppViewRestore'].includes(detail?.type)){away=detail.type==='VKWebAppViewHide';suspend()}});
 try{active=(await call('VKWebAppInit')).result===true}catch{return}
 if(!active)return;
 Promise.all(['VKWebAppCheckNativeAds','VKWebAppShowNativeAds'].map(m=>vk.supportsAsync(m))).then(a=>{ads=a.every(Boolean);window.tyagaAdsChanged?.()}).catch(()=>{});
 try{
 const r=await call('VKWebAppStorageGet',{keys:[key]});const raw=r.keys.find(k=>k.key===key)?.value;
 const remote=read(raw);if(raw&&!remote)return;online=true;
 if(remote&&(!base||remote.time>base.time)){base=remote;persist()}else if(base){pending=true;flush()}
 }catch{}
}
document.addEventListener('visibilitychange',suspend);window.addEventListener('online',flush);window.addEventListener('pagehide',flush);
window.gameInit=init().catch(()=>{});
})();