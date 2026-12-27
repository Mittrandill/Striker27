import {T,PI,mesh,box,beam,finish,canvasMat,quality} from './engine.js'
import {clubEmblem} from './club-emblems.js'
import {cord} from './cedar.js'
import {clubs} from './data.js'
import {footballer} from './squad.js'
import {roleSlot} from './formations.js'

export function shirtTile(g,person,shade,accent,front=false){
 g.fillStyle=shade;g.fillRect(0,0,512,512)
 g.beginPath();g.rect(0,82,512,430);g.clip()
 g.fillStyle=accent
 for(let j=-7;j<=7;j++){
  g.globalAlpha=.054
  g.beginPath()
  g.moveTo(-48,62*j);g.lineTo(256,62*j+156);g.lineTo(560,62*j)
  g.lineTo(560,62*j+24);g.lineTo(256,62*j+180);g.lineTo(-48,62*j+24)
  g.closePath();g.fill()
 }
 g.globalAlpha=1
 g.fillRect(0,484,512,8)
 g.fillRect(0,473,512,3)
 for(const s of [-1,1]){
  g.save();g.translate(256,86);g.scale(s,1)
  g.beginPath();g.moveTo(44,4);g.lineTo(190,71);g.lineTo(213,143)
  g.lineTo(196,156);g.lineTo(171,81);g.lineTo(46,15);g.fill()
  g.fillRect(124,46,7,404);g.fillRect(140,52,4,408)
  g.restore()
 }
 g.fillStyle='#182337';g.beginPath();g.ellipse(256,83,46,38,0,0,PI);g.fill()
 g.strokeStyle=accent;g.lineWidth=7;g.stroke()
 if(!front){
  g.textAlign='center'
  g.fillStyle=accent
  g.font='900 29px Arial'
  g.fillText(person.name.trim().split(/\s+/).at(-1).toLocaleUpperCase('tr'),256,181,211)
  const number=String(person.number)
  g.font='900 203px Arial';g.lineWidth=5;g.strokeStyle='#0b192c86'
  g.strokeText(number,256,367,201);g.fillText(number,256,367,201)
  g.font='700 15px Arial';g.fillText('S T R I K E R   2 7',256,405,177)
 }
 g.globalAlpha=.089;g.fillStyle='#080e27'
 for(let j=0;j<512;j+=3){g.fillRect(j,0,1,512);g.fillRect(0,j,512,1)}
}

// The upper margin of each jersey tile holds the locker nameplate.
// All players share one atlas, including the user's saved name and number.
export function kitSheet(c){
 const roster=Array.from({length:11},(_,j)=>({...footballer(c.club,j,c),j}))
 const slot=roleSlot(c.role)
 const team=clubs[c.club]
 const order=roster.filter(p=>p.j!==slot)
 order.splice(4,0,roster[slot])
 const ink=canvasMat(2048,1536,g=>{
  for(const [i,person] of order.entries()){
   const shade=person.j?team[2]:'#ebb134',accent=person.j?team[3]:'#182942'
   g.save()
   g.translate(i%4*512,Math.floor(i/4)*512)
   shirtTile(g,person,shade,accent)
   g.restore()
   g.save();g.translate(i%4*512,Math.floor(i/4)*512)
   const mine=person.j===slot
   g.fillStyle=mine?'#e3b051':'#132936';g.fillRect(0,0,512,82)
   clubEmblem(g,team,48,42,69)
   g.fillStyle=mine?'#122c45':'#fff1d5';g.font='bold 38px Arial';g.textAlign='left'
   g.fillText(person.name.toLocaleUpperCase('tr-TR'),97,56,384)
   g.restore()
  }
 },false)
 ink.side=T.DoubleSide
 ink.roughness=.816
 return {roster,order,ink}
}

// A broad shoulder, narrower rib cage and slightly flared hem. Generate
// the drape in local metres, so the lettering follows every fold.
export function hangKit(q,ink,index,shirt=q){
 const chrome=finish('polished','#b3b0a6'),oak=finish('timber','#c6864e')
 cord(q,[[0,1.7,.204],[0,1.806,.204],[.038,1.858,.204],[.024,1.902,.204],[-.016,1.901,.204],[-.032,1.877,.204]],.008,chrome,10,6)
 for(const s of [-1,1])beam(q,[0,1.766,.195],[s*.266,1.648,.195],.019,oak,9)
 const pts=[],uv=[],indexing=[]
 const add=(x,y,z,u,v)=>{
  pts.push(x,y,z)
  uv.push((index%4+u)*.25,1-(Math.floor(index/4)+v)/3)
 }
 const quad=(a,b,c,d)=>indexing.push(a,b,c,c,b,d)
 add(-.377,2.03,.388,.009,78/512);add(.377,2.03,.388,.991,78/512)
 add(-.377,2.154,.388,.009,.011);add(.377,2.154,.388,.991,.011)
 quad(0,1,2,3)
 const nx=quality?28:14,ny=quality?13:7
 const phase=index*4.773
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx*2-1,t=j/ny
  const w=.222+.014*Math.cos(t*PI*2)+.041*Math.max(0,1-4*t)
  const x=w*u+.011*t*Math.sin(phase+u*2)
  const y=1.739-.784*t-.112*Math.abs(u)**1.55*(1-t)**3+.019*Math.sin(5*u+phase)*t**4
  const fold=(.019+.019*t)*Math.sin(13*u+.177*Math.sin(7*t)+phase)*(.32+.66*u*u)
  const z=.264+.017*Math.cos(u*4)+fold+.006*Math.sin(21*u+.58*Math.cos(3*t+phase))
  add(x,y,z,.5+.497*x/.413,.171+.805*(1.739-y)/.837)
  const k=pts.length/3-1
  if(i&&j)quad(k-nx-2,k-1,k-nx-1,k)
 }
 for(const s of [-1,1]){
  const start=pts.length/3
  for(let j=0;j<=4;j++)for(let k=0;k<3;k++){
   const v=j*.25,u=k*.5
   const x=s*(.186+u*.091+v*(.018+u*.07))
   const y=1.671-.043*u-.234*v+.059*u*v
   const z=.241+.034*Math.sin(u*PI)+.012*Math.sin(v*7+phase)
   add(x,y,z,.5+.497*x/.413,.171+.805*(1.739-y)/.837)
   const n=start+j*3+k
   if(j&&k)quad(n-4,n-1,n-3,n)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indexing)
 geo.computeVertexNormals()
 const cloth=mesh(shirt,geo,ink,0,0,0)
 box(q,.812,.141,.081,0,2.089,.341,finish('enamel','#163c49'))
 return cloth
}
