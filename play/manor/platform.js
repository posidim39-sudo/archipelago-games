const manorVK=(()=>{
 const sdk=window.vkBridge
 const account=new URLSearchParams(location.search)
 const suffix=['vk_app_id','vk_user_id','ok_user_id'].map(n=>(account.get(n)||'').replace(/\D/g,'').slice(0,22)).join('_')
 const key='manor100_v1',localKey=key+'_'+suffix
 let rewards=false
 let ready=false,suspended=false,canSync=false,blocked=false,writing=false,pending=false,record={time:0}
 const call=(method,args={},timeout=5500)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('timeout')),timeout)
  Promise.resolve().then(()=>sdk.send(method,args)).then(resolve,reject).finally(()=>clearTimeout(timer))
 })
 // VK Bridge 3 caches the handler list returned by the host. A missing
 // response must never delay boot, nor leave an unusable ad button.
 async function probeRewards(){
  try{
   if(typeof sdk.supportsAsync!=='function')return
   if(!await sdk.supportsAsync('VKWebAppCheckNativeAds'))return
   if(!await sdk.supportsAsync('VKWebAppShowNativeAds'))return
   rewards=true
   if(typeof window.installHints==='function')window.installHints()
  }catch{}
 }
 const safe=v=>Number.isSafeInteger(v)&&v>=0
 const round=(c,max)=>c&&safe(c.n)&&c.n<=max&&typeof c.done==='boolean'&&c.done===(c.n===max)&&safe(c.help)&&Array.isArray(c.found)&&new Set(c.found).size===c.found.length&&c.found.every(i=>safe(i)&&i<5)
 function valid(raw,old){
  try{
   const a=JSON.parse(raw)
   if(!a||!safe(a.time)||a.time>Date.now()+86400000)return null
   if(a.game){
    const t=JSON.parse(a.game)
    if(!safe(t.which)||t.which>=(old?2:10)||!safe(t.coins)||!safe(t.hints)||!Array.isArray(t.bonus)||t.bonus.length!==(old?2:10)||!t.bonus.every(b=>typeof b==='boolean')||!round(t,sizes[t.which]))return null
    if(old){
     if(!round(t.other,sizes[1-t.which]))return null
    }else if(!Array.isArray(t.book)||t.book.length!==10||t.book.some((r,i)=>!round(r,sizes[i])))return null
   }
   return {time:a.time,game:a.game,sound:a.sound==='off'?'off':'on'}
  }catch{return null}
 }
 const cache=()=>{try{localStorage.setItem(localKey,JSON.stringify(record));return true}catch{return false}}
 async function flush(){
  if(!canSync||writing||!pending)return
  writing=true;pending=false
  try{
   const r=await call('VKWebAppStorageSet',{key,value:JSON.stringify(record)})
   if(r?.result!==true)throw Error()
  }catch{pending=true;writing=false;return}
  writing=false
  if(pending)flush()
 }
 function update(){
  const el=document.getElementById('game')
  el.inert=suspended||document.hidden||blocked
  if(typeof window.manorVolume==='function')window.manorVolume(el.inert)
 }
 addEventListener('keydown',e=>{if(suspended||document.hidden||blocked)e.stopImmediatePropagation()},true)
 addEventListener('visibilitychange',()=>{update();flush()})
 addEventListener('pagehide',flush)
 addEventListener('online',flush)
 async function boot(){
  try{record=valid(localStorage.getItem(localKey))||valid(localStorage.getItem('manor4_'+suffix),true)||record}catch{}
  if(sdk&&sdk.isEmbedded()&&(account.has('vk_app_id')||account.has('ok_user_id')||!document.referrer||/^https:\/\/([a-z0-9-]+\.)*(vk\.(com|ru)|ok\.ru|vkapps\.ru|vkplay\.ru|vkvideo\.ru)\//i.test(document.referrer))){
   sdk.subscribe(({detail})=>{
    if(detail.type==='VKWebAppViewHide'||detail.type==='VKWebAppViewRestore'){
     suspended=detail.type==='VKWebAppViewHide';update();flush()
    }
   })
   try{
    ready=(await call('VKWebAppInit'))?.result===true
    if(ready){
     probeRewards()
     const result=await call('VKWebAppStorageGet',{keys:[key,'manor4']})
     const raw=result.keys.find(row=>row.key===key)?.value
     const cloud=valid(raw)||(!raw&&valid(result.keys.find(row=>row.key==='manor4')?.value,true))
     canSync=!raw||!!cloud
     if(cloud&&cloud.time>=record.time){record=cloud;cache()}
     else if(record.time){pending=true;flush()}
    }
   }catch{}
  }
  const gameScript=document.createElement('script')
  gameScript.src='game.js'
  gameScript.onload=update
  gameScript.onerror=()=>document.getElementById('main').textContent='Ошибка загрузки. Откройте игру заново.'
  document.body.appendChild(gameScript)
 }
 return {boot,call,get rewards(){return rewards},get ready(){return ready},get paused(){return suspended||blocked||document.hidden},block(value){blocked=value;update()},
  getItem(k){return k==='manor-sound'?record.sound:k==='imperialMystery.v4'?record.game:null},
  setItem(k,v){
   if(k==='manor-sound')record.sound=v
   else if(k==='imperialMystery.v4')record.game=v
   else return
   record.time=Date.now();const ok=cache();pending=true;flush()
   if(!ok&&!canSync)throw new Error('Storage unavailable')
  }
 }
})()
manorVK.boot()
