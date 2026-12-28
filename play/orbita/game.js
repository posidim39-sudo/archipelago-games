'use strict';
const $=id=>document.getElementById(id), ctx=id=>$(id).getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rect(g,color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
function dot(g,c,x,y,r=1){rect(g,c,x,y,r,r)}
function star(g,x,y,c,r=2){rect(g,c,x-r,y,2*r+1,1);rect(g,c,x,y-r,1,2*r+1);if(r>2)rect(g,c,x-1,y-1,3,3);dot(g,'#fffbea',x,y)}
function oval(g,c,x,y,rx,ry){for(let i=-ry;i<=ry;i++){const a=Math.round(rx*Math.sqrt(1-i*i/(ry+.25)**2));rect(g,c,x-a,y+i,2*a+1,1)}}
function stamp(g,s,key,x=0,y=0,z=1){s.trim().split(/\s+/).forEach((row,j)=>[...row].forEach((a,i)=>{if(key[a])dot(g,key[a],x+i*z,y+j*z,z)}))}
function drawLogo(){
 const g=ctx('logo');
 g.clearRect(0,0,160,34);
 const letters=[
 '0111110 1100011 1100011 1100011 1100011 1100011 1100011 0111110',
 '1111110 1100011 1100011 1100011 1111110 1100000 1100000 1100000',
 '1111111 1100000 1100000 1111110 1100011 1100011 1100011 1111110',
 '1100011 1100011 1100111 1101111 1111011 1110011 1100011 1100011',
 '111111 111111 001100 001100 001100 001100 001100 001100',
 '0111110 1100011 1100011 1100011 1111111 1100011 1100011 1100011'];
 if(language==='en'){
 letters[1]='1111110 1100011 1100011 1111110 1111000 1101100 1100110 1100011';
 letters[2]='1111110 1100011 1100011 1111110 1100011 1100011 1100011 1111110';
 letters[3]='1111111 1111111 0011100 0011100 0011100 0011100 1111111 1111111'
 }
 // Draw the letter silhouettes in three relief layers.
 const paint=(offset,color,k)=>{
 let x=10;
 for(const rows of letters){let y=2;for(const row of rows.split(' ')){for(let i=0;i<row.length;i++) if(row[i]==='1')rect(g,color,x+3*i-k,y+offset-k,3+2*k,3+2*k);y+=3}x+=(rows.indexOf(' ')+1)*3}
 };
 paint(5,'#100d34',2);paint(0,'#100d34',2);paint(4,'#8144cc',0);paint(2,'#b081ff',0);
 const grad=g.createLinearGradient(0,2,0,26);grad.addColorStop(0,'#fff');grad.addColorStop(.59,'#fffdf9');grad.addColorStop(.6,'#dadbff');grad.addColorStop(1,'#c7c4ff');paint(0,grad,0);
 star(g,4,11,'#ffde6e',3);star(g,5,21,'#c6a9ff',1);star(g,155,8,'#99e3ff',2);star(g,155,21,'#ffde71',3);
}

let lights=[];
function landscape(){
 const g=ctx('sky'),s=ctx('spark'),H=360,W=Math.ceil(H*innerWidth/innerHeight);
 for(const cv of [g.canvas,s.canvas]){cv.width=W;cv.height=H}
 let seed=8077;
 const rnd=()=>((seed=1664525*seed+1013904223>>>0)/4294967296),N=a=>Math.floor(a*rnd());
 const grad=g.createLinearGradient(0,0,0,H);
 theme().sky.forEach((a,i)=>grad.addColorStop([0,.27,.54,.68,.85,1][i],a));
 rect(g,grad,0,0,W,H);
 const glow=(x,y,r,c)=>{
 const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'#29105e00');rect(g,a,x-r,y-r,2*r,2*r)};
 glow(W*.05,151,154,'#613dc280');glow(W*.86,122,168,'#24449d70');
 lights=[];
 for(let i=0;i<W*.78;i++){
 const x=N(W),y=N(268);
 dot(g,['#8680cc','#524a88','#414585','#adaaff','#ebdafa','#6e6fa6'][N(6)],x,y);
 if(rnd()<.11)lights.push([x,y,N(20)]);
 if(rnd()<.034)star(g,x,y,['#f8bc92','#9287f1','#c4e6ff'][N(3)],1+N(2))
 }
 if(theme().id==='nova'){
 for(let i=0;i<80;i++){
 const x=N(W),y=N(205);
 if(i%3===0)star(g,x,y,['#fca6ff','#96ffff','#ffeda3'][N(3)],2+N(3));
 glow(x,y,22+N(28),['#f82fc827','#1bcaff29','#886eff29'][N(3)])
 }}
 const margin=Math.max(0,(W-384)/2);
 function saturn(x,y,R,a,colors,ring){
 glow(x,y,3.8*R,'#b665c35c');
 const belt=(front)=>{
 for(let j=0;j<3900;j++){
 const t=(front?0:Math.PI)+j*Math.PI/3900;
 for(let h=0;h<ring.length;h++){
 if(!ring[h])continue;
 const u=Math.cos(t)*(R*1.72+h),v=Math.sin(t)*(R*.37+h*.26);
 dot(g,ring[h],x+Math.round(u*Math.cos(a)-v*Math.sin(a)),y+Math.round(v*Math.cos(a)+u*Math.sin(a)))
 }}};
 belt(false);
 for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){
 const d=Math.hypot(i,j)/R;if(d>1)continue;
 const v=(j*Math.cos(a)-i*Math.sin(a))/R;
 const stripe=v+.09*Math.sin(i/R*2.7+j*.08)-.07*d*d;
 let k=stripe<-.78?0:stripe<-.63?1:stripe<-.51?2:stripe<-.33?1:stripe<-.1?2:stripe<.03?3:stripe<.13?2:stripe<.49?3:stripe<.58?4:stripe<.73?3:4;
 if((i+j)/R>.57&&Math.hypot(i+R*.33,j+R*.46)>R*1.07)k++;
 if(d>.96&&i+j<0)k=0;
 dot(g,colors[Math.min(k,colors.length-1)],x+i,y+j)
 }
 belt(true)
 }
 const planetR=Math.round(Math.max(15,Math.min(33,margin*.23)));
 saturn(Math.round(Math.max(25,margin*.49)),Math.round(margin<65?53:83),planetR,-.34,theme().planet,['#8e469d','#ffac88','#ffdbad','#ffc897','#d77295',null,'#f1aac4']);
 const moonX=Math.round(W-Math.max(17,margin*.53)),moonY=118,mr=margin>68?14:9;
 glow(moonX,moonY,mr*4,'#526cc9a0');oval(g,'#6f65d3',moonX,moonY,mr,mr);oval(g,'#9891ff',moonX-2,moonY-2,mr-2,mr-2);
 oval(g,'#b5ccff',moonX-4,moonY-4,mr-5,mr-5);
 for(let i=0;i<6;i++)oval(g,'#7876d5aa',moonX+N(mr)-mr/2|0,moonY+N(mr)-mr/2|0,1+N(3),1+N(2));
 for(const [x,y,size] of [[W*.755,35,27],[W*.07,162,20],[W*.92,188,12]]){
 for(let j=0;j<size;j++)dot(g,'rgba(169,162,255,'+(.82-j*.8/size)+')',Math.round(x+j),Math.round(y-j*.5));
 star(g,Math.round(x),y,'#ffc59c',1)
 }
 for(let i=0;i<44;i++){
 const x=N(W),y=N(95)+195,l=7+N(45);
 rect(g,y<231?'#aa74df32':'#ffa6c345',x-l,y,l*2,1);
 for(let j=0;j<11;j++)rect(g,y<231?'#ad76ed17':'#ffaaac20',x-l+N(l*1.4),y-N(5),N(l*.83),1+N(3))
 }
 const wave=(x,j)=>Math.sin(x*.022+j*3)+.68*Math.cos(x*.043+j*7)+.4*Math.cos(x*.1+j)+.18*Math.sin(x*.27+j*7);
 for(let j=0;j<4;j++){
 let drift=0;
 const shade=theme().mountains[j],edge=theme().edges[j];
 for(let x=0;x<W;x++){
 drift=drift*.88+(rnd()-.5)*3;
 const y=Math.round(259+24*j+wave(x,j)*(j<2?11:7)+drift);
 rect(g,shade,x,y,1,H-y);
 if(wave(x+1,j)>wave(x-2,j))rect(g,edge,x,y,1,1+N(4));
 if(j>1&&rnd()<.29){
 const hh=N(j===3?36:20)+6;
 rect(g,shade,x,y-hh,1,hh);
 for(let dy=2;dy<hh;dy++){const r=Math.floor((dy%5*.11+.6)*dy*.21+rnd());rect(g,shade,x-r,y-hh+dy,1+r*2,1)}
 }
 }}
 for(let i=0;i<W*.12;i++){const x=N(W),y=323+N(35);dot(g,['#ffcc7c','#db7fbc','#8562ff'][N(3)],x,y)}
}
function twinkle(t){
 const g=ctx('spark');g.clearRect(0,0,g.canvas.width,360);
 for(const [x,y,i] of lights){const k=Math.sin(t*.0016+i);if(k>0){g.globalAlpha=k;star(g,x,y,'#b5caff',k>.96?2:1)}}g.globalAlpha=1
}
const inks={k:'#110e31',w:'#fff8df',v:'#8984d4',b:'#5f5bb2',s:'#c4cbff',g:'#71ffbe',e:'#13b3a5',p:'#ff8cb0',r:'#dd446f',y:'#ffda56',a:'#ff9234',o:'#b85b39',c:'#6af2ff',d:'#268fd7',u:'#454299',m:'#bc7bff'};
const pictures={
gift:'....ww..ww.... ...wppwwppw... ...wrrwwrrw... ....ppwwpp.... .wwwwwyywwwww. .pppppyyppppp. .rrrrryyrrrrr. ..ppppyypppp.. ..ppppyypppp.. ..ppppyypppp.. ..ppppyypppp.. ..rrrryyrrrr.. ..rrrryyrrrr..',
bomb:'..........yy.. ........ywyyya .......o..ya.. ......ao...a.. ....vvvvo..... ...wsssssv.... ..wssbbbbbu... ..wsbbbbbbuu.. ..sbbbbbbbuu.. ..vbbbbbbruu.. ..vubbbbbuuu.. ...vuuuuuuu... ....vuuuuu....',
beam:'.....wwwwww... ....wyyyyy.... ...wyyyyy..... ..wyyyyy...... .wyyyyy....... wyyyyyyyyyyya. .aaaaaaaaaya.. ......ayya.... .....ayya..... ....aya....... ...aa......... ..a...........',
frost:'......ww...... .c..c.ww.c..c. ..cc.cwwc.cc.. ..ccc.ww.ccc.. .c..ccwwcc..c. .....cwwc..... wwwwwwwwwwwwww ccccccwwcccccc .....cwwc..... .c..ccwwcc..c. ..ccc.ww.ccc.. ..cc.cwwc.cc.. .c..c.ww.c..c. ......cc......',
map:'.........ww... ....ww..wyyw.. ..wwccwwyyyyw. .wccccccwyywc. .cddddcccwwcc. .cddddccgggdc. .cggddcggggdc. .cgggdgggggdc. .cgggggggdddc. .cgggggdddddc. .cggggddwwccc. .ccccwww..ww.. .www..........',

cup:'..wwwwwwwwww.. ..wyyyyyyyya.. yywyyyyyyyyaay y.wyyyyyyyya.a a.wyyyyyyyya.a a.ayyyyyyyaa.a .a.ayyyyyaa.a. ..aaaayyaaaa.. .....ayy...... .....aya...... ....ayyaa..... ...wwyyyya.... ..aoooooooa...',
flag:'..ww.......... ..wscccccc.... ..wsggggggcc.. ..wsgggggggg.. ..wsgggggggg.. ..wseeeeeegg.. ..ws......ee.. ..ws.......... ..ws.......... ..ws.......... ..ss.......... .vvvv.........',
star:'......ww...... .....wyyw..... .....wyyw..... ....wyyyyw.... wwwwyyyyyywwww wayyyyyyyyyyaw .ayyyyyyyyyya. ..ayyyyyyyya.. ...yyyyyyyy... ...yyyaayyy... ..ayyaaayyaa.. ..ayao..oaya.. ..ao......oa..',
gem:'...wwwwwwww... ..wccwcccwcc.. .wccwcccccwcc. wccwcccccccwcc wwwwwwwwwwwwww .dccdccccdccd. ..dccdccdccd.. ...dcdccddd... ....ddccdd.... .....dddd..... ......dd......',
rocket:'........wwwww. ......wwsssww. .....wssdddsw. ....wwsdccdsw. .pppwwsdcdss.. prrswwsdddss.. ..sswwsssss... ...swwsssrr... ..avvvv..pr... .ywa.....pr... awya.....r.... aya........... a.............',
planet:'.....wwww..... ...wppppppp... ..wppppppppr.y .wppppppprrr.y .ppppprrrrraa. .prrrrrraayyu. .rrrraayyyuuu. .raayyyuuuuuu. aayyymmmuuuu.. yy.mmmmmuuu... ....uuuuu.....',
heart:'..www....www.. .wpppw..wpppw. wpppppwwpppppr wpwwpppppppppr wpwppppppppppr pppppppppppprr .pppppppppprr. ..pppppppprr.. ...pppppprr... ....pppprr.... .....pprr..... ......rr......',
crown:'......ww...... .....wyyw..... w....yyyy....w wy..yyyyyy..wy wyayyyyyyyyaya wyyayyyyyyayya wyyyaayyaayyya .yyyyyyyyyyya. .ayyypppyyyya. .ayyaaprpyyya. .aaaaaaaaaaaa. .wwyyyyyyyyya.'
};
function pic(canvas,name){
 const g=canvas.getContext('2d');canvas.width=canvas.height=16;
 stamp(g,pictures[name],inks,1,Math.floor((16-pictures[name].split(' ').length)/2))
}
function sprites(parent=document){for(const c of parent.querySelectorAll('[data-pic]'))pic(c,c.dataset.pic)}
function mascot(blink){
 const g=ctx('friend');g.clearRect(0,0,84,61);
 star(g,15,34,'#f7d58a',2);star(g,71,22,'#bbabff',2);star(g,60,8,'#ffec93',1);star(g,24,10,'#c9eeff',1);
 g.save();g.translate(41,32);g.rotate(-.16);
 // Boots, tail, backpack and suit.
 for(let k=0;k<2;k++){
 const c=k?'#b49afa':'#15102d',r=k?2:3;
 for(let j=0;j<18;j++)oval(g,c,8+j,Math.round(11+Math.sin(j*.24)*6),r,r);
 oval(g,c,25,4,r,r);oval(g,c,24,3,r,r)
 }
 oval(g,'#171436',8,7,9,10);oval(g,'#776cc9',8,7,7,8);
 oval(g,'#14112f',0,8,12,11);oval(g,'#a9a2ee',0,8,10,9);oval(g,'#fff5fb',-2,7,8,9);
 for(const [x,y] of [[-8,17],[5,18],[12,7],[-14,3]]){
 oval(g,'#13122e',x,y,5,5);oval(g,'#a6a1e4',x,y,4,4);oval(g,'#fff3fe',x-1,y-1,3,3)}
 rect(g,'#494578',-6,9,10,5);rect(g,'#ffb563',-5,10,3,2);dot(g,'#55f9de',0,10,2);
 oval(g,'#0e112f',-2,-7,19,17);oval(g,'#bba6f8',-2,-7,17,15);oval(g,'#fff5fb',-3,-8,16,14);
 oval(g,'#554c99',-4,-7,15,13);oval(g,'#393668',-4,-6,14,11);
 // The pilot inside the visor.
 stamp(g,[
 '...kk..............kk...',
 '..kwwkk..........kkwwk..',
 '..kwppwkk......kkwppwk..',
 '..kwpppwwkkkkkkwwpppwk..',
 '..kwppwwwwwwwwwwwwppwk..',
 '..kwwwwwwwwwwwwwwwwwwk..',
 '.kwwwwwwwwwwwwwwwwwwwwk.',
 '.kwwwwwwwwwwwwwwwwwwwwk.',
 '.kwwwwkkwwwwwwwwkkwwwwk.',
 '.kwwwwkkwwwwwwwwkkwwwwk.',
 '.kwwwwkkwwwppwwwkkwwwwk.',
 '.kwpppwwwwwkkwwwwwpppwk.',
 '..kwwwwwkwkwwkwkwwwwwk..',
 '...kwwwwwkwwwwkwwwwwk...',
 '....kswwwwwwwwwwwwsk....',
 '.....kksssssssssskk.....',
 '.......kkkkkkkkkk.......'
 ].join(' '),inks,-16,-15);
 if(blink){rect(g,'#fff8df',-10,-7,2,2);rect(g,'#fff8df',0,-7,2,2)}
 rect(g,'#a3fcff',-15,-14,2,4);rect(g,'#a3fcff',-13,-16,4,2);dot(g,'#fff8fe',-9,-17,2);
 rect(g,'#26204b',10,-9,6,9);rect(g,'#8571cf',11,-8,5,7);rect(g,'#ffbf6a',13,-7,2,5);
 g.restore()
}
mascot(false);

