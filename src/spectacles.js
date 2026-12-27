import {CatmullRomCurve3,Mesh,MeshStandardMaterial,TubeGeometry,Vector3} from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Millimetres in the head's bind frame. One opaque mesh per wearer. The
// bridge sits over the nose and the hinged sides taper towards the ears.
export function spectacles(head,bones,a){
 const square=a.frames==='square',small=bones.LEye.position.x<.106
 const center=small?31:34,rx=small?24:26,ry=square?16:21
 const eye=bones.LEye.position.x*1000+a.span*1.7
 const depth=(small?107:114)+a.bridge*3
 const width=1+.053*a.width
 const point=(x,y,z)=>new Vector3((eye+y)*.001,z*.001,x*width*.001)
 const parts=[]
 function wire(points,radius,steps,loop=false){
  const line=new CatmullRomCurve3(points,loop)
  parts.push(new TubeGeometry(line,steps,radius*.001,6,loop))
 }
 function curve(v){return square?Math.sign(v)*Math.abs(v)**.52:v}
 for(const side of [-1,1]){
  const rim=[]
  for(let i=0;i<32;i++){
   const t=i*Math.PI/16,x=center+rx*curve(Math.cos(t)),y=ry*curve(Math.sin(t))
   rim.push(point(side*x,y,depth-.0028*x*x+.056*y))
  }
  wire(rim,square?2.25:1.38,48,true)
  const ear=small?70:76
  wire([point(side*(center+rx-1),6,depth-10),point(side*(center+rx+6),6,depth-13),
   point(side*ear,5,51),point(side*(ear+1),1,4),point(side*(ear-3),-11,-16)],square?2.1:1.55,16)
 }
 const gap=center-rx
 wire([point(-gap,3,depth),point(0,7,depth+2),point(gap,3,depth)],1.55,10)
 const frame=new Mesh(mergeGeometries(parts),new MeshStandardMaterial({
  color:square?0x271f20:a.part>0?0x75533b:0x433735,roughness:.36,metalness:.44
 }))
 frame.name='spectacles'
 frame.receiveShadow=true
 head.add(frame)
 return frame
}
