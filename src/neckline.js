import {BufferGeometry,BufferAttribute,MeshStandardMaterial,SkinnedMesh,Skeleton,Sphere,Matrix4,Vector3} from 'three'
import {garmentFrame} from './physique.js'
import {baseSkin} from './human-detail.js'
import {pores} from './dermis.js'
import {preserveDetail} from './texels.js'

const {cos,sin,atan2,PI,hypot,abs,min,max,exp,round}=Math
const turn=2*PI
const clamp=x=>min(1,max(0,x))
const mix=(a,b,t)=>a+(b-a)*t
const ease=(a,b,n)=>{const t=clamp((n-a)/(b-a));return t*t*(3-2*t)}
const bell=(d,w)=>exp(-d*d/(w*w))
const basis=new Matrix4().makeBasis(new Vector3(0,0,1),new Vector3(1,0,0),new Vector3(0,1,0))
const bones=['Head','Neck','Spine2','Spine1','L_Clavicle','R_Clavicle']
const slots=new WeakMap()
const name=b=>b.name.slice(6)

// Free neck loop of the shared MakeHuman mesh, following triangle
// adjacency through the UV splits. Pin these vertices during subdivision.
const classicRim=Uint16Array.of(
 1586,1584,1583,1587,1590,1589,1591,1582,1581,1585,857,849,800,799,
 1592,1593,814,813,811,838,999,1594,1595,983,829,830,833,834,
 966,3075,3076,3074,3071,3221,3819,3818,3237,3081,3053,3055,3056,3817,
 3816,3041,3042,3088,3096,3809,3805,3806,3815,3813,3814,3811,3807,3808
)
export function classicNeck(g,form,female){
 const p=g.attributes.position
 const scale=clamp((form.Neck-30)/15)
 // Shorten the rigid portion of the old neck to below the jaw. Reserve
 // the remaining length for the moving skin joined to the shirt.
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(y>.061)continue
  const rear=ease(.87,2.64,abs(atan2(x,z)))
  const soft=ease(.059,-.044,y)*ease(.078,.052,z)*ease(.072,.051,abs(x))
  if(!soft)continue
  const up=(.029+.019*rear)*soft
  const r=hypot(x,z),h=y+up
  const depth=(.002+.011*scale+.008*rear)*(female?.85:1)
  const raised=r+soft*depth
  // The original neck flares before the old clothing seam. Redistribute
  // that volume over the nape so shortening it cannot produce a shelf.
  const stem=.001*form.Neck*10/turn
  const back=ease(1.49,3.07,abs(atan2(x,z)))
  const profile=(stem*.932+.0019+.0068*back)+.0125*ease(.009,.067,h)**1.91
  const blend=ease(.063,.032,h)*ease(.017,-.018,z)*ease(.081,.056,abs(x))
  const k=mix(raised,profile,blend)/max(.018,r)
  p.setXYZ(i,x*k,h,z*k)
 }
 g.computeVertexNormals()
 g.userData.rim=classicRim
 g.userData.level=2
}

function ellipse(form,a,female){
 const radius=form.Neck*10/turn
 const drop=cos(a)
 const side=sin(a)**2
 return [radius*(.92+.067*side)-2.14*drop,
  radius*(.953+.159*side)-2.65*drop+(female?0:.84)]
}