const shapes=[
 [1,'111/010/010'],[5,'101/111'],[2,'11/10'],[3,'111'],[4,'11/11/10'],[6,'11'],
 [7,'010/111/010'],[3,'11/11'],[1,'111/001'],[5,'11/01'],[4,'111'],[2,'11']
].map(([color,s])=>({color,form:s.split('/').map(row=>Array.from(row,Number))}));

// Render the flight deck sounds once, at 24 kHz. All envelopes finish at zero.
const soundBank=new Map(),voices=new Set();
function orbitSample(name){
 if(soundBank.has(name))return soundBank.get(name);
 const [duration,pitches,step,air,glide]={
  start:[.72,[293.66,440,554.37,659.26],.073,.04,.02],
  slide:[.074,[235],0,.42,-.22], turn:[.22,[587,880],.034,.09,.16],
  tap:[.086,[395],0,.15,-.06], drop:[.24,[100,148],.014,.28,-.38],
  win:[.9,[440,554.37,659.26,880],.067,.05,.01],
  up:[1.42,[293.66,440,587,740,880,1174,1479],.112,.045,.009],
  over:[1.12,[370,293.66,220,146.83],.136,.09,-.043],
  pause:[.52,[587,440],.086,.034,-.03],
  blast:[.58,[122,63],.037,.69,-.61],beam:[.46,[1280,775],.025,.12,-.79],
  frost:[.84,[1318,1568,1976,2637],.047,.075,.025]
 }[name];
 const sr=24000,b=synth.createBuffer(1,Math.ceil(duration*sr),sr),data=b.getChannelData(0);
 let seed=1209,lo=0;
 pitches.forEach((f,j)=>{
  const offset=Math.round(step*j*sr),n=data.length-offset;
  let phase=0;
  for(let i=0;i<n;i++){
   const t=i/sr,u=i/n;
   phase+=2*Math.PI*f*(1+glide*(1-Math.exp(-22*t)))/sr;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   lo+=.36*(seed/2147483648-1-lo);
   const env=Math.min(1,t/.003)*(1-u)**2*Math.exp(-2.2*u);
   const bell=.54*Math.sin(phase)+(.25*Math.sin(2.013*phase)+.12*Math.sin(3.976*phase))*Math.exp(-12*t);
   data[i+offset]+=env*((1-air)*bell+air*lo*2.2*Math.exp(-5*u))*(name==='slide'?.097:.22);
  }
 });
 soundBank.set(name,b);return b
}
function effect(name){
 if(!PG.audio||PG.blocked||!profile.sound||busy||document.hidden)return;
 try{
 synth??=new (window.AudioContext||window.webkitAudioContext)();
 if(synth.state==='suspended')synth.resume().catch(()=>{});
 const source=synth.createBufferSource();
 source.buffer=orbitSample(name);source.connect(synth.destination);
 source.onended=()=>{voices.delete(source);source.disconnect()};
 voices.add(source);source.start()
 }catch{}
}
function showNotice(message,intro=false){
 clearTimeout(noticeTimer);$('notice').textContent=message;
 $('notice').classList.toggle('intro',intro);
 $('notice').classList.add('visible');
 noticeTimer=setTimeout(()=>$('notice').classList.remove('visible'),intro?1200:1900)
}
function can(f,x,y){
 return f.every((row,j)=>row.every((v,i)=>!v||(x+i>=0&&x+i<W&&y+j>=0&&y+j<H&&!game.grid[y+j][x+i])))
}
function spawn(index,y=0){
 const {form,color}=shapes[index];
 game.p={x:Math.floor((W-form[0].length)/2),y,form,color};
 elapsed=landTime=moves=0;dirty=true;
 return can(form,game.p.x,game.p.y)
}
function bottom(){
 let {x,y,form}=game.p;
 while(can(form,x,y+1))y++;
 return y
}
function cells(p,fn){
 p.form.forEach((row,j)=>row.forEach((v,i)=>{if(v)fn(i+p.x,j+p.y,p.color)}))
}
function action(cmd){
 if(busy||$('modal').open)return;
 if(state==='start')primary();
 if(state!=='run')return;
 const p=game.p;
 if(cmd==='drop'){
 const y=bottom();game.score+=2*(y-p.y);p.y=y;commit();return
 }
 if(cmd==='down'){
 if(can(p.form,p.x,p.y+1)){
 p.y++;game.score++;updateScores();elapsed=landTime=0;dirty=true
 }
 return
 }
 const wasGround=!can(p.form,p.x,p.y+1);
 if(cmd==='turn'||cmd==='ccw'){
 const f=p.form[0].map((_,i)=>p.form.map(row=>row[i]).reverse());
 if(cmd==='ccw'){f.reverse();f.forEach(row=>row.reverse())}
 const baseX=p.x+Math.floor((p.form[0].length-1)/2)-Math.floor((f[0].length-1)/2);
 const baseY=p.y+Math.floor((p.form.length-1)/2)-Math.floor((f.length-1)/2);
 const shift=[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0],[-1,-1],[1,-1],[0,-2]].find(([i,j])=>can(f,baseX+i,baseY+j));
 if(!shift)return;
 p.x=baseX+shift[0];p.y=baseY+shift[1];p.form=f;effect('turn')
 }else{
 const dx=cmd==='left'?-1:1;
 if(!can(p.form,p.x+dx,p.y))return;
 p.x+=dx;effect('slide')
 }
 if(wasGround&&moves++<10)landTime=0;
 dirty=true
}

