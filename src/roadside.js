import {T,group,box,cyl,beam,flat,finish,label,floor,batch,PI,canvasMat,poster,blob,mesh,random} from './engine.js'
import {clad} from './house-fabric.js'
import {glassPane} from './surfaces.js'
import {preserveDetail} from './texels.js'
import {coastRoad} from './coast-road.js'
import {price} from './maintenance.js'

export const inMarket=(x,z)=>Math.abs(x-82)<7&&z< -12.46&&z> -18.16
export const inGarage=(x,z)=>Math.abs(x-104)<8&&z< -7.3&&z> -17.7

// Print onto the clothing islands of the three staff rigs. Only the
// diffuse texture is unique, so folds and stitching keep their normals.
function workwear(actor,id){
 actor.root.traverse(o=>{
  if(!o.isSkinnedMesh||!o.material.name.endsWith('_body'))return
  const m=o.material.clone(),canvas=document.createElement('canvas')
  canvas.width=canvas.height=896
  const q=canvas.getContext('2d')
  q.drawImage(m.map.image,0,0,896,896)
  const mechanic=id==='mechanic',cashier=id==='cashier'
  const color=mechanic?'#152437':'#02694e',stripe=mechanic?'#ff792f':'#ffca42'
  function band(x,y,w,h,c){q.fillStyle=c;q.fillRect(x,y,w,h)}
  function badge(x,y,w,text,back=false){
   q.save();q.translate(x,y)
   if(back)q.rotate(PI)
   band(-w/2,-w*.2,w,w*.4,color)
   band(-w/2,w*.16,w,w*.04,stripe)
   q.font='900 '+Math.round(w*.22)+'px Arial';q.textAlign='center';q.textBaseline='middle'
   q.fillStyle='#fff8e1';q.fillText(text,0,-w*.01,w*.92)
   q.restore()
  }
  if(!mechanic){
   q.globalCompositeOperation='color'
   if(cashier)band(0,302,896,594,color)
   else{
    band(282,0,330,696,color)
    for(const x of [0,620])band(x,370,276,381,color)
   }
   q.globalCompositeOperation='source-over'
  }
  if(cashier)badge(524,602,72,'DERYA')
  else{
   for(const x of [0,641]){
    band(x,503,255,23,stripe)
    band(x,530,255,9,'#e7e9df')
   }
   for(const y of [106,603]){
    band(298,y,300,16,stripe)
    band(298,y+20,300,8,'#d6e0d7')
   }
   badge(448,220,178,mechanic?'SAHİL OTO':'KIYI 27',true)
   badge(518,518,72,mechanic?'CEM':'EMRE')
   badge(377,518,70,mechanic?'SAHİL':'KIYI 27')
  }
  m.map=new T.CanvasTexture(canvas)
  m.map.flipY=false;m.map.colorSpace=T.SRGBColorSpace;m.map.anisotropy=4
  o.material=preserveDetail(m)
 })
}

export function roadsideStaff(w){
 w.staff=[]
 function staff(id,name,look,i,x,z,angle,r,y=0){
  const actor=w.npc(x,z,i,angle,false,look)
  workwear(actor,id)
  actor.root.position.y=y
  const person={id,name,x,z,angle,r}
  w.walkers.at(-1).staff=person
  w.staff.push(person)
  if(!y)w.wall(x,z,.44,.44,false)
 }
 staff('attendant','Emre ile konuş · Benzin','courier',0,82,-2.25,0,1.85,.15)
 staff('mechanic','Cem Usta ile konuş · Servis','denim',3,106.62,-8.55,-.86,1.86)
 staff('cashier','Derya ile konuş · Market','sage',1,82,-16.91,0,2.36)
}

