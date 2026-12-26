import {T,PI,group,ell,cyl,beam,blob,mesh,mat,finish,batch,combineInterior,canvasMat,cos,sin,random,V,quality} from './engine.js'

const honey='#cd793d',cream='#fcead0',ginger='#a34c22'
const tau=PI*2
// The same cat visits two scenes. Keep just one set of coat maps across trips.
const coatMaps={}
function brushed(id,width,height,paint,bump=.0013){
 let map=coatMaps[id]
 if(!map){
  const m=canvasMat(width,height,paint,false)
  map=coatMaps[id]=m.map;map.userData.keep=true
  m.bumpMap=map;m.bumpScale=bump;m.roughness=.86
  return m
 }
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:bump,roughness:.86})
}
function fur(face){
 return brushed(face?'head':'back',768,576,(g,w,h)=>{
  const coat=g.createLinearGradient(0,0,0,h)
  for(const [t,c] of (face?
   [[0,'#873d17'],[.23,'#ba5921'],[.56,'#e4904c'],[.72,'#f8b070'],[1,'#ffe6c2']]:
   [[0,'#ffe4bf'],[.14,'#f3be86'],[.39,'#d77b37'],[.5,'#b25422'],[.63,'#da7c3a'],[.87,'#f8c993'],[1,'#ffefd9']]))coat.addColorStop(t,c)
  g.fillStyle=coat;g.fillRect(0,0,w,h)
  if(face){
   g.fillStyle='#ffebd1'
   g.beginPath();g.moveTo(389,179);g.bezierCurveTo(344,318,406,307,254,433)
   g.lineTo(196,576);g.lineTo(574,576);g.lineTo(501,425);g.bezierCurveTo(402,326,408,304,389,179);g.fill()
   for(const side of [-1,1]){
    g.save();g.translate(384,0);g.scale(side,1)
    g.fillStyle='#fff3d096'
    g.beginPath();g.ellipse(71,271,61,57,-.17,0,tau);g.fill()
    g.strokeStyle='#71311295'
    for(let j=0;j<4;j++){
     g.lineWidth=17-j*3
     g.beginPath();g.moveTo(130+28*j,0);g.quadraticCurveTo(72*j,71,13+31*j,163+17*j);g.stroke()
     if(j!==2){
      g.lineWidth=12-j
      g.beginPath();g.moveTo(250,119+33*j);g.quadraticCurveTo(148,273+36*j,89+9*j,268+35*j);g.stroke()
     }
    }
    g.restore()
   }
  }else for(let i=0;i<14;i++){
   const x=i*59+4*sin(i)
   g.fillStyle=i%3?'#7b2f138d':'#873e1fb3'
   const low=132*random(i+27)
   g.beginPath();g.moveTo(x-12,h*.5)
   g.quadraticCurveTo(x-42,219,x+17,68+low)
   g.quadraticCurveTo(x-5,221,x+18,h*.5)
   g.quadraticCurveTo(x-27,373,x+16,507-low)
   g.quadraticCurveTo(x-42,362,x-12,h*.5);g.fill()
  }
  // Comb many fine fibres into the pigment, following the forehead and cheeks.
  g.lineWidth=.83
  for(let i=0;i<33000;i++){
   const x=random(i*5)*w,y=random(i*5+1)*h
   const a=(face?Math.atan2(y-335,.581*(x-384)):Math.PI+.86*Math.sin(y*.012))+.68*(random(i*5+2)-.5)
   const r=3+random(i*5+3)*17
   g.strokeStyle=i%3?'#ffecd82e':'#5e251140'
   g.beginPath();g.moveTo(x,y);g.lineTo(x+r*cos(a),y+r*sin(a));g.stroke()
  }
 })
}