// Chunky tiles with bevelled edges and a reflected highlight.
function tile(g,x,y,w,c,ghost=false){
 g.save();g.translate(x,y);g.scale(w/20,w/20);
 const a=theme().tiles[c-1];
 if(ghost){
 g.globalAlpha=.16;rect(g,a,1,1,18,18);g.globalAlpha=.73;g.strokeStyle=a;g.lineWidth=1;g.setLineDash([3,1]);g.strokeRect(1.5,1.5,17,17);
 }else{
 rect(g,a,2,1,16,18);rect(g,a,1,2,18,16);
 rect(g,'#200e5844',1,14,18,4);rect(g,'#200e5855',2,18,16,1);
 rect(g,'#180b491f',16,2,3,14);rect(g,'#ffffff3b',1,2,3,13);
 rect(g,'#ffffff59',2,1,16,2);rect(g,'#ffffff26',4,3,12,2);
 rect(g,'#ffffffcc',3,2,5,1);rect(g,'#ffffffcf',2,3,2,3);dot(g,'#ffffff90',9,2,1);
 rect(g,'#ffffff45',5,15,10,1);rect(g,'#ffffff29',15,13,1,2);
 if(profile.theme==='orbit'){
 // Seven engraved starship markings let players distinguish similar colors.
 const masks=[0,0x04e40,0x0aea0,0x0eae0,0x04a40,0x0a4a0,0x0e440,0x044e0];
 const shape=masks[c]||0;
 for(let row=0;row<3;row++)for(let col=0;col<3;col++){
  if(shape&(1<<(15-row*4-col))){
   rect(g,'#1c145944',7+2*col,8+2*row,2,2);
   rect(g,'#ffffff8a',7+2*col,7+2*row,2,2)
  }
 }
 }else if(profile.theme==='nova'){
 rect(g,'#ffffff8c',5,5,10,1);rect(g,'#ffffff8c',5,6,1,5);
 star(g,11,10,'#fff2df',3)
 }else if(profile.theme==='polar'){
 rect(g,'#ffffff66',4,4,12,2);rect(g,'#ffffff55',4,6,2,8)
 }else if(profile.theme==='dawn'){
 rect(g,'#ffffff55',3,11,14,2);rect(g,'#ffffff33',3,8,14,1)
 }else if(profile.theme==='orchid'){
 dot(g,'#ffffff77',10,7,2);rect(g,'#ffffff77',8,9,6,2);dot(g,'#ffffff77',10,11,2)
 }
 }
 g.restore()
}
let oldBoard;
function dimensions(id){
 const c=$(id),r=c.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);
 c.width=Math.max(1,Math.round(r.width*d));c.height=Math.max(1,Math.round(r.height*d))
}
function resize(){
 landscape();dimensions('board');dimensions('preview');
 oldBoard=document.createElement('canvas');const g=oldBoard.getContext('2d');
 const w=oldBoard.width=$('board').width,h=oldBoard.height=$('board').height;
 const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,theme().well[0]);grad.addColorStop(1,theme().well[1]);
 rect(g,grad,0,0,w,h);
 for(let i=1;i<W;i++)rect(g,'#7567b52d',Math.round(i*w/W),0,Math.ceil(w/550),h);
 for(let i=1;i<H;i++)rect(g,'#7567b52d',0,Math.round(i*h/H),w,Math.ceil(w/550));
 if(game){drawPreview();paint()}
}
function drawPreview(){
 const g=ctx('preview'),{width:w,height:h}=g.canvas;
 const {color,form}=shapes[game.next],size=Math.min(w*.265,h/(form.length+.38));
 g.clearRect(0,0,w,h);
 cells({form,color,x:0,y:0},(x,y,c)=>tile(g,(w-form[0].length*size)/2+x*size,(h-form.length*size)/2+y*size,size,c))
}
function paint(){
 const g=ctx('board'),w=g.canvas.width/W;
 g.drawImage(oldBoard,0,0);game.grid.forEach((a,y)=>a.forEach((c,x)=>{if(c)tile(g,x*w,y*w,w,c)}));
  for(const [x,y] of game.gems){
 const a=(x+.5)*w,b=(y+.48)*w;
 g.save();g.translate(a,b);g.scale(w/20,w/20);
 for(let i=-6;i<=6;i++){const q=6-Math.abs(i);rect(g,'#261444',-q,i,q*2+1,1)}
 star(g,0,0,'#feee68',4);g.restore()
 }
 if(state!=='over'&&state!=='won'){
 const y=bottom();
 if(y!==game.p.y)cells({...game.p,y},(x,y,c)=>tile(g,x*w,y*w,w,c,true));
 cells(game.p,(x,y,c)=>tile(g,x*w,y*w,w,c))
 }
 if(game.ice>0){g.save();g.strokeStyle='#6af4ff';g.lineWidth=w*.18;g.strokeRect(0,0,g.canvas.width,g.canvas.height);g.restore()}
 for(const fx of flashes){
 const k=fx.life/.34;g.save();g.globalAlpha=k*.8;
 if(fx.bomb){
 g.strokeStyle='#ffae6e';g.lineWidth=w*.22*k;g.beginPath();g.arc(fx.x*w,fx.y*w,(1-k)*w*2,0,Math.PI*2);g.stroke()
 }else{
 rect(g,'#80fcff',0,(fx.y+.5-.5*k)*w,g.canvas.width,w*k);
 rect(g,'#ffffff',0,(fx.y+.5-.19*k)*w,g.canvas.width,w*k*.38)
 }
 g.restore()
 }
 for(const p of particles){g.globalAlpha=Math.min(1,p.life*4);dot(g,p.c,p.x*w,p.y*w,w*.13)}
 g.globalAlpha=1;dirty=false
}