export function roadside(w){
 const p=group(w.static),ink='#162b36',ivory='#f2eee2',green='#116655',orange='#e76625'
 const metal=finish('bronze','#63727b'),light=flat('#fff3cd',2)
 const wall=(x,z,a,b,h,color)=>{
  if(color.userData?.surface&&!color.userData.profile)clad(p,a,h,b,x,h/2,z,color)
  else box(p,a,h,b,x,h/2,z,color)
  w.wall(x,z,a,b,h>1.35)
 }
 coastRoad(w)
 // Tall two-sided price sign and advance direction boards.
 wall(72.38,3.65,.47,1.73,6.14,green)
 for(const s of [-1,1]){
  label(p,'KIYI 27',1.67,.66,72.38+s*.245,5.65,3.65,'#f9bc4f',ink,s*PI/2)
  label(p,'95   ₺'+price,1.56,.54,72.38+s*.245,4.82,3.65,ink,'#ebffbb',s*PI/2)
  label(p,'SERVİS',1.56,.5,72.38+s*.245,4.17,3.65,ink,ivory,s*PI/2)
 }
 for(const x of [46,61.9]){
  wall(x,4.44,.092,.092,2.8,metal)
  label(p,x===46?'BENZİN  •  36 m':'OTO SERVİS  •  40 m',3.13,.63,x-.058,2.49,4.44,'#115141',ivory,-PI/2)
 }
 // A through lane on each side of the pump island.
 box(p,16.8,.43,11,82,4.39,-2.2,finish('enamel',green))
 box(p,16.84,.092,11.05,82,4.19,-2.2,'#ffbf48')
 clad(p,16.76,.075,10.94,82,4.1,-2.2,finish('lining',ivory))
 label(p,'K I Y I    2 7',4.15,.51,82,4.42,3.34,green,ivory)
 for(const x of [76,88]){
  wall(x,-2.25,.41,.48,4.11,finish('enamel',ivory))
  box(p,.44,1.24,.5,x,.77,-2.25,finish('enamel',green))
  box(p,.45,.067,.51,x,1.28,-2.25,'#ffbb32')
  label(p,x===76?'01':'02',.68,.58,x,3.32,-1.98,ink,ivory)
 }
 wall(82,-2.25,13.14,1.21,.15,finish('concrete','#c4c2b7'))
 const meters=[pumpPanel(),pumpPanel()]
 w.dispensers=[]
 for(let i=0;i<4;i++)box(p,.092,.041,10.62,75.9+4.07*i,4.043,-2.25,metal)
 for(const s of [-1,1]){
  box(p,13.08,.06,.014,82,.085,-2.25+s*.605,'#e6b13c')
  const x=82+s*5.42
  cyl(p,.113,.115,.53,x,.42,-2.04,finish('enamel','#c02919'))
  cyl(p,.095,.095,.077,x,.71,-2.04,ink)
  box(p,.145,.21,.01,x,.44,-1.925,ivory)
  box(p,.22,.041,.061,x,.764,-2.04,ink)
 }
 for(const x of [79,85]){
  box(p,1.08,1.82,.64,x,1,-2.25,finish('enamel',ivory),.07)
  box(p,1.16,.32,.71,x,1.86,-2.25,finish('enamel',green),.042)
  box(p,1.14,.14,.69,x,.22,-2.25,metal)
  blob(p,x,.155,-2.25,2.2,1.25,.74)
  for(const s of [-1,1]){
   const z=-2.25+s*.335
   label(p,'95   •   E5',.89,.245,x,1.85,z+s*.026,green,ivory,s===1?0:PI)
   poster(p,.91,.682,x,1.319,z,meters[x===79?0:1].panel,s===1?0:PI)
   box(p,.99,.62,.04,x,.59,z,finish('enamel',green))
   label(p,'KIYI 27',.64,.178,x,.62,z+s*.023,green,ivory,s===1?0:PI)
   box(p,4.78,.012,.082,x,.012,-2.25+s*4.19,'#eed987')
   const dir=x===79?1:-1,u=x+dir*.59,rack=group(p)
   w.dispensers.push({x:u+dir*.1,z,dir,s,rack,meter:meters[x===79?0:1]})
   const line=new T.CatmullRomCurve3([[0,1.7],[.28,1.48],[.48,.57],[.34,.39],[.17,.48],[.13,1.11]].map(([a,y])=>new T.Vector3(u+dir*a,y,z)))
   mesh(rack,new T.TubeGeometry(line,22,.024,7,false),finish('rubber','#14191c'),0,0,0)
   box(p,.14,.32,.11,u,1.22,z,ink,.017)
   box(rack,.094,.24,.12,u+dir*.1,1.22,z,finish('enamel','#098f56'),.018).rotation.z=dir*.38
   beam(rack,[u+dir*.09,1.32,z],[u,1.42,z],.025,metal)
   batch(rack)
   box(p,3.76,.04,.18,x,4.047,-2.25+s*2.65,light)
  }
 }
 const stock=group(p),tools=group(p)
 market(p,wall,stock)
 // Open workshop, two lift posts, tool chests and a rack of spare tyres.
 const steel=finish('lining','#586b7b')
 wall(104,-17.64,16,.34,4.74,steel)
 for(const s of [-1,1]){
  wall(104+7.85*s,-12.44,.33,10.34,4.74,steel)
  wall(104+5.62*s,-7.39,4.68,.3,4.67,steel)
  wall(104+2.26*s,-11.51,.31,.51,3.41,finish('enamel',orange))
  box(p,.42,.16,.77,104+2.26*s,.11,-11.51,ink)
  box(p,1.81,.087,.19,104+1.51*s,.12,-11.51,metal)
  box(p,.096,.012,13,104+s*1.84,.012,-6.37,'#edb655')
  box(p,.23,.07,6,104+s*2.63,4.52,-12.4,light)
 }
 box(p,16.54,.22,11.1,104,4.76,-12.41,ink)
 box(p,16.44,.96,.41,104,4.35,-7.04,orange)
 label(p,'SAHİL  /  OTO SERVİS',9.3,.77,104,4.37,-6.82,orange,ivory)
 label(p,'01',1.19,1.05,100.14,2.65,-7.21,ink,ivory)
 label(p,'BAKIM',2.7,.65,109.62,2.65,-7.21,ink,ivory)
 wall(104,-16.59,4.7,1.24,1.12,finish('enamel','#b03924'))
 for(let i=0;i<4;i++)box(p,4.6,.027,.034,104,.28+.21*i,-15.95,metal)
 for(let i=0;i<4;i++)cyl(p,.39,.39,.23,109.2,.115+i*.238,-6.68,ink,24)
 w.wall(109.2,-6.68,.8,.8,false)
 workshop(p,wall,tools)
 batch(stock);batch(tools);batch(p)
 w.shopInteriors.push({decor:stock,x:82,z:-12.5},{decor:tools,x:104,z:-9})
}

