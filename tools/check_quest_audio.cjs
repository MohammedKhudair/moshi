// Run from repository root with node tools/check_quest_audio.cjs.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const flush=()=>new Promise(resolve=>setImmediate(resolve))
let finale=false,level,release,downloads=0,loops=0,voice
const waiting=new Promise(resolve=>release=resolve)
class AudioContext {
 resume(){return Promise.resolve()}
 createGain(){return {gain:{setTargetAtTime(v){level=v}},connect(){}}}
 createBufferSource(){
  return {connect(){},start(){if(this.loop)loops++;else voice=this},stop(){}}
 }
 async decodeAudioData(){return {duration:3}}
}
const document={addEventListener(name,cb){this[name]=cb},querySelectorAll(){return []}}
const sound=vm.runInNewContext(fs.readFileSync('dist/quest/sound.js','utf8')+';sound',{
 window:{AudioContext},document,cancelAnimationFrame(){},
 $:s=>s==='#card'?{classList:{contains:()=>finale}}:{open:false},
 fetch:async file=>{
  if(file.endsWith('garden.mp3')&&++downloads===1)throw Error('interrupted download')
  if(file.endsWith('guide-emma.mp3'))await waiting
  return {ok:true,arrayBuffer:async()=>file}
 }
})
async function check(){
 sound.load(JSON.parse(fs.readFileSync('dist/quest/audio/guide-emma.json')))
 const question=sound.speak('q0')
 await flush()
 assert.equal(loops,0)
 document.touchend()
 sound.unlock()
 await flush()
 assert.equal(downloads,2)
 assert.equal(loops,1)
 assert.equal(level,.40,'do not duck music while waiting for voice data')
 release()
 await flush()
 assert.equal(level,.12)
 voice.onended()
 assert(await question)
 assert.equal(level,.40)
 finale=true
 sound.stop()
 assert.equal(level,.32)
 const award=sound.speak('garden-award')
 await flush()
 assert.equal(level,.12)
 voice.onended()
 assert(await award)
 assert.equal(level,.32)
 assert.equal(loops,1)
 console.log('PASS delayed voice, touch retry, one music loop, exercise, speech and celebration levels')
}
check().catch(error=>{console.error(error);process.exitCode=1})