const W=9,H=15,KEY='orbita-v2';
const themes=[
 {id:'orbit',name:['Орбита','Orbit'],cost:0,tiles:['#28deed','#ab76ff','#ffbf49','#ff659a','#57edb7','#6286ff','#ff855b'],accent:'#a596ff',frame:'#635ac0',edge:'#6c62aa',well:['#100e2b','#181638'],sky:['#0b0e2e','#141644','#2f2366','#553089','#aa518f','#190f40'],mountains:['#714490','#472775','#261d55','#111435'],edges:['#ba6eaa','#774698','#412b73','#231e50'],planet:['#ffdec0','#ffb08d','#f88790','#c7599c','#773d99','#46277e']},
 {id:'polar',name:['Полюс','Polar'],cost:50,tiles:['#44fff2','#b1a3ff','#e1ef86','#ff94cd','#61e698','#629aff','#ffab7b'],accent:'#79ffee',frame:'#268aa3',edge:'#418ba2',well:['#091c35','#10324b'],sky:['#021530','#0c2d50','#044a65','#12978d','#82dbbe','#21466b'],mountains:['#3b94a0','#186377','#143852','#0b1c36'],edges:['#a4f6e5','#51b9be','#307a98','#175675'],planet:['#f5fff3','#b7fff5','#7fdceb','#63a6e2','#51499e','#392979']},
 {id:'orchid',name:['Орхидея','Orchid'],cost:100,tiles:['#5ce5fa','#c48aff','#f8dd6c','#ff609c','#95f9bd','#718dff','#ff946e'],accent:'#ffa4db',frame:'#aa509a',edge:'#915692',well:['#22102f','#351840'],sky:['#240d32','#441348','#762059','#b1407d','#ff96af','#441244'],mountains:['#a94887','#6c2766','#3c2053','#251337'],edges:['#ee87b7','#b63c85','#65356e','#40244e'],planet:['#fff2f9','#ffc6de','#ffa2cb','#cc67c2','#863589','#46277e']},
 {id:'dawn',name:['Рассвет','Sunrise'],cost:160,tiles:['#4ce6dc','#ce8aff','#ffd238','#fa5280','#ade566','#6b9cff','#ff8651'],accent:'#ffd38e',frame:'#b05e56',edge:'#946169',well:['#221331','#391c3e'],sky:['#1b153b','#432151','#a33161','#eb624e','#ffbe65','#47243c'],mountains:['#d06a56','#914052','#55264b','#221631'],edges:['#ffca73','#dc7654','#8d445e','#502246'],planet:['#fff9c6','#ffe490','#ffa222','#d55442','#8a3352','#4e2558']},
 {id:'nova',name:['Нова','Nova'],cost:220,tiles:['#12f9eb','#bf57ff','#ffe858','#ff457e','#66f981','#5081ff','#ff945f'],accent:'#eeadff',frame:'#566dfa',edge:'#8d74cc',well:['#0e082a','#1e1150'],sky:['#0b072e','#1d1252','#432289','#8150e3','#46dafa','#180c48'],mountains:['#5663cc','#482c9d','#2d1d6e','#0f0b37'],edges:['#94ffff','#ad7eff','#5048c7','#362280'],planet:['#ffefcb','#ffcbff','#e292ff','#8d61ff','#485ada','#342283']}
];
const boosts=[
 {pic:'bomb',name:['Бомба','Bomb'],desc:['Взрывает область 4×4 на вершине башни и собирает кристаллы в ней.','Blasts a 4×4 area at the top and collects any gems inside.'],price:8},
 {pic:'beam',name:['Луч','Beam'],desc:['Убирает до двух нижних рядов и засчитывает их в цель.','Clears up to two bottom rows and counts them toward your goal.'],price:12},
 {pic:'frost',name:['Заморозка','Freeze'],desc:['Замедляет падение втрое на 8 фигур.','Makes 8 pieces fall three times slower.'],price:6}
];
const sectors=[['Лира','Lyra'],['Орион','Orion'],['Вега','Vega'],['Пегас','Pegasus'],['Кит','Cetus'],['Феникс','Phoenix'],['Кассиопея','Cassiopeia'],['Андромеда','Andromeda'],['Лебедь','Cygnus'],['Дракон','Draco']];
const medals=[
 ['star',['Первый свет','First light'],['Уберите первый ряд','Clear your first row'],n=>n>0],
 ['gem',['Двойная звезда','Binary star'],['Уберите два ряда за ход','Clear two rows in one move'],n=>n>=2],
 ['rocket',['На взлёт','Lift off'],['Пройдите три уровня','Beat three levels'],()=>profile.completed>=3],
 ['planet',['Спутник','Satellite'],['Наберите 2 000 очков за партию','Score 2,000 points in one game'],()=>game.score>=2000],
 ['heart',['Комета','Comet'],['Очищайте ряды два хода подряд','Clear rows on two consecutive turns'],()=>game.combo>=2],
 ['crown',['Капитан','Captain'],['Пройдите первый сектор','Finish the first sector'],()=>profile.completed>=10],
 ['gift',['По расписанию','Right on time'],['Выполните миссию дня','Finish the daily mission'],()=>profile.daily>=0],
 ['beam',['Скорость света','Light speed'],['Уберите 25 рядов в одном марафоне','Clear 25 rows in one endless game'],()=>game.mode==='endless'&&game.rows>=25],
 ['cup',['Покоритель звёзд','Stargazer'],['Пройдите все 100 уровней','Beat all 100 levels'],()=>profile.completed===100]
];
let language='ru',profile,game,state='boot',elapsed=0,landTime=0,moves=0,particles=[],flashes=[],dirty=true,last=0,noticeTimer,synth,busy=false;
const held=new Map();
const theme=()=>themes.find(t=>t.id===profile.theme)||themes[0];
const L=(ru,en)=>language==='en'?en:ru, tr=pair=>L(...pair);
const today=()=>Math.floor((PG.now?.()||Date.now())/86400000);
const int=(n,d=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=0&&n<=max?n:d;
function read(key){
 try{return JSON.parse(PG.get(key))||{}}catch{return {}}
}
function save(urgent=true){
 if(!profile)return;
 try{PG.set(KEY,JSON.stringify(profile),urgent)}catch{}
}
function loadProfile(){
 const a=read(KEY),old=read('orbita-local-v1'),p=a.v===2?a:old;
 const owned=themes.filter(t=>!t.cost||t.cost&&p.owned?.includes?.(t.id)).map(t=>t.id);

 const records=Array.isArray(p.records)?p.records.filter(r=>int(r?.score)>0&&int(r?.day)>0).slice(0,10):[];
 profile={v:2,guide:int(p.guide,a.v===2||old.game?31:0,31),sound:p.sound!==false,lang:['ru','en'].includes(p.lang)?p.lang:null,stars:int(p.stars),
  owned,theme:owned.includes(p.theme)?p.theme:'orbit',stock:[3,2,3].map((n,i)=>int(p.stock?.[i],n)),
  completed:int(p.completed,0,100),best:int(p.best),medals:medals.map((m,i)=>i).filter(i=>Array.isArray(p.medals)&&p.medals.includes(i)),
  campaignWins:int(p.campaignWins),videoGift:int(p.videoGift,-1),
  daily:int(p.daily,-1),gift:int(p.gift,-1),records,runs:{},focus:p.focus||'level',tips:p.tips!==false};
 language=profile.lang||PG.lang||'ru';
 for(const key of ['level','endless','daily']){
  const g=p.runs?.[key];
  if(valid(g,key))profile.runs[key]=g
 }
 if(a.v!==2&&old.game){
  const legacy={...makeGame('endless'),...old.game};
  if(valid(legacy,'endless')){profile.runs.endless=legacy;profile.focus='endless'}
 }
}
function valid(g,mode){
 try{
 if(!g||g.mode!==mode||!int(g.num,0,100)||g.mode==='level'&&g.num>profile.completed+1||g.mode==='daily'&&g.day!==today())return false;
 if(!g.grid?.every(r=>r.length===W&&r.every(n=>int(n,-1,7)>=0))||g.grid.length!==H)return false;
 if(!g.bag?.every(i=>shapes[i])||!shapes[g.next]||!g.gems?.every(([x,y])=>g.grid[y][x]))return false;
 if(!['score','rows','combo','placed','peak','burst','ice','seed'].every(k=>int(g[k],-1)>=0))return false;
 if(g.step!==undefined&&!int(g.step,0,2000))return false;
 const p=g.p;if(!Number.isInteger(p.x)||!Number.isInteger(p.y)||!p.form.some(r=>r.some(Boolean))||!int(p.color,0,7))return false;
 if(mode!=='endless'&&(!['score','rows','placed','burst','peak','gems'].includes(g.goal?.kind)||!int(g.goal.target)))return false;
 return p.form.every((r,j)=>r.every((v,i)=>!v||g.grid[p.y+j]?.[p.x+i]===0))
 }catch{return false}
}
function rand(g,n){
 g.seed=(Math.imul(g.seed,1664525)+1013904223)>>>0;
 return Math.floor(g.seed*n/4294967296)
}
function nextIndex(g=game){
 if(!g.bag.length){
 g.bag=shapes.map((_,i)=>i);
 for(let i=g.bag.length-1;i>0;i--){const j=rand(g,i+1);[g.bag[i],g.bag[j]]=[g.bag[j],g.bag[i]]}
 }
 return g.bag.pop()
}
// Campaign milestones: level, line goal, milliseconds per cell, obstacle height.
const milestones=[
 [1,2,1014,0],[2,3,945,2],[3,4,825,3],[5,5,740,3],[6,6,685,4],
 [10,9,565,4],[20,12,450,5],[40,16,345,5],[70,21,260,6],[100,26,190,7]
];
const campaign=Array.from({length:101},(_,n)=>{
 const i=Math.max(1,milestones.findIndex(a=>a[0]>=n));
 const a=milestones[i-1],b=milestones[i];
 const step=k=>Math.round(a[k]+(b[k]-a[k])*(n-a[0])/(b[0]-a[0]));
 return {rows:step(1)+(n>=5?1:0),speed:step(2),height:Math.max(step(3),n>=7?5:n>=5?4:0)}
});
function mission(num,mode='level',day=today()){
 if(mode==='daily'){
  const rows=10+num%5,limit=Math.ceil(rows*2.65)+4;
  return [
   {kind:'rows',target:rows+2},
   {kind:'gems',target:5+num%4,minRows:rows},
   {kind:'score',target:rows*245,limit},
   {kind:'peak',target:2,minRows:rows},
   {kind:'placed',target:Math.ceil(rows*2.7),minRows:rows-1},
   {kind:'burst',target:2,minRows:rows},
   {kind:'rows',target:rows,limit}
  ][day%7]
 }
 if(num===1)return {kind:'rows',target:2};
 if(num===2)return {kind:'placed',target:7};
 const {rows}=campaign[num];
 switch(num%10){
  case 0:return {kind:'rows',target:rows,limit:[24,32,37,42,46,49,53,57,59,63][num/10-1]};
  case 2:return {kind:'placed',target:Math.ceil(rows*2.6),minRows:rows-2};
  case 3:case 9:return {kind:'score',target:num===3?850:50*Math.round(rows*(210+7*rows)/50)};
  case 4:case 8:return {kind:'gems',target:3+Math.floor(num/14)+(num%10===8?1:0),minRows:rows};
  case 5:return {kind:'burst',target:num>=35?3:2,minRows:rows};
  case 6:return {kind:'score',target:50*Math.round(rows*(215+7*rows)/50),limit:Math.ceil(rows*2.45)+3};
  case 7:return {kind:'peak',target:num>=57?3:2,minRows:rows};
  default:return {kind:'rows',target:rows}
 }
}
// Heights, left to right. The seeded bag is shuffled independently of the gaps.
const terrain=['654300246','630024566','602345026','624500246','660135420',
 '640260356','430263056','663300156','601246025','026410356','630250036','503164260'];
function obstacles(g){
 const {num,grid,goal}=g,h=campaign[num].height;
 const columns=Array.from(terrain[(num-3+Math.floor(num/10)*5)%terrain.length],Number);
 if(rand(g,2))columns.reverse();
 columns.forEach((v,x)=>{
  const height=Math.round(v*h/6);
  let c=1+rand(g,7);
  for(let i=0;i<height;i++){
   if(rand(g,3)===0)c=1+rand(g,7);
   grid[H-1-i][x]=c
  }
 });
 if(goal.kind==='gems'){
  // Spread the gems over multiple rows, all reachable from above.
  const spots=grid.slice(-h).reverse().map((row,i)=>row.flatMap((c,x)=>c?[[x,H-1-i]]:[]));
  for(let i=0;g.gems.length<goal.target;i++){
   const row=spots[i%h];
   if(row.length)g.gems.push(...row.splice(rand(g,row.length),1))
  }
 }else if(num>=7){
  for(let i=0;i<Math.max(1,Math.floor(num/21));i++){
   const row=grid[H-1-rand(g,h-1)],solid=row.flatMap((c,x)=>c?[x]:[]);
   if(solid.length>=4)row[solid[rand(g,solid.length)]]=0
  }
 }
}
function makeGame(mode,num=1,day=today()){
 if(mode==='daily')num=21+(day*17)%47;
 const seed=mode==='daily'?Math.imul(day,747796405)>>>0:mode==='endless'?Math.floor(Math.random()*4294967296):Math.imul(num,2654435761)>>>0;
 const grid=Array.from({length:H},()=>Array(W).fill(0));
 const g={mode,num,day,seed,grid,bag:[],score:0,rows:0,placed:0,combo:0,burst:0,peak:0,ice:0,revived:false,gems:[],goal:mode==='endless'?null:mission(num,mode,day)};
 if(mode==='endless'||mode==='level'&&num===1){
  ['000000006','220000066','204000550','244403557','661103377'].forEach((s,i)=>grid[H-5+i]=Array.from(s,Number));
  g.bag=[1,0]
 }else if(mode==='level'&&num===2){
  // The second tutorial keeps the original fixed opening.
  const h=2+rand(g,2),w=2+rand(g,2),x=rand(g,W-w+1);
  for(let j=0;j<h;j++){
   const len=j<2?w:w+rand(g,3);
   const a=j<2?x:Math.min(W-len,Math.max(0,x-rand(g,len-w+1)));
   const row=grid[H-1-j];let c=1+rand(g,7);
   for(let i=0;i<W;i++){
    if(rand(g,3)===0)c=1+rand(g,7);
    row[i]=i<a||i>=a+len?c:0
   }
   if(j>=2)row[rand(g,W)]=0
  }
  g.bag=w===2?[7]:[3,10]
 }else{
  obstacles(g);
  if(mode==='daily')g.step=460+num%5*20;
  else if(num>=5)g.step=Math.round(campaign[num].speed*.94)
 }
 const {form,color:c}=shapes[nextIndex(g)];
 g.p={x:Math.floor((W-form[0].length)/2),y:0,form,color:c};g.next=nextIndex(g);
 return g
}
const tier=()=>1+Math.floor(game.rows/5);
// Old in-progress games keep their original gravity.
function speed(){
 const step=game.step||(game.mode==='endless'?940:game.mode==='level'?campaign[game.num].speed:Math.max(405,1020-game.num*6.2));
 return Math.max(125,step*.875**(tier()-1))*(game.ice>0?3:1)
}
const prizeFor=(mode,num)=>mode==='daily'?25:(8+Math.floor((num-1)/10)*2)*(num%10===0?2:1);
function progress(){
 if(!game.goal)return [game.rows%5,5];
 const {kind,target}=game.goal;
 return [kind==='gems'?target-game.gems.length:game[kind],target]
}
function arm(g){
 game=g;elapsed=landTime=moves=0;particles=[];flashes=[];dirty=true;drawPreview()
}
function runGame(g){
 arm(g);profile.focus=g.mode;profile.runs[g.mode]=g;stateTo('run');effect('start');
 if(state==='run'&&g.goal?.limit&&!g.placed)showNotice(missionText(g.goal),true)
}
function fresh(mode='level',num=1){
 runGame(makeGame(mode,num))
}
function newHits(n){
 const hits=[];
 medals.forEach(([icon,name,goal,test],i)=>{
  if(!profile.medals.includes(i)&&test(n)){profile.medals.push(i);hits.push(tr(name))}
 });
 if(hits.length)updateMedals();
 return hits
}
function updateBest(){
 if(game.mode==='endless'&&game.score>profile.best)profile.best=game.score
}
function sparks(x,y,c){
 if(reduced)return;
 for(let j=0;j<5;j++)particles.push({x:x+.5,y:y+.5,vx:Math.random()*5-2.5,vy:Math.random()*-4-1,life:.36+Math.random()*.32,c:theme().tiles[c-1]})
}
function clearRows(rows){
 if(!rows.length)return;
 game.grid=game.grid.filter((row,y)=>{
  if(!rows.includes(y))return true;
  if(!reduced)flashes.push({y,life:.34});
  row.forEach((c,x)=>{if(c)sparks(x,y,c)});
  return false
 });
 game.gems=game.gems.filter(([x,y])=>!rows.includes(y)).map(([x,y])=>[x,y+rows.filter(r=>r>y).length]);
 while(game.grid.length<H)game.grid.unshift(Array(W).fill(0))
}
function settle(n,placed,boostSound){
 if(state!=='run')return;
 const before=tier();
 game.rows+=n;
 if(placed){
  game.placed++;
  if(game.ice)game.ice--;
  game.combo=n?game.combo+1:0
 }
 game.burst=Math.max(game.burst,n);
 game.peak=Math.max(game.peak,game.combo);
 const chain=Math.max(0,game.combo-1);
 const comboBonus=game.mode==='level'?(placed?chain*(100+25*(chain-1)):0):50*chain;
 const bonus=n?(100*n+50*n*(n-1)+comboBonus)*before:0;
 game.score+=bonus+(placed?5:0);
 updateBest();
 if(game.mode==='endless')profile.stars+=n;
 const [count,goal]=progress();
 if(game.goal&&count>=goal&&game.rows>=(game.goal.minRows||0)){
  const reward=(game.mode==='level'?game.num>profile.completed:game.day>profile.daily)?prizeFor(game.mode,game.num):0;
  if(game.mode==='level'){
   profile.completed=Math.max(profile.completed,game.num);
   profile.campaignWins++;
   game.adDue=adGate.win()
  }
  if(game.mode==='daily')profile.daily=Math.max(profile.daily,game.day);
  profile.stars+=reward;game.reward=reward;game.awards=newHits(n);
  delete profile.runs[game.mode];
  stateTo('won');effect('up');return
 }
 const hits=newHits(n);
 if(game.goal?.limit&&game.placed>=game.goal.limit){lost();return}
 const msg=[];
 if(bonus)msg.push('+'+bonus+(game.combo>=2&&placed?L('  ·  Серия ×','  ·  Combo ×')+game.combo:''));
 if(hits.length)msg.push(L('Награда · ','Award · ')+hits.join('  ·  '));
 if(placed){
  if(!spawn(game.next)){
   lost();return
  }
  game.next=nextIndex();drawPreview()
 }
 updateScores();save(false);dirty=true;
 if(msg.length)showNotice(msg.join('\n'));
 effect(boostSound||(n?'win':placed?'drop':'turn'))
}
function commit(){
 const full=[];
 cells(game.p,(x,y,c)=>game.grid[y][x]=c);
 game.grid.forEach((row,y)=>{if(row.every(Boolean))full.push(y)});
 clearRows(full);profile.tips=false;settle(full.length,true)
}
function power(k,free=false){
 if(busy||$('modal').open)return;
 if(state!=='run'||(!free&&profile.stock[k]<=0)){openShop(1);return}
 const first=game.grid.findIndex(row=>row.some(Boolean));
 if(k<2&&first<0){showNotice(L('Поле уже пустое','The field is empty'));return}
 if(k===2&&game.ice>0){showNotice(L('Заморозка ещё действует','Freeze is still active'));return}
 if(!free)profile.stock[k]--;
 let cleared=0;
 if(k===0){
  const up=Math.min(first,H-4);
  let left=0,best=-1;
  for(let i=0;i<=W-4;i++){
   if(!game.grid[first].slice(i,i+4).some(Boolean))continue;
   const blocks=game.grid.slice(up,up+4).reduce((a,r)=>a+r.slice(i,i+4).filter(Boolean).length,0);
   const gems=game.gems.filter(([x,y])=>x>=i&&x<i+4&&y>=up&&y<up+4).length;
   const weight=blocks+gems*8;
   if(weight>best){best=weight;left=i}
  }
  for(let y=up;y<up+4;y++)for(let j=left;j<left+4;j++){
   const c=game.grid[y][j];if(c){sparks(j,y,c);game.grid[y][j]=0}
  }
  game.gems=game.gems.filter(([i,j])=>game.grid[j][i]);
  if(!reduced)flashes.push({x:left+2,y:up+2,bomb:true,life:.34});
  landTime=0
 }else if(k===1){
  const rows=[];
  for(let y=H-1;y>=0&&rows.length<2;y--)if(game.grid[y].some(Boolean))rows.push(y);
  clearRows(rows);cleared=rows.length;landTime=0
 }else game.ice=8;
 showNotice(tr(boosts[k].name));settle(cleared,false,['blast','beam','frost'][k])
}
function lost(){
 if(game.mode==='endless'&&game.score){
  const r={score:game.score,day:today()};
  profile.records=profile.records.filter(x=>x!==game.result);
  profile.records.push(r);profile.records.sort((a,b)=>b.score-a.score);profile.records.length=Math.min(10,profile.records.length);
  game.result=r;
  Promise.resolve(PG.score(profile.best)).catch(()=>{})
 }
 delete profile.runs[game.mode];stateTo('over');effect('over')
}
function block(value){
 busy=value;$('pending').hidden=!value;document.querySelector('main').inert=value;
 if($('modal').open)$('modal').inert=value;
 if(value){held.clear();drag=null;silence()}
}
const outOfPieces=()=>game.goal?.limit&&game.placed>=game.goal.limit;
const canDouble=()=>state==='won'&&game.mode==='level'&&game.reward>0&&!game.doubled&&PG.canReward;
async function requestAd(placement,grant){
 block(true);
 try{return await (grant?PG.rewarded(placement,grant):PG.ad())}catch{return false}
 finally{block(false)}
}
async function leaveResult(action){
 if(busy||$('modal').open||state!=='won'&&state!=='over')return;
 // Count victories when the game ends. Only ask for a fullscreen on exit.
 const due=state==='won'&&game.adDue&&!game.doubleTried&&adGate.ready();
 game.adDue=false;
 if(due&&PG.online)await requestAd();
 action()
}
async function watchVideo(revive){
 if(busy||!PG.canReward)return;
 if(revive?(state!=='over'||game.revived):!canDouble())return;
 // A voluntary video replaces the fullscreen on this result screen.
 if(!revive)game.doubleTried=true;
 const ok=await requestAd(revive?'revive':'double_stars',()=>{
  if(revive){
   game.revived=true;
   if(outOfPieces())game.goal.limit+=3;
   for(let y=0;y<8;y++)game.grid[y].fill(0);
   game.gems=game.gems.filter(([x,y])=>y>=8);
   spawn(game.next);game.next=nextIndex();
   profile.focus=game.mode;profile.runs[game.mode]=game
  }else{
   game.doubled=true;profile.stars+=game.reward;game.reward*=2
  }
  save()
 });
 if(!ok){showNotice(L('Видео недоступно или не досмотрено','Video unavailable or not completed'));return}
 if(revive)runGame(game);
 else{updateScores();renderVeil();effect('win')}
}

const labels={
 help:['Как играть','How to play'],language:['Switch to English','Переключить на русский'],
 connection:['Связь и реклама','Connection & ads'],shop:['Магазин','Shop'],gift:['Подарок дня','Daily gift'],ranking:['Рекорды','Leaderboard'],
 points:['Счёт','Score'],best:['Рекорд','Best'],awards:['Награды','Awards'],
 field:['Игровое поле','Playfield'],board:['Заполните горизонтальные ряды. Пробел сбрасывает фигуру.','Fill horizontal rows. Space drops the piece.'],
 next:['Дальше','Next'],nextPiece:['Следующая фигура','Next piece'],boost:['Бонусы','Boosts'],controls:['Управление','Controls'],
 move:['Сдвиг','Move'],rotate:['Поворот','Rotate'],speed:['Быстрее','Speed up'],space:['Пробел','Space'],drop:['Сброс','Drop'],pause:['Пауза','Pause'],close:['Закрыть','Close'],
 left:['Влево','Left'],right:['Вправо','Right'],turn:['Повернуть','Rotate'],down:['Ускорить','Speed up'],dropPiece:['Сбросить фигуру','Drop piece'],
 resume:['Продолжить','Resume'],level:['Уровень','Level'],challenge:['Вызов','Challenge'],daily:['Миссия дня','Daily mission'],endless:['Марафон','Endless'],map:['Уровни','Levels'],replay:['Заново','Restart'],play:['Играть','Play'],
 rows:['Ряды','Rows'],score:['Очки','Points'],placed:['Фигуры','Pieces'],gems:['Кристаллы','Gems'],burst:['За ход','At once'],peak:['Серия','Combo'],
 menu:['Режимы','Modes'],achieved:['Получено','Earned'],locked:['Закрыто','Locked'],again:['Ещё раз','Retry'],continue:['Дальше','Next'],
 done:['Понятно','Got it'],back:['Назад','Back'],return:['К игре','Back to game'],themes:['Темы','Themes']
};
const t=key=>tr(labels[key]);
function hint(el,label){
 el.setAttribute('aria-label',label);el.title=label
}
function words(){
 document.documentElement.lang=language;
 document.title=L('Орбита: звёздные блоки','Orbita: Star Blocks');
 document.querySelector('h1').setAttribute('aria-label',L('Орбита','Orbita'));
 document.querySelector('nav').setAttribute('aria-label',L('Игра','Game'));
 for(const el of document.querySelectorAll('[data-t]'))el.textContent=t(el.dataset.t);
 for(const el of document.querySelectorAll('[data-a]'))hint(el,t(el.dataset.a));
 for(const el of document.querySelectorAll('[data-do]'))hint(el,t(el.dataset.do==='drop'?'dropPiece':el.dataset.do));
 $('lang').textContent=L('EN','RU');
 drawLogo();syncSound();updateMedals();updateScores();renderVeil()
}
function missionText(goal){
 if(!goal)return L('Играйте без конца и побейте рекорд','Keep playing to beat your best score');
 const {kind,target:n}=goal;
 const plural=(one,few,many)=>n%10===1&&n!==11?one:n%10>=2&&n%10<=4&&!(n>=12&&n<=14)?few:many;
 const text=({
 rows:L('Уберите '+n+' '+plural('ряд','ряда','рядов'),'Clear '+n+' rows'),
 score:L('Наберите '+n+' очков','Score '+n+' points'),
 placed:L('Разместите '+n+' '+plural('фигуру','фигуры','фигур'),'Place '+n+' pieces'),
 gems:L('Соберите '+n+' '+plural('кристалл','кристалла','кристаллов'),'Collect '+n+' gems'),
 burst:L('Уберите '+n+' ряда за ход','Clear '+n+' rows at once'),
 peak:L('Убирайте ряды '+n+' хода подряд','Clear rows on '+n+' consecutive moves')
 })[kind]
 if(goal.limit)return text+L('. Лимит фигур — ','. Piece limit — ')+goal.limit;
 if(goal.minRows)return text+L('. Всего рядов — ','. Total rows required — ')+goal.minRows;
 return text
}
function modeName(g=game){
 return t(g.mode==='level'&&g.goal?.limit?'challenge':g.mode)+(g.mode==='level'?' '+g.num:'')
}
function syncSound(){
 $('sound').querySelector('use').setAttribute('href',profile.sound?'#soundIcon':'#muteIcon');
 hint($('sound'),profile.sound?L('Выключить звук','Mute sound'):L('Включить звук','Enable sound'))
}
function silence(){
 for(const source of voices)source.stop();voices.clear();
 if(synth&&synth.state==='running')synth.suspend().catch(()=>{})
}
function updateScores(){
 const value=n=>String(n).padStart(6,'0');
 updateBest();
 const [count,target]=progress();
 $('score').textContent=value(game.score);$('best').textContent=value(profile.best);
 $('score').style.fontSize=game.score>=1e6?'calc(.52*var(--u))':'';
 const {limit,minRows}=game.goal||{};
 $('levelLabel').textContent=game.mode==='daily'?L('Миссия','Daily'):t(limit?'challenge':game.mode);
 $('levelLabel').classList.toggle('challenge',!!limit);
 $('level').innerHTML=game.mode==='endless'?tier():game.mode==='level'?Number(game.num):mark('novaSeal');
 $('goal').textContent=t(game.goal?.kind||'rows');
 $('lines').textContent=Math.min(count,target)+' / '+target;
 $('lines').classList.toggle('met',count>=target);
 $('extra').hidden=!(limit||minRows);
 $('extra').parentElement.classList.toggle('dual',!$('extra').hidden);
 if(limit||minRows){
  const left=limit?limit-game.placed:Infinity;
  $('extra').classList.toggle('limit',!!limit);
  $('extra').classList.toggle('low',left<=3);
  $('extraGoal').textContent=limit?L('Фигуры','Pieces left'):t('rows');
  $('extraCount').textContent=limit?left+' / '+limit:Math.min(game.rows,minRows)+' / '+minRows;
  $('extraCount').classList.toggle('met',!!minRows&&game.rows>=minRows)
 }
 const fraction=Math.min(count/target,minRows?game.rows/minRows:1);
 [...$('track').children].forEach((el,i)=>el.classList.toggle('full',i<Math.floor(10*fraction)));
 $('cash').textContent=profile.stars; $('cash').style.fontSize=profile.stars>999?'calc(.29*var(--u))':'';
 $('gift').classList.toggle('ready',profile.gift<today());
 hint($('chart'),t('ranking')+' · '+t('endless'));
 boosts.forEach((b,k)=>{
  const el=$('power'+k),on=k===2&&game.ice>0;
  el.querySelector('b').textContent=on?game.ice:profile.stock[k]||'+';
  el.classList.toggle('on',on);
  hint(el,tr(b.name)+' ('+(k+1)+') · '+tr(b.desc))
 });
 const tip=$('tip');
 const tutorial=game.num===1&&profile.tips||game.num===2&&profile.completed<2;
 tip.hidden=state!=='run'||game.placed>0||game.mode!=='level'||!tutorial;
 if(!tip.hidden)tip.innerHTML='<span>'+(game.num===1?L('Сброс — пробел или дважды вниз','Space or double Down to drop'):L('Поворот — вверх или касание','Press Up or tap to rotate'))+'</span>'
}
function updateMedals(){
 $('rack').replaceChildren();$('count').textContent=profile.medals.length+' / '+medals.length;
 medals.forEach(([icon,name],i)=>{
  const slot=document.createElement('span'),canvas=document.createElement('canvas');
  slot.className='slot '+(profile.medals.includes(i)?'got':'locked');slot.title=tr(name);
  pic(canvas,icon);slot.append(canvas);$('rack').append(slot)
 })
}
function icon(name){return '<canvas aria-hidden="true" class="inline" data-pic="'+name+'"></canvas>'}
function symbol(name){return '<svg aria-hidden="true"><use href="#'+name+'"/></svg>'}
function mark(name){return '<svg class="orbMark" aria-hidden="true"><use href="#'+name+'"/></svg>'}
const starPrice=n=>icon('star')+' '+n;
const isSaved=()=>profile.runs[game.mode]===game;
function renderVeil(){
 const paused=state==='pause',start=state==='start',won=state==='won',lost=state==='over',saved=isSaved();
 $('pause').disabled=!paused&&state!=='run';
 hint($('pause'),(paused?t('resume'):t('pause'))+' (P)');
 $('pause').querySelector('use').setAttribute('href',paused?'#playIcon':'#pauseIcon');
 $('veil').hidden=state==='run';$('veil').className=state;
 if(state==='run')return;
 const full=won&&game.mode==='level'&&game.num===100;
 const title=paused?t('pause'):start?modeName():lost?outOfPieces()?L('Фигуры кончились','Out of pieces'):L('Игра окончена','Game over'):full?L('Все 100!','All 100!'):L('Победа!','Victory!');
 $('veilTitle').textContent=title;
 const info=$('info');
 if(start)info.textContent=missionText(game.goal);
 if(paused)info.textContent=modeName()+' · '+t('points')+' '+game.score+'\n'+missionText(game.goal);
 if(lost)info.textContent=modeName()+' · '+t('points')+' '+game.score+'\n'+(game.mode==='endless'?t('best')+' '+profile.best:missionText(game.goal));
 if(won)info.innerHTML=modeName()+' · '+t('points')+' '+game.score+(game.reward?' · +'+starPrice(game.reward)+(game.doubled?' (×2)':''):'')+(game.awards?.length?'<br>'+mark('novaSeal')+' '+game.awards.join(' · '):'');
 $('start').querySelector('span').textContent=paused||start&&saved?t('resume'):lost?t('again'):won?game.mode==='level'&&!full?t('continue'):t('menu'):t('play');
 const row=$('alternatives');row.replaceChildren();
 function alt(id,txt,fn,wide=false){
  const btn=document.createElement('button');btn.id=id;btn.className='btn'+(wide?' wide':'');btn.innerHTML=txt;btn.onclick=fn;row.append(btn)
 }
 if(start){
  alt('levels',icon('map')+t('map'),()=>openMap());
  alt('endless','<svg aria-hidden="true" class="orbLoop"><use href="#orbitLoop"/></svg>'+t('endless'),()=>selectMode('endless'));
  alt('daily',icon('rocket')+t('daily')+' '+(profile.daily>=today()?mark('check'):starPrice(25)),()=>openDaily(),true);
  hint($('endless'),L('Бесконечный режим','Endless mode'))
 }else{
  if(lost&&PG.canReward&&!game.revived)alt('revive',symbol('playIcon')+(outOfPieces()?L('Реклама · +3 фигуры','Watch ad for 3 pieces'):L('Реклама · продолжить','Watch ad to continue')),()=>watchVideo(true),true);
  if(canDouble())alt('doubleStars',symbol('playIcon')+L('Реклама · ×2','Watch ad · ×2')+' (+'+starPrice(game.reward)+')',()=>watchVideo(false),true);
  if(!lost)alt('restart',t('replay'),()=>paused?confirmRestart():leaveResult(()=>fresh(game.mode,game.num)));
  if(!won||game.mode==='level'&&!full)alt('menu',t('menu'),()=>won?leaveResult(menu):menu());
  else alt('levels',t('map'),()=>leaveResult(()=>openMap()))
 }
 sprites($('veil'))
}
function stateTo(next){
 if(next==='run'&&(document.hidden||PG.blocked))next='pause';
 state=next;held.clear();drag=null;last=0;dirty=true;
 if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur();
 $('notice').classList.remove('visible');PG.play(state==='run',game,state);renderVeil();updateScores();save()
}
function primary(){
 if(busy||$('modal').open)return;
 if(state==='over'){leaveResult(()=>fresh(game.mode,game.num));return}
 if(state==='won'){
  leaveResult(game.mode==='level'&&game.num<100?()=>fresh('level',game.num+1):menu);
  return
 }
 if(state==='pause'||state==='start')runGame(game)
}
function pause(){
 if(busy||$('modal').open)return;
 if(state==='run'){effect('pause');stateTo('pause')}
 else if(state==='pause')primary()
}
function selectMode(mode,num=1){
 if(busy)return;
 closeDialog(false);
 const saved=profile.runs[mode];
 if(saved&&(mode!=='level'||saved.num===num)&&(mode!=='daily'||saved.day===today()))runGame(saved);
 else fresh(mode,num)
}
function menu(){
 if(busy)return;
 const current=profile.runs[game.mode]||profile.runs.level;
 arm(current||makeGame('level',Math.min(100,profile.completed+1)));stateTo('start')
}
let screenName='',returnPlay=false;
function openDialog(key,html,label=t('close')){
 if(busy)return;
 if(!$('modal').open){
  returnPlay=state==='run';if(returnPlay)stateTo('pause')
 }
 screenName=key;
 $('modalHeading').textContent=t(key);$('copy').innerHTML=html;$('done').textContent=label;
 sprites($('copy'));$('modal').inert=false;
 if(!$('modal').open)$('modal').showModal();
 $('close').focus({preventScroll:true});$('copy').parentElement.scrollTop=0
}
function closeDialog(resume=true){
 if(busy||!$('modal').open)return;
 $('modal').close();screenName='';
 const run=returnPlay&&resume;returnPlay=false;
 if(run&&!document.hidden&&!PG.blocked)stateTo('run')
}
function confirmRestart(){
 openDialog('replay','<p>'+L('Начать эту партию сначала? Текущее поле будет потеряно.','Restart this game? Your current board will be lost.')+'</p><button class="btn primary" id="confirm">'+t('replay')+'</button>',t('back'));
 $('confirm').onclick=()=>{closeDialog(false);fresh(game.mode,game.num)}
}
function openMap(num=profile.runs.level?.num||Math.min(100,profile.completed+1),sector=Math.floor((num-1)/10)){
 const locked=num>profile.completed+1,passed=num<=profile.completed,resume=profile.runs.level?.num===num;
 const warn=!resume&&profile.runs.level&&!locked;
 let html='<div class="row"><b>'+L('Пройдено','Completed')+' '+profile.completed+' / 100</b><span>'+starPrice(profile.stars)+'</span></div>';
 html+='<div class="sector"><button class="key" id="prev" '+(!sector?'disabled':'')+'><svg style="transform:rotate(180deg)"><use href="#right"/></svg></button><b>'+(sector+1)+' · '+tr(sectors[sector])+'</b><button class="key" id="forward" '+(sector===9?'disabled':'')+'>'+symbol('right')+'</button></div><div class="mapgrid">';
 for(let i=sector*10+1;i<=sector*10+10;i++){
  const prev=i<=profile.completed,shut=i>profile.completed+1;
  html+='<button class="key '+(mission(i).limit?'challenge ':'')+(prev?'passed ':'')+(i===num?'selected':'')+'" data-level="'+i+'" '+(shut?'disabled':'')+'>'+i+(shut?symbol('lock'):prev?symbol('check'):'')+'</button>'
 }
 const goal=resume?profile.runs.level.goal:mission(num);
 html+='</div><div class="mission"><h3>'+icon(goal.limit?'cup':'flag')+t(goal.limit?'challenge':'level')+' '+num+'</h3><p>'+missionText(goal)+'</p>';
 if(locked)html+='<span class="subtle">'+L('Сначала пройдите уровень ','Complete level ')+(num-1)+L('',' first')+'</span>';
 else{
  html+='<span class="subtle">'+(passed?L('Уровень пройден','Level completed'):L('За первое прохождение ','First clear ')+starPrice(prizeFor('level',num)))+'</span>';
  if(warn)html+='<p>'+L('Это заменит поле уровня ','This will replace your board for level ')+profile.runs.level.num+'.</p>';
  html+='<button class="btn primary" id="launch">'+(resume?t('resume'):t('play'))+'</button>'
 }
 openDialog('map',html+'</div>',t('back'));
 hint($('prev'),L('Предыдущий сектор','Previous sector'));hint($('forward'),L('Следующий сектор','Next sector'));
 $('prev').onclick=()=>openMap((sector-1)*10+1,sector-1);
 $('forward').onclick=()=>openMap((sector+1)*10+1,sector+1);
 for(const el of $('copy').querySelectorAll('[data-level]'))el.onclick=()=>openMap(+el.dataset.level);
 if($('launch'))$('launch').onclick=()=>selectMode('level',num)
}
function videoGift(){
 if(!PG.canReward)return '';
 if(profile.videoGift>=today())return '<span class="adNote earned" role="status">' +mark('check')+' '+L('Луч за видео получен','Video reward claimed')+'</span>';
 return '<button class="btn" id="freeBeam">'+symbol('playIcon')+L('+1 Луч за рекламу','Watch ad · +1 Beam')+icon('beam')+'</button>'+
  '<span id="videoNote" class="adNote" role="status">'+L('Отдельный бонус раз в день','Extra boost once a day')+'</span>'
}
function bindVideoGift(){
 const button=$('freeBeam');
 if(!button)return;
 button.onclick=async()=>{
  const day=today();
  if(busy||!button.isConnected||!PG.canReward||profile.videoGift>=day)return;
  button.disabled=true;
  const ok=await requestAd('daily_beam',()=>{
   profile.videoGift=day;profile.stock[1]++;
   if(state==='won')game.adDue=false;
   save()
  });
  if(!ok){
   button.disabled=false;
   $('videoNote').textContent=L('Видео недоступно или не досмотрено','Video unavailable or not completed');
   return
  }
  updateScores();effect('win');
  if(screenName==='gift')openDaily();else openShop(1)
 }
}
function openDaily(){
 const d=today(),claimed=profile.gift>=d,won=profile.daily>=d;
 const g=profile.runs.daily?.day===d?profile.runs.daily:null;
 const html='<div class="row"><b>'+L('Баланс','Balance')+'</b><span>'+starPrice(profile.stars)+'</span></div><div class="mission"><h3>'+icon('gift')+t('gift')+'</h3><p>'+starPrice(10)+' + '+icon('bomb')+' 1 + '+icon('beam')+' 1 + '+icon('frost')+' 1</p>'+
 (claimed?'<span class="subtle">' +mark('check')+' '+L('Сегодняшний подарок получен','Today’s gift claimed')+'</span>':'<button id="claim" class="btn primary">'+L('Забрать','Claim')+'</button>')+
 videoGift()+'</div><div class="mission"><h3>'+icon('rocket')+t('daily')+'</h3><p>'+missionText((g||makeGame('daily')).goal)+'</p><span class="subtle">'+(won?mark('check')+' '+L('Награда получена','Reward claimed'):L('Награда ','Reward ')+starPrice(25))+'</span><button class="btn '+(claimed?'primary':'')+'" id="dailyPlay">'+(g?t('resume'):won?t('again'):t('play'))+'</button></div><span class="subtle">'+L('Новые подарки и задания в 00:00 UTC.','New gifts and missions at 00:00 UTC.')+'</span>';
 openDialog('gift',html);bindVideoGift();
 $('dailyPlay').onclick=()=>{if(d!==today()){openDaily();return}selectMode('daily')};
 if($('claim'))$('claim').onclick=()=>{
  if(d!==today()||profile.gift>=d){openDaily();return}
  profile.gift=d;profile.stars+=10;profile.stock=profile.stock.map(n=>n+1);save();updateScores();effect('win');openDaily()
 }
}
function drawSwatch(canvas,palette){
 const g=canvas.getContext('2d');canvas.width=76;canvas.height=52;
 const grad=g.createLinearGradient(0,0,0,52);
 palette.sky.forEach((c,i)=>grad.addColorStop(i/5,c));rect(g,grad,0,0,76,52);
 for(let i=0;i<18;i++)dot(g,'#d7e3ff',i*19%73,i*13%32);
 star(g,56,11,'#ffecac',2);star(g,42,19,'#fff5b4',1);
 oval(g,palette.planet[2],19,18,11,11);oval(g,palette.planet[0],17,16,8,7);
 for(let x=3;x<36;x++)rect(g,palette.planet[3],x,24-Math.floor(x/3),1,2);
 for(let x=0;x<76;x++){const y=32+Math.round(Math.sin(x*.29)*3);rect(g,palette.mountains[2],x,y,1,52-y)}
 palette.tiles.forEach((c,i)=>{rect(g,c,4+10*i,39,9,9);rect(g,'#ffffffaa',5+10*i,40,6,1);rect(g,'#27143e66',4+10*i,46,9,2)})
}
function applyTheme(){
 const pal=theme();
 for(const [key,value] of [['accent',pal.accent],['frame',pal.frame],['line',pal.edge]])document.documentElement.style.setProperty('--'+key,value);
 resize()
}
function connection(back){
 const status=PG.status();
 const history={none:L('Запросов ещё не было','No request yet'),requested:L('Запрос отправлен','Requested'),
  loading:L('Загрузка','Loading'),opened:L('Идёт показ','Showing'),closed:L('Показ завершён','Closed'),
  failed:L('Показ не завершён','Not completed'),rewarded:L('Бонус выдан','Reward granted')};
 const yes=L('Доступно','Available'),no=L('Недоступно','Unavailable');
 const seconds=Math.max(0,Math.ceil((adGate.nextAd-Date.now())/1000));
 const ads=!status.interstitial?no:

  L('Побед до запроса · ','Wins until request · ')+adGate.winsLeft+(seconds?' · '+seconds+L(' с',' s'):'');
 const row=(name,value)=>'<p><b>'+name+'</b><br>'+value+'</p>';
 const report=row('Orbita 1.6.1 · VK Bridge',status.ready?L('Подключено','Connected'):L('Нет связи','Offline'))+
  row(L('Сохранение','Progress storage'),status.loaded?yes:no)+
  row(L('Реклама между уровнями','Ads between levels'),ads+'<br>'+history[status.lastAd[0]])+
  row(L('Видео за бонус','Reward videos'),PG.canReward?history[status.lastAd[1]]:no)+

  '<div class="tabs"><button class="btn" id="diagBack">'+t('back')+'</button><button class="btn" id="diagRefresh">'+L('Обновить','Refresh')+'</button></div>';
 openDialog('connection',report);
 $('diagBack').onclick=back;$('diagRefresh').onclick=()=>connection(back)
}
function openShop(tab=0,feedback=''){
 if(busy)return;
 const themesShown=themes;

 let html='<div class="tabs"><button class="btn '+(!tab?'active':'')+'" id="themeTab">'+t('themes')+'</button><button class="btn '+(tab?'active':'')+'" id="boostTab">'+t('boost')+'</button></div>'+
 '<div class="row"><b>'+L('Баланс','Balance')+'</b><span>'+starPrice(profile.stars)+'</span></div><p class="subtle">'+L('Звёзды дают за уровни, миссии дня и каждый ряд в марафоне.','Earn stars from levels, daily missions and each row in Endless.')+'</p><div id="feedback" role="status"></div>';

 if(tab)boosts.forEach((b,k)=>{
  html+='<div class="asset">'+icon(b.pic)+'<div><b>'+tr(b.name)+' × '+profile.stock[k]+'</b><span class="subtle">'+tr(b.desc)+'</span></div><button class="btn purchase" data-stock="'+k+'">+1 · '+starPrice(b.price)+'</button></div>'
 });
 else themesShown.forEach((a,i)=>{
  const owned=profile.owned.includes(a.id),on=a.id===profile.theme;
  html+='<div class="asset"><canvas class="swatch" id="sample'+i+'" aria-hidden="true"></canvas><div><b>'+tr(a.name)+'</b>'+('')+'</div><button class="btn purchase" data-theme="'+i+'" '+(on?'disabled':'')+'>'+(on?L('Выбрано','Active'):owned?L('Применить','Use'):starPrice(a.cost))+'</button></div>'
 });
 if(tab)html+=videoGift();

 html+='<button class="btn" id="shopStatus">'+t('connection')+'</button>';
 openDialog('shop',html);
 $('shopStatus').onclick=()=>connection(()=>openShop(tab));

 $('feedback').textContent=feedback;
 $('themeTab').onclick=()=>openShop(0);$('boostTab').onclick=()=>openShop(1);
 const shortage=()=>{$('feedback').textContent=L('Не хватает звёзд','You need more stars');$('copy').parentElement.scrollTop=0};
 if(tab){
  bindVideoGift();
  for(const el of $('copy').querySelectorAll('[data-stock]')){
   const k=+el.dataset.stock,b=boosts[k];
   el.onclick=()=>{
    if(busy||!el.isConnected)return;
    if(profile.stars<b.price){shortage();return}
    profile.stars-=b.price;profile.stock[k]++;save();updateScores();effect('win');openShop(1,'+1 · '+tr(b.name))
   }
  }
 }else themesShown.forEach((a,i)=>{
  drawSwatch($('sample'+i),a);
  const el=$('copy').querySelector('[data-theme="'+i+'"]');

  el.onclick=async()=>{
   if(busy||!el.isConnected||a.id===profile.theme)return;
   if(!profile.owned.includes(a.id)){

     if(profile.stars<a.cost){shortage();return}
     profile.stars-=a.cost

    if(!profile.owned.includes(a.id))profile.owned.push(a.id)
   }
   profile.theme=a.id;save();applyTheme();updateScores();effect('turn');openShop(0)
  }
 })
}
async function openRanking(){
 const rows=profile.records.map((r,i)=>{
  const day=new Date(r.day*86400000).toLocaleDateString(language==='ru'?'ru-RU':'en-GB',{timeZone:'UTC'});
  return '<div class="leader"><b>'+(i+1)+'</b><span>'+day+'</span><strong>'+r.score+'</strong></div>'
 }).join('');
 const local='<h3>'+L('Ваши партии','Your games')+'</h3>'+(rows||'<p class="subtle">'+L('Завершите партию в марафоне, чтобы попасть в таблицу.','Finish an endless game to appear on this board.')+'</p>');
 const remote=PG.ranking?'<h3>'+L('Лучшие игроки','Top players')+'</h3><div id="onlineScores"><p class="subtle">'+L('Загрузка…','Loading…')+'</p></div>':'';
 openDialog('ranking','<div class="mission"><h3>'+icon('cup')+t('endless')+'</h3><p>'+L('Ваш рекорд','Your best')+' · <strong>'+profile.best+'</strong></p><button class="btn" id="playEndless">'+(profile.runs.endless?t('resume'):t('play'))+'</button></div>'+remote+local);
 $('playEndless').onclick=()=>selectMode('endless');
 const box=$('onlineScores');if(!box)return;
 let list=[];try{list=await PG.top()}catch{}
 if(!box.isConnected)return;
 box.replaceChildren();
 if(!list.length){box.innerHTML='<p class="subtle">'+L('Онлайн-таблица пока пуста или недоступна.','Online scores are empty or unavailable.')+'</p>';return}
 for(const entry of list){
  const row=document.createElement('div');row.className='leader';row.innerHTML='<b></b><span dir="auto"></span><strong></strong>';
  row.children[0].textContent=entry.rank;row.children[1].textContent=entry.name;row.children[2].textContent=entry.score;box.append(row)
 }
}
function openAwards(){
 const html=medals.map(([pic,name,goal],i)=>{
  const won=profile.medals.includes(i);
  return '<div class="achievementRow '+(won?'got':'locked')+'">'+icon(pic)+'<div><b>'+tr(name)+'</b><span>'+tr(goal)+'</span></div><span aria-label="'+t(won?'achieved':'locked')+'">'+symbol(won?'check':'lock')+'</span></div>'
 }).join('');
 openDialog('awards',html,t('return'))
}
let lesson=-1,practice=false,anchor;
const coach=$('coach');
function arrangeCoach(){
 if(!coach.open)return;
 const box=$('brief'),spot=$('spot'),r=anchor.getBoundingClientRect();
 const x=r.left+r.width/2,y=r.top+r.height/2;
 Object.assign(spot.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
 const below=innerHeight-r.bottom>r.top;
 const room=(below?innerHeight-r.bottom:r.top)-29;
 box.style.maxHeight=Math.max(90,room)+'px';
 box.style.left=Math.max(6,Math.min(innerWidth-box.offsetWidth-6,x-box.offsetWidth/2))+'px';
 box.style.top=(below?r.bottom+21:r.top-box.offsetHeight-21)+'px';
 $('pointer').style.cssText='left:'+x+'px;top:'+(below?r.bottom+11:r.top-11)+'px';
 $('pointer').innerHTML=mark('pointerTip');$('pointer').classList.toggle('down',!below)
}
function teach(i,manual=false){
 lesson=i;practice=manual;
 const touch=document.querySelector('.touch'),mobile=touch.offsetWidth>0;
 anchor=i===0?(mobile?touch:$('bindings')):i===4?$('basket'):$('power'+(i-1));
 if(!anchor.offsetWidth)anchor=$('board');
 const title=i===0?L('Первый ход','First move'):i===4?t('shop'):tr(boosts[i-1].name);
 $('topic').textContent=title;
 $('explain').textContent=i===0?(mobile?L('Стрелки двигают фигуру. Коснись поля для поворота. Быстрый свайп вниз — сброс.','Use arrows to move. Tap the board to rotate. Swipe down to drop.'):L('Стрелки влево и вправо двигают фигуру, вверх — поворачивает. Нажми пробел, чтобы сбросить фигуру.','Use Left and Right to move and Up to rotate. Press Space to drop.')):i===4?L('За звёзды можно купить бонусы или сменить оформление. Тема «Полюс» стоит 50 звёзд.','Spend stars on boosts or new looks. The Polar theme costs 50 stars.'):tr(boosts[i-1].desc);
 $('tryIt').textContent=manual?(i===4?L('Готово','Done'):L('Дальше','Next')):i===0?L('Играть','Play'):i===4?L('В магазин','Open shop'):L('Попробовать бесплатно','Try for free');
 $('skipIt').textContent=manual?L('Закрыть','Close'):L('Пропустить обучение','Skip tutorial');
 $('spot').setAttribute('aria-label',title);
 $('demo').hidden=!manual||i===0||i===4;
 $('demo').className='sample'+i;
 $('demo').innerHTML=$('demo').hidden?'':'<i></i>'.repeat(24);
 $('pilot').getContext('2d').drawImage($('friend'),0,0);
 held.clear();drag=null;PG.play(false,game,state);
 coach.showModal();arrangeCoach()
}
function finishGuide(skip=false){
 if(!coach.open)return;
 const i=lesson;lesson=-1;coach.close();last=0;
 if(practice){
  if(!skip&&i<4){teach(i+1,true);return}
  practice=false
 }else{
  profile.guide=skip?31:profile.guide|(1<<i);save();
  if(!skip&&i===4){openShop();return}
  if(!skip&&i>0&&state==='run')power(i-1,true)
 }
 if(state==='run'&&!document.hidden&&!PG.blocked)PG.play(true,game,state)
}
function checkGuide(){
 if(profile.guide===31||coach.open||busy||$('modal').open||document.hidden||PG.blocked)return;
 const i=game.num-1;
 if(game.mode==='level'&&i>=0&&i<4&&!(profile.guide&(1<<i))){
  if(i===0||i===3&&!game.ice||i>0&&i<3&&game.grid.some(row=>row.some(Boolean)))teach(i);
  return
 }
 if(profile.stars>=50&&!(profile.guide&16))teach(4)
}
$('tryIt').onclick=$('spot').onclick=()=>finishGuide();
$('skipIt').onclick=()=>finishGuide(true);
coach.oncancel=e=>{e.preventDefault();finishGuide(true)};
window.addEventListener('resize',()=>requestAnimationFrame(arrangeCoach));

function openHelp(){
 const a=L('<p><strong>Собирайте полные ряды.</strong> Они исчезнут, а фигуры сверху опустятся. Пунктир отмечает место посадки. На первом уровне сразу сбросьте фигуру, чтобы убрать два ряда.</p>',
 '<p><strong>Fill horizontal rows.</strong> They disappear and the blocks above drop down. The dotted outline shows where your piece will land. Drop the very first piece in level 1 to clear two rows at once.</p>');
 const b=L('<p>На телефоне коснитесь поля для поворота, ведите пальцем вбок для сдвига или быстро проведите вниз для сброса. Можно нажимать кнопки под полем.</p><p>На клавиатуре также работают A, D, W, S. Клавиша Z поворачивает против часовой стрелки.</p>',
 '<p>On a touch screen, tap the field to rotate, drag sideways to move or swipe down quickly to drop. You can also use the controls below the field.</p><p>On a keyboard you can also use A, D, W, S. Press Z to rotate counterclockwise.</p>');
 const c=L('<p><strong>Уровни.</strong> Следите за целью на панели. Чтобы собрать кристаллы, уберите ряды со звёздочками или взорвите их. Для серии убирайте ряды несколькими фигурами подряд. В кампании второй ход серии даёт от 100 дополнительных очков, третий — от 250. Если целей две, выполните обе. На шестом уровне каждого сектора наберите очки за ограниченное число фигур. На десятом успейте убрать нужное число рядов. За первую победу на нём вы получите вдвое больше звёзд.</p><p><strong>Марафон.</strong> Играйте до заполнения поля. Когда новая фигура не помещается, партия заканчивается. Каждые 5 рядов скорость растёт. Сброс и ускорение приносят очки. Серии и несколько рядов сразу дают больше очков. Нажмите на счёт, чтобы открыть рекорды марафона.</p><p><strong>Звёзды.</strong> За первое прохождение уровня, миссию дня и каждый ряд в марафоне вы получаете звёзды. Нажмите на баланс, чтобы выбрать тему или купить бонусы. Подарок и миссия обновляются в 00:00 UTC.</p>',
 '<p><strong>Levels.</strong> Follow the goal on the panel. Collect gems by clearing rows with star marks or blasting them. For a combo, clear rows with consecutive pieces. In the campaign, the second clear gives at least 100 extra points and the third gives at least 250. Complete both goals when two are shown. In each sector, beat the score target on level six and clear rows on level ten before you run out of pieces. The tenth level awards double stars for the first win.</p><p><strong>Endless.</strong> Play until the next piece can no longer fit. The speed increases every 5 rows. Soft and hard drops score points. Clear several rows together or on consecutive turns to score more. Tap the score to see the endless leaderboard.</p><p><strong>Stars.</strong> Get stars for the first clear of each level, the daily mission, and each row in Endless. Tap your balance to choose a theme or buy boosts. The gift and mission refresh at 00:00 UTC.</p>');
 const d=boosts.map((b,k)=>'<div class="asset">'+icon(b.pic)+'<div><b>'+(k+1)+' · '+tr(b.name)+'</b><span class="subtle">'+tr(b.desc)+'</span></div></div>').join('');
 openDialog('help','<button class="btn primary" id="walk">'+L('Пройти обучение','Play tutorial')+'</button><button class="btn" id="helpStatus">'+t('connection')+'</button>'+a+$('bindings').innerHTML+b+c+'<h3>'+t('boost')+'</h3><p>'+L('Нажмите на бонус во время игры или используйте клавиши 1, 2 и 3.','Tap a boost while playing or use the 1, 2 and 3 keys.')+'</p>'+d,t('done'));
 $('helpStatus').onclick=()=>connection(openHelp);
 $('walk').onclick=()=>{closeDialog();teach(0,true)}
}

const mapping={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'turn',KeyA:'left',KeyD:'right',KeyW:'turn',KeyS:'down',KeyZ:'ccw',Space:'drop'};
function press(key,cmd){
 action(cmd);
 if(state==='run'&&['left','right','down'].includes(cmd))held.set(key,{cmd,time:cmd==='down'?85:170})
}
window.addEventListener('keydown',e=>{
 if(coach.open){if(/^Digit[123]$/.test(e.code)&&+e.code.slice(-1)===lesson&&!e.repeat)finishGuide();return}
 if(e.altKey||e.ctrlKey||e.metaKey||$('modal').open||busy||state==='boot')return;
 if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
 if(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target!==$('start')&&state!=='run')return;
 if(['Digit1','Digit2','Digit3'].includes(e.code)&&state==='run'){if(!e.repeat)power(Number(e.code.slice(-1))-1);return}
 if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(!e.repeat)pause();return}
 if(e.code==='Enter'&&state!=='run'){e.preventDefault();if(!e.repeat)primary();return}
 const cmd=mapping[e.code];if(!cmd)return;
 e.preventDefault();if(e.repeat)return;
 if(state==='pause'||state==='over'||state==='won'){if(cmd==='drop')primary();return}
 press(e.code,cmd)
});
window.addEventListener('keyup',e=>held.delete(e.code));
for(const b of document.querySelectorAll('[data-do]')){
 b.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);press(e.pointerId,b.dataset.do)
 });
 b.addEventListener('lostpointercapture',e=>held.delete(e.pointerId));
 b.addEventListener('click',e=>{if(e.detail===0)action(b.dataset.do)})
}
let drag=null;
$('board').addEventListener('pointerdown',e=>{
 if(e.button!==0||drag||state!=='run')return;
 e.preventDefault();$('board').setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,t:performance.now(),p:game.p,unit:$('board').getBoundingClientRect().width/W}
});
$('board').addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId||drag.p!==game.p)return;
 const step=drag.unit*.78;
 while(Math.abs(e.clientX-drag.x)>=step){
 const sign=Math.sign(e.clientX-drag.x);action(sign>0?'right':'left');drag.x+=sign*step;drag.moved=true
 }
});
$('board').addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 if(game.p===drag.p&&state==='run'){
 const dy=e.clientY-drag.y;
 if(dy>drag.unit*1.35&&performance.now()-drag.t<650)action('drop');
 else if(!drag.moved&&Math.abs(dy)<drag.unit*.7)action('turn')
 }
 drag=null
});
$('board').addEventListener('lostpointercapture',()=>drag=null);

