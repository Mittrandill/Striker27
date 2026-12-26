import {T,V,PI,cam,scene,mesh,sin,cos} from './engine.js'
import {contacts,clubs,smooth} from './data.js'
import {shirtPrint} from './outfitter.js'
import {Shirt,cols,rows} from './kit-gift.js'
import {captureFrame} from './camera-view.js'
import {sound} from './audio.js'

const target=V()
function hold(o,shirt,hero){
 const b=o.bones
 if(!b)return
 const t=shirt.time
 const release=hero?smooth(t,.891,1.714):1-smooth(t,.072,.912)
 if(release>=1)return
 const weight=1-release
 const side=hero?-1:1
 for(const k of [1,-1]){
  const key=k>0?'L':'R'
  const x=cols/2+side*k*(hero?4:6)
  target.fromArray(shirt.points,x*3)
  target.x+=side*k*(.053+.162*release)
  target.y-=(hero?.081:.079)+.271*release
  target.z-=side*(.074+.145*release)
  o.reach(b[key+'UpperArm'],b[key+'Forearm'],b[key+'Hand'],k,shirt.cloth.localToWorld(target),weight,0,.051,.692)
  o.wrist(k,-.49*k,.512,.785,weight,.51*weight,1.52)
 }
}

// Frame the exchange along a clear line of sight even when the player
// approaches a friend from the side of a wall or a piece of furniture.
function facing(w,o){
 const a=Math.atan2(w.c.x-o.x,w.c.z-o.z)
 for(const delta of [0,.317,-.317,.648,-.648,1,-1,1.57,-1.57,PI]){
  const r=a+delta
  if([.612,.918,1.196,1.458,1.739].every(d=>w.can(o.x+d*sin(r),o.z+d*cos(r))))return r
 }
 return a
}

export function present(w,canvas,i){
 const friend=w.walkers.find(o=>o.friend&&o.i===i)
 if(!friend)return
 const {q}=friend,hero=w.player,fov=cam.fov,prior=q.root.rotation.y,yaw=facing(w,friend)
 const s=new Shirt(i,w.home?0:w.weather.climate.now.wind)
 const [club,,main,trim]=clubs[w.c.club]
 const player=w.c.name.trim().split(' ').at(-1)
 s.labels=[contacts[i][0],player].map(name=>name.toLocaleUpperCase('tr-TR'))
 s.club=club
 const inks=s.labels.map(label=>shirtPrint(main,trim,label,w.c.num,w.c.name))
 const cloth=s.cloth=mesh(scene,new T.PlaneGeometry(.696,.718,cols,rows),inks[0],0,0,0)
 cloth.frustumCulled=false
 let rustle=0
 const pos=cloth.geometry.attributes.position
 pos.setUsage(T.DynamicDrawUsage)
 s.name=contacts[i][0]+' · İmzalı forma';s.film=0;s.subject=''
 s.capture=()=>captureFrame(canvas,s.film,s.vertical)
 s.view=()=>{
  const t=s.time,lift=smooth(t,.082,.89)*(1-smooth(t,1.372,2.258)),show=smooth(t,1.027,2.831),back=smooth(t,1.447,2.86)
  if(rustle===0&&t>.17||rustle===1&&t>1.85){sound('cloth');rustle++}
  const nod=sin(PI*smooth(t,.66,1.756))
  q.root.rotation.y=yaw
  cloth.position.copy(q.root.position)
  cloth.rotation.y=yaw
  cloth.material=inks[s.personal?0:1]
  pos.array.set(s.points);pos.needsUpdate=true
  cloth.geometry.computeVertexNormals()
  const local=(x,y,z)=>cloth.localToWorld(target.set(x,y,z))
  hero.root.visible=s.arms
  if(s.arms){
   hero.root.position.copy(local(0,.018-.098*lift,1.106-.127*lift+.211*smooth(t,1.035,1.689)))
   hero.root.rotation.y=yaw+PI
   hold(hero,s,true)
  }
  if(q.bones){
   const speaking=smooth(t,2.651,2.98)*(1-smooth(t,4.56,5.01))
   q.tilt(q.bones.Head,.261*(1-show)+.177*nod+.022*sin(2*t),.055*(1-show),.036*cos(2*s.age))
   q.faceControls?.(.262+.31*show,0,.143*speaking,speaking*.267*(.54+.46*sin(t*17+sin(t*5))))
   hold(q,s,false)
  }
  s.vertical=65.5-15.5*back
  const lens=360/PI*Math.atan(Math.tan(s.vertical*PI/360)*Math.max(1,1.25/cam.aspect))
  if(cam.fov!==lens){cam.fov=lens;cam.updateProjectionMatrix()}
  cam.position.copy(local(.038*sin(s.age*.658),1.59-.087*lift-.076*back,.984-.116*lift+.735*back))
  cam.lookAt(local(0,1.157-.087*lift-.035*back,.558-.126*lift-.294*back))
 }
 s.end=()=>{
  cam.fov=fov;cam.updateProjectionMatrix()
  q.root.rotation.y=prior
  cloth.removeFromParent();cloth.geometry.dispose()
  for(const m of inks){m.map.dispose();m.dispose()}
 }
 return s
}
