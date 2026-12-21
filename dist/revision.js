// Revision • Unit 4, pp. 54–57. Keep row/column data in one place for the
// reading cards, test questions and the practice games.
const revision=(()=>{
 const days=['Monday','Tuesday','Wednesday'];
 const schedule=[
  ['Maths','Science','PE','History'],
  ['English','History','Music','Arabic'],
  ['RE','Arabic','Art','Maths']
 ];
 const times=['8:00–9:00','10:00–11:00','11:30–12:30','12:30–1:30'];
 const children=['Nadia','Tariq','Rana','Khalid'];
 const items=['cakes','watermelon','sweets','sandwiches','pizza'];
 const purchases=[[0,3],[0,4],[1,2],[1,4]];
 const runners=['Rana','Khalid','Tariq','Nadia'];
 const medals=['first','second','third','fourth'];
 const actions=['tunnel','ladder','roundabout','bars','slide'];
 const movement=[
  ["I'm crawling through the tunnel.",'أزحف عبر النفق.'],
  ["I'm climbing up the ladder.",'أتسلّق السلّم.'],
  ["I'm spinning around on the roundabout.",'أدور على لعبة الدوّامة.'],
  ["I'm walking along the bars.",'أمشي على طول القضبان.'],
  ["I'm going down the slide.",'أنزل على الزلّاقة.']
 ];
 const reviewTerms=[
 'tunnel|نفق;ladder|سلّم;roundabout|دوّامة;bars|قضبان التسلّق;slide|زلّاقة;through|عبر;along|على طول;around|حول;climb|أتسلّق;crawl|أزحف;spin|أدور;pencils|أقلام رصاص;pencil sharpener|مبراة;timetable|جدول الدروس;Monday|الاثنين;Tuesday|الثلاثاء;Wednesday|الأربعاء;break|استراحة;Maths|الرياضيات;English|الإنجليزية;Science|العلوم;History|التاريخ;PE|التربية الرياضية;Music|الموسيقى;RE|التربية الدينية;Art|الفن;Arabic|العربية;first|أولًا;then|ثمّ;after that|بعد ذلك;finally|أخيرًا',
 'homework|واجب منزلي;Iraq|العراق;Basra|البصرة;Baghdad|بغداد;capital|عاصمة;capital letter|حرف كبير;population|عدد السكّان;million|مليون;speak|أتكلّم;Arabic|العربية;English|الإنجليزية;subject|مادّة دراسية;favourite|مفضّل;weather|الطقس;hot|حارّ;dry|جافّ;March|آذار;mild|معتدل;summer|الصيف;temperature|درجة الحرارة;hotter|أشدّ حرارة',
 'buy|أشتري;cakes|كعكات;watermelon|بطيخ;sweets|حلوى;sandwiches|شطائر;pizza|بيتزا;egg|بيضة;spoon|ملعقة;race|سباق;first|الأول;second|الثاني;third|الثالث;fourth|الرابع',
 'game|لعبة;snake|ثعبان;ladder|سلّم;dice|نرد;square|مربّع;star|نجمة;map|خريطة;jungle|أدغال;tail|ذيل;word|كلمة;picture|صورة;cat|قطّة;elephant|فيل;mouse|فأر;giraffe|زرافة;baby|رضيع;mountain|جبل;win|أفوز'
 ];
 const meanings=Object.fromEntries(reviewTerms.flatMap(s=>s.split(';').map(r=>r.split('|'))));
 Object.assign(meanings,{Nadia:'نادية',Tariq:'طارق',Rana:'رنا',Khalid:'خالد',is:'للمفرد',are:'للجمع',
 'PE and Maths':'التربية الرياضية والرياضيات','Rana and Khalid':'رنا وخالد','Tariq and Khalid':'طارق وخالد',
 'cakes and pizza':'كعكات وبيتزا','cakes and sandwiches':'كعكات وشطائر','watermelon and sweets':'بطيخ وحلوى','watermelon and pizza':'بطيخ وبيتزا'});
 const art=n=>'revision/'+n;
 const timetable=(d=-1,row=-1)=>'timetable:'+d+':'+row;
 const shopping=(i=-1)=>'purchases:'+i;
 const order=(i=-1)=>'podium:'+i;
 const picture=(correct,others,artwork)=>q('اختر الكلمة المناسبة للصورة','',correct,others,'تبدأ الكلمة بحرف '+correct[0]+'.',artwork);
 const ask=(english,arabic,correct,others,hint,artwork='')=>({...q(artwork?'اقرأ واختر الإجابة':'اختر الإجابة الصحيحة',english,correct,others,hint,artwork),translation:arabic});
 const fill=(text,translation,answer,rest,hint,pic)=>({...gap(text,answer,rest,hint,pic),translation});
 const sort=c=>sortWords(c.e,c.a,c.e.split(' ').join('|'),c.art);
 const join=(...ws)=>match(ws.map(w=>w+'|'+meanings[w]));
 const hear=(word,...rest)=>listen(word,meanings[word],rest.map(x=>meanings[x]),'استمع إلى الصوت مرّة أخرى.');
 const purchasesOf=i=>purchases[i].map(j=>items[j]).join(' and ');
 const shoppers=item=>children.filter((_,i)=>purchases[i].includes(items.indexOf(item))).join(' and ');
 const cards1=[
  ...movement.map(([e,a],i)=>l('lesson-'+actions[i],e,a)),
  l(art('pencils'),'There are some pencils.','هناك بعض أقلام الرصاص.','نستخدم There are عندما نتحدّث عن أكثر من شيء.'),
  l(art('sharpener'),'There is a pencil sharpener.','هناك مبراة.','نستخدم There is مع الشيء الواحد.'),
  ...days.flatMap((d,i)=>[
   l(timetable(i),"What's on "+d+'?','ما دروس يوم '+meanings[d]+'؟','اضغط على أيّ مادّة في الجدول لتسمع اسمها.'),
   ...schedule[i].map((w,j)=>l(timetable(i,j),["First, it's ","Then it's ","After that, it's ","And finally, it's "][j]+w+'.',
     ['أولًا، ','ثمّ ','بعد ذلك، ','وأخيرًا، '][j]+meanings[w]+'.'))
  ])
 ];
 const lessonOne=lesson('At school','في المدرسة',reviewTerms[0],cards1,[
  picture('roundabout',['slide','tunnel'],'lesson-roundabout'),
  fill("I'm crawling ___ the tunnel.",'أزحف ___ النفق.','through',['along','around'],'ندخل من جهة ونخرج من الأخرى.','lesson-tunnel'),
  fill("I'm walking ___ the bars.",'أمشي ___ القضبان.','along',['through','around'],'نسير على طول القضبان.','lesson-bars'),
  listen(movement[1][0],'ladder',['tunnel','slide'],'استمع إلى اسم اللعبة بعد كلمة the.'),
  join('crawl','spin','climb'),
  fill('There ___ some pencils.','هناك بعض أقلام الرصاص.','are',['is'],'اختر الصيغة التي نستخدمها مع الجمع.',art('pencils')),
  fill('There ___ a pencil sharpener.','هناك مبراة واحدة.','is',['are'],'المبراة مفرد.',art('sharpener')),
  ask('What is the first lesson on Monday?','ما الدرس الأول يوم الاثنين؟',schedule[0][0],['History','Science'],'انظر إلى أول حصّة في عمود الاثنين.',timetable(0)),
  ask('What is the last lesson on Tuesday?','ما الدرس الأخير يوم الثلاثاء؟',schedule[1][3],['Music','Art'],'انظر إلى آخر حصّة في عمود الثلاثاء.',timetable(1)),
  ask('What comes after RE on Wednesday?','ما المادّة التي تلي التربية الدينية يوم الأربعاء؟',schedule[2][1],['History','Art'],'اقرأ الحصّة الثانية في العمود الأخير.',timetable(2)),
  sort(cards1[4]),join('then','after that','finally')
 ]);
 const iraq=[
  l('flags/Iraq',"I'm from Iraq.",'أنا من العراق.','اقرأ واجب كريم وانتبه إلى الحروف الكبيرة.'),
  l(art('basra'),'I live in Basra.','أسكن في البصرة.'),
  l('fair/family','I live with my mum, dad, brothers and sisters.','أعيش مع أمّي وأبي وإخوتي وأخواتي.'),
  l('2','The capital of Iraq is Baghdad.','عاصمة العراق هي بغداد.'),
  l('6','The population is about thirty-seven million.','عدد السكّان نحو سبعة وثلاثين مليونًا.','هذا هو العدد الوارد في نصّ الكتاب وقت تأليفه.'),
  l('school',"We speak Arabic and I'm learning English at school.",'نتكلّم العربية وأتعلّم الإنجليزية في المدرسة.'),
  l('lesson-books','I like English, but my two favourite subjects are PE and Maths.','أحبّ الإنجليزية، لكنّ مادّتيّ المفضّلتين هما التربية الرياضية والرياضيات.'),
  l('sun','The weather in Iraq is usually hot and dry.','يكون الطقس في العراق عادةً حارًّا وجافًّا.'),
  l('fair/march',"In March, it's mild.",'في آذار يكون الطقس معتدلًا.'),
  l('lex/thermometer','In the summer, the temperature is about forty degrees or hotter.','في الصيف، تبلغ الحرارة نحو أربعين درجة مئوية أو أكثر.')
 ];
 const lessonTwo=lesson('About Iraq','واجب كريم عن العراق',reviewTerms[1],[
  ...iraq,{corrections:true},
  l('lesson-Karim','I know!','أنا أعرف!','استمع إلى العبارات القصيرة وردّدها.'),
  l('lesson-Lina','And me!','وأنا!'),l('lesson-friends','Me too!','وأنا أيضًا!')
 ],[
  ask('Where does Karim live?','أين يسكن كريم؟','Basra',['Baghdad','London'],'ابحث عن مدينة جنوب العراق.'),
  ask("What's the capital of Iraq?",'ما عاصمة العراق؟','Baghdad',['Basra','London'],'اسم العاصمة يبدأ بـ Bag.'),
  ask('What language does Karim speak?','ما اللغة التي يتكلّمها كريم؟','Arabic',['English','Maths'],'يتعلّم الإنجليزية في المدرسة.'),
  ask("What are Karim's favourite subjects?",'ما المادّتان المفضّلتان لدى كريم؟','PE and Maths',['English and Arabic','Art and Music'],'رياضة وحساب.'),
  ask('What is the weather like in March?','كيف يكون الطقس في آذار؟','mild',['hot','cold'],'الجو بين الحرّ والبرد.'),
  fill('I live in ___.','أسكن في البصرة.','Basra',['basra','BASRA'],'اسم المدينة يبدأ بحرف كبير واحد.'),
  fill("In ___, it's mild.",'في آذار يكون الجو معتدلًا.','March',['march','MARCH'],'اسم الشهر يبدأ بحرف كبير واحد.'),
  fill('We speak ___ and I\'m learning English at school.','نتكلّم العربية وأتعلّم الإنجليزية في المدرسة.','Arabic',['arabic','ARABIC'],'نكتب أول حرف من اسم اللغة كبيرًا.'),
  join('capital','temperature','weather'),hear('population','summer','subject'),sort(iraq[3])
 ]);
 const cards3=[
  ...children.map((c,i)=>l(shopping(i),c+' buys '+purchasesOf(i)+'.',[
   'تشتري نادية كعكات وشطائر.','يشتري طارق كعكات وبيتزا.','تشتري رنا بطيخًا وحلوى.','يشتري خالد بطيخًا وبيتزا.'
  ][i],'علامة ✓ تبيّن ما اشتراه كل طفل.')),
  l(shopping(),'Who buys sweets?','من يشتري الحلوى؟','نبحث عن اسم الشخص في صفّ الحلوى.'),
  l(shopping(1),'What does Tariq buy?','ماذا يشتري طارق؟','نبحث عن المشتريات في عمود طارق.'),
  l(order(),'In the egg and spoon race, Tariq was third and Khalid was second.','في سباق البيضة والملعقة، كان طارق الثالث وخالد الثاني.'),
  l(order(),'Nadia came fourth, and Rana was first.','حلّت نادية رابعة وكانت رنا الأولى.'),
  ...runners.map((c,i)=>l(order(i),c+(i===3?' came ':' was ')+medals[i]+'.',
    ['كانت رنا الأولى.','كان خالد الثاني.','كان طارق الثالث.','حلّت نادية رابعة.'][i]))
 ];
 const lessonThree=lesson('At the Open Day','مشتريات وسباقات',reviewTerms[2],cards3,[
  ask('Who buys sweets?','من يشتري الحلوى؟',shoppers('sweets'),['Nadia','Tariq'],'تتبّع صفّ الحلوى.',shopping()),
  ask('What does Tariq buy?','ماذا يشتري طارق؟',purchasesOf(1),[purchasesOf(0),purchasesOf(2)],'تتبّع عمود طارق.',shopping()),
  ask('Who buys pizza?','من يشتري البيتزا؟',shoppers('pizza'),['Nadia and Rana','Nadia and Tariq'],'ابحث عن علامتين في الصف الأخير.',shopping()),
  ask('What does Nadia buy?','ماذا تشتري نادية؟',purchasesOf(0),[purchasesOf(1),purchasesOf(3)],'تتبّع عمود نادية.',shopping()),
  ask('Who buys watermelon?','من يشتري البطيخ؟',shoppers('watermelon'),['Nadia and Tariq','Tariq and Khalid'],'انظر إلى الصف الثاني.',shopping()),
  ...['Who was first?','Who was second?','Who was third?','Who came fourth?'].map((e,i)=>
    ask(e,['من الأولى؟','من الثاني؟','من الثالث؟','من الرابعة؟'][i],runners[i],runners.filter(x=>x!==runners[i]).slice(0,2),'انظر إلى الرقم '+(i+1)+' على الشارة.',order())),
  join('first','second','third','fourth'),sort(cards3[3])
 ]);
 const jungle=[
  ['Welcome to the jungle!','أهلًا بك في الأدغال!'],
  ['Look! A little cat has a map.','انظر! لدى قطّ صغير خريطة.'],
  ['Can you see the golden star?','هل ترى النجمة الذهبية؟'],
  ['Roll the dice and count the squares.','ارمِ النرد وعُدّ المربّعات.'],
  ['One, two, three, four!','واحد، اثنان، ثلاثة، أربعة!'],
  ['Look at the picture and say the word.','انظر إلى الصورة وقل الكلمة.'],
  ["A ladder! Let's climb up!",'سلّم! لنصعد!'],
  ['Oh, a snake! Slide down its tail.','أوه، ثعبان! انزلق على ذيله.'],
  ['Try again. You can do it!','حاول مجددًا. أنت تستطيع!'],
  ['Reach the star and win the game!','صِل إلى النجمة وتفوز باللعبة!']
 ].map(([e,a])=>l(art('quest'),e,a));
 const lessonFour=lesson('Snakes and Ladders','السلالم والثعابين',reviewTerms[3],[...jungle,{project:true}],[
  picture('snake',['elephant','mouse'],art('snake')),
  ask('What do you roll?','ماذا ترمي لتعرف عدد الخطوات؟','dice',['map','picture'],'عليه نقاط من واحد إلى ستة.',art('dice')),
  ask('What do you climb?','ماذا تتسلّق؟','ladder',['star','snake'],'لديه درجات.','lesson-ladder'),
  fill('Slide ___ the snake.','انزلق ___ على الثعبان.','down',['up','around'],'نعود إلى مربّع أدنى.',art('snake')),
  ask('What do you see at the finish?','ماذا ترى عند خط النهاية؟','star',['tail','cat'],'ذهبية ولامعة.',art('star')),
  hear('elephant','giraffe','mouse'),join('square','picture','word'),
  sort(l(art('map'),'The cat has a map.','لدى القط خريطة.')),
  sort(l(art('dice'),'Roll the dice.','ارمِ النرد.'))
 ]);
 for(const lesson of [lessonOne,lessonTwo,lessonThree,lessonFour])
  for(const t of lesson.quiz)if(meanings[t.correct])t.answerTranslation=meanings[t.correct];
 const games=[
  ['jungle',art('quest'),'السلالم والثعابين','ارمِ النرد وساعد موشي في الوصول إلى النجمة.'],
  ['moves','lesson-roundabout','ملعب الأصوات','استمع إلى الحركة واختر صورتها.'],
  ['shopping',art('basket'),'سلّة المشتريات','ابحث في الجدول عمّا اشتراه الأصدقاء.'],
  ['memory',art('letters'),'ذاكرة موشي','طابق الكلمات الإنجليزية بمعانيها.']
 ];
 return {name:'المراجعة',english:'Revision',lessons:[lessonOne,lessonTwo,lessonThree,lessonFour],
  covers:['school','letters','basket','quest'].map(art),games,days,schedule,times,items,children,purchases,runners,medals,actions,movement,iraq};
})();

