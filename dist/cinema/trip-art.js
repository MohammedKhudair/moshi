// Rami and the school trip. Motion follows the recorded lines, including when seeking.
const tripStage=(()=>{
 const {path:p,circle:c,oval:o,at,group:g,pos,many,paint:url,gradient}=vectors;
 const navy='#293052',caramel='#98512f',white='#fffdf1',coral='#ff6070',gold='#ffbd36',teal='#15b998';
 const box=(x,y,w,h,r,f,s='none',sw=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
 const text=(x,y,msg,n=32,fill=navy)=>'<text x="'+x+'" y="'+y+'" font-family="Nunito,sans-serif" font-size="'+n+'" text-anchor="middle" font-weight="900" fill="'+fill+'">'+msg+'</text>';
 const defs='<defs>'+gradient('sky','#56c8fc','#fff8c0')+gradient('wall','#ffe5a9','#ffa865')+gradient('wood','#ffd08a','#cc704b')+gradient('pink','#ff92a0','#ef476e')+gradient('leaf','#6ef19d','#0cb497')+gradient('mane','#ffbf2c','#e7701c')+gradient('honey','#fff092','#ffb133')+'</defs>';
 const glint=p('M0-20Q3-2 15 0Q2 2 0 20Q-3 2-15 0Q-2-2 0-20','#fffcc6');
 const lens=o(0,0,26,22,'#c0edff33','#32548d',5)+p('M-17-6L-10-12','none',white,4);
 function person(id){
  const girl=id==='suzan',teacher=id==='teacher';
  let a=schoolStage.pupil(id,girl).replaceAll('url(#film-shirt)',girl?url('pink'):teacher?white:url('leaf')).replaceAll('#4c99ee',girl?'#f97892':teacher?'#c7daff':'#41df94');
  if(girl)a=a.replaceAll('#392343','#ffc544').replaceAll('#734967','#fff3ab').replaceAll('#ff6062','#4d9cff');
  if(teacher)a=a.replaceAll('#582d27','#31304c');
  if(girl||teacher)a=a.slice(0,-8)+at(-30,6,lens)+at(30,6,lens)+p('M-4 3H4','none','#32548d',5)+(teacher?p('M-16 22Q-8 10 0 18Q12 9 20 21Q5 26 0 21Q-5 26-16 22Z',navy):'')+'</g></g>';
  return a;
 }
 function portrait(id){
  const body=person(id);
  return body.slice(body.indexOf('id="film-'+id+'head"')-3,-4).replace(/id="[^"]+"/g,'').replaceAll('transform=""','').replaceAll(/<g  ><path d="M-38 5[^>]+><\/g>/g,'');
 }
 const lion=(()=>{
  const eye=o(0,0,9,15,navy)+c(-3,-6,4,white)+c(4,5,2,white);
  const ear=c(0,0,24,'#ffdb55',caramel,4)+c(0,0,14,'#fd8f6a');
  return p('M0 87L-9 110H9Z',gold,caramel)+c(0,0,100,url('mane'),'#a74723',5)+
    many(14,i=>at(0,0,p('M-24-88Q0-127 24-88L15-64H-15Z',i%2?'#ffae21':'#f99222'),i*360/14))+
    at(-58,-52,ear)+at(58,-52,ear)+o(0,1,76,72,url('honey'),'#b65c20',4)+
    p('M-34-61Q-4-93 29-63Q10-60 2-42L-2-57Q-15-47-32-43Z','#ed791c')+
    at(-32,-5,eye)+at(32,-5,eye)+o(-51,14,13,7,'#ff897a')+o(51,14,13,7,'#ff897a')+
    o(0,36,42,30,'#fffada')+p('M-19 29Q0 42 19 29Q16 57 0 55Q-17 54-19 29Z',navy)+o(0,49,10,4,'#fd8286')+
    p('M-28 24Q-20 41 0 26Q23 43 29 22','none',navy,4)+p('M0 29Q-32 7-9 9H11Q31 8 0 29','#783432',navy)+
    p('M-87-30Q-73-70-36-83','none','#fff6c1',8)+o(78,40,6,13,'#ffe468');
 })();
 const wheel=c(0,0,45,navy)+c(0,0,29,'#f3f8ff')+c(0,0,17,'#6f82b7')+many(4,i=>at(0,0,c(0,22,4,navy),90*i));
 const bus=box(-294,-145,552,224,36,url('honey'),caramel,6)+box(-298,-154,554,22,11,gold,caramel,5)+
  many(5,i=>box(i*103-274,-116,90,95,12,'#87dfef',navy,5)+p('M'+(i*103-263)+'-63l35-40','none','#dafaff',9))+
  at(-225,-66,portrait('suzan'),0,.45)+at(-122,-66,portrait('rami'),0,.46)+at(85,-66,portrait('teacher'),0,.46)+
  box(-290,0,525,12,3,'#ff7d3b')+box(199,-20,101,97,19,gold,caramel,6)+box(277,6,24,26,8,'#fffdca',caramel)+
  box(-303,57,616,21,9,'#50638c',navy,5)+g('wheelA',wheel)+g('wheelB',wheel)+text(-40,41,'School Trip',31);
 const cloud=p('M-74 0Q-69-28-38-20C-33-62 19-61 30-29Q60-36 71 0Z',white);
 const tree=box(-8,-40,16,53,4,caramel)+o(0,-57,32,55,'#26846d')+o(-9,-72,19,32,'#57c165');
 const hills=box(0,0,1000,500,0,url('sky'))+c(809,88,59,'#fff186')+at(150,88,cloud)+at(621,131,cloud,0,.7)+
  p('M0 238L184 94 388 247 541 85 780 220 883 157 1000 219V448H0Z','#5fa6b8')+
  p('M0 254Q151 128 457 240T1000 207V500H0Z','#51bc8b')+p('M0 333Q518 195 1000 318V500H0Z','#a4df68');
 const clock=c(0,0,57,white,'#b9503f',8)+many(12,i=>at(0,0,box(-2,-49,4,10,2,navy),i*30))+
  g('hour',p('M0 0V-26','none',navy,7))+g('minute',p('M0 0V-38','none',navy,5))+c(0,0,6,coral);
 const paper=box(-95,-111,190,232,15,'#ffe79c',caramel,6)+box(-82,-100,164,206,9,white)+
  box(-45,-123,90,29,9,teal,navy,4)+text(0,-59,'Timetable',25)+many(4,i=>at(-55,i*35-30,c(0,0,9,[coral,gold,teal,'#a28dfa'][i])+box(21,-6,87,11,5,'#adc2e7')));
 const bag=box(-22,-105,44,33,13,'none',navy,8)+box(-57,-97,114,111,32,coral,navy)+box(-48,-45,96,58,19,'#ff9179',navy)+box(-39,-36,78,8,3,white)+at(0,-10,glint,0,.7);
 const glass=box(-20,-37,40,72,7,'#ffb546','#945145')+p('M-5-37L3-57H17','none','#338cd9',7)+box(-14,-30,6,40,3,'#fff6ba');
 const toast=box(-32,-15,65,48,11,'#eb944a',caramel)+o(0,-12,39,21,'#ffe19a',caramel);
 const food=o(0,0,95,26,'#e0f7ff','#428bb0')+at(-35,-19,toast,-15,.83)+o(21,-7,45,17,white)+o(26,-11,14,12,gold)+p('M-27 5L6-15 12 8Z',gold,'#e29415');
 const table=box(215,373,570,127,13,'#b96348',caramel)+box(171,336,657,77,31,'#ffe198',caramel,6)+
  at(303,365,food)+at(685,365,food)+at(466,333,glass)+at(562,333,glass);
 const gift=box(-37,-33,74,73,8,coral,navy)+box(-43,-39,86,19,4,'#ff8c84',navy)+box(-8,-37,16,77,4,gold)+p('M0-39Q-47-82-31-46L0-39Q49-88 31-44Z',gold,caramel);
 const cookie=c(0,0,31,'#f9b561',caramel)+many(7,i=>c(17*Math.cos(i*2.3),21*Math.sin(i*2.3),4,caramel));
 const candy=p('M-20 0L-50-22V22ZM18 0L50-22V22Z','#fa567d',navy)+c(0,0,25,'#ffce57',navy)+p('M-20 8L10-19M-5 17L21-6','none',white,7);
 const pencil=box(-7,-26,14,56,3,coral,navy,3)+p('M-7-26L0-39 7-26Z','#ffdc91',navy,3);
 const colors=many(4,i=>at(-29+i*20,0,pencil.replace(coral,[teal,gold,coral,'#54b4ed'][i]),i*8-12));
 const shelves=box(22,60,956,273,15,'#895240',caramel,5)+many(2,i=>box(39,77+i*124,922,100,12,'#ffe0a3')+
  many(8,j=>at(97+j*115,136+i*125,[gift,cookie,colors,candy][(i+j)%4],j%2?5:-7,.87)))+box(348,18,304,64,19,teal,navy,5)+text(500,62,'Museum Shop',33,white);
 const frame=box(0,0,1000,500,0,url('wall'))+many(20,i=>box(4+i*53,0,15,368,4,'#fff4bd52'))+box(0,352,1000,148,0,url('wood'))+box(0,328,1000,21,3,white);
 const curtains=box(116,35,743,243,23,'#fffbdf',caramel)+box(131,50,712,213,17,url('sky'))+
  c(648,127,54,'#ffeb74')+at(685,159,cloud)+at(306,96,cloud)+
  p('M132 197Q247 151 442 207T843 188V258H132Z','#84ce6a')+box(478,47,15,222,0,white)+box(130,154,716,16,4,white)+
  many(2,i=>at(i?818:144,31,p('M-55 0H68Q77 97 19 152L54 260H-62L-37 151Q-73 91-55 0Z','#0fb5b2','#216883',5)+box(-43,144,72,18,9,gold,caramel)));
 const cafe=frame+box(132,32,726,231,22,'#94523b')+box(149,50,692,193,14,url('sky'))+at(671,116,cloud)+at(311,147,cloud)+
  p('M150 178Q336 84 480 188T840 168V238H150Z','#55bb7d')+box(342,21,323,69,24,'#9260cd',navy)+text(500,67,'Museum Café',38,white)+
  many(11,i=>box(129+i*67,87,67,28,13,i%2?white:'#ff8175'));
 const inside=frame+many(4,i=>at(19+i*249,43,box(0,0,214,190,18,navy)+box(10,10,194,170,14,url('sky'))+at(98,80,cloud)+p('M11 135Q76 72 203 141V173H11Z','#7bd892')))+
  many(2,i=>box(i?680:45,240,277,186,34,'#3488b9',navy,6)+box(i?675:40,377,287,61,28,'#6ec8f2',navy,5));
 const burst=many(18,i=>at(0,0,box(-6,-125,12,42,6,[gold,white,'#fc4580',teal,'#9959dc'][i%5]),20*i));
 const drops=many(2,i=>at(i?36:-36,0,p('M0 0Q-17 22 0 25Q17 22 0 0Z','#8ae7ff','#2985c7',2)));
 const shadow=o(0,0,86,13,'#773c3938');
 const sceneBody=index=>[
  frame+curtains+at(123,448,bag,10,.87)+at(871,442,bag.replace(coral,'#55bdf9'),-6)+at(920,101,clock),
  inside,
  cafe+at(78,87,clock)+box(777,248,174,155,25,'#de6067',caramel)+box(766,351,194,47,18,'#fc8172',caramel),
  cafe+g('shop',frame+shelves)
 ][index];
 const road=hills+g('trees',many(10,i=>at(i*186-65,311,tree,0,.86+i%3*.29)))+box(0,357,1000,125,0,'#616181')+
   g('dash',many(13,i=>box(i*100,448,53,8,4,white)))+g('bigBus',bus);
 function mount(screen,index){
  const main=index===0||index===2;
  screen.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" role="img" aria-label="رامي وسوزان في الرحلة المدرسية" stroke-linecap="round" stroke-linejoin="round">'+
   defs+sceneBody(index)+g('rShade',shadow)+g('sShade',shadow)+person('suzan')+
   (index?person('teacher'):'')+(index===3?person('child').replaceAll('#41df94','#78a5ff').replaceAll('url(#film-leaf)','#627fee').replaceAll('#582d27','#472448'):'')+person('rami')+g('tears',drops)+
   (main?g('table',table):'')+(index===1?g('paper',paper)+g('road',road):'')+
   (index===0?g('busCard',box(-116,-83,232,166,24,white,navy)+at(0,0,bus.replaceAll('film-wheel','film-smallWheel'),0,.32)):'')+
   (index>=2?g('string',p('M0 0Q-11-44 0-92','none',navy,4))+g('lion',lion)+g('spark',burst)+g('question',c(0,0,47,white,navy)+text(0,23,'?',70,'#6940c8')):'')+
   (index===3?g('present',gift)+g('sweet',candy)+g('treat',cookie+at(74,0,colors)):'')+'</svg>';
  const nodes=Object.fromEntries([...screen.querySelectorAll('g[id]')].map(el=>[el.id.slice(5),el]));
  const move=(id,...a)=>nodes[id].setAttribute('transform',pos(...a));
  const show=(id,v)=>nodes[id].setAttribute('opacity',Math.min(1,Math.max(0,+v)));
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (ms,role,i)=>{
   const {sin,cos,PI}=Math,t=calm?0:ms/1000;
   const ease=n=>Math.min(1,Math.max(0,n));
   function cue(k,speed=480){
    const frac=ms-ramiScenes[index].lines[k].start;
    return calm?Number(frac>=0):ease(frac/speed);
   }
   const arrived=index===2?cue(7,1300):1,shop=index===3?cue(4):0;
   const pop=index===3?cue(1,270):0;
   const tear=index===2&&i===6;
   const bob=sin(3*t);
   const step=sin(15*t)*sin(PI*arrived);
   function puppet(id,x,y,s,left,right,pace=0){
    const girl=id==='suzan',talk=role===id,blink=(t+(girl?.33:0))%3.77>3.58;
    move(id,x,y-6*Math.abs(pace),0,s);
    move(id+'head',0,-207+2*bob,3*sin(3*t)+((girl?1:-1)*4));
    move(id+'leftLeg',-19,-77,20*pace);move(id+'rightLeg',17,-77,-20*pace);
    move(id+'left',-40,-139,left);move(id+'right',40,-139,right);
    show(id+'eyes',!blink);show(id+'blink',blink);
    const sad=girl&&index===2&&i>0&&i<7;
    const mouth=nodes[id+'mouth'];
    mouth.setAttribute('transform','translate(0 33) scale(1 '+(sad?-.65:talk?.84+.41*sin(t*26):.47)+') translate(0 -33)');
    if(id!=='teacher'&&id!=='child')move(girl?'sShade':'rShade',x,y,0,s);
   }
   show('tears',tear);
   let sx=255,sy=457,rx=735,ry=455,rs=1.05,ss=1.06;
   if(main){
    move('hour',0,0,index===0?195:30+30*arrived);
    move('minute',0,0,index===0?180:360*arrived);
    move('table',0,index===0?240*(1-cue(5)):0);
   }
   if(!index){
    move('busCard',500,145+7*bob,3*bob,cue(1)*(1-cue(4)));
    move('smallWheelA',-176,69);move('smallWheelB',175,69);
   }else if(index===1){
    const leave=cue(2,610);
    show('road',1-leave);move('trees',-((t*138)%558),0);move('dash',-(t*300%100),0);
    move('bigBus',204+293*cue(0,1630),302+bob*4);
    move('wheelA',-176,69,t*390);move('wheelB',175,69,t*390);
    sx=177;rx=824;sy=ry=412;
    puppet('teacher',489,435,1.26,15,-97+16*bob);
    move('paper',623,299,4*bob,cue(5)*.84);
   }else{
    sx=index===2?368:367-147*shop;
    rx=index===2?1126-445*arrived:708+79*shop;
    rs=1;ss=.98;
    puppet('teacher',index===2?169:122-256*shop,451,1.14,18,role==='teacher'?-115+bob*15:-20);
    if(index===3)puppet('child',497,828-378*shop,1,role==='child'?82:15,-22);
    move('tears',sx,sy-179+35*((t*2)%1));
    const searching=index===2?cue(1)*(1-arrived):0;
    move('question',851,157+7*bob,bob*8,searching);
    const reveal=index===2?cue(9):1-pop;
    const handX=rx+108,handY=ry-145-6*Math.abs(step);
    move('string',handX,handY);show('string',reveal);
    move('lion',handX+5*sin(4*t),handY-183+5*bob,6*bob,reveal*.91);
    move('spark',handX,handY-183,15*t,index===3?.95+pop:1.16+.07*bob);
    show('spark',index===3?sin(PI*pop):i===10?.85:0);
    if(index===3){
     show('shop',shop);
     move('present',492,302,6*bob,shop*(1-cue(7))*1.43);
     move('sweet',sx+109,329,15+bob*7,cue(7)*1.13);
     move('treat',413,344,4*bob,cue(8));
    }
   }
   puppet('suzan',sx,sy,ss,tear?171:16,index===0&&i<4?-120+bob*12:role==='suzan'||shop?-85:-23);
   puppet('rami',rx,ry,rs,role==='rami'||index===0&&i<3?120+bob*12:18+step*28,index>=2&&!pop?-95:index===3&&i===9?-128+bob*15:-14,step);
  };
 }
 return {mount,defs,lion,bus,portrait};
})();
finales[5]={
 name:'سينما موشي',symbol:'🎬',route:'cinema',badge:'مستكشف المتحف',
 title:'Rami and the school trip',scenes:ramiScenes,stage:tripStage,
 starts:tripStory.map((_,i)=>tripStory.slice(0,i).reduce((n,s)=>n+s[2].length,0)),
 phases:tripStory.length,voice:'rami',score:'journey',rate:.85,
 moral:'ابقَ مع مجموعتك في الرحلة، وأخبر المعلّم قبل أن تبتعد.',
 spoken:{suzan:'Suzan',rami:'Rami',theyre:"They're",todays:"today's",oclock:"o'clock",caf:'café',hes:"He's",im:"I'm"},
 words:{
  suzan:'سوزان',rami:'رامي',are:'يكونون',excited:'متحمّسان',this:'هذا',morning:'صباح',theyre:'إنّهم',going:'ذاهبون',on:'على',school:'مدرسة',trip:'رحلة',museum:'متحف',bus:'حافلة',
  they:'هم',get:'get up · يستيقظ',up:'get up · يستيقظ',at:'عند',six:'ستة',thirty:'ثلاثون',have:'يتناولون',breakfast:'فطور',eggs:'بيض',bread:'خبز',cheese:'جبن',apple:'تفاح',juice:'عصير',their:'الخاصّة بهم',backpacks:'حقائب ظهر',by:'بجانب',door:'باب',
  comes:'يأتي',everyone:'الجميع',jumps:'يقفز',teacher:'معلّم',talks:'يتحدّث',about:'عن',rules:'قواعد',sit:'اجلس',quietly:'بهدوء',talk:'تكلّم',gives:'يعطي',timetable:'جدول مواعيد',here:'هنا',todays:'الخاصّ باليوم',timetables:'جداول المواعيد',
  one:'واحد',oclock:'تمام الساعة',has:'لديه',lunch:'غداء',caf:'مقهى',where:'أين',is:'يكون',calls:'ينادي',loudly:'بصوت مرتفع',children:'الأطفال',shout:'يصيحون',crying:'تبكي',two:'اثنان',back:'إلى الخلف',smile:'ابتسامة',his:'الخاصّ به',face:'وجه',hes:'هو',carrying:'يحمل',head:'رأس',of:'مِن',gold:'ذهبي',amazing:'مدهش',did:'فعل مساعد للماضي',make:'يصنع',look:'انظر',made:'صنعت',
  then:'ثمّ',surprise:'مفاجأة',pop:'فرقعة',balloon:'بالون',bought:'اشترى',after:'بعد',shop:'متجر',buy:'يشتري',presents:'هدايا',all:'كلّ',things:'أشياء',shelves:'رفوف',think:'يفكّر',much:'كم',money:'مال',im:'أنا',sweets:'حلوى',cookies:'بسكويت',crayons:'أقلام تلوين',not:'أداة نفي',any:'أيّ',more:'المزيد',balloons:'بالونات'
 }
};
