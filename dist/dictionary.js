let wordList=[];
const dictionary=(()=>{
  const filters=['جميع الكلمات','المفضّلة','أتقنتها','أحتاج مراجعتها'];
  const lessonsNames=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'];
  const labels={ar:'عربي',en:'English',ku:'كردي',sat:'السبت',tue:'الثلاثاء',london:'لندن',baghdad:'بغداد',tigris:'دجلة',euphrates:'الفرات'};
  const backdrops={london:'flags/England',baghdad:'flags/Iraq',tigris:'river',euphrates:'river'};
  const normalize=s=>s.toLowerCase().replace(/[ًٌٍَُِّْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/’/g,"'");
  let currentUnit,progress,lesson,filter,query,focus,translations,challenge,scroll;
  function prepare(){
    if(currentUnit===unitNo)return;
    currentUnit=unitNo;
    progress=data.dictionary??={};
    lesson=-1;filter=0;query='';scroll=0;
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
  function catalog(){
    prepare();
    app.innerHTML=`<section class="lexCatalog">
      <div class="lexHead"><h2>${img('vocab')} قاموسي</h2>
        <div class="lexMeter" id="lexMeter"></div>
        <label class="search">${icon('search',21)}<input id="find" type="search" dir="auto" placeholder="ابحث بالعربية أو الإنجليزية" aria-label="ابحث عن كلمة"></label>
      </div>
      <div class="lexLessons">${lessons.map((l,i)=>act('lexLesson/'+i,
        `${img(lessonArt(i))}<span>الدرس ${lessonsNames[i]}<b>${l.ar}</b><small>${new Set(l.words.map(([e])=>e)).size} كلمة</small></span>`,'lexLesson')).join('')}</div>
      <div class="lexFilters">${act('lexLesson/-1',icon('layers',18)+'كل الدروس','lexAll')}
        ${filters.map((name,i)=>act('lexFilter/'+i,name,'lexFilter')).join('')}
      </div>
      <div id="list"></div>
    </section>`;
    $('find').value=query;
    $('find').oninput=()=>{query=$('find').value;stop();draw()};
    draw();
  }
  function draw(){
    const learned=wordList.filter(w=>w.state.mastered).length;
    $('lexMeter').innerHTML=icon('star',24)+`<div>أتقنت ${learned} من أصل ${wordList.length} كلمة${meter(learned,wordList.length)}</div>`;
    for(const btn of app.querySelectorAll('[data-do^="lexLesson/"],[data-do^="lexFilter/"]')){
      const [cmd,i]=btn.dataset.do.split('/');
      btn.setAttribute('aria-pressed',String(+i===(cmd==='lexLesson'?lesson:filter)));
    }
    const text=normalize(query.trim());
    const cards=wordList.map(({e,a,art,lessons,state},i)=>{
      if(lesson!==-1&&!lessons.includes(lesson))return '';
      if(filter&&![true,state.favorite,state.mastered,state.review][filter])return '';
      if(!normalize(e+' '+a).includes(text))return '';
      return `<article class="lexCard voiceLine" id="entry${i}">
        ${heart(i)}${state.mastered?'<span class="lexStar" aria-label="أتقنتها">'+icon('star',25)+'</span>':''}
        ${scene(art)}<h3>${en(e)}</h3><p>${a}</p>
        ${listen(i)}
        <a class="lexLearn" href="#learn/${unitNo}/${i+1}">${icon('book',19)}تعلّم الكلمة</a>
      </article>`;
    }).join('');
    const empty=['جرّب البحث عن كلمة أخرى.','اضغط على القلب لحفظ كلمة هنا.','أكمل تحدّي الكلمة لتحصل على نجمة.','لا توجد كلمات للمراجعة هنا.'];
    $('list').innerHTML=cards||`<div class="lexEmpty">${img('moshi')}<p>${text?empty[0]:empty[filter]}</p>${act('lexReset','عرض كل الكلمات','soft')}</div>`;
  }
  function top(){
    return `<div class="lexNav"><a class="soft" href="${unitLink(unitNo,'words')}">${icon('close',20)}قاموسي</a>${focusTools()}</div>`;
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
        prompt=scene(p)+'<h2>'+en(targetText(s,w.e,true))+'</h2><p>'+a+'</p>';
      }
      answers=challenge.choices.map(({e,a,art},i)=>act('lexAnswer/'+i,stage?en(e):scene(art)+'<b>'+a+'</b>','lexAnswer')).join('');
    }else{
      const letters=w.e.toLowerCase().match(/[a-zé]/g);
      challenge.letters=shuffle(letters);
      if(challenge.letters.join('')===letters.join(''))challenge.letters.reverse();
      challenge.picked=[];
      prompt=scene(w.art)+'<p>'+w.a+'</p>'+act('lexReplay',icon('sound',22)+'استمع','soft');
      answers='<div id="lexSpelling"></div>';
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
  function spell(){
    const {picked,letters}=challenge;
    let pos=0;
    const slots=wordList[focus].e.replace(/[a-zé]/gi,original=>{
      const c=letters[picked[pos++]]||'_';
      return original===original.toUpperCase()?c.toUpperCase():c;
    });
    $('lexSpelling').innerHTML=`<div class="lexSlots">${en(slots)}</div>
      <div dir="ltr">${letters.map((c,i)=>act('lexLetter/'+i,c,'lexTile',picked.includes(i)?'disabled':'')).join('')}</div>
      <div>${act('lexUndo','تراجع','soft',picked.length?'':'disabled')}${act('lexVerify','تحقّق','soft',picked.length===letters.length?'':'disabled')}</div>`;
  }
  function check(ok){
    const w=wordList[focus];
    stop();
    tone(ok);
    if(!ok){
      challenge.errors++;
      w.state.review=true;
      w.state.mastered=false;
      save(w);
      $('lexFeedback').innerHTML='حاول مرة أخرى!'+(challenge.errors>=2?' '+en(w.e):'');
      if(challenge.stage===2){
        challenge.picked=[];
        spell();
        $('lexFeedback').innerHTML='جرّب ترتيب حروف '+en(w.e);
      }
      return;
    }
    challenge.done=true;
    $('lexFeedback').innerHTML='أحسنت! '+en(w.e);
    app.querySelectorAll('.lexChoices button').forEach(b=>b.disabled=true);
    const next=app.querySelector('[data-do="lexNext"]');
    next.hidden=false;
    next.focus();
  }
  function win(){
    const w=wordList[focus];
    lessonMusic.stop();
    w.state.mastered=true;w.state.review=false;
    save(w);
    app.innerHTML=`<section class="board finish success">${bubbles()}
      ${img('moshi','winner')}<h1>أحسنت! أتقنت الكلمة</h1>
      <div class="lexPrize">${icon('star',44)}${en(w.e)}</div><p>${w.a}</p>
      <div class="finishbuttons"><a class="primary" href="${unitLink(unitNo,'words')}">قاموسي</a></div>
    </section>`;
    window.scrollTo(0,0);
    celebrate();
  }
  function action(cmd,i,btn){
    switch(cmd){
      case 'lexLesson':
        lesson=lesson===i?-1:i;
        stop();draw();
        if(window.innerWidth<=720)app.querySelector('.lexFilters').scrollIntoView({block:'start'});
        break;
      case 'lexFilter':filter=i;stop();draw();break;
      case 'lexReset':lesson=-1;filter=0;$('find').value=query='';draw();break;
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
      case 'lexLetter':challenge.picked.push(i);spell();break;
      case 'lexUndo':challenge.picked.pop();spell();break;
      case 'lexVerify':check(challenge.picked.map(j=>challenge.letters[j]).join('')===wordList[focus].e.toLowerCase().replace(/[^a-zé]/g,''));break;
      case 'lexNext':if(challenge.done)challenge.stage===2?win():round(challenge.stage+1);break;
    }
  }
  return {catalog,detail,action,valid(index){prepare();return !!wordList[index]},
    remember(){if($('find'))scroll=window.scrollY||0},
    position(){return $('find')?scroll:0}};
})();
