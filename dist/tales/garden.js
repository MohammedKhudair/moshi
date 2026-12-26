// The theatre, study cards and picture game all reference the same vector artwork.
function friendsGarden(root){
 const $=q=>root.querySelector(q), id=n=>$('#ms-'+n), ns='http://www.w3.org/2000/svg';
 const attr=(o,m)=>{for(const k in m)o.setAttribute(k,m[k]);return o};
 const node=(p,tag,m)=>{const o=document.createElementNS(ns,tag);p.appendChild(o);return attr(o,m)};
 const use=(p,shape,x=0,y=0,s=1)=>node(p,'use',{href:'#ms-'+shape,transform:'translate('+x+' '+y+') scale('+s+')'});
let seed=85;
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(let j=0;j<79;j++){
 const x=Math.round(rand()*1080),y=Math.round(rand()*182);
 if(x>411&&x<667&&y<69)continue;
 if(j%8===0)use(id('nightstars'),'spark',x,y,.25+rand()*.37);
 else node(id('nightstars'),'circle',{cx:x,cy:y,r:rand()*1.65+.45,fill:'#fff5d9'});
}
for(let j=0;j<75;j++){
 const x=j*15,y=366-Math.pow((x-539)/540,2)*63;
 use(id('woods'),'fir',x,y+rand()*8,.12+rand()*.33);
}
for(const [x,y,s] of [[58,383,1.5],[116,367,.92],[484,375,.73],[455,384,.51],[508,366,.32],[765,352,.51],[792,353,.71],[822,365,.5],[942,367,1.3],[1017,373,1.85],[965,368,1.03],[974,408,.97],[807,411,.53],[834,416,.36]])
 use(id('fronttrees'),'fir',x,y,s);
for(let i=0;i<35;i++){
 const x=rand()*1080,y=308+rand()*183;
 if(x>120&&x<425&&y<464)continue;
 node(id('flies'),'circle',{cx:x,cy:y,r:2+rand()*12,fill:'url(#ms-glow)'});
 node(id('flies'),'circle',{cx:x,cy:y,r:.9+rand()*2.5,fill:'#fffdad'});
}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const move=(o,x,y,r=0,s=1)=>o.setAttribute('transform','translate('+x+' '+y+') rotate('+r+') scale('+s+')');
 const visible=(o,on)=>o.setAttribute('visibility',on?'visible':'hidden');
 const limit=n=>Math.max(0,Math.min(1,n));
 const ease=n=>limit(n)**2*(3-2*limit(n));
 const meadow=id('meadow'),actions=id('actions'),cast=id('cast');
 for(let i=0;i<56;i++){
  const x=rand()*1080,y=291+rand()*186;
  if(x<327||x>925||y>446)use(meadow,'flower',x,y,rand()*.6+.3);
 }
 const actors={};
 for(const name of ['lina','nadia','yousif','karim']){
  const body=id('person-'+name).cloneNode(true);
  body.removeAttribute('id');
  const shadow=node(cast,'ellipse',{rx:74,ry:11,fill:'#18503d',opacity:.24});
  cast.appendChild(body);
  actors[name]={body,shadow,arms:body.querySelectorAll('.arm'),legs:body.querySelectorAll('.leg'),lip:body.querySelector('.lip')};
 }
 const can=use(actions,'can'),hairBow=use(actions,'bow');
 const stars=Array.from({length:4},()=>use(id('gifts'),'seed'));
 id('garden').appendChild(id('gifts'));
 const drops=Array.from({length:4},()=>use(actions,'drop'));
 const board=use(actions,'classroom',462,210,.92);
 const prop=node(actions,'g',{});
 node(prop,'rect',{x:-80,y:-31,width:160,height:62,rx:25,stroke:'#ffb536','stroke-width':5,fill:'#fff9d5'});
 const label=node(prop,'text',{y:11,'text-anchor':'middle',direction:'ltr'});
 const tokens={5:'9',8:'9',9:'Grade 4',12:'brown',16:'9   >   8',20:'8',21:'Grade 3',23:'English',24:'red',27:'School',28:'Rules'};
 const positions=[
  [0,4,[]],[5,5,['yousif']],[6,6,['yousif','lina']],[7,7,['yousif']],
  [8,9,['karim']],[10,11,['yousif','karim']],[12,14,['karim']],
  [15,15,['nadia']],[16,17,['nadia','lina']],[18,18,['nadia']],[19,19,[]],
  [20,25,['lina']],[26,28,['karim','lina']],[29,30,['yousif','karim','nadia','lina']]
 ];
 let frame=-1,names=[],talker='';
 const order=['morning','mystery','hello','seed','help','tall','sister','sun','karim','grade','best','taller','brown','sport','water','nadia','older','short','leaves','wind','lina','three','long','english','red','ribbon','classroom','school','rules','flower','together'];
 const extra={branch:4,rescue:7,return:14,hold:19,safe:25,gift:30};
 function scene(line,progress,voiced=false){
  const [cue,speaker]=friendsTale.rows[line];
  const index=extra[cue]??order.indexOf(cue);
  const tree=index<=7, reaching=cue==='rescue', pouring=cue==='return';

  const p=reduced?1:progress;
  const wind=index>=19&&index<=25&&cue!=='safe',run=index===13||index===14&&!pouring;
  const t=index*3.4+p*3.4;
  if(frame!==line){
   frame=line;names=cue==='hold'?['nadia']:positions.find(([a,b])=>index>=a&&index<=b)[2];
   talker=speaker;
   visible(id('tree'),tree);
   if(tree)move(id('building'),801,194,0,.92);else move(id('building'),526,181,0,1.08);
   visible(can,pouring||index===14);visible(hairBow,index>=20&&index<25);
   for(const [key,o] of Object.entries(actors)){
    visible(o.body,names.includes(key));visible(o.shadow,names.includes(key));
   }
   visible(id('magic'),index<18);visible(id('stalk'),index>=18);
   visible(id('ribbon'),index>=25);visible(id('bud'),index>=29);
   visible(id('gifts'),index>=29);
   visible(prop,!!tokens[index]);label.textContent=tokens[index]||'';
   visible(board,index===23||index===26||index===28);
   drops.forEach(d=>visible(d,pouring||index===18));
  }
  move(id('breeze'),18*Math.sin(t*.41),0);
  move(id('face'),0,0,3*Math.sin(t*2));
  move(id('paw'),0,0,(index<5||index>=27)?11*Math.sin(t*4):0);
  $('.catLip').style.transform='scaleY('+(voiced&&!reduced&&['moshi','guide'].includes(talker)?.55+.5*Math.abs(Math.sin(t*15)):.85)+')';
  if(index<18){
   const q=index===0?ease(.26+p*.96):1;
   const rise=tree?1-(reaching?ease((p-.48)*2):0):0;
   move(id('magic'),465-98*rise+158*(1-q)+48*Math.sin(q*6.28),365-256*rise-(1-q)*48-11*Math.sin(q*Math.PI),q*360+6*Math.cos(t*2));
  }else{
   const size=index===18?.2+.63*ease(p):index>=29?1:.83;
   move(id('stalk'),466,391,wind?(-28+8*Math.sin(t*6))*(index===25?1-ease(p*1.4):1):2*Math.sin(t),size);
   if(index>=29){
    const q=index===29?ease(p*2.1):1;
    move(id('bud'),0,-158,36*(q-1),.05+q);
    stars.forEach((o,i)=>{
     const k=index===29?ease((p-.39)*2):1;
     const gift=cue==='gift'?ease(p*2-i*.13):0;
     const x=466+(i-1.5)*68*k;
     const y=235-k*(119-22*Math.abs(i-1.5));
     move(o,x+(598+i*83-x)*gift,y+(341-y)*gift+4*Math.cos(t*3+i)-92*Math.sin(Math.PI*gift),i*64,k*.59);
    });
   }
  }
  if(index>=20&&index<25)move(hairBow,806,202,32,index===24?.86:.61);
  if(index===25){
   const q=cue==='safe'?1:ease((p-.18)*1.43);
   visible(id('ribbon'),q>=.98);
   visible(hairBow,q<.98);
   move(hairBow,466+336*(1-q),330-134*(1-q),32*(1-q),.83);
  }
  if(index===14){
   if(pouring)move(can,570,253,-34,1.18);
   else move(can,599+85*Math.cos(p*Math.PI),326,-6,1.04);
  }
  if(pouring||index===18)drops.forEach((o,j)=>{
   const q=(p*2+j/4)%1;move(o,472-8*q,277+92*q-20*Math.sin(Math.PI*q),-25,.28);
  });
  names.forEach((name,j)=>{
   const {body,shadow,legs,arms,lip}=actors[name];
   const running=run&&!reduced;
   const size=({yousif:1.26,karim:1.08,lina:.99,nadia:1.13})[name]*(names.length>2?.61:1);
   const x=(names.length>2?598+83*j:names.length===2?652+175*j:reaching?462+200*ease((p-.44)*2):index===25?762-176*(cue==='safe'?1:ease(p*1.6)):pouring?735:cue==='hold'?535:762)+(running?85*Math.cos(p*Math.PI):0);
   const y=417-177*size-(reaching?78*Math.sin(Math.PI*p):0)-(running?15*Math.abs(Math.sin(t*8)):3*Math.sin(t*3+j));
   move(body,x,y,0,size);move(shadow,x,416,0,size);
   const talking=voiced&&!reduced&&talker===name;
   lip.style.transform='scaleY('+(talking?.5+.85*Math.abs(Math.sin(t*14)):.72)+')';
   for(let side=0;side<2;side++){
    const sign=side?1:-1;
    move(legs[side],0,0,sign*(running?34*Math.sin(t*8):3));
    if(!side&&(reaching||cue==='hold'||index===14||index===25)){move(arms[side],0,0,reaching?148:pouring?91:index===14||index===25?64:105);continue}
    move(arms[side],0,0,-sign*(running?55*Math.cos(t*8)+18:(index>=29||side&&(talker===name||index===7))?124+14*Math.sin(t*4):16));
   }
   if(tokens[index]&&talker===name)move(prop,x,y-105);
  });
  if(talker==='guide')move(prop,462,117);
 }
 const pics={
  tree:['bough',.44,-93,-70],seed:['seed',1.7],seeds:['seed',1.7],water:['drop',1.4],school:['school',.47],playground:['playground',.78],
  classroom:['classroom',.66],english:['classroom',.66],ribbon:['bow',1.48],red:['bow',1.48],flower:['bloom',.84],
  moshi:['cat',.55,-121,-188],long:['person-lina',1],short:['person-nadia',1],brown:['person-karim',1],
  hair:['person-lina',1],sister:['person-lina',1],tall:['person-yousif',.62,0,-32],running:['person-karim',.62,0,-32],run:['person-karim',.62,0,-32]
 };
 function extract(k){
  const svg=attr(document.createElementNS(ns,'svg'),{viewBox:'-94 -75 188 150','aria-hidden':'true',width:'100%',height:'100%'});
  node(svg,'rect',{x:-94,y:-75,width:188,height:150,fill:'#bceaf9'});
  node(svg,'ellipse',{cy:92,rx:175,ry:55,fill:'#94db84'});
  if(actors[k])use(svg,'person-'+k);
  else if(pics[k]){
   const [shape,s,x,y]=pics[k];const pic=use(svg,shape,x||0,y||0,s);
   if(k==='running'||k==='run'){
    pic.setAttribute('transform','translate(15 -35) rotate(18) scale(.6)');
    node(svg,'path',{d:'M-82 6H-32M-69 20H-43M-80-10H-52',stroke:'#1972a3','stroke-width':6,'stroke-linecap':'round'});
   }
  }else if(['four','eight','nine','three','two'].includes(k)){
   const t=node(svg,'text',{'text-anchor':'middle',y:26});t.style.fontSize='80px';t.textContent={four:4,eight:8,nine:9,three:3,two:2}[k];
  }else if(['friend','friends','best','best friend'].includes(k)){
   use(svg,'person-yousif',-44,-12,.72);use(svg,'person-karim',42,-8,.72);
  }else use(svg,'world',-94,-46,.174);
  return svg;
 }
 return {scene,extract,actors,hairBow,prop};
}
