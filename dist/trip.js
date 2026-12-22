// Unit 5 • A school trip, pp. 58–73. Each cinema chapter covers two story panels.
const tripStory=[
 ['صباح الرحلة','morning',[
  ["Suzan and Rami are excited this morning.",'سوزان ورامي متحمّسان هذا الصباح.'],
  ["They're going on a school trip.",'سيذهبان في رحلة مدرسية.'],
  ["They're going to a museum.",'سيذهبان إلى متحف.'],
  ["They're going on a big bus.",'سيركبان حافلة كبيرة.'],
  ["They get up at six thirty.",'يستيقظان في السادسة والنصف.'],
  ["They have breakfast.",'يتناولان الفطور.'],
  ["They have eggs, bread, cheese and apple juice.",'يأكلان البيض والخبز والجبن ويشربان عصير التفاح.'],
  ["Their backpacks are by the door.",'حقيبتاهما بجانب الباب.']
 ]],
 ['إلى المتحف','bus',[
  ['The bus comes.','تصل الحافلة.'],
  ['Everyone jumps on the bus.','يصعد الجميع بحماس إلى الحافلة.'],
  ['The teacher talks about the rules on the school trip.','يتحدّث المعلّم عن قواعد الرحلة المدرسية.'],
  ['Sit quietly.','اجلسوا بهدوء.','teacher'],
  ['Talk quietly.','تكلّموا بهدوء.','teacher'],
  ['The teacher gives everyone a timetable.','يعطي المعلّم كلّ واحد جدولًا للرحلة.'],
  ["Here are today's timetables.",'إليكم جداول اليوم.','teacher']
 ]],
 ['أين رامي؟','cafe',[
  ["At one o'clock, everyone has lunch in the museum café.",'في الساعة الواحدة يتناول الجميع الغداء في مقهى المتحف.'],
  ['But where is Rami?','لكن أين رامي؟'],
  ['The teacher calls loudly.','ينادي المعلّم بصوت عالٍ.'],
  ['Rami! Rami!','رامي! رامي!','teacher'],
  ['The children shout loudly.','يصيح الأطفال بصوت عالٍ.'],
  ['Rami, Rami! Where are you?','رامي، رامي! أين أنت؟','suzan'],
  ['Suzan is crying.','سوزان تبكي.'],
  ["At two o'clock, Rami comes back.",'في الساعة الثانية يعود رامي.'],
  ['He has a big smile on his face.','على وجهه ابتسامة عريضة.'],
  ["He's carrying the head of a big gold lion.",'يحمل رأس أسد ذهبي كبير.'],
  ['Amazing!','مدهش!','suzan'],
  ['Rami, how did you make it?','رامي، كيف صنعته؟','suzan'],
  ['Look! I made a lion!','انظروا! صنعت أسدًا!','rami']
 ]],
 ['مفاجأة الأسد','balloon',[
  ['Then everyone has a big surprise!','ثم يتفاجأ الجميع!'],
  ['Pop!','فرقعة!'],
  ['It was a balloon!','كان بالونًا!','teacher'],
  ['Rami bought a balloon!','اشترى رامي بالونًا!','suzan'],
  ['After lunch, the children go to the museum shop to buy presents.','بعد الغداء يذهب الأطفال إلى متجر المتحف لشراء هدايا.'],
  ['They look at all the things on the shelves.','ينظرون إلى كل الأشياء على الرفوف.'],
  ['They think about how much money they have.','يفكّرون في مقدار المال الذي لديهم.'],
  ["I'm going to buy sweets.",'سأشتري حلوى.','suzan'],
  ["I'm going to buy cookies and crayons.",'سأشتري بسكويتًا وأقلام تلوين.','child'],
  ["I'm not going to buy any more balloons!",'لن أشتري المزيد من البالونات!','rami']
 ]]
];

