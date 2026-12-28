'use strict';
const $=q=>document.querySelector(q),can=$('canvas'),ctx=can.getContext('2d'),shade=$('#shade'),panel=$('section'),W=440,H=896;
const names=['Домик','Конверт','Парус','Бабочка','Мельница','Кристалл','Ракета','Мост','Лабиринт','Сейф','Рельсы','Фонарь','Колесо','Тоннель','Семафор','Котёл','Вокзал','Поршни','Экспресс','Депо'],eng=['Cottage','Envelope','Sailboat','Butterfly','Windmill','Crystal','Rocket','Bridge','Maze','Vault','Tracks','Lantern','Wheel','Tunnel','Signal','Boiler','Station','Pistons','Express','Depot'];
// Each beam is defined by two endpoints and an optional centre fastener.
const levels=[
'2326 4346 1353 1316 5356 1656+ 0330 3063', 
'0363 0666 0306 6366 0134 6134 0103 6163 0161',
'1666 3036+ 2430 0424 3041 4164 3464 0406 6466 0464+',
'3036+ 0332 6332 0334 6334 0105 6165 0122 6142 0524 6544 2131 3141',
'1335 5335 3036+ 0363+ 0311 1151 5163 6355 5515 1503 3033 3336',
'0316 1663 6310 1003 1050 1656 5063 6356 3036+ 0363+ 1133 5133 1533 5533',
'2536 4536 2161 1151 0523 6543 2521 4541 3036+ 2545 2141 2130 4130 2343 2434 3444',
'0666+ 0060+ 0306 6366 0003 6063 0330 6330 0336 6336 1115 5155 1353+ 1151 1555 3036+',
'0060+ 6066+ 6606+ 0600+ 1151 5155 5515 1511 2242 4244 4424 3235 0353+ 6131 2630 4045 0512 6552',
'0060+ 6066+ 6606+ 0600+ 0066+ 6006+ 1151+ 5155+ 5515+ 1511+ 2242 4244 4424 2422 3036+ 0363+ 0134 6134 0532 6532 1235 5235',
'1016+ 5056+ 0600 6066 0161+ 0363+ 0565+ 2031 3140 2435 3544 2233 3342 1122 5142',
'3036+ 1353+ 1555+ 1315 5355 1130 3051 0311 5163 0315 6355 1536 5536 2224 4244 2242 2444 1032 5032',
'0363+ 3036+ 1155+ 5115+ 0330 3063 6336 3603 0311 1130 3051 5163 6355 5536 3615 1503 2242 4244 4424 2422',
'0060+ 0006+ 6066+ 0666+ 0624 6644 2422 4442 2242 1612 5652 1211 5251 1130 5130 1555+ 0363+ 3036+ 0022 6042',
'2026+ 4046+ 1656+ 1151+ 1115 5155 1353+ 2432 4432 2244 4224 0306 6366 0130 6130 0536 6536 0363+ 1122 5142 1534 5534',
'0330 3063 6336 3603 0151+ 1565+ 0006+ 6066+ 1155+ 5115+ 1214 5254 1252+ 1454+ 2026+ 4046+ 2242 2444 0133 6133 0533 6533',
'0666+ 0161+ 0106+ 6166+ 1612 5652 2623 4643 1252+ 1353+ 1555+ 0330 6330 0032 6032 3036+ 0514 1425 2545 4554 5465 1133 5133',
'0006+ 6066+ 1155+ 5115+ 0066+ 6006+ 0060+ 0666+ 2125+ 4145+ 1151 1555 0332 6332 0334 6334 2233 4233 2433 4433 1335 5335 3036+',
'0363+ 0666+ 0503 6365 0565+ 1114 3134 5154 1151+ 0030 3061 6063 0134 4154 2442 4244 1426 2634 3446 4654 0022 2042 4062 1252+ 2325 4345',
'0060+ 6066+ 6606+ 0600+ 0066+ 6006+ 1151+ 5155+ 5515+ 1511+ 0330 3063 6336 3603 2026+ 4046+ 0161+ 0565+ 1234 5234 1432 5432 2244 4224 0363+ 3036+ 1335 5335'
];
names.push(...'Иней Снежинка Полюс Сосульки Метель Мороз Ледник Крига Торосы Криостат Скоба Звенья Засов Подвес Тиски Сцепка Клешня Затвор Ключи Хранилище Винт Лопасти Штурвал Разворот Турбина Маяк Причал Водоворот Фарватер Флагман'.split(' '));
eng.push(...'Frost Snowflake Pole Icicles Blizzard Chill Glacier Iceberg Ridges Cryostat Clamp Links Bolt Hanger Vice Coupling Claw Latch Keys Treasury Rotor Blades Helm Pivot Turbine Beacon Quay Whirlpool Channel Flagship'.split(' '));
const sections=['0060 0666 0006 6066','0330 3063 6336 3603','1151 1555 1115 5155','0066+ 6006+ 0363+ 3036+','1032 5032 1634 5634','0123 2365 0543 4361','0013 1306 6053 5366','2026 4046 0262 0464','1130 5130 1536 5536','0110 5061 0516 6556','0235 3562 0431 3164','1254 5214 2154 4512','0033 3360 0633 3366','1322 2253 5324 2413','1234 5234 1432 5432','1135 5135 1531 5531','2125+ 4145+ 1252+ 1454+'];
for(let k=0;k<30;k++){
 let chapter=Math.floor(k/10),fin=k%10===9,ids=new Set([k%4,4+k%6,10+k%7]);
 for(let j=0;ids.size<4+chapter+(fin?2:k%10>=6?1:0);j++)ids.add((k*7+5*j+2)%17);
 let cap=['1151 1555','1115 5155','0121 4565','1021 5645','1252 1454','0022 6644','1131 3555','0112 6554','1130 5536','0020 4666'][k%10];
 levels.push([...ids].map(i=>sections[i]).join(' ')+' '+cap)
}
let undos,turned=-1000;
const seeds={};
const finalStage=()=>idx%10===9,limit=()=>(finalStage()?6:7)+(bonusSlot?1:0);
function specials(A,B,n){
 let budget=2+Math.floor(n%10/2)+(n%10===9?3:0);
 for(let b of B.slice().reverse()){
  if(budget<=0)break;
  let group=b.ids.map(i=>A[i]).sort((a,b)=>a.rank-b.rank),a=group[group.length-1],first=group[0];
  if(n>=30&&(budget%3!==0||b.id===B.length-1)){a.link=first.id;first.key=true}
  else {a.ice=A.filter(v=>v!==a&&Math.hypot(v.x-a.x,v.y-a.y)<=118&&v.b>=b.id).map(v=>v.id);if(!a.ice.includes(first.id))a.ice.push(first.id)}
  a.magnet=first.magnet=false;budget--
 }
}
const frozen=(q,a)=>a.ice&&!a.ice.some(i=>q.gone[i]),chained=(q,a)=>a.link!=null&&!q.gone[a.link];
function bar(x,y){let u=Math.abs(x-220),v=Math.abs(y-460);if(s.vertical)[u,v]=[v,u];return idx>=40&&u>=27&&u<=187&&v<25}
function rotate(){s.vertical=!s.vertical;turned=now();selected=-1;dirty=true;chime([380,620],.05)}
function rotor(t){
 if(idx<40)return;
 let p=Math.max(0,Math.min(1,(t-turned)/190));if(p<1)dirty=true;
 at(220,460,()=>{for(let side of [-1,1])at(0,0,()=>{
 box(28,-21,156,46,16,'#06162b');box(28,-22,156,42,16,grad(-22,42,'#e1faff','#708cae','#345580'),'#14263b',2);
 box(35,-16,142,30,11,'#172d4a');for(let x of [49,160])circle(x,-1,6,'#ffb32f','#ffef99',2);
 at(105,-1,()=>txt('↻  90°',0,0,20,'#fff5bf'),side===1?0:pi)
 },side===1?0:pi)},(s.vertical?1:0)*pi/2-(1-p)**3*pi/2)
}
function badge(a){
 let {x,y}=a;
 if(frozen(s,a)){circle(x,y,21,'#96edff9e','#edffff',3);at(x,y,()=>{for(let i=0;i<6;i++)at(0,0,()=>{line(0,0,0,15,'#fff',3);line(-4,8,0,11,'white',2);line(4,8,0,11,'white',2)},pi*i/3)})}
 if(chained(s,a)||a.key&&bolts.some(v=>v.link===a.id&&!s.gone[v.id])){
 circle(x,y,21,null,'#ffdc59',3);
 at(x+12,y+11,()=>{circle(0,0,12,'#172642','#ffdb56',2);
 if(a.key){circle(-3,-3,3,null,'#ffd457',2);line(0,0,6,6,'#ffd457',3);line(3,3,5,1,'#ffd457',2)}
 else{circle(0,-3,4,null,'#ffdc59',2);box(-6,-2,12,8,2,'#ffdc59')}})
 }
}
function guide(){
 if(!s.used&&idx>=40)return T('Нажми ↻, чтобы повернуть планку','Tap ↻ to rotate the bar');
 if(!s.used&&idx>=30)return T('Сними ключ на цепи, чтобы открыть замок','Remove the key to open its lock');
 if(!s.used&&idx>=20)return T('Сними соседний шуруп, чтобы растопить лёд','Remove a nearby screw to melt ice');
 if(finalStage()&&!s.used)return T('Финал главы · 2 отмены и 1 ячейка','Final · 2 undos and 1 extra slot');
 return ''
}

