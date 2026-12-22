// The school courtyard. Positions, footsteps and gestures follow the audio clock.
const schoolStage=(()=>{
 const {path,oval,circle,group,pos,at,paint,gradient,many}=vectors;
 const navy='#28345d',white='#fffdf2',blue='#3985ef',gold='#ffbc31',coral='#ff6062';
 function box(x,y,w,h,r,fill,stroke='none',width=3){
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
 }
 const gleam=path('M0-22Q3-3 17 0Q3 3 0 22Q-3 3-17 0Q-3-3 0-22',white);
 const book=box(-39,-24,78,48,6,'#ff6459','#a63b40')+box(-36,-4,72,25,4,white)+box(-34,-1,68,9,3,'#ffe3bc')+path('M-25-15H3','none','#ffd592',5);
 function school(){
  const pane=box(-31,-33,62,66,6,paint('pane'),'#995347',4)+path('M-28-10H28M0-32V31','none',white,4)+
    path('M-25 7L-13-5M6 23L25 4','none','#8ae8ff',5)+box(-37,30,74,8,4,white);
  const dial=circle(0,0,39,gold,'#b35134',4)+circle(0,0,33,white)+
    many(12,i=>at(0,0,path('M0-29V-26','none',navy,2.5),i*30))+
    path('M-16 10L0 0V-22','none',navy,4.5)+circle(0,0,4,coral);
  return box(154,167,692,158,6,'#efa353','#a95842',4)+box(156,178,688,119,2,paint('wall'))+
   box(139,149,722,29,8,'#d44b42','#923643',4)+box(139,146,722,18,8,'#ff6e5d')+
   [217,307,693,783].map(x=>at(x,236,pane)).join('')+
   box(367,135,266,186,4,paint('wall'),'#a95842',4)+
   path('M342 157L500 39L658 157Z','#ff6654','#ac3846',5)+
   path('M332 155L500 30L668 155','none','#a63141',20)+
   path('M332 151L500 26L668 151','none','#ff9470',10)+at(500,104,dial)+
   box(430,179,140,147,7,'#804341')+box(440,187,120,139,4,'#b66446')+
   box(497,185,6,140,3,'#804341')+circle(483,264,6,gold)+circle(517,264,6,gold)+
   box(379,161,31,166,5,white)+box(590,161,31,166,5,white)+
   box(369,307,262,21,5,'#e7b990','#a16d62')+box(353,323,294,15,5,'#ffe2a8','#a16d62');
 }
 function tree(x,y,s){
  return at(x,y,oval(0,0,97,12,'#379e725e')+box(-15,-166,30,172,13,'#a75539','#783c36',4)+
   path('M0-77L-47-139M3-96L44-157','none','#964d37',14)+
   circle(-49,-160,58,'#13ac78')+circle(43,-161,67,'#0e9b70')+circle(1,-217,78,paint('tree'))+
   path('M-58-230Q-51-265-16-274','none','#d0f77b',12)+
   many(6,i=>circle(-70+(i*59)%137,-138-(i*51)%108,7,i%2?gold:'#ff7762')),0,s);
 }
 function background(){
  const cloud=path('M-95 0Q-96-18-62-21C-54-63-9-51-4-39C11-92 74-52 70-26Q109-24 116 0Z',white);
  return '<defs>'+gradient('sky','#4ec5ff','#e5fbff')+gradient('pane','#52deff','#4387d7')+
    gradient('wall','#fff0a7','#ffc556')+gradient('tree','#aaed52','#22be70')+
    gradient('path','#fce9af','#ffcf8d')+gradient('shirt','#5ebfff','#3476ee')+'</defs>'+
    box(0,0,1000,500,0,paint('sky'))+circle(803,88,69,'#fff8ba77')+circle(803,88,52,'#ffdf64')+
    group('clouds',at(160,90,cloud)+at(663,59,cloud,0,.5)+at(903,165,cloud,0,1.3))+
    path('M0 202Q234 102 537 239Q860 122 1000 223V365H0Z','#70cfb5')+
    box(0,294,1000,220,0,'#91dc61')+path('M353 306L660 306L1010 494V510H0V491Z',paint('path'))+
    path('M-10 371H1010V472H-10Z',paint('path'))+
    path('M0 454H1000M0 399H1000M180 380L37 472M775 380L880 472M380 347L290 500M633 350L701 500M500 353V489','none','#efad6955',3)+
    school()+tree(99,324,1.12)+tree(909,333,1.04)+
    many(22,i=>circle((i<11?0:790)+(i%11)*21,339,19+(i*47)%32,i%2?'#48c372':'#2bb879'))+
    many(20,i=>circle((i<10?8:820)+(i%10)*18,329-i*13%26,5,i%2?white:gold));
 }
 function garden(){
  return path('M0 432Q116 439 288 500H0ZM680 500Q867 431 1000 456V500Z',paint('tree'))+
    many(14,i=>at((i<7?17:815)+i%7*26,461+i*35%35,many(5,k=>at(0,0,oval(0,-9,6,9,i%2?white:'#ff9cb4'),k*72))+circle(0,0,5,gold),0,.64+i%3*.26));
 }
 function pupil(id,girl){
  const skin=girl?'#ffc58e':'#da8c56',edge=girl?'#a85338':'#8d4833',hair=girl?'#392343':'#582d27';
  const eye=oval(0,0,9,14,'#261b3c')+circle(-3,-5,3.5,'white')+circle(4,4,1.8,white);
  const head=many(2,i=>at(i?69:-69,3,circle(0,0,14,skin,edge)+circle(0,0,7,'#f18f71')))+
   oval(0,-4,71,69,skin,edge,4)+
   (girl?path('M-69 5C-90-79-10-106 18-82Q72-79 73 3Q52-3 31-45Q10-14-50-16L-42-29Q-62-24-69 5Z',hair,navy,3)+
    at(39,-65,path('M1 0Q-34-31-26 8Q-24 25 0 8Q34 32 28 0Q25-19 1 0',coral,'#b73655')+circle(0,5,9,gold),15):
    path('M-69 5Q-94-31-73-54L-82-70L-57-67Q-38-103-3-87Q26-109 45-76Q91-74 70 6L54-20Q33-16 27-42Q5-22-28-21L-20-36Q-41-20-56-26Z',hair,'#422432',4))+
   path('M-52-59Q-36-74-10-68','none',girl?'#734967':'#924332',7)+
   path('M-41-10Q-35-16-23-13M22-13Q32-17 41-10','none',hair,4)+
   group(id+'eyes',at(-29,6,eye)+at(29,6,eye))+
   group(id+'blink',path('M-38 5Q-29 15-20 5M20 5Q29 15 38 5','none',navy,4))+
   oval(-44,25,13,6,'#fc8373')+oval(44,25,13,6,'#fc8373')+
   group(id+'mouth',path('M-16 28Q0 35 16 28Q1 62-16 28','#562337','#662339')+oval(0,39,7,3,'#ff8b91'));
  const leg=box(-13,-4,26,78,12,girl?white:navy,navy)+box(-16,55,40,21,10,coral,navy)+box(-16,70,40,7,3,white,navy,2);
  const arm=box(-11,-5,22,72,11,skin,edge)+box(-15,-12,30,42,10,'#4c99ee',navy)+circle(0,70,13,skin,edge);
  return group(id,
    (girl?oval(0,-172,82,87,hair):'')+box(-60,-147,120,100,25,girl?coral:'#10b6a4',navy,4)+
    group(id+'leftLeg',leg)+group(id+'rightLeg',leg)+
    path('M-36-155Q0-176 36-155L43-76Q0-64-43-76Z',paint('shirt'),navy,4)+
    (girl?path('M-42-97L42-97L57-57H-57Z','#394680',navy,4):'')+
    path('M-28-155L0-119L28-155Z',white)+
    many(3,i=>circle(0,-115+i*12,2.7,white))+
    group(id+'left',arm)+group(id+'right',arm)+group(id+'head',head));
 }
 function bin(){
  return box(-52,-121,104,120,16,'#159778','#145863',4)+box(-60,-128,120,19,7,'#5de3aa','#145863',4)+
   box(-39,-96,78,84,13,'#40c89a')+circle(0,-58,29,white)+path('M-15-59L-4-46L16-70','none','#00956e',8);
 }
 function poster(){
  return box(-94,-120,188,240,14,white,navy,5)+box(-55,-131,110,23,6,'#f99f38','#b45833')+
   many(5,i=>at(0,-77+i*39,circle(-57,0,13,['#14b187','#ff8755','#7e64ed'][i%3])+
    path('M-63 0L-58 5L-51-5','none',white,3)+box(-31,-6,95-i%2*22,12,6,'#8273d7')));
 }
 function build(){
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500" role="img" aria-label="تلاميذ في ساحة المدرسة" stroke-linecap="round" stroke-linejoin="round">'+
   background()+group('shadows',oval(0,0,86,14,'#99593740'))+group('shadeB',oval(0,0,86,14,'#99593740'))+
   pupil('sam',false)+pupil('sara',true)+group('paper',path('M-14 0L-18-11L-5-8L7-18L13-6L21 1L7 16L-8 15Z',white,'#898cbd'))+
   group('bin',bin())+group('book',book)+group('poster',poster())+
   group('clock',circle(0,0,66,gold,navy,5)+circle(0,0,55,white)+
    many(12,i=>at(0,0,path('M0-48V-42','none',navy,4),i*30))+
    group('hand',path('M0 0V-36','none',coral,6))+path('M-20 13L0 0','none',navy,8)+circle(0,0,6,blue))+
   group('heart',path('M0 25C-66-15-21-49 0-22C27-48 56-9 0 25Z','#ff4f75',white,4))+
   group('sparkles',many(6,i=>at(94*Math.cos(i*1.05),113*Math.sin(i*1.05),gleam,20*i,.62+i%2*.31)))+
   garden()+'</svg>';
 }
 function mount(screen,index,fair=false){
  screen.innerHTML=build();
  const nodes={};
  for(const el of screen.querySelectorAll('g[id]'))nodes[el.id.slice(5)]=el;
  const move=(id,...args)=>nodes[id].setAttribute('transform',pos(...args));
  const show=(id,on)=>nodes[id].setAttribute('opacity',on?1:0);
  if(fair){
   const svg=screen.querySelector('svg');
   svg.insertAdjacentHTML('beforeend',fairDecor(index));
  }
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  return function draw(ms,role,i,line){
   const t=ms/1000,u=calm?0:t,{sin,abs}=Math;
   const ramp=(a,b)=>{
    const h=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return h*h*(3-2*h);
   };
   if(fair){
    const speaker=i%2?'sam':'sara';
    const ease=calm?1:ramp(line.start/1000,line.start/1000+.45);
    for(const [id,x,sign] of [['sam',188,-1],['sara',812,1]]){
     const talking=speaker===id&&role;
     const wave=talking?105+sin(u*6)*14:19;
     const blink=!calm&&(u+sign*.63)%3.4>3.24;
     move(id==='sam'?'shadows':'shadeB',x,444);
     move(id,x,444);move(id+'head',0,-205+sin(u*4)*2,sign*4);
     move(id+'left',-40,-139,sign>0?wave:15);
     move(id+'right',40,-139,sign<0?-wave:-15);
     move(id+'leftLeg',-19,-77);move(id+'rightLeg',17,-77);
     show(id+'eyes',!blink);show(id+'blink',blink);
     const mouth=talking&&!calm?.74+.3*sin(u*25):.4;
     nodes[id+'mouth'].setAttribute('transform','translate(0 '+(30*(1-mouth))+') scale(1 '+mouth+')');
    }
    for(const key of ['paper','book','heart','poster','bin','clock'])show(key,false);
    move('clouds',u*3,0);
    move('sparkles',500,272,8*sin(u*3),1.5);
    show('sparkles',i===4);
    const panel=screen.querySelector('#fairPanel');
    panel.setAttribute('transform',pos(500,268+(1-ease)*20,1.8*sin(u*2),.92+.08*ease));
    panel.querySelectorAll('[data-frame]').forEach((v,j)=>v.setAttribute('opacity',j===i?1:0));
    screen.querySelector('#fairFlags').setAttribute('transform',pos(0,4*sin(u*3)));
    return;
   }
   const phase=index===0?i:4+i;
   const progress=ramp(line.start/1000,line.times.at(-1)/1000+.5);
   const approach=!index?ramp(3.44,6.65):ramp(3.45,6.36);
   const helping=phase===2||phase===7;
   const handing=helping?ramp(line.start/1000+.25,line.start/1000+1.76):0;
   const fall=ramp(1.18,2.43);
   const queue=ramp(13.22,16.5);
   const presenting=!index?ramp(9.7,11.22):0;
   const pace=calm?0:Math.sin(approach*Math.PI)*sin(u*10);
   const linePace=phase===8?sin(u*10)*Math.sin(queue*Math.PI):0;
   const ax=index?257+approach*117-queue*130:228+approach*155-presenting*81;
   const bx=index?744-approach*118-queue*130:772-approach*155+presenting*81;
   function pose(id,x,l,r,stride){
    const girl=id==='sara';
    const h=girl?441:444;
    const nod=sin(u*3+(girl?1:0));
    const shut=calm?false:(u+(girl?.42:0))%3.25>3.05;
    move(girl?'shadeB':'shadows',x,h);
    move(id,x,h-abs(stride)*7,0,girl?.98:1.04);
    move(id+'head',0,-205+nod*2,nod*3+(girl?-4:4));
    move(id+'left',-40,-139,l);move(id+'right',40,-139,r);
    move(id+'leftLeg',-19,-77,stride*25);
    move(id+'rightLeg',17,-77,-stride*25);
    show(id+'eyes',!shut);show(id+'blink',shut);
   }
   const wave=146+sin(u*9)*14;
   const greeting=phase===0||phase===3;
   pose('sam',ax,greeting?wave:14+pace*23,helping?-87:phase===4?-71:phase===6?-29:-12-pace*26,pace+linePace);
   pose('sara',bx,helping?89:phase===6?32:17-pace*22,greeting?-wave:-16+pace*24,-pace-linePace);
   move('clouds',u*3,0);
   show('book',helping);
   move('book',ax+112+(bx-ax-224)*handing,294-11*sin(handing*Math.PI),6-12*handing,.84);
   show('heart',helping&&handing>.62);
   move('heart',500,227-38*handing,0,.82+.1*sin(6*u));
   show('poster',phase===3);
   move('poster',500,276,3*sin(2*u),.65+presenting*.4);
   show('bin',phase===4||phase===5&&t<4.25);
   move('bin',487,427,0,1-ramp(3.9,4.25));
   show('paper',phase===4&&fall<.995);
   move('paper',369+118*fall,281+37*fall-83*sin(fall*Math.PI),u*185);
   show('clock',phase===5);
   move('clock',500,213,0,1+.045*sin(7*u));
   move('hand',0,0,-63+progress*63);
   show('sparkles',phase===6||phase===3||phase===8&&queue>.86);
   move('sparkles',phase===3?500:phase===6?(progress<.52?ax:bx):bx,phase===3?258:306,7*sin(u*4),phase===3?1.24:1+.08*sin(u*5));
  };
 }
 return {mount,pupil};
})();
