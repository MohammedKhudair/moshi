// The same cue drives the captions, animation, audio, practice cards and memory hints.
const friendsTale=(()=>{
 const rows=[
  ['morning','narrator','One morning, a little seed landed in the school playground.','ذات صباح، هبطت بذرة صغيرة في ساحة المدرسة.','ابحث عن البذرة الصغيرة التي حملها الهواء.'],
  ['mystery','narrator','What did it need to grow?','ماذا كانت تحتاج لتنمو؟','تذكّر ما تحتاج إليه النباتات.'],
  ['hello','moshi',"Hello, my friends! I'm Moshi.",'مرحبًا يا أصدقائي! أنا موشي.','نستخدم Hello للتحيّة، وI’m لنعرّف بأنفسنا.'],
  ['seed','moshi','Look! A tiny seed!','انظروا! بذرة صغيرة جدًّا!','تدلّ tiny على صغر الحجم.'],
  ['help','moshi',"Let's help it grow!",'هيّا نساعدها على النموّ!','نستخدم Let’s لندعو أصدقاءنا إلى عمل شيء معًا.'],
  ['branch','weave','But the seed was stuck in a tree!','لكنّ البذرة علقت في شجرة!','أين علقت البذرة؟ انظر إلى الغصن.'],
  ['tall','yousif',"Hello, I'm Yousif. I'm nine, and I'm tall.",'مرحبًا، أنا يوسف. عمري تسع سنوات وأنا طويل القامة.','يصف يوسف نفسه بالطول.'],
  ['sister','yousif','I live with my mum, my dad, and my sister, Lina.','أعيش مع أمّي وأبي وأختي لينا.','عمّن يتحدّث يوسف بعد أمّه وأبيه؟'],
  ['sun','yousif','I can reach the sunny spot!','أستطيع الوصول إلى المكان المشمس!','اتبع الضوء إلى البقعة المشمسة.'],
  ['rescue','weave','Yousif reached up. Down came the seed!','مدّ يوسف يده عاليًا، فسقطت البذرة!','أشار يوسف إلى الأعلى، ثمّ نزلت البذرة.'],
  ['karim','karim',"Hi, I'm Karim. I'm nine.",'أهلًا، أنا كريم. عمري تسع سنوات.','كريم ويوسف في العمر نفسه.'],
  ['grade','karim',"I'm in Grade Four.",'أنا في الصفّ الرابع.','انظر إلى الرقم الذي يظهر فوق كريم.'],
  ['best','karim','Yousif is my best friend.','يوسف صديقي المفضّل.','ابدأ الجملة باسم صديق كريم ثمّ ضع is.'],
  ['taller','karim',"He's taller than me, but I'm bigger.",'هو أطول منّي، لكنّني أكبر منه حجمًا.','يقارن كريم طوله بطول يوسف.'],
  ['brown','karim','I have very short brown hair.','شعري بنّي قصير جدًّا.','تصف short الطول، وbrown اللون.'],
  ['sport','karim','My favourite sport is running.','رياضتي المفضّلة هي الركض.','راقب حركة كريم وهو يجلب الماء.'],
  ['water','karim',"I'll run for water!",'سأركض لأجلب الماء!','run تعني أركض، وrunning تعني الركض هنا.'],
  ['return','weave','Karim came running with water.','عاد كريم يركض حاملًا الماء.','كيف أفادت رياضة كريم المفضّلة النبتة؟'],
  ['nadia','nadia','My name is Nadia.','اسمي نادية.','طريقة ثانية للتعريف بالنفس.'],
  ['older','nadia',"I'm nine, so I'm older than Lina.",'عمري تسع سنوات، لذا أنا أكبر من لينا سنًّا.','نادية أكبر من لينا بسنة واحدة.'],
  ['short','nadia',"She's my best friend. I have short hair.",'هي صديقتي المفضّلة. شعري قصير.','تتحدّث نادية عن صديقتها لينا.'],
  ['leaves','nadia','Look! The seed has two little leaves!','انظروا! نبتت للبذرة ورقتان صغيرتان!','عُدّ الورقتين الخضراوين على النبتة.'],
  ['wind','narrator','A gust of wind bent the little plant.','هبّت الرياح، فانحنت النبتة الصغيرة.','ماذا يمكن أن يسند النبتة؟'],
  ['hold','weave','Nadia held the little plant. Who could help her?','أمسكت نادية بالنبتة الصغيرة. من يستطيع مساعدتها؟','لدى صديقة نادية شيء أحمر.'],
  ['lina','lina',"Hello, I'm Lina. I'm eight.",'مرحبًا، أنا لينا. عمري ثماني سنوات.','تذكّر أنّ عمر لينا ثماني سنوات.'],
  ['three','lina',"I'm in Grade Three.",'أنا في الصفّ الثالث.','لينا في الصفّ الثالث وكريم في الرابع.'],
  ['long','lina','I have long hair.','شعري طويل.','قارن شعر لينا بشعر نادية.'],
  ['english','lina','My favourite lesson is English.','درسي المفضّل هو الإنجليزية.','نستخدم favourite للشيء الذي نحبّه أكثر.'],
  ['red','lina','My favourite colour is red.','لوني المفضّل هو الأحمر.','تذكّر لون شريط الفتاة ذات الشعر الطويل.'],
  ['ribbon','lina',"Here's my red ribbon!",'ها هو شريطي الأحمر!','لاحظ كيف يربط الشريط النبتة بالعصا.'],
  ['safe','weave','Lina tied her ribbon. The plant stood tall!','ربطت لينا شريطها، فانتصبت النبتة من جديد!','انظر كيف صار الشريط الأحمر دعامة للنبتة.'],
  ['classroom','narrator','In the classroom, the friends made a sign.','صنع الأصدقاء لافتة في الصفّ.','الصفّ هو المكان الذي نتعلّم فيه داخل المدرسة.'],
  ['school','guide','Welcome to our school!','أهلًا بكم في مدرستنا!','تضمّ المدرسة الصفوف وساحة اللعب.'],
  ['rules','guide','Our playground is great! Let’s write the playground rules.','ساحتنا رائعة! لنكتب قواعد اللعب.','في الساحة نلعب ونعتني بالحديقة معًا.'],
  ['flower','narrator','The flower opened. Inside were four new seeds!','تفتّحت الزهرة. وفي داخلها أربع بذور جديدة!','عدّ البذور. لكلّ صديق بذرة.'],
  ['together','guide','Sunshine, water, and four good friends!','ضوء الشمس والماء وأربعة أصدقاء طيّبين!','ساعد كلّ صديق بطريقته.'],
  ['gift','weave','A seed for each child. And for Moshi? Four new friends!','بذرة لكلّ طفل. وعلى ماذا حصل موشي؟ أربعة أصدقاء جدد!','تذكّر كيف ساعد كلّ صديق البذرة.'],
 ];
 const glossary={
  was:'كانت',stuck:'عالقة',tree:'شجرة',reached:'مدّ يده',up:'إلى الأعلى',down:'إلى الأسفل',came:'جاء',held:'أمسكت',who:'مَن',could:'يستطيع',her:'لها',tied:'ربطت',stood:'وقفت',each:'كلّ',child:'طفل',
  one:'ذات',morning:'صباح',a:'أداة تنكير',little:'صغيرة',seed:'بذرة',landed:'هبطت',in:'في',the:'الـ',school:'مدرسة',playground:'ساحة اللعب',what:'ماذا',did:'للسؤال عن الماضي',it:'هي، أي البذرة',need:'تحتاج',to:'لِـ',grow:'تنمو',hello:'مرحبًا',my:'لي، مثل «صديقي»',friends:'أصدقاء',"i'm":'أنا',moshi:'موشي',look:'انظروا',tiny:'صغيرة جدًّا',"let's":'هيّا بنا',help:'نساعد',yousif:'يوسف',nine:'تسعة',and:'و',tall:'طويل القامة',i:'أنا',live:'أعيش',with:'مع',mum:'أمّ',dad:'أب',sister:'أخت',lina:'لينا',can:'أستطيع',reach:'أصل إلى',sunny:'مشمِس',spot:'مكان',hi:'أهلًا',karim:'كريم',grade:'صفّ دراسي',four:'أربعة',is:'فعل «يكون»',best:'أفضل',friend:'صديق',"he's":'هو',taller:'أطول',than:'مِن',me:'أنا، هنا «منّي»',but:'لكن',bigger:'أكبر حجمًا',have:'لديّ',very:'جدًّا',short:'قصير',brown:'بنّي',hair:'شعر',favourite:'مفضّل',sport:'رياضة',running:'الركض',"i'll":'سوف',run:'أركض',for:'لأجل',water:'ماء',name:'اسم',nadia:'نادية',so:'لذلك',older:'أكبر سنًّا',"she's":'هي',has:'لديها',two:'اثنان',leaves:'أوراق النبات',gust:'هبّة',of:'مِن',wind:'ريح',bent:'أمالت',plant:'نبتة',eight:'ثمانية',three:'ثلاثة',long:'طويل',lesson:'درس',english:'الإنجليزية',colour:'لون',red:'أحمر',"here's":'ها هو',ribbon:'شريط',classroom:'غرفة الصفّ',made:'صنعوا',sign:'لافتة',welcome:'أهلًا',our:'لنا، مثل «مدرستنا»',great:'رائعة',write:'نكتب',rules:'قواعد',flower:'زهرة',opened:'تفتّحت',inside:'في الداخل',were:'كان هناك',new:'جديدة',seeds:'بذور',sunshine:'ضوء الشمس',good:'طيّبون'
 };
 const key=w=>w.toLowerCase().replace(/’/g,"'").replace(/[^a-z']/g,'');
 const cards=[
  ['red','red','r e d','صوت e قصير في red.'],
  ['run','water','r u n','حرف u في وسط الكلمة له صوت قصير.'],
  ['mum','sister','m u m','نسمع صوت m في البداية والنهاية.'],
  ['dad','sister','d a d','يبدأ نطق dad وينتهي بالصوت نفسه.'],
  ['tall','tall','t all','نسمع صوت ل واحدًا رغم وجود حرفي l.'],
  ['nine','older','n i_e n','حرف e الأخير صامت. نسمع اسم i في الوسط.'],
  ['seed','seed','s ee d','الحرفان ee يعطيان معًا صوتًا واحدًا طويلًا.'],
  ['best','best','b e s t','جرّب ضمّ صوتَي s وt في آخر الكلمة.'],
  ['friend','best'],['best friend','best'],['school','school'],['classroom','classroom'],['playground','rules'],['grade','grade'],['hair','long'],['brown','brown'],['favourite','sport'],['running','sport'],['colour','red'],['sister','sister'],['eight','lina'],['water','water'],['short','short'],['long','long']
 ];
 glossary['best friend']='الصديق المفضّل';
 const wordMeaning=(k,cue)=>k==='her'&&cue==='hold'?'إيّاها':k==='her'?'خاصّتها':k==='a'&&cue==='gift'?'واحدة':glossary[k];
 const id=k=>rows.findIndex(r=>r[0]===k);
 const deck=cards.map(([w,k,s='',hint])=>[w,glossary[w],id(k),s,hint||rows[id(k)][4]]);
 const games=[
  ['seed',['water','seed','ribbon'],'ما الذي زرعه الأصدقاء؟'],
  ['running',['running','classroom','water'],'ابحث عن كريم وهو يركض.'],
  ['red',['brown','water','red'],'تذكّر لون شريط لينا.'],
  ['school',['school','playground','classroom'],'ابحث عن مبنى المدرسة.'],
  ['classroom',['playground','classroom','school'],'أين توجد السبّورة؟'],
  ['playground',['classroom','school','playground'],'أين نلعب في الاستراحة؟'],
  ['long',['long','short','running'],'مَن لها شعرٌ طويل؟'],
  ['nine',['eight','nine','four'],'تذكّر عمر نادية.'],
  ['sister',['karim','nadia','lina'],'مَن أخت يوسف؟','lina']
 ];
 return {rows,glossary,wordMeaning,key,deck,games,id,starts:[0,id('karim'),id('wind')],memory:['older','red','grade','sister','sport','rules','best'].map(id)};
})();
