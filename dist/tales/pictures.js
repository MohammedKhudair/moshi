// Nine listening prompts. Keep the album separate from scored lesson progress.
function createPictureQuest({desk,root,gardenArt,speak,hush,inviteNext,progressFor,host,signal,exercises,ctx}){
 const {deck,games}=friendsTale;
 const rounds=[
  ['seed',['water','seed'],'أين البذرة التي زرعناها؟','quest'],
  ['long',['lina','nadia'],'مَن صاحبة الشَّعر الطويل؟','quest','long','lina'],
  ['nine',['eight','nine'],'أيّ رقم يأتي بعد ثمانية؟'],
  ['school',['school','playground','classroom'],'ابحث عن المبنى ذي السقف الأحمر.'],
  ['playground',['classroom','school','playground'],'أين نلعب في الاستراحة؟'],
  ['classroom',['playground','classroom','school'],'أين نرى السبّورة؟'],
  ['red',['green','blue','red'],'ابحث عن الشريط الأحمر.','coach','bow'],
  ['sister',['nadia','lina','karim'],'تذكّر لينا، صاحبة الشَّعر الطويل.'],
  ['running',['karim','yousif'],'المس الطفل الذي يركض.','quest','running','karim']
 ].map(([word,options,hint,bank='pictures',cue=word,target],i)=>({
  word,options,hint,bank,cue,answer:target||games.find(g=>g[0]===word)?.[3]||word,
  meaning:deck.find(c=>c[0]===word)[1],stage:Math.floor(i/3)
 }));
 const labels={water:'قطرة ماء',seed:'بذرة',lina:'لينا',nadia:'نادية',karim:'كريم',yousif:'يوسف',eight:'ثمانية',nine:'تسعة',
  school:'مدرسة',classroom:'غرفة الصفّ',playground:'ساحة اللعب',red:'شريط أحمر',blue:'شريط أزرق',green:'شريط أخضر'};
 const arabic=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 const symbol=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ms-'+k+'"/></svg>';
 const box=document.createElement('section');
 box.className='photoQuest';box.setAttribute('aria-label','اكتشف مع موشي');desk.append(box);
 box.innerHTML='<div class="pqHead"><b></b><div class="pqTrail" aria-hidden="true"></div><span></span></div>'+
  '<div class="pqPaper"><div class="pqPlay">'+
  '<div class="pqSpeech"><img src="assets/moshi.svg" alt="موشي"><span role="status"></span></div>'+
  '<div class="pqBoard"></div><div class="pqControls"><button class="pqHear">'+icon('sound')+'اسمع مجدّدًا</button>'+
  '<button class="pqHelp">'+symbol('bulb')+'تلميح</button><button class="pqSlow">'+symbol('slow')+'ببطء</button></div>'+
  '<div class="pqNav"><button class="pqBack">'+symbol('back')+'السابق</button><div class="pqStrip" aria-hidden="true"></div>'+
  '<button class="pqNext"><span></span>'+symbol('go')+'</button></div></div>'+
  '<div class="pqAlbum" hidden></div><div class="pqError" role="alert"></div></div>';
 const q=s=>box.querySelector(s),board=q('.pqBoard'),message=q('.pqSpeech span');
 const earned=new Set(),review=new Set(),effects=new Set();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let route=rounds,at=0,started=false,won=false,attempts=0,hinted=false,idle,epoch=0,impacts;
 const current=()=>route[at];
 const intro='اسمع الكلمة، ثم المس الصورة المناسبة!';
 const directions=t=>t.word==='sister'?'مَن أخت يوسف؟':t.word==='red'?'المس الشريط المناسب.':t.word==='running'?'راقب الحركة، ثم اختر.':'المس الصورة المناسبة.';
 const sky='<rect width="300" height="250" fill="#a4e6ff"/><circle cx="60" cy="46" r="25" fill="#ffed92"/><use href="#ms-cloud" transform="translate(217 60) scale(.56)"/>'+
  '<path d="M0 153Q90 78 210 150L300 103V250H0" fill="#54bea3"/><path d="M0 168Q140 142 300 169V250H0" fill="#93db69"/>';
 const places={
  school:sky+'<path d="M120 175L80 250H248L180 175" fill="#ffe3a4"/><use href="#ms-school" transform="translate(150 117) scale(.76)"/>',
  playground:sky+'<ellipse cx="150" cy="202" rx="126" ry="26" fill="#ffe1a6"/><use href="#ms-playground" transform="translate(150 119) scale(1.23)"/>',
  classroom:'<rect width="300" height="250" fill="#ffe4a6"/><path d="M0 172H300V250H0" fill="#e89860"/><use href="#ms-classroom" transform="translate(150 87) scale(.87)"/>'+
   '<path d="M37 201v49m76-49v49m74-49v49m76-49v49" stroke="#713940" stroke-width="11"/><path d="M24 184h102l12 29H12ZM174 184h102l12 29H162Z" stroke-linejoin="round" stroke="#9d4a31" stroke-width="6" fill="#ffbd63"/>'
 };
 function art(t,k,node){
  if(places[k]){
   node.innerHTML='<svg viewBox="0 0 300 250" aria-hidden="true">'+places[k]+'</svg>';
  }else if(['seed','water','nine','eight'].includes(k)){
   const svg=gardenArt.extract(k);
   svg.setAttribute('viewBox','-90 -75 180 150');node.append(svg);
  }else paintGardenChoice(root,gardenArt,t.word,k,node);
 }
 // Reuse the school's layers without duplicating scene IDs or its text labels.
 function landscape(){
  const frame=document.createElementNS('http://www.w3.org/2000/svg','svg');
  frame.setAttribute('viewBox','0 0 1080 540');frame.setAttribute('aria-hidden','true');
  for(const layer of root.querySelector('#ms-garden').children){
   if(layer.id==='ms-tree')break;
   if(layer.localName==='defs')continue;
   const clone=layer.cloneNode(true);clone.removeAttribute('id');frame.append(clone)
  }
  board.append(frame)
 }
 function cancel(){
  epoch++;clearTimeout(idle);hush();
  for(const sound of effects){sound.onended=null;sound.stop();sound.disconnect()}
  effects.clear();q('.pqError').textContent=''
 }
 function impact(order,scene){
  const ticket=epoch;
  impacts?.then(buffer=>{
   if(!buffer||ticket!==epoch||ctx.state!=='running'||document.hidden)return;
   const sound=ctx.createBufferSource(),gain=ctx.createGain();
   sound.buffer=buffer;sound.playbackRate.value=.92+order*.12;
   gain.gain.value=.45;sound.connect(gain);gain.connect(ctx.destination);
   effects.add(sound);sound.onended=()=>{effects.delete(sound);sound.disconnect();gain.disconnect()};
   sound.start(ctx.currentTime+(scene||reduced?.06:.4)+order*.19,scene?.4:0,.33)
  })
 }
 function voice(key,bank,done,btn,slow=false){
  q('.pqError').textContent='';
  speak([{key,bank}],btn,done,slow)
 }
 function later(fn){
  const ticket=epoch;
  clearTimeout(idle);
  idle=setTimeout(()=>{if(ticket===epoch&&!won&&!box.hidden&&!document.hidden)fn()},7000)
 }
 function highlight(){
  board.querySelector('[data-pic="'+current().answer+'"]')?.classList.add('pqGlow')
 }
 function listen(slow=false,remind=false){
  clearTimeout(idle);
  voice(current().word,'study',remind?()=>later(()=>listen(true)):null,q(slow?'.pqSlow':'.pqHear'),slow)
 }
 function hint(){
  const t=current();
  clearTimeout(idle);message.textContent=t.hint;
  if(hinted){highlight();listen(true);return}
  hinted=true;review.add(t);
  voice(t.cue,t.bank,()=>later(highlight),q('.pqHelp'))
 }
 function choose(k,btn){
  if(won)return;
  const t=current();
  if(k!==t.answer){
   clearTimeout(idle);review.add(t);attempts++;
   btn.classList.add('pqTry');
   if(hinted||attempts>2){highlight();listen(true)}
   else if(attempts===2)hint();
   else{
    message.textContent='جرّب مرّة ثانية.';
    voice('again','pictures',()=>listen(true,true))
   }
   return
  }
  const rect=btn.getBoundingClientRect();
  cancel();won=true;
  if(!attempts&&!hinted)review.delete(t);
  earned.add(t);progressFor(3,earned.size===rounds.length);
  message.textContent='أحسنت!';
  board.className='pqBoard pqWon';
  board.innerHTML='<div class="pqPrize"><div class="pqPortrait"></div><div><b lang="en" dir="ltr">'+t.word+'</b><span>'+t.meaning+'</span></div></div>';
  const portrait=q('.pqPortrait');art(t,k,portrait);
  controls();track();
  if(!reduced&&rect.width&&portrait.animate){
   const pos=portrait.getBoundingClientRect(),dest=q('.pqCurrent').getBoundingClientRect();
   const from=r=>'translate('+(r.left+r.width/2-pos.left-pos.width/2)+'px,'+(r.top+r.height/2-pos.top-pos.height/2)+'px) scale('+(r.width/pos.width)+')';
   portrait.animate([{transform:from(rect)},{transform:'none'}],{duration:430,easing:'ease-out'});
   const copy=portrait.cloneNode(true);copy.classList.add('pqFly');copy.setAttribute('aria-hidden','true');portrait.after(copy);
   const fly=copy.animate([{opacity:1,transform:'none'},{opacity:.9,transform:from(dest)}],{delay:600,duration:600,easing:'ease-in-out'});
   fly.onfinish=()=>copy.remove()
  }
  voice(at%2?'bravo':'yes','coach',()=>{
   voice(t.word,'study',()=>inviteNext(q('.pqNext')),q('.pqHear'))
  })
 }
 function track(){
  const t=current();
  const name=route!==rounds?'نراجع معًا':['نكتشف','نبحث','نلعب'][t.stage];
  q('.pqHead b').textContent=name;
  q('.pqHead span').textContent=arabic(at+1)+' من '+arabic(route.length);
  q('.pqTrail').innerHTML=[0,1,2].map(i=>'<i class="'+(i<=t.stage?'lit':'')+'"></i>').join('');
  q('.pqTrail').hidden=route!==rounds;
  q('.pqStrip').replaceChildren(...route.map((item,i)=>{
   const sticker=document.createElement('span');
   if(i===at)sticker.className='pqCurrent';
   if(earned.has(item))art(item,item.answer,sticker);
   else sticker.textContent=arabic(i+1);
   return sticker
  }));
  q('.pqBack').disabled=!at;
  q('.pqNext span').textContent=at+1===route.length?'ألبومي':'التالي'
 }
 function controls(){
  q('.pqHelp').hidden=won;q('.pqSlow').hidden=!won;
  q('.pqHear').classList.toggle('pqActive',won)
 }
 function play(){
  cancel();host.scrollTop=0;
  const t=current();
  q('.pqPlay').hidden=!t;q('.pqAlbum').hidden=!!t;
  if(!t){album();return}
  attempts=0;hinted=false;won=false;track();controls();
  const scene=t.stage===2;
  message.textContent=started?directions(t):intro;
  board.replaceChildren();board.className='pqBoard'+(scene?' pqGarden':'');
  board.dataset.kind=t.word;
  if(scene)landscape();
  const middle=Math.floor(t.options.length/2);
  t.options.forEach((k,i)=>{
   const btn=document.createElement('button'),order=i===middle?0:i+(i<middle?1:0);
   btn.className='pqOption';btn.dataset.pic=k;btn.setAttribute('aria-label',labels[k]);
   btn.style.setProperty('--delay',order*190+'ms');
   art(t,k,btn);board.append(btn);btn.onclick=()=>choose(k,btn);impact(order,scene)
  });
  const begin=()=>listen(false,true);
  if(!started){started=true;voice('intro','pictures',begin)}
  else if(t.word==='sister')voice('who','pictures',begin);
  else begin()
 }
 function album(){
  const panel=q('.pqAlbum'),all=earned.size===rounds.length;
  q('.pqHead b').textContent='ألبوم الحديقة';
  q('.pqHead span').textContent=arabic(earned.size)+' من ٩';
  q('.pqTrail').hidden=true;
  panel.innerHTML='<div class="pqSpeech"><img src="assets/moshi.svg" alt="موشي"><span role="status">'+
   (all?'جمعتَ صور حديقة الأصدقاء!':earned.size?'المس صورة لتسمع كلمتها.':'هيا نجمع صور الحديقة!')+
   '</span></div><div class="pqGrid"></div><div class="pqActions"></div>';
  const grid=q('.pqGrid'),actions=q('.pqActions');
  rounds.forEach((t,i)=>{
   const b=document.createElement('button');grid.append(b);
   if(!earned.has(t)){
    b.disabled=true;b.textContent=arabic(i+1);return
   }
   b.innerHTML='<span></span><bdi dir="ltr" lang="en">'+t.word+'</bdi>';
   art(t,t.answer,b.firstElementChild);
   b.onclick=()=>{q('.pqAlbum .pqSpeech span').textContent=t.meaning;voice(t.word,'study',null,b)}
  });
  function action(text,fn,cls){
   const b=document.createElement('button');b.className=cls;b.textContent=text;b.onclick=fn;actions.append(b)
  }
  const reset=list=>{route=list;at=0;play()};
  if(review.size)action('نراجعها معًا',()=>reset([...review]),'pqReview');
  action(all?'ألعب مجدّدًا':'أكمل ألبومي',()=>reset(all?rounds:rounds.filter(t=>!earned.has(t))),'pqAgain');
  action('يلا نتمرّن',exercises,'pqStart');
  if(all)voice('album','pictures')
 }
 q('.pqHear').onclick=()=>listen();q('.pqSlow').onclick=()=>listen(true);
 q('.pqHelp').onclick=hint;
 q('.pqBack').onclick=()=>{if(at){at--;play()}};
 q('.pqNext').onclick=()=>{at++;play()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!box.hidden)cancel()},{signal});
 return {
  show(){
   box.hidden=false;
   if(ctx&&!impacts)impacts=fetch('tales/audio/impacts.wav',{signal}).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).catch(()=>null);
   play()
  },
  hide(){if(!box.hidden){cancel();box.hidden=true}},
  failed(){q('.pqError').textContent='تعذّر تشغيل الصوت. المس زرّ الاستماع مرّة أخرى.'}
 }
}