// The head and garment are separate GLB primitives. Use the free edges
// on the garment itself. UV splits along the shoulder are not free edges.
function garment(kit){
 const {skeleton:s,geometry:g}=kit
 const {position,skinIndex,skinWeight}=g.attributes
 const base=baseSkin(g)
 const {local}=garmentFrame(kit)
 const point=(i,p=position)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(local)
 let rim=slots.get(base)
 if(!rim){
  // Skin refinement keeps the original vertices as a prefix. Pick the
  // same collar corners through wardrobe, posing and close-up changes.
  const p=base.attributes.position
  const key=new Map(),indices=new Int32Array(p.count).fill(-1)
  for(let i=0;i<p.count;i++){
   const {x,y,z}=point(i,p)
   if(abs(x)>.21||y<-.245)continue
   const coord=round(1e4*x)*1e8+round(1e4*y)*1e4+round(1e4*z)
   if(!key.has(coord))key.set(coord,i)
   indices[i]=key.get(coord)
  }
  const edge=new Set(),tri=base.index.array
  for(let k=0;k<tri.length;k+=3)for(let j=0;j<3;j++){
   const a=indices[tri[k+j]],b=indices[tri[k+(j+1)%3]]
   if(a<0||b<0||a===b)continue
   const id=min(a,b)*p.count+max(a,b)
   if(edge.has(id))edge.delete(id)
   else edge.add(id)
  }
  const loop=new Set()
  for(const id of edge){loop.add(Math.floor(id/p.count));loop.add(id%p.count)}
  rim=[...loop]
  slots.set(base,rim)
 }
 if(rim.length<12||rim.length>48)throw Error('Yaka halkası bulunamadı · '+kit.material.name+' '+rim.length)
 return rim.map(i=>{
  const v=point(i),w=new Float32Array(bones.length)
  for(let k=0;k<4;k++){
   const joint=name(s.bones[skinIndex.getComponent(i,k)])
   const n=bones.indexOf(joint)
   if(n>=0)w[n]+=skinWeight.getComponent(i,k)
  }
  return {v,w,i,angle:atan2(v.x,v.z)}
 }).sort((a,b)=>a.angle-b.angle)
}

// Zipper two complete loops of unequal size without T-junctions. Use
// existing vertices at both ends, including a deep V or raised collar.
function sew(index,top,foot){
 const h=top.length,n=foot.length
 let i=0,j=0
 while(i<h||j<n){
  const a=top[i%h],b=foot[j%n]
  const u=top[(i+1)%h],v=foot[(j+1)%n]
  const ta=u.angle+(i+1===h?turn:0)
  const tb=v.angle+(j+1===n?turn:0)
  if(j===n||i<h&&ta<=tb){
   index.push(a.vertex,b.vertex,u.vertex)
   i++
  }else{
   index.push(a.vertex,b.vertex,v.vertex)
   j++
  }
 }
}

function between(loop,a){
 let i=0
 while(i<loop.length&&loop[i].angle<a)i++
 const l=loop[(i+loop.length-1)%loop.length],r=loop[i%loop.length]
 const from=l.angle-(i===0?turn:0)
 const to=r.angle+(i===loop.length?turn:0)
 const t=clamp((a-from)/max(.00001,to-from))
 return {v:l.v.clone().lerp(r.v,t),w:l.w?.map((n,k)=>mix(n,r.w[k],t))}
}

function measure(values,angle){
 const u=min(23.9999,24*abs(angle)/PI),i=u|0
 return mix(values[i],values[i+1],u-i)*.001
}

