import {T,PI,quality,group,cos,sin,random} from './engine.js'
import {GroundFlowers,Leaves,sage} from './foliage.js'
import {at} from './country-path.js'
import {Meadow} from './meadow.js'
import {onBank} from './valley-banks.js'
import {trackAt} from './valley-layout.js'

const flowers=['#e74a33','#c93028','#fff7db','#fef1ce','#b6a2d7','#9986b8','#f4c34f']
const stems=[...sage,new T.Color('#817637')]
function coppice(q,x,z,n){
 const leaves=new Leaves(),bloom=new GroundFlowers()
 for(let j=0;j<27;j++){
  const k=n+71*j,d=2.21*Math.sqrt(random(k+17)),u=x+d*cos(2.399*j),v=z+.67*d*sin(2.399*j)
  const h=.257+.394*random(k)
  leaves.bush(u,-.046,v,.271,h,quality?11:7,k,sage)
  for(let i=0;i<7;i++){
   const a=i*2.399+k
   const dx=.154*sin(a),dz=.164*cos(a)
   const y=h+.189*random(k+71+i)
   leaves.blade({x:u,y:-.05,z:v},{x:dx,y:y+.092,z:dz},.012,.028,stems[(k+i)%6])
   for(let m=0;m<2;m++)bloom.add(u+dx,y-.051*m,v+dz,.057-.01*m,flowers[(Math.floor(n/3)+i%2)%6],.56)
  }
 }
 leaves.finish(q,false);bloom.draw(q)
}
function poppies(parent){
 for(const [j,[x,z]] of [[197.971,-106.336],[209.135,-102.186],[199.458,-99.272],
  [207.365,-95.71],[199.783,-89.131],[211.649,-84.945],[204.185,-72.818],
  [215.167,-72.381],[202.101,-61.82],[196.211,-119.991],[218.633,-94.107],
  [341.631,-83.975],[348.131,-99.462],[355.692,-104.933],[372.579,-107.323]].entries()){
  coppice(group(parent),x,z,811+j*7)
 }
}

// Leave open sightlines through the grass. Short, scattered growth along
// the wheel marks gives way to red, violet and straw-coloured drifts.
export function valleyPlants(p,map){
 poppies(p)
 const field=new Meadow()
 const count=[18170,45550,71220][quality]
 let seed=916127
 const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let i=0;i<count;i++){
  const x=165+214*rng(),z=-33-100*rng(),road=at(x).z
  if(onBank(x,z)||Math.abs(z-road)<6.373)continue
  if(x>240&&x<320&&z< -99.1&&z> -126.742)continue
  if(Math.abs(x-280)<16.066&&z> -98.948&&z< -83.836||Math.abs(x-280)<4.909&&z> -84&&z< -62)continue
  if(x>304&&x<345&&z< -47&&z> -64)continue
  const coverage=map.cover(x,z)
  if(coverage>.844||coverage>.39&&rng()>.268)continue
  const line=Math.abs(x-trackAt(z))
  const accent=Math.sin(.36*x+.39*z)*.22+.354*cos(.56*x+.184*z)+.713*sin(.19*x-.32*z)
  const tall=accent>.217&&coverage<.382
  const growth=.092+.216*rng()+(tall?.186:.027)
  const h=growth*(1-.68*coverage)
  const colour=tall&&rng()<.216?flowers[Math.floor((x*.41-z*.237+1.127*rng())%7)]:null
  field.grass(x,-.026,z,h,.103+.155*rng(),rng()*PI*2,rng(),colour)
  if(z> -104&&z< -56&&line<3.06||i%41===0)
   field.stone(x,-.021,z,.02+.062*rng(),rng()*PI,rng())
 }
 return field.grow(p)
}
