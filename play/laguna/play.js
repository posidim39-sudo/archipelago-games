'use strict';
const indices=Array.from({length:49},(_,i)=>i),x=i=>i%7,y=i=>Math.floor(i/7),rnd=n=>Math.floor(Math.random()*n),near=(i,j)=>Math.abs(x(i)-x(j))+Math.abs(y(i)-y(j))===1
const worlds=['Коралловая лагуна','Зелёный грот','Храм приливов','Звёздная бездна','Затонувший бриг']
const levels=[]
// Moves, first and second colour targets, bubbles, reinforced bubbles, vines, quicksand.
const coast=[
 [12,7,6,0,0,0,0],[13,9,9,0,0,0,0],[13,10,9,3,0,0,0],[14,12,10,4,0,0,0],
 [14,13,12,6,0,0,0],[15,14,13,6,2,0,0],[15,15,14,7,2,0,0],[15,16,15,6,1,2,0],
 [16,17,16,7,2,2,0],[16,18,17,8,3,3,0],[16,18,17,7,2,2,1],[16,19,18,8,3,2,2],
 [17,21,20,8,3,3,2],[16,23,22,9,4,3,2],[17,24,23,9,4,4,2],[17,25,24,8,4,4,3],
 [18,26,25,10,4,3,3],[18,26,25,9,5,4,3],[19,27,25,10,5,4,3],[19,28,26,10,6,5,3]]
for(let n=0;n<100;n++){
 const d=Math.floor(n/20),k=n%20,boss=k===19,milestone=k%5===4?1:0,step=Math.floor(k/5)
 const [moves,g1,g2,bubbles,gold,kelp,sand]=coast[n]||[
 18+d+milestone+(boss?1:0),24+d*3+step+milestone+(boss?2:0),22+d*3+step,
 8+Math.floor(d/2)+k%3,3+d+milestone,3+Math.floor((d+step)/2)+milestone,2+Math.floor((d+step)/3)+(boss?1:0)]
 let rank=i=>{let u=Math.abs(x(i)-3),v=Math.abs(y(i)-3);return [u+v,6-u-v,Math.abs(u-v),Math.min(u,v),Math.abs(u+v-3),Math.abs(u-2),Math.abs(v-2),Math.abs(Math.max(u,v)-2),Math.abs(x(i)+y(i)-6),Math.abs(x(i)-y(i))][n%10]*1000+(i*(n+13)*79%997)}
 const order=indices.slice().sort((a,b)=>rank(a)-rank(b))
 // Keep enough open neighbours around the harder objectives.
 const pick=(count,allow)=>{let result=[];for(const i of order.slice())if(result.length<count&&allow(i,result)){result.push(i);order.splice(order.indexOf(i),1)}return result}
 const pits=pick(sand,(i,r)=>x(i)>0&&x(i)<6&&y(i)>=2&&y(i)<6&&!r.some(j=>near(i,j)))
 const vines=pick(kelp,(i,r)=>i%7!==0&&i%7!==6&&i>6&&i<42&&!r.some(j=>near(i,j)))
 const ice=pick(bubbles,()=>true)
 levels.push([moves,{[n%5]:g1,[(n+1+n%4)%5]:g2},ice,ice.slice(0,gold),vines,pits])
}
let armor=new Set(),vines=new Set(),sand=new Map()
const locked=i=>I.has(i)||vines.has(i)||sand.has(i)
const captives=()=>I.size+vines.size+sand.size
function terrain(n,old){
 const L=levels[n]
 I=new Set(old?old.I:L[2]);armor=new Set(old?old.armor:L[3])
 vines=new Set(old?old.vines:L[4])
 sand=new Map(old?old.sand:L[5].map((i,j)=>[i,Math.max(5,10-Math.floor(n/20))+j]))
}
function lineAt(a,i){
 const v=a[i];if(v==null||v>=5)return false
 for(let d of [1,7]){
  let n=1
  for(let sign of [d,-d])for(let k=i+sign;k>=0&&k<49&&near(k-sign,k)&&a[k]===v;k+=sign)n++
  if(n>=3)return true
 }
 return false
}

function runs(a){
 let out=[]
 for(let i of indices)for(let d of [1,7]){
 let k=a[i];if(k>=5||k==null||((d===7||x(i)>0)&&a[i-d]===k))continue
 let r=[i];for(let j=i+d;j<49&&(d===7||x(j)!==0)&&a[j]===k;j+=d)r.push(j)
 if(r.length>=3)out.push(r)
 }return out
}
function swap(a,i,j){[a[i],a[j]]=[a[j],a[i]]}
function options(a,one=false){
 const list=[]
 for(let i of indices)if(!locked(i))for(let j of [i+1,i+7]){
 if(j>=49||!near(i,j)||locked(j))continue
 swap(a,i,j);let ok=a[i]>=5||a[j]>=5||lineAt(a,i)||lineAt(a,j);swap(a,i,j)
 if(ok){list.push([i,j]);if(one)return list}
 }return list
}
function fresh(old){
 let a,free=indices.filter(i=>!old||(!locked(i)&&old[i]<5))
 for(let trial=0;trial<100;trial++){
  a=old?old.map((v,i)=>locked(i)||v>=5?v:null):Array(49).fill(null)
  for(let i of free){
   const seed=rnd(5)
   for(let k=0;k<5;k++){a[i]=(seed+k)%5;if(!lineAt(a,i))break}
  }
  if(!runs(a).length&&options(a,true).length)return a
 }
 // Exceptionally constrained boards get a rocket in an open pair, never on a lock.
 if(old)return freshWithRocket(old)
 return fresh()
}
function freshWithRocket(old){
 const a=old.slice()
 for(let i of indices)if(!locked(i)&&indices.some(j=>near(i,j)&&!locked(j))){a[i]=5;break}
 return a
}
function scramble(a){
 const free=indices.filter(i=>!locked(i)),b=a.slice()
 for(let t=0;t<50;t++){
  for(let k=free.length-1;k>0;k--)swap(b,free[k],free[rnd(k+1)])
  if(!runs(b).length&&options(b,true).length)return b
 }
 return fresh(a)
}
// A cleared line touching a bubble or sand releases its piece. Vines must be hit directly.
function touched(hit,contact=hit){
 let affected=[]
 for(let i of indices)if(locked(i)&&(hit.has(i)||!vines.has(i)&&[i-1,i+1,i-7,i+7].some(j=>near(i,j)&&contact.has(j))))affected.push(i)
 return affected
}
function release(hit,gifts,contact=hit){
 const captive=touched(hit,contact)
 for(let i of captive){
  hit.delete(i);gifts.delete(i)
  if(!armor.delete(i)){
   if(sand.get(i)===0)sand.set(i,-1)
   else {I.delete(i);vines.delete(i);sand.delete(i)}
  }
 }
 return captive
}
function sink(){
 for(const [i,t] of sand)if(t>0)sand.set(i,t-1)
}
// Each captive is a solid divider. New pieces enter at the top of each open segment.
function gravity(a,move,spawn){
 for(let col=0;col<7;col++){
  let floor=42+col
  while(floor>=0){
   if(locked(floor)){floor-=7;continue}
   let i=floor,j=floor
   for(;i>=0&&!locked(i);i-=7)if(a[i]!=null){
    if(i!==j){a[j]=a[i];a[i]=null;move?.(i,j)}
    j-=7
   }
   const count=(j-i)/7
   for(;j>i;j-=7){a[j]=rnd(5);spawn?.(j,i<0?y(j)-count:y(j),i>=0)}
   floor=i-7
  }
 }
}

