import {T,PI,group,scene,box,cyl,ell,batch,blob,combineInterior,sin,cos,finish,poster,canvasMat,beam,mesh} from './engine.js'
import {face,clad,flattenShell} from './house-fabric.js'
import {dropLantern,frosted} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {cord} from './cedar.js'

const pine='#183e37',cream='#f8ebcc',metal='#213f3e',gilt='#d0a86f'
const top=4.183

// The spring line is 2.46 m above the path. Each wedge includes both
// faces and the underside, so that the gaps cast fine lines of shadow.
function arch(p,stone,trim){
 const radius=3.22,n=17,sweep=.903
 const wedge=(a,b,inner,outer,z,m)=>{
  const at=(t,r)=>[r*sin(t),.467+r*cos(t)]
  const front=[at(a,inner),at(b,inner),at(b,outer),at(a,outer)]
  for(const s of [-1,1]){
   const corners=s>0?front:front.slice().reverse()
   face(p,corners.map(([x,y])=>[x,y,s*z]),corners.flat(),m)
  }
  for(let j=0;j<4;j++){
   const u=front[j],v=front[(j+1)%4],len=Math.hypot(u[0]-v[0],u[1]-v[1])
   face(p,[[...u,-z],[...v,-z],[...v,z],[...u,z]],[0,0,len,0,len,2*z,0,2*z],m)
  }
 }
 const inset=finish('limewash','#c0b697')
 for(let i=0;i<n;i++){
  const a=sweep*(2*i/n-1),b=a+2*sweep/n
  const key=i===8
  wedge(a+.0013,b-.0013,radius-(key?.116:0),radius+.424,key?.583:.501,i%3?stone:trim)
  const x1=radius*sin(a),x2=radius*sin(b),y1=.47+radius*cos(a),y2=.47+radius*cos(b)
  for(const s of [-1,1]){
   const vertices=[[x1,y1],[x2,y2],[x2,top],[x1,top]]
   if(s<0)vertices.reverse()
   face(p,vertices.map(([x,y])=>[x,y,s*.359]),vertices.flat(),inset)
  }
 }
 for(const s of [-1,1]){
  clad(p,.882,1.688,.782,2.953*s,3.327,0,inset)
  const line=Array.from({length:n+1},(_,i)=>{
   const t=sweep*(2*i/n-1),r=radius+.462
   return [r*sin(t),.467+r*cos(t),s*.414]
  })
  cord(p,line,.046,stone,34,7)
  box(p,.209,.209,.036,0,3.852,.589*s,finish('bronze',gilt)).rotation.z=PI/4
  for(const d of [-1,1]){
   const x=d*2.413
   mesh(p,new T.TorusGeometry(.261,.038,6,23),stone,x,3.633,s*.425)
   for(let j=0;j<8;j++){
    const a=PI/4*j
    ell(p,.043,.094,.027,x+.117*sin(a),3.633+.117*cos(a),s*.429,trim,7).rotation.z=-a
   }
  }
 }
}

