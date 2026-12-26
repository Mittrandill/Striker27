import {T,V,human,scene,quality,mesh,canvasMat,PI,sin,cos} from './engine.js'
import {clubs} from './data.js'
import {opponent} from './career.js'

const point=V()
function steering(o,ship,dt,t){
 const {root,bones:b}=o
 root.visible=true
 root.position.copy(ship.localToWorld(point.set(-4.198,3.391,0)))
 root.rotation.y=ship.rotation.y-PI*.5
 o.animate(dt,0,0,'',t)
 if(!b)return
 o.tilt(b.Head,.087,.16*sin(t*.63),0)
 for(const k of [1,-1]){
  const a=.254*sin(t*.715)+k*.81
  const grip=ship.localToWorld(point.set(-4.65,4.372+.26*cos(a),.26*sin(a)))
  const arm=k>0?'L':'R'
  o.reach(b[arm+'UpperArm'],b[arm+'Forearm'],b[arm+'Hand'],k,grip,1,.051,0,.79)
  o.wrist(k,.09,-.14,1,1,.64,1.61)
 }
}

export function seated(o,ship,x,t,chat,speaking,guest,side=-1){
 const {root,bones:b}=o
 root.position.copy(ship.localToWorld(point.set(x,3.373,side*.754)))
 root.rotation.y=ship.rotation.y+(side<0?PI:0)+(guest?1:-1)*(.083+.241*chat)
 root.visible=true
 if(!b)return
 const tilt=.051*sin(t*1.16)
 o.tilt(b.Spine1,.104,(guest?1:-1)*chat*.186,tilt*.38)
 o.tilt(b.Head,-.048+(speaking?sin(t*4.6)*.039:0),tilt+(guest?1:-1)*(.363*chat+.063*sin(t*.72)),.02*sin(t*1.56))
 const mouth=speaking?.325*(.52+.48*sin(t*17+sin(t*5))):0
 o.faceControls?.(.189+.42*chat,0,speaking?.31:0,mouth)
 const gesture=guest&&speaking?.5-.5*cos(t*3.22):0
 for(const k of [1,-1]){
  o.plantFoot(k,.147*k,.097,.317+.046*k,0,1)
  const m=k===1?gesture:0
  const arm=k===1?'L':'R'
  const palm=root.localToWorld(point.set(k*(.144+m*.098),.586+.248*m,.273+.113*m))
  o.reach(b[arm+'UpperArm'],b[arm+'Forearm'],b[arm+'Hand'],k,palm,1,.015,.034,.664)
  o.wrist(k,-.16,-.38,1,1,.166,.43+.5*m)
 }
}

// A folded edition of the local newspaper. The headline follows the
// player's fixture, even after a change of club.
export function paper(root,height=.934){
 const geo=new T.PlaneGeometry(.454,.319,18,7)
 const a=geo.attributes.position
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i)
  a.setZ(i,.269*Math.abs(x)-.064+Math.abs(x)*y*.33)
  a.setY(i,y-.19*x*x)
 }
 geo.computeVertexNormals()
 const sheet=mesh(root,geo,canvasMat(640,450,()=>{},false),0,.929,.418)
 const ink='#2b3b3b'
 let printed=''
 return (c,o,t)=>{
  const fixture=c.round*8+c.club
  if(printed!==fixture){
   const headline=clubs[c.club][0]+' – '+clubs[opponent(c)][0]
   const map=sheet.material.map,g=map.image.getContext('2d')
   g.fillStyle='#ece4cf';g.fillRect(0,0,640,450)
   g.fillStyle=ink;g.textAlign='center'
   g.font='900 60px Georgia';g.fillText('Bebek Postası',320,64)
   g.fillRect(16,79,608,6)
   g.fillStyle='#a53d2c';g.font='bold 41px Arial';g.fillText('MAÇA DOĞRU',320,135)
   g.fillStyle=ink;g.font='bold 32px Georgia';g.fillText(headline,320,177,588)
   g.fillStyle='#759697';g.fillRect(18,199,271,130)
   g.fillStyle=ink;g.fillRect(18,295,271,34)
   for(let i=0;i<2;i++)g.fillRect(74+i*156,212,9,87)
   g.beginPath();g.moveTo(20,267);g.lineTo(78,219);g.quadraticCurveTo(157,313,235,219);g.lineTo(286,269);g.lineWidth=5;g.strokeStyle=ink;g.stroke()
   for(let j=0;j<4;j++)for(let i=j<2?16:0;i<25;i++){
    g.fillRect(17+j*154,200+i*9,116+Math.sin(i+j)*21,3.2)
   }
   g.fillStyle='#1a1e2028';g.fillRect(315,0,5,450)
   printed=fixture;map.needsUpdate=true
  }
  const b=o.bones
  if(!b)return
  sheet.rotation.set(.631+.041*sin(t*.92),.063*sin(t*.55),.028*sin(t*.67))
  sheet.position.y=height+.019*cos(1.24*t)
  o.tilt(b.Head,.239,.081*sin(t*1.73),.024)
  for(const k of [-1,1]){
   const wrist=sheet.localToWorld(point.set(k*.238,-.075,-.005))
   const arm=k>0?'L':'R'
   o.reach(b[arm+'UpperArm'],b[arm+'Forearm'],b[arm+'Hand'],k,wrist,1,.051,.039,.39)
   o.wrist(k,-.073,-.21,1,1,.3,.73)
  }
 }
}

const cast=['suit','denim','rose','red']
function board(i){
 const o=human(scene,{look:cast[i],street:true,serial:52+i,identity:566+i,shirt:'#243a55',hair:i+1,skin:1,trim:'#d1b980'})
 if(i&&o.motion)o.motion.seated=1
 if(i===1)o.read=paper(o.root)
 return o
}
export function crew(ship){
 const people=[]
 let previous=0
 return {people,update(c,route,d2,time,dt){
  const minute=(route?.trip.at??c.date)%1440
  const aboard=route||d2<(quality?37:25)**2
  const count=!aboard||minute<385||minute>=1300?0:minute<420||minute>=1200?1:
   quality&&minute<1140?4:2
  for(let i=count;i<people.length;i++)people[i].root.visible=false
  if(!count)return
  const close=route||d2<225,elapsed=time-previous
  if(!close&&elapsed<1/15&&elapsed>=0&&people[count-1]?.root.visible)return
  previous=time
  const step=close?dt:Math.min(.089,Math.max(dt,elapsed))
  for(let i=0;i<count;i++){
   const o=people[i]??=board(i)
   if(i===0){steering(o,ship,step,time);continue}
   const t=time+i*.816
   o.animate(step,0,0,'sit',t)
   if(i===1){
    seated(o,ship,4.648,t,0,false,false,1)
    o.read(c,o,t)
   }else{
    const talking=(time%9.4)<7
    seated(o,ship,i===2?-1.871:-.817,t,talking?.81:.23,talking&&((time%9.4<3.7)===(i===3)),i===3)
   }
  }
 }}
}
