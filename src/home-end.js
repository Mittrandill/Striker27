import {T,cam,group,canvasMat,human,beam,sin,cos,PI,V} from './engine.js'
import {frontCast,wearsColours} from './fan-trips.js'
import {guestSeat} from './match-day.js'
import {banners} from './farm-tickets.js'
import {clubs,clamp} from './data.js'
import {gripAt,palmAxes,curlFingers} from './handcraft.js'

// This bay is on the positive-Z goal line, local +Z pointing at the pitch.
export const frontRow=()=>({x:guestSeat*.595,row:2.45,distance:59+3.95})
export const familyCut=4.68,endCut=7.1

function paint(c,scarf){
 const [club,,home,trim]=clubs[c.club]
 const navy='#10253a',cream='#fff1cd'
 return canvasMat(1536,scarf?192:448,(g,w,h)=>{
  const stripe=(color,y,height)=>{g.fillStyle=color;g.fillRect(0,y,w,height)}
  stripe(scarf?home:cream,0,h)
  for(const end of [false,true]){
   stripe(scarf?trim:home,end?h-26:0,26)
   stripe(scarf?home:trim,end?h-33:26,7)
   g.setLineDash([8,5]);g.strokeStyle='#080f2344';g.lineWidth=2
   g.beginPath();g.moveTo(0,end?h-12:12);g.lineTo(w,end?h-12:12);g.stroke()
  }
  g.textAlign='center';g.textBaseline='middle'
  if(scarf){
   g.fillStyle=trim;g.font='italic 900 124px Arial'
   g.fillText(club.toLocaleUpperCase('tr'),w/2,102,w-434)
  }else{
   // Sun seal on the left, shirt number on the right. Names are drawn as
   // plain text into the cloth and never become markup or texture keys.
   g.fillStyle='#e2a228'
   for(let i=0;i<16;i++){
    g.save();g.translate(166,224);g.rotate(i*PI/8)
    g.fillRect(-6,91,12,33);g.restore()
   }
   g.beginPath();g.arc(166,224,80,0,2*PI);g.fill()
   g.fillStyle='#b64723'
   g.beginPath();g.arc(166,224,63,0,PI);g.fill()
   g.fillStyle=navy;g.font='italic 900 157px Arial'
   g.fillText((banners[c.farm?.ticket?.sign]||club).toLocaleUpperCase('tr'),758,161,918)
   g.fillStyle='#ad451e';g.font='italic bold 116px Georgia'
   g.fillText(c.name,758,315,890)
   g.fillStyle=navy;g.beginPath();g.arc(1366,224,120,0,2*PI);g.fill()
   g.fillStyle=cream;g.font='900 142px Arial';g.fillText(c.num,1366,234,203)
  }
  for(let i=0;i<h;i+=3)stripe('#281e1815',i,1)
  for(let i=0;i<w;i+=3){g.fillStyle='#fff8da18';g.fillRect(i,0,1,h)}
 },false)
}
function cloth(root,c,scarf){
 const geo=new T.PlaneGeometry(1,1,scarf?24:54,scarf?3:12)
 const mesh=new T.Mesh(geo,paint(c,scarf))
 root.add(mesh)
 const {uv,position}=geo.attributes
 // Displacement happens in the cloth's own axes, with slack between the
 // fastenings and smaller ripples on the loose edge.
 const width=scarf?.912:3.04,height=scarf?.119:.915
 geo.boundingSphere=new T.Sphere(V(),2)
 return {mesh,update(t,stretch=width){
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=1-uv.getY(i)
   const x=stretch*(u-.5),loop=sin(PI*u)
   const slack=scarf?.028+.008*sin(t*6):.061
   const y=height*(.5-v)-slack*loop+(scarf?.003:.012)*sin(9*u+t*2.6)*loop
   const z=scarf?.017*loop*sin(12*u-t*4):.022*sin(44*u+t+v*.87)+
    .023*sin(24*u-v*2+t*1.55)+v*.028*sin(t*3.1+16*u-1.8*v)
   position.setXYZ(i,x,y,z)
  }
  position.needsUpdate=true;geo.computeVertexNormals()
 }}
}
const along=V(),inward=V(),target=V(),orient=new T.Quaternion()
const grips=[V(),V()],across=V(1,0,0),gaze={position:V(0,1,0)}
function raise(o,i,t,level,scarf){
 const k=i===1||i===5?-1:1
 const wave=sin(7.8*t+i)
 const a=.914+.052*sin(4*t+i)
 if(!o.bones)return
 if(i===2){
  const tilt=.117*cos(4.2*t)
  scarf.mesh.position.set(0,1.963+.087*level+.03*sin(t*5.1),.252)
  scarf.mesh.rotation.z=tilt
  for(const side of [-1,1]){
   target.set(side*(a*.5-.038),0,0).applyQuaternion(scarf.mesh.quaternion).add(scarf.mesh.position)
   palmAxes(orient,along.set(.19*side,1,.28).normalize(),inward.set(.14*side,.071,-1))
   gripAt(o,side,target,orient,.817)
   const palm=grips[(side+1)/2].set(.073,.042,.006*side)
   o.bones[side===1?'LHand':'RHand'].localToWorld(palm)
   o.root.worldToLocal(palm)
  }
  const [right,left]=grips
  scarf.mesh.position.lerpVectors(right,left,.5)
  scarf.mesh.quaternion.setFromUnitVectors(across,target.subVectors(left,right).normalize())
  scarf.update(t,right.distanceTo(left)+.109)
 }else if(i===3||i===4){
  const part=Math.max(0,sin((i===3?10.4:8.5)*t))**1.55
  for(const side of [-1,1]){
   target.set(side*(.018+.141*part),1.348+.075*level+.026*sin(3*t)+side*.021,.392+.021*part+side*.024)
   palmAxes(orient,along.set(-side*.101,.923,.77).normalize(),inward.set(-side,0,0))
   gripAt(o,side,target,orient,.04+.135*part)
  }
 }else for(const side of [1,-1]){
  const b=o.bones,key=side===1?'L':'R'
  const u=side===k?level:0
  o.aim(b[key+'UpperArm'],b[key+'Forearm'],side*(.28+.48*u),-1+1.58*u,.31)
  o.aim(b[key+'Forearm'],b[key+'Hand'],-side*.49*(1-u)+.42*u*wave,-.57+1.66*u,.59-.411*u)
  curlFingers(o,side,side===k?(i?.85:.03):.3)
 }
 const focus=o.bones.LEye
 if(focus){
  o.aim(o.head,gaze,-.03+.074*cos(t*3+i),-.104+.024*sin(5*t+i),1,.91)
 }
 o.tilt(o.head,-.023+.021*cos(3*t+i),.068*sin(2.13*t+i),.035*sin(2.6*t-i))
 o.faceControls?.(.66,0,0,level*(.291+.216*cos(t*12+i)))
}
export function homeEnd(c,bay,family,guest){
 const root=group(undefined,-bay.x,bay.row,bay.distance)
 root.rotation.y=PI
 const row=group(root),flag=cloth(root,c,false)
 flag.mesh.position.set(0,.442,.832)
 flag.update(0)
 for(const s of [-1,1])beam(root,[s*1.553,.899,.56],[s*1.501,.906,.841],.014,'#ebd5a3',7)
 const cast=frontCast(family,guest)
 const actors=[1,2,0,3,4,5,6].map((i,j)=>{
  const x=[-.954,0,.954,-1.794,1.836,-2.626,2.637][j]
  const person=cast[j],o=human(row,person)
  if(j===1&&guest&&wearsColours(guest.id,o.identity?.base))o.changeLayer?.('support',clubs[c.club])
  o.root.position.set(x,0,i<3?.163:.059)
  o.root.rotation.y=-x*(i<3?.056:.096)
  o.root.traverse(p=>{p.castShadow=false})
  return {o,i,id:person.identity,scarf:i===2?cloth(o.root,c,true):null}
 })
 const centre=root.position.clone();centre.y+=1
 const offset=V(),look=V()
 let age=0,last=0,near
 function move(t,dt,force=false,cheer=0){
  if(!force)cam.userData.focusDistance=0
  offset.subVectors(centre,cam.position)
  const distance=offset.length()
  const close=force||distance<(near?34:31)&&look.set(0,0,-1).applyQuaternion(cam.quaternion).dot(offset)>distance*.12
  if(close!==near){near=row.visible=close;bay.occupy(near)}
  if(!near)return
  age+=dt
  if(force||age-last>.051){flag.update(t);last=age}
  for(const {i,o,scarf} of actors){
   const phase=t+i*.37
   const up=force?.942+.051*sin(4*phase):clamp(cheer+.31+.225*cos(3.2*phase),0,1)
   o.animate(dt,0,0,'',phase)
   raise(o,i,phase,up,scarf)
   o.root.position.y=.024+up*(.014+.027*(i%3))*Math.max(0,sin(7.7*phase))
  }
 }
 function shot(t,dt){
  const u=clamp((t-familyCut)/(endCut-familyCut),0,1)
  const depth=Math.max(3.175,3.256/cam.aspect+.53)+.29*(1-u)
  cam.userData.focusDistance=depth+.123
  cam.position.set(centre.x+.321-.614*u,centre.y-.054+.083*u,centre.z-depth)
  cam.lookAt(centre.x,centre.y+.046+.021*u,centre.z)
  move(t,dt,true)
 }
 return {move,shot,actors,row,flag}
}
