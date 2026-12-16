const $=id=>document.getElementById(id);
const app=$('app');
const symbols={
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
const names=[['home','book','دروسي'],['games','game','ألعابي'],['words','library','قاموسي'],['awards','trophy','إنجازاتي']];
$('nav').innerHTML=names.map(([route,i,title])=>'<a id="n-'+route+'" href="#'+route+'">'+icon(i,22)+title+'</a>').join('');
let data={stars:Array(8).fill(0),pos:Array(8).fill(0),review:[],on:true,last:0};
let saved=true;
try{Object.assign(data,JSON.parse(localStorage.getItem("moshi-v1")||'{}'))}catch(err){saved=false}
const persist=()=>{try{localStorage.setItem('moshi-v1',JSON.stringify(data))}catch{saved=false}topbar()};
const total=()=>data.stars.reduce((a,b)=>a+b,0);
const done=()=>data.stars.filter(n=>n===3).length;
function topbar(){
 $('score').innerHTML=icon('star',25)+'<b>'+total()+'</b>';
 $('score').ariaLabel='إنجازاتي، '+total()+' نجمة';
 $('audioBtn').innerHTML=icon(data.on?'sound':'mute');
 $('audioBtn').ariaLabel=$('audioBtn').title=data.on?'كتم الصوت':'تشغيل الصوت';
}
let toast;
function notice(t){clearTimeout(toast);$('notice').textContent=t;$('notice').className='show';toast=setTimeout(()=>$('notice').className='',2600)}
$('audioBtn').onclick=()=>{stop();data.on=!data.on;persist();notice(data.on?'الصوت مفعّل':'كتمت الصوت. اضغط على مكبّر الصوت لسماع النطق.')};
let player=new Audio(),audioMark=0,toneCtx;
function stop(){audioMark++;player.pause();window.speechSynthesis?.cancel();document.querySelectorAll('.speaking').forEach(b=>b.classList.remove('speaking'))}
function speak(text,btn,slow=false,explicit=true){
 stop();if(!data.on){if(!explicit)return;data.on=true;persist()}
 const id=audioMark;
 const end=()=>{if(id===audioMark)btn?.classList.remove('speaking')};
 const fallback=()=>{if(id!==audioMark)return;if(!window.speechSynthesis){end();notice('تعذّر تشغيل الصوت، تحقّق من الاتصال وحاول مجددًا.');return}
 const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=slow?.63:.86;u.onend=end;u.onerror=end;speechSynthesis.speak(u)};
 btn?.classList.add('speaking');
 if(speech[text]===undefined)return fallback();
 player.src='audio/'+speech[text]+'.mp3';player.playbackRate=slow?.74:1;player.onended=end;player.play().catch(fallback);
}
function tone(good=true){
 if(!data.on)return;
 try{toneCtx??=new (window.AudioContext||window.webkitAudioContext)();toneCtx.resume();
 (good?[523,659,784]:[370,311]).forEach((f,i)=>{const osc=toneCtx.createOscillator(),gn=toneCtx.createGain(),t=toneCtx.currentTime+i*.085;
 osc.frequency.value=f;gn.gain.setValueAtTime(.001,t);gn.gain.exponentialRampToValueAtTime(.07,t+.015);gn.gain.exponentialRampToValueAtTime(.001,t+.19);osc.connect(gn);gn.connect(toneCtx.destination);osc.start(t);osc.stop(t+.2)});
 }catch{}
}
const stars=n=>'<div class="stars" aria-label="'+n+' من 3 نجوم">'+[1,2,3].map(i=>'<span class="'+(n>=i?'won':'')+'">'+icon('star',22)+'</span>').join('')+'</div>';
function meter(n,max){return '<div class="meter" role="progressbar" aria-label="التقدّم" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+max+'"><span style="width:'+(n/max*100)+'%"></span></div>'}
function card(i){
 const lesson=lessons[i];
 return `<a href="#lesson/${i+1}" class="lessonCard">
 <div class="cover">${img(i+1)}<span class="lessonNumber">${i+1}</span></div>
 <div class="cardText"><h3>${en(lesson.en)}</h3><p>${lesson.ar}</p>${stars(data.stars[i])}</div></a>`
}
function nextIndex(){return data.stars[data.last]<3?data.last:Math.max(0,data.stars.findIndex(x=>x<3))}
function home(){
 const next=nextIndex(),complete=done()===8;
 app.innerHTML=`<section class="hero"><div class="sky"></div>${img('flight','flight')}
 <div class="hello"><div class="tag">${icon('book',19)} الوحدة الثانية <span></span>${en('Unit 2')}</div>
 <h1>رحلة حول العالم</h1>
 <p>تعلّم الإنجليزية مع موشي واجمع النجوم!</p>
 <a class="primary" href="${complete?'#games':'#lesson/'+(next+1)}">${icon('play',23)} ${complete?'العب مع موشي':(data.pos[next]||done())?'أكمل الرحلة':'ابدأ الرحلة'}</a></div></section>
 <section><div class="sectionTitle"><h2>${icon('book',30)}دروس الوحدة</h2>
 <div class="summary">${done()} من 8 دروس ${meter(done(),8)}</div></div>
 <div class="grid">${lessons.map((l,i)=>card(i)).join('')}</div></section>`;
}
const title=(heading,i,desc)=>'<div class="heading"><h1>'+icon(i,36)+heading+'</h1><p>'+desc+'</p></div>';
let wordList=[],filterIndex=-1;
function dict(){
 wordList=lessons.flatMap((l,i)=>l.words.map(([e,a])=>({e,a,i})));
 filterIndex=-1;
 app.innerHTML=title('قاموسي','library','ابحث بالعربية أو الإنجليزية، واضغط على الكلمة لتسمعها.')+
 '<label class="search">'+icon('search')+'<input type="search" id="find" placeholder="ابحث عن كلمة..." aria-label="ابحث عن كلمة"></label>'+
 '<div class="filters">'+['كل الدروس',...lessons.map((l,i)=>'الدرس '+(i+1))].map((s,i)=>act('filter/'+(i-1),s,'filter')).join('')+'</div><div id="list"></div>';
 $('find').oninput=drawWords;drawWords()
}
function drawWords(){
 const val=$('find').value.toLowerCase().trim().replace(/[ًَُِّْ]/g,'');
 document.querySelectorAll('.filter').forEach((x,i)=>x.classList.toggle('active',filterIndex===i-1));
 const seen=new Set();
 $('list').innerHTML=wordList.map(({e,a,i},j)=>{
 if((i!==filterIndex&&filterIndex!==-1)||seen.has(e)||!(e+' '+a).toLowerCase().replace(/[ًَُِّْ]/g,'').includes(val))return '';
 seen.add(e);return act('word/'+j,'<span class="smallSound">'+icon('sound',21)+'</span><div>'+en(e)+'<span>'+a+'</span></div>','word')
 }).join('')||'<p class="empty">لم أجد هذه الكلمة. جرّب كلمة أخرى.</p>';
}
const reviewCount=()=>data.review.length;
function awards(){
 app.innerHTML=title('إنجازاتي','trophy',saved?'يحفظ موشي تقدّمك في هذا المتصفّح على هذا الجهاز.':'التخزين غير متاح في هذا المتصفّح. سيبقى التقدّم حتى تعيد تحميل الصفحة.')+
 '<div class="stats"><div>'+img('moshi')+'<div><b>'+done()+' من 8</b>دروس مكتملة</div></div><div><span class="won">'+icon('star',58)+'</span><div><b>'+total()+' من 24</b>نجمة جمعتها</div></div></div>'+
 '<div class="callout"><div><h2>'+(done()===8?'أحسنت، أكملت الوحدة!':'كيف أجمع النجوم؟')+'</h2><p>نجمة عند إنهاء بطاقات الدرس، والثانية في منتصف التمارين، والثالثة عند حلّها كلّها.</p></div>'+
 (reviewCount()?'<a href="#review" class="primary">راجع أخطائي ('+reviewCount()+')</a>':'')+'</div>'+
 '<div class="awards">'+lessons.map((l,i)=>'<a href="#lesson/'+(i+1)+'">'+img(i+1)+'<div><b>'+l.ar+'</b>'+meter(data.pos[i],l.learn.length+l.quiz.length)+'</div>'+stars(data.stars[i])+'</a>').join('')+'</div>'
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
function visual(name){
 if(!name)return '';
 const [kind,v]=String(name).split(':');
 if(kind==='clock')return clock(+v);
 if(kind==='interactive')return '<div id="clockbox">'+clockControls()+'</div>';
 if(kind==='flag')return '<div class="flagPic" role="img" aria-label="علم البلد">'+img('flags/'+v)+'</div>';
 if(kind==='numbers')return '<div class="numbers">'+hundreds.map((n,i)=>act('number/'+i,100*(i+1),'num')).join('')+'</div>';
 if(kind==='table3'||kind==='table7'){
 const third=kind==='table3';
 return '<table><caption>بحسب جدول الكتاب في الصفحة '+(third?'26':'34')+'</caption><thead><tr><th></th><th>Iraq</th><th>'+(third?'England':'The United States')+'</th></tr></thead><tbody><tr><th>الصيف</th><td>'+(third?'43':'40')+'°C</td><td>'+(third?'19':'27')+'°C</td></tr><tr><th>الشتاء</th><td>24°C</td><td>'+(third?'7':'11')+'°C</td></tr><tr><th>سكّان العاصمة</th><td>7.7 million</td><td>'+(third?'9.6 million':'700,000')+'</td></tr></tbody></table>';
 }
 return img(name,'lessonArt')
}
let li=0,step=0,review=null,game='',quiz,learn,round,correct,ready,order,selected,matched,picked,wrong,spinning=false;
const current=()=>lessons[li];
const totalSteps=()=>current().learn.length+current().quiz.length;
const quizId=()=>review?review[step]:li+':'+(step-current().learn.length);
function startLesson(index){
 li=index;data.last=li;step=data.pos[li]===totalSteps()?0:data.pos[li];persist();showStep();
}
function showStep(){
 stop();now=180;correct=false;wrong=false;orderedReset();
 if(review){let [i,j]=review[step].split(':').map(Number);li=i;learn=null;quiz=current().quiz[j]}
 else {learn=current().learn[step];quiz=current().quiz[step-current().learn.length]}
 const max=review?review.length:totalSteps(),l=current(),part=review?'مراجعة أخطائي':learn?(li===7?'وقت القصّة':'تعلّم'):'تدرّب';
 const detail=review?'':en(l.en);
 app.innerHTML=`<section class="activity">
 <div class="activityHead"><a class="iconBtn" href="#${review?'awards':'home'}" aria-label="خروج">${icon('close')}</a>
 <b>${part}</b>${meter(step,max)}<b dir="ltr">${step+1} / ${max}</b></div>
 <div class="board"><div class="miniTitle">${review?l.ar:'الدرس '+(li+1)} ${detail}</div>
 ${learn?renderLearn():renderQuiz()}
 <div id="feedback" role="status"></div>
 <div class="actions">${step?act('prev','السابق','plain'):''}
 ${learn?act('next',step===l.learn.length-1?'ابدأ التمارين':'التالي','primary'):act('next',step===max-1?'النتيجة':'التالي','primary','hidden id="advance"')}
 </div></div></section>`;
 window.scrollTo(0,0);
}
function orderedReset(){order=[];selected=null;matched=[];picked=[];ready=true}
const audioButtons=()=>'<div class="audioGroup">'+act('read',icon('sound',23)+'استمع','listen')+act('slow',icon('ear',22)+'ببطء','listen slow')+'</div>';
function renderLearn(){return '<div class="study">'+visual(learn.art)+'<h2>'+en(learn.e)+'</h2><p class="meaning">'+learn.a+'</p>'+audioButtons()+(learn.note?'<p class="hint">'+learn.note+'</p>':'')+'</div>'}
function renderQuiz(){
 let html='<h2>'+quiz.prompt+'</h2>';
 if(quiz.pairs){
 const items=quiz.pairs.map((_,i)=>i);
 return html+'<div class="pairs" dir="ltr">'+[0,1].map(i=>'<div>'+shuffle(items).map(j=>act('pair/'+i+'/'+j,'<bdi>'+quiz.pairs[j][i]+'</bdi>','choice','id="pair'+i+j+'"')).join('')+'</div>').join('')+'</div>';
 }
 if(quiz.art)html+='<div class="promptArt">'+visual(quiz.art)+'</div>';
 if(quiz.words){
 order=shuffle(quiz.words);if(order.join(' ')===quiz.e)order.reverse();
 return html+'<p class="meaning">'+quiz.a+'</p><div id="arrange">'+arrange()+'</div>'+act('verify','تحقّق','primary small');
 }
 if(quiz.audio)html+=audioButtons();
 else if(quiz.e)html+='<div class="question">'+en(quiz.e)+(!quiz.e.includes('___')?act('read',icon('sound',21),'iconBtn','aria-label="استمع"'):'')+'</div>';
 if(quiz.setTime)return html+'<div id="clockbox">'+clockControls(false)+'</div>'+act('verify','تحقّق','primary small');
 order=shuffle([quiz.correct,...quiz.others]);
 return html+'<div class="answers">'+order.map((t,i)=>act('answer/'+i,'<bdi>'+t+'</bdi>','choice')).join('')+'</div>';
}
function arrange(){return '<div class="sentence" dir="ltr">'+(picked.length?picked.map((w,i)=>act('undo/'+i,en(order[w]),'chip')).join(''):'<span dir="rtl">اضغط على الكلمات بالترتيب</span>')+'</div><div class="pieces" dir="ltr">'+order.map((w,i)=>act('pick/'+i,en(w),'chip',picked.includes(i)?'disabled':'')).join('')+'</div>'}
function progress(n){
 if(review)return;
 const l=current();data.pos[li]=Math.max(n,data.pos[li]);
 const solved=data.pos[li]-l.learn.length;
 data.stars[li]=solved<0?0:solved>=l.quiz.length?3:solved>=Math.ceil(l.quiz.length/2)?2:1;
 persist();
}
function feedback(win,extra=''){
 if(correct)return;
 stop();correct=win;tone(win);
 const id=quizId(),f=$('feedback');
 if(!win){
 wrong=true;if(!data.review.includes(id))data.review.push(id);persist();
 f.className='try';f.textContent='حاول مرّة أخرى. '+(extra||quiz.hint||'ابحث عن الكلمتين المتطابقتين.');
 }else{
 if(!wrong||review)data.review=data.review.filter(r=>r!==id);
 progress(step+1);persist();
 f.className='ok';f.innerHTML=icon('check',22)+'أحسنت! '+(quiz.audio||quiz.words||quiz.e?.includes('___')?act('read',icon('sound',20)+en(quiz.e.replace('___',quiz.correct)),'repeat'):'');
 $('advance').hidden=false;
 document.querySelectorAll('.choice,.chip,[data-do="verify"],.adjust button').forEach(b=>b.disabled=true);
 }
 requestAnimationFrame(()=>{(win?$('advance'):f)?.scrollIntoView({block:'nearest',behavior:'smooth'})})
}
function choosePair(btn,i,j){
 if(!ready||correct||matched.includes(j))return;
 if(!selected||selected.i===i){selected?.btn.classList.remove('chosen');selected={i,j,btn};btn.classList.add('chosen');return}
 const old=selected.btn;
 if(selected.j===j){
 matched.push(j);[btn,old].forEach(x=>{x.className='choice right';x.disabled=true});selected=null;
 if(matched.length===quiz.pairs.length)feedback(true);else {tone(true);$('feedback').textContent='';$('feedback').className=''}
 }else{
 ready=false;btn.classList.add('wrong');feedback(false,'اختر كلمة ثم ابحث عن رفيقتها في الجهة الأخرى.');
 setTimeout(()=>{if(!btn.isConnected)return;btn.classList.remove('wrong');old.classList.remove('chosen');selected=null;ready=true},570)
 }
}
function finish(){
 stop();tone(true);const next=done()===8?-1:review?nextIndex():(data.stars.findIndex((x,i)=>i>li&&x<3)+1||nextIndex()+1)-1;
 app.innerHTML='<section class="board finish">'+img('moshi')+'<h1>'+(review?'أحسنت في المراجعة!':done()===8?'أكملت الوحدة الثانية!':'أحسنت، أكملت الدرس!')+'</h1>'+(!review?stars(data.stars[li]):'')+
 '<p>'+(review?'أعدت حلّ '+review.length+' من التمارين.':'أكملت '+done()+' من 8 دروس وجمعت '+total()+' نجمة.')+'</p>'+
 '<div class="finishbuttons">'+(reviewCount()?'<a class="soft" href="#review">راجع أخطائي ('+reviewCount()+')</a>':'')+
 (next!==-1?'<a class="primary" href="#lesson/'+(next+1)+'">الدرس التالي</a>':'<a class="primary" href="#awards">إنجازاتي</a>')+
 '<a class="plain" href="#home">دروسي</a></div></section>';window.scrollTo(0,0)
}

const games=[['wheel',7,'عجلة الأرقام','أدر العجلة واختر اسم العدد.'],['clock',5,'ساعة موشي','اضبط العقارب على الوقت الصحيح.'],['memory',1,'لعبة الذاكرة','طابق كل كلمة إنجليزية بمعناها.']];
function gamesPage(){app.innerHTML=title('ألعابي','game','اختر لعبة وتمرّن على ما تعلّمته.')+'<div class="games">'+games.map(([route,pic,label,desc])=>'<a href="#games/'+route+'" class="lessonCard">'+img(pic)+'<div class="cardText"><h2>'+label+'</h2><p>'+desc+'</p><span class="primary small">'+icon('play',20)+'العب</span></div></a>').join('')+'</div>'}
function wheel(){
 const colours=['#7552df','#ee5762','#3175d0','#308575','#cf4f90'];
 return '<div class="wheel"><svg dir="ltr" viewBox="-105 -105 210 210" id="disc">'+hundreds.map((s,i)=>'<g transform="rotate('+i*36+')"><path d="M0 0L-30.9 -95.11A100 100 0 0 1 30.9 -95.11Z" fill="'+colours[i%5]+'" stroke="white"/><text y="-65" fill="white" text-anchor="middle" font-size="14" font-weight="900">'+(i+1)*100+'</text></g>').join('')+'<circle r="12" fill="#ffcd36" stroke="white" stroke-width="3"/></svg></div>'
}
let target,gameScore,openCards=[],deck=[],tries,deckMatch;
function runGame(id){
 let option=games.find(g=>g[0]===id);if(!option){gamesPage();return}
 game=id;gameScore=0;round=0;spinning=false;ready=true;
 app.innerHTML='<div class="activity"><div class="activityHead"><a class="iconBtn" href="#games" aria-label="خروج">'+icon('close')+'</a><b>'+option[2]+'</b><span id="points"></span></div><div class="board gameboard" id="gameboard"></div></div>';newRound()
}
function newRound(){
 stop();correct=false;ready=true;round++;
 const targetBoard=$('gameboard');
 $('points').textContent='النتيجة '+gameScore+' / 5';
 if(round>5){
 targetBoard.innerHTML=img('moshi','smallCat')+'<h2>أحسنت، أكملت خمس جولات!</h2><p>أجبت من أول محاولة في '+gameScore+' من 5 جولات.</p>'+act('restart','العب من جديد','primary');return;
 }
 wrong=false;
 if(game==='memory'){
 tries=0;deckMatch=0;openCards=[];
 const pairs=shuffle(lessons.flatMap(x=>x.words).filter(([e,a])=>e.length<12&&a.length<12&&/^[a-zA-Z]/.test(e))).reduce((acc,pair)=>acc.length<6&&!acc.some(([e,a])=>e===pair[0]||a===pair[1])?[...acc,pair]:acc,[]);
 deck=shuffle(pairs.flatMap(([e,a],i)=>[{id:i,t:e,e},{id:i,t:a,e}]));
 $('points').textContent='المحاولات 0';
 targetBoard.innerHTML='<h2>اعثر على الكلمة ومعناها</h2><div class="deck">'+deck.map((item,i)=>act('flip/'+i,'؟','tile','aria-label="بطاقة '+(i+1)+'"')).join('')+'</div>';
 }else{
 const inner=game==='wheel'?wheel()+'<div id="gamePick">'+act('spin','أدر العجلة','primary small')+'</div>':clockGame();
 targetBoard.innerHTML='<h2>الجولة '+round+' من 5</h2>'+inner+'<div id="feedback" role="status"></div>'+act('another',round===5?'النتيجة':'الجولة التالية','primary small','hidden id="advance"');
 }
}
function clockGame(){
 now=180;target=shuffle([90,150,210,240,300,360,455,480,495,525,615,665,720,750])[0];
 return '<p>اضبط الساعة على هذا الوقت</p>'+act('soundTime',icon('sound',20)+en(timeText(target)),'sayTime')+'<div id="clockbox">'+clockControls(false)+'</div>'+act('timeCheck','تحقّق','primary small')
}
function spin(){
 if(spinning)return;spinning=true;tone(true);target=Math.floor(Math.random()*10);
 const disc=$('disc');$('gamePick').innerHTML='<p>أيّ عدد ستختار العجلة؟</p>';
 disc.style.transform='rotate('+(1800-target*36)+'deg)';
 setTimeout(()=>{
 if(!disc.isConnected)return;
 spinning=false;order=shuffle([target,...shuffle(hundreds.map((n,i)=>i).filter(i=>i!==target)).slice(0,2)]);
 $('gamePick').innerHTML='<p>ما اسم العدد '+(target+1)*100+' بالإنجليزية؟</p><div class="answers">'+order.map(i=>act('numPick/'+i,en(hundreds[i]),'choice')).join('')+'</div>'
 },matchMedia('(prefers-reduced-motion: reduce)').matches?80:2160)
}
function gameFeedback(ok,button){
 if(correct)return;correct=ok;
 const f=$('feedback');f.className=ok?'ok':'try';button?.classList.add(ok?'right':'wrong');
 if(!ok){tone(false);wrong=true;f.textContent=game==='clock'?'حاول من جديد. اضبط الساعة على '+printTime(target):'حاول مرة أخرى، واستمع إلى العدد.';if(game==='wheel')speak(hundreds[target],null,false,false);return}
 if(!wrong)gameScore++;
 $('points').textContent='النتيجة '+gameScore+' / 5';
 f.innerHTML=icon('check',22)+'إجابة صحيحة!';
 if(game==='wheel')speak(hundreds[target],null,false,false);else tone(true);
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
 if(deckMatch===6)$('gameboard').insertAdjacentHTML('beforeend','<p class="ok">رائع! وجدت الأزواج الستّة في '+tries+' محاولة.</p>'+act('restart','العب من جديد','primary small'));
 }else{
 ready=false;setTimeout(()=>{if(!btn.isConnected)return;cards.forEach(({btn})=>{btn.textContent='؟';btn.classList.remove('up');btn.disabled=false;btn.ariaLabel='بطاقة مخفيّة'});ready=true},1000)
 }
}
function route(){
 stop();review=null;game='';const [id,arg]=location.hash.slice(1).split('/');
 const tab=({lesson:'home',review:'awards'})[id]||id||'home';
 for(const [route] of names){const a=$('n-'+route);a.classList.toggle('active',route===tab);if(route===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(id==='lesson'&&lessons[+arg-1])startLesson(+arg-1);
 else if(id==='games')arg?runGame(arg):gamesPage();
 else if(id==='words')dict();
 else if(id==='awards'||id==='review'&&!reviewCount())awards();
 else if(id==='review'){step=0;review=data.review.slice();showStep()}
 else home();
 document.title='موشي | '+(id==='lesson'?current().ar:names.find(x=>x[0]===tab)?.[2]||'الوحدة الثانية');
 window.scrollTo(0,0)
}
app.addEventListener('click',event=>{
 const btn=event.target.closest('[data-do]');if(!btn)return;
 const [cmd,param,param2]=btn.dataset.do.split('/'),i=Number(param);
 switch(cmd){
 case 'next':
 if(!learn&&!correct)return;
 if(learn)progress(step+1);
 if(++step>=(review?review.length:totalSteps()))finish();else showStep();break;
 case 'prev':if(step>0){--step;showStep()}break;
 case 'read':case 'slow':speak(learn?learn.e:quiz.e.replace('___',quiz.correct),btn,cmd==='slow');break;
 case 'change':
 stop();now=60+(now-60+i+720)%720;$('clockbox').innerHTML=clockControls(!game&&!!learn);document.querySelector('[data-do="change/'+param+'"]')?.focus({preventScroll:true});break;
 case 'sayTime':speak(timeText(now),btn);break;
 case 'number':speak(hundreds[i],btn);break;
 case 'filter':filterIndex=i;drawWords();break;
 case 'word':speak(wordList[i].e,btn);break;
 case 'answer':
 if(correct)return;
 btn.classList.add(order[i]===quiz.correct?'right':'wrong');btn.disabled=true;feedback(order[i]===quiz.correct);break;
 case 'pair':choosePair(btn,i,+param2);break;
 case 'pick':case 'undo':
 if(correct)return;
 if(cmd==='pick')picked.push(i);else picked.splice(i,1);
 $('arrange').innerHTML=arrange();$('feedback').textContent='';$('feedback').className='';break;
 case 'verify':
 if(quiz.setTime)feedback(now===quiz.setTime);
 else if(picked.length!==order.length)notice('استخدم كلّ الكلمات أولًا.');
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

