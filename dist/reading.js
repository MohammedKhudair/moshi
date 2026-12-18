// Timing pairs are offsets in the recording (milliseconds), independent of playback speed.
function readingTarget(text,button){
  // Never search the answer choices of a listening exercise.
  const local=button?.closest('.voiceLine')?.querySelector('bdi')||button?.querySelector('bdi');
  if(local?.textContent===text)return local;
  const selectors='.study h2 bdi,.question bdi,.bagList bdi,.rule bdi,.tile.up,#clueText,#numberText,#feedback bdi,#gamePick .right bdi';
  return [...app.querySelectorAll(selectors)].find(el=>el.textContent===text);
}

function followReading(text,button,player){
  const tokens=[...text.matchAll(/\S+/g)];
  const times=typeof wordTimes==='undefined'?null:wordTimes[speech[text]];
  let target,original,words=[],active,frame;
  function attach(){
    if(target?.isConnected)return;
    target=readingTarget(text,button);
    if(!target)return;
    original=[...target.childNodes];
    const ranges=[];
    let start=0;
    for(const node of original){
      const end=start+node.textContent.length;
      if(node.classList?.contains('lexTarget'))ranges.push([start,end]);
      start=end;
    }
    const parts=[];
    let offset=0;
    words=tokens.map(token=>{
      const word=document.createElement('mark');
      word.className='readWord';
      if(ranges.some(([a,b])=>token.index<b&&token.index+token[0].length>a))word.classList.add('lexTarget');
      word.textContent=token[0];
      parts.push(text.slice(offset,token.index),word);
      offset=token.index+token[0].length;
      return word;
    });
    target.replaceChildren(...parts,text.slice(offset));
  }
  function highlight(index){
    if(active===words[index])return;
    active?.classList.remove('spoken');
    active=words[index];
    active?.classList.add('spoken');
  }
  function sync(){
    if(!target||!times)return;
    const ms=player.currentTime*1000;
    const index=tokens.findIndex((_,i)=>ms>=times[2*i]&&ms<times[2*i+1]);
    highlight(index);
  }
  function tick(){
    sync();
    if(!player.paused&&!player.ended)frame=requestAnimationFrame(tick);
  }
  function cancelFrame(){
    if(frame!=null)cancelAnimationFrame(frame);
    frame=null;
  }
  function detachAudio(){
    cancelFrame();
    player.onplaying=player.ontimeupdate=player.onpause=player.onended=null;
    highlight(-1);
  }
  attach();
  player.onplaying=()=>{cancelFrame();tick()};
  player.ontimeupdate=sync;
  player.onpause=()=>{cancelFrame();highlight(-1)};
  return {
    reveal(){attach();sync()},
    useVoice(utterance){
      detachAudio();
      utterance.onboundary=event=>{
        if(event.name==='sentence')return;
        highlight(tokens.findIndex(t=>event.charIndex>=t.index&&event.charIndex<t.index+t[0].length));
      };
    },
    clear(){
      detachAudio();
      // A memory card may have turned face down during playback.
      if(target&&words[0]?.parentNode===target)target.replaceChildren(...original);
      words=[];
      target=null;
    }
  };
}
