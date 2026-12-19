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
function renderProject(){
  return `<div class="project">
    <h2>اختر خمس قواعد لملصقك</h2>
    <p id="ruleCount" role="status">${(data.poster||[]).length} من 5</p>
    <div class="ruleGrid" id="ruleGrid">${projectOptions()}</div>
  </div>`;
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
  button.setAttribute('aria-pressed',String(!checked));
  $('ruleCount').textContent=data.poster.length+' من 5';
  $('makePoster').disabled=data.poster.length!==5;
  activityHelp.enabled(data.poster.length<5);
  persist();
}
function posterMarkup(){
  const rows=data.poster.map(i=>{
    const [e,a,pic]=schoolRules[i];
    return '<li>'+img(picName(pic))+'<span>'+en(e)+'<small>'+a+'</small></span></li>';
  });
  return '<article class="schoolPoster"><h2>'+en('Our school rules')+'</h2><ol>'+rows.join('')+'</ol></article>';
}
function showPoster(){
  if(data.poster?.length!==5)return;
  stop();
  $('studyContent').innerHTML=posterMarkup();
  $('lessonActions').innerHTML=act('editPoster','تعديل','plain')+act('print','طباعة','soft')+act('next','ابدأ التمارين','primary');
  window.scrollTo(0,0);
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
    ${cinema.applies()?'<span class="medal">'+img('cup')+'مستكشف القصص</span>':''}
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