// The first example doubles as a reading card in its lesson.
const tripLexicon=[
 ['waterfall','شلّال','trip/falls','We are going to see a waterfall.|سنشاهد شلّالًا.','The waterfall is high.|الشلّال عالٍ.','Draw the waterfall.|ارسم الشلّال.'],
 ['lake','بحيرة','trip/lake','Look at the beautiful lake.|انظر إلى البحيرة الجميلة.','The lake is blue.|البحيرة زرقاء.','We have a picnic by the lake.|نتنزّه قرب البحيرة.'],
 ['museum','متحف','trip/museum','The Iraq Museum is in Baghdad.|يقع المتحف العراقي في بغداد.','Many people visit the museum every year.|يزور المتحف كثير من الناس كلّ عام.',"They're going to a museum.|سيذهبان إلى متحف."],
 ['cave','كهف','trip/cave','This cave is interesting.|هذا الكهف مثير للاهتمام.','The cave is in the mountain.|الكهف في الجبل.','Can you see the cave?|هل ترى الكهف؟'],
 ['beautiful','جميل','trip/lake','Look at the beautiful lake.|انظر إلى البحيرة الجميلة.','The flowers are beautiful.|الأزهار جميلة.|lex/tulip','Iraq is beautiful.|العراق جميل.|flags/Iraq'],
 ['interesting','مثير للاهتمام','trip/tablet','The old writing is interesting.|الكتابة القديمة مثيرة للاهتمام.','This cave is interesting.|هذا الكهف مثير للاهتمام.|trip/cave','The book is interesting.|الكتاب ممتع.|read'],
 ['visit','يزور','trip/museum','Many people visit the museum every year.|يزور المتحف كثير من الناس كلّ عام.','We visit Baghdad.|نزور بغداد.|2','I visit my friends.|أزور أصدقائي.|lesson-friends'],
 ['writing','كتابة','trip/tablet','Can you find the old writing?|هل تجد الكتابة القديمة؟','The old writing is interesting.|الكتابة القديمة مثيرة للاهتمام.','They are writing.|هم يكتبون.|lex/pencil'],
 ['school trip','رحلة مدرسية','trip/bus',"We're going on a school trip.|سنذهب في رحلة مدرسية.","They're going on a school trip.|سيذهبان في رحلة مدرسية.",'The teacher talks about the rules on the school trip.|يتحدّث المعلّم عن قواعد الرحلة المدرسية.'],
 ['vote','يصوّت','trip/vote','They can vote for their favourite place.|يمكنهم التصويت لمكانهم المفضّل.','We vote for the waterfall.|نصوّت للشلّال.|trip/falls','I vote for the seaside.|أصوّت لشاطئ البحر.|trip/sea'],
 ['seaside','شاطئ البحر','trip/sea','How many pupils want to see the seaside?|كم تلميذًا يريدون رؤية شاطئ البحر؟','I vote for the seaside.|أصوّت لشاطئ البحر.','We play at the seaside.|نلعب عند شاطئ البحر.'],
 ['picnic','نزهة','trip/picnic',"We're going to have a picnic.|سنذهب في نزهة.",'We have a picnic by the lake.|نتنزّه قرب البحيرة.|trip/lake','I love a picnic.|أحبّ النزهة.'],
 ['train','قطار','trip/train',"And we're going to go on a train.|وسنركب قطارًا.",'A train is bigger than a bike.|القطار أكبر من الدرّاجة.|trip/trainBike','Sit quietly on the train.|اجلس بهدوء في القطار.|trip/quiet'],
 ['backpack','حقيبة ظهر','lex/backpack',"I'm going to take my backpack and wear boots.|سآخذ حقيبة ظهري وأرتدي حذاءً طويلًا.",'My backpack is red.|حقيبة ظهري حمراء.','I have a backpack.|لديّ حقيبة ظهر.'],
 ['boots','حذاء طويل','trip/boots',"I'm going to wear boots, a hat and a scarf.|سأرتدي حذاءً طويلًا وقبّعة ووشاحًا.","I'm going to take my backpack and wear boots.|سآخذ حقيبة ظهري وأرتدي حذاءً طويلًا.",'She is going to wear boots.|سترتدي حذاءً طويلًا.'],
 ['project','مشروع','trip/project',"Then we're going to do a project about waterfalls.|ثمّ سننجز مشروعًا عن الشلّالات.",'They are doing their project.|إنّهم ينجزون مشروعهم.','This is my project.|هذا مشروعي.'],
 ['excited','متحمّس','lesson-friends',"I'm excited!|أنا متحمّس!",'Suzan and Rami are excited this morning.|سوزان ورامي متحمّسان هذا الصباح.|trip/morning','We are excited.|نحن متحمّسون.'],
 ['sleeping','ينام','trip/sleep','Tariq is sleeping.|طارق ينام.','She is sleeping.|هي نائمة.|lex/sleeping-face','The cat is sleeping.|القطّ نائم.|revision/cat'],
 ['reading','يقرأ','trip/read','She is reading a book.|هي تقرأ كتابًا.','He is reading.|هو يقرأ.|read','I like reading.|أحبّ القراءة.'],
 ['drawing','يرسم','trip/draw','He is drawing a picture.|هو يرسم صورة.','I am drawing.|أنا أرسم.','We like drawing.|نحبّ الرسم.|revision/art'],
 ['talking','يتحدّث','trip/talk','They are talking.|هما يتحدّثان.','She is talking.|هي تتحدّث.|lesson-Lina','We are talking.|نحن نتحدّث.'],
 ['quietly','بهدوء','trip/quiet','Sit quietly.|اجلس بهدوء.','Talk quietly.|تكلّم بهدوء.','Sit quietly on the train.|اجلس بهدوء في القطار.'],
 ['loudly','بصوت مرتفع','lex/speaker-high-volume','Do not talk loudly.|لا تتكلّم بصوت مرتفع.','The teacher calls loudly.|ينادي المعلّم بصوت عالٍ.','The children shout loudly.|يصيح الأطفال بصوت عالٍ.'],
 ['arrive','يصل','trip/train','We arrive at eleven thirty.|نصل في الحادية عشرة والنصف.','When do we arrive?|متى نصل؟','We arrive at the museum.|نصل إلى المتحف.|trip/museum'],
 ['shop','متجر','trip/shop','Finally, we go to the museum shop.|أخيرًا نذهب إلى متجر المتحف.','The shop has postcards.|في المتجر بطاقات بريدية.','I like this shop.|أحبّ هذا المتجر.'],
 ['honey','عسل','trip/honey','Lina is going to buy honey.|ستشتري لينا عسلًا.','I like honey.|أحبّ العسل.','How much is the honey?|كم ثمن العسل؟'],
 ['postcard','بطاقة بريدية','trip/postcard','A postcard costs two hundred and fifty dinars.|ثمن البطاقة البريدية مئتان وخمسون دينارًا.','The shop has postcards.|في المتجر بطاقات بريدية.|trip/shop','This postcard is beautiful.|هذه البطاقة البريدية جميلة.'],
 ['mug','كوب','trip/mug','A mug costs one thousand dinars.|ثمن الكوب ألف دينار.','I want a mug.|أريد كوبًا.','Look at the mug.|انظر إلى الكوب.'],
 ['clouds','غيوم','trip/clouds','There are clouds above the mountains.|فوق الجبال غيوم.','The clouds are white.|الغيوم بيضاء.','Look at the clouds.|انظر إلى الغيوم.'],
 ['snow','ثلج','trip/snow',"We're going to see high mountains with snow.|سنرى جبالًا عالية تكسوها الثلوج.",'The snow is white.|الثلج أبيض.','We play in the snow.|نلعب في الثلج.'],
 ['mountain range','سلسلة جبال','trip/zagros','The Zagros mountain range is in the north of Iraq.|تقع سلسلة جبال زاغروس في شمال العراق.','Look at the mountain range.|انظر إلى سلسلة الجبال.','This mountain range is high.|سلسلة الجبال هذه عالية.'],
 ['north','شمال','trip/zagros','The Zagros mountain range is in the north of Iraq.|تقع سلسلة جبال زاغروس في شمال العراق.','We travel north.|نسافر شمالًا.|trip/train','It is cold in the north.|الجو بارد في الشمال.|trip/snow'],
 ['bridge','جسر','trip/bridge','There is a bridge over the river.|يوجد جسر فوق النهر.','Look at the bridge.|انظر إلى الجسر.','We cross the bridge.|نعبر الجسر.'],
 ['higher','أعلى','trip/peaks','B is higher than A.|الجبل B أعلى من الجبل A.','This mountain is higher.|هذا الجبل أعلى.','The bird flies higher.|يطير الطائر أعلى.|lex/dove'],
 ['highest','الأعلى','trip/peaks','C is the highest.|الجبل C هو الأعلى.','Which mountain is the highest?|أيّ جبل هو الأعلى؟','This is the highest mountain.|هذا هو الجبل الأعلى.'],
 ['coldest','الأبرد','trip/peaks','C is the coldest.|الجبل C هو الأبرد.','Winter is the coldest season.|الشتاء أبرد فصل.|trip/snow','Which mountain is the coldest?|أيّ جبل هو الأبرد؟'],
 ['biggest','الأكبر','trip/animals','The elephant is the biggest.|الفيل هو الأكبر.','Which animal is the biggest?|أيّ حيوان هو الأكبر؟','This is the biggest animal.|هذا هو الحيوان الأكبر.'],
 ['longest','الأطول','trip/fruit','The banana is the longest.|الموزة هي الأطول.','Which fruit is the longest?|أيّ فاكهة هي الأطول؟','The Euphrates is the longest river in Iraq.|الفرات أطول نهر في العراق.|trip/bridge'],
 ['tallest','الأطول قامةً','trip/tall','The mountain is the tallest.|الجبل هو الأعلى.','The giraffe is the tallest.|الزرافة هي الأطول قامةً.|lesson-giraffe','Which is the tallest?|أيّها الأعلى؟'],
 ['follow','يتّبع','lesson-rules',"We're going to follow all the rules.|سنتّبع جميع القواعد.",'Follow the rules.|اتّبع القواعد.','Follow me.|اتبعني.|lex/footprints'],
 ['bus','حافلة','trip/bus','The bus comes.|تصل الحافلة.','Everyone jumps on the bus.|يصعد الجميع بحماس إلى الحافلة.',"They're going on a big bus.|سيركبان حافلة كبيرة."],
 ['breakfast','فطور','trip/breakfast','They have breakfast.|يتناولان الفطور.','I have eggs for breakfast.|أتناول البيض في الفطور.','Breakfast is ready.|الفطور جاهز.'],
 ['teacher','معلّم','trip/teacher','The teacher gives everyone a timetable.|يعطي المعلّم كلّ واحد جدولًا للرحلة.','The teacher calls loudly.|ينادي المعلّم بصوت عالٍ.','Listen to the teacher.|استمع إلى المعلّم.'],
 ['crying','تبكي','trip/tears','Suzan is crying.|سوزان تبكي.','Why is she crying?|لماذا تبكي؟','The baby is crying.|الطفل الرضيع يبكي.|lex/baby'],
 ['balloon','بالون','trip/balloon','It was a balloon!|كان بالونًا!','Rami bought a balloon!|اشترى رامي بالونًا!',"I'm not going to buy any more balloons!|لن أشتري المزيد من البالونات!"],
 ['surprise','مفاجأة','trip/pop','Then everyone has a big surprise!|ثم يتفاجأ الجميع!','What a surprise!|يا لها من مفاجأة!','I have a surprise for you.|لديّ مفاجأة لك.|lex/wrapped-gift'],
 ['presents','هدايا','lex/wrapped-gift','After lunch, the children go to the museum shop to buy presents.|بعد الغداء يذهب الأطفال إلى متجر المتحف لشراء هدايا.','We buy presents.|نشتري هدايا.','These presents are for you.|هذه الهدايا لك.']
];
for(const [key,,art,...lines] of tripLexicon){
 wordBank[key]=[art,lines.map(row=>{
  const [text,translation,picture=art]=row.split('|');
  return wordExamples.push([text,translation,picture])-1;
 })];
}

