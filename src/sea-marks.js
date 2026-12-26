import {T,group,mesh,beam,cyl,ell,box,mat,flat,finish,batch,canvasMat,poster,glow,label,PI,tau,sin,cos,random,cam,scene,quality} from './engine.js'
import {sandHeight,seaLevel} from './waves.js'
import {boathouse,pots,reefs,slip,reach,lanternRock} from './kayak.js'
import {craft} from './cedar.js'
import {boatInlay,completeCollection} from './commissions.js'
import {glass,availablePot} from './blue-hour.js'

function rack(w){
 const {x,z}=boathouse,y=sandHeight(x,z+1.32)
 const rack=group(w.static,x,y,z+1.32)
 w.hotSpot(x,z,'kayak','Deniz kanosu · Ücretsiz',2.03)
 w.wall(x,z+1.32,4.32,.94,false)
 const pine=finish('timber','#a56938',1,1)
 const ink=finish('enamel','#194f54'),gold=mat('#edb460',.49)
 for(const dx of [-1.32,1.32]){
  for(const s of [-1,1]){
   box(rack,.1,.811,.114,dx,.286,s*.36,pine).rotation.x=-.44*s
   beam(rack,[dx,.01,s*.433],[dx*.54,.453,s*.239],.034,pine)
  }
  box(rack,.135,.111,1.14,dx,.384,0,ink)
  box(rack,.156,.092,.87,dx,.469,0,'#2e3430',.026)
  cyl(rack,.04,.04,.194,dx,.384,-.552,gold).rotation.x=PI/2
 }
 const sign=group(rack,-1.88,0,.312)
 box(sign,.085,1.95,.085,0,.89,0,pine)
 box(sign,1.39,.492,.101,0,1.558,0,pine,.018)
 const logo=canvasMat(768,260,(g,l,h)=>{
  g.fillStyle='#0b484b';g.fillRect(0,0,l,h)
  g.strokeStyle='#fac678';g.lineWidth=6;g.strokeRect(11,11,l-22,h-22)
  g.fillStyle='#f7ecd4';g.textAlign='center'
  g.font='bold 99px Georgia';g.fillText('Deniz Kanosu',l/2,128,l-88)
  g.fillStyle='#ffcb85';g.font='bold 42px Arial';g.fillText('B E B E K     /     0 7',l/2,207)
 },false)
 for(const s of [-1,1])poster(sign,1.343,.459,0,1.558,s*.053,logo,s>0?0:PI)
 const ring=mesh(sign,new T.TorusGeometry(.219,.049,10,42),mat('#d74920',.67),-.142,.856,-.146)
 for(const s of [-1,1])for(const k of [-1,1]){
  box(sign,.093,.111,.101,ring.position.x+s*.155,.856+k*.155,-.146,'#f5e6c9',.02).rotation.z=-s*k*PI/4
 }
 // One boat. It is carried from its rack onto the water at embarkation.
 const model=craft(scene)
 model.traverse(o=>{if(o.isMesh)o.layers.enable(2)})
 function dry(){
  model.position.set(x,y+.695,z+1.32)
  model.rotation.set(-.032,PI/2,-.083,'YXZ')
 }
 dry()
 batch(rack,true)
 return {model,dry}
}

function outcrop(p,b,i){
 const {x,z,r}=b
 const blocks=['#72746a','#7a7261','#877f73','#796e5d','#484548','#5a5751']
 const geo=new T.IcosahedronGeometry(1,1)
 const a=geo.attributes.position
 for(let j=0;j<a.count;j++){
  const x=a.getX(j),y=a.getY(j),z=a.getZ(j)
  const n=1+.126*sin(x*19+z*21.42+y*28)
  a.setXYZ(j,x*n,Math.sign(y)*Math.pow(Math.abs(y),.548)*n,z*n)
 }
 geo.computeVertexNormals()
 const layers=i?2:4
 for(let level=0;level<layers;level++){
  const count=level?7+level*3:1
  for(let j=0;j<count;j++){
   const k=i*143+level*20+j
   const d=r*level/layers*(.84+.166*random(k))
   const theta=tau*(j/count+.19*level)+.09*random(83+k)
   const s=level?r*(.24+.11*random(k+75)):r*.614
   const h=s*(.49+random(k+57)*.73)
   const wet=level===layers-1
   const color=blocks[wet?4+(random(k+218)*2|0):random(k+86)*4|0]
   const y=seaLevel-.14+(1-level/layers)*.295*r-h*.28
   const stone=mesh(p,geo,finish('highland',color),x+sin(theta)*d,y,z+cos(theta)*d)
   stone.scale.set(s,h,s*.789);stone.rotation.set(-.34+random(k+51)*.75,theta,.14*random(k))
  }
 }
}

