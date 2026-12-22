import {PI,T,box,ell,beam,cyl,finish,flat,glow,canvasMat,floor,cos,sin,quality,random,mesh} from './engine.js'

// Both pieces fit the catalogue footprints, including the blanket drape,
// kettle handles and wall tiles. They can be turned or put in storage.
export function ironCot(q,colour){
 const iron=finish('enamel','#425047'),copper=finish('bronze','#b08454')
 for(const s of [-1,1]){
  const h=s>0?.71:1.02,z=s*1.03
  for(const side of [-1,1]){
   const x=side*.5
   cyl(q,.023,.028,h,x,h/2,z,iron)
   ell(q,.04,.044,.04,x,h,z,copper,8)
   if(s===1)box(q,.056,.072,2.04,x,.31,0,iron)
  }
  for(let i=-4;i<=4;i++)cyl(q,.012,.012,h-.36,i*.105,.16+h/2,z,iron,6)
  for(const y of [.331,h-.043])beam(q,[-.498,y,z],[.498,y,z],.023,iron)
 }
 box(q,.979,.18,1.987,0,.427,0,finish('canvas','#d6c9b1'),.061)
 box(q,.749,.148,.416,-.041,.576,-.754,finish('canvas','#e7dabc'),.079).rotation.y=.081
 // Let one edge slip over the mattress. Each stripe follows the creases.
 const surface=(u,v)=>{
  const tail=Math.max(0,(Math.abs(u)-.791)*4.78)
  return [u*.592-Math.sign(u)*tail*.071,
   .549+.015*sin(14*u+v*3)+.008*sin(u*32-v*7)+.014*cos(v*17+u*.75)-tail*tail*.196,
   -.494+1.434*v+.029*sin(u*4)]
 }
 function cloth(a,b,tint){
  const g=new T.PlaneGeometry(1,1,30,Math.max(1,Math.round(22*(b-a)))),verts=g.attributes.position
  for(let i=0;i<verts.count;i++)verts.setXYZ(i,...surface(2*verts.getX(i),a+(b-a)*(.5-verts.getY(i))))
  g.computeVertexNormals()
  mesh(q,g,finish('canvas',tint),0,0,0)
 }
 let start=0
 for(const [v,tint] of [[.052,'#c3ae87'],[.72,colour],[.737,'#e3cfad'],[.76,colour],[.805,'#e3cfad'],[.83,colour],[.847,'#e3cfad'],[1,colour]]){
  cloth(start,v,tint);start=v
 }
 for(let j=0;j<30;j++){
  const [x,y,z]=surface(j/14.5-1,1)
  beam(q,[x,y,z],[x,y-.052,z+.033],.004,'#d7c599',4)
 }
}

export function compactKitchen(q,colour){
 const paint=finish('clapboard',colour),edge=finish('timber','#84533b')
 const tin=finish('polished','#b7b9ae'),iron=finish('enamel','#192623')
 const china=finish('enamel','#eadfc5'),clay=finish('enamel','#a7422e')
 box(q,2.15,.787,.6,0,.439,-.037,edge)
 box(q,2.19,.499,.055,0,1.091,-.322,finish('ceramic','#f0ddad',.59,.128))
 box(q,2.21,.068,.702,0,.843,0,china,.02)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.533
  box(q,.521,.739,.04,x,.443,.282,paint)
  box(q,.432,.594,.03,x,.443,.308,paint)
  cyl(q,.023,.016,.046,x+(j%2?-.19:.19),.705,.333,iron,8).rotation.x=PI/2
 }
 box(q,.721,.016,.404,-.569,.879,.063,tin,.01)
 box(q,.651,.015,.342,-.569,.883,.063,finish('rubber','#334442'),.008)
 cyl(q,.038,.038,.004,-.569,.892,.063,tin)
 const neck=a=>[-.576,1.02+.088*sin(a),-.131-.089*cos(a)]
 cyl(q,.014,.018,.165,-.576,.953,-.22,tin)
 for(let i=0;i<9;i++)beam(q,neck(i*PI/9),neck((i+1)*PI/9),.014,tin)
 for(const x of [-.68,-.472]){
  cyl(q,.023,.032,.057,x,.905,-.22,tin)
  box(q,.074,.017,.022,x,.936,-.22,china)
 }
 box(q,.624,.068,.454,.63,.909,.06,iron,.012)
 for(const x of [.485,.765]){
  cyl(q,.121,.11,.019,x,.951,.053,tin,16)
  cyl(q,.09,.088,.03,x,.961,.053,iron,16)
  cyl(q,.023,.021,.031,x,.908,.301,china).rotation.x=PI/2
 }
 for(let j=0;j<2;j++){
  const y=.979+j*.186,r=j?.076:.095,m=j?clay:tin
  cyl(q,r*.79,r,.151,.774,y+.084,.074,m,16)
  cyl(q,r,r*.91,.018,.774,y+.165,.074,m,16)
  beam(q,[.726,y+.056,.074],[.611,y+.15,.074],.019,m)
  for(const dh of [.04,.128])beam(q,[.834,y+dh,.074],[.914,y+dh,.074],.013,iron)
  cyl(q,.014,.014,.111,.914,y+.084,.074,iron)
 }
 ell(q,.025,.022,.025,.774,1.36,.074,iron,8)
 for(const x of [.033,.178]){
  cyl(q,.065,.048,.114,x,.936,-.12,x<.1?clay:china)
  cyl(q,.052,.052,.003,x,.994,-.12,iron)
 }
}

