import {T,PI,V,box,group,finish,mat,batch,canvasMat,poster,sin,cos} from './engine.js'
import {smooth} from './data.js'
import {clothPatch,paddle} from './cedar.js'
import {gripAt} from './handcraft.js'

const {sqrt,max,min}=Math
const xAxis=V(1,0,0)
const handPose=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,0,1),V(0,-1,0),xAxis))
const wrist=new T.Quaternion(),angle=new T.Quaternion(),axis=V(),at=V(),up=V(),sx=V(),sz=V(),basis=new T.Matrix4()
const anchor=V(0,-.279,-.213)

function lifeJacket(p){
 const q=group(p)
 const orange=finish('canvas','#ed5722',1,1),iron=mat('#162a2d',.628),reflector=mat('#f3edd6',.33,.179)
 // Taper the jacket behind both armpits. The stacked cork panels sit
 // outside the garment, with a continuous zip and webbing on top.
 const rows=[[-.181,.159,.147],[-.163,.174,.164],[-.062,.184,.166],[-.051,.178,.16],
  [-.037,.189,.176],[.062,.205,.172],[.089,.197,.157],[.113,.171,.143],[.146,.116,.109]]
 function panel(u,v){
  const t=u*2*PI
  const [y,w,d]=rows[Math.round(v*(rows.length-1))]
  return [sin(t)*w,y,cos(t)*d]
 }
 clothPatch(q,36,rows.length-1,panel,orange)
 for(const h of [-.119,.012]){
  const d=h<0?.172:.185,w=h<0?.188:.198
  clothPatch(q,36,1,(u,v)=>[sin(2*PI*u)*w,h+.032*(v-.5),cos(2*PI*u)*d],iron)
  box(q,.069,.046,.027,0,h,d+.008,iron,.009)
  box(q,.023,.034,.026,.012,h,d+.017,reflector,.004)
 }
 for(const s of [-1,1]){
  // Each shoulder strap spans the full chest-to-back arc.
  const band=[[.051,.153],[.133,.147],[.186,.111],[.227,.08],[.256,.012],
   [.251,-.045],[.227,-.101],[.179,-.135],[.1,-.151],[.047,-.151]]
  function strap(u,v,edge=0){
   const [h,z]=band[Math.round(u*(band.length-1))]
   const a=PI*u
   return [s*(.108+.034*sin(a))+.102*v,h+.021*sin(a)*(1-2*v*v)-.022*v*s*sin(a)+edge*sin(a),
    z+(.007+edge-.033*v*s)*cos(a)]
  }
  clothPatch(q,band.length-1,6,(u,v)=>strap(u,v-.5),orange,true)
  for(const k of [-1,1]){
   clothPatch(q,band.length-1,1,(u,v)=>strap(u,k*.458+(v-.5)*.082,.002),iron,true)
  }
  for(const h of [.119,.143])box(q,.074,.014,.008,.115*s,h,.159,reflector).rotation.y=.24*s
  for(const k of [-1,1]){
   const band=group(q,s*.096,.077,k*.144)
   band.rotation.y=s*k*.393
   band.rotation.x=k*.35
   box(band,.074,.028,.012,0,0,0,reflector,.003)
   box(band,.074,.009,.012,0,-.024,0,reflector)
  }
 }
 box(q,.019,.297,.031,0,-.036,.164,iron)
 const name=canvasMat(512,176,(g,w,h)=>{
  g.fillStyle='#172932';g.fillRect(0,0,w,h)
  g.fillStyle='#fceccd';g.textAlign='center';g.font='900 88px Arial'
  g.fillText('BEBEK',w/2,95)
  g.font='bold 37px Arial';g.fillText('K A N O     /     0 7',w/2,147)
  g.strokeStyle='#f5c781';g.lineWidth=5;g.strokeRect(8,8,w-16,h-16)
 },false)
 poster(q,.181,.064,0,-.053,-.178,name,PI)
 batch(q,true)
 return q
}
function suit(o,coat){
 const b=o.bones
 sx.copy(o.jointInRoot(b.LUpperArm)).sub(o.jointInRoot(b.RUpperArm)).normalize()
 up.copy(o.jointInRoot(b.Neck)).sub(o.jointInRoot(b.Spine)).normalize()
 sz.crossVectors(sx,up).normalize()
 up.crossVectors(sz,sx)
 coat.quaternion.setFromRotationMatrix(basis.makeBasis(sx,up,sz))
 coat.position.copy(o.jointInRoot(b.Spine1)).addScaledVector(up,.091).addScaledVector(sz,.023)
}

