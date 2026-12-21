// Unit 3 • pupil's book, pp. 38–53
const openDay=(()=>{
 const months='January February March April May June July August September October November December'.split(' ');
 const drinks='coffee|lemonade|water|tea|orange juice|cola|mango juice|milk'.split('|');
 const foods='watermelon sweets cookies sandwiches cakes pizza'.split(' ');
 const clothes='T-shirt trainers trousers hat scarf coat jumper skirt dress'.split(' ');
 const topics=[
  ['Open Day','parents','stall','drinks','races','games','cakes',...months],
  [...drinks,'please','want','delicious'],
  [...foods,'food','buy','each','money'],
  [...clothes.slice(0,3),'team','egg','spoon','race','running','pink','brown','yellow'],
  [...clothes.slice(3,6),'sky','moon','chair','ice cream','email','winner'],
  ['first','second','third','fourth','rosette','Sunday','Monday','Tuesday','Wednesday','English','Maths','Science'],
  ['year','month','letter','alphabet','biscuits',...clothes.slice(6),'money','food','drinks','cakes'],
  ['invitation','name','when','time','visitors','design','family','friends','school','Open Day','races','games']
 ];
 const ar=[
 'اليوم المفتوح|الوالدان|كشك|مشروبات|سباقات|ألعاب|كعكات|كانون الثاني|شباط|آذار|نيسان|أيار|حزيران|تموز|آب|أيلول|تشرين الأول|تشرين الثاني|كانون الأول',
 'قهوة|ليموناضة|ماء|شاي|عصير البرتقال|كولا|عصير المانجو|حليب|من فضلك|أريد|لذيذ',
 'بطيخ|حلوى|بسكويت|شطائر|كعكات|بيتزا|طعام|أشتري|لكلّ واحد|نقود',
 'قميص قصير الأكمام|حذاء رياضي|بنطلون|فريق|بيضة|ملعقة|سباق|ركض|وردي|بنّي|أصفر',
 'قبّعة|وشاح|معطف|سماء|قمر|كرسي|مثلّجات|بريد إلكتروني|فائز',
 'الأول|الثاني|الثالث|الرابع|شارة فوز|الأحد|الاثنين|الثلاثاء|الأربعاء|الإنجليزية|الرياضيات|العلوم',
 'سنة|شهر|حرف|الحروف الأبجدية|بسكويت|كنزة|تنّورة|فستان|نقود|طعام|مشروبات|كعكات',
 'دعوة|اسم|متى|وقت|زوّار|أصمّم|عائلة|أصدقاء|مدرسة|اليوم المفتوح|سباقات|ألعاب'
 ].map(s=>s.split('|'));
 const meanings=Object.fromEntries(topics.flatMap((ws,i)=>ws.map((w,j)=>[w,ar[i][j]])));
 const pic=w=>'fair/'+w.toLowerCase().replaceAll(' ','-');
 const cover=i=>'fair/lesson'+i;
 const vocab=i=>topics[i].map(w=>w+'|'+meanings[w]).join(';');
 const card=(w,e,a,note)=>l(typeof w==='number'?cover(w):pic(w),e,a,note);
 const arrange=c=>sortWords(c.e,c.a,c.e.split(' ').join('|'),c.art);
 const connect=(...words)=>match(words.map(w=>w+'|'+meanings[w]));
 const hear=(w,...others)=>listen(w,meanings[w],others.map(t=>meanings[t]),'استمع مجدّدًا إلى بداية الكلمة.');
 const identify=(w,...others)=>q('ما اسم ما تراه؟','',w,others,'تبدأ الكلمة بالحرف '+w[0].toUpperCase()+'.',pic(w));
 const ask=(ar,e,c,x,y,hint,art='')=>({...q(ar,e,c,[x,y],hint,art),translation:ar});
 const prices=['two hundred and fifty dinars','five hundred dinars','one thousand dinars'];
 const price=(i)=>[0,0,1,2,0,2][i];
 Object.assign(answerAr,meanings,{Lina:'لينا',Salwa:'سلوى',Yousif:'يوسف',Nadia:'نادية',Rana:'رنا',Tariq:'طارق',Karim:'كريم',Suzan:'سوزان',Khalid:'خالد','two thirty':'الثانية والنصف',[prices[0]]:'٢٥٠ دينارًا',[prices[1]]:'٥٠٠ دينار',[prices[2]]:'١٠٠٠ دينار'});
 const day=[
 card(1,'Welcome to our Open Day!','أهلًا بكم في يومنا المفتوح!','تروي لينا ما يحدث في مدرستها.'),
 card('May','In May, we have our school Open Day.','في أيار نقيم اليوم المفتوح في مدرستنا.'),
 card('parents','Lots of people come to our school.','يأتي الكثير من الناس إلى مدرستنا.'),
 card('family','My mum and dad are coming and my little sister, Salwa.','ستأتي أمّي وأبي وأختي الصغيرة سلوى.'),
 card('cakes','My class has a stall, and we are selling cakes.','لصفّي كشك نبيع فيه الكعك.'),
 card(2,"Karim's class has a stall, and they're selling drinks for the children and the parents.",'لصفّ كريم كشك يبيعون فيه المشروبات للأطفال والأهالي.'),
 card('races','There are lots of races and games for everyone.','هناك سباقات وألعاب كثيرة للجميع.'),
 card('games',"It's very exciting!",'إنّه ممتع جدًّا!'),
 ...[0,3,6,9].map(i=>card('months'+i,months.slice(i,i+3).join(', ')+'.',ar[0].slice(i+7,i+10).join('، ')+'.','ردّد أسماء الشهور بالترتيب.'))
 ];
 const shop=[
 card(2,'Karim and Nadia can choose five drinks.','يمكن لكريم ونادية اختيار خمسة مشروبات.','اختر خمسة مشروبات لكشك الصف الرابع. اضغط مرّة ثانية لإلغاء الاختيار.'),
 ...drinks.map(w=>card(w,w,meanings[w])),
 card(2,'What do you want?','ماذا تريد؟'),
 card('tea','A cup of tea and some milk, please.','فنجان شاي وبعض الحليب، من فضلك.'),
 card('milk','Can I have milk?','هل يمكنني الحصول على حليب؟'),
 card('cola','I want a cola.','أريد مشروب كولا.'),
 card(2,'Can I help you?','هل أستطيع مساعدتك؟'),
 card('orange juice','Can I have an orange juice, please?','هل يمكنني الحصول على عصير برتقال، من فضلك؟'),
 card('lemonade','I want a lemonade.','أريد ليموناضة.'),
 card('mango juice','Can I have a mango juice, please?','هل يمكنني الحصول على عصير مانجو، من فضلك؟','نضيف please ليكون الطلب مهذّبًا.')
 ];
 shop[0].chooseDrinks=true;
 const food=[
 card(3,"Class three's stall is selling food.",'يبيع كشك الصف الثالث الطعام.'),
 ...foods.map((w,i)=>card(w,w,meanings[w],'السعر بالدينار العراقي • '+[250,500,1000][price(i)])),
 card('cakes','How much are the cakes?','كم سعر الكعكات؟'),
 card('cakes',"They're two hundred and fifty dinars each.",'سعر الواحدة ٢٥٠ دينارًا.'),
 card('watermelon','Nadia buys watermelon.','تشتري نادية البطيخ.'),
 card('sandwiches','Tariq buys a sandwich.','يشتري طارق شطيرة.'),
 card('cakes','Rana buys three cakes.','تشتري رنا ثلاث كعكات.'),
 card('cookies','Khalid buys cookies.','يشتري خالد البسكويت.')
 ];
 const sports=[
 card(4,"Hello everyone! It's two thirty now.",'مرحبًا بالجميع! الساعة الآن الثانية والنصف.'),
 card('race',"It's time for the races soon.",'سيحين موعد السباقات قريبًا.'),
 card('kit','Please put on your sports trousers, your T-shirts and your trainers.','ارتدوا بناطيل الرياضة والقمصان والأحذية الرياضية من فضلكم.'),
 card('team','Class three is the Yellow Team and Class four is the Brown Team.','الصف الثالث هو الفريق الأصفر والرابع هو الفريق البنّي.'),
 card('running','The first race is running.','السباق الأول هو الركض.'),
 card('spoon','The second race is the egg and spoon race. Good luck!','السباق الثاني سباق البيضة والملعقة. بالتوفيق!'),
 ...['Yousif','Lina'].flatMap((name,i)=>clothes.slice(0,3).map((w,j)=>card((i?'l':'y')+j,(j?'These are ':'This is ')+name+"'s "+w+'. '+(j?"They're ":"It's ")+name+"'s.",(j===0?'هذا قميص ':j===1?'هذا حذاء ': 'هذا بنطلون ')+(i?'لينا':'يوسف')+'.',j?'نستخدم These are مع الجمع.':'نستخدم This is مع المفرد.'))),
 card('y0','Whose is this?',"لِمَن هذا؟","نضيف ’s إلى الاسم لبيان الملكية.")
 ];
 const odd=[
 card(5,"What's wrong?",'ما الخطأ في الصورة؟','ابحث عن الأشياء الغريبة في السباق.'),
 ...['Rana is wearing a hat, a scarf and a coat.','Lina is eating an ice cream.','Nadia is on a chair.','The teacher is holding a cat.','The moon is in the sky.',"Lina's trainers are too big."].map((s,i)=>card('odd'+i,s,['ترتدي رنا قبعة ووشاحًا ومعطفًا.','تأكل لينا المثلّجات.','نادية على كرسي.','يحمل المعلّم قطّة.','القمر في السماء.','حذاء لينا الرياضي كبير جدًّا.'][i])),
 card('email','Hi Suzan. Today was our school Open Day!','مرحبًا سوزان. اليوم كان يوم مدرستنا المفتوح!','رسالة لينا إلى سوزان'),
 card('spoon','I ran in the egg and spoon race. I was first!','شاركت في سباق البيضة والملعقة وفزت بالمركز الأول!'),
 card('winner','My brother, Yousif, was the winner in the running race.','كان أخي يوسف الفائز في سباق الركض.'),
 card(3,'My class had a stall with cakes, cookies and lots of nice things to eat. It was fun!','كان لصفّي كشك فيه كعك وبسكويت وأطعمة شهيّة كثيرة. كان ذلك ممتعًا!'),
 card('cookies','Hi Lina. What cakes did you make? I am good at making cookies.','مرحبًا لينا. ما الكعكات التي صنعتِها؟ أنا أجيد صنع البسكويت.','ردّ سوزان'),
 card('June','Can you come to my school Open Day in June?','هل يمكنك القدوم إلى اليوم المفتوح في مدرستي في حزيران؟'),
 card('games',"There's a skipping race and a hopping race!",'هناك سباق نطّ الحبل وسباق القفز على قدم واحدة!'),
 card('team',"I'm in the blue team. What colour is your team?",'أنا في الفريق الأزرق. ما لون فريقك؟')
 ];
 const results=[
 ...topics[5].slice(5,9).map((d,i)=>card(d,d+' is the '+topics[5][i]+' day in May.',ar[5][i+5]+' هو اليوم '+ar[5][i]+' من أيار.','حسب تقويم الكتاب • '+['1st','2nd','3rd','4th'][i])),
 card(6,'Who was first?','مَن كان الأول؟'),
 card('first','Lina was first in the race.','كانت لينا الأولى في السباق.'),
 card('second','Tariq was second.','كان طارق الثاني.'),
 card('third','Rana was third.','كانت رنا الثالثة.'),
 card('rosette','They all got a rosette.','حصل كلّ منهم على شارة فوز.'),
 card('scores','Nadia was first in English.','كانت نادية الأولى في الإنجليزية.'),
 card('scores','Yousif was second.','كان يوسف الثاني.')
 ];
 const review=[
 card('year','A year has twelve months.','في السنة اثنا عشر شهرًا.'),
 card('January','January is the first month of the year.','كانون الثاني أول شهر من السنة.'),
 card('letter','C is the third letter in the alphabet.','الحرف C هو الثالث في الأبجدية.'),
 card('April','April is the fourth month of the year.','نيسان هو الشهر الرابع من السنة.'),
 card('second',"Hana is two years old. It's her second birthday.",'عمر هناء سنتان. إنّه عيد ميلادها الثاني.'),
 card('winner','She won the race. She was first.','فازت بالسباق. كانت الأولى.'),
 card('school',"We're in the fourth grade at school.",'نحن في الصف الرابع في المدرسة.'),
 card('alphabet','B is the second letter in the alphabet.','الحرف B هو الثاني في الأبجدية.'),
 card(7,"Let's go to the Grade four stall!",'لنذهب إلى كشك الصف الرابع!'),
 card('money','Take some money and buy it all!','خذ بعض النقود واشترِ كلّ شيء!'),
 ...['Juice, milk, water and coffee.','Lemonade, cola and some tea.','Watermelon and sandwiches.','Pizza, sweets and some biscuits.','Trousers, a jumper and a skirt.','A scarf, a dress and some T-shirts.'].map((s,i)=>card('verse'+i,s,['عصير وحليب وماء وقهوة.','ليموناضة وكولا وبعض الشاي.','بطيخ وشطائر.','بيتزا وحلوى وبعض البسكويت.','بناطيل وكنزة وتنّورة.','وشاح وفستان وبعض القمصان.'][i],'ردّد معي من أنشودة كشك الصف الرابع.'))
 ];
 const intro=[
 card(8,'What do you like about Open Days?','ما الذي يعجبك في الأيام المفتوحة؟'),
 card('games','I like playing games and doing races.','أحبّ اللعب والمشاركة في السباقات.'),
 card(3,'I like the food stalls.','أحبّ أكشاك الطعام.'),
 card('design',"I like seeing the pupils' work.",'أحبّ مشاهدة أعمال التلاميذ.'),
 card('invitation',"Let's make an invitation!",'لنصمّم دعوة!'),
 card(1,'Come to our School Open Day!','تعال إلى اليوم المفتوح في مدرستنا!'),
 card('name','Write the name of your school.','اكتب اسم مدرستك.'),
 card('time','Choose a day and a time.','اختر يومًا ووقتًا.'),
 card('visitors','Invite your family and friends.','ادعُ عائلتك وأصدقاءك.'),
 card('invitation','Now design your invitation!','صمّم دعوتك الآن!')
 ];
 const lessons=[
 lesson('School Open Day','اليوم المفتوح في المدرسة',vocab(0),day,[
 ask('متى يقام يوم لينا المفتوح؟','When is the school Open Day?','May','June','January','إنّه الشهر الخامس.'),
 bool("Lina's parents are coming to the Open Day.",true,'سيأتي والدا لينا.'),
 bool('Only children can buy drinks.',false,'المشروبات للأطفال والأهالي.'),
 ask('من أخت لينا الصغيرة؟',"Who is Lina's little sister?",'Salwa','Rana','Nadia','يبدأ اسمها بحرف S.'),
 gap('My class has a stall, and we are selling ___.','cakes',['races','games'],'تبيع لينا شيئًا نأكله.',pic('cakes')),
 hear('February','January','December'),connect('parents','stall','races'),arrange(day[0])
 ]),
 lesson("Class 4’s stall",'كشك الصف الرابع',vocab(1),shop,[
 identify('mango juice','milk','tea'),identify('coffee','water','cola'),hear('lemonade','tea','water'),
 connect('tea','orange juice','milk'),gap('Can I ___ you?','help',['milk','tea'],'نسأل عمّا يمكننا تقديمه.'),
 gap('What do you ___?','want',['water','can'],'نريد معرفة الطلب.'),
 arrange(shop[14]),arrange(shop[15])
 ]),
 lesson("Class 3’s stall",'كشك الصف الثالث',vocab(2),food,[
 identify('sandwiches','cookies','pizza'),connect('watermelon','cakes','sweets'),
 ask('كم سعر الكعكة؟','How much is a cake?',prices[0],prices[1],prices[2],'سعرها ربع ألف دينار.',pic('cakes')),
 ask('من يشتري البطيخ؟','Who buys watermelon?','Nadia','Rana','Tariq','يبدأ اسمها بحرف N.'),
 ask('من يشتري شطيرة؟','Who buys a sandwich?','Tariq','Khalid','Nadia','يبدأ اسمه بحرف T.'),
 ask('من يشتري ثلاث كعكات؟','Who buys three cakes?','Rana','Nadia','Khalid','يبدأ اسمها بحرف R.'),
 hear('cookies','pizza','cakes'),ask('كم سعر البسكويت؟','How much are the cookies?',prices[1],prices[0],prices[2],'السعر نصف ألف دينار.',pic('cookies')),arrange(food[12])
 ]),
 lesson('Getting ready','نستعدّ للسباق',vocab(3),sports,[
 ask('كم كانت الساعة عند الإعلان؟','What time was it?','two thirty',"Nine o'clock","Ten o'clock",'كانت الثانية والنصف.'),
 gap('Class three is the ___ Team.','yellow',['pink','brown'],'تذكّر لون الشمس.'),
 ask('ما السباق الأول؟','What is the first race?','running','games','food','نركض فيه.'),
 identify('trainers','trousers','T-shirt'),connect('spoon','egg','race'),
 gap("These are ___ trainers.","Lina's",['Lina','she'],'نضيف علامة الملكية إلى الاسم.',pic('l1')),
 gap("___ is Yousif's T-shirt.",'This',['These','They'],'القميص مفرد.',pic('y0')),arrange(sports[4])
 ]),
 lesson("What’s wrong?",'ما الخطأ؟',vocab(4),odd,[
 gap('The moon is in the ___.','sky',['chair','team'],'انظر إلى أعلى.',pic('odd4')),
 identify('scarf','hat','coat'),hear('ice cream','moon','chair'),
 ask('من فاز بسباق الركض؟','Who won the running race?','Yousif','Lina','Suzan','أخو لينا.'),
 ask('متى يوم سوزان المفتوح؟',"When is Suzan's Open Day?",'June','May','March','الشهر السادس.'),
 bool('Suzan is in the blue team.',true,'لون فريقها كلون السماء.'),
 connect('email','winner','sky'),arrange(odd[2])
 ]),
 lesson('Numbers in order','الأعداد الترتيبية',vocab(5),results,[
 gap('Monday is the ___ day in May.','second',['fourth','first'],'يبدأ أيار بالأحد في تقويم الكتاب.',pic('calendar')),
 ask('من جاء ثالثًا؟','Who was third?','Rana','Tariq','Lina','صاحبة الشارة الخضراء.',cover(6)),
 connect('first','second','third'),hear('Wednesday','Tuesday','Monday'),
 ask('من الأول في الإنجليزية؟','Who was first in English?','Nadia','Yousif','Karim','ابحث عن 80 في عمود الإنجليزية.',pic('scores')),
 ask('من الأول في الرياضيات؟','Who was first in Maths?','Tariq','Nadia','Karim','ابحث عن 75 في عمود الرياضيات.',pic('scores')),
 identify('rosette','spoon','hat'),arrange(results[6])
 ]),
 lesson('Check my understanding','أختبر فهمي',vocab(6),review,[
 ...[0,7,2,9,4,10].map(i=>gap(months[i]+', '+months[i+1]+', ___.',months[(i+2)%12],[months[i],months[(i+3)%12]],'ردّد الشهور بالترتيب.')),
 gap('C is the ___ letter in the alphabet.','third',['second','fourth'],'عُدّ من A إلى C.'),
 gap('April is the ___ month of the year.','fourth',['second','first'],'يأتي بعد آذار.'),
 gap('She won the race. She was ___.','first',['second','third'],'الفائزة في المقدمة.'),
 connect('skirt','jumper','dress'),hear('biscuits','money','food'),arrange(review[0])
 ]),
 lesson('P for Project','دعوة إلى اليوم المفتوح',vocab(7),[...intro,{project:true}],[
 identify('invitation','races','money'),hear('visitors','school','time'),
 connect('name','when','time'),
 gap('Write the ___ of your school.','name',['visitors','race'],'كيف تُسمّى المدرسة؟'),
 gap('Invite your family and ___.','friends',['milk','spoon'],'ندعو أشخاصًا نحبهم.'),
 ask('أيّ كلمة تسأل عن الموعد؟','Which word asks about the date?','when','name','visitors','نستخدمها للسؤال عن الزمن.'),
 arrange(intro[5]),arrange(intro[9])
 ])
 ];
 Object.assign(answerAr,{"Nine o'clock":'التاسعة',"Ten o'clock":'العاشرة',This:'هذا',help:'أساعد',"Lina's":'خاصّ بلينا'});
 Object.assign(questionAr,{
 "Lina's parents are coming to the Open Day.":'سيأتي والدا لينا إلى اليوم المفتوح.',
 'Only children can buy drinks.':'الأطفال وحدهم يستطيعون شراء المشروبات.',
 'Suzan is in the blue team.':'سوزان ضمن الفريق الأزرق.',
 'My class has a stall, and we are selling ___.':'لصفّي كشك نبيع فيه ___.',
 'Can I ___ you?':'هل يمكنني ___؟','What do you ___?':'ماذا ___؟',
 'Class three is the ___ Team.':'الصف الثالث هو الفريق ___.',
 "These are ___ trainers.":'هذا حذاء ___ الرياضي.',"___ is Yousif's T-shirt.":'___ قميص يوسف.',
 'The moon is in the ___.':'القمر في ___.','Monday is the ___ day in May.':'الاثنين هو اليوم ___ من أيار.',
 'C is the ___ letter in the alphabet.':'الحرف C هو الحرف ___ في الأبجدية.',
 'April is the ___ month of the year.':'نيسان هو الشهر ___ في السنة.',
 'She won the race. She was ___.':'فازت بالسباق. كانت ___.',
 'Write the ___ of your school.':'اكتب ___ مدرستك.','Invite your family and ___.':'ادعُ عائلتك و___.'
 });
 // Reuse sentences in the lesson when the word occurs in context.
 const pool=lessons.flatMap(s=>s.learn.filter(c=>c.e?.includes(' ')&&c.e.split(' ').length<=10));
 const add=(e,a,w)=>pool.push(card(w,e,a));
 months.forEach((m,i)=>{
  const next=months[(i+1)%12];
  add(next+' comes after '+m+'.',meanings[next]+' بعد '+meanings[m]+'.',next);
  add('My birthday is in '+m+'.','عيد ميلادي في '+meanings[m]+'.',m);
 });
 [...drinks,...foods,'biscuits','ice cream'].forEach(w=>{
  const a=meanings[w];
  add('I like '+w+'.','أحبّ ال'+a+'.',w);
  add('Can I have some '+w+', please?','هل يمكنني الحصول على بعض ال'+a+'، من فضلك؟',w);
  add('We sell '+w+' at our stall.','نبيع ال'+a+' في كشكنا.',w);
 });
 for(const w of ['hat','coat','jumper','skirt','dress','scarf']){
  const a={hat:'قبّعتي',coat:'معطفي',jumper:'كنزتي',skirt:'تنّورتي',dress:'فستاني',scarf:'وشاحي'}[w];
  add('Where is my '+w+'?','أين '+a+'؟',w);
  add('I like my '+w+'.','أحبّ '+a+'.',w);
  add('I wear my '+w+' to school.','أرتدي '+a+' إلى المدرسة.',w);
 }
 for(const row of `My parents visit our school.|يزور والداي مدرستنا.|parents
My parents like the games.|يحبّ والداي الألعاب.|parents
I invite my parents to our Open Day.|أدعو والديّ إلى يومنا المفتوح.|Open Day
We sell drinks at our stall.|نبيع المشروبات في كشكنا.|drinks
I want two cold drinks.|أريد مشروبين باردين.|drinks
Our drinks are delicious.|مشروباتنا لذيذة.|drinks
The cakes are delicious.|الكعكات لذيذة.|cakes
The food is delicious.|الطعام لذيذ.|food
I want to buy some food.|أريد شراء بعض الطعام.|food
We buy food with money.|نشتري الطعام بالنقود.|money
Take some money to buy drinks.|خذ بعض النقود لشراء المشروبات.|money
I have some money.|لديّ بعض النقود.|money
We want to play games.|نريد أن نلعب.|games
I have a spoon.|لديّ ملعقة.|spoon
Each child has a spoon.|لدى كل طفل ملعقة.|spoon
Each egg is white.|كلّ بيضة بيضاء.|egg
Put the egg on the spoon.|ضع البيضة على الملعقة.|spoon
I have an egg.|لديّ بيضة.|egg
Our team wins two races.|يفوز فريقنا بسباقين.|team
My team is ready for the races.|فريقي مستعدّ للسباقات.|races
We run in a race.|نركض في سباق.|race
The winner gets a yellow rosette.|يحصل الفائز على شارة صفراء.|rosette
The winner has a pink rosette.|لدى الفائز شارة وردية.|rosette
The winner is happy.|الفائز سعيد.|winner
My trousers are pink.|بنطالي وردي.|l2
Her hat is pink.|قبعتها وردية.|hat
I like yellow flowers.|أحبّ الزهور الصفراء.|yellow
The sun is yellow.|الشمس صفراء.|yellow
Look at the moon in the sky.|انظر إلى القمر في السماء.|moon
I see the moon in the sky.|أرى القمر في السماء.|moon
Sit on the chair.|اجلس على الكرسي.|chair
My chair is blue.|كرسيّي أزرق.|chair
I write an email.|أكتب رسالة إلكترونية.|email
Read my email.|اقرأ رسالتي الإلكترونية.|email
This email is from Lina.|هذه الرسالة الإلكترونية من لينا.|email
Sunday comes before Monday.|الأحد قبل الاثنين.|Sunday
We play on Sunday and Monday.|نلعب يومي الأحد والاثنين.|Monday
Wednesday comes after Tuesday.|الأربعاء بعد الثلاثاء.|Wednesday
I run on Wednesday.|أركض يوم الأربعاء.|Wednesday
This is my fourth race.|هذا سباقي الرابع.|fourth
This is the third month.|هذا الشهر الثالث.|March
This year is special.|هذه السنة مميّزة.|year
May is the fifth month of the year.|أيار هو الشهر الخامس من السنة.|May
A is the first letter in the alphabet.|حرف A هو الأول في الأبجدية.|alphabet
We design an invitation.|نصمّم دعوة.|design
I design a card for my family.|أصمّم بطاقة لعائلتي.|invitation
My friends read the invitation.|يقرأ أصدقائي الدعوة.|friends
When is the party?|متى الحفلة؟|when
When is the race?|متى السباق؟|race
When is your birthday?|متى عيد ميلادك؟|when
Our visitors like the games.|يحبّ زوّارنا الألعاب.|visitors
Welcome to all our visitors!|أهلًا بكلّ زوّارنا!|visitors
The visitors are here.|وصل الزوّار.|visitors
My family and friends are here.|عائلتي وأصدقائي هنا.|family
I play with my friends.|ألعب مع أصدقائي.|friends`.split('\n'))add(...row.split('|'));
 const ids=new Map();
 for(const w in meanings){
  if(wordBank[w])continue;
  const re=new RegExp('\\b'+w+'\\b','i');
  const examples=pool.filter(c=>re.test(c.e)).slice(0,3);
  wordBank[w]=[pic(w),examples.map(c=>{
   if(!ids.has(c.e))ids.set(c.e,wordExamples.push([c.e,c.a,c.art])-1);
   return ids.get(c.e);
  })];
 }
 for(const s of lessons)for(const t of s.quiz){
  if(t.e?.includes('___')&&!questionAr[t.e])t.translation=t.e.split(', ').map(m=>meanings[m]||m).join('، ');
 }
 const games=[
 ['stall',cover(2),'بائع المشروبات','استمع إلى الطلب وقدّم المشروب الصحيح.'],
 ['market',cover(3),'سوق موشي','اختر سعر الطعام بالدينار العراقي.'],
 ['calendar',cover(1),'قطار الشهور','اختر الشهر التالي.'],
 ['memory',cover(7),'لعبة الذاكرة','طابق الكلمات بمعانيها.']
 ];
 return {name:'اليوم المفتوح في المدرسة',english:'School Open Day',lessons,covers:lessons.map((_,i)=>cover(i+1)),games,months,foods,drinks,price,prices,pic};
})();

