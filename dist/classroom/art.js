// Class illustrations share the original faces and palette with the lesson.
const classroomArt=(()=>{
 const svg=(viewBox,body,cls='')=>`<svg class="${cls}" viewBox="${viewBox}" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const P=(d,fill,stroke='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
 const R=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const g=(x,y,inside,a=0,s=1,cls='')=>`<g class="${cls}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inside}</g>`;
 const star=(x,y,s=1,c='#ffdc76')=>g(x,y,P('M0-20Q2-2 14 0Q1 2 0 20Q-2 1-14 0Q-1-2 0-20',c),0,s);
 const cream='#fff2cf',brown='#863e32', navy='#2e2843';
 const leaf=(a,c)=>g(0,0,P('M0 0 Q-31-39 0-74 Q25-45 0 0',c)+P('M0 -4V-51','none','#ffffff54',2),a);
 const plant=repeat(7,i=>leaf((i%2?1:-1)*[63,64,37,34,15,5,24][i],['#138562','#238763','#20ab72','#51b861','#7ec752','#16a571','#78cc6a'][i]))+
 P('M-31-2H31L24 42Q23 47 17 47H-17Q-23 47-24 42Z','#cf5940')+R(-26,2,45,39,5,'#ef7949')+R(-36,-4,72,13,5,'#ff9b61')+R(-31,-3,55,3,2,'#ffd19a');
 const book=(x,y,w,h,c,a=0)=>g(x,y,R(0,-h,w,h,3,c)+R(0,-h+8,w,5,0,'#ffe3ae')+R(0,-10,w,3,0,'#ffe3ae')+R(3,-h+2,3,h-5,2,'#ffffff45'),a);
 const wood=(x,y,w)=>R(x,y,w,24,6,'#944537')+R(x,y,w,17,5,'#dc8047')+R(x+3,y+1,w-6,5,3,'#ffbe6b');
 const books=book(4,0,26,97,'#318bb7')+book(31,0,21,101,'#f25f57')+book(54,0,28,91,'#f9ae44')+book(106,0,24,90,'#19aa98',-15)+book(135,0,24,103,'#8461ba')+book(160,0,30,85,'#4094cd');
 const clock=C(0,5,67,'#aa532f')+C(0,0,66,'#d57839')+C(0,0,61,'#ffbb5b')+C(0,0,55,'#fff3ce')+repeat(12,i=>g(0,0,R(-2,-49,4,i%3?6:10,2,'#984b34'),i*30))+P('M-22 -15L0 0L24 -29','none','#483351',7)+C(0,0,6,'#f9764e');
 const roomRight=svg('0 0 220 750',g(120,107,clock,0,.82)+R(24,360,210,366,9,'#b5623f')+R(38,376,190,334,9,'#7c4335')+g(113,292,plant,0,1.3)+wood(10,350,230)+g(47,485,books)+wood(20,485,242)+g(51,609,books,0,.86)+wood(17,609,240)+wood(17,714,240),'corner library');
 const windowArt=R(-50,38,248,423,12,'#9d5139')+R(-50,43,242,412,10,'#ffbc71')+R(-50,58,227,378,4,'var(--sky)')+
 '<g class="daytime">'+C(98,152,42,'#ffed94')+P('M-5 241Q19 213 46 226Q63 174 102 214Q139 207 142 241Z','#fffde9')+repeat(6,i=>C(i*31,349+Math.sin(i)*18,35,i%2?'#97d65c':'#62c371'))+R(-1,359,178,76,0,'#4cbd85')+'</g><g class="nighttime">'+P('M125 102A38 38 0 1 0 155 164Q105 169 125 102','#fff6b2')+repeat(17,i=>star(16+i*37%141,90+i*77%291,.22+i%4*.1))+'</g>'+
 R(-30,248,210,16,1,'#fff1c2')+R(48,59,15,378,0,'#fff1c2')+R(169,58,9,384,0,'#ffe0a1')+
 P('M-30 32H118Q96 193 20 267Q52 356 31 433L-30 442Z','#199b9e','#197a81',4)+P('M14 48Q28 125 6 227M80 50Q60 170 22 231M11 303Q32 351 12 420','none','#53cbb4',11)+R(-9,257,47,20,6,'#ffaf45')+wood(-40,22,252)+wood(-60,443,274)+g(118,398,plant,0,.92);
 const windowSide=svg('0 0 220 750',g(-12,78,windowArt)+R(-20,584,202,136,12,'#ae593b')+R(-24,599,190,106,8,'#844035')+g(-13,699,books)+wood(-22,569,216)+wood(-15,705,210),'corner window');
 const flags=svg('0 0 440 104',P('M-20 6Q179 132 447 -13','none','#914738',4)+repeat(7,i=>g(9+60*i,[23,46,58,61,56,43,21][i],P('M-21 0L0 43L21 0Z',['#e86256','#ffb632','#33b896','#628ad8','#f97475','#eaa43a','#27ac99'][i]),[27,16,8,0,-12,-18,-24][i])),'bunting');
 const pen=(x,a,c)=>g(x,125,R(-8,-107,16,116,1,c)+R(-7,-105,5,105,1,'#fff7')+P('M-8-107L0-132L8-107','#ffdb9c')+P('M-3-123L0-132L3-123',navy),a);
 const deskArt=svg('0 0 280 208',pen(48,-17,'#ff6956')+pen(59,3,'#54d4db')+pen(77,19,'#ffb127')+pen(82,34,'#94cc5c')+P('M12 82H106L95 181H23Z','#147f87')+R(25,84,55,91,10,'#21b1af')+R(8,74,102,19,7,'#6edccd')+star(55,124,1,cream)+g(181,171,R(-82,-23,164,36,8,'#5a469a')+R(-82,-18,154,25,6,'#ffe7ab')+R(-68,-55,166,34,7,'#dd594a')+R(-59,-50,154,23,4,'#ffefce'),-3),'pencilCup');
 const room=`<div class="classWorld" aria-hidden="true"><div class="timber"></div>${windowSide}${roomRight}${flags}${flags}<div class="desks"></div>${deskArt}${svg('0 0 220 160',g(126,102,plant,0,1.24),'deskPlant')}</div>`;
 const outline='#20495c',skin='#fff2d5';
 const paw=P('M-19 16Q-37 4-25-11Q-24-26-10-23Q-1-36 11-24Q28-26 26-11Q35 14 15 19Z',skin,'#a85128',3)+P('M-10-22L-9-14M11-23V-15','none','#e69453',2);
 const waveHand=P('M-20 13Q-38-3-27-17Q-28-34-13-32Q-6-47 8-34Q22-38 24-22Q33-22 30-4L20 16Z',skin,'#a64e29',3)+C(-15,-18,5,'#f28c77')+C(0,-23,5,'#f28c77')+C(15,-15,5,'#f28c77')+P('M-12-1Q-3-21 11-2Q16 10 0 7Q-19 10-12-1','#ff9b83');
 const teacher=svg('0 0 468 356',`<defs>${teacherArt.colors}<linearGradient id="coat" x2="0" y2="1"><stop stop-color="#42d3b3"/><stop offset="1" stop-color="#16849d"/></linearGradient></defs>`+
 g(305,280,P('M-112 92Q-113-79-66-84H69Q107-64 115 86Z','url(#coat)',outline,5)+
 P('M-47-66L0 84L51-66',skin,outline,4)+P('M-47-69L0 84L-77 1L-61-13L-79-26L-71-65M49-66L0 84L77 1L61-13L79-26L71-65','#25b9ba',outline,4)+
 P('M87-29Q136 12 94 60H56','none',outline,45)+P('M87-29Q136 12 94 60H56','none','#209aa5',36)+
 C(0,13,6,navy)+C(0,38,6,navy))+
 g(215,246,'<g class="pointArm">'+P('M6 1Q-64 59-108-13','none',outline,51)+P('M6 1Q-64 59-108-13','none','#2abab8',43)+g(-105,-11,R(-28,-7,56,19,5,cream),-29)+
 '<g class="wand">'+P('M-108-2L-185-141','none','#7e3828',12)+P('M-108-2L-185-141','none','#ffbf62',6)+C(-185,-141,11,'#f15656')+C(-188,-145,4,cream)+g(-113,-29,paw,-22)+'</g><g class="hiHand">'+g(-111,-35,waveHand,-13)+'</g></g>')+
 g(305,136,'<g class="teacherHead">'+teacherArt.head+'</g>',0,1.61)+
 g(305,252,P('M0-7Q-53-48-50-4Q-53 34 0 10Q54 36 49-5Q54-48 0-7','#f65465','#9a3545',4)+P('M-34-11L-11-2M35-11L11-2','none','#ffad7c',5)+C(0,0,16,'url(#gold)')+C(-4,-4,5,'#fff8bc'),-5)+g(369,337,paw,7,1.18,'deskPaw'),'mentor');
 const friends=['Yousif','Karim','Nadia','Lina'];
 const photo=svg('0 0 530 242',`<defs><clipPath id="picFrame">${R(28,23,474,193,10,'#fff')}</clipPath></defs>`+
 R(15,10,500,222,14,'#fff4d8')+'<g clip-path="url(#picFrame)">'+R(19,22,492,200,6,'#79d9fb')+C(89,67,32,'#ffe673')+
 P('M210 72Q208 51 237 54Q249 19 284 47Q312 45 319 72M378 59Q394 32 410 46Q449 9 457 59','#f4ffff')+
 P('M10 136Q109 54 294 138Q431 71 524 136V231H9','#42c6a3')+P('M0 146Q156 125 300 174Q417 138 527 139V235H0','#b5dc65')+
 friends.map((n,i)=>g(91+i*115,115+i*7,teacherArt[n],[-5,4,-3,6][i],1.01,'kidPic')).join('')+'</g>'+
 g(65,21,R(-48,-13,96,26,1,'#ffcc6ce6'),-18)+g(462,19,R(-45,-13,90,26,1,'#ff918ce6'),16),'friendsPhoto');
 const face=(name,scope='board')=>svg('-75 -73 150 150','<clipPath id="port'+scope+name+'">'+C(0,1,68,'white')+'</clipPath>'+C(0,2,72,cream)+C(0,1,68,name==='Lina'?'#ffd79b':'#95e4df')+'<g clip-path="url(#port'+scope+name+')">'+g(0,4,teacherArt[name],0,.93)+'</g>','portrait');
 const cake=svg('0 0 270 196',R(6,167,256,16,8,'#74e3dd')+R(22,93,226,74,12,'#ef6c83')+R(22,137,226,12,1,cream)+
 P('M22 112V94Q22 78 39 78H232Q248 78 248 94V112Q238 130 220 112Q207 98 192 112T162 112Q149 98 135 112T102 112Q87 98 72 112T43 112Q31 121 22 112','#fff6db')+
 repeat(8,i=>g(40+i*27,81,R(-6,-39,12,39,2,i%2?'#7092ff':'#27bebf')+P('M-5-26L5-33M-5-10L5-17','none','#fff9',4)+P('M0-43C-18-45-4-66 0-71C6-62 17-45 0-43','#ffbc45','#fff7a1',3),0,1,'candle')),'cake');
 const ribbon=svg('-100 -82 200 164',P('M-10 0L-57 71L-27 60L-17 74L0 11L24 75L38 51L65 61L13-5','#ec293d','#8c2536',5)+P('M0-14Q-85-96-85-22T-3 10Q94 55 84-26Q83-91 0-14','#ff3a51','#9b2544',5)+P('M-68-29Q-71-54-37-32M39-26Q67-53 66-30','none','#ff9184',9)+C(0,-5,24,'#ff796e')+C(-4,-13,6,cream),'bow');
 const runner=svg('0 0 258 230',P('M13 206H249M14 112H58M3 127H36M36 142H56','none','#a4eadc',6)+
 repeat(2,i=>g(126,145,'<g class="leg leg'+i+'">'+P('M0 0L20 28L12 52','none','#393562',21)+R(0,46,38,15,6,'#fe6d62')+R(-1,57,40,5,3,cream)+'</g>'))+
 g(145,84,P('M-19 24L-59 28L-82 55M16 28L34 45L57 27','none','#ffce93',14)+P('M-27 67L-26 15H24L17 67Z','#1b9fca',outline,4)+g(0,-13,teacherArt.Karim.slice(teacherArt.Karim.indexOf('<rect x="-12"')),0,1.02),14,1,'jogger'),'runner');
 const football=svg('0 0 100 100',C(50,50,44,cream)+P('M50 29L70 43L62 66H38L30 43ZM39 8L50 18L64 8M8 39L21 44L15 62L5 56M91 37L81 45L86 60L96 54M25 86L33 75L47 85L42 93M82 80L68 75L58 91L65 94',navy)+P('M50 18V30M21 44L30 43M70 43L81 45M68 75L62 66M38 66L33 75','none',navy,3));
 const swim=svg('0 0 100 100',C(73,42,14,'#ffd3a2')+P('M14 65L50 42L25 31L46 13','none','#f5a769',13)+P('M4 67Q16 55 28 67T52 67T76 67T100 67M4 83Q16 71 28 83T52 83T76 83T100 83','none','#20b7fa',7));
 const plane=svg('0 0 200 116','<path d="M0 23Q89 135 93 74Q94 33 67 67Q42 119 135 48" stroke="currentColor" stroke-dasharray="7 9" stroke-width="3"/>'+P('M117 32L193 6L168 68L149 47L134 59L136 41ZM136 41L193 6L149 47','none','currentColor',4),'paperPlane');
 return {svg,g,star,room,teacher,face,photo,cake,ribbon,runner,football,swim,plane};
})();
