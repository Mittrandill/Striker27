import {T,PI,group,box,cyl,ell,beam,mesh,floor,blob,mat,finish,label,canvasMat,batch,random,cos,sin,arc} from './engine.js'
import {clad,face} from './house-fabric.js'
import {tree} from './foliage.js'

const milk='#f5ebd4',ink='#302724',rust='#963b2b',dark='#222229',straw='#dbad50'
const {hypot,abs,min,max}=Math
const tau=2*PI
const clay='#b18c61'
const timber=c=>finish('timber',c)
const steel=c=>finish('bronze',c)
const hide=c=>finish('suede',c,1.4,1.4)

// Use the same roof pitch and corner boards for the henhouse and cowshed.
function gable(p,x,z,width,depth,eave,rise,sill=0){
 const half=width*.5,front=z+depth*.5
 const red=finish('clapboard',rust),white=timber(milk),roof=steel('#485b60')
 clad(p,width,eave,depth,x,sill+eave*.5,z,red,true)
 const y=sill+eave
 for(const s of [-1,1]){
  const end=z+s*depth*.5
  face(p,[[x-s*half,y,end],[x+s*half,y,end],[x,y+rise,end]],[0,0,width,0,half,rise],red)
  for(const k of [-1,1]){
   box(p,.15,eave+.12,.15,x+half*k,y-eave*.5,end,white)
   beam(p,[x,y+rise,end+s*.09],[x+k*(half+.26),y-.26*rise/half,end+s*.09],.088,white,5)
  }
  box(p,width,.146,.095,x,y,end+s*.06,white)
  const slope=Math.atan2(rise,half),length=hypot(half,rise)+.45
  const at=x+s*length*.5*cos(slope),height=y+rise-length*.5*sin(slope)
  box(p,length,.128,depth+.88,at,height,z,roof).rotation.z=-s*slope
  for(let u=-depth/2;u<=depth/2+.01;u+=.91)
   box(p,length,.079,.051,at,height+.074,z+u,roof).rotation.z=-s*slope
  box(p,length,.228,.112,at,height,front+.445,white).rotation.z=-s*slope
 }
 box(p,.176,.137,depth+.97,x,y+rise+.085,z,roof)
}

function barn(w,p){
 const x=400,z=-115,white=timber(milk),green=steel('#6b8985')
 gable(p,x,z,15,12,4.4,3.47)
 w.wall(x,z,15.25,12.28)
 clad(p,15.19,.57,12.19,x,.28,z,finish('masonry','#ccba98'))
 // Open sliding doors frame a deep, shaded feed store.
 box(p,5.52,3.65,.23,x,1.82,-108.88,'#33221e')
 for(const s of [-1,1]){
  const u=x+s*2.5
  clad(p,2.76,3.59,.21,u,1.81,-108.58,finish('clapboard','#7a251b'),true)
  for(const k of [-1,1]){
   box(p,.115,3.6,.085,u+k*1.34,1.81,-108.44,white)
   box(p,2.77,.142,.089,u,1.81+k*1.726,-108.44,white)
   box(p,4.27,.141,.084,u,1.81,-108.442,white).rotation.z=.904*k
   box(p,1.14,.1,.17,x+s*5.62,2.59+.62*k,-108.91,white)
  }
  box(p,1.13,1.24,.047,x+s*5.62,2.59,-108.95,'#384648')
  for(let j=-1;j<=1;j++)box(p,.08,1.25,.084,x+s*5.62+j*.55,2.59,-108.89,white)
  for(let j=0;j<4;j++){
   const v=z-4.3+2.84*j
   box(p,.093,1.42,1.88,x+s*7.52,2.63,v,'#394a4c')
   for(let k=-1;k<=1;k++)box(p,.128,1.52,.072,x+s*7.56,2.63,v+k*.95,white)
   for(const k of [-1,1])box(p,.162,.126,2.11,x+s*7.59,2.63+k*.73,v,white)
  }
 }
 box(p,9.1,.13,.141,x,3.729,-108.56,ink)
 box(p,6.7,1.01,.19,x,4.89,-108.86,green)
 label(p,'GÜNEŞ  ÇİFTLİĞİ',6.48,.92,x,4.89,-108.753,'#254f46',milk)
 for(let k=-3;k<=3;k++)box(p,1.39,.09,.081,x,6.15+k*.143,-108.96,ink)
 // Corrugated grain bin and access ladder beside the barn.
 const silo=steel('#afbfbe')
 cyl(p,2.28,2.28,5.59,416,3.73,-118,silo,24)
 cyl(p,2.24,.36,1.38,416,.87,-118,green,24)
 cyl(p,.29,2.46,1.42,416,7.19,-118,green,24)
 cyl(p,.34,.34,.28,416,7.97,-118,silo)
 for(let j=0;j<12;j++)cyl(p,2.319,2.319,.053,416,1.13+.487*j,-118,green,24)
 for(const s of [-1,1]){
  for(const k of [-1,1])box(p,.19,1.64,.19,416+s*1.44,.82,-118+k*1.44,green)
  box(p,.062,7.18,.065,416+s*.256,3.66,-115.56,ink)
 }
 for(let j=0;j<19;j++)box(p,.57,.051,.074,416,.33+.342*j,-115.54,ink)
 w.wall(416,-118,4.51,4.93)
}