// The border runs all the way around one piece of cloth. A single atlas per
// dye colour keeps the weave intact across furniture moves and editor rebuilds.
const rugs=new Map()
function kilim(dye){
 if(rugs.has(dye))return rugs.get(dye)
 const canvas=canvasMat(768,512,(g,w,h)=>{
  const flax='#dfc7a0',madder='#a04430',indigo='#1f3640'
  const diamond=(x,y,r,color)=>{
   g.fillStyle=color;g.beginPath()
   g.moveTo(x-r,y);g.lineTo(x,y+r);g.lineTo(x+r,y);g.lineTo(x,y-r)
   g.closePath();g.fill()
  }
  g.fillStyle=dye;g.fillRect(0,0,w,h)
  for(const [d,line,color] of [[9,4,indigo],[18,6,flax],[29,2,madder],[54,5,flax],[64,3,indigo],[68,2,flax]]){
   g.strokeStyle=color;g.lineWidth=line;g.strokeRect(d,d,w-2*d,h-2*d)
  }
  for(let j=0;j<2;j++){
   for(let x=44;x<w-36;x+=20)diamond(x,j?h-41:41,8,x%40===4?flax:madder)
   for(let y=56;y<h-48;y+=20)diamond(j?w-41:41,y,8,y%40===16?flax:madder)
  }
  for(let j=-2;j<=2;j++){
   const v=h/2+j*86
   for(let k=-3;k<=3;k++){
    const u=w/2+k*86
    diamond(u,v,12,flax);diamond(u,v,8,dye);diamond(u,v,4,flax)
   }
  }
  for(const x of [188,384,580]){
   for(const [r,color] of [[98,indigo],[89,flax],[79,madder],[65,flax],[59,dye],[29,flax],[19,indigo],[8,madder]])diamond(x,h/2,r,color)
   for(const sx of [-1,1])for(const sy of [-1,1]){
    for(let j=0;j<4;j++)diamond(x+sx*(12+j*18),h/2+sy*(63-j*18),6,indigo)
   }
  }
  for(let j=0;j<h;j++){
   g.fillStyle=j%3?'#ffffff08':'#0e090f25';g.fillRect(0,j,w,1)
  }
  for(let j=0;j<w;j+=2){
   g.fillStyle=random(j)>.5?'#100b0d17':'#ffffff0d';g.fillRect(j,0,1,h)
  }
 },false)
 canvas.map.userData.keep=true
 rugs.set(dye,canvas.map)
 return canvas.map
}
export function rug(q,w,d,dye){
 const fabric=finish('weave','#f8f2e9',6,4).clone()
 // Batching with plain fabric would discard the unique motif.
 delete fabric.userData.surface
 fabric.map=kilim(dye)
 box(q,w,.015,d,0,.008,0,finish('canvas',dye,6,4))
 floor(q,w,d,0,.017,0,fabric)
 for(const s of [-1,1])for(let j=0;j<53;j++){
  box(q,.064,.006,.021,s*(w/2-.014),.01,(j-26)*d/54,'#dbc6a2')
 }
}

