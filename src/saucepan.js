import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {T,PI,sin,cos,V,random,mesh,group,mat,finish,box,ell,batch} from './engine.js'
import {lathe,rim,lemon,basilLeaf} from './meals.js'
import {smooth} from './boarding.js'

// A small cream enamel pouring pan. Its handle is on the roll axis, so it
// can turn in the hand while the lip stays above the hot skillet.
const aim=V(),mouth=V()
export function pourer(parent){
 const pot=group(parent),body=group(pot)
 const blue=finish('enamel','#28696b'),white=mat('#ffefd4',.28)
 lathe(body,[[0,0],[.037,0],[.064,.01],[.075,.033],[.078,.051],[.075,.052],[.071,.034],[.06,.014],[.037,.005],[0,.005]],white,42)
 rim(body,.077,.0027,.051,blue)
 rim(body,.074,.0019,.034,blue)
 const wood=finish('walnut','#a2663e')
 box(body,.019,.014,.123,0,.031,.111,blue,.005)
 box(body,.028,.023,.143,0,.032,.197,wood,.011)
 batch(body,true)
 const pulp=group(body),eggs=group(body),flavour=group(body)
 const tomato=mat('#db4320',.39),yolk=mat('#ffc116',.2),clear=mat('#ffdf8b',.17)
 for(let i=0;i<45;i++){
  const x=.0088*Math.sqrt(i)*cos(i*2.4),z=.0088*Math.sqrt(i)*sin(i*2.4)
  const bite=box(pulp,.015,.012,.014,x,.034+.009*random(i),z,i%9===1?'#7b8928':i%4?tomato:'#fe8241',.003)
  bite.rotation.set(.04,i,.103*i)
 }
 batch(pulp)
 ell(eggs,.069,.014,.069,0,.026,0,clear,28)
 for(const s of [-1,1])ell(eggs,.021,.012,.022,s*.024,.041,-s*.008,yolk,25)
 batch(eggs)
 lemon(flavour,-.029,.03,-.014,.24)
 lemon(flavour,.025,.032,.016,-.21)
 const basil=group(flavour)
 for(let j=0;j<4;j++)basilLeaf(basil,0,.036,0,j*PI/2+.267,.045,.31)

 // One draw for all the falling tomato, two intact yolks and a short
 // ribbon of egg white. Use the live lip position as the spawn point.
 const n=40,drops=new T.InstancedMesh(new RoundedBoxGeometry(1,.81,.96,1,.21),tomato,n)
 drops.instanceMatrix.setUsage(T.DynamicDrawUsage);drops.frustumCulled=false
 parent.add(drops)
 const pose=new T.Matrix4(),spin=new T.Euler(),size=V()
 const yolks=[-1,1].map(()=>ell(parent,.021,.017,.022,0,0,0,yolk,20))
 const flow=new T.CylinderGeometry(1,1,1,10,17,true),a=flow.attributes.position
 const vertices=a.clone()
 const stream=mesh(parent,flow,clear,0,0,0)
 stream.frustumCulled=false
 a.setUsage(T.DynamicDrawUsage)
 const hide=()=>{
  pot.visible=false;drops.visible=false;stream.visible=false
  for(const y of yolks)y.visible=false
 }
 function update(kind,t,approach,herb,heat){
  hide()
  if(!kind)return
  pot.visible=true
  const tilt=smooth(t,.079,.528)*(1-smooth(t,.903,1.217))
  const near=approach*(1-smooth(t,.99,1.398))
  pot.rotation.set(-.16+heat*.039,.443-.246*tilt,.068+tilt*1.703,'YXZ')
  pot.position.set(.143+.192*(1-near)-.071*tilt,.114+.062*tilt+.021*(1-near),.131+.047*(1-near)-.146*tilt)
  const contents=kind==='tomato'?pulp:kind==='egg'?eggs:flavour
  for(const k of [pulp,eggs,flavour])k.visible=k===contents&&t<.824
  basil.visible=herb
  const empty=smooth(t,.232,.856)
  contents.position.set(-.027*empty,-.013*empty,0)
  contents.scale.set(1-.5*empty,1-.72*empty,1-.37*empty)
  pot.updateMatrix()
  mouth.set(-.075,.052,0).applyMatrix4(pot.matrix)
  if(kind==='tomato'){
   let count=0
   for(let j=0;j<n;j++){
    const start=.347+random(31*j+41)*.454
    if(t<start||t>1.092)continue
    const f=Math.min(1,(t-start)/.168),land=t-start-.168
    const settle=1-smooth(t,.896,1.092)
    const r=.0156*Math.sqrt(j)+.012*smooth(land,0,.11),a=2.4*j
    aim.set(r*cos(a),.021,r*sin(a)).lerp(mouth,1-f)
    aim.y+=4.905*.168**2*f*(1-f)+.006*sin(PI*smooth(land,0,.09))
    const k=(.013+.007*random(j))*settle
    pose.makeRotationFromEuler(spin.set(.21*sin(a)+3*(1-f),a,.14-.26*random(j+41)))
    pose.scale(size.setScalar(k)).setPosition(aim)
    drops.setMatrixAt(count++,pose)
   }
   drops.count=count;drops.visible=count>0;drops.instanceMatrix.needsUpdate=true
  }else if(kind==='egg'){
   for(const [j,yolk] of yolks.entries()){
    const f=Math.min(1,(t-.363-.278*j)/.142)
    if(f<0||t>1.066)continue
    yolk.visible=true
    const lift=smooth(t,.716,1.066)
    yolk.position.lerpVectors(mouth,aim.set(j?.038:-.038,.036+lift*.005,j?.016:-.008),f)
    yolk.scale.set(.021,.017-.008*lift,.022)
    yolk.position.y+=4.905*.142**2*f*(1-f)
   }
   stream.visible=t>.317&&t<.963
   if(!stream.visible)return
   const end=smooth(t,.317,.46),tail=smooth(t,.836,.963)
   for(let i=0;i<a.count;i++){
    const r=(.5-vertices.getY(i)),f=tail+r*(end-tail)
    const side=.008*(.82+.17*cos(r*14-t*41)+.17*sin(t*54))
    const z=mouth.z+.015*sin(17*t)*f
    a.setXYZ(i,mouth.x*(1-f)+vertices.getX(i)*side,
     mouth.y+(.033-mouth.y)*f+4.905*.138**2*f*(1-f),z+vertices.getZ(i)*side)
   }
   a.needsUpdate=true;flow.computeVertexNormals()
  }
 }
 return {pot,mouth,update}
}