function explode(a,groups,preferred=[],forced=[]){
 let hit=new Set([...groups.flat(),...forced]),gifts=new Map()
 for(let r of groups){
 let cross=r.find(i=>groups.some(q=>q!==r&&q.includes(i)))
 if(cross!=null||r.length>=4){
 let k=[cross,...preferred,r[Math.floor(r.length/2)],...r].find(i=>i!=null&&r.includes(i)&&!locked(i));if(k==null)continue
 gifts.set(k,cross!=null||r.length>=5?7:5)
 }}
 for(let i of hit)if(!locked(i)&&(a[i]===5||a[i]===7))for(let j of indices){
 let dx=Math.abs(x(i)-x(j)),dy=Math.abs(y(i)-y(j))
 if(a[i]===5?(!dx||!dy):Math.max(dx,dy)<=2)hit.add(j)
 }
 return {hit,gifts}
}
const $=id=>document.getElementById(id),board=$('board'),coin='<i class="coin"></i>',wait=ms=>new Promise(r=>setTimeout(r,ms)),key='Laguna_test_10_01'
let p={done:0,cash:0,own:[0],names:{},pos:{},sound:true,stock:[3,3,3],round:null}
try{Object.assign(p,JSON.parse(window.gameHost.readProgress()||'{}'))}catch{}
let A,N,M,G,I,E=[],busy=false,picked=-1,tool=-1,tipTimer,audio,drag,openRound=false
p.log??=[]
if(!Number.isInteger(p.breakWins)||p.breakWins<0||p.breakWins>2)p.breakWins=p.done%3
function breakInfo(){
 if(!window.vkBridge?.isEmbedded?.())return ''
 const statuses={request:'запрос отправлен',showing:'ожидание ответа ВК',shown:'показ подтверждён',unavailable:'реклама недоступна',skip:'нет показа',timeout:'нет ответа'}
 const last=p.lastBreak
 return '<p>До запроса рекламы осталось побед: '+(3-p.breakWins)+(last&&Object.prototype.hasOwnProperty.call(statuses,last.status)&&int(last.level,1,100)?'<br>Ур. '+last.level+' · '+statuses[last.status]:'')+'</p>'
}
p.reef??=0
p.claim??=0
p.hidden??=[]
p.stars=Array.from({length:100},(_,i)=>p.stars?.[i]||0)
// v2.0 saves lack the new obstacle arrays. Keep their active boards and goals.
const int=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max
function validRound(r){
 const tiles=a=>Array.isArray(a)&&a.every(i=>int(i,0,48))
 return !!r&&int(r.N,0,Math.min(99,p.done))&&int(r.M,1,100)&&Array.isArray(r.A)&&r.A.length===49&&
  r.A.every(v=>[0,1,2,3,4,5,7].includes(v))&&r.G&&Object.keys(r.G).length>0&&
  Object.entries(r.G).every(([k,v])=>/^[0-4]$/.test(k)&&int(v,0,200))&&
  tiles(r.I)&&tiles(r.armor||[])&&tiles(r.vines||[])&&Array.isArray(r.sand||[])&&
  (r.sand||[]).every(e=>Array.isArray(e)&&int(e[0],0,48)&&int(e[1],-1,100))
}
if(!validRound(p.round))p.round=null
if(!Array.isArray(p.stock)||p.stock.length!==3||!p.stock.every(v=>int(v,0,1000000)))p.stock=[3,3,3]
if(!Array.isArray(p.own)||!p.own.length||!p.own.every(v=>int(v,0,22)))p.own=[0]
if(!Array.isArray(p.hidden))p.hidden=[]
if(!Array.isArray(p.log))p.log=[]
if(!int(p.reef,0,Math.min(4,Math.floor(p.done/20))))p.reef=0
if(!int(p.cash,0,Number.MAX_SAFE_INTEGER))p.cash=0
p.pos??={};p.names??={}
function track(event,extra={}){
 let entry={event,level:N==null?0:N+1,moves:M,time:Date.now(),...extra}
 p.log.push(entry);if(p.log.length>60)p.log=p.log.slice(-60)
 try{window.platformEvent?.(entry)}catch{}
 save()
}
function locationArt(r){
 let a=$('app').style
 a.backgroundImage=r?'url(reefs.webp)':'url(water.webp)'
 a.backgroundSize=r?'200% 200%':'100% 100%'
 a.backgroundPosition=r?((r-1)%2*100)+'% '+(r>2?100:0)+'%':'center'
}
function atlas(){
 box('Аквариумы','<p>Открывай новую локацию каждые 20 уровней. Все питомцы путешествуют с тобой.</p>',[...worlds.map((w,i)=>[w+(i===p.reef?' ✓':p.done<i*20?' · 🔒 '+i*20:''),()=>{if(p.done<i*20)return atlas();p.reef=i;save();tank()},i===p.reef?'green':'']),['Назад']])
}
const day=()=>new Date().toDateString()
function prize(daily){
 let due=daily?p.day!==day():p.done>=(p.claim+1)*5
 if(due){
  if(daily)p.day=day();else p.claim++
  p.cash+=daily?75:150;p.stock[daily?1:2]++
  track(daily?'daily':'chest');tank();if(openRound&&A)statusUI()
 }
 box(daily?'Подарок дня':'Сундук глубин','<img class="hero" src="f7.webp"><p>'+(due?(daily?'+75 монет и бомба!':'+150 монет и водоворот!'):daily?'Сегодня подарок уже получен. Загляни завтра!':p.claim===20?'Все сундуки открыты!':'Пройди уровень '+((p.claim+1)*5)+', чтобы забрать награду.')+'</p>',[['В аквариум',null,'green']])
 if(due)party()
}
$('world').onclick=atlas;$('gift').onclick=()=>prize(true);$('chest').onclick=()=>prize(false)
function stats(){
 let a=p.log.filter(e=>e&&int(e.level,1,100)&&int(e.moves,0,100)&&/^level_(started|completed|failed|resumed)$/.test(e.event)).slice(-10).reverse()
 box('Журнал игры',breakInfo()+'<p>Последние события на этом устройстве</p><p>'+a.map(e=>'Ур. '+e.level+' · '+({level_started:'Старт',level_completed:'Победа',level_failed:'Поражение',level_resumed:'Продолжение'}[e.event])+' · '+e.moves+' ход.').join('<br>')+'</p>',[['Назад',settings]])
}
function save(){try{window.gameHost.writeProgress(JSON.stringify(p))}catch{}}
function record(){p.round={A:A.slice(),N,M,G:{...G},armor:[...armor],I:[...I],vines:[...vines],sand:[...sand]};save()}
function sound(...notes){
 if(!p.sound||window.gameHost.paused)return
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()
 notes.forEach((f,i)=>{let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.075;o.frequency.value=f;v.gain.setValueAtTime(.052,t);v.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(v);v.connect(audio.destination);o.start(t);o.stop(t+.34)})}catch{}
}
function pop(el,n=6){if(p.fx===false)return
 let r=el.getBoundingClientRect(),b=$('app').getBoundingClientRect()
 for(let j=0;j<n;j++){let v=document.createElement('i');v.className='spark';v.style.cssText='left:'+(r.left-b.left+r.width/2)+'px;top:'+(r.top-b.top+r.height/2)+'px;background:'+['#ffef68','#fff','#66ffff','#ff87dc'][rnd(4)]+';width:5px;height:5px';$('app').append(v)
 v.animate([{transform:'translate(0,0)'},{transform:'translate('+ (rnd(110)-55)+'px,'+(rnd(105)-64)+'px)',opacity:0}],{duration:420,easing:'ease-out'}).onfinish=()=>v.remove()}
}
function closeBox(){$('shade').hidden=true;$('modal').replaceChildren();if(!$('game').hidden)hint()}
function box(head,content,items){
 clearTimeout(tipTimer);$('shade').hidden=false;let m=$('modal');m.innerHTML='<h2>'+head+'</h2>'+content
 items.forEach(([s,f,cls])=>{let b=document.createElement('button');b.innerHTML=s;b.className=cls||'';b.onclick=()=>{sound(600);closeBox();f?.()};m.append(b)});m.scrollTop=0
}
function locate(el,i,row=y(i)){el.style.left=x(i)*100/7+'%';el.style.top=row*100/7+'%'}
function gem(i,row=y(i)){
 let el=document.createElement('div');el.className='gem';el.innerHTML='<img draggable="false" src="t'+A[i]+'.webp">';locate(el,i,row);board.append(el);E[i]=el
}
function draw(){board.innerHTML='<div class="cell"></div>'.repeat(49);E=[];indices.forEach(i=>gem(i));statusUI()}
const tip=()=>N===0?'Меняй соседние фишки местами':sand.size?([...sand.values()].includes(0)?'Твёрдый песок требует двух ударов':'Собери ряд у песка до нуля'):vines.size?'Включи фишку с лианой в ряд':armor.size?'У золотого пузыря два слоя':I.size?'Собери ряд у пузыря':N%2?'Четыре в ряд дают ракету':'Пять в ряд дают бомбу'
function lockNote(i){
 picked=-1;statusUI()
 $('note').textContent=vines.has(i)?'Лиана! Включи фишку в ряд':sand.has(i)?sand.get(i)===0?'Песок затвердел! Два удара рядом':'Спаси фишку совпадением рядом':armor.has(i)?'Золотой пузырь! Два удара рядом':'Пузырь! Собери ряд рядом'
 if(p.fx!==false)E[i].animate([{filter:'brightness(1)'},{filter:'brightness(1.85)'},{filter:'brightness(1)'}],{duration:350})
 sound(280);hint()
}
function goalIcon(kind,count,title){return '<i class="terrain '+kind+'" aria-label="'+title+'" title="'+title+'"></i><em>'+(count||'✓')+'</em>'}

