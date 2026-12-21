// The two opening scenes lead into the same board offered in Games.
finales[4]={
 name:'مغامرة موشي',symbol:'🌿',route:'jungle',badge:'مستكشف الأدغال',title:'Snakes and Ladders',
 scenes:trekScenes,stage:jungleArt,starts:[0,5],projectAt:10,phases:3,voice:'trek',score:'canopy',rate:.85,
 callToAction:'العب مع موشي',
 words:{welcome:'أهلًا بك',jungle:'الأدغال',look:'انظر',little:'صغير',cat:'قطّ',has:'لديه',map:'خريطة',can:'تستطيع',see:'ترى',
 golden:'ذهبية',star:'نجمة',roll:'ارمِ',dice:'النرد',count:'عُدّ',squares:'المربّعات',one:'واحد',two:'اثنان',three:'ثلاثة',four:'أربعة',
 at:'إلى',picture:'صورة',say:'قُل',word:'كلمة',ladder:'سلّم',lets:'هيّا بنا',climb:'تسلّق',up:'إلى الأعلى',oh:'أوه',snake:'ثعبان',
 slide:'انزلق',down:'إلى الأسفل',its:'الخاص به',tail:'ذيل',try:'حاول',again:'مجددًا',do:'تفعل',it:'ذلك',reach:'صِل إلى',win:'تَفوز',game:'لعبة'}
};
const jungleGame=(()=>{
 const {box,head,ladder}=jungleArt;
 const {at,many,path,circle}=vectors;
 const tiles=[
  ['map','revision/map','خريطة'],['water','fair/water','ماء'],['slide','lesson-slide','زلّاقة'],['ladder','lesson-ladder','سلّم'],['mountain','mountain','جبل'],
  ['pizza','fair/pizza','بيتزا'],['water','fair/water','ماء'],['socks','lesson-socks','جوارب'],['pencil','lesson-pencil','قلم رصاص'],['T-shirt','fair/t-shirt','قميص'],
  ['old man','lex/old-man','رجل مسنّ'],['giraffe','lesson-giraffe','زرافة'],['cookies','fair/cookies','بسكويت'],['ladder','lesson-ladder','سلّم'],['cakes','fair/cakes','كعكات'],
  ['mouse','mouse','فأر'],['snake','revision/snake','ثعبان'],['cat','revision/cat','قطّ'],['ladder','lesson-ladder','سلّم'],['pencil sharpener','revision/sharpener','مبراة'],
  ['snake','revision/snake','ثعبان'],['running','fair/running','الركض'],['sandwiches','fair/sandwiches','شطائر'],['ladder','lesson-ladder','سلّم'],['bird','lex/dove','طائر'],
  ['baby','lex/baby','رضيع'],['snake','revision/snake','ثعبان'],['milk','fair/milk','حليب'],['elephant','lex/elephant','فيل'],['star','revision/star','نجمة']
 ];
 const jumps={4:12,14:25,19:29,17:6,21:2,27:13};
 const curves={17:'M350 250 C425 270 371 378 455 393 Q491 415 450 450',
  21:'M50 150 C-20 261 135 330 56 429 Q3 538 150 550',27:'M350 50 C209 53 350 319 250 350'};
 function xy(n){
  const row=Math.floor((n-1)/5),offset=(n-1)%5;
  return [50+100*(row%2?4-offset:offset),550-row*100];
 }
 function obstacle(n){
  const [x,y]=xy(n),[x2,y2]=xy(jumps[n]);
  if(curves[n]){
   const d=curves[n];
   return path(d,'none','#156255',21)+path(d,'none','#37ce8a',16)+
    path(d,'none','#d7fa78',15).replace('<path','<path stroke-dasharray="1 21"')+
    at(x,y,head(),n===17?10:-12,.45);
  }
  const length=Math.hypot(x2-x,y2-y);
  const scale=n===19?.22:.27;
  return at(n===19?x-14:x,y,ladder(length/scale),Math.atan2(x2-x,y-y2)*180/Math.PI,scale);
 }
 function board(){
  const colours=['#fff1be','#c4f8e6','#ffe1e7','#cdeeff','#e9dbff'];
  // Use the open side of a square when a ladder or a snake passes through it.
  const offsets={2:[12,-18,45],6:[-16,22,59],8:[21,-24,47],10:[16,8,56],11:[-17,9,52],
   12:[20,-24,46],13:[-16,26,56],16:[11,8,65],20:[14,12,55],22:[24,9,78],25:[24,-23,40],29:[21,-19,44]};
  return '<div id="jungleBoard" dir="ltr" role="img" aria-label="لوحة السلالم والثعابين">'+
   '<svg viewBox="0 0 500 600" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">'+jungleArt.defs+
   many(30,i=>{
    const n=i+1,[x,y]=xy(n);
    const paint=colours[(i+2*Math.floor(i/5))%5];
    const [dx,dy,w]=offsets[n]||[3,8,76];
    const picture=jumps[n]?'':`<image x="${x+dx-w/2}" y="${y+dy-w/2}" width="${w}" height="${w}" href="assets/${tiles[i][1]}.svg" preserveAspectRatio="xMidYMid meet"/>`;
    return box(x-48,y-48,96,96,12,paint)+picture;
   })+Object.keys(jumps).map(Number).map(obstacle).join('')+
   many(30,i=>{
    const [x,y]=xy(i+1);
    return at(x+(i===3?28:-28),y-28,circle(0,0,16,'white')+`<text text-anchor="middle" y="7" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#283157">${i+1}</text>`);
   })+'</svg>'+img('moshi','trailToken')+'</div>';
 }
 function die(n){
  const layout=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  return '<svg class="trekDie" viewBox="0 0 60 62" role="img" aria-label="'+n+'">'+
   box(2,5,56,56,12,'#ac82ec')+box(2,1,56,55,12,'white','#865ad9',2)+
   layout[n].map(k=>circle(16+14*(k%3),14+14*Math.floor(k/3),5,n===1?'#ee475c':'#512fb0')).join('')+'</svg>';
 }
 function open(inLesson){
  stop();lessonMusic.start('game');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  app.innerHTML=`<section class="trek">
   <div class="activityHead"><a class="iconBtn" href="${unitLink(4,inLesson?'lessons':'games')}" aria-label="خروج">${icon('close')}</a>
    <b>السلالم والثعابين</b>${focusTools()}</div>
   <div class="trekLayout">
    <div class="trailFrame">${board()}</div>
    <div class="trekSide">
     <div class="trailCount">${img('revision/star')}<strong id="trailPosition"></strong>${meter(1,30)}</div>
     <section class="trekPanel" id="trekPanel" aria-live="polite"></section>
     ${inLesson?'<div class="trekLinks">'+act('prev','السابق','plain')+act('next','ابدأ التمارين','soft')+'</div>':''}
    </div>
   </div></section>`;
  const boardEl=$('jungleBoard'),token=boardEl.querySelector('.trailToken'),panel=$('trekPanel');
  let place=1,lastRoll=1,rollCount=0;
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,reduced?0:ms));
  const speakHere=(t,b)=>speak(t,b,false,true,finales[4].rate);
  function placeToken(n){
   place=n;
   const [x,y]=xy(n);
   token.style.left=x/5+'%';token.style.top=y/6+'%';
   boardEl.setAttribute('aria-label','موشي على المربّع '+n+' من 30');
   $('trailPosition').textContent=n+' / 30';
   panel.previousElementSibling.querySelector('.meter span').style.width=n/30*100+'%';
   panel.previousElementSibling.querySelector('.meter').setAttribute('aria-valuenow',n);
  }
  function rollPanel(note){
   panel.innerHTML='<div class="rollFace">'+die(lastRoll)+'<p>'+note+'</p></div><button class="primary" id="rollDie">ارمِ النرد</button>';
   $('rollDie').onclick=roll;
  }
  async function roll(){
   stop();
   const button=$('rollDie');
   if(button.disabled)return;
   button.disabled=true;
   rollCount++;
   lastRoll=1+Math.floor(Math.random()*6);
   const goal=Math.min(place+lastRoll,30);
   panel.querySelector('.rollFace').innerHTML=die(lastRoll)+'<p>إلى المربّع '+goal+'</p>';
   panel.querySelector('.trekDie').classList.add('spinningDie');
   effect('challenge');
   await wait(510);
   while(place<goal){
    if(!panel.isConnected)return;
    placeToken(place+1);
    if(!reduced)effect('tick');
    await wait(230);
   }
   if(!panel.isConnected)return;
   askTile();
  }
  function askTile(){
   const [word,art,meaning]=tiles[place-1];
   const others=shuffle([...new Set(tiles.map(row=>row[0]))].filter(w=>w!==word)).slice(0,2);
   const options=shuffle([word,...others]);
   panel.innerHTML='<div class="tilePrompt">'+img(art)+'<div><b>ما الكلمة المناسبة؟</b><button class="listen" id="trailListen">'+icon('sound',20)+'استمع</button></div></div>'+
    '<div class="trekOptions" dir="ltr">'+options.map(w=>'<button class="choice">'+en(w)+'</button>').join('')+'</div>'+
    '<div id="trailFeedback" role="status"></div><div class="trekHints"><button class="helpButton" id="trailHelp">'+img('lex/light-bulb')+'اطلب مساعدة</button><button class="soft" hidden id="passTile">تجاوز</button></div>';
   panel.scrollIntoView({block:'nearest'});
   const buttons=[...panel.querySelectorAll('.choice')];
   const right=buttons[options.indexOf(word)];
   let attempts=0;
   $('trailListen').onclick=()=>speakHere(word,$('trailListen'));
   $('trailHelp').onclick=()=>{
    right.classList.remove('hintPulse');void right.offsetWidth;right.classList.add('hintPulse');
   };
   $('passTile').onclick=()=>solve(true);
   buttons.forEach(button=>button.onclick=()=>{
    if(button===right){solve(false);return}
    effect('retry');button.classList.add('wrong');
    $('trailFeedback').textContent='حاول مرّة أخرى أو استمع للكلمة.';
    if(++attempts>=3)$('passTile').hidden=false;
   });
   function solve(skipped){
    for(const button of buttons)button.disabled=true;
    right.classList.add('right');
    panel.querySelector('.trekHints').remove();
    $('trailFeedback').innerHTML=(skipped?'الكلمة هي ':'أحسنت! ')+en(word)+' · '+meaning;
    const next=document.createElement('button');
    next.className='primary';next.id='trailContinue';
    next.textContent=place===30?'وصلت!':curves[place]?'انزلق مع الثعبان':jumps[place]?'اصعد السلّم':'تابع';
    panel.append(next);
    next.scrollIntoView({block:'nearest'});
    next.onclick=()=>advance(next);
    speakHere(word,right);
   }
  }
  async function advance(button){
   if(button.disabled)return;
   button.disabled=true;
   if(place===30){
    lessonMusic.stop();
    panel.innerHTML=bubbles()+'<div class="trekPrize">'+img('cup')+'<h2>وصلت إلى النجمة!</h2><p>أكملت المغامرة في '+rollCount+' رميات.</p></div>'+
     (inLesson?'':gamesReturn())+'<button class="soft" id="againTrail">العب من جديد</button>';
    $('againTrail').onclick=()=>open(inLesson);
    celebrate();return;
   }
   const dest=jumps[place];
   if(dest){
    const snake=dest<place;
    const link=curves[place];
    effect(snake?'back':'awards');
    panel.innerHTML='<p>'+(snake?'انزلق إلى ':'اصعد إلى ')+dest+'</p>';
    // Follow the same cubic and quadratic curves used to draw the snake.
    const track=link&&[...boardEl.querySelectorAll('path')].find(el=>el.getAttribute('d')===link);
    if(!reduced&&token.animate&&track?.getPointAtLength){
     const points=Array.from({length:31},(_,i)=>{
      const pt=track.getPointAtLength(track.getTotalLength()*i/30);
      return {left:pt.x/5+'%',top:pt.y/6+'%'};
     });
     token.animate(points,{duration:820,easing:'ease-in-out'});
     token.classList.add('jumpToken');placeToken(dest);
    }else{
     token.classList.add('longJump');placeToken(dest);
    }
    await wait(850);
    if(!panel.isConnected)return;
    token.classList.remove('jumpToken','longJump');
   }
   rollPanel('دورك من جديد!');
  }
  placeToken(1);rollPanel('صِل إلى النجمة! اصعد السلّم وانزلق مع الثعبان.');
  window.scrollTo(0,0);
 }
 return {open};
})();
