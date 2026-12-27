import {PI,scene,group,quality,cos,sin,random,floor,box,beam,cyl,blob,finish,batch,poster,canvasMat} from './engine.js'
import {clad,face,flattenShell} from './house-fabric.js'
import {quaySeat} from './promenade.js'
import {Leaves,sage,GroundFlowers} from './foliage.js'
import {dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {arches,awning} from './valley-layout.js'

const pine='#164543',brass='#dcaf64',linen='#fff1ce'
const X=arches.x
function tablet(){
 return canvasMat(1536,276,(c,w,h)=>{
  c.fillStyle=pine;c.fillRect(0,0,w,h)
  c.lineWidth=6;c.strokeStyle=brass
  c.strokeRect(9,9,w-18,h-18)
  c.lineWidth=2;c.strokeRect(18,18,w-36,h-36)
  c.fillStyle=linen
  c.textAlign='center';c.font='bold 113px Georgia'
  c.fillText('Vista Seyir Yeri',w/2,152,973)
  c.fillStyle=brass
  c.font='bold 46px Arial';c.fillText('C Y P R E S S     ·     S U   K E M E R İ',w/2,227)
  for(const x of [152,w-152]){
   c.strokeStyle=brass;c.lineWidth=4;c.beginPath();c.arc(x,140,89,0,2*PI);c.stroke()
   c.lineWidth=11;c.strokeStyle=linen
   for(let j=-1;j<=1;j++){
    const a=x+j*42
    c.beginPath();c.moveTo(a-21,179);c.lineTo(a-21,144)
    c.arc(a,144,21,PI,2*PI);c.lineTo(a+21,179);c.stroke()
   }
   c.fillStyle=linen;c.fillRect(x-72,103,144,10)
   c.fillStyle=brass;c.fillRect(x-54,188,108,5)
  }
 },false)
}

function panel(p,x,iron,bronze){
 const y=2.714,z=-52.974
 box(p,3.773,.713,.128,x,y,z,iron)
 const front=tablet()
 for(const s of [-1,1]){
  poster(p,3.694,.664,x,y,z+s*.066,front,s<0?PI:0)
  const u=x+1.468*s
  box(p,.051,.275,.049,u,3.129,z,bronze)
  box(p,.088,.161,.188,u,3.137,z,iron)
  for(const v of [-1,1])cyl(p,.017,.021,.05,u,3.138,z+v*.088,bronze).rotation.x=PI/2
 }
}

// Continuous fabric stretched across the slats above each bench. The
// ceiling rises at every support and dips in the middle of each panel.
function fabric(p,x){
 const {z,depth,width,top}=awning
 const colors=['#e4ce97','#f8e6bf','#679081'].map(c=>finish('canvas',c))
 const pitch=width/10
 for(let j=0;j<10;j++){
  const u=x-width/2+j*pitch,m=colors[j%5===0||j%5===4?2:j%2]
  for(let i=0;i<6;i++){
   const edge=(k,side)=>{
    const t=k/6
    return [u+t*pitch,top-.065*sin(PI*t),z+side*depth*.5]
   }
   const a=edge(i,-1),b=edge(i,1),c=edge(i+1,1),d=edge(i+1,-1)
   const low=(pos,t)=>[pos[0],top-.147-.118*sin(PI*t),pos[2]]
   const ua=i*pitch/6,ub=ua+pitch/6
   const uv=[ua,0,ua,depth,ub,depth,ub,0]
   face(p,[a,b,c,d],uv,m)
   face(p,[d,c,b,a].map(([x,y,z])=>[x,y-.015,z]),[ub,0,ub,depth,ua,depth,ua,0],m)
   for(const [left,right] of [[a,d],[c,b]]){
    face(p,[left,right,low(right,(right[0]-u)/pitch),low(left,(left[0]-u)/pitch)],
      [ua,.231,ub,.231,ub,0,ua,0],m)
   }
  }
 }
}

function jasmine(plants,flowers,p,x,side,seed){
 // Twist a woody vine around the oak stanchion. Fine sprays hang down
 // over the street side, leaving the view between the posts unobstructed.
 const bark=finish('bark','#79624a')
 let last
 for(let j=0;j<36;j++){
  const a=seed+j*.412,y=.441+.081*j
  const u=x+.181*cos(a),v=-52.83+.181*sin(a)
  if(last)beam(p,last,[u,y,v],.026,bark,5)
  if(j%2===1)plants.bush(u,y-.055,v,.191,.291,quality?9:5,seed+j,sage)
  if(!(j%5))flowers.cluster(u+.083*cos(a),y+.106,v+.091*sin(a),.093,.096,.116,8,'#fff8cb')
  last=[u,y,v]
 }
 for(let j=0;j<15;j++){
  const along=side*(j/14-.39),u=x+.976*along,z=-53.68+.146*sin(j)
  const y=3.189-.36*random(j+seed)
  plants.bush(u,y,z,.302,.513,quality?13:8,j+seed,sage)
  if(j%2)continue
  const len=6+Math.floor(random(seed*4+j)*7)
  for(let k=0;k<len;k++){
   const f=k/len,r=.062*(1-f)
   flowers.add(u+r*cos(k*2.71),y+.146-k*.043,z-.074+r*sin(k*2.71),.096-.056*f,k%3?'#fff8df':'#f6d6a1',1.019)
  }
 }
}

function parking(p,w){
 const m=canvasMat(256,288,(g,a,b)=>{
  g.fillStyle='#154f82';g.fillRect(0,0,a,b)
  g.lineWidth=8;g.strokeStyle=linen;g.strokeRect(9,9,a-18,b-18)
  g.font='bold 231px Arial';g.fillStyle=linen;g.textAlign='center'
  g.fillText('P',128,225)
 },false)
 const frame=finish('enamel',pine)
 for(const x of [316.87,335.1]){
  const z=-54.65
  cyl(p,.042,.057,2.36,x,1.188,z,frame)
  cyl(p,.083,.11,.227,x,.112,z,frame)
  cyl(p,.068,.077,.048,x,.239,z,brass)
  box(p,.59,.665,.06,x,2.152,z,frame,.021)
  for(const s of [-1,1])poster(p,.56,.629,x,2.152,z+s*.032,m,s<0?PI:0)
  w.wall(x,z,.219,.219)
 }
 for(let j=0;j<=3;j++)box(p,.089,.007,2.83,315.6+6.61*j,.005,-57.66,linen)
 for(let j=0;j<8;j++)box(p,1.15,.007,.081,316+j*2.78,.005,-59.67,linen)
}

export function overlook(w,parent){
 const p=group(parent)
 const oak=finish('timber','#935637'),green=finish('enamel',pine),bronze=finish('bronze',brass)
 const stone=finish('masonry','#cab898'),cap=finish('stonework','#e4d4b8')
 const plants=new Leaves(),flowers=new GroundFlowers()
 parking(p,w)
 floor(p,19.5,6.982,X,-.008,-50.688,finish('plaza','#d3be9f',6.25,2.331))
 for(const s of [-1,1]){
  const x=X+s*4
  const tile=finish('stonework','#b08969')
  for(const sign of [-1,1]){
   const z=-50.688+sign*3.378
   for(let j=0;j<11;j++){
    const u=X+s*(1.686+j*.769)
    box(p,.758,.025,.198,u,-.009,z,j%2?cap:tile).castShadow=false
   }
  }
  for(let i=0;i<8;i++)box(p,.187,.033,.776,X+s*9.547,-.011,-53.447+i*.783,i%2?cap:tile).castShadow=false
  for(const t of [-1,1]){
   const u=x+1.78*t
   const v=-52.83
   clad(p,.219,3.069,.219,u,1.544,v,oak,true)
   for(const [width,h,y,m] of [[.42,.083,.039,cap],[.359,.343,.236,stone],[.396,.081,.441,cap],
    [.254,.118,.537,green],[.257,.024,.615,bronze],[.254,.191,2.819,green],[.28,.036,2.702,bronze],[.31,.075,2.982,bronze]]){
    box(p,width,h,width,u,y,v,m)
   }
   beam(p,[u,2.073,v],[u,3.096,-51.348],.081,oak,8)
   beam(p,[u,2.548,v],[u-.519*t,3.083,v],.063,green)
   for(const z of [-52.89,-51.329]){
    box(p,.249,.224,.071,u,3.078,z-.134,green)
    for(const y of [3.021,3.128])cyl(p,.021,.021,.078,u,y,z-.184,bronze,8).rotation.x=PI/2
   }
   blob(p,u,.006,v,1.406,1.451,.727)
   w.wall(u,v,.433,.433)
   jasmine(plants,flowers,p,u,t,106+5*t+9*s)
  }
  fabric(p,x)
  quaySeat(parent,x,-52)
  w.wall(x,-52,2.097,.738,false)
  w.hotSpot(x,-52,'roadBench','Kemere karşı dinlen',1.404)
  w.hot.at(-1).restPlace='Seyir yeri'
  for(const t of [-1,1]){
   const u=x+1.273*t,z=-51.31
   cyl(p,.022,.023,.257,u,2.897,z,green)
   dropLantern(p,u,2.522,z,1.092)
   fixedLamp(scene,u,2.49,z,5.272,6.586,{cone:.457})
  }
  // Long, low troughs bookend the benches without blocking either way in.
  const u=X+s*7.928
  clad(p,.917,.421,3.681,u,.176,-51.137,stone)
  for(const t of [-1,1]){
   box(p,.168,.101,3.896,u+.418*t,.434,-51.137,cap)
   box(p,.668,.101,.168,u,.434,-51.137+1.846*t,cap)
  }
  box(p,.729,.063,3.594,u,.382,-51.137,finish('loam','#725035'))
  w.wall(u,-51.137,1.006,3.878,false)
  for(let j=0;j<17;j++){
   const a=u+.163*sin(j*2.71),v=-52.756+j*.199
   const h=.347+.221*random(j+63*s)
   plants.bush(a,.385,v,.318,h,quality?18:11,j+15*s,sage)
   flowers.cluster(a,.329+h,v,.207,.144,.171,14,j%3===1?'#ffe5b9':j%2?'#d1536e':'#b6596e')
  }
  blob(p,u,.005,-51.137,2.471,5.893,.658)
 }
 for(const z of [-52.89,-51.329]){
  clad(p,12.665,.196,.203,X,3.092,z,oak)
  box(p,12.728,.041,.231,X,3.176,z,green)
 }
 for(let i=-16;i<=16;i++){
  const x=X+i*.4
  clad(p,.139,.109,3.554,x,3.235,awning.z,oak)
  for(const s of [-1,1]){
   box(p,.151,.135,.189,x,3.239,awning.z+s*1.647,green)
   box(p,.131,.038,.091,x,3.146,awning.z+s*1.638,bronze).rotation.y=PI/4
  }
 }
 panel(p,X,green,bronze)
 fixedLamp(scene,X,2.882,-53.596,2.692,4.69,{width:2.931})
 plants.finish(p);flowers.draw(p)
 flattenShell(p);batch(p)
}
