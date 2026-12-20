// Animated school courtyard. The narrator's clock drives the motions, even when scrubbing.
const schoolStage=(()=>{
 const {path,oval,circle,group,pos,at,paint,gradient,many}=vectors;
 const white='#fffdf6',navy='#302457',gold='#ffbd31',coral='#ff6559',blue='#338ee5';
 const box=(x,y,w,h,r,c,b='none',sw=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+sw+'"/>';
 const gleam=path('M0-19Q2-2 15 0Q2 2 0 19Q-2 2-15 0Q-2-2 0-19',white);
 function clock(name){
  return circle(0,0,66,gold,navy,5)+circle(0,0,55,white)+
   many(12,i=>at(0,0,path('M0-48V-42','none',navy,4),i*30))+
   group(name,path('M0 0V-36','none',coral,6))+path('M-20 13L0 0','none',navy,8)+circle(0,0,6,blue);
 }
 function scene(){
  const tree=box(-14,0,28,145,10,'#975538')+circle(0,-20,98,'#098f74')+circle(0,-62,83,'#25cb87')+circle(-24,-93,53,'#79dc54')+
   path('M-63-101Q-53-126-21-131','none','#c9fa75',12)+many(5,i=>circle(-34+19*i,-41-32*Math.sin(i*2),7,i%2?gold:coral));
  const flower=many(6,i=>at(0,0,circle(0,-8,6,i%2?'#ffe8b4':white),60*i))+circle(0,0,6,gold);
  const cloud=box(-95,-13,190,28,14,white)+circle(-20,-23,37,white)+circle(24,-9,23,white);
  const pane=box(0,0,76,69,6,white,'#c87841')+box(5,5,66,59,3,paint('pane'))+path('M38 2v64M4 33h69','none',white,5);
  const bank=many(6,i=>circle(i*47,0,35,i%2?'#33ae74':'#2cbe82'));
  return '<defs>'+gradient('sky','#4ec5ff','#e5fbff')+gradient('pane','#9ceafa','#248ddd')+gradient('shirt','#5ba6ff','#246ae6')+gradient('bricks','#fff2a3','#ffc764')+'</defs>'+
   box(0,0,1000,500,0,paint('sky'))+circle(802,95,71,'#fff9be66')+circle(802,95,53,'#ffde52')+
   group('clouds',at(175,99,cloud)+at(630,62,cloud,0,.58))+
   box(0,290,1000,210,0,'#8ede63')+
   box(106,160,788,161,7,paint('bricks'),'#a9563a')+box(82,146,836,33,5,coral,'#a9563a',6)+
   many(6,i=>at(132+93*i+(i>2?202:0),201,pane))+
   box(364,142,272,179,0,white,'#a9563a',5)+
   path('M333 158L500 24 667 158Z',coral,'#963b42',7)+at(500,106,clock(''),0,.62)+
   box(435,183,130,130,4,'#a15646','#743933',6)+path('M500 186V315','none','#743933',6)+circle(482,261,6,gold)+circle(518,261,6,gold)+
   path('M330 320H670L995 500H5Z','#ffdda3')+path('M395 320L239 500M605 320L761 500M230 375H770M114 438H886','none','#efbe7c',2)+
   box(352,310,296,20,10,'#fff4d8','#a9563a')+at(86,210,tree)+at(914,205,tree)+at(0,337,bank)+at(765,337,bank)+
   many(14,i=>at(12+i*34+(i>6?535:0),449+(i%3)*17,flower,0,.86));
 }
 function pupil(id,girl){
  const hair=girl?navy:'#542526',skin=girl?'#ffca99':'#d88b52',edge='#733c37';
  const leg=box(-11,0,22,75,9,girl?white:navy,navy)+box(-17,56,34,19,8,coral,navy,4)+box(-18,70,36,6,3,white,navy);
  const arm=box(-12,0,24,65,12,skin,edge)+box(-18,-8,36,46,14,blue,navy)+circle(0,68,14,skin,edge);
  const head=oval(0,0,75,72,skin,edge,4)+
   [-71,71].map(x=>circle(x,9,13,skin,edge)).join('')+
   path('M-69 9C-111-55-33-114 18-88Q84-87 76 4Q42-18 35-46Q12-18-21-26L-10-43Q-48-37-69 9Z',hair,navy)+
   (girl?circle(36,-65,15,'#ff475f')+circle(64,-58,14,'#ff475f')+circle(50,-62,9,gold):'')+
   [-1,1].map(d=>oval(44*d,22,14,7,'#f27569')+path('M'+(27*d-11)+'-14q10-9 21 0','none',hair,5)).join('')+
   group(id+'eyes',[-25,25].map(x=>oval(x,6,10,14,navy)+circle(x-3,1,4,white)).join(''))+
   group(id+'blink',path('M-34 9q10-10 19 0M16 9q9-10 19 0','none',navy,5))+
   path('M-17 33Q0 41 17 33Q0 66-17 33Z','#e9525e',navy,4);
  return group(id,
    (girl?oval(0,-172,82,87,hair):'')+box(-60,-147,120,100,25,girl?coral:'#10b6a4',navy,4)+
    group(id+'leftLeg',leg)+group(id+'rightLeg',leg)+
    path('M-36-155Q0-176 36-155L43-76Q0-64-43-76Z',paint('shirt'),navy,4)+
    (girl?path('M-42-97L42-97L57-57H-57Z','#394680',navy,4):'')+
    path('M-28-155L0-119L28-155Z',white)+many(3,i=>circle(0,-115+i*12,2.7,white))+
    group(id+'left',arm)+group(id+'right',arm)+group(id+'head',head));
 }
 function build(){
  const bin=box(-52,-121,104,120,16,'#159778','#145863',4)+box(-60,-128,120,19,7,'#5de3aa','#145863',4)+
   box(-39,-96,78,84,13,'#40c89a')+circle(0,-58,29,white)+path('M-15-59L-4-46L16-70','none','#00956e',8);
  const poster=box(-94,-120,188,240,14,white,navy,5)+box(-55,-131,110,23,6,'#f99f38','#b45833')+
   many(5,i=>at(0,-77+i*39,circle(-57,0,13,['#14b187','#ff8755','#7e64ed'][i%3])+
    path('M-63 0L-58 5L-51-5','none',white,3)+box(-31,-6,95-i%2*22,12,6,'#8273d7')));
  const book=box(-39,-24,78,48,6,coral,navy)+box(-36,-8,72,24,3,white)+box(-18,-17,36,6,2,gold);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500" role="img" aria-label="تلاميذ في ساحة المدرسة" stroke-linecap="round" stroke-linejoin="round">'+
   scene()+group('shadows',oval(0,0,86,14,'#99593740'))+group('shadeB',oval(0,0,86,14,'#99593740'))+
   pupil('sam',false)+pupil('sara',true)+group('paper',path('M-14 0L-18-11L-5-8L7-18L13-6L21 1L7 16L-8 15Z',white,'#898cbd'))+
   group('bin',bin)+group('book',book)+group('poster',poster)+group('clock',clock('hand'))+
   group('heart',path('M0 25C-66-15-21-49 0-22C27-48 56-9 0 25Z','#ff4f75',white,4))+
   group('sparkles',many(6,i=>at(94*Math.cos(i*1.05),113*Math.sin(i*1.05),gleam,20*i,.62+i%2*.31)))+'</svg>';
 }
 function mount(screen,index){
  screen.innerHTML=build();
  const nodes={};
  for(const el of screen.querySelectorAll('g[id]'))nodes[el.id.slice(5)]=el;
  const move=(id,...args)=>nodes[id].setAttribute('transform',pos(...args));
  const show=(id,on)=>nodes[id].setAttribute('opacity',on?1:0);
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  return function draw(ms,role,i,line){
   const t=ms/1000,u=calm?0:t,{sin,abs}=Math;
   const ramp=(a,b)=>{
    const h=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return h*h*(3-2*h);
   };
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
 return {mount};
})();
