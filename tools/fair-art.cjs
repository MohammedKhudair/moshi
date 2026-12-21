// Run with @iconify-json/fluent-emoji-flat installed. See assets/Fluent-Emoji-LICENSE.txt.
const fs=require('fs'),icons=require('@iconify-json/fluent-emoji-flat/icons.json').icons;
const folder='dist/assets/fair/';
fs.mkdirSync(folder,{recursive:true});
const paint=(name,inside,w=320,h=182)=>fs.writeFileSync(folder+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round">${inside}</svg>`);
const icon=(k,x,y,s,color)=>`<g transform="translate(${x-s/2} ${y-s/2}) scale(${s/32})">${color?icons[k].body.replace(/fill="#\w+"/g,'fill="'+color+'"'):icons[k].body}</g>`;
const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const label=(x,y,t,n=23,c='#243466')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${n}" font-weight="bold" font-family="Arial,sans-serif">${t}</text>`;
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const row=(keys,y=91,size=139)=>{const a=keys.split(' '),d=Math.min(size,300/a.length);return a.map((k,i)=>icon(k,160+(i-(a.length-1)/2)*d,y,d)).join('')};
const map={
 'open-day':'school balloon',parents:'woman man',stall:'convenience-store',drinks:'cup-with-straw glass-of-milk',races:'person-running chequered-flag',games:'soccer-ball game-die',cakes:'cupcake cupcake',coffee:'hot-beverage',tea:'teacup-without-handle',lemonade:'lemon cup-with-straw','orange-juice':'tangerine cup-with-straw',water:'droplet',milk:'glass-of-milk','mango-juice':'mango cup-with-straw',cola:'cup-with-straw',please:'folded-hands',want:'person-raising-hand',delicious:'face-savoring-food',cookies:'cookie cookie',pizza:'pizza',sandwiches:'sandwich sandwich',sweets:'lollipop candy',watermelon:'watermelon',each:'cupcake label',food:'sandwich pizza',buy:'shopping-bags',money:'money-bag',trainers:'running-shoe',trousers:'jeans','t-shirt':'t-shirt',pink:'pink-heart',yellow:'yellow-circle',brown:'brown-circle',team:'boy girl',spoon:'spoon',egg:'egg',running:'person-running',race:'person-running chequered-flag',hat:'top-hat',scarf:'scarf',coat:'coat',sky:'sun-behind-small-cloud',moon:'crescent-moon',chair:'chair',email:'e-mail',winner:'trophy','ice-cream':'ice-cream',first:'1st-place-medal',second:'2nd-place-medal',third:'3rd-place-medal',fourth:'sports-medal',rosette:'rosette',english:'open-book',maths:'abacus',science:'microscope',year:'calendar',month:'spiral-calendar',alphabet:'input-latin-uppercase',letter:'a-button-blood-type',biscuits:'cookie',dress:'dress',invitation:'love-letter',when:'calendar red-question-mark',time:'alarm-clock',visitors:'woman girl man',name:'label',design:'artist-palette',school:'school',friends:'boy girl',family:'woman girl man',kit:'jeans t-shirt running-shoe',
 odd0:'top-hat scarf coat',odd1:'girl ice-cream',odd2:'girl chair',odd3:'man cat',odd4:'crescent-moon cloud',odd5:'girl running-shoe',
 verse0:'beverage-box glass-of-milk droplet hot-beverage',verse1:'lemon cup-with-straw teacup-without-handle',verse2:'watermelon sandwich',verse3:'pizza candy cookie',verse4:'jeans coat',verse5:'scarf dress t-shirt'
};
for(const [w,iconsList] of Object.entries(map))paint(w,row(iconsList));
const skirt='<path d="M114 38H206L239 145Q162 169 81 145Z" fill="#5883ff" stroke="#364fb2" stroke-width="5"/><path d="M116 54H204M140 56L127 149M179 56L191 149" stroke="#a3dfff" stroke-width="7"/>';
const jumper='<path d="M125 27Q160 63 195 27L221 43L255 135L224 147L198 89V155H122V89L96 147L65 135L99 43Z" fill="#f66a70" stroke="#b63757" stroke-width="6"/><path d="M128 139H192M126 31Q160 74 194 31" stroke="#ffcb87" stroke-width="8" fill="none"/>';
paint('skirt',skirt);paint('jumper',jumper);
paint('verse4',icon('jeans',58,94,100)+'<g transform="translate(76 43) scale(.53)">'+jumper+'</g><g transform="translate(163 43) scale(.56)">'+skirt+'</g>');
for(const [j,k] of ['t-shirt','running-shoe','jeans'].entries())for(const p of ['l','y']){
 const c=p==='l'?['#ffbf28','#448bfd','#ff81ae'][j]:'#363352';
 paint(p+j,icon(p==='l'?'girl':'boy',64,79,84)+label(64,146,p==='l'?'Lina':'Yousif')+icon(k,211,91,135,c));
}
const months='January February March April May June July August September October November December'.split(' ');
function calendar(m,x,y,s){
 const n=months.indexOf(m),day=n<0;
 return `<g transform="translate(${x} ${y}) scale(${s})">`+box(-85,-66,170,144,16,'#244974')+box(-81,-64,162,136,14,'#fffbee')+box(-81,-64,162,40,12,'#fa626e')+
 list(2,i=>box(i*91-50,-76,10,26,5,'#34476d'))+label(0,-36,m,23,'white')+(day?label(0,45,['1st','2nd','3rd','4th'][['Sunday','Monday','Tuesday','Wednesday'].indexOf(m)],54):icon(['snowflake','snowflake','seedling','tulip','sun-behind-small-cloud','sun','sun','sun','fallen-leaf','fallen-leaf','cloud-with-rain','snowman'][n],0,21,81))+'</g>';
}
for(const m of months.concat(['Sunday','Monday','Tuesday','Wednesday']))paint(m.toLowerCase(),calendar(m,160,91,1));
for(let i=0;i<12;i+=3)paint('months'+i,list(3,j=>calendar(months[i+j],57+103*j,90,.58)));
paint('calendar',box(0,0,320,182,18,'#fff5dd')+label(160,50,'May',28)+list(4,i=>calendar(['Sunday','Monday','Tuesday','Wednesday'][i],43+78*i,111,.43)));
paint('scores',box(0,0,320,182,18,'#fff8df')+['Name English Maths','Yousif 78 60','Karim 55 65','Nadia 80 70','Tariq 63 75'].map((s,i)=>(i%2?box(5,i*35+4,310,33,8,'#d5f4ff'):'')+s.split(' ').map((w,j)=>label(60+j*101,i*35+28,w,20)).join('')).join(''));
function sky(color){
 return '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+color+'"/><stop offset="1" stop-color="#fffbe8"/></linearGradient></defs>'+box(0,0,320,182,0,'url(#sky)')+
 '<path fill="#ffffffbd" d="M-10 70Q-4 52 16 53A25 25 0 0 1 65 54Q86 54 90 70ZM235 96Q239 80 252 81A25 25 0 0 1 299 80Q317 78 329 96Z"/><path fill="#9ae476" d="M0 145Q57 107 200 146T320 130V182H0Z"/><path fill="#41c69e" d="M0 144Q84 178 216 145T320 140V182H0Z"/>'+
 '<ellipse cx="160" cy="165" rx="103" ry="9" fill="#13395029"/>';
}
function booth(title,items,accent){
 return box(55,34,9,115,4,'#965530')+box(256,34,9,115,4,'#965530')+box(56,17,208,17,8,accent)+
 list(10,i=>box(45+i*23,26,23,32,9,i%2?'#fff5ce':accent))+box(45,26,230,10,3,accent)+row(items,92,66)+
 box(43,119,234,44,7,'#91402e')+box(46,122,228,38,6,accent)+box(37,114,246,10,4,'#ffdf96')+label(160,151,title,24,'#fffce6');
}
const covers=[
 icon('school',157,98,150)+icon('balloon',54,67,83)+icon('party-popper',265,96,87)+box(86,131,150,33,16,'#623dcb')+label(161,155,'Open Day',24,'white'),
 booth('Class 4','cup-with-straw glass-of-milk teacup-without-handle','#167ba9'),
 booth('Class 3','cupcake pizza watermelon','#d14e5d'),
 icon('chequered-flag',247,72,115)+icon('person-running',144,98,146)+icon('stopwatch',55,111,72),
 icon('crescent-moon',50,56,65)+icon('running-shoe',166,116,126)+icon('red-question-mark',252,64,93),
 list(3,i=>{let h=[40,64,26][i];return box(41+80*i,166-h,78,h,5,['#3388d4','#e35063','#189778'][i])+label(80+80*i,161-h/2+5,['2nd','1st','3rd'][i],22,'white')+icon(['boy','girl','girl'][i],80+80*i,129-h,81)})+icon('sparkles',208,36,51),
 icon('open-book',151,103,154)+icon('pencil',242,81,98)+icon('star',64,53,59),
 icon('love-letter',147,96,157)+icon('party-popper',246,83,103)+icon('sparkles',60,62,65)];
covers.forEach((c,i)=>paint('lesson'+(i+1),sky(['#57d2ff','#89dffe','#ffb983','#84dfc3','#a090ee','#ffb0c1','#b3b5fb','#ffae97'][i])+c));
const face=fs.readFileSync('dist/assets/moshi.svg','utf8').replace(/^<svg[^>]*>/,'').replace('</svg>','');
const fair=icon('balloon',67,64,111)+icon('balloon',465,57,104)+
 '<g transform="translate(270 86) scale(.94)">'+face+'</g>'+
 '<g transform="translate(-21 86) scale(.84)">'+covers[2]+'</g><g transform="translate(292 86) scale(.84)">'+covers[1]+'</g>'+icon('sparkles',348,56,58);
paint('../banner3',fair,540,224);
paint('../unit3',sky('#ffaec4')+'<g transform="translate(0 24) scale(.592)">'+fair+'</g>');