function softCoat(leg=false){
 return brushed(leg?'stockings':'ruff',384,384,(g,w,h)=>{
  const shade=g.createLinearGradient(0,0,0,h)
  for(const [t,c] of leg?
   [[0,'#b65c29'],[.38,'#ea964c'],[.72,'#d77c3c'],[.77,'#f1cd9f'],[.82,cream],[1,'#f3dfbc']]:
   [[0,'#d1ab82'],[.26,'#ffe6bf'],[.46,'#fff6e2'],[.8,'#f9e3c7'],[1,'#d7af82']])shade.addColorStop(t,c)
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  if(leg){
   g.fillStyle='#74341691'
   for(const [i,y] of [115,184,233].entries()){
    g.beginPath();g.moveTo(0,y)
    g.bezierCurveTo(160,y+42,290,y-28,w,y)
    g.lineTo(w,y+20-i*5)
    g.bezierCurveTo(255,y,155,y+73,0,y+20-i*5);g.fill()
   }
  }
  for(let i=0;i<13200;i++){
   const x=random(3*i)*w,y=random(3*i+1)*h,len=4+random(3*i+2)*16
   const u=(.47*sin(x*.062+y*.024)+.36*sin(x*.106)+.47*cos(i))*(leg?.32:.58)
   g.lineWidth=i%8?.77:2
   g.strokeStyle=i%8>2?'#fffcdf4b':leg?'#6f361c4b':'#85502f36'
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+u*4,y+len*.6,x+u*len,y+len);g.stroke()
  }
 },.00089)
}

function iris(){
 const m=brushed('eyes',160,160,g=>{
  const gradient=g.createRadialGradient(80,80,10,80,80,76)
  for(const [at,c] of [[0,'#675619'],[.36,'#d9b85e'],[.66,'#b4c466'],[.89,'#61934d'],[1,'#183329']])gradient.addColorStop(at,c)
  g.fillStyle=gradient;g.fillRect(0,0,160,160)
  for(let i=0;i<290;i++){
   const a=i*.091,r=34+random(i)*36
   g.strokeStyle=i%2?'#412d1365':'#fff6d858'
   g.beginPath();g.moveTo(80+cos(a)*r,80+sin(a)*r);g.lineTo(80+cos(a+.025)*75,80+sin(a+.025)*75);g.stroke()
  }
 },.00005)
 m.roughness=.195
 return m
}

// Cross sections are measured along the spine, from the haunch to the chest.
function torso(parent){
 const points=[
  [-.249,.212,.004,.015],[-.236,.212,.049,.082],[-.211,.214,.087,.117],
  [-.17,.219,.101,.136],[-.126,.219,.104,.134],[-.084,.227,.091,.116],[-.054,.232,.085,.109],[.012,.226,.092,.112],
  [.079,.224,.103,.127],[.147,.234,.098,.125],[.197,.264,.081,.116],[.229,.272,.039,.074],[.245,.276,.001,.01]
 ]
 const g=new T.PlaneGeometry(1,1,points.length-1,28),a=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<a.count;i++){
  const [z,y,w,h]=points[i%points.length],theta=(uv.getY(i)-.5)*tau
  const haunch=Math.exp(-(((z+.145)/.068)**2+((cos(theta)+.48)/.55)**2))
  a.setXYZ(i,(w+.02*haunch)*sin(theta),y+h*cos(theta)-.014*haunch,z+.013*haunch)
 }
 g.computeVertexNormals()
 return mesh(parent,g,fur(false),0,0,0)
}