// The immersion, forward reach and torso rotation use the same stroke
// clock as the paddle impulse. Body coordinates use +Z for the bow.
export function rowingRig(w,hull){
 const person=w.player
 const shaft=paddle(hull),jacket=lifeJacket(person.root)
 const offset=new T.Vector3(),low=V(),point=V()
 const rig={shaft,jacket,point,low,offset,person}
 const q=shaft.quaternion
 rig.pose=(k,entry,carry=0,lift=0,side=1,inside=0)=>{
  const {root,motion,bones:b}=person
  const sign=k.side,atStroke=k.phase
  const strength=entry*(1-carry)*k.dip
  const press=smooth(atStroke,0,.236)*(1-smooth(atStroke,.576,.9))
  const sweep=k.drive===-1?-.493+.848*smooth(atStroke,.04,.791):.533-1.056*smooth(atStroke,.04,.791)
  const a=sign*strength
  const lean=cos(PI*2*(atStroke-.155))*.051*strength
  const windup=sin(PI*atStroke)**.656
  const tilt=sin(atStroke*PI)*.238*a
  const draw=carry*side*(1-.866*inside)
  root.visible=jacket.visible=true
  person.shade.visible=false
  root.quaternion.copy(hull.quaternion)
  if(b){
   motion.seated=1
   person.tilt(b.Spine,.26+lean-.074*carry+.15*lift,-a*sweep*.47+draw*.391,tilt*.43-draw*.21)
   person.tilt(b.Spine1,.062+lean*.31,-a*sweep*.34+draw*.319,tilt*.48-draw*.112)
   person.tilt(b.Head,-.247-lean*.66+lift*.56,a*sweep*.486+draw*.231,-tilt*.44)
   for(const s of [-1,1]){
    person.plantFoot(s,s*.138,.488,.683-.017*strength*k.pull*(1-sign*s),1.585,1,.338)
   }
   suit(person,jacket)
  }
  offset.copy(anchor)
  root.position.copy(offset).applyQuaternion(root.quaternion).add(hull.position)
  const dip=a*(.666*press+.087*windup)
  const turn=-a*sweep*min(1,windup*2.55)
  axis.set(sqrt(max(.01,1-dip*dip-turn*turn)),dip,turn)
  q.setFromUnitVectors(xAxis,axis)
  const catchLift=.048*strength*smooth(atStroke,.083,.178)*(1-smooth(atStroke,.218,.334))
  shaft.position.set(-a*windup*.081,.608+catchLift-.019*press+.018*sin(k.elapsed*2.6)*(1-carry)-.251*carry,.112+.039*sweep*windup*strength+.394*carry)
  if(b){
   for(const s of [-1,1]){
    const shaftPitch=(s*sign===1?.629:-.631)*press*strength
    wrist.copy(q).multiply(handPose).multiply(angle.setFromAxisAngle(VZ,shaftPitch-.23))
    at.set(s*.314,0,0).applyQuaternion(q).add(shaft.position).sub(offset)
    gripAt(person,s,at,wrist)
   }
  }
  low.set(-sign*1.186,.013,.03).applyQuaternion(q).add(shaft.position)
  hull.localToWorld(point.copy(low))
 }
 rig.destroy=()=>{jacket.visible=false;delete person.motion.seated;person.shade.visible=true}
 return rig
}
const VZ=V(0,0,1)