const palette=[['#ffaba2','#ff5057','#b81737','#680d2a'],['#9befff','#25b6ff','#1763d0','#103776'],['#fff2a1','#ffca28','#e4780b','#944208'],['#abffd6','#22d692','#00866d','#035047'],['#e6bfff','#b07bff','#7136ce','#401781'],['#ffc0e4','#ff64be','#c02683','#771358']];
const woods=[['#ff9b72','#ef5544','#9c2831'],['#93e4ff','#4598d4','#1d538a'],['#ffe399','#eba249','#a55829'],['#a3f6d5','#35b79e','#16635a'],['#d0b1ff','#9264d6','#563584'],['#fff5cd','#ebce96','#ad7644']];
const clone=x=>JSON.parse(JSON.stringify(x));
let race=false,key,pref;
const profiles={};
function loadMode(isRace){
 race=isRace;key=race?'arch-bolts-race-03':'arch-bolts-01';
 pref=profiles[key]=Object.assign({en:!/^ru/i.test(window.locale||'en'),sound:true,vibe:true,done:[],n:0},profiles[key]);
 if(!Array.isArray(pref.done))pref.done=[];
 if(!Number.isSafeInteger(pref.coins)||pref.coins<0)pref.coins=0;
 if(!Number.isInteger(pref.n)||pref.n<0||pref.n>=50)pref.n=0;
 document.documentElement.lang=pref.en?'en':'ru';
}
function switchMode(isRace){
 let language=pref.en,sound=pref.sound,vibe=pref.vibe;
 loadMode(isRace);Object.assign(pref,{en:language,sound,vibe});document.documentElement.lang=language?'en':'ru';
 start(pref.n);if(race&&(!pref.begin||pref.finish!=null))racePanel()
}
function choose(){
 modal(T('Шурупчики','Screw Workshop: Clock and Steam'),'<p>'+T('50 уровней · 5 моделей · v3.0.11','50 levels · 5 models · v3.0.11')+(workshopStart.sessionOnly?T('<br>Без сохранения','<br>Guest mode'):'')+'</p>',[
 [T('Обычная игра','Normal game'),hide],
 [T('Вызов на время','Time challenge'),()=>switchMode(true)],
 [T('Мастерская','Workshop'),()=>shop(Math.floor(idx/10),choose)],...storeAction(choose),
 [T('Связь и реклама','Connection & ads'),()=>diagnostics(choose)],
 [pref.en?'Русский':'English',()=>{pref.en=!pref.en;document.documentElement.lang=pref.en?'en':'ru';dirty=true;save();choose()}]],hide,
 '<div class="star" style="font-size:36px">⚙</div>')
}
const remoteKeys=['arch-bolts-01','arch-bolts-race-03'];
let loaded=false,oldRace;
function persist(k,v){screwVK.save(k,v)}
function save(){pref.saved=Date.now();persist(key,pref)}
function signal(event){}
const T=(ru,en)=>pref.en?en:ru, title=()=> (pref.en?eng:names)[idx];
let idx=0,beams,bolts,order,total,s,hist,fall,flies,stars,selected,msg,until,lock,ac,buttons=[],last=0,dirty=true,confetti=[],tutorial=false,pending='',soundLast=0;
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function geom(n){
 let r=rng(9812+n+(seeds[n]||0)+(n===12?30:0)),B=[],A=[];
 for(let code of levels[n].split(' ')){
  let [x,y,u,v]=code.slice(0,4).split('').map(Number).map(a=>(a-3)*53);
  let length=Math.hypot(u-x,v-y),angle=Math.atan2(v-y,u-x),id=B.length;
  let b={x:220+(x+u)/2,y:460+(y+v)/2,angle,length,id,mat:n===0?[3,3,5,2,2,1,0,0][id]:(id*5+n+Math.floor(id/3))%6,ids:[]};
  B.push(b);for(let t of !length?[0]:code.endsWith('+')?[0,.5,1]:[0,1]){
   b.ids.push(A.length);A.push({id:A.length,b:id,x:220+x+(u-x)*t,y:460+y+(v-y)*t,d:(t-.5)*length})
  }
 }
 // Make the fastener count a multiple of three.
 for(let b of B.slice().reverse())if(A.length%3&&b.length>=100&&b.ids.length===2){
  b.ids.push(A.length);A.push({id:A.length,b:b.id,x:b.x,y:b.y,d:0})
 }
 if(A.length%3)throw Error(n);
 for(let a of A)a.cover=B.filter(b=>{
  let x=a.x-b.x,y=a.y-b.y,c=Math.cos(b.angle),d=Math.sin(b.angle);
  return b.id>a.b&&Math.abs(c*x+d*y)<b.length/2+39&&Math.abs(c*y-d*x)<40
 }).map(b=>b.id);
 let gone=new Set(),path=[];
 while(path.length<A.length){
  let Q=A.filter(a=>!gone.has(a.id)&&a.cover.every(i=>B[i].ids.every(j=>gone.has(j))));
  let a=Q[Math.floor(r()*Q.length)];gone.add(a.id);path.push(a.id)
 }
 let count=A.length/3,colors=Math.min(6,[3,3,4,4,5,5,5,6,6,6][n]||6),O=Array.from({length:count},(_,i)=>(i+n)%colors);
 // Mix triples along a valid removal order. The first two boxes always fit the first move.
 let C=[].concat(...O.map(c=>[c,c,c]));
 for(let i=0;i<C.length;i+=6){for(let j=Math.min(i+5,C.length-1);j>i;j--){let k=i+Math.floor(r()*(j-i+1));[C[k],C[j]]=[C[j],C[k]]}}
 for(let i=6;i<C.length;i+=6)for(let k=0;k<Math.min(3,Math.floor(n/2),C.length-i);k++) [C[i+k],C[i-1-k]]=[C[i-1-k],C[i+k]];
 path.forEach((v,i)=>{A[v].color=C[i];A[v].rank=i});
 if(n>=3){
 // A visible pair introduces magnetism. Preserve all colour totals.
 let top=A.filter(a=>!a.cover.length).sort((a,b)=>a.rank-b.rank);
 for(let a of top.slice(0,2)){
 let other=A.find(v=>v.color===O[0]&&!v.magnet);
 if(other){[a.color,other.color]=[other.color,a.color];a.magnet=true}
 }
 for(let a of A)if(a.rank>4&&a.rank%(n>=10?5:9)===0)a.magnet=true
 }
 let cache=B.filter(b=>b.ids.length===2&&b.length>=100).sort((a,b)=>Math.max(...a.ids.map(i=>A[i].rank))-Math.max(...b.ids.map(i=>A[i].rank)))[0]||B[B.length-1];
 if(n>=20)specials(A,B,n);cache.secret=true;
 return {B,A,O,path}
}
function start(n){
 bonusSlot=false; idx=n;turned=-1000;undos=finalStage()?2:n>=20?4:Infinity;const changed=pref.n!==n;pref.n=n;if(changed||race||n||pref.done.length||pref.coins)save();let g=geom(n);beams=g.B;bolts=g.A;order=g.O;total=bolts.length;
 s={gone:bolts.map(()=>false),boxes:order.slice(0,2).map(c=>({c,num:0})),next:2,wait:[],max:5,used:0,hints:3,found:false};
 hist=[];tutorial=n===0&&!pref.done.includes(0);resetFx();hide()
}
function resetFx(){fall=[];flies=[];stars=[];confetti=[];selected=-1;msg='';until=0;lock=0;pending='';dirty=true}
const alive=(q,b)=>b.ids.some(i=>!q.gone[i]), free=(q,a)=>!q.gone[a.id]&&!chained(q,a)&&!frozen(q,a)&&!a.cover.some(i=>alive(q,beams[i]));
function partner(q,a){
 if(!a.magnet)return null;
 let target=bolts.find(v=>v!==a&&v.color===a.color&&free(q,v)&&(idx<40||Math.abs(v.x-220)>25&&Math.abs(v.y-460)>25));
 if(!target)return null;
 let tmp=clone(q);single(tmp,a);single(tmp,target);
 return tmp.wait.length<tmp.max?target:null
}
function step(q,a,animate=false){
 let pair=partner(q,a);
 if(pair&&animate){tell(T('Магнит · два за один ход!','Magnet · double move!'));chime([780,990],.06);for(let i=1;i<9;i++)burst(a.x+(pair.x-a.x)*i/9,a.y+(pair.y-a.y)*i/9,'#73ffff',2)}
 for(let v of pair?[a,pair]:[a]){
 single(q,v,animate);
 let b=beams[v.b];
 if(!alive(q,b)){
 if(animate){let spin=(v.d>0?-1:1)*(1.65+Math.random()*.9);fall.push({b,time:now()+35,w:spin,v:spin*14});chime([145,107],.047,.07,.17,.11)}
 if(b.secret){q.found=true;if(animate){q.hints++;tell(T('Тайник! +1 подсказка','Secret! +1 hint'));chime([784,988,1175,1568],.07);burst(b.x,b.y,'#ffb800',32,105)}}
 }
 }
}
function single(q,a,animate=false){
 q.gone[a.id]=true;q.used++;
 let c=a.color,i=q.boxes.findIndex(b=>b&&b.c===c),dest=i<0?pocket(q.wait.length):socket(i,q.boxes[i].num);
 if(animate){flies.push({c,from:a,to:dest,start:performance.now(),duration:235});burst(a.x,a.y,palette[c][0],6)}
 if(i<0)q.wait.push(c);else q.boxes[i].num++;
 let clean=true,chain=0;
 while(clean){
  clean=false;
  for(let k=0;k<2;k++){
   let b=q.boxes[k];if(!b)continue;
   if(b.num===3){
    if(animate){for(let f of flies)if(f.to.y===132&&Math.abs(f.to.x-(112+216*k))<90)f.done=true;burst(112+216*k,125,palette[b.c][1],14,190);chime([660,880,1100],.07,.04,.16,.19)}
    q.boxes[k]=q.next<order.length?{c:order[q.next++],num:0}:null;clean=true;continue
   }
   let j=q.wait.indexOf(b.c);
   if(j>=0){
    if(animate){
     const prior=flies.find(f=>f.to.y===212&&f.to.x===pocket(j).x);
     if(prior)prior.to=socket(k,b.num);
     else flies.push({c:b.c,from:pocket(j),to:socket(k,b.num),start:performance.now()+80+chain++*30,duration:165});
     for(let f of flies)if(f.to.y===212&&f.to.x>pocket(j).x)f.to.x-=spacing();
    }
    q.wait.splice(j,1);b.num++;clean=true
   }
  }
 }
}
function recommend(){
 let budget=700,seen=new Set();
 function find(q){
  if(q.used===total)return true;
  if(q.wait.length>=q.max||--budget<0)return false;
  let active=a=>q.boxes.some(b=>b&&b.c===a.color);
  let choices=bolts.filter(a=>free(q,a)).sort((a,b)=>active(b)-active(a)||a.rank-b.rank);
  let key=q.gone.map(Number).join('')+q.boxes.map(b=>(b&&b.c)+'-'+(b&&b.num)).join();if(seen.has(key))return false;seen.add(key);
  for(let a of choices){let p=clone(q);step(p,a);if(find(p)!==false)return a.id;if(budget<=0)break}
  return false
 }
 return find(s)
}
function socket(i,j){return {x:62+i*216+j*50,y:132}}
function spacing(){return s.max>=7?43:50}
function pocket(j){return {x:190+(j-(s.max-1)/2)*spacing(),y:212}}
let C=ctx;const pi=Math.PI,now=()=>performance.now();
function box(x,y,w,h,r,col,stroke,l=1){
 C.beginPath();C.roundRect(x,y,w,h,r);paint(col,stroke,l)
}
function paint(col,stroke,l){if(col){C.fillStyle=col;C.fill()}if(stroke){C.strokeStyle=stroke;C.lineWidth=l;C.stroke()}}
function circle(x,y,r,col,stroke,l=1){C.beginPath();C.arc(x,y,r,0,2*pi);paint(col,stroke,l)}
function line(x,y,u,v,col,l=1){C.beginPath();C.moveTo(x,y);C.lineTo(u,v);paint(null,col,l)}
function grad(y,h,...colors){let g=C.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
function txt(str,x,y,size,color='#fff',weight=800,align='center'){C.font=weight+' '+size+'px Arial,sans-serif';C.textAlign=align;C.textBaseline='middle';C.fillStyle=color;C.fillText(str,x,y)}
function at(x,y,f,rot=0,sc=1){C.save();C.translate(x,y);C.rotate(rot);C.scale(sc,sc);f();C.restore()}
const paths={
 menu:'M-12 -9H12 M-12 0H12 M-12 9H12',
 reset:'M-11 -3A12 12 0 1 1 -10 7 M-12 -13V-3H-2',
 undo:'M-14 -5H3Q14 -5 14 5Q14 14 3 14H-6 M-5 -14L-14 -5L-5 4',
 hint:'M-6 7C-6 2 -12 1 -12 -5A12 12 0 0 1 12 -5C12 1 6 2 6 7Z M-4 12H4 M-2 17H2 M0 6V-1M-4 -5L0 -1L4 -5',
 plus:'M-13 0H13 M0 -13V13',
 star:'M0 -15L4 -5L15 -4L7 3L9 14L0 9L-9 14L-7 3L-15 -4L-4 -5Z',
 tick:'M-11 -1L-3 7L11 -8'
};
function icon(k,x,y,s=1,col='white'){at(x,y,()=>{C.strokeStyle=col;C.lineWidth=3.5;C.stroke(new Path2D(paths[k]))},0,s)}
function button(x,y,w,h,f){buttons.push({x,y,w,h,f})}
function raised(x,y,w,h,r,colors){
 box(x,y+5,w,h,r,'#05132792');box(x,y+3,w,h,r,colors[2]);box(x,y,w,h,r,grad(y,h,colors[0],colors[1]),'#071b3280',1.4);box(x+2,y+2,w-4,h-4,r-2,null,'#ffffff3b',1.5)
}
function screw(x,y,k,r=19,angle=0){
 const p=palette[k];at(x,y,()=>{
 circle(0,3,21,'#08132f88');circle(0,1,20.5,p[3]);circle(0,-1,19.5,grad(-21,40,p[0],p[1],p[2]),'#ffffff9c',1);
 let g=C.createRadialGradient(-5,-10,1,0,0,18);g.addColorStop(0,p[0]);g.addColorStop(.52,p[1]);g.addColorStop(1,p[2]);
 circle(0,-1,16,g,p[2],1.3);C.beginPath();C.arc(0,-1,17,3.8,5.25);paint(null,'#ffffffaa',1.8);
 at(0,-1,()=>{for(let i of [1.4,0]){
 let col=i?'#ffffff85':p[3];box(-3,-10+i,6,20,1.4,col);box(-10,-3+i,20,6,1.4,col)
 }},angle+.22)
 },0,r/20)
}
function slot(x,y,r,col='#10233c'){circle(x,y+1.6,r+1,'#ffffff55');circle(x,y,r,col);circle(x,y+2,r-3,'#00000035');C.beginPath();C.arc(x,y,r-2,.3,2.85);paint(null,'#ffffff21',2)}
function toolbox(i,time){
 let b=s.boxes[i],x=16+i*216,y=89,p=b?palette[b.c]:['#497494','#325070','#213456','#192b46'];
 at(x,y,()=>{
 box(56,-8,80,30,9,p[3]);box(61,-6,70,25,7,p[1]);box(71,-1,50,16,5,'#112742');
 raised(0,0,192,75,16,[p[0],p[1],p[3]]);box(0,16,192,5,1,p[2]);box(1,10,190,8,2,p[1]);
 for(let z of [16,158]){box(z,9,18,14,3,p[3]);box(z+1,8,16,13,3,grad(8,13,'#fff','#93a8bf'));line(z+5,16,z+13,16,'#3b516c',2)}
 box(17,24,158,43,20,p[2]);line(45,4,147,4,'#ffffff6b',2);
 for(let j=0;j<3;j++){slot(46+50*j,43,19,p[3]);if(b&&j<b.num&&!flies.some(f=>!f.done&&f.to.x===x+46+50*j&&f.to.y===132))screw(46+50*j,43,b.c,16)}
 if(!b)icon('tick',96,42)
 })
}
function drawBeam(b,falling=false){
 const l=b.length/2+25,m=woods[b.mat],a=b.angle;
 at(b.x,b.y,()=>{
 let sy=6*Math.cos(a),sx=6*Math.sin(a);
 box(-l+sx,-25+sy+2,l*2,53,14,'#030f244d');box(-l+sx,-25+sy,l*2,50,13,m[2],'#081423',2);
 box(-l,-25,l*2,50,13,grad(-25,50,m[0],m[1],m[1]),'#102035',1.5);
 box(-l+2,-23,l*2-4,46,11,null,'#ffffff63',1.6);
 line(-l+13,-22,l-13,-22,'#ffffff59',2);
 for(let j=0;j<7;j++){
 let t=7*j-20;
 C.beginPath();C.moveTo(-l+12,t);C.bezierCurveTo(-l*.3,t+4,l*.5,t-5,l-12,t+1);paint(null,j%2?'#ffffff20':'#50220d13',1.3)
 }
 for(let id of b.ids){let d=bolts[id].d;slot(d,0,10,'#0c2036');circle(d,0,6,'#08192e')}
 if(!falling&&b.ids.some(i=>chained(s,bolts[i])))for(let d=-b.length/2+21;d<b.length/2-19;d+=12)box(d-7,-4,15,8,4,'#584022','#ffdc6b',2);
 if(b.secret&&!falling){at(0,0,()=>{box(-13,-10,26,21,5,'#84441c','#fff0ad',2);box(-12,-9,24,8,3,'#ffb531');box(-4,-4,8,10,2,'#ffdc62');circle(0,0,2,'#723209')},-a)}
 },a)
 if(!falling)for(let id of b.ids){let a=bolts[id];if(s.gone[id])continue;
 circle(a.x,a.y+1,22,'#0b172b80');circle(a.x,a.y,21,grad(a.y-21,42,'white','#7389a0'),'#17304e',1);
 screw(a.x,a.y,a.color,19.8);
 if(a.magnet){circle(a.x,a.y,22,null,'#8ffaff',2.5);
 at(a.x,a.y,()=>{circle(0,0,14,palette[a.color][3]);C.beginPath();C.arc(0,0,7,0,pi);paint(null,'#6ffaff',5);for(let x of [-7,7]){line(x,0,x,-6,'#6ffaff',5);line(x,-6,x,-8,'white',5)}},-.42)}
 badge(a);if(a.cover.some(i=>alive(s,beams[i])))circle(a.x,a.y,21,"#07172dc2")
 }
}
function drawBack(){
 box(0,0,W,H,0,grad(0,H,'#163659','#0c213e','#132d51'));
 box(10,253,420,427,25,'#0a1a33','#47668a',1.4);
 box(14,258,412,417,21,grad(258,417,'#214c72','#193c60','#153657'),'#08192b',3);
 C.save();C.beginPath();C.roundRect(15,259,410,414,21);C.clip();
 for(let j=-9;j<=9;j++){let i=220+j*26.5,y=460+j*26.5;line(i,260,i,673,'#b3eaff0b');line(15,y,425,y,'#b3eaff0b')}
 for(let a=-4;a<=4;a++)for(let d=-4;d<=4;d++){let x=220+a*53,y=460+d*53;circle(x,y+1,4,'#9ccfff33');circle(x,y,4,'#071c3470')}
 C.restore();
 for(let x of [32,408])for(let y of [277,656]){slot(x,y,8);circle(x,y,6,grad(y-6,12,'#90aec3','#536b91'));line(x-3,y+3,x+3,y-3,'#152c49',2)}
 for(let i=0;i<8;i++){let x=186+i*9;line(x,666,x+4,660,'#8eb4cd44',4)}
}
function drawUI(t){
 for(let [x,k,f] of [[17,'menu',menu],[371,'reset',restart]]){
 raised(x,13,52,48,15,['#42658b','#274869','#0b1c33']);icon(k,x+26,37,.9);button(x,9,53,60,f)}
 if(race){txt(T('ВЫЗОВ · ','RACE · ')+(idx+1)+'/50 · '+title(),220,21,15,'#cbeaff');txt(duration(elapsed()),220,48,27,'#ffde72')}else{
 txt((finalStage()?T('★ ФИНАЛ ','★ FINAL '):T('УРОВЕНЬ ','LEVEL '))+(idx+1)+' / 50',220,24,14,'#9dc5e9');
 txt(title(),220,49,26,'#fff',900)}
 box(94,68,252,6,3,'#071934');if(s.used)box(94,68,252*s.used/total,6,3,grad(68,6,'#ffec91','#ffbb33'));
 toolbox(0,t);toolbox(1,t);
 let w=spacing()*s.max+12;
 box(190-w/2,182,w,61,23,'#0b1d37','#335375',2);
 for(let j=0;j<s.max;j++){let {x,y}=pocket(j);slot(x,y,21,'#06162b');if(j<s.wait.length&&!flies.some(f=>f.to.x===x&&f.to.y===212))screw(x,y,s.wait[j],18)}
 let part=Math.floor(idx/10),showOffer=canOffer();
 let workshopWidth=showOffer?235:404;
 raised(18,832,workshopWidth,52,16,['#42d9c0','#087c89','#044351']);
 at(showOffer?44:52,858,()=>{
 C.fillStyle='#ffde75';C.fill(new Path2D('M-3 -5A10 10 0 0 1 10 -16L3 -9L9 -3L16 -10A10 10 0 0 1 4 3L-9 16A5 5 0 0 1 -16 9Z'));
 circle(-12,12,2,'#174965')
 });
 txt(T('Мастерская','Workshop'),showOffer?124:186,858,showOffer?19:24);
 box(showOffer?184:295,841,showOffer?60:79,34,13,'#063b53aa','#98fff070');
 txt(parts(part)+'/10',showOffer?214:335,858,showOffer?17:19,'#fff3b6');
 if(!showOffer)at(397,858,()=>{C.strokeStyle='white';C.lineWidth=3.5;C.stroke(new Path2D('M-4 -8L4 0L-4 8'))});
 button(14,829,workshopWidth+8,62,()=>shop(part));
 at(400,212,()=>{circle(0,0,21,'#102941','#427495',2);if(s.found)icon('tick',0,0,.8,'#6ef7bd');else {box(-13,-10,26,21,5,'#84441c','#fff0ad',2);box(-12,-9,24,8,3,'#ffb531');box(-4,-4,8,10,2,'#ffdc62');circle(0,0,2,'#723209')}});
 button(375,174,63,74,()=>tell(s.found?T('Тайник открыт','Secret found'):T('Освободи планку с сундуком','Free the plank with the chest')));
 let hint=msg&&until>t?msg:guide()?guide():tutorial?T('Нажми на шуруп цвета коробки','Tap a screw that matches a box'):!s.used&&idx===3?T('Магнит притянет открытый шуруп того же цвета','Magnets pull a free screw of the same colour'):!s.found&&idx<3?T('Сними планку с сундуком за подсказку','Free the chest plank for a hint'):T('Снято ','Removed ')+s.used+' / '+total;
 txt(hint,220,701,16,until>t||tutorial?'#ffe593':'#c3dff7');
 let labels=[T('Назад','Undo'),T('Подсказка','Hint'),race?T('Ячейка','Slot'):T('Ячейка','Slot')+' · 🪙 '+pref.coins];
 for(let i=0;i<3;i++){let x=76+i*144,y=759,off=i===0?!hist.length||!undos:i===1?!s.hints&&!showOffer:s.max>=limit()&&(race||bonusSlot||!showOffer&&pref.coins<slotCost);
 C.save();if(off)C.globalAlpha=.5;
 let colors=[['#6fb9ff','#2472d1','#184483'],['#ffec8a','#ffb627','#ae5913'],['#6de5ce','#129c93','#086063']][i];
 raised(x-46,y-32,92,62,18,colors);
 icon(['undo','hint','plus'][i],x,y-1,1.04,i===1?'#704009':'white');
 if(i||isFinite(undos)){circle(x+40,y-25,14,'#112b48','#93bcd2',1.5);txt(!i?undos:i===1?(showOffer&&!s.hints?'+3':s.hints):limit()-s.max,x+40,y-25,15)}
 txt(labels[i],x,811,15);C.restore();button(x-60,y-38,120,105,[undo,hintMove,extra][i])
 }
 if(showOffer){
  raised(265,832,157,52,16,['#557ab4','#294977','#122947']);
  txt(T('▶ Бонусы','▶ Bonuses'),343,848,19,'#ffde72');
  txt(T('за рекламу','Watch an ad'),343,869,14,'#e1efff');
  button(263,829,163,62,bonusPanel)
 }
}
function burst(x,y,col,n,delay=0){
 for(let i=0;i<n;i++){let a=Math.random()*2*pi,v=50+Math.random()*160;stars.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,col:i%2?col:'#fff4b1',time:now()+delay})}
}
let surface,stamp='';
function paintField(){
 const version=idx+'|'+s.gone.join('')+'|'+can.width+'|'+can.height;
 if(stamp!==version){
  if(!surface)surface=document.createElement('canvas');
  if(surface.width!==can.width||surface.height!==can.height){surface.width=can.width;surface.height=can.height}
  C=surface.getContext('2d');C.setTransform(ctx.getTransform());C.lineCap='round';C.lineJoin='round';
  drawBack();for(let b of beams)if(alive(s,b))drawBeam(b);
  C=ctx;stamp=version
 }
 C.save();C.setTransform(1,0,0,1,0,0);C.drawImage(surface,0,0);C.restore()
}
function frame(t){
 requestAnimationFrame(frame);if(ad||paused&&firstPaint)return;
 if(!dirty&&!fall.length&&!flies.length&&!stars.length&&!pending&&selected<0&&!tutorial&&!msg)return;
 dirty=false;buttons=[];C.lineCap='round';C.lineJoin='round';paintField();rotor(t);drawUI(t);targets();
 if(msg&&t>until)msg='';
 if(selected>=0||tutorial){
  let a=selected>=0?bolts[selected]:bolts.find(v=>free(s,v)&&s.boxes.some(b=>b&&b.c===v.color));
  if(a){let k=(Math.sin(t/205)+1)/2;circle(a.x,a.y,23+5*k,null,'#fff6b8',3);circle(a.x,a.y,27+6*k,null,'#fff4be66',2)}
 }
 C.save();C.beginPath();C.roundRect(13,254,414,423,25);C.clip();
 fall=fall.filter(f=>{let u=(t-f.time)/1000;if(u<0)return true;
 let b={...f.b,y:f.b.y+1050*u*u+25*u,x:f.b.x+f.v*u,angle:f.b.angle+f.w*u};
 drawBeam(b,true);return b.y<920});
 C.restore();
 flies=flies.filter(f=>{
 let u=(t-f.start)/f.duration;if(u<0){screw(f.from.x,f.from.y,f.c,17);return true}
 if(u>=1){dirty=true;return false}
 let v=Math.max(0,(u-.15)/.85),m=v*v*(3-2*v),x=f.from.x+(f.to.x-f.from.x)*m,y=f.from.y+(f.to.y-f.from.y)*m-40*Math.sin(v*pi);
 screw(x,y,f.c,(19+5*Math.sin(pi*u)-3*m)*(f.done?1-m:1),-u*pi*3);return true
 });
 stars=stars.filter(f=>{let u=(t-f.time)/1000;if(u<0)return true;if(u>.55){dirty=true;return false}at(f.x+f.vx*u,f.y+f.vy*u+275*u*u,()=>box(-2,-4,4,8,2,f.col),u*9,1-u/.56);return true});
 if(pending&&t>=lock&&shade.hidden){let p=pending;pending='';p==='win'?win():lost()}
 if(!firstPaint){firstPaint=true;requestAnimationFrame(markReady)}
}
const samples=new Map(),pitches=[180,290,395,520,660,780,990,1175,1568];
function unlock(){
 if(window.adMute)return;
 try{
  if(!ac){
   ac=new(window.AudioContext||window.webkitAudioContext)();
   for(const pitch of pitches)samples.set(pitch,fetch(pitch+'.mp3')
    .then(r=>r.arrayBuffer()).then(raw=>ac.decodeAudioData(raw)).catch(()=>null))
  }
  if(ac.state==='suspended')soundSync()
 }catch{}
}
function chime(notes,gap=.065,gain=.043,dur=.15,delay=0){
 if(!ac||window.adMute||!pref.sound||document.hidden)return;
 const time=ac.currentTime+delay;
 notes.forEach((hz,i)=>{
  const pitch=pitches.reduce((a,b)=>Math.abs(a-hz)<Math.abs(b-hz)?a:b);
  samples.get(pitch)?.then(buffer=>{
   if(!buffer||window.adMute||document.hidden)return;
   const source=ac.createBufferSource(),volume=ac.createGain();
   source.buffer=buffer;volume.gain.value=gain*10;
   source.connect(volume);volume.connect(ac.destination);source.start(time+i*gap)
  })
 })
}
function tell(a){msg=a;until=now()+1800;dirty=true}
function move(a){
 if(bar(a.x,a.y))return rotate();if(s.gone[a.id])return;
 if(!a.cover.some(i=>alive(s,beams[i]))){
 if(chained(s,a)||frozen(s,a)){let v=chained(s,a)?bolts[a.link]:a.ice.map(i=>bolts[i]).find(z=>free(s,z));
 if(v&&!bar(v.x,v.y))burst(v.x,v.y,'#ffec82',16);
 return tell(chained(s,a)?T('Сначала сними ключ на этой цепи','Remove the matching key first'):T('Сними соседний шуруп или второй на планке','Remove a neighbour or its plank mate'))}}
 if(!free(s,a)){chime([180],.04,.04);tell(T('Сначала сними планку сверху','Remove the covering plank first'));return}
 if(!s.used)signal("level_started");hist.push(clone(s));tutorial=false;selected=-1;msg='';until=0;
 let b=beams[a.b],was=s.wait.length;step(s,a,true);dirty=true;
 if(pref.vibe){try{if(navigator.vibrate)navigator.vibrate(12)}catch{}};
 chime([540,395,310],.034,.044,.08);chime([s.wait.length>was?280:680],0,.052,.17,.29);
 lock=now()+Math.max(245,...flies.map(f=>f.start-now()+f.duration+20));
 if(s.used===total){if(race&&idx===49){pref.finish=elapsed();pref.record=pref.best==null||pref.finish<pref.best;if(pref.record)pref.best=pref.finish;pref.done=names.map((_,i)=>i);save()}lock+=380;pending='win'}
 else if(s.wait.length>=s.max)pending='lose';
 else if(s.wait.length===s.max-1)tell(T('Осталась одна ячейка!','One slot left!'));
 else if(s.wait.length>was&&idx===0)tell(T('Шуруп подождёт своей коробки','It will wait for its box'));
}
function undo(){
 if(!undos)return canOffer()?bonusPanel():tell(T("Отмены закончились","No undos left"));if(!hist.length)return tell(T('Пока нет ходов','No moves yet'));
 undos--;rewind();resetFx();hide();chime([395,510])
}
function rewind(){
 let hints=Math.max(0,s.hints-(s.found&&!hist[hist.length-1].found?1:0)),max=s.max;s=hist.pop();s.hints=hints;s.max=max;
}
function hintMove(){
 if(!s.hints)return canOffer()?bonusPanel():tell(T('Подсказки закончились','No hints left'));
 let id=recommend();if(id===false){tell(T('Попробуй отменить ход','Try undoing a move'));return}
 if(bar(bolts[id].x,bolts[id].y))rotate();if(selected!==id)s.hints--;selected=id;chime([590,775]);tell(T('Нажми на выделенный шуруп','Tap the glowing screw'))
}
function extra(){
 if(s.max>=limit())return !race&&!bonusSlot?bonusPanel():tell(T('Все ячейки открыты','All slots unlocked'));
 s.max++;resetFx();hide();chime([520,660,780]);tell(T('Добавлена ячейка','Slot added'))
}
function hide(){lastKey="";shade.hidden=true;can.focus({preventScroll:true});dirty=true}
let backAction;
function modal(head,desc,acts,close=hide,top=''){
 backAction=close;shade.hidden=false;targets();panel.innerHTML=top+'<h2>'+head+'</h2>'+desc;
 acts.forEach(([label,fn],i)=>{let b=document.createElement('button');b.textContent=label;b.onclick=fn;if(!i)b.className='gold';panel.append(b)});
 panel.scrollTop=0
}
function duration(ms){
 let v=Math.max(0,Math.floor(ms/1000)),z=x=>String(x).padStart(2,'0');
 return (v>=3600?z(Math.floor(v/3600))+':':'')+z(Math.floor(v/60)%60)+':'+z(v%60)
}
function elapsed(){return pref.finish!=null?pref.finish:(pref.begin?Math.max(0,(raceHold??Date.now())-pref.begin):0)}
function beginRace(){
 unlock();pref.done=[];pref.begin=Date.now();pref.finish=null;pref.record=false;start(0);chime([440,660,880])
}
function racePanel(){
 let finished=pref.finish!=null;
 let head=finished?T('Финиш!','Finished!'):T('Вызов на время','Time challenge');
 let best=pref.best!=null?'<p>'+T('Личный рекорд','Personal best')+' · '+duration(pref.best)+'</p>':'';try{let old=oldRace;if(old&&old.best!=null)best+='<p>'+T('Рекорд на 20 уровнях','20-level best')+' · '+duration(old.best)+'</p>'}catch{}
 let content=finished?exhibit(4)+'<strong style="font-size:34px;color:#ffe17f">'+duration(pref.finish)+'</strong><br>'+T('50 из 50 уровней','50 of 50 levels')+(pref.record?'<p>'+T('Новый личный рекорд!','New personal best!')+'</p>':''):
 '<div style="background:#102944;border-radius:20px;margin:16px 0;padding:16px"><b style="font-size:38px;color:#ffdd77">00:00</b><div style="margin-top:7px">'+T('50 уровней подряд','50 levels in a row')+'</div></div><p>'+T('Кто быстрее соберёт все пять моделей? Можно пользоваться подсказками, магнитами и отменой хода.','Who can build all five models faster? Hints, magnets and undo are allowed.')+'</p><p style="font-size:14px">'+T('Время идёт даже в меню и при закрытой игре. В режиме вызова рекламы нет.','The clock runs in menus and while the game is closed. No ads in challenge mode.')+'</p>';
 modal(head,content+best,[[finished?T('Новый забег','Race again'):T('Принимаю вызов!','Start challenge'),beginRace],...(finished?[[T('Мастерская','Workshop'),()=>shop(4,racePanel)]]:[]),[T('Обычная игра','Normal game'),()=>switchMode(false)]],()=>{},'<div class="star">🏆</div>')
}
function menu(){
 modal(T('Шурупчики','Screw Workshop: Clock and Steam'),race?'<p>'+T('Вызов · уровень ','Challenge · level ')+(idx+1)+'/50<br>'+T('Секундомер идёт','Timer running')+'</p>':'<p>'+T('Выбери уровень','Choose a level')+' · '+pref.done.length+'/50<br>'+(loaded?T('Прогресс сохраняется','Saving enabled'):T('Без сохранения','Guest mode'))+' · v3.0.11'+'</p><div class="map"></div>',[
 [T('Продолжить','Resume'),hide],...storeAction(menu),...offers(),[T('Связь и реклама','Connection & ads'),()=>diagnostics()],[race?T('Обычная игра','Normal game'):T('Вызов на время','Time challenge'),()=>switchMode(!race)],[T('Мастерская','Workshop')+' · '+pref.done.length+'/50',()=>shop(Math.floor(idx/10),menu)],[T('Как играть','How to play'),help],
 [T('Звук','Sound')+' · '+(pref.sound?T('Вкл','On'):T('Выкл','Off')),()=>{pref.sound=!pref.sound;save();soundSync();chime([490,660]);menu()}],
 ...(navigator.vibrate?[[T('Вибрация','Vibration')+' · '+(pref.vibe?T('Вкл','On'):T('Выкл','Off')),()=>{pref.vibe=!pref.vibe;save();menu()}]]:[]),
 [pref.en?'Русский':'English',()=>{pref.en=!pref.en;document.documentElement.lang=pref.en?'en':'ru';msg='';dirty=true;save();menu()}]
 ]);
 if(race){let reset=document.createElement('button');reset.textContent=T('Начать вызов заново','Reset challenge');reset.onclick=()=>modal(T('Начать с нуля?','Start over?'),'<p>'+T('Текущий забег сбросится. Рекорд сохранится.','This run will be lost. Your record stays.')+'</p>',[[T('Вернуться','Back'),menu],[T('Сбросить','Reset'),beginRace]],menu);panel.append(reset);return}
 for(let n=0;n<50;n++){let b=document.createElement('button');b.textContent=n+1;b.title=(pref.en?eng:names)[n];b.className=n===idx?'gold':pref.done.includes(n)?'done':'';b.onclick=()=>start(n);$('.map').append(b)}
}
function help(){modal(T('Как играть','How to play'),'<p>'+T('Лёд тает, если снять соседний шуруп или другой конец планки. Золотой ключ открывает замок на цепи. Нажми ↻, чтобы повернуть заслонку. В финале каждой главы доступны две отмены и одна добавочная ячейка.','Melt ice by removing a neighbour or the other end. Gold keys unlock chains. Tap ↻ to turn the bar. Chapter finals allow two undos and one extra slot.')+'</p><p>'+T('За каждый уровень получишь деталь. Нажми «Мастерская», чтобы увидеть модели. Сними планку с сундуком, чтобы получить подсказку. Магнит забирает ещё один свободный шуруп того же цвета, если хватает места.','Earn one part per level. Tap Workshop to view models. Release the chest plank for a hint. Magnets collect a second exposed screw of the same colour if there is room.')+'</p><p>'+T('Нажимай на шурупы. По три шурупа одного цвета заполняют коробку. Другие цвета ждут в ячейках и сами переходят в подходящую коробку.','Tap screws. Three matching screws fill a box. Other colors wait in slots and move into matching boxes automatically.')+'</p><p>'+T('Освободи все планки. Если шуруп закрыт, разбери верхнюю планку. Заполнишь все ячейки — придётся отменить ход, добавить ячейку или начать заново.','Remove every plank. Uncover hidden screws first. If the slots fill up, undo a move, add a slot or retry.')+'</p>',[[T('Играть','Play'),hide]])}
function restart(){if(!s.used)return start(idx);modal(T('Начать заново?','Restart level?'),'<p>'+title()+'</p>',[[T('Заново','Restart'),()=>start(idx)],[T('Отмена','Cancel'),hide]])}
function lost(reopen=false,notice=''){
 if(!reopen){signal("level_failed");chime([360,290,220],.11)}
 const actions=[];
 if(!race&&!bonusSlot&&s.max>=limit()&&pref.coins>=slotCost)actions.push(buyAction());
 if(s.max<limit())actions.push([T('Добавить ячейку','Add a slot'),extra]);
 if(undos)actions.push([T('Отменить ход','Undo move'),undo]);
 if(canOffer())actions.push(...offers());
 actions.push([T('Заново','Restart'),()=>start(idx)]);
 modal(T('Ячейки заняты','Slots full'),(!race?'<p>'+wallet()+'</p>':'')+'<p>'+(notice||(!undos?T('Нет отмен','No undos left'):T('Можно вернуться на ход назад.','You can undo the last move.')))+'</p>',actions,undos?undo:()=>{})
}
const slotCost=15,prize=5;
function wallet(){return T('Монеты: ','Coins: ')+pref.coins}
function buyAction(){
 const board=s;
 return [T('+1 ячейка за ','+1 slot for ')+slotCost+T(' монет',' coins'),()=>{
 if(race||ad||pending||s!==board||bonusSlot||pref.coins<slotCost||s.max<limit())return;
 modal(T('Дополнительная ячейка','Extra slot'),'<p>'+wallet()+' → '+(pref.coins-slotCost)+'<br>'+T('До конца этой попытки','For this attempt only')+'</p>',[
 [T('Купить за ','Buy for ')+slotCost,()=>{
 if(race||ad||pending||s!==board||bonusSlot||pref.coins<slotCost)return;
 bonusSlot=true;s.max++;pref.coins-=slotCost;save();resetFx();hide();chime([520,660,780]);tell(T('+1 ячейка · ','+1 slot · ')+wallet())
 }],[T('Назад','Back'),bonusPanel]],bonusPanel)
 }]
}

