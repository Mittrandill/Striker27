import {registrations,mallSlots} from './motor-pool.js'
import {cityLift,towerSlots,liftWalk,liftRoad} from './civic-sites.js'
import {ringAt,ringLength} from './road-plan.js'
import {cityLoop,Route,offset} from './municipal-routes.js'
import {at as country} from './country-path.js'

const {PI,abs,cos,sin,min,max,hypot}=Math
const eastSlot=name=>mallSlots.find(a=>a.name===name)
const vine=(id,slot)=>slot?towerSlots.find(a=>a.name===slot):
 {...cityLift,name:'P−'+String(id).padStart(3,'0'),height:-2.44}
const pair=(id,home,work,other={})=>({id,home,work,...other})
const registered=id=>registrations.get(id).bay
const plan=[]
// The edge of the old town and the long-stay side of Altis are the
// residential parking areas. A space stays reserved when the owner is out.
for(const [id,key] of [[200],[201,'B04'],[202],[203,'B02'],[244,'C05'],[245,'B07'],[323,'C07'],[322,'C01']]){
 plan.push(pair(id,key?eastSlot(key):vine(id),registered(id)))
}
for(const id of [242,248,249,250,251])plan.push(pair(id,vine(id),registered(id)))
for(const [id,key] of [[220],[214],[219,'A2'],[666,'C2'],[664,'A3'],[209,'C3'],[212]]){
 plan.push(pair(id,registered(id),vine(id,key)))
}
// The three retired neighbours occasionally visit Cypress in daylight.
// The visitor space is empty during the rest of the week.
for(const [i,id] of [238,217,210].entries()){
 const base=vine(id)
 plan.push(pair(id,base,base,{visit:registered(id),index:i}))
}
for(let i=0;i<10;i++){
 const id=800+i,k=i/2
 const bay=i%2?vine(id):{name:'Kulüp '+[1,3,4,6,9][k],area:'Kulüp',x:k===4?-76.14:-67.95,
  z:-26.6-[0,2,3,5,1][k]*3,yaw:k===4?PI:0,length:5.32,width:3}
 plan.push(pair(id,bay,null,{motorist:true}))
}
export const parkingPlan=new Map(plan.map(a=>[a.id,a]))

const pos=(x,z)=>({x,z})
const cross=(x,z=-26)=>cityLoop.nearest(pos(x,z))
const points=(...pairs)=>pairs.map(x=>pos(...x))
const onRing=new Route(Array.from({length:210},(_,i)=>ringAt(64-ringLength*i/210,-1.73)),true)
const inTown=b=>!['Altis','Cypress','Vine'].includes(b.area)

export function handover(b){
 if(b.area==='Vine')return {...liftWalk}
 const p=offset(b,.09,b.d!=null?1.43:-1.316)
 return pos(p.x,p.z)
}

function edge(b,out){
 const k=out?1:-1
 const d=cityLoop.nearest(b)
 const curve=[b,offset(b,1.273*k),offset(b,2.764*k,-.389),offset(b,4.192*k,-1.471),offset(b,5.938*k,-2.649)]
 return {d:d+8.937*k,path:out?curve:curve.reverse()}
}

// B1 receives a car from the street before the automated lift stores it.
// The driver leaves on the pavement beside the call panel.
const eastTurn=cityLoop.nearest(liftRoad)
function tower(out){
 // Leave room for the rear axle before turning. Both curves join the
 // northbound lane tangentially, outside the pedestrian entrance.
 const {x,z}=cityLift
 return out?{d:eastTurn+7.1,path:points([x,z],[x+2.71,z],[154.82,z],[157.18,z-.15],[159.12,z-.82],[160.56,z-2.35],[160.87,z-4.51])}:
 {d:eastTurn-7.1,path:points([160.87,z+4.51],[160.56,z+2.35],[159.12,z+.82],[157.18,z+.15],[154.82,z],[x+2.71,z],[x,z])}
}

