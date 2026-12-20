// Each introduction has its own timed cues, board and ungraded questions.
const tutorLessons=(()=>{
 const timeline=track=>{
  const words=Object.fromEntries(track.lines.map(line=>[line.key,line.words]));
  return {words,begins:(key,i=0)=>words[key][i][1]};
 };
 const mark=text=>'<span class="tutorGold">'+text+'</span>';
 const chip=text=>'<span class="tutorChip">'+text+'</span>';
 function comparisons(){
  const titles=['مَن أطول؟','كيف نقارن؟','مَن أكبر؟','دورك الآن'];
  const meanings={388:'طويل القامة',488:'أطول قامةً',72:'مِن',159:'كبير',68:'أكبر حجمًا',161:'طويل',
   500:'الزّرافة أطول من النّحلة.',544:'الأسد أكبر من الفأر.',503:'هذه المسطرة أطول من القلم.'};
  const tips={double:'في كلمة big نسمع صوتًا قصيرًا قبل حرف g، فنكتبه مرّتين.',suffix:'big + g + er → bigger'};
  const {words:byKey,begins}=timeline(comparison);
  const chimes=[begins('ending',2),begins('ending',3),begins('double',1),begins('suffix',2),begins('suffix',3)];
  const sentence=(id,idx)=>byKey[id].map(([text],i)=>i===idx?mark(text):i===3||i===4?'<em>'+text+'</em>':text).join(' ');
  function boardWords(t,part,idx,solved){
   const reached=(key,i)=>t>=begins(key,i);
   if(part===0){
    if(reached(388))return mark('tall');
    if(reached('giraffe'))return 'الزّرافة أطول';
    return reached('who')?'مَن أطول؟':'ما الفرق؟';
   }
   if(part===1){
    if(reached(500))return sentence(500,idx);
    if(reached(72))return 'taller '+mark('than');
    if(reached('join'))return 'tall<em>er</em>';
    if(reached('ending',2))return 'tall + '+chip('e')+(reached('ending',3)?chip('r'):'');
    return 'tall';
   }
   if(part===2){
    if(reached(544))return sentence(544,idx);
    if(reached(68))return 'big<strong>g</strong><em>er</em>';
    if(reached('suffix',2))return 'big<strong>g</strong> + '+chip('e')+(reached('suffix',3)?chip('r'):'');
    if(reached('double',1))return 'big + '+chip('g');
    if(reached(159))return mark('big');
    return reached('lion')?'الأسد أكبر':'مَن أكبر؟';
   }
   if(solved&&reached(503))return sentence(503,idx);
   if(reached('ask'))return 'This ruler is '+(solved?mark('longer'):'____')+' than the pen.';
   if(reached(161))return mark('long');
   return 'دورك الآن!';
  }
  return {
   audio:'comparison',track:comparison,titles,meanings,tips,chimes,boardWords,
   goodbye:'أحسنت! المسطرة أطول من القلم.',
   questions:[{at:comparison.gate,phrase:'This ruler is ____ than the pen.',choices:['taller','longer','older'],answer:'longer',
    hints:{older:'هنا نقارن الطول، لا العُمر. تذكّر long.',taller:'نستخدم taller للقامة. جرّب إضافة er إلى long.'}}],
   guide:(t,part)=>t>=begins(['giraffe','giraffe','lion','ruler'][part]),
   repeatKey:'500'
  };
 }
 function newFriends(){
  const {words,begins}=timeline(friendsTrack);
  const [age,sport]=friendsTrack.gates;
  const questions=[
   {at:age,phrase:"I'm ____.",choices:['nine','ten','eight'],answer:'eight',
    hint:'لينا عمرها ٨ سنوات. ما الكلمة التي تعني ثمانية؟'},
   {at:sport,phrase:'My favourite sport is ____.',choices:['swimming','running','football'],answer:'running',
    hint:'تذكّر حذاء كريم. أيّ كلمة تعني الركض؟'}
  ];
  const meanings={
   greeting:'مرحبًا يا أصدقائي!',lina:'مرحبًا، أنا لينا.',colour:'عمري ثماني سنوات.',favourite:'لوني المفضّل هو الأحمر.',
   karim:'أهلًا، أنا كريم. عمري تسع سنوات.',sport:'رياضتي المفضّلة هي الركض.',
   repeatSport:'رياضتي المفضّلة هي الركض.',eight:'عمري ثماني سنوات.',running:'رياضتي المفضّلة هي الركض.'
  };
  function portrait(t,part,solved){
   if(part===0||t>=begins('finish'))return {};
   if(part===1){
    const item=t<begins('askAge')?'hello':t<begins('colour')?'quiz':t<begins('favourite')?'cake':
     t<begins('age')?'heart':t<begins('red')?'cake':'heart';
    return {who:'L',item};
   }
   if(part===2){
    const item=t<begins('karim',3)?'hi':t<begins('askSport')?'cake':t<begins('sport',4)?'quiz':'shoe';
    return {who:'K',item};
   }
   return t<begins('help')?{who:'L',item:solved>=1?'cake':'quiz'}:{who:'K',item:solved>=2?'shoe':'quiz'};
  }
  function boardWords(t,part,idx,solved,key){
   if(meanings[key])return words[key].map(([token],i)=>i===idx?mark(token):token).join(' ');
   if(part===0)return 'New friends';
   if(part===1){
    if(t<begins('lina'))return 'Lina';
    if(t<begins('sayName'))return "Hello, I'm "+mark('Lina')+'.';
    if(t<begins('askAge'))return "Hello, I'm ____.";
    if(t<begins('colour'))return "I'm ____.";
    if(t<begins('red'))return "I'm "+mark('eight')+'.';
    return 'My favourite colour is '+mark('red')+'.';
   }
   if(part===2){
    if(t<begins('karim'))return 'Karim';
    if(t<begins('askSport'))return "I'm "+mark('nine')+'.';
    if(t<begins('sport'))return 'My favourite sport is ____.';
    return 'My favourite sport is '+mark('running')+'.';
   }
   if(t>=begins('finish'))return 'New friends';
   const i=t>=begins('help')?1:0;
   const q=questions[i];
   return solved>i?q.phrase.replace('____',mark(q.answer)):q.phrase;
  }
  return {
   audio:'friends',track:friendsTrack,titles:['نُحَيّي','مع لينا','مع كريم','دورك الآن'],
   meanings,questions,portrait,boardWords,tips:{sayName:"Hello, I’m …"},repeatKey:'repeatSport',
   chimes:[begins('colour',1),begins('favourite',4),begins('karim',4),begins('sport',4)],
   guide:(t,part)=>part!==0,goodbye:'أحسنت! حان وقت التعرّف على أصدقاء جدد.'
  };
 }
 return {'1/1':newFriends(),'1/5':comparisons()};
})();