function pumpPanel(){
 const screen=(q,litres,fee)=>{
  q.fillStyle='#bcd2bb';q.fillRect(22,22,468,192)
  q.fillStyle='#192e30';q.font='bold 63px monospace';q.textAlign='right'
  q.fillText(fee+' ₺',464,98,304);q.fillText(litres.toFixed(2)+' L',464,184,304)
  q.font='bold 24px Arial';q.textAlign='left'
  q.fillText('TUTAR',40,93);q.fillText('HACİM',40,178)
 }
 const panel=canvasMat(512,384,q=>{
  q.fillStyle='#243238';q.fillRect(0,0,512,384)
  screen(q,0,0)
  q.fillStyle='#edf0d7';q.fillText('₺ '+price.toFixed(2)+' / L',22,264)
  q.fillStyle='#108367';q.fillRect(22,290,193,72)
  q.fillStyle='#ffffff';q.fillText('KURŞUNSUZ',40,336)
  for(let i=0;i<12;i++){
   q.fillStyle=i>8?['#b14c3b','#f6b745','#2ab686'][i-9]:'#c6d0d1'
   q.fillRect(259+i%3*81,232+Math.floor(i/3)*35,71,27)
  }
 })
 return {panel,display(litres,fee){
  screen(panel.map.image.getContext('2d'),litres,fee)
  panel.map.needsUpdate=true
 }}
}