function hay(parent,x,y,z,r=.72){
 cyl(parent,r,r,1.75*r,x,y+r,z,finish('canvas',straw),16).rotation.x=PI/2
 for(const s of [-1,1]){
  cyl(parent,r+.014,r+.014,.043,x,y+r,z+s*r*.52,timber('#976b36'),16).rotation.x=PI/2
  for(let j=1;j<4;j++)cyl(parent,j*r*.23,j*r*.23,.026,x,y+r,z+s*(.876*r+(4-j)*.01),timber(j===2?straw:'#c19044'),12).rotation.x=PI/2
 }
}

function yard(w,p,detail){
 const pale=timber('#b5895a'),wood=timber('#725338'),gray=steel('#788887')
 function rail(x,z,u,v,low=false){
  const n=Math.ceil(hypot(u-x,v-z)/2.28),h=low?.7:1.033
  // The long rails already carry a post at each corner.
  const inset=x===u?1:0
  for(let j=inset;j<=n-inset;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n
   if(b===-89.9&&Math.abs(a-403)<2.12)continue
   box(p,.141,h+.17,.141,a,.5*h+.087,b,wood)
   box(p,.158,.042,.158,a,h+.174,b,pale)
  }
  for(const f of [.44,.94])box(p,abs(u-x)+.089,.126,abs(v-z)+.089,(x+u)/2,h*f,(z+v)/2,pale)
  w.wall((x+u)/2,(z+v)/2,abs(u-x)+.159,abs(v-z)+.159,false)
 }
 function pen(x,z,u,v,low=false){
  rail(x,z,u,z,low);rail(x,v,u,v,low)
  rail(x,z,x,v,low);rail(u,z,u,v,low)
 }
 floor(p,4.68,47,410,.008,-88.5,finish('road',clay,2,16))
 floor(p,36,5.34,408,.009,-85,finish('road',clay,11,2))
 floor(p,16.1,16.5,399.55,.003,-98.15,finish('lawn','#adb06f',4,4))
 floor(p,16.1,14.2,399.55,.003,-73.88,finish('lawn','#91ac54',4,4))
 floor(p,12.6,15.2,419.1,.003,-97.5,finish('lawn','#dbab62',4,5))
 // The hard-packed approach ends at the rail. A dry layer of litter
 // and spilled kernels breaks up the turf where the hens scratch.
 for(let i=0;i<342;i++){
  const a=i*2.399,r=.702+3.74*random(703+i)
  const x=419+r*cos(a),z=-90.94+r*sin(a)
  if(z>-89.96)continue
  const h=.039+.105*random(i+131)
  const straw=box(detail,h,.004,.008,x,.009,z,['#e3b873','#b28d4e','#be9657','#f2c267'][i%4])
  straw.rotation.y=a+.413*i
  if(i%3===1)ell(detail,.009,.006,.006,x+.043,.011,z+.042,'#e4a936',5)
 }
 pen(391.5,-106.4,407.6,-89.9)
 pen(391.5,-81,407.6,-66.7)
 pen(412.8,-105.1,425.4,-89.9,true)
 // The front of the trough is part of the fence. Keep posts off
 // the three feeding spots, where they would block the player's hand.
 for(const s of [-1,1])box(p,.138,1.192,.14,403+2.161*s,.591,-89.9,wood)
 // Trough, with a shallow stone rim and a low bed of silage.
 for(const s of [-1,1]){
  box(p,4.31,.44,.067,403,.271,-90.43+s*.341,wood)
  box(p,.088,.53,.79,403+s*2.093,.27,-90.43,wood)
 }
 box(p,4.1,.254,.61,403,.188,-90.43,timber('#6d482e'))
 for(let i=0;i<112;i++){
  const x=401.06+3.86*random(i),z=-90.66+.472*random(500+i)
  box(detail,.128,.009,.009,x,.321,z,i%3?straw:'#a79441').rotation.y=i
 }
 w.hotSpot(403,-88.5,'feedCows','İnekleri besle',1.8)
 w.hotSpot(419,-88.5,'feedHens','Tavuklara yem ver',1.8)
 // Elevated henhouse with a cleated ramp and nesting boxes.
 gable(p,419,-101.5,5.58,4.54,1.95,1.36,.61)
 for(const s of [-1,1]){
  for(const k of [-1,1])box(p,.23,.72,.23,419+2.34*s,.34,-101.5+1.91*k,wood)
  box(p,.98,.68,.22,419+1.85*s,1.81,-99.19,ink)
  for(let i=-2;i<=2;i++)box(p,.039,.67,.033,419+1.85*s+i*.187,1.81,-99.065,milk)
 }
 box(p,.91,1.09,.131,419,1.13,-99.19,dark)
 box(p,.97,.121,2.36,419,.317,-98.15,pale).rotation.x=.271
 for(let i=0;i<9;i++)box(p,1.01,.06,.112,419,.672-i*.066,-99.14+i*.239,wood)
 cyl(p,.69,.6,.1,419,.062,-90.94,rust,20)
 cyl(p,.62,.62,.021,419,.116,-90.94,steel('#8f7c62'),32)
 cyl(p,.681,.677,.028,419,.119,-90.94,steel('#8c4636'),32)
 cyl(p,.636,.636,.022,419,.128,-90.94,steel('#827b67'),32)
 for(let j=0;j<91;j++){
  const d=.57*random(83+j)
  ell(detail,.011,.006,.011,419+d*cos(j),.142,-90.94+d*sin(j),straw,5)
 }
 // Sheep drinking trough and shade.
 const stone=finish('stonework','#a99578')
 for(const s of [-1,1]){
  box(p,2.6,.42,.16,401,.22,-80.1+.46*s,stone)
  box(p,.15,.42,.93,401+s*1.22,.22,-80.1,stone)
 }
 box(p,2.33,.069,.81,401,.34,-80.1,mat('#709799',.23,.12))
 cyl(p,.041,.041,.78,399.94,.397,-80.1,gray)
 beam(p,[399.94,.77,-80.1],[400.21,.77,-80.1],.044,gray)
 for(const [x,z] of [[392.46,-67.87],[393,-78],[424,-98],[423,-118]]){
  tree(p,x,z,1.12,'olive')
  w.wall(x,z,.52,.52)
 }
 for(const [x,z] of [[394,-108],[421,-110],[422,-114]]){
  hay(p,x,0,z);hay(p,x+1.53,0,z);hay(p,x+.76,1.235,z)
  w.wall(x+.75,z,3,1.34)
 }
 // Straw gathered along the paling, with gaps along the viewing path.
 for(let i=0;i<218;i++){
  const x=391.85+15.48*random(i*11),z=(i%2?-105.47:-78.96)+10*random(i*9+32)
  const size=.14+.1*random(i+17)
  for(let j=-1;j<=1;j++)box(detail,.047,size,.013,x+.05*j,size*.49,z+j*.05,i%3?'#6c7c33':'#afb44b').rotation.z=-j*.47
 }
}

