import {T,PI,box,cyl,beam,mesh,finish,quality,group} from './engine.js'

const metal=()=>finish('enamel','#273434'),rust=()=>finish('oxide','#907b61')
const bright=()=>finish('polished','#a9abb1')

// Each pair of wheels runs on the same 1.436 m gauge as the track. Tyres
// touch its 197 mm railhead. The recessed disc has no visible spokes.
export function wheelsets(q){
 const frame=metal(),dark=finish('rubber','#1b2022'),edge=bright(),oxidised=rust()
 box(q,14.49,.177,1.741,0,.716,0,frame)
 for(const sign of [-1,1]){
  const x=3.226*sign
  for(const k of [-1,1]){
   const axle=x+.604*k
   cyl(q,.092,.092,1.823,axle,.509,0,oxidised,10).rotation.x=PI/2
   for(const s of [-1,1]){
    for(const [r,z,h,m] of [[.312,.718,.117,edge],[.333,.648,.039,frame],[.279,.78,.059,oxidised],[.232,.794,.063,dark],[.119,.834,.104,edge]]){
     cyl(q,r,r,h,axle,.509,s*z,m,quality?20:12).rotation.x=PI/2
    }
    box(q,.289,.249,.197,axle,.531,s*.961,frame,.021)
    cyl(q,.085,.085,.033,axle,.531,s*1.068,oxidised,9).rotation.x=PI/2
   }
  }
  for(const s of [-1,1]){
   box(q,1.949,.091,.14,x,.648,s*.933,frame)
   box(q,1.151,.141,.103,x,.419,s*.984,dark)
   for(const k of [-1,1]){
    const a=x+k*.231
    cyl(q,.083,.092,.251,a,.546,s*.979,oxidised,8)
    for(let j=0;j<4;j++)cyl(q,.115,.11,.032,a,.459+j*.058,s*.991,frame,8)
   }
  }
 }
 for(const s of [-1,1]){
  box(q,3.598,.428,.619,0,.536,.751*s,frame,.042)
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.842
   box(q,.8,.331,.059,x,.517,s*1.067,oxidised)
   for(let j=0;j<4;j++)box(q,.668,.021,.037,x,.422+.063*j,s*1.104,dark)
  }
 }
}

export function collector(q){
 const metalBlue=finish('enamel','#6d7b79'),black=metal(),copper=rust()
 box(q,13.552,.221,2.221,0,3.713,0,metalBlue,.099)
 box(q,2.223,.287,1.79,-2.348,3.911,0,metalBlue,.042)
 for(let k=-1;k<=1;k+=2){
  const x=-2.34+k*.543
  cyl(q,.447,.447,.09,x,4.029,0,black,20)
  cyl(q,.13,.13,.119,x,4.025,0,copper,12)
  for(let i=0;i<5;i++){
   const rim=mesh(q,new T.TorusGeometry(.147+.066*i,.01,4,19),metalBlue,x,4.09,0)
   rim.rotation.x=PI/2
  }
  for(let j=0;j<3;j++)box(q,.932,.031,.019,x,4.105,0,metalBlue).rotation.y=j*PI/3
  for(let i=0;i<4;i++)box(q,1.967,.017,.044,-2.33,3.87+.045*i,.898*k,black)
  const z=.343*k
  for(const x of [.403,2.172]){
   for(let j=0;j<3;j++)cyl(q,.087,.078,.041,x,3.857+.047*j,z,copper,9)
  }
  beam(q,[2.157,3.944,z],[.402,3.944,z],.033,black)
  beam(q,[1.934,3.973,z],[.791,4.487,z],.038,black)
  beam(q,[.791,4.487,z],[1.924,5.067,z],.029,black)
  beam(q,[.402,3.944,z],[1.324,4.751,z],.021,copper)
  for(const [x,y] of [[1.934,3.973],[.791,4.487],[1.924,5.067]])cyl(q,.052,.052,.11,x,y,z,metalBlue,10).rotation.x=PI/2
  beam(q,[1.927,5.134,k*.588],[1.927,5.035,k*.762],.027,black)
 }
 box(q,.127,.057,1.199,1.924,5.113,0,copper)
}

export function gangway(p){
 const bellows=finish('rubber','#252525'),joint=metal()
 box(p,.484,2.461,1.917,0,2.071,0,bellows)
 for(let j=-3;j<=3;j++){
  box(p,.034,2.529,1.979,j*.053,2.071,0,j%3?joint:bellows)
 }
 box(p,.632,.183,1.059,0,.746,0,joint)
 const loops=group(p,0,.607,0)
 for(const s of [-1,1]){
  mesh(loops,new T.TorusGeometry(.218,.024,5,16,PI),joint,0,0,.651*s).rotation.z=PI
 }
}