// The revision unit shares existing recordings and examples for familiar words.
for(const [key,art,...lines] of [
 ['around','lesson-roundabout',"I'm spinning around on the roundabout.|أدور على الدوّامة.",'We run around the park.|نركض حول الحديقة.|park','Look around the classroom.|انظر حولك في الصف.|school'],
 ['pencils','revision/pencils','There are some pencils.|هناك أقلام رصاص.','My pencils are in my bag.|أقلامي في حقيبتي.|lesson-bags','I have three pencils.|لديّ ثلاثة أقلام رصاص.'],
 ['pencil sharpener','revision/sharpener','There is a pencil sharpener.|هناك مبراة.','My pencil sharpener is blue.|مبراة قلمي زرقاء.','There is a pencil sharpener in the bag.|هناك مبراة في الحقيبة.|lesson-bags'],
 ['break','revision/break','It is time for a break.|حان وقت الاستراحة.','We play at break time.|نلعب في الاستراحة.|lesson-roundabout','I eat a sandwich at break time.|آكل شطيرة في الاستراحة.|lesson-sandwich'],
 ['Music','lex/musical-note',"After that, it's Music.|بعد ذلك، لدينا موسيقى.",'We sing in Music.|نغنّي في درس الموسيقى.|lex/microphone','We have Music on Tuesday.|لدينا موسيقى يوم الثلاثاء.|fair/tuesday'],
 ['Art','revision/art',"After that, it's Art.|بعد ذلك، لدينا فن.","I like Art.|أحبّ الفنّ.",'We draw in Art.|نرسم في درس الفن.|lesson-crayons'],
 ['RE','revision/re',"First, it's RE.|أولًا لدينا تربية دينية.",'We have RE on Wednesday.|لدينا تربية دينية يوم الأربعاء.|fair/wednesday','Arabic comes after RE.|تأتي العربية بعد التربية الدينية.|lesson-books'],
 ['Basra','revision/basra','I live in Basra.|أسكن في البصرة.','Basra is in Iraq.|البصرة في العراق.|flags/Iraq','Karim lives in Basra.|يسكن كريم في البصرة.|lesson-Karim'],
 ['capital letter','revision/letters','Start with a capital letter.|ابدأ بحرف كبير.','Baghdad starts with a capital letter.|تبدأ بغداد بحرف كبير.|2','Use a capital letter for a name.|استخدم حرفًا كبيرًا في بداية الاسم.|fair/name'],
 ['subject','lesson-books','Maths is a subject.|الرياضيات مادّة دراسية.|fair/maths','What is your favourite subject?|ما مادّتك المفضّلة؟','My favourite subject is PE.|مادّتي المفضّلة هي الرياضة.|lex/soccer-ball'],
 ['temperature','lex/thermometer','What is the temperature?|كم تبلغ درجة الحرارة؟','The temperature is high.|درجة الحرارة مرتفعة.|sun','The temperature goes up in summer.|ترتفع الحرارة في الصيف.|lex/beach-with-umbrella'],
 ['game','revision/quest','You can win the game!|تستطيع الفوز باللعبة!','I like this game.|أحبّ هذه اللعبة.|revision/dice','Reach the star and win the game!|صِل إلى النجمة وتفوز باللعبة!|revision/star'],
 ['snake','revision/snake','Slide down the snake.|انزلق على الثعبان.','The snake has a long tail.|للثعبان ذيل طويل.','A snake lives in the jungle.|يعيش ثعبان في الأدغال.|revision/jungle'],
 ['dice','revision/dice','Roll the dice.|ارمِ النرد.','Look at the dice.|انظر إلى النرد.','Roll the dice and count the squares.|ارمِ النرد وعدّ المربّعات.|revision/quest'],
 ['square','revision/square','This square is blue.|هذا المربّع أزرق.','A square has four sides.|للمربّع أربعة أضلاع.','Move one square.|تحرّك مربّعًا واحدًا.|revision/quest'],
 ['star','revision/star','Can you see the golden star?|هل تستطيع رؤية النجمة الذهبية؟','The star is bright.|النجمة ساطعة.','Reach the star and win the game!|صِل إلى النجمة وتفوز باللعبة!|revision/quest'],
 ['map','revision/map','The cat has a map.|لدى القط خريطة.','Look at the map.|انظر إلى الخريطة.','I can see Iraq on the map.|أرى العراق على الخريطة.|flags/Iraq'],
 ['jungle','revision/jungle','Welcome to the jungle!|أهلًا بك في الأدغال!','A snake lives in the jungle.|يعيش ثعبان في الأدغال.|revision/snake','The jungle is green.|الأدغال خضراء.'],
 ['tail','revision/tail','The snake has a long tail.|للثعبان ذيل طويل.|revision/snake','The cat has a tail.|للقط ذيل.','Look at the tail.|انظر إلى الذيل.'],
 ['word','revision/word','Say the word.|قل الكلمة.','Read the word.|اقرأ الكلمة.','Look at the picture and say the word.|انظر إلى الصورة وقل الكلمة.|revision/picture'],
 ['picture','revision/picture','Look at the picture and say the word.|انظر إلى الصورة وقل الكلمة.','Draw a picture.|ارسم صورة.|revision/art','I like this picture.|أحبّ هذه الصورة.'],
 ['cat','revision/cat','The cat has a map.|لدى القط خريطة.|revision/map','The cat has a tail.|للقط ذيل.|revision/tail','Look! A little cat has a map.|انظر! لدى قطّ صغير خريطة.'],
 ['elephant','lex/elephant','An elephant is big.|الفيل كبير.','I can see an elephant.|أستطيع رؤية فيل.','The elephant has big ears.|للفيل أذنان كبيرتان.'],
 ['win','cup','You can win the game!|تستطيع الفوز باللعبة!|revision/quest','We can win the race.|نستطيع الفوز بالسباق.|fair/races','Reach the star and win the game!|صِل إلى النجمة وتفوز باللعبة!|revision/star']
]){
 wordBank[key]=[art,lines.map(row=>{
  const [text,translation,image=art]=row.split('|');
  return wordExamples.push([text,translation,image])-1;
 })];
}

