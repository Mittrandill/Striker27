import {T,mesh,box,cyl,ell,beam,finish,canvasMat,cos,sin,PI,quality,random} from './engine.js'

// The selvedge, woven borders and darts follow the same UVs all the way
// through the gathered waist of each panel.
function embroidered(){
 const flax='#f6d59c',blue='#306b68',ruby='#a74527'
 const cloth=canvasMat(448,1536,(g,w,h)=>{
  g.fillStyle='#ce8552';g.fillRect(0,0,w,h)
  for(let u=0;u<w;u+=38){
   g.fillStyle='#f8dba44b';g.fillRect(u,0,14,h)
   g.fillStyle='#9c4d3358';g.fillRect(u+15,0,3,h)
  }
  for(let v=73;v<h-151;v+=91)for(let u=50;u<w-27;u+=76){
   const a=u+(v%2?36:0)
   g.save();g.translate(a,v);g.rotate(PI*.25)
   g.fillStyle=flax;g.fillRect(-4,-4,8,8)
   g.restore()
  }
  for(const v of [h-123,14]){
   for(const [y,height,ink] of [[0,4,ruby],[8,2,flax],[21,52,flax],[25,44,blue],[84,5,flax],[94,3,ruby]]){
    g.fillStyle=ink;g.fillRect(0,v+y,w,height)
   }
   for(let j=0;j<8;j++){
    g.save();g.translate(28+j*56,v+47);g.rotate(PI/4)
    g.fillStyle=flax;g.fillRect(-14,-14,28,28)
    g.fillStyle=ruby;g.fillRect(-8,-8,16,16)
    g.restore()
   }
  }
  for(const u of [5,14,w-21,w-12]){
   g.fillStyle=flax;g.fillRect(u,0,5,h)
  }
  for(let i=0;i<h;i+=2){
   g.fillStyle=i%4?'#fffcdd14':'#4f25151f';g.fillRect(0,i,w,1)
  }
  for(let j=0;j<w;j+=3){
   g.fillStyle=random(j+341)>.41?'#4b291120':'#ffeadc08'
   g.fillRect(j,0,1,h)
  }
 },false)
 cloth.normalMap=finish('weave','#ffffff',2,5).normalMap
 cloth.normalScale.setScalar(.716);cloth.roughness=.948
 return cloth
}

function tassel(p,x,y,z,s,gold,cord){
 const other=finish('canvas','#e9b463')
 let last=[x,y,z]
 for(let j=0;j<8;j++){
  const t=(j+1)/8
  const pt=[x+s*.034*sin(PI*t),y-.136*t,z+.044*t]
  beam(p,last,pt,.007,cord,6);last=pt
 }
 const u=y-.16,v=z+.044
 ell(p,.017,.021,.016,x,u,v,gold,10)
 cyl(p,.014,.031,.056,x,u-.044,v,cord,12)
 for(let i=0;i<13;i++){
  const a=i*2*PI/13
  beam(p,[x+.015*cos(a),u-.023,v+.015*sin(a)],
   [x+.034*cos(a),u-.091-.025*random(i+91),v+.034*sin(a)],.005,i%2?cord:other,4)
 }
}
export function curtains(p,z){
 const rod=finish('bronze','#614020'),gold=finish('bronze','#dfb86a')
 const cloth=embroidered(),cord=finish('canvas','#ffe4ac',2,1)
 beam(p,[-1.346,2.566,z+.131],[1.346,2.566,z+.131],.017,rod,14)
 for(const s of [-1,1]){
  ell(p,.047,.035,.035,s*1.351,2.566,z+.131,gold)
  beam(p,[s*1.263,2.562,z+.01],[s*1.263,2.562,z+.135],.017,rod)
  const g=new T.PlaneGeometry(.486,1.813,quality?63:35,quality?37:21)
  const {position:a,uv}=g.attributes
  for(let i=0;i<a.count;i++){
   const u=uv.getX(i),v=1-uv.getY(i),k=a.getX(i)
   const pinch=Math.exp(-((v-.622)**2)*68)
   const wave=2*PI*(u*5+.026*sin(v*6.1)+.046*sin(4*v+3*u))
   const pleat=sin(wave)+.175*sin(2*wave)
   a.setXYZ(i,k*(1-.736*pinch)+s*(.975+.084*pinch+.034*sin(PI*v)),
    2.511-1.813*v+.017*pleat*v-.013*(1-cos(2*PI*u*5)),
    z+.142+.041*(1-.791*pinch)*pleat+.053*v*v-.021*sin(v*6))
  }
  g.computeVertexNormals()
  mesh(p,g,cloth,0,0,0)
  for(let j=0;j<6;j++){
   const x=s*.975+.486*(j/5-.5)
   mesh(p,new T.TorusGeometry(.032,.006,5,14),gold,x,2.565,z+.129).rotation.y=1.271
   box(p,.022,.061,.021,x,2.515,z+.126,cord)
  }
  for(const h of [1.353,1.368,1.384,1.402]){
   const bend=(h-1.38)*.8
   beam(p,[s*.986,h+bend,z+.217],[s*1.192,h-bend,z+.195],.011,cord)
  }
  ell(p,.026,.032,.024,s*1.058,1.375,z+.214,gold,12)
  tassel(p,1.055*s,1.369,z+.217,-s,gold,cord)
 }
}
