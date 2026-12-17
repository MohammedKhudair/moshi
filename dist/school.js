// Unit 1, pages 6–21. Each entry has its own learning cards and practice questions.
const friends = [
  ['Yousif', "I'm tall. Lina is my sister.", 'أختي لينا، وأنا طويل.'],
  ['Karim', 'My favourite sport is running.', 'رياضتي المفضّلة هي الركض.'],
  ['Lina', "I'm eight. My favourite colour is red.", 'عمري ثماني سنوات وأحبّ اللون الأحمر.'],
  ['Nadia', 'I have short hair. Lina is my best friend.', 'شعري قصير ولينا صديقتي المفضّلة.'],
  ['Yousif', "I'm taller than Karim. I live with my mum, dad and sister.", 'أنا أطول من كريم، وأعيش مع أمّي وأبي وأختي.'],
  ['Lina', "I'm in Grade three. I have long hair.", 'أنا في الصف الثالث وشعري طويل.'],
  ['Karim', "I have very short brown hair. Yousif is my best friend.", 'شعري بنّي قصير جدًّا ويوسف صديقي المفضّل.'],
  ['Nadia', "I'm nine. I'm older than my best friend, Lina.", 'عمري تسع سنوات، وأنا أكبر من صديقتي لينا.']
];
const playground = [
  ['swing', 'أرجوحة', "I'm flying up on the swing.", 'أرتفع عاليًا على الأرجوحة.'],
  ['ladder', 'سلّم', "I'm climbing up the ladder.", 'أصعد السلّم.'],
  ['slide', 'زلّاقة', "I'm going down the slide.", 'أنزل على الزلّاقة.'],
  ['tunnel', 'نفق', "I'm crawling through the tunnel.", 'أزحف عبر النفق.'],
  ['bars', 'قضبان التسلّق', "I'm walking along the bars.", 'أمشي على طول القضبان.'],
  ['roundabout', 'لعبة دوّارة', "I'm spinning around on the roundabout.", 'أدور على اللعبة الدوّارة.']
];
const supplies = [
  ['ruler','مسطرة'],['rubber','ممحاة'],['pencil','قلم رصاص'],
  ['notebook','دفتر'],['trainers','حذاء رياضي'],['crayons','أقلام تلوين'],
  ['socks','جوارب'],['pencil case','مقلمة'],['bottle of water','قنينة ماء'],
  ['books','كتب'],['sandwich','شطيرة'],['toy bear','دبّ لعبة']
];
const schoolRules = [
  ['Do not drop litter.', 'لا ترمِ النفايات.', 'bin'],
  ['Do not be late.', 'لا تتأخّر.', '5'],
  ['Do wear your uniform.', 'ارتدِ زيّك المدرسي.', 'uniform'],
  ['Do help pupils.', 'ساعد التلاميذ.', 'friends'],
  ['Do not push.', 'لا تدفع الآخرين.', 'stop'],
  ['Do ask questions.', 'اطرح أسئلة.', 'ask'],
  ['Do answer questions.', 'أجب عن الأسئلة.', 'read'],
  ['Do not shout.', 'لا تصرخ.', 'quiet'],
  ['Do walk in the classroom.', 'امشِ في الصفّ.', 'school'],
  ['Do not run in the classroom.', 'لا تركض في الصفّ.', 'trainers']
];
const wordPairs = rows => rows.map(([word, meaning]) => word + '|' + meaning).join(';');
const schoolLessons = [
  lesson('New friends','أصدقاء جدد',
    'friend|صديق;best friend|الصديق المفضّل;school|مدرسة;classroom|صفّ دراسي;playground|ساحة اللعب;grade|صفّ;hair|شعر;brown|بنّي;favourite|مفضّل;running|الركض;colour|لون;sister|أخت;tall|طويل القامة',
    [
      l('friends','Hello, my friends!','مرحبًا يا أصدقائي!','استمع إلى كلّ صديق، وتذكّر عمره وما يحبّه.'),
      l('Yousif',"Hello, I'm Yousif. I'm nine and I'm tall.",'مرحبًا، أنا يوسف. عمري تسع سنوات وأنا طويل القامة.'),
      l('Yousif',"I live with my mum, dad and my sister, Lina. She's eight.",'أعيش مع أمّي وأبي وأختي لينا. عمرها ثماني سنوات.'),
      l('Karim',"Hi, I'm Karim. I'm nine. Yousif is my best friend.",'أهلًا، أنا كريم. عمري تسع سنوات. يوسف صديقي المفضّل.'),
      l('Karim',"I have very short brown hair. My favourite sport is running.",'شعري بنّي قصير جدًّا. رياضتي المفضّلة هي الركض.'),
      l('friends',"Yousif is taller than me, but I'm bigger.",'يوسف أطول منّي، لكنّني أكبر منه حجمًا.','كريم يقارن نفسه بيوسف.'),
      l('Lina',"Hello, I'm Lina. I'm eight and I'm in Grade three. I have long hair.",'أنا لينا. عمري ثماني سنوات وأنا في الصف الثالث. شعري طويل.'),
      l('Lina','My favourite lesson is English, and my favourite colour is red.','درسي المفضّل هو الإنجليزية، ولوني المفضّل هو الأحمر.'),
      l('Nadia',"My name is Nadia. I'm nine, so I'm older than Lina.",'اسمي نادية. عمري تسع سنوات، لذا أنا أكبر من لينا.'),
      l('Nadia',"She's my best friend. I have short hair.",'هي صديقتي المفضّلة. شعري قصير.'),
      l('school',"This is my school. Come and see my classroom. We're in Grade four now.",'هذه مدرستي. تعال لترى صفّي. نحن الآن في الصف الرابع.','كريم في الصف الرابع، ولينا في الصف الثالث.'),
      l('park','Our playground is great! My class is writing the playground rules.','ساحة لعبنا رائعة! يكتب تلاميذ صفّي قواعد اللعب.')
    ],[
      q('كم عمر نادية؟','How old is Nadia?','Nine',['Eight','Ten'],'تذكّر أنّ نادية أكبر من لينا بسنة.','Nadia'),
      listen('I have long hair. My favourite colour is red.','Lina',['Nadia','Yousif'],'لينا تحبّ اللون الأحمر.'),
      bool('Karim is in Grade four.',true,'صفّ كريم هو الصف الرابع.','school'),
      q('اختر اسم الأخت',"Who is Yousif’s sister?",'Lina',['Nadia','Karim'],'اسمها يبدأ بحرف L.'),
      gap("Karim's favourite sport is ___.",'running',['English','red'],'اختر رياضة كريم.','Karim'),
      match(['school|مدرسة','classroom|صفّ دراسي','playground|ساحة اللعب']),
      sortWords('Yousif is my best friend.','يوسف صديقي المفضّل.','Yousif|is|my|best|friend.')
    ]),
  lesson('Our playground','ساحة اللعب',
    wordPairs(playground)+';climb|يتسلّق;go down|ينزل;crawl|يزحف;spin|يدور;walk|يمشي;through|عبر;along|على طول;knees|ركبتان',
    playground.map(([word,meaning,phrase,translation])=>l(word,phrase,translation,word+' · '+meaning)),
    [
      gap("I'm flying up on the ___.",'swing',['bars','ladder'],'أجلس عليها وأتأرجح.','swing'),
      gap("I'm walking along the ___.",'bars',['tunnel','swing'],'أمشي على طول القضبان.','bars'),
      gap("I'm climbing up the ___.",'ladder',['tunnel','roundabout'],'أصعد درجةً درجة.','ladder'),
      listen("I'm crawling through the tunnel.",'النفق',['الأرجوحة','الزلّاقة'],'أزحف على ركبتيّ.'),
      q('ماذا ترى في الصورة؟','What is this?','A slide',['A swing','A ladder'],'أنزل عليها من الأعلى إلى الأسفل.','slide'),
      gap("I'm spinning around on the ___.",'roundabout',['bars','ladder'],'ابحث عن اللعبة التي تدور.','roundabout'),
      match(['climbing up|الصعود','going down|النزول','crawling through|الزحف عبر']),
      sortWords("I'm going down the slide.",'أنزل على الزلّاقة.',"I'm|going|down|the|slide.",'slide')
    ]),
  lesson('Playground rules','قواعد اللعب',
    "rule|قاعدة;stand|يقف;push|يدفع;balance|يتوازن;both hands|كلتا اليدين;one leg|ساق واحدة;fast|بسرعة;slowly|ببطء;hold on|يتمسّك;do not|لا تفعل;don't|لا تفعل",
    [
      l('swing','Do not stand on the swing.','لا تقف على الأرجوحة.','نستعمل Do not للنهي عن فعل شيء.'),
      l('slide',"Don't go too fast.",'لا تنزل بسرعة كبيرة.',"كلمتا Do not تختصران إلى Don’t."),
      l('roundabout','Do hold on with both hands.','تمسّك بكلتا يديك.','نستخدم Do هنا للتأكيد على الفعل الصحيح.'),
      l('ladder',"Don't push! Climb the ladder slowly.",'لا تدفع أحدًا! اصعد السلّم ببطء.'),
      l('bars','Do not balance on one leg.','لا تتوازن على ساق واحدة.'),
      l('roundabout',"Don't hold on with one hand.",'لا تتمسّك بيد واحدة.')
    ],[
      q('ما اختصار العبارة؟','Do not',"Don't",['Do','Does'],'لاحظ موضع الفاصلة العليا.'),
      bool('It is safe to stand on the swing.',false,'اجلس على الأرجوحة وتمسّك بيديك.','swing'),
      gap('Do hold on with ___ hands.','both',['one','no'],'تمسّك بكلتا يديك.','roundabout'),
      listen("Don't push!",'لا تدفع!',['لا تركض!','لا تقف!'],'push تعني يدفع.'),
      q('صديقك ينزل بسرعة. ماذا تقول؟',"I'm going down the slide.","Don't go too fast.",['Go faster!','Stand on one leg.'],'اطلب منه أن يخفّف سرعته.','slide'),
      gap('Do not balance on one ___.','leg',['hand','ladder'],'استخدم ساقيك معًا.','bars'),
      sortWords('Do not stand on the swing.','لا تقف على الأرجوحة.','Do|not|stand|on|the|swing.')
    ]),
  lesson("What's in my school bag?",'ماذا في حقيبتي؟',
    wordPairs(supplies)+';school bag|حقيبة مدرسية;pen|قلم حبر;sweets|حلويات;dates|تمر;T-shirt|قميص قصير الأكمام;long|طويل;short|قصير;old|كبير في السن;young|صغير في السن;big|كبير;small|صغير',
    [
      l('4',"What's in my school bag?",'ماذا في حقيبتي المدرسية؟','انظر إلى كل صورة. استعمل There is للمفرد وThere are للجمع.'),
      l('pencil','There is a pencil.','يوجد قلم رصاص.'),
      l('rubber','There is a rubber.','توجد ممحاة.'),
      l('ruler','There is a ruler.','توجد مسطرة.'),
      l('notebook','There is a notebook.','يوجد دفتر.'),
      l('bottle of water','There is a bottle of water.','توجد قنينة ماء.'),
      l('books','There are some books.','توجد بعض الكتب.'),
      l('crayons','There are some crayons.','توجد بعض أقلام التلوين.'),
      l('socks','There are some socks.','توجد بعض الجوارب.'),
      l('rulers','A long ruler and a short ruler.','مسطرة طويلة ومسطرة قصيرة.','نستعمل long لوصف الطول، وtall لوصف طول القامة.'),
      l('toy bear','There is a toy bear.','يوجد دبّ لعبة.'),
      l('sandwich','There is a sandwich.','توجد شطيرة.'),
      l('sizes','Big and small. Tall and short. Old and young.','كبير وصغير. طويل وقصير القامة. كبير وصغير في السن.')
    ],[
      q('ماذا في الصورة؟','What is this?','A rubber',['A ruler','A pencil'],'نمسح بها آثار قلم الرصاص.','rubber'),
      gap('There ___ a notebook.','is',['are','am'],'يوجد دفتر واحد.','notebook'),
      gap('There ___ some books.','are',['is','am'],'كلمة books جمع.','books'),
      listen('There is a bottle of water.','قنينة ماء',['قلم حبر','دبّ لعبة'],'استمع لكلمة water.'),
      match(['sandwich|شطيرة','toy bear|دبّ لعبة','sweets|حلويات','dates|تمر']),
      q('ما الصفتان المناسبتان للمسطرتين؟','','Long and short',['Old and young','Hot and dry'],'قارن الطول.','rulers'),
      match(['big|small','old|young','tall|short'],'صِل كل كلمة بعكسها'),
      sortWords('There are some crayons.','توجد بعض أقلام التلوين.','There|are|some|crayons.','crayons')
    ]),
  lesson("What's the difference?",'ما الفرق؟',
    'longer|أطول;shorter|أقصر;taller|أطول قامة;older|أكبر سنًّا;younger|أصغر سنًّا;bigger|أكبر حجمًا;smaller|أصغر حجمًا;than|مِن للمقارنة;giraffe|زرافة;bee|نحلة;van|سيارة نقل;difference|فرق',
    [
      l('rulers','This ruler is longer.','هذه المسطرة أطول.','long تصبح longer وshort تصبح shorter.'),
      l('Lina','I am younger than Yousif.','أنا أصغر من يوسف سنًّا.','تقول لينا ذلك لأن عمرها 8 سنوات وعمر يوسف 9 سنوات.'),
      l('bars','I am shorter than the bars.','أنا أقصر من القضبان.','نضيف er إلى short ثم نضع than قبل ما نقارن به.'),
      l('bags','This bag is bigger.','هذه الحقيبة أكبر.','نضاعف حرف g في big فتصبح bigger. وعكسها smaller.'),
      l('sizes','A ruler is longer than a pen. Number twelve is bigger than ten.','المسطرة أطول من القلم. العدد 12 أكبر من 10.','ردّد المقارنات مع موشي.'),
      l('giraffe','A giraffe is taller than a bee.','الزرافة أطول من النحلة.'),
      l('friends','My mum and dad are older than me. I am younger than them.','أمّي وأبي أكبر منّي سنًّا. أنا أصغر منهما.'),
      l('cars','A car is smaller than a van.','السيارة أصغر من سيارة النقل.'),
      l('friends',"I'm shorter than that man.",'أنا أقصر من ذلك الرجل.'),
      l('rulers','Longer, shorter. Older, younger. Bigger, smaller. Taller, shorter.','أطول وأقصر. أكبر وأصغر سنًّا. أكبر وأصغر حجمًا. أطول وأقصر قامة.','استمع وردّد كلّ زوج معًا.')
    ],[
      gap('This ruler is ___ than the pen.','longer',['older','younger'],'نقارن طول الأدوات.','sizes'),
      gap('Lina is ___ than Yousif.','younger',['older','bigger'],'عمر لينا 8 سنوات، وعمر يوسف 9 سنوات.'),
      q('اختر الكتابة الصحيحة','big','bigger',['biger','biggest'],'عند إضافة er نضاعف g.'),
      listen('A giraffe is taller than a bee.','الزرافة أطول',['النحلة أطول','لهما الطول نفسه'],'استمع إلى الحيوان المذكور أولًا.'),
      match(['long|longer','old|older','short|shorter','small|smaller'],'صِل الصفة بصيغة المقارنة'),
      bool('Twelve is smaller than ten.',false,'12 أكبر من 10.'),
      sortWords('A car is smaller than a van.','السيارة أصغر من سيارة النقل.','A|car|is|smaller|than|a|van.','cars')
    ]),
  lesson('Packing my school bag','أجهّز حقيبتي',
    "timetable|جدول الدروس;tomorrow|غدًا;Tuesday|الثلاثاء;first|أوّلًا;then|ثمّ;after that|بعد ذلك;finally|أخيرًا;Science|العلوم;Arabic|العربية;English|الإنجليزية;Maths|الرياضيات;PE|التربية الرياضية;whose|لِمَن;these|هذه للجمع;this|هذا أو هذه;trainers|حذاء رياضي;pencil case|مقلمة",
    [
      l('Karim',"Can you help me, please? I can't find my timetable.",'هل تساعدني من فضلك؟ لا أجد جدول دروسي.','كريم يكتب إلى يوسف ليسأله عن دروس الغد.'),
      l('4',"What lessons do we have tomorrow? It's Tuesday tomorrow.",'ما دروسنا غدًا؟ غدًا يوم الثلاثاء.'),
      l('Yousif',"First, it's Science. Then, it's Arabic. After that, it's PE. And finally, it's English.",'أوّلًا العلوم، ثمّ العربية، وبعد ذلك الرياضة، وأخيرًا الإنجليزية.','هذا ترتيب الدروس في رسالة يوسف.'),
      l('Nadia',"First, it's Maths. Then, it's English. After that, it's PE. And finally, it's Arabic.",'أوّلًا الرياضيات، ثمّ الإنجليزية، وبعد ذلك الرياضة، وأخيرًا العربية.','هذا جدول آخر في حوار التمرين.'),
      l('rubber',"Whose rubber is this? It's Lina's.",'لِمَن هذه الممحاة؟ إنّها للينا.',"نضيف ’s إلى الاسم لبيان الملكية."),
      l('pencil case',"Whose pencil case is this? It's Yousif's.",'لِمَن هذه المقلمة؟ إنّها ليوسف.'),
      l('ruler',"Whose ruler is this? It's Lina's.",'لِمَن هذه المسطرة؟ إنّها للينا.'),
      l('trainers',"Whose trainers are these? They're Yousif's.",'لِمَن هذا الحذاء الرياضي؟ إنّه ليوسف.',"كلمة trainers جمع، لذا نسأل بـ are these ونجيب بـ They’re.")
    ],[
      q('في رسالة يوسف، ما الدرس الأول؟','What comes first?','Science',['Arabic','English'],'تبدأ الرسالة بدرس العلوم.','Yousif'),
      q('ما آخر درس في رسالة يوسف؟','What comes last?','English',['PE','Science'],'ابحث عن الكلمة التي جاءت بعد finally.'),
      match(['first|أوّلًا','then|ثمّ','after that|بعد ذلك','finally|أخيرًا']),
      q('اختر صاحب الأداة','Whose ruler is this?', "It's Lina's.",["It's Yousif's.","It's Karim's."],'المسطرة والممحاة للينا.','ruler'),
      gap('Whose trainers ___ these?','are',['is','am'],'trainers كلمة جمع.','trainers'),
      listen("Whose pencil case is this? It's Yousif's.",'يوسف',['لينا','نادية'],'ركّز على الاسم في آخر الجملة.'),
      sortWords('Whose rubber is this?','لِمَن هذه الممحاة؟','Whose|rubber|is|this?','rubber')
    ]),
  lesson('Check my understanding','أختبر فهمي',
    'games|ألعاب;play|يلعب;every day|كل يوم;hide|يختبئ;clever|ذكيّ;flower|زهرة;tree|شجرة;baby|طفل رضيع;lion|أسد;mouse|فأر;song|أغنية',
    [
      l('park','Playing in the playground, lots of games to play.','نلعب في الساحة، وهناك ألعاب كثيرة.','ردّد كلمات أنشودة ساحة اللعب مع موشي.'),
      l('friends','Playing in the playground, we do it every day.','نلعب في الساحة كل يوم.'),
      l('slide','Climbing up the ladder, going down the slide.','نصعد السلّم وننزل على الزلّاقة.'),
      l('tunnel','Crawling through the tunnel, a clever place to hide!','نزحف عبر النفق، إنّه مكان ذكيّ للاختباء!'),
      l('park','Playing in the playground, lots of games to play. Playing in the playground, we do it every day.','نلعب في الساحة، وألعابنا كثيرة. نلعب فيها كلّ يوم.','كرّر المقطع الأخير من الأنشودة.'),
      l('8','A lion is bigger than a mouse.','الأسد أكبر من الفأر.'),
      l('garden','A flower is shorter than a tree.','الزهرة أقصر من الشجرة.')
    ],[
      q('احزر اللعبة','I crawl through it on my knees.','Tunnel',['Swing','Slide'],'تزحف داخلها على ركبتيك.'),
      q('احزر اللعبة','I spin around and around on it.','Roundabout',['Ladder','Bars'],'تدور بك.'),
      q('احزر الأداة','I walk along them.','Bars',['Tunnel','Swing'],'تتكوّن من قضبان.'),
      bool('Do hold on to the swing with both hands.',true,'الإمساك بكلتا اليدين آمن.'),
      bool('Do spin too fast on the roundabout.',false,'الدوران السريع جدًّا خطر.'),
      bool('Do climb the ladder slowly.',true,'من الآمن الصعود بهدوء.'),
      match(['A lion is bigger|than a mouse.','A flower is shorter|than a tree.','Two is smaller|than five.'],'أكمل المقارنات'),
      gap('A baby is ___ than me.','younger',['older','longer'],'قارن عمرك بعمر رضيع.'),
      listen('A slide is longer than a ruler.','الزلّاقة أطول',['المسطرة أطول','الطول متساوٍ'],'أيّهما ذُكر أوّلًا؟')
    ]),
  lesson('P for Project','ملصق قواعد مدرستي',
    'poster|ملصق;rule|قاعدة;answer|يجيب;ask|يسأل;be late|يتأخّر;drop litter|يرمي النفايات;help|يساعد;push|يدفع;run|يركض;shout|يصرخ;walk|يمشي;wear|يرتدي;uniform|الزيّ المدرسي;pupils|تلاميذ',
    [
      l('poster','Make a poster about rules in your school.','اصنع ملصقًا عن قواعد مدرستك.','تعلّم القواعد، ثم اختر خمسًا منها لملصقك.'),
      ...schoolRules.slice(0,5).map(([e,a,pic])=>l(pic,e,a)),
      { ...l('poster','Choose five rules.','اختر خمس قواعد لتصنع ملصقك.'), project:true }
    ],[
      gap('Do not drop ___.','litter',['late','walk'],'ضع النفايات في السلّة.','bin'),
      q('أيّ نصيحة مناسبة للمدرسة؟','', 'Do help pupils.',['Do push pupils.','Do shout.'],'اختر ما يساعد زملاءك.'),
      match(['ask|يسأل','answer|يجيب','wear|يرتدي','shout|يصرخ']),
      listen('Do not be late.','لا تتأخّر.',['لا تدفع.','لا تصرخ.'],'انتبه للوقت.'),
      sortWords('Do wear your uniform.','ارتدِ زيّك المدرسي.','Do|wear|your|uniform.','uniform'),
      bool('It is good to push pupils.',false,'احترم زملاءك وحافظ على سلامتهم.'),
      sortWords('Do not run in the classroom.','لا تركض في الصفّ.','Do|not|run|in|the|classroom.','school')
    ])
];

