const hundreds=['one','two','three','four','five','six','seven','eight','nine'].map(n=>n+' hundred').concat('one thousand');
const byTen=['','ten','twenty','thirty','forty','fifty'];
const count=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen'];
function timeText(t){
 const h=Math.floor(t/60),m=t%60;
 return "It's "+count[h]+' '+(!m?"o'clock":m===5?'oh five':m<=15?count[m]:byTen[Math.floor(m/10)]+(m%10?'‑five':''))+'.';
}
const flags=['England','Iraq','America','Russia','Brazil','China'];
const l=(art,e,a,note='')=>({art,e,a,note});
const q=(prompt,e,correct,others,hint,art='')=>({prompt,e,correct,others,hint,art});
const listen=(e,correct,others,hint,art='')=>({...q('استمع واختر الإجابة',e,correct,others,hint,art),audio:true});
const sortWords=(e,a,words,art='')=>({prompt:'رتّب الكلمات لتكوين الجملة',e,a,words:words.split('|'),art,hint:'اضغط على الكلمة في الجملة لإعادتها، وابدأ بالكلمة ذات الحرف الكبير.'});
const bool=(e,answer,hint,art)=>q('هل الجملة صحيحة؟',e,answer?'Yes':'No',[answer?'No':'Yes'],hint,art);
const match=(items, prompt='صِل كل كلمة بمعناها')=>({pairs:items.map(t=>t.split('|')),prompt});
const gap=(e,correct,others,hint,art='')=>q('اختر الكلمة المناسبة',e,correct,others,hint,art);
const lesson=(en,ar,words,learn,quiz)=>({en,ar,words:words.split(';').map(x=>x.split('|')),learn,quiz});
const worldLessons=[
lesson('Around the world','حول العالم',
"England|إنجلترا;Iraq|العراق;America|أمريكا;Russia|روسيا;Brazil|البرازيل;China|الصين;country|بلد;flag|عَلَم;name|اسم;from|مِن;Where are you from?|من أين أنت؟",
[
l('1','Where are you from?','من أين أنت؟','استمع إلى السؤال، ثم تعرّف إلى أصدقاء موشي وبلدانهم.'),
l('flag:England',"Hello, my name is Sam. I'm from England.",'مرحبًا، اسمي سام. أنا من إنجلترا.','يظهر في الكتاب علم المملكة المتحدة التي تضمّ إنجلترا.'),
l('flag:Iraq',"Hello, I'm Adel. I'm from Iraq.",'مرحبًا، أنا عادل. أنا من العراق.'),
l('flag:America',"Hi, I'm Liz. I'm from America.",'أهلًا، أنا ليز. أنا من أمريكا.'),
l('flag:Russia',"My name is Anna. I'm from Russia.",'اسمي آنا. أنا من روسيا.'),
l('flag:Brazil',"We're Pedro and Alex. We're from Brazil.",'نحن بيدرو وأليكس. نحن من البرازيل.',"نقول I'm لشخص واحد، وWe're عندما نتحدّث عن أنفسنا معًا."),
l('flag:China',"My name is Amy. I'm from China.",'اسمي إيمي. أنا من الصين.','نكتب أول حرف من اسم الشخص أو البلد كبيرًا، مثل Amy وChina.')
],[
q('من أيّ بلد عادل؟','Where is Adel from?','Iraq',['England','China'],'عادل من العراق.','flag:Iraq'),
listen("I'm Liz. I'm from America.",'America',['Russia','Brazil'],'ركّز على اسم البلد الذي يأتي بعد from.'),
q('تذكّر بلد آنا','Where is Anna from?','Russia',['England','China'],'تبدأ روسيا بحرف R.','flag:Russia'),
match(['China|الصين','Brazil|البرازيل','England|إنجلترا']),
gap("Pedro and Alex say, “___ from Brazil.”","We're",["I'm","He's"],'بيدرو وأليكس يتكلّمان معًا.'),
q('أيّ جملة تبدأ فيها الأسماء بحروف كبيرة؟','', "I'm Sam. I'm from England.",["I'm sam. I'm from England.","I'm Sam. I'm from england."],'راجع أول حرف في Sam وEngland.'),
sortWords("I'm from Iraq.",'أنا من العراق.',"I'm|from|Iraq.",'flag:Iraq')
]),
lesson("I'm from Iraq.",'أنا من العراق',
"Baghdad|بغداد;London|لندن;capital|عاصمة;city|مدينة;live|أعيش;language|لغة;Arabic|العربية;Kurdish|الكردية;English|الإنجليزية;weather|الطقس;hot|حار;dry|جاف;mild|معتدل;wet|ممطر;speak|أتكلّم",
[
l('2',"I'm from Iraq. I live in Baghdad.",'أنا من العراق. أعيش في بغداد.','استخدم from مع البلد الذي تنتمي إليه، وin مع مكان سكنك.'),
l('flag:England',"I'm from England. I live in London.",'أنا من إنجلترا. أعيش في لندن.'),
l('2',"What's the capital of Iraq? It's Baghdad.",'ما عاصمة العراق؟ إنّها بغداد.'),
l('flag:Iraq','What language do you speak? I speak Arabic.','ما اللغة التي تتكلّمها؟ أتكلّم العربية.','يذكر الكتاب لغتين في العراق، العربية والكردية.'),
l('sun',"What's the weather like in Iraq? It's hot and dry.",'كيف يكون الطقس في العراق؟ حارّ وجاف.'),
l('rain','In England, people speak English. The weather is mild and wet.','في إنجلترا، يتكلّم الناس الإنجليزية. الطقس معتدل وممطر.')
],[
q('اختر الجواب المناسب',"What's the capital of Iraq?",'Baghdad',['London','Iraq'],'العاصمة مدينة، واسمها يبدأ بحرف B.','2'),
gap('Sam lives ___ London.','in',['from','on'],'نضع in قبل مكان السكن.'),
listen('Arabic and Kurdish','العربية والكردية',['العربية والإنجليزية','الإنجليزية والكردية'],'استمع مرّة أخرى إلى اسم اللغة الثانية.'),
match(['mild|معتدل','wet|ممطر','hot|حار','dry|جاف']),
q('أجب كما لو كنت عادلًا','What language do you speak?','I speak Arabic.',['I live in Baghdad.',"It's hot and dry."],'كلمة language تعني لغة.'),
q('كيف وصف الكتاب طقس إنجلترا؟',"What's the weather like in England?",'Mild and wet',['Hot and dry','Hot and wet'],'تذكّر المطر والطقس المعتدل.','rain'),
sortWords('I live in Baghdad.','أعيش في بغداد.','I|live|in|Baghdad.')
]),
lesson('Are they the same?','هل هما متشابهان؟',
"same|متشابه;different|مختلف;bigger|أكبر;smaller|أصغر;hotter|أشدّ حرارة;colder|أبرد;than|مِن (للمقارنة);summer|الصيف;winter|الشتاء;population|عدد السكّان;million|مليون;hundred|مئة;thousand|ألف;"+hundreds.map((n,i)=>n+'|'+(i+1)*100).join(';'),
[
l('3','Are they the same?','هل هما متشابهان؟','نستعمل than للمقارنة بين شيئين.'),
l('table3','England is smaller than Iraq.','إنجلترا أصغر من العراق.','اقرأ الأعداد من جدول الدرس الثالث في الكتاب.'),
l('table3','The summer in Iraq is hotter.','الصيف في العراق أشدّ حرارة.','قارن بين 43 و19 في سطر الصيف.'),
l('table3','London has a bigger population than Baghdad.','عدد سكّان لندن أكبر من عدد سكّان بغداد.','بحسب جدول الكتاب، 9.6 مليون أكبر من 7.7 مليون.'),
l('numbers','One hundred, two hundred, three hundred.','مئة، مئتان، ثلاثمئة.','اضغط على أي عدد لتسمعه، ثم ردّد المئات حتى الألف.'),
l('numbers','One thousand.','ألف.','عشر مئات تساوي ألفًا. نقول one thousand.')
],[
bool('England is smaller than Iraq.',true,'مساحة إنجلترا أصغر.','3'),
bool('The winter in England is hotter.',false,'قارن حرارة الشتاء في البلدين.','table3'),
bool('The population of Baghdad is bigger.',false,'قارن 7.7 مع 9.6 في الجدول.','table3'),
gap('Iraq is ___ than England in summer.','hotter',['smaller','colder'],'حرارة صيف العراق أعلى في الجدول.','table3'),
listen('Six hundred','600',['900','700'],'المئات تبدأ بكلمة six أي ستة.'),
match(['one hundred|100','three hundred|300','eight hundred|800','one thousand|1000'],'صِل كل عدد بطريقة كتابته'),
sortWords('Iraq is bigger than England.','العراق أكبر من إنجلترا.','Iraq|is|bigger|than|England.')
]),
lesson('A school day','يوم دراسي',
"Tuesday|الثلاثاء;Saturday|السبت;school|مدرسة;on foot|سيرًا على الأقدام;children|أطفال;Maths|الرياضيات;History|التاريخ;PE|التربية الرياضية;lunch|الغداء;sister|أخت;brother|أخ;mother|أم;shopping|التسوّق;by bus|بالحافلة;cars|سيّارات;shops|متاجر;weekend|عطلة نهاية الأسبوع;park|متنزّه;swing|أرجوحة;slide|زلّاقة;roundabout|لعبة دوّارة;café|مقهى;rice|أرز;chicken|دجاج",
[
l('4',"Today is Tuesday. I go to school at eight o'clock.",'اليوم الثلاثاء. أذهب إلى المدرسة في الثامنة.','استمع إلى عادل وهو يصف يومه الدراسي.'),
l('school','I go to school on foot. There are nine hundred children in my school.','أذهب إلى المدرسة مشيًا. في مدرستي 900 تلميذ.'),
l('4','On Tuesday, I have Arabic, PE, Maths and History.','يوم الثلاثاء عندي العربية والرياضة والرياضيات والتاريخ.'),
l('lunch','I have my lunch at home. I play with my baby sister and brother.','أتغدّى في البيت. ألعب مع أختي الصغيرة وأخي.'),
l('bus',"On Saturday, I go shopping with my mother at ten o'clock. We go by bus.",'يوم السبت أذهب مع أمّي للتسوّق في العاشرة. نذهب بالحافلة.','والآن تحكي ليز عن عطلة نهاية الأسبوع.'),
l('park',"There are lots of cars and shops. I play with my friends in the park.",'هناك سيّارات ومتاجر كثيرة. ألعب مع أصدقائي في المتنزّه.'),
l('park',"There's a swing, a slide and a roundabout.",'توجد أرجوحة وزلّاقة ولعبة دوّارة.'),
l('lunch',"We have lunch in a café. I like rice and chicken. I go home at three o'clock.",'نتغدّى في مقهى. أحبّ الأرز والدجاج. أعود للبيت في الثالثة.')
],[
gap('Adel goes to school at ___.',"8 o'clock",["3 o'clock","10 o'clock"],'يبدأ عادل يومه الدراسي في الثامنة.','clock:480'),
q('كيف يذهب عادل للمدرسة؟','How does Adel go to school?','On foot',['By bus','By car'],'يذهب مشيًا إلى المدرسة.'),
listen('Nine hundred children','900',['90','400'],'nine تعني تسعة وhundred مئة.'),
gap('On Tuesday, I have Arabic, PE, ___ and History.','Maths',['lunch','cars'],'المادة التي نتعلّم فيها الجمع والطرح.','4'),
match(['mother|أم','sister|أخت','lunch|غداء','park|متنزّه']),
gap('Liz goes shopping by ___.','bus',['foot','park'],'تذهب ليز مع أمّها بالحافلة.'),
q('ماذا يوجد في المتنزّه؟','What is in the park?','A slide',['A café and rice','A bus'],'تتزحلق ليز على هذه اللعبة.','park'),
sortWords("I go home at three o'clock.",'أعود إلى البيت في الساعة الثالثة.',"I|go|home|at|three|o'clock.",'clock:180')
]),
lesson('More time','كم الساعة؟',
"time|الوقت;clock|ساعة;hour|ساعة من الزمن;minutes|دقائق;homework|واجب بيتي;help|يساعد;three thirty|الثالثة والنصف;What’s the time?|كم الساعة؟;Can you help me?|هل يمكنك مساعدتي؟;Yes, I’ll try.|نعم، سأحاول.",
[
l('5',"Can you help me? Yes, I'll try.",'هل يمكنك مساعدتي؟ نعم، سأحاول.','لينا وكريم يحلّان الواجب. ساعدهما في قراءة الساعة.'),
l('clock:180',"What's the time? It's three o'clock.",'كم الساعة؟ الساعة الثالثة تمامًا.','العقرب القصير يشير إلى 3، والطويل إلى 12.'),
l('clock:210',"It's three thirty.",'الساعة الثالثة والنصف.','وصل العقرب الطويل إلى 6، أي مرّت 30 دقيقة.'),
l('clock:215','Five, ten, fifteen, twenty, twenty-five, thirty, thirty-five, forty, forty-five, fifty, fifty-five, sixty.','عدّ الدقائق خمسًا خمسًا حتى الستين.','كلّ رقم يمرّ به العقرب الطويل يساوي خمس دقائق.'),
l('interactive','What’s the time?','كم الساعة الآن؟','غيّر الساعات والدقائق، ثم اضغط على مكبّر الصوت لتسمع الوقت.')
],[
q('انظر إلى الساعة',"What's the time?","3 o'clock",['3:30','6:15'],'عندما يشير العقرب الطويل إلى 12 نقول o’clock.','clock:180'),
q('كم دقيقة مرّت بعد الثالثة؟','','30',['6','15'],'عدّ 5 دقائق ست مرّات.','clock:210'),
{setTime:210,prompt:'اضبط الساعة على الوقت المطلوب',e:"It's three thirty.",hint:'اجعل الساعات 3 والدقائق 30.'},
listen("It's eight o'clock.",'8:00',['8:30','3:00'],'كلمة eight تعني ثمانية.'),
{setTime:495,prompt:'اضبط الساعة على الوقت المطلوب',e:"It's eight fifteen.",hint:'العقرب القصير بعد 8 بقليل، والطويل عند 3.'},
match(['5|five','15|fifteen','30|thirty','60|sixty'],'صِل الدقائق بالكلمات'),
q('اختر الردّ المناسب','Can you help me?', "Yes, I'll try.",["It's three.",'On foot.'],'كريم يوافق على محاولة المساعدة.')
]),
lesson('Geography – my country','جغرافية بلدي',
"mountain|جبل;desert|صحراء;river|نهر;village|قرية;field|حقل;city|مدينة;high|عالٍ;big|كبير;green|أخضر;long|طويل;small|صغير;Tigris|دجلة;Euphrates|الفرات;date palms|نخيل التمر;farming|الزراعة;famous|مشهور",
[
l('6','Iraq is a big country.','العراق بلد كبير.','اكتشف الكلمة والصفة التي تناسبها.'),
l('mountain','It has high mountains and a dry desert.','فيه جبال عالية وصحراء جافّة.'),
l('river','The Tigris and the Euphrates are two famous rivers.','دجلة والفرات نهران مشهوران.'),
l('village','Iraq has big cities and small villages.','في العراق مدن كبيرة وقرى صغيرة.'),
l('6','It has green fields for farming. Iraq is famous for its date palms.','فيه حقول خضراء للزراعة. يشتهر العراق بنخيل التمر.')
],[
match(['mountain|جبل','river|نهر','field|حقل','desert|صحراء']),
q('اختر الكلمة المناسبة للصورة','','river',['mountain','desert'],'يجري فيه الماء.','river'),
listen('A small village','قرية صغيرة',['مدينة كبيرة','جبل عالٍ'],'كلمة small تعني صغير.'),
match(['long|river','high|mountain','green|field'],'صِل الصفة بالاسم كما في الكتاب'),
match(['big|city','dry|desert','small|village'],'صِل الصفة بالاسم كما في الكتاب'),
q('ما اسما النهرين؟','Which two rivers are in Iraq?','The Tigris and the Euphrates',['Baghdad and London','Brazil and China'],'ابحث عن دجلة والفرات.'),
sortWords('Iraq is famous for its date palms.','يشتهر العراق بنخيل التمر.','Iraq|is|famous|for|its|date palms.','6')
]),
lesson('Check my understanding','أختبر فهمي',
"pupils|تلاميذ;week|أسبوع;days|أيام;hours|ساعات;sleep|أنام;number|عدد;the United States|الولايات المتحدة;cold|بارد;seventy|سبعون;four hundred|أربعمئة",
[
l('7',"What's the capital of England? It's London.",'ما عاصمة إنجلترا؟ إنّها لندن.','تذكّر الأسئلة والأجوبة قبل اختبار الوحدة.'),
l('bus','How do you go to school? I go by bus.','كيف تذهب إلى المدرسة؟ أذهب بالحافلة.'),
l('school','How many pupils are in your school? There are four hundred pupils.','كم تلميذًا في مدرستك؟ يوجد 400 تلميذ.','هذا جواب المراجعة في صفحة 34.'),
l('table7','Iraq is hotter than the United States in the summer.','العراق أشدّ حرارة من الولايات المتحدة في الصيف.','استعمل جدول المراجعة من الكتاب في هذه المقارنة.'),
l('numbers',"What's the number? It's three hundred.",'ما العدد؟ إنّه ثلاثمئة.','تمرّن على الأعداد ثم جرّب عجلة الأرقام في ألعابي.')
],[
q('اختر الإجابة المناسبة',"What's the capital of England?","It's London.",["It's Baghdad.",'English.'],'اسم المدينة يبدأ بحرف L.'),
q('ماذا تقول عن لغتك؟','What language do you speak?','English.',['England.','London.'],'اختر اللغة، وانتبه للفرق بين England وEnglish.'),
q('أجب عن سؤال الطقس',"What's the weather like?","It's cold and wet.",['I go by bus.','I live in Brazil.'],'ابحث عن كلمتين تصفان الطقس.'),
q('أجب عن سؤال السكن','Where do you live?','I live in Brazil.',['I go by bus.','English.'],'يسأل where عن المكان.'),
listen('There are four hundred pupils.','400',['800','1000'],'أربع مئات.'),
q('اختر العدد','It is smaller than 900 and bigger than 600.','800',['400','1000'],'اختر عددًا بين 600 و900.'),
q('احسب واختر','10 × 100 = ?','1000',['100','70'],'عشر مئات تساوي ألفًا.'),
match(['days in a week|7','hours I sleep|8','between 60 and 100|70'],'صِل كل عبارة بعددها كما في الكتاب'),
bool('Iraq is hotter than the United States in winter.',true,'قارن بين 24 و11 في جدول المراجعة.','table7'),
sortWords('I go to school by bus.','أذهب إلى المدرسة بالحافلة.','I|go|to|school|by|bus.','bus')
]),
lesson('The lion and the mouse','الأسد والفأر',
"lion|أسد;mouse|فأر;head|رأس;caught|أمسك;smaller|أصغر;let go|يتركه يذهب;laughed|ضحك;walk|نزهة;net|شبكة;roared|زأر;heard|سمع;chewing|القضم;free|حرّ;friend|صديق;thank you|شكرًا لك",
[
l('lion','Once, there was a big lion.','كان يا ما كان، كان هناك أسد كبير.'),
l('meet',"One day, a small mouse ran over the lion's head.",'ذات يوم، ركض فأر صغير فوق رأس الأسد.'),
l('meet','The lion caught the mouse. “You’re smaller than me and I’m going to eat you!”','أمسك الأسد بالفأر وقال «أنت أصغر منّي وسآكلك!»'),
l('mouse','“Let me go,” said the mouse. “I may help you one day.”','قال الفأر «اتركني أذهب، فقد أساعدك يومًا ما».'),
l('8','The lion laughed. He was happy, so he let the mouse go.','ضحك الأسد. كان سعيدًا فترك الفأر يذهب.'),
l('net','Later that day, the lion went for a walk. He was caught in a net.','لاحقًا، ذهب الأسد في نزهة، فعلق في شبكة.'),
l('rescue','The lion roared. The mouse heard the lion and ran to help him.','زأر الأسد. سمعه الفأر وركض لمساعدته.'),
l('rescue','“I will show you,” said the mouse. He started chewing the net.','قال الفأر «سأريك»، وبدأ يقضم الشبكة.'),
l('8','At last, the lion was free! “Thank you,” said the lion.','أخيرًا تحرّر الأسد! قال الأسد «شكرًا لك».','حتى الصغير يستطيع مساعدة الكبير.')
],[
q('من ركض فوق رأس الأسد؟',"Who ran over the lion’s head?",'The mouse',['The lion','A cat'],'هو أصغر شخصيّة في القصة.'),
bool('The lion let the mouse go.',true,'كان الأسد سعيدًا عندما ترك الفأر يذهب.','8'),
listen('The lion was caught in a net.','شبكة',['نهر','قرية'],'الكلمة الأخيرة هي net.'),
q('كيف ساعد الفأر الأسد؟','How did the mouse help?','He chewed the net.',['He ran away.','He went to sleep.'],'استعمل الفأر أسنانه.','rescue'),
match(['lion|أسد','mouse|فأر','free|حرّ','net|شبكة']),
sortWords('The lion was free.','تحرّر الأسد.','The|lion|was|free.','8'),
q('ماذا قال الأسد في النهاية؟','What did the lion say?','Thank you!',['Let me go!','Where are you from?'],'أراد الأسد أن يشكر صديقه.')
])
];