// The hide is continuous around the belly, with separate blotches on each flank.
function coat(tint){
 return canvasMat(512,384,(q,w,h)=>{
  q.fillStyle=milk;q.fillRect(0,0,w,h)
  q.fillStyle=tint
  for(const [x,y,r] of [[64,43,105],[422,55,128],[20,311,122],[385,326,92],[225,248,39],[250,88,44]]){
   q.beginPath()
   for(let i=0;i<80;i++){
    const a=i*tau/80,b=r*(1+.13*sin(6*a+x)+.083*cos(11*a+y))
    q.lineTo(x+b*cos(a),y+b*sin(a))
   }
   q.fill()
  }
  for(let i=0;i<7500;i++){
   q.fillStyle=i%2?'#fff8ea23':'#331a1117'
   q.fillRect(random(i+3)*w,random(i*8)*h,1,2.8)
  }
 },false)
}

// Lofts run from rump to shoulder. A tapered waist and higher hips make
// leg attachment independent of the animal's neck and grazing pose.
function torso(o,skin){
 const rows=[[-.96,.985,.042,.114],[-.87,1.04,.289,.35],[-.69,1.048,.39,.48],[-.47,1.017,.357,.46],
  [-.13,.962,.431,.488],[.21,.947,.442,.514],[.53,1.01,.356,.492],[.73,1.02,.319,.428],[.86,1.07,.129,.203],[.87,1.07,.02,.02]]
 const verts=[],indices=[],uv=[],n=20
 for(const [i,[z,y,width,height]] of rows.entries())for(let j=0;j<=n;j++){
  const a=tau*j/n
  verts.push(width*sin(a),y-height*cos(a),z)
  uv.push((z+.96)/1.83,j/n)
  const k=i*(n+1)+j
  if(i&&j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
 mesh(o,g,skin,0,0,0)
}

function ruminant(parent,sheep,tint,skin){
 const root=group(parent),body=group(root),legs=[]
 const white=hide(milk),brown=hide(tint),black=hide('#221a19'),blush=hide('#c68773')
 const neck=group(body,0,1.086,.602),head=group(neck,0,.067,.742)
 const tail=group(body,0,1.306,-.862)
 if(sheep){
  ell(body,.484,.53,.94,0,1,0,white,14)
  for(let j=0;j<7;j++)for(let k=0;k<10;k++){
   const z=(j-3)*.242,a=k*tau/10+j*.36,r=Math.sqrt(1-z*z)
   ell(body,.21,.185,.205,.344*r*cos(a),1+.416*r*sin(a),z,j%2?white:hide('#dfd2af'),7)
  }
  ell(tail,.13,.22,.127,0,-.11,-.046,white)
 }else{
  torso(body,skin)
  beam(tail,[0,0,0],[0,-.871,-.173],.038,brown)
  ell(tail,.074,.159,.062,0,-.91,-.184,black)
  ell(body,.222,.187,.247,0,.587,-.52,blush)
 }
 for(const s of [-1,1]){
  if(!sheep)for(const k of [-1,1])cyl(body,.027,.019,.14,s*.072,.388,-.52+.087*k,blush,7)
  for(const fore of [-1,1]){
   const leg=group(root,s*.234,1,.571*fore)
   legs.push({leg,s,fore})
   const knee=fore<0?-.102:.051,r=sheep?.064:.088
   ell(leg,1.67*r,.337,2.01*r,0,-.118,0,sheep?white:brown,9)
   beam(leg,[0,-.24,0],[0,-.59,knee],r,sheep?white:brown)
   ell(leg,r*1.07,.095,r*1.19,0,-.59,knee,white,8)
   beam(leg,[0,-.59,knee],[0,-.924,.015],r*.76,sheep?brown:white)
   ell(leg,r*1.13,.083,r*1.53,0,-.931,.04,black,8)
   batch(leg)
  }
  const ear=ell(head,.173,.065,.092,s*.235,.058,.033,brown,9)
  ear.rotation.z=s*(sheep?-.57:.23)
  if(!sheep){
   ell(head,.113,.048,.044,s*.262,.063,.096,blush,9).rotation.z=s*.23
   box(head,.052,.084,.013,s*.31,.029,.137,hide('#d59614'))
   beam(head,[s*.11,.11,0],[s*.223,.248,-.052],.043,white)
   cyl(head,.004,.046,.131,s*.23,.29,-.056,white,7).rotation.z=-.196*s
  }
  ell(head,.033,.038,.037,s*.157,.017,.165,black,8)
  ell(head,.008,.009,.008,s*.179,.024,.19,white,6)
  ell(head,.034,.021,.022,s*.071,-.263,.382,black,8)
 }
 ell(neck,.244,.295,.502,0,.017,.305,sheep?white:brown,12)
 ell(head,.191,.223,.203,0,.018,.07,brown,13)
 ell(head,.145,.284,.163,0,-.13,.17,sheep?brown:white,11).rotation.x=-.6
 ell(head,.167,.113,.122,0,-.29,.285,sheep?black:blush,11)
 ell(head,.121,.055,.087,0,-.372,.24,brown,9)
 if(sheep)ell(head,.219,.11,.194,0,.175,.068,white,10)
 for(const g of [tail,head,neck,body])batch(g)
 blob(root,0,.022,0,1.77,3.25,.8)
 return {root,pose(age,step,speed,grazing){
  body.position.y=.014*sin(age*2)+.026*speed*cos(2*step)
  neck.rotation.x=-.49+1.655*grazing+.04*sin(age*3)
  neck.rotation.y=.153*sin(age*1.03)
  head.rotation.x=.68-.881*grazing+.053*sin(6*age)
  tail.rotation.z=.53*sin(age*2.09)*(.56+.44*cos(age))
  for(const {leg,s,fore} of legs){
   const a=step+(s===1?PI:0)+.38*fore
   leg.rotation.x=speed*.262*cos(a)
   leg.position.y=1+speed*.069*max(0,sin(a))
  }
 }}
}

function hen(parent,tint){
 const root=group(parent),body=group(root),head=group(body,0,.269,.115)
 const brown=hide(tint),gold=hide('#da8e1e'),red=hide('#b62317'),black=hide(ink)
 const white=tint===milk
 const feathers=white?['#e0cba9','#f1e4cc','#f8efdb']:tint==='#874920'?['#8e4520','#a45427','#b36932']:['#3f2c25','#61311c','#85451b']
 const spine=hide(white?'#caac81':'#472918')
 const legs=[]
 ell(body,.136,.16,.241,0,.267,0,brown,10)
 for(const s of [-1,1]){
  ell(body,.047,.102,.176,s*.108,.277,-.031,spine,13).rotation.x=.198
  for(let j=0;j<6;j++){
   const feather=ell(body,.022,.031,.115,s*(.113+.023*sin(j*.69)),.212+j*.024,-.092+.007*j,hide(feathers[j%3]),9)
   feather.rotation.x=.45-.089*j
   feather.rotation.y=-s*.271
  }
  for(let j=0;j<4;j++){
   const tail=ell(body,.027,.034,.125+.012*j,s*(.012+.017*j),.34+.012*j,-.214+.01*j,white?hide(feathers[j%3]):j%2?black:hide('#44342d'),9)
   tail.rotation.x=.4+.167*j
   tail.rotation.y=-s*.145*j
  }
  const leg=group(root,.049*s,.196,0)
  legs.push(leg)
  cyl(leg,.013,.009,.184,0,-.082,0,gold,6)
  for(const k of [-1,1])beam(leg,[0,-.17,0],[k*.028,-.18,.081],.008,gold,5)
  batch(leg)
  ell(head,.016,.016,.016,s*.071,.244,.089,gold,8)
  ell(head,.011,.013,.012,s*.081,.244,.09,black,8)
  ell(head,.003,.003,.004,s*.091,.248,.093,hide(milk),6)
  ell(head,.012,.043,.029,s*.06,.193,.105,red,9).rotation.x=.552
 }
 ell(head,.084,.156,.097,0,.139,.026,brown,9)
 ell(head,.088,.092,.093,0,.233,.047,brown,9)
 cyl(head,.001,.036,.086,0,.219,.153,gold,6).rotation.x=PI*.5
 ell(head,.023,.048,.023,0,.157,.112,red,8)
 for(let j=0;j<3;j++)ell(head,.022,.046,.031,0,.313+.019*sin(j),.016+j*.042,red,7)
 batch(body);batch(head)
 blob(root,0,.017,0,.597,.88,.83)
 return {root,pose(age,step,speed,grazing){
  head.rotation.x=.14+grazing*(1.215+.18*sin(12*age))+.17*sin(2*step)*speed
  head.rotation.y=.287*sin(age*2.3)+.107*sin(age*.757)
  head.position.z=.115+.026*sin(2*step)*speed
  body.rotation.z=.037*cos(step)*speed
  head.rotation.z=.106*sin(age*3.976)*(1-grazing)
  body.position.y=.017*speed*sin(2*step)
  legs[0].rotation.x=speed*.446*cos(step)
  legs[1].rotation.x=-legs[0].rotation.x
 }}
}

// Each animal has its own strip of pasture. A feeding call overrides
// grazing until it has reached its own place beside the trough.
function roam(animal,x,z,id,scale,feed,slotX,slotZ,lane=0,yaw=0){
 const {root,pose}=animal,bird=feed==='feedHens'
 root.position.set(x,.01,z)
 root.rotation.y=sin(id*4)*1.41
 root.scale.setScalar(scale)
 const rhythm=.831+.33*random(id+417),eagerness=.974+.394*random(id*17+133)
 let angle=root.rotation.y,step=0,speed=0,grazing=.8
 return (time,dt,called)=>{
  const pos=root.position,t=time*rhythm+.971*id
  const eating=feed&&called[feed][lane]>time
  const a=Math.floor(t/(bird?3.4:8.8))
  const u=eating?slotX:x+sin(a*2.4+id)*(bird?.73:.85)
  const v=eating?slotZ:z+cos(a+id)*(bird?1.13:1.6)
  const dx=u-pos.x,dz=v-pos.z,d=hypot(dx,dz)
  const moving=d>.094
  if(moving||eating){
   const look=bird?.159*sin(t*1.721):.027*sin(t)
   const desired=moving?Math.atan2(dx,dz):yaw+look,limit=dt*(bird?4.8:2.06)
   angle+=max(-limit,min(limit,arc(angle,desired)))
   root.rotation.y=angle
  }
  let distance=0
  if(moving){
   const pace=(eating?1.32:.47)*scale*eagerness
   const facing=max(0,cos(angle-Math.atan2(dx,dz)))
   distance=min(d,pace*dt*facing)
   pos.x+=distance*sin(angle)
   pos.z+=distance*cos(angle)
   step+=distance/(scale*(bird?.068:.236))
  }
  const blend=min(1,dt*4)
  speed+=(min(1,distance/(.45*scale*dt)) -speed)*blend
  const checking=bird?max(0,sin(t*1.566+id*.291))**7:max(0,sin(t*.821+id*2))**11
  const feeding=bird?.937+.082*sin(7.02*t)-.757*checking:.605+.028*sin(2.09*t)-.251*checking
  const lower=moving?0:eating?feeding:(bird?.52:.446)*(1+sin(t*.945))
  grazing+=(lower-grazing)*blend
  pose(t,step,speed,grazing)
 }
}

export function farmyard(w,parent){
 const p=group(parent),detail=group(p),herd=group(p)
 barn(w,p);yard(w,p,detail)
 batch(p);batch(detail)
 const animals=[]
 const calls={feedCows:[0,0,0],feedHens:[0,0,0]}
 const colors=[dark,'#895035','#4c3020']
 for(let i=0;i<3;i++){
  const tint=colors[i]
  animals.push(roam(ruminant(herd,false,tint,coat(tint)),[395,401.7,404.4][i],[-99,-96,-94.2][i],i,1,'feedCows',401.52+i*1.48,-91.77+.047*cos(i),i,.109*(1-i)))
 }
 for(let i=0;i<5;i++)animals.push(roam(ruminant(herd,true,i%2?dark:'#936141'),394+i*2.67,-73+(i%2?-3:2),i+3,i===3?.49:.64))
 for(let i=0;i<7;i++){
  const theta=(3-i)*.502+(random(i+23)-.5)*.147,ring=.768+random(i*45+11)*.17,lane=i<2?0:i>4?2:1
  animals.push(roam(hen(herd,[milk,'#874920','#542b21'][i%3]),414.5+i*1.48,-94.7-i%3,8+i,
   .884+random(i+21)*.09,'feedHens',419-ring*sin(theta),-90.94-ring*cos(theta),lane,theta*.82))
 }
 let time=0,elapsed=0
 function update(c,dt=0){
  const distance=hypot(c.x-409,c.z+96)
  p.visible=distance<145
  if(!p.visible)return
  detail.visible=distance<41
  herd.visible=distance<68
  time+=dt;elapsed+=dt
  if(!herd.visible||elapsed<(distance>34?1/12:1/48))return
  for(const move of animals)move(time,min(elapsed,.15),calls)
  elapsed=0
 }
 update.feed=(id,lane)=>{calls[id][lane]=time+17}
 return update
}
