import {T,PI,scene,box,cyl,mesh,finish,blob,random,sin,cos,poster,canvasMat} from './engine.js'
import {clad} from './house-fabric.js'
import {deckChair} from './beach-chairs.js'
import {fixedLamp} from './street-lights.js'
import {surface} from './harbour.js'

// Align underwater lighting with the four flush lamps in pool-shading.
// Use the same footprint as the swimmer entry and family garden walls.
const colours=['#1d7776','#bc5e40','#366a90']
const marks=new WeakMap()
function tile(){
 if(!marks.has(scene))marks.set(scene,canvasMat(512,144,(c,w,h)=>{
  c.fillStyle='#fbf6e8';c.fillRect(0,0,w,h)
  c.strokeStyle=c.fillStyle='#235365';c.lineWidth=7
  c.strokeRect(6,6,w-12,h-12)
  c.textAlign='center';c.font='bold 115px Arial'
  c.fillText('1,40 m',256,110)
 },false))
 return marks.get(scene)
}
function ladder(fine,x,z){
 const chrome=finish('polished','#ebf0f6'),seal=finish('enamel','#243e4a')
 for(const sign of [-1,1]){
  const u=x+.314*sign
  const bends=Array.from({length:15},(_,i)=>{
   const a=PI*i/14
   return new T.Vector3(u,.279+.413*sin(a),z+.272*cos(a))
  })
  bends.unshift(new T.Vector3(u,.117,z+.272))
  bends.push(new T.Vector3(u,.026,z-.272))
  const rail=new T.TubeGeometry(new T.CatmullRomCurve3(bends),24,.029,9,false)
  mesh(fine,rail,chrome,0,0,0)
  cyl(fine,.081,.084,.027,u,.153,z+.272,seal,16)
  cyl(fine,.053,.079,.047,u,.186,z+.272,chrome,16)
  cyl(fine,.036,.051,.023,u,.216,z+.272,chrome,16)
 }
 box(fine,.636,.052,.172,x,.113,z-.272,chrome,.016)
 for(const t of [-1,0,1])box(fine,.559,.01,.022,x,.141,z-.272+t*.04,seal)
}

export function poolDeck(world,{q,bank,shell,fine,wall,lot}){
 const {u,v,b,style}=lot
 const x=4.55,z=4.545
 const tones=['#946047','#855334','#965c3e','#895339']
 const variant=style%3
 for(let j=0;j<31;j++){
  const tint=tones[Math.floor(4*random(3*j+style))]
  const timber=finish('driftwood',tint)
  const a=1.213+j*.22
  // End the boards at the coping so they never show through a trough.
  if(Math.abs(a-z)>1.937)clad(shell,6.461,.096,.215,4.507,.018,a,timber)
  else{
   box(shell,.522,.096,.215,1.524,.018,a,timber)
   box(shell,.47,.096,.215,7.557,.018,a,timber)
  }
 }
 surface(false,{parent:q,bank,x,z})
 wall(x,z,5.94,3.693,false)
 const edge=finish('stonework','#eee0bc'),stone=finish('marble','#f3eee0'),seal=finish('enamel','#315c5c')
 for(const s of [-1,1]){
  box(shell,6.052,.096,.26,x,.083,z+s*1.787,edge)
  box(shell,.251,.096,3.41,x+s*2.908,.083,z,edge)
  for(let j=0;j<12;j++)clad(shell,.497,.068,.274,x+(j-5.5)*.504,.114,z+s*1.788,j%4===1?edge:stone)
  for(let j=0;j<7;j++)clad(shell,.274,.068,.465,x+s*2.916,.114,z+(j-3)*.472,j%5===2?edge:stone)
  box(shell,6.131,.018,.061,x,.068,z+s*1.96,seal)
  for(let j=-1;j<=1;j++)box(fine,6.122,.009,.008,x,.081,z+s*1.96+j*.016,stone)
  for(const a of [-1,1])fixedLamp(scene,u+(x+a*1.57)*b,.186,v+(z+s*1.534)*b,.719,2.801)
  const mark=poster(fine,.454,.131,x+.749,.1498,z+1.792*s,tile())
  mark.rotation.set(-PI/2,0,s<0?PI:0)
 }
 ladder(fine,x-2.15,z+1.517)
 for(const s of [-1,1]){
  const a=4.425+1.545*s,d=7.144
  deckChair(bank,a,.066,d,colours[variant],s)
  blob(fine,a,.069,d,3.282,1.263,.681)
  wall(a,d,2.18,.82,false)
  const cx=u+a*b,cz=v+d*b
  world.hotSpot(cx,cz,'parkseat','Havuz kenarında uzan',1.41)
  const spot=world.hot.at(-1)
  spot.restPlace='Cedar'
  spot.lounge={cx,cz,y:.066,angle:b*PI/2,side:1}
 }
}
