// The parent owns lesson progress. The same-origin exercise frame owns its
// audio and art and cannot update any other lesson or an exam.
window.MoshiQuest = (() => {
  const badge = 'U01-L01-GARDEN-FRIEND';
  // Integrated loudness of the existing MP3s (LUFS), matched to the old -24 LUFS bed.
  const loudness = {stars:-16.9, trail:-17.0, lagoon:-17.3, clues:-17.2};
  const tracks = Object.keys(loudness);
  function pickMusic(session){
    const played = Array.isArray(session.musicCycle)
      ? session.musicCycle.filter(name=>tracks.includes(name)) : [];
    const last = played.at(-1);
    let name = last;
    if(!session.checkpoint || !last){
      let options = tracks.filter(track=>!played.includes(track));
      if(!options.length){
        played.length = 0;
        options = tracks.filter(track=>track!==last);
      }
      name = options[Math.floor(Math.random()*options.length)];
      session.musicCycle = [...played,name];
    }
    return {name, gain:10**((-24-loudness[name])/20)};
  }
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
    frame.src = 'quest/index.html?v=61';
    app.replaceChildren(frame);
    window.scrollTo(0,0);
  }
  // The checkpoint follows the current run. Stars and pos keep the best run.
  function cardAction(){
    if(unitNo!==1)return null;
    const state=data.gardenQuest?.checkpoint;
    if(state?.version===1 && Array.isArray(state.route) && Number.isInteger(state.slot)
        && state.slot>=0 && state.slot<state.route.length){
      return {done:state.slot+(state.solved?1:0),total:state.route.length};
    }
    const total=lessons[0].quiz.length;
    const done=data.pos[0]-lessons[0].learn.length;
    if(data.gardenQuest?.badge||data.stars[0]===3||done>=total)return {replay:true};
    return done>=0?{done,total}:null;
  }
  function connect(child){
    const active = () => $('gardenQuest')?.contentWindow===child && moshiTales.applies();
    if (!active()) return null;
    const session=data.gardenQuest ??= {};
    return {
      music: pickMusic(session),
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
  return {launch,cardAction,connect};
})();
