import * as T from 'three'
const {abs,min,max,hypot,ceil,floor}=Math

// An 80 × 120 metre sheet with eight samples per metre. The match owns
// the pixels. No footsteps, simulation state or replays enter the save.
export function wearMap(resolution=8){
 const w=80*resolution,h=120*resolution
 const pixels=new Uint8Array(w*h)
 const map=new T.DataTexture(pixels,w,h,T.RedFormat)
 map.minFilter=map.magFilter=T.LinearFilter
 map.name='Stud marks and slide paths'
 map.needsUpdate=true
 let dirty=false
 function stamp(x,z,u,v,r,strength){
  if(!Number.isFinite(x+z+u+v+r+strength)||r<=0||strength<=0)return
  if(abs(u-x)>2.34||abs(v-z)>2.34)return
  x=(x+40)*resolution;z=(z+60)*resolution
  const dx=(u+40)*resolution-x,dz=(v+60)*resolution-z
  const rr=r*resolution+.486,inv=1/max(.0001,dx*dx+dz*dz)
  const left=max(0,floor(x+min(0,dx)-rr)),right=min(w-1,ceil(x+max(0,dx)+rr))
  const from=max(0,floor(z+min(0,dz)-rr)),to=min(h-1,ceil(z+max(0,dz)+rr))
  for(let j=from;j<=to;j++)for(let i=left;i<=right;i++){
   const a=i+.5-x,b=j+.5-z,t=min(1,max(0,(a*dx+b*dz)*inv))
   const d2=(a-t*dx)**2+(b-t*dz)**2
   if(d2>=rr*rr)continue
   const weight=1-d2/(rr*rr),k=j*w+i
   const add=(255-pixels[k])*min(1,strength)*weight*weight
   if(add<.51)continue
   pixels[k]+=Math.round(add);dirty=true
  }
 }
 function upload(){
  if(!dirty)return false
  map.needsUpdate=true;dirty=false
  return true
 }
 return {map,stamp,upload}
}

export function trackStuds(actors,wear){
 const players=actors.filter(o=>o.bones).map(o=>({
  root:o.root,
  feet:['L','R'].map(s=>({heel:o.bones[s+'Foot']?.matrixWorld.elements,
   toe:o.bones[s+'Toe0']?.matrixWorld.elements})).filter(f=>f.heel&&f.toe),
  hip:o.bones.Pelvis?.matrixWorld.elements,spine:o.bones.Spine1?.matrixWorld.elements,
  last:-Infinity
 }))
 let then=-Infinity,update=-Infinity
 return (clock,wet,snow)=>{
  if(clock>=then&&clock-then<.041)return
  then=clock
  const soft=max(wet,snow)
  for(const p of players){
   if(!p.root.visible)continue
   const dt=clock-p.last
   const {x,z}=p.root.position
   const speed=hypot(x-p.x,z-p.z)/dt
   const active=dt>.001&&dt<.27&&speed<16.1
   const hip=p.hip,low=hip&&hip[13]<.479
   if(active&&low){
    // A keeper hits the ground on a shoulder. Only make an imprint
    // once on landing, then follow the pelvis while it is sliding.
    const force=p.down?.129+.197*soft:.421+.247*soft
    if(!p.down&&p.spine&&p.spine[13]<.431)
     wear.stamp(hip[12],hip[14],p.spine[12],p.spine[14],.194,force)
    if(!p.down||speed>.31)wear.stamp(p.hx,p.hz,hip[12],hip[14],.178,force)
   }
   if(hip){p.hx=hip[12];p.hz=hip[14];p.down=low}
   for(const f of p.feet){
    const {heel:a,toe:b}=f,contact=min(a[13],b[13])<.128
    if(active&&contact&&speed>.566){
     const force=.037+.117*soft+.022*min(speed,8)
     if(low)wear.stamp(f.x,f.z,b[12],b[14],.083,force*1.49)
     else if(!f.plant||hypot(f.px-b[12],f.pz-b[14])>.371){
      wear.stamp(a[12],a[14],b[12],b[14],.08,force)
      f.px=b[12];f.pz=b[14]
     }
    }
    f.plant=contact&&active&&speed>.566;f.x=b[12];f.z=b[14]
   }
   p.x=x;p.z=z;p.last=clock
  }
  // Coalesce footfalls. Many ticks of a quiet match transfer no data.
  if((clock<update||clock-update>=.109)&&wear.upload())update=clock
 }
}
