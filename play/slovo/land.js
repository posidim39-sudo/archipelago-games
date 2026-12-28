function landscape(scene=0){
const c=document.querySelector('#view'),g=c.getContext('2d'),d=Math.min(devicePixelRatio,2),w=innerWidth,h=innerHeight;c.width=w*d;c.height=h*d;g.scale(d,d)
let seed=17+scene,rand=()=>((seed=seed*16807%2147483647)/2147483647)
function gradient(y,z,...colors){let a=g.createLinearGradient(0,y,0,z);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function path(col,...p){g.fillStyle=col;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.fill()}
function oval(x,y,a,b,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
let Y=h*.545
g.fillStyle=gradient(0,Y,...[['#2676aa','#75cfe1','#fff1b7'],['#594991','#ff9591','#ffdc99'],['#26376d','#6d91c6','#ffc6bb'],['#228591','#8ee3ce','#fff4ba']][scene%4]);g.fillRect(0,0,w,h)
let sun=w*.76,sy=h*.238;g.shadowColor='#fff7c0';g.shadowBlur=50;oval(sun,sy,h*.051,h*.051,'#fff6c4');g.shadowBlur=0
for(let j=0;j<12;j++){let x=rand()*w,y=h*(.12+rand()*.23);for(let i=0;i<9;i++)oval(x+rand()*105,y-rand()*12,rand()*60,rand()*8,'#fff9e536')}
for(let i=0;i<12;i++){
let x=w*i/11,y=h*(.255+rand()*.162),a=h*.27,b=Y-y
path('#74acbb',x-a,Y,x,y,x+a,Y);path('#51869e',x-a,Y,x,y,x-a*.18,y+b*.6,x+a*.08,Y)
path('#fff8e6',x-a*.36,y+b*.36,x,y,x+a*.34,y+b*.34,x+a*.14,y+b*.22,x+a*.13,y+b*.3,x,y+b*.13,x-a*.2,y+b*.38,x-a*.16,y+b*.24)
}
function pine(x,y,s,color){g.fillStyle=color;g.fillRect(x-s*.015,y-s*.72,s*.03,s*.72);for(let k=0;k<8;k++){let a=s*(.038+k*.018),b=y-s+k*s*.095;path(color,x-a,b+s*.22,x,b,x+a,b+s*.22,x,b+s*.18)}}
for(let j=0;j<3;j++){
let col=['#418899','#226977','#164e5f'][j];for(let x=0;x<w;x+=2){let y=Y-h*(.18-j*.042)*Math.pow(Math.abs(x/w*2-1),1.2)+Math.sin(x*.022+j)*8+j*4;g.fillStyle=col;g.fillRect(x,y,3,Y-y);if(rand()>.36)pine(x,y+3,h*(.005+rand()*.028),col)}}
g.fillStyle=gradient(Y,h,'#8bdedb','#329caf','#14627a','#103f52');g.fillRect(0,Y,w,h-Y)
for(let i=0;i<550;i++){let x=rand()*w,y=Y+rand()*(h-Y);oval(x,y,rand()*w*.036,rand()*1.5,Math.abs(x-sun)<40?'#fff5b673':'#cffefb34')}
for(let side of [0,1]){g.save();if(side){g.translate(w,0);g.scale(-1,1)}
for(let j=0;j<3;j++){let col=['#13516a','#0d4755','#092f40'][j];for(let i=0;i<44;i++){let x=rand()*w*.45;pine(x,h*(.76+j*.135+x/w*.51),(.1+rand()*.43)*h*(1-x/w*2),col)}}g.restore()}
g.fillStyle=gradient(Y,h,'#072c4100','#042735a8');g.fillRect(0,Y,w,h-Y)
}
function animateWorld(){
let c=document.querySelector('#life'),g=c.getContext('2d'),t0=0,stop=matchMedia('(prefers-reduced-motion: reduce)').matches
function frame(t){
 if(!stop)requestAnimationFrame(frame)
 if(t-t0<55&&!stop)return;t0=t
 let w=innerWidth,h=innerHeight
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.clearRect(0,0,w,h)
 for(let j=0;j<8;j++){
 let x=((t*.012+j*193)%(w+300))-150,y=h*(.12+.05*(j%4))
 g.fillStyle='#fffee529';g.beginPath();g.ellipse(x,y,100,7,0,0,7);g.fill()
 }
 for(let j=0;j<5;j++){
 let x=(w+90-t*.028%(w+300))+j*25,y=h*.23+10*Math.sin(t*.001+j)+j*5
 g.strokeStyle='#193c50';g.lineWidth=1.6;g.beginPath();let dy=Math.sin(t*.005+j)*5;g.moveTo(x-8,y+dy);g.lineTo(x,y);g.lineTo(x+8,y+dy);g.stroke()
 }
 for(let i=0;i<60;i++){
 g.fillStyle='rgba(233,255,255,'+(.15+.13*Math.cos(t*.002+i))+')';g.fillRect((w*(i*.618%1))+Math.sin(t*.001+i)*12,h*(.552+.19*(i*.313%1)),20,1)
 }
 for(let j=0;j<9;j++){let x=(j*311+Math.sin(j+t*.001)*42)%w,y=(j*107+t*.028)%h
 g.fillStyle=j%2?'#ffcd70b0':'#b7dda9a8';g.beginPath();g.ellipse(x,y,5,2,t*.002+j,0,7);g.fill()}
}frame(0)}
