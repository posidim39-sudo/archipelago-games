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
names.push(...["Риф","Буй","Отлив","Кораллы","Пролив","Атолл","Впадина","Бездна","Сонар","Погружение","Старт","Трасса","Вираж","Пит-стоп","Занос","Обгон","Спринт","Форсаж","Финиш","Гран-при","Ангар","Ветер","Бриз","Туман","Облака","Вихрь","Муссон","Тайфун","Высота","Горизонт","Сумерки","Сосна","Ветка","Перо","Гнездо","Полёт","Охота","Дозор","Полночь","Рассвет","Орбита","Спутник","Комета","Затмение","Сатурн","Марс","Пульсар","Галактика","Туманность","Сверхновая"]);
eng.push(...["Reef","Buoy","Ebb","Coral","Strait","Atoll","Trench","Abyss","Sonar","Dive","Start","Circuit","Bend","Pitstop","Drift","Overtake","Sprint","Boost","Finish","Championship","Hangar","Wind","Breeze","Fog","Clouds","Vortex","Monsoon","Typhoon","Altitude","Horizon","Twilight","Pine","Branch","Feather","Nest","Flight","Hunt","Watch","Midnight","Dawn","Orbit","Satellite","Comet","Eclipse","Saturn","Mars","Pulsar","Galaxy","Nebula","Supernova"]);
const sections=['0060 0666 0006 6066','0330 3063 6336 3603','1151 1555 1115 5155','0066+ 6006+ 0363+ 3036+','1032 5032 1634 5634','0123 2365 0543 4361','0013 1306 6053 5366','2026 4046 0262 0464','1130 5130 1536 5536','0110 5061 0516 6556','0235 3562 0431 3164','1254 5214 2154 4512','0033 3360 0633 3366','1322 2253 5324 2413','1234 5234 1432 5432','1135 5135 1531 5531','2125+ 4145+ 1252+ 1454+'];
for(let k=0;k<30;k++){
 let chapter=Math.floor(k/10),fin=k%10===9,ids=new Set([k%4,4+k%6,10+k%7]);
 for(let j=0;ids.size<4+chapter+(fin?2:k%10>=6?1:0);j++)ids.add((k*7+5*j+2)%17);
 let cap=['1151 1555','1115 5155','0121 4565','1021 5645','1252 1454','0022 6644','1131 3555','0112 6554','1130 5536','0020 4666'][k%10];
 levels.push([...ids].map(i=>sections[i]).join(' ')+' '+cap)
}
let undos,turned=-1000;
const seeds={};
const finalStage=()=>idx%10===9,limit=()=>(race||idx<10?(finalStage()?6:7):idx<20||finalStage()?6:5)+(bonusSlot?1:0);

