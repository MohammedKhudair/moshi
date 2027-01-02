const $=id=>document.getElementById(id);
const app=$('app');
const symbols={
 replay:'<path d="M3 5v6h6M3 11a9 9 0 1 1 2 7" stroke-width="2.8"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
 library:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 18q.4-2 3-2h13M9 12l3-6 3 6m-5-1.8h4"/>',
 game:'<path d="M8 5h8c4 0 5.2 4.5 6.2 10.1.9 5-2.6 6-5.3 2.7L15.5 16h-7l-1.4 1.8c-2.7 3.3-6.2 2.3-5.3-2.7C2.8 9.5 4 5 8 5Z"/><path d="M6 11h4M8 9v4m7-1h.2m2-2h.2"/>',
 trophy:'<path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v2q0 5 5 5m11-7h4v2q0 5-5 5m-5 3v3M7 21h10l-1-2H8Z"/>',
 star:'<path d="M10.6 2.7q1.4-2.5 2.8 0l2.4 4.9 5.5.8q2.5.4.8 2.3l-4.1 4 .9 5.5q.3 2.4-1.8 1.3L12 18.9l-5.1 2.6q-2.2 1.2-1.8-1.3l.9-5.5-4.1-4Q.3 8.9 2.7 8.4l5.5-.8Z" fill="currentColor"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
 play:'<path d="M5 5Q5 1 8.5 3l12 7q3 2 0 4l-12 7Q5 23 5 19Z" fill="currentColor" stroke="none"/>',
 check:'<path d="m4 12 5 5L20 6" stroke-width="3"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 flag:'<path d="M5 22V4c5-4 8 3 15-1v11c-7 4-10-3-15 1"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 ear:'<path d="M5 10a7 7 0 1 1 12 5c-2 2-2 6-6 6q-5 0-5-5"/><path d="M9 11q0-5 4-4 4 2 0 6l-2 2"/>',
};
function icon(name,size=24){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="'+size+'" height="'+size+'">'+symbols[name]+'</svg>'}
const en=t=>'<bdi lang="en" dir="ltr">'+t+'</bdi>';
const img=(n,cls='')=>'<img class="'+cls+'" src="assets/'+n+'.svg" alt="">';
const act=(id,label,cls='soft',extra='')=>'<button type="button" class="'+cls+'" data-do="'+id+'" '+extra+'>'+label+'</button>';
function shuffle(a){let r=a.slice();for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
const unitContent = {
  5: trip,
  4: revision,
  3: openDay,
  1: {
    name: 'أصدقاء المدرسة', english: 'New friends', lessons: schoolLessons,
    covers: ['friends','roundabout','rules','bags','giraffe','packing','review','poster'].map(pic=>pic==='poster'?'school-studio':'lesson-'+pic)
  },
  2: {
    name: 'حول العالم', english: 'Around the world', lessons: worldLessons,
    covers: worldLessons.map((_,i)=>i===7?'lion-cinema':String(i+1))
  }
};
function emptyProgress(count){
  return {stars:Array(count).fill(0), pos:Array(count).fill(0), review:[], results:[], last:0};
}
const profile = {on:true, resume:1, progress:{}};
let saved=true;
try{
  const state=localStorage.getItem('moshi-v2');
  if(state) Object.assign(profile,JSON.parse(state));
  else {
    // All saved lessons in the first storage format belong to Unit 2.
    const old=JSON.parse(localStorage.getItem('moshi-v1')||'null');
    if(old){
      const {on=true,...history}=old;
      profile.on=on;
      profile.progress[2]=history;
      if(history.pos?.some(Boolean)||history.results?.length)profile.resume=2;
    }
  }
}catch{saved=false}
for(const [key,course] of Object.entries(unitContent)){
  profile.progress[key]={...emptyProgress(course.lessons.length),...profile.progress[key]};
}
let unitNo,course,lessons,data;
function activateUnit(n){
  unitNo=Number(n);
  course=unitContent[unitNo];
  lessons=course.lessons;
  data=profile.progress[unitNo];
}
activateUnit(profile.resume);
const lessonLink=index=>'#lesson/'+unitNo+'/'+(index+1);
const unitTest=()=> '#tests/'+unitNo;
const lessonArt=index=>course.covers[index];
const awardLink=()=> '#awards/'+unitNo;
function persist(){
  try{localStorage.setItem('moshi-v2',JSON.stringify(profile))}
  catch{saved=false}
  topbar();
}
const starsIn = unit => profile.progress[unit].stars.reduce((sum,n)=>sum+n,0);
const total=()=>starsIn(unitNo);
const done=(unit=unitNo)=>profile.progress[unit].stars.filter(n=>n===3).length;
function topbar(){
  const count=Object.keys(unitContent).reduce((n,id)=>n+starsIn(id),0);
  $('score').innerHTML=icon('star',25)+'<b>'+count+'</b>';
  $('score').parentElement.setAttribute('aria-label','إنجازاتي، '+count+' نجمة');
}


function paintTheme(){
 const dark=document.documentElement.classList.contains('dark');
 const button=$('themeBtn');
 button.title=dark?'تفعيل الوضع الفاتح':'تفعيل الوضع الداكن';
 button.setAttribute('aria-label',button.title);
 const shape=dark?'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/><path d="M17 3v5m-2.5-2.5h5"/>';
 button.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+shape+'</svg>';
 document.querySelector('meta[name="theme-color"]').content=dark?'#11152a':'#fcfbff';
}
$('themeBtn').onclick=()=>{
 const dark=document.documentElement.classList.toggle('dark');
 paintTheme();
 try{localStorage.setItem('moshi-theme',dark?'dark':'light')}catch{}
};
paintTheme();
let toast;
function notice(t){clearTimeout(toast);$('notice').textContent=t;$('notice').className='show';toast=setTimeout(()=>$('notice').className='',2600)}
let player=new Audio(),audioMark=0,toneCtx,reading;
function stop(){audioMark++;lessonMusic.duck(false);reading?.clear();reading=null;player.pause();window.speechSynthesis?.cancel();document.querySelectorAll('.speaking').forEach(b=>b.classList.remove('speaking'))}
function speak(text,btn,slow=false,explicit=true,rate=.80){
 stop();if(!profile.on){if(!explicit)return;profile.on=true;persist()}
 const id=audioMark;
 lessonMusic.duck(true);
 reading=followReading(text,btn,player);
 const end=()=>{
   if(id!==audioMark)return;
   lessonMusic.duck(false);
   reading?.clear();reading=null;
   btn?.classList.remove('speaking');
 };
 const fallback=()=>{if(id!==audioMark)return;if(!window.speechSynthesis){end();notice('تعذّر تشغيل الصوت، تحقّق من الاتصال وحاول مجددًا.');return}
 const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=slow ? .56 : .86 * rate;reading.useVoice(u);u.onend=end;u.onerror=end;speechSynthesis.speak(u)};
 btn?.classList.add('speaking');
 if(speech[text]===undefined)return fallback();
 player.src='audio/'+speech[text]+'.mp3?us=1';player.preservesPitch=true;player.playbackRate=slow ? .65 : rate;player.onended=end;player.play().catch(fallback);
}
function tone(good=true){effect(good?'correct':'retry')}
const stars=n=>'<div class="stars" aria-label="'+n+' من 3 نجوم">'+[1,2,3].map(i=>'<span class="'+(n>=i?'won':'')+'">'+icon('star',22)+'</span>').join('')+'</div>';
function meter(n,max){return '<div class="meter" role="progressbar" aria-label="التقدّم" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+max+'"><span style="width:'+(n/max*100)+'%"></span></div>'}
function card(i){
 const lesson=lessons[i];
 const special=i===lessons.length-1&&finales[unitNo];
 const quest=i===0&&window.MoshiQuest.cardAction();
 const content=`
 <div class="cover">${img(lessonArt(i))}${special?'<span class="filmTicket">'+icon('play',15)+special.name+'</span>':''}${unitNo===1&&i===0&&data.gardenQuest?.badge?'<span class="gardenDone" aria-label="أكملت المغامرة">'+icon('check',23)+'</span>':''}<span class="lessonNumber">${i+1}</span></div>
 <div class="cardText"><h3>${en(lesson.en)}</h3><p>${lesson.ar}</p>${stars(data.stars[i])}</div>`;
 if(!quest)return `<a href="${lessonLink(i)}" class="lessonCard">${content}</a>`;
 return `<article class="lessonCard gardenCard">
   <a href="${lessonLink(i)}" class="gardenCover">${content}</a>
   <a class="questShortcut" href="${lessonLink(i)}/quest">
    <span class="questLabel">${quest.replay?icon('replay',21)+'أعيد التمارين':icon('play',21)+'أكمل تماريني'}</span>
    ${quest.replay?'':meter(quest.done,quest.total)}
   </a>
 </article>`;
}
function nextIndex(){return data.stars[data.last]<3?data.last:Math.max(0,data.stars.findIndex(x=>x<3))}
const unitNames=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة'];
const units=['lesson-friends','1','unit3','unit4','unit5','6','5','unit8'].map((pic,index)=>({
 number:index+1, label:'الوحدة '+unitNames[index],pic,available:Boolean(unitContent[index+1])
}));
const sections=[
 ['lessons','read','دروسي'],
 ['games','playpad','ألعابي'],
 ['words','vocab','قاموسي'],
 ['tests','test','اختباراتي']
];
const unitLink=(n,section='lessons')=>'#unit/'+n+'/'+section;
function unitCard(unit){
 const {number,available,pic,label}=unit;
 return `<a class="lessonCard unitCard ${available?'available':''}" href="${unitLink(number)}">
 <div class="cover">${img(pic)}<span class="unitBadge" dir="ltr">Unit ${number}</span></div>
 <div class="unitCaption"><h3>${label}</h3>
 ${available?'<span class="go">'+icon('play',18)+unitContent[number].name+'</span>':'<span class="soon">قريبًا</span>'}</div>
 ${available?meter(done(number),unitContent[number].lessons.length):''}</a>`;
}
function home(){
 const started=data.pos.some(Boolean);
 const resume=done()===lessons.length?unitTest():started?lessonLink(nextIndex()):unitLink(unitNo);
 app.innerHTML=`<section class="hero"><div class="sky"></div>${img('flight','flight')}
 <div class="hello"><div class="tag">${icon('book',19)} الصف الرابع الابتدائي</div>
 <h1>تعلّم الإنجليزية مع موشي!</h1>
 <p>اختر وحدتك، العب واجمع النجوم!</p>
 <a class="primary" href="${resume}">${icon('play',22)}${done()===lessons.length?'اختبر نفسك':started?'أكمل رحلتك':'ابدأ الرحلة'}</a></div></section>
 <section><div class="sectionTitle"><h2>${icon('layers',28)}اختر وحدتك</h2>
 <a class="testLink" href="#tests">${img('test')}اختبار الوحدات</a></div>
 <div class="grid">${units.map(unitCard).join('')}</div></section>`;
}
function unitHeader(unit,section){
 const options=units.map(u=>`<option value="${u.number}" ${u===unit?'selected':''}>${u.label}</option>`).join('');
 const info=unitContent[unit.number];
 return `<section class="unitHeader banner-${unit.number}">
   ${img('banner'+unit.number,'bannerArt')}
   <div class="bannerText">
     <select aria-label="تغيير الوحدة" id="unitSelect">${options}</select>
     <h1>${info?.name||'قريبًا مع موشي'}</h1>
     ${info?'<p>'+en(info.english)+'</p><div class="summary">'+done(unit.number)+' من '+info.lessons.length+' دروس '+meter(done(unit.number),info.lessons.length)+'</div>':''}
   </div>
 </section>
 <div class="tabs">${sections.map(([id,pic,name])=>`<a href="${unitLink(unit.number,id)}" ${id===section?'aria-current="page"':''}>${img(pic)}${name}</a>`).join('')}</div>`;
}
function viewUnit(unit,section){
 if(!sections.some(([id])=>id===section))section='lessons';
 if(section==='tests')testMenu(unit);
 else if(!unit.available){
  app.innerHTML=`<div class="board waiting">${img('moshi','smallCat')}<h2>${unit.label} قريبًا!</h2>
  <p>تعال نكتشف العالم في الوحدة الثانية.</p>
  <a class="primary small" href="${unitLink(2,section)}">اذهب إلى الوحدة الثانية</a></div>`;
 }else if(section==='games')gamesPage();
 else if(section==='words')dictionary.catalog();
 else app.innerHTML='<div class="grid">'+lessons.map((l,i)=>card(i)).join('')+'</div>';
 app.insertAdjacentHTML('afterbegin',unitHeader(unit,section));
 $('unitSelect').onchange=event=>location.hash=unitLink(event.target.value,section);
}
function testMenu(unit){
 const currentUnit=unit?.available;
 app.innerHTML=(unit?'':title('اختبار الوحدات','book','اختر نوع الاختبار'))+`
 <div class="testCards">
 <a class="board" href="${currentUnit?unitTest():'#tests/choose'}">${img('test')}
 <h2>${currentUnit?'اختبر هذه الوحدة':'اختبار وحدة'}</h2><p>${currentUnit?unit.label+' · 12 سؤالًا':'اختر وحدة لتختبر ما تعلّمته'}</p>
 <span class="primary small">${currentUnit?'ابدأ الاختبار':'اختر الوحدة'}</span></a>
 <div class="board">${img('cup')}<h2>الاختبار الشامل</h2>
 <p>40 سؤالًا من الوحدات الثماني</p><span class="soon">يتاح بعد اكتمال الوحدات</span></div></div>
 ${currentUnit?'<a href="#tests/choose" class="other">اختبار وحدة أخرى</a>':''}`;
}
function chooseTest(){
 app.innerHTML=title('اختبار وحدة','book','اختر الوحدة التي تريد اختبارها')+
 '<div class="grid">'+units.map(u=>`<a class="word" ${u.available?'href="#tests/'+u.number+'"':'aria-disabled="true"'}>${img(u.pic)}<b>${u.label}</b><span>${u.available?'ابدأ':'قريبًا'}</span></a>`).join('')+'</div>';
}
let exam=null;
function beginTest(){
 document.body.classList.add('lessonMode','examMode');
 const pool=lessons.map((lesson,i)=>shuffle(lesson.quiz.map((question,j)=>[i,j])));
 const questions=pool.flatMap(group=>group.splice(0,Math.floor(12/lessons.length)));
 exam={questions:shuffle(questions.concat(shuffle(pool.flat()).slice(0,12-questions.length))),missed:[]};
 step=0;
 showStep();
 lessonMusic.start('exam');
 enterFullscreen(true);
}
function finishTest(){
 lessonMusic.stop();
 stop();
 document.body.classList.remove('examMode');
 const {questions,missed}=exam;
 const points=Math.round(100*(questions.length-missed.length)/questions.length);
 const results=data.results||[];
 data.results=[{points,missed},...results].slice(0,10);
 persist();
 exam=null;
 app.innerHTML=`<section class="board finish testResult success">
 ${bubbles()}<div class="finishTools">${focusTools(false)}</div>${img('cup','winner')}
 <h1>أكملت اختبار ${units[unitNo-1].label}!</h1>
 <div class="resultScore"><strong>${points}</strong> من 100</div>
 <p>أجبت عن ${questions.length-missed.length} من ${questions.length} من أول محاولة.</p>
 <b>${points===100?'ممتاز!':points>=75?'أحسنت!':'واصل التدرّب!'}</b>
 <div class="finishbuttons"><a href="${unitLink(unitNo)}" class="primary">دروسي</a>
 ${act('retryTest','اختبر نفسك مجددًا','soft')}</div></section>`;
 window.scrollTo(0,0);
 celebrate();
}
function mistakeLinks(missed){
 const indexes=[...new Set(missed.map(key=>Number(key.split(':')[0])))];
 return indexes.length?'<p>تدرّب أكثر على هذه الدروس</p><div class="finishbuttons">'+indexes.map(i=>'<a class="soft" href="'+lessonLink(i)+'">'+lessons[i].ar+'</a>').join('')+'</div>':'';
}
function achievements(){
 awards();
 const history=data.results||[];
 const badges=[data.stars.at(-1)===3?finales[unitNo]?.badge:'',done()>0?'بداية موفّقة':'',done()===lessons.length?'بطل '+units[unitNo-1].label:'',history.some(r=>r.points===100)?'علامة كاملة':''].filter(Boolean);
 const certificate=done()===lessons.length?`<section class="board diploma">
   <div class="certTop">${icon('star',27)}${img('cup')}${icon('star',27)}</div>
   <h2>شهادة إنجاز</h2>
   <div class="certUnit">${units[unitNo-1].label} · ${course.name}<br>${en(course.english)}</div>
   <div class="certScene">${img('banner'+unitNo)}</div>
   <div class="certMessage"><strong>أنا فخور بك!</strong>
   <p>أكملت دروس الوحدة ${lessons.length===4?'الأربعة':'الثمانية'} وجمعت ${total()} نجمة.</p>
   <p>${unitNo===5?'تعلّمت كيف تخطّط لرحلة، وتقارن بين الأشياء، وتروي مغامرة رامي بالإنجليزية.':unitNo===4?'راجعت دروس المدرسة والعراق واليوم المفتوح، وتعلّمت كلمات اللعبة بالإنجليزية.':unitNo===3?'تعلّمت طلب الطعام وترتيب الشهور وصمّمت دعوةً بالإنجليزية.':unitNo===1?'تعلّمت كيف تصف أصدقاءك وتتحدّث عن مدرستك بالإنجليزية.':'تعلّمت كيف تقدّم نفسك وتتحدّث عن بلدك بالإنجليزية.'}</p>
   <p>كلّ كلمة جديدة تعلّمتها تستحقّ أن تفرح بها!</p></div>
   <div class="certSign">${img('moshi')}<span>صديقك<b>موشي</b></span></div>
   ${act('print','اطبع شهادتي','primary')}
 </section>`:'';
 app.insertAdjacentHTML('beforeend',`<section class="board history">
 <h2>اختبارات ${units[unitNo-1].label}</h2>
 ${history.length?'<p>أحدث الدرجات من 100</p><div class="filters">'+history.map(r=>'<b class="tag">'+r.points+'</b>').join('')+'</div>'+mistakeLinks(history[0].missed):'<p>ستظهر درجاتك هنا بعد أول اختبار.</p>'}
 <a class="primary small" href="${unitTest()}">اختبر نفسك</a>
 ${badges.map(badge=>'<span class="medal">'+img('cup')+badge+'</span>').join('')}</section>${certificate}`);
}

const title=(heading,i,desc)=>'<div class="heading"><h1>'+icon(i,36)+heading+'</h1><p>'+desc+'</p></div>';
const reviewCount=()=>data.review.length;
function awards(){
  const unit=units[unitNo-1];
  const tabs=units.filter(u=>u.available).map(u=>
    `<a class="filter ${u===unit?'active':''}" href="#awards/${u.number}">${u.label} · ${starsIn(u.number)} ${icon('star',17)}</a>`
  ).join('');
  const cards=lessons.map((lesson,i)=>`
    <a href="${lessonLink(i)}">${img(lessonArt(i))}
      <div><b>${lesson.ar}</b>${meter(data.pos[i],lesson.learn.length+lesson.quiz.length)}</div>
      ${stars(data.stars[i])}
    </a>`).join('');
  const message=saved?'يحفظ موشي تقدّمك في هذا المتصفّح على هذا الجهاز.':'التخزين غير متاح في هذا المتصفّح. سيبقى التقدّم حتى تعيد تحميل الصفحة.';
  const next=done()===lessons.length?-1:nextIndex();
  const count=done(),max=lessons.length;
  app.innerHTML=`<section class="myTrail">
    <h1>${icon('trophy',34)} إنجازاتي</h1>
    <nav class="filters awardsTabs" aria-label="اختر الوحدة">${tabs}</nav>
    <div class="trailHero">
      ${img('moshi')}
      <div><strong>${unit.label} · ${course.name}</strong>
        <h2>${next<0?'أحسنت، أكملت الوحدة!':total()?'رائع، واصل التقدّم!':'لنجمع أولى النجوم!'}</h2>
        <div class="trailStats"><span>${count} من ${max} دروس مكتملة</span><span>${icon('star',21)} ${total()} من ${max*3} نجمة</span></div>
        ${meter(count,max)}
        <div class="trailActions">
        ${next<0?act('seeCertificate','شاهد شهادتي','primary'):
          '<a class="primary" href="'+lessonLink(next)+'">'+(data.pos[next]?'تابع':'ابدأ')+' · '+lessons[next].ar+'</a>'}
        ${reviewCount()?'<a href="#review/'+unitNo+'" class="soft">راجع أخطائي ('+reviewCount()+')</a>':''}
        </div>
      </div>
    </div>
    <details class="trailList"><summary>نجومي في كل درس</summary>
      <p>نجمة بعد البطاقات، والثانية في منتصف التمارين، والثالثة عند إكمال الدرس.</p>
      <div class="awards">${cards}</div>
    </details>
    <small>${message}</small>
  </section>`;
}


function clock(t){
 const tick=Array.from({length:60},(_,i)=>'<path d="M0 -86v'+(i%5?4:8)+'" transform="rotate('+i*6+')" stroke="'+(i%5?'#9fadd9':'#6151d1')+'" stroke-width="'+(i%5?1.6:3)+'"/>').join('');
 const nums=Array.from({length:12},(_,i)=>'<text x="'+Math.sin(i*Math.PI/6)*64+'" y="'+(-Math.cos(i*Math.PI/6)*64+6)+'">'+(i||12)+'</text>').join('');
 return '<svg class="dial" viewBox="-102 -102 204 204" role="img" aria-label="ساعة بعقارب"><circle r="96" fill="#ffcf43" stroke="#ef8d1e" stroke-width="3"/><circle r="89" fill="white" stroke="#ff9b2d" stroke-width="2"/>'+tick+nums+
 '<g stroke-linecap="round"><path d="M0 0V-42" stroke="#302b62" stroke-width="9" transform="rotate('+(t*.5)+')"/><path d="M0 6V-72" stroke="#f35f57" stroke-width="6" transform="rotate('+(t*6)+')"/><circle r="7" fill="#393060"/></g></svg>'
}
let now=180;
function printTime(t){return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function clockControls(show=true){return '<div class="analog">'+clock(now)+'<div class="adjust"><div class="digit" dir="ltr">'+printTime(now)+'</div>'+['الساعات','الدقائق'].map((name,i)=>'<div>'+act('change/'+(i?5:60),'+','circle','aria-label="زد '+name+'"')+'<b>'+name+'</b>'+act('change/-'+(i?5:60),'−','circle','aria-label="أنقص '+name+'"')+'</div>').join('')+'</div></div>'+(show?act('sayTime',icon('sound',21)+en(timeText(now)),'sayTime'):'')}
function picName(name){
  if(unitNo!==1||['4','5','8','school','park','read'].includes(name))return name;
  return 'lesson-'+name.replaceAll(' ','-');
}
function visual(name){
 if(!name)return '';
 const [kind,v,row]=String(name).split(':');
 if(['poll','plan','prices','basket'].includes(kind))return tripActivities.render(kind,+v,!!learn);
 if(['timetable','purchases','podium'].includes(kind))return reviewGraphic(kind,+v,+row,!!learn);
 if(kind==='clock')return clock(+v);
 if(kind==='interactive')return '<div id="clockbox">'+clockControls()+'</div>';
 if(kind==='flag')return '<div class="flagPic" role="img" aria-label="علم البلد">'+img('flags/'+v)+'</div>';
 if(kind==='numbers')return '<div class="numbers">'+hundreds.map((n,i)=>act('number/'+i,100*(i+1),'num')).join('')+'</div><div id="numberText" dir="ltr"></div>';
 if(kind==='table3'||kind==='table7'){
 const third=kind==='table3';
 return '<table><caption>بحسب جدول الكتاب في الصفحة '+(third?'26':'34')+'</caption><thead><tr><th></th><th>Iraq</th><th>'+(third?'England':'The United States')+'</th></tr></thead><tbody><tr><th>الصيف</th><td>'+(third?'43':'40')+'°C</td><td>'+(third?'19':'27')+'°C</td></tr><tr><th>الشتاء</th><td>24°C</td><td>'+(third?'7':'11')+'°C</td></tr><tr><th>سكّان العاصمة</th><td>7.7 million</td><td>'+(third?'9.6 million':'700,000')+'</td></tr></tbody></table>';
 }
 return img(picName(name),'lessonArt')
}
let li=0,step=0,review=null,game='',quiz,learn,round,correct,ready,order,selected,matched,picked,wrong,spinning=false;
const current=()=>lessons[li];
const totalSteps=()=>current().learn.length+current().quiz.length;
const quizId=()=>review?review[step]:li+':'+(step-current().learn.length);
function startLesson(index,replayStory=false,quest=false){
 profile.resume=unitNo;li=index;data.last=li;step=replayStory||data.pos[li]===totalSteps()?0:data.pos[li];persist();
 if(quest&&moshiTales.applies()&&window.MoshiQuest.cardAction()){
  window.MoshiQuest.launch();
  return;
 }
 const intro=tutorLessons[unitNo+'/'+(li+1)];
 if(moshiTales.applies())moshiTales.prepare();
 if(intro){explanation.open(intro);return}
 showStep();
}
let errorsThisStep=0;
function showStep(){
 explanation.close();
 errorsThisStep=0;
 stop();now=180;correct=false;wrong=false;orderedReset();
 if(exam){const [i,j]=exam.questions[step];li=i;learn=null;quiz=current().quiz[j]}
 else if(review){let [i,j]=review[step].split(':').map(Number);li=i;learn=null;quiz=current().quiz[j]}
 else {learn=current().learn[step];quiz=current().quiz[step-current().learn.length]}
 if(learn&&!learn.project&&cinema.applies()){
  lessonMusic.stop();
  cinema.show();
  return;
 }
 cinema.leave();
 if(learn?.project&&unitNo===4){jungleGame.open(true);return}
 if(learn?.project){if(unitNo===3)invitation.edit();else openStudio();return}
 const max=exam?exam.questions.length:review?review.length:totalSteps(),l=current(),part=exam?'اختبار '+units[unitNo-1].label:review?'مراجعة أخطائي':learn?(li===lessons.length-1&&finales[unitNo]?'وقت القصّة':'تعلّم'):'تدرّب';
 const detail=review?'':en(l.en);
 app.innerHTML=`<section class="activity">
 <div class="activityHead"><a class="iconBtn" href="${exam?unitLink(unitNo,'tests'):review?awardLink():unitLink(unitNo)}" aria-label="خروج">${icon('close')}</a>
 <b>${part}</b>${meter(step,max)}<b dir="ltr">${step+1} / ${max}</b>${review?'':focusTools()}</div>
 <div class="board"><div class="miniTitle">${review?l.ar:'الدرس '+(li+1)} ${detail}</div>
 <div id="studyContent">${learn?renderLearn():renderQuiz()}</div>
 <div id="feedback" role="status"></div>
 <div class="actions" id="lessonActions">
 ${!learn?activityHelp.button():''}
 ${!learn&&(quiz.words||quiz.setTime)?act('verify','تحقّق','primary small'):''}
 ${learn?'':act('skip','تجاوز','soft','hidden id="skipQuestion"')}${step&&!exam?act('prev','السابق','plain'):''}
 ${learn?act('next',step===l.learn.length-1?'ابدأ التمارين':'التالي','primary'):act('next',step===max-1?'النتيجة':'التالي','primary','hidden id="advance"')}
 </div></div></section>`;
 window.scrollTo(0,0);
}
function orderedReset(){order=[];selected=null;matched=[];picked=[];ready=true}
const audioButtons=()=>'<div class="audioGroup">'+act('read',icon('sound',23)+'استمع','listen')+act('slow',icon('ear',22)+'ببطء','listen slow')+'</div>';
function renderLearn(){if(learn.riverFix)return tripActivities.fixRivers();if(learn.corrections)return capitals.render();if(learn.chooseDrinks)return drinkTray();return '<div class="study">'+visual(learn.art)+'<h2>'+en(learn.e)+'</h2><p class="meaning">'+learn.a+'</p>'+audioButtons()+(learn.note?'<p class="hint">'+learn.note+'</p>':'')+'</div>'}
function renderQuiz(){
 let html='<h2>'+quiz.prompt+'</h2>';
 if(quiz.pairs){
 const items=quiz.pairs.map((_,i)=>i);
 return html+'<div class="pairs" dir="ltr">'+[0,1].map(i=>'<div>'+shuffle(items).map(j=>act('pair/'+i+'/'+j,'<bdi>'+quiz.pairs[j][i]+'</bdi>','choice','id="pair'+i+j+'"')).join('')+'</div>').join('')+'</div>';
 }
 if(quiz.art)html+='<div class="promptArt">'+visual(quiz.art)+'</div>';
 if(quiz.words){
 order=shuffle(quiz.words);if(order.join(' ')===quiz.e)order.reverse();
 return html+'<p class="meaning">'+quiz.a+'</p><div id="arrange">'+arrange()+'</div>';
 }
 if(quiz.audio)html+=audioButtons();
 else if(quiz.e)html+='<div class="question">'+en(quiz.e)+translationLink(quiz)+(!quiz.e.includes('___')?act('read',icon('sound',21),'iconBtn','aria-label="استمع"'):'')+'</div>';
 if(quiz.setTime)return html+'<div id="clockbox">'+clockControls(false)+'</div>';
 order=shuffle([quiz.correct,...quiz.others]);
 return html+'<div class="answers">'+order.map((t,i)=>act('answer/'+i,'<bdi>'+t+'</bdi>','choice')).join('')+'</div>';
}
function arrange(){return '<div class="sentence" dir="ltr">'+(picked.length?picked.map((w,i)=>act('undo/'+i,en(order[w]),'chip')).join(''):'<span dir="rtl">اضغط على الكلمات بالترتيب</span>')+'</div><div class="pieces" dir="ltr">'+order.map((w,i)=>act('pick/'+i,en(w),'chip',picked.includes(i)?'disabled':'')).join('')+'</div>'}
function progress(n){
 if(review||exam)return;
 const l=current();data.pos[li]=Math.max(n,data.pos[li]);
 const solved=data.pos[li]-l.learn.length;
 data.stars[li]=solved<0?0:solved>=l.quiz.length?3:solved>=Math.ceil(l.quiz.length/2)?2:1;
 persist();
}
function feedback(win,extra=''){
 if(correct)return;
 activityHelp.clear();
 stop();correct=win;tone(win);
 const id=exam?exam.questions[step].join(':'):quizId(),f=$('feedback');
 if(!win){
 errorsThisStep++;
 if(errorsThisStep>=3)$('skipQuestion').hidden=false;
 if(exam&&!wrong)exam.missed.push(id);
 wrong=true;if(!data.review.includes(id))data.review.push(id);persist();
 f.className='try';f.textContent='حاول مرّة أخرى. '+(extra||quiz.hint||'ابحث عن الكلمتين المتطابقتين.');
 if(moshiTales.applies())f.insertAdjacentHTML('beforeend',' '+act('taleMemory',icon('sound',18)+' تذكّر الحكاية','soft small'));
 }else{
 $('skipQuestion').hidden=true;
 if($('activityHelp')){
   $('activityHelp').hidden=true;
   const verify=app.querySelector('[data-do="verify"]');
   if(verify)verify.hidden=true;
 }
 if(!wrong||review)data.review=data.review.filter(r=>r!==id);
 progress(step+1);persist();
 f.className='ok';f.innerHTML=icon('check',22)+'أحسنت! '+(quiz.words||quiz.e?.includes('___')?act('read',icon('sound',20)+en(quiz.e.replace('___',quiz.correct)),'repeat'):'');
 if(quiz.correct)explainAnswer(f,quiz);
 $('advance').hidden=false;
 document.querySelectorAll('.choice,.chip,[data-do="verify"],.adjust button').forEach(b=>b.disabled=true);
 }
 requestAnimationFrame(()=>{(win?$('advance'):errorsThisStep>=3?$('skipQuestion'):f)?.scrollIntoView({block:'nearest',behavior:'smooth'})})
}
function choosePair(btn,i,j){
 if(!ready||correct||matched.includes(j))return;
 if(!selected||selected.i===i){selected?.btn.classList.remove('chosen');selected={i,j,btn};btn.classList.add('chosen');return}
 const old=selected.btn;
 if(selected.j===j){
 matched.push(j);[btn,old].forEach(x=>{x.className='choice right';x.disabled=true});selected=null;
 if(matched.length===quiz.pairs.length)feedback(true);else {tone(true);$('feedback').textContent='';$('feedback').className=''}
 }else{
 ready=false;activityHelp.enabled(false);btn.classList.add('wrong');feedback(false,'اختر كلمة ثم ابحث عن رفيقتها في الجهة الأخرى.');
 setTimeout(()=>{if(!btn.isConnected)return;btn.classList.remove('wrong');old.classList.remove('chosen');selected=null;ready=true;activityHelp.enabled(true)},570)
 }
}

const worldGames=[['wheel',7,'عجلة الأرقام','أدر العجلة واختر اسم العدد.'],['clock',5,'ساعة موشي','اضبط العقارب على الوقت الصحيح.'],['memory',1,'لعبة الذاكرة','طابق كل كلمة إنجليزية بمعناها.']];
const unitGames=()=>course.games??(unitNo===1?schoolGames:worldGames);
function gamesPage(){app.innerHTML=title('ألعابي','game','اختر لعبة وتمرّن على ما تعلّمته.')+'<div class="games '+(unitNo===1?'schoolGames':'')+'">'+unitGames().map(([route,pic,label,desc])=>'<a href="#games/'+unitNo+'/'+route+'" class="lessonCard">'+img(pic)+'<div class="cardText"><h2>'+label+'</h2><p>'+desc+'</p><span class="primary small">'+icon('play',20)+'العب</span></div></a>').join('')+'</div>'}
function wheel(){
 const colours=['#7552df','#ee5762','#3175d0','#308575','#cf4f90'];
 return '<div class="wheel"><svg dir="ltr" viewBox="-105 -105 210 210" id="disc">'+hundreds.map((s,i)=>'<g transform="rotate('+i*36+')"><path d="M0 0L-30.9 -95.11A100 100 0 0 1 30.9 -95.11Z" fill="'+colours[i%5]+'" stroke="white"/><text y="-65" fill="white" text-anchor="middle" font-size="14" font-weight="900">'+(i+1)*100+'</text></g>').join('')+'<circle r="12" fill="#ffcd36" stroke="white" stroke-width="3"/></svg></div>'
}
let target,gameScore,openCards=[],deck=[],tries,deckMatch;
function runGame(id){
 let option=unitGames().find(g=>g[0]===id);if(!option){gamesPage();return}
 game=id;gameScore=0;round=0;spinning=false;ready=true;
 if(unitNo===5)challenges=tripActivities.prepare(id);
 if(unitNo===4&&id==='jungle'){jungleGame.open(false);return}
 if(unitNo===4)challenges=shuffle(id==='moves'?[0,1,2,3,4]:revision.lessons[2].quiz.slice(0,5));
 if(unitNo===1)prepareSchoolGame();
 if(unitNo===3)challenges=shuffle(openDay[{stall:'drinks',market:'foods',calendar:'months'}[id]]||[]);
 app.innerHTML='<div class="activity"><div class="activityHead"><a class="iconBtn" href="'+unitLink(unitNo,'games')+'" aria-label="خروج">'+icon('close')+'</a><b>'+option[2]+'</b><span id="points"></span>'+focusTools()+'</div><div class="board"><div class="gameboard" id="gameboard"></div></div></div>';
 lessonMusic.start('game');
 newRound()
}
function newRound(){
 stop();correct=false;ready=true;round++;
 const targetBoard=$('gameboard');
 $('points').innerHTML='النتيجة '+en(gameScore+' / 5');
 if(round>5){
 finishGame('أحسنت، أكملت خمس جولات!','أجبت من أول محاولة في '+gameScore+' من 5 جولات.');
 return;
 }
 wrong=false;
 if(game==='memory'){
 tries=0;deckMatch=0;openCards=[];
 const pairs=shuffle(lessons.flatMap(x=>x.words).filter(([e,a])=>e.length<12&&a.length<12&&/^[a-zA-Z]/.test(e))).reduce((acc,pair)=>acc.length<6&&!acc.some(([e,a])=>e===pair[0]||a===pair[1])?[...acc,pair]:acc,[]);
 deck=shuffle(pairs.flatMap(([e,a],i)=>[{id:i,t:e,e},{id:i,t:a,e}]));
 $('points').textContent='المحاولات 0';
 targetBoard.innerHTML='<h2>اعثر على الكلمة ومعناها</h2><div class="deck">'+deck.map((item,i)=>act('flip/'+i,'؟','tile','aria-label="بطاقة '+(i+1)+'"')).join('')+'</div>'+activityHelp.button();
 }else{
 const inner=unitNo===5?tripActivities.roundView():unitNo===4?revisionRound():unitNo===3?fairRound():unitNo===1?schoolRound():game==='wheel'?wheel()+'<div id="gamePick">'+act('spin','أدر العجلة','primary small')+'</div>':clockGame();
 targetBoard.innerHTML='<h2>الجولة '+round+' من 5</h2>'+inner+'<div id="feedback" role="status"></div>'+activityHelp.button(game==='wheel')+act('another',round===5?'النتيجة':'الجولة التالية','primary small','hidden id="advance"');
 }
}
function clockGame(){
 now=180;target=shuffle([90,150,210,240,300,360,455,480,495,525,615,665,720,750])[0];
 return '<p>اضبط الساعة على هذا الوقت</p>'+act('soundTime',icon('sound',20)+en(timeText(target)),'sayTime')+'<div id="clockbox">'+clockControls(false)+'</div>'+act('timeCheck','تحقّق','primary small')
}
function spin(){
 if(spinning)return;spinning=true;activityHelp.enabled(false);effect('spin');target=Math.floor(Math.random()*10);
 const disc=$('disc');$('gamePick').innerHTML='<p>أيّ عدد ستختار العجلة؟</p>';
 disc.style.transform='rotate('+(1800-target*36)+'deg)';
 setTimeout(()=>{
 if(!disc.isConnected)return;
 effect('reveal');spinning=false;order=shuffle([target,...shuffle(hundreds.map((n,i)=>i).filter(i=>i!==target)).slice(0,2)]);
 $('gamePick').innerHTML='<p>ما اسم العدد '+(target+1)*100+' بالإنجليزية؟</p><div class="answers">'+order.map(i=>act('numPick/'+i,en(hundreds[i]),'choice')).join('')+'</div>'
 activityHelp.enabled(true);
 },matchMedia('(prefers-reduced-motion: reduce)').matches?80:2160)
}
function gameFeedback(ok,button){
 if(correct)return;activityHelp.clear();correct=ok;
 const f=$('feedback');f.className=ok?'ok':'try';button?.classList.add(ok?'right':'wrong');
 if(!ok){tone(false);wrong=true;f.textContent=unitNo!==2?'حاول مرّة أخرى. '+gameHint:game==='clock'?'حاول من جديد. اضبط الساعة على '+printTime(target):'حاول مرة أخرى، واستمع إلى العدد.';if(game==='wheel'){fadeEffects();speak(hundreds[target],null,false,false)}return}
 $('activityHelp').hidden=true;
 if(!wrong)gameScore++;
 $('points').innerHTML='النتيجة '+en(gameScore+' / 5');
 f.innerHTML=icon('check',22)+'إجابة صحيحة!';
 if(game==='wheel')speak(hundreds[target],null,false,false);else tone(true);
 if(unitNo===5){
  const detail=game==='bargain'?order[target].toLocaleString('en-US')+' IQD':game==='compare'?order[target]:'';
  f.innerHTML+=' '+en(clue+(detail?' · '+detail:''));speak(clue,null,false,false);
 }else if(unitNo===4&&game==='shopping'){
  f.innerHTML+=' '+en(order[target]);
  speak(order[target],button,false,false);
 }else if(unitNo!==2&&game!=='pack')f.innerHTML+=' '+en(game==='calendar'?clue+' → '+order[target]:clue);
 document.querySelectorAll('.choice,.adjust button,[data-do="timeCheck"]').forEach(x=>x.disabled=true);
 $('advance').hidden=false;$('advance').scrollIntoView({block:'nearest'})
}
function flip(btn,j){
 if(!ready||btn.disabled)return;
 const entry=deck[j];btn.textContent=entry.t;btn.ariaLabel=entry.t;btn.disabled=true;btn.classList.add('up');openCards.push({btn,entry});
 if(entry.e===entry.t)speak(entry.e,null,false,false);
 if(openCards.length<2)return;
 $('points').textContent='المحاولات '+(++tries);
 const cards=openCards;openCards=[];
 if(cards[0].entry.id===entry.id){
 tone(true);deckMatch++;cards.forEach(({btn})=>btn.classList.add('found'));
 if(deckMatch===6)finishGame('رائع، وجدت الأزواج الستّة!','عدد المحاولات '+tries);
 }else{
 ready=false;activityHelp.enabled(false);setTimeout(()=>{if(!btn.isConnected)return;cards.forEach(({btn})=>{btn.textContent='؟';btn.classList.remove('up');btn.disabled=false;btn.ariaLabel='بطاقة مخفيّة'});ready=true;activityHelp.enabled(true)},1000)
 }
}
function route(){
  moshiTales.close();
  explanation.close();
  cinema.reset();
  dictionary.remember();
  lessonMusic.stop();
  stop();
  review=null;
  game='';
  exam=null;
  const [id,arg,section,destination]=location.hash.slice(1).split('/');
  const isLesson=id==='lesson';
  const legacy=(isLesson||id==='games') && !section;
  const number=legacy||id==='words'?2:Number(arg);
  const routeUnit=units.find(unit=>unit.number===number);
  if(routeUnit?.available)activateUnit(number);
  else if(id!=='awards'&&id!=='review')activateUnit(profile.resume);
  const lessonIndex=Number(section||arg)-1;
  const validLesson=isLesson&&routeUnit?.available&&lessons[lessonIndex];
  const validWord=id==='learn'&&routeUnit?.available&&dictionary.valid(lessonIndex);
  const validExam=id==='tests'&&routeUnit?.available;
  const validGame=id==='games'&&routeUnit?.available&&unitGames().some(([name])=>name===(section||arg));
  document.body.classList.toggle('gameMode',Boolean(validGame));
  document.body.classList.toggle('examMode',Boolean(validExam));
  document.body.classList.toggle('lessonMode',Boolean(validLesson||validExam||validWord||validGame));
  if(!validLesson&&!validExam&&!validWord&&!validGame)leaveFullscreen();
  $('homeLink').hidden=!id||id==='home';
  let pageTitle='الوحدات';
  if(validWord){
    dictionary.detail(lessonIndex);
    pageTitle=wordList[lessonIndex].e;
  }else if(validLesson){
    startLesson(lessonIndex,lessonIndex===lessons.length-1&&!!finales[unitNo]&&destination===finales[unitNo].route,destination==='quest');
    if(!$('stage')&&!$('tutor')&&!$('jungleBoard')&&!$('gardenQuest'))lessonMusic.start(learn?.project?'studio':'lesson');
    pageTitle=current().ar;
  }else if(id==='collection'&&routeUnit?.available&&['favorites','mastered'].includes(section)){
    pageTitle=dictionary.catalog(section==='favorites'?1:2)+' · '+routeUnit.label;
  }else if(id==='unit'&&routeUnit){
    viewUnit(routeUnit,section);
    pageTitle=routeUnit.label;
  }else if(id==='games'||id==='words'){
    if(id==='games'&&routeUnit?.available&&(section||arg))runGame(section||arg);
    else viewUnit(routeUnit||units[1],id);
    pageTitle=id==='games'?'ألعابي':'قاموسي';
  }else if(id==='tests'){
    pageTitle='اختبار الوحدات';
    if(validExam)beginTest();
    else if(arg==='choose')chooseTest();
    else testMenu();
  }else if(id==='review'&&reviewCount()){
    step=0;
    review=data.review.slice();
    showStep();
    pageTitle='مراجعة أخطائي';
  }else if(id==='awards'||id==='review'){
    achievements();
    pageTitle='إنجازاتي';
  }else home();
  document.title='موشي | '+pageTitle;
  window.scrollTo(0,dictionary.position());
}


app.addEventListener('click',event=>{
 const btn=event.target.closest('[data-do]');if(!btn)return;
 const [cmd,param,param2]=btn.dataset.do.split('/'),i=Number(param);
 if(cmd.startsWith('lex'))return dictionary.action(cmd,i,btn);
 switch(cmd){
 case 'print':window.print();break;
 case 'screen':isFullscreen()?leaveFullscreen():enterFullscreen(false);break;
 case 'music':if($('stage'))cinema.music();else lessonMusic.toggle();break;
 case 'activityHelp':activityHelp.request();break;
 case 'poll':case 'cartAdd':case 'cartMinus':case 'riverWord':tripActivities.action(cmd,i,btn);break;
 case 'reviewSound':speak(btn.textContent,btn);break;
 case 'capital':capitals.fix(btn);break;
 case 'drink':chooseDrink(i,btn);break;
 case 'previewInvite':invitation.preview();break;
 case 'rule':chooseRule(i,btn);break;
 case 'makePoster':showPoster();break;
 case 'editPoster':lessonMusic.start('studio');showStep();break;
 case 'themePoster':setPosterStyle('paper',i);break;
 case 'stampPoster':setPosterStyle('stamp',i);break;
 case 'hear':case 'hearSlow':speak(clue,btn,cmd==='hearSlow');break;
 case 'showClue':if(!$('clueText').textContent){$('clueText').textContent=clue;reading?.reveal()}break;
 case 'picture':activityHelp.clear();selectPicture(i,btn);break;
 case 'hearItem':speak(packingList[i],btn);break;
 case 'retryTest':beginTest();break;
 case 'skip':
 case 'next':
 if(cmd==='skip'){
   if(learn||correct||errorsThisStep<3)return;
   progress(step+1);
 }else if(!learn&&!correct)return;
 if(learn?.project){
   if(unitNo!==4&&(!$('exhibit')||(unitNo===1&&data.poster?.length!==5)))return;
   lessonMusic.start();
 }
 if(learn)progress(step+1);
 if(exam){step++;if(step===exam.questions.length)finishTest();else showStep();break}
 if(++step>=(review?review.length:totalSteps()))finish();else showStep();break;
 case 'taleMemory':
   if(moshiTales.applies())moshiTales.open('memory',friendsTale.memory[step-current().learn.length]);
   break;
 case 'prev':
   if(moshiTales.applies()&&step===current().learn.length){moshiTales.open('bridge');break}
   if(step>0){--step;showStep()}break;
 case 'seeCertificate':app.querySelector('.diploma').scrollIntoView({block:'start'});break;
 case 'translate':{
   const el=$('arabicPrompt');
   el.hidden=!el.hidden;
   btn.textContent=el.hidden?'إظهار الترجمة':'إخفاء الترجمة';
   btn.setAttribute('aria-expanded',String(!el.hidden));break;
 }
 case 'hearAnswer':speak(answerVoice(quiz),btn);break;
 case 'read':case 'slow':speak(learn?learn.e:quiz.e.replace('___',quiz.correct),btn,cmd==='slow');break;
 case 'change':
 activityHelp.clear();stop();now=60+(now-60+i+720)%720;$('clockbox').innerHTML=clockControls(!game&&!!learn);document.querySelector('[data-do="change/'+param+'"]')?.focus({preventScroll:true});break;
 case 'sayTime':speak(timeText(now),btn);break;
 case 'number':$('numberText').textContent=hundreds[i];speak(hundreds[i],btn);break;
 case 'answer':
 if(correct)return;
 btn.classList.add(order[i]===quiz.correct?'right':'wrong');
 if(order[i]!==quiz.correct){
   btn.disabled=true;
   setTimeout(()=>{if(btn.isConnected&&!correct){btn.disabled=false;btn.classList.remove('wrong')}},650);
 }
 feedback(order[i]===quiz.correct);break;
 case 'pair':choosePair(btn,i,+param2);break;
 case 'pick':case 'undo':
 if(correct)return;
 if(cmd==='pick')picked.push(i);else picked.splice(i,1);
 $('arrange').innerHTML=arrange();$('feedback').textContent='';$('feedback').className='';break;
 case 'verify':
 if(quiz.setTime)feedback(now===quiz.setTime);
 else if(picked.length!==order.length){
   if(picked.length)feedback(false,'استخدم كلّ الكلمات أولًا.');
   else notice('اختر الكلمات بالترتيب أولًا.');
 }
 else feedback(picked.map(j=>order[j]).join(' ')===quiz.e,'جرّب البدء بهذه الكلمات '+quiz.e.split(' ').slice(0,2).join(' ')+' …');
 break;
 case 'restart':runGame(game);break;
 case 'another':if(correct)newRound();break;
 case 'spin':spin();break;
 case 'numPick':gameFeedback(i===target,btn);break;
 case 'soundTime':speak(timeText(target),btn);break;
 case 'timeCheck':gameFeedback(now===target);break;
 case 'flip':flip(btn,i);break;
 }
});
addEventListener('hashchange',route);
addEventListener('pagehide',stop);
topbar();route();

