function magicBridge(root,signal,context,setTheme){
 const $=s=>root.querySelector(s),bridge=$('.bridge'),svg=$('.portal'),review=$('.review')
 svg.classList.replace('portal','fairyWorld')
 const night=document.createElement('button')
 night.className='skySwitch';night.setAttribute('aria-label','تبديل النهار والليل')
 bridge.append(night)
 const go=review.onclick
 let timer,entering=false
 const cross=new Audio('tales/audio/cross.mp3')
 let water,voice,delay,visit=false,pending=false
 const decode=file=>fetch('tales/audio/'+file,{signal}).then(r=>r.arrayBuffer()).then(b=>context.decodeAudioData(b)).catch(()=>null)
 let bed,clip
 function play(buffer,loop){
  const node=context.createBufferSource()
  node.buffer=buffer;node.loop=loop;node.connect(context.destination);node.start()
  return node
 }
 function visible(){return !bridge.hidden&&!document.hidden&&!signal.aborted&&!entering}
 async function start(){
  if(!visible()||!context)return
  context.resume().catch(()=>{})
  if(!water&&!lessonMusic.muted()){
   const b=await (bed??=decode('stream53.wav'))
   if(b&&visible()&&!water)water=play(b,true)
  }
 }
 function invite(){
  if(visit||!context)return
  visit=true
  try{if(localStorage.getItem('moshi.bridge.visit'))return;localStorage.setItem('moshi.bridge.visit','1')}catch{}
  pending=true;clip=decode('invite53.mp3')
  delay=setTimeout(async()=>{
   const b=await clip
   if(!visible()||!pending||!b)return
   bridge.classList.add('guiding')
   voice=play(b,false)
   voice.onended=()=>bridge.classList.remove('guiding')
  },5000)
 }
 function quiet(){
  pending=false;clearTimeout(delay);voice?.stop();voice=null
  water?.stop();water=null;bridge.classList.remove('guiding')
 }
 document.addEventListener('pointerdown',start,{signal})
 document.addEventListener('visibilitychange',()=>document.hidden?quiet():start(),{signal})
 function stop(){quiet();cross.pause();clearTimeout(timer);entering=false;bridge.classList.remove('crossing')}
 signal.addEventListener('abort',stop)
 review.querySelector('svg').innerHTML='<path fill="#fff5ab" stroke="#703b30" d="M12 6Q7 2 1 4v15q6-2 11 2 5-4 11-2V4Q17 2 12 6Z"/><path fill="#58caca" d="M13 7q4-3 9-2v12q-5 0-9 2Z"/><path stroke="#783630" d="M12 6V21M4 9l5 1M4 13l5 1"/>'
 review.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>')
 function draw(){
 if(bridge.hidden)return
 const dark=root.classList.contains('dark')
 night.setAttribute('aria-pressed',String(dark))
 night.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'+(dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>')+'</svg>'
 const w=bridge.clientWidth,h=bridge.clientHeight,mid=w/2,short=h<510,phone=w<610
 const box=review.getBoundingClientRect(),end=box.top-bridge.getBoundingClientRect().top+10,W=box.width*.46
 const k=Math.min(w/785,end/540,1.36),door=mid+Math.min(w*.14,160*k),base=end*(phone?.65:.70)
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const use=(id,x,y,s=1)=>`<use href="#ms-${id}" transform="translate(${x} ${y}) scale(${s})"/>`
 const glowing=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ms-glow)"/>`
 const check=[...root.querySelectorAll('.areas button')].map(b=>b.classList.contains('areaDone'))
 try{
 const saved=JSON.parse(localStorage.getItem('moshi.practice.sentences.1.1'))
 check[0] ||= saved?.done?.length===8
 }catch{}
 for(let i=2;i<=3;i++){
 const key='bridge53.done.'+i
 try{if(check[i])localStorage.setItem(key,'1');else check[i]=!!localStorage.getItem(key)}catch{}
 }
 const all=check.every(Boolean)
 const cat=$('#ms-cat').cloneNode(true)
 cat.classList.add('guideCat');cat.removeAttribute('id');cat.removeAttribute('transform')
 const tail=document.createElementNS(svg.namespaceURI,'g')
 tail.classList.add('wag')
 cat.children[1].before(tail)
 for(let i=0;i<3;i++)tail.append(cat.children[2])
 cat.querySelector('#ms-paw').setAttribute('class','wavePaw')
 cat.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 const hut=$('#ms-cabin').cloneNode(true)
 const front=Array.from(hut.children).slice(0,12).map(el=>el.outerHTML).join('')
 const wood=t=>[mid+(door-mid)*(1-t)**2,base+(end-base)*t,40*k+(W-40*k)*t**1.35]
 let planks='',ropes='',lights=''
 for(let i=0;i<12;i++){
 const [x,y,a]=wood((i/12)**1.5),[u,v,b]=wood(((i+1)/12)**1.5)
 planks+=`<path d="M${x-a} ${y}H${x+a}L${u+b} ${v+3}H${u-b}Z" fill="url(#ms-wood)" stroke="#853e34" stroke-width="2"/>`
 }
 for(const side of [-1,1]){
 let prev
 for(let i=0;i<4;i++){
 const [x,y,a]=wood([.01,.23,.56,.99][i]),s=k*(.52+i*.18),X=x+a*side,Y=y-57*s
 if(prev)ropes+=`<path d="M${prev[0]} ${prev[1]} Q${(X+prev[0])/2} ${Y+18*s} ${X} ${Y}" fill="none" stroke="#7c3f35" stroke-width="${6*s}"/>`
 prev=[X,Y]
 lights+=use('perch',X,Y,s)+use('lamp',X,Y-24*s,s)+`<g class="ignite" style="--delay:${(3-i)*130}ms">${glowing(X,Y-24*s,74*s)}</g>`
 }}
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`)
 const size=Math.min(k*1.09,(w-door-3)/232,(base-bridge.querySelector("h2").getBoundingClientRect().bottom+bridge.getBoundingClientRect().top-14)/268)
 const catSize=phone?k*1.24:k,cx=mid-Math.min(w*.29,298*k),cy=end-132*catSize
 svg.innerHTML=`
 <defs><linearGradient id="river53" x2="0" y2="1"><stop stop-color="#8fe4dd"/><stop offset=".35" stop-color="#267fa6"/><stop offset="1" stop-color="#202352"/></linearGradient></defs>
 ${seq(61,i=>`<circle class="flick" cx="${(i*.618%1)*w}" cy="${(i*.321%1)*base}" r="${1+i%3*.5}" fill="#fff9cb" style="animation-delay:-${i%9/4}s"/>`)}
 ${glowing(w*.19,base*.41,112*k)}<circle cx="${w*.19}" cy="${base*.41}" r="${33*k}" fill="#fff7c4"/>
 ${[0,1,2].map(j=>`<path fill="${['#8c6bb5','#615995','#284e76'][j]}" opacity=".78" d="M0 ${base} ${seq(6,i=>'Q'+w*(i+.5)/6+' '+base*(.35+j*.13+.14*Math.sin(i*4+j))+' '+w*(i+1)/6+' '+base*(.55+j*.13+.09*Math.sin(i*4+j)))}V${h}H0Z"/>`).join('')}
 ${seq(32,i=>use('fir',i*w/31,base+16*k,k*(.7+(i*17%11)*.12)))}
 <rect y="${base}" width="${w}" height="${h-base}" fill="url(#river53)"/>
 ${seq(44,i=>`<rect class="ripple" x="${i*.618%1*w}" y="${base+(h-base)*((i*.347)%1)}" rx="3" width="${14+i%7*7}" height="3" fill="${i%3?'#87fff8':'#ffe29b'}" style="animation-delay:-${i%7}s"/>`)}
 ${phone?`<path d="M0 ${base*.24} Q${mid} ${base*.43} ${w} ${base*.24}" stroke="#693350" stroke-width="2" fill="none"/>${seq(9,i=>{const t=(i+1)/10,X=t*w,Y=base*(.24+.38*t*(1-t));return glowing(X,Y,17)+`<circle cx="${X}" cy="${Y}" r="4" fill="#fff7ab"/>`})}`:''}
 <ellipse cx="${door}" cy="${base}" rx="${246*size}" ry="${31*size}" fill="url(#ms-turf)"/>
 <g transform="translate(${door+40*size} ${base}) scale(${size})">
 ${seq(3,i=>`<circle class="puff" cx="-85" cy="-244" r="14" fill="white" style="animation-delay:-${i*1.6}s"/>`)}
 ${front}
 <g class="gate"><path d="M-77 0V-67A36 36 0 0 1-5-67V0Z" fill="#a44d40" stroke="#773639" stroke-width="5"/><path d="M-56-95V0M-29-95V0" stroke="#773639" stroke-width="4"/><circle cx="-18" cy="-39" r="7" fill="gold"/></g>
 ${seq(4,i=>`<g class="litWindow" transform="translate(${[-42,49,-126,123][i]} ${i?-62:-156})">${glowing(0,0,check[i]?82:34)}<rect x="-22" y="-24" width="44" height="48" rx="14" fill="${check[i]?'#fff68a':'#976083'}" stroke="#873942" stroke-width="6"/><path d="M0-22V22M-20 0H20" stroke="#e9904b" stroke-width="5"/>${check[i]?use('spark',19,-17,1.5):''}</g>`)}
 ${use('lamp',-40,-114,.62)}<g class="ignite" style="--delay:560ms">${glowing(-40,-52,179)}</g>
 ${seq(15,i=>'<g class="'+(all?'reward53':'')+'">'+use('flower',i%2?50+i*9:-89-i*8,-4-i%5*3,all?1.1:.48)+'</g>')}
 </g>
 <ellipse cx="${cx-45*k}" cy="${end+25*k}" rx="${187*k}" ry="${54*k}" fill="url(#ms-turf)"/>
 ${planks+ropes+lights}
 <g transform="translate(${cx} ${cy}) scale(${catSize})">${cat.outerHTML}
 <path d="M-36 76Q-80 18-114 23" stroke="#269459" stroke-width="9" fill="none"/>
 <g transform="translate(-109 24) scale(.67)"><g class="unfold">${use('bloom',0,0)}</g></g></g>
 ${seq(2,j=>`<g transform="translate(${j?w:0} 0) scale(${j?-1:1} 1)">${seq(6,i=>use('fir',i*23*k,base*1.10,(3.1-i*.35)*k))}
 <g class="breeze">${seq(5,i=>`<g transform="translate(${i*29*k} 0) rotate(${i*7})">${use('twig',0,0,k*(1.4-i*.18))}</g>`)}${use('flower',64*k,65*k,k)}</g>
 ${seq(12,i=>`<g transform="translate(${(i*41%170)*k} ${h-i%4*25*k}) rotate(195)">${use('twig',0,0,k)}${use('flower',-30,94,k*.92)}</g>`)}
 </g>`)}
 ${seq(18,i=>`<g transform="translate(${(i*.618%1)*w} ${base*(.78+(i*.37%1)*.65)})"><g class="fire" style="animation-delay:-${i*.41}s">${glowing(0,0,13)}<circle r="2" fill="#ffffac"/></g></g>`)}
 `
 if(all)svg.insertAdjacentHTML('beforeend','<g class="flick">'+use('spark',door+size*70,base-size*254,size*2)+use('spark',door+size*104,base-size*238,size)+'</g>')
 svg.style.transformOrigin=door+'px '+(base-56*size)+'px'
 }
 night.onclick=()=>{setTheme(!root.classList.contains('dark'));draw()}
 review.onclick=()=>{
 if(entering)return
 quiet();entering=true;bridge.classList.add('crossing');cross.currentTime=0;cross.play().catch(()=>{})
 timer=setTimeout(()=>{if(!bridge.hidden&&!signal.aborted)go()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:1040)
 }
 const observer=new ResizeObserver(draw);observer.observe(bridge)
 const changes=new MutationObserver(()=>{if(bridge.hidden)stop();else{draw();start();invite()}})
 changes.observe(bridge,{attributes:true,attributeFilter:['hidden']})
 signal.addEventListener('abort',()=>{observer.disconnect();changes.disconnect()})
}
