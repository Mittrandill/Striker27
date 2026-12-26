import {T,group,cyl,box,ell,batch,finish,beam,sin,cos,poster,canvasMat,floor} from './engine.js'
import {glass} from './blue-hour.js'
import {lampById} from './throwing.js'
import {lantern} from './lantern.js'

// Originals stay with their makers. Shops use the drawing for a slightly
// larger outdoor fitting, with a brass maker's plate below the bracket.
function bracket(root,x){
 const p=group(root,x,2.313,.208)
 const iron=finish('enamel','#174449'),gold=finish('bronze','#d3ab5b')
 box(p,.127,.32,.06,0,.054,.02,iron,.008)
 beam(p,[0,.152,.043],[0,.15,.539],.018,gold)
 beam(p,[0,-.067,.044],[0,.151,.44],.014,iron)
 cyl(p,.021,.021,.167,0,.075,.496,gold)
 ell(p,.038,.026,.038,0,.132,.495,iron)
 for(const d of [-.033,.033])for(const h of [-.037,.184])ell(p,.008,.009,.007,d,h,.052,gold,7)
 box(p,.165,.257,.045,0,-.982,.017,gold,.016)
 box(p,.149,.235,.018,0,-.982,.042,iron,.011)
 batch(p)
 const badge=canvasMat(256,392,()=>{},true)
 poster(p,.142,.221,0,-.982,.053,badge)
 const lanternPost=group(p,0,0,.495)
 const light=lantern(lanternPost)
 const pool=canvasMat(144,144,g=>{
  const r=g.createRadialGradient(72,72,6,72,72,71)
  r.addColorStop(0,'#fff6dcaa');r.addColorStop(.4,'#ffe9be61');r.addColorStop(1,'#ffcf9400')
  g.fillStyle=r;g.fillRect(0,0,144,144)
 },true,true)
 pool.blending=T.AdditiveBlending
 const paint=floor(p,2.03,1.18,0,-2.269,.683,pool)
 p.traverse(o=>o.castShadow=false)
 return {p,light,lanternPost,pool,paint,badge}
}
function sign(asset,c,piece){
 const {badge,light,pool}=asset
 const ctx=badge.map.image.getContext('2d')
 ctx.fillStyle='#14353b';ctx.fillRect(0,0,256,392)
 ctx.strokeStyle='#daac62';ctx.lineWidth=5;ctx.strokeRect(8,8,240,376)
 ctx.fillStyle='#efbd73';ctx.textAlign='center'
 ctx.font='bold 35px Arial';ctx.fillText('B E B E K',128,65)
 ctx.font='bold 64px Georgia';ctx.fillText('27',128,137)
 ctx.fillStyle=glass[piece.beads[0]].hex
 ctx.beginPath();ctx.arc(128,189,24,0,6.29);ctx.fill()
 ctx.fillStyle='#fff1bf'
 ctx.font='bold 48px Georgia';ctx.fillText(piece.name,128,275,217)
 ctx.font='bold 35px Arial';ctx.fillText(c.name,128,336,218)
 badge.map.needsUpdate=true
 light.set(piece)
 light.root.scale.setScalar(1.298)
 light.root.position.y=-1.298*(light.height+.122)
 pool.color.set(glass[piece.beads[0]].hex).lerp(new T.Color('#ffe09e'),.66)
}

export function shopWindow(w,root,shop,seller,x){
 const holder={root,shop,seller,x}
 ;(w.shopWindows??=new Map()).set(shop.id,holder)
 let asset,last=0
 holder.show=(clock,day)=>{
  const m=w.c.mavi,id=m?.signs?.[shop.id]?.id
  if(!id||!root.visible||(shop.x-w.c.x)**2+(shop.z-w.c.z)**2>42**2){
   if(asset)asset.p.visible=false
   return
  }
  if(!asset)asset=bracket(root,x)
  if(last!==id){
   const piece=lampById(w.c,id)
   if(!piece){asset.p.visible=false;return}
   sign(asset,w.c,piece)
   last=id
  }
  const {p,lanternPost,light,paint,pool}=asset
  p.visible=true
  const a=clock*1.556+shop.x
  const power=.21+.838*(1-day)
  lanternPost.rotation.set(.019*cos(a),.18*sin(a*.569),(.011+.063*w.weather.climate.now.wind)*sin(a))
  light.animate(clock+shop.x,power)
  paint.visible=day<.81
  pool.opacity=(1-day)*.68
 }
 return holder
}
