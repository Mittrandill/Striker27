import {T,V,PI,scene,group,box,poster,human,flat,canvasMat,renderer} from './engine.js'
import {byId} from './cast-list.js'

const dots=['11111 10001 10011 10101 11001 10001 11111','00100 01100 00100 00100 00100 00100 01110',
 '11111 00001 00001 11111 10000 10000 11111','11111 00001 00001 01111 00001 00001 11111',
 '10001 10001 10001 11111 00001 00001 00001','11111 10000 10000 11111 00001 00001 11111',
 '11111 10000 10000 11111 10001 10001 11111','11111 00001 00010 00100 00100 00100 00100',
 '11111 10001 10001 11111 10001 10001 11111','00000 00100 00100 11111 00100 00100 00000']
function leds(c,minutes){
 c.fillStyle='#071010';c.fillRect(0,0,640,288)
 for(const [n,dx] of [[9,103],[minutes,363]]){
  dots[n].split(' ').forEach((line,j)=>{
   for(let i=0;i<5;i++){
    const on=line[i]==='1'
    c.fillStyle=on?'#8dff65':'#1a352c'
    c.beginPath();c.arc(dx+i*34,42+j*34,14,0,2*PI);c.fill()
    if(on){c.fillStyle='#ceff99';c.beginPath();c.arc(dx+i*34,42+j*34,9,0,2*PI);c.fill()}
   }
  })
 }
 c.fillStyle='#285248'
 for(const x of [36,592])for(let i=0;i<7;i++)c.fillRect(x,34+34*i,8,17)
}

// One still from a sideline camera at the top of each lift. Keep the
// player's camera and the live game running through the announcement.
function broadcast(actor,canvas){
 const {width,height}=canvas
 const view=new T.PerspectiveCamera(34,width/height,.47,24)
 const {x,z}=actor.root.position
 view.position.set(x+2.69,1.62,z+.15)
 view.lookAt(x,1.789,z)
 const target=new T.WebGLRenderTarget(width,height,{colorSpace:T.SRGBColorSpace})
 const prev=renderer.getRenderTarget(),shadows=renderer.shadowMap.autoUpdate
 try{
  renderer.shadowMap.autoUpdate=false
  renderer.setRenderTarget(target)
  renderer.render(scene,view)
  const pixels=new Uint8Array(width*height*4)
  renderer.readRenderTargetPixels(target,0,0,width,height,pixels)
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(width,height)
  image.data.set(pixels)
  ctx.putImageData(image,0,0)
 }finally{
  renderer.setRenderTarget(prev)
  renderer.shadowMap.autoUpdate=shadows
  target.dispose()
 }
}
export class FourthOfficial{
 constructor(){
  const a=this.actor=human(scene,{official:true,identity:803,serial:25,skin:1,hair:0,shirt:'#48ecd5',trim:'#132327'})
  a.root.name=byId.get(803).name
  a.root.position.set(-35.99,.018,4.16)
  a.root.rotation.y=PI/2
  const g=this.board=group(a.root)
  const frame='#141d26'
  box(g,.799,.403,.055,0,0,0,frame,.026)
  box(g,.762,.347,.023,0,.006,.026,'#27374a',.012)
  box(g,.743,.333,.023,0,.006,-.025,'#050a10')
  const panel=this.panel=canvasMat(640,288,c=>leds(c,1))
  poster(g,.742,.334,0,.006,.039,panel)
  poster(g,.742,.334,0,.006,-.038,panel,PI)
  for(const s of [1,-1]){
   box(g,.032,.196,.038,.29*s,-.268,0,frame,.009)
   box(g,.061,.021,.048,.29*s,-.357,0,'#263244')
   box(g,.024,.28,.061,.388*s,0,0,frame,.007)
   box(g,.045,.01,.009,.322*s,-.181,.025,flat('#b5ffc8'))
  }
  this.hand=V()
  this.half=0
  this.snapshot=0
 }
 move(m,dt){
  const a=this.actor,s=m.stoppage
  const t=m.clock-s.announced
  this.board.visible=t<5.62&&!m.over&&!m.review
  const up=Math.min(1,Math.max(0,Math.min(t,5.62-t)/.56))
  const raised=up*up*(3-2*up)
  if(!this.board.visible&&m.clock-this.last<.09)return
  this.last=m.clock
  a.animate(dt,0,0,'',m.clock)
  if(!this.board.visible)return
  if(this.half!==s.half){
   this.half=s.half
   leds(this.panel.map.image.getContext('2d'),s.added)
   this.panel.map.needsUpdate=true
  }
  const y=1.17+1.044*raised+.009*Math.sin(t*3.1)
  const z=.362-.217*raised+.155*Math.sin(raised*PI)
  this.board.position.set(0,y,z)
  const b=a.bones
  if(!b)return
  for(const side of [-1,1]){
   const k=side>0?'L':'R'
   const palm=a.root.localToWorld(this.hand.set(.29*side,y-.273,z))
   a.reach(b[k+'UpperArm'],b[k+'Forearm'],b[k+'Hand'],side,palm,1,.069,.17,.81,-.56)
   a.wrist(side,0,.91,.36,1,.95,.12)
  }
 }
 announce(m,box){
  if(!box)return
  const s=m.stoppage,t=m.clock-s.announced
  box.hidden=t<.59||t>4.34||!this.board.visible||!!m.dead?.turn||m.celebrate>0
  if(box.hidden||this.snapshot===s.half)return
  this.snapshot=s.half
  box.querySelector('b').textContent='En az '+s.added+' dakika'
  this.taking=true
  try{broadcast(this.actor,box.querySelector('canvas'))}finally{this.taking=false}
 }
}
