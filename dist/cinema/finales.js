// Original lesson offsets keep saved progress, question IDs and tests compatible.
const finales={
  1:{
    name:'استوديو موشي',symbol:'🎨',route:'studio',badge:'فنّان المدرسة',
    title:'Our School Rules',scenes:schoolScenes,stage:schoolStage,
    starts:[0,1],projectAt:6,phases:4,voice:'school',score:'bell',
    words:{
      hello:'مرحبًا',my:'لي',classroom:'الصفّ',yes:'نعم',ill:'سوف',try:'أحاول',
      welcome:'أهلًا بك',our:'خاصّتنا',school:'مدرسة',we:'نحن',class:'الصفّ',friends:'أصدقاء',
      walk:schoolScenes[0].lessonClips?'امشِ':'نمشي',help:'ساعد',make:'اصنع',poster:'ملصق',about:'عن',rules:'قواعد',your:'الخاص بك',
      do:'للتأكيد',not:'لا',drop:'ترمِ',litter:'النفايات',be:'تكون',late:'متأخّرًا',wear:'ارتدِ',
      uniform:'الزيّ المدرسي',pupils:'التلاميذ',push:'تدفع'
    }
  },
  2:{
    name:'سينما موشي',symbol:'🎬',route:'cinema',badge:'مستكشف القصص',
    title:'The Lion and the Mouse',scenes:lionScenes,stage:lionStage,
    starts:[0,2,5,7],phases:4,voice:'act',score:'forest',
    moral:'حتى الصغير يستطيع مساعدة الكبير!'
  }
};