function fairRound(){
 const {drinks,foods,price,prices,months,pic}=openDay;
 const item=challenges[round-1],shop=game==='stall',market=game==='market';
 const answer=shop?item:market?prices[price(foods.indexOf(item))]:months[(months.indexOf(item)+1)%12];
 const options=shop?drinks:market?prices:months;
 order=shuffle([answer,...shuffle(options.filter(w=>w!==answer)).slice(0,2)]);
 target=order.indexOf(answer);
 gameHint=shop?'استمع ثم اختر صورة المشروب.':market?'ثمنه '+[250,500,1000][prices.indexOf(answer)]+' دينار.':'الشهر المطلوب رقمه '+(months.indexOf(answer)+1)+'.';
 clue=shop?'Can I have some '+item+', please?':market?answer:item;
 const title=shop?'أيّ مشروب طلبت؟':market?'كم سعر هذا الطعام؟':'أيّ شهر يأتي بعد هذا الشهر؟';
 const audio=act('hear',icon('sound',21)+'استمع','listen')+act('hearSlow','ببطء','listen slow');
 const choices=order.map((w,i)=>act('picture/'+i,shop?img(pic(w)):en(market?[250,500,1000][prices.indexOf(w)]+' IQD':w),'choice','aria-label="'+w+'"')).join('');
 return '<p>'+title+'</p>'+(shop?'':img(pic(item),'lessonArt'))+
 (market?'':'<div class="clue">'+audio+'</div>')+'<div class="'+(shop?'pictureChoices':'answers')+'">'+choices+'</div>';
}
function drinkTray(){
 const {drinks,pic}=openDay;
 return '<div class="study"><h2>'+en(learn.e)+'</h2><p class="meaning">'+learn.a+'</p>'+audioButtons()+
 '<p class="hint">'+learn.note+'</p><div class="drinkTray" dir="ltr">'+drinks.map((w,i)=>
 act('drink/'+i,img(pic(w))+en(w),'choice','aria-pressed="false"')).join('')+
 '</div><p id="drinkCount" role="status">0 من 5</p></div>';
}
function chooseDrink(i,b){
 const count=()=>app.querySelectorAll('.drinkTray [aria-pressed="true"]').length;
 const add=b.getAttribute('aria-pressed')!=='true';
 if(add&&count()===5){$('drinkCount').textContent='كشكك ممتلئ! أزل مشروبًا لتختار غيره.';return}
 b.setAttribute('aria-pressed',String(add));
 if(add)speak(openDay.drinks[i],b);
 $('drinkCount').textContent=count()===5?'أحسنت! جهّزت المشروبات الخمسة.':count()+' من 5';
}
