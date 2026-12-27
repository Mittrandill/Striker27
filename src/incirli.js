import {T,PI,sin,cos,group,box,cyl,mesh,beam,finish,batch,canvasMat,random} from './engine.js'
import {plantGrove} from './groves.js'
import {air} from './weather-surfaces.js'
import {fixedLamp} from './street-lights.js'

// The copper cap and the split-tail pennant belong to the upper keep.
// Wind comes from the very same sample as the trees on the opposite bank.
function standard(q,x,y,z,metal){
 cyl(q,.04,.088,4.71,x,y+1.874,z,metal,8)
 cyl(q,.117,.113,.171,x,y+4.274,z,metal,8)
 const pennant=canvasMat(320,168,g=>{
  g.fillStyle='#bd2525';g.beginPath();g.moveTo(0,0);g.lineTo(320,0);g.lineTo(259,84)
  g.lineTo(320,168);g.lineTo(0,168);g.fill()
  g.fillStyle='#f5d17f';g.fillRect(8,0,6,168)
  for(const y of [7,155])g.fillRect(0,y,301,5)
  // A fig flanked by two leaves, repeated on both sides.
  g.translate(128,68)
  g.beginPath();g.moveTo(-3,-34)
  g.bezierCurveTo(-7,1,-38,1,-36,32);g.bezierCurveTo(-36,75,36,75,36,32)
  g.bezierCurveTo(38,1,6,1,4,-34);g.fill()
  for(const s of [-1,1]){
   g.save();g.scale(s,1);g.beginPath();g.moveTo(9,-8)
   g.quadraticCurveTo(31,-54,80,-34);g.quadraticCurveTo(53,-1,9,-8);g.fill();g.restore()
  }
 },false)
 pennant.alphaTest=.59
 pennant.onBeforeCompile=s=>{
  s.uniforms.air=air
  s.vertexShader='uniform vec4 air;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float a=11.*uv.x+.78*uv.y-air.x*(3.2+air.y*.35);
   transformed.z+=uv.x*(.26+.14*air.y)*(sin(a)+.27*sin(1.78*a));
   transformed.y+=uv.x*(.088*cos(a)-uv.x*max(.083,.537-.89*air.y));
   transformed.x-=uv.x*(.112+.136*sin(.81*a));
  `)
 }
 mesh(q,new T.PlaneGeometry(3.776,1.924,20,6),pennant,x+1.923,y+2.999,z,false)
}

// Keep the masonry courses in metres across the curtain, towers and quay.
// A different offset per foundation avoids a repeating line of dark seams.
function course(o,w,h){
 const g=o.geometry=o.geometry.clone(),uv=g.attributes.uv
 const shift=random(o.position.x*4+o.position.z)
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w*.284+shift,uv.getY(i)*h*.284)
 return o
}

export function fortGround(u,v){
 return u>-68.94&&u<-41.21&&v<17.52||u>-55.13&&u<-41.86&&v<30.93
}
export function fortress(root,home,contact,lamps,trees){
 const q=group(root);q.name='Luna Hisarı'
 const rock=finish('masonry','#d4bd9c'),shade=finish('masonry','#baa48c')
 const footing=finish('quay','#ab9c82'),arch=finish('stonework','#ebd5ad')
 const rim=finish('stonework','#c2ab8b'),terra=finish('stonework','#a5684e')
 const dark=finish('timber','#201d1b'),wood=finish('timber','#614131')
 const patina=finish('bronze','#4a8576'),seam=finish('bronze','#2c5450'),gold=finish('bronze','#dfb053')
 const cast=(x,y,z,power,r,options)=>{if(!home)fixedLamp(root,x,y,z,power,r,options)}
 function tower(x,z,r,base,top,n,roof=0){
  const mid=top-1.91,h=mid-base,arc=2*PI*r
  course(cyl(q,r,r+.095,h,x,base+h/2,z,rock,n*2),arc,h)
  for(const [a,b,y] of [[.09,.152,mid-1.024],[.076,.147,mid],[.33,.27,mid+.188],[.397,.127,top-.167]]){
   cyl(q,r+a,r+a+.06,b,x,y,z,y===mid?terra:rim,n*2)
  }
  course(cyl(q,r+.31,r+.29,1.47,x,top-.93,z,shade,n*2),arc+1.86,1.47)
  const front=(r+.31)*cos(PI/n/2)
  for(let i=0;i<n;i++){
   const a=2*PI*(i+.253)/n,s=sin(a),c=cos(a)
   function piece(w,h,d,r,y,m){
    box(q,w,h,d,x+r*s,y,z+r*c,m).rotation.y=a
   }
   piece(.429,.545,.408,r+.061,mid-.308,arch)
   piece(arc/n*.61,1.093,.661,r-.007,top+.435,i%3?rim:arch)
   piece(arc/n*.66,.127,.762,r-.007,top+1.034,arch)
   piece(.177,.773,.088,front+.043,top-.861,dark)
   if(i%2===0){
    for(let y=mid-3.17;y>base+2.46;y-=4.586){
     piece(.283,1.064,.153,r+.081,y,dark)
     piece(.541,.14,.294,r+.109,y+.601,arch)
     piece(.479,.153,.271,r+.095,y-.611,rim)
     if(i%4===0&&y>top-6)lamps.push([x+(r+.169)*s,y,z+(r+.169)*c,.123,.739,.062,'#ffb261',a])
    }
    if(c<.25||i===0){
     const rad=r+2.44
     cast(x+rad*s,top-3.664,z+rad*c,9.21,8.62,{width:1.443,angle:a})
    }
   }
  }
  if(!roof)return
  const cover=r+.543
  cyl(q,.168,cover,roof,x,top+1.137+roof/2,z,patina,n)
  cyl(q,cover,cover+.09,.134,x,top+1.077,z,seam,n)
  for(let i=0;i<n;i++){
   const a=2*PI*i/n
   beam(q,[x+sin(a)*cover,top+1.177,z+cos(a)*cover],
    [x+.16*sin(a),top+1.135+roof,z+.16*cos(a)],.052,seam,5)
  }
  standard(q,x,top+1.149+roof,z,gold)
 }
 // Stone curtains step with the terrain. Each crenel is backed by a real
 // parapet so the skyline and cast shadow stay readable from both banks.
 function wall(x1,z1,x2,z2,base,top,depth=1.74){
  const len=Math.hypot(x1-x2,z1-z2),a=Math.atan2(z1-z2,x2-x1),n=Math.round(len/1.69)
  function add(u,w,h,d,y,m){
   return box(q,w,h,d,x1+u*cos(a),y,z1-u*sin(a),m)
  }
  course(add(len/2,len+.26,top-base,depth,(base+top)/2,rock),len,top-base).rotation.y=a
  for(const [y,h,d,m] of [[top-.947,.157,.067,terra],[top-.114,.261,.3,rim]]){
   add(len/2,len+.379,h,depth+d,y,m).rotation.y=a
  }
  for(let i=0;i<n;i++){
   const t=len*(i+.5)/n,b=.916-.107*random(i+z1)
   add(t,.971,b,depth-.168,top+b/2,rim).rotation.y=a
   add(t,1.06,.127,depth-.104,top+b,arch).rotation.y=a
  }
 }
 wall(-64.31,134.98,-52.1,134.98,-1.59,6.674)
 wall(-52.1,134.98,-47.03,139.802,-1.01,8.642)
 wall(-64.2,135.1,-62.31,140.21,-.96,7.76)
 wall(-62.31,140.21,-56.98,144.26,.84,9.44)
 wall(-56.98,144.26,-50.761,144.26,2,11.31)
 wall(-50.761,144.26,-50.661,148.21,2.54,13.66)
 wall(-50.661,148.21,-47.72,154.6,5.79,17.54)
 wall(-47.63,140.23,-46.37,145.77,.941,11.31)
 wall(-46.37,145.77,-46.01,149.84,3.61,14.71)
 wall(-46.01,149.84,-47.72,154.6,6.044,17.54)
 tower(-64.179,134.186,3.694,-1.817,10.41,14)
 tower(-47.81,139.472,4.094,.228,14.835,16,5.21)
 tower(-47.72,154.597,3.623,7.28,22.34,14)
 // Seaward door, dressed stone archivolt, iron straps and lanterns.
 const gate=-56.236
 for(const [w,h,d,y,z,m] of [[22.86,2.736,5.47,-.376,132.826,footing],[22.89,.263,5.54,1.039,132.804,rim],
  [8.27,2.503,4.968,-.744,128.311,footing],[8.44,.194,5.179,.562,128.369,rim]]){
  const o=box(q,w,h,d,gate,y,z,m)
  if(m===footing)course(o,w,h)
 }
 for(let i=0;i<4;i++)box(q,5.88,.174,.356,gate,.702+i*.128,128.978+i*.321,arch)
 box(q,3.147,2.44,.298,gate,2.368,134.073,dark)
 cyl(q,1.568,1.568,.298,gate,3.54,134.073,dark,22).rotation.x=PI/2
 for(let i=-6;i<=6;i++){
  const x=i*.21,h=2.236+Math.sqrt(1.719-x*x)
  box(q,.196,h,.104,gate+x,1.173+h/2,133.895,wood)
 }
 for(let i=-7;i<=7;i++){
  const a=i*PI/15
  box(q,.361,i?.448:.666,.558,gate+1.711*sin(a),3.578+1.711*cos(a),133.929,i%3?arch:rim).rotation.z=-a
 }
 for(const s of [-1,1]){
  for(let j=0;j<6;j++)box(q,.452,.39,.531,gate+s*1.711,1.385+.401*j,133.929,j%2?arch:rim)
  for(let j=0;j<3;j++)box(q,1.128,.125,.154,gate+s*.698,1.581+.883*j,133.804,dark)
  cyl(q,.113,.089,.196,gate+s*.281,2.336,133.721,gold,8).rotation.x=PI/2
  for(const z of [126.41,128.51]){
   cyl(q,.142,.163,1.471,gate+s*3.826,.561,z,dark,8)
   cyl(q,.185,.185,.154,gate+s*3.826,1.28,z,gold,8)
  }
  const x=gate+s*2.738
  box(q,.263,.211,.873,x,3.166,133.719,dark)
  cyl(q,.088,.448,.363,x,4.153,133.426,gold,6)
  for(const t of [-1,1])box(q,.05,.738,.063,x+t*.261,3.634,133.137,dark)
  lamps.push([x,3.611,133.426,.537,.691,.536,'#ffcd7e'])
  cast(x,3.57,132.223,9.25,6.63,{cone:.33})
  cast(gate+s*3,.887,128.356,4.17,5.42)
 }
 for(const [x,z,r] of [[-64,5.83,4],[-55,5,4],[-47.71,10.017,5],[-47,25,4],[-51,17,3.8]])contact(x,z,r,.81)
 // A limestone kerb, bollards and damp stone at the water line.
 for(let i=0;i<17;i++)box(q,1.323,.174,.299,gate+(i-8)*1.344,.936,130.057,i%3?rim:arch)
 for(const x of [-65.88,-63.828,-49.68,-46.16]){
  cyl(q,.173,.209,.761,x,1.499,130.535,dark,8)
  cyl(q,.224,.198,.125,x,1.84,130.535,gold,8)
 }
 for(const [x,y,z,f] of [[-49.03,1.17,133.42,.69],[-49.61,1.15,133.89,.48],[-46.3,1.15,133.96,.827],
  [-52.393,1.14,133.758,.549],[-51.81,1.14,133.616,.369],[-61.062,1.13,131.521,.536],[-60.34,1.14,132.561,.4]]){
  plantGrove(trees,x,y,z,x*1.45,6,random,f)
 }
 for(const [x,y,z,f] of [[-42.4,1.14,136.5,1.214],[-41.56,1.26,137.1,.857],[-68.171,1.361,135.042,1.167],
  [-68.555,1.262,134.011,.834],[-45.41,3.482,143.28,.716],[-55.19,2.39,142.72,.974],[-52.93,2.73,142.581,.821]]){
  plantGrove(trees,x,y,z,x+z,3,random,f)
 }
 cast(-47.68,3.16,132.63,13.55,8.231,{width:2.7})
 cast(-63.85,2.69,128.52,7.21,6.75,{width:1.22})
 cast(-47.8,17.671,132.73,10.96,8.184,{width:1.29})
 batch(q)
 for(const o of q.children){
  const attrs=o.geometry?.attributes
  if(!attrs?.color||!o.material.userData.surface?.startsWith('quay:'))continue
  const {position,color}=attrs
  for(let i=0;i<color.count;i++){
   const f=position.getY(i)<0?.243:1
   color.setXYZ(i,color.getX(i)*f,color.getY(i)*f,color.getZ(i)*f)
  }
 }
 q.traverse(o=>{o.castShadow=false})
}