let lightTime=0,blinking=false;
function tick(now){
 const dt=last?Math.min(85,now-last):0;last=now;
 if(!reduced&&now-lightTime>100){
 twinkle(now);lightTime=now;const blink=now%4800<180;
 if(blink!==blinking){mascot(blink);blinking=blink}
 }
 if(state==='run'&&!coach.open)checkGuide();
 if(state==='run'&&!PG.blocked&&!busy&&!coach.open&&!$('modal').open){
 for(const h of held.values()){
 h.time-=dt;if(h.time<=0){action(h.cmd);h.time+=h.cmd==='down'?38:69}
 }
 const {x,y,form}=game.p;
 if(!can(form,x,y+1)){
 landTime+=dt;if(landTime>480)commit()
 }else{
 elapsed+=dt;if(elapsed>=speed()){elapsed-=speed();game.p.y++;dirty=true}
 }
 }
 if(flashes.length&&state!=='pause'){for(const fx of flashes)fx.life-=dt/1000;flashes=flashes.filter(f=>f.life>0);dirty=true}
 if(particles.length&&state!=='pause'){
 for(const p of particles){const t=dt/1000;p.life-=t;p.x+=p.vx*t;p.y+=p.vy*t;p.vy+=14*t}
 particles=particles.filter(p=>p.life>0);dirty=true
 }
 if(dirty)paint();
 requestAnimationFrame(tick)
}

