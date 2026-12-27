// Supply the two original SoccerNet-Echoes ASR files from the links in
// commentary.md. Only timings and counts are printed, never transcript text.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const halves=process.argv.slice(2)
assert.equal(halves.length,2,'node tools/measure-commentary.mjs 1_asr.json 2_asr.json')
const median=series=>{
 const values=[...series].sort((a,b)=>a-b),n=values.length
 return +((values[(n-1)>>1]+values[n>>1])/2).toFixed(2)
}
for(const [index,file] of halves.entries()){
 const {segments}=JSON.parse(readFileSync(file,'utf8'))
 const clips=Object.values(segments).sort((a,b)=>a[0]-b[0])
 const counts=clips.map(([, ,text])=>text.trim().split(/\s+/).length)
 const lengths=clips.map(([start,end])=>end-start)
 const spaces=clips.slice(1).map(([start],i)=>start-clips[i][1])
 console.log({
  half:index+1,from:clips[0][0],to:clips.at(-1)[1],count:clips.length,
  words:counts.reduce((a,b)=>a+b,0),medianWords:median(counts),
  medianSegmentSeconds:median(lengths),short:counts.filter(n=>n<=3).length,
  gaps3s:spaces.filter(n=>n>=3).length,gaps6s:spaces.filter(n=>n>=6).length
 })
}