const parts=m=>pref.done.filter(i=>Math.floor(i/10)===m).length;
const model=m=>(pref.en?['Pendulum clock','Spark Express','Bolt the robot','Swift helicopter','Aurora ship']:['Часы «Маятник»','Паровоз «Искра»','Робот «Болтик»','Вертолёт «Стриж»','Корабль «Аврора»'])[m];
const labelsRU=['Подставка','Корпус','Подвес','Маятник','Колонны','Купол','Обод','Циферблат','Стрелки','Заводной ключ','Рама','Топка','Котёл','Кабина','Крыша','Труба','Колёса','Шатуны','Фонарь','Гудок'];
const labelsEN=['Base','Case','Rod','Pendulum','Pillars','Dome','Bezel','Dial','Hands','Winding key','Frame','Firebox','Boiler','Cab','Roof','Chimney','Wheels','Rods','Headlight','Whistle'];
labelsRU.push(...'Ботинки Ноги Корпус Панель Плечи Клешни Голова Визор Глаза Антенна Полозья Стойки Балка Киль Кабина Стекло Двигатель Мачта Хвостовой-винт Лопасти Киль Борт Палуба Рубка Окна Труба Иллюминаторы Мачта Флаг Волны'.split(' '));
labelsEN.push(...'Boots Legs Body Panel Shoulders Claws Head Visor Eyes Antenna Skids Struts Tail Fin Cabin Glass Engine Shaft Tail-rotor Blades Keel Hull Deck Bridge Windows Funnel Portholes Mast Flag Waves'.split(' '));
function exhibit(m){
 const n=parts(m),live=n===10;
 const R=(x,y,w,h,c='gold',r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${c})"/>`;
 const O=(x,y,r,c='gold')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${c})"/>`;
 const anim=(kind,v,d)=>live?`<animateTransform attributeName="transform" type="${kind}" values="${v}" dur="${d}s" repeatCount="indefinite"/>`:'';
 let list=m?[
 R(30,111,225,16,'red')+R(22,120,240,7)+R(28,128,26,10,'steel')+'<path d="M239 124l34 25h-28z" fill="#e45435"/>',
 R(57,78,88,34,'iron')+R(93,56,48,57,'red')+R(98,60,8,50),
 R(126,65,112,47,'blue',12)+R(223,61,15,54)+[141,184,217].map(x=>R(x,65,5,47)).join('')+R(154,49,22,17,'gold',7)+R(150,60,30,6),
 R(45,40,75,72,'blue')+R(51,48,63,33)+R(54,51,26,27,'glass')+R(85,51,26,27,'glass')+R(51,87,63,18,'red')+O(82,96,7),
 R(35,32,93,12,'red',6)+R(32,40,98,5),
 '<path d="M198 65l-6-34h26l-6 34" fill="url(#iron)"/>'+R(188,24,34,11,'red')+R(187,24,36,4)+R(194,47,22,6),
 [66,125,183,230].map(x=>`<g transform="translate(${x} ${x===230?136:128}) scale(${x===230?.66:1})"><g>${anim('rotate','0;360',1.45)}${O(0,0,26,'steel')+O(0,0,21,'red')+O(0,0,16,'iron')}${Array.from({length:6},(_,k)=>`<path d="M-17 0h34" transform="rotate(${k*30})" stroke="#f36341" stroke-width="3"/>`).join('')}${O(0,0,6)}</g></g>`).join(''),
 `<g>${anim('translate','0 8;-5.66 5.66;-8 0;-5.66 -5.66;0 -8;5.66 -5.66;8 0;5.66 5.66;0 8',1.45)}${R(65,125,119,6,'steel')+O(66,128,5)+O(125,128,5)+O(183,128,5)}</g>`,
 R(237,73,9,24,'iron')+O(247,84,11)+O(249,84,7,'light'),
 R(61,16,7,16)+R(58,14,13,6)+[0,1,2].map(i=>`<circle cx="205" cy="21" fill="#cef5ff" stroke="none" r="4" opacity="0"><animate attributeName="opacity" values="0;.8;0" begin="${i*.6}s" dur="1.8s" repeatCount="indefinite"/><animate attributeName="r" values="3;11" dur="1.8s" begin="${i*.6}s" repeatCount="indefinite"/><animateMotion path="M0 0Q-9 -16 -53 -18" dur="1.8s" begin="${i*.6}s" repeatCount="indefinite"/></circle>`).join('')
 ]:[
 R(89,150,122,10,'red')+R(95,143,110,9)+R(108,158,13,6)+R(179,158,13,6),
 R(102,51,96,93,'blue')+R(113,64,74,78,'iron',15),
 '<g>'+anim('rotate','-17 150 74;17 150 74;-17 150 74',2)+R(148,73,4,50)+'</g>',
 '<g>'+anim('rotate','-17 150 74;17 150 74;-17 150 74',2)+O(150,122,14)+O(150,122,9,'red')+O(150,122,4)+'</g>',
 [97,191].map(x=>R(x,61,12,81)+R(x-3,134,18,8,'red')+R(x-3,80,18,8,'red')).join(''),
 '<path d="M89 67Q90 12 150 12T211 67Z" fill="url(#red)"/>'+R(88,64,124,8),
 O(150,61,47)+O(150,61,41,'iron'),
 O(150,61,37,'light')+Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30} 150 61)" d="M150 28v${i%3?4:8}" stroke="#823e24" stroke-width="2.7"/>`).join(''),
 '<g>'+anim('rotate','0 150 61;360 150 61',72)+'<path d="M150 61l-15 -9" stroke="#112942" stroke-width="5"/></g><g>'+anim('rotate','0 150 61;360 150 61',6)+'<path d="M150 61l13 -21" stroke="#c53d29" stroke-width="4"/></g>'+O(150,61,5),
 R(147,5,6,11)+O(143,8,6)+O(157,8,6)
 ];
 const path=(d,c)=>`<path d="${d}" fill="url(#${c})"/>`,both=f=>[0,1].map(i=>`<g transform="translate(${300*i} 0) scale(${1-2*i} 1)">${f()}</g>`).join('');
 if(m===2)list=[
 both(()=>R(95,139,47,18,'iron',8)+R(99,138,39,12,'red',6)),
 both(()=>R(111,116,24,24,'steel',5)+R(108,124,30,7,'gold')),
 R(102,74,96,48,'blue',14)+R(118,115,64,8,'iron'),
 R(121,85,58,25,'iron',6)+O(134,97,7,'light')+R(148,92,22,4,'red')+R(148,100,16,4,'gold'),
 both(()=>O(98,88,14)+R(77,81,18,35,'steel',8)),
 both(()=>O(86,114,12,'iron')+path('M79 115L70 125L76 139L83 126L90 126L97 139L102 125L92 115Z','gold')),
 R(91,24,118,55,'steel',22)+both(()=>R(84,39,12,23,'red',6)),
 R(100,33,100,36,'iron',16)+R(139,72,22,4,'blue'),
 `<g>${anim('translate','-4 0;4 0;4 0;-4 0',2.4)}${both(()=>O(128,51,11,'blue')+O(129,49,6,'light'))}</g>`,
 R(147,9,6,16)+O(150,9,8,'red')+O(148,7,3,'light')];
 if(m===3)list=[
 path('M82 141H224Q238 141 245 131L249 135Q242 149 224 149H82Z','steel'),
 path('M113 144L126 109H135L122 144Z M207 144L187 109H198L218 144Z','iron'),
 path('M26 56L148 78V103L26 68Z','blue'),path('M38 66L19 26H38L60 66Z','red'),
 path('M88 85Q98 52 142 52H193Q221 52 244 86Q270 122 214 123H139Q94 122 88 85Z','gold'),
 path('M192 60Q217 59 239 91H192Z','glass')+R(146,60,38,32,'glass',6)+R(154,99,23,5,'iron'),
 R(108,41,79,16,'red',7)+[112,120,128].map(x=>R(x,68,5,20,'iron')).join('')+O(119,103,9,'red')+O(119,103,5,'light'),
 R(148,20,10,23,'steel')+R(140,32,26,10,'iron'),
 `<g>${anim('rotate','0 35 62;360 35 62',.75)}${R(14,59,42,6,'steel')+R(32,41,6,42,'steel')+O(35,62,7)}</g>`,
 `<g transform="translate(153 21)"><g>${anim('scale','1 1;0.12 1;1 1',.36)}${R(-125,-4,250,8,'steel',4)}</g>${O(0,0,9,'red')}</g>`];
 if(m===4)list=[
 path('M43 120L267 112L233 149H68Z','red'),
 path('M25 92L151 99L280 86L251 127H50Z','blue'),
 path('M24 89L156 94L280 83L278 91L156 101L28 96Z','gold'),
 R(77,59,132,34,'steel',6)+R(145,38,70,26,'steel',6)+R(138,35,84,7,'red'),
 [153,168,183,198].map(x=>R(x,45,11,12,'glass')).join('')+[90,112,134,156,178].map(x=>R(x,69,15,14,'iron')).join(''),
 R(98,22,30,40,'red')+R(94,18,38,11,'iron')+R(98,35,30,9,'light'),
 [65,94,123,152,181,210,239].map(x=>O(x,113,8)+O(x,113,5,'iron')).join(''),
 R(167,7,5,29,'steel')+O(169,7,4),
 path('M166 7L139 13L166 22Z','red'),
 `<g>${anim('translate','-9 0;9 -3;-9 0',2)}${path('M14 141Q31 154 48 141T82 141T116 141T150 141T184 141T218 141T252 141T286 141L268 157H32Z','glass')}</g>`];
 return `<svg viewBox="0 -6 300 180" style="width:100%;display:block;border-radius:16px;background:radial-gradient(#23547b,#0a203b)" stroke="#071a33" stroke-linecap="round" stroke-width="1.25" aria-label="${model(m)}"><defs>${Object.entries({gold:['#fff4ad','#ffbf42','#b26318'],red:['#ffac72','#e9482d','#841e22'],blue:['#74f6ec','#159eac','#075375'],iron:['#365372','#13263c','#061525'],glass:['#d4fcff','#71cffc','#2763a0'],steel:['#fff','#94bad6','#456580'],light:['#fff','#fff5cb','#ffc05d']}).map(([id,c])=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join('')}<pattern id="grid" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M0 15V0H15" stroke="#95ddff" opacity=".23" fill="none"/></pattern></defs><rect width="300" height="174" fill="url(#grid)" stroke="none"/><ellipse cx="150" cy="159" rx="${m?126:82}" ry="7" fill="#061325" opacity=".7"/>${m===1?R(10,154,280,4,'steel'):''}${list.map((piece,i)=>`<g opacity="${i<n?1:.19}" style="${i<n?'':'filter:grayscale(1)'}">${piece}</g>`).join('')}</svg>
 <div style="font-weight:bold;margin:12px 0 8px;color:#ffe08a">${model(m)} · ${n}/10</div>
 <div style="display:flex;gap:4px;margin-bottom:12px">${list.map((_,i)=>`<i style="flex:1;height:7px;border-radius:5px;background:${i<n?'#ffc248':'#071b36'}"></i>`).join('')}</div>`
}
function shop(m,close=hide){
 let next=names.findIndex((_,i)=>Math.floor(i/10)===m&&!pref.done.includes(i));
 modal(T('Мастерская','Workshop'),exhibit(m)+'<p>'+(next<0?T('Модель собрана и работает!','Your model is running!'):T('Следующая деталь — ','Next part · ')+(pref.en?labelsEN:labelsRU)[parts(m)+10*m]+T('. Пройди уровень ','. Complete level ')+(next+1))+'</p>',[
 [T('Вернуться','Back'),close],...[0,1,2,3,4].filter(i=>i!==m).map(i=>[model(i)+' · '+parts(i)+'/10',()=>shop(i,close)])],close)
}
function win(skipped=false){if(!skipped)signal("level_completed");
 const board=s;
 if(board.paid&&!skipped&&!race)return;
 let won=0,doubled=false,notice='';
 if(!race&&!skipped){board.paid=true;won=prize;pref.coins+=won}
 let m=Math.floor(idx/10),fresh=!pref.done.includes(idx);
 if(fresh)pref.done.push(idx);
 let n=names.findIndex((_,i)=>i>idx&&!pref.done.includes(i));
 if(n<0)n=names.findIndex((_,i)=>!pref.done.includes(i));
 pref.n=n<0?0:n;save();chime([523,659,784,1046],.085,.06,.42);
 if(race&&n<0)return racePanel();
 let leaving=false;
 function leave(toMenu){
  if(leaving)return;
  leaving=true;
  const proceed=()=>{start(pref.n);if(toMenu)menu()};
  if(skipped||race)proceed();else adBreak(proceed)
 }
 const next=()=>leave(false);
 function doubleWin(){
 if(!won||doubled||leaving||ad||s!==board)return;
 if(!adReady('bonus')){notice=videoStatus()+T('. Монеты сохранены.','. Coins saved.');show();return}
 hide();
 if(!requestAd('bonus',(earned,why)=>{
 if(board!==s||leaving||doubled)return;
 if(earned){pref.coins+=prize;won+=prize;doubled=true;notice='';save();chime([660,880])}
 else notice=(why||T('Просмотр не завершён','Ad incomplete'))+T('. Монеты сохранены.','. Coins saved.');
 show()
 },'double'))show()
 }
 function show(){modal(skipped?T('Уровень пропущен','Level skipped'):parts(m)===10&&fresh?T('Модель ожила!','It’s alive!'):T('Готово!','Well done!'),exhibit(m)+'<p>'+(fresh?'+ '+(pref.en?labelsEN:labelsRU)[m*10+parts(m)-1]:T('Уровень уже пройден','Already completed'))+' · '+pref.done.length+'/50</p>'+(won?'<p style="color:#ffdc74">+'+won+T(' монет',' coins')+' · '+wallet()+'</p>'+(notice?'<p>'+notice+'</p>':''):''),[[n<0?T('Сыграть снова','Play again'):T('Дальше · ','Next · ')+(pref.en?eng:names)[n],next],...(won&&!doubled&&canOffer()?[[T('▶ Удвоить до 10 за рекламу','▶ Double to 10 • Watch ad'),doubleWin]]:[]),[T('Мастерская','Workshop'),()=>shop(m,show)],[race?T('Меню','Menu'):T('Выбор уровня','Choose level'),()=>leave(true)]],next)}
 show()
}
function point(x,y){
 if(!shade.hidden||pending)return;
 if(bar(x,y))return rotate();let btn=buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
 if(btn)return btn.f();
 if(y<250)return tell(T('Снимай шурупы с планок','Tap screws on the planks'));
 let dist=a=>Math.hypot(x-a.x,y-a.y);
 let list=bolts.filter(a=>!s.gone[a.id]&&dist(a)<31).sort((a,b)=>Number(free(s,b))-Number(free(s,a))||dist(a)-dist(b)||b.b-a.b);
 if(list.length)move(list[0]);else tell(T('Нажми на головку шурупа','Tap a screw head'))
}
let lastKey='';
function targets(){
 const el=$('#hits'),key=[s.vertical,idx,pref.en,s.gone.join(''),s.max,s.hints,race,buttons.length,shade.hidden].join('/');
 if(lastKey===key)return;lastKey=key;el.textContent='';if(!shade.hidden)return;
 function target(x,y,w,h,label,fn){
 let node=document.createElement('button');node.setAttribute('aria-label',label);
 node.style.cssText='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
 node.onclick=e=>{if((e.detail!==0&&y>250&&y<690)||pending||!shade.hidden)return;unlock();fn()};el.append(node)
 }
 let labels=pref.en?['Menu','Restart','Workshop','Secret','Undo','Hint','Slot']:['Меню','Заново','Мастерская','Тайник','Назад','Подсказка','Ячейка'];
 if(buttons.length===8)labels.push(T('Бонусы за рекламу','Watch ad for bonuses'));
 buttons.forEach((v,i)=>target(v.x,v.y,v.w,v.h,labels[i],v.f));
 if(idx>=40)target(s.vertical?198:248,s.vertical?280:438,s.vertical?44:155,s.vertical?155:44,T("Поворот","Rotate"),rotate);for(let a of bolts)if(free(s,a)&&!bar(a.x,a.y)){let color=(pref.en?['Red','Blue','Yellow','Green','Purple','Pink']:['Красный','Синий','Жёлтый','Зелёный','Фиолетовый','Розовый'])[a.color];target(a.x-24,a.y-24,48,48,(a.magnet?T('Магнит · ','Magnet · '):'')+color+T(' шуруп ',' screw ')+(a.id+1),()=>move(a))}
}
function initGame(){
 for(let event of ['pointerdown','click','keydown'])window.addEventListener(event,e=>{if((ad||paused)&&(e.target===window||e.target===document||e.target===document.body||e.target===document.documentElement||e.target.closest?.('main,#shade'))){e.stopImmediatePropagation();e.preventDefault()}},true);

 loadMode(/[?&]challenge=1(&|$)/.test(location.search));
 if(!ctx.roundRect)Object.getPrototypeOf(ctx).roundRect=function(x,y,w,h,r){
 r=Math.min(w/2,h/2,r);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()
 };

 function resize(){let r=Math.min($('main').clientWidth/W,($('main').clientHeight-parseFloat(getComputedStyle($('main')).paddingTop)-parseFloat(getComputedStyle($('main')).paddingBottom))/H),d=Math.min(2,Math.max(1,devicePixelRatio*r));
 can.width=W*d;can.height=H*d;can.style.width=W*r+'px';can.style.height=H*r+'px';C.setTransform(d,0,0,d,0,0);let rct=can.getBoundingClientRect();$('#hits').style.cssText='left:'+rct.x+'px;top:'+rct.y+'px;width:'+rct.width+'px;height:'+rct.height+'px';dirty=true}
 window.onresize=resize;resize();$('main').onpointerdown=e=>{
 if(e.button!==0||!shade.hidden||pending)return;
 const b=can.getBoundingClientRect(),x=(e.clientX-b.x)*W/b.width,y=(e.clientY-b.y)*H/b.height;
 if(e.target!==can&&(y<250||y>=690))return;
 if(y>=250&&y<690)e.preventDefault();
 unlock();point(x,y)
 };
 can.onpointermove=e=>{if(e.pointerType!=="mouse")return;let b=can.getBoundingClientRect(),x=(e.clientX-b.x)*W/b.width,y=(e.clientY-b.y)*H/b.height;can.style.cursor=bolts.some(a=>free(s,a)&&Math.hypot(a.x-x,a.y-y)<25)||buttons.some(v=>x>=v.x&&x<v.x+v.w&&y>=v.y&&y<v.y+v.h)?'pointer':'default'};
 shade.onclick=e=>{if(e.target===shade)backAction()};window.onkeydown=e=>{if(ad||paused||e.repeat)return;if(!shade.hidden){return}if(pending)return;unlock();({KeyM:menu,KeyZ:undo,KeyH:hintMove,KeyR:restart,KeyE:extra})[e.code]?.()};
 if(!pref.v2&&pref.done.length===10&&pref.done.every(n=>n<10))pref.n=10;
 if(!pref.v3&&pref.done.length===20&&pref.n===0)pref.n=20;pref.v3=pref.v2=true;start(pref.n);
 if(race){if(!pref.begin||pref.finish!=null)racePanel()}else choose();
 setInterval(()=>{if(race&&shade.hidden)dirty=true},250);
 workshopStart.begin('draw');
 requestAnimationFrame(frame)
}
let online=false,ad=false,paused=false,muted=false,job=null,raceHold=null;
const adSessionKey='arch-bolts-ad-session',adEvents=[];
let levelsDue=1,readySent=false;
function storeAction(back){
 return race?[]:[[T('Магазин','Shop'),()=>storeView(back)]]
}
function storeView(back,notice=''){
 if(race||ad||pending)return;

 const board=s,again=()=>storeView(back),valid=()=>s===board&&!race&&!ad&&!pending;
 const t=T('До конца этой попытки','For this attempt only');
 modal(T('Магазин','Shop'),'<div id="screwStore"><div class="purse"><i></i><strong>'+wallet()+'</strong></div><div class="shop-note" role="status"></div><h3>'+t+'</h3></div>',[[T('Назад','Back'),back]],back);
 const root=$('#screwStore'),info=$('.shop-note');
 const close=document.createElement('button');
 close.className='closeStore';close.setAttribute('aria-label',T('Закрыть','Close'));close.textContent='×';close.onclick=back;
 panel.querySelector('h2').append(close);
 info.textContent=notice;
 function offer(label,price,select,blocked=false){
  const button=document.createElement('button'),name=document.createElement('span'),tag=document.createElement('b');
  name.textContent=label;tag.textContent=price;button.append(name,tag);
  button.disabled=blocked;button.onclick=()=>{if(valid()&&root.isConnected&&!shade.hidden)select()};
  root.append(button)
 }
 function booster(label,price,apply){
  offer(label,String(price)+' '+T('монет','coins'),()=>{
   if(pref.coins<price){info.textContent=T('За пройденный уровень ты получаешь 5 монет.','Earn 5 coins for each level you beat.');return}
   modal(label,'<p>'+wallet()+' → '+(pref.coins-price)+'<br>'+t+'</p>',[
    [T('Купить за ','Buy for ')+price,()=>{
     if(!valid()||pref.coins<price||!confirm.isConnected||shade.hidden)return;
     apply();pref.coins-=price;save();dirty=true;hide();chime([520,660,780]);tell(label+' · '+wallet())
    }],[T('Назад','Back'),again]],again);
   const confirm=panel.querySelector('button')
  })
 }
 booster(T('+3 подсказки','+3 hints'),10,()=>{s.hints+=3});
 if(Number.isFinite(undos))booster(T('+3 отмены хода','+3 undos'),10,()=>{undos+=3});
 if(!bonusSlot){
  if(s.max>=limit())booster(T('+1 ячейка','+1 slot'),slotCost,()=>{bonusSlot=true;s.max++;resetFx()});
  else offer(T('+1 ячейка','+1 slot'),T('Сначала бесплатные','Use free slots first'),null,true)
 }
}
function rememberAd(){persist(adSessionKey,{due:levelsDue})}
function noteAd(kind,event){
 adEvents.push({ms:Math.round(now()),kind,event,level:idx+1,mode:race?'challenge':'normal'});
 if(adEvents.length>64)adEvents.shift()
}
window.workshopAdLog=()=>adEvents.map(row=>({...row}));
function soundSync(){
 window.adMute=ad||paused||muted||document.hidden||pref?.sound===false;
 if(!ac)return;
 try{Promise.resolve(window.adMute?ac.suspend():ac.resume()).catch(()=>{})}catch{}
}
// Preserve the wall-clock challenge between sessions. Only overlap-free forced pauses are deducted.
function syncClock(checkpoint=false){
 const hold=race&&pref?.begin&&pref.finish==null&&(ad||paused);
 if(raceHold!=null&&(!hold||checkpoint)){
  pref.begin+=Math.max(0,Date.now()-raceHold);
  raceHold=null;save()
 }
 if(hold&&raceHold==null)raceHold=Date.now()
}
function syncPlay(){syncClock();soundSync();dirty=true}
window.addEventListener('pagehide',()=>syncClock(true));
document.addEventListener('visibilitychange',()=>{soundSync();dirty=true});
document.addEventListener('contextmenu',e=>e.preventDefault());
function supports(kind){
 if(!online)return false;
 return screwVK.available
}
function canOffer(){return !race&&supports('bonus')}
function adReason(kind){
 if(race)return 'challenge';
 if(!online)return 'disconnected';
 if(!supports(kind))return 'unsupported';
 if(paused||document.hidden)return 'paused';
 if(!readySent)return 'starting';
 if(job)return 'busy';
 return ''
}
function adReady(kind){return !adReason(kind)}
function videoStatus(){
 const reason=adReason('bonus');
 if(reason==='disconnected')return T('Нет связи с площадкой','Platform disconnected');
 if(reason==='unsupported')return T('Видео с наградой недоступно','Rewarded video unavailable');
 if(reason==='paused')return T('Игра на паузе','Game paused');
 if(reason==='busy')return T('Предыдущий показ ещё не завершён','The previous ad is still active');
 return T('Видео пока не готово','Video not ready yet')
}
function refreshOffer(){dirty=true;lastKey=''}
function offers(){return canOffer()?[[T('▶ Бонусы за рекламу','▶ Watch ad for bonuses'),bonusPanel]]:[]}

