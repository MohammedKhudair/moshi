// Run from repository root with node tools/check_quest_audio.cjs.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const flush=()=>new Promise(resolve=>setImmediate(resolve))
const tracks=['clues','lagoon','stars','trail']
function checkPlaylist(){
 const window={},child={},data={}
 vm.runInNewContext(fs.readFileSync('dist/quest/host.js','utf8'),{
  window,data,$:()=>({contentWindow:child}),moshiTales:{applies:()=>true},step:0,
  current:()=>({learn:[]}),document:{documentElement:{classList:{contains:()=>false}}}
 })
 const connect=()=>window.MoshiQuest.connect(child)
 let last,host
 for(let cycle=0;cycle<10;cycle++){
  const names=[]
  for(let i=0;i<4;i++){
   host=connect()
   const {name,gain}=host.music
   assert.notEqual(name,last)
   assert(gain>.43 && gain<.47)
   assert(fs.existsSync('dist/music/'+name+'.mp3'))
   data.gardenQuest.checkpoint={version:1}
   data.gardenQuest=JSON.parse(JSON.stringify(data.gardenQuest))
   assert.equal(connect().music.name,name)
   data.gardenQuest.checkpoint=null
   last=name
   names.push(name)
  }
  assert.deepEqual(names.sort(),tracks)
 }
 return host
}
const host=checkPlaylist()
async function checkDevice(navigator,expected){
 let finale=false,level,release,downloads=0,loops=0,voice
 const gains=[]
 const waiting=new Promise(resolve=>release=resolve)
 class AudioContext {
  resume(){return Promise.resolve()}
  createGain(){
   const gain={setTargetAtTime(v){this.value=v;if(this===gains[0])level=v}}
   gains.push(gain)
   return {gain,connect(){}}
  }
  createBufferSource(){
   return {connect(){},start(){if(this.loop)loops++;else voice=this},stop(){}}
  }
  async decodeAudioData(){return {duration:3}}
 }
 const document={addEventListener(name,cb){this[name]=cb},querySelectorAll(){return []}}
 const sound=vm.runInNewContext(fs.readFileSync('dist/quest/sound.js','utf8')+';sound',{
  window:{AudioContext},navigator,document,host,cancelAnimationFrame(){},
  $:s=>s==='#card'?{classList:{contains:()=>finale}}:{open:false},
  fetch:async file=>{
   assert(fs.existsSync('dist/quest/'+file))
   if(file.startsWith('../music/')){
    assert.equal(file,'../music/'+host.music.name+'.mp3')
    if(++downloads===1)throw Error('interrupted download')
   }
   if(file.endsWith('guide-emma.mp3'))await waiting
   return {ok:true,arrayBuffer:async()=>file}
  }
 })
 sound.load(JSON.parse(fs.readFileSync('dist/quest/audio/guide-emma.json')))
 const question=sound.speak('q0')
 await flush()
 assert.equal(loops,0)
 document.touchend()
 sound.unlock()
 await flush()
 assert.equal(downloads,2)
 assert.equal(loops,1)
 assert.equal(gains[1].value,host.music.gain)
 assert.equal(level,expected,'do not duck music while waiting for voice data')
 release()
 await flush()
 assert.equal(level,.12)
 voice.onended()
 assert(await question)
 assert.equal(level,expected)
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
}
async function check(){
 await checkDevice({userAgent:'Mozilla/5.0 (X11; Linux x86_64)'},.40)
 await checkDevice({userAgent:'Mozilla/5.0 (iPad; CPU OS 17_0) Mobile/15E148'},.40)
 await checkDevice({userAgent:'Mozilla/5.0 (Linux; Android 14; Tablet) Safari/537.36'},.40)
 await checkDevice({userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Mobile/15E148'},.60)
 await checkDevice({userAgent:'Mozilla/5.0 (Linux; Android 14) Mobile Safari/537.36'},.60)
 await checkDevice({userAgentData:{mobile:true},userAgent:''},.60)
 console.log('PASS phone 60%, desktop and tablet 40%, speech 12%, celebration 32%, shuffle, resume and retry')
}
check().catch(error=>{console.error(error);process.exitCode=1})
