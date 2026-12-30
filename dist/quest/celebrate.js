// The flower row becomes the crown of the certificate. No timer controls navigation.
const gardenAward = {
 colors:['#ff91ad','#fff9d8','#ffcf54'],
 title:'أزهرت حديقة الأصدقاء!',
 name:'وسام صديق الحديقة',
 scene:'together',
 effect:'petals',
 voice:'garden-award'
}
function scatter(buds,colors){
 if(reduced.matches)return
 buds.forEach((bud,j)=>{
  const r=bud.getBoundingClientRect()
  for(let n=0;n<(buds.length<4?6:4);n++){
   const petal=document.createElement('i')
   petal.className='confetti'
   const side=(j+n)%2?1:-1
   const distance=(.16+.046*((j*3+n)%6))*innerWidth
   const dx=side===1?Math.min(innerWidth-14-r.x,distance):Math.max(-r.x,-distance)
   const start=r.x+r.width/2
   Object.assign(petal.style,{left:start+'px',top:r.y+r.height/2+'px',backgroundColor:colors[(j+n)%colors.length]})
   document.body.append(petal)
   const spin=side*(280+n*75)
   const motion=petal.animate([
    {transform:'scale(0)'},
    {transform:'translate('+dx*.66+'px,-'+(34+n*10)+'px) rotate('+spin*.43+'deg)',offset:.26},
    {transform:'translate('+dx+'px,24vh) rotate('+spin+'deg)',opacity:.95,offset:.7},
    {transform:'translate('+(dx-side*24)+'px,51vh) rotate('+spin*1.5+'deg)',opacity:0}
   ],{duration:1350+n*80,delay:80+j*54,fill:'both',easing:'ease-out'})
   motion.onfinish=()=>petal.remove()
  }
 })
}
function celebrate(theme=gardenAward){
 const run=++turn
 card.className='finale'
 sound.stop();stopDrag();clearGuide()
 host.store(null)
 const revisited=mode==='review'
 const retry=!revisited&&priority().length>0
 const id=friendsTale.id(theme.scene)
 story.scene(id,.77)
 $('#progress').hidden=true
 card.innerHTML=`
 <div class="bouquet" aria-hidden="true">${seq(route.length,i=>svg(daisy(theme.colors[i%3]),'-24 -24 48 48','petals'))}</div>
 <h2 tabindex="-1">${revisited?'رائع، أكملت المراجعة!':theme.title}</h2>
 <div class="postcard">${svg(use('world'),'0 0 1080 540','world')}
 <div class="ribbon">${svg(daisy('#ff809e'),'-24 -24 48 48','seal')}${theme.name}${icon('star',18)}</div></div>
 <div class="finalActions">${btn('continue',icon('map',26)+'إلى دروسي','primary')}${retry?btn('revisit',icon('book')+'أراجع مع موشي','soft'):''}</div>`
 window.scrollTo(0,0)
 $('.finale h2').focus({preventScroll:true})
 const buds=$$('.bouquet .petals')
 buds.forEach((b,i)=>b.style.animationDelay=i*54+'ms')
 scatter(buds,theme.colors)
 animateScene(id,3200)
 sound.fx(theme.effect)
 setTimeout(()=>{
  if(run!==turn||document.hidden||!card.isConnected)return
  // Keep the review ending short and avoid repeating its cheer right before it.
  sound.speak(revisited ? 'cheer5' : [theme.voice, retry ? 'cheer1' : 'cheer5'])
 },1100)
}
