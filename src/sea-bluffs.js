import {T,sin,cos,random,quality,finish} from './engine.js'
import {plantGrove} from './groves.js'
import {foreshore} from './foreshore.js'
import {tideStone} from './tide-rock.js'

const stone=['escarpment','scree','kelp']
const colours=[
 ['#c9d4d5','#bad1e5','#afb9bc','#d4e5e4'],
 ['#d6cdbb','#c5c7bf','#e6d9c4','#d7bba3'],
 ['#dcd4b5','#eae0c8','#fff5d8','#b9ccaa']
]
export function bluffs(side,instances,trees,sample,contact){
 const group=new T.Group()
 const lists=[[],[],[]]
 for(const {x,y,z,w,h,d,key,kind,angle} of foreshore(side)){
  const colour=colours[kind][Math.floor(random(key-81)*4)]
  lists[kind].push([x,y,z,w,h,d,colour,angle])
 }
 for(let j=0;j<3;j++){
  const kind=stone[j]
  const rock=tideStone(group,0,0,0,1,1,1,263+j*19+side,kind,quality&&j===0?2:1)
  const bank=instances(rock.geometry,lists[j],finish(kind))
  bank.name='Kıyı taşı'
 }
 // Low wind-pruned thickets settle just above the salt line.
 for(let i=0;i<(quality?156:91);i++){
  const k=i+2183*side,u=(random(k+614)-.5)*101.51
  const v=3.24+random(k+11)*6.247
  const patch=.71+.329*sin(u*.317)+.121*cos(v*13.291)
  if(patch<.623)continue
  const [x,y,z]=sample(u,v)
  if(y<.129||y>4.7)continue
  const w=plantGrove(trees,x,y,z,k,6,random,(.416+.489*patch)*(.62+.351*random(k+733)))
  contact(u,v,w,.387)
 }
}
