// A 1000 × 500 stage. All movement is derived from the current audio timestamp,
// so pausing, scrubbing or replaying a scene also resets every moving part.
const jungleArt=(()=>{
 const {path:p,circle:c,oval:o,at,group:g,many,pos,paint,gradient}=vectors;
 const navy='#32233e',edge='#913c20',white='#fff9df',gold='#ffca3a',rose='#ff5e67';
 const box=(x,y,w,h,r,color,stroke='none',width=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${stroke}" stroke-width="${width}"/>`;
 const defs='<defs>'+gradient('sky','#55ccf6','#fcf4bd')+gradient('water','#19bee1','#6bf4ce')+
 gradient('hill','#72ccd0','#218e99')+gradient('orange','#ffce56','#ff8b27')+gradient('gold','#fff47e','#ffb519')+gradient('leaf','#77da60','#22b67d')+'</defs>';
 const eye=o(0,0,9,12,navy)+c(-2.7,-4,3.9,'white')+c(4,4,1.7,'white');
 const shine=p('M0-18Q1-2 14 0Q2 1 0 18Q-2 1-14 0Q-2-2 0-18','#fffbd3');
 const star=p('M-10-53Q0-74 10-53L24-27 53-23Q76-20 59-3L37 18 42 46Q46 67 26 57L0 44-26 57Q-46 67-42 46L-37 18-59-3Q-76-20-53-23L-24-27Z',paint('gold'),'#cc691c',6)+
  p('M-48-12L-17-16-4-42','none','#fffde1',7)+c(-18,5,5,navy)+c(18,5,5,navy)+p('M-8 14Q0 24 8 14','none',navy,4);
 const smile=p('M-9 12Q0 22 10 12','none',navy,4);
 const die=box(-59,-52,118,118,24,'#8e4ac8','#4b2b7c',6)+box(-59,-64,118,112,24,'#fff7f9','#4b2b7c',6)+
  many(4,i=>c(i%2?26:-26,i<2?-32:18,12,'#fd5563'));
 const map=p('M-88-47L-28-62 26-42 81-61 88 43 27 63-29 43-84 59Z','#ffe699','#97532d',5)+
  p('M-28-58L26-39 27 59-29 40Z','#fff4bb')+p('M-27-58L-29 40M26-39L27 57','none','#f6bd69')+
  p('M-69 30Q-74-18-52-26Q-21-47-30-7T21 24Q50 17 53-13','none','#b1754d',5).replace('<path','<path stroke-dasharray="6 10"')+
  p('M39-36L65-15M42-11L63-39','none','#ef4754',9)+c(-68,29,8,'#11af95');
 function ladder(h=250){
  const rail=box(-62,-h,20,h,10,'#ffad44','#8c4324',5)+p('M-55 '+(-h+12)+'v'+(h-25),'none','#ffdf85',4);
  return many(Math.floor(h/44),i=>box(-50,-h+21+i*44,100,16,6,'#ffcc5f','#924222',4))+rail+at(104,0,rail);
 }
 function head(){
  return p('M-65 7Q-71-21-57-39Q-47-56-30-40Q0-51 26-41Q51-58 61-33Q79 10 48 30Q17 51-28 39Q-60 33-65 7Z',paint('leaf'),'#135f53',5)+
    p('M-60 12Q0-9 63 9C51 47-42 61-60 12Z','#fff8ae')+at(-35,-19,eye)+at(35,-19,eye)+
    p('M-18 14Q1 30 21 12','none','#294438',4)+o(47,4,10,5,'#ff9696')+o(-47,4,10,5,'#ff9696')+
    c(-7,0,2.6,'#157260')+c(7,0,2.6,'#157260');
 }
 const snakeBody=d=>p(d,'none','#105f56',45)+p(d,'none','#19c887',35)+p(d,'none','#d8fa6b',34).replace('<path','<path stroke-dasharray="2 57"');
 const snake=snakeBody('M-25-47C-48 17 75-2 62 51Q54 84-78 72')+at(-28,-54,head(),-8,.92);
 function cat(){
  const ear=p('M-77 0Q-89-83-60-62L-37-47Q0-58 37-47L60-62Q88-83 77 0C113 100-112 100-77 0Z',paint('orange'),edge,4);
  const cheek=p('M-66-21L-68-52Q-67-59-44-39Z','#ff9785','#e86e22')+
    p('M-78 5L-54 13-77 16M-73 25L-54 23-69 34','#e66a22')+o(-48,27,12,6,'#ff9079')+
    p('M-63 22L-91 17M-63 30L-88 35M-41-13Q-35-18-27-14','none','#68352d',3.7);
  const face=ear+p('M-26-48Q-10-16-14-50M-6-50Q1-12 7-50M14-50Q11-18 27-48','#ec7120')+
    p('M-68 39Q-58 22-36 24Q-25 23-16 15Q0 0 16 15Q24 23 36 24Q60 23 68 39C42 72-44 72-68 39',white)+cheek+
    '<g transform="scale(-1 1)">'+cheek+'</g>'+g('catEyes',at(-32,7,eye)+at(32,7,eye))+
    p('M-16 28Q0 34 16 28C11 53-11 53-16 28',navy,navy)+o(0,40,7,3,rose)+
    p('M-21 24Q-17 35 0 23Q17 35 21 24','none',navy,3.5)+p('M0 24L-6 18Q-8 14 0 14T6 18Z','#662b31',navy,2);
  const leg=box(-13,0,26,44,11,'#ffa032',edge)+box(-17,25,40,20,10,white,edge);
  const arm=box(-13,-6,26,58,13,'#ffa52c',edge)+o(0,46,16,15,white,edge);
  return g('catTail',p('M0 0C-70 17-50-53-80-44','none',edge,24)+p('M0 0C-70 17-50-53-80-44','none','#ffa52b',16)+o(-80,-44,9,10,white),'translate(-25 -37)')+
    g('pawL',leg,'translate(-21 -44)')+g('pawR',leg,'translate(19 -44)')+
    box(-60,-109,61,77,16,'#17b8bd','#245075',5)+box(-65,-79,21,40,8,'#75eeea','#245075')+
    o(0,-74,43,54,'#ffb336',edge,4)+o(2,-62,29,38,white)+g('armL',arm,'translate(-35 -96) rotate(30)')+g('armR',arm,'translate(35 -96) rotate(-53)')+
    p('M-47-102L-1-73 49-103 32-124H-40Z',rose,'#a22e39',4)+
    g('catHead',face,'translate(0 -159)');
 }
 function leaves(x,y,s,colour){
  return at(x,y,many(7,i=>at(0,0,p('M0 0Q-36-42 0-100Q38-43 0 0',i%2?colour:'#13ab87')+p('M0 0L0-70','none','#fff9',2),i*24-72,.69+(i%3)*.17)),0,s);
 }
 function palm(x,h,s){
  return at(x,h,p('M-19 0Q28-108-12-212L15-213Q47-111 12 0Z','#ae6038','#79432c',5)+
   p('M-4-38l22 5M5-82l21 4M10-130l19 3M5-173l19 1','none','#df9354',7)+
   many(7,i=>at(0,-205,p('M0 0Q29-139 135-121Q58-92 0 0Z',i%2?'#159673':'#117561')+p('M6-8Q52-92 111-113','none','#4bc881',5),i*36-161,1.04-i%3*.1))+
   c(1,-201,15,'#9c522a')+c(21,-208,14,'#aa6231'),0,s);
 }
 const cloud=p('M0 0Q1-28 44-23C48-95 125-83 144-45Q192-66 205-18Q243-21 254 0Z','#fffdef');
 function background(){
  return defs+box(0,0,1000,500,0,paint('sky'))+
   many(3,i=>c(726,102,117-i*27,['#fffab82e','#fffdac80','#fffab9'][i]))+
   g('wind',at(90,130,cloud,0,.85)+at(475,89,cloud,0,.45)+at(811,175,cloud,0,.62))+
   p('M0 253L232 109 380 242 461 157 571 252 753 123 1000 276V377H0Z','#9dded2')+
   p('M0 182Q258 144 333 231T617 227Q764 157 1000 221V382H0Z',paint('hill'))+
   p('M0 257Q212 229 396 299T794 246L1000 236V441H0Z','#278269')+
   p('M0 314L462 283Q588 230 1000 290V450H0Z','#83d663')+
   p('M490 271Q297 336 575 319Q794 324 689 362H300Q17 300 490 271Z',paint('water'))+
   p('M417 311h50M553 333h80M275 327h55','none',white,5)+
   palm(106,382,1.07)+palm(924,384,1.25)+palm(828,307,.46)+
   box(0,352,1000,152,0,'#bae765')+
   p('M0 435Q26 343 417 364Q875 324 1000 406V500H0Z','#ffe39f')+
   many(20,i=>o((i*137)%970,383+(i*81)%105,7+i%7,3,i%2?'#f9c37f':'#fff2b6'));
 }
 const petals=many(5,i=>at(0,0,o(0,-10,8,11,rose),72*i))+c(0,0,7,gold);
 function frame(){
  return p('M0 326Q22 394 185 500H0ZM1000 321Q927 434 729 500H1000Z','#096554')+
  many(8,i=>leaves(i<4?i*80:1000-(i-4)*80,434+i%4*35,1.35-i%4*.17,'#0c745f'))+
  many(12,i=>at(i<6?27+i*41:970-(i-6)*40,405+15*(i%6)+19*(i%2),petals,i*36,i%3*.22+.6))+
  many(6,i=>at(i<3?i*76:1000-(i-3)*76,-20,p('M0 0Q-64 38 4 106Q62 51 0 0Z',i%2?'#086358':'#13896a')+p('M0 0L4 88','none','#47bd7b',5),i%2?13:-27,1-i%3*.21));
 }
 const stones=many(4,i=>at(400+i*111,410,box(-48,-12,96,56,15,'#bb7440')+box(-48,-18,96,49,15,'#fff1c4','#c48c4a')+
   '<text text-anchor="middle" font-size="34" font-family="Nunito,sans-serif" font-weight="900" fill="#733a2d" y="18">'+(i+1)+'</text>'));
 const vine='M605 147C510 242 795 250 705 362Q672 395 634 401';
 const sparkleRing=many(7,i=>at(94*Math.sin(i*.898),90*Math.cos(i*.898),shine,17*i,.7+i%2*.25));
 function mount(screen,index){
  screen.innerHTML='<svg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="موشي في مغامرة النجمة الذهبية">'+background()+
   (index?g('stairs',ladder(267))+g('vine',snakeBody(vine)+at(605,147,head(),-9,.86))+
      g('clueCard',box(-98,-78,196,156,27,white,'#e29a51',7)+at(0,0,snake,0,.67)):
      stones+g('die',die)+g('map',map)+g('litStone',box(-44,-18,88,47,13,'none','#e77100',7)))+
   g('aura',c(0,0,87,'#fff68073')+sparkleRing)+g('star',star)+g('shadow',o(0,0,79,14,'#a455253d'))+
   g('kitten',cat())+frame()+'</svg>';
  const nodes=Object.fromEntries([...screen.querySelectorAll('g[id]')].map(node=>[node.id.slice(5),node]));
  const move=(key,...values)=>nodes[key].setAttribute('transform',pos(...values));
  const visible=(key,value)=>nodes[key].setAttribute('opacity',value);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (ms,role,i,line)=>{
   const t=ms/1000,{sin,cos,PI}=Math,u=reduced?0:t;
   function ramp(a,b){
    const v=reduced?Number(t>(a+b)/2):Math.max(0,Math.min(1,(t-a)/(b-a)));
    return v*v*(3-2*v);
   }
   const lift=(a,b)=>sin(PI*ramp(a,b));
   let x=246,y=405,size=1.13,walk=0,tilt=0,sx=800,sy=117;
   if(!index){
    const enter=ramp(0,1.7);
    x-=97*(1-enter);walk=sin(enter*PI)*sin(u*12);
    const reveal=ramp(2.6,3.56)*(1-ramp(6.71,7.44));
    move('map',501,229+sin(3*u)*6,6*sin(2*u),1.36*reveal);
    const roll=ramp(7.5,8.86);
    move('die',451+roll*139,237-91*sin(roll*PI),roll*720-12,ramp(7.2,7.61)*(1-ramp(9.6,10.3)));
    const num=line.times.filter((v,j)=>j%2===0&&ms>=v).length;
    const n=i===4?num:0;
    if(i===4){
     size-=.38*ramp(10.33,10.66);
     for(let j=0;j<4;j++){
      const start=line.times[j*2]/1000,end=start+.32;
      x+=ramp(start,end)*(j?111:154);y-=lift(start,end)*50;walk+=lift(start,end)*(j%2?1:-1);
     }
    }
    move('litStone',400+(n-1)*111,410);visible('litStone',+!!n);
    visible('aura',ramp(5.2,5.98));
   }else{
    const build=ramp(2.57,3.32),climb=ramp(3.47,5.28),cross=ramp(5.27,6.1),slide=ramp(6.65,8.62);
    move('clueCard',539,220,5*sin(u*3),1.24*(1-build));
    move('stairs',375,405,-9,build);visible('vine',build);
    size=1.04-.51*build;
    x=218+156*build-42*climb+273*cross;
    y=407-259*climb-12*sin(cross*PI);
    walk=sin(climb*PI*6)+sin(build*PI*2);
    if(slide){
     const v=1-slide;
     x=v**3*605+3*v*v*slide*510+3*v*slide*slide*795+slide**3*705;
     y=v**3*147+3*v*v*slide*242+3*v*slide*slide*250+slide**3*362;
     tilt=-20*sin(slide*2*PI);
    }
    const recover=ramp(8.65,10.25),jump=ramp(11.25,12.75);
    x+=-146*recover+155*jump;y+=48*recover-209*sin(jump*PI)-45*lift(8.65,10.25);
    size+=.3*recover;
    sx+=30*ramp(11.35,12.1);sy+=127*ramp(11.35,12.1);
    visible('aura',.45+.55*ramp(11.45,12.1));
   }
   move('star',sx,sy+sin(u*3)*6,sin(u*3)*8,.83+.08*cos(u*4));
   move('aura',sx,sy,16*u,1+.08*sin(u*5));
   move('wind',u*4,0);
   move('shadow',x,416,0,size*.95);
   move('kitten',x,y-6*Math.abs(walk),tilt,size);
   move('catHead',0,-158+sin(u*4)*2,4*sin(u*3));
   move('catTail',-25,-37,14*sin(4*u));
   move('armL',-36,-96,25-30*walk);
   move('armR',36,-96,role?-106+12*sin(7*u):-39+27*walk);
   move('pawL',-20,-44,32*walk);move('pawR',18,-44,-32*walk);
   nodes.catEyes.setAttribute('transform','translate(0 7) scale(1 '+(u%3.34>3.18?.07:1)+') translate(0 -7)');
  };
 }
 return {mount,background,frame,defs,cat,die,star,snake,head,map,ladder,leaves,shine,box,smile};
})();
