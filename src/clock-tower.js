import {T,PI,group,box,cyl,ell,beam,poster,mesh,finish,canvasMat,batch,quality,sin,cos} from './engine.js'
import {passage} from './passage.js'
import {air} from './weather-surfaces.js'

function dial(){
 const face=canvasMat(768,768,g=>{
  g.translate(384,384)
  const disk=g.createRadialGradient(-42,-99,10,0,0,380)
  disk.addColorStop(0,'#fff7c9');disk.addColorStop(.84,'#e9d8b2');disk.addColorStop(1,'#c1955b')
  g.fillStyle=disk;g.beginPath();g.arc(0,0,381,0,PI*2);g.fill()
  for(const r of [353,341,289,194,188,48,23]){
   g.beginPath();g.arc(0,0,r,0,PI*2)
   g.lineWidth=r===353||r===194?7:3
   g.strokeStyle=r===188||r===341?'#b08042':'#284342';g.stroke()
  }
  g.fillStyle='#132c2b';g.font='bold 83px Georgia';g.textAlign='center';g.textBaseline='middle'
  for(let i=0;i<60;i++){
   g.fillRect(i%5?-2.5:-6,-333,i%5?5:12,i%5?21:37)
   if(i%5===0){
    g.save();g.translate(0,-241);g.rotate(-PI*i/30)
    g.fillText(i/5||12,0,3)
    g.restore()
   }
   g.rotate(PI/30)
  }
  g.font='bold 31px Georgia';g.fillText('A T L A S',0,109)
  g.strokeStyle='#b08042';g.lineWidth=4
  for(let k=0;k<8;k++){
   g.rotate(PI/4);g.beginPath();g.ellipse(0,-105,17,48,0,0,2*PI);g.stroke()
  }
 },true,true)
 face.depthWrite=true;face.alphaTest=.58;face.transparent=false
 return face
}
function cornice(q,stone,trim){
 for(const [y,w,h] of [[4.51,4.822,.29],[4.86,4.52,.103],[5.12,4.59,.098],
  [7.438,4.47,.094],[7.61,4.62,.191],[10.371,4.76,.19],[10.836,5.07,.177]]){
  box(q,w,h,w,0,y,0,stone)
 }
 for(const [y,w] of [[4.721,4.623],[7.736,4.633],[10.503,4.83],[10.974,5.12]])
  box(q,w,.066,w,0,y,0,trim)
}
function crown(q,brass){
 const patina=finish('bronze','#397665'),edge=finish('bronze','#274742')
 cyl(q,.132,3.73,4.42,0,13.12,0,patina,4).rotation.y=PI/4
 for(let j=0;j<8;j++){
  const height=.546*j,radius=3.73-height*.814
  cyl(q,radius-.021,radius+.062,.062,0,10.932+height,0,edge,4).rotation.y=PI/4
 }
 for(let i=0;i<4;i++){
  const a=PI*.5*i+PI*.25
  beam(q,[3.735*sin(a),10.941,3.735*cos(a)],[.11*sin(a),15.31,.11*cos(a)],.048,brass,6)
 }
 cyl(q,.036,.095,1.522,0,15.31,0,brass)
 ell(q,.131,.16,.131,0,16.082,0,brass)
 const flag=canvasMat(256,144,g=>{
  g.fillStyle='#ac2728';g.fillRect(0,0,256,144)
  g.fillStyle='#f6dc9c'
  for(const y of [5,133])g.fillRect(0,y,256,5)
  g.translate(116,72)
  g.beginPath()
  // A plane leaf for the square's namesake.
  const outline=[[0,-48],[10,-24],[23,-33],[18,-9],[42,-17],[35,2],[50,3],[22,21],[27,26],[4,22],[2,42],[-2,42],[-4,22],[-27,26],[-22,21],[-50,3],[-35,2],[-42,-17],[-18,-9],[-23,-33],[-10,-24]]
  for(const [x,y] of outline)g.lineTo(x,y)
  g.closePath();g.fill()
 },false)
 flag.onBeforeCompile=s=>{
  s.uniforms.air=air
  s.vertexShader='uniform vec4 air;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float t=air.x*3.15;
   transformed.z+=uv.x*(.107+.083*air.y)*sin(9.*uv.x-t+uv.y*.73);
   transformed.y-=uv.x*uv.x*max(.02,.144-air.y*.24)+.047*uv.x*cos(t*1.12-uv.x*4.);
  `)
 }
 mesh(q,new T.PlaneGeometry(1.335,.724,18,5),flag,.686,15.662,0,false)
}

export function clockTower(t){
 const q=group(t.root,0,0,-35)
 const body=finish('brick','#dbc19d',1.722,2.803)
 const stone=finish('marble','#fff9ee'),slats=finish('timber','#395050')
 const copper=finish('bronze','#356359'),brass=finish('bronze','#ecb964')
 const dark=finish('enamel','#152929')
 passage(t,q,body)
 box(q,4.29,6.4,4.29,0,7.58,0,body)
 cornice(q,stone,copper)
 const face=dial(),hands=[]
 for(let j=0;j<4;j++){
  const s=group(q);s.rotation.y=j*PI/2
  box(s,.25,9.4,.25,2.05,5.72,2.05,stone)
  for(const x of [-1,0,1]){
   box(s,.67,1.485,.127,x,6.11,2.153,dark)
   cyl(s,.34,.34,.121,x,6.86,2.153,dark,18).rotation.x=PI/2
   for(const a of [-1,1]){
    const u=x+a*.38
    cyl(s,.086,.119,1.69,u,6.11,2.211,stone)
    for(const y of [5.328,6.874])cyl(s,.122,.138,.075,u,y,2.211,brass)
   }
   for(let k=0;k<10;k++){
    const y=5.429+.17*k
    box(s,k>8?.52:.626,.094,.137,x,y,2.25,slats).rotation.x=.487
   }
   box(s,.889,.126,.346,x,5.229,2.208,stone)
   for(let k=-3;k<=3;k++){
    const a=k*PI/7
    box(s,.168,.137,.188,x+.389*sin(a),6.874+.389*cos(a),2.192,stone).rotation.z=-a
   }
  }
  for(let k=-5;k<=5;k++)box(s,.16,.206,.22,.413*k,10.639,2.32,stone)
  for(const [r,z,m] of [[1.345,2.167,stone],[1.289,2.213,copper],[1.213,2.238,brass],[.049,2.346,brass]])
   cyl(s,r,r,.127,0,9.03,z,m,quality?56:32).rotation.x=PI/2
  poster(s,2.365,2.365,0,9.03,2.304,face)
  batch(s)
  for(const period of [60,720]){
   const len=period===60?.963:.623,w=period===60?.056:.089
   const h=group(s,0,9.03,period===60?2.366:2.329)
   box(h,w,len+.167,.027,0,len/2-.071,0,dark)
   box(h,w*1.62,w*1.62,.029,0,len-.048,0,dark).rotation.z=PI/4
   h.userData.moving=true
   batch(h)
   hands.push({h,period})
  }
 }
 crown(q,brass)
 batch(q)
 return (time,light)=>{
  for(const {h,period} of hands)h.rotation.z=-2*PI*time/period
  const energy=.94+1.09*(1-light)
  face.color.setRGB(energy,energy*(.92+.08*light),energy*(.77+.23*light))
 }
}
