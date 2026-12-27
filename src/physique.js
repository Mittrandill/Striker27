import {BufferAttribute,Matrix4,Vector3} from 'three'
import {baseSkin,skinVariant} from './human-detail.js'

const {abs,min,max,hypot,exp}=Math
const clamp=t=>min(1,max(0,t))
const mix=(a,b,t)=>a+(b-a)*t
const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const bell=(d,w)=>exp(-d*d/(w*w))
const basis=new Matrix4().makeBasis(new Vector3(0,0,1),new Vector3(1,0,0),new Vector3(0,1,0))

// Bone-space positions, expressed in metres relative to the head pivot.
// Garments from different files have different local scales and axes.
// Resolve the bind pose once, before the first frame of an animation.
const templates=new WeakMap()
export function garmentFrame(kit){
 const base=baseSkin(kit.geometry)
 if(templates.has(base))return templates.get(base)
 const {skeleton:s}=kit
 const names=new Map(s.bones.map((b,i)=>[b.name.slice(6),i]))
 const inverse=basis.clone().invert().multiply(s.boneInverses[names.get('Head')])
 const local=inverse.clone().multiply(kit.bindMatrix)
 const bone=key=>new Vector3().applyMatrix4(s.boneInverses[names.get(key)].clone().invert()).applyMatrix4(inverse)
 const arm=bone('L_UpperArm'),elbow=bone('L_Forearm'),hand=bone('L_Hand')
 const hip=bone('L_Thigh'),knee=bone('L_Calf'),foot=bone('L_Foot')
 const frame={arm,elbow,hand,hip,knee,foot,local,inv:local.clone().invert(),female:hip.y>-.633}
 templates.set(base,frame)
 return frame
}

// The traditional heads have no body solve. Derive their proportions
// from the same fixed identity and footballer measurements in every kit.
export function classicMeasurements(p,a,config){
 const female=p.female
 const sports=!!(config.hero||config.onPitch||a.seed<88)
 const height=config.height||(female?167:sports?180:177)
 const weight=config.mass?config.mass-.936*(height-100):0
 const width=.53*a.jaw+.22*a.cheek+.17*a.lip+weight*.071
 const build=(female?-.04:sports?.94:.21)+a.chin*.39+weight*.048
 return {
  Chest:(female?91:sports?100:102)+width*11+2*build,
  Waist:(female?76:sports?79:87)+width*10+3.67*a.brow,
  Hip:(female?99:97)+6.4*width+3.4*a.chin,
  'Across Shoulder':(female?34:37.83)+3.2*width+1.17*build,
  'Neck Length':8.31+.72*a.length-1.03*width,
  Neck:(female?33.18:38.5)+2.66*width+.84*build,
  Muscularity:build,Bicep:(female?26:31.2)+3.82*width+2.5*build,
  Forearm:(female?25:29.3)+2.84*width+1.33*build,
  Thigh:54.1+3.96*width+2.38*build+1.32*a.chin,
  Calf:(female?33.3:36.5)+3.81*width+1.57*build
 }
}


function ratio(metric,centre,rate){
 return min(.193,max(-.151,(metric/centre-1)*rate))
}
const scratch=new Vector3()
function crossSection(p,a,b,k,low,high,swell){
 const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
 const t=((p.x-a.x)*dx+(p.y-a.y)*dy+(p.z-a.z)*dz)/(dx*dx+dy*dy+dz*dz)
 if(t<=low||t>=high)return
 const w=ease(low,low+.2,t)*ease(high,high-.24,t)
 const point=scratch.copy(a).lerp(b,t)
 const amount=k*w*(.44+.56*bell(t-swell,.29))*ease(.162,.097,p.distanceTo(point))
 p.lerp(point,-amount)
}

// Only move the garment around the bind skeleton. Foot contacts, wrists,
// bone lengths and gameplay reach stay fixed. Keep the original topology
// so UV seams, the collar and the subdivision template remain aligned.
export function fitWardrobe(mesh,f,model){
 if(!f)return
 const {arm,elbow,hand,hip,knee,foot,local,inv,female}=garmentFrame(mesh)
 const g=skinVariant(mesh)
 const p=g.attributes.position
 const xyz=new Float32Array(p.count*3)
 const sports=model==='striker'||model==='keeper'
 const suit=model==='suit'||model==='grey'||model==='coat'
 const frame=ratio(f['Across Shoulder'],female?34:38.5,.9)
 const muscle=min(1.5,max(-1,f.Muscularity))
 const chest=ratio(f.Chest,female?92:101,sports?.53:.748)
 const waist=ratio(f.Waist,female?76:sports?80:87,sports?.611:.742)
 const pelvis=ratio(f.Hip,female?98:99,.612)
 const thigh=ratio(f.Thigh,female?55:56,.749)
 const calf=ratio(f.Calf,female?35:37,.719)
 const bicep=ratio(f.Bicep,female?28:sports?33:32,.765)
 const lowerArm=ratio(f.Forearm,female?26:30.4,.69)
 const mass=ratio(f.Neck,female?34:38.5,.813)
 const raise=(suit?.0116:female?.021:.0264)+min(.005,max(-.005,(8.18-f['Neck Length'])*.00287))
 const v=new Vector3()
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i).applyMatrix4(local)
  const {x,y,z}=v
  const sign=x<0?-1:1,u=abs(x),t=y/hip.y
  v.x=u
  if(t<1.27){
   const armStart=arm.x
   const torso=ease(armStart+.092,armStart-.033,u)*ease(1.27,.897,t)
   const top=bell(t-.264,.157)
   const ribs=bell(t-.417,.149)
   const belt=bell(t-.74,.182)
   const hips=bell(t-.996,.168)
   const width=frame*top+.846*chest*ribs+.897*waist*belt+pelvis*hips
   const pivot=mix(arm.z,hip.z,clamp((t-.23)/.77))
   const depth=.63*frame*top+chest*ribs+waist*belt+pelvis*hips
   const before=clamp((z-pivot)/.101)
   const upper=ease(.039,.221,t)
   const side=torso*width*upper
   v.x+=u*side
   v.z+=(z-pivot)*torso*depth*upper
   v.z+=.0061*torso*before*muscle*(ribs-.71*belt)*upper
   // Raise the jersey over the trapezius, with a smaller lift at the
   // throat. Keep the shirt edge visible even behind the player's head.
   const rear=ease(.051,-.062,z)
   const edge=ease(.186,.067,u)*ease(-.221,-.063,y)
   const collar=ease(.161,.087,hypot(u,z))
   const height=raise*(.54+.46*rear)
   v.y+=height*edge*(.69+.31*collar)
   v.x+=u*collar*edge*mass
   v.z+=z*collar*edge*mass*.7
   v.y+=(.0076+.0034*muscle+.03*frame)*bell(u-.159,.078)*bell(t-.174,.15)
   if(u>armStart*.58){
    crossSection(v,arm,elbow,bicep+.031*muscle,-.18,1.07,.418)
    crossSection(v,elbow,hand,lowerArm+.014*muscle,-.069,.886,.32)
   }
  }
  if(t>.87&&u<.24){
   // Do not cross the medial seam of shorts or a skirt.
   const outer=ease(.007,.056,u)*ease(1.03,1.15,t)
   crossSection(v,hip,knee,thigh*outer,.019,1.01,.38)
   crossSection(v,knee,foot,calf,-.026,.849,.33)
  }
  v.x*=sign
  v.applyMatrix4(inv).toArray(xyz,i*3)
 }
 g.setAttribute('position',new BufferAttribute(xyz,3))
 g.computeBoundingSphere()
 return g
}
