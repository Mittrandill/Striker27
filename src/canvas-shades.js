import {T,PI,sin,cos,finish,quality,cyl,ell,beam} from './engine.js'
import {clothPatch,cord} from './cedar.js'

// Render the reverse of the same threads under the awning. Three flips
// the normal on the back face so the shaded underside doesn't face the sun.
const cloths=new WeakMap()
export function canvas(tint,u=1,v=1){
 const fabric=finish('canvas',tint,u,v)
 if(cloths.has(fabric))return cloths.get(fabric)
 const m=fabric.clone()
 m.onBeforeCompile=fabric.onBeforeCompile
 m.customProgramCacheKey=fabric.customProgramCacheKey
 m.side=T.DoubleSide
 cloths.set(fabric,m)
 return m
}

export function parasol(p,x,z,h,r,drop,tone,n=12,coarse=false){
 const oak=finish('timber','#96562e'),bronze=finish('bronze','#ad7134'),gold=finish('bronze','#dda65b')
 const cream='#fff0cd',c=[tone,cream],width=2*PI*r/n
 const shape=(a,t,u)=>{
  const sag=sin(u*PI),b=a+u*2*PI/n
  const d=(.021+(r-.021)*t)*(1-.021*sag)
  return [x+d*sin(b),h-drop*t*(.285+.715*t)-(.018+.039*t)*t*sag,z+d*cos(b)]
 }
 for(let j=0;j<n;j++){
  const a=j*PI*2/n
  const panel=canvas(c[j%2],width,r),skirt=canvas(c[j%2],width,.186),binding=canvas(c[1-j%2],width,.019)
  clothPatch(p,coarse?3:8,coarse?3:6,(u,t)=>shape(a,t,u),panel)
  const hem=(u,v)=>{
   const [xx,y,zz]=shape(a,1,u),b=a+u*2*PI/n
   const f=.021*sin(u*PI*5+.5*a)*v
   return [xx+f*sin(b),y-v*(.108+.075*sin(u*PI)),zz+f*cos(b)]
  }
  clothPatch(p,coarse?4:12,coarse?1:2,(u,v)=>hem(u,v*.898),skirt)
  clothPatch(p,coarse?4:12,1,(u,v)=>hem(u,.898+v*.102),binding)
  if(coarse)continue
  const point=t=>{
   const [xx,y,zz]=shape(a,t,0)
   return [xx,y-.019,zz]
  }
  const anchor=point(.578)
  cord(p,[point(0),point(.331),anchor,point(.815),point(1)],.013,oak,quality?11:6,5)
  beam(p,[x,h-drop-.18,z],anchor,.011,gold,6)
  ell(p,.021,.017,.021,...anchor,bronze,6)
  const [xx,y,zz]=point(1)
  cyl(p,.018,.018,.091,xx,y-.043,zz,oak,6)
  ell(p,.022,.023,.022,xx,y-.089,zz,gold,6)
  if(quality){
   const seam=[0,.331,.578,.815,1].map(t=>shape(a,t,0))
   cord(p,seam,.006,finish('canvas','#ffe6ae'),9,4)
  }
 }
 cyl(p,.034,.042,h+.023,x,h*.5-.016,z,oak,coarse?6:12)
 if(coarse){cyl(p,.046,.071,.225,x,h+.067,z,gold,6);return}
 for(const [t,a,b,d,m] of [[-.069,.075,.056,.137,bronze],[.012,.054,.123,.064,gold],
   [.088,.04,.046,.104,bronze],[-drop-.186,.074,.066,.053,bronze],[-drop-.244,.044,.051,.076,gold],
   [-drop-.62,.044,.049,.05,bronze],[-h+.118,.056,.063,.266,bronze]]){
  cyl(p,a,b,d,x,h+t,z,m,12)
 }
 ell(p,.063,.076,.063,x,h+.144,z,gold,12)
}

// Hinged stall canopy. Stripe edges share vertices in space across the
// fold, while the binding follows each scallop around the front bar.
export function awningCloth(p,span,front,back,y,rise,count,tone,cream='#fff0d1'){
 const width=span/count,tints=[tone,cream]
 const wood=finish('timber','#9a6037'),brass=finish('bronze','#c7984a')
 for(let j=0;j<count;j++){
  const x=-span*.5+j*width
  const point=(u,v)=>[x+u*width,y+rise*v-.036*sin(PI*v)-.012*sin(u*PI),front+(back-front)*v]
  clothPatch(p,5,8,point,canvas(tints[j%2],width,front-back))
  const hem=(u,v)=>[x+width*u,y-.012*sin(u*PI)-(.164+.066*sin(PI*u))*v,
   front+v*(.019+.012*sin(PI*u*3))]
  clothPatch(p,9,2,(u,v)=>hem(u,v*.912),canvas(tints[j%2],width,.241))
  clothPatch(p,9,1,(u,v)=>hem(u,.912+.088*v),canvas(tints[1-j%2],width,.04))
 }
 for(const [h,z] of [[y,front],[y+rise,back]]){
  beam(p,[-.497*span,h-.046,z-.024],[.497*span,h-.046,z-.024],.029,wood,8)
  for(const s of [-1,1])
   ell(p,.033,.034,.034,.5*span*s,h-.046,z-.024,brass,8)
 }
}