const trip=(()=>{
 const lex=new Map(tripLexicon.map(r=>[r[0],r]));
 const meanings=Object.fromEntries([...worldLessons,...schoolLessons,...openDay.lessons,...revision.lessons].flatMap(l=>l.words));
 Object.assign(meanings,Object.fromEntries(tripLexicon.map(([key,ar])=>[key,ar])),{
  Yes:'نعم',No:'لا',many:'كثيرون',few:'قليلون',place:'مكان',snowy:'مثلج',snow:'ثلج',river:'نهر',
  'a balloon':'بالون','a museum':'متحف','a lion':'أسد','a picnic':'نزهة','a timetable':'جدول المواعيد',
  'apple juice':'عصير التفاح','six thirty':'السادسة والنصف','one o’clock':'الساعة الواحدة','two o’clock':'الساعة الثانية',
  'eleven thirty':'الحادية عشرة والنصف','fifteen':'خمسة عشر','thirty':'ثلاثون','five':'خمسة','ten':'عشرة',
  'three thousand dinars':'ثلاثة آلاف دينار','five thousand dinars':'خمسة آلاف دينار','two hundred and fifty dinars':'مئتان وخمسون دينارًا',
  'one thousand dinars':'ألف دينار',C:'الجبل الثالث','Rami':'رامي','Suzan':'سوزان',is:'يكون مع المفرد',are:'تأتي مع الجمع',am:'تأتي مع I',down:'إلى الأسفل',
  long:'طويل',high:'عالٍ','longest':'الأطول',loudly:'بصوت عالٍ',first:'الأول',cold:'بارد',
  'the Euphrates':'نهر الفرات',gold:'ذهبي',café:'مقهى'
 });
 const path=k=>'trip/'+k;
 const card=(k,i=0,note='')=>{
  const row=lex.get(k),[e,a,art=row[2]]=row[3+i].split('|');
  return l(art,e,a,note);
 };
 const scene=(art,e,a,note='')=>l(path(art),e,a,note);
 const pick=(e,translation,correct,others,hint,art='')=>({
  ...q(e.includes('___')?'أكمل الجملة':e?'اختر الإجابة الصحيحة':'اختر الكلمة المناسبة للصورة',e,correct,others,hint,art),translation
 });
 const photo=(key,others,art=wordBank[key][0])=>pick('','',key,others,'تبدأ الكلمة بحرف '+key[0]+'.',art);
 const hear=(key,...others)=>listen(key,meanings[key],others.map(k=>meanings[k]),'أعِد الاستماع ببطء.');
 const pair=(...ws)=>match(ws.map(w=>w+'|'+meanings[w]));
 const sort=c=>sortWords(c.e,c.a,c.e.split(' ').join('|'),c.art);
 const yes=(e,translation,right,hint,art='')=>({...bool(e,right,hint,art),translation});
 const unit=(en,ar,words,cards,quiz)=>lesson(en,ar,words.split(',').map(k=>k+'|'+meanings[k]).join(';'),cards,quiz);
 const places=unit('Places to visit','أماكن للزيارة',
  'waterfall,lake,museum,cave,beautiful,interesting,famous,high,visit,Baghdad,head,lion,writing',[
   card('waterfall'),card('lake'),card('cave'),card('museum'),
   scene('museum','It is very famous.','إنّه مشهور جدًا.'),
   card('museum',1),scene('gallery','There are lots of beautiful old things in the museum.','توجد في المتحف أشياء قديمة جميلة كثيرة.'),
   scene('gallery','Can you see the head of a lion?','هل ترى رأس أسد؟','ابحث عن رأس الأسد والكتابة القديمة في قاعة المتحف.'),
   card('writing'),scene('tablet','How old do you think they are?','كم يبلغ عمرها في رأيك؟')
  ],[
   photo('waterfall',['lake','museum']),photo('lake',['cave','waterfall']),photo('cave',['museum','lake']),
   hear('museum','lake','waterfall'),pair('beautiful','interesting','famous','high'),
   yes('The Iraq Museum is in Diyala.','يقع المتحف العراقي في ديالى.',false,'راجع اسم العاصمة في نصّ المتحف.'),
   yes('You can see the head of a lion in the museum.','يمكنك أن ترى رأس أسد في المتحف.',true,'انظر إلى المعروضات.',path('gallery')),
   yes('Few people visit the museum every year.','يزور المتحف عدد قليل من الناس كلّ سنة.',false,'قارن بين few وmany.'),
   yes('There are lots of beautiful old things in the museum.','يوجد الكثير من الأشياء القديمة الجميلة في المتحف.',true,'تذكّر وصف الأشياء في النص.'),
   pick('The Iraq Museum is in ___.','يقع المتحف العراقي في ___.','Baghdad',['London','Basra'],'إنّها عاصمة العراق.'),
   sort(card('museum'))
  ]);
 const votes=[['seaside',5,10,'sea'],['waterfall',15,15,'falls'],['cave',10,5,'cave'],['village',5,10,'village']];
 const vote=unit('The class vote','تصويت الصفّ',
  'school trip,vote,favourite,seaside,pupils,excited,train,picnic,snow,project,backpack,boots,hat,scarf',[
   scene('vote','Classes three and four are going to have a school trip.','سيذهب الصفّان الثالث والرابع في رحلة مدرسية.'),
   card('vote'),l('poll','How many pupils want to see the seaside?','كم تلميذًا يريدون رؤية شاطئ البحر؟','اضغط على المكان لتجمع أصوات الصفّين.'),
   l('poll:0','Fifteen pupils want to see the seaside.','يريد خمسة عشر تلميذًا رؤية شاطئ البحر.'),
   l('poll:1','The waterfall is their favourite place.','الشلّال هو مكانهم المفضّل.'),
   card('excited'),card('waterfall'),card('train'),card('picnic'),card('snow'),card('project'),card('backpack'),card('boots')
  ],[
   pick('How many pupils want to see the seaside?','كم تلميذًا يريدون رؤية شاطئ البحر؟','fifteen',['five','thirty'],'اجمع أصوات الصفّين في الصف الأول.','poll'),
   pick('Which place has the most votes?','أيّ مكان نال أكثر الأصوات؟','waterfall',['seaside','cave'],'ابحث عن أطول عمودين معًا.','poll'),
   pick('How many pupils in Class Three voted for the cave?','كم تلميذًا في الصفّ الثالث صوّتوا للكهف؟','ten',['five','fifteen'],'انظر إلى لون الصفّ الثالث.','poll'),
   photo('boots',['hat','scarf']),photo('train',['bus','backpack']),hear('picnic','project','seaside'),
   pick("We're going to have ___.",'سنذهب في ___.','a picnic',['a museum','a lion'],'نتناول طعامنا في الهواء الطلق.',path('picnic')),
   pick("We're going to do a ___ about waterfalls.",'سننجز ___ عن الشلّالات.','project',['train','hat'],'عمل نصمّمه في المدرسة.',path('project')),
   pair('vote','backpack','excited'),sort(card('picnic'))
  ]);
 const rules=[
  ['Sit quietly.','اجلس بهدوء.','quiet'],['Do not eat your lunch on the train.','لا تأكل غداءك في القطار.','noFood'],
  ['Do not talk loudly.','لا تتكلّم بصوت عالٍ.','quiet'],['Do not walk around.','لا تتجوّل.','stay'],
  ['Do not forget your hats and bags.','لا تنسوا قبّعاتكم وحقائبكم.','kit']
 ];
 const rhyme=[
  ["We're on a school trip, and we're having fun!",'نحن في رحلة مدرسية ونستمتع بوقتنا!','train'],
  ["I'm drawing, she's sleeping.",'أنا أرسم وهي نائمة.','draw'],
  ["They're writing, he's reading.",'هم يكتبون وهو يقرأ.','project'],
  ["We're on a big train, and we're having fun!",'نحن في قطار كبير ونستمتع بوقتنا!','train'],
  ["I'm singing, she's talking.",'أنا أغنّي وهي تتحدّث.','talk'],
  ["They're eating, he's drinking.",'هم يأكلون وهو يشرب.','picnic']
 ];
 const onTrain=unit('On the train','في القطار',
  'train,sleeping,reading,drawing,writing,talking,picture,project,quietly,loudly,rule,lunch',[
   card('sleeping'),card('reading'),card('drawing'),card('talking'),card('project',1),card('writing',2),
   ...rules.map(([e,a,art])=>scene(art,e,a,'قواعد الرحلة المدرسية')),
   ...rhyme.map(([e,a,art])=>scene(art,e,a,'ردّد مع موشي'))
  ],[
   pick('Tariq is ___.','طارق ___.','sleeping',['drawing','writing'],'عيناه مغمضتان.',path('sleep')),
   pick('She is ___ a book.','هي ___ كتابًا.','reading',['sleeping','talking'],'تنظر إلى كلمات الكتاب.',path('read')),
   pick('He is ___ a picture.','هو ___ صورة.','drawing',['talking','reading'],'يستخدم أقلام التلوين.',path('draw')),
   pick('They ___ talking.','هم يتحدّثون.','are',['is','am'],'استخدم الفعل الذي يأتي مع They.',path('talk')),
   yes('You can eat your lunch on the train.','يمكنك أن تأكل غداءك في القطار.',false,'تذكّر القاعدة الثانية.'),
   yes('Sit quietly.','اجلس بهدوء.',true,'كيف نجلس في القطار؟'),
   yes('Walk around on the train.','تجوّل داخل القطار.',false,'اجلس في مقعدك.'),
   hear('loudly','quietly','drawing'),pair('sleeping','drawing','reading','talking'),sort(card('project',1))
  ]);
 const goods=[
  ['mug','كوب',1000,'trip/mug'],['sweets','حلوى',500,'fair/sweets'],['hat','قبعة',1000,'fair/hat'],
  ['cookies','بسكويت',1000,'fair/cookies'],['crayons','أقلام تلوين',1000,'lesson-crayons'],['honey','عسل',3000,'trip/honey'],
  ['notebook','دفتر',750,'lesson-notebook'],['pen','قلم',500,'lex/pen'],['postcard','بطاقة بريدية',250,'trip/postcard']
 ];
 const plan=[
  ['11:30','Arrive','We arrive at eleven thirty.','نصل في الحادية عشرة والنصف.'],
  ['1st','See the waterfall','First, we see the waterfall.','أوّلًا نشاهد الشلّال.'],
  ['2nd','Draw the waterfall','Then we draw the waterfall.','ثمّ نرسم الشلّال.'],
  ['3rd','Visit the waterfall museum','We visit the waterfall museum.','نزور متحف الشلّال.'],
  ['4th','Go to the museum shop','Finally, we go to the museum shop.','أخيرًا نذهب إلى متجر المتحف.'],
  ['1:00','Lunch','Lunch is at one o’clock.','الغداء في الساعة الواحدة.'],
  ['3:30','Train leaves','The train leaves at three thirty.','يغادر القطار في الثالثة والنصف.']
 ];
 const waterfall=unit('At the waterfall','عند الشلّال',
  'timetable,arrive,lunch,shop,mug,sweets,crayons,honey,notebook,pen,postcard,cookies,hat,buy,money',[
   ...plan.map(([, ,e,a],i)=>l('plan:'+i,e,a)),
   l('prices','What can you see?','ماذا ترى؟','اقرأ الأسعار بالدينار العراقي.'),
   l('prices:0','Nadia is going to buy four postcards, some sweets, two notebooks, cookies and a hat.','ستشتري نادية أربع بطاقات بريدية وبعض الحلوى ودفترين وبسكويتًا وقبّعة.'),
   l('prices:1','Lina is going to buy honey.','ستشتري لينا عسلًا.'),
   l('basket','You have six thousand dinars. What are you going to buy?','لديك ستة آلاف دينار. ماذا ستشتري؟','اضغط على السلعة لإضافتها، ثمّ اضغط على علامة الطرح لتقليل العدد.')
  ],[
   pick('When do we arrive?','متى نصل؟','eleven thirty',['three thirty','one o’clock'],'انظر إلى بداية الجدول.','plan'),
   pick('What time is lunch?','متى يحين الغداء؟','one o’clock',['two o’clock','three thirty'],'ابحث عن Lunch في الجدول.','plan'),
   pick('When does the train leave?','متى يغادر القطار؟','three thirty',['eleven thirty','one o’clock'],'انظر إلى نهاية الجدول.','plan'),
   pick('How much is the honey?','كم ثمن العسل؟','three thousand dinars',['one thousand dinars','five thousand dinars'],'ابحث عن مرطبان العسل.','prices'),
   pick('How much is one postcard?','كم سعر بطاقة بريدية واحدة؟','two hundred and fifty dinars',['one thousand dinars','three thousand dinars'],'انظر إلى البطاقة في الصفّ الأخير.','prices'),
   pick('How much are four postcards?','ما سعر أربع بطاقات بريدية؟','one thousand dinars',['three thousand dinars','five thousand dinars'],'اضرب ثمن البطاقة في أربعة.','prices'),
   pick('What is Lina going to buy?','ماذا ستشتري لينا؟','honey',['cookies','crayons'],'شيء حلو يصنعه النحل.'),
   photo('mug',['postcard','pen']),hear('postcard','cookies','hat'),pair('arrive','shop','money','buy'),sort(card('honey'))
  ]);
 const rivers=[
  ['In Arabic, the Euphrates river is al-Furat.','اسم هذا النهر بالعربية «الفرات».','river','desert'],
  ['It is the longest river in Iraq.','إنّه أطول نهر في العراق.'],
  ['It is two thousand eight hundred kilometres long.','طوله ٢٨٠٠ كيلومتر.','long','high'],
  ['The river Tigris is shorter.','نهر دجلة أقصر.'],
  ['It is one thousand eight hundred and fifty kilometres long.','طوله ١٨٥٠ كيلومترًا.'],
  ['In Arabic, the Tigris river is Dijlah.','اسم هذا النهر بالعربية «دجلة».','Arabic','English','river','cave']
 ];
 const mountains=unit('Mountains in Iraq','جبال العراق',
  'mountain,mountain range,clouds,snow,north,weather,winter,summer,mild,dry,bridge,river,city,desert,Tigris,Euphrates,longest,shorter',[
   card('clouds'),card('snow',1),card('mountain range'),
   scene('zagros','Lots of interesting animals live in the mountains.','تعيش حيوانات كثيرة ومثيرة للاهتمام في الجبال.'),
   scene('forest','There are also lots of beautiful plants and trees.','هناك أيضًا نباتات وأشجار جميلة كثيرة.'),
   scene('snow','In the winter, it is very cold and snowy.','في الشتاء يكون الجو شديد البرودة ومثلجًا.'),
   scene('summer','In the summer, it is mild and dry.','في الصيف يكون الجو معتدلًا وجافًّا.'),
   card('bridge'),scene('city','I can see tall buildings in the city.','أرى مباني عالية في المدينة.'),
   ...rivers.map(([e,a])=>scene('bridge',e,a,e.includes('kilometres')?'المسافة التقريبية كما وردت في نصّ الكتاب.':'')),
   {riverFix:true}
  ],[
   photo('mountain range',['bridge','cave']),photo('bridge',['desert','lake']),hear('snow','clouds','mountain'),
   pick('The Zagros mountain range is in the ___ of Iraq.','تقع سلسلة جبال زاغروس في ___ العراق.','north',['river','city'],'ابحث عن الاتجاه الجغرافي.'),
   pick('In the summer, it is ___ and dry.','يكون الجو صيفًا ___ وجافًّا.','mild',['wet','snowy'],'الجو لطيف.',path('summer')),
   yes('It is very cold and snowy in winter.','يكون الشتاء شديد البرودة ومثلجًا.',true,'تذكّر جبال زاغروس.',path('snow')),
   pick('The river Tigris is ___.','نهر دجلة ___ من نهر الفرات.','shorter',['longer','higher'],'قارن ١٨٥٠ كيلومترًا بـ ٢٨٠٠ كيلومتر.'),
   pick('The Euphrates is the ___ river in Iraq.','الفرات هو النهر ___ في العراق.','longest',['coldest','smallest'],'المقصود طول النهر.'),
   pick('In ___, the Tigris river is Dijlah.','نسمّي نهر دجلة «دجلة» باللغة ___.','Arabic',['English','Maths'],'فكّر باللغة التي نقول فيها «دجلة».'),
   pair('river','north','clouds','bridge'),sort(card('bridge'))
  ]);
 const statements=[
  ['A cow is bigger than a cat.','البقرة أكبر من القطّة.',true,'cowCat'],
  ['A tree is taller than a man.','الشجرة أطول من الرجل.',true,'treeMan'],
  ['A bus is smaller than a car.','الحافلة أصغر من السيارة.',false,'busCar'],
  ['My grandpa is older than my baby sister.','جدّي أكبر سنًّا من أختي الرضيعة.',true,'grandpa'],
  ['A rubber is longer than a pencil.','الممحاة أطول من قلم الرصاص.',false,'pencils'],
  ['A crocodile is the biggest of these three animals.','التمساح أكبر هذه الحيوانات الثلاثة.',false,'animals'],
  ['A banana is the longest of these three fruits.','الموزة أطول هذه الفواكه الثلاث.',true,'fruit'],
  ['A train is bigger than a bike.','القطار أكبر من الدرّاجة.',true,'trainBike'],
  ['A toe is longer than an arm.','إصبع القدم أطول من الذراع.',false,'arm'],
  ['I am older than my mum.','أنا أكبر سنًّا من أمّي.',false,'family'],
  ['An ant is smaller than a mouse.','النملة أصغر من الفأر.',true,'ant'],
  ['A giraffe is taller than a mountain.','الزرافة أطول من الجبل.',false,'giraffe'],
  ['A monkey is longer than a crocodile.','القرد أطول من التمساح.',false,'pair'],
  ['A bike is smaller than a car.','الدرّاجة أصغر من السيارة.',true,'bike']
 ];
 const compare=([e,a,ok,art])=>yes(e,a,ok,'انظر إلى الرسم وقارن بين الأشياء.',path(art));
 const higher=unit('Higher and highest','أعلى والأعلى',
  'high,higher,highest,cold,colder,coldest,big,bigger,biggest,long,longer,longest,tall,taller,tallest,old,older,small,smaller,than',[
   scene('peaks','A is high.','الجبل A عالٍ.'),card('higher',0,'نضيف er للمقارنة بين اثنين.'),card('highest',0,'نستخدم the مع أعلى درجة في المجموعة.'),
   scene('peaks','A is cold.','الجبل A بارد.'),scene('peaks','B is colder than A.','الجبل B أبرد من الجبل A.'),card('coldest'),
   card('biggest'),card('longest'),
   ...[['tinyAnt','small','صغيرة'],['whale','big','كبير'],['tallGiraffe','tall','طويلة القامة'],['shoes','old','قديمة'],['road','long','طويل']].map(([art,e,a])=>scene(art,e,a)),
   card('train',1),scene('trainBike',"Yes, it's bigger.",'نعم، إنّه أكبر.')
  ],[
   pick('B is ___ than A.','الجبل B ___ من الجبل A.','higher',['high','highest'],'عند المقارنة بين اثنين نستخدم er.',path('peaks')),
   pick('C is the ___.','الجبل C هو الأكثر ارتفاعًا.','highest',['higher','high'],'لدينا ثلاثة جبال ونريد الأعلى.',path('peaks')),
   pick('Which mountain is the coldest?','أيّ الجبال هو الأبرد؟','C',['A','B'],'لاحظ أيّها يغطّيه الثلج أكثر.',path('peaks')),
   ...statements.slice(0,7).map(compare),
   pair('higher','highest','coldest'),sort(card('biggest'))
  ]);
 const verse=[
  ['lake',"We're going on a school trip to see the big blue lake.",'سنذهب في رحلة مدرسية لنرى البحيرة الزرقاء الكبيرة.'],
  ['picnic',"We're going to have a picnic and eat sandwiches and cake!",'سنذهب في نزهة ونأكل الشطائر والكعك!'],
  ['bridge',"We're going on a school trip to see the rivers flow.",'سنذهب في رحلة مدرسية لنرى الأنهار تجري.'],
  ['snow',"We're going to climb the mountains and play in lots of snow!",'سنتسلّق الجبال ونلعب وسط الثلوج الكثيرة!'],
  ['cave',"We're going on a school trip to see the famous cave.",'سنذهب في رحلة مدرسية لنرى الكهف المشهور.'],
  ['quiet',"We're going to follow all the rules and make sure we behave!",'سنتّبع جميع القواعد ونحرص على حسن التصرّف!']
 ];
 const check=unit('Check my understanding','أختبر فهمي',
  'school trip,first,after that,then,finally,climb,follow,rule,cave,lake,sandwiches,snow,boots,wear',[
   card('school trip'),scene('picnic',"First, we're going to have a picnic.",'أوّلًا سنذهب في نزهة.'),
   scene('zagros',"After that, we're going to climb the mountain.",'بعد ذلك سنتسلّق الجبل.'),
   scene('cave',"Then we're going to see the caves at the top of the mountain.",'ثم سنرى الكهوف عند قمّة الجبل.'),
   scene('bus',"Finally, we're going to sleep on the bus!",'أخيرًا سننام في الحافلة!'),
   ...verse.map(([art,e,a])=>scene(art,e,a,'نشيد الرحلة المدرسية · استمع وردّد'))
  ],[
   pick("They're going on a ___.",'سيذهبون في ___.','school trip',['project','timetable'],'خروج مع زملاء الصفّ.',path('bus')),
   pick('We ___ talking.','نحن نتحدّث.','are',['is','am'],'ما الفعل الذي يأتي بعد We؟'),
   pick('I ___ having fun.','أنا أستمتع بوقتي.','am',['are','is'],'اختر الفعل الذي يأتي بعد I.'),
   pick("I'm visiting the ___.",'أنا أزور ___.','museum',['picnic','snow'],'بناء نرى فيه آثارًا.',path('museum')),
   pick('She is going to wear ___.','سترتدي ___.','boots',['a picnic','sweets'],'شيء نرتديه في القدمين.',path('boots')),
   ...[['The mountain is the tallest.','الجبل هو الأعلى.',true],['The building is bigger than the car.','المبنى أكبر من السيارة.',true],['The car is taller than the building.','السيارة أطول من المبنى.',false],['The mountain is older than the building.','الجبل أقدم من المبنى.',true]].map(([e,a,y])=>yes(e,a,y,'قارن بين الجبل والمبنى والسيارة.',path('tall'))),
   sort(card('follow')),pair('first','then','finally')
  ]);
 const story=unit('Rami and the school trip','رامي والرحلة المدرسية',
  'excited,school trip,bus,breakfast,backpack,teacher,timetable,quietly,loudly,lunch,café,crying,head,lion,balloon,surprise,presents,shop,cookies,crayons,sweets,money',
  tripStory.flatMap(([,art,lines])=>lines.map(([e,a])=>scene(art,e,a))),[
   pick('Where are Suzan and Rami going?','ما وجهة سوزان ورامي؟','a museum',['a cave','a lake'],'مكان فيه آثار قديمة.',path('museum')),
   pick('What time do they get up?','متى يستيقظان؟','six thirty',['one o’clock','three thirty'],'في الصباح الباكر.'),
   pick('What do they drink at breakfast?','ماذا يشربان في الفطور؟','apple juice',['coffee','cola'],'عصير فاكهة.',path('breakfast')),
   pick('What does the teacher give everyone?','ماذا يعطي المعلّم لكلّ واحد؟','a timetable',['a balloon','a postcard'],'ورقة فيها مواعيد الرحلة.'),
   yes('The children travel by train.','يسافر الأطفال بالقطار.',false,'تذكّر المركبة التي صعد إليها الجميع.'),
   pick('Who is missing at lunch?','من الغائب وقت الغداء؟','Rami',['Suzan','Tariq'],'ينادي المعلّم باسمه.'),
   pick('What time does Rami come back?','متى يعود رامي؟','two o’clock',['one o’clock','six thirty'],'بعد ساعة من موعد الغداء.'),
   pick('What did Rami buy?','ماذا اشترى رامي؟','a balloon',['a lion','a timetable'],'سمعنا صوت فرقعة.',path('balloon')),
   yes('Rami wants to buy more balloons.','يريد رامي شراء المزيد من البالونات.',false,'تذكّر آخر جملة قالها رامي.'),
   hear('surprise','breakfast','presents'),pair('teacher','balloon','crying','presents'),sort(scene('balloon','Rami bought a balloon!','اشترى رامي بالونًا!'))
  ]);
 const lessons=[places,vote,onTrain,waterfall,mountains,higher,check,story];
 for(const lesson of lessons)for(const t of lesson.quiz)if(meanings[t.correct])t.answerTranslation=meanings[t.correct];
 const games=[
  ['explore',path('falls'),'أين نذهب؟','استمع إلى اسم المكان واختر صورته.'],
  ['bargain',path('shop'),'متجر الشلّال','اقرأ الأسعار واختر ثمن السلعة.'],
  ['compare',path('peaks'),'صدّق أو لا تصدّق','قارن بين الصور واختر نعم أو لا.'],
  ['memory',path('balloon'),'ذاكرة الرحلة','طابق كل كلمة بمعناها.']
 ];
 return {name:'رحلة مدرسية',english:'A school trip',lessons,games,goods,votes,plan,rivers,statements,
  covers:['museum','vote','train','falls','zagros','peaks','picnic','rami'].map(path)};
})();

