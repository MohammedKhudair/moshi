// A full-viewport lesson is also available on devices without native fullscreen.
const screenRoot=document.documentElement;
function isFullscreen(){
  return Boolean(document.fullscreenElement||document.webkitFullscreenElement);
}
function screenButton(){
  if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled)return '';
  const label=isFullscreen()?'تصغير الشاشة':'ملء الشاشة';
  const shape=isFullscreen()?'M8 3v5H3m13-5v5h5M8 21v-5H3m13 5v-5h5':'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5';
  return act('screen','<svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24"><path d="'+shape+'" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>','iconBtn','title="'+label+'" aria-label="'+label+'"');
}
function updateScreenButton(){
  const slot=$('screenSlot');
  if(slot)slot.innerHTML=screenButton();
}
async function enterFullscreen(automatic){
  if(isFullscreen()||(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled))return;
  const request=screenRoot.requestFullscreen||screenRoot.webkitRequestFullscreen;
  if(!request)return;
  try{
    await request.call(screenRoot);
    if(!document.body.classList.contains('lessonMode'))leaveFullscreen();
  }catch{
    if(!automatic)notice('يعرض موشي النشاط بكامل المساحة المتاحة في المتصفّح.');
  }
}
async function leaveFullscreen(){
  if(!isFullscreen())return;
  const exit=document.exitFullscreen||document.webkitExitFullscreen;
  try{await exit.call(document)}catch{updateScreenButton()}
}
document.addEventListener('fullscreenchange',updateScreenButton);
document.addEventListener('webkitfullscreenchange',updateScreenButton);
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#lesson/"], a[href^="#games/"], a[href^="#learn/"], a[href^="#tests/"]');
  if(link?.getAttribute('href')==='#tests/choose')return;
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  history.pushState(null,'',link.getAttribute('href'));
  route();
  if(document.body.classList.contains('lessonMode')&&!link.getAttribute('href').startsWith('#tests/'))enterFullscreen(true);
});
function focusTools(showMusic=true){
  return '<span class="focusTools">'+(showMusic?lessonMusic.button():'')+
    '<span id="screenSlot">'+screenButton()+'</span></span>';
}
function projectOptions(){
  const selectedRules=data.poster||[];
  return schoolRules.map(([e,a,pic],index)=>{
    const chosen=selectedRules.includes(index);
    return act('rule/'+index,img(picName(pic))+'<span>'+en(e)+'<small>'+a+'</small></span>'+icon('check',19),'rule','aria-pressed="'+chosen+'"');
  }).join('');
}
const papers=['بنفسجي','أخضر','أزرق','وردي'];
const stamps=[
 ['نجمة','<path d="m20 3 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="#ffdc4c" stroke="#eb9219"/>'],
 ['قلب','<path d="M20 34C-13 14 13-3 20 11 27-3 53 14 20 34Z" fill="#ff7796" stroke="#db386a"/>'],
 ['زهرة','<path d="M13 12a7 7 0 1 1 14 0 7 7 0 1 1 6 13 7 7 0 1 1-13 6 7 7 0 1 1-13-6 7 7 0 1 1 6-13Z" fill="#bc99ff" stroke="#7044c6"/><circle cx="20" cy="20" r="6" fill="#ffde54"/>']
];
const sticker=i=>'<svg viewBox="0 0 40 40" aria-hidden="true" stroke-width="2.5" stroke-linejoin="round">'+stamps[i][1]+'</svg>';
function designTools(){
  const palette=(action,items,selected,contents)=>items.map((name,i)=>
    act(action+'/'+i,contents(i),'paintChoice','aria-label="'+name+'" title="'+name+'" aria-pressed="'+(i===selected)+'"')).join('');
  return '<div class="designTools">'+
    '<div role="group" aria-label="لون الملصق"><b>اللون</b>'+
      palette('themePoster',papers,data.paper,i=>'<i class="paper'+i+'">'+icon('check',18)+'</i>')+'</div>'+
    '<div role="group" aria-label="زينة الملصق"><b>الزينة</b>'+
      palette('stampPoster',stamps.map(s=>s[0]),data.stamp,sticker)+'</div></div>';
}
function setPosterStyle(key,i){
  const set=key==='paper'?papers:stamps;
  if(!set[i])return;
  data[key]=i;
  const cmd=key==='paper'?'themePoster':'stampPoster';
  app.querySelectorAll('[data-do^="'+cmd+'/"]').forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
  $('proof').innerHTML=posterMarkup();
  persist();
}
function studioPage(phase,content,buttons){
  const studio=finales[unitNo];
  app.innerHTML='<section class="activity studio"><div class="activityHead">'+
    '<a class="iconBtn" href="'+unitLink(unitNo)+'" aria-label="خروج">'+icon('close')+'</a>'+
    '<b><span aria-hidden="true">'+studio.symbol+'</span> '+studio.name+'</b>'+meter(phase,studio.phases)+
    '<b dir="ltr">'+phase+' / '+studio.phases+'</b>'+focusTools(phase<studio.phases)+'</div>'+
    '<div class="board"><div id="studyContent">'+content+'</div>'+
    '<div class="actions" id="lessonActions">'+buttons+'</div></div></section>';
  window.scrollTo(0,0);
}
function openStudio(){
  data.poster=[...new Set(Array.isArray(data.poster)?data.poster:[])].filter(i=>Number.isInteger(i)&&schoolRules[i]).slice(0,5);
  if(!Number.isInteger(data.paper)||!papers[data.paper])data.paper=0;
  if(!Number.isInteger(data.stamp)||!stamps[data.stamp])data.stamp=0;
  const full=data.poster.length===5;
  studioPage(3,'<div class="project"><h2>اختر خمس قواعد لملصقك <span id="ruleCount" role="status">'+data.poster.length+' من 5</span></h2>'+
    '<div class="workbench"><div class="ruleGrid" id="ruleGrid">'+projectOptions()+'</div>'+
    '<div class="drawingTable">'+designTools()+'<div id="proof">'+posterMarkup()+'</div></div></div></div>',
    act('prev','السابق','plain')+activityHelp.button(full)+
    act('makePoster','اعرض ملصقي','primary','id="makePoster"'+(full?'':' disabled')));
}
function chooseRule(index,button){
  const selectedRules=data.poster||[];
  const checked=selectedRules.includes(index);
  if(!checked&&selectedRules.length===5){
    notice('ألغِ اختيار إحدى القواعد لتستبدلها.');
    return;
  }
  data.poster=checked?selectedRules.filter(i=>i!==index):[...selectedRules,index];
  if(!checked)speak(schoolRules[index][0],null,false,false);
  else stop();
  button.setAttribute('aria-pressed',String(!checked));
  $('ruleCount').textContent=data.poster.length+' من 5';
  $('proof').innerHTML=posterMarkup();
  $('makePoster').disabled=data.poster.length!==5;
  activityHelp.enabled(data.poster.length<5);
  persist();
}
function posterMarkup(){
  const rows=data.poster.map(i=>{
    const [e,a,pic]=schoolRules[i];
    return '<li>'+img(picName(pic))+'<span>'+en(e)+'<small>'+a+'</small></span></li>';
  });
  while(rows.length<5)rows.push('<li class="emptyRule" aria-hidden="true">'+(rows.length+1)+'</li>');
  const seal=sticker(data.stamp);
  return '<article class="schoolPoster paper'+data.paper+'"><h2>'+seal+en('Our school rules')+seal+'</h2><ol>'+rows.join('')+'</ol></article>';
}
function showPoster(){
  if(data.poster?.length!==5)return;
  lessonMusic.stop();
  studioPage(4,bubbles()+'<div id="exhibit"><h2>'+img('moshi')+'أحسنت! ملصقك على جدار المدرسة</h2>'+
    '<div class="schoolWall">'+posterMarkup()+'</div></div>',
    act('editPoster','تعديل','plain')+act('print','طباعة','soft')+act('next','ابدأ التمارين','primary'));
  celebrate();
}
function bubbles(){
  const colors=['#25ccff','#f575ad','#7c66ff','#21dbac','#ffc928'];
  return '<div class="bubbles" aria-hidden="true">'+Array.from({length:36},(_,i)=>{
    const left=(i*37+3)%99;
    const size=20+(i*23)%56;
    const height=26+(i*47)%72;
    const delay=(i%12)*.14;
    const time=1.05+(i%7)*.21;
    return `<i style="--x:${left}%;--size:${size}px;--lift:-${height}vh;--drift:${(i%7-3)*19}px;--delay:${delay}s;--speed:${time}s;--color:${colors[i%5]}"></i>`;
  }).join('')+'</div>';
}
function celebrate(){
  fadeEffects();
  stop();
  if(!profile.on)return;
  const id=audioMark;
  player.src='audio/celebrate.mp3';
  player.playbackRate=1;
  player.onended=null;
  player.play().catch(()=>{if(id===audioMark)tone(true)});
}
function finish(){
  lessonMusic.stop();
  const heading=review?'أحسنت في المراجعة!':done()===lessons.length?'أكملت '+units[unitNo-1].label+'!':'أحسنت، أكملت الدرس!';
  const text=review?'أعدت حلّ '+review.length+' من التمارين.':'أكملت '+done()+' من '+lessons.length+' دروس وجمعت '+total()+' نجمة.';
  app.innerHTML=`<section class="board finish success">
    ${bubbles()}
    ${review?'':'<div class="finishTools">'+focusTools(false)+'</div>'}
    ${img('moshi','winner')}
    <h1>${heading}</h1>
    ${review?'':stars(data.stars[li])}
    <p>${text}</p>
    ${cinema.applies()?'<span class="medal">'+img('cup')+finales[unitNo].badge+'</span>':''}
    <div class="finishbuttons">
      <a class="primary" href="${unitLink(unitNo)}">دروسي</a>
      ${reviewCount()?'<a class="soft" href="#review/'+unitNo+'">أراجع أخطائي</a>':'<button class="soft" disabled title="لا توجد أخطاء للمراجعة">أراجع أخطائي</button>'}
    </div>
  </section>`;
  window.scrollTo(0,0);
  celebrate();
}

function gamesReturn(){
  return `<a class="primary gamesReturn" href="${unitLink(unitNo,'games')}">ألعابي</a>`;
}
function finishGame(heading,summary){
  lessonMusic.stop();
  const board=$('gameboard');
  document.body.classList.remove('gameMode');
  app.replaceChildren(board);
  board.classList.add('board','success','gameWin');
  board.innerHTML=`${bubbles()}<div class="finishTools">${focusTools(false)}</div>${img('moshi','winner')}
    <h1>${heading}</h1><p>${summary}</p>${gamesReturn()}`;
  window.scrollTo(0,0);
  celebrate();
}
