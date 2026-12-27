import {T,PI,group,quality,mesh,box,cyl,finish,blob,random,sin,cos,batch,combineInterior,canvasMat} from './engine.js'
import {clad} from './house-fabric.js'
import {Leaves,GroundFlowers,sage} from './foliage.js'

const tones=['#efdec3','#eccfac','#deddd3','#ede4cf','#d6c9b9','#e2e0cb','#b6c9c4','#b5b0a8']
const petals=[['#fff1e1','#c3626c'],['#ffe7b8','#eceacb'],['#bcb4de','#67438a'],['#e79399','#f3e9d0'],['#c4384d','#eee8db']]

// A single sheet of inlaid botanical designs. The clear areas leave the
// actual marble, its grain, winter patina and moving leaf shadows visible.
function engraving(){
 const line='#645641',accent='#8c6e42',leaf='#31524a'
 const mat=canvasMat(1536,1024,g=>{
  for(let i=0;i<6;i++){
   g.save();g.translate(256+(i%3)*512,Math.floor(i/3)*512)
   g.strokeStyle=line;g.lineWidth=5;g.lineCap='round'
   g.beginPath();g.moveTo(-197,428);g.lineTo(-197,126)
   g.quadraticCurveTo(-189,50,0,31);g.quadraticCurveTo(189,50,197,126)
   g.lineTo(197,428);g.stroke()
   const stem=(x,base,len,angle)=>{
    g.save();g.translate(x,base);g.rotate(angle)
    g.strokeStyle=leaf;g.beginPath();g.moveTo(0,0);g.lineTo(0,-len);g.stroke()
    for(const s of [-1,1])for(let j=0;j<3;j++){
     const y=-(.15+j*.29)*len
     g.fillStyle=leaf;g.beginPath()
     g.moveTo(0,y);g.quadraticCurveTo(s*29,y-4,s*43,y-45)
     g.quadraticCurveTo(s*5,y-33,0,y);g.fill()
    }
    g.translate(0,-len);g.fillStyle=accent
    if(i%2){
     for(let k=0;k<8;k++){
      g.beginPath();g.ellipse(0,-24,8,22,.0,0,2*PI);g.fill();g.rotate(PI/4)
     }
     g.beginPath();g.arc(0,0,11,0,2*PI);g.fill()
    }else{
     g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-44,-3,-41,-44,-46,-77)
     g.lineTo(-18,-55);g.lineTo(0,-89);g.lineTo(17,-55);g.lineTo(45,-77)
     g.bezierCurveTo(34,-44,42,-3,0,0);g.fill()
    }
    g.restore()
   }
   if(i<2)stem(0,278,i===0?111:146,0)
   else for(const s of [-1,1])stem(11*s,282,i<4?106:124,s*(i===5?.53:.316))
   g.fillStyle=line;g.font='bold 35px Georgia';g.textAlign='center'
   g.fillText(['Huzur içinde','Sevgiyle','Özlemle','Kalbimizde','Anısına','Daima bizimle'][i],0,356,322)
   for(const s of [-1,1]){
    g.beginPath();g.moveTo(s*23,414);g.quadraticCurveTo(s*83,431,159*s,411);g.stroke()
   }
   g.translate(0,414);g.rotate(PI/4);g.fillStyle=accent;g.fillRect(-11,-11,22,22);g.restore()
  }
 },false)
 mat.side=T.FrontSide;mat.alphaTest=.43;mat.roughness=.88
 const decals=[]
 for(let i=0;i<6;i++){
  const g=new T.PlaneGeometry(.571,.634),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+i%3)/3,(uv.getY(j)+1-Math.floor(i/3))*.5)
  decals.push(g)
 }
 return (p,x,y,z,k)=>mesh(p,decals[k],mat,x,y,z,false)
}
function profile(index){
 const line=new T.Shape()
 line.moveTo(-.325,0);line.lineTo(.325,0);line.lineTo(.325,.736)
 if(index===0)line.bezierCurveTo(.324,1.175,-.324,1.175,-.325,.736)
 if(index===1){
  line.quadraticCurveTo(.289,.903,0,1.084);line.quadraticCurveTo(-.289,.903,-.325,.736)
 }
 if(index===2){
  line.lineTo(.325,.896);line.lineTo(.235,.991)
  line.lineTo(-.235,.991);line.lineTo(-.325,.896);line.lineTo(-.325,.736)
 }
 if(index===3){
  line.lineTo(.325,.813);line.quadraticCurveTo(.122,.839,.158,.948)
  line.quadraticCurveTo(0,1.104,-.158,.948)
  line.quadraticCurveTo(-.122,.839,-.325,.813);line.lineTo(-.325,.736)
 }
 line.closePath()
 const geom=new T.ExtrudeGeometry(line,{depth:.139,bevelThickness:.017,bevelSize:.013,bevelSegments:1,curveSegments:6})
 const uv=geom.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*.64,uv.getY(j)*.64)
 return geom
}
const stem=new T.Color('#557348')
function spray(leaves,buds,x,y,z,n,height,tints){
 leaves.bush(x,y,z,.239,height*.845,quality?11:7,n,sage)
 for(let j=0;j<(quality?11:6);j++){
  const a=n+2.4*j,d=.161*Math.sqrt(random(n+j*3))
  const h=height*(.636+.394*random(n+j)),u=d*cos(a),v=d*sin(a)
  leaves.blade({x,y,z},{x:u,y:h,z:v},.009,.007,stem)
  const tint=tints[random(n*3+j)>.332?0:1]
  buds.add(x+u,y+h-.006,z+v,.046+.033*random(29*j+n),tint,.492)
 }
}
export function remembrance(w,parent){
 const profiles=[0,1,2,3].map(profile),etch=engraving()
 const stone=tones.map(s=>finish('marble',s))
 const footing=finish('stonework','#bbac94'),soil=finish('loam','#94775a',1.33,2.578)
 const vase=finish('bronze','#93764c')
 for(const sign of [-1,1])for(const row of [0,1])for(let patch=0;patch<3;patch++){
  const z=row?-117.71:-106.4,q=group(parent),leaves=new Leaves(),buds=new GroundFlowers()
  for(let j=0;j<4;j++){
   const i=patch*4+j,x=280+sign*(5.4+i*2.67)
   const seed=i+13*row+(sign>0?26:0)
   const k=Math.floor(4*random(seed*56+201)),m=stone[Math.floor(8*random(61+seed*3))]
   const h=.913+.281*random(seed*217)
   const u=z-1.154
   box(q,1.447,.123,2.812,x,.045,z,footing)
   clad(q,1.364,.164,2.692,x,.168,z,m)
   for(const s of [-1,1]){
    clad(q,.149,.132,2.759,x+.617*s,.269,z,m)
    clad(q,1.114,.136,.193,x,.279,z+1.273*s,m)
   }
   box(q,1.064,.067,2.352,x,.266,z,soil)
   clad(q,.877,.14,.391,x,.372,u,m)
   const slab=mesh(q,profiles[k],m,x,.44,u-.077)
   slab.scale.y=h
   etch(q,x,.44+.503*h,u+.083,k===3?1:(i+2*row+(sign+1))%6).scale.y=h
   if(k===0||k===2){
    const foot=mesh(q,profiles[k],m,x,.32,z+1.209)
    foot.scale.set(.58,.278,.753)
   }
   const flower=petals[(seed+2*row)%petals.length]
   for(let a=0;a<6;a++){
    const dx=(a%2?.274:-.274)+.057*sin(seed+a),dz=.638*(Math.floor(a/2)-1)
    if(a===1&&seed%4===0)continue
    const v=seed*671+a
    if(random(v+71)<.361)
     spray(leaves,buds,x+dx,.292,z+dz,v,.149+.162*random(1181+v),flower)
    else leaves.bush(x+dx,.286,z+dz,.201,.124+.137*random(v),quality?9:5,v,sage)
   }
   if(seed%4===0){
    cyl(q,.106,.082,.277,x+.327,.436,z-.68,vase,10)
    cyl(q,.121,.115,.029,x+.327,.565,z-.68,vase,10)
    spray(leaves,buds,x+.327,.562,z-.68,seed,.326,flower)
   }
   w.wall(x,z,1.434,2.808,false)
   blob(q,x,.006,z,3.352,5.137,.782)
  }
  batch(q)
  combineInterior(q)
  leaves.finish(q,false)
  buds.draw(q)
 }
}
