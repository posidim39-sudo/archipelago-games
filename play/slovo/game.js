const spotGate={
 due:1,after:0,retry:0,failures:0,ownedKnown:false,

 win(){if(this.due>0)this.due--},
 can(){return this.ownedKnown&&!this.due&&Date.now()>=this.after},
 start(video){if(!video){this.due=3;this.after=Date.now()+30000}},
 opened(){this.after=Date.now()+30000},
 result(video,failed){if(!video)return
 if(failed){this.retry=Date.now()+Math.min(120000,15000*2**Math.min(3,this.failures++))}
 else{this.failures=0;this.retry=Date.now()+2500}},
 wait(){return Math.max(0,Math.ceil((this.retry-Date.now())/1000))}
};
const $=id=>document.getElementById(id),day=()=>Math.floor(Date.now()/86400000),pick=a=>a[Math.floor(Math.random()*a.length)]
function mix(a){for(let j=a.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const keyboard=['ЙЦУКЕНГШЩЗХ','ФЫВАПРОЛДЖЭ','ЁЯЧСМИТЬБЮЪ'],chars=keyboard.join(''),key='inside2',ranks=['Новичок','Знаток','Эрудит','Магистр','Профессор','Академик','Гений']
let p={coins:20,n:0,wins:0,sound:true,streak:0,tickets:0},busy=false,timer,rows,base,cols,secret,L,B,S,cursor,wrong=[],sel,colors=['Озеро','Закат','Север','Лагуна'],defer=false
let writable=false,writer=Promise.resolve(),debounce,lastWritten
function flush(){
 clearTimeout(debounce)
 if(!writable)return Promise.resolve(false)
 const next=JSON.stringify(p)
 writer=writer.then(async()=>{
 if(next!==lastWritten){gameVK.save(next,true);lastWritten=next}
 return true
 }).catch(()=>false)
 return writer
}
function save(){clearTimeout(debounce);debounce=setTimeout(flush,900)}
window.addEventListener('pagehide',flush)
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
const rank=()=>ranks[[0,10,35,80,160,300,500].filter(n=>n<=p.wins).length-1]

let track,fx,started=false,mutedForAd=false
p.music??=p.sound
function syncAudio(){
 if(typeof Audio==='undefined')return
 if(document.hidden||!pgAudio||sdkPaused||mutedForAd){track?.pause();fx?.pause();return}
 if(!p.sound)fx?.pause()
 if(!started||!p.music){track?.pause();return}
 if(!track){track=new Audio('lagoon.mp3');track.volume=.52;track.loop=true}
 if(track.paused)track.play().catch(()=>{})
}
function unlock(){started=true;syncAudio()}
for(let e of ['pointerdown','keydown','click'])document.addEventListener(e,unlock,true)
function sound(name){
 if(!p.sound||document.hidden||!pgAudio||sdkPaused||mutedForAd||typeof Audio==='undefined')return
 fx?.pause();fx=new Audio(name+'.mp3');fx.play().catch(()=>{})
}
function beep(i){if(i>0)sound('leaf');else if(i<0){sound('petal');if(fx&&!fx.paused){fx.preservesPitch=false;fx.playbackRate=.72}}}
function tune(...notes){sound(notes.length>=4?'bloom':'petal')}
function pauseForAd(value){mutedForAd=value;syncAudio()}
const calm=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
function say(s,icon=''){clearTimeout(timer);$('msg').hidden=false;$('msg').textContent=s;if(icon)$('msg').insertAdjacentHTML('afterbegin',icon+' ');timer=setTimeout(()=>$('msg').hidden=true,2400)}
function show(title,body,items){
 let d=$('pop');$('msg').hidden=true;d.innerHTML='<h2>'+title+'</h2>'+body
 for(let [name,act,style] of items){let b=document.createElement('button');b.innerHTML=name;b.className=style??(!d.querySelector('button')?'primary':'');b.onclick=()=>{if(busy)return;d.close();act?.()};d.append(b)}
 if(!d.open)d.showModal();d.scrollTop=0
}
function bg(){let n=Math.floor(p.n/10);landscape(p.skin??(n+(new Date().getHours()<6||new Date().getHours()>=20?2:0)));document.body.style.setProperty('--tint',((n*19)%58-20)+'deg')}
let liveBoard=null
function levelSignal(event){
 if(event!=='level_started')gameVK.flush()

}
function beginWord(){
 if(liveBoard===B||B.won)return
 liveBoard=B;levelSignal('level_started')
}
function setup(){
 L=levels[p.n];secret=L.map(([w,i])=>w[i]).join('');rows=L.length;base=Math.max(...L.map(x=>x[1]));cols=base+Math.max(...L.map(([w,i])=>w.length-i))
 let grid=L.map(([w])=>Array(w.length).fill(''))
 p.board??={cells:grid,letters:grid.map(a=>a.slice()),bonus:Array(rows).fill(''),used:{},sel:0,combo:0,answer:[]}
 B=p.board;S=B.cells;sel=B.sel;bg();choose(sel)
 if(B.won)victory()
 else if(p.n===0 && !p.wins && !p.trailTip && writable){
  p.trailTip=true;save();say('Отгадай слова по вопросам. Золотые клетки составят ключ.',I.Compass)
 }
 else if(p.imported){p.imported=false;save();say('Монеты и уровень сохранены. Новая сетка!')}
}
const solved=r=>S[r].every(Boolean),isKey=i=>sel<0||i===L[sel][1],word=()=>sel<0?secret:L[sel][0],fixed=()=>sel<0?L.map(([,i],r)=>S[r][i]):S[sel],input=()=>sel<0?B.answer:B.letters[sel]
function choose(r){
 sel=B.sel=r;wrong=[];cursor=fixed().findIndex((a,j)=>!a&&!input()[j]);if(cursor<0)cursor=fixed().indexOf('')
 if(!B.won&&cursor<0){if(S.every((_,j)=>solved(j)))return finish(false);return cycle(1)}
 draw();save()
}
function cycle(dir){if(busy||B.won)return;for(let i=1;i<=rows;i++){let r=((sel<0?(dir===1?-1:0):sel)+i*dir+rows)%rows;if(!solved(r))return choose(r)}}
function fit(){
 let el=$('puzzle'),gap=rows>=8?3:5
 let s=Math.floor(Math.min(56,(el.clientWidth-(cols-1)*gap-5)/cols,(el.clientHeight-(rows-1)*gap-5)/rows))
 $('grid').style.cssText='--w:'+Math.max(9,s)+'px;--g:'+gap+'px;--n:'+cols
}
function tile(parent,r,j,mini=false){
 let b=document.createElement('button'),active=sel===r||sel===-1&&L[r][1]===j,k=sel===-1?r:j,a=S[r][j],letter=a||(active?input()[k]:B.letters[r][j])||''
 b.className=(mini?'':'tile')+(active?' active':'')+(solved(r)?' done':a?' known':'')+(L[r][1]===j?' gold':'')+(active&&cursor===k&&!a?' next':'')+(active&&wrong.includes(k)?' bad':'')
 if(!mini){b.id='c'+r+'x'+j;b.style.gridArea=(r+1)+' / '+(base-L[r][1]+j+1)}
 b.textContent=letter;b.setAttribute('aria-label','Строка '+(r+1)+', буква '+(j+1)+' '+letter)
 b.onclick=()=>{if(busy||B.won)return;if(!active&&!solved(r))choose(r);else if(active&&!a){delete B.retry;cursor=k;draw()}}
 parent.append(b)
}
function draw(){
 $('quick').innerHTML=B.blitz?I.Check+' Блиц':I.Blitz+' Блиц +5'
 $('quick').disabled=!!B.blitz
 $('money').textContent=p.coins;$('gift').classList.toggle('ready',p.last!==day()||p.date===day()&&p.today>=3&&p.goal!==day())
 $('theme').textContent=chapters[Math.floor(p.n/10)%10];let count=S.filter(a=>a.every(Boolean)).length
 $('progress').innerHTML=I.Compass+' Уровень '+(p.n+1)+' / 500  ·  '+count+' из '+rows+'  ·  '+((p.n+1)%10?rank():'Финал главы')
 $('bar').firstChild.style.width=(100*count/rows)+'%'
 $('grid').replaceChildren();L.forEach(([w],r)=>[...w].forEach((_,j)=>tile($('grid'),r,j)))
 $('secret').innerHTML=sel<0?'К ВОПРОСАМ':(I.KeyRound+' КЛЮЧ '+L.map(([,i],r)=>'<em>'+(S[r][i]||'')+'</em>').join(''))
 $('question').textContent=D[word()]
 $('counter').innerHTML=(sel<0?'Ключевое слово · +5 '+I.Coin:'Вопрос '+(sel+1)+' · '+word().length+(word().length<5?' буквы':' букв'))+(B.combo?' · '+I.Zap+' '+B.combo+'/3':'')
 $('line').replaceChildren();[...word()].forEach((_,j)=>tile($('line'),sel<0?j:sel,sel<0?L[j][1]:j,true))
 for(let b of $('keys').querySelectorAll('button'))b.disabled=!!B.bonus[sel]?.includes(b.textContent)
 let chain=$('hints').children[4]
 if(chain?.classList){
  chain.classList.toggle('charged',!!p.charges)
  chain.querySelector('span').textContent=p.charges?'Цепь ×'+p.charges:'Цепь'
  chain.title=p.charges?'Открыть буквы бесплатно':'Три ответа подряд дадут бесплатную цепь'
 }
 $('submit').textContent=sel<0?'Угадать':'Проверить'
 fit()
}
function enter(a){
 if(busy||sdkPaused||B.won||cursor<0||B.bonus[sel]?.includes(a))return
 beginWord();let x=input(),f=fixed();if(B.retry===sel){delete B.retry;if(cursor===f.indexOf('')&&f.every((v,i)=>v||x[i]))x.fill('')}x[cursor]=a;wrong=wrong.filter(j=>j!==cursor)
 for(let i=1;i<=f.length;i++){let j=(cursor+i)%f.length;if(!f[j]&&!x[j]){cursor=j;break}}
 draw();save()
 if(f.every((v,i)=>v||x[i])){cursor=-1;draw();check()}
}
function check(){
 if(busy||B.won)return
 let f=fixed(),x=input(),s=f.map((a,i)=>a||x[i]||'').join('')
 if(s.length!==f.length){say('Впиши недостающие буквы');return}
 if(s!==word()){
  B.retry=sel;B.combo=0;beep(-10);$('line').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:120,iterations:2})
  say('Печатай заново или коснись нужной буквы');cursor=f.indexOf('');draw();save();return
 }
 if(sel<0)finish(true);else complete(true)
}
function erase(all=false){
 if(busy||B.won)return
 let x=input(),f=fixed(),j=cursor
 if(all){x.fill('');return choose(sel)}
 if(j<0||!x[j])j=f.map((a,i)=>!a&&!!x[i]).lastIndexOf(true,cursor<=0?f.length-1:cursor-1)
 if(j<0)j=f.map((a,i)=>!a&&!!x[i]).lastIndexOf(true)
 if(j>=0){x[j]='';cursor=j;wrong=[];draw();save()}
}
function reveal(r,j){let a=L[r][0][j];S[r][j]=a;B.letters[r][j]='';B.answer[r]='';return a}
function flight(from,to,a,delay=0){
 if(calm())return
 let b=from.getBoundingClientRect(),e=to.getBoundingClientRect(),f=document.createElement('div')
 f.textContent=a;f.className='tile gold';f.style.cssText='position:fixed;pointer-events:none;z-index:2;left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px;height:'+b.height+'px;font-size:'+b.width*.63+'px';document.body.append(f)
 let dx=e.x-b.x,dy=e.y-b.y
 f.animate([{transform:'scale(1)'},{transform:'translate('+dx/2+'px,'+(dy/2-24)+'px) scale(1.3)'},{transform:'translate('+dx+'px,'+dy+'px)'}],{duration:420,delay,easing:'ease-in-out',fill:'both'}).onfinish=()=>f.remove()
}
function complete(manual){
 let w=word(),r=sel;S[r]=[...w];B.answer[r]='';B.combo=manual?B.combo+1:0;cursor=-1;delete B.retry
 if(B.combo>=3){B.combo=0;p.charges=(p.charges||0)+1;say('Три подряд! «Цепь» теперь бесплатна.',I.Zap);tune(7,12,16,19)}
 else tune(4,7+B.combo)
 draw()
 let options=[]
 for(let t=0;t<rows;t++)if(!solved(t)){
  let set=[...L[t][0]].map((a,j)=>w.includes(a)&&!S[t][j]?j:-1).filter(j=>j>=0)
  if(set.length)options.push([t,pick(set)])
 }
 mix(options)
 let near=options.findIndex(([t])=>t===(r+1)%rows)
 if(near>0)options.unshift(...options.splice(near,1))
 let delay=0;for(let [t,j] of options.slice(0,pick([1,2,2,3]))){
  let a=reveal(t,j);flight($('c'+r+'x'+w.indexOf(a)),$('c'+t+'x'+j),a,delay);delay+=46
 }
 save();busy=true
 setTimeout(()=>{busy=false;if(S.every((_,i)=>solved(i)))finish(false);else cycle(1)},525)
}
function finish(early){
 if(B.won)return
 beginWord();levelSignal("level_completed");spotGate.win()
 let vault=(p.n+1)%10===0
 B.prize=(early?15:10)+(vault?30:0);p.coins+=B.prize;p.wins++;B.won=true;B.vault=vault
 if(vault){p.tickets+=2;p.skins=Math.min(4,(p.skins||1)+1)}
 p.today=p.date===day()?p.today+1:1;p.date=day()
 S=B.cells=L.map(([w])=>[...w]);sel=B.sel=0;cursor=-1;draw();save();tune(4,7,12,16,19)
 let offer=!B.blitz&&(!p.seen31||p.wins%3===0)
 p.seen31=true;flush()
 if(offer)blitz();else{victory();sparkle()}
}
function sparkle(){
 if(document.hidden||calm())return
 for(let i=0;i<24;i++){
  let el=document.createElement('i'),a=i*Math.PI/12,r=76+Math.random()*106
  el.className='spark';el.innerHTML=[I.Crystal,I.Shine,I.Leaf][i%3];$('pop').append(el)
  el.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,offset:.22},{opacity:0,transform:'translate('+Math.sin(a)*r+'px,'+Math.cos(a)*r+'px) rotate(130deg)'}],{duration:840+Math.random()*430,easing:'ease-out'}).onfinish=()=>el.remove()
 }
}
function victory(){
 let items=[[p.n===499?'Новый круг':'Следующий уровень',()=>between(()=>{p.n=(p.n+1)%500;delete p.board;setup()})]]
 if(!B.blitz)items.push([I.Blitz+' Блиц · +5 монет',blitz,'blitz'])
 items.push(['Награда дня',gift])
 let path=Array.from({length:10},(_,i)=>'<i class="'+(i<=p.n%10?'lit':'')+'"></i>').join('')
 show(I.Leaf+' '+secret+' '+I.Leaf,'<div class="trailpass">'+I.Compass+' Глава '+(1+Math.floor(p.n/10))+' · '+(1+p.n%10)+' из 10 '+I.Gift+'</div><div class="journey">'+path+'</div><p>'+(B.vault?'Глава '+Math.ceil((p.n+1)/10)+' пройдена':'Уровень '+(p.n+1)+' пройден')+' · <strong>+'+B.prize+' монет</strong></p>'+(B.vault?'<p>Две подсказки «Буква» в подарок'+(p.wins<=30?'. Доступен новый фон!':'')+'</p>':'')+'<small>'+L.map(([w])=>w).join(' · ')+'</small>',items)
}
function gift(){
 let n=p.date===day()?p.today:0,ready=n>=3&&p.goal!==day(),list=[],back=()=>{if(B.won)victory()}
 let s=p.last===day()?p.streak:p.last===day()-1?p.streak%7+1:1
 if(p.last!==day())list.push(['Забрать '+(5*s)+' монет',()=>{p.last=day();p.streak=s;p.coins+=5*s;save();draw();beep(9);gift()}])
 if(ready)list.push(['Забрать 15 монет за задание',()=>{p.goal=day();p.coins+=15;save();draw();beep(12);gift()}])
 if(p.quiz!==day())list.push(['Загадка дня · +5 монет',dailyQuiz])
 list.push(['Назад',back]);show(I.Gift+' Подарок дня','<p>День '+s+' из 7 · '+(p.last===day()?'Подарок получен':'Заходи каждый день за растущей наградой')+'</p><p>Пройди 3 уровня за день · '+Math.min(n,3)+'/3<br>'+(p.goal===day()?'Награда получена':'Награда 15 монет')+'</p>',list)
}
function help(){show(I.Menu+' Как играть','<p>Выбери строку и напечатай ответ. Открытые буквы пропускаются. Касанием клетки можно исправить ошибку.</p><p>Верные буквы перелетают в другие строки. Три верных ответа подряд без подсказок дают бесплатную «Цепь». Заряд можно сохранить на следующий уровень.</p><p>Нажми «Ключ» и разгадай золотой столбец раньше остальных слов за дополнительные 5 монет. Каждые десять уровней дают бонус.</p>',[['Играть']])}
function menu(){show(I.Compass+' Слово внутри','<small>Тайны эрудита · 3.4</small><p>'+rank()+' · '+p.wins+' побед</p>',[['Продолжить'],['Как играть',help],['Магазин',shop],['Связь и реклама',statusPanel],['Подарок дня',gift],['Фон · '+(p.skin==null?'Авто':colors[p.skin]),skins],[I.Note+(p.music?' Музыка · вкл':' Музыка · выкл'),()=>{p.music=!p.music;save();syncAudio();menu()}],[p.sound?'Эффекты · вкл':'Эффекты · выкл',()=>{p.sound=!p.sound;save();syncAudio();beep(1);menu()}]])}
function skins(){show('Оформление','<p>Новые фоны открываются за прохождение глав.</p>',['Авто',...colors.slice(0,p.skins||1)].map((s,i)=>[s,()=>{p.skin=i?i-1:null;save();bg()}]))}
for(let [id,name,fn] of [['menu','Menu',menu],['gift','Gift',gift],['prev','ChevronLeft',()=>cycle(-1)],['next','ChevronRight',()=>cycle(1)],['undo','Delete',()=>erase()],['bag','ShoppingBag',null]]){
 $(id).innerHTML=I[name];if(fn)$(id).onclick=()=>{if(!busy)fn()}
}
$('currency').innerHTML=I.Coin
$('clear').onclick=()=>erase(true);$('submit').onclick=check
$('pop').oncancel=e=>{if(busy||B.won){e.preventDefault();if(!busy)victory()}}
$('secret').onclick=()=>{if(busy)return;if(sel<0)cycle(1);else if(L.every(([,i],r)=>S[r][i]))say('Ключ уже открыт. Разгадай остальные строки');else choose(-1)}
keyboard.forEach(row=>{let div=document.createElement('div');for(let a of row){let b=document.createElement('button');b.textContent=a;b.className='key';b.onclick=()=>enter(a);div.append(b)}$('keys').append(div)})
window.onkeydown=e=>{
 if(!B||restoring||busy||sdkPaused||$('pop').open||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 let a=e.key.toUpperCase()
 if(chars.includes(a))enter(a)
 else if(e.key==='Backspace')erase()
 else if(e.key==='ArrowDown')cycle(1)
 else if(e.key==='Enter'){e.preventDefault();check()}
}
window.onresize=()=>{bg();fit()}
new ResizeObserver(fit).observe($('puzzle'))
document.addEventListener('visibilitychange',syncAudio)

function dailyQuiz(){
 let all=new Set(levels.flatMap(l=>l.map(([w])=>w).concat(l.map(([w,i])=>w[i]).join(''))))
 let rest=Object.keys(D).filter(w=>!all.has(w)),date=day(),w=rest[date%rest.length]
 let options=mix([w,...mix(rest.filter(a=>a!==w&&a.length===w.length)).slice(0,3)])
 show('Загадка дня','<p>'+D[w]+'</p>',options.map(a=>[a,()=>{
  if(a===w&&p.quiz!==date){p.coins+=5;p.quiz=date;save();draw();beep(12)}
  show(a===w?'Верно! +5 монет':'Попробуй ещё','<p>'+ (a===w?w:'Ассоциация · '+assoc[w])+'</p>',[[a===w?'К наградам':'Ещё попытка',a===w?gift:dailyQuiz],['Назад',gift]])
 },'']).concat([['Назад',gift]]))
}
const blitzIndex=()=>p.n%riddles.length
function backFromBlitz(){if(B.won)victory()}
$('quick').onclick=()=>{if(!busy&&!sdkPaused)blitz()}
function answerBlitz(card,choice){
 if(B.blitz||card!==riddles[blitzIndex()])return
 let [t,w]=card,ok=choice===w
 B.blitz=true;p.seen31=true
 if(ok)p.coins+=5
 save();draw()
 let body='<div class="riddle">'+w.replace(t,'<mark>'+t+'</mark>')+'<small>'+t+' · '+D[t]+'</small></div>'
 show(ok?'Верно! +5 монет':'Вот где ответ',body,[['Продолжить',backFromBlitz]])
 if(ok){tune(7,12,16);sparkle()}else beep(-2)
}
function blitz(){
 if(B.blitz)return
 let n=blitzIndex(),card=riddles[n],t=card[0]
 let q=n<3||n%2===0?'Где спрятано слово «'+t+'»?':'Где прячется ответ из '+t.length+' букв'+'?<small>'+D[t]+'</small>'
 let opts=mix(card.slice(1)).map(w=>[w,()=>answerBlitz(card,w),'choice'])
 show(I.Blitz+' Блиц · +5 монет','<div class="riddle flyin"><small>'+(B.won?'Уровень пройден · +'+B.prize+' монет':'СЛОВО ВНУТРИ')+'</small>'+q+'</div><small>Ищи буквы подряд · одна попытка</small>',[...opts,['Пропустить',backFromBlitz]])
}

const riddles=[["СОМ","РОСОМАХА","ОСЬМИНОГ","СОЛОМИНА"],["УТКА","МАРШРУТКА","КУРОПАТКА","СТАЛАКТИТ"],["КЕТА","РАКЕТА","МАКАКА","КАРАТЕ"],["АКЦИЯ","АБСТРАКЦИЯ","КАРАКАТИЦА","АППЛИКАЦИЯ"],["ПИК","ТУПИК","ОКАПИ","КУЛИК"],["РОМБ","ТРОМБОН","БОГОМОЛ","БРОЙЛЕР"],["ОЧКИ","БИТОЧКИ","КОТЁНОК","КОРОЛЁК"],["ТУЯ","СТАТУЯ","НУТРИЯ","КУНЖУТ"],["ПИТА","КАПИТАН","ПАУТИНА","ПАПРИКА"],["МОРЕ","САМОРЕЗ","ТРИММЕР","ТЕОРЕМА"],["СИП","ВЕЛОСИПЕД","ФИЛИППИНЫ","ПОДШИПНИК"],["МАШ","РОМАШКА","МАКРАМЕ","ШАКШУКА"],["МУХА","ЧЕРЁМУХА","АРМАТУРА","МАМАЛЫГА"],["ЛОДКА","ПОДЛОДКА","ДИПЛОДОК","КРОКОДИЛ"],["ФРАК","ДИФРАКЦИЯ","КАНАРЕЙКА","БАРРАКУДА"],["КОЗА","СТРЕКОЗА","АМАЗОНКА","ЗАКВАСКА"],["ОПЫТ","КОПЫТО","КОРЫТО","ДОЛОТО"],["ТРОС","АЛЬБАТРОС","ФОТОРОБОТ","ВОДОВОРОТ"],["КОРОВА","СКОРОВАРКА","КАРАКАТИЦА","КАРИКАТУРА"],["КУБ","КУБИЗМ","КАБЛУК","КЛУБОК"],["ЛАСТЫ","ПЛАСТЫРЬ","ВАЛЛЕТТА","ЛАСТОЧКА"],["КИТ","МОСКИТ","КРИКЕТ","КРОЛИК"],["ЯМА","ЯМАЙКА","МАНАМА","МАКАКА"],["ШАЛОТ","КАШАЛОТ","ДОЛГОТА","ЛОПАТКА"],["ТУМАН","ТУМАННОСТЬ","МАТЕМАТИКА","САЛАМАНДРА"],["ЛИНЬ","ЛИНЬКА","ЛЬДИНА","ЛИВЕНЬ"],["КИШ","КИШИНЁВ","ШАКШУКА","КУКУШКА"],["МАТРАС","НАМАТРАСНИК","СТРАТОСФЕРА","РЕСТАВРАТОР"],["ПИОН","СКОРПИОН","ПАНГОЛИН","ШИПОВНИК"],["ИОН","КОНДИЦИОНЕР","ОРНИТОЛОГИЯ","ПОЗВОНОЧНИК"],["ТЕАТР","КИНОТЕАТР","ТЕРМОМЕТР","БАТАРЕЙКА"],["БОЧКА","ТУМБОЧКА","ОБОРОЧКА","КОСТОЧКА"],["СЛОН","ЗАСЛОНКА","СОЛОМИНА","СОЛОНЧАК"],["ГНУ","СФАГНУМ","ЧУГУНОК","КЕНГУРУ"],["ФЕТА","КОНФЕТА","ТЕТЕРЕВ","ТЕФТЕЛИ"],["ЗОНТ","ГОРИЗОНТ","ТОНОМЕТР","КОЗЛЁНОК"],["ЛУГ","БЕЛУГА","БУЛГУР","ГОЛУБЬ"],["ПЛОТ","ПЛОТВА","ДОЛОТО","ТОПОЛЬ"],["МЕТРО","МЕТРОНОМ","МЕТЕОРИТ","ТОНОМЕТР"],["РАГУ","НИКАРАГУА","БАРРАКУДА","ГАМБУРГЕР"],["БРА","ЛАБРАДОР","БАРБАРИС","КАПИБАРА"],["СКАЛА","ЭСКАЛАТОР","БАЛАЛАЙКА","ГАЛАКТИКА"],["ПОЛИС","МЕГАПОЛИС","ХЛОРОФИЛЛ","ФИЛИППИНЫ"],["ГАГА","ГАГАРА","НАВАГА","АНГАРА"],["ФИЛЬМ","МУЛЬТФИЛЬМ","УДЛИНИТЕЛЬ","СВИРИСТЕЛЬ"],["МЭР","АСМЭРА","МАРКЕР","ГРИМЁР"],["КАРТОН","ГИПСОКАРТОН","СОРОКОНОЖКА","ТИРАННОЗАВР"],["ПОЛ","ПОПОЛЗЕНЬ","ХЛОРОФИЛЛ","ПРОВОЛОКА"],["РЕЛЬЕФ","БАРЕЛЬЕФ","ОЖЕРЕЛЬЕ","ФАЛАФЕЛЬ"],["БАРАН","БАРАНЧИК","БАРБАРИС","КАНБЕРРА"],["НОРА","ПАНОРАМА","АНАКОНДА","БАРАНИНА"],["БУТАН","РАМБУТАН","ТАРАНТУЛ","БАРАНИНА"],["ПУЛЬС","ПУЛЬСАР","ОПОССУМ","СЛЕПЕНЬ"],["БАТИК","АКРОБАТИКА","КАРАКАТИЦА","АНТАРКТИКА"],["ПАС","ПРОПАСТЬ","КАПИБАРА","ПЕСЧАНКА"],["РОЛЛ","ТРОЛЛЕЙБУС","ЧЕРТОПОЛОХ","ПОЛУОСТРОВ"],["МОСТ","НЕВЕСОМОСТЬ","СОРОКОНОЖКА","ЭНТОМОЛОГИЯ"],["ПЕКАН","ЗАПЕКАНКА","КАНАРЕЙКА","ПАСТЕРНАК"],["СЫР","СЫРНИКИ","НАРЦИСС","РАССАДА"],["СТАЛЬ","ХРУСТАЛЬ","ВАЛЛЕТТА","ЛАСТОЧКА"],["ТОРТ","ТОРТЕЛЛИНИ","ПЕРФОРАТОР","ЧЕРТОПОЛОХ"],["ЛАК","САЛАКА","МАКАКА","СКАЛКА"],["СОЛЬ","ПОСОЛЬСТВО","КОЛОКОЛЬНЯ","ДОЛГОНОСИК"],["ЛУК","ЛУКОВИЦА","КУКУРУЗА","БУРУНДУК"],["ГОРОД","ПЕРЕГОРОДКА","РОДОДЕНДРОН","СОРОКОНОЖКА"],["КАРП","МАСКАРПОНЕ","КАРАКАТИЦА","КАРИКАТУРА"],["ГОЛ","ПАНГОЛИН","ЗООЛОГИЯ","ДОЛГОПЯТ"],["ТЕНЬ","ТРУТЕНЬ","ТЕТЕРЕВ","ТЕЧЕНИЕ"],["ЧЕРЕП","ЧЕРЕПИЦА","ПЕРЕШЕЕК","СЕКРЕТЕР"],["ДАНИЯ","ИОРДАНИЯ","АНАКОНДА","МАНДАРИН"],["КЕДР","КЕДРОВКА","ПЕРЕШЕЕК","СЕКРЕТЕР"],["ПОНИ","ЯПОНИЯ","БОНОБО","НОЧНИК"],["АЗИЯ","ЕВРАЗИЯ","АВИАЦИЯ","ЗАРЯНКА"],["ТЮЛЬ","ТЮЛЬПАН","ТРЮФЕЛЬ","ГОЛАВЛЬ"],["МАНКА","КРЕМАНКА","АНАКОНДА","АМАЗОНКА"],["АРИЯ","ЛАМИНАРИЯ","БАРРАКУДА","АВСТРАЛИЯ"],["РИМ","ТРИММЕР","ОРИГАМИ","ОНИГИРИ"],["ЛЁН","КОЗЛЁНОК","ШИНШИЛЛА","ПАНГОЛИН"],["МЫС","КУМЫС","САМСА","МАССА"],["ЛИЧИ","ЛИЧИНКА","ПЛЕЧИКИ","МИЛЛИОН"],["СЦЕНА","СЦЕНАРИЙ","СЕРЕНАДА","ПЕСЧАНКА"],["КОК","РОКОКО","ОКОРОК","КВОККА"],["АНДЫ","ТАНДЫР","АНАНАС","КАНАДА"],["ШУРУП","ШУРУПОВЁРТ","ПЕРФОРАТОР","ШТУКАТУРКА"],["МАССА","ПЛАСТМАССА","САЛАМАНДРА","МАДАГАСКАР"],["ПЕНЬ","ХАЛАПЕНЬО","ПЕППЕРОНИ","ПОПОЛЗЕНЬ"],["ХЛЕБ","ХЛЕБНИЦА","СЕЛЕЗЕНЬ","ХАМЕЛЕОН"],["СФЕРА","АТМОСФЕРА","РЕНЕССАНС","СЕНБЕРНАР"],["НЕКТАР","НЕКТАРИН","КРЕВЕТКА","КАРАКУРТ"],["ПАРК","ПАРКЕТ","МАКАКА","КРАЧКА"],["РОВ","КРОВЛЯ","ВОРОНА","ЛОГОВО"],["ВАЗА","КВАЗАР","НАВАГА","ЗАВЯЗЬ"],["ВАГОН","ВАГОНКА","САВАННА","АВОКАДО"],["ИНЕЙ","ЛИНЕЙКА","ТЕЧЕНИЕ","ТЕСНИНА"],["СОК","ОСОКА","КОКОС","КОКОН"],["РОСТОК","ПРОСТОКВАША","СОРОКОНОЖКА","СТРАТОСФЕРА"],["МЕДАЛЬ","МЕДАЛЬОН","МАРМЕЛАД","МЕДВЕДКА"],["ЕЛЬ","ПУСТЕЛЬГА","БЕРЕСКЛЕТ","ПОБЕРЕЖЬЕ"],["КАДР","РАСКАДРОВКА","РАСКЛАДУШКА","КРАСНОПЁРКА"],["ЗЕМЛЯ","ЗЕМЛЯНИКА","ТЯЖЕЛОВОЗ","МЕЧЕНОСЕЦ"],["АРА","КАРАКАЛ","КАБАРГА","КАЗАРКА"],["БЛИН","ДРИБЛИНГ","ШИНШИЛЛА","НАЛИЧНИК"],["ОСЁЛ","ПРОСЁЛОК","КОЗЛЁНОК","ЗООЛОГИЯ"],["ТЕМП","ТЕМПУРА","ПЕРЕПЕЛ","ТЕТЕРЕВ"],["РАЦИЯ","МИГРАЦИЯ","АНИМАЦИЯ","КАПИБАРА"],["РЕПА","ЧЕРЕПАХА","ПЕРЕШЕЕК","ПРЕМЬЕРА"],["ТУР","НАСТУРЦИЯ","ТРУБКОЗУБ","ГРЕЙПФРУТ"],["ЦИРК","ЦИРКУЛЬ","ЦИКОРИЙ","ТРИЦИКЛ"],["ОКНО","БЛОКНОТ","КОТЁНОК","КОЛОННА"],["СКАТ","СКАТЕРТЬ","КАМЧАТКА","СТАМЕСКА"],["НИГЕР","НИГЕРИЯ","ГЕОРГИН","ОНИГИРИ"],["МАРШ","МАРШРУТ","МАКРАМЕ","МАРАКАС"],["СОБА","СОБАКА","БАОБАБ","БОНОБО"],["ЛИМОН","ЛИМОННИЦА","КИНОЛОГИЯ","ХЛОРОФИЛЛ"],["ЛОМ","СОЛОМИНА","ЗООЛОГИЯ","МОЛОЧНИК"],["НОЧНИК","ПОЗВОНОЧНИК","КОЛОКОЛЬЧИК","СОРОКОНОЖКА"],["ТАЗ","УНИТАЗ","ТАРТАР","ЦИТАТА"],["ФЕН","ФЕНЕК","ПЕСЕЦ","РЕВУН"],["ЛУПА","СКОРЛУПА","ПАСПАРТУ","ПАРАБОЛА"],["ЧУГУН","ЧУГУНОК","КЕНГУРУ","МАНГУСТ"],["БРИ","СКУМБРИЯ","БАРБАРИС","МИМИКРИЯ"],["ТИТРЫ","СУБТИТРЫ","ОТКРЫТИЕ","ВИБРИССЫ"],["МАЛИ","МАЛИНА","ИМПАЛА","МАНИЛА"],["БЫК","ОВЦЕБЫК","КУКОЛКА","КАБАЧОК"],["ДОМ","ВОДОМЕРКА","ЗИМОРОДОК","ВОДОВОРОТ"],["ПОРТ","ТРАНСПОРТИР","ФОТОАППАРАТ","ТРИЦЕРАТОПС"],["ЛАМА","САЛАМАНДРА","МАДАГАСКАР","ПЛАСТМАССА"],["ВЕТКА","КРЕВЕТКА","КАМЧАТКА","БАНКЕТКА"],["СОУС","СОУСНИК","ОПОССУМ","УТКОНОС"],["УЗЕЛ","САНУЗЕЛ","УКУЛЕЛЕ","ПЕРЕПЕЛ"],["КУВШИН","КУВШИНКА","НАУШНИКИ","ШИПОВНИК"],["ТЛЯ","СВЕТЛЯЧОК","СТАЛАКТИТ","ТЯЖЕЛОВОЗ"],["ПЕНАЛ","ПЕНАЛЬТИ","ПАЛАНТИН","НАПОЛЕОН"],["ЛЕВ","КЛЕВЕР","СЕРВАЛ","ВЕРЕСК"],["ТАЙМ","ТАЙМЕНЬ","РАТАТУЙ","ТРАМВАЙ"],["КАПЕЛЬ","КАПЕЛЬНИЦА","КАТАПУЛЬТА","КАРАКАТИЦА"],["КОТ","ПОДЛОКОТНИК","СОРОКОНОЖКА","КОЛОКОЛЬЧИК"],["ТАКСИ","ТАКСИСТ","СТАТИСТ","КОСАТКА"],["РУЛЕТ","РУЛЕТКА","ТЕТЕРЕВ","ТРИЛЛЕР"],["ТУРКА","ШТУКАТУРКА","КАРИКАТУРА","КАРАКАТИЦА"],["ЗАРЯ","ЗАРЯНКА","КАЗАРКА","КАРАКАЛ"],["КЛЮЧ","ВЫКЛЮЧАТЕЛЬ","КОЛОКОЛЬЧИК","КАЛЬКУЛЯТОР"],["НИЛ","ВАНИЛЬ","ТАЛЛИН","ГРИЗЛИ"],["НАВЕС","ЗАНАВЕС","САВАННА","АНТЕННА"],["АНИС","КАНИСТРА","САНДАЛИИ","БАРАНИНА"],["АККОРД","АККОРДЕОН","БАРРАКУДА","СКОВОРОДА"],["ТРАП","ТРАПЕЦИЯ","АРМАТУРА","ПАСПАРТУ"],["ЛЕС","ПОДЛЕСОК","СЕЛЕЗЕНЬ","ЛЕПЕСТОК"],["ГЕРБ","ГЕРБАРИЙ","ГРЕБЕШОК","ПЕРЕШЕЕК"],["ЛИСА","КУЛИСА","САЛАКА","САЛЬСА"],["РАССОЛ","РАССОЛЬНИК","САЛАМАНДРА","СКОРОВАРКА"],["ЛАВР","ЛАВРУШКА","ЛАБРАДОР","АРМАТУРА"],["ШАР","ПОЛУШАРИЕ","БАРРАКУДА","ПАРОВАРКА"],["САХАР","САХАРНИЦА","БАБИРУССА","БАРРАКУДА"],["РЕКА","ПЕРЕКАТ","КАРАКАЛ","КАЗАРКА"],["ДУБ","ДУБОНОС","БУДУЩЕЕ","БУЛЬДОГ"],["РАК","КАРАКАТИЦА","КАРИКАТУРА","МАРГАРИТКА"],["КОБРА","ДИКОБРАЗ","ОБОРОЧКА","КАПИБАРА"],["ЛАВА","ЛАВАНДА","ВАЛЛАБИ","ВАРШАВА"],["КРЫШКА","ПОКРЫШКА","МАРТЫШКА","КАРАКУРТ"],["АТОМ","ГЕМАТОМА","РОСОМАХА","АМАЗОНКА"],["ТОМАТ","СТОМАТОЛОГ","МАТЕМАТИКА","ТАРТАЛЕТКА"],["КРЕМ","КРЕМЛЬ","КРЕКЕР","МАРКЕР"],["ГРОМ","ГИГРОМЕТР","ГРАММОФОН","ЗИМОРОДОК"],["КЛОП","СТЕКЛОПАКЕТ","КОЛОКОЛЬЧИК","ПОДЛОКОТНИК"],["БЛИК","РЕСПУБЛИКА","ДИЭЛЕКТРИК","АНТИБИОТИК"]]

;
let restoring=true,sdkPaused=false

const actions=[
 ['Lightbulb','Буква',5,'Открыть случайную букву в текущей строке.'],
 ['Scissors','50/50',10,'Убрать половину лишних букв с клавиатуры для этой строки.'],
 ['Brain','Связь',10,'Показать ассоциацию к ответу.'],
 ['CheckCheck','Сверка',15,'Закрепить правильные буквы и отметить ошибки красным.'],
 ['Zap','Цепь',20,'Открыть по букве в трёх разных строках или во всех оставшихся.'],
 ['KeyRound','Ответ',30,'Разгадать строку целиком.']]
const unknown=r=>S[r].map((x,i)=>x?-1:i).filter(j=>j>=0)
function hint(k){
 if(sel<0){say('Подсказки работают в обычных строках');return}
 if(k===1&&B.bonus[sel]){say('50/50 уже действует');return}
 if(k===2&&B.used[sel]){say(assoc[word()]);return}
 if(k===3&&!input().some((a,j)=>a&&!fixed()[j])){say('Сначала введи свои буквы');return}
 if(k===4&&p.charges>0){
  p.charges--;applyHint(4);tune(7,12,16);return
 }
 let [ic,name,cost,desc]=actions[k],ticket=!k&&p.tickets>0
 let list=[[ticket?'Использовать купон · '+p.tickets:cost<=p.coins?'Потратить '+cost+' монет':'Перейти в магазин',()=>{
  if(ticket)p.tickets--;else if(p.coins<cost)return shop();else p.coins-=cost
  applyHint(k)
 }]]
 if(!k&&(canReward()))list.push(['Открыть за просмотр видео',()=>video(()=>applyHint(0))])
 list.push(['Отмена'])
 show(I[ic]+' '+name,'<p>'+desc+'</p><small>На счету '+p.coins+' монет</small>',list)
}
function applyHint(k){beginWord();
 let w=word(),r=sel;wrong=[];B.combo=0;delete B.retry
 if(k===0)reveal(r,pick(unknown(r)))
 if(k===1){let extra=mix([...chars].filter(a=>!w.includes(a)));B.bonus[r]=extra.slice(0,Math.floor(extra.length/2)).join('')}
 if(k===2){B.used[r]=true;say('Ассоциация · '+assoc[w])}
 if(k===3){for(let j of unknown(r)){let a=input()[j];if(a===w[j])reveal(r,j);else if(a)wrong.push(j)}}
 if(k===4)for(let t of mix(L.map((_,j)=>j).filter(j=>!solved(j))).slice(0,3)){
  let j=pick(unknown(t)),a=reveal(t,j);flight($('hints').children[4],$('c'+t+'x'+j),a)
 }
 if(k===5||solved(r))return complete(false)
 let errors=wrong;choose(r);wrong=errors;draw();beep(8)
}
actions.forEach(([icon,name,cost],k)=>{let b=document.createElement('button');b.innerHTML=I[icon]+'<span>'+name+'</span>';b.title=actions[k][3];b.onclick=()=>{if(!busy)hint(k)};$('hints').append(b)})
$('bank').onclick=()=>{if(!busy)shop()}
let lastSpot='Запросов ещё не было',lastBonus='Запросов ещё не было'
function statusPanel(){

 const wait=Math.max(0,Math.ceil((spotGate.after-Date.now())/1000))
 const condition=!gameVK.ads?'Недоступна':('До запроса, побед — '+spotGate.due+(wait?' · пауза '+wait+' с':''))
 show('Связь и реклама','<p>3.4 · '+(gameVK.ready?'VK Bridge подключён':'Нет связи')+'</p><p>Сохранение · '+(writable?'доступно':'недоступно')+'</p><p>Между уровнями<br>'+condition+'<br>'+lastSpot+'</p><p>Видео за бонус<br>'+lastBonus+'</p><small>Показ зависит от площадки</small>',[['Обновить',statusPanel],['Назад',menu]])
}
function shop(){
 const items=[]
 if(canReward())items.push([I.Play+' Видео · +10 монет',()=>video(()=>{p.coins+=10;flush();draw();say('+10 монет')})])
 items.push(['Закрыть'])
 show('Магазин','<p>'+p.coins+' монет · '+p.tickets+' купонов</p><small>За монеты можно открывать подсказки. Получайте монеты за победы и ежедневные подарки.</small>'+(canReward()?'':'<p>Видео сейчас недоступно</p>'),items)
}
let pgAudio=true
const canReward=()=>gameVK.ads
function lock(){document.body.inert=!!(sdkPaused||mutedForAd||restoring);syncAudio()}
async function runAd(video,cb){
 if(busy||sdkPaused||document.hidden||!gameVK.ads||video&&spotGate.wait())return cb(false)
 busy=true;pauseForAd(true);lock();flush()
 if(video)lastBonus='Запрос отправлен';else lastSpot='Запрос отправлен'
 let ok=false
 try{
  ok=await gameVK.show(video,()=>{spotGate.start(video);spotGate.opened()})
  if(video)lastBonus=ok?'Награда получена':'Показ не завершён'
  else lastSpot=ok?'Показ завершён':'Показ недоступен'
 }finally{spotGate.result(video,!ok);busy=false;pauseForAd(false);lock()}
 cb(ok)
}
function video(reward){runAd(true,ok=>{if(ok){reward();flush()}else say(spotGate.wait()?'Попробуй через '+spotGate.wait()+' с':'Видео недоступно')})}
function between(fn){if(!spotGate.can()||restoring)return fn();runAd(false,fn)}
async function init(){
 await gameVK.started
 spotGate.ownedKnown=true
 gameVK.onPause(v=>{sdkPaused=v;if(v)flush();lock()})
 writable=gameVK.writable
 if(gameVK.data)Object.assign(p,JSON.parse(gameVK.data))
 p.music??=p.sound
 setup();animateWorld()
 restoring=false;lock()
 if(!writable)say('Нет связи с хранилищем. Прогресс этой сессии не сохранится.')
}
init()
