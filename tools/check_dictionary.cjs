// Run from the project root with Node. Every published word needs art,
// three examples and recordings with a start/end pair for each spoken word.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({});
for(const file of ['content','school','examples','speech','timing','meanings','fair-audio','open-day','revision-audio','revision','trip-audio','trip']){
  vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8'),context,{filename:file+'.js'});
}
const {units,wordBank,wordExamples,speech,wordTimes}=vm.runInContext(
  '({units:[schoolLessons,worldLessons,openDay.lessons,revision.lessons,trip.lessons],wordBank,wordExamples,speech,wordTimes})',context);
function audio(text){
  const id=speech[text];
  assert(Number.isInteger(id),text);
  assert(fs.statSync('dist/audio/'+id+'.mp3').size>0,text);
  const pairs=wordTimes[id];
  assert.equal(pairs.length,text.trim().split(/\s+/).length*2,text);
  for(let j=0;j<pairs.length;j+=2){
    assert(pairs[j]>=0 && pairs[j]<pairs[j+1],text);
    if(j)assert(pairs[j]>=pairs[j-1],text);
  }
}
const norm=s=>s.toLowerCase().replace(/’/g,"'");
const used=new Set();
for(const unit of units)for(const lesson of unit)for(const [word,meaning] of lesson.words){
  const key=word==='walk'&&meaning==='نزهة'?'walk-noun':word;
  const [art,exampleIds]=wordBank[key];
  assert(art);
  audio(word);
  assert.equal(exampleIds.length,3);
  const sentences=new Set();
  for(const id of exampleIds){
    const [text,translation,illustration]=wordExamples[id];
    assert(translation && illustration && norm(text).includes(norm(word)),text);
    audio(text);
    sentences.add(text);
    used.add(id);
  }
  assert.equal(sentences.size,3,word);
}
assert.equal(used.size,wordExamples.length);
console.log('Checked '+used.size+' illustrated examples and their word timings.');