// The lantern turns independently of the stone gallery. A single additive
// beam fades at both edges. No extra shadow-casting lights over the bay.
function breakwater(){
 const rocks=group()
 reefs.forEach((b,i)=>outcrop(rocks,b,i))
 batch(rocks)
 const q=group(rocks,lanternRock.x,0,lanternRock.z)
 const white=finish('masonry','#f8dec0',3,2),sand=finish('masonry','#ae9775',3,2)
 const red=finish('masonry','#b43120',3,2),roof=finish('enamel','#27504f'),rail=mat('#283d39',.62,.24)
 const brass=mat('#c29858',.32,.52)
 cyl(q,2.14,2.57,1.659,0,1.093,0,sand,32)
 cyl(q,2.27,2.27,.18,0,1.995,0,white,36)
 cyl(q,1.427,1.58,.394,0,2.278,0,sand,36)
 for(let j=0;j<5;j++){
  const r=1.426-.092*j
  cyl(q,r-.092,r,1.103,0,3.02+j*1.102,0,j%2===1?red:white,40)
 }
 cyl(q,1.471,.96,.45,0,8.202,0,white,36)
 cyl(q,1.552,1.552,.196,0,8.49,0,roof,40)
 cyl(q,.996,.996,.34,0,8.732,0,red,28)
 cyl(q,1.089,1.089,.139,0,10.224,0,roof,36)
 cyl(q,.162,1.084,.577,0,10.553,0,roof,36)
 cyl(q,.034,.051,1.156,0,11.058,0,brass)
 ell(q,.121,.161,.121,0,10.892,0,brass)
 for(let j=0;j<20;j++){
  const a=j*tau/20,x=sin(a),z=cos(a)
  cyl(q,.023,.028,.734,1.456*x,8.939,1.456*z,rail,7)
  if(j%2)continue
  cyl(q,.046,.052,1.281,.931*x,9.54,.931*z,roof,8)
  beam(q,[x*.991,8.011,z*.991],[x*1.44,8.419,z*1.44],.069,rail,7)
 }
 for(const h of [8.89,9.291])mesh(q,new T.TorusGeometry(1.46,.026,5,48),rail,0,h,0).rotation.x=PI/2
 for(let j=0;j<4;j++){
  const a=PI*.5*j+2.44,s=sin(a),c=cos(a),h=5.21+j*.628,r=1.428-(h-2.471)*.083
  box(q,.481,.751,.139,s*r,h,c*r,sand,.046).rotation.y=a
  box(q,.324,.604,.093,s*(r+.064),h,c*(r+.064),mat('#1a3845',.21),.018).rotation.y=a
  box(q,.341,.04,.028,s*(r+.115),h,c*(r+.115),brass).rotation.y=a
  box(q,.029,.64,.028,s*(r+.115),h,c*(r+.115),brass).rotation.y=a
 }
 const entrance=group(q)
 entrance.rotation.y=2.231
 box(entrance,1.16,2.28,.343,0,3.183,1.283,sand,.057)
 box(entrance,.93,2.123,.284,0,3.126,1.376,roof,.02)
 for(const h of [2.628,3.523])box(entrance,.72,.648,.063,0,h,1.517,rail,.03)
 box(entrance,1.32,.121,.745,0,4.291,1.39,roof).rotation.x=.206
 box(entrance,1.264,.154,.569,0,2.124,1.744,sand)
 ell(entrance,.046,.053,.047,.369,3.034,1.539,brass)
 label(entrance,'KARABURUN',1.211,.236,0,4.562,1.309,'#15454a','#fae3b8')
 batch(q,true)
 rocks.traverse(o=>{o.layers.enable(2);o.castShadow=false})
 const glass=new T.MeshBasicMaterial({color:'#bdd8dc',opacity:.225,transparent:true,depthWrite:false})
 cyl(q,.923,.923,1.272,0,9.538,0,glass,30)
 const light=new T.MeshBasicMaterial({color:0xffe4b3})
 const lens=group(q,0,9.534,0)
 const lamp=cyl(lens,.348,.348,1.252,0,0,0,light,24)
 for(let i=-4;i<=4;i++)cyl(lens,.45,.395,.036,0,i*.123,0,brass,24)
 batch(lens)
 lamp.layers.enable(2)
 const coneMaterial=new T.ShaderMaterial({
  uniforms:{power:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  side:T.DoubleSide,
  vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 st;
   uniform float power;
   void main(){
    float y=st.y;
    float dust=(.983+.017*sin(y*53.))*pow(y,3.)*power;
    gl_FragColor=vec4(.98,.742,.4,dust*.075);
   }`
 })
 const ray=mesh(lens,new T.CylinderGeometry(.216,3.427,36,32,1,true),coneMaterial,0,-.631,18.221,false)
 ray.rotation.x=-1.535
 ray.visible=!!quality
 const halo=glow(lens,0,0,.537,6,6,'#ffd391',.93)
 halo.layers.enable(2)
 const hot=glow(lens,0,0,.477,2.14,2.14,'#ffe9b9',.98)
 hot.layers.enable(2)
 const lit=new T.Color('#ffcb74')
 return (age,day)=>{
  const night=Math.min(1,Math.max(.0,(.783-day)*1.771))
  const a=lens.rotation.y=.614*age
  const flash=Math.max(0,cos(a-Math.atan2(cam.position.x-q.position.x,cam.position.z-q.position.z)))**46
  const power=night*(.47+.89*flash)
  coneMaterial.uniforms.power.value=night
  ray.visible=!!quality&&night>.06
  halo.scale.setScalar(4.89*power)
  hot.scale.setScalar(2.645*power)
  light.color.copy(lit).multiplyScalar(.4+7*power)
 }
}

function seaMark(i){
 const {x,z,glass:id}=pots[i],ink=glass[id]
 const top=group(scene,x,seaLevel,z)
 const rope=mat('#5d635b',.816),ring=mat('#153334',.57),coat=mat(ink.hex,.43)
 cyl(top,.185,.146,.142,0,.071,0,coat,18)
 cyl(top,.168,.189,.061,0,.158,0,'#f3eec9',18)
 cyl(top,.123,.17,.079,0,.223,0,coat,18)
 cyl(top,.022,.029,.771,0,.587,0,ring,8)
 mesh(top,new T.TorusGeometry(.05,.012,7,16),ring,0,.293,0)
 cyl(top,.084,.071,.043,0,.256,0,ring)
 cyl(top,.021,.022,.85,0,-.431,0,rope)
 batch(top)
 const cap=ell(top,.045,.056,.045,0,.981,0,flat(ink.hex))
 const flag=group(top,0,.796)
 const tex=canvasMat(184,184,(g,w,h)=>{
  g.clearRect(0,0,w,h)
  g.beginPath();g.arc(92,92,88,0,tau);g.fillStyle=ink.hex;g.fill()
  g.lineWidth=14;g.strokeStyle='#123238';g.stroke()
  g.textAlign='center';g.fillStyle='#123238';g.font='bold 124px Arial';g.fillText(i+1,92,136)
 },true,true)
 poster(flag,.355,.355,0,0,.052,tex)
 const light=glow(flag,0,.211,0,.886,.886,ink.hex,.423)
 top.traverse(o=>{o.layers.enable(2);o.castShadow=false})
 return {top,cap,flag,light}
}

function crossing(){
 const {west,east,north,south,mouth,cut}=reach
 const points=[]
 function line(x,z,dx,dz){
  const steps=Math.ceil(Math.hypot(dx,dz)/4.5)
  for(let i=1;i<=steps;i++)points.push([x+dx*i/steps,z+dz*i/steps])
 }
 line(west,north,0,south-north)
 line(west,south,east-west,0)
 line(east,south,0,mouth-south)
 line(east,mouth,cut-east,0)
 line(cut,mouth,0,north-mouth)
 line(cut,north,-.3,0)
 line(slip.x-1.8,north,west-slip.x+1.8,0)
 const geo=new T.SphereGeometry(.126,8,5)
 const floats=new T.InstancedMesh(geo,flat('#efefdb'),points.length)
 floats.instanceMatrix.setUsage(T.DynamicDrawUsage)
 floats.frustumCulled=false
 scene.add(floats)
 const m=new T.Matrix4()
 return (visible,water,age,wind)=>{
  floats.visible=visible
  if(visible){
   for(let j=0;j<points.length;j++){
    const [x,z]=points[j]
    floats.setMatrixAt(j,m.makeTranslation(x,water(x,z,age,wind)+.026,z))
   }
   floats.instanceMatrix.needsUpdate=true
  }
 }
}

export function harbourMarks(w){
 const {model,dry}=rack(w)
 const beacon=breakwater(),boundary=crossing()
 const marks=pots.map((p,i)=>seaMark(i))
 const {surface}=w.harbour
 let painted=false,blade=null
 return {model,dry,marks,update(age,wind,day){
  beacon(age,day)
  const k=w.harbour.kayak,here=w.pastime
  const active=!!k
  boundary(active,surface,age,wind)
  model.visible=active||model.position.distanceToSquared(cam.position)<3000
  if(model.visible){
   const use=!w.c.mavi?.plain&&completeCollection(w.c)
   const shaft=this.rig?.shaft
   if(use!==painted||use&&shaft&&shaft!==blade){
    const pieces=use?boatInlay(w.c):null
    if(painted!==use)model.finish(pieces)
    if(shaft)shaft.finish(pieces)
    blade=shaft
    painted=use
   }
  }
  for(let i=0;i<marks.length;i++){
   const {top,cap,flag,light}=marks[i]
   const {x,z}=pots[i]
   const d=(cam.position.x-x)**2+(cam.position.z-z)**2
   const lifting=here?.haul?.i===i?here.haul.time:0
   top.visible=(active||d<1600)&&lifting<.936
   if(!top.visible)continue
   const loaded=availablePot(w.c,i)
   const wanted=active&&here.target===i
   flag.visible=active&&loaded&&!lifting
   flag.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z)
   flag.scale.setScalar(wanted?1.26:1)
   cap.visible=loaded
   light.visible=wanted||day<.437
   top.position.y=surface(x,z,age,wind)-.086+sin(age*2.4+i)*.024+(loaded?.064:0)-1.2*lifting*lifting
   top.rotation.z=.089*sin(age*1.77+i)
   top.rotation.x=.051*cos(age*1.33+i)
  }
 }}
}
