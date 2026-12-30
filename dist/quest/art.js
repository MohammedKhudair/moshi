const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const paths={
 door:'M12 4H4v16h8M10 12h11m-4-4 4 4-4 4',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
 menu:'M4 6h16M4 12h16M4 18h16',close:'M5 5l14 14M5 19L19 5',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 sun:'M8 12a4 4 0 108 0 4 4 0 10-8 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6M18.4 18.4L20 20M4 20l1.6-1.6M18.4 5.6L20 4',
 moon:'M20.8 14A9 9 0 0110 3.2 9 9 0 1020.8 14Z',check:'M4 13l5 5L20 6',
 sound:'M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8M19 5q7 7 0 14',
 slow:'M2 14a8 8 0 0116 0ZM5 16v1m9-1v1M18 11a2.4 2.4 0 114 2L18 14',
 play:'M7 4L20 12 7 20Z',next:'M20 12H4m7-7-7 7 7 7',
 bulb:'M9 17c0-3-4-4-4-8a7 7 0 1114 0c0 4-4 5-4 8ZM10 21h4M12 16v-5',
 book:'M12 7Q8 3 2 5v14q6-2 10 2 4-4 10-2V5q-6-2-10 2v14',
 replay:'M4 11a8 8 0 118 9M4 4v7h7',headset:'M3 16v-4a9 9 0 0118 0v4M3 13H7V20H4Q3 20 3 18ZM21 13H17V20H20Q21 20 21 18Z',
 bars:'M5 20v-8m7 8V4m7 16V9',pause:'M9 5v14M15 5v14'
}
const icon=(name,size=23)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','star'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3"><path d="${paths[name]}"/></svg>`
const use=(name,x=0,y=0,s=1,a=0)=>`<use href="#ms-${name}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
const svg=(content,box,cls='')=>`<svg aria-hidden="true" class="${cls}" viewBox="${box}">${content}</svg>`
const face=(name,cls='face')=>svg(use('person-'+name),'-82 -81 164 159',cls)
const kitty=()=>svg(use('cat'),'92 238 250 237','kitty')
const star=s=>svg(use('spark'),'-16 -16 32 32',s)
function daisy(col='#fffdf1',scale=1){
 return `<g transform="scale(${scale})">${seq(8,i=>`<ellipse cy="-12" rx="7" ry="11" fill="${col}" transform="rotate(${i*45})"/>`)}<circle r="10" fill="#ffac28"/><circle cy="-2" r="9" fill="#ffda52"/><ellipse cx="-3" cy="-5" rx="3" ry="2" fill="#fff6bd"/></g>`
}
function field(){
 const seed=(i,n=107)=>((i*731+41)%n)/n;
 const flora=seq(55,i=>{
  const x=i*29,y=669+Math.sin(x/180)*43+seed(i)*145
  return `<g transform="translate(${x} ${y}) scale(${.28+seed(i,71)*.72})"><path d="M0 0Q15 40-3 62" fill="none" stroke="#248d63" stroke-width="6"/>${daisy(['#ff85a2','#ffe88d','#fff9df','#cdaaff'][i%4])}</g>`
 })
 const bank=seq(25,i=>`<path d="M${i*68} ${707+seed(i)*100}l-20 -34q20 10 24 20q8-33 19-39l-6 35l27-15-21 34Z" fill="#21855e" opacity=".46"/>`)
 const trees=seq(40,i=>use('fir',i*41,482+seed(i,61)*27,.78+seed(i,83)*.94))
 const floraFront=seq(2,i=>`<g transform="translate(${i*1600} 0) scale(${i?-1:1} 1)">
 ${use('fir',38,590,3.8)}${use('fir',137,560,2.3)}
 <g transform="translate(0 620)" stroke="#965b4e" stroke-width="4" stroke-linejoin="round">
 ${seq(8,k=>`<path d="M${k*41} 25v-93l15-13 15 13v93" fill="#ffc076"/>`)}
 <path d="M-15-52h370v19H-15ZM-15-8h370V9H-15Z" fill="#d78b61"/></g>
 <path d="M-40 678Q-12 602 64 623Q123 550 172 633Q230 603 278 694L298 890H-40" fill="url(#shrubs)"/>
 ${seq(13,j=>use('mush',16+j*22,737+Math.sin(j)*33,.4+seed(j)*.68,j*23%31-15))}
 </g>`)
 $('#garden').innerHTML=`<svg class="scenery" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="postcard" x2="0" y2="1"><stop stop-color="#6acaff"/><stop offset=".68" stop-color="#fffdcd"/></linearGradient><linearGradient id="grass" x2="0" y2="1"><stop stop-color="#c1ed77"/><stop offset=".65" stop-color="#55c269"/><stop offset="1" stop-color="#119778"/></linearGradient><linearGradient id="shrubs" x2="0" y2="1"><stop stop-color="#5bd484"/><stop offset="1" stop-color="#037077"/></linearGradient></defs>
 <g id="wide"><g class="sunlight"><circle cx="260" cy="192" r="206" fill="url(#ms-glow)"/><circle cx="260" cy="192" r="66" fill="#fffdd0"/></g>
 <g opacity=".94">${use('cloud',165,262,2.1)}${use('cloud',1330,175,1.42)}${use('cloud',1524,234,1.6)}${use('cloud',454,151,.64)}</g>
 <path d="M0 369 Q195 165 463 380 T899 373 T1522 305L1700 297V612H0" fill="#76cdca"/>
 <path d="M0 313 Q160 473 400 371 T1000 432 Q1260 188 1630 394V567H0" fill="#4eb9ac"/>
 <g opacity=".81">${trees}</g>
 <path d="M0 458 Q219 409 577 537 T1139 506 Q1400 405 1600 456V900H0" fill="url(#grass)"/>
 <path d="M0 533Q247 495 566 569T1117 534Q1340 475 1600 526V900H0" fill="url(#grass)"/>
 <path d="M752 607Q976 709 502 900H1237Q1025 769 752 607" fill="#ffdb8f"/>
 ${floraFront}${bank}${flora}</g><g id="narrow"></g>
 </svg>`+seq(4,i=>svg(`<path d="M-18-22H311C288 50 222 27 181 73S81 136 50 130L-20 244" fill="#07556a"/>
 ${seq(6,k=>use('twig',k*56-35,k>2?-44:12,1.25-k*.06,75-k*19))}
 ${use('twig',10,70,1.2,45)}${use('flower',47,149,1.1)}${use('flower',65,177,.65)}${use('flower',159,58,.88)}${use('flower',204,32,.57)}
 `,'0 0 324 268','corner c'+i))+
 seq(27,i=>`<i class="firefly" style="left:${seed(i)*100}%;top:${seed(i,79)*100}%;animation-delay:-${i*.61}s"></i>`)+seq(2,i=>svg(`<g stroke="#8e405d" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0C-50-55-40 10-17 7C-40 25-5 35 0 5 C7 36 38 20 17 7C39 9 52-57 0 0" fill="${i?'#ff9879':'#fcb838'}"/><path d="M0 10Q1-6 8-12M0 1Q-4-10-8-12" fill="none"/><path d="M-24-9l10 9m38-9-10 9" stroke-width="6" stroke-linecap="round" stroke="#ffecaf"/></g>`,'-40 -35 80 70','butter b'+i))
 fitGarden()
 new ResizeObserver(fitGarden).observe($('#garden'))
}
function portrait(person,done=false){
 const personArt=person==='listen'?
 `<g transform="translate(0 6)"><g stroke="#6744b2" stroke-width="15" fill="none"><path d="M-62 7V-13a62 62 0 01124 0V7"/></g><g fill="#9562f3" stroke="#402B83" stroke-width="5"><rect x="-75" y="-13" width="34" height="66" rx="14"/><rect x="41" y="-13" width="34" height="66" rx="14"/></g>${seq(5,i=>`<rect x="${i*14-32}" y="${-[9,19,34,19,9][i]+10}" width="8" height="${[18,38,68,38,18][i]}" rx="4" fill="#5d329c"/>`)}</g>`:
 person==='school'?use('school',0,6,.87):person==='duo'?use('person-karim',-58,-9,.89)+use('person-yousif',55,-14,.93):
 `<g class="${done?'jump':''}">${use('person-'+person,0,6,1.12)}</g>`
 return svg(`<rect x="-211" y="-123" width="422" height="246" fill="url(#postcard)"/><circle cx="114" cy="-55" r="32" fill="#fff5b1"/>${use('cloud',-116,-53,.7)}${use('cloud',165,-34,.52)}
 <path d="M-220 42Q-175-53-19 34T230 2V125H-220Z" fill="#60c2a1"/>
 ${person!=='school'?use('school',-129,8,.39):''}
 ${use('fir',150,64,.99)}${use('fir',121,60,.65)}
 <path d="M-220 35Q-111 27 4 53T220 27V128H-220" fill="url(#grass)"/>
 ${use('flower',97,63,.53)}${use('flower',69,79,.25)}${use('flower',-104,53,.38)}
 ${personArt}
 ${use('twig',-196,103,1,-43)}${use('flower',-129,81,.82)}${use('twig',192,115,-.85,2)}${use('flower',146,70,.73)}
 `,'-164 -94 328 188','portrait').replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')
}
function updateProgress(n,total,done){
 const node=$('#progress')
 node.setAttribute('aria-valuenow',Math.min(total,n+Number(done)))
 node.setAttribute('aria-valuemax',total)
 node.innerHTML=seq(total,i=>{
 const state=i<n||done&&i===n?'grown':i===n?'now':''
 const leaf=svg('<path d="M0 1Q-16 0-17-12 Q-5-13 0 1 Q4-16 20-17Q19 0 0 1" stroke="#19795d" stroke-width="2.2" fill="#8ed74e"/>','-21 -20 42 24','leaf')
 return `<div class="bud ${state}" aria-hidden="true">${leaf}${state==='grown'?svg(daisy(['#fff5ff','#ffe288','#ffa4bd'][i%3]),'-24 -24 48 48','petals'):i+1}</div>`})
}