function ear(head,j){
 const p=group(head,.064*j,.057,-.021)
 p.rotation.z=-.212*j
 const geo=new T.ConeGeometry(.049,.113,13,3)
 const a=geo.attributes.position
 for(let i=0;i<a.count;i++){
  const t=a.getY(i)+.0565
  a.setXYZ(i,a.getX(i)+j*.067*t,t,a.getZ(i)*.672-.14*t)
 }
 geo.computeVertexNormals()
 mesh(p,geo,mat(honey,.89),0,0,0)
 const part=new T.Shape()
 part.moveTo(-.037,.005);part.quadraticCurveTo(-.017,.051,0,.1)
 part.quadraticCurveTo(.032,.063,.033,.013);part.lineTo(.012,.007)
 const inside=mesh(p,new T.ShapeGeometry(part,7),mat('#d78b72',.88),0,0,.035)
 inside.rotation.x=-.385
 for(let i=0;i<9;i++){
  const x=(i-4)*.006
  beam(p,[x,.004,.035],[x*.661,.014+.023*random(i),.031],.00125,cream,4)
 }
 batch(p)
 return p
}
function face(p,fluff){
 const head=group(p,0,.352,.201)
 const skull=new T.SphereGeometry(1,40,27)
 const a=skull.attributes.position,uv=skull.attributes.uv
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
  const r=.1+.009*Math.exp(-((y+.19)**2)*14)-.014*Math.max(0,-y)
  uv.setXY(i,.5+Math.atan2(x,z)/tau,.5+y*.5)
  a.setXYZ(i,x*r,.094*y,z*(.095-.009*y))
 }
 skull.computeVertexNormals()
 mesh(head,skull,fur(true),0,0,0)
 const eyes=[],ears=[],whisker=mat('#efe1c9',.78),black=mat('#281d18',.62)
 const cheeks=group(head)
 ell(cheeks,.043,.026,.044,0,-.054,.073,fluff,16)
 const lens=iris(),eyeGeo=new T.SphereGeometry(1,24,16)
 const pos=eyeGeo.attributes.position
 for(let i=0;i<pos.count;i++)eyeGeo.attributes.uv.setXY(i,.5+.5*pos.getX(i),.5+.5*pos.getY(i))
 for(const j of [-1,1]){
  ears.push(ear(head,j))
  const eye=group(head,j*.041,.009,.081)
  eye.rotation.y=j*.363;eye.rotation.z=.092*j
  ell(eye,.022,.018,.011,0,0,0,black,18)
  mesh(eye,eyeGeo,lens,0,-.0005,.003).scale.set(.019,.0157,.0125)
  ell(eye,.0083,.015,.009,0,-.0005,.008,mat('#091712',.18),17)
  ell(eye,.0039,.0039,.0027,-.005,.005,.017,'#fffcea',10)
  eye.scale.set(.87,1,.9)
  eyes.push(eye);batch(eye)
  const cheek=ell(cheeks,.035,.024,.031,.024*j,-.032,.092,fluff,22)
  cheek.rotation.y=.22*j
  for(let n=0;n<4;n++){
   const x=.036+.002*n,y=-.024-n*.006
   ell(head,.0017,.0017,.0017,x*j,y,.119,'#754323',6)
   const middle=[.091*j,y+.01-n*.005,.126]
   beam(head,[x*j,y,.117],middle,.00067,whisker,4)
   beam(head,middle,[(.152-.01*n)*j,y-.016*n,.123-.01*n],.00039,whisker,4)
  }
  beam(head,[0,-.042,.12],[.012*j,-.049,.118],.00128,black)
 }
 cyl(head,.0125,.0056,.01,0,-.019,.121,mat('#a65e4f',.48),3).rotation.x=PI/2
 beam(head,[0,-.019,.122],[0,-.043,.122],.00131,black)
 batch(head)
 combineInterior(cheeks)
 return {head,eyes,ears}
}

