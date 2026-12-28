const wordQuestTasks=[
  ['red','المس الشريط الأحمر.','تذكّر لون شريط لينا.','red',['blue','red','green'],'bow'],
  ['tall','مَن الأطول؟','انظر إلى أعلى رأس كلّ طفل.','yousif',['yousif','karim','nadia'],'tallHint'],
  ['long','مَن صاحبة الشَّعر الطويل؟','ابحث عن الشعر الذي يتجاوز الكتفين.','lina',['nadia','lina']],
  ['running','المس الطفل الذي يركض.','راقب حركة القدمين وخطوط السرعة.','karim',['karim','yousif']],
  ['four','أين أربع نجوم؟','عُدّ النجوم واحدةً واحدة.','4',['3','5','4']],
  ['water','بماذا نسقي النبتة؟','ابحث عن القطرة الزرقاء.','water',['flower','water','seed']],
  ['seed','أين البذرة التي زرعناها؟','ابحث عن البذرة الذهبية الصغيرة.','seed',['seed','flower','water']],
  ['friend','مَن صديق كريم المفضّل؟','إنّه يوسف، صاحب الشعر الأسود.','yousif',['lina','nadia','yousif']]
 ];
const wordQuestKey='moshi.words.garden.1';
function wordQuestProgress(){
 let saved;
 try{saved=JSON.parse(localStorage.getItem(wordQuestKey))}catch{}
 const done=new Set(Array.isArray(saved?.done)?saved.done:[]);
 return {done,weak:Array.isArray(saved?.weak)?saved.weak:[],full:wordQuestTasks.every(([w])=>done.has(w))};
}
// Word practice stays optional and independent of lesson scores.
function createWordQuest({desk,root,gardenArt,speak,hush,inviteNext,progressFor,host,signal,exercises,ctx,phonics}){
 const {rows,deck,key,id}=friendsTale;
 const cards=[...deck,['four','أربعة',id('flower')]];
 const tasks=wordQuestTasks.map(([word,question,hint,answer,choices,coach])=>({word,question,hint,answer,choices,coach,card:cards.find(c=>c[0]===word)}));
 const labels={red:'أحمر',blue:'أزرق',green:'أخضر',karim:'كريم',yousif:'يوسف',lina:'لينا',nadia:'نادية',seed:'بذرة',water:'ماء',flower:'زهرة'};
 const num=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 const symbol=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ms-'+k+'"/></svg>';
 const box=document.createElement('section');
 box.className='quest';box.setAttribute('aria-label','رحلة الكلمات');desk.append(box);
 const q=s=>box.querySelector(s);
 const chest='<svg viewBox="0 0 48 40" width="34" height="30" aria-hidden="true"><g stroke="#692c25" stroke-width="2.2" stroke-linejoin="round"><path fill="#de753c" d="M4 15h40v18q0 4-4 4H8q-4 0-4-4Z"/><path fill="#ffb84c" d="M2 18V12Q2 3 11 3H37Q46 3 46 12V18Z"/><path fill="#ffe396" d="M9 3h5v34H9Zm25 0h5v34h-5Z"/><rect x="18" y="13" width="12" height="12" rx="3" fill="#fff0a7"/><circle cx="24" cy="19" r="1.5"/></g></svg>';
 box.innerHTML='<div class="wHead"><div class="wTrail" aria-live="polite"></div><button class="wChest"></button></div>'+
 '<div class="wPaper"><div class="wPlay"><div class="wScene"><svg class="vista" viewBox="0 0 1080 490" role="img"><use href="#ms-world"/></svg><div class="wMagic"></div></div>'+
 '<div class="wLesson"><div class="wTop"><button class="wSay" dir="ltr" lang="en"></button><button class="wSlow">'+symbol('slow')+'ببطء</button></div>'+
 '<span class="wGloss"></span><div class="wBody"></div></div></div>'+
 '<div class="wEnd" hidden></div><div class="wCollection" hidden></div>'+
 '<div class="wStatus" role="status"></div><div class="wNav"><button class="wPrev">'+symbol('back')+'السابق</button><div class="wSteps"></div><button class="wNext"></button></div></div>';
 const saved=wordQuestProgress();
 let list=tasks,index=0,mode='learn',review=false,drawer=false,selected=0,idle,helped=false,attempts=0,impacts,turn=0;
 const difficult=new Set(tasks.filter(t=>saved.weak.includes(t.word)));
 const completed=new Set(tasks.filter(t=>saved.done.has(t.word)));
 const pickups=new Set();
 function save(){
  try{localStorage.setItem(wordQuestKey,JSON.stringify({weak:[...difficult].map(t=>t.word),done:[...completed].map(t=>t.word)}))}catch{}
 }
 const task=()=>list[index];
 const card=()=>drawer?cards[selected]:task().card;
 const button=(cls,html,fn)=>{
  const b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;return b
 };
 function clear(){
  turn++;clearTimeout(idle);hush();
  for(const s of pickups){s.onended=null;s.stop();s.disconnect()}
  pickups.clear();gardenArt.hairBow.style.filter='';
  q('.wStatus').textContent='';
 }
 function replay(slow=false){
  const [w,,line]=card();
  const b=q(slow?'.wSlow':'.wSay');
  q('.wStatus').textContent='';
  speak([{key:w}],b,()=>gardenArt.scene(line,.9),slow,0,(_,p)=>gardenArt.scene(line,p));
 }
 function sentence(afterReading){
  const line=card()[2],words=q('.wQuote').children;
  speak([{key:'line'+line}],q('.wLine'),()=>{
   gardenArt.scene(line,.9);for(const w of words)w.classList.remove('playing');
   afterReading?.()
  },false,0,(_,p,n)=>{
   gardenArt.scene(line,p,true);
   for(let i=0;i<words.length;i++)words[i].classList.toggle('playing',n===i);
  });
 }
 function phrase(){
  const [w,,line]=card(),row=rows[line],tokens=row[2].split(' '),match=w.split(' ');
  const start=tokens.findIndex((_,i)=>match.every((m,j)=>key(tokens[i+j]||'')===m));
  const parts=tokens.map((s,i)=>'<span class="'+(i>=start&&i<start+match.length?'wTarget':'')+'">'+s+'</span>').join(' ');
  return button('wLine','<span dir="ltr" lang="en" class="wQuote">'+parts+'</span><span>'+row[3]+'</span>'+icon('sound'),()=>sentence())
 }
 function top(){
  const [w,g,line]=card();
  gardenArt.scene(line,.9);
  q('.vista').setAttribute('aria-label',rows[line][3]);
  q('.wMagic').innerHTML=w==='four'?'<span>★</span>'.repeat(4):'';
  q('.wScene').dataset.item=w;
  if(w==='red')gardenArt.hairBow.style.filter='drop-shadow(0 0 10px #fff568)';
  q('.wSay').innerHTML=w+icon('sound');
  q('.wSay').onclick=()=>replay();q('.wSlow').onclick=()=>replay(true);
  q('.wGloss').textContent=g;
  q('.wGloss').hidden=!drawer&&mode!=='learn';
 }
 function prompt(){
  const {coach,word}=task();
  speak([{key:coach||word,bank:coach?'coach':'quest'}],q('.wQuestion'))
 }
 function help(){
  clearTimeout(idle);
  q('.wTip').textContent=task().hint;
  if(helped||attempts>=2)q('[data-option="'+task().answer+'"]').classList.add('wGuide');
  helped=true;replay(true);
 }
 function answer(k,b){
  if(mode!=='ask')return;
  const t=task();
  if(k!==t.answer){
   difficult.add(t);save();attempts++;b.classList.add('wTried');help();return
  }
  if(!attempts)difficult.delete(t);
  completed.add(t);progressFor(1,completed.size===tasks.length);save();mode='won';draw();
  speak([{bank:'coach',key:index%2?'bravo':'yes'}],null,()=>sentence(()=>inviteNext(q('.wNext'))))
 }
 function reveal(){
  const {question,choices}=task(),body=q('.wBody');
  body.append(button('wQuestion',icon('sound')+question,prompt));
  const group=document.createElement('div');group.className='wChoices';body.append(group);
  const middle=Math.floor(choices.length/2),ticket=turn;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  choices.forEach((k,i)=>{
   const b=button('wPick','',()=>answer(k,b)),order=i===middle?0:i+1-(i>middle?1:0);
   b.dataset.option=k;b.setAttribute('aria-label',labels[k]||num(k)+' نجوم');
   paintGardenChoice(root,gardenArt,task().word,k,b);group.append(b);
   const delay=order*170;
   b.style.setProperty('--wait',delay+'ms');
   if(!reduced)impacts?.then(buffer=>{
    if(!buffer||ticket!==turn||document.hidden||ctx.state!=='running')return;
    const s=ctx.createBufferSource(),volume=ctx.createGain();s.buffer=buffer;s.playbackRate.value=.92+order*.11;
    volume.gain.value=.42;s.connect(volume);volume.connect(ctx.destination);
    pickups.add(s);s.onended=()=>{pickups.delete(s);s.disconnect();volume.disconnect()};
    s.start(ctx.currentTime+(delay+360)/1000,0,.32)
   });
  });
  body.insertAdjacentHTML('beforeend','<div class="wHelp"><button class="wHint">'+symbol('bulb')+'تلميح</button><span class="wTip" role="status"></span></div>');
  q('.wHint').onclick=help;
  prompt();
  if(helped)q('.wTip').textContent=task().hint;
  else idle=setTimeout(()=>{if(ticket===turn&&!document.hidden)help()},9000);
 }
 function progress(){
  const station=index<3?0:index<5?1:2;
  const label=mode==='end'?'رحلتي':review?'نراجع معًا':['نكتشف','نتحرّك','نزرع'][station];
  const pos=mode==='end'?completed.size:Math.min(index+1,list.length);
  q('.wTrail').innerHTML=drawer?'كلماتي · '+num(cards.length):'<strong>'+label+'</strong><span>'+num(pos)+' من '+num(mode==='end'?tasks.length:list.length)+'</span>';
  q('.wChest').innerHTML=drawer?symbol('back')+'رحلتي':chest+'صندوق الكلمات';
  q('.wSteps').innerHTML=list.map((t,i)=>'<span class="'+(completed.has(t)?'wDone ':'')+(i===index?'wHere':'')+'"></span>').join('');
  q('.wPrev').disabled=!index;q('.wNext').innerHTML=(index===list.length-1?'النهاية':'التالي')+symbol('go')
 }
 function collect(){
  const [w,,,parts]=card(),body=q('.wBody'),panel=q('.wCollection');
  body.append(phrase());
  if(parts)body.append(button('wPhonics',symbol('letters')+'أصوات الكلمة',()=>phonics(selected)));
  panel.replaceChildren(...cards.map(([word,ar],i)=>{
   const b=button('wTile','<bdi lang="en" dir="ltr">'+word+'</bdi><small>'+ar+'</small>',()=>{
    clear();selected=i;top();body.replaceChildren();collect();replay();host.scrollTop=0
   });
   b.setAttribute('aria-pressed',w===word);
   const art={mum:'👩',dad:'👨',grade:'📚',colour:'🎨',favourite:'💛'}[word];
   if(art)b.insertAdjacentHTML('afterbegin','<span aria-hidden="true">'+art+'</span>');
   else b.prepend(gardenArt.extract(word));
   return b
  }));
 }
 function finish(){
  const end=q('.wEnd');
  end.innerHTML='<img src="assets/moshi.svg" alt=""><h3>'+(completed.size===tasks.length?'أحسنت! اكتملت حديقة الكلمات.':'أحسنت! نكمل معًا متى شئت.')+'</h3>';
  const again=items=>{list=items;review=list!==tasks;go(0)};
  if(difficult.size)end.append(button('wPrimary',icon('ear')+'أراجع كلماتي ('+num(difficult.size)+')',()=>again([...difficult])));
  const left=tasks.filter(t=>!completed.has(t));
  end.append(button('wAgain',(left.length?icon('play')+'أكمل رحلتي':symbol('again')+'أبدأ من جديد'),()=>again(left.length?left:tasks)),button('wAgain wStart',icon('star')+'يلا نتمرّن',exercises))
 }
 function draw(){
  clear();progress();
  const end=!drawer&&mode==='end';
  q('.wPlay').hidden=end;q('.wNav').hidden=drawer||end;q('.wEnd').hidden=!end;q('.wCollection').hidden=!drawer;
  const body=q('.wBody');body.replaceChildren();
  if(end){finish();return}
  top();
  if(drawer){collect();return}
  if(mode==='ask'){reveal();return}
  if(mode==='won'){
   body.innerHTML='<div class="wBravo" role="status">'+icon('star')+'أحسنت!</div>';body.append(phrase());return
  }
  body.append(button('wPrimary',icon('game')+'جرّب معي',()=>{mode='ask';draw()}));
  replay()
 }
 function go(i){
  index=i;mode=i===list.length?'end':'learn';helped=false;attempts=0;host.scrollTop=0;draw();
 }
 q('.wNext').onclick=()=>go(index+1);q('.wPrev').onclick=()=>go(index-1);
 q('.wChest').onclick=()=>{
  drawer=!drawer;host.scrollTop=0;
  if(drawer&&task())selected=cards.indexOf(task().card);
  draw();if(drawer)replay()
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!box.hidden)clear()},{signal});
 return {
  show(){
   box.hidden=false;
   if(ctx&&!impacts)impacts=fetch('tales/audio/impacts.wav',{signal}).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).catch(()=>null);
   draw()
  },
  hide(){if(!box.hidden){clear();box.hidden=true}},
  failed(){q('.wStatus').textContent='تعذّر تشغيل الصوت. اضغط للاستماع من جديد.'}
 }
}