// Compose the phone landscape in its own coordinates. Every illustrated
// object uses one scale factor, even as the address bar opens or closes.
function fitGarden(){
 const scene=$('.scenery'),phone=$('#narrow')
 const W=scene.clientWidth,H=scene.clientHeight
 if(!W||!H)return
 const ratio=W/H, narrow=ratio<1.2
 $('#wide').style.display=narrow?'none':''
 phone.style.display=narrow?'':'none'
 if(!narrow){scene.setAttribute('viewBox','0 0 1600 900');return}
 const w=900*ratio, c=w/2
 scene.setAttribute('viewBox','0 0 '+w+' 900')
 const s=Math.min(1.5,w/400)
 const sides=seq(2,i=>`<g transform="translate(${w*i} 0) scale(${i?-1:1} 1)">
  ${use('fir',18,494,1.43)}${use('fir',65,513,1.09)}
  <path d="M0 669Q32 598 95 673T158 719L188 910H0Z" fill="url(#shrubs)"/>
  ${seq(12,j=>`<g transform="translate(${12+j*(w*.038)} ${(i?811:787)+64*Math.cos(j*.72+i)}) scale(${.31+(j%3)*.105})"><path d="M0 5q-7 24 2 68" stroke="#09795e" fill="none" stroke-width="6"/><path d="M-2 42Q-5 27-27 29Q-17 48-2 42M1 30Q3 12 25 9Q18 28 1 30" fill="#91e667"/>${daisy(['#fffddd','#ffd96a','#ff91bd'][j%3])}</g>`)}
  ${use('mush',w*.155,853,.69,-9)}${use('mush',w*.218,863,.47,13)}
 </g>`)
 phone.innerHTML=`
 <g class="sunlight"><circle cx="${w*.17}" cy="150" r="92" fill="url(#ms-glow)"/><circle cx="${w*.17}" cy="150" r="31" fill="#fffcc7"/></g>
 <g fill="#fff9e4">${use('cloud',w*.1,178,.69*s)}${use('cloud',w*.97,138,.89*s)}${use('cloud',w*.68,91,.31*s)}</g>
 <path d="M0 306 Q${c} 148 ${w} 320V611H0" fill="#7dd6cc"/>
 <path d="M0 265 Q${c} 443 ${w} 257V558H0" fill="#47b8a5"/>
 <path d="M0 466 Q${c} 388 ${w} 450V905H0" fill="url(#grass)"/>
 <path d="M${c-12} 712 Q${c+75} 820 ${c-80} 900H${c+96}Q${c+90} 758 ${c-12} 712" fill="#ffda90"/>
 ${sides}`
}