// A drawing is built from a base, ribs, braces and a visible crown.
// Codes use the original 7x7 board. A plus marks a three-screw plank.
const frames4=[
 '0060+ 6066+ 6606+ 0600+ 1130 3051 5536 3615',
 '0130 3061 6165 6536 3605 0501 1155+ 5115+',
 '0020 2040 4060 6066+ 6646 4626 2606 0600+',
 '0310 1050+ 5063 6356 5616+ 1603 0135 6135',
 '0066+ 6006+ 0240 2062 0466 0642 2004 4064',
 '0011 1160 6051 5166 6655 5506 0615 1500',
 '0301 0110 1050 5061 6165 6556 5616 1605 0503',
 '0060+ 6032 3200 0666+ 6634 3406 0204 6264',
 '1003 0316 1634 3456 5663 6350 5032 3210',
 '0230 3062 6264 6436 3604 0402 0264+ 0462+',
 '0016 1660 6056 5600 0306 6366 0003 6063',
 '0031 3160 6053 5366 6635 3506 0613 1300'
];
const ribs4=[
 '1016+ 5056+ 0161+ 0565+','0022 2244 4466 6042 4224 2406',
 '1230 3052 5236 3612','0125 2541 4165 0541 4125 2561',
 '2026+ 4046+ 0262+ 0464+','1133 3351 1544 4424 2455',
 '0036 3660 0630 3066','1321 2141 4153 5345 4525 2513',
 '1130 3051 5115+ 1536 3655 5511+','0141 4163 6325 2505 0501',
 '0330 3063 6336 3603','1215 1554 5451 5112',
 '0123 2326 5663 6341 4110','1134 5134 1532 5532',
 '0132 3261 0534 3465 1016 5056','0220 4062 0446 2664',
 '1035 3550 1631 3156','0321 2163 6345 4503',
 '1033 3356 1633 3350','0024 2446 6642 4220',
 '0233 3364 0433 3362','2125+ 4145+ 1252+ 1454+',
 '1151+ 5155+ 5515+ 1511+','0066+ 6006+ 0363+ 3036+'
];
const crowns4=[
 '0252 2454 1214 5456 1151+ 1555+',
 '0436 3664 1454 2115 4155 1050+',
 '0161 0565 1430 5430 1511+ 5551+',
 '1133 3351 1533 3355 0220+ 4664+',
 '2135 3541 2551 1145 0464+ 0262+',
 '0022 2260 6644 4406 1016+ 5056+',
 '1331 3153 5335 3513 1151+ 1555+',
 '0613 1336 3653 5366 2125+ 4145+',
 '2053 5346 4613 1320 0141+ 2565+',
 '3036 0363 1551+ 1155+ 0105+ 6561+',
 '1151 5115 1555 5511 2064+ 0642+',
 '0155 5505 6511 1161 0262+ 0464+',
 '0123 2365 6143 4305 2026+ 4046+',
 '1032 3250 1634 3456 1252+ 1454+',
 '0332 3263 6334 3403 2062+ 0446+',
 '1153 5315 1551 5113 1355 2026+',
 '0121 4161 0525 4565 1135+ 5135+',
 '1230 3052 1436 3654 0006+ 6066+',
 '1632 3256 1034 3450 1151+ 1555+',
 '1353 3135 1155+ 5115+ 0060+ 6606+'
];
function ensureLevel(n){
 if(levels[n]!=null)return levels[n];
 const random=rng((Math.imul(n,0x9e3779b1)^Math.floor(n/4294967296))>>>0);
 const pick=m=>Math.floor(random()*m),stage=n%10,chapter=Math.min(5,Math.floor(n/10)-5);
 const count=25+chapter+Math.floor(stage*.7)+(stage===9?4:0)+pick(3);
 const seen=new Set(),list=[];
 function add(pattern,rot,flip){
  for(let code of pattern.split(' ')){
   function turn(x,y){
    if(flip)x=6-x;
    for(let r=0;r<rot;r++)[x,y]=[6-y,x];
    return ''+x+y
   }
   const a=turn(+code[0],+code[1]),b=turn(+code[2],+code[3]),key=a<b?a+b:b+a;
   if(a===b||seen.has(key))continue;
   seen.add(key);list.push(a+b+(code.endsWith('+')?'+':''))
  }
 }
 // Build top first so no braces silently replace a lock-bearing beam.
 add(crowns4[n<100?(n-50)%crowns4.length:pick(crowns4.length)],pick(4),pick(2));
 let crown=list.splice(0);
 add(frames4[pick(frames4.length)],pick(4),pick(2));
 for(let i=0;list.length+crown.length<count;i++)add(ribs4[pick(ribs4.length)],pick(4),pick(2));
 list.length=count-crown.length;
 levels[n]=list.concat(crown).join(' ');
 return levels[n]
}
for(let n=50;n<100;n++)ensureLevel(n);
function remainingKey(q,a){
 if(a.link!=null&&!q.gone[a.link])return a.link;
 if(a.link2!=null&&!q.gone[a.link2])return a.link2;
 return null
}
function rustLeft(q,a){
 if(!a.rust)return 0;
 let left=2;
 for(let i of a.rust)if(q.gone[i]&&!--left)break;
 return left
}
const masked=(q,a)=>!!a.mask&&!a.mask.some(i=>q.gone[i]);
// At every fourth box boundary, all earlier boxes have been delivered.
// Before the first box closes, park at most four heads. Closing it activates
// the third color, leaving only the fourth color (at most three heads) parked.
function newGeometry(A,B,n,path,r){
 const shuffle=a=>{
  for(let j=a.length-1;j>0;j--){let k=Math.floor(r()*(j+1));[a[k],a[j]]=[a[j],a[k]]}
  return a
 };
 const hues=shuffle([0,1,2,3,4,5]),O=Array.from({length:A.length/3},(_,i)=>hues[i%6]),C=[];
 const stage=n%10;
 for(let i=0;i<O.length;i+=4){
  let group=O.slice(i,i+4);
  if(group.length<3){C.push(...shuffle(group.flatMap(c=>[c,c,c])));break}
  let [a,b]=group;
  if(r()<.5)[a,b]=[b,a];
  let rest=shuffle(group.slice(2).flatMap(c=>[c,c,c]));
  let pressure=Math.min(rest.length,stage>=6||n>=80||r()<.5?4:3);
  let delay=rest.splice(0,pressure),opening=shuffle([a,a,b,b,...delay]);
  if(i===0){opening.splice(opening.indexOf(a),1);opening.unshift(a)}
  C.push(...opening,a,...shuffle([b,...rest]))
 }
 path.forEach((id,i)=>{A[id].color=C[i];A[id].rank=i});
 const reserved=new Set(),sorted=b=>b.ids.map(i=>A[i]).sort((x,y)=>x.rank-y.rank);
 function lock(b){
  let group=sorted(b),a=group.pop();
  a.link=group[0].id;group[0].key=true;
  if(group.length===2){a.link2=group[1].id;group[1].key=true}
  for(let i of b.ids)reserved.add(i)
 }
 const top=B.slice().reverse(),triples=top.filter(b=>b.ids.length===3);
 for(let b of triples.slice(0,1+Math.floor(stage/4)+(n>=80?1:0)))lock(b);
 const pairs=top.filter(b=>b.ids.length===2);
 // Each dependency is satisfied by a lower rank, even with intersecting beams.
 const exposed=a=>!a.cover.length&&a.y!==460;
 if(n>=60){
  let budget=2+Math.floor(stage/3)+(n>=90?1:0);
  for(let a of A.slice().reverse().sort((a,b)=>exposed(b)-exposed(a)||b.b-a.b)){
   if(!budget||reserved.has(a.id))continue;
   let near=A.filter(v=>v!==a&&!v.cover.includes(a.b)&&Math.hypot(a.x-v.x,a.y-v.y)<=122);
   if(near.filter(v=>v.rank<a.rank&&!a.cover.includes(v.b)).length<2)continue;
   a.rust=near.map(v=>v.id);reserved.add(a.id);budget--
  }
 }
 if(n>=70){
  let budget=2+Math.floor(stage/2);
  const visible=b=>b.ids.some(i=>exposed(A[i])&&!reserved.has(i));
  for(let b of top.slice().sort((a,b)=>visible(b)-visible(a))){
   if(!budget)break;
   let a=sorted(b).sort((x,y)=>exposed(y)-exposed(x)).find(v=>!reserved.has(v.id));
   if(a){a.mask=b.ids.filter(i=>i!==a.id);reserved.add(a.id);budget--}
  }
 }
 let extra=3+Math.floor(stage/2);
 for(let b of pairs){
  if(!extra||b.ids.some(i=>reserved.has(i)))continue;
  if(extra%2)lock(b);
  else{
   let [first,a]=sorted(b);
   a.ice=A.filter(v=>v===first||v!==a&&v.b>=a.b&&Math.hypot(v.x-a.x,v.y-a.y)<=118).map(v=>v.id);
   reserved.add(a.id)
  }
  extra--
 }
 // Magnets will pull only the next planned screw along the verified route.
 // Off-route they still attract any accessible screw of the same color.
 const last=B.map(b=>Math.max(...b.ids.map(i=>A[i].rank)));
 const opens=A.map(a=>Math.max(-1,...a.cover.map(i=>last[i]),a.link==null?-1:A[a.link].rank,
  a.link2==null?-1:A[a.link2].rank,a.ice?Math.min(...a.ice.map(i=>A[i].rank)):-1,
  a.rust?a.rust.map(i=>A[i].rank).sort((x,y)=>x-y)[1]:-1));
 for(let i=0;i<path.length-1;i++){
  let a=A[path[i]],b=A[path[i+1]];
  if(reserved.has(a.id)||b.color!==a.color)continue;
  let target=A.find(v=>v.rank>i&&v.color===a.color&&opens[v.id]<i&&Math.abs(v.x-220)>25&&Math.abs(v.y-460)>25);
  if(!target||target===b){a.magnet=true;if(target)i++}
 }
 let treasure=pairs.filter(b=>b.length>=100).sort((x,y)=>Math.abs(last[x.id]-A.length*.4)-Math.abs(last[y.id]-A.length*.4))[0];
 (treasure||B[0]).secret=true;
 return {B,A,O,path}
}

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
const frozen=(q,a)=>a.ice&&!a.ice.some(i=>q.gone[i]),chained=(q,a)=>remainingKey(q,a)!=null;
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
 if(masked(s,a)){circle(x,y,21,'#18213d','#bfa2ff',2);txt('?',x,y,24,'#ffe6ff')}
 let rust=rustLeft(s,a);
 if(rust){circle(x,y,20,null,'#c95c21',4);circle(x+12,y+11,12,'#963b18','#ffa65c',2);txt(String(rust),x+12,y+11,15,'white')}
 if(a.link2!=null&&chained(s,a)){circle(x-14,y-10,10,'#372c51','#ffd262',2);txt(String(+!s.gone[a.link]+ +!s.gone[a.link2]),x-14,y-10,13,'white')}
 if(frozen(s,a)){circle(x,y,21,'#96edff9e','#edffff',3);at(x,y,()=>{for(let i=0;i<6;i++)at(0,0,()=>{line(0,0,0,15,'#fff',3);line(-4,8,0,11,'white',2);line(4,8,0,11,'white',2)},pi*i/3)})}
 if(chained(s,a)||a.key&&bolts.some(v=>(v.link===a.id||v.link2===a.id)&&!s.gone[v.id])){
 circle(x,y,21,null,'#ffdc59',3);
 at(x+12,y+11,()=>{circle(0,0,12,'#172642','#ffdb56',2);
 if(a.key){circle(-3,-3,3,null,'#ffd457',2);line(0,0,6,6,'#ffd457',3);line(3,3,5,1,'#ffd457',2)}
 else{circle(0,-3,4,null,'#ffdc59',2);box(-6,-2,12,8,2,'#ffdc59')}})
 }
}
function guide(){
 if(!s.used&&idx>=70&&bolts.some(a=>a.mask))return T('Сними соседний винт, чтобы открыть цвет','Remove a plank mate to reveal a color');
 if(!s.used&&idx>=60)return T('Ржавчина · сними два винта рядом','Rust · remove two nearby screws');
 if(!s.used&&idx>=50)return T('Двойной замок · нужны два ключа','Double lock · find both keys');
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
// Normal-mode rewards. Old saves contain only completed level IDs.
const v4Payout=[20,35,50,75,100],v4Gifts=[5,7,10,12,15,20,30];
const v4Boards=[
 ['#214c72','#193c60','#153657'],['#22786c','#155552','#103841'],
 ['#72518d','#50386c','#302653'],['#985039','#73343a','#482635'],
 ['#2f7c9b','#26546e','#123248'],['#766139','#58432d','#392c26']
];
const v4Metals=[null,['#fff7a9','#ee9918'],['#baffff','#3eb7fb'],['#fff0d9','#ff8058'],['#cbffdf','#23d59a'],['#ffe8ff','#e190ff']];
const v4Natural=(n,max=1e6)=>Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0;
let v4Assisted=false,v4Delay;
function v4Today(){
 const t=new Date();
 return Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/86400000)
}
function v4Init(){
 clearTimeout(v4Delay);v4Delay=0;stamp='';
 if(race)return;
 const r=pref.v4||{},d=r.daily||{},day=v4Natural(d.day,v4Today()),opened=v4Natural(r.opened,Math.floor((pref.done.length+(pref.infinite||0))/10));
 function ids(arr,cap,end){return Array.isArray(arr)?[...new Set(arr.filter(n=>Number.isInteger(n)&&n>=0&&n<end))].slice(0,cap):[]}
 pref.v4={
  opened,skipped:ids(r.skipped,names.length,names.length).filter(i=>pref.done.includes(i)),bank:v4Natural(r.bank),
  rim:v4Natural(r.rim,Math.min(v4Metals.length-1,Math.ceil(opened/2))),
  board:v4Natural(r.board,Math.min(v4Boards.length-1,Math.floor(opened/2))),
  last:v4Natural(r.last,v4Today()),streak:v4Natural(r.streak,7),
  daily:{day,screws:ids(d.screws,24,Number.MAX_SAFE_INTEGER),wins:ids(d.wins,3,Number.MAX_SAFE_INTEGER),clean:d.clean===true,claims:v4Natural(d.claims,7)}
 };
 v4Daily()
}
function v4Daily(){
 const r=pref.v4,day=v4Today();
 if(day>r.daily.day)r.daily={day,screws:[],wins:[],clean:false,claims:0};
 return r.daily
}
function v4Start(){
 v4Assisted=false;
 if(!race)s.hints+=pref.v4.bank
}
function v4Hint(){
 if(race)return;
 v4Assisted=true;
 const r=pref.v4;
 if(r.bank>s.hints){r.bank=s.hints;save()}
}
function v4Move(){
 if(race)return;
 const d=v4Daily(),count=d.screws.length;
 if(count>=24)return;
 for(let i=0;i<s.gone.length&&d.screws.length<24;i++){
  const key=idx*10000+i;
  if(s.gone[i]&&!hist[hist.length-1]?.gone[i]&&!d.screws.includes(key))d.screws.push(key)
 }
 if(count===d.screws.length)return;
 if(d.screws.length===24){clearTimeout(v4Delay);v4Delay=0;save()}
 else if(!v4Delay)v4Delay=setTimeout(()=>{v4Delay=0;if(!race)save()},1800)
}
addEventListener('pagehide',()=>{if(v4Delay&&!race){clearTimeout(v4Delay);v4Delay=0;save()}});
function v4Won(n,fresh,skipped){
 if(race)return;
 clearTimeout(v4Delay);v4Delay=0;
 const r=pref.v4,d=v4Daily();
 if(skipped){
  if(fresh&&!r.skipped.includes(n))r.skipped.push(n);
  return
 }
 r.skipped=r.skipped.filter(i=>i!==n);
 if(d.wins.length<3&&!d.wins.includes(n))d.wins.push(n);
 if(!v4Assisted)d.clean=true
}
function v4Count(){return pref.done.length-pref.v4.skipped.length+(pref.infinite||0)}
function v4Pending(){return race?0:Math.max(0,Math.floor(v4Count()/10)-pref.v4.opened)}
function v4WinActs(back){
 return v4Pending()?[[T('★ Открыть сундук','★ Open chest')+' · +'+v4Payout[pref.v4.opened%5],()=>v4Menu(back,1)]]:[]
}
function v4Board(){return v4Boards[!race&&pref?.v4?.board||0]}
function v4Rim(){
 const m=v4Metals[!race&&pref?.v4?.rim||0];if(!m)return;
 circle(0,-1,18.2,null,grad(-20,38,m[0],m[1],m[0],m[1]),2.7);
 for(let i=0;i<4;i++)at(0,-1,()=>circle(0,-18,1.3,m[0]),pi/4+i*pi/2)
}
function v4MetalName(i){return (pref.en?['Steel','Gold','Ice','Copper','Jade','Opal']:['Сталь','Золото','Лёд','Медь','Нефрит','Опал'])[i]}
function v4BoardName(i){return (pref.en?['Ocean','Forest','Plum','Sunset','Lagoon','Sand']:['Океан','Лес','Слива','Закат','Лагуна','Песок'])[i]}
function v4ModelName(i){
 return (pref.en?['Sky racer','Camera','Roadster','Submarine','Telescope','Rocket','Gramophone','Crab','Balloon','Satellite']:['Самолёт','Камера','Родстер','Батискаф','Телескоп','Ракета','Граммофон','Краб','Аэростат','Спутник'])[i%10]
}
function v4Model(i){
 const paths=[
 '<path d="M15 24l12 6h42Q84 34 71 40L26 41 9 34 7 18h7z"/><path fill="#ff8060" d="M35 33L17 10h13l25 22-25 22H17z"/><path d="M66 21v24M72 22v21" stroke="#c3efff"/>',
 '<rect x="9" y="17" width="62" height="37" rx="7"/><path d="M24 17l5-9h21l6 9"/><path fill="#e77b58" d="M9 28h62v16H9z"/><circle cx="39" cy="36" r="15"/><circle fill="#2c88a7" cx="39" cy="36" r="9"/><circle cx="59" cy="23" r="3"/>',
 '<path fill="#83e8fa" d="M19 34l9-17h19l11 17z"/><path d="M6 42l5-14h49l13 7v10H6z"/><path d="M35 17v10M25 17h24"/><g fill="#384c6e"><circle cx="20" cy="45" r="9"/><circle cx="59" cy="45" r="9"/></g><path stroke="#fff2a3" d="M19 45h2m37 0h2"/>',
 '<path d="M31 28V16h17v12M39 16V7h8M20 35L8 23v25z"/><rect x="17" y="22" width="57" height="29" rx="14"/><g fill="#85e7f5"><circle cx="32" cy="36" r="6"/><circle cx="50" cy="36" r="6"/></g>',
 '<path d="M40 28L24 56m16-28l16 28M40 28v28"/><g transform="rotate(-24 40 28)"><rect x="6" y="24" width="38" height="9" rx="3"/><rect x="22" y="20" width="40" height="17" rx="3"/><rect fill="#ff9161" x="53" y="15" width="16" height="27" rx="3"/></g>',
 '<g transform="rotate(35 40 32)"><path fill="#fd795a" d="M39 22Q17 33 21 51l19-8 18 8q4-18-19-29"/><path d="M30 42Q25 18 40 4q15 14 10 38zM36 47l4 11 4-11"/><circle fill="#7cdeff" cx="40" cy="24" r="6"/></g>',
 '<path d="M47 40Q65 27 61 15L29 5 17 22l36 4-12 13z"/><ellipse cx="25" cy="14" rx="14" ry="9" transform="rotate(-34 25 14)" fill="#fd915a"/><rect x="13" y="38" width="51" height="16" rx="4"/><path d="M23 32h21M22 46h31"/>',
 '<path d="M23 36L9 29m50 7l13-7M30 40L12 48m40-8l14 8m-33-5L21 54m29-11l9 11"/><path fill="#ff8365" d="M17 31Q-2 27 8 11l5 9 7-9q8 13-3 20M63 31q19-4 9-20l-5 9-7-9q-8 13 3 20"/><rect x="20" y="25" width="40" height="21" rx="11"/><circle cx="32" cy="24" r="4"/><circle cx="48" cy="24" r="4"/>',
 '<path d="M28 40l8 13h8l8-13M33 49h14v9H33z"/><path fill="#ff8768" d="M29 43C-16-8 96-8 51 43z"/><path d="M36 43C12-9 68-9 44 43z"/>',
 '<g transform="rotate(-26 40 32)"><path d="M6 31h68M40 21V9M31 9q9 18 18 0z"/><path fill="#68c8f2" d="M4 22h19v20H4zm53 0h19v20H57z"/><rect x="28" y="20" width="24" height="24" rx="6"/><path d="M13 24v16m53-16v16M36 31h8m-4-4v8"/></g>'
 ];
 return '<svg class="v4model" viewBox="0 0 80 64" aria-hidden="true"><g fill="#ffce61" stroke="#162c4d" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">'+paths[i%10]+'</g></svg>'
}
function v4Tasks(d){
 return [
  [T('Сними 24 разных шурупа','Remove 24 different screws'),d.screws.length,24,5],
  [T('Пройди 3 разных уровня','Beat 3 different levels'),d.wins.length,3,15],
  [T('Пройди уровень без подсказок','Beat a level without hints'),+d.clean,1,10]
 ]
}
function v4Label(){
 if(race)return T('Награды','Rewards');
 const d=v4Daily(),n=v4Pending()+Number(pref.v4.last<d.day)+v4Tasks(d).filter(([,a,b],i)=>a===b&&!(d.claims&1<<i)).length;
 return T('Награды','Rewards')+(n?' · ★ '+n:'')
}
function v4ChestArt(open=false){
 return '<div class="v4art '+(open?'v4open':'')+'" aria-hidden="true"><span>✦</span><span>✦</span><svg viewBox="0 0 144 105"><defs><linearGradient id="v4wood" x2="0" y2="1"><stop stop-color="#ff9b46"/><stop offset="1" stop-color="#b22e20"/></linearGradient><linearGradient id="v4gold" x2=".2" y2="1"><stop stop-color="#fff8ae"/><stop offset=".44" stop-color="#ffca37"/><stop offset="1" stop-color="#dd7516"/></linearGradient></defs><ellipse fill="#06142977" cx="72" cy="93" rx="64" ry="9"/><g stroke="#67270b" stroke-width="3" stroke-linejoin="round"><rect x="16" y="42" width="112" height="50" rx="8" fill="url(#v4wood)"/><path d="M19 70h107"/><path fill="url(#v4gold)" d="M15 45h14v37h86V45h14v39q0 10-9 10H24q-9 0-9-10z"/><g class="v4lid"><path fill="url(#v4wood)" d="M13 50V39Q13 13 37 13h70q24 0 24 26v11z"/><path fill="url(#v4gold)" d="M13 44Q13 13 32 13h13Q28 16 28 44zm118 0q0-31-19-31H99q17 3 17 31zM12 42h120v12H12z"/><path stroke="#fff5aa" d="M35 17h74M16 45h111"/></g><path fill="url(#v4gold)" d="M72 31l21 12v19L72 75 51 62V43z"/><path fill="#39efe0" stroke="#256879" d="M72 40l12 8-12 17-12-17z"/><path stroke="#fff" d="M72 43l-7 5"/></g></svg></div>'
}
function v4OpenChest(back){
 if(race||!v4Pending())return;
 const r=pref.v4,num=r.opened++,cash=v4Payout[num%5],extra=1+Math.floor((num%5)/2);
 const skin=Math.floor(num/2)+1,metal=!(num%2);
 r.bank+=extra;s.hints+=extra;pref.coins+=cash;save();dirty=true;
 chime([523,784,1046,1318],.09,.065,.28);
 let watching=false,doubled=false;
 function show(note=''){
  const actions=[[T('К коллекции','View collection'),()=>v4Menu(back,2)]];
  if(v4Pending())actions.push([T('Следующий сундук','Next chest'),()=>v4Menu(back,1)]);
  if(!doubled&&typeof v4DoubleChest==='function'&&canOffer())actions.push([T('▶ Ещё +','▶ Extra +')+cash+T(' за рекламу',' · Watch ad'),double]);
  actions.push([T('Назад','Back'),back]);
  const unlock=skin>5?'':metal?T('Ободок','Rim')+' · '+v4MetalName(skin):T('Поле','Board')+' · '+v4BoardName(skin);
  modal(T('Сундук открыт!','Chest opened!'),'<div id="v4p"><div class="v4spread">'+v4ChestArt(true)+v4Model(num)+'</div><div class="v4money">+'+cash*(doubled?2:1)+T(' монет',' coins')+' · '+T('Подсказки','Hints')+' +'+extra+'</div><p>'+v4ModelName(num)+(unlock?'<br>'+unlock:'')+'</p><div role="status">'+note+'</div></div>',actions,back)
 }
 function double(){
  if(watching||doubled||race||r!==pref.v4)return;
  watching=true;
  v4DoubleChest(cash,earned=>{
   if(r!==pref.v4||!watching||doubled)return;
   watching=false;
   if(earned){doubled=true;pref.coins+=cash;save();dirty=true;chime([660,880])}
   show(earned?'':T('Просмотр не завершён. Награда сохранена.','Video incomplete. Your reward is safe.'))
  })
 }
 show()
}
function v4Menu(back=menu,tab=v4Pending()?1:0,note=''){
 if(race)return back();
 const r=pref.v4,d=v4Daily(),pendingCount=v4Pending(),tasks=v4Tasks(d);
 const due=r.last<d.day,day=due?(r.last===d.day-1?r.streak%7:0):Math.max(0,r.streak-1);
 const tabs=[T('Сегодня','Today'),T('Сундуки','Chests'),T('Коллекция','Collection')];
 let body='<div id="v4p"><div class="v4wallet"><i></i>'+pref.coins+'<span>'+T('Запас подсказок','Spare hints')+' · '+r.bank+'</span></div><div class="v4nav">';
 tabs.forEach((t,i)=>{const hot=i===0?(due||tasks.some(([,a,b],j)=>a>=b&&!(d.claims&1<<j))):i===1&&pendingCount;
 body+='<button data-tab="'+i+'" aria-pressed="'+(i===tab)+'" class="'+(hot?'v4hot':'')+'">'+t+'</button>'});
 body+='</div><div role="status">'+note+'</div>';
 if(tab===0){
  body+='<h3>'+T('Подарок за вход','Daily gift')+' · '+T('день ','day ')+(day+1)+'</h3><div class="v4week">';
  v4Gifts.forEach((g,i)=>{body+='<div class="'+(i===day?'v4now':'')+'"><small>'+(i+1)+'</small>'+(i<day||i===day&&!due?'✓':'+'+g)+'</div>'});
  body+='</div><button data-grab="gift" class="gold" '+(due?'':'disabled')+'>'+(due?T('Забрать +','Claim +')+v4Gifts[day]+T(' монет',' coins'):T('✓ Подарок получен','✓ Gift collected'))+'</button>';
  body+='<h3>'+T('Задания дня','Daily tasks')+'</h3>';
  tasks.forEach(([label,n,total,pay],i)=>{
   const done=d.claims&1<<i,ready=n===total&&!done;
   body+='<button data-grab="'+i+'" class="v4task '+(ready?'v4ready':'')+'" '+(ready?'':'disabled')+'><span>'+label+' <small>'+n+'/'+total+'</small><b><em style="width:'+n/total*100+'%"></em></b></span><strong>'+(done?'✓':(ready?T('Взять','Claim')+'<br>':'')+'+'+pay)+'</strong></button>'
  })
 }else if(tab===1){
  const done=v4Count(),count=pendingCount?10:done%10;
  body+=v4ChestArt();
   body+='<h3>'+T('Сундук №','Chest #')+(r.opened+1)+' · +'+v4Payout[r.opened%5]+T(' монет',' coins')+'</h3><div class="v4meter"><b><em style="width:'+count*10+'%"></em></b>'+count+'/10</div>';
   if(pendingCount)body+='<button class="gold" data-open>'+T('Открыть сундук','Open chest')+(pendingCount>1?' · '+pendingCount:'')+'</button>';
   body+='<p>'+T('Пройди 10 разных уровней, чтобы получить монеты, подсказки и модель. Пропущенные уровни можно пройти позже.','Beat 10 different levels to earn coins, hints and a model. You can play skipped levels later.')+'</p>'
  body+='<div class="v4week chests">'+v4Payout.map((g,i)=>'<div class="'+(i===r.opened%5?'v4now':'')+'"><i></i>+'+g+'</div>').join('')+'</div>'
 }else{
  for(const type of ['rim','board']){
   const metal=type==='rim',available=metal?Math.ceil(r.opened/2):Math.floor(r.opened/2),count=Math.min(6,1+(metal?Math.ceil(Math.min(names.length,100)/20):Math.floor(Math.min(names.length,100)/20)));
   body+='<h3>'+(metal?T('Ободки шурупов','Screw rims'):T('Игровое поле','Board'))+'</h3><div class="v4items">';
   for(let i=0;i<count;i++){
    const label=metal?v4MetalName(i):v4BoardName(i),swatch=metal?v4Metals[i]||['#edfaff','#7293bb']:v4Boards[i];
    body+='<button data-'+type+'="'+i+'" '+(i>available?'disabled':'')+' aria-pressed="'+(r[type]===i)+'"><span class="'+type+'" style="background:linear-gradient(145deg,'+swatch.join(',')+')"></span>'+(i<=available?label:T('Сундук ','Chest ')+(i*2-(metal?1:0)))+'</button>'
   }
   body+='</div>'
  }
  const models=Math.min(10,Math.floor(names.length/10));
  body+='<h3>'+T('Миниатюры','Miniatures')+' · '+Math.min(models,r.opened)+'/'+models+'</h3><div class="v4models">';
  for(let i=0;i<models;i++)body+='<div class="'+(i<r.opened?'':'v4locked')+'">'+v4Model(i)+(i<r.opened?v4ModelName(i):'№ '+(i+1))+'</div>';
  body+='</div>'
 }
 modal(T('Награды','Rewards'),body+'</div>',[[T('Назад','Back'),back]],back);
 const area=panel.querySelector('#v4p');
 area.onclick=e=>{
  const el=e.target.closest('button');
  if(!el||el.disabled||!area.isConnected||shade.hidden||race||pref.v4!==r)return;
  const a=el.dataset;
  if(a.tab!=null)return v4Menu(back,+a.tab);
  if(a.open!=null)return v4OpenChest(back);
  if(a.grab!=null){
   if(v4Daily()!==d)return v4Menu(back,0);
   let cash=0;
   if(a.grab==='gift'){
    if(r.last>=d.day)return;
    r.last=d.day;r.streak=day+1;cash=v4Gifts[day]
   }else{
    const i=+a.grab,[,n,max,pay]=v4Tasks(d)[i];
    if(n<max||d.claims&1<<i)return;
    d.claims|=1<<i;cash=pay
   }
   pref.coins+=cash;save();dirty=true;chime([660,880,1046]);
   return v4Menu(back,0,'+'+cash+T(' монет',' coins'))
  }
  for(const type of ['rim','board'])if(a[type]!=null){
   r[type]=+a[type];stamp='';dirty=true;save();chime([520,780]);
   el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
  }
 }
}