export function worktop(q,w,d,colour,lamps){
 const metal=finish('bronze','#c79a55'),steel=finish('polished','#9caca8')
 const oak=finish('walnut','#ffddbb'),enamel=finish('enamel',colour)
 const backsplash=d/2-.041
 // Everything stays inside the cabinet's footprint, including the return
 // panels. The assembly can be moved into the room or rotated in the editor.
 box(q,w-.054,1.538,.041,0,1.731,-backsplash,oak)
 box(q,w-.112,.737,.032,0,1.333,-backsplash+.028,finish('ceramic','#92bcb1',.55,.16))
 box(q,w-.05,.057,.342,0,1.668,-.19,oak)
 box(q,w-.064,.043,.351,0,2.508,-.19,oak)
 for(const side of [-1,1]){
  box(q,.034,1.55,.33,side*(w/2-.045),1.738,-.195,oak)
 }
 const face=(w-.119)/4
 for(let j=0;j<4;j++){
  const x=(j-1.5)*face
  box(q,face-.011,.566,.286,x,2.206,-.186,enamel,.009)
  box(q,face-.083,.49,.018,x,2.206,-.038,enamel,.006)
  box(q,.176,.015,.04,x,1.998,-.013,metal)
 }
 // Slender under-cabinet strip, cups and a cluster of glass jars.
 box(q,w-.232,.021,.048,0,1.629,-.096,lamps?flat('#ffe6b2',2.5):metal)
 if(lamps)glow(q,0,1.61,-.049,2.48,.29,'#ffc687',.42)
 for(let j=0;j<4;j++){
  const x=-1.071+j*.155
  const h=.135+.066*random(j+4)
  cyl(q,.054,.061,h,x,1.692+h/2,-.171,finish('enamel',j%2?'#ebe2c4':'#b87d51'),12)
  cyl(q,.057,.057,.022,x,1.7+h,-.171,oak,12)
 }
 for(let j=0;j<6;j++)cyl(q,.125,.109,.023,.816,1.708+j*.025,-.167,'#eadbc6',16)
 // Brushed basin, arched mixer and flush induction rings.
 box(q,.729,.019,.419,-.578,.974,.031,steel,.009)
 box(q,.646,.016,.343,-.578,.981,.031,finish('rubber','#2e4246'),.007)
 cyl(q,.041,.041,.009,-.589,.989,.027,steel,14)
 cyl(q,.017,.019,.241,-.578,1.09,-.213,metal)
 const mixer=a=>[-.578,1.2+.114*sin(a),-.107-.106*cos(a)]
 for(let i=0;i<8;i++)beam(q,mixer(i*PI/8),mixer((i+1)*PI/8),.017,metal,7)
 box(q,.747,.019,.531,.58,.975,.025,finish('polished','#131b1f'),.008)
 for(const s of [-1,1])for(const t of [-1,1]){
  const x=.58+s*.17,z=.025+t*.121
  cyl(q,.104,.104,.003,x,.986,z,'#758080',26)
  cyl(q,.099,.099,.003,x,.988,z,'#20262c',26)
 }
}

export function breakfastBar(q,lamps,editing){
 const brass=finish('bronze','#c6a16c'),rush=finish('walnut','#ffe0a1')
 cyl(q,.227,.155,.086,.491,1.006,-.031,finish('enamel','#2b594f'),28)
 for(let i=0;i<7;i++){
  const a=i*1.047
  ell(q,.065,.064,.066,.491+(i<6?.14*cos(a):0),1.073+(i<6?0:.056),-.031+(i<6?.14*sin(a):0),i%3?'#eba64b':'#adba51',9)
 }
 if(editing)return
 // A pair of woven pendant shades suspended directly above the island.
 for(const s of [-1,1]){
  const x=.551*s
  cyl(q,.066,.066,.058,x,3.481,0,brass)
  cyl(q,.009,.009,.949,x,3.008,0,'#322d26',6)
  cyl(q,.079,.095,.085,x,2.574,0,brass,16)
  cyl(q,.094,.252,.281,x,2.402,0,finish('canvas','#efca88',3,1),24)
  for(const [r,y] of [[.103,2.534],[.255,2.262],[.232,2.298]])cyl(q,r,r,.022,x,y,0,rush,24)
  const ribs=quality?24:12
  for(let j=0;j<ribs;j++){
   const a=j*2*PI/ribs
   beam(q,[x+.093*cos(a),2.54,.093*sin(a)],[x+.259*cos(a),2.255,.259*sin(a)],.008,rush,4)
  }
  cyl(q,.205,.205,.012,x,2.254,0,lamps?flat('#ffe0ad',3):'#d0ae83',20)
  if(lamps)glow(q,x,2.232,0,.84,.603,'#ffb761',.53)
 }
}
