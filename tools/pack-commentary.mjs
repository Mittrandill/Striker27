import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

// This is an offline packer, given local
// takes and timestamps. Run it only for a new audio edition.
const project=fileURLToPath(new URL('../',import.meta.url))
const source=resolve(process.argv[2]||'tests/captures/booth28')
const reference=resolve(process.argv[3]||'tests/captures')
const root=join(project,'art/stadium')
const rate=24000
const json=file=>JSON.parse(readFileSync(file,'utf8'))
const additions=json(join(source,'takes.json'))
const originals=json(join(reference,'announcer-source.json'))
const summary=json(join(reference,'voice-metrics.json'))
const originalBook=json(join(source,'original.json'))
const duration=n=>Number((n/rate).toFixed(4))
const buffer=f=>Buffer.from(f.buffer,f.byteOffset,f.byteLength)
const soft=x=>Math.abs(x)<.66?x:Math.sign(x)*(.66+.15*Math.tanh((Math.abs(x)-.66)/.15))
const decode=path=>{
 const result=execFileSync('ffmpeg',['-loglevel','error','-nostdin','-i',path,'-vn','-ac','1','-ar',String(rate),'-f','f32le','-'],{windowsHide:true,maxBuffer:24000000})
 return new Float32Array(result.buffer,result.byteOffset,result.byteLength/4)
}
function candidate(key,take,index){
 const samples=decode(join(source,key+'-'+index+'.mp3'))
 // Estimate active speech in 10 ms windows, with space at both ends
 // for the attack, consonants and release. Avoid truncating short names.
 const block=rate/100
 const levels=[]
 let peak=0
 for(let i=0;i<samples.length;i+=block){
  let energy=0
  for(let j=i;j<i+block&&j<samples.length;j++){
   const v=samples[j]
   peak=Math.max(Math.abs(v),peak)
   energy+=v*v
  }
  levels.push(Math.sqrt(energy/block))
 }
 const top=Math.max(...levels),threshold=Math.max(.0014,.016*top)
 const start=Math.max(0,(levels.findIndex(v=>v>threshold)-5)*block)
 const end=Math.min(samples.length,(levels.findLastIndex(v=>v>threshold)+8)*block)
 assert.ok(top>.002&&end-start>.16*rate&&peak<4,key+' empty or invalid audio')
 const loud=levels.filter(v=>v>top*.074)
 const rms=Math.sqrt(loud.reduce((n,v)=>n+v*v,0)/loud.length)
 let gap=0,quiet=0
 for(const v of levels.slice(start/block,end/block)){
  quiet=v<threshold?quiet+1:0
  gap=Math.max(gap,quiet)
 }
 const d=duration(end-start),cut=samples.subarray(start,end)
 const target=take.d??d
 const score=d+Math.max(0,gap-22)*.024+Math.max(0,d-target-.1)+
  Math.max(0,target-d-.4)*1.9+Math.max(0,peak/rms-6)*.078+
  (levels[0]>top*.48?.28:0)+(levels.at(-1)>top*.32?.3:0)
 return {cut,start,end,rms,peak,gap,d,score,index}
}
const input=[],lines={},calls={},report={}
let cursor=0
function silence(ms){
 const samples=Math.floor(rate*ms/1000)
 input.push(Buffer.alloc(samples*4))
 cursor+=samples
}
function append(key,samples,gain,entry){
 const start=duration(cursor)
 const data=new Float32Array(samples.length)
 for(let i=0;i<data.length;i++){
  const k=Math.min(1,i/264,(data.length-1-i)/630)
  data[i]=soft(samples[i]*gain)*(k*k*(3-2*k))
 }
 input.push(buffer(data))
 cursor+=data.length
 const end=duration(cursor)
 lines[key]=[start,end]
 calls[key]={...entry,start,end}
 silence(98)
}
const impact=/^(shot|head|volley|chip|post|save|parry|power|penalty|footSave|penSave|break|closeRange|offLine|placed|lateSave|rush|backPost|lastPass)/
const goals=/^(cutGoal|goal[23]?|lead2?|equal2?|away2?|late2?|own|headGoal|reboundGoal|chipGoal|penGoal|brace2?|triple|comeback|closeGap|longGoal|lateTie|postIn|lateWinner)$/
function level(key,w){return goals.test(key)?.226:impact.test(key)?.202:w==='s'?.177:.161}
silence(80)
// Retain the exact source and offsets of the first edition. Encoding from
// the original takes avoids a second lossy pass on those recordings.
for(const [key,entry] of Object.entries(originalBook.calls)){
 const {w,takes}=originals[key]
 const n=takes.findIndex(t=>t.id===entry.generation)
 assert.ok(n>=0,key)
 const {start,end,rms}=summary[key][n]
 const bytes=readFileSync(join(reference,'s27-'+key+n+'.f32'))
 const samples=new Float32Array(bytes.buffer,bytes.byteOffset+4*start,end-start)
 append(key,samples,level(key,w)/Math.max(.04,rms),entry)
 assert.deepEqual(lines[key],[entry.start,entry.end])
}
for(const [key,entry] of Object.entries(additions)){
 assert.ok(/^[a-zA-Z]+\d*$/.test(key)&&!Object.hasOwn(calls,key),key)
 const {w,text,takes}=entry
 assert.ok(text&&takes.length&&['s','a'].includes(w),key)
 const possible=takes.map((t,i)=>candidate(key,t,i))
 const {cut,rms,index}=possible[entry.pick]||possible.slice().sort((a,b)=>a.score-b.score)[0]
 const voice=level(key,w)
 append(key,cut,voice/Math.max(.012,rms),{speaker:w,generation:takes[index].id,text})
 report[key]={index,takes:possible.map(({cut,...metrics})=>metrics)}
}
const manifest={...originalBook,duration:duration(cursor),calls}
writeFileSync(join(source,'review.json'),JSON.stringify(report,null,1)+'\n')
const out=Object.entries(lines).map(([key,[s,e]])=>' '+key+':['+s+','+e+']').join(',\n')
const staging=join(source,'broadcast.mp3')
execFileSync('ffmpeg',['-loglevel','error','-nostdin','-y','-f','f32le','-ar',String(rate),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','80k',staging],{input:Buffer.concat(input),windowsHide:true})
if(process.argv.includes('--apply')){
 writeFileSync(join(root,'spiker.mp3'),readFileSync(staging))
 writeFileSync(join(project,'src/broadcast-cues.js'),'// Mono, seconds from the start of art/stadium/spiker.mp3.\nexport const lines={\n'+out+'\n}\n')
 writeFileSync(join(root,'voices.json'),JSON.stringify(manifest,null,1)+'\n')
 const captions=Object.fromEntries(Object.entries(calls).map(([key,entry])=>[key,entry.text]))
 writeFileSync(join(project,'src/broadcast-text.js'),'// Caption text shares the keys of the two recorded voices.\nexport const broadcastText='+JSON.stringify(captions,null,1)+'\n')
}
console.log({total:Object.keys(calls).length,analyst:Object.values(calls).filter(q=>q.speaker==='a').length,seconds:duration(cursor)})