function loadMode(isRace){
 race=isRace;key=race?'arch-bolts-race-03':'arch-bolts-01';
 pref=profiles[key]=Object.assign({en:!/^ru/i.test(window.locale||'en'),sound:true,vibe:true,done:[],n:0},profiles[key]);
 if(!Array.isArray(pref.done))pref.done=[];
 if(!Number.isSafeInteger(pref.coins)||pref.coins<0)pref.coins=0;
 
 pref.done=[...new Set(pref.done)].filter(i=>Number.isInteger(i)&&i>=0&&i<(race?50:100));
 if(!Number.isSafeInteger(pref.infinite)||pref.infinite<0||pref.infinite>1e8)pref.infinite=0;
 if(!Number.isInteger(pref.n)||pref.n<0||pref.n>=(race?50:100)&&pref.n!==100+pref.infinite)pref.n=0;
 if(!race&&!pref.v4&&pref.done.length===50&&pref.done.every(i=>i<50))pref.n=50;
 v4Init();
 if(pref.n>=100&&(race||pref.done.length<100||pref.v4.skipped.length))pref.n=0;
 document.documentElement.lang=pref.en?'en':'ru';
}
function switchMode(isRace){
 let language=pref.en,sound=pref.sound,vibe=pref.vibe;
 loadMode(isRace);Object.assign(pref,{en:language,sound,vibe});document.documentElement.lang=language?'en':'ru';
 start(pref.n);if(race&&(!pref.begin||pref.finish!=null))racePanel()
}
function levelName(i){return i>=100?T('Без конца · ','Endless · ')+(i-99):(pref.en?eng:names)[i]}
 function v4DoubleChest(amount,done){
 if(!adReady('bonus')||ad||race)return done(false);
 hide();if(!requestAd('bonus',ok=>done(!!ok),'chest'))done(false)
 }
 function v4Actions(back){
 if(race)return [];
 const actions=[[v4Label(),()=>v4Menu(back)]];
 if(pref.done.length===100&&!pref.v4.skipped.length)actions.push(['∞ '+levelName(100+pref.infinite),()=>start(100+pref.infinite)]);
 return actions
 }