function statusUI(){
 $('title').textContent='Уровень '+(N+1);$('moves').textContent=M;$('moves').style.color=M<=4?'#ffbca5':'white'
 const L=levels[N]
 $('goals').innerHTML=Object.entries(G).map(([k,v])=>'<img src="t'+k+'.webp"><em>'+(v||'✓')+'</em>').join('')+(L[2].length?goalIcon('bubbleGoal',I.size,'Пузыри'):'')+(L[4].length?goalIcon('vineGoal',vines.size,'Лианы'):'')+(L[5].length?goalIcon('sandGoal',sand.size,'Зыбучий песок'):'')
 E.forEach((e,i)=>{
   e.classList.toggle('thick',armor.has(i));e.classList.toggle('ice',I.has(i));e.classList.toggle('pick',picked===i)
   e.classList.toggle('vine',vines.has(i));e.classList.toggle('sand',sand.has(i));e.classList.toggle('buried',sand.get(i)===0)
   if(sand.has(i))e.dataset.turns=sand.get(i)>0?sand.get(i):sand.get(i)===0?'×2':'×1'
   else delete e.dataset.turns
 })

 $('tools').innerHTML=p.stock.map((v,i)=>'<button aria-label="'+['Трезубец','Бомба','Водоворот'][i]+'" class="'+(tool===i?'chosen':'')+'"><img src="t'+(6+i)+'.webp"><sup>'+v+'</sup></button>').join('')
 ;[...$('tools').children].forEach((b,i)=>b.onclick=()=>boost(i))
 $('note').textContent=tool<0?tip():tool?'Выбери центр взрыва':'Выбери фишку для удаления'
}
function clearHint(){clearTimeout(tipTimer);E.forEach(e=>e.classList.remove('hint'))}
function hint(){
 clearHint();if(busy||tool>=0||!$('shade').hidden||$('game').hidden)return
 tipTimer=setTimeout(()=>{let list=options(A);if(!list.length)return
 let best=list.map(([i,j])=>{swap(A,i,j);let r=explode(A,runs(A),[],[i,j].filter(k=>A[k]>=5));let score=[...r.hit].reduce((z,k)=>z+(locked(k)?.4:1)+(G[A[k]]?2:0),0)+touched(r.hit,new Set(runs(A).flat())).reduce((z,k)=>z+(vines.has(k)?7:sand.has(k)?5:2),0)+6*r.gifts.size;swap(A,i,j);return {i,j,score}}).sort((a,b)=>b.score-a.score)[0]
 E[best.i].classList.add('hint');E[best.j].classList.add('hint')},N===0?3500:6000)
}
function start(n,restore=false){if(!int(n,0,Math.min(p.done,99)))return false;
 drag=null
 if(restore){({N,A,M,G}=p.round);A=A.slice();G={...G};terrain(N,p.round)}
 else{N=n;terrain(n);A=fresh();M=levels[n][0];G={...levels[n][1]}}
 if(runs(A).length||!options(A,true).length)A=scramble(A)
 locationArt(Math.floor(N/20))

 picked=tool=-1;busy=false;openRound=true;$('tank').hidden=true;$('game').hidden=false;draw();record();track(restore?'level_resumed':'level_started');hint()
}
function flag(){return !captives()&&Object.values(G).every(v=>v===0)}
const prizes=['Трезубец','Бомба','Водоворот']
p.stars??=Array.from({length:10},(_,i)=>+(i<p.done))
const totalStars=()=>p.stars.reduce((a,b)=>a+b,0)
function stars(n){return '<div class="stars">'+[1,2,3].map(j=>'<i class="'+(j<=n?'lit':'')+'">★</i>').join('')+'</div>'}
function party(){
 if(p.fx===false)return
 let canvas=document.createElement('canvas'),c=canvas.getContext('2d'),app=$('app')
 canvas.className='party';app.append(canvas)
 let w=app.clientWidth,h=app.clientHeight,s=Math.min(devicePixelRatio||1,2)
 canvas.width=w*s;canvas.height=h*s;c.scale(s,s)
 let particles=[],t0=performance.now(),k=0
 function tick(t){
  let age=t-t0
  if(age>2800||$('shade').hidden||!$('modal').querySelector('.win')){canvas.remove();return}
  if(k<7&&age>=k*240){
   let x=w*[.18,.83,.5,.1,.91,.27,.68][k],y=h*[.24,.19,.12,.58,.52,.79,.72][k],color=['#ffbd30','#52fdff','#ff7fc4'][k%3];k++
   for(let j=0;j<40;j++){let a=j*.15708,v=w*(.12+Math.random()*.26)
    particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,at:t,color:j%3?color:'#fffad4'})}
  }
  c.clearRect(0,0,w,h)
  for(let f of particles){
   let a=(t-f.at)/1000;if(a>1)continue
   let d=a*(1.55-.76*a),x=f.x+f.vx*d,y=f.y+f.vy*d+w*.24*a*a
   c.globalAlpha=(1-a)*.96;c.strokeStyle=f.color;c.lineWidth=w*.005;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x-f.vx*.052*(1-a),y-(f.vy*.052*(1-a)+w*.021*a));c.stroke()
   c.fillStyle='#fff';c.fillRect(x-1,y-1,2,2)
  }
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function wave(streak,n){
 if(p.fx===false||n<6&&streak<2)return
 let s=document.createElement('strong');s.className='combo';s.textContent=streak>1?'Каскад × '+streak:n>=9?'Цунами!':'Отлично!'
 $('frame').append(s)
 s.animate([{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'scale(1.13)',offset:.23},{opacity:1,transform:'scale(1)',offset:.57},{opacity:0,transform:'translateY(-120%)'}],{duration:570}).onfinish=()=>s.remove()
 if(n>=9)$('frame').animate([{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'none'}],{duration:120,iterations:2})
}
let adJob=null,adSeq=0
function showAd(kind,grant,done){
 if(adJob)return
 if(!window.LagunaAds?.allowed()||document.hidden){
  if(kind==='level'){p.lastBreak={level:N+1,status:'unavailable'};save()}
  done(false);return
 }
 if(kind==='level')p.lastBreak={level:N+1,status:'request'}
 track('ad_request',{kind});let id=++adSeq
 adJob={id,kind,grant,done,earned:false,timer:setTimeout(()=>window.lagunaResult(id,'timeout'),15000)}
 document.body.classList.add('waiting')
 try{window.LagunaAds.show(kind,id)}catch{window.lagunaResult(id,'skip')}
}
window.lagunaResult=(id,event)=>{
 let job=adJob
 if(!job||id!==job.id)return
 if(job.kind==='level'&&event!=='close')p.lastBreak={level:N+1,status:event}
 track('ad_'+event,{kind:job.kind})
 clearTimeout(job.timer)
 if(event==='shown'||event==='showing'){job.timer=setTimeout(()=>window.lagunaResult(id,'skip'),180000);return}
 if(event==='reward'){if(!job.earned&&job.grant){job.earned=true;job.grant();save()}job.timer=setTimeout(()=>window.lagunaResult(id,'close'),30000);return}
 adJob=null;document.body.classList.remove('waiting');job.done(job.earned)
}
function offer(title,grant,after){
 if(!window.LagunaAds||!window.LagunaAds.allowed())return
 let m=$('modal'),b=document.createElement('button');b.className='bonus';b.textContent='▶  '+title+' за видео'
 b.onclick=()=>showAd('reward',grant,ok=>{
  if(ok){b.remove();sound(780,960,1160);after()}
  else{b.textContent='Бонус не получен · Повторить';b.disabled=true;setTimeout(()=>{b.disabled=false;b.textContent='▶  '+title+' за видео'},8000)}
 })
 m.insertBefore(b,m.querySelector(':scope > button'))
}
function supplies(){
 box('Усилители','<div class="reward">'+coin+' <span id="wallet">'+p.cash+'</span></div><div class="grid" id="goods"></div><p id="receipt">Выбери усилитель за 45 монет</p>',[['Вернуться',null,'green']])
 prizes.forEach((s,i)=>{
  let b=document.createElement('button')
  b.innerHTML='<img src="t'+(6+i)+'.webp">'+s+'<span>× '+p.stock[i]+'</span>'
  b.onclick=()=>{
   if(p.cash<45){$('receipt').textContent='Не хватает '+(45-p.cash)+' монет';return}
   p.cash-=45;p.stock[i]++;save();if(openRound&&A)statusUI();sound(750,990);$('wallet').textContent=p.cash;b.querySelector('span').textContent='× '+p.stock[i];$('receipt').textContent=s+' +1'
  };$('goods').append(b)
 })
 offer('Бомба +1',()=>p.stock[1]++,()=>{supplies();$('receipt').textContent='Бомба получена!';if(openRound&&A)statusUI()})
}
function finish(){
 busy=false;openRound=false;p.round=null
 if(flag()){
 let first=!p.stars[N],amount=(first?100+N*10:35)+M*2,count=M>=5?3:M>=2?2:1
 p.stars[N]=Math.max(p.stars[N],count)
 p.done=Math.max(p.done,N+1);p.cash+=amount;if(first)p.stock[N%3]++
 p.breakWins=(p.breakWins+1)%3
 track('level_completed',{count})
 busy=true
 function victory(){
 busy=false;sound(523,659,784,1046,1318)
 box(N===99?'Лагуна пройдена!':'Победа!','<div class="win">'+stars(count)+'</div><img class="hero" src="f'+(N%6)+'.webp"><div class="reward">'+coin+' <span id="won">+'+amount+'</span></div><p>'+(N===99?'Все 100 уровней пройдены!':first&&p.done>N&&(N+1)%20===0?'Открыт аквариум «'+worlds[(N+1)/20]+'»':first&&p.done>N&&(N+1)%5===0?'Забери сундук в аквариуме!':first?prizes[N%3]+' +1':'Уровень '+(N+1)+' пройден')+'</p>',[
 ...(N<99?[['Уровень '+(N+2),()=>start(N+1),'green']]:[]),['В аквариум',tank,N===99?'green':''],['Все уровни',map]])
 party()
 offer('Ещё '+amount+' монет',()=>p.cash+=amount,()=>{$('won').textContent='+'+amount*2})
 }
 if(p.breakWins===0)showAd('level',null,victory)
 else victory()
 }else{track('level_failed');sound(390,330,247);box('Ходы закончились','<p>Попробуй собрать четыре фишки в ряд и взорвать ракету.</p>',[['Ещё раз',()=>start(N),'green'],['В аквариум',tank]])}
}
async function resolveBoard(pref=[],forced=[],paid=true){
 busy=true;let streak=0
 while(true){
 let gr=runs(A)
 if(!gr.length&&!forced.length)break
 let {hit,gifts}=explode(A,gr,pref,forced);forced=[];pref=[];streak++;wave(streak,hit.size)
 sound(400+Math.min(streak,8)*70,600+Math.min(streak,8)*70)
 const saved=release(hit,gifts,new Set(gr.flat()))
 for(const i of saved){
  pop(E[i],6)
  if(p.fx!==false)E[i].animate([{filter:'brightness(2.4)'},{filter:'brightness(1)'}],{duration:330})
 }
 for(let i of hit){if(G[A[i]])G[A[i]]--;let el=E[i];pop(el,hit.size>14?2:5);el.style.transform='scale(.06) rotate(60deg)';el.style.opacity=0}
 statusUI();if(streak>1)$('note').textContent='Каскад × '+streak+'  ✦  Отлично!'
 await wait(155)
 for(let i of hit){E[i].remove();A[i]=null;E[i]=null;if(gifts.has(i)){A[i]=gifts.get(i);gem(i)}}
 gravity(A,(i,j)=>{E[j]=E[i];E[i]=null},(j,row,under)=>{
   gem(j,row)
   if(under)E[j].animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'none'}],{duration:175})
 })

 void board.offsetWidth;E.forEach((e,i)=>locate(e,i));statusUI();await wait(195)
 }
 if(paid)sink()
 statusUI()
 if(flag()||!M)return finish()
 if(!options(A,true).length){$('note').textContent='Перемешиваем поле…';await wait(480);shuffle()}
 busy=false;record();hint()
}
function shuffle(){
 A=scramble(A);draw()
 E.forEach((e,i)=>{if(!locked(i))e.animate([{transform:'scale(.1) rotate(150deg)'},{transform:'none'}],{duration:290})})
}