function suspend(){
 if(coach.open){coach.close();lesson=-1;practice=false}
 held.clear();drag=null;returnPlay=false;silence();
 if(state==='run')stateTo('pause');else save()
}
$('sound').onclick=()=>{profile.sound=!profile.sound;syncSound();save();if(profile.sound)effect('turn');else silence()};
$('start').onclick=primary;$('pause').onclick=pause;
$('lang').onclick=()=>{language=language==='ru'?'en':'ru';profile.lang=language;words();save()};
$('help').onclick=openHelp;$('rewards').onclick=openAwards;$('basket').onclick=$('store').onclick=()=>openShop(0);
$('gift').onclick=openDaily;$('chart').onclick=openRanking;
boosts.forEach((b,k)=>$('power'+k).onclick=()=>power(k));
$('done').onclick=$('close').onclick=()=>closeDialog();
$('modal').addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeDialog()});
window.addEventListener('blur',suspend);
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
window.addEventListener('resize',()=>{if(profile)resize()});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('selectstart',e=>e.preventDefault());
async function boot(){
 await PG.init();
 PG.mute=silence;PG.onPause=suspend;loadProfile();sprites();
 arm(profile.runs[profile.focus]||profile.runs.level||makeGame('level',Math.min(profile.completed+1,100)));
 state=isSaved()?'pause':'start';applyTheme();words();stateTo(state);paint();
 document.body.inert=false;
 requestAnimationFrame(()=>{PG.ready();requestAnimationFrame(tick)});
 let day=today();
 setInterval(()=>{
  if(day===today()||busy)return;
  day=today();
  if(profile.runs.daily&&profile.runs.daily!==game)delete profile.runs.daily;
  updateScores();if(screenName==='gift')openDaily();if(state==='start')renderVeil()
 },10000)
}
boot();