function campus(b,out){
 const z=b.z,slip=b.x> -72?1:-1
 const parking=out?[
   b,pos(b.x-slip*1.21,z),pos(-70.806-(slip<0?2.388:0),z+.29),
   pos(-72+slip*.241,z+1.594),pos(-72,z+3.672)
  ]:[
   pos(-72,z-4.365),pos(-72+slip*.139,z-2.593),pos(-72+slip*.958,z-.81),pos(-72+slip*2.664,z),b
  ]
 const gate=points([-67.299,-53.921],[-63.675,-54],[-58.025,-53.643],[-54.702,-53.272],[-50.3,-53.087],[-47.124,-53.021])
 if(out)return {d:131,path:[pos(-72,z+3.672),pos(-72,-49.59),pos(-71.448,-51.528),pos(-69.873,-53.069),
  ...gate,...points([-44.512,-52.876],[-42.071,-52.005],[-39.917,-50.296],[-37.141,-47.918])],reverse:parking}
 return {d:116,path:[...points([-42.366,-42.03],[-42.318,-47.161],[-42.398,-50.36],[-43.167,-52.294],[-44.956,-52.959]),
  ...gate.reverse(),...points([-69.684,-53.43],[-71.286,-51.885],[-72,-49.897]),...parking]}
}
// Drive forwards into the marked space. On departure, reverse just far
// enough into the aisle for the front wheels to clear the adjacent car.
function perpendicular(b,dir,aisle,out){
 const {x,z}=b,side=Math.sign(z-aisle),room=abs(z-aisle)
 const bend=min(3.64,room-1.244)
 if(out){
  const turn=bend-1.226
  return [b,pos(x,z-side*1.464),pos(x-dir*.163,aisle+side*turn*.66),
   pos(x-dir*turn*.435,aisle+side*.341),pos(x-dir*turn,aisle),pos(x-dir*(turn+1.393),aisle)]
 }
 return [pos(x-dir*(bend+.639),aisle),pos(x-dir*bend*.692,aisle+side*.167),
  pos(x-dir*bend*.26,aisle+side*bend*.318),pos(x-dir*.137,aisle+side*bend*.681),pos(x,z-side*1.121),b]
}
function districtLot(b,out){
 const side=b.x>116?1:-1
 const outer=b.name[0]==='D'?-69.281:b.name[0]==='A'?-37.827:null
 const aisle=outer??(-54+(out?-1:1)*side*(b.name==='C03'?.312:1.21))
 const x=side>0?125.082:100.966
 const park=perpendicular(b,out?-side:side,aisle,out)
 const approach=x+(out?-1.164:1.164)
 const up=aisle> -39?2.81:3.78
 if(out){
  const start=park.at(-1),begin=min(3.58,max(1.88,abs(start.x-approach)*.45))
  return {d:cross(approach-7.687),reverse:park,path:[
   start,pos(approach+side*begin,aisle),pos(approach+side*.872,aisle+.87),pos(approach,aisle+up),
   pos(approach,-33.971),pos(approach,-30.751),pos(approach-.482,-28.363),pos(approach-1.989,-26.745),pos(approach-4.161,-26.084)
  ]}
 }
 const first=park[0],turn=min(3.129,max(.72,abs(first.x-approach)*.5))
 return {d:cross(approach+6.686),path:[
  pos(approach+3.457,-26.219),pos(approach+1.467,-26.959),pos(approach+.321,-28.673),pos(approach,-31.864),
  pos(approach,aisle+up),pos(approach+side*.832,aisle+1.106),pos(approach+side*turn,aisle),...park
 ]}
}
function countryLot(b,out){
 const dir=b.x<280?-1:1
 const park=perpendicular(b,out?-dir:dir,out?-86.774:-87.736,out)
 const length=45
 const road=Array.from({length},(_,i)=>country(158+116*(out?1-i/(length-1):i/(length-1)),out?-1.661:1.661))
 if(out)return {d:cross(116.987),reverse:park,path:[
  park.at(-1),pos(278.437+dir*1.671,-87.22),pos(278.437,-84.607),pos(278.437,-70.821),
  pos(277.534,-67.19),pos(276.116,-65.576),...road,
  ...points([133,-55.31],[128,-55.31],[125.12,-54.248],[123.74,-50.492],[123.74,-30.742],[123.167,-28.162],[121.41,-26.392])
 ]}
 return {d:cross(132.972),path:[
  ...points([129.318,-26.126],[127.08,-27.44],[126.185,-30.618],[126.185,-47.772],[127.564,-51.141],[130.21,-52.573]),
  ...road,...points([277.35,-62.224],[280.255,-64.336],[281.497,-67.814],[281.497,-83.19],[281.497,-85.611]),
  pos(281.497+dir*1.077,-87.381),...park
 ]}
}
export function driveway(b,out){
 if(!b.area)return edge(b,out)
 if(b.area==='Kulüp')return campus(b,out)
 if(b.area==='Vine')return tower(out)
 if(b.area==='Altis')return districtLot(b,out)
 return countryLot(b,out)
}
const routes=new Map()
function urban(d){return onRing.nearest(cityLoop.at(d))}
export function roadTrip(start,end){
 const key=start.name+'>'+end.name
 if(routes.has(key))return routes.get(key)
 const out=driveway(start,true),into=driveway(end,false)
 const urbanOnly=inTown(start)&&inTown(end)
 const leg=urbanOnly?onRing.leg(urban(out.d),urban(into.d)):cityLoop.leg(out.d,into.d)
 const forward=new Route([...out.path,...leg,...into.path])
 const reverse=out.reverse&&new Route(out.reverse)
 forward.leave=forward.nearest(leg[0])
 forward.enter=forward.nearest(leg.at(-1))
 const r={forward,reverse}
 routes.set(key,r)
 return r
}

