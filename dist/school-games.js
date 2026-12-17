const schoolGames=[
  ['friends','lesson-friends','مَن أنا؟','استمع إلى الصديق واكتشف اسمه.'],
  ['playground','lesson-roundabout','أين ألعب؟','اسمع الحركة واختر لعبتها.'],
  ['pack','lesson-packing','جهّز حقيبتي','اجمع أدوات المدرسة من الصور.'],
  ['safety','lesson-rules','حارس الساحة','ميّز التصرّف الآمن من الخطر.']
];
const safetyChoices=[
  ['Do not stand on the swing.',true,'swing','اجلس على الأرجوحة.'],
  ['Stand on the swing.',false,'swing','الوقوف على الأرجوحة خطر.'],
  ['Do hold on with both hands.',true,'roundabout','تمسّك بيديك الاثنتين.'],
  ['Do spin too fast on the roundabout.',false,'roundabout','تجنّب الدوران السريع.'],
  ['Do not push.',true,'ladder','انتظر دورك.'],
  ['Do climb the ladder slowly.',true,'ladder','اصعد بهدوء.'],
  ['Do not balance on one leg.',true,'bars','حافظ على توازنك بكلتا ساقيك.'],
  ['Run in the classroom.',false,'school','امشِ بهدوء داخل الصف.'],
  ['Drop litter.',false,'bin','ارمِ النفايات في السلّة.'],
  ['Push pupils.',false,'stop','حافظ على مسافة آمنة.']
];
let challenges=[],clue='',gameHint='',packingList=[],bagItems=[];
function prepareSchoolGame(){
  if(game==='friends')challenges=shuffle(friends);
  if(game==='playground')challenges=shuffle(playground);
  if(game==='safety')challenges=shuffle(safetyChoices);
  if(game==='pack')challenges=Array.from({length:5},()=>shuffle(supplies).slice(0,6));
}
function gameButtons(options,showLabels){
  return '<div class="pictureChoices">'+options.map((key,index)=>{
    const label=showLabels?en(key):'';
    return act('picture/'+index,img(picName(key))+label,'choice','aria-label="'+key+'"');
  }).join('')+'</div>';
}
function packPrompt(){
  return '<div class="bagList">'+packingList.map(name=>{
    const packed=bagItems.includes(name);
    return act('hearItem/'+packingList.indexOf(name),icon(packed?'check':'sound',20)+en(name),packed?'packed':'listen');
  }).join('')+'</div>';
}
function schoolRound(){
  const challenge=challenges[round-1];
  const replay=act('hear',icon('sound',24)+'استمع','listen');
  if(game==='pack'){
    order=challenge.map(item=>item[0]);
    packingList=shuffle(order).slice(0,3);
    bagItems=[];
    gameHint='اضغط على اسم الأداة لتسمعها، ثم اختر صورتها.';
    return '<p>ضع الأدوات الثلاث في الحقيبة</p><div id="packed">'+packPrompt()+'</div>'+
      gameButtons(order,false)+'<div id="myBag">'+img('4')+'</div>';
  }
  if(game==='safety'){
    const [phrase,safe,picture,hint]=challenge;
    clue=phrase;
    gameHint=hint;
    target=safe?0:1;
    return '<p>هل هذه النصيحة آمنة؟</p>'+img(picName(picture),'lessonArt')+
      '<div class="question">'+en(clue)+replay+'</div><div class="answers">'+
      act('picture/0','آمنة','choice')+act('picture/1','خطرة','choice')+'</div>';
  }
  const who=game==='friends';
  const [answer,meaning,action,translation]=challenge;
  clue=who?meaning:action;
  gameHint=who?action:translation;
  const items=who?['Yousif','Karim','Nadia','Lina']:playground.map(row=>row[0]);
  order=shuffle([answer,...shuffle(items.filter(item=>item!==answer)).slice(0,who?3:2)]);
  target=order.indexOf(answer);
  return '<div class="clue">'+replay+act('hearSlow',icon('ear',20)+'ببطء','listen slow')+
    act('showClue','أظهر الجملة','plain')+'</div><div id="clueText" dir="ltr"></div>'+gameButtons(order,who);
}
function selectPicture(index,button){
  if(correct||button.disabled)return;
  if(game!=='pack'){
    gameFeedback(index===target,button);
    return;
  }
  const name=order[index];
  if(!packingList.includes(name)){
    gameFeedback(false,button);
    return;
  }
  if(bagItems.includes(name))return;
  bagItems.push(name);
  button.classList.add('right');
  button.disabled=true;
  $('packed').innerHTML=packPrompt();
  $('myBag').insertAdjacentHTML('beforeend',img(picName(name)));
  if(bagItems.length===packingList.length)gameFeedback(true);
  else{
    $('feedback').textContent='';
    $('feedback').className='';
    speak(name,null,false,false);
  }
}
