// The school courtyard and its two pupils are also used in the school-rules project.
function fairDecor(index){
 const flags=Array.from({length:18},(_,i)=>`<path transform="translate(${i*56} ${16+40*Math.sin(i*Math.PI/17)})" d="M0 0h51L26 42Z" fill="${['#ff6763','#ffcf46','#56e6b7','#855dee'][i%4]}"/>`).join('');
 const frames=index?['school','name','time','family','invitation']:['open-day','races','food','design','invitation'];
 const captions=index?['Open Day','Name','When & Time','Visitors','Your turn!']:['Open Day','Races','Food stalls','Our work','Invitation'];
 return `<g id="fairFlags"><path d="M0 16Q500 101 1000 16" stroke="white" stroke-width="5" fill="none"/>${flags}</g>
 <g id="fairPanel">
 <rect x="-162" y="-141" width="324" height="286" rx="31" fill="#73396044"/>
 <rect x="-162" y="-151" width="324" height="286" rx="31" fill="#fff8de" stroke="#ee8052" stroke-width="8"/>
 <rect x="-146" y="-135" width="292" height="254" rx="22" fill="none" stroke="#f0b866" stroke-width="4" stroke-dasharray="7 10"/>
 ${frames.map((name,i)=>`<g data-frame="${i}"><image x="-150" y="-124" width="300" height="177" href="assets/fair/${name}.svg"/><text x="0" y="92" fill="#412976" font-size="36" font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle">${captions[i]}</text></g>`).join('')}
 </g>`;
}
finales[3]={
 name:'استوديو موشي',symbol:'💌',route:'studio',badge:'مصمّم الدعوات',title:'Our Open Day',
 scenes:inviteScenes,stage:{mount:(screen,i)=>schoolStage.mount(screen,i,true)},
 rate:.70,starts:[0,5],projectAt:10,phases:4,voice:'invite',score:'bell',callToAction:'صمّم دعوتك',
 words:{what:'ماذا',do:'فعل مساعد للسؤال',like:'أحبّ',about:'في',open:'مفتوح',days:'أيام',playing:'لعب',games:'ألعاب',doing:'المشاركة في',races:'سباقات',food:'طعام',stalls:'أكشاك',seeing:'مشاهدة',pupils:'التلاميذ',work:'أعمال',lets:'هيّا بنا',make:'نصنع',an:'أداة نكرة',invitation:'دعوة',come:'تعال',our:'خاصّتنا',school:'مدرسة',write:'اكتب',name:'اسم',of:'لـ',your:'الخاص بك',choose:'اختر',time:'وقت',invite:'ادعُ',family:'عائلة',friends:'أصدقاء',now:'الآن',design:'صمّم'}
};
const invitation=(()=>{
 const fields=[
  ['Name','اسم المدرسة','school','Sunshine School','River School','Palm School'],
  ['When','اليوم','May','Sunday in May','Monday in May','Tuesday in June'],
  ['Time','الوقت','time',"Nine o'clock","Ten o'clock","Two thirty"],
  ['Visitors','الزوّار','visitors','My family','My friends','Family and friends']
 ];
 const themes=['وردي','سماوي','أخضر'];
 const full=()=>fields.every((field,i)=>data.invite[i]>=0);
 function sheet(){
  return `<article class="invitation paper${data.invite[4]}" lang="en" dir="ltr">
    ${img('fair/lesson1')}<h3>School Open Day</h3><p>Come to our Open Day!</p>
    ${fields.map(([name],i)=>`<div><strong>${name}</strong><b>${data.invite[i]>=0?fields[i][3+data.invite[i]]:'·····'}</b></div>`).join('')}
   </article>`;
 }
 function select(i,j){
  data.invite[i]=j;
  persist();
  $('inviteProof').innerHTML=sheet();
  app.querySelectorAll('[data-field="'+i+'"]').forEach((b,n)=>b.setAttribute('aria-pressed',n===j));
  $('inviteDone').disabled=!full();
  activityHelp.enabled(!full());
 }
 function edit(){
  const old=data.invite||[];
  data.invite=Array.from({length:5},(_,i)=>[0,1,2].includes(old[i])?old[i]:i===4?0:-1);
  studioPage(3,`<div class="project"><h2>اختر تفاصيل دعوتك</h2><div class="inviteDesk">
    <div>${[...fields,['Colour','لون البطاقة','design',...themes]].map(([name,label,pic,...items],i)=>
     `<fieldset><legend>${img(openDay.pic(pic))}${label} · ${en(name)}</legend>
      ${items.map((t,j)=>`<button class="soft" data-field="${i}" data-value="${j}" aria-pressed="${j===data.invite[i]}">${i===4?t:en(t)}</button>`).join('')}</fieldset>`).join('')}</div>
    <div id="inviteProof" aria-live="polite">${sheet()}</div></div></div>`,
    act('prev','السابق','plain')+activityHelp.button(full())+act('previewInvite','اعرض دعوتي','primary','id="inviteDone"'+(full()?'':' disabled')));
  app.querySelectorAll('[data-field]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.field,j=+b.dataset.value;
    select(i,j);
    if(i<4)speak(fields[i][3+j],b);
  });
 }
 function help(pulse){
  const i=data.invite.indexOf(-1);
  if(i<0)return;
  const b=app.querySelector('[data-field="'+i+'"]');
  b.click();pulse(b);
 }
 function preview(){
  if(!full())return;
  stop();lessonMusic.stop();
  studioPage(4,bubbles()+'<div id="exhibit"><h2>'+img('moshi')+'أحسنت! دعوتك جاهزة</h2><div class="schoolWall">'+sheet()+'</div></div>',
   act('editPoster','تعديل','plain')+act('print','طباعة','soft')+act('next','ابدأ التمارين','primary'));
  celebrate();
 }
 return {edit,help,preview};
})();