// Build the striped tail as a single flowing tube. Parallel transport the
// cross section so it does not twist as the tip folds towards the back.
function tail(parent){
 const count=20,sides=quality?10:7,geo=new T.BufferGeometry(),indices=[],colors=[]
 const position=new T.BufferAttribute(new Float32Array((count+1)*sides*3),3)
 for(let j=0;j<=count;j++)for(let k=0;k<sides;k++){
  const a=j*sides+k,b=j*sides+(k+1)%sides
  if(j<count)indices.push(a,b,b+sides,b+sides,a+sides,a)
  const dye=j>17?cream:j%4<2?ginger:honey
  new T.Color(dye).toArray(colors,a*3)
 }
 geo.setAttribute('position',position);geo.setIndex(indices)
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.81})
 const o=mesh(parent,geo,m,0,.256,-.221);o.frustumCulled=false
 const points=Array.from({length:count+1},()=>V()),d=V(),up=V(),right=V()
 return (time,touch,sleep)=>{
  const angle=(touch?.71:.37)*sin(time*(touch?3.42:1.72))
  for(let j=0;j<=count;j++){
   const v=j/count
   const t=points[j]
   t.x=v*(.084*sin(v*4.3+time*1.48)+v*angle*.22)*(1-sleep)+.196*sin(v*2.35)*sleep
   t.y=(1-sleep)*(.41*v-.095*Math.max(0,v-.69)**2*8)-sleep*.151*v
   t.z=-.11*sin(v*3.33)*(1-sleep)+sleep*(.19-.19*cos(v*2.85))
  }
  right.set(1,0,0)
  for(let j=0;j<=count;j++){
   d.subVectors(points[Math.min(j+1,count)],points[Math.max(j-1,0)]).normalize()
   up.crossVectors(d,right).normalize();right.crossVectors(up,d).normalize()
   const r=(.0278-.011*j/count)*(j===count?.051:j===count-1?.84:1)
   const v=points[j]
   for(let k=0;k<sides;k++){
    const a=k*tau/sides,x=r*cos(a),y=r*sin(a)
    position.setXYZ(j*sides+k,v.x+right.x*x+up.x*y,v.y+right.y*x+up.y*y,v.z+right.z*x+up.z*y)
   }
  }
  position.needsUpdate=true
  geo.computeVertexNormals()
 }
}
function shank(fore){
 const geo=new T.CylinderGeometry(1,1,1,16,14,true),a=geo.attributes.position
 for(let j=0;j<a.count;j++){
  const t=.5-a.getY(j),knee=Math.exp(-(((t-.43)/.29)**2))
  const x=a.getX(j),z=a.getZ(j),paw=Math.max(0,t-.78)
  const r=(.021+(fore?.01:.02)*knee+.014*(1-t)**2+.031*paw)*Math.min(1,t*8+.081)
  const bend=fore?-.01*knee:.019*knee-.017*Math.sin(PI*t)*t
  a.setXYZ(j,x*r,.045-.247*t,bend+r*(fore?1.022:1.214)*z+.03*paw)
 }
 geo.computeVertexNormals()
 return geo
}
export function tabbyModel(p){
 const body=group(p)
 torso(body)
 const fluff=softCoat(),stripes=softCoat(true),front=shank(true),back=shank(false)
 const bib=ell(body,.075,.114,.073,0,.224,.172,fluff,26)
 bib.rotation.x=.206
 for(let j=-3;j<=3;j++){
  const v=Math.abs(j)*.29
  const tuft=ell(body,.019,.048-.012*v,.016,.016*j,.217+.019*v,.231-.01*v,fluff,10)
  tuft.rotation.z=.133*j;tuft.rotation.x=.14
 }
 const legs=[]
 for(const j of [-1,1]){
  for(const k of [-1,1]){
   const leg=group(p,.061*j,.224,k*.152)
   const fore=k===1
   const shin=group(leg)
   mesh(shin,fore?front:back,stripes,0,0,0)
   const pad=group(leg,0,-.2,fore?.012:.028)
   ell(pad,.034,.022,.048,0,0,0,fluff,14)
   for(const v of [-.019,0,.019])ell(pad,.0128,.016,.018,v,-.005,.036-Math.abs(v)*.12,fluff,9)
   combineInterior(pad)
   legs.push({shin,fore,pad,j})
  }
 }
 batch(body);combineInterior(body)
 const {head,eyes,ears}=face(p,fluff)
 const wave=tail(body)
 const tag=group(body,0,.305,.174)
 const band=mesh(tag,new T.TorusGeometry(.084,.0085,8,38),mat('#14655d',.51),0,0,0)
 band.rotation.x=1.86
 cyl(tag,.016,.016,.005,0,-.044,.085,finish('bronze','#e9bd6d'),20).rotation.x=PI/2
 blob(p,0,.012,0,.517,.789,.79)
 return (time,{pet,eat,nap,close,progress,look,friend,breath})=>{
  const lower=.113*nap+.044*eat
  body.position.y=-lower+.003*breath
  body.rotation.x=.115*eat
  for(const {shin,fore,pad,j} of legs){
   shin.scale.y=1-3.62*lower
   shin.rotation.x=(fore?-1.12:.84)*nap
   shin.position.y=-lower-(fore?.023*eat:0)
   pad.position.z=(fore?.013:.031)+(fore?.056:.073)*nap+(fore?.034*eat*j:0)
   pad.rotation.y=.063*j*(nap+eat)
  }
  const blink=Math.max(0,1-Math.abs((time+1.1)%4.38-.135)*8.21)
  const nuzzle=pet?sin(24*progress):0
  const eyesOpen=(1-nap*.964)*(1-.964*blink)*(1-.374*eat)*(pet?.48+.292*nuzzle:1)
  for(const eye of eyes)eye.scale.y=Math.max(.064,eyesOpen*.84)
  ears[0].rotation.x=.157*Math.max(0,sin(time*5.76))**19-.21*nap
  ears[1].rotation.x=.21*Math.max(0,sin(time*3.13))**29-.21*nap
  head.position.set(0,.352+.004*breath+.009*nuzzle-.224*nap-.178*eat,.201+.034*nap+.087*eat)
  head.rotation.set((close?-.271:0)*(1-eat-nap)+(pet?-.12+.099*nuzzle:0)+.835*eat+.31*nap,
   look*(1-eat-nap*.9)+.055*nuzzle,.105*nuzzle-.26*nap,'YXZ')
  tag.visible=friend
  tag.rotation.y=.088*sin(time)
  wave(time,pet,nap)
 }
}
