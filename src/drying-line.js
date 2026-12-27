import {T,group,box,cyl,beam,mesh,finish,batch,PI,sin,cos,quality,canvasMat} from './engine.js'
import {shirtTile} from './hanging-shirt.js'
import {clubEmblem} from './club-emblems.js'
import {clubs} from './data.js'

const centre=2.636,length=2.544,z=3.08
const height=x=>2.071+.144*((x-centre)*2/length)**2
const linen='#f2dfbd',teal='#235953',red='#a14731'

function textile(c){
 const cloth=canvasMat(1536,1024,g=>{
  const team=clubs[c.club],player={name:c.name,number:c.num}
  for(let i=0;i<2;i++){
   g.save();g.translate(i*768,0);g.scale(1.5,2)
   shirtTile(g,player,team[2],team[3],i===1)
   g.globalAlpha=1
   if(i)clubEmblem(g,team,311,182,67)
   g.restore()
  }
 },false)
 cloth.side=T.FrontSide
 cloth.normalMap=finish('weave','#ffffff',4,2).normalMap
 cloth.normalScale.setScalar(.641)
 cloth.roughness=.821
 return cloth
}
function towel(first){
 const cloth=canvasMat(256,512,(g,w,h)=>{
  g.fillStyle=first?linen:red;g.fillRect(0,0,w,h)
  g.fillStyle=first?teal:linen
  for(const k of [18,29,451,482])g.fillRect(0,k,w,k===451?16:6)
  for(let i=0;i<w;i+=16){
   g.fillStyle=first?'#a353364f':'#ffdfb347'
   g.fillRect(i,0,5,h)
  }
  for(let j=0;j<h;j+=5){
   g.fillStyle=j%2?'#b8916857':'#fff1d535';g.fillRect(0,j,w,2)
  }
 },false)
 cloth.normalMap=finish('weave','#ffffff',2,4).normalMap
 cloth.normalScale.setScalar(.778)
 return cloth
}

// Each column is a chain of links with fixed length. Integrate the
// tangent from top to bottom. A gust lifts the hem without stretching it.
function panel(p,c,index){
 const shirt=index===0,wide=shirt?.235:.208
 const h=shirt?.744:index<0?.941:.813,x=centre+index*.662
 const n=quality?28:14,m=quality?22:12,side=(n+1)*(m+1)
 const g=new T.BufferGeometry(),faces=shirt?2:1
 const v=new T.BufferAttribute(new Float32Array(side*faces*3),3)
 const uv=new T.BufferAttribute(new Float32Array(side*faces*2),2)
 const basis=[],indices=[]
 for(let i=0;i<=n;i++){
  const u=(i/n-.5)*2,a=Math.abs(u)
  const dip=shirt?.057*Math.exp(-((u/.28)**2))+.034*Math.max(0,a-.71):.014*(1-u*u)
  const up=height(x+u*wide)-dip
  const row=[]
  for(let j=0;j<=m;j++){
   const t=j/m,k=i+j*(n+1)
   const sleeve=shirt?.134*Math.min(1,11*t)*T.MathUtils.smoothstep(a,.651,1)*(1-T.MathUtils.smoothstep(t,.229,.318)):0
   const local=u*(wide+sleeve-(shirt?.018*sin(PI*t):0))
   const dt=(h+.008*sin(u*8+index*7)-dip)/m
   row.push({k,u,t,local,dt})
   if(shirt){
    const horizontal=.5+.497*local/.413
    const vertical=1-(.171+.8*(dip+t*(h-dip))/h)
    uv.setXY(k,horizontal*.5,vertical);uv.setXY(k+side,1-horizontal*.5,vertical)
   }else uv.setXY(k,i/n,.999-.998*t)
   if(i&&j){
    const a=k-(n+1),b=k-1
    indices.push(a-1,b,a,a,b,k)
    if(shirt)indices.push(a-1+side,a+side,b+side,a+side,k+side,b+side)
   }
  }
  basis.push({up,row})
 }
 g.setAttribute('position',v);g.setAttribute('uv',uv);g.setIndex(indices)
 v.setUsage(T.DynamicDrawUsage)
 const obj=mesh(p,g,shirt?textile(c):towel(index<0),x,0,z)
 g.boundingSphere=new T.Sphere(new T.Vector3(0,1.676,0),1.049)
 obj.userData.moving=true
 return (age,wind,phase)=>{
  const time=1.88*age+.678*phase+x*1.34
  const wave=sin(time)+.417*sin(2.713*time+.3)
  const mean=wind*(.44+.133*wave)
  for(const {up,row} of basis){
   let y=up,depth=0
   for(const {k,u,t,local,dt} of row){
    const bend=mean*(1+.573*t)+(.054+.146*wind)*sin(5.733*t+time+u*.91)
    if(t){
     y-=dt*cos(bend)
     depth-=dt*sin(bend)
    }
    const dx=local+t*t*(.047*wind+.027*sin(time*.74+2*t)*(.27+wind))
    const folds=(.004+.022*t)*sin(12*u+x*1.331+.31*sin(5*t+time)*t)
    const dz=depth+folds+.005*t*sin(u*24+.49*cos(6*t+time))+.006*sin(4*u)*t
    if(shirt){
     const half=.002+.015*(1-u*u)*sin(PI*t)
     v.setXYZ(k,dx,y,dz+half);v.setXYZ(k+side,dx,y,dz-half)
    }else v.setXYZ(k,dx,y,dz)
   }
  }
  v.needsUpdate=true;g.computeVertexNormals()
 }
}

export function dryingLine(q,c){
 const p=group(q),timber=finish('timber','#87573d')
 const metal=finish('bronze','#ab874b')
 for(const a of [-1,1]){
  const x=centre+a*length/2
  cyl(p,.038,.051,2.314,x,1.147,z,timber)
  cyl(p,.048,.053,.043,x,2.301,z,metal)
  for(const y of [.177,2.221])cyl(p,.053,.054,.066,x,y,z,metal)
  cyl(p,.081,.114,.151,x,.064,z,finish('brushed','#baa88b'))
 }
 const point=i=>centre+length*(i/24-.5)
 for(let j=0;j<24;j++){
  const u=point(j),v=point(j+1)
  beam(p,[u,height(u),z],[v,height(v),z],.006,'#563c26',6)
 }
 for(const index of [-1,0,1])for(const side of [-1,1]){
  const x=centre+.662*index+side*.178,y=height(x)
  for(const s of [-1,1])box(p,.019,.084,.017,x,y+.005,z+s*.011,linen).rotation.x=s*.152
  cyl(p,.011,.011,.027,x,y+.01,z,metal,8).rotation.z=PI/2
 }
 batch(p)
 const panels=[-1,0,1].map(i=>panel(p,c,i))
 return climate=>{
  if(!q.visible)return
  for(const update of panels)update(climate.age,climate.now.gust,climate.windOffset)
 }
}