function choose(){
 modal(T('Шурупчики','Screw Workshop: Clock and Steam'),'<p>'+T('100 уровней · 10 моделей · ∞ · v4.0.0','100 levels · 10 models · ∞ · v4.0.0')+(workshopStart.sessionOnly?T('<br>Без сохранения','<br>Guest mode'):'')+'</p>',[
 [T('Обычная игра','Normal game'),hide],...v4Actions(choose),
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
const T=(ru,en)=>pref.en?en:ru, title=()=> levelName(idx);
let idx=0,beams,bolts,order,total,s,hist,fall,flies,stars,selected,msg,until,lock,ac,buttons=[],last=0,dirty=true,confetti=[],tutorial=false,pending='',soundLast=0;
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function geom(n){
 ensureLevel(n);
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
 if(n>=50)return newGeometry(A,B,n,path,r);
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
 s={gone:bolts.map(()=>false),boxes:order.slice(0,2).map(c=>({c,num:0})),next:2,wait:[],max:5,used:0,hints:race||n<10?3:n<20?2:1,found:false};v4Start();
 hist=[];tutorial=n===0&&!pref.done.includes(0);resetFx();hide()
}
function resetFx(){fall=[];flies=[];stars=[];confetti=[];selected=-1;msg='';until=0;lock=0;pending='';dirty=true}
const alive=(q,b)=>b.ids.some(i=>!q.gone[i]), free=(q,a)=>!q.gone[a.id]&&!chained(q,a)&&!frozen(q,a)&&!rustLeft(q,a)&&!a.cover.some(i=>alive(q,beams[i]));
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
 v4Rim();at(0,-1,()=>{for(let i of [1.4,0]){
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
 box(14,258,412,417,21,grad(258,417,...v4Board()),'#08192b',3);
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
 txt((finalStage()?T('★ ФИНАЛ ','★ FINAL '):T('УРОВЕНЬ ','LEVEL '))+(idx+1)+(idx<100?' / 100':' · ∞'),220,24,14,'#9dc5e9');
 txt(title(),220,49,26,'#fff',900)}
 box(94,68,252,6,3,'#071934');if(s.used)box(94,68,252*s.used/total,6,3,grad(68,6,'#ffec91','#ffbb33'));
 toolbox(0,t);toolbox(1,t);
 let w=spacing()*s.max+12;
 box(190-w/2,182,w,61,23,'#0b1d37','#335375',2);
 for(let j=0;j<s.max;j++){let {x,y}=pocket(j);slot(x,y,21,'#06162b');if(j<s.wait.length&&!flies.some(f=>f.to.x===x&&f.to.y===212))screw(x,y,s.wait[j],18)}
 let part=Math.min(9,Math.floor(idx/10)),showOffer=canOffer();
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
 if(rustLeft(s,a)){const v=a.rust.map(i=>bolts[i]).find(v=>free(s,v));if(v)burst(v.x,v.y,'#ff9442',16);return tell(T('Сними соседние шурупы · ещё ','Remove nearby screws · ')+rustLeft(s,a))}
 if(chained(s,a)||frozen(s,a)){let v=chained(s,a)?bolts[remainingKey(s,a)]:a.ice.map(i=>bolts[i]).find(z=>free(s,z));
 if(v&&!bar(v.x,v.y))burst(v.x,v.y,'#ffec82',16);
 return tell(chained(s,a)?T('Сначала сними ключ на этой цепи','Remove the matching key first'):T('Сними соседний шуруп или второй на планке','Remove a neighbour or its plank mate'))}}
 if(!free(s,a)){chime([180],.04,.04);tell(T('Сначала сними планку сверху','Remove the covering plank first'));return}
 if(!s.used)signal("level_started");hist.push(clone(s));tutorial=false;selected=-1;msg='';until=0;
 let b=beams[a.b],was=s.wait.length;step(s,a,true);v4Move();dirty=true;
 if(pref.vibe){try{if(navigator.vibrate)navigator.vibrate(12)}catch{}};
 chime([540,395,310],.034,.044,.08);chime([s.wait.length>was?280:680],0,.052,.17,.29);
 lock=now()+Math.max(245,...flies.map(f=>f.start-now()+f.duration+20));
 if(s.used===total){if(race&&idx===49){pref.finish=elapsed();pref.record=pref.best==null||pref.finish<pref.best;if(pref.record)pref.best=pref.finish;pref.done=names.slice(0,50).map((_,i)=>i);save()}lock+=380;pending='win'}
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
 if(bar(bolts[id].x,bolts[id].y))rotate();if(selected!==id){s.hints--;v4Hint()}selected=id;chime([590,775]);tell(T('Нажми на выделенный шуруп','Tap the glowing screw'))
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
 modal(T('Шурупчики','Screw Workshop: Clock and Steam'),race?'<p>'+T('Вызов · уровень ','Challenge · level ')+(idx+1)+'/50<br>'+T('Секундомер идёт','Timer running')+'</p>':'<p>'+T('Выбери уровень','Choose a level')+' · '+pref.done.length+(race?'/50':'/100')+'<br>'+(loaded?T('Прогресс сохраняется','Saving enabled'):T('Без сохранения','Guest mode'))+' · v4.0.0'+'</p><div class="map"></div>',[
 [T('Продолжить','Resume'),hide],...v4Actions(menu),...storeAction(menu),...offers(),[T('Связь и реклама','Connection & ads'),()=>diagnostics()],[race?T('Обычная игра','Normal game'):T('Вызов на время','Time challenge'),()=>switchMode(!race)],[T('Мастерская','Workshop')+' · '+pref.done.length+(race?'/50':'/100')+'',()=>shop(Math.floor(idx/10),menu)],[T('Как играть','How to play'),help],
 [T('Звук','Sound')+' · '+(pref.sound?T('Вкл','On'):T('Выкл','Off')),()=>{pref.sound=!pref.sound;save();soundSync();chime([490,660]);menu()}],
 ...(navigator.vibrate?[[T('Вибрация','Vibration')+' · '+(pref.vibe?T('Вкл','On'):T('Выкл','Off')),()=>{pref.vibe=!pref.vibe;save();menu()}]]:[]),
 [pref.en?'Русский':'English',()=>{pref.en=!pref.en;document.documentElement.lang=pref.en?'en':'ru';msg='';dirty=true;save();menu()}]
 ]);
 if(race){let reset=document.createElement('button');reset.textContent=T('Начать вызов заново','Reset challenge');reset.onclick=()=>modal(T('Начать с нуля?','Start over?'),'<p>'+T('Текущий забег сбросится. Рекорд сохранится.','This run will be lost. Your record stays.')+'</p>',[[T('Вернуться','Back'),menu],[T('Сбросить','Reset'),beginRace]],menu);panel.append(reset);return}
 for(let n=0;n<100;n++){let b=document.createElement('button');b.textContent=n+1;b.title=(pref.en?eng:names)[n];b.className=n===idx?'gold':pref.done.includes(n)?'done':'';b.onclick=()=>start(n);$('.map').append(b)}
}
function help(){modal(T('Как играть','How to play'),'<p>'+T('За каждые 10 разных пройденных уровней открой сундук в меню наград. Двойному замку нужны два ключа. Сними два соседних винта, чтобы убрать ржавчину. Цвет под знаком вопроса откроется после снятия винта с той же планки.','Clear 10 different levels for each chest. Use two keys for a double lock. Remove two nearby screws to clear rust. Remove a screw from the same plank to reveal a hidden color.')+'</p><p>'+T('Лёд тает, если снять соседний шуруп или другой конец планки. Золотой ключ открывает замок на цепи. Нажми ↻, чтобы повернуть заслонку. В финале каждой главы доступны две отмены и одна добавочная ячейка.','Melt ice by removing a neighbour or the other end. Gold keys unlock chains. Tap ↻ to turn the bar. Chapter finals allow two undos and one extra slot.')+'</p><p>'+T('За каждый уровень получишь деталь. Нажми «Мастерская», чтобы увидеть модели. Сними планку с сундуком, чтобы получить подсказку. Магнит забирает ещё один свободный шуруп того же цвета, если хватает места.','Earn one part per level. Tap Workshop to view models. Release the chest plank for a hint. Magnets collect a second exposed screw of the same colour if there is room.')+'</p><p>'+T('Нажимай на шурупы. По три шурупа одного цвета заполняют коробку. Другие цвета ждут в ячейках и сами переходят в подходящую коробку.','Tap screws. Three matching screws fill a box. Other colors wait in slots and move into matching boxes automatically.')+'</p><p>'+T('Освободи все планки. Если шуруп закрыт, разбери верхнюю планку. Заполнишь все ячейки — придётся отменить ход, добавить ячейку или начать заново.','Remove every plank. Uncover hidden screws first. If the slots fill up, undo a move, add a slot or retry.')+'</p>',[[T('Играть','Play'),hide]])}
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

const modelIndex=m=>Math.max(0,Math.min(9,Math.floor(m)||0));
const parts=m=>{m=modelIndex(m);return pref.done.filter(i=>Math.floor(i/10)===m).length};
const model=m=>(pref.en?['Pendulum clock','Spark Express','Bolt the robot','Swift helicopter','Aurora ship',"Diver submarine","Lightning racer","Breeze airship","Luna the owl","Cosmos orrery"]:['Часы «Маятник»','Паровоз «Искра»','Робот «Болтик»','Вертолёт «Стриж»','Корабль «Аврора»',"Подлодка «Нырок»","Болид «Молния»","Дирижабль «Ветер»","Сова «Луна»","Планетарий «Космос»"])[modelIndex(m)];
const labelsRU=['Подставка','Корпус','Подвес','Маятник','Колонны','Купол','Обод','Циферблат','Стрелки','Заводной ключ','Рама','Топка','Котёл','Кабина','Крыша','Труба','Колёса','Шатуны','Фонарь','Гудок'];
const labelsEN=['Base','Case','Rod','Pendulum','Pillars','Dome','Bezel','Dial','Hands','Winding key','Frame','Firebox','Boiler','Cab','Roof','Chimney','Wheels','Rods','Headlight','Whistle'];
labelsRU.push(...'Ботинки Ноги Корпус Панель Плечи Клешни Голова Визор Глаза Антенна Полозья Стойки Балка Киль Кабина Стекло Двигатель Мачта Хвостовой-винт Лопасти Киль Борт Палуба Рубка Окна Труба Иллюминаторы Мачта Флаг Волны'.split(' '));
labelsEN.push(...'Boots Legs Body Panel Shoulders Claws Head Visor Eyes Antenna Skids Struts Tail Fin Cabin Glass Engine Shaft Tail-rotor Blades Keel Hull Deck Bridge Windows Funnel Portholes Mast Flag Waves'.split(' '));
labelsRU.push(...["Хвостовые рули","Гребной вал","Балластные цистерны","Прочный корпус","Рубка","Перископ","Обручи","Иллюминаторы","Прожектор","Гребной винт","Спойлер","Шасси","Кокпит","Обтекатель","Ветровое стекло","Выхлопные трубы","Молния","Заднее колесо","Переднее колесо","Фары","Оперение","Стропы","Гондола","Каюта","Воздушный баллон","Полотнища","Стяжки","Эмблема","Мотор","Пропеллер","Жёрдочка","Лапки","Туловище","Нагрудник","Шестерёнка","Крылья","Голова","Глазницы","Линзы","Клюв","Постамент","Фигурная стойка","Звёздный свод","Кольца орбит","Земля","Солнечные лучи","Солнце","Красная планета","Газовый гигант","Созвездия"]);
labelsEN.push(...["Tail fins","Drive shaft","Ballast tanks","Pressure hull","Conning tower","Periscope","Hull bands","Portholes","Searchlight","Propeller","Spoiler","Chassis","Cockpit","Fairing","Windscreen","Exhaust pipes","Lightning bolt","Rear wheel","Front wheel","Headlights","Tail fins","Rigging","Gondola","Cabin","Envelope","Fabric panels","Straps","Emblem","Motor","Propeller","Perch","Talons","Body","Breastplate","Gear","Wings","Head","Eye sockets","Lenses","Beak","Pedestal","Column","Celestial arch","Orbital rings","Earth","Sunbeams","Sun","Red planet","Gas giant","Constellations"]);
function exhibit(m){
 m=modelIndex(m);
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

 // Mechanical toys use the same ten-piece reveal as the original workshop.
 if(m>=5){
 const repeat=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join(''),
 group=(t,p)=>`<g transform="${t}">${p}</g>`,
 move=(t,v,d,p)=>`<g>${anim(t,v,d)}${p}</g>`,
 turn=(x,y,d,p)=>group('translate('+x+' '+y+')',move('rotate','0;360',d,p)),
 radial=(k,p)=>repeat(k,i=>group('rotate('+i*360/k+')',p)),
 curve=(d,c,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`,
 oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${c})"/>`,
 rivet=(x,y)=>O(x,y,3,'steel')+curve('M'+(x-1)+' '+(y+1)+'l2 -2','#253653',1),
 shine=(x,y)=>group('translate('+x+' '+y+')',move('scale','1 1;.58 .58;1 1',1+(x%9)/6,path('M0 -7Q1 -1 6 0Q1 1 0 7Q-1 1 -6 0Q-1 -1 0 -7','light'))),
 prop=(x,y)=>group('translate('+x+' '+y+')',move('scale','1 1;1 .12;1 1',.34,oval(0,-12,5,14,'red')+oval(0,12,5,14,'red'))+O(0,0,7)+rivet(0,0)),
 lens=(x,y,r)=>group('translate('+x+' '+y+') scale('+r/18+')',O(0,0,18,'iron')+O(0,0,16)+O(0,0,12,'glass')+curve('M-8 0Q-7 -6 -2 -8','#fff',2.5)),
 wheel=(x,y,r)=>group('translate('+x+' '+y+') scale('+r/31+')',O(0,0,31,'iron')+O(0,0,25,'steel')+O(0,0,22,'iron')+turn(0,0,.94,radial(6,path('M-4 0L-2 -21H3L5 0Z','gold'))+O(0,0,10,'red')+rivet(0,0))),
 gear=turn(150,108,5,radial(10,R(-3,-20,6,6,'gold',1))+O(0,0,16)+O(0,0,11,'iron')+radial(5,R(-2,-11,4,12,'gold',1))+O(0,0,6,'red'));
 if(m===5)list=[
 path('M93 87L45 50H28L44 92L28 132H45L93 104Z','red')+R(28,49,24,5)+R(28,129,24,5),
 R(23,84,68,13,'steel')+R(33,81,11,20,'iron'),
 R(97,121,122,23,'red',11)+R(118,136,75,8,'steel'),
 path('M42 91Q68 49 150 49H203C269 49 276 135 202 135H150Q68 135 42 91Z','gold')+path('M56 106Q140 133 252 110Q242 136 198 136H149Q87 133 56 106Z','blue'),
 R(128,28,63,29,'blue',10)+R(121,46,78,10)+R(135,34,49,10,'iron',4)+[145,160,175].map(x=>O(x,39,3,'glass')).join(''),
 path('M147 29V14Q147 7 154 7H177V17H158V29Z','steel')+R(170,3,10,18,'red')+R(143,24,19,6),
 path('M88 61Q74 93 88 122L97 125Q85 92 97 58Z M206 49Q220 94 206 135H216Q230 92 216 50Z','red')+[70,91,112].map(y=>rivet(214-Math.abs(y-91)*.13,y)).join(''),
 [116,154,192].map(x=>lens(x,87,17)+rivet(x,120)).join(''),
 (live?'<path d="M257 83L299 61V119L257 97Z" opacity=".35" fill="#fff898" stroke="none"/>':'')+R(247,77,13,25,'iron')+oval(261,90,7,11,'light'),
 prop(24,91)+(live?repeat(5,i=>`<circle cx="${252+i*6}" cy="76" r="${2+i%3}" fill="#92e8ff" fill-opacity=".29" stroke="#bdefff" opacity="0"><animate attributeName="opacity" values="0;1;.75;0" begin="-${i*.44}s" dur="2.2s" repeatCount="indefinite"/><animateMotion path="M0 0q9 -17 0 -32t4 -40" begin="-${i*.44}s" dur="2.2s" repeatCount="indefinite"/></circle>`):'')];
 if(m===6)list=[
 path('M54 105L32 57H46L74 101Z','iron')+path('M18 43H73L67 60H22Z','red')+R(16,42,57,6),
 path('M28 99L73 81H181L269 110L283 128H42Z','iron')+R(35,122,247,9,'gold'),
 path('M61 88Q86 25 120 53L134 84H178L204 103H50Z','red')+R(102,57,17,29,'iron',6)+rivet(110,67),
 path('M27 95Q44 76 82 74L132 85Q211 59 267 97L274 117H29Z','red')+path('M27 109L75 98L142 112L265 102L271 120H28Z','blue')+R(99,111,94,8),
 path('M136 84L152 56Q176 52 189 74Z','glass')+curve('M145 79L156 62L167 62','#efffff',3),
 [90,100].map(y=>R(14,y,57,8,'steel')+R(13,y,9,9,'iron')).join('')+R(95,119,102,9,'iron')+repeat(8,i=>R(101+11*i,120,6,7,'steel',2)),
 path('M150 83H177L152 96H174L121 113L139 99H119Z','light'),
 wheel(70,124,33),
 wheel(225,128,29),
 R(255,98,19,15,'iron',6)+oval(271,105,6,8,'light')+R(249,134,36,6,'red')+(live?move('translate','0 0;-26 0;0 0',.54,curve('M39 150h-9M161 143h-42M200 152h-19','#a7eae9',2)):'')];
 if(m===7)list=[
 path('M86 66L39 15H16L27 64L16 112H39Z','iris')+path('M16 15H26L38 64L26 112H16L27 64Z','gold'),
 curve('M88 91L125 132L146 91L172 132L213 90M100 91L112 129H188L201 91','#bddeed',3),
 path('M101 121H206L188 145H124Q110 145 101 121Z','red')+R(99,120,108,7)+R(125,142,61,6,'steel'),
 R(125,105,64,16,'blue',5)+repeat(4,i=>R(132+i*13,109,9,10,'glass')),
 path('M29 64C103 -14 247 -7 275 64C247 135 103 142 29 64Z','iris'),
 path('M29 64Q172 -13 275 64Q166 33 29 64Z M29 64Q172 141 275 64Q166 95 29 64Z','light')+path('M29 64Q173 34 275 64Q173 94 29 64Z','blue'),
 path('M101 19Q74 64 101 109L111 112Q85 64 111 16Z M215 14Q260 64 215 114L227 110Q271 64 227 18Z','gold')+oval(273,64,6,11,'gold'),
 O(163,64,26)+O(163,64,22,'iris')+path('M163 43L168 57L184 58L172 68L176 84L163 75L150 84L154 68L142 58L158 57Z','light'),
 R(85,123,27,16,'iron',6)+R(89,121,9,20,'gold')+R(75,127,14,8,'steel')+[123,149,175].map(x=>rivet(x,134)).join(''),
 prop(75,131)];
 if(m===8)list=[
 R(60,140,180,12,'gold',6)+both(()=>R(63,136,11,20,'red')+O(68,146,5,'steel')),
 both(()=>[111,121,131].map(x=>R(x,132,9,15,'gold',4)).join('')),
 oval(150,94,56,48,'blue')+both(()=>path('M114 104L116 136L132 140L130 110Z','iris')),
 oval(150,106,33,32,'light')+O(150,108,22,'iron'),
 gear,
 both(()=>move('rotate','8 107 83;34 107 83;8 107 83',2.1,path('M114 66Q68 73 77 134L88 128L93 135Q118 116 114 66Z','iris')+path('M110 80Q91 83 84 120Q102 113 110 80Z','blue')+O(103,83,6)+rivet(103,83))),
 path('M89 9L122 22Q150 15 178 22L211 9L206 46Q218 89 150 89Q82 89 94 46Z','blue')+both(()=>path('M97 18L122 28L102 41Z','gold')),
 both(()=>O(123,53,30)+O(123,53,26,'light')+O(123,53,20,'glass')),
 move('translate','-4 0;-4 0;4 -1;4 -1;0 3;-4 0',3.6,both(()=>O(123,53,14,'iron')+O(119,48,5,'light')+O(128,58,2,'glass'))),
 path('M139 66L150 57L161 66L150 83Z','gold')+path('M150 58L161 66L150 82Z','red')];
 if(m===9){
 const track=(a,b)=>`<ellipse cx="150" cy="79" rx="${a}" ry="${b}" fill="none" stroke="#a4ecff" opacity=".75" stroke-width="1.5"/>`,
 planet=(a,b,d,p)=>`<g>${live?`<animateMotion path="M${a} 0a${a} ${b} 0 1 1 -${2*a} 0a${a} ${b} 0 1 1 ${2*a} 0" dur="${d}s" repeatCount="indefinite"/>`:''}<g transform="translate(${live?150:150+a} 79)">${p}</g></g>`;
 list=[
 R(77,149,146,11,'iris',5)+R(84,143,132,8)+R(96,136,108,9,'blue')+repeat(7,i=>rivet(102+16*i,153)),
 path('M138 84H162Q155 129 193 136H107Q145 129 138 84Z','gold')+R(131,119,38,8,'iris'),
 curve('M81 123A80 70 0 1 1 219 123','#482976',7)+curve('M81 123A80 70 0 1 1 219 123','#ffda69',3)+both(()=>O(81,123,6))+O(150,9,8)+O(150,9,5,'iris'),
 track(115,45)+track(82,36)+track(50,29),
 planet(50,29,6,O(0,0,12,'glass')+path('M-8 -7L0 -10L6 -5L0 -1L-2 5L-7 2Z M7 0L10 4L4 9L1 6Z','mint')),
 turn(150,79,19,radial(12,path('M-5 -24L0 -37L5 -24Z','gold'))),
 O(150,79,27,'red')+O(150,79,24)+curve('M134 77Q137 65 148 64','#fff4bd',4),
 group('rotate(180 150 79)',planet(82,36,9,O(0,0,10,'red')+O(3,3,3,'gold'))),
 planet(115,45,15,group('rotate(-21)',oval(0,0,27,7,'gold')+O(0,0,16,'iris')+path('M-27 0Q0 8 27 0Q26 13 0 12Q-27 12 -27 0Z','gold'))),
 both(()=>curve('M19 40L43 23L55 45','#92cffa',1)+shine(19,40)+shine(43,23)+shine(55,45)+shine(43,122)+shine(64,144))];
 }
 if(m===7)list=list.map((p,i)=>i>=4&&i<=7?group('translate(0 8) scale(1 .83)',p):p);
 if(m===7||m===5)list=list.map(p=>move('translate','0 -4;0 4;0 -4',3.6,p))
 }

 return `<svg viewBox="0 -6 300 180" style="width:100%;display:block;border-radius:16px;background:radial-gradient(#23547b,#0a203b)" stroke="#071a33" stroke-linecap="round" stroke-width="1.25" aria-label="${model(m)}"><defs>${Object.entries({iris:['#e5cbff','#8b66ef','#422685'],mint:['#adffeb','#17d597','#076f63'],gold:['#fff4ad','#ffbf42','#b26318'],red:['#ffac72','#e9482d','#841e22'],blue:['#74f6ec','#159eac','#075375'],iron:['#365372','#13263c','#061525'],glass:['#d4fcff','#71cffc','#2763a0'],steel:['#fff','#94bad6','#456580'],light:['#fff','#fff5cb','#ffc05d']}).map(([id,c])=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join('')}<pattern id="grid" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M0 15V0H15" stroke="#95ddff" opacity=".23" fill="none"/></pattern></defs><rect width="300" height="174" fill="url(#grid)" stroke="none"/><ellipse cx="150" cy="159" rx="${m?126:82}" ry="7" fill="#061325" opacity=".7"/>${m===1?R(10,154,280,4,'steel'):''}${list.map((piece,i)=>`<g opacity="${i<n?1:.19}" style="${i<n?'':'filter:grayscale(1)'}">${piece}</g>`).join('')}</svg>
 <div style="font-weight:bold;margin:12px 0 8px;color:#ffe08a">${model(m)} · ${n}/10</div>
 <div style="display:flex;gap:4px;margin-bottom:12px">${list.map((_,i)=>`<i style="flex:1;height:7px;border-radius:5px;background:${i<n?'#ffc248':'#071b36'}"></i>`).join('')}</div>`
}
function shop(m,close=hide){
 m=modelIndex(m);
 let next=names.findIndex((_,i)=>Math.floor(i/10)===m&&!pref.done.includes(i));
 modal(T('Мастерская','Workshop'),exhibit(m)+'<p>'+(next<0?T('Модель собрана и работает!','Your model is running!'):T('Следующая деталь — ','Next part · ')+(pref.en?labelsEN:labelsRU)[parts(m)+10*m]+T('. Пройди уровень ','. Complete level ')+(next+1))+'</p>',[
 [T('Вернуться','Back'),close]],close)
 const gallery=document.createElement('div');
 gallery.style.cssText='display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px 6px;margin:6px 0 10px';
 for(let i=0;i<10;i++){
   const b=document.createElement('button'),n=parts(i);
   b.title=model(i)+' · '+n+'/10';
   b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(m===i));
   if(i===m)b.className='gold';
   b.style.cssText='margin:0;padding:7px 2px;min-height:44px;border-radius:11px;font-size:16px'+(i!==m&&n===10?';background:#138b78':'');
   b.innerHTML=(i+1)+'<i style="display:block;margin:4px 5px 0;border-radius:3px;height:4px;background:linear-gradient(90deg,'+(m===i?'#8a4500':'#ffdf78')+' '+n*10+'%,#102c45 '+n*10+'%)"></i>';
   b.onclick=()=>shop(i,close);gallery.append(b)
 }
 panel.insertBefore(gallery,panel.lastElementChild)
}
function win(skipped=false){if(!skipped)signal("level_completed");
 const board=s;
 if(board.paid&&!skipped&&!race)return;
 let won=0,doubled=false,notice='';
 if(!race&&!skipped){board.paid=true;won=prize;pref.coins+=won}
 let m=Math.min(9,Math.floor(idx/10)),fresh=idx>=100||!pref.done.includes(idx);
 if(idx>=100){if(!skipped&&idx===100+pref.infinite)pref.infinite++}
 else if(fresh)pref.done.push(idx);
 v4Won(idx,fresh,skipped);
 const campaign=names.slice(0,race?50:100);
 let n=campaign.findIndex((_,i)=>i>idx&&!pref.done.includes(i));
 if(n<0)n=campaign.findIndex((_,i)=>!pref.done.includes(i));
 if(n<0&&!race)n=pref.v4.skipped[0]??(100+pref.infinite);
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
 function show(){modal(skipped?T('Уровень пропущен','Level skipped'):idx>=100?T('Заказ выполнен','Job complete'):parts(m)===10&&fresh?T('Модель ожила!','It’s alive!'):T('Готово!','Well done!'),exhibit(m)+'<p>'+(idx>=100?levelName(idx):fresh?'+ '+(pref.en?labelsEN:labelsRU)[m*10+parts(m)-1]:T('Уровень уже пройден','Already completed'))+' · '+pref.done.length+(race?'/50':'/100')+'</p>'+(won?'<p style="color:#ffdc74">+'+won+T(' монет',' coins')+' · '+wallet()+'</p>'+(notice?'<p>'+notice+'</p>':''):''),[[n<0?T('Сыграть снова','Play again'):T('Дальше · ','Next · ')+levelName(n),next],...v4WinActs(show),...(won&&!doubled&&canOffer()?[[T('▶ Удвоить до 10 за рекламу','▶ Double to 10 • Watch ad'),doubleWin]]:[]),[T('Мастерская','Workshop'),()=>shop(m,show)],[race?T('Меню','Menu'):T('Выбор уровня','Choose level'),()=>leave(true)]],next)}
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
 if(idx>=40)target(s.vertical?198:248,s.vertical?280:438,s.vertical?44:155,s.vertical?155:44,T("Поворот","Rotate"),rotate);for(let a of bolts)if(free(s,a)&&!bar(a.x,a.y)){let color=masked(s,a)?T('Скрытый','Hidden'):(pref.en?['Red','Blue','Yellow','Green','Purple','Pink']:['Красный','Синий','Жёлтый','Зелёный','Фиолетовый','Розовый'])[a.color];target(a.x-24,a.y-24,48,48,(a.magnet?T('Магнит · ','Magnet · '):'')+color+T(' шуруп ',' screw ')+(a.id+1),()=>move(a))}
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
 if(idx<100)list.push(['skip',T('Пропустить уровень','Skip level')]);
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
 return reward==='chest'||reward==='double'&&s.paid||reward==='skip'||reward==='hint'&&!full||reward==='undo'&&Number.isFinite(undos)||reward==='slot'&&!bonusSlot||reward==='rescue'&&full&&hist.length>0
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
    if(reward==='double'||reward==='chest'){if(j.earned){levelsDue=3;rememberAd()}next(j.earned,j.earned?'':adFailure(j))}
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
window.workshopStatus=()=>({version:'4.0.0',online,loaded,cloud:screwVK.cloud,paused,ready:readySent,levelsDue,available:canOffer(),events:window.workshopAdLog()});
bootGame().catch(()=>workshopStart.fail());

