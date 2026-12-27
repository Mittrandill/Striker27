import {T,PI,group,box,beam,ell,cyl,mesh,poster,mat,finish,canvasMat,batch,combineInterior,blob,random,scene,sin,cos,quality} from './engine.js'
import {flattenShell} from './house-fabric.js'
import {festoon} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {goods} from './shore.js'
import {fruitSeal} from './sun-bottle.js'
import {balance,peel,fruitGeometry} from './market-goods.js'

const cream='#fff1d2',green='#14463a',scarlet='#b0402a'
function awning(p){
 const iron=finish('enamel','#1d3a30'),hemp=finish('canvas','#ddbc7f')
 const cloth=[scarlet,cream].map(col=>{
  const m=finish('canvas',col).clone()
  m.side=T.DoubleSide
  return m
 })
 // Over a ridge pole the fabric dips between the supports. At the front
 // each panel falls away into a scallop. Both hems have a stitched cord.
 for(let i=0;i<15;i++){
  const x=447.41+i*.37
  const pos=[],uv=[],index=[]
  for(let j=0;j<=11;j++){
   const v=Math.min(1,j/9)
   for(let k=0;k<=8;k++){
    const u=k/8,hem=sin(PI*u)
    let a=x+(u-.5)*.37
    let y=3.14-v*.419-.079*sin(PI*v)-.017*hem
    let z=-86.55+3.091*v
    if(j>9){
     const f=(j-9)/2
     z+=f*(.014+.036*hem)
     y-=f*(.161+.131*hem**.673)
    }
    pos.push(a,y,z);uv.push(u*.72,v*4+(j>9?.179*(j-9):0))
    const h=j*9+k
    if(k*j)index.push(h-10,h-1,h,h-10,h,h-9)
    if(k&&j===11)beam(p,pos.slice(-6,-3),[a,y,z],.0077,hemp,4)
    if(!k&&j>0&&j<10)beam(p,pos.slice(-30,-27),[a,y,z],.0063,hemp,4)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index);g.computeVertexNormals()
  mesh(p,g,cloth[i%2],0,0,0)
 }
 for(const [z,y] of [[-86.532,3.094],[-83.48,2.677]]){
  box(p,5.58,.063,.067,450,y,z,iron)
  for(const s of [-1,1])ell(p,.062,.05,.05,450+s*2.79,y,z,iron)
 }
 for(const x of [447.67,452.33]){
  box(p,.069,.069,3.195,x,2.81,-85,iron).rotation.x=.137
  beam(p,[x,2.032,-83.88],[x,2.844,-84.652],.053,iron,6)
  beam(p,[x,2.278,-86.32],[x,2.945,-85.51],.05,iron,6)
 }
 festoon(p,[447.67,2.629,-83.88],[452.33,2.629,-83.88],8,.269,.659)
 festoon(p,[447.67,2.924,-86.32],[452.33,2.924,-86.32],7,.36,.709)
}
function farmSign(){
 return canvasMat(1536,216,(g,w,h)=>{
  g.fillStyle=green;g.fillRect(0,0,w,h)
  g.strokeStyle='#dda75d';g.lineWidth=5
  g.beginPath();g.roundRect(9,9,w-18,h-18,28);g.stroke()
  fruitSeal(g,125,108,83)
  g.textAlign='center';g.fillStyle=cream
  g.font='italic bold 115px Georgia'
  g.fillText('Solis Çiftliği',603,141,693)
  g.font='bold 44px Arial';g.fillStyle='#ffe0a5'
  g.fillText('BAHÇEDEN',1230,97)
  g.fillText('G Ü N L Ü K',1230,156)
  g.fillRect(1002,43,3,131)
  g.fillRect(1021,43,3,131)
 },false)
}
function card(id){
 const {name,price}=goods[id]
 return canvasMat(id==='veg'?704:512,176,(g,w,h)=>{
  g.fillStyle='#172c27';g.fillRect(0,0,w,h)
  g.strokeStyle='#d3d9b2';g.lineWidth=2
  g.beginPath();g.roundRect(8,8,w-16,h-16,16);g.stroke()
  g.textBaseline='middle';g.textAlign='center'
  g.fillStyle='#fff1ce';g.font='italic bold 64px Georgia'
  g.fillText(name,w*.5,56,w-53)
  g.font='bold 56px Georgia';g.fillStyle='#f8c464'
  g.fillText(price+' €',w*.5,126,w*.37)
  for(let j=0;j<1250;j++){
   g.fillStyle=j%2?'#ecf0bd25':'#1d211944'
   g.fillRect(random(j)*w,random(j+73)*h,random(j+1)*5,2)
  }
 },false)
}

const colors={
 lemon:['#f7b925','#eed031','#ffdd24','#ffce1a','#f0bf14'],
 pepper:['#789329','#a0b711','#718910','#b4c027','#497f1f'],
 tomato:['#b32a0c','#d64317','#f05921','#c3290c','#a5260a'],
 egg:['#f5d6ad','#fff0d3','#dfb07d','#f1bc84','#ffefd4']
}
function eggs(simple=false){
 const g=new T.SphereGeometry(1,simple?7:12,simple?5:10),a=g.attributes.position
 for(let i=0;i<a.count;i++){
  const r=1-.16*a.getY(i)
  a.setXYZ(i,r*a.getX(i),a.getY(i)*1.35,r*a.getZ(i))
 }
 g.computeVertexNormals()
 return g
}
function harvest(p,id,skin,seed){
 const pepper=id==='pepper',tomato=id==='tomato',egg=id==='egg'
 const cols=egg?10:pepper?9:7,rows=egg?7:pepper?4:5
 const count=rows*cols+(egg?0:14)
 const g=egg?eggs():fruitGeometry(id)
 const fruit=new T.InstancedMesh(g,skin,count)
 fruit.castShadow=fruit.receiveShadow=true
 const stamp=new T.Object3D()
 const top=group(p)
 const stem=mat('#426622',.63)
 for(let j=0;j<count;j++){
  const n=80*seed+j,extra=j>=rows*cols,a=j%cols,b=Math.floor(j/cols)
  const x=extra?((j%5)-2)*.145:(a-(cols-1)/2)*(.941/cols)
  const z=extra?(Math.floor((j-rows*cols)/5)-1)*.154:(b-(rows-1)/2)*(.783/rows)
  const r=egg?.037+.0031*random(n):pepper?.039+random(n)*.014:.0573+.012*random(n)
  const y=(egg?.104:pepper?.112:.128)+.011*random(n+321)+(extra?.075+.024*random(n):0)
  const offset=egg?.005:extra?.087:.034
  stamp.position.set(x+offset*(random(n*2)-.5),y,z+offset*(random(n*2+1)-.5))
  const tilt=pepper?1.171+.65*random(n):egg?.17:tomato?.834:1.67
  stamp.rotation.set(pepper?tilt:(random(n+2)-.38)*tilt,pepper?.719*(random(n)-.5)+PI*(j%2):random(n)*PI*2,
   (random(n+1)-.5)*(pepper?.431:egg?.26:tomato?1.06:2.1),'YXZ')
  stamp.scale.set(r,r*(pepper?2.24:1),r);stamp.updateMatrix()
  fruit.setMatrixAt(j,stamp.matrix)
  const col=new T.Color(colors[id][Math.floor(random(n+12)*5)])
  if(!extra&&!egg)col.multiplyScalar(.863)
  fruit.setColorAt(j,col)
  if(egg||(!pepper&&!tomato&&!extra&&j%8!==3))continue
  const cap=group(top,...stamp.position.toArray())
  cap.rotation.copy(stamp.rotation)
  const h=r*(pepper?1.951:tomato?.641:1.276)
  cyl(cap,.0026,.005,.023,0,h+.011,0,stem,5).rotation.z=-.27
  if(tomato||pepper){
   for(let k=0;k<5;k++){
    const t=k*1.25664
    ell(cap,.0067,.0028,pepper?.014:.022,.014*sin(t),h+.005,.014*cos(t),stem,5).rotation.y=t
   }
  }else if(j%2===1){
   const leaf=ell(cap,.024,.004,.055,0,h+.003,.047,stem,7)
   leaf.rotation.x=.197
  }
 }
 const far=fruit.clone()
 far.geometry=egg?eggs(true):fruitGeometry(id,true)
 far.castShadow=false
 flattenShell(top);batch(top)
 const close=new T.Group()
 close.add(fruit,top)
 const display=new T.LOD()
 display.addLevel(close,0)
 display.addLevel(far,quality?10.6:6.5,.132)
 p.add(display)
}

function displayCrate(p,id,x,seed,skin){
 const q=group(p,x,.929,-84.534)
 q.rotation.x=.26
 const honey=finish('timber','#bd874d'),oak=finish('timber','#ab693b')
 const staple=finish('bronze','#b59c75'),corner=finish('timber','#724521')
 box(q,.98,.047,.84,0,.037,0,corner)
 for(const s of [-1,1]){
  for(const k of [-1,1]){
   box(q,.043,.19,.048,.478*s,.107,.397*k,oak)
   for(const y of [.062,.145])ell(q,.009,.009,.004,.483*s,y,.466*k,staple,6)
  }
  box(q,.033,.133,.91,.504*s,.083,0,oak)
  box(q,.048,.046,.899,.503*s,.176,0,honey)
  for(const y of [.062,.145])box(q,1.061,.071,.035,0,y,.447*s,y<.1?honey:oak,.004)
  box(q,1.06,.016,.045,0,.19,.452*s,honey,.004)
  box(q,.061,.219,.078,.383*s,.006,-.287,corner)
 }
 if(id==='egg'){
  const carton=finish('canvas','#9b9078')
  for(let i=0;i<11;i++)box(q,.017,.061,.81,(i-5)*.094,.084,0,carton,.007)
  for(let i=0;i<8;i++)box(q,.963,.052,.023,0,.084,(i-3.5)*.112,carton,.008)
 }
 harvest(q,id,skin,seed)
}

function counter(p){
 const dark=finish('timber','#54341c'),oak=finish('timber','#9a5c30')
 const brass=finish('bronze','#c49557')
 box(p,4.51,.672,1.008,450,.374,-84.543,dark)
 blob(p,450,.011,-84.53,6.33,2.26,.74)
 for(let i=-14;i<=14;i++)for(const s of [-1,1])
  box(p,.147,.641,.047,450+.152*i,.432,-84.535+s*.534,
   finish('timber',i%3===1?'#184e41':i%2?'#215c48':'#174c43'))
 for(const k of [-1,1]){
  for(const h of [.133,.701])box(p,4.546,.074,.054,450,h,-84.533+k*.558,oak,.008)
  for(const u of [-2.201,-1.078,0,1.078,2.201]){
   box(p,.072,.561,.047,450+u,.421,-84.53+k*.561,dark)
   for(const h of [.192,.649])ell(p,.012,.011,.009,450+u,h,-84.53+k*.59,brass,6)
  }
 }
 for(let i=-4;i<=4;i++){
  const m=finish('timber',i%2?'#b37444':'#c08451')
  box(p,4.571,.064,.131,450,.761,-84.532+.134*i,m,.007)
 }
 for(const [key,x,w] of [['lemon',448.344,.741],['veg',450,1.046],['eggs',451.656,.741]]){
  const tag=group(p,x,.763,-83.877)
  tag.rotation.x=-.142
  tag.rotation.z=key==='veg'?0:key==='eggs'?.032:-.051
  box(tag,w+.035,.283,.043,0,0,0,oak,.007)
  poster(tag,w,.252,0,0,.023,card(key))
  for(const s of [-1,1])ell(tag,.009,.01,.006,(w*.5-.023)*s,0,.024,brass,7)
 }
 const skin=peel()
 for(const [i,id] of ['lemon','pepper','tomato','egg'].entries())
  displayCrate(p,id,448.345+i*1.103,i,skin)
}

export function stall(w,p){
 const oak=finish('timber','#875130'),brass=finish('bronze','#bb8743')
 const black=finish('enamel','#23342d')
 for(const x of [447.67,452.33])for(const z of [-83.88,-86.32]){
  const h=z>-85?2.717:3.043
  box(p,.126,h,.126,x,.5*h,z,oak,.005)
  box(p,.179,.147,.179,x,.073,z,black,.012)
  for(const y of [.168,h-.177,h-.452])box(p,.141,.046,.14,x,y,z,brass,.004)
  w.wall(x,z,.13,.13)
 }
 awning(p)
 balance(p,448.183,1.666,-84.285)
 box(p,.052,.072,2.781,448.183,2.811,-84.951,black).rotation.x=.137
 box(p,3.209,.502,.074,450,2.789,-83.384,oak,.018)
 poster(p,3.148,.448,450,2.785,-83.345,farmSign())
 for(const s of [-1,1]){
  box(p,.061,.481,.185,450+1.307*s,2.815,-83.461,black)
  ell(p,.018,.018,.013,450+1.566*s,2.783,-83.342,brass,8)
 }
 fixedLamp(scene,450,2.755,-82.939,.922,2.25,{width:2.719})
 fixedLamp(scene,446.14,2.57,-84.11,6.3,5.32,{cone:.73})
 flattenShell(p)
 batch(p);combineInterior(p)
 const beyond=group(p)
 box(beyond,4.562,1.014,1.102,450,.501,-84.531,finish('timber',green))
 box(beyond,4.579,.196,1.097,450,1.02,-84.531,oak)
 batch(beyond)
 const display=group(p)
 counter(display)
 flattenShell(display);batch(display)
 w.wall(450,-84.53,4.56,1.11,false)
 w.hotSpot(450,-83,'farmStand','Solis ailesi · Ürün al',2.07)
 return c=>{
  const d=(c.x-450)**2+(c.z+85)**2
  p.visible=d<94*94
  display.visible=d<49*49
  beyond.visible=!display.visible
 }
}
