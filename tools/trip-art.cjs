// Run with @iconify-json/fluent-emoji-flat installed. See assets/Fluent-Emoji-LICENSE.txt.
const fs=require('fs'),icons=require('@iconify-json/fluent-emoji-flat/icons.json').icons;
const folder='dist/assets/trip/';
fs.mkdirSync(folder,{recursive:true});
const paint=(name,inside,w=320,h=182)=>fs.writeFileSync(folder+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round">${inside}</svg>`);
const icon=(k,x,y,s,color)=>!icons[k]?(()=>{throw Error(k)})():`<g transform="translate(${x-s/2} ${y-s/2}) scale(${s/32})">${color?icons[k].body.replace(/fill="#\w+"/g,'fill="'+color+'"'):icons[k].body}</g>`;
const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const label=(x,y,t,n=23,c='#243466')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${n}" font-weight="bold" font-family="Arial,sans-serif">${t}</text>`;
const {vectors}=require('node:vm').runInNewContext(fs.readFileSync('dist/cinema/art.js','utf8')+';({vectors})');
const {path:p,at,oval:o,circle:c,many,gradient,paint:url}=vectors;
const white='#fffef1',ink='#243466',red='#f65b50',gold='#ffc146';
const background=(top='#69cfff',bottom='#ecfaff')=>'<defs>'+gradient('sky',top,bottom)+gradient('water','#279ee4','#53dfd6')+'</defs>'+box(0,0,320,182,0,url('sky'));
const sky=background()+c(256,37,26,'#fff595')+p('M-5 62Q4 42 24 45C30 17 65 23 71 41Q94 37 97 62ZM154 45Q173 20 184 29Q207 13 225 45Z',white);
const hills=p('M0 117Q62 72 153 114T320 97V182H0Z','#50b896')+p('M0 125Q91 164 232 120T320 141V182H0Z','#a2e060');
const mountain=(x,y,s,rock='#747cba',cap=white)=>at(x,y,p('M-92 0L-22-111Q0-155 18-115L98 0Z',rock)+p('M-5-129L-23-53 2-64 36 0H96Z','#33356947')+p('M-48-69L-14-125Q-3-143 11-124L48-69 16-86 9-65-6-82-25-71-27-87Z',cap),0,s);
const range=mountain(48,143,.91,'#8398c6')+mountain(234,143,1.05,'#7787b8')+mountain(142,149,.95,'#5e81ae');
const pine=(x,y,h)=>at(x,y,box(-4,-24,8,24,2,'#763d37')+p('M0-84L-23-43H-14L-29-18H29L15-43H24Z','#16736c')+p('M0-84L-23-43H-14L-29-18H0Z','#20a26f'),0,h);
const pool=box(0,123,320,59,0,url('water'))+many(12,i=>box(i*79%316,132+i*57%45,11+i*3,3,2,'#acfff2'));
const woods=sky+range+hills+many(10,i=>pine(i*36,126+i%3*6,.42+i%4*.067));
const stars=many(4,i=>at([38,288,254,66][i],[61,105,32,131][i],p('M-8 0Q0 0 0-11Q0 0 8 0Q0 0 0 11Q0 0-8 0','#fffacb'),0,1.15));
const falls=sky+range+pool+p('M0 66L48 44H124L132 143H0ZM199 44H260L320 75V150H191Z','#77607b')+p('M0 63Q42 18 123 40H201Q257 24 320 71V89Q274 52 200 61H111Q48 52 0 88Z','#349655')+p('M117 45Q122 101 95 155H223Q200 117 202 45Z','#f3feff')+p('M132 52L120 149H207L188 53Z','#76d6f6')+p('M144 53L134 117M161 50V98M177 65L184 128','none','#e7fcff',6)+many(9,i=>c(92+16*i,150-i%3*5,14,white))+pine(37,152,1.18)+pine(274,159,1.35)+o(152,165,73,5,'#ceffff');
paint('falls',falls);
paint('lake',woods+pool+pine(34,167,1.07)+icon('sailboat',188,122,77));
paint('sea',sky+box(0,88,320,94,0,url('water'))+p('M0 117Q92 106 193 164T320 170V182H0Z','#ffdc82')+icon('beach-with-umbrella',99,110,134)+icon('sailboat',238,81,92));
paint('cave',sky+hills+p('M9 151L29 80 77 27 125 15 213 26 274 72 299 153Z','#8c6770')+p('M24 103L81 36 134 16 211 35 252 70 190 55 106 65Z','#c99a77')+p('M76 151Q94 44 161 51Q231 44 243 151Z','#533b57')+p('M109 150Q120 79 166 82Q209 83 221 150Z','#281e40')+p('M95 150H217L282 182H41Z','#ffdc8a')+pine(38,156,.76)+pine(275,161,1.04));
paint('zagros',sky+range+hills+pine(15,178,.9)+pine(280,167,.94)+pine(307,170,.78));
paint('summer',sky+mountain(103,147,.88,'#df935c','#ecab67')+mountain(197,148,1.04,'#a56350','#cb8765')+hills+pine(256,174,1.1));
paint('snow',sky+range+p('M0 118Q55 130 155 114T320 144V182H0Z',white)+icon('snowman',89,114,117)+many(16,i=>c(i*71%320,10+i*41%150,3,white)));
paint('forest',woods+many(6,i=>pine(30+i*51,174,.91+i%3*.27)));
paint('clouds',sky+range+icon('cloud',105,46,143)+icon('cloud',230,78,120));
paint('peaks',background()+many(3,i=>at(55+i*105,163,p('M-56 0L-10-75Q0-93 10-75L56 0Z',['#e6a369','#8ba5cc','#6b76aa'][i])+p('M-28-45L-8-79Q0-89 8-79L28-45 10-51 1-37-12-55Z',white),0,1).replace('scale(1)','scale(1 '+(.65+i*.45)+')'))+box(0,156,320,26,0,'#cde2f3')+many(3,i=>label(55+105*i,177,'ABC'[i],21)));
const watercity=sky+icon('cityscape',165,77,132)+pool+icon('palm-tree',44,95,109)+icon('palm-tree',273,96,116);
paint('city',watercity);
paint('bridge',watercity+p('M21 145Q161 26 293 145V168H266Q161 69 52 168H21Z','#ac8a7d','#75536a',4)+p('M21 142Q161 28 293 142','none','#fae6b4',8));
const museum=sky+hills+box(35,78,250,75,0,'#e0a05a')+box(26,63,268,25,5,'#ad6042')+many(6,i=>box(48+i*42,92,16,54,5,'#7d4249'))+icon('classical-building',160,92,177)+icon('palm-tree',40,104,104)+icon('palm-tree',278,100,93);
paint('museum',museum);
const tablet=box(-67,-53,134,106,12,'#99543d')+box(-67,-59,134,103,12,'#d48e5b')+many(30,i=>at(-53+i%6*21,-43+Math.floor(i/6)*18,p('M-6-4L5 0-6 5-3 0ZM0-4V5','#723e34','#8c4a35',2),[0,90,180][i%3],.85));
paint('tablet',at(160,97,tablet,-8,1.34));
paint('gallery',background('#a45853','#ffc676')+box(0,151,320,31,0,'#b25d50')+many(2,i=>box(i*145+17,131,138,29,6,'#ffe5b8'))+icon('lion',84,79,126)+at(231,83,tablet,0,.86)+stars);
const scenic=(key,content)=>paint(key,sky+hills+content+stars);
scenic('train',p('M0 142H320M0 155H320','none','#644662',5)+icon('train',222,87,144)+icon('tram',94,98,120));
scenic('vote',icon('boy',57,98,101)+icon('girl',262,98,101)+icon('ballot-box-with-ballot',160,88,155));
scenic('picnic',p('M54 97H245L291 170H21Z','#f66d64')+many(5,i=>p('M'+(76+35*i)+' 98L'+(57+40*i)+' 170','none','#ffcfb8',7))+icon('basket',158,87,123)+icon('sandwich',87,129,84)+icon('red-apple',237,123,71));
scenic('bus',icon('bus',159,97,183)+pine(32,161,1.14)+pine(282,161,.99));
scenic('shop',icon('convenience-store',163,87,174)+icon('shopping-cart',67,124,89)+icon('honey-pot',256,115,94));
scenic('tall',mountain(95,157,1.1)+icon('office-building',231,108,107)+icon('automobile',170,149,48));
paint('postcard',at(160,92,box(-131,-78,262,156,8,'#e2bc86')+box(-131,-82,262,156,8,'#fff6d6')+at(-116,-68,falls,0,.73)+icon('red-heart',96,-46,40),4));
paint('mug',p('M196 51Q273 44 244 111Q233 134 201 127','none','#156daa',17)+box(80,46,135,111,17,'#1aa8c8')+o(147,44,68,19,'#97eeef','#146eaf',5)+at(148,107,p('M0 23Q-49-11-19-24Q-6-30 0-16Q9-32 24-20Q42-4 0 23',white)));
paint('pencils',box(38,111,78,43,9,'#fb7783')+box(38,111,39,43,9,'#89cefa')+at(162,62,box(-118,-13,217,26,5,'#ffb537')+p('M99-13L135 0 99 13Z','#d69a62')+p('M121-6L137 0 121 6Z',ink)+box(-121,-13,22,26,6,'#ef675d'),-6));
paint('road',sky+hills+p('M146 115H171L280 182H23Z','#495579')+p('M158 121V129M157 139V155M155 170V182','none','white',5));
const images={
 honey:'honey-pot',tinyAnt:'ant',boots:'hiking-boot hiking-boot',shoes:'running-shoe running-shoe',whale:'whale',tallGiraffe:'giraffe',breakfast:'cooking bread cheese-wedge beverage-box',cafe:'sandwich hot-beverage',kit:'top-hat backpack',family:'woman child',teacher:'man-teacher',tears:'crying-face',morning:'sunrise alarm-clock',quiet:'shushing-face',talk:'boy speech-balloon girl',draw:'boy artist-palette',project:'girl spiral-notepad boy',read:'girl open-book',sleep:'sleeping-face',noFood:'prohibited sandwich',stay:'prohibited person-walking'
};
for(const [key,names] of Object.entries(images)){
 const row=names.split(' '),s=Math.min(159,300/row.length);
 paint(key,row.map((n,i)=>icon(n,160+(i-(row.length-1)/2)*s,90,s)).join(''));
}
const pairs={animals:['elephant',143,'monkey',64,'crocodile',94],fruit:['red-apple',71,'banana',138,'tangerine',71],
 cowCat:['cow',173,'cat',64],treeMan:['deciduous-tree',170,'man-standing',79],busCar:['bus',177,'automobile',85],trainBike:['train',174,'bicycle',77],
 grandpa:['old-man',150,'baby',90],arm:['foot',68,'flexed-biceps',150],ant:['ant',41,'mouse',137],giraffe:['giraffe',68,'snow-capped-mountain',166],
 pair:['monkey',75,'crocodile',167],bike:['bicycle',77,'automobile',164]};
for(const [key,items] of Object.entries(pairs)){
 let x=0,scale=Math.min(1,302/items.filter((_,i)=>i%2).reduce((a,b)=>a+b,0));
 const art=many(items.length/2,i=>{const s=scale*items[2*i+1];x+=s;return icon(items[i*2],x-s/2,158-s/2,s)});
 paint(key,at(160-x/2,0,art));
}
// The unit banner, cinema ticket and glossary share the same illustrated props.
const {tripStage:stage,jungleArt}=require('node:vm').runInNewContext(['school-art','jungle-art','trip-art'].map(n=>fs.readFileSync('dist/cinema/'+n+'.js','utf8').split('finales[5]')[0]).join('\n')+';({tripStage,jungleArt})',{vectors});
const schoolBus=stage.bus.replace('id="film-wheelA" transform=""','transform="translate(-176 69)"').replace('id="film-wheelB" transform=""','transform="translate(175 69)"');
const coach=schoolBus.replace('<rect x="-290"',at(-23,-9,jungleArt.cat().replaceAll('film-leaf','film-catLeaf'),0,.465)+'<rect x="-290"');
const decal=stage.defs+jungleArt.defs.replaceAll('film-leaf','film-catLeaf').replaceAll('film-sky','film-blueSky');
const tour=at(165,107,coach,-3,.43);
paint('../unit5',decal+woods.replace(/<defs>.*?<\/defs>/,'')+tour+stars);
paint('../banner5',decal+at(270,130,coach,-4,.666)+at(465,56,stage.lion,12,.45)+icon('backpack',73,145,127)+icon('sparkles',110,49,62)+icon('sparkles',480,155,72),540,224);
paint('balloon',stage.defs+p('M166 95Q153 133 176 146T169 178','none','#40325f',3)+at(157,73,stage.lion,-6,.635));
paint('pop',icon('party-popper',160,90,170));
paint('rami',stage.defs+museum.replace(/<defs>.*?<\/defs>/,'')+p('M251 79Q238 138 196 179','none','#502c61',3)+
 box(52,140,64,57,17,'#fb718c')+box(134,135,64,58,18,'#1ace8e')+
 at(82,120,stage.portrait('suzan'),-7,.53)+at(165,112,stage.portrait('rami'),8,.54)+at(247,62,stage.lion,-5,.53)+stars);