function bridge(face,g,hem,form,female){
 const {position,normal,depthField}=g.attributes
 const {rim,level}=g.userData
 const n=level===0?84:level===2?56:level===4?28:20
 const rows=level===0?14:level===2?8:level===4?4:3
 const count=rim.length+hem.length*2+(rows-1)*n
 const xyz=new Float32Array(count*3),tint=new Float32Array(count*3)
 const uv=new Float32Array(count*2),indices=new Uint16Array(count*4)
 const weights=new Float32Array(count*4),tri=[]
 let next=0
 function put(v,angle,w,r,green,b){
  const j=next++
  v.toArray(xyz,3*j)
  tint[3*j]=r;tint[3*j+1]=green;tint[3*j+2]=b
  uv[2*j]=.61+v.y*.93
  uv[2*j+1]=.484+v.x*.82
  if(!w){weights[4*j]=1;return j}
  let sum=0,k=0
  for(let i=0;i<w.length;i++){
   if(!(w[i]>.00001))continue
   if(k===4){
    let low=0
    for(let t=1;t<4;t++)if(weights[4*j+t]<weights[4*j+low])low=t
    if(weights[4*j+low]>=w[i])continue
    sum+=w[i]-weights[4*j+low]
    weights[4*j+low]=w[i];indices[4*j+low]=i
   }else{
    weights[4*j+k]=w[i];indices[4*j+k++]=i;sum+=w[i]
   }
  }
  for(let t=0;t<k;t++)weights[4*j+t]/=sum
  return j
 }
 const top=Array.from(rim,i=>{
  const v=new Vector3().fromBufferAttribute(position,i).multiply(face.scale)
  v.y+=face.position.x
  const angle=atan2(v.x,v.z)
  const depth=clamp(depthField.getX(i)*1.16)
  const vertex=put(v,angle,null,1-1.07*depth,1-1.28*depth,1-1.35*depth)
  return {v,angle,i,vertex}
 })
 // The source rim is oriented. Preserve its order next to the larynx
 // even if a narrow triangle turns back a fraction of a degree.
 let first=0
 for(let i=1;i<top.length;i++)if(top[i].angle<top[first].angle)first=i
 top.push(...top.splice(0,first))
 for(let i=1;i<top.length;i++)top[i].angle=max(top[i].angle,top[i-1].angle+.0001)
 const profile=[]
 for(let j=0;j<n;j++){
  const a=turn*j/n-PI
  const skin=between(top,a).v,shirt=between(hem,a)
  const d=hypot(skin.x,skin.z),e=hypot(shirt.v.x,shirt.v.z)
  const [mid,base]=form.mid?[measure(form.mid,a),measure(form.low,a)]:ellipse(form,a,female).map(v=>v*.001)
  profile.push({a,d,e,skin,shirt,mid,base})
 }
 let prev=top
 const w=new Float32Array(bones.length)
 for(let row=1;row<rows;row++){
  const current=[],t=row/rows,arc=sin(PI*t)
  for(const {a,d,e,skin,shirt,mid,base} of profile){
   const angle=abs(a),rear=ease(1.09,2.43,angle),front=1-ease(.44,1.54,angle)
   const length=skin.y-shirt.v.y
   const high=ease(.12,.046,length)
   const y=mix(skin.y,shirt.v.y,t)
   const middle=mid*(.954-.023*high),lower=base*.951
   const r=mix(d,middle,ease(0,.424,t))
   const step=mix(r,lower,ease(.41,.89,t))
   const blend=t*t*(.32+.68*t)
   // The two sternocleidomastoids run from behind the ears down to the
   // notch above the sternum. Keep the centre of the throat much flatter.
   const tendon=bell(angle-(1.51-1.32*t+.09*arc),.168+.036*t)
   const groove=bell(angle-(1.15-1.21*t),.178)
   const muscle=(.00291*tendon-.0014*groove)*(female?.62:1)
   const larynx=bell(angle,.239)*(.00384*bell(t-.39,.17)-.0018*bell(t-.73,.23))*(female?.24:1)
   const back=.00226*bell(angle-2.56,.28)*bell(t-.45,.39)
   const hollow=.00369*bell(angle,.236)*bell(t-.86,.128)
   const clavicle=.00256*bell(t-.826+.061*angle,.069)*bell(angle-.74,.5)
   // The centre of a horizontal neck section moves behind the head
   // pivot. Preserve the measured occipital slope instead of drawing
   // the nape straight in to a section centred on that pivot.
   const shift=max(-.0027,min(.003,(mid-d)*.112+(base-e)*.039))
   const nape=mix(d,e,t*t*(1.42-.42*t))+arc*(shift+.00185-.0012*high)
   const frontRadius=mix(step,e,blend)-arc*(.00116+.0018*high)
   const radius=mix(frontRadius,nape,rear)+arc*(muscle+larynx+back+clavicle-hollow)
   const v=new Vector3(radius*sin(a),y,radius*cos(a))
   // Share motion near the nape and gradually hand the lower rows to
   // the exact spine and clavicle weights of this garment.
   const upper=1-ease(-.064,.775,t)
   const bottom=ease(.22,1,t)
   w.fill(0)
   w[0]=upper*(1-bottom)
   w[1]=(1-upper)*(1-bottom)
   for(let k=0;k<bones.length;k++)w[k]+=bottom*shirt.w[k]
   const contact=.234*ease(.819,1,t)
   const occlusion=.105*front*bell(t,.439)+.029*groove*arc+contact
   const light=1-occlusion+.032*tendon
   const vertex=put(v,a,w,light+.018*arc,light-.026*arc,light-.033*arc)
   current.push({angle:a,vertex})
  }
  sew(tri,prev,current);prev=current
 }
 for(const item of hem)item.vertex=put(item.v,item.angle,item.w,.68,.62,.59)
 sew(tri,prev,hem)
 // The garment gets a curved midpoint on close LODs. Tuck a final ring
 // under the fabric to cover the sub-millimetre change along each hem.
 const lip=hem.map(o=>{
  const v=o.v.clone()
  v.x*=.964;v.y-=.006;v.z*=.968
  return {angle:o.angle,vertex:put(v,o.angle,o.w,.45,.41,.39)}
 })
 sew(tri,hem,lip)
 const out=new BufferGeometry()
 out.setIndex(tri)
 for(const [key,data,size] of [['position',xyz,3],['color',tint,3],['uv',uv,2],['skinIndex',indices,4],['skinWeight',weights,4]])
  out.setAttribute(key,new BufferAttribute(data,size))
 out.computeVertexNormals()
 const smooth=out.attributes.normal,q=new Vector3()
 for(const {i,vertex} of top){
  q.fromBufferAttribute(normal,i)
  q.x/=face.scale.x;q.y/=face.scale.y
  q.normalize()
  smooth.setXYZ(vertex,q.x,q.y,q.z)
 }
 out.userData.links={top:top.sort((a,b)=>a.vertex-b.vertex).map(o=>o.i),hem:hem.map(o=>o.i),first:hem[0].vertex,level}
 return out
}

