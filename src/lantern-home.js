import {T,PI,tau,V,cam,group,beam,box,ell,poster,finish,batch,canvasMat,cos,sin,ease} from './engine.js'
import {icon,btn} from './ui.js'
import {clamp} from './data.js'
import {studio as room} from './starter-layout.js'
import {crafts,glass} from './blue-hour.js'
import {atHomeLamp,shelf,carryLamp,cleanName,glazes,motifs,radius,vesselHeight,windows,contour} from './throwing.js'
import {lantern} from './lantern.js'
import {captureFrame} from './camera-view.js'
import {sound} from './audio.js'

const {max,tan,atan}=Math
// Soft coloured caustics on the plaster behind the sconce. There are
// no dynamic shadow maps or additional lights for the individual panes.
export function castLight(){
 const ink=canvasMat(384,384,()=>{},true,true)
 ink.depthWrite=false
 ink.blending=T.AdditiveBlending
 const ctx=ink.map.image.getContext('2d')
 return {ink,tint(piece){
  ctx.save()
  ctx.clearRect(0,0,384,384)
  ctx.translate(192,192)
  const pool=ctx.createRadialGradient(0,0,20,0,0,181)
  pool.addColorStop(0,'#ffc57b97');pool.addColorStop(.52,'#e78d413e');pool.addColorStop(1,'#cf7d3100')
  ctx.fillStyle=pool;ctx.fillRect(-192,-192,384,384)
  // Trace only the panes facing the plaster. Light originates inside
  // the bowl at the candle wick. A finite source softens distant edges.
  const h=vesselHeight(piece.r),d=.295
  ctx.globalCompositeOperation='lighter'
  windows(piece,(u,v,a,b,tint,kind)=>{
   const facing=-cos(u*tau)
   if(facing<.23)return
   const color=glass[tint].hex
   ctx.beginPath()
   for(let i=0;i<=36;i++){
    const [dx,dy]=contour(kind,tau*i/36)
    const theta=tau*(u+dx*a)
    const height=v+dy*b
    const z=-cos(theta)
    const x=sin(theta)
    const r=.001*radius(piece.r,height)
    const k=d/max(.135,z)
    const y=(height*h+.011-.143)*k/r
    ctx.lineTo(x*k*208.5,(h-.235-y)*228)
   }
   ctx.closePath()
   ctx.fillStyle=color
   ctx.globalAlpha=facing*.364
   ctx.filter='blur(13px)'
   ctx.fill()
   ctx.globalAlpha=facing*.112
   ctx.filter='blur(4px)'
   ctx.fill()
  })
  ctx.restore()
  ink.map.needsUpdate=true
 }}
}

export function hallMount(w){
 const tiny=w.c.starter
 const x=tiny?1.899:2.326,z=tiny?room.z:4.925,y=1.966
 const q=group(undefined,x,y,z-.013)
 q.rotation.y=PI
 return {q,x,y,z}
}
export function hallHook(w){
 const {q,x,y,z}=hallMount(w)
 const back=group(q)
 const teak=finish('walnut','#89512c')
 const bronze=finish('bronze','#bd9451')
 box(back,.184,.24,.064,0,.134,.029,teak,.016)
 box(back,.129,.169,.024,0,.128,.065,bronze,.011)
 beam(back,[0,.201,.057],[0,.151,.351],.016,bronze)
 beam(back,[0,.058,.063],[0,.167,.268],.011,bronze)
 beam(back,[0,.149,.34],[0,.098,.333],.012,bronze)
 for(let j=0;j<11;j++){
  const q0=i=>[0,.108-.034*sin(i*.306),.303+.031*cos(i*.306)]
  beam(back,q0(j),q0(j+1),.007,bronze,6)
 }
 ell(back,.015,.017,.015,0,.112,.271,bronze,9)
 batch(back)
 const plate=canvasMat(512,122,()=>{},false)
 box(q,.47,.133,.036,0,-.537,.016,teak,.01)
 poster(q,.444,.104,0,-.537,.036,plate)
 const lamp=lantern(q,true),light=castLight()
 const spill=poster(q,1.841,1.684,0,-.166,.006,light.ink)
 const m=crafts(w.c)
 w.hotSpot(x,z-.584,'sconce','Fener askısı',1.228)
 let last,brightness=m.dark?0:1
 q.visible=false
 function show(age,dt,day){
  const piece=atHomeLamp(w.c)
  q.visible=m.lamps.length>0
  if(!q.visible)return
  const id=piece?.id||0
  if(id!==last){
   last=id
   if(piece){
    lamp.set(piece);light.tint(piece)
    lamp.root.position.set(0,.07-lamp.height-.122,.301)
   }
   lamp.root.visible=!!id
   const ctx=plate.map.image.getContext('2d')
   ctx.fillStyle='#133633';ctx.fillRect(0,0,512,122)
   ctx.fillStyle='#fdd38f';ctx.textAlign='center';ctx.font='bold 57px Georgia'
   ctx.fillText(piece?piece.name:'Mavi Saat',256,81,479)
   plate.map.needsUpdate=true
  }
  brightness=ease(brightness,m.dark?0:1,8,dt)
  const power=brightness*(1.06-.47*day)
  spill.visible=!!id&&power>.01
  if(!id)return
  lamp.animate(age,power)
  lamp.root.rotation.y=.036*sin(age*.597)
  light.ink.opacity=power*(.866+.038*sin(age*5.28)+.026*sin(age*7.12))
 }
 return {q,x,y,z,show,lamp}
}

