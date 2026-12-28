// One activity per word. Playback shares the room's cancellation token and audio context.
function practiceSounds({$,btn,speak,mark}){
 const box=$('.phonics'),letters=$('.breakdown'),prompt=$('.coach span'),help=$('.assist');
 const action=$('.soundAction'),mode=$('.soundMode'),stars=$('.soundStars'),whole=$('.whole');
 const memoryKey='moshi.practice.sounds.1.1';
 let memory={};
 try{const saved=JSON.parse(localStorage.getItem(memoryKey));if(saved&&typeof saved==='object')memory=saved}catch{}
 let word,groups,spelling=false,tiles=[],order=[],pos,tries,stage='off',idleTimer,drag;
 // Keep spoken directions local to this visit. A new mode teaches a different skill.
 const explained=new Set(),introduced=new Set();
 const exercise=()=>word+(spelling?':names':':sounds');
 let reminded=false,nextTimer;
 const key=s=>(spelling?'letter':'s_')+s;
 const target=()=>order[pos];
 const guide=(id,text)=>({key:id,element:$('.coach'),onstart(){prompt.textContent=text}});
 const question=()=>spelling?guide('askName','انقر على الحرف الذي سمعت اسمه'):
  target().length>1?guide('askGroup','انقر على الجزء الذي سمعت صوته'):guide('askSound','انقر على الحرف الذي سمعت صوته');
 const repeat=()=>({key:key(target())+(tries?'-slow':'')});
 const full=()=>({key:word,element:whole});
 const combined=()=>({...full(),onstart(){letters.classList.add('joined');prompt.textContent='نجمعها معًا!'}});
 const intro=()=>spelling?guide('introNames','هيّا نسمع أسماء الحروف!'):guide('introSounds','هيّا نسمع أصوات الحروف معًا!');
 function remember(delta){
  const k=key(target());
  memory[k]=Math.max(0,Math.min(5,(Number(memory[k])||0)+delta));
  try{localStorage.setItem(memoryKey,JSON.stringify(memory))}catch{}
 }
 function clearIdle(){
  clearTimeout(idleTimer);action.classList.remove('nudge');
 }
 function idle(){
  clearIdle();
  // Start counting after playback. Replays may postpone a reminder but never earn a second one.
  if(!['intro','ask'].includes(stage)||reminded||tries)return;
  idleTimer=setTimeout(()=>{
   if(document.hidden||box.hidden||reminded||tries)return;
   reminded=true;
   if(stage==='intro')play([guide('start','اضغط على زر «اسمع معي»')],null);
   else if(stage==='ask')play([question(),repeat()],null);
   action.classList.add('nudge');
  },9000);
 }
 function play(items,done=idle){
  clearIdle();drag=null;letters.classList.remove('joined');
  items[0].bank='phonics';
  speak(items,null,()=>{
   letters.classList.remove('joined');
   done?.();
  });
 }
 function clearTiles(){tiles.forEach(t=>t.classList.remove('hit','faint','clue'))}
 function setStage(next){
  stage=box.dataset.phase=next;
  help.hidden=next!=='ask';
  $('.trace').hidden=!['intro','demo'].includes(next);
  stars.hidden=!$('.trace').hidden;
  stars.setAttribute('aria-label','النجوم '+pos+' من '+order.length);
  [...stars.children].forEach((star,i)=>star.classList.toggle('earned',i<pos));
  $('.soundAction span').textContent=({intro:'اسمع معي',demo:'من البداية',ask:'أسمع مرّة أخرى',win:'أحسنت!',done:'ألعب من جديد'})[next];
  $('.soundAction use').setAttribute('href',next==='done'?'#ms-again':next==='ask'?'#ms-ear':'#ms-waves');
  action.disabled=next==='win';
 }
 function prepare(){
  clearTimeout(nextTimer);
  const units=spelling?[...word]:groups;
  order=[...new Set(units)];
  pos=tries=0;drag=null;reminded=false;
  letters.classList.remove('joined');
  prompt.classList.remove('attention');
  $('.soundMode span').textContent=spelling?'أصوات الكلمة':'تهجئة الكلمة';
  $('.soundMode b').textContent=spelling?'↩':'Aa';
  tiles=units.map((s,i)=>{
   const b=btn(s==='i_e'?'i…e':s);
   b.dataset.sound=s;
   b.style.setProperty('--shift',String((units.length-1)/2-i));
   b.onclick=e=>{if(stage==='ask'||!e.detail)choose(s,b)};
   b.onpointerdown=e=>begin(e,i,b);
   b.onpointermove=trace;
   b.onpointerup=e=>end(e,false);
   b.onpointercancel=e=>end(e,true);
   return b;
  });
  letters.replaceChildren(...tiles);
  stars.replaceChildren(...order.map(()=>{const s=document.createElement('i');s.textContent='★';s.setAttribute('aria-hidden','true');return s}));
  setStage('intro');intro().onstart();
 }
 function open(entry){
  word=entry[0];groups=entry[3].split(' ');spelling=false;
  $('.phonicHeading b').textContent=word;
  $('.phonicHeading span').textContent=entry[1];
  prepare();
  const greeting=firstGreeting();
  if(greeting)play([greeting]);else idle();
 }
 function firstGreeting(){
  const item=intro(),show=item.onstart;
  if(introduced.has(item.key))return null;
  item.onstart=()=>{introduced.add(item.key);show()};
  return item;
 }
 function demo(includeIntro=false){
  pos=0;clearTiles();setStage('demo');
  prompt.textContent=spelling?'اسمع اسم كلّ حرف':'اسمع كلّ صوت معي';
  const list=tiles.map(b=>({key:key(b.dataset.sound),element:b}));
  const greeting=includeIntro&&firstGreeting();
  play([...(greeting?[greeting]:[]),full(),...list,combined()],startGame);
 }
 function startGame(){
  pos=0;clearTiles();setStage('demo');
  order=order.map(s=>({s,score:(Number(memory[key(s)])||0)+Math.random()}))
   .sort((a,b)=>b.score-a.score).map(o=>o.s);
  if(explained.has(exercise()))ask();
  else play([guide('go','حان دورك!')],ask);
 }
 function ask(){
  tries=0;reminded=false;clearTiles();setStage('ask');
  const hint=question(),show=hint.onstart,id=exercise();
  prompt.classList.remove('attention');
  if(explained.has(id)){
   show();prompt.classList.add('attention');
   play([repeat()]);return;
  }
  prompt.textContent='استمع جيّدًا';
  hint.onstart=()=>{explained.add(id);show();prompt.classList.add('attention')};
  // Hear the target again after the instruction so the child can keep it in mind.
  play([repeat(),hint,repeat()]);
 }
 function assist(){
  if(stage!=='ask')return;
  if(!tries)remember(1);
  tries++;
  let hint=guide('slow','استمع ببطء، ثمّ جرّب مرّة أخرى');
  if(tries===2){
   const other=tiles.find(b=>b.dataset.sound!==target());
   tiles.forEach(b=>b.classList.toggle('faint',b!==other&&b.dataset.sound!==target()));
   // A repeated letter has more than one valid tile. Avoid telling the child there are only two.
   if(tiles.filter(t=>!t.classList.contains('faint')).length===2)hint=guide('two','اختر واحدًا من الاثنين!');
   else hint=null;
  }
  if(tries===3){
   tiles.forEach(b=>b.classList.toggle('clue',b.dataset.sound===target()));
   hint=guide('gold','المس المربّع الذهبيّ!');
  }
  if(tries>3)hint=null;
  play(hint?[hint,repeat()]:[repeat()]);
 }
 function choose(s,b){
  if(stage==='win'||stage==='off')return;
  if(stage!=='ask'){
   if(stage!=='intro')prepare();
   const tile=tiles.includes(b)?b:tiles.find(t=>t.dataset.sound===s);
   play([{key:key(s),element:tile}]);return;
  }
  if(s!==target()){assist();return}
  if(!tries)remember(-1);
  clearTiles();b.classList.add('hit');pos++;setStage('win');
  const last=pos===order.length;
  prompt.textContent='أحسنت!';
  play([{key:key(s),element:b},...(last?[guide('yes','أحسنت!'),combined()]:[])],()=>{
   if(!last){nextTimer=setTimeout(ask,400);return}
   setStage('done');tiles.forEach(t=>t.classList.add('hit'));
   prompt.textContent='رائع! جمعت كلّ النجوم!';mark();
  });
 }
 // Append crossed tiles to the active queue, even if a fast swipe outruns the recording.
 function append(i){
  const b=tiles[i],item={key:key(b.dataset.sound),element:b};
  if(drag.queue){drag.queue.push(item);return}
  const session=drag;
  session.queue=[item];
  clearIdle();letters.classList.remove('joined');
  item.bank='phonics';
  speak(session.queue,null,()=>{
   session.queue=null;
   if(session.complete){letters.classList.remove('joined');startGame()}
   else if(drag!==session)idle();
  });
 }
 function begin(e,i,b){
  if(!e.isPrimary||e.button!==0||stage==='ask'||stage==='win')return;
  if(stage!=='intro'){clearTiles();pos=0;setStage('intro');intro().onstart()}
  drag={id:e.pointerId,start:i,last:i};
  b.setPointerCapture(e.pointerId);append(i);
 }
 function trace(e){
  if(!drag||drag.id!==e.pointerId||drag.start!==0)return;
  const r=letters.getBoundingClientRect();
  if(e.clientY<r.top-24||e.clientY>r.bottom+24)return;
  while(drag.last+1<tiles.length&&e.clientX>=tiles[drag.last+1].getBoundingClientRect().left)append(++drag.last);
 }
 function end(e,cancelled){
  if(!drag||drag.id!==e.pointerId)return;
  if(!cancelled)trace(e);
  const session=drag;drag=null;
  if(!cancelled&&session.start===0&&session.last===tiles.length-1){
   setStage('demo');session.complete=true;
   if(session.queue)session.queue.push(combined());
   else play([combined()],startGame);
  }else if(!session.queue)idle();
 }
 help.onclick=assist;
 whole.onclick=()=>{
  if(stage==='win')return;
  if(stage==='demo')prepare();
  play([full()]);
 };
 mode.onclick=()=>{spelling=!spelling;prepare();demo(true)};
 action.onclick=()=>{
  if(stage==='ask')play([repeat()]);
  else if(stage==='done')startGame();
  else if(stage!=='win')demo();
 };
 function leave(){clearTimeout(nextTimer);clearIdle();drag=null;stage='off';letters.classList.remove('joined')}
 function suspend(){
  clearIdle();drag=null;
  if(stage==='demo'||stage==='win')prepare();
 }
 function failed(){suspend();prompt.textContent='تعذّر تشغيل الصوت. حاول مرّة أخرى.'}
 return {open,leave,suspend,failed};
}
