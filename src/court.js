import {T,scene,group,cam,cyl,box,beam,blob,flat,batch,glow,human,tex,canvasMat,poster,floor,label,PI,sin,cos} from './engine.js'
import {ball} from './props.js'
import {Finishing} from './drill.js'

export class Court {
 constructor(world){
  this.world=world
  const p=group(scene,-47,0,20.3)
  this.root=p
  const line='#e5e4cf',steel='#264645'
  floor(p,18,9.8,5.3,.014,0,tex('turf',5,3,false,0xb3cac6))
  floor(p,18,9.8,5.3,.022,0,canvasMat(1024,512,(q,w,h)=>{
   q.strokeStyle='#ffffefe5';q.lineWidth=4
   q.strokeRect(19,19,w-38,h-38);q.strokeRect(909,67,96,378)
   q.beginPath();q.arc(751,256,157,-Math.PI*.5,Math.PI*.5);q.stroke()
   q.beginPath();q.arc(213,256,7,0,Math.PI*2);q.stroke()
  },true,true))
  const grid=canvasMat(64,64,q=>{q.strokeStyle='#faffffa8';q.lineWidth=2.8;q.strokeRect(0,0,64,64)},true,true)
  grid.map.wrapS=grid.map.wrapT=T.RepeatWrapping;grid.map.repeat.set(36,14)
  poster(p,5.6,2.2,12.6,1.1,0,grid,-PI/2)
  floor(p,1.6,5.6,11.8,2.2,0,grid)
  for(const s of [-1,1]){
   for(const x of [11,12.6])cyl(p,.055,.055,2.23,x,1.115,2.8*s,line)
   beam(p,[11,2.2,s*2.8],[12.6,2.2,s*2.8],.046,line)
   poster(p,1.6,2.2,11.8,1.1,2.8*s,grid)
   world.wall(-35.2,20.3+s*2.8,1.64,.1)
   for(let j=0;j<4;j++){
    const x=-1.43+j*4.32
    cyl(p,.049,.18,.38,x,.216,4.09*s,'#fe5219')
    cyl(p,.097,.123,.075,x,.23,4.09*s,line)
   }
   for(const x of [-3.6,14.1]){
    cyl(p,.046,.069,4.18,x,2.11,4.8*s,steel)
    box(p,.5,.24,.26,x,4.14,4.8*s,flat('#ffefc9'))
    glow(p,x,4.12,4.77*s,2.61,1.55,'#fff6d6',.6)
   }
  }
  beam(p,[11,2.2,-2.8],[11,2.2,2.8],.057,line)
  for(let i=-3;i<=3;i++)cyl(p,.046,.057,3.39,14,1.69,i*1.6,steel)
  poster(p,9.6,3.35,14,1.69,0,grid,-PI/2)
  label(p,'B E B E K   /   2 7',8,.7,13.94,3.37,0,'#0d2834','#c7f439',-PI/2)
  world.wall(-34.4,20.3,.07,5.62)
  world.wall(-33,20.3,.15,9.6)
  world.hotSpot(-47,20.3,'drill','Şut çalış · 5 vuruş',2.11)
  batch(p)
  this.ball=ball(p,0,.154,0,.145)
  this.shade=blob(p,0,.03,0,.65,.47,.87)
  this.keeper=human(p,{skin:2,hair:2,shirt:'#f57130',trim:'#212734',num:1})
  this.keeper.root.position.set(10.86,.026,0);this.keeper.root.rotation.y=-PI/2
  this.focus=new T.Mesh(new T.RingGeometry(.21,.253,28),flat('#bcff28'))
  p.add(this.focus);this.focus.rotation.y=-PI*.5;this.focus.visible=false
 }
 start(){
  this.game=new Finishing(this.world.c.stats[1])
 }
 end(){
  this.game=null;this.focus.visible=false
  this.ball.position.set(0,.154,0);this.keeper.root.position.z=0
  this.shade.position.set(0,.03,0)
 }
 update(dt,dir){
  const g=this.game,p=this.world.player
  const event=g.step(dt,dir)
  cam.position.set(-51.68,1.92,21.29);cam.lookAt(-37,1.05,20.37)
  this.focus.visible=!g.flying
  this.focus.position.set(10.02,.39+g.power*g.power*2.7,g.aim)
  this.shade.position.set(g.x,.035,g.z)
  this.ball.position.set(g.x,g.y+.024,g.z)
  this.ball.rotation.z=-g.x*3.55
  this.keeper.root.position.z=g.keeper
  this.keeper.animate(dt,g.cooldown?0:2.08,0,g.message==='Kurtarış!'?'cheer':'',g.t)
  p.root.visible=true;p.root.position.set(-47.56,.034,20.014)
  p.root.rotation.y=PI*.5-Math.atan2(g.aim,11)
  p.animate(dt,0,g.flying?Math.max(0,.81-g.elapsed*2.7):0,'',g.t)
  return event
 }
}
