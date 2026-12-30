// Checkpoints contain only exercise state, without audio, DOM nodes or personal information.
const host = window.parent.MoshiQuest?.connect(window)
const allQuestions = qs.map((_,i)=>i)
const definitions = [
 ['AGE','COMPREHENSION.AGE'],['LISTEN','LISTEN.DESCRIPTION'],['GRADE','COMPREHENSION.GRADE'],
 ['SISTER','VOC.FAMILY'],['SPORT','VOC.SPORTS'],['MATCH','VOC.SCHOOL'],['ORDER','GRAMMAR.ORDER']
].map(([key,skill])=>({id:'U01-L01-'+key,skill,version:1}))
let canSave=true
function snapshot(result){
 const state = {version:1,mode,route,slot,history,last,attempts,level,matched,picked,pool,
    marked:selected?[selected.dataset.side,selected.dataset.pair]:null,solved:finished}
 canSave=host.store(JSON.parse(JSON.stringify(state)),result)
}
function restore(){
 const state=host.checkpoint
 if(!state || state.version!==1 || !Array.isArray(state.route) ||
    !['play','review'].includes(state.mode) || !allQuestions.includes(state.route[state.slot])){
   slot=Math.min(host.start,qs.length-1)
   exercise()
   return
 }
 ;({mode,slot,route,history,last}=state)
 if(state.solved){finished=true;next();return}
 exercise(state)
}
function restoreQuestion(state){
 attempts=state.attempts
 level=state.level
 if(level)$('#helpText').textContent=level===1?'نتذكّر سوا':level===2?'حلّها معي':'ساعدني أكثر'
 if(attempts) $('.extra').insertAdjacentHTML('afterbegin',btn('memory',icon('book',21)+'تذكّر الحكاية','memory'))
 if(!q.options&&num===5){
   for(const i of state.matched)connectPair(...$$('[data-pair="'+i+'"]'))
   if(state.marked)selectPair($('[data-side="'+state.marked[0]+'"][data-pair="'+state.marked[1]+'"]'))
   q.memory=friendsTale.id(['school','classroom','rules'][[0,1,2].find(j=>!matched.includes(j))])
   document.fonts.ready.then(lines)
 }
}
function leaveQuest(){
 turn++
 sound.stop()
 if(!card.classList.contains('finale')) snapshot()
 host.leave()
}
function askExit(){
 if(card.classList.contains('finale')) return leaveQuest()
 snapshot()
 openPanel('نكمل بعدين؟',kitty()+'<p>'+(canSave?'حفظت مكانك على هذا الجهاز.':'تعذّر حفظ مكانك على هذا الجهاز.')+'</p><div class="row">'+btn('close',icon('play')+'نكمل اللعب','primary')+btn('leave',icon('door')+'خروج','soft')+'</div>','exit')
}