// The picture album uses the same ribbons and articulated pupils as word practice.
function paintGardenChoice(root,gardenArt,w,k,b){
  if(w==='red'){
   const colors={blue:['#3287fc','#174c9a'],red:['#fa3348','#9e1b44'],green:['#25cb7d','#076854']};
   const bow=root.querySelector('#ms-bow').cloneNode(true);
   bow.removeAttribute('id');bow.setAttribute('fill',colors[k][0]);bow.setAttribute('stroke',colors[k][1]);
   bow.querySelector('circle').setAttribute('fill','#fff');
   b.innerHTML='<svg viewBox="-54 -35 108 92"></svg>';b.firstElementChild.append(bow)
  }else if(w==='four'){
   b.innerHTML='<div class="wStars">'+('<span>★</span>'.repeat(Number(k)))+'</div>';
  }else if(gardenArt.actors[k]){
   const scale=w==='tall'?({yousif:1,karim:.76,nadia:.65})[k]:.96;
   b.innerHTML='<svg viewBox="-118 -104 236 300"><ellipse cy="177" rx="76" ry="12" fill="#217e7950"/></svg>';
   const child=root.querySelector('#ms-person-'+k).cloneNode(true);
   child.removeAttribute('id');child.setAttribute('transform','translate(0 '+(177*(1-scale))+') scale('+scale+')');
   if(w==='running'){
    b.classList.add(k==='karim'?'wRun':'wWalk');
    if(k==='karim')b.firstElementChild.innerHTML+='<path d="M-112 15h48m-36 26h28m-40 23h46" stroke="#1373ac" stroke-width="9" stroke-linecap="round"/>';
    for(const part of ['leg','arm'])child.querySelectorAll('.'+part).forEach((a,i)=>a.classList.add((i===0)===(part==='leg')?'wSwing':'wOpposite'));
   }
   b.firstElementChild.append(child);
  }else b.append(gardenArt.extract(k));
 }