// A driver's working circuit joins the same physical vehicle coming from
// the overnight bay. Its final heading is tangent to the lane it is joining.
export function joinRing(b,out,dir){
 const side=dir*1.73
 const key=[b.name,out,dir].join(':')
 let r=routes.get(key)
 if(r)return r
 const link=driveway(b,out)
 let knots,limit
 if(b.area==='Vine'){
  // A shift starts on the ring. Drive via the actual coast junction.
  limit=out?66:84
  const p=ringAt(limit,side),junction=cityLoop.nearest(p)
  const leg=out?cityLoop.leg(link.d,junction):cityLoop.leg(junction,link.d)
  const knots=out?[...link.path,...leg.slice(0,-1),p]:[p,...leg.slice(1),...link.path]
  const forward=new Route(knots)
  forward.leave=out?forward.nearest(leg[0]):0
  forward.enter=out?forward.length:forward.nearest(leg.at(-1))
  r={forward,limit}
  routes.set(key,r)
  return r
 }
 if(dir<0){
  const p=cityLoop.at(link.d)
  limit=0
  let best=Infinity
  for(let i=0;i<ringLength;i+=.1){
   const q=ringAt(i,side)
   const d=hypot(q.x-p.x,q.z-p.z)
   if(d<best){limit=i;best=d}
  }
  knots=link.path
 }else if(out){
  limit=217.3
  knots=[...link.path.slice(0,-4),...points([-44.646,-52.699],[-42.199,-50.84],[-41.632,-48.27],[-42.464,-45.25],[-44.164,-42.911])]
 }else{
  limit=204
  knots=[...points([-36.498,-49.37],[-39.67,-49.633],[-42.219,-50.933],[-44.481,-52.632]),...link.path.slice(5)]
 }
 const lane=[0,.97,1.97,3.09].map(u=>ringAt(limit+(out?1:-1)*dir*u,side))
 limit=(limit+(out?1:-1)*3.09*dir+ringLength)%ringLength
 const forward=new Route(out?[...knots,...lane]:[...lane.reverse(),...knots])
 r={forward,reverse:link.reverse&&new Route(link.reverse),limit}
 routes.set(key,r)
 return r
}