export function neckline(head,face,kit,profile,tone){
 const form=profile.meta?.form||profile.form
 if(!kit||!face.geometry.userData.rim||!form)return
 const s=kit.skeleton
 const ids=bones.map(key=>s.bones.findIndex(b=>name(b)===key))
 const joints=ids.map(i=>s.bones[i])
 if(joints[0]!==head||ids.some(i=>i<0))throw Error('Eksik boyun eklemi')
 const skeleton=new Skeleton(joints,ids.map(i=>s.boneInverses[i].clone()))
 const bind=s.boneInverses[ids[0]].clone().invert().multiply(basis)
 const material=preserveDetail(new MeshStandardMaterial({name:'collar',vertexColors:true,
  color:tone,normalMap:pores(),roughness:.683}))
 material.customProgramCacheKey=()=>'s27-neck-skin'
 material.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader
   .replace('#include <normal_fragment_maps>',`
    vec4 tissue=texture2D(normalMap,vNormalMapUv);
    float seen=1.-smoothstep(1.2,3.4,length(vViewPosition));
    diffuseColor.rgb*=1.+seen*((tissue.b-.49)*vec3(.123,.21,.23)+.069*(tissue.g-.5));
    normal=normalize(tbn*vec3((tissue.rg-.5)*.19*seen,1.));
   `)
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.56;')
 }
 const build=g=>bridge(face,g,garment(kit),form,profile.female)
 const mesh=new SkinnedMesh(build(face.geometry),material)
 mesh.name='neck'
 mesh.userData.neckline=true
 mesh.quaternion.copy(face.quaternion)
 mesh.castShadow=mesh.receiveShadow=true
 mesh.bind(skeleton,bind)
 mesh.boundingSphere=new Sphere(new Vector3(0,-.058,0),.216)
 function refit(){
  const old=mesh.geometry
  mesh.geometry=build(face.geometry)
  old.dispose()
 }
 face.userData.fitNeck=refit
 mesh.userData.dress=body=>{
  if(body===kit)return
  kit=body
  refit()
 }
 return mesh
}
