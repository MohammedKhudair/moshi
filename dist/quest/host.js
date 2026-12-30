// The parent owns lesson progress. The same-origin exercise frame owns its
// audio and art and cannot update any other lesson or an exam.
window.MoshiQuest = (() => {
  const badge = 'U01-L01-GARDEN-FRIEND';
  function launch(){
    if (!moshiTales.applies()) return;
    explanation.close();
    moshiTales.close();
    stop();
    lessonMusic.stop();
    step = Math.max(step, current().learn.length);
    progress(step);
    const frame = document.createElement('iframe');
    frame.id = 'gardenQuest';
    frame.title = 'مغامرة موشي في حديقة الأصدقاء';
    frame.allow = 'autoplay';
    frame.style.cssText = 'position:fixed;inset:0;display:block;border:0;width:100%;height:100%;z-index:101;background:'+
      (document.documentElement.classList.contains('dark') ? '#24203d' : '#d5f5ff');
    frame.src = 'quest/index.html?v=59';
    app.replaceChildren(frame);
    window.scrollTo(0,0);
  }
  function shortcut(){
    const session = data.gardenQuest;
    const hasSave = session?.checkpoint || (step >= current().learn.length && !session?.badge);
    if (!hasSave && data.stars[0]!==3) return;
    const button = document.createElement('button');
    button.className='soft small questShortcut';
    button.innerHTML=icon('game',21)+(hasSave?'أكمل مغامرتي':'أعيد المغامرة');
    button.onclick=launch;
    $('tutorSkip').after(button);
  }
  function connect(child){
    const active = () => $('gardenQuest')?.contentWindow===child && moshiTales.applies();
    if (!active()) return null;
    const session=data.gardenQuest ??= {};
    return {
      checkpoint: session.checkpoint,
      autoplay: window.navigator?.userActivation?.hasBeenActive,
      start: session.badge ? 0 : Math.max(0,step-current().learn.length),
      dark: document.documentElement.classList.contains('dark'),
      theme(dark){
        if(active() && dark!==document.documentElement.classList.contains('dark')) $('themeBtn').click();
      },
      store(checkpoint, result){
        if(!active()) return false;
        session.checkpoint=checkpoint;
        if(result){
          // Keep the latest evidence for this attempt separately from the resume cursor.
          if(result.mode==='play'){
            session.responses=checkpoint.history;
            session.reviewResponses=[];
          }else session.reviewResponses=checkpoint.history;
          const id='0:'+result.num;
          if(result.mode==='review'||(!result.attempts&&!result.level)){
            data.review=data.review.filter(x=>x!==id);
          }else if(!data.review.includes(id))data.review.push(id);
          if(result.mode==='play'){
            step=current().learn.length+result.num+1;
            if(step===totalSteps())session.badge=badge;
            progress(step);
            return saved;
          }
        }
        persist();
        return saved;
      },
      leave(){
        if(active())location.hash=unitLink(1,'lessons');
      }
    };
  }
  return {launch,shortcut,connect};
})();
