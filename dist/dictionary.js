let wordList=[];
const dictionary=(()=>{
  const filters=['قاموسي','المفضّلة','أتقنتها'];
  const collectionLink=i=>'#collection/'+unitNo+'/'+(i===1?'favorites':'mastered');
  const returnLink=()=>filter?collectionLink(filter):unitLink(unitNo,'words');
  const lessonsNames=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'];
  const labels={ar:'عربي',en:'English',ku:'كردي',sat:'السبت',tue:'الثلاثاء',london:'لندن',baghdad:'بغداد',tigris:'دجلة',euphrates:'الفرات'};
  const backdrops={london:'flags/England',baghdad:'flags/Iraq',tigris:'river',euphrates:'river'};
  const normalize=s=>s.toLowerCase().replace(/[ًٌٍَُِّْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/’/g,"'");
  let currentUnit,progress,lesson,filter,query,focus,translations,challenge,scroll;
  function prepare(){
    if(currentUnit===unitNo)return;
    currentUnit=unitNo;
    progress=data.dictionary??={};
    firstLesson=0;lesson=-1;filter=0;query='';scroll=0;
    const entries=new Map();
    lessons.forEach((l,index)=>l.words.forEach(([e,a])=>{
      const key=e==='walk'&&a==='نزهة'?'walk-noun':e;
      if(!entries.has(key)){
        const [art,ids]=wordBank[key];
        entries.set(key,{e,a,key,art,ids,lessons:[],state:progress[key]??{}});
      }
      entries.get(key).lessons.push(index);
    }));
    wordList=[...entries.values()];
  }
  function save(word){
    progress[word.key]=word.state;
    persist();
    if(!saved)notice('تقدّمك محفوظ لهذه الجلسة فقط.');
  }
  function scene(art){
    const parts=art.split(' ').map(t=>{
      if(/^\d/.test(t))return '<b dir="ltr">'+t.replace('<','&lt;')+'</b>';
      if(labels[t])return `<span class="lexStamp">${backdrops[t]?img(backdrops[t]):img(t==='sat'||t==='tue'?'lex/spiral-calendar':'lex/speech-balloon')}<strong>${labels[t]}</strong></span>`;
      return img(t);
    });
    return `<span class="lexScene" dir="ltr" aria-hidden="true">${parts.join('')}</span>`;
  }
  function heart(index){
    const on=!!wordList[index].state.favorite;
    const mark='<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path stroke="currentColor" stroke-width="2" fill="'+(on?'currentColor':'none')+'" d="M12 21C-6 10 5-2 12 6c7-8 18 4 0 15Z"/></svg>';
    return act('lexHeart/'+index,mark,'lexHeart',`aria-pressed="${on}" aria-label="المفضّلة ${wordList[index].e}"`);
  }
  function listen(index){
    return `<span class="lexAudio">${act('lexHear/'+index,icon('sound',22),'lexPlay','aria-label="استمع" title="استمع"')}${act('lexSlow/'+index,'ببطء','lexSlow')}</span>`;
  }
  let firstLesson=0,resizeObserver;
  function lessonSlider(){
    const arrow=(step,label)=>`<button type="button" class="lexArrow" data-step="${step}" aria-label="${label}" aria-controls="lexTrack">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
    return `<section class="lexSlider" aria-label="دروس القاموس" aria-roledescription="شريط تمرير">
      <p class="lexGuide">اضغط على الدرس لعرض كلماته</p>
      <div class="lexLessons" id="lexTrack" dir="rtl">
        ${lessons.map((l,i)=>act('lexLesson/'+i,
          `${img(lessonArt(i))}<span><strong>الدرس ${lessonsNames[i]}</strong><b>${l.ar}</b><small>${new Set(l.words.map(([e])=>e)).size} كلمة</small></span>`,'lexLesson')).join('')}
      </div>
      ${arrow(-1,'الدروس السابقة')}
      <div class="lexDots"></div>
      ${arrow(1,'الدروس التالية')}
    </section>`;
  }
  function connectSlider(){
    const track=$('lexTrack'),slider=track.parentElement;
    const dots=slider.querySelector('.lexDots');
    const [prev,next]=slider.querySelectorAll('.lexArrow');
    const cards=[...track.children];
    let page,size,pages,stride,drag;
    function indicate(n){
      page=n;
      firstLesson=n*size;
      prev.disabled=n===0;
      next.disabled=n===pages-1;
      [...dots.children].forEach((button,i)=>button.setAttribute('aria-current',String(i===n)));
    }
    // RTL scrolling starts at the right edge, with negative offsets towards later lessons.
    function move(n,animate=true){
      indicate(Math.min(pages-1,Math.max(0,n)));
      const left=-page*stride;
      if(animate&&track.scrollTo&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
        track.scrollTo({left,behavior:'smooth'});
      else track.scrollLeft=left;
    }
    function layout(){
      const anchor=lesson>=firstLesson&&lesson<firstLesson+size?lesson:firstLesson;
      const visible=matchMedia('(max-width: 970px)').matches?2:4;
      if(visible!==size){
        size=visible;
        pages=Math.ceil(cards.length/size);
        track.style.setProperty('--per-page',size);
        cards.forEach((card,i)=>card.classList.toggle('lexSnap',i%size===0));
        dots.innerHTML=Array.from({length:pages},(_,i)=>`<button type="button" aria-label="الدروس من ${i*size+1} إلى ${Math.min(cards.length,(i+1)*size)}" aria-controls="lexTrack" data-page="${i}"></button>`).join('');
      }
      stride=cards[0].offsetLeft-cards[size]?.offsetLeft||track.clientWidth||1;
      move(Math.floor(anchor/size),false);
    }
    layout();
    if(typeof ResizeObserver!=='undefined'){
      resizeObserver=new ResizeObserver(()=>{if(track.isConnected)layout()});
      resizeObserver.observe(track);
    }
    prev.onclick=()=>move(page-1);
    next.onclick=()=>move(page+1);
    dots.onclick=event=>{
      const button=event.target.closest('[data-page]');
      if(button)move(Number(button.dataset.page));
    };
    track.onscroll=()=>{
      if(drag)return;
      const n=Math.min(pages-1,Math.round(Math.abs(track.scrollLeft)/stride));
      if(n!==page)indicate(n);
    };
    track.onkeydown=event=>{
      const index=cards.indexOf(event.target);
      const to={ArrowLeft:index+1,ArrowRight:index-1,Home:0,End:cards.length-1}[event.key];
      if(to===undefined||index<0)return;
      event.preventDefault();
      if(!cards[to])return;
      cards[to].focus({preventScroll:true});
      move(Math.floor(to/size));
    };
    // Touch and trackpad use native scrolling. Mouse drags only capture after a threshold.
    track.onpointerdown=event=>{
      if(event.pointerType==='mouse'&&event.button===0)
        drag={x:event.clientX,start:track.scrollLeft,page,active:false};
    };
    track.onpointermove=event=>{
      if(!drag||!(event.buttons&1))return;
      const dx=event.clientX-drag.x;
      if(!drag.active){
        if(Math.abs(dx)<6)return;
        track.setPointerCapture(event.pointerId);
        track.classList.add('dragging');
        drag.active=true;
      }
      track.scrollLeft=drag.start-dx;
    };
    track.onpointerup=track.onpointercancel=track.onlostpointercapture=event=>{
      const last=drag;
      drag=null;
      if(!last?.active)return;
      track.classList.remove('dragging');
      const dx=event.clientX-last.x;
      move(last.page+(event.type==='pointerup'&&Math.abs(dx)>35?Math.sign(dx):0));
    };
    track.onpointerleave=()=>{if(!drag?.active)drag=null};
  }
  function catalog(view=0){
    prepare();
    if(view!==filter){query='';scroll=0}
    filter=view;
    app.innerHTML=`<section class="lexCatalog">
      <div class="lexHead"><h2>${img('vocab')} ${filters[filter]}${filter?' · '+units[unitNo-1].label:''}</h2>
        <div class="lexMeter" id="lexMeter"></div>
        <label class="search">${icon('search',21)}<input id="find" type="search" dir="auto" placeholder="ابحث بالعربية أو الإنجليزية" aria-label="ابحث عن كلمة"></label>
      </div>
      ${filter?`<a class="soft lexBack" href="${unitLink(unitNo,'words')}">العودة إلى قاموسي</a>`:
        lessonSlider()+`<div class="lexFilters">${act('lexLesson/-1',icon('layers',18)+'كل الدروس','lexAll')}
          ${[1,2].map(i=>`<a class="lexFilter" href="${collectionLink(i)}">${filters[i]}</a>`).join('')}
        </div>`}
      <div class="lexCountRow"><output id="lexCount" aria-live="polite" aria-atomic="true"></output></div>
      <div id="list"></div>
    </section>`;
    if(!filter)connectSlider();
    $('find').value=query;
    $('find').oninput=()=>{query=$('find').value;stop();draw()};
    draw();
    return filters[filter];
  }
  function draw(){
    const learned=wordList.filter(w=>w.state.mastered).length;
    $('lexMeter').innerHTML=icon('star',24)+`<div>أتقنت ${learned} من أصل ${wordList.length} كلمة${meter(learned,wordList.length)}</div>`;
    for(const btn of app.querySelectorAll('[data-do^="lexLesson/"]')){
      btn.setAttribute('aria-pressed',String(Number(btn.dataset.do.split('/')[1])===lesson));
    }
    const lessonScope=filter?-1:lesson;
    const text=normalize(query.trim());
    let visible=0;
    const cards=wordList.map(({e,a,art,lessons,state},i)=>{
      if(lessonScope!==-1&&!lessons.includes(lessonScope))return '';
      if(filter&&![true,state.favorite,state.mastered][filter])return '';
      if(!normalize(e+' '+a).includes(text))return '';
      visible++;
      return `<article class="lexCard voiceLine" id="entry${i}">
        ${heart(i)}${state.mastered?'<span class="lexStar" aria-label="أتقنتها">'+icon('star',25)+'</span>':''}
        ${scene(art)}<h3>${en(e)}</h3><p>${a}</p>
        ${listen(i)}
        <a class="lexLearn" href="#learn/${unitNo}/${i+1}">${icon('book',19)}تعلّم الكلمة</a>
      </article>`;
    }).join('');
    const empty=['جرّب البحث عن كلمة أخرى.','اضغط على القلب لحفظ كلمة هنا.','أكمل تحدّي الكلمة لتحصل على نجمة.'];
    const noun=visible%100>=3&&visible%100<=10?'كلمات':visible===2?'كلمتان':'كلمة';
    $('lexCount').innerHTML=`<b>${visible}</b> ${noun}`;
    $('list').innerHTML=cards||`<div class="lexEmpty">${img('moshi')}<p>${text?empty[0]:empty[filter]}</p>${text?act('lexReset','مسح البحث','soft'):''}</div>`;
  }
  function top(){
    return `<div class="lexNav"><a class="soft" href="${returnLink()}">${icon('close',20)}${filters[filter]}</a>${focusTools()}</div>`;
  }
  // Keep punctuation and spaces in place for multi-word expressions.
  function targetText(s,term,blank=false){
    const escaped=normalize(term).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const pattern=new RegExp("(^|[^a-zé])("+escaped+")(?![a-zé])","gi");
    return s.replace(pattern,(_,prefix,match)=>prefix+(blank?'____':'<mark class="lexTarget">'+match+'</mark>'));
  }
  function detail(index){
    focus=index;translations=true;challenge=null;
    lessonMusic.start('dictionary');
    const {e,a,ids,art}=wordList[index];
    app.innerHTML=`<section class="lexFocus">${top()}
      <div class="lexBody">
        <div class="lexLead voiceLine">${scene(art)}<div><h1>${en(e)}</h1><p>${a}</p></div>${listen(index)}${heart(index)}</div>
        <div class="lexBar"><h2>الكلمة في جملة</h2>${act('lexTranslate','إخفاء الترجمة','lexTranslate','aria-pressed="true"')}</div>
        <div class="lexExamples">${ids.map(id=>{
          const [line,meaning,picture]=wordExamples[id];
          return `<article class="lexExample voiceLine">${scene(picture)}
            <div>${en(targetText(line,e))}<p lang="ar" dir="rtl">${meaning}</p></div>${listen(id)}</article>`;
        }).join('')}</div>
        ${act('lexStart',icon('game',24)+'اختبرني بهذه الكلمة','primary lexStart')}
      </div></section>`;
    window.scrollTo(0,0);
  }
  function round(stage){
    stop();
    const w=wordList[focus];
    const others=wordList.filter(x=>x!==w&&x.a!==w.a&&x.art!==w.art);
    const sameLesson=x=>w.lessons.some(id=>x.lessons.includes(id));
    const other=shuffle(others.filter(sameLesson)).concat(shuffle(others.filter(x=>!sameLesson(x))));
    const choices=[w];
    for(const item of other){
      if(choices.every(c=>c.a!==item.a&&c.art!==item.art))choices.push(item);
      if(choices.length===3)break;
    }
    challenge={stage,choices:shuffle(choices),done:false,errors:0};
    const instructions=['استمع واختر الصورة','أكمل الجملة','رتّب الحروف'];
    let prompt='',answers='';
    if(stage<2){
      if(stage===0)prompt=act('lexReplay',icon('sound',24)+'استمع','soft');
      else{
        const id=shuffle(w.ids).find(i=>wordExamples[i][0].length>w.e.length+1)??w.ids[0];
        const [s,a,p]=wordExamples[id];
        challenge.sentence=s;
        prompt=scene(p)+'<h2>'+en(targetText(s,w.e,true))+'</h2><p>'+a+'</p>';
      }
      answers=challenge.choices.map(({e,a,art},i)=>act('lexAnswer/'+i,stage?en(e):scene(art)+'<b>'+a+'</b>','lexAnswer')).join('');
    }else{
      const letters=w.e.toLowerCase().match(/[a-zé]/g);
      challenge.target=letters;
      challenge.letters=shuffle(letters);
      if(challenge.letters.join('')===letters.join(''))challenge.letters.reverse();
      challenge.picked=[];
      prompt=scene(w.art)+'<p>'+w.a+'</p>'+ `<div class="lexTools">
        ${act('lexReplay',icon('sound',22)+'استمع','soft')}
        ${act('lexHelp',img('lex/light-bulb')+'اطلب مساعدة','lexHelp')}
      </div>`;
      answers=`<div id="lexSpelling">
        <div class="lexSlots">
          <bdi lang="en" dir="ltr" id="lexAttempt" aria-live="polite" aria-atomic="true"></bdi>
          ${act('lexUndo',icon('close',25),'lexErase','aria-label="احذف آخر حرف" title="احذف آخر حرف"')}
        </div>
        <div dir="ltr">${challenge.letters.map((c,i)=>act('lexLetter/'+i,c,'lexTile')).join('')}</div>
        <div>${act('lexVerify','تحقّق','soft')}</div>
      </div>`;
    }
    app.innerHTML=`<section class="lexFocus">${top()}<div class="lexBody lexQuiz">
      <div class="lexSteps">تحدّي الكلمة · ${stage+1} من 3 ${meter(stage,3)}</div>
      <h1>${instructions[stage]}</h1><div class="lexPrompt">${prompt}</div>
      <div class="lexChoices">${answers}</div><div id="lexFeedback" role="status"></div>
      <div class="lexActions">${act('lexBack','أراجع الكلمة','soft')}
        ${act('lexNext',stage===2?'أنهِ التحدّي':'التالي','primary','hidden')}</div>
    </div></section>`;
    window.scrollTo(0,0);
    if(stage===2)spell();
    if(stage===0)speak(w.e,app.querySelector('[data-do="lexReplay"]'));
  }
  function nextMissing(){
    const {target,letters,picked}=challenge;
    return target.findIndex((c,i)=>letters[picked[i]]!==c);
  }
  function helpSpell(){
    const pos=nextMissing();
    if(pos<0||challenge.done)return;
    const {target,letters,picked}=challenge;
    const tile=letters.findIndex((c,i)=>c===target[pos]&&!picked.includes(i));
    if(tile!==-1)picked[pos]=tile;
    else{
      // The needed tile is already farther along. Keep every tile unique.
      const other=picked.findIndex((i,k)=>k>pos&&letters[i]===target[pos]);
      [picked[pos],picked[other]]=[picked[other],picked[pos]];
    }
    spell(pos);
  }
  function spell(hint=-1){
    const {picked,letters}=challenge;
    let pos=0;
    $('lexAttempt').innerHTML=wordList[focus].e.replace(/[a-zé]/gi,original=>{
      const c=letters[picked[pos]]||'_';
      const letter=original===original.toUpperCase()?c.toUpperCase():c;
      return pos++===hint?'<mark class="lexTarget">'+letter+'</mark>':letter;
    });
    app.querySelectorAll('.lexTile').forEach((tile,i)=>tile.disabled=picked.includes(i));
    app.querySelector('.lexErase').disabled=!picked.length;
    app.querySelector('.lexHelp').disabled=nextMissing()===-1;
    app.querySelector('[data-do="lexVerify"]').disabled=picked.length!==letters.length;
  }
  function check(ok){
    const w=wordList[focus];
    stop();
    tone(ok);
    const word=en('<mark class="lexTarget">'+w.e+'</mark>');
    if(!ok){
      challenge.errors++;
      w.state.mastered=false;
      save(w);
      $('lexFeedback').innerHTML='حاول مرة أخرى!'+(challenge.errors>=2?' '+word:'');
      if(challenge.stage===2){
        challenge.picked=[];
        spell();
        $('lexFeedback').innerHTML='جرّب ترتيب حروف '+word;
      }
      return;
    }
    challenge.done=true;
    if(challenge.stage===1){
      app.querySelector('.lexPrompt h2 bdi').innerHTML=targetText(challenge.sentence,w.e);
    }
    $('lexFeedback').innerHTML='أحسنت! '+word;
    app.querySelectorAll('.lexChoices button').forEach(b=>b.disabled=true);
    const next=app.querySelector('[data-do="lexNext"]');
    next.hidden=false;
    next.focus();
  }
  function win(){
    const w=wordList[focus];
    lessonMusic.stop();
    w.state.mastered=true;
    save(w);
    app.innerHTML=`<section class="board finish success">${bubbles()}
      ${img('moshi','winner')}<h1>أحسنت! أتقنت الكلمة</h1>
      <div class="lexPrize">${icon('star',44)}${en(w.e)}</div><p>${w.a}</p>
      <div class="finishbuttons"><a class="primary" href="${returnLink()}">${filters[filter]}</a></div>
    </section>`;
    window.scrollTo(0,0);
    celebrate();
  }
  function action(cmd,i,btn){
    switch(cmd){
      case 'lexLesson':
        lesson=lesson===i?-1:i;
        stop();draw();
        if(window.innerWidth<=720)app.querySelector('.lexSlider').scrollIntoView({block:'nearest'});
        break;
      case 'lexReset':$('find').value=query='';draw();break;
      case 'lexHeart':{
        const w=wordList[i];
        w.state.favorite=!w.state.favorite;
        save(w);
        if($('list')&&filter===1){stop();draw()}
        else{
          btn.setAttribute('aria-pressed',String(w.state.favorite));
          btn.querySelector('path').setAttribute('fill',w.state.favorite?'currentColor':'none');
        }
        break;
      }
      case 'lexHear':case 'lexSlow':
        speak(btn.closest('.lexExample')?wordExamples[i][0]:wordList[i].e,btn,cmd==='lexSlow');break;
      case 'lexTranslate':
        translations=!translations;
        btn.setAttribute('aria-pressed',String(translations));
        btn.textContent=translations?'إخفاء الترجمة':'إظهار الترجمة';
        app.querySelectorAll('.lexExample p').forEach(p=>p.hidden=!translations);break;
      case 'lexStart':round(0);break;
      case 'lexBack':stop();detail(focus);break;
      case 'lexReplay':speak(wordList[focus].e,btn);break;
      case 'lexAnswer':
        if(challenge.done)return;
        const right=challenge.choices[i]===wordList[focus];
        btn.classList.add(right?'lexRight':'lexWrong');
        if(!right)btn.disabled=true;
        check(right);break;
      case 'lexHelp':helpSpell();break;
      case 'lexLetter':challenge.picked.push(i);spell();break;
      case 'lexUndo':challenge.picked.pop();spell();break;
      case 'lexVerify':check(nextMissing()===-1);break;
      case 'lexNext':if(challenge.done)challenge.stage===2?win():round(challenge.stage+1);break;
    }
  }
  return {catalog,detail,action,valid(index){prepare();return !!wordList[index]},
    remember(){resizeObserver?.disconnect();if($('find'))scroll=window.scrollY||0},
    position(){return $('find')?scroll:0}};
})();
