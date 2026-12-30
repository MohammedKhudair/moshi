const qs=[
 {art:'nadia',en:'How old is Nadia?',ar:'كم عمر نادية؟',options:['Eight','Nine','Ten'],right:'Nine',answer:'Nadia is nine.',hint:'السؤال عن العمر. ابحث عن عَدد.',solve:'نادية عمرها تسع سنين.',focus:[0,1]},
 {art:'listen',en:'',ar:'استمع، ثم اختر مَن تتحدّث',options:['Nadia','Lina','Yousif'],right:'Lina',answer:'Lina',hint:'اسمع وصف الشعر ولون الشريط.',solve:'لينا شعرها طويل وتحبّ اللون الأحمر.'},
 {art:'school',en:'Karim is in Grade Four.',ar:'هل الجملة صحيحة؟',options:['Yes','No'],right:'Yes',answer:'Yes, Karim is in Grade Four.',hint:'فكّر في صفّ كريم، مو صفّ لينا.',solve:'صحيح! كريم في الصفّ الرابع.',focus:[3,4]},
 {art:'yousif',en:'Who is Yousif’s sister?',ar:'مَن أخت يوسف؟',options:['Karim','Nadia','Lina'],right:'Lina',answer:'Lina is Yousif’s sister.',hint:'نبحث عن أخت يوسف، مَن هي؟',solve:'لينا هي أخت يوسف.',focus:[3]},
 {art:'karim',en:'Karim’s favourite sport is ___.',ar:'أكمل الجملة',options:['running','English','red'],right:'running',answer:'Karim’s favourite sport is running.',hint:'نحتاج رياضة. شنو يحبّ كريم يلعب؟',solve:'كريم يحبّ الركض.',focus:[2]},
 {art:'school',en:'Match each word to its meaning.',ar:'صِل كلّ كلمة بمعناها',hint:'المس الكلمة ثمّ معناها بالعربي.',solve:'وصّل هاتين البطاقتين معًا.'},
 {art:'duo',en:'Put the words in order.',ar:'رتّب الكلمات لتكوين الجملة',hint:'خلّينا نبدأ باسم الشخص.',solve:'المس الكلمة الذهبيّة لنكمّل الجملة.',answer:'Yousif is my best friend.'}
]
const reviewQs=[
 ['Nadia is how old?',['Ten','Eight','Nine']],
 ['Who has long hair and likes red?',['Nadia','Yousif','Lina']],
 ['Is Karim in Grade Four?',['No','Yes']],
 ['Whose sister is Lina?',['Karim','Yousif','Nadia'],'Yousif','يوسف هو أخو لينا.'],
 ['What is Karim’s favourite sport?',['red','running','English']],
 ['Which one means playground?',['مدرسة','ساحة اللعب','صفّ دراسي'],'ساحة اللعب','نلعب في ساحة اللعب.'],
 ['Who is my best friend?',['Yousif','Lina','Nadia'],'Yousif','يوسف هو صديقي المفضّل.']
]
const card=$('#card'),dialog=$('#dialog'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const words=['Yousif','is','my','best','friend.'],places=['school','classroom','playground'],arPlaces=['مدرسة','صفّ دراسي','ساحة اللعب']
const btn=(act,text,cl='',attr='')=>`<button data-act="${act}" class="${cl}" ${attr}>${text}</button>`
const label=text=>'aria-label="'+text+'"'
const phrase=text=>text.split(' ').map((w,i)=>w==='___.'?'<span id="gap"> </span>.':`<span data-word="${i}">${w}</span>`).join(' ')
const shuffle=list=>{const a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let story,mode='play',route=qs.map((_,i)=>i),slot=0,num,q,attempts,level,finished,busy,history=[],last=[],selected=null,matched=[],picked=[],pool=[],links=[],frameKey,turn=0,preDialog=null,waiting=false
function setSky(isNight){
 document.body.classList.toggle('night',isNight)
 $('#theme').innerHTML=icon(isNight?'sun':'moon',25)
 $('#theme').setAttribute('aria-pressed',String(isNight))
 host.theme(isNight)
}
function exercise(state){
 const cat=$("#ms-cat");if(cat)cat.setAttribute("transform","translate(220 340)")
 $$(".confetti").forEach(p=>p.remove())
 cancelAnimationFrame(frameKey);sound.stop();stopDrag();turn++;num=route[slot];attempts=level=0;finished=busy=waiting=false
 selected=null;matched=[];picked=[];links=[]
 if(state){picked=state.picked;pool=state.pool}
 else{pool=shuffle(words);if(pool[0]===words[0])pool.reverse()}
 q={...qs[num],memory:friendsTale.memory[num],ask:'ask'+num,solution:'solve'+num,read:'q'+num,response:'a'+num}
 if(mode==='review'){
  const [en,options,right,solve]=reviewQs[num]
  Object.assign(q,{en,options,right:right||q.right,ar:'اختر الإجابة',solve:solve||q.solve,focus:[],read:'r'+num})
  if(solve){q.solution='review'+[3,5,6].indexOf(num);q.hint='خلّينا نتذكّر سوا.';q.ask='review3';q.response=['mem-sister','playground','a6'][[3,5,6].indexOf(num)];q.answer=['Yousif','playground','Yousif is my best friend.'][[3,5,6].indexOf(num)]}
 }
 const listening=!q.en, compact=!q.options
 card.className='questionCard incoming'+(compact?' compact':'')
 $('#progress').hidden=false
 updateProgress(slot,route.length,false)
 const listen=btn('hear',icon('sound',26),'speak',label('استمع إلى السؤال'))
 const header= listening?`<div class="instructions"><h2>${q.ar}</h2><div class="plays">${btn('hear',icon('sound')+'استمع','primary')}${btn('slow',icon('slow')+'ببطء','soft')}</div></div>`:
 `<div class="instructions"><div class="read" dir="ltr"><h2 lang="en">${phrase(q.en)}</h2>${listen}</div><p>${q.ar}</p></div>`
 card.innerHTML=`<div class="prompt">${compact?'':portrait(q.art)}${header}</div>
 <div id="game" class="game" dir="ltr"></div>
 <div id="response" aria-live="polite"></div>
 <div class="controls">
 ${btn('help','<span id="cat">'+kitty()+'</span><span id="helpText">ساعدني</span>'+icon('bulb',20),'help')}
 <div class="extra" data-count="السؤال ${(slot+1).toLocaleString('ar-EG')} من ${route.length.toLocaleString('ar-EG')}"></div>
 </div>`
 if(q.options)choices()
 else if(num===5)matchBoard()
 else orderBoard()
 if(state)restoreQuestion(state)
 snapshot()
 card.focus({preventScroll:true})
 requestAnimationFrame(()=>card.classList.remove('incoming'))
 window.scrollTo(0,0)
 if(slot>0||mode!=='play'||host.autoplay)readPrompt()
}
function readPrompt(slow=false){
 if(finished||busy)return
 const target=$('[data-act="'+(slow?'slow':'hear')+'"]')
 const run=turn
 sound.speak(slow?'slow':q.read,target).then(ended=>{
  if(ended&&run===turn&&!q.en&&!finished&&!level)$('#game').classList.add('wake')
 })
}
function choices(){
 $('#game').className='game choices'+(num===0?' ages':num===1||num===3||num===6?' people':'')+(mode==='review'&&num===5?' arabic':'')
 $('#game').innerHTML=q.options.map((w,i)=>{
 const top=num===0?'<strong>'+({Eight:8,Nine:9,Ten:10})[w]+'</strong>':[1,3,6].includes(num)?face(w.toLowerCase()):num===2?icon(w==='Yes'?'check':'close',28):''
 return btn('choose',top+'<span>'+w+'</span>','option tile t'+i,'data-choice="'+i+'"')
 }).join('')
}
function matchBoard(){
 const pair=(j,side)=>btn('pair',side?arPlaces[j]:places[j],'pair tile t'+side,`data-pair="${j}" data-side="${side}" aria-pressed="false"`)
 $('#game').innerHTML=`<div class="pairs"><svg id="wires" aria-hidden="true"></svg><div>${[0,1,2].map(i=>pair(i,0)).join('')}</div><div dir="rtl">${[2,0,1].map(i=>pair(i,1)).join('')}</div></div>`
}
function lines(){
 const svg=$('#wires');if(!svg)return
 const box=svg.getBoundingClientRect()
 svg.innerHTML=links.map(([a,b])=>{
  const r=a.getBoundingClientRect(),s=b.getBoundingClientRect(),x=r.right-box.left,y=r.top+r.height/2-box.top,X=s.left-box.left,Y=s.top+s.height/2-box.top
  const d=`M${x-5} ${y} C${(x+X)/2} ${y},${(x+X)/2} ${Y},${X+5} ${Y}`
  return `<path stroke="#c17c33" stroke-width="8" d="${d}"/><path stroke="#ffdc67" stroke-width="5" d="${d}"/>`
 }).join('')
}
function selectPair(b){
 if(selected){
  selected.classList.remove('selected')
  selected.setAttribute('aria-pressed','false')
 }
 selected=b
 if(b){
  b.classList.add('selected')
  b.setAttribute('aria-pressed','true')
 }
}
function connectPair(a,b){
 matched.push(Number(a.dataset.pair))
 links.push(a.dataset.side==='0'?[a,b]:[b,a])
 for(const el of [a,b]){
  el.disabled=true
  el.removeAttribute('aria-pressed')
  el.classList.add('paired')
  el.insertAdjacentHTML('beforeend',icon('check',17))
 }
 lines()
}
function pair(b){
 if(b.disabled)return
 if(!selected||selected.dataset.side===b.dataset.side){
  clearGuide()
  selectPair(selected===b?null:b)
  if(selected&&b.dataset.side==='0')sound.speak(places[b.dataset.pair],b)
  else sound.fx('tap')
  snapshot()
  return
 }
 const a=selected
 selectPair(null)
 if(a.dataset.pair!==b.dataset.pair){
  q.memory=friendsTale.id(['school','classroom','rules'][(a.dataset.side==='0'?a:b).dataset.pair])
  mistake(b,'جرّب توصيلًا آخر.');return}
 const i=Number(b.dataset.pair)
 connectPair(a,b);clearGuide()
 if(matched.length===3){success(places[i]);return}
 snapshot()
 const memory=['school','classroom','rules']
 if(matched.length===3){success(places[i]);return}
 const pic=story.extract(places[i])
 $('#response').innerHTML='<div class="miniMatch"></div>'
 $('.miniMatch').append(pic,document.createTextNode(arPlaces[i]))
 q.memory=friendsTale.id(memory[[0,1,2].find(j=>!matched.includes(j))])
 sound.speak(places[i])
}
function orderBoard(){
 const piece=(word,i,on)=>btn(on?'undo':'pick',word,'piece tile '+(on?'t2':'t0'),`data-piece="${i}" ${!on&&picked.includes(word)?'disabled':''}`)
 $('#game').innerHTML=`<div class="translate" dir="rtl">يوسف صديقي المفضّل.</div><div class="slots">${seq(5,i=>picked[i]?piece(picked[i],i,true):'<span data-hole="'+i+'">'+(i+1)+'</span>')}</div>
 <div class="pool">${pool.map((w,i)=>piece(w,i,false)).join('')}</div>`
 if(picked.length===5)$('.extra').innerHTML=btn('verify',icon('check')+'تحقّق','primary')
 else $('.extra').innerHTML=''
}
function moveWord(b,to){
 const removing=b.dataset.act==='undo',i=Number(b.dataset.piece),word=removing?picked[i]:pool[i]
 if(!word||b.disabled)return
 const from=b.getBoundingClientRect()
 if(removing)picked.splice(i,1)
 if(!removing||to!==undefined)picked.splice(to??picked.length,0,word)
 clearGuide();orderBoard();$('#response').innerHTML=''
 const target=$$('#game .piece:not(:disabled)').find(e=>e.textContent===word)
 if(target&&!reduced.matches){
  const end=target.getBoundingClientRect()
  target.animate([{transform:`translate(${from.x-end.x}px,${from.y-end.y}px) scale(.91)`},{transform:'none'}],{duration:280,easing:'ease-out'})
 }
 snapshot();sound.speak(word)
}
function verify(){
 if(picked.length<5)return
 const first=picked.findIndex((w,i)=>w!==words[i])
 if(first<0)success()
 else mistake($$('.slots button')[first],'راجع مكان الكلمة الملوّنة.')
}
function clearGuide(){
 $$('.gold,.marked,.indicated,.oops').forEach(e=>e.classList.remove('gold','marked','indicated','oops'))
 $('#pointer')?.remove()
}
function point(el){
 if(!el)return
 $('#pointer')?.remove()
 const source=$('#cat'),r=el.getBoundingClientRect(),a=source.getBoundingClientRect()
 const pin=document.createElement('span')
 pin.id='pointer';pin.setAttribute('aria-hidden','true')
 pin.innerHTML='<img src="../assets/moshi.svg" alt="">'+icon('next',22)
 pin.style.left=(r.x+r.width/2+scrollX)+'px'
 pin.style.top=(r.top+scrollY)+'px'
 document.body.append(pin)
 if(!reduced.matches)pin.animate([{translate:`${a.x+a.width/2-r.x-r.width/2}px ${a.y-r.y}px`,scale:.6},{translate:'0 -14px',offset:.78},{translate:'0 0'}],{duration:540,easing:'ease-out'})
 setTimeout(()=>pin.remove(),3000)
}
function showHelp(){
 if(finished||busy)return
 clearGuide()
 level=Math.min(level+1,3)
 $('#helpText').textContent=level===1?'نتذكّر سوا':level===2?'حلّها معي':'ساعدني أكثر'
 if(level===2)return recall()
 let targets=[]
 if(level===1){
  targets=(q.focus||[]).map(i=>$('[data-word="'+i+'"]')).filter(Boolean)
  if(!targets.length)targets=[$(!q.options?(num===5?'.pair':'.slots'):'[data-act=hear]')]
  targets.forEach(el=>el.classList.add('marked'))
 }else{
  if(q.options)targets=[$$('.option')[q.options.indexOf(q.right)]]
  else if(num===5){
   const id=selected?.dataset.pair??[0,1,2].find(i=>!matched.includes(i))
   targets=$$('[data-pair="'+id+'"]')
   if(selected===targets[0])targets.reverse()
  }else{
   const pos=words.findIndex((w,i)=>picked[i]!==w)
   if(pos<0){verify();return}
   const word=words[pos],index=picked.indexOf(word)
   if(index>=0||picked[pos]){picked=picked.slice(0,pos);orderBoard()}
   targets=[$$('.pool button').find(b=>b.textContent===word),$('[data-hole="'+pos+'"]')]
  }
  targets.filter(Boolean).forEach(el=>el.classList.add('gold'))
 }
 $('#response').innerHTML='<p class="bubble">'+(level===1?q.hint:q.solve)+'</p>'
 snapshot();requestAnimationFrame(()=>{if(!finished&&targets[0]?.isConnected)point(targets[0])})
 sound.speak(level===1?q.ask:q.solution,$('[data-act=help]'))
}
function mistake(el,message='فكّر قليلًا وجرّب من جديد.'){
 attempts++;clearGuide()
 snapshot()
 el.classList.add('oops')
 const run=turn
 setTimeout(()=>{if(run===turn)el.classList.remove('oops')},1300)
 sound.stop();sound.fx('oops')
 const wrong=$('#response')
 wrong.innerHTML='<p class="retry">'+message+'</p>'
 if(!$('.extra [data-act=memory]'))$('.extra').insertAdjacentHTML('afterbegin',btn('memory',icon('book',21)+'تذكّر الحكاية','memory'))
 if(attempts===1)sound.speak('cheer3')
 if(attempts===2){$('.memory').classList.add('shine');sound.speak('review3')}
 if(attempts===3)$('#helpText').textContent=level>=2?'حلّها معي':'ساعدني'
}
function choose(b){
 if(!q.options)return
 const val=q.options[Number(b.dataset.choice)]
 const correct=val===q.right

 if($('#gap')){
  busy=true;sound.stop();const current=turn
  const g=$('#gap'),r=b.getBoundingClientRect();g.textContent=val
  const box=g.getBoundingClientRect()
  g.className='filled'
  if(!reduced.matches)g.animate([{translate:`${r.x-box.x}px ${r.y-box.y}px`},{translate:'0 0'}],{duration:310,easing:'ease-out'})
  setTimeout(()=>{
   if(current!==turn)return
   if(correct){
    busy=false;success(null,b)
   }else{
    g.classList.add('bad')
    if(!reduced.matches)g.animate([{translate:'0 0'},{translate:`${r.x-box.x}px ${r.y-box.y}px`,opacity:0}],{duration:320,delay:220})
    setTimeout(()=>{if(turn===current){busy=false;g.className='';g.textContent=' ';mistake(b)}},540)
   }
  },330)
 }else if(correct)success(null,b)
 else mistake(b)
}
function logPoint(){
 const row={...definitions[num],num,attempts,level,mode}
 history.push(row)
 if(mode==='play')last=history.slice()
 else{
  const prior=last.find(item=>item.num===num)
  if(prior)prior.revisited=true
 }
 snapshot(row)
}
function burst(from,to,count=8){
 if(reduced.matches)return
 const a=from.getBoundingClientRect(),b=to?.getBoundingClientRect()
 for(let i=0;i<count;i++){
  const s=document.createElement('i')
  s.className='sparkle';s.style.color=['#ffbd38','#ff7a96','#b888ff','#36d3be'][i%4];s.innerHTML=icon('star',14+i%4*4)
  document.body.append(s)
  const x=a.x+a.width/2,y=a.y+a.height/2
  s.style.left=x+'px';s.style.top=y+'px'
  const dx=b?b.x+b.width/2-x:Math.cos(i*2.4)*innerWidth*.49,dy=b?b.y+b.height/2-y:Math.sin(i*2.4)*innerHeight*.58
  const ani=s.animate([{transform:'scale(.2)'},{transform:`translate(${dx*.48+90*Math.sin(i)}px,${dy*.45-75}px) rotate(180deg)`,offset:.48},{transform:`translate(${dx}px,${dy}px) scale(.55) rotate(340deg)`,opacity:0}],{duration:b?870:1450,delay:25*i,fill:'both'})
  ani.onfinish=()=>s.remove()
 }
}
function makeReady(){
 if(!waiting)return
 waiting=false
 const next=$('[data-act=next]')
 if(next){next.disabled=false;next.classList.add('shine')}
}
async function success(custom,b){

 finished=true;clearGuide();logPoint()
 sound.stop();sound.fx('bloom')
 card.classList.add('won')
 if(b){
  b.classList.add('right')
  b.insertAdjacentHTML('beforeend','<i>'+icon('check',18)+'</i>')
 }
 $$('.instructions button').forEach(el=>el.disabled=true)
 $$('#game button').forEach(el=>el.disabled=true)
 updateProgress(slot,route.length,true)
 burst(b||$('#game'),$$('.bud')[slot])
 $('.controls').innerHTML='<div class="praise">'+kitty()+'<b>'+(attempts||level?'أحسنت، واصلت المحاولة!':'أحسنت!')+'</b></div>'+btn('next',(slot+1===route.length?'النتيجة':'التالي')+icon('next'),'primary','disabled')
 $('#response').innerHTML=q.answer?btn('answer',icon('sound',19)+'<span lang="en" dir="ltr">'+phrase(q.answer)+'</span>','answer'):'<b>وصلت الكلمات الثلاث!</b>'
 if(num===4&&mode!=='review'){
  story.scene(friendsTale.id('sport'),.3)
  $('.portrait').outerHTML=svg(use('world'),'486 83 540 340','portrait')
  animateScene(friendsTale.id('sport'),2500)
 }
 const run=turn;waiting=true
 const key=custom||q.response
 const cheers=['cheer0','','cheer1','','cheer0','','cheer2']
 const voice=attempts||level?'cheer2':cheers[num]
 await sound.speak([key,voice],null,(p,k)=>{if(k===key)highlight(p)})
 if(run===turn&&!$('.answer.playing'))makeReady()
}
function highlight(p){
 const els=$$('.answer [data-word]')
 const active=num===6?[0,.27,.4,.51,.72].filter(t=>p>=t).length-1:Math.floor(p*els.length)
 els.forEach((el,i)=>el.classList.toggle('lit',i===active&&p<1))
}
function next(){
 if(!finished||waiting)return
 if(++slot<route.length)exercise()
 else celebrate()
}
function priority(){
 return last.filter(x=>!x.revisited&&(x.attempts||x.level))
  .sort((a,b)=>b.level-a.level||b.attempts-a.attempts).slice(0,3).map(x=>x.num)
}
function review(){
 const list=priority()
 if(mode!=='play'||!list.length)return
 mode='review';route=list;slot=0;history=[];exercise()
}
function animateScene(index,ms){
 cancelAnimationFrame(frameKey)
 if(reduced.matches)return
 const start=performance.now()
 const tick=t=>{
  const p=Math.min(1,(t-start)/ms)
  story.scene(index,p,true)
  if(card.classList.contains("finale")){$("#ms-cat").setAttribute("transform","translate(220 "+(340-50*Math.sin(Math.PI*Math.max(0,Math.min(1,(p-.16)*5))))+")")}
  if(p<1)frameKey=requestAnimationFrame(tick)
 }
 frameKey=requestAnimationFrame(tick)
}
let memoryLine
function openPanel(title,html,kind){
 if(!dialog.open)preDialog=document.activeElement
 sound.stop();makeReady();cancelAnimationFrame(frameKey);$('#pointer')?.remove()
 dialog.dataset.kind=kind
 dialog.innerHTML=`<header>${btn('close',icon('close'),'round',label('إغلاق'))}<h2 id="dialogTitle">${title}</h2></header>${html}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;sound.mix(false)
}
function closePanel(){
 if(!dialog.open)return
 sound.stop();cancelAnimationFrame(frameKey)
 dialog.close();dialog.replaceChildren();sound.mix(false)
 if(preDialog?.isConnected)preDialog.focus({preventScroll:true})

 if(card.classList.contains('finale'))story.scene(friendsTale.id('together'),1)
 else if(num===4&&finished)story.scene(friendsTale.id('sport'),1)
}
function recall(index=q.memory){
 if(finished)return
 clearGuide();level=Math.max(level,2);snapshot()
 if($('#helpText'))$('#helpText').textContent='حلّها معي'
 memoryLine=index
 const row=friendsTale.rows[index]
 story.scene(index,0)
 openPanel('تذكّر الحكاية',svg(use('world'),'0 0 1080 540','world')+`<div class="memoryText" dir="ltr" lang="en">${phrase(row[2])}</div><p>${row[3]}</p><div class="row">${btn('return','أجرّب الآن'+icon('next'),'primary')}${btn('hearAgain',icon('sound')+'أسمع مجددًا','soft')}</div>`,'memory')
 replay()
}
function replay(){
 sound.speak('mem-'+friendsTale.rows[memoryLine][0],$('[data-act=hearAgain]'),p=>{story.scene(memoryLine,p,p<1);const els=$$('.memoryText span');els.forEach((x,i)=>x.classList.toggle('lit',Math.floor(p*els.length)===i))})
}
let drag=null,blockUntil=0
function stopDrag(){
 drag?.ghost?.remove();drag?.line?.remove();drag=null
 $$('.drop').forEach(e=>e.classList.remove('drop'))
}
card.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.pair,.piece')
 if(!el||el.disabled||finished||e.button!==0||!e.isPrimary)return
 drag={el,x:e.clientX,y:e.clientY,id:e.pointerId}
 el.setPointerCapture(e.pointerId)
})
card.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const {x,y,el}=drag
 if(!drag.active&&Math.hypot(e.clientX-x,e.clientY-y)<8)return
 const pair=el.classList.contains('pair')
 if(!drag.active){
  drag.active=true
  if(pair){
   drag.line=document.createElementNS('http://www.w3.org/2000/svg','svg')
   drag.line.id='cord';document.body.append(drag.line)
  }else{
   drag.ghost=el.cloneNode(true);drag.ghost.id='ghost';document.body.append(drag.ghost)
  }
 }
 const X=e.clientX,Y=e.clientY
 if(pair)drag.line.innerHTML=`<path d="M${x} ${y} L${X} ${Y}" stroke="#ffc037" stroke-width="6" stroke-linecap="round"/>`
 else Object.assign(drag.ghost.style,{left:X+'px',top:Y+'px'})
 drag.over?.classList.remove('drop')
 drag.over=document.elementFromPoint(X,Y)?.closest(pair?'.pair:not(:disabled)':'.slots button,[data-hole],.slots,.pool')
 if(pair&&drag.over?.dataset.side===el.dataset.side)drag.over=null
 drag.over?.classList.add('drop')
})
card.addEventListener('pointercancel',stopDrag)
card.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const {active,el,over}=drag
 stopDrag();if(!active)return
 blockUntil=performance.now()+280
 if(!over)return
 if(el.classList.contains('pair')){
  selectPair(el);pair(over)
 }else if(over.classList.contains('pool')){
  if(el.dataset.act==='undo')moveWord(el)
 }else moveWord(el,Number(over.dataset.hole??over.dataset.piece??picked.length))
})
const actions={
 help:showHelp,hear:()=>readPrompt(),slow:()=>readPrompt(true),choose,pair,pick:b=>moveWord(b),undo:b=>moveWord(b),verify,next,
 answer:async b=>{const run=turn;await sound.speak(q.response,b,highlight);if(run===turn)makeReady()},
 memory:()=>recall(),close:closePanel,return:closePanel,hearAgain:replay,
 continue:()=>leaveQuest(),leave:()=>leaveQuest(),revisit:review
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b||b.disabled||performance.now()<blockUntil&&b.matches('.piece,.pair'))return
 if(card.contains(b)&&(busy||finished&&!['next','answer','continue','revisit'].includes(b.dataset.act)))return
 sound.unlock();actions[b.dataset.act]?.(b)
})
dialog.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
dialog.addEventListener('click',e=>{
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)closePanel()}
})
window.addEventListener('resize',()=>{requestAnimationFrame(lines);$('#pointer')?.remove()})
async function load(){
 const [sprite,map]=await Promise.all([fetch('art/sprites.svg').then(r=>r.text()),fetch('audio/guide-emma.json').then(r=>r.json())])
 sound.load(map)
 document.body.insertAdjacentHTML('afterbegin',sprite)
 story=friendsGarden(document);field()
 setSky(host.dark)
 $('#theme').onclick=()=>setSky(!document.body.classList.contains('night'))
 $('#menu').innerHTML=icon('door',26);$('#menu').onclick=askExit
 restore()
}
document.addEventListener('DOMContentLoaded',()=>{
 if(!host){location.replace('../#lesson/1/1');return}
 load().catch(e=>{
  console.error(e)
  card.innerHTML='تعذّر فتح المغامرة. <a href="../#unit/1/lessons" target="_parent">إلى دروسي</a>'
 })
})
