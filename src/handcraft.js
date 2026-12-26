import {T,V} from './engine.js'

// Place both hands in the actor's reference frame. The frame itself can
// pitch and bank with a boat. A wrist orientation fixes the palm contact
// point; the upper and lower arms keep their measured lengths.
const v=V(),normal=V(),elbow=V(),wrist=V(),axis=V(),target=V()
const base=new T.Quaternion(),axes=new T.Matrix4()
const {min,max,sqrt}=Math
function rotateTo(o,b,pose){
 base.identity()
 for(let p=b.parent;p&&p!==o.root;p=p.parent)base.premultiply(p.quaternion)
 b.quaternion.copy(base.invert().multiply(pose))
}
export function pointHand(o,side,at,pose,spread=.58,down=-1,back=-.39){
 const b=o.bones,k=side===1?'L':'R'
 const upper=b[k+'UpperArm'],lower=b[k+'Forearm'],hand=b[k+'Hand']
 const a=lower.position.length(),r=hand.position.length()
 axis.subVectors(at,o.jointInRoot(upper))
 const d=min(a+r-.0004,max(Math.abs(a-r)+.001,axis.length()))
 axis.normalize()
 const ratio=(a*a-r*r+d*d)/(2*d)
 elbow.set(side*spread,down,back)
 elbow.addScaledVector(axis,-elbow.dot(axis)).normalize()
 elbow.multiplyScalar(sqrt(max(0,a*a-ratio*ratio))).addScaledVector(axis,ratio)
 o.aim(upper,lower,elbow.x,elbow.y,elbow.z)
 axis.multiplyScalar(d).sub(elbow)
 o.aim(lower,hand,axis.x,axis.y,axis.z)
 if(pose){
  rotateTo(o,hand,pose)
  // Transfer pronation to the forearm about its measured long axis.
  // This keeps the wrist straight without changing elbow or grip position.
  normal.copy(hand.position).normalize()
  const h=hand.quaternion
  const t=Math.atan2(h.x*normal.x+h.y*normal.y+h.z*normal.z,h.w)
  lower.rotateOnAxis(normal,Math.max(-1.58,Math.min(1.58,Math.atan2(Math.sin(2*t),Math.cos(2*t)))))
  rotateTo(o,hand,pose)
 }
}
export const palmAxes=(out,along,palm)=>{
 normal.crossVectors(along,palm).normalize()
 v.crossVectors(normal,along).normalize()
 return out.setFromRotationMatrix(axes.makeBasis(along,v,normal))
}
const grip=[[1.186,.625,.49],[.917,.989,.627],[.908,1.149,.748],[.818,1.116,.664],[.695,.92,.814]]
export function curlFingers(o,side,tight=1){
 const b=o.bones,k=side===1?'L':'R'
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
  const finger=b[k+'Finger'+i+(j||'')]
  if(!finger)continue
  const x=!i&&!j?side*(1.05+.603*tight):0
  const y=!i?side*[-.077,.14,.23][j]:0
  finger.rotation.set(x,y,.086+(grip[i][j]-.086)*tight,!i&&!j?'ZYX':'XYZ')
 }
}
// Local +Z of the grasp runs along the shaft. +X points from wrist to
// knuckles, +Y faces into the hand. The thumb changes sides on the right.
export function gripAt(o,side,centre,pose,tight=1){
 if(!o.bones)return
 wrist.set(.073,.042,.006*side).applyQuaternion(pose)
 target.subVectors(centre,wrist)
 pointHand(o,side,target,pose,.8,-1,-.55)
 curlFingers(o,side,tight)
}