// The same visual clues appear in the book, the lesson and its test.
function reviewGraphic(type,a,b,interactive=false){
 const {days,schedule,times,items,children,purchases,runners,medals}=revision;
 const say=w=>interactive?act('reviewSound',en(w),'revSay') : en(w);
 const table=(caption,top,body)=>'<table dir="ltr" lang="en" class="revTable"><caption>'+caption+'</caption><thead><tr>'+
  top.map((w,i)=>'<th scope="col" class="'+(i-1===a&&type==='timetable'?'watch':'')+'">'+w+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
 if(type==='timetable'){
  return table('My timetable',['Time',...days],times.map((time,j)=>
   (j===2?'<tr><td colspan="4" class="recess">'+say('break')+'</td></tr>':'')+
   '<tr><th scope="row">'+time+'</th>'+schedule.map((subjects,i)=>
     '<td class="'+(i===a?(j===b?'currentCell':'watch'):'')+'">'+say(subjects[j])+'</td>').join('')+'</tr>').join(''));
 }
 if(type==='purchases'){
  return table('At the stall',['Food',...children],items.map((food,j)=>
   '<tr><th scope="row">'+img('fair/'+food)+say(food)+'</th>'+
   purchases.map((basket,i)=>'<td class="'+(i===a?'watch':'')+'">'+(basket.includes(j)?'<span aria-label="yes">✓</span>':'–')+'</td>').join('')+'</tr>').join(''));
 }
 return '<div class="revPodium" dir="ltr">'+runners.map((w,i)=>
   '<div class="'+(i===a?'watch':'')+'">'+img('revision/medal'+i)+say(w)+'<small>'+medals[i]+'</small></div>').join('')+'</div>';
}

const capitals=(()=>{
 // Lowercase only targeted initial letters. Keep the nine corrections separate,
 // even when a name occurs twice in the text.
 const targets=['Iraq','Basra',null,'Baghdad',null,['Arabic','English'],['English','Maths'],'Iraq','March',null];
 const count=targets.flat().filter(Boolean).length;
 function render(){
  const text=revision.iraq.map((c,i)=>c.e.replace(/[A-Za-z]+/g,w=>{
   if(![targets[i]].flat().includes(w))return w;
   return act('capital',w.toLowerCase(),'revMistake','data-word="'+w+'"');
  })).join(' ');
  return '<div class="revPaper"><h2>صحّح الحروف الكبيرة</h2><p>اضغط على كل كلمة ملوّنة لتُصلح الحرف الأول.</p>'+
   '<article dir="ltr" lang="en"><strong>About Iraq</strong>'+text+'</article><p id="correctionCount" role="status">0 من '+count+'</p></div>';
 }
 function fix(button){
  if(button.disabled)return;
  const word=button.dataset.word;
  button.innerHTML='<mark>'+word[0]+'</mark>'+word.slice(1);
  button.disabled=true;
  const remain=app.querySelectorAll('.revMistake:not([disabled])').length;
  $('correctionCount').textContent=remain?(count-remain)+' من '+count:'أحسنت! صحّحت الكلمات التسع.';
  speak(word,button);
 }
 return {render,fix};
})();

function revisionRound(){
 const moving=game==='moves';
 const entry=challenges[round-1];
 if(moving){
  clue=revision.movement[entry][0];
  gameHint=revision.movement[entry][1];
  const pic='lesson-'+revision.actions[entry];
  order=shuffle([pic,...shuffle(revision.actions.map(w=>'lesson-'+w).filter(w=>w!==pic)).slice(0,2)]);
  target=order.indexOf(pic);
  return '<p>أيّ صورة تصف ما تسمعه؟</p><div class="clue">'+act('hear',icon('sound',22)+'استمع','listen')+
   act('hearSlow',icon('ear',20)+'ببطء','listen slow')+'</div>'+gameButtons(order,false);
 }
 gameHint=entry.hint;
 clue=entry.e;
 order=shuffle([entry.correct,...entry.others]);
 target=order.indexOf(entry.correct);
 return reviewGraphic('purchases',-1)+'<div class="question">'+en(clue)+act('hear',icon('sound',20)+'استمع','listen')+
 '</div><p>'+entry.translation+'</p><div class="answers">'+order.map((w,i)=>act('picture/'+i,en(w),'choice')).join('')+'</div>';
}