let bonusTicker=0,bonusSlot=false;
function bonusPanel(){
 if(race||ad||pending)return;
 const full=s.wait.length>=s.max,back=full?()=>lost(true):hide;
 if(!canOffer()){
  const canBuy=!bonusSlot&&s.max>=limit()&&pref.coins>=slotCost;
  return modal(T('Ячейка','Slot'),'<p>'+wallet()+' · '+T('Цена ячейки ','Slot price ')+slotCost+'</p>',[
   ...(canBuy?[buyAction()]:[]),...(!full?storeAction(bonusPanel):[]),[T('Назад','Back'),back]],back)
 }
 const list=[];
 if(full)list.push(['rescue',T('Продолжить · освободить 2 места','Continue · free 2 spaces')]);
 if(!bonusSlot)list.push(['slot',T('+1 ячейка сверх бесплатных','+1 slot beyond free slots')]);
 if(!full)list.push(['hint',T('+3 подсказки','+3 hints')]);
 if(Number.isFinite(undos))list.push(['undo',T('+3 отмены хода','+3 undos')]);
 list.push(['skip',T('Пропустить уровень','Skip level')]);
 function claim(reward){
  if(!adReady('bonus')||$('#bonusInfo')!==info||shade.hidden)return refresh();
  hide();
  if(!requestAd('bonus',null,reward))bonusPanel()
 }
 modal(T('Бонусы','Bonuses'),'<p>'+wallet()+(!bonusSlot&&s.max>=limit()?T(' · Ячейка за ',' · Slot for ')+slotCost:'')+'</p><p id="bonusInfo" aria-live="polite"></p>'+
 (full?'<p>'+T('Продолжение откатит ходы до двух свободных мест. Ваши отмены сохранятся.','Continue rewinds moves until two spaces are free, without spending undos.')+'</p>':''),
 [...list.map(([id,label])=>['▶ '+label,()=>claim(id)]),...(!bonusSlot&&s.max>=limit()&&pref.coins>=slotCost?[buyAction()]:[]),...(!full?storeAction(bonusPanel):[]),[T('Назад','Back'),back]],back);
 const info=$('#bonusInfo'),actions=Array.from(panel.querySelectorAll('button')).slice(0,list.length);
 function refresh(){
  clearTimeout(bonusTicker);
  if(shade.hidden||!info||$('#bonusInfo')!==info||ad)return;
  const ready=adReady('bonus');
 if(!canOffer()){actions.forEach(b=>b.hidden=true);info.textContent=videoStatus();return}
 info.textContent=ready?T('Один ролик — один бонус на этом уровне.','Watch one ad for one bonus on this level.'):videoStatus();
  actions.forEach(b=>{b.disabled=!ready;b.style.opacity=ready?'1':'.55'});
  bonusTicker=setTimeout(refresh,1000)
 }
 refresh()
}
function applyBonus(j){
 const full=s.wait.length>=s.max;
 if(!j.earned){
  const reason=adFailure(j);
  if(full)lost(true,reason);else tell(reason);
  return
 }
 levelsDue=3;rememberAd();
 switch(j.reward){
  case 'skip': return win(true);
  case 'slot': bonusSlot=true;s.max++;resetFx();hide();tell(T('+1 ячейка','+1 slot'));break;
  case 'undo': undos+=3;if(full)lost(true,T('+3 отмены','+3 undos'));else tell(T('+3 отмены','+3 undos'));break;
  case 'rescue':
   while(hist.length&&s.wait.length>s.max-2)rewind();
   resetFx();hide();tell(T('Места освобождены','Spaces freed'));break;
  case 'hint': s.hints+=3;tell(T('+3 подсказки','+3 hints'));break;
 }
 dirty=true;chime([520,660,780])
}
function availableReward(reward){
 const full=s.wait.length>=s.max;
 return reward==='double'&&s.paid||reward==='skip'||reward==='hint'&&!full||reward==='undo'&&Number.isFinite(undos)||reward==='slot'&&!bonusSlot||reward==='rescue'&&full&&hist.length>0
}