function tablet(exit){
 return canvasMat(1632,218,(g,w,h)=>{
  g.fillStyle=pine;g.fillRect(0,0,w,h)
  g.lineWidth=5;g.strokeStyle=gilt;g.strokeRect(9,9,w-18,h-18)
  g.lineWidth=2;g.strokeRect(18,18,w-36,h-36)
  for(const x of [96,w-96]){
   g.save();g.translate(x,114)
   g.fillStyle=gilt
   g.beginPath();g.moveTo(0,-77);g.bezierCurveTo(13,-43,43,45,0,49)
   g.bezierCurveTo(-41,45,-14,-43,0,-77);g.fill()
   g.fillRect(-3,33,6,30);g.fillRect(-29,62,58,4)
   g.strokeStyle=pine;g.lineWidth=3;g.beginPath()
   for(let i=0;i<4;i++){
    g.moveTo(-7-i*3,-33+i*18);g.lineTo(0,-16+i*18);g.lineTo(7+i*3,-33+i*18)
   }
   g.moveTo(0,-43);g.lineTo(0,45);g.stroke();g.restore()
  }
  g.textAlign='center';g.fillStyle=cream;g.font='bold 112px Georgia'
  g.fillText(exit?'C Y P R E S S   ·   Ç I K I Ş':'CYPRESS   MEZARLIĞI',w*.5,149,1248)
 },false)
}
function pillar(w,p,s){
 const x=2.966*s,metallic=finish('enamel',metal),bronze=finish('bronze',gilt)
 const stone=finish('marble','#ddcdb4'),trim=finish('stonework','#ccba97')
 for(let i=0;i<6;i++)
  clad(p,.781,.363,.862,x,.482+i*.374,0,stone)
 for(const [d,h,y,m] of [[1.091,.23,.111,trim],[.924,.11,.279,stone],[.878,.138,2.383,stone],[1.079,.163,2.533,trim],
 [.986,.084,2.651,stone],[.492,1.442,3.388,stone],[.682,.177,4.086,trim]]){
  box(p,d,h,d+.084,x,y,0,m)
 }
 for(const k of [-1,1]){
  const z=k*.928
  box(p,.421,1.323,.098,x,1.315,.452*k,trim)
  box(p,.302,1.206,.069,x,1.315,.514*k,stone)
  for(const side of [-1,1])box(p,.026,1.197,.032,x+side*.14,1.315,.558*k,bronze)
  for(let i=0;i<4;i++)box(p,.149,.149,.032,x, .909+i*.251,.569*k,metallic).rotation.z=PI/4
  beam(p,[x,2.157,.391*k],[x,2.581,z],.038,metallic)
  beam(p,[x,2.546,.391*k],[x,2.546,z+.095*k],.042,metallic)
  cyl(p,.021,.023,.228,x,2.454,z,bronze)
  dropLantern(p,x,1.968,z,1.419)
  fixedLamp(scene,280+x,1.987,-100+z,7.932,5.971,{cone:.36})
 }
 w.wall(280+x,-100,1.102,1.161)
 blob(p,x,.009,0,3.376,3.284,.794)
}
export function serviliGate(w,parent){
 const p=group(parent,280,0,-100),stone=finish('marble','#e8dcbd'),trim=finish('stonework','#d6bc92')
 for(const s of [-1,1])pillar(w,p,s)
 arch(p,stone,trim)
 const bronze=finish('bronze',gilt),copper=finish('oxide','#38675b')
 clad(p,6.841,.967,.918,0,4.522,0,stone)
 box(p,7.06,.092,1.115,0,4.122,0,trim)
 box(p,6.98,.045,1.092,0,4.207,0,bronze)
 box(p,7.049,.144,1.157,0,4.998,0,trim)
 box(p,7.348,.118,1.344,0,5.131,0,copper)
 for(const s of [-1,1]){
  box(p,7.184,.059,.732,0,5.288,.343*s,copper).rotation.x=.337*s
  box(p,5.182,.722,.202,0,4.573,s*.478,bronze)
  poster(p,5.084,.672,0,4.573,s*.584,tablet(s<0),s<0?PI:0)
  box(p,5.15,.026,.057,0,4.931,s*.627,frosted())
  fixedLamp(scene,280,4.819,-100+s*.971,8.535,4.673,{width:4.35,cone:.321})
 }
 box(p,7.292,.087,.103,0,5.417,0,bronze)
 flattenShell(p);batch(p);combineInterior(p)
}

// The low front parapet carries wrought iron. The back and end walls
// are solid to protect the quiet side of the garden from the roadway.
export function serviliWall(w,parent){
 const iron=finish('enamel',metal),cap=finish('stonework','#d2c3a5'),brass=finish('bronze','#b48752')
 const rock=finish('masonry','#b7af99')
 function span(x,z,width,n,side,front){
  const p=group(parent,x,0,z),rise=front?.875:1.372
  if(side)p.rotation.y=PI/2
  const gap=width/n
  for(let j=0;j<n;j++){
   const u=-.5*width+(j+.5)*gap
   clad(p,gap,rise,.344,u,rise/2-.021,0,rock)
   box(p,gap-.008,.127,.438,u,rise+.025,0,cap)
   box(p,gap,.131,.407,u,.057,0,cap)
   if(front){
    for(const y of [1.073,1.412])box(p,gap,.047,.057,u,y,0,iron)
    for(let k=-10;k<=10;k++){
     const a=k/10,v=u+a*(gap/2-.392),h=.681+.145*cos(a*PI)
     box(p,.038,h,.038,v,.933+h/2,0,iron)
     box(p,.078,.078,.048,v,.936+h,0,brass).rotation.z=PI/4
    }
   }
  }
  for(let j=0;j<=n;j++){
   if(!side&&Math.abs(x+(j-n/2)*gap-280)>38.5)continue
   const a=(j-n/2)*gap,y=front?1.852:1.606
   clad(p,.562,y,.54,a,y/2-.011,0,rock)
   box(p,.651,.141,.634,a,y,0,cap)
   box(p,.539,.074,.52,a,y+.094,0,cap)
   if(front&&j%2===1){
    cyl(p,.154,.189,.241,a,y+.26,0,frosted(),8)
    cyl(p,.049,.254,.149,a,y+.456,0,iron,8)
    fixedLamp(scene,x+a,y+.336,z+.042,5.177,5.631,{cone:.44})
   }
  }
  w.wall(x,z,side?.547:width+.477,side?width+.477:.547,false)
  batch(p)
 }
 for(const s of [-1,1]){
  span(280+s*21.238,-100,35.524,6,false,true)
  span(280+s*39,-113,26,5,true,false)
 }
 span(280,-126,78,14,false,false)
}
