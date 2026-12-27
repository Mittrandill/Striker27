import data from '../models/people/studio.gz'
import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js'
import {eyes,complexions,pigments,playerStyle} from './player-style.js'

let atlas
function faceLibrary(){
 if(atlas)return atlas
 const bytes=gunzipSync(data)
 const size=new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true)
 const {faces,targets,version}=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+size)))
 if(version!==1)throw Error('Desteklenmeyen yüz verisi')
 const start=bytes.byteOffset+4+size
 const points=(at,count)=>new Int16Array(bytes.buffer,start+at,count/2)
 for(const face of faces){
  for(const [key,ref] of Object.entries(face.points))face.points[key]=points(...ref)
  face.scalp=new Uint8Array(bytes.buffer,start+face.scalp[0],face.scalp[1])
 }
 for(const pair of Object.values(targets))for(const end of pair)for(const ref of Object.values(end)){
  ref[1]=points(ref[1],ref[2])
 }
 return atlas={faces,targets}
}

const sculpts={
 sweep:'man',side:'mechanic',quiff:'businessman',spikes:'hiker',messy:'hiker',
 curls:'teen-character',fringe:'teen-girl',waves:'business-woman',rope:'female-athlete',knot:'woman-in-sweater'
}
const cuts={
 part:'short01',crop:'short02',taper:'short03',buzz:'short04',
 bow:'rehmanpolanski_hair_bun_brown',pony:'ponytail01'
}
const necks={caucasian:'e1a784',asian:'cc9e81',african:'4d3123'}

// Build a lightweight recipe for the same fittedHead path as the rest
// of the cast. Each actor owns their positions, expression weights and
// materials. The shared atlas and NPC pack are never modified.
export function playerHead(input,age=19){
 const s=playerStyle(input)
 const {faces,targets}=faceLibrary()
 const f=faces[s.face]
 const changes=[]
 for(const [key,pair] of Object.entries(targets)){
  const n=s[key]
  if(n)changes.push([Math.abs(n)/3000000,pair[+(n>0)]])
 }
 function position(key){
  const source=f.points[key]
  if(!source)return
  const a=new Float32Array(source.length)
  for(let i=0;i<a.length;i++)a[i]=source[i]*.00002
  for(const [amount,t] of changes){
   const range=t[key]
   if(!range)continue
   const [start,move]=range
   for(let j=0;j<move.length;j++)a[j+start]+=amount*move[j]*f.scale[(start+j)%3]
  }
  return a
 }
 const [, ,map,tone,tint,skin]=complexions[s.skin]
 const brow='eyebrow'+String(s.brows).padStart(3,'0')
 const parts=[
  ['head','skin','young_'+map+'_male'],['eyes','high-poly',eyes[s.iris][2]],
  ['brows',brow,brow],['lashes','eyelashes01','eyelashes01'],['teeth','teeth_base','teeth_base']
 ]
 const {cut}=s
 if(sculpts[cut])parts.push(['sculpt',sculpts[cut]])
 if(cuts[cut])parts.push(['hair',cuts[cut],cuts[cut]])
 return {
  age,female:false,parts,position,cap:f.scalp,level:f.level,scale:f.scale,
  style:s,flip:s.flip,axis:f.axis,volume:f.volume,cut,col:pigments[s.color][1],
  beard:s.beard,whiskers:pigments[s.linked?s.color:s.beardColor][1],iris:eyes[s.iris][1],
  skin,tone,tint,neck:necks[map]
 }
}