async function trade(i,j){
 if(busy||!near(i,j))return
 if(locked(i)||locked(j))return lockNote(locked(i)?i:j)
 busy=true;clearHint();picked=-1;statusUI()
 function flip(){swap(A,i,j);swap(E,i,j);locate(E[i],i);locate(E[j],j)}
 flip();sound(460);await wait(155)
 let forced=[i,j].filter(k=>A[k]>=5)
 if(forced.length===2){
 let sum=A[i]+A[j]
 forced=indices.filter(t=>{let dx=Math.abs(x(t)-x(j)),dy=Math.abs(y(t)-y(j));return sum===14||Math.min(dx,dy)<=(sum===12?1:0)||x(t)===x(i)||y(t)===y(i)})
 if(sum===10)forced=indices.filter(t=>Math.abs(x(t)-x(i))<=1||Math.abs(y(t)-y(i))<=1)
 track('combo',{sum})
 }
 if(!forced.length&&!runs(A).length){flip();sound(250);await wait(160);busy=false;statusUI();hint();return}
 M--;await resolveBoard([j,i],forced)
}
function boost(i){
 if(busy)return;clearHint();picked=-1
 if(!p.stock[i]){tool=-1;statusUI();supplies();return}
 sound(740);tool=tool===i?-1:i
 if(tool===2){p.stock[2]--;tool=-1;shuffle();record()}
 statusUI();hint()
}
function tap(i){
 if(busy)return;clearHint()
 if(tool>=0){let b=tool;p.stock[b]--;tool=-1;resolveBoard([],b?indices.filter(j=>Math.abs(x(i)-x(j))<=1&&Math.abs(y(i)-y(j))<=1):[i],false);return}
 if(locked(i))return lockNote(i)
 if(picked>=0&&near(i,picked)){trade(picked,i);return}
 if(A[i]>=5){picked=-1;M--;resolveBoard([],[i]);return}
 picked=i===picked?-1:i;sound(530);statusUI();hint()
}
board.onpointerdown=e=>{
 if(window.gameHost.paused||busy||!openRound||drag||e.button!==0)return
 let r=board.getBoundingClientRect(),a=Math.floor((e.clientX-r.left)*7/r.width),b=Math.floor((e.clientY-r.top)*7/r.height)
 if(a<0||b<0||a>6||b>6)return
 board.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,i:b*7+a,w:r.width/25};clearHint()
}
board.onpointermove=e=>{
 if(drag?.id!==e.pointerId||busy||tool>=0)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.max(Math.abs(dx),Math.abs(dy))<drag.w)return
 let i=drag.i,j=i+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):Math.sign(dy)*7);drag=null
 if(j>=0&&j<49&&near(i,j))trade(i,j);else hint()
}
board.onpointerup=e=>{if(drag?.id===e.pointerId){let i=drag.i;drag=null;tap(i)}}
board.onpointercancel=()=>{drag=null;hint()}
const names=['Искра','Лимон','Ириска','Неон','Пончик','Бирюза','Жемчужина','Сокровища','Замок'],prices=[0,100,170,90,200,330,75,140,220],sizes=[40,25,25,21,24,34,21,24,27]
let fish=[],raf,timer
function msg(t){$('snack').hidden=false;$('snack').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('snack').hidden=true,2900)}
function fishBox(i){
 box('Моя рыбка','<img class="hero" style="filter:'+tint(i)+'" src="f'+model(i)+'.webp"><input id="nickname" aria-label="Имя рыбки" maxlength="15">',[['Сохранить имя',()=>{},'green'],['Закрыть']])
 $('nickname').value=p.names[i]||names[i]
 $('modal').querySelector('button').onclick=()=>{p.names[i]=$('nickname').value.trim()||names[i];save();closeBox();msg(p.names[i]+' плывёт за кормом!');feed(50)}
}
const faces=[
 [410,358,22,222,'#ff7606','#ffe5a0',[[71,197,20,19],[15,186,6,11]]],
 [410,300,20,175,'#2d1f24','#af775b',[[112,149,21,21]]],
 [407,410,11,245,'#8147de','#ebcfff',[[72,224,19,18]]],
 [410,201,10,126,'#2648b6','#a6ebff',[[53,120,21,21]]],
 [410,311,160,151,'#ed8704','#fff4ab',[[207,112,32,29],[81,94,23,25]]],
 [410,349,12,175,'#007999','#8afefa',[[49,173,16,15]]]
],shoal=[],lane=[47,28,61,37,68,56]
const bound=(a,v,b)=>Math.max(a,Math.min(v,b))
const model=i=>i<9?i:[3,0,2,4,1,5,0,3,2,1,4,5,0,2][i-9]
const tint=i=>i<9?'none':'hue-rotate('+(65+i*47%245)+'deg) saturate(1.45)'
;['Лазурь','Мандарин','Вишня','Зефир','Мята','Рубин','Комета','Сапфир','Лилия','Топаз','Аврора','Феникс','Орион','Селена'].forEach((v,j)=>{
 let i=j+9;names.push(v);sizes.push(21+j%5*3);prices.push(240+j*j*5);faces[i]=faces[model(i)];lane[i]=30+j*13%39
})
function newFish(o,i){
 let el=document.createElement('canvas'),n=model(i)?236:384
 el.width=el.height=n;el.className='swimmer';el.setAttribute('role','img');el.setAttribute('aria-label',p.names[i]||names[i])
 el.style.cssText='left:0;top:0;width:'+sizes[i]*480/faces[i][0]+'%'
 el.style.filter=tint(i);o.append(el)
 if(!shoal[i]){
  let sheet=new Image(),still=new Image()
  still.src='f'+model(i)+'.webp';sheet.src='swim'+model(i)+'.webp';shoal[i]={sheet,still}
 }
 let f={el,i,n,c:el.getContext('2d'),x:50+Math.sin(i*3)*20,y:lane[i],dir:i%2?-1:1,turn:1,angle:0,phase:4*i,blink:performance.now()+1400+i*541,speed:0,breathe:performance.now()+2600+i*670}
 fish.push(f)
 el.onclick=e=>{
  if(f.c.getImageData(e.offsetX*n/el.clientWidth,e.offsetY*n/el.clientHeight,1,1).data[3]>45)fishBox(i)
  else feed(100*(e.clientX-o.getBoundingClientRect().left)/o.clientWidth)
 }
}
function paint(f,t){
 let {i,c,n}=f,{sheet,still}=shoal[i], [w,h,,,dark,light,eyes]=faces[i]
 let frame=Math.floor(f.phase)%24,age=t-f.blink
 if(age>310)f.blink=t+2700+rnd(3500)
 let close=age>=0&&age<310?Math.min(1,age/117,(310-age)/130):0
 let key=frame+':'+Math.round(close*10)+':'+sheet.naturalWidth
 if(key===f.key)return
 c.setTransform(n/480,0,0,n/480,0,0);c.clearRect(0,0,480,480)
 if(sheet.naturalWidth)c.drawImage(sheet,frame%6*n,Math.floor(frame/6)*n,n,n,0,0,480,480)
 else if(still.naturalWidth)c.drawImage(still,(480-w)/2,(480-h)/2,w,h)
 else return
 f.key=key
 if(!close)return
 c.translate((480-w)/2,(480-h)/2)
 for(let [x,y,a,b] of eyes){
  c.save();c.translate(x,y);c.scale(a,b);c.beginPath();c.arc(0,0,1,0,Math.PI*2);c.clip()
  let g=c.createLinearGradient(0,-1,0,1);g.addColorStop(0,dark);g.addColorStop(.8,light);g.addColorStop(1,dark)
  let d=-1.24+close*1.22
  function seam(y){c.beginPath();c.moveTo(-1,y);c.quadraticCurveTo(0,y+.61,1,y)}
  seam(d);c.lineTo(1,-2);c.lineTo(-1,-2);c.fillStyle=g;c.fill()
  seam(d+2.35*(1-close));c.lineTo(1,2);c.lineTo(-1,2);c.fill()
  seam(d);c.lineWidth=.16;c.strokeStyle='#321334';c.stroke();c.restore()
 }
}
function puff(x,y){
 for(let j=0;j<3;j++){
  let b=document.createElement('i');b.className='spark';let s=4+j*2
  b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+s+'px;height:'+s+'px;border:1px solid #fff9;background:radial-gradient(circle at 30% 25%,white,transparent 45%)'
  $('ocean').append(b)
  b.animate([{opacity:0},{opacity:.9,offset:.12},{opacity:0,transform:'translate('+(rnd(46)-23)+'px,-85px)'}],{duration:1250,delay:j*140,fill:'both'}).onfinish=()=>b.remove()
 }
}
function feed(u){
 sound(660,870);let t=performance.now()
 fish.forEach((f,j)=>{
  f.food?.dot.remove()
  let dot=document.createElement('i');dot.className='spark';dot.style.cssText='width:7px;height:7px;background:radial-gradient(at 25% 25%,#fff195,#fd8811 65%,#8a3500);transform:translate(-50%,-50%)'
  $('ocean').append(dot)
  let x=bound(8,u+(j%2?1:-1)*Math.ceil(j/2)*10,92)
  let dir=x<50?1:-1
  if(Math.abs(x-50)<12)dir=x<f.x?1:-1
  f.food={dot,t,x,dir};f.dest=null
 })
}
let lastSwim
function swim(t){
 let o=$('ocean'),w=o.clientWidth,h=o.clientHeight,dt=Math.max(0,Math.min(.06,(t-lastSwim)/1000||0));lastSwim=t
 if(!h||!w||window.gameHost.paused){raf=requestAnimationFrame(swim);return}
 for(let f of fish){
  let {i,food}=f,[fw,fh,mx,my]=faces[i],half=sizes[i]/2,nose=half-mx*sizes[i]/fw,lip=(my-fh/2)*sizes[i]/fw*w/h
  let tx,ty,pace,dir
  if(food){
   let a=(t-food.t)*.001
   dir=food.dir;food.y=16+Math.min(47,a*(9+i*.65))
   food.dot.style.left=food.x+'%';food.dot.style.top=food.y+'%'
   tx=food.x+dir*nose;ty=food.y-lip;pace=40
  }else{
   if(!f.dest||t>f.dest.until){
    dir=f.dest?-f.dest.dir:f.dir
    let dist=half+2+rnd(13)
    f.dest={dir,x:dir===1?dist:100-dist,y:lane[i]+rnd(15)-7,until:Infinity,pace:9+rnd(8)}
   }
   let dest=f.dest;dir=dest.dir;tx=dest.x;ty=dest.y+2.2*Math.sin(t*.00195+i);pace=dest.pace
   if(Math.abs(tx-f.x)<1.9&&dest.until===Infinity)dest.until=t+700+rnd(1150)
  }
  if(f.dir!==dir){f.turn=0;f.dir=dir}
  f.turn=Math.min(1,f.turn+dt*2.7)
  let dx=tx-f.x,dy=ty-f.y,dist=Math.hypot(dx,dy*h/w)
  let v=Math.min(pace,dist*(food?6:1.55)),step=Math.min(1,v*dt/Math.max(.001,dist))
  f.x+=dx*step;f.y+=dy*step
  f.speed+=(v-f.speed)*(1-Math.exp(-dt*6))
  f.phase=(f.phase+dt*(12+Math.min(24,f.speed*.88)))%24
  let tilt=bound(-23,-dy*h/w*(food?1.8:3),23)+Math.sin(f.phase*Math.PI/12)*1.7
  f.angle+=(tilt-f.angle)*(1-Math.exp(-dt*6))
  let scale=dir*(f.turn<.5?-1:1)*(.18+.82*Math.abs(Math.cos(Math.PI*f.turn)))
  f.el.style.transform='translate3d('+f.x*w/100+'px,'+f.y*h/100+'px,0) translate(-50%,-50%) scaleX('+scale+') rotate('+f.angle+'deg)'
  paint(f,t)
  if(food&&dist<3.2&&f.turn===1){
   food.dot.remove();f.food=null;f.blink=t+75;f.breathe=t+4600;puff(food.x,food.y)
   f.dest={dir,x:f.x,y:f.y+2,until:t+550,pace:6}
  }else if(!food&&t>f.breathe){puff(f.x-scale*nose,f.y+lip);f.breathe=t+4800+rnd(4500)}
 }
 raf=requestAnimationFrame(swim)
}
function decorate(el,i){
 let v=p.pos[i]||[[75,81],[46,83],[21,78]][i-6]
 function put(){el.style.left=v[0]+'%';el.style.top=v[1]+'%'}
 put()
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.classList.add('drag')}
 el.onpointermove=e=>{if(!el.hasPointerCapture(e.pointerId))return
 let r=$('ocean').getBoundingClientRect();v=[Math.max(sizes[i]/2,Math.min(100-sizes[i]/2,100*(e.clientX-r.left)/r.width)),Math.max(63,Math.min(85,100*(e.clientY-r.top)/r.height))];put()}
 el.onlostpointercapture=()=>{p.pos[i]=v;save();el.classList.remove('drag');sound(550)}
}
function tank(){
 locationArt(p.reef);$('world').textContent=worlds[p.reef]+' ▾'
 $('gift').textContent=p.day===day()?'Подарок ✓':'Подарок +'
 $('chest').textContent=p.claim===20?'Сундуки ✓':p.done>=5*(p.claim+1)?'Открыть!':'Сундук '+(p.done%5)+'/5'
 $('chart').innerHTML='Уровни <span>★ '+totalStars()+'/300</span>'
 clearHint();cancelAnimationFrame(raf);$('game').hidden=true;$('tank').hidden=false;$('cash').innerHTML=coin+p.cash
 $('play').innerHTML=(openRound?'Продолжить':'Играть')+'<small>'+(openRound?'Уровень '+(N+1):p.done===100?'Все уровни':'Уровень '+(p.done+1))+'</small>'
 if(openRound)$('play').style.fontSize='calc(var(--u)*5.5)';else $('play').style.fontSize=''
 let o=$('ocean');o.replaceChildren();fish=[]
 for(let i of p.own){
 if(i<6||i>=9){if(!p.hidden.includes(i))newFish(o,i);continue}
 let el=document.createElement('img');el.src='f'+i+'.webp';el.alt=names[i];el.draggable=false;el.style.width=sizes[i]+'%';el.className='deco';o.append(el);decorate(el,i)

 }
 raf=requestAnimationFrame(swim);msg(p.cash>=100&&p.own.length===1?'В магазине уже хватит на рыбку!':'Коснись воды, чтобы покормить рыбок')
}
$('tank').onclick=e=>{if(e.target===$('tank')){let r=$('tank').getBoundingClientRect();feed(100*(e.clientX-r.left)/r.width);$('snack').hidden=true}}
function storeItems(dec){
 box(dec?'Украшения':'Магазин рыбок','<div class="reward">'+coin+' '+p.cash+'</div><div class="grid" id="goods"></div><p>'+(dec?'Перетаскивай украшения по дну аквариума.':'Коснись рыбки в аквариуме, чтобы дать ей имя.')+'</p>',[['В аквариум']])
 names.forEach((s,i)=>{
 if((i>=6&&i<9)!==dec)return;let b=document.createElement('button'),own=p.own.includes(i)
 let locked=!dec&&i>=9&&p.done<(i-8)*5
 b.innerHTML='<img style="filter:'+tint(i)+'" src="f'+model(i)+'.webp">'+s+(i>=19?'<small>Легенда</small>':i>=12?'<small>Редкая</small>':'')+'<span>'+(locked?'🔒 '+(i-8)*5:own?(dec?'Куплено':p.hidden.includes(i)?'Вернуть':'Скрыть'):coin+prices[i])+'</span>';if(!own&&prices[i]<=p.cash)b.className='green';b.disabled=own&&dec||locked
 b.onclick=()=>{if(own){if(p.hidden.includes(i))p.hidden=p.hidden.filter(k=>k!==i);else p.hidden.push(i);save();tank();storeItems(false);return}if(p.cash<prices[i]){$('modal').querySelector('p').textContent='Не хватает '+(prices[i]-p.cash)+' монет. Пройди ещё уровень!';return}
 p.cash-=prices[i];p.own.push(i);save();sound(600,800,1040);closeBox();tank();msg(dec?'Перетащи украшение на дно':'Новая рыбка — '+s+'!')};$('goods').append(b)
 })
}
function resume(){if(openRound){cancelAnimationFrame(raf);if(!A)return start(N,true);locationArt(Math.floor(N/20));$('tank').hidden=true;$('game').hidden=false;hint()}else if(p.done===100){tank();map()}else start(p.done)}
function map(page=Math.min(4,Math.floor(p.done/20))){
 if(typeof page!=='number')page=Math.min(4,Math.floor(p.done/20))
 box(worlds[page],'<div id="nums" class="grid levels"></div><p>'+'Пройдено '+p.stars.filter(Boolean).length+' из 100 · ★ '+totalStars()+'/300<br>Оставь 2 хода для двух звёзд, 5 для трёх.</p>',[...(page?[['‹ Уровни '+(page*20-19)+'–'+page*20,()=>map(page-1)]]:[]),...(page<4?[['Уровни '+(page*20+21)+'–'+(page*20+40)+' ›',()=>map(page+1)]]:[]),['В аквариум',tank]])
 for(let i=page*20;i<page*20+20;i++){let b=document.createElement('button');b.innerHTML=(i+1)+stars(p.stars[i]);b.disabled=i>p.done;if(p.stars[i])b.className='green'
 b.onclick=()=>{cancelAnimationFrame(raf);closeBox();if(openRound&&i===N)resume();else if(openRound)box('Сменить уровень?','<p>Текущая партия завершится.</p>',[['Начать уровень '+(i+1),()=>start(i)],['Продолжить',resume,'green']]);else start(i)};$('nums').append(b)}
}
function settings(){
 if(busy)return
 let isGame=!$('game').hidden
 box(isGame?'Пауза':'Настройки','<div class="reward">'+coin+' '+p.cash+'</div>',[['Продолжить',null,'green'],['Звук '+(p.sound?'включён':'выключен'),()=>{p.sound=!p.sound;save();settings()}],['Эффекты '+(p.fx===false?'выключены':'включены'),()=>{p.fx=p.fx===false;save();settings()}],['Все уровни',map],['Журнал игры',stats],...(isGame?[['Начать заново',()=>start(N)],['В аквариум',tank]]:[])])
}
$('gear').onclick=$('pause').onclick=settings
$('play').onclick=()=>{sound(570,810);cancelAnimationFrame(raf);resume()}
$('home').onclick=()=>{if(!busy)tank()}
$('shop').onclick=()=>storeItems(false);$('decor').onclick=()=>storeItems(true)
$('help').onclick=()=>{if(!busy)box('Как играть','<p>Свайпни фишку или нажми на две соседние. Собери три одинаковые в ряд. Выполни все цели до конца ходов.</p><p>Пузырь держит фишку. Собери ряд через неё или вплотную по горизонтали или вертикали. Золотой пузырь лопнет со второго удара.</p><p>Чтобы снять лиану, включи саму фишку в ряд или задень её взрывом.</p><p>Чтобы спасти фишку в песке, собери ряд через неё или вплотную к ней. Число показывает оставшиеся ходы. При нуле песок затвердеет, и понадобятся два удара. Усилители не тратят ход.</p><p>4 в ряд — ракета, 5 или угол — бомба. Нажми на них, чтобы взорвать! Смахни два соседних бонуса друг на друга для мощного взрыва. Две бомбы очистят всё поле.</p><p>Бонусы снизу убирают одну фишку, взрывают квадрат или перемешивают поле без потери хода.</p><p>За победы получай монеты и заселяй аквариум.</p>',[['Всё понятно',null,'green']])}
for(let i=0;i<27;i++){let b=document.createElement('i'),w=3+rnd(12);b.style.cssText='left:'+rnd(100)+'%;width:'+w+'px;height:'+w+'px;animation-duration:'+(7+rnd(13))+'s;animation-delay:-'+rnd(20)+'s';$('bubbles').append(b)}
$('supply').onclick=supplies;$('chart').onclick=map
if(p.round){N=p.round.N;openRound=true}
tank()

function adOptions(){
 box('Реклама и данные','<p>Прогресс сохраняется в браузере и при доступности в хранилище ВК. Реклама обрабатывается платформой ВК. Можно играть без рекламы. Для ребёнка решение принимает родитель.</p>',[['Разрешить рекламу',()=>window.LagunaAds.setConsent(true),'green'],['Играть без рекламы',()=>window.LagunaAds.setConsent(false)]])
}
window.addEventListener('vkvisibility',()=>{if(window.gameHost.paused)audio?.suspend().catch(()=>{})})
void 0