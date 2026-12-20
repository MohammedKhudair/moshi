// Coordinates are in chalkboard units. Poses derive from the media clock, including after a seek.
const teacherBoard=(()=>{
 const {path,oval,circle,at,pos,gradient,paint,many}=vectors;
 const layer=(id,content)=>'<g id="chalk-'+id+'">'+content+'</g>';
 const box=(x,y,w,h,r,c,edge='none',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
 const star=(x,y,s,c='#fff5a9')=>at(x,y,path('M0 -15Q2 -1 14 0Q1 2 0 15Q-2 2 -14 0Q-2 -2 0 -15',c),9,s);
 const honey='#ffdc64',umber='#903e1f',cream='#fff8df',blue='#1f4378',mint='#86ffda';
 function classroom(){
  const flags=['#ff988e','#ffd460','#56edc4','#82c9ff','#b99fff'];
  return '<defs>'+teacherArt.colors+gradient('blackboard','#175964','#103b45')+
   gradient('jacket','#4ae0d9','#178bc2')+gradient('wood','#ffcd86','#e48848')+'</defs>'+
   box(3,3,954,440,33,paint('wood'),'#a3512f',6)+
   box(14,15,932,413,24,paint('blackboard'),'#be6434',5)+
   box(26,27,908,386,17,'none','#74b6ad',1)+
   '<g opacity=".14">'+many(124,i=>circle(40+(i*71)%875,37+(i*43)%364,i%3*.6+.65,'#b4f7e2'))+'</g>'+
   path('M22 31Q182 113 352 19','none','#e6efe2',3)+
   flags.map((c,i)=>at(61+58*i,61-2.1*(i-2)**2-i,path('M-23 -1L0 42L23 -1Z',c),20-11*i)).join('')+
   star(331,116,1.15)+star(293,149,.6,'#9bfaff')+star(52,208,.8,'#ffce84')+
   star(877,119,.84)+star(854,74,.52,'#9bfaff')+star(387,281,.48)+
   path('M805 43q17 -19 35 0t35 0t35 0M57 303l-15 10m27 3l-8 14M877 298l23 9m-29 7l10 14','none','#82d6c5',4);
 }
 function teacher(){
  const torso=path('M-85 65Q-91 -31 -59 -66Q-29 -90 39 -79Q84 -72 93 50L98 94H-91Z',paint('jacket'),blue,5)+
   path('M-32 -41L0 -9L35 -43L30 85H-30Z',cream,blue,4)+
   path('M-47 -65L-13 -42L-24 60L-64 -20L-50 -31L-65 -42ZM47 -65L14 -42L25 60L66 -20L51 -31L65 -42Z','#28bac2',blue)+
   circle(0,34,5,blue)+circle(0,65,5,blue)+
   path('M-67 -3Q-88 31 -71 75L-122 79Q-138 -6 -82 -48',paint('jacket'),blue,5);
  const bow=at(0,-18,path('M0 -6Q-44 -42 -40 1T0 8Q47 38 42 -1T0 -6','#ff6770','#9f3345',4)+circle(1,1,14,'#ff8e78','#9f3345',4),-5);
  const paw=oval(0,0,30,22,cream,umber,4)+path('M-13 18q-4 -9 0 -14M5 20q-4 -10 1 -15','none','#d58b57',3);
  const arm=path('M-16 23Q34 4 60 -22L90 11Q66 42 4 68',paint('jacket'),blue,5)+
   at(80,-4,box(-12,-26,23,54,6,cream,blue,3),-35)+
   path('M81 16L202 -110','none',umber,11)+path('M81 16L202 -110','none','#ffc674',6)+
   circle(202,-110,12,'#ff7465','#a23437',3)+circle(198,-114,4,'#fff7d8')+at(101,-20,paw,-31);
  return at(164,332,torso+layer('arm',at(68,-5,arm,0,.81))+layer('head',at(0,-119,teacherArt.head,-3,1.24))+bow)+
   box(15,406,930,27,11,paint('wood'),'#a3542b',4)+path('M33 412H925','none','#ffe5a6',5)+
   layer('paw',at(80,402,paw,-4,1.2))+
   at(832,390,box(-52,-12,104,27,7,'#173754')+box(-52,-20,104,22,6,'#f48c7a','#6c3545',3)+box(-43,-15,85,7,3,'#ffc6a5'),2)+
   box(705,393,54,12,4,'#fcf9df')+at(657,397,box(-23,-7,46,13,4,'#90e8ff'),-4);
 }
 function animals(){
  const line=path('M433 271Q660 278 846 271','none','#93dec9',4);
  const pair=layer('guide',path('M428 70V265M416 82L428 68L440 82M416 253L428 267L440 253','none',honey,5)+
    '<path d="M451 68h64M451 268h62" stroke="#fff3b6" stroke-width="4" stroke-dasharray="7 11"/>')+
    layer('giraffe',teacherArt.giraffe)+
    path('M654 145C751 102 738 187 690 164S722 97 771 195','none','#b2e7df',2).replace('stroke-width','stroke-dasharray="7 10" stroke-width')+
    layer('bee',teacherArt.bee);
  const animals=layer('lion',teacherArt.lion)+layer('mouse',teacherArt.mouse);
  return layer('animals',oval(553,266,106,11,'#0c3943')+oval(760,266,68,9,'#0c3943')+
   line+layer('height',pair)+layer('size',animals));
 }
 function stationery(){
  const ruler=box(0,0,455,71,10,'#ffd760','#995126',4)+box(7,6,441,8,4,'#fff297')+
    many(41,i=>path('M'+(18+i*10)+' 68v-'+(i%5?15:32),'none','#914422',3))+circle(435,36,8,'#174d56','#af6821');
  const pen=path('M0 0L49 -20H248V20H49Z','#82e7ff','#122d54',4)+
    path('M3 0L50 -19V19Z',cream,blue)+path('M0 0L15 -6V6Z',blue)+
    box(65,-18,137,11,5,'#ecffff')+box(190,-22,87,44,10,'#7884ff','#122d54',4)+
    path('M248 -10V-27Q248 -33 240 -33H151Q146 -33 146 -26','none',blue,8)+path('M246 -11V-27Q246 -31 239 -31H151','none','#bbdeff',3);
  return layer('tools',layer('ruler',at(389,83,ruler))+layer('pen',at(389,225,pen))+
    layer('bracket',path('M386 68V48H844V68M669 215V196H842V215','none',honey,4)+
     path('M691 235H824M702 225L690 235L702 245M811 225L825 235L811 245','none',mint,4)));
 }
 // A speaking portrait, a birthday cake and a running shoe share the chalk space.
 function classArt(){
  const label=(x,y,size,text,color=cream)=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-family="Nunito,sans-serif" font-size="'+size+'" direction="ltr" text-anchor="middle" font-weight="900">'+text+'</text>';
  const speech=(text)=>path('M-66 -39H60Q88 -39 88 -14V14Q88 39 60 39H-37L-83 61L-71 38Q-90 35 -90 15V-16Q-90 -39 -66 -39',cream,'#116064',4)+label(0,14,41,text,blue);
  const face=layer('faceL',teacherArt.Lina)+layer('faceK',teacherArt.Karim);
  const portrait=circle(513,163,109,'#8be6d7',cream,6)+
   '<clipPath id="portraitCut">'+circle(513,163,106,'white')+'</clipPath>'+
   '<g clip-path="url(#portraitCut)">'+layer('pupil',face)+'</g>';
  const names=layer('tagL',label(0,9,28,'Lina',blue))+layer('tagK',label(0,9,28,'Karim',blue));
  const classPhoto=box(381,69,477,201,20,cream)+box(389,77,461,164,14,'#8de3eb')+
   '<clipPath id="photoCut">'+box(389,77,461,164,14,'white')+'</clipPath>'+
   '<g clip-path="url(#photoCut)">'+circle(450,123,30,'#ffe98a')+
   path('M391 184Q493 108 670 179Q733 200 855 127V243H389Z','#95e88a')+
   ['Yousif','Karim','Nadia','Lina'].map((name,i)=>layer('child'+i,teacherArt[name])).join('')+'</g>'+
   at(422,73,box(-47,-13,94,26,3,honey),-19)+at(821,72,box(-47,-13,94,26,3,'#ff908a'),18)+
   star(376,125,1.1)+star(864,221,.9);
  const cake=oval(0,57,91,13,'#82dedd')+box(-73,-7,146,63,12,'#ff9695','#963f53',4)+
   box(-71,26,142,12,4,'#ffecb1')+
   path('M-74 6Q-82 -25 -54 -25H54Q80 -25 74 5Q64 22 51 7Q35 -5 28 10Q13 22 1 6Q-16 -8 -27 10Q-41 21 -51 8Q-58 -2 -74 6Z','#fff4db','#963f53',4)+
   layer('number8',label(0,-29,77,'8',honey))+layer('number9',label(0,-29,77,'9',honey))+
   star(-50,-54,1,'#ffbfa2')+star(49,-72,.8);
  const heart=path('M0 69C-21 51 -96 3 -68 -42Q-40 -80 0 -38Q41 -80 68 -42C98 3 23 51 0 69Z','#ff4759','#fff7d9',6)+
   path('M-53 -25Q-46 -42 -29 -37','none','#ffabb7',9);
  const shoe=path('M-99 2H-71M-92 26H-79M-122 46H-82','none','#8cf8ea',6)+
   path('M-65 36L-63 -18Q-64 -29 -53 -28Q-27 -1 -16 -38Q-11 -49 0 -40L42 -8Q85 -4 85 34Z','#ff715c',blue,5)+
   path('M-62 0L-25 7L-8 29H-63Z','#ffbd55')+
   box(-69,24,158,21,8,cream,blue,5)+path('M2 -30L-10 -16M18 -20L5 -6M34 -10L22 4','none',cream,7)+
   star(-38,-52,.86)+star(59,-35,1.15);
  return layer('photo',classPhoto)+layer('profile',portrait+at(513,255,box(-67,-19,134,40,17,honey)+names))+
   layer('object',layer('hi',speech('Hi!'))+layer('hello',speech('Hello!'))+
    layer('cake',cake)+layer('heart',heart)+layer('shoe',shoe)+layer('quiz',speech('?')));
 }
 function moveClass({who,item},set,show,wave){
  show('photo',!who);show('profile',!!who);show('object',!!who);
  if(!who){
   for(let i=0;i<4;i++)set('child'+i,pos(450+i*114,146+i*7+wave(i+3)*4,(i%2?-5:6)+wave(3)*2,.94));
   return;
  }
  for(const id of ['L','K']){
   show('face'+id,who===id);show('tag'+id,who===id);
  }
  set('pupil',pos(513,145+wave(3)*3,3*wave(2),1.42));
  for(const id of ['hi','hello','cake','heart','shoe','quiz'])show(id,item===id);
  show('number8',who==='L');show('number9',who==='K');
  const running=item==='shoe';
  set('object',pos(745+(running?wave(5)*12:0),169+wave(running?8:3)*6,running?-18+wave(8)*9:wave(2)*4,item==='heart'?1+wave(7)*.05:1));
 }
 function svg(isClass){
  return '<svg class="tutorScene" viewBox="0 0 960 446" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+
   classroom()+(isClass?classArt():animals()+stationery()+layer('shine',star(496,73,.75)+star(633,110,1.1)+star(655,82,.62,'#8bf9ff')))+
   teacher()+'</svg>';
 }
 function animate(t,part,amplitude,guide,reduced,portrait){
  const set=(name,x)=>$('chalk-'+name).setAttribute('transform',x);
  const show=(name,on)=>$('chalk-'+name).setAttribute('display',on?'inline':'none');
  const wave=(hz)=>reduced?0:Math.sin(t*hz);
  const blink=!reduced&&Math.abs(t%3.62-2.4)<.082;
  for(const side of ['L','R'])set('eye'+side,'scale(1 '+(blink ? .09 : 1)+')');
  const mouth=.24+amplitude*.09;
  set('mouth','translate(0 27) scale(1 '+mouth+') translate(0 -27)');
  set('head',pos(0,wave(3.6)*3,wave(2.4)*1.6));
  set('arm','rotate('+((reduced?0:guide?-8:12)+3*wave(3))+' 68 -5)');
  set('paw',pos(0,-Math.max(0,wave(3))*3));
  if(portrait){moveClass(portrait,set,show,wave);return}
  show('animals',part!==3);show('height',part<2);show('size',part===2);show('tools',part===3);
  show('guide',guide);show('shine',guide&&part!==3);
  if(part<2){
   set('giraffe',pos(547,151+wave(3)*2,wave(1.8)*2,1.3));
   set('bee',pos(751+wave(2)*12,234+wave(4)*8,-10+wave(5)*7,2.05));
  }else if(part===2){
   set('lion',pos(545,165+wave(2)*3,wave(2)*3,1.13));
   set('mouse',pos(738,222-8*Math.max(0,wave(5)),wave(2.5)*4,1.14));
  }else{
   const progress=reduced?1:Math.min(1,Math.max(0,t-comparison.parts[3]));
   set('ruler',pos(0,-(1-progress)*28));set('pen',pos(115*(1-progress),0));
   show('bracket',guide);
  }
 }
 return {svg,animate};
})();