// Lesson illustrations share the same underlying figures as the questions.
const tripActivities=(()=>{
 const {votes,goods,plan,rivers}=trip;
 const locations=['waterfall','lake','museum','bridge','cave','mountain','seaside','train','village'];
 const money=n=>en(n.toLocaleString('en-US')+' IQD');
 let cart=[];
 function chart(selected,interactive){
  return '<div class="tripPoll" dir="ltr"><div class="pollKey"><span>Class 3</span><span>Class 4</span></div>'+votes.map(([place,x,y,art],i)=>{
   const tag=interactive?'button':'div';
   return '<'+tag+' class="pollRow" '+(interactive?'data-do="poll/'+i+'" aria-pressed="'+(selected===i)+'"':'')+'>'+
    '<b>'+img(art==='village'?art:'trip/'+art)+en(place)+'</b><span>'+[x,y].map((v,k)=>'<span class="pollBar" style="width:'+v/15*100+'%" aria-label="Class '+(3+k)+': '+v+'">'+v+'</span>').join('')+'</span></'+tag+'>'
  }).join('')+(interactive?'<output id="tripSum" aria-live="polite">'+(selected>=0?sum(selected):'')+'</output>':'')+'</div>';
 }
 function sum(i){const [name,x,y]=votes[i];return en(name+' · '+x+' + '+y+' = '+(x+y))}
 function render(type,index,interactive){
  if(type==='poll')return chart(index,interactive);
  if(type==='plan')return '<div class="tripPlan" dir="ltr"><strong>The timetable</strong>'+plan.map(([time,label],i)=>
   '<div class="'+(i===index?'watch':'')+'"><b>'+time+'</b>'+label+'</div>').join('')+'</div>';
  if(type==='prices'||type==='basket'){
   const edit=type==='basket';
   cart=Array(goods.length).fill(0);
   const counts=index===0?[0,1,1,1,0,0,2,0,4]:index===1?[0,0,0,0,0,1,0,0,0]:cart;
   return '<div class="tripShop">'+(edit?'<div class="tripBill" role="status" id="tripBill">'+bill()+'</div>':'')+
    '<div class="tripGoods" dir="ltr">'+goods.map(([name,ar,price,art],i)=>{
     const tile=img(art)+en(name)+'<strong>'+money(price)+'</strong>';
     return '<div class="tripItem'+(counts[i]?' paid':'')+'">'+
      (edit?act('cartAdd/'+i,tile,'tripAdd','aria-label="أضف '+ar+'"')+act('cartMinus/'+i,'−','tripMinus','aria-label="احذف '+ar+'" hidden'):tile)+
      '<span class="tripQty" '+(counts[i]?'':'hidden')+'>×'+counts[i]+'</span></div>';
    }).join('')+'</div>'+(counts!==cart?'<p class="tripTotal">'+en(index===0?'Nadia':'Lina')+' · '+money(total(counts))+'</p>':'')+'</div>';
  }
  return '';
 }
 const total=counts=>counts.reduce((s,n,j)=>s+n*goods[j][2],0);
 function bill(){
  const paid=total(cart);
  return '<span>المجموع '+money(paid)+'</span><span>الباقي '+money(6000-paid)+'</span>';
 }
 function change(i,delta){
  const panel=$('tripBill');
  if(!panel||cart[i]+delta<0)return;
  if(delta>0&&goods[i][2]+total(cart)>6000){
   panel.innerHTML=bill()+'<b>لا يكفي المبلغ. احذف سلعة أو اختر سلعة أرخص.</b>';effect('retry');return;
  }
  cart[i]+=delta;
  panel.innerHTML=bill()+(total(cart)===6000?'<b>أحسنت! استخدمت المبلغ كاملًا.</b>':'');
  const item=app.querySelectorAll('.tripItem')[i],qty=item.querySelector('.tripQty');
  qty.textContent='×'+cart[i];qty.hidden=item.querySelector('.tripMinus').hidden=!cart[i];
  item.classList.toggle('paid',!!cart[i]);
  if(delta>0)speak(goods[i][0],item.querySelector('.tripAdd'));
 }
 function fixRivers(){
  const text=rivers.map(([e,,...fix])=>{
   const errors=new Map();
   for(let j=0;j<fix.length;j+=2)errors.set(fix[j],fix[j+1]);
   return e.replace(/[a-zA-Z]+/g,w=>errors.has(w)?act('riverWord',errors.get(w),'revMistake','data-word="'+w+'"'):w);
  }).join(' ');
  return '<div class="revPaper"><h2>صحّح نصّ النهرين</h2><p>اضغط على الكلمات الملوّنة لترى الكلمة المناسبة وتسمعها.</p><article dir="ltr" lang="en">'+text+'</article><p id="riverCount" role="status">0 من 4</p></div>';
 }
 function action(cmd,i,button){
  if(cmd==='poll'){
   for(const b of app.querySelectorAll('.pollRow'))b.setAttribute('aria-pressed',b===button);
   $('tripSum').innerHTML=sum(i);speak(votes[i][0],button);
  }else if(cmd==='riverWord'){
   if(button.disabled)return;
   button.textContent=button.dataset.word;button.disabled=true;
   const n=app.querySelectorAll('.revMistake[disabled]').length;
   $('riverCount').textContent=n===4?'أحسنت! صحّحت الكلمات الأربع.':n+' من 4';
   speak(button.textContent,button);
  }else change(i,cmd==='cartAdd'?1:-1);
 }
 function prepare(id){
  if(id==='memory')return [];
  if(id==='compare')return shuffle(trip.statements.slice(7)).slice(0,5);
  if(id==='bargain')return shuffle(goods).slice(0,5);
  return shuffle(locations).slice(0,5);
 }
 function roundView(){
  const row=challenges[round-1];
  const hear=act('hear',icon('sound',20)+'استمع','listen')+act('hearSlow',icon('ear',20)+'ببطء','listen slow');
  if(game==='compare'){
   const [e,a,ok,art]=row;
   clue=e;gameHint=a;order=['Yes','No'];target=ok?0:1;
   return img('trip/'+art,'lessonArt')+'<div class="question">'+en(e)+'</div><div class="clue">'+hear+'</div><div class="answers" dir="ltr">'+order.map((word,i)=>act('picture/'+i,en(word),'choice')).join('')+'</div>';
  }
  if(game==='bargain'){
   const [name,ar,price]=row;
   clue=name;gameHint='ابحث عن '+ar+' في لوحة المتجر.';
   const alternatives=shuffle([...new Set(goods.map(g=>g[2]))].filter(n=>n!==price)).slice(0,2);
   order=shuffle([price,...alternatives]);target=order.indexOf(price);
   return render('prices')+'<div class="clue">'+img(row[3],'tripTiny')+en(name)+act('hear',icon('sound',20)+'استمع','listen')+'</div><p>ما ثمن هذه السلعة؟</p><div class="answers" dir="ltr">'+order.map((value,i)=>act('picture/'+i,money(value),'choice')).join('')+'</div>';
  }
  clue=row;
  gameHint='تبدأ الكلمة بحرف '+row[0]+'.';
  order=shuffle([row,...shuffle(locations.filter(w=>w!==row)).slice(0,2)]);
  target=order.indexOf(row);
  return '<p>استمع واختر الصورة</p><div class="clue">'+hear+'</div>'+'<div class="pictureChoices">'+order.map((w,j)=>act('picture/'+j,img(wordBank[w][0]),'choice','aria-label="'+w+'"')).join('')+'</div>';
 }
 return {render,fixRivers,action,prepare,roundView};
})();