function adFailure(j){
 if(j.reason==='timeout')return T('Площадка не ответила вовремя','Ad response timed out');
 if(j.opened&&j.reason==='closed')return T('Просмотр прерван','Video skipped');
 return T('Ролик сейчас недоступен','Video is unavailable')
}

// Called once when leaving a completed level. An unfilled request never spends the next three levels.
function adBreak(next){
 levelsDue=Math.max(0,levelsDue-1);rememberAd();
 if(levelsDue){noteAd('break','levels_'+levelsDue);next()}
 else if(!requestAd('break',next))next()
}
function requestAd(kind,next,reward='hint'){
 const reason=adReason(kind);
 if(reason||kind==='bonus'&&!availableReward(reward))return false;
 const j=job={kind,next,reward,earned:false,opened:false,board:s};
 ad=true;syncPlay();noteAd(kind,kind==='bonus'?'request_'+reward:'request');
 const state=$('#adStatus');
 state.textContent=T('Загрузка рекламы…','Loading ad…');state.hidden=false;
 (async()=>{
  let timer,cancel;
  try{
   const args={ad_format:kind==='bonus'?'reward':'interstitial'};
   const available=await screwVK.call('VKWebAppCheckNativeAds',args,kind==='bonus'?3500:1500);
   if(!available?.result||screwVK.paused||s!==j.board)return j.reason='failed';
   j.opened=true;noteAd(kind,'opened');state.hidden=true;
   const fallback=new Promise(resolve=>{
    timer=setTimeout(()=>{
     cancel=document.createElement('button');
     cancel.textContent=kind==='bonus'?T('Вернуться без награды','Return without bonus'):T('Вернуться в игру','Return to game');
     cancel.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:100;width:min(330px,90vw)';
     cancel.onclick=()=>resolve(null);document.body.append(cancel)
    },15000)
   });
   const result=await Promise.race([screwVK.call('VKWebAppShowNativeAds',args,180000),fallback]);
   if(result?.result===true&&!race&&s===j.board){
    if(kind==='bonus'){j.earned=true;noteAd(kind,'rewarded')}
    else{levelsDue=3;rememberAd()}
   }
   j.reason='closed'
  }catch(err){j.reason=err?.message==='timeout'?'timeout':'failed'}
  finally{
   clearTimeout(timer);cancel?.remove();state.hidden=true;
   noteAd(kind,j.reason);job=null;ad=false;syncPlay();refreshOffer();
   if(kind==='bonus'&&j.board===s&&!race){
    if(j.opened&&!j.earned){levelsDue=3;rememberAd()}
    if(reward==='double'){if(j.earned){levelsDue=3;rememberAd()}next(j.earned,j.earned?'':adFailure(j))}
    else applyBonus(j)
   }else if(kind==='break')next()
  }
 })();
 return true
}
let firstPaint=false;
function markReady(){readySent=true;workshopStart.end()}
function rememberState(){
 paused=screwVK.paused;syncPlay();refreshOffer()
}
async function bootGame(){
 const result=await screwVK.boot();
 online=result.ready;loaded=screwVK.saved;workshopStart.sessionOnly=!loaded;
 window.locale=result.lang;
 if(result.normal)profiles[remoteKeys[0]]=result.normal;
 if(result.race)profiles[remoteKeys[1]]=result.race;
 levelsDue=result.due??1;
 addEventListener('screwpause',rememberState);
 addEventListener('screwadready',refreshOffer);
 initGame();rememberState()
}
function diagnostics(back=menu){
 const state=online?'VK Bridge 3.1.0':T('Без подключения к платформе','Platform offline');
 const saved=screwVK.cloud?T('Облако','Cloud'):screwVK.saved?T('На устройстве','Device'):T('Недоступно','Unavailable');
 const reason=canOffer()?T('По запросу','On request'):race?T('Отключено в вызове','Off in challenge'):T('Недоступно','Unavailable');
 modal(T('Связь и реклама','Connection & ads'),'<p id="diag">'+[state,T('Сохранения · ','Saves · ')+saved,T('Видео за бонус · ','Rewarded video · ')+reason,T('Между уровнями · ','Interstitial · ')+(canOffer()?T('до запроса ','levels left ')+Math.max(1,levelsDue):reason),T('Наличие рекламы зависит от площадки.','The platform decides whether to serve an ad.')].join('\n')+'</p>',[[T('Назад','Back'),back],[T('Обновить','Refresh'),()=>diagnostics(back)]],back)
}
window.workshopStatus=()=>({version:'3.0.11',online,loaded,cloud:screwVK.cloud,paused,ready:readySent,levelsDue,available:canOffer(),events:window.workshopAdLog()});
bootGame().catch(()=>workshopStart.fail());
