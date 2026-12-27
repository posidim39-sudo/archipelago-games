(()=>{
 const params=new URLSearchParams(location.search);
 const label=(params.get('src')||params.get('utm_source')||'').toLowerCase();
 let source='other';
 if(['youtube','vk','telegram'].includes(label)) source=label;
 else if(document.referrer){
   const h=new URL(document.referrer).hostname;
   if(/(^|\.)(youtube\.com|youtu\.be)$/.test(h))source='youtube';
   else if(/(^|\.)(vk\.com|vk\.ru)$/.test(h))source='vk';
   else if(/(^|\.)t\.me$/.test(h))source='telegram';
 }
 function count(id){
   const body=source+'/'+id;
   try{
     fetch('https://archipelago-games.ivorydaffodil128.chatgpt.site/event',{
       method:'POST',mode:'cors',credentials:'omit',
       referrerPolicy:'no-referrer',keepalive:true,body
     }).catch(()=>{});
   }catch{}
 }
 function seen(){
   if(document.visibilityState!=='visible'||document.prerendering)return;
   document.removeEventListener('visibilitychange',seen);
   document.removeEventListener('prerenderingchange',seen);
   count('view');
 }
 document.addEventListener('visibilitychange',seen);
 document.addEventListener('prerenderingchange',seen);
 seen();
 let at=-Infinity,last='';
 function follow(e){
   if(!e.isTrusted||e.defaultPrevented||e.button>1)return;
   const a=e.target.closest('a[data-game]');
   if(!a)return;
   const now=performance.now();
   if(last===a.dataset.game&&now-at<1200)return;
   last=a.dataset.game;at=now;count(last);
 }
 document.addEventListener('click',follow);
 document.addEventListener('auxclick',follow);
})();
