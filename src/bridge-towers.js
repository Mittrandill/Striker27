import {T,PI,box,beam,mesh,cyl,finish} from './engine.js'

// Face-space scale in metres for the tall, tapered shafts, including
// their very narrow sides. No tiling across the length of the whole bay.
function pier(p,x,y,z,w,h,d,scale,m){
 const g=new T.BoxGeometry(w,h,d,1,2,1)
 const {position:a,normal:n,uv}=g.attributes
 for(let i=0;i<a.count;i++){
  const t=a.getY(i)/h+.5
  const k=scale+(1-scale)*t
  a.setX(i,a.getX(i)*k);a.setZ(i,a.getZ(i)*k)
  uv.setXY(i,uv.getX(i)*(Math.abs(n.getX(i))>.5?d:w)/2.48,uv.getY(i)*(Math.abs(n.getY(i))>.5?d:h)/2.48)
 }
 g.computeVertexNormals()
 mesh(p,g,m,x,y,z)
}

// The waterline and the bearing shelf wrap around the two round ends.
// Every layer is closed below even at the highest crest of the swell.
function footing(p,x,d,y,h,r,m){
 box(p,2*r,h,d,x,y,0,m)
 for(const side of [-1,1])cyl(p,r,r,h,x,y,side*d*.5,m,16)
}

export function bridgeTowers(p,bulb,cast){
 const slab=finish('brushed','#c1c6c3'),sand=finish('brushed','#aaa79e')
 const steel=finish('enamel','#a1b4b8'),bright=finish('enamel','#d2d8d6')
 const soot=finish('enamel','#415165'),weathered=finish('oxide','#865939')
 const edge=finish('bronze','#718897'),shoe=finish('rubber','#292e39')
 const salt=finish('quay','#6b7064',2,.66)
 for(const dir of [-1,1]){
  const x=dir*43
  footing(p,x,5.785,-.747,1.882,1.566,salt)
  footing(p,x,5.785,.896,1.438,1.488,sand)
  footing(p,x,5.785,.333,.21,1.509,weathered)
  footing(p,x,5.785,1.656,.206,1.565,slab)
  for(let j=0;j<4;j++){
   const z=(j-1.5)*1.634
   for(const side of [-1,1]){
    box(p,.175,1.291,.236,x+1.542*side,.894,z,shoe)
    box(p,.201,.188,.247,x+1.547*side,1.292,z,'#d6a04e')
    box(p,.206,.09,.246,x+1.547*side,1.101,z,'#e2dfca')
   }
  }
  for(const side of [-1,1]){
   const z=2.681*side,end=side*4.07
   // Thicker concrete bases support the painted steel portal and mantles.
   pier(p,x,5.348,z,1.403,7.393,1.351,1.193,slab)
   box(p,1.827,.343,1.88,x,1.921,z,soot)
   box(p,1.763,.138,1.766,x,2.159,z,bright)
   for(const y of [2.81,5.74,8.54]){
    const u=1.765-.0377*(y-2.9)
    box(p,u,.166,u,x,y,z,edge)
   }
   box(p,1.964,.285,1.98,x,8.914,z,soot)
   box(p,1.77,.198,1.903,x,9.116,z,steel)
   box(p,1.606,.367,1.71,x,9.337,z,shoe)
   box(p,.687,.141,.699,x,1.847,end,soot)
   cyl(p,.167,.221,.245,x,2.014,end,edge,10)
   bulb(x,2.203,end,.224,.164,.213,'#ffb051')
   cast(x,2.483,end+side*.846,9.24,6.83,1.21)
   // A recessed vertical lumen on the outside face. Box sections project
   // past the cap by a few cm so a passing ferry can see a grazing highlight.
   box(p,1.301,18.68,1.302,x,18.68,z,steel)
   box(p,.72,16.72,.093,x,18.941,side*3.362,soot)
   for(const t of [-1,1]){
    box(p,.176,18.49,.181,x+t*.582,18.694,side*3.308,bright)
    box(p,.168,17.862,.119,x+t*.592,18.659,side*2.049,edge)
    bulb(x+t*.397,19.202,side*3.461,.115,16.55,.106,'#ffb570')
    bulb(x+t*.704,19.238,z,.112,16.74,.141,'#ffb672')
   }
   for(const y of [10.571,17.833,24.91,27.372]){
    box(p,1.54,.293,1.553,x,y,z,soot)
    box(p,1.573,.091,1.617,x,y+.162,z,bright)
    cast(x,y+.651,side*4.861,8.686,6.31,.513)
   }
   // Bearing blocks and a pair of arched cable shoes on each summit.
   box(p,1.748,.329,1.706,x,27.987,z,steel)
   cyl(p,.712,.712,.884,x,27.981,z,edge,16).rotation.x=PI/2
   for(const face of [-1,1])cyl(p,.267,.267,.149,x,28.034,z+face*.481,soot,10).rotation.x=PI/2
   cyl(p,.126,.181,.669,x,28.846,z,soot,8)
   bulb(x,29.229,z,.289,.244,.289,'#ff3426')
   for(const s of [-1,1])beam(p,[x,8.067,z],[x+2.13*s,9.129,z-.131*side],.163,soot,6)
   beam(p,[x,16.351,z],[x,17.641,.95*side],.134,bright,6)
  }
  for(const y of [8.961,17.83,24.914,27.367]){
   box(p,1.287,.614,5.378,x,y,0,steel)
   for(const f of [-1,1]){
    box(p,1.49,.099,5.39,x,y+f*.311,0,bright)
    box(p,.056,.168,4.05,x+f*.661,y,0,soot)
    if(y>11)bulb(x+f*.707,y-.022,0,.066,.116,3.81,y>26?'#ed563d':'#ffd4a7')
   }
  }
  for(const k of [73,99,114]){
   const u=dir*k
   footing(p,u,3.221,-.589,1.427,1.446,salt)
   footing(p,u,3.221,.653,1.212,1.397,sand)
   footing(p,u,3.221,1.238,.241,1.419,slab)
   for(const s of [-1,1]){
    const z=s*1.58
    pier(p,u,4.992,z,1.377,7.568,1.322,1.18,slab)
    box(p,1.772,.312,1.687,u,1.449,z,steel)
    box(p,1.528,.382,1.481,u,8.719,z,soot)
    for(const t of [-1,1])beam(p,[u,7.36,z],[u+1.276*t,8.933,2.314*s],.151,steel,5)
    bulb(u,1.624,2.676*s,.257,.226,.269,'#ffc285')
    cast(u,2.088,3.641*s,9.381,8.057,.751)
   }
   box(p,2.163,.61,5.62,u,9.053,0,steel)
   box(p,2.158,.187,5.766,u,9.292,0,soot)
  }
 }
}