export function displayLamp(w,canvas){
 const {sconce,player,c}=w
 const {x,y,z}=sconce,m=crafts(c)
 const available=m.lamps.filter(p=>!m.hung.includes(p.id))
 const s={pose:'talk',film:0,subject:'',orbit:.228,look:0,keys:{},dirty:true}
 const fov=cam.fov
 const target=V(x,y-.162,z-.325)
 s.turn=(dx,dy)=>{s.orbit=clamp(s.orbit+dx*2,-1.116,1.116);s.look=clamp(s.look+dy,-.39,.37)}
 s.step=()=>{}
 s.command=(id,n)=>{
  if(id==='snap')return 'snap'
  if(!available.length)return
  if(id==='carry'&&m.home&&carryLamp(c,m.home)){
   s.done=true;s.held=true;sound('bead');return
  }
  if(id==='flame'&&m.home){m.dark=!m.dark;sound('latch')}
  else if(id==='rotate'){
   const i=available.findIndex(p=>p.id===m.home)
   const index=i<0?0:(i+Number(n)+available.length)%available.length
   if(!shelf(c,available[index].id))return
   sound('bead')
  }else if(id==='put'){shelf(c,0);sound('cloth')}
  else return
  s.dirty=s.changed=true
 }
 s.control=(k,down)=>{
  if(!down)return
  if(['ArrowRight','ArrowLeft','KeyA','KeyD'].includes(k))return s.command('rotate',k==='ArrowRight'||k==='KeyD'?1:-1)
  if(k==='KeyE')return s.command(m.home?'flame':'rotate',1)
  if(k==='Space'&&m.home)return s.command('snap')
 }
 s.view=()=>{
  player.root.visible=player.shade.visible=false
  const d=1.076
  const a=s.orbit
  cam.position.set(x+sin(a)*d,y-.063+s.look,z-.328-d*cos(a))
  cam.lookAt(target)
  const lens=360/PI*atan(tan(PI*.123)*max(1,.763/cam.aspect))
  if(cam.fov!==lens){cam.fov=lens;cam.updateProjectionMatrix()}
 }
 s.capture=()=>{
  s.name='Evim · '+(atHomeLamp(c)?.name||'Fener askısı')
  return captureFrame(canvas,s.film,cam.fov)
 }
 s.end=()=>{
  cam.fov=fov;cam.updateProjectionMatrix()
  player.root.visible=player.shade.visible=true
  if(s.held)return 'Fener yanında · F ile ışığı değiştir, G ile çantaya koy.'
 }
 s.mount=el=>{el.className='pastime framing';s.dirty=true}
 s.render=el=>{
  if(!s.dirty)return
  s.dirty=false
  const p=atHomeLamp(c)
  const name=p?cleanName(p.name):'Fener askısı'
  const details=p?glazes[p.glaze].name+' · '+motifs[p.motif]+' · '+(p.made+1)+'. gün':'Koleksiyonun'
  const more=available.length>1
  el.innerHTML='<div class="potView" data-glass><div class="potTop"><aside class="potLabel"><small>'+details+'</small><b>'+name+'</b></aside>'+
   '<nav>'+(p?btn('blue:snap',icon('photo'),'','Fotoğraf çek'):'')+btn('close',icon('close'),'','Çık')+'</nav></div>'+
   '<div class="lampSwitch">'+(more?btn('blue:rotate:-1',icon('back'),'','Önceki'):'')+
   (p?btn('blue:flame','<kbd>E</kbd>'+(m.dark?'Yak':'Söndür'))+btn('blue:carry','Eline al')+btn('blue:put','Çantaya koy'):btn('blue:rotate:1','<kbd>E</kbd>Askıya tak'))+
   (more?btn('blue:rotate:1',icon('next'),'','Sonraki'):'')+'</div></div>'
 }
 return s
}