function market(p,wall,stock){
 const green='#116655',white='#fbf4dc',dark=finish('enamel','#1d3534')
 const timber=finish('walnut','#d79a62'),paint=finish('painted','#f5ecd7')
 const glass=glassPane({color:'#9ed0d7',metalness:.28,roughness:.15,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide})
 const light=flat('#fff2ce',2.1)
 wall(82,-18.05,14,.21,3.39,paint)
 floor(p,13.93,5.77,82,.002,-15.37,finish('ceramic','#d3ccb9',5,2))
 box(p,14.38,.2,6.15,82,3.42,-15.34,finish('enamel','#243c38'))
 clad(p,14,.72,.26,82,2.98,-12.48,finish('clapboard','#d7a46f'))
 label(p,'K I Y I    M A R K E T',6.27,.61,82,2.97,-12.34,green,white)
 box(p,14.09,.054,.41,82,2.61,-12.38,'#df9c29')
 for(const s of [-1,1]){
  const x=82+3.98*s
  const guard=82+s*.85
  wall(guard,-11.84,.16,.16,.81,dark)
  box(p,.164,.083,.164,guard,.72,-11.84,'#fdbb3e')
  wall(82+s*6.9,-15.34,.21,5.63,3.39,paint)
  wall(x,-12.52,6.04,.18,2.64,glass)
  clad(p,6.04,.41,.31,x,.21,-12.52,finish('brick','#c99471'))
  for(let j=0;j<=3;j++)box(p,.091,2.61,.23,82+s*(.96+j*2),1.305,-12.52,dark)
  box(p,6.05,.072,.22,x,2.17,-12.52,dark)
  box(p,6,.071,.196,x,1.04,-12.52,green)
  box(p,6,.03,.195,x,.97,-12.52,'#eeb958')
  box(p,4.36,.045,.19,x,3.27,-15.29,light)
  const a=82+s*4.38
  wall(a,-17.55,3.53,.67,2.23,dark)
  label(p,s>0?'SOĞUK İÇECEKLER':'AT I Ş T I R M A L I K',3.35,.298,a,2.08,-17.2,green,white)
  // Stocked shelves, with coloured tins, neck bands and paper cartons.
  for(let j=0;j<5;j++){
   const y=.18+.339*j
   box(p,3.51,.043,.4,a,y,-17.08,white)
   for(let i=0;i<16;i++){
    const xx=a+(i-7.5)*.21
    const color=['#cd4d28','#1f837b','#ffc044','#84a547','#c78d5d','#5799a8'][(j+Math.floor(i/4)+(s>0?0:2))%6]
    if(s===1){
     cyl(stock,.071,.078,.221,xx,y+.134,-17.04,finish('enamel',color),10)
     cyl(stock,.061,.065,.019,xx,y+.25,-17.04,'#e4dac5',10)
     box(stock,.084,.047,.01,xx,y+.16,-16.965,white)
    }else{
     box(stock,.183,.268,.17,xx,y+.154,-17.05,color)
     box(stock,.14,.056,.01,xx,y+.174,-16.96,white)
    }
   }
  }
  wall(a,-17.07,3.55,.39,.15,dark)
  for(let i=-1;i<=1;i++)box(p,.056,1.89,.415,a+i*1.73,1.02,-17.04,dark)
  const sign=s>0?'SERİNLE':'TAZE FIRIN'
  label(p,sign,1.73,.34,x,2.36,-12.39,green,white)
 }
 box(p,2.73,.053,.26,82,3.264,-15.29,light)
 floor(p,1.83,1.21,82,.009,-13.07,finish('rubber','#26463f'))
 wall(82,-15.92,4.46,.77,.97,finish('clapboard','#b97b4e'))
 clad(p,4.56,.087,.865,82,.995,-15.92,timber)
 label(p,'K I Y I   /   2 7',1.87,.37,82,.58,-15.523,green,white)
 box(p,.36,.08,.28,82.77,1.08,-15.97,dark)
 box(p,.06,.29,.075,82.77,1.19,-15.97,dark)
 box(p,.5,.31,.067,82.77,1.35,-15.95,dark,.02)
 label(p,'₺  0,00',.442,.215,82.77,1.35,-15.913,'#142d2f','#aff4cf')
 box(p,.139,.061,.198,82.64,1.074,-15.657,dark,.017)
 box(p,1.02,.14,.49,80.56,1.11,-15.92,timber)
 for(let i=0;i<4;i++)cyl(p,.098,.113,.085,80.2+.24*i,1.22,-15.92,'#d79144')
 label(p,'KASA',1.35,.39,82,2.36,-17.93,green,white)
}

function shopFloor(){
 // Transparent grime over the scanned floor keeps the normal map visible.
 return canvasMat(1024,768,q=>{
  for(let i=1;i<3200;i++){
   q.fillStyle=i%2?'#221b131e':'#ffeccf20'
   q.fillRect(random(i)*1024,random(i+4)*768,1+random(i+1)*4,1.4)
  }
  for(let i=0;i<64;i++){
   const x=390+random(31*i+2)*240,y=122+random(31*i+3)*310,r=2+random(31*i+4)**4*26
   const g=q.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#26201960');g.addColorStop(.77,'#29242144');g.addColorStop(1,'#211b1300')
   q.fillStyle=g;q.fillRect(x-r,y-r,2*r,2*r)
  }
  for(const x of [460,564])for(let j=0;j<8;j++){
   q.fillStyle='#1f252712'
   q.save();q.translate(x+random(j+12)*28-14,140+random(j+2)*200)
   q.rotate((random(j+6)-.5)*.083)
   for(let i=0;i<4;i++)q.fillRect(i*4,0,3.5,660)
   q.restore()
  }
 },false,true)
}
function workshop(p,wall,tools){
 const graphite=finish('enamel','#293847'),aluminium=finish('polished','#afbec3')
 const brick=finish('painted','#b9c2c3'),rubber=finish('rubber','#141921')
 const orange=finish('enamel','#ed6b24'),light=flat('#f3f9ff',2.6)
 const safety=canvasMat(512,64,q=>{
  q.fillStyle='#1c2328';q.fillRect(0,0,512,64)
  q.fillStyle='#fab72c'
  for(let i=0;i<=512;i+=64){
   q.beginPath();q.moveTo(i,0);q.lineTo(i+32,0);q.lineTo(i-12,64);q.lineTo(i-44,64);q.fill()
  }
 },false)
 floor(p,15.5,11.6,104,.001,-11.72,finish('stone','#929da5',5,4))
 floor(p,15.42,11.45,104,.004,-11.72,shopFloor())
 clad(p,15.36,3.14,.095,104,1.59,-17.41,brick)
 box(p,15.39,.16,.102,104,1.49,-17.4,orange)
 box(p,15.39,.12,.103,104,.072,-17.4,graphite)
 for(const s of [-1,1]){
  const x=104+7.61*s,post=104+2.26*s
  clad(p,.095,3.14,10,x,1.59,-12.36,brick)
  box(p,.112,.16,10,x,1.49,-12.36,orange)
  box(p,.11,.12,10,x,.072,-12.36,graphite)
  clad(p,4.69,1.13,.087,104+5.62*s,.57,-7.2,brick)
  box(p,4.68,.16,.098,104+5.62*s,1.18,-7.2,orange)
  box(p,.18,3.96,.39,104+3.31*s,1.98,-7.35,graphite)
  for(let i=0;i<4;i++)box(p,.11,.23,.413,104+3.31*s,.24+i*.38,-7.306,'#ffbb34').rotation.z=.35*s
  box(p,3.21,.098,.135,104+5.59*s,3.56,-7.117,light)
  box(p,.12,2.87,.05,post,1.77,-11.232,aluminium)
  box(p,.26,.45,.15,post,1.44,-11.2,graphite,.019)
  for(let j=0;j<2;j++)box(p,.11,.095,.031,post,1.361+.16*j,-11.112,j?'#47c693':'#cf3726')
  poster(p,1.12,.14,post,.665,-11.244,safety).rotation.z=PI/2
  for(let j=0;j<2;j++){
   const z=-11.51+(j?1:-1)*.99
   beam(p,[post,.16,-11.51],[104+.83*s,.16,z],.065,orange)
   cyl(p,.146,.146,.085,104+.83*s,.24,z,rubber)
  }
  const lampX=104+5.3*s
  box(p,3.04,.12,.26,lampX,4.29,-12.35,graphite)
  box(p,2.92,.052,.21,lampX,4.204,-12.35,light)
  for(let i=0;i<3;i++){
   const z=-10-i*2.57
   box(p,.16,4.5,.17,x-s*.12,2.25,z,graphite)
   box(p,.19,.19,2.6,x-s*.14,3.17,z,graphite)
  }
  floor(p,1.56,.21,104+2.86*s,.009,-7.01,safety)
  // Side cabinets leave both doors of a car on the lift accessible.
  const a=104+5.71*s
  wall(a,-16.76,2.79,.98,.96,graphite)
  clad(p,2.92,.083,1.1,a,1,-16.76,finish('walnut','#976949'))
  for(let i=0;i<4;i++){
   box(p,2.7,.04,.061,a,.21+i*.2,-16.244,aluminium)
   const xx=a-.99+i*.45
   box(p,.33,.48,.29,xx,1.29,-16.77,i%2?orange:graphite,.036)
   cyl(p,.067,.067,.061,xx-.055,1.56,-16.77,aluminium)
   box(p,.221,.18,.015,xx,1.28,-16.62,'#dfcfaa')
  }
  label(p,s>0?'YAĞ   /   FİLTRE':'LASTİK   /   BALANS',3,.55,a,2.29,-17.34,'#1c2c36','#f2d097')
 }
 box(p,4.83,.09,1.3,104,1.159,-16.59,aluminium)
 box(p,4.48,1.65,.097,104,2.15,-17.27,graphite)
 label(p,'SAHİL    /    27',3.66,.5,104,3.48,-17.34,'#e56023','#ffffff')
 box(p,4.68,.079,.274,104,3.03,-17.01,light)
 for(let i=0;i<18;i++){
  const x=102.01+i*.235,len=.35+.036*(i%6)
  box(tools,.107,.064,.086,x,2.69,-17.181,orange)
  box(tools,.046,len,.041,x,2.61-len*.5,-17.12,aluminium)
  if(i<9){
   cyl(tools,.064,.064,.041,x,2.61-len,-17.12,aluminium,8).rotation.x=PI/2
   cyl(tools,.037,.037,.046,x,2.61-len,-17.12,graphite,6).rotation.x=PI/2
  }else box(tools,.092,.228,.066,x,2.57-len,-17.11,i%2?orange:rubber,.019)
 }
 for(let j=0;j<9;j++)box(tools,.31,.061,.071,102.17+j*.46,1.646,-17.136,aluminium)
 box(p,3.03,.032,.27,104,.013,-8,graphite)
 for(let i=0;i<38;i++)box(p,.032,.022,.237,102.53+i*.079,.026,-8,aluminium)
 for(let i=0;i<3;i++){
  const x=97.33+i*.8
  for(let j=0;j<=i+1;j++){
   const y=.123+j*.236
   cyl(p,.373,.373,.231,x,y,-10.24,rubber,24)
   cyl(p,.213,.213,.011,x,y+.116,-10.24,graphite,24)
  }
 }
 wall(98.13,-10.24,2.39,.77,.08,graphite)
}
