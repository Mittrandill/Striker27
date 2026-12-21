import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {clamp} from './data.js'
import oak from '../maps/oak.jpg'
import turf from '../maps/turf.jpg'
import stands from '../maps/stands.jpg'
import city from '../maps/city.jpg'
import facade from '../maps/facade.jpg'
import brick from '../maps/brick.jpg'
import street from '../maps/street.jpg'
import pave from '../maps/pave.jpg'
import bar from '../maps/bar.jpg'
import gym from '../maps/gym.jpg'
import court from '../maps/court.jpg'
const pics={oak,turf,stands,city,facade,brick,street,pave,bar,gym,court}
export {T}
export const PI=Math.PI, tau=PI*2, {sin,cos,abs,max,min,sqrt,hypot}=Math
export const random=i=>{let v=sin(i*17.31+12.82)*6522;return v-Math.floor(v)}
export const ease=(a,b,s,dt)=>a+(b-a)*(1-Math.exp(-s*dt))
export const arc=(a,b)=>Math.atan2(sin(b-a),cos(b-a))
export let renderer,scene,cam
let materials={},shapes={},textures={},loader=new T.TextureLoader(),last,quality=1
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export function setup(q=1){
 quality=q
 if(!renderer){
  renderer=new T.WebGLRenderer({canvas:document.querySelector('#view'),alpha:false,antialias:true,powerPreference:'high-performance'})
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.shadowMap.type=T.PCFSoftShadowMap
  window.addEventListener('resize',resize)
 }
 renderer.shadowMap.enabled=q!==0
 if(scene){
   const done=new Set()
   scene.traverse(o=>{
     if(o.shadow)o.shadow.dispose()
     if(o.geometry&&!done.has(o.geometry)){o.geometry.dispose();done.add(o.geometry)}
     if(o.material&&!done.has(o.material)){if(o.material.map&&!o.material.map.userData.keep)o.material.map.dispose();o.material.dispose();done.add(o.material)}
   })
 }
 materials={};shapes={}
 scene=new T.Scene()
 cam=new T.PerspectiveCamera(58,1,.05,370);resize()
}
export function resize(){
 if(!renderer||!cam)return
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 renderer.setPixelRatio(min(devicePixelRatio,quality===2?2:1.3,(quality===2?2560:quality===1?1800:1040)/innerWidth))
 renderer.setSize(innerWidth,innerHeight,false)
}
export function light(indoor=false,field=false){
 const hemi=new T.HemisphereLight(field?0xcfe6ff:0xfff8ef,field?0x87a589:0xb5aa9c,field?1.94:1.64)
 const sun=new T.DirectionalLight(field?0xd9eeff:0xffe2bd,field?2.32:2.1)
 scene.add(hemi,sun,sun.target)
 sun.castShadow=true
 const span=indoor?14:field?57:32
 Object.assign(sun.shadow.camera,{left:-span,right:span,bottom:-span,top:span,near:1,far:200})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.setScalar(quality===2?4096:2048)
 sun.shadow.bias=-.00022;sun.shadow.normalBias=field?.036:.018
 const offset=field?V(-34,66,-31):indoor?V(12,10,-32):V(25,31,22)
 sun.position.copy(offset)
 return {hemi,sun,offset}
}
export function group(parent=scene,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
export function mat(c,rough=.82,metal=0){
 if(c?.isMaterial)return c
 const key=c+'/'+rough+'/'+metal
 return materials[key]??=(quality?new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal}):new T.MeshLambertMaterial({color:c}))
}
export const flat=c=>materials['lit'+c]??=new T.MeshBasicMaterial({color:c,side:T.DoubleSide})
export function mesh(p,geo,m,x,y,z,shadow=true){
 const o=new T.Mesh(geo,mat(m));o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;p.add(o);return o
}
export function box(p,w,h,d,x,y,z,c,r=0){
 if(r){
  const key=[w,h,d,r].join('/')
  return mesh(p,shapes[key]??=new RoundedBoxGeometry(w,h,d,1,r),c,x,y,z)
 }
 const o=mesh(p,shapes.cube??=new T.BoxGeometry(),c,x,y,z)
 o.scale.set(w,h,d);return o
}
export function cyl(p,a,b,h,x,y,z,c,n=12){
 const id='c'+[n,a,b,h]
 return mesh(p,shapes[id]??=new T.CylinderGeometry(a,b,h,n),c,x,y,z)
}
export function ell(p,w,h,d,x,y,z,c,n=12){
 const o=mesh(p,shapes['s'+n]??=new T.SphereGeometry(1,n,max(5,n*.64|0)),c,x,y,z)
 o.scale.set(w,h,d);return o
}
export function beam(p,from,to,r,c,n=8){
 const a=V(...from),b=V(...to),m=b.clone().add(a).multiplyScalar(.5)
 const o=cyl(p,r,r,a.distanceTo(b),m.x,m.y,m.z,c,n)
 o.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());return o
}
export function poster(p,w,h,x,y,z,m,ry=0){
 const o=mesh(p,shapes.plane??=new T.PlaneGeometry(),m,x,y,z,false)
 o.scale.set(w,h,1);o.rotation.y=ry;return o
}
export const floor=(p,w,d,x,y,z,m)=>{
 const o=poster(p,w,d,x,y,z,m);o.rotation.x=-PI/2;return o
}
export function tex(name,u=1,v=1,lit=false,tint=0xffffff){
 const key=name+[u,v,lit,tint]
 if(materials[key])return materials[key]
 const pic=textures[name+u+':'+v]??=loader.load(pics[name])
 pic.userData.keep=true;pic.colorSpace=T.SRGBColorSpace;pic.anisotropy=6
 pic.wrapS=pic.wrapT=T.RepeatWrapping;pic.repeat.set(u,v)
 const M=lit?T.MeshBasicMaterial:quality?T.MeshStandardMaterial:T.MeshLambertMaterial
 return materials[key]=new M({color:tint,map:pic,side:T.DoubleSide})
}
export function canvasMat(w,h,paint,lit=true,transparent=false){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const M=lit?T.MeshBasicMaterial:T.MeshStandardMaterial
 return new M({map,transparent,depthWrite:!transparent,side:T.DoubleSide})
}
export function label(p,text,w,h,x,y,z,bg='#101a27',color='#ffffff',angle=0){
 const key='sign'+text+w+h+bg+color
 const m=materials[key]??=canvasMat(1024,max(48,1024*h/w|0),(q,a,b)=>{
   if(bg){q.fillStyle=bg;q.fillRect(0,0,a,b)}
   q.font='900 '+Math.floor(b*.65)+'px Arial';q.textAlign='center';q.textBaseline='middle';q.fillStyle=color;q.fillText(text,a*.5,b*.54,a*.92)
 },true,!bg)
 return poster(p,w,h,x,y,z,m,angle)
}
export function blob(p,x,y,z,w,d,alpha=.5){
 const m=materials['blob'+alpha]??=canvasMat(64,64,q=>{
  const g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(6,8,12,'+alpha+')');g.addColorStop(1,'rgba(6,8,12,0)')
  q.fillStyle=g;q.fillRect(0,0,64,64)
 },true,true)
 return floor(p,w,d,x,y,z,m)
}
export function glow(p,x,y,z,w,h,color,alpha=.45){
 const key='glow'+color+alpha
 if(!materials[key]){
  const m=canvasMat(128,128,q=>{
   const g=q.createRadialGradient(64,64,0,64,64,64)
   g.addColorStop(0,'white');g.addColorStop(.19,'#ffffff68');g.addColorStop(1,'#ffffff00')
   q.fillStyle=g;q.fillRect(0,0,128,128)
  })
  materials[key]=new T.SpriteMaterial({map:m.map,blending:T.AdditiveBlending,transparent:true,opacity:alpha,color,depthWrite:false})
 }
 const s=new T.Sprite(materials[key]);s.scale.set(w,h,1);s.position.set(x,y,z);p.add(s);return s
}
// Batch rigid parts by surface type, keeping per-vertex color.
export function batch(p,recurse=false){
 if(recurse)for(const o of p.children.slice())if(o.isGroup)batch(o,true)
 const groups={}
 for(const o of p.children){
  if(!o.isMesh||o.material.map||o.material.vertexColors||o.material.transparent)continue
  const k=o.material.isMeshBasicMaterial?'unlit':'solid'
  ;(groups[k]??=[]).push(o)
 }
 for(const [key,list] of Object.entries(groups)){
  if(list.length<2)continue
  const geos=list.map(o=>{
   o.updateMatrix()
   const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   g.applyMatrix4(o.matrix)
   const a=new Float32Array(g.attributes.position.count*3)
   for(let j=0;j<a.length;j+=3)o.material.color.toArray(a,j)
   g.setAttribute('color',new T.BufferAttribute(a,3));p.remove(o)
   return g
  })
  const M=key==='unlit'?T.MeshBasicMaterial:quality?T.MeshStandardMaterial:T.MeshLambertMaterial
  mesh(p,mergeGeometries(geos),materials[key]??=new M({vertexColors:true}),0,0,0,key!=='unlit')
 }
}
// Elliptical cross-sections form the tapered limbs, cheekbones and clothing.
function loft(parent,rows,c,n=12){
 const verts=[],idx=[],uv=[]
 rows.forEach(([y,w,d,z=0,x=0],i)=>{
  for(let j=0;j<=n;j++){
   const a=tau*j/n
   verts.push(x+sin(a)*w,y,z+cos(a)*d);uv.push(j/n,i/(rows.length-1))
   if(i&&j){const v=i*(n+1)+j;idx.push(v-n-2,v-n-1,v,v-n-2,v,v-1)}
  }
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return mesh(parent,g,c,0,0,0)
}
export const skins=['#e4b491','#bc805c','#864c32','#5a3326']
export function human(parent,config={}){
 const {shirt='#142338',trim='#c3f539',num=10,skin=1,hair=0,street=false,name='',boots='#e9ecde'}=config
 const derm=skins[skin]||skins[1],shorts=street?'#202834':shirt,black='#101115'
 const root=group(parent),hips=group(root,0,.96,0),body=group(hips),head=group(body,0,.642,.026)
 const arms=[],legs=[],fore=[],calves=[]
 const shade=blob(root,0,.018,0,1.29,.91,.61)
 loft(body,[[-.03,.142,.093],[.04,.164,.11],[.09,.153,.103],[.15,.137,.099],[.27,.152,.106],[.38,.188,.115,.006],[.45,.187,.103],[.49,.135,.084],[.51,.07,.068]],shirt,16)
 cyl(body,.061,.069,.146,0,.529,.013,derm)
 cyl(body,.086,.095,.027,0,.503,0,trim)
 ell(hips,.182,.124,.119,0,-.019,-.006,shorts)
 loft(body,[[-.064,.191,.128],[-.02,.188,.131],[.017,.192,.132],[.053,.172,.123],[.077,.184,.129],[.125,.159,.111],[.16,.158,.112],[.187,.146,.108],[.26,.169,.114],[.344,.191,.119],[.407,.206,.122],[.458,.187,.108],[.49,.135,.086]],shirt,20)
 for(const s of [-1,1]){
  beam(body,[.068*s,.485,-.058],[.212*s,.446,-.04],.012,trim)
  beam(body,[.162*s,.075,-.046],[.175*s,.372,-.058],.006,trim)
 }
 const hairColor=['#1a1414','#322119','#110f10','#936542'][hair]
 if(config.longHair){
  ell(head,.103,.132,.079,0,-.017,-.063,hairColor,14)
  ell(head,.05,.154,.045,.008,-.094,-.149,hairColor,10).rotation.x=.26
  ell(head,.043,.052,.043,0,.022,-.146,hairColor,10)
  body.scale.x=.91;root.scale.setScalar(.955)
 }
 loft(head,[[-.105,.032,.042,.038],[-.081,.067,.077,.018],[-.04,.083,.094],[.005,.091,.104,-.003],[.06,.089,.104,-.009],[.108,.067,.081,-.012],[.132,.005,.013,-.01]],derm,16)
 ell(head,.096,hair===2?.078:.092,.114,0,.065,-.012,hairColor)
 ell(head,.095,.09,.072,0,.035,-.052,hairColor,16)
 ell(head,.015,.03,.018,0,-.01,.101,derm)
 ell(head,.027,.004,.006,0,-.057,.094,'#7f493a')
 if(hair!==2)for(let j=0;j<(street?26:10);j++){
  const a=tau*random(j+12),r=random(j)*.065
  ell(head,.038,.029+random(j+8)*.017,.044,sin(a)*r,.119-r*.46,cos(a)*r+.014,hairColor,7)
 }
 for(const s of [-1,1]){
  ell(head,.015,.026,.019,s*.088,-.009,-.009,derm,8)
  ell(head,.016,.005,.005,s*.038,.002,.091,'#211914',7)
  ell(head,.02,.004,.007,s*.038,.018,.092,hairColor,7).rotation.z=s*.15
  const arm=group(body,s*.184,.418,0),elbow=group(arm,s*.012,-.293,0);arms.push(arm);fore.push(elbow)
  loft(arm,[[-.315,.042,.044],[-.23,.046,.052],[-.12,.059,.064],[.012,.056,.06]],derm)
  loft(arm,[[-.172,.068,.068],[-.052,.074,.081],[.013,.069,.068],[.052,.032,.028]],shirt)
  cyl(arm,.068,.068,.018,0,-.16,0,trim)
  loft(elbow,[[-.266,.026,.029],[-.169,.034,.04],[-.061,.046,.051],[.02,.037,.042]],derm)
  ell(elbow,.034,.071,.042,0,-.295,.006,derm,8)
  ell(elbow,.016,.039,.016,-s*.024,-.275,.035,derm,7)
  const leg=group(hips,s*.092,-.034,0),knee=group(leg,0,-.422,0);legs.push(leg);calves.push(knee)
  loft(leg,[[-.457,.051,.058],[-.38,.059,.063],[-.226,.079,.089],[-.1,.089,.102],[.01,.08,.08]],street?shorts:derm)
  loft(leg,street?[[-.463,.062,.068],[-.33,.076,.081],[-.297,.073,.088],[-.234,.085,.099],[-.16,.092,.104],[-.088,.094,.119],[.035,.089,.111]]:[[-.263,.089,.104],[-.16,.101,.12],[-.05,.099,.119],[.046,.082,.106]],shorts)
  if(street){
   box(leg,.007,.246,.009,s*.087,-.145,0,'#77818b')
   loft(knee,[[-.405,.043,.046],[-.359,.044,.057],[-.344,.051,.057],[-.26,.051,.062],[-.147,.068,.077,-.018],[-.1,.061,.076],[.02,.063,.068]],shorts)
   cyl(elbow,.036,.032,.04,0,-.233,0,s===1?trim:'#202228')
   ell(arm,.075,.082,.087,0,-.022,0,shirt)
  }
  if(!street)box(leg,.013,.211,.03,s*.092,-.14,0,trim)
  loft(knee,[[-.431,.035,.042],[-.295,.041,.053,-.008],[-.165,.057,.071,-.018],[-.084,.056,.067,-.013],[.031,.049,.059]],street?shorts:derm)
  if(!street){
    loft(knee,[[-.429,.042,.049],[-.29,.043,.056,-.008],[-.15,.06,.074,-.019],[-.082,.06,.069,-.012]],shirt)
    cyl(knee,.062,.062,.02,0,-.097,-.011,trim)
  }
  ell(knee,.056,.057,.14,0,-.424,.061,boots)
  ell(knee,.058,.018,.143,0,-.461,.063,street?'#eeeeed':black)
  box(knee,.116,.013,.043,0,-.419,.073,street?'#797979':trim)
  leg.rotation.z=s*.04;arm.rotation.z=s*.12
 }
 if(!street){
  label(body,String(num),.251,.269,0,.254,-.125,null,trim,PI)
  if(name)label(body,name.toLocaleUpperCase('tr-TR'),.275,.062,0,.416,-.125,null,trim,PI)
  box(body,.04,.047,.013,-.093,.394,.103,trim)
  box(body,.041,.009,.009,.09,.395,.107,trim)
 }else{
  if(name){
   label(body,name,.28,.068,0,.382,-.127,null,'#fffafa',PI)
   label(body,String(num),.174,.19,0,.25,-.125,null,'#ebf3e6',PI)
   for(const s of [-1,1]){
    const bevel=box(body,.09,.012,.009,s*.044,.114,-.123,trim)
    bevel.rotation.z=s*.3
   }
  }
  box(body,.012,.43,.007,0,.251,.111,'#525a5f')
  box(body,.059,.015,.008,-.09,.38,.11,trim)
 }
 batch(root,true)
 let phase=0,step=0
 return {root,body,head,animate(dt,speed=0,kick=0,pose='',clock=0){
  step=ease(step,min(1,speed/1.3),16,dt)
  const race=clamp((speed-2)/4,0,1)
  phase+=dt*step*(6+race*7)
  const wave=sin(phase)*step,breath=sin(clock*2.7)*.006
  hips.position.y=.963+abs(wave)*.041+breath
  body.rotation.x=.025+step*.08+race*.17;body.rotation.y=-wave*.16
  head.rotation.y=-body.rotation.y*.55+.061*sin(clock*1.59)
  head.rotation.x=-body.rotation.x*.8
  legs.forEach((leg,i)=>{
    const s=i?1:-1
    leg.rotation.x=wave*s*(.43+race*.39)-step*.17-.042
    calves[i].rotation.x=.084+step*.21+max(0,cos(phase)*s)*step*(.62+race*.64)
    arms[i].rotation.x=-s*wave*(.36+race*.47)+race*.37
    arms[i].rotation.z=s*(.13+.055*step)
    fore[i].rotation.x=-.16-step*(.36+race*.96)
    if(pose==='cheer'){arms[i].rotation.z=s*(2.3+.2*sin(clock*9));fore[i].rotation.x=-.45}
    if(pose==='dive'){arms[i].rotation.z=s*2.75}
    if(pose==='jump'){arms[i].rotation.z=s*1.23;legs[i].rotation.x=-.31-s*.37;calves[i].rotation.x=1.14}
    if(pose==='sit'){hips.position.y=.584;legs[i].rotation.x=-1.51;calves[i].rotation.x=1.54;fore[i].rotation.x=-1.12}
    if(pose==='pedal'){
      hips.position.y=1.006+.012*sin(clock*12)
      body.rotation.x=.69;head.rotation.x=-.56
      const phase=clock*6+i*PI
      const down=hips.position.y-.517+.158*cos(phase),forward=.344-.158*sin(phase)
      const knee=Math.acos(clamp(hypot(down,forward)/.844,-1,1))
      leg.rotation.x=-Math.atan2(forward,down)-knee
      calves[i].rotation.x=knee*2
      arms[i].rotation.x=-1.04;fore[i].rotation.x=-1.78
    }
  })
  if(kick>0){legs[1].rotation.x=sin(kick*PI*2)*1.14;calves[1].rotation.x=max(.09,kick*1.1);arms[0].rotation.z=-.84}
  if(pose==='drink'||pose==='eat'){arms[1].rotation.x=-.83;fore[1].rotation.x=-2.21;head.rotation.x=-.21}
  if(pose==='lift'){hips.position.y-=.31*abs(sin(clock*3));for(const i of [0,1]){arms[i].rotation.x=-1.3;fore[i].rotation.x=-1;legs[i].rotation.x=-1.13*abs(sin(clock*3));calves[i].rotation.x=2*abs(sin(clock*3))}}
 },hand:fore[1],shade}
}
