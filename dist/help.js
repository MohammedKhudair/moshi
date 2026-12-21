// New choice games use a zero-based target. Other games can supply their own
// hint({pulse,option,setClock}) as the fifth item of the game definition.
const activityHelp=(()=>{
  function button(disabled=false){
    return act('activityHelp',img('lex/light-bulb')+'اطلب مساعدة','helpButton',
      'id="activityHelp"'+(disabled?' disabled':''));
  }
  function enabled(value){
    const control=$('activityHelp');
    if(control)control.disabled=!value;
  }
  function clear(){
    app.querySelectorAll('.hintPulse').forEach(el=>el.classList.remove('hintPulse'));
  }
  function pulse(el){
    if(!el)return;
    // Restart both pulses even if the child asks again during the animation.
    void el.offsetWidth;
    el.classList.add('hintPulse');
    el.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function option(action,index){
    pulse(app.querySelector('[data-do="'+action+'/'+index+'"]'));
  }
  function setClock(time){
    now=time;
    $('clockbox').innerHTML=clockControls(false);
    pulse($('clockbox').querySelector('.digit'));
  }
  function matchMemory(){
    const tiles=[...app.querySelectorAll('.deck .tile')];
    const first=openCards[0]?.entry||deck.find((_,i)=>!tiles[i].disabled);
    if(!first)return;
    const pair=tiles.filter((_,i)=>deck[i].id===first.id);
    for(const tile of pair){
      if(!tile.disabled)flip(tile,tiles.indexOf(tile));
    }
    if(pair[0].isConnected)pair[0].scrollIntoView({block:'nearest'});
  }
  const gameHints={
    pack(){
      const next=packingList.find(item=>!bagItems.includes(item));
      option('picture',order.indexOf(next));
    },
    wheel(){if(!spinning)option('numPick',target)},
    clock(){setClock(target)},
    memory:matchMemory
  };
  function matchPair(){
    const j=selected?.j??quiz.pairs.findIndex((_,index)=>!matched.includes(index));
    if(j<0)return;
    if(!selected)choosePair($('pair0'+j),0,j);
    const side=1-selected.i;
    choosePair($('pair'+side+j),side,j);
    $('pair'+side+j).scrollIntoView({block:'nearest'});
  }
  function placeWord(){
    // Use the original chunks (e.g. "date palms.") and distinct tile indices.
    const pos=quiz.words.findIndex((word,i)=>order[picked[i]]!==word);
    if(pos<0){pulse(app.querySelector('[data-do="verify"]'));return}
    const word=quiz.words[pos];
    const unused=order.findIndex((text,i)=>text===word&&!picked.includes(i));
    if(unused!==-1)picked[pos]=unused;
    else{
      const later=picked.findIndex((tile,i)=>i>pos&&order[tile]===word);
      [picked[pos],picked[later]]=[picked[later],picked[pos]];
    }
    $('arrange').innerHTML=arrange();
    option('undo',pos);
  }
  function fillGap(){
    const line=app.querySelector('#studyContent .question bdi');
    if(!line)return;
    const mark=document.createElement('mark');
    mark.className='hintWord';
    mark.textContent=quiz.correct;
    const [before,after]=quiz.e.split('___');
    line.replaceChildren(before,mark,after);
  }
  function request(){
    const control=$('activityHelp');
    if(!control||control.disabled||control.hidden||correct||!ready)return;
    clear();
    const f=$('feedback');
    if(f){f.textContent='';f.className=''}
    if(game){
      const hint=unitGames().find(([id])=>id===game)?.[4]??gameHints[game];
      if(hint)hint({pulse,option,setClock});
      else pulse($('gameboard').querySelectorAll('.choice')[target]);
    }else if(learn?.project){
      if(unitNo===3){invitation.help(pulse);return}
      const index=schoolRules.findIndex((_,i)=>!(data.poster||[]).includes(i));
      const rule=app.querySelector('[data-do="rule/'+index+'"]');
      if(rule){chooseRule(index,rule);pulse(rule)}
    }else if(!learn&&quiz){
      if(quiz.pairs)matchPair();
      else if(quiz.words)placeWord();
      else if(quiz.setTime)setClock(quiz.setTime);
      else{
        if(quiz.e?.includes('___'))fillGap();
        option('answer',order.indexOf(quiz.correct));
      }
    }
  }
  return {button,enabled,request,clear};
})();
