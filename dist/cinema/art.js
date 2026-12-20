// Moshi Cinema • an articulated vector stage. All coordinates are in stage units.
const vectors=(()=>{
 const path=(d,fill='none',edge='none',width=3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+width+'"/>';
 const oval=(x,y,a,b,fill,edge='none',width=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+width+'"/>';
 const circle=(x,y,r,fill,edge,width)=>oval(x,y,r,r,fill,edge,width);
 const group=(name,content,transform='')=>'<g '+(name?'id="film-'+name+'" ':'')+'transform="'+transform+'">'+content+'</g>';
 const pos=(x,y,a=0,s=1)=>'translate('+x+' '+y+') rotate('+a+') scale('+s+')';
 const at=(x,y,art,a,s)=>group('',art,pos(x,y,a,s));
 const paint=name=>'url(#film-'+name+')';
 const gradient=(id,a,b)=>'<linearGradient id="film-'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 return {path,oval,circle,group,pos,at,paint,gradient,many};
})();
const lionStage=(()=>{
 const {path,oval,circle,group,pos,at,paint,gradient,many}=vectors;
 const ink='#4c2730', outline='#873a20', fur=paint('fur'), cream='#fff1c9', plum='#433454', grey=paint('lavender');
 const spark=path('M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14','#fff9bd');
 const palettes=[
  ['#4bbdec','#fff6c3','#96dada','#60bc99','#badd58','#ffe5a1','#358d65','#0e5858'],
  ['#6cd3ef','#fff6b2','#a7dcb1','#74bd7c','#d0dc64','#ffdf9e','#479352','#165c50'],
  ['#817cd4','#ffc392','#c190b3','#727da2','#abb874','#ffbd87','#476574','#294267'],
  ['#ff9a85','#ffe9a5','#efa082','#d79174','#eed569','#ffda88','#558251','#214c4d']
 ];
 function defs(p){
  return '<defs>'+gradient('sky',p[0],p[1])+gradient('ground',p[4],p[5])+
    gradient('fur','#ffdc63','#ffa52c')+gradient('mane','#ff9125','#c43521')+
    gradient('lavender','#c6bcf5','#8778be')+gradient('leaves',p[6],p[7])+
    gradient('bark','#76403c','#b66739')+
    '<pattern id="film-rope" width="74" height="72" patternUnits="userSpaceOnUse">'+
    path('M0 0L74 72M74 0L0 72','none','#5d3441',6)+path('M0 0L74 72M74 0L0 72','none','#f0ba76',2)+circle(37,36,4,'#894d3a')+'</pattern></defs>';
 }
 function acacia(x,y,s,c){
  return at(x,y,path('M-7 0L-5-52L-30-88L-65-102L-33-96L-49-118L-22-95L-2-68L8-92L-4-123L14-100L31-128L18-94L57-114L15-83L4-56L10 0Z',c)+
   oval(-55,-111,50,15,c)+oval(-37,-123,42,13,c)+oval(17,-137,55,15,c)+oval(51,-116,47,16,c)+oval(3,-122,36,15,c),0,s)
 }
 function bush(x,y,s,c){
  return at(x,y,path('M-90 0Q-88-36-58-29C-65-58-18-73-8-48C4-107 85-78 65-38Q98-49 100 0Z',c),0,s);
 }
 function leaf(c,vein){
  return path('M0 0Q-32-25 3-82Q38-36 0 0',c)+path('M0 0Q4-31 1-53','none',vein,2);
 }
 function plants(x,y,s,p){
  return at(x,y,many(7,i=>at(0,0,leaf(i%2?p[6]:p[7],i%2?'#a1d45e':p[6]),i*26-78,1.3-(i*7%5)*.15)),0,s)
 }
 function bloom(x,y,s,c){
  return at(x,y,path('M0 25Q-5 10 0 0','none','#49904c',3)+many(5,i=>at(0,0,oval(0,-7,5,8,c),i*72))+circle(0,0,5,'#ffac25'),0,s)
 }
 function landscape(n,p){
  const cloud=path('M-114 0Q-108-18-70-17C-60-55-10-44-4-31C6-105 93-68 78-23Q121-29 130 0Z','#fffdf2');
  const sunX=[734,291,796,520][n],sunY=[115,109,193,171][n];
  const tree=path('M-60 371Q73 329 71 251L54 131L-25 83L-25-21L80 46Q175 12 199-56L262-47Q249 50 137 111Q116 192 155 277Q176 319 232 344L128 337L87 361Z',paint('bark'),'#63343a',5)+
   path('M76 285Q109 255 89 113Q125 66 181 53Q130 86 110 131Q103 251 151 318L111 287L74 329L26 340Z','#864336')+
   path('M50 310L72 282M117 215Q104 165 116 125M79 152L85 220','none','#e89b4e',5);
  const canopy=many(9,i=>circle((i%5)*67-40,(i<5?0:42)-i*5,70+i%3*9,i<5?p[7]:p[6]))+
    many(6,i=>at(38+i*42,51-i*8,leaf(i%2?'#82ba48':p[6],p[7]),135+i*12,.68));
  const land=path('M-10 289L102 178L138 173L182 223L249 151L300 142L395 233L464 209L532 232L690 182L760 222L891 106L945 141L1020 122V360H-10Z',p[2])+
   path('M-20 242Q160 202 370 283Q503 303 704 241Q862 191 1020 235V360H-20',p[3])+
   acacia(724,285,.88,p[6])+acacia(821,274,.55,p[6])+acacia(203,280,.64,p[6])+
   path('M-20 283Q211 240 468 281T1030 247V550H-20Z',paint('ground'))+
   path('M535 283Q875 305 568 337Q388 355 808 382L979 473L-27 460Q68 348 435 331Q820 305 535 283',p[5])+
   many(53,i=>oval(i*131%1000,310+(i*67%160),3+i%13,1+i%3,i%2?'#f7a75277':'#fff0b987'));
  return '<rect width="1000" height="500" fill="'+paint('sky')+'"/>'+
   circle(sunX,sunY,100,'#fffbce48')+circle(sunX,sunY,71,'#fffaca76')+circle(sunX,sunY,51,'#fffbcf')+
   group('clouds',at(440,96,cloud,0,.64)+at(923,146,cloud,0,1.2)+at(170,170,cloud))+
   many(3,i=>at(615+i*40,97+i%2*22,path('M-12-3Q-6-6 0 3Q4-4 13-6','none',p[7],3),i*7-10,.65+i*.15))+
   land+many(6,i=>bush([0,90,178,838,906,988][i],328+(i%3)*9,1.35-i%3*.31,p[6]))+
   group('',tree+group('crown',canopy),n%2?'translate(1000 0) scale(-1 1)':'')+
   many(3,i=>at(1000-i*43,0,leaf(p[7],p[6]),214-i*10,1.65-i*.32))+
   plants(38,368,1.25,p)+plants(984,352,1.32,p)+
   many(11,i=>bloom(i<6?24+i*24:810+(i-6)*35,357+(i*41)%27,.6+i%3*.15,i%2?'#fff6ca':'#ff8072'));
 }
 function foreground(p){
  return path('M-10 425Q103 404 254 478Q370 509 502 489Q605 462 722 476Q870 429 1020 413V510H-10Z',paint('leaves'))+
   many(6,i=>plants([16,106,213,798,898,999][i],505,[1.63,1.1,.72,.76,1.14,1.79][i],p))+
   many(10,i=>bloom(i<5?14+i*38:830+(i-5)*39,445+(i*37)%52,.69+i%4*.24,['#ff8667','#ffda4b','#fff9cb'][i%3]))+
   group('fly',path('M-3 0Q-9-17-18-16M3 0Q9-17 18-16','none',ink,2)+
    group('wings',many(2,i=>group('',path('M0 2C20-41 51-14 20 5C44 15 13 36 0 6Z','#ffc52f','#c55139',3)+circle(18,-6,5,'#fffcad')+circle(14,11,4,'#ff7455'),'scale('+(i?-1:1)+' 1)')))+oval(0,4,3,10,ink));
 }
 function eye(x,y,s,name,side){
  const ball=oval(0,0,16,21,ink)+oval(2*side,3,13,16,'#281d39')+oval(1,12,9,4,'#7b4949')+
    circle(-5,-8,5.8,'white')+circle(6,2,2.7,'white');
  return at(x,y,group(name,ball)+group(name+'lid',path('M-14-3Q0 12 14-3','none',ink,5)),0,s);
 }
 function paw(){
  return path('M-33-9C-27-39 16-33 28-20Q50 4 25 9Q5 12-19 10Q-36 10-33-9Z',fur,outline,4)+
    path('M0 8Q-1 1 2-3M17 7Q16 1 18-2','none','#bc5b27',3);
 }
 function lionFace(){
  const ear=oval(0,0,32,33,fur,outline,5)+oval(0,2,20,22,'#b25937')+oval(-1,8,16,15,'#ff9974');
  const mane=path('M-113-57Q-130-104-73-100Q-54-148-15-120Q13-152 57-112Q101-124 106-72Q146-58 124-15Q152 21 111 47Q118 86 69 87Q65 122 16 110L-7 130L-30 113Q-78 123-83 85Q-132 89-127 40Q-159 17-130-14Q-151-47-113-57Z',paint('mane'),'#782f29',5)+
   path('M-124 2Q-104 62-81 50Q-76 91-41 81L-18 105L1 92Q38 113 61 82Q101 81 103 49L115 34Q112 85 66 83Q62 121 15 106L-7 125L-30 108Q-78 120-80 81Q-128 85-123 37Z','#ad3026')+
   path('M-100-69Q-105-92-66-89M-60-98Q-42-126-17-112M0-119Q23-133 50-106M67-103Q88-106 93-83','none','#ffc349',7);
  const face=path('M-67-26C-58-103 71-105 87-33C91-6 112 1 96 34C77 85-28 87-61 48C-89 18-70-2-67-26Z',fur,outline,4)+
   path('M-44-56Q-27-86-40-91Q-14-92-5-81Q-5-93-12-100Q18-104 33-83L42-94Q59-76 39-59Q8-37-44-56Z','#f89520')+
   path('M-39-88Q-14-90-5-76Q-2-91-9-99Q17-99 33-80L43-91','none',outline,4)+
   oval(-45,19,16,8,'#ff8b63')+oval(84,13,13,8,'#ff8b63')+
   eye(-20,-5,.95,'eyeL',1)+eye(60,-9,.90,'eyeR',1)+
   group('browL',path('M-13 2Q-4-8 10-2','none','#793624',6))+
   group('browR',path('M-9-2Q2-8 12 1','none','#793624',6))+
   oval(22,43,41,29,cream)+
   group('mouth',path('M-4 30Q21 84 49 30Z','#522335',ink,3)+path('M7 45Q20 36 38 44Q23 60 7 45','#ff7b7a'))+
   oval(2,26,29,20,cream)+oval(45,25,29,20,cream)+
   path('M-6 34Q10 47 23 27Q37 46 53 32','none',ink,4)+
   path('M6 12C4 3 43 1 41 11Q40 18 23 28Q7 20 6 12Z',ink)+oval(18,10,7,2.8,'#ac6870')+
   many(3,i=>circle(-15+i*7,22+i%2*6,1.8,'#c58a53')+circle(52+i*7,22+i%2*6,1.8,'#c58a53'));
  return mane+at(-61,-58,ear,-23)+at(77,-61,ear,21)+face;
 }
 function lion(){
  const tail=path('M-160-54C-250-36-267-26-286-110Q-299-163-328-137','none',outline,20)+
   path('M-160-54C-250-36-267-26-286-110Q-299-163-328-137','none','#ffb335',12)+
   path('M-325-142Q-357-152-358-114L-365-104Q-307-95-325-142Z',paint('mane'),outline,4);
  const leg=path('M-23-4Q-38-90 1-93Q28-94 19-4Z',fur,outline,4)+at(7,0,paw(),0,.93);
  return group('tail',tail)+group('backFar',leg)+group('frontFar',leg)+
   group('torso',path('M-206-8C-252-57-231-119-178-129C-109-140-105-107-45-176Q45-207 43-87Q33-3-58-11Z',fur,outline,5)+
    path('M-135-38Q-80-52-47-139Q36-136 26-52Q20-13-67-15L-135-21Z','#ffe090')+
    path('M-208-100Q-196-123-160-119','none','#ffea8e',9))+
   group('hind',path('M-209-6Q-248-51-207-95Q-169-123-141-88Q-110-50-146-12L-121-4Q-154 13-209-6Z',fur,outline,4)+at(-129,2,paw(),0,1.08))+
   group('front',leg)+group('arm',path('M0 0','none',outline,45)+path('M0 0','none','#ffaf36',37))+group('reach',paw())+
   group('head',lionFace());
 }
 function mouse(){
  const ear=circle(0,0,34,grey,plum,3.7)+circle(0,0,25,'#ff90ab')+oval(-4,-8,16,12,'#ffbac9');
  const arm=path('M0 0Q-6-13-14-14Q-28-12-18-1L-6 10',grey,plum,3);
  return group('thread',path('M14-20C72 17 94-28 76-36Q62-44 60-30','none',plum,7)+path('M14-20C72 17 94-28 76-36Q62-44 60-30','none','#fda1ad',3.5))+
    group('footA',oval(-12,-3,15,6,'#f3adbb',plum,3))+group('footB',oval(10,-3,15,6,'#f3adbb',plum,3))+
    group('armA',arm)+path('M-12-63C17-79 42-11 15-8Q-21-2-25-18Q-33-48-12-63Z',grey,plum,4)+oval(-9,-28,13,19,'#fff2de')+
    group('armB',arm)+group('mouseHead',
     at(-29,-31,ear,0,.78)+at(28,-26,ear)+
     path('M-42-16Q-32-40-10-35L-15-43L1-37L3-43Q31-33 35-5Q47 28 6 33Q-31 44-61 12Q-55-3-42-16Z',grey,plum,3.4)+
     path('M-58 12Q-30 3-23 15Q-5 32 20 24Q-21 47-58 12','#fff2df')+
     oval(12,11,11,5,'#fc94ad')+eye(-34,0,.42,'mEyeL',-1)+eye(-6,-4,.58,'mEyeR',-1)+
     group('smile',path('M-36 19Q-22 42-14 14Q-21 20-36 19Z',ink)+path('M-31 22Q-15 18-22 25L-26 26Z','#ff8d93'))+
     path('M-43 17Q-29 23-15 14','none',ink,2.5)+oval(-59,9,8,7,ink)+circle(-61,6,2.2,'white')+
     path('M6 11L45 4M7 15L42 20M-48 14L-76 11','none',plum,1.7));
 }
 function trap(){
  const d='M-45-320C-135-311-233-216-255-97L-284-11Q-135 26 168 0Q139-179 70-258Q36-316-45-320Z';
  return path('M-46-320Q-68-416 21-560','none','#8b513c',8)+path(d,paint('rope'),'#734131',6)+
    path('M-279-12Q-138 23 163-1','none','#ffc77c',3)+
    many(4,i=>oval(-45,-316+i*6,24,4,'#f5b368','#7e3f32',2));
 }
 function build(n){
  const p=palettes[n];
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500" role="img" aria-label="'+lionScenes[n].title+'، الأسد والفأر" stroke-linecap="round" stroke-linejoin="round">'+defs(p)+group('camera',landscape(n,p)+
    group('shade',oval(0,0,209,21,'#86512940'))+group('mouseShade',oval(0,0,53,10,'#86512944'))+
    group('lion',lion())+group('net',trap())+group('mouse',mouse())+
    group('chew',many(3,i=>at(0,0,path('M0-12V-22','none','#ffffca',5),120*i)))+
    group('joy',many(12,i=>at(400+205*Math.cos(i*.524),215+166*Math.sin(i*.524),spark,i*20,.68+(i%3)*.44)))+
    foreground(p))+'</svg>';
 }
 // Audio time, rather than frame count, drives every pose, even after scrubbing.
 function mount(screen,n){
  screen.innerHTML=build(n);
  const nodes={};
  for(const el of screen.querySelectorAll('g[id]'))nodes[el.id.slice(5)]=el;
  const set=(name,t)=>nodes[name].setAttribute('transform',t);
  const show=(name,value)=>nodes[name].setAttribute('opacity',value?1:0);
  const move=(id,...params)=>set(id,pos(...params));
  const armPaths=nodes.arm.querySelectorAll('path');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const {sin,cos,abs,PI}=Math;
  return function frame(ms,role){
   const t=ms/1000,u=reduced?0:t;
   function ramp(a,b){
    const h=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return h*h*(3-2*h);
   }
   const arch=(a,b)=>sin(PI*ramp(a,b));
   const lift= n===3?ramp(7.45,8.42):0;
   const asleep=n===0?1-ramp(5.95,6.78):0;
   const walk=n===2?1-ramp(3.6,4.35):0;
   const caught=n===2?ramp(4.6,5.2):n===3?1-lift:0;
   const reach=n===1?ramp(.3,1.58)-ramp(15.28,16.02):0;
   const laugh=n===1&&t>13.15&&t<14.25;
   const roar=n===2&&t>7.15&&t<8.39;
   const chew=n===3&&t>4.34&&t<7.27;
   const happy=n===3&&t>7.9;
   const jump=n===3?arch(7.85,8.94):0;
   const dip=asleep*81+caught*21;
   const bounce=abs(sin(6.5*u))*walk;
   const x=n===2?155+282*ramp(0,4.18):n===3?437:398;
   const y=401-44*jump-8*bounce;
   const zoom=reduced?1:1+[.05*ramp(0,6),.12*arch(0,17),.04*ramp(5,12),.13*arch(0,8)][n];
   set('camera','translate(500 255) scale('+zoom+') translate(-500 -255)');
   move('clouds',-u*3,0);move('crown',0,0,sin(u*1.5)*1.6);
   move('fly',747+sin(u*1.7)*66,201+sin(u*2.8)*26,-20+cos(u*1.7)*17,.83);
   set('wings','scale('+(.28+.72*abs(cos(u*11)))+' 1)');
   move('shade',x-78,413,0,1-jump*.22);
   move('lion',x,y);
   set('tail','translate(-163 -54) rotate('+(sin(2.5*u)*9-asleep*12)+') translate(163 54)');
   set('torso','scale(1 '+(1-asleep*.24+.028*sin(3*u))+')');
   const stride=walk*24*sin(6.5*u);
   move('backFar',-171-stride,-14-abs(stride)*.5);
   move('frontFar',27+stride,-14-abs(stride)*.5);
   move('hind',stride*.63,-Math.max(0,stride)*.44);
   move('front',-61-stride,1-Math.max(0,-stride)*.6);
   const pawX=74+asleep*42+reach*133+stride,pawY=-1-reach*124-abs(stride)*.45;
   for(const arm of armPaths)arm.setAttribute('d','M14-106 Q66 '+(-55+reach*31)+' '+(pawX-13)+' '+(pawY-12));
   move('reach',pawX,pawY,-reach*6-asleep*10,1.04);
   const talk=role==='lion',squeak=role==='mouse';
   move('head',asleep*28+14,-211+dip+sin(u*2.8)*3+(laugh?sin(u*21)*7:0)+(talk?sin(u*9)*3:0),
     8-asleep*21+sin(2*u)*2-(laugh||roar?21:0)+jump*7,1.03);
   move('browL',-19,-36,roar?20:caught?-15:5);
   move('browR',59,-41,roar?-20:caught?15:-5);
   const open=roar?2.14:(talk||laugh) ? .62+abs(sin(t*14))*.92 : .1;
   set('mouth','translate(0 30) scale(1 '+open+') translate(0 -30)');
   const blink=(u%3.6>3.43);
   for(const eye of ['eyeL','eyeR','mEyeL','mEyeR']){
    const closed=eye[0]==='m'?u%2.9>2.77:asleep>.4||blink||laugh||roar||jump>.5;
    show(eye,!closed);show(eye+'lid',closed);
   }
   set('net',pos(x,404-(n===2?480*(1-ramp(4.28,5.19)):0))+' scale('+(1+lift*.48)+' '+(1-lift)+')');
   show('net',n===2||n===3&&lift<1);
   const run=n===0?ramp(3.5,6)-ramp(6,7.55):n===1?ramp(15.1,17.4):n===2?ramp(9.2,11.88):0;
   let mx,my,scale=1;
   if(n===0){
    mx=735-321*ramp(3.5,6.05)+249*ramp(6.05,7.05);
    my=401-258*arch(4.75,7.40)-51*arch(6.05,6.89)-13*abs(sin(11*u))*run;
    scale=.92-.17*run;
   }else if(n===1){
    mx=667-59*reach+145*run;my=401-151*reach-25*abs(sin(u*11))*arch(15.2,17.3);scale=1.12;
   }else if(n===2){
    mx=1110-410*run;my=402-abs(sin(12*u))*18*arch(9.2,11.88);
   }else{
    mx=700-70*ramp(3.4,4.5)+67*lift;my=402-32*jump;scale=1.14;
   }
   move('mouseShade',mx,411,0,1-.7*reach-.55*run);
   move('mouse',mx,my,squeak?sin(12*u)*3:0,scale);
   move('thread',0,0,sin(4*u)*8);
   const feet=sin(19*u)*(run>0&&run<1?10:0);
   move('footA',feet,0);move('footB',-feet,0);
   move('armA',-17,-34,20+sin(4*u)*12);
   move('armB',9,-29,(squeak||happy?70+sin(9*u)*20:sin(3*u)*12-12));
   move('mouseHead',-8+(chew?5*sin(u*26):0),-71+sin(u*3)*2,chew?-12:11+sin(u*3)*3+(squeak?sin(u*12)*6:0));
   const gap=(squeak||chew) ? .35+abs(sin(t*14)) : 0;
   set('smile','translate(0 18) scale(1 '+gap+') translate(0 -18)');
   move('chew',mx-77,my-48,t*177);show('chew',chew&&sin(t*22)>0);
   move('joy',42,0,0,1+.03*sin(8*u));show('joy',happy&&t<10.8);
  };
 }
 return {mount};
})();
