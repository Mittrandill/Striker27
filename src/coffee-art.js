import {canvasMat,PI,sin,cos,random,scene} from './engine.js'

// The sleeve wraps the tapered cup once. Two imprints keep the sign visible
// from the service counter and from the drinker's side.
const materials=new WeakMap()
function wrapper(){
 const m=canvasMat(1024,256,(g,w,h)=>{
  g.fillStyle='#134940';g.fillRect(0,0,w,h)
  const cream='#ffedc8',ochre='#d29755'
  for(let i=0;i<5700;i++){
   g.fillStyle=i%3?'#f0ba8413':'#0b1c162b'
   g.fillRect(w*random(i),h*random(i+190),1.3,random(i+31)*6)
  }
  for(const y of [6,14,h-14,h-6]){
   g.fillStyle=ochre;g.fillRect(0,y,w,2)
  }
  for(const u of [0,512,1024]){
   g.save();g.translate(u,123)
   g.beginPath();g.arc(0,0,95,0,2*PI)
   g.lineWidth=2.5;g.strokeStyle=ochre;g.stroke()
   g.fillStyle=cream;g.textAlign='center';g.font='bold 65px Georgia'
   g.fillText('KIYI',0,24)
   g.font='bold 19px Arial';g.fillText('K A H V E',0,54)
   g.fillStyle=ochre;g.beginPath();g.arc(0,-38,28,PI,2*PI);g.fill()
   g.beginPath();g.strokeStyle=cream;g.lineWidth=3
   for(let i=-2;i<2;i++){
    g.moveTo(i*22,-34);g.quadraticCurveTo(i*22+11,-29,i*22+22,-34)
   }
   g.stroke();g.restore()
  }
  for(const x of [176,256,336,688,768,848]){
   for(let j=-1;j<=1;j++){
    const y=127+j*44
    g.beginPath();g.moveTo(x-35,y)
    g.bezierCurveTo(x-13,y-21,x+13,y+21,x+35,y)
    g.lineWidth=3;g.strokeStyle=j?'#438077':ochre;g.stroke()
   }
  }
 },false)
 m.roughness=.81;m.bumpMap=m.map;m.bumpScale=.00031
 return m
}

function foam(kind){
 const m=canvasMat(384,384,(g,w,h)=>{
  const white=kind===2
  g.translate(w/2,h/2)
  const rim=g.createRadialGradient(-25,-32,13,0,0,193)
  const shades=white?['#c89059','#b86d33','#e7bb7d','#9c4d23']:
   kind?['#481d0c','#3d1608','#a85a20','#6a2609']:['#d49249','#ac5214','#ce7829','#77360d']
  for(const [i,t] of [0,.58,.948,1].entries())rim.addColorStop(t,shades[i])
  g.fillStyle=rim;g.fillRect(-193,-193,w,h)
  for(let j=0;j<122;j++){
   const angle=2*PI*random(j*7)
   const r=Math.sqrt(random(j+19))*189
   g.beginPath();g.arc(0,0,r,angle,angle+random(j+8)*1.09)
   g.strokeStyle=j%3?'#fff9bf12':'#5d260b17'
   g.lineWidth=1+random(j+16)*5;g.stroke()
  }
  if(white){
   g.rotate(-.14)
   g.fillStyle='#fff6d8'
   for(let i=0;i<9;i++)for(const side of [-1,1]){
    g.save();g.scale(side,1)
    const y=-47+18*i,d=67+58*sin((i+1)/10*PI)
    g.beginPath();g.moveTo(1,y)
    g.bezierCurveTo(d*.4,y+13,d,y-53,d*(.82+.14*cos(i)),-96+i*16)
    g.quadraticCurveTo(d+5,y+8,0,y+15)
    g.fill();g.restore()
   }
   g.beginPath();g.moveTo(0,-82)
   for(const side of [-1,1])g.bezierCurveTo(-49*side,-166,-92*side,-84,0,-54)
   g.fill()
   g.beginPath();g.moveTo(0,-142);g.quadraticCurveTo(-15,127,6,145)
   g.quadraticCurveTo(5,64,0,-142);g.fill()
  }
  for(let j=0;j<4100;j++){
   const a=random(j*17)*PI*2,r=(1-random(j+31)**5)*191
   const x=r*cos(a),z=r*sin(a),s=.37+random(j*7)**8*(r>140?3.41:1.21)
   g.beginPath();g.ellipse(x,z,s,s*.921,a,0,2*PI)
   g.fillStyle=j%4?'#ffedba44':'#4b180b57';g.fill()
   if(s>1.6){g.strokeStyle='#fff4cad1';g.lineWidth=.73;g.stroke()}
  }
 },false)
 m.roughness=.28;m.bumpMap=m.map;m.bumpScale=.00037
 return m
}
export function coffeeArt(){
 if(!materials.has(scene))materials.set(scene,{wrapper:wrapper(),foam:[foam(0),foam(1),foam(2)]})
 return materials.get(scene)
}
