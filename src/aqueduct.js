import {PI,scene,group,box,cyl,beam,finish,cos,sin,random,quality,batch,combineInterior} from './engine.js'
import {clad,face,flattenShell} from './house-fabric.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'
import {Leaves,sage} from './foliage.js'
import {tideStone} from './tide-rock.js'

import {arches} from './valley-layout.js'

const {width,z,x:centre}=arches
const thick=1.344,spring=3.487,top=7.996
const radius=(width-thick)/2
const clay=()=>finish('masonry','#d2bba0')
const salt=()=>finish('marble','#dac19c')
const ochre=()=>finish('masonry','#bf9f7c')

// Build the masonry around a true semicircular opening. Project the outer
// blocks from the front and unwrap the underside by arc length.
function span(q,trim){
 const a=clay(),b=ochre(),n=quality?21:15
 const outer=radius+.456
 for(let i=0;i<n;i++){
  const theta=PI*(i/n-.5),next=theta+PI/n
  const vertex=(t,r)=>[sin(t)*r,spring+cos(t)*r]
  const key=i===(n-1)*.5
  const inner=radius-(key?.118:0)
  const start=vertex(theta,inner),end=vertex(next,inner)
  const u=vertex(theta,outer),v=vertex(next,outer)
  const extent=key?1.104:.986
  const stone=i%3?trim:salt()
  for(const s of [-1,1]){
   const row=(points,depth,m)=>{
    if(s<0)points.reverse()
    face(q,points.map(([x,y])=>[x,y,depth*s]),points.flat(),m)
   }
   const cut=[start,end,v,u]
   row(cut,extent,stone)
   // Adjacent spandrels share the same horizontal UVs.
   row([u,v,[v[0],top],[u[0],top]],.871,i%6===1?a:b)
   if(s<0){
    beam(q,[...u,-1.004],[...start,-1.004],.011,'#705943',5)
    beam(q,[...u,-.957],[...v,-.957],.066,a,6)
   }
  }
  face(q,[[...start,-extent],[...end,-extent],[...end,extent],[...start,extent]],
   [theta*inner,0,next*inner,0,next*inner,2*extent,theta*inner,2*extent],stone)
  if(key){
   for(const t of [theta,next]){
    const l=vertex(t,radius-.122),r=vertex(t,outer)
    const line=[[...l,-extent],[...l,extent],[...r,extent],[...r,-extent]]
    face(q,t===theta?line:line.reverse(),[0,0,2,0,2,.566,0,.566],stone)
   }
  }
 }
}
function pier(p,x,trim){
 const rock=clay(),edge=ochre()
 for(const [width,height,depth,y,mat] of [[2.008,.473,2.779,.175,edge],[1.702,.981,2.283,.801,rock],
 [1.553,.158,2.246,1.343,trim],[thick,2.224,1.886,2.401,rock],[1.553,.244,2.126,3.334,edge],
 [1.681,.137,2.373,3.494,trim],[.57,top-spring,1.743,(top+spring)/2,edge]]){
  clad(p,width,height,depth,x,y,0,mat)
 }
 for(const s of [-1,1]){
  clad(p,.234,2.053,.104,x+s*.667,2.376,-.958,edge)
  box(p,.212,.213,.077,x+s*.617,3.291,-1.094,trim).rotation.z=PI/4
 }
}
function trailers(parent,x,seed){
 const vine=new Leaves()
 for(let j=0;j<24;j++){
  const k=seed*217+j,a=x+2.786*sin(j*2.4),height=.772+2.358*random(k+2)
  const count=Math.ceil(height/.264)
  for(let i=0;i<count;i++){
   const u=a+.144*sin(i+.389*k)
   vine.bush(u,8.539-i*.271,z-1.224,.379-i*.013,.49,9,k+i,sage)
  }
 }
 vine.finish(parent,false)
}

export function aqueduct(parent){
 const q=group(parent),trim=finish('stonework','#c6aa89')
 const model=group(q,centre-3.5*width,0,z)
 span(model,trim)
 flattenShell(model);batch(model);combineInterior(model)
 const lamps=group(q)
 for(let i=0;i<arches.bays;i++){
  const x=centre+width*(i-3.5)
  if(i){
   const piece=model.clone()
   piece.position.x=x
   q.add(piece)
  }
  const walls=group(q,x,0,z)
  clad(walls,width+.012,.223,2.317,0,top,0,trim)
  clad(walls,width+.012,.463,2.067,0,top+.313,0,clay())
  clad(walls,width+.012,.112,2.294,0,top+.583,0,salt())
  for(let k=-3;k<=3;k++){
   const t=k*1.03
   box(walls,.987,.072,.214,t,top+.671,-1.049,trim)
   box(walls,.133,.278,.209,t,top-.203,-.899,trim)
  }
  if(i%3!==1)trailers(q,x,613+i)
  batch(walls)
 }
 const stone=group(q)
 for(let i=0;i<=8;i++){
  const x=centre+width*(i-4)
  pier(stone,x,trim)
  cyl(lamps,.198,.222,.243,x,.13,z-1.869,finish('oxide','#29453e'),9)
  cyl(lamps,.169,.191,.057,x,.261,z-1.869,frosted(),9)
  fixedLamp(scene,x,1.084,z-2.139,15.652,8.742,{aim:[0,-.99,-.14],radius2:.17})
  if(i%2===0)fixedLamp(scene,x,4.319,z-1.786,6.418,5.593)
 }
 for(const s of [-1,1]){
  const edge=centre+4*width*s
  for(let j=1;j<=6;j++){
   const h=8.716-j*.946,u=edge+(j*1.495-.091)*s
   clad(stone,1.513,h,1.971,u,h/2-.051,0,ochre())
   clad(stone,1.601,.127,2.17,u,h,0,trim)
   const boulder=tideStone(stone,u,0,-.828,.92,.6*h,1.772,j*13+s,'scree',1)
   boulder.rotation.y=s*.119
  }
 }
 stone.position.z=z
 batch(stone);batch(lamps)
}
