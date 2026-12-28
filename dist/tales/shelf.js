// The shelf stays live throughout a switch. Only the outgoing exercise is briefly inert.
function createShelfMotion({root,desk,tabs,show}){
 const nav=root.querySelector('.areas'),art=root.querySelector('.roomArt');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active;
 function cancel(){
  if(!active)return;
  const {animations,decorations}=active;
  active=null;
  for(const a of animations)a.cancel();
  for(const el of decorations)el.remove();
  nav.classList.remove('inTransit');
  desk.inert=false;
 }
 function finish(){
  const pending=active?.pending;
  cancel();
  if(pending!=null)show(pending);
 }
 function card(i){
  if(i===0)return desk.querySelector('.sentences').shadowRoot?.querySelector('section')||desk.querySelector('.page');
  return desk.querySelector(['','.wPaper','.soundPage','.pqPaper'][i]);
 }
 function go(from,to){
  if(to===(active?.to??from))return;
  const previous=active?.to??from;
  cancel();
  if(reduced.matches||!desk.animate||!nav.offsetWidth||!window.SVGGeometryElement){
   show(to);return;
  }
  const flight=active={to,pending:to,animations:[],decorations:[]};
  const ease='cubic-bezier(.22,.72,.28,1)';
  function animate(el,frames,duration,delay=0,easing=ease){
   const animation=el.animate(frames,{duration,delay,easing,fill:'both'});
   flight.animations.push(animation);
   return animation;
  }
  function decorate(parent,el,name){
   el.setAttribute('class',name);el.setAttribute('aria-hidden','true');
   parent.append(el);flight.decorations.push(el);
   return el;
  }
  const old=tabs[previous],button=tabs[to];
  const vertical=nav.offsetHeight>nav.offsetWidth;
  const dock=b=>vertical?[b.offsetLeft+b.offsetWidth,b.offsetTop+b.offsetHeight/2-4]:
   [b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight-4];
  const [x,y]=dock(button),[sx,sy]=dock(old);
  const shelf=nav.getBoundingClientRect(),base=root.getBoundingClientRect();
  const anchorX=x+shelf.left,anchorY=y+shelf.top;
  const before=card(from).getBoundingClientRect(),wall=art.offsetHeight;
  nav.classList.add('inTransit');
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===to));
  desk.inert=true;

  // Both halves of the gold line meet at the edge facing the exercise.
  function outline(b,incoming){
   const ns='http://www.w3.org/2000/svg';
   const face=b.querySelector('.shelfFace');
   const svg=decorate(face,document.createElementNS(ns,'svg'),'shelfGold');
   const w=face.offsetWidth,h=face.offsetHeight,r=parseFloat(getComputedStyle(face).borderRadius)-1;
   svg.setAttribute('viewBox','0 0 '+w+' '+h);
   const a=vertical?h:w,d=vertical?w:h;
   for(const mirror of [false,true]){
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d',`M${a/2} ${d-1}H${1+r}a${r} ${r} 0 0 1 -${r} -${r}V${1+r}a${r} ${r} 0 0 1 ${r} -${r}H${a/2}`);
    path.setAttribute('transform',(vertical?'matrix(0 1 1 0 0 0) ':'')+(mirror?'translate('+a+' 0) scale(-1 1)':''));
    svg.append(path);
    const length=path.getTotalLength();
    path.style.strokeDasharray=length+'px';
    animate(path,{strokeDashoffset:incoming?[length,0]:[0,length]},incoming?245:135,incoming?165:0,'ease-in-out');
   }
   if(!incoming)animate(svg,{opacity:[1,0]},145);
  }
  outline(old,false);outline(button,true);
  const light=decorate(root,document.createElement('span'),'shelfSpark');
  light.style.left=anchorX-base.left+'px';light.style.top=anchorY-base.top+'px';
  light.style.setProperty('--tint',getComputedStyle(button).getPropertyValue('--tint'));
  light.classList.toggle('side',vertical);
  animate(light,[
   {transform:`translate(${sx-x}px,${sy-y}px) scale(.45)`,opacity:0},
   {opacity:1,offset:.2},
   {transform:'translate(0,0) scale(1)',opacity:1,offset:.6},
   {transform:vertical?'translateX(19px) scale(.35)':'translateY(19px) scale(.35)',opacity:0}
  ],235,55,'ease-in-out');
  animate(button.querySelector('.shelfIcon'),{transform:['none','translateY(-3px) rotate(-4deg)','none']},290,95);
  const fade=animate(desk,{opacity:[1,.14]},85,0,'ease-out');
  // An interrupted animation must never leave a selected tab with an inert old card.
  fade.oncancel=()=>{if(active===flight&&flight.pending!=null)finish()};
  fade.onfinish=()=>{
   if(active!==flight)return;
   flight.pending=null;
   fade.cancel();desk.inert=false;
   show(to);
   const paper=card(to),after=paper.getBoundingClientRect();
   if(!after.width||!after.height){cancel();return}
   // Start at the button edge with the old dimensions, then unfold to the new bounds.
   const ox=anchorX-after.left,oy=anchorY-after.top;
   const dx=vertical?ox+6:before.left-after.left;
   const dy=vertical?before.top-after.top:oy+6;
   const pose=(left,top,w,h)=>`translate(${left}px,${top}px) scale(${w},${h})`;
   // Open a rounded window at the dock, even when the shelf is on the side.
   const xPart=Math.max(0,Math.min(1,ox/after.width));
   const yPart=Math.max(0,Math.min(1,oy/after.height));
   const inset=(w,h)=>`inset(${h*yPart}% ${w*(1-xPart)}% ${h*(1-yPart)}% ${w*xPart}% round 28px)`;
   animate(paper,{clipPath:[inset(70,68),inset(0,0),'inset(-60px -60px -60px -60px round 28px)']},275);
   const pop=animate(paper,[
    {transform:pose(dx,dy,before.width/after.width,before.height/after.height),opacity:.23},
    {transform:pose(ox*.075,oy*.075,.925,.925),opacity:.9,offset:.4},
    {transform:'none',opacity:1}
   ],365,0,'cubic-bezier(.25,.55,.32,1)');
   animate(paper,{transformOrigin:['0 0','0 0']},365);
   animate(art,{height:[wall+'px',art.offsetHeight+'px']},330);
   const scope=to===0?desk.querySelector('.sentences').shadowRoot||desk:desk;
   const groups=[
    ['header,.frame','.reading,.prompt,#finish','.controls,nav'],
    ['.wHead,.wScene','.wTop,.wGloss','.wBody,.wNav'],
    ['.focus-scene','.phonicHeading,.coach,.breakdown','.soundAction,.soundMode,.pager'],
    ['.pqHead,.pqSpeech','.pqBoard','.pqControls,.pqNav']
   ];
   groups[to].forEach((selector,i)=>{
    for(const el of scope.querySelectorAll(selector)){
     animate(el,{opacity:[0,1]},175,38+i*44);
    }
   });
   pop.oncancel=pop.onfinish=()=>{if(active===flight)cancel()};
  };
 }
 return {go,cancel,finish};
}
