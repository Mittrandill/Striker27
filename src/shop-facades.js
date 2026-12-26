import {PI,group,box,beam,poster,label,canvasMat,finish,flat,batch} from './engine.js'
import {clad} from './house-fabric.js'
import {glassPane} from './surfaces.js'
import {floorHeight,levelAt,stores} from './retail.js'

const sides=[-1,1],milk='#fff1cc',slate='#1d313b',green='#104b3b'
const upper=s=>s.toLocaleUpperCase('tr-TR')

// Opaque frames cast real shadows. The reflective pane itself admits
// sunlight, so the displays can be read from the street and vice versa.
function slidingEntry(p,x,glass,frame,trim,mall){
 const doors=[],head=group(p)
 for(const s of sides){
  const door=group(p,0,0,10.129)
  door.userData.moving=true
  box(door,1.95,2.68,.033,0,1.388,0,glass).castShadow=false
  for(const u of sides)box(door,.042,2.79,.074,u*.982,1.395,0,frame)
  for(const y of [.069,2.733])box(door,1.96,.122,.083,0,y,0,frame)
  for(const y of [1.055,1.205])box(door,1.94,.032,.043,0,y,0,trim)
  for(let i=-3;i<=3;i++)box(door,.059,.059,.043,.238*i,1.13,0,milk).rotation.z=PI/4
  box(door,.049,.528,.115,-s*.797,1.029,0,frame)
  batch(door)
  doors.push(door)
 }
 box(head,8.33,.176,.248,0,2.862,10.119,frame)
 box(head,.212,.081,.088,0,2.862,10.264,'#10171c')
 box(head,4.11,.62,.118,0,3.149,10.006,frame)
 for(const s of sides){
  box(head,.124,2.94,.132,s*2.089,1.47,9.883,frame)
  box(head,.039,2.78,.067,s*2.089,1.404,10.016,trim)
 }
 box(head,4.1,.032,.229,0,.01,10.128,frame)
 batch(head)
 let open=0
 return (c,dt)=>{
  const dx=Math.abs(c.x-x),dz=Math.abs(c.z+74)
  const near=(!mall||levelAt(c)===0)&&dx<3.36&&dz<4.45
  // A restored save or a single long frame can put the player directly
  // on the sill. Never close a glass leaf onto that position.
  open=near?dz<.95?1:Math.min(1,open+dt*2.68):Math.max(0,open-dt*1.59)
  const offset=1.004+2.041*open*open*(3-2*open)
  doors[0].position.x=-offset
  doors[1].position.x=offset
 }
}

function symbol(mall){
 const sheet=canvasMat(1536,214,(g,w,h)=>{
  g.fillStyle=mall?slate:green
  g.fillRect(0,0,w,h)
  g.save();g.translate(147,107)
  g.lineWidth=13;g.lineCap='square';g.lineJoin='round'
  if(mall){
   g.strokeStyle='#e1ad67'
   for(const x of [-32,17]){
    g.beginPath();g.moveTo(x-47,50);g.lineTo(x+1,-49);g.lineTo(x+49,50);g.stroke()
   }
  }else{
   g.fillStyle='#f4cb65';g.strokeStyle=milk;g.lineWidth=6
   g.beginPath();g.moveTo(0,-49);g.lineTo(0,69);g.stroke()
   for(const s of sides)for(let i=0;i<3;i++){
    g.beginPath();g.ellipse(s*26,i*34-35,27,11,s*.632,0,2*PI);g.fill()
   }
  }
  g.restore()
  g.fillStyle=milk;g.textAlign='center';g.textBaseline='middle'
  g.font=mall?'600 128px Georgia':'900 113px Arial'
  g.fillText(mall?'Y A M A Ç':'BEREKET',621,h*.525,694)
  g.fillStyle='#f0c576';g.fillRect(1001,45,3,h-90)
  g.font=mall?'600 86px Arial':'700 54px Arial'
  g.fillText(mall?'A V M':'SÜPERMARKET',1257,h*.526,416)
 })
 return sheet
}

function marketShades(p,s,half,y,metal){
 const len=half-5.22,cx=s*(half-len*.5-.81)
 const colors=[finish('canvas','#f6deb0'),finish('canvas','#23684f')]
 const n=27
 for(let j=0;j<n;j++){
  const x=cx+len*((j+.5)/n-.5),fabric=colors[j%2]
  box(p,len/n,.044,1.147,x,y+3.1,10.731,fabric).rotation.x=.365
  box(p,len/n,.167,.039,x,y+2.827,11.255,fabric)
 }
 for(const i of [-1,0,1]){
  const x=cx+(len/2-.09)*i
  beam(p,[x,y+2.32,10.158],[x,y+2.869,11.222],.023,metal)
 }
 box(p,len,.035,.052,cx,y+2.85,11.22,metal)
}

function storefront(p,lamps,half,k,mall,m){
 const y=k*floorHeight,top=y+floorHeight
 const {glass,metal,trim,fascia,mass}=m
 for(const s of sides){
  const span=half-2,mid=s*(2+span/2)
  box(p,span,3.197,.039,mid,y+1.824,10,glass).castShadow=false
  clad(p,span,.306,.311,mid,y+.153,10,mass)
  for(const h of [.319,2.521,3.35])box(p,span,.062,.145,mid,y+h,10.01,metal)
  for(let j=0;j<=8;j++){
   const x=s*(2+j*span/8),size=j%2?.043:.091
   box(p,size,3.38,.128,x,y+1.69,10,metal)
   if(j%2===0&&j!==0){
    box(p,.126,3.47,.237,x,y+1.743,10.079,metal)
    box(p,.052,3.41,.025,x,y+1.74,10.205,trim)
   }
  }
  if(!mall)marketShades(p,s,half,y,metal)
  else{
   // The fins on the corner piers bridge the slab joints.
   for(let j=0;j<6;j++){
    const x=s*(half-.36-j*.268)
    box(p,.112,floorHeight-.054,.401,x,y+floorHeight*.5,10.389,trim).rotation.y=.32*s
   }
  }
  const name=mall?stores[k][+(s>0)].name:s<0?'Manav':'Şarküteri'
  const cx=mid+s*(mall?.37:.84)
  box(p,5.46,.662,.135,cx,y+3.971,10.452,metal)
  label(p,upper(name),5.28,.584,cx,y+3.976,10.528,mall?slate:green,milk)
 }
 if(k){
  box(p,4,3.42,.061,0,y+1.706,10,glass).castShadow=false
  for(const i of [-1,0,1])box(p,.069,3.45,.124,i,y+1.72,10,metal)
  for(const h of [.268,1.061,2.523])box(p,4,.067,.117,0,y+h,10,metal)
 }
 // A continuous spandrel masks the slab perimeter and supports each
 // shop sign. Parapet and metal drip moulding stand proud of the stone.
 clad(p,half*2+.29,1.08,.572,0,top-.623,10.063,fascia)
 for(const h of [top-.054,top-1.185])box(p,half*2+.41,.113,.708,0,h,10.065,metal)
 box(p,half*2+.43,.038,.067,0,top-1.136,10.425,trim)
 for(const s of sides)box(lamps,half-5.15,.031,.051,s*(half*.5+.417),top-1.259,10.339,flat('#ffdc93',2.92))
}

function perimeter(p,m,span,h,count,mall){
 const {metal,trim,fascia,mass,stucco}=m
 // Local +Z always points outwards. The continuous interior finish
 // sits behind an outer rain screen and a darker stone plinth.
 clad(p,span,h,.29,0,h/2,0,stucco)
 clad(p,span,.817,.059,0,.409,.181,mass)
 clad(p,span,h-.82,.047,0,h/2+.41,.179,fascia)
 const n=Math.round(span/3.78)
 for(let j=0;j<=n;j++){
  const u=span*(j/n-.5)
  box(p,.149,h,.183,u,h/2,.211,metal)
  box(p,.07,h,.03,u,h/2,.31,trim)
 }
 for(let k=0;k<count;k++){
  const y=k*floorHeight
  box(p,span,.391,.17,0,y+4.38,.239,metal)
  for(let j=0;j<n;j++){
   const x=span*((j+.5)/n-.5)
   box(p,span/n-.53,.804,.053,x,y+3.441,.217,metal)
   for(let i=0;i<6;i++)box(p,span/n-.682,.058,.066,x,y+3.152+i*.115,.269,mall?'#5f7377':'#427155')
  }
 }
 box(p,span+.26,.116,.507,0,h+.335,.119,metal)
 clad(p,span,.348,.206,0,h+.156,.098,fascia)
}

function canopy(p,lamps,m,mall){
 const {metal,trim,soffit}=m
 clad(p,8.676,.209,1.464,0,3.272,10.692,soffit)
 for(const z of [10.31,11.414])box(p,8.804,.249,.114,0,3.282,z,metal)
 for(const s of sides){
  box(p,.125,.249,1.411,s*4.321,3.282,10.716,metal)
  beam(p,[s*3.74,3.371,11.424],[s*3.74,4.349,10.407],.033,trim)
  box(lamps,3.61,.033,.029,s*2.065,3.151,11.061,flat('#ffe3b4',3.32))
 }
 box(p,8.818,.036,.06,0,3.197,11.481,trim)
 const bg=mall?slate:green
 label(p,mall?'ANA   GİRİŞ':'HOŞ GELDİNİZ',3.46,.331,0,3.299,11.524,bg,milk)
}

export function shopShell(w,parent,x,width,count){
 const p=group(parent,x,0,-84),mall=count===3,h=count*floorHeight,half=width*.5
 const lamps=group(p)
 const m={
  stucco:finish('limewash','#f1ebdb'),mass:finish('masonry',mall?'#b8a796':'#bca486'),
  fascia:mall?finish('lining','#b8b5a8'):finish('brick','#dd9c6c'),
  metal:finish('enamel',mall?slate:green),trim:finish('bronze',mall?'#d29a57':'#c59a4f'),
  soffit:finish('walnut','#dba877'),
  glass:glassPane({color:mall?'#86a8b2':'#a7beb0',opacity:.34,transparent:true,depthWrite:false,roughness:.108,metalness:.57,envMapIntensity:1.79})
 }
 for(const s of sides){
  const side=group(p,s*half,0,0)
  side.rotation.y=s*PI/2
  perimeter(side,m,20,h,count,mall)
  w.wall(x+s*half,-84,.29,20)
  w.wall(x+s*(width/4+1),-74,half-2,.26)
  clad(p,1.212,h+.426,.501,s*(half-.456),(h+.426)*.5,10,m.mass)
  if(mall)for(let i=0;i<3;i++)
   box(p,.115,h+.438,.337,s*(3.05+i*.293),(h+.438)*.5,10.618,m.trim)
 }
 const rear=group(p,0,0,-10)
 rear.rotation.y=PI
 perimeter(rear,m,width,h,count,mall)
 w.wall(x,-94,width,.28)
 const ceiling=finish('limewash',mall?'#f3e8d7':'#dbe1d7')
 for(let k=0;k<count;k++){
  const y=(k+1)*floorHeight
  clad(p,width+.27,.21,20.16,0,y-.115,0,ceiling)
  for(let j=-4;j<=4;j++)box(p,.045,.039,19.89,j*3,y-.231,0,m.metal)
  for(let j=-3;j<=3;j++)box(p,width-.26,.022,.039,0,y-.24,j*3,m.metal)
  storefront(p,lamps,half,k,mall,m)
 }
 clad(p,width+.3,.369,.479,0,h+.169,10,m.fascia)
 box(p,width+.483,.092,.587,0,h+.371,10,m.metal)
 canopy(p,lamps,m,mall)
 const signY=mall?8.447:4.452
 for(const s of sides)for(const u of [1.5,5.4])box(p,.122,.688,.617,u*s,signY-.194,10.555,m.metal)
 box(p,12.85,1.923,.177,0,signY,10.912,m.metal)
 for(const s of sides)box(p,12.923,.049,.211,0,signY+s*.946,10.936,m.trim)
 poster(p,12.674,1.766,0,signY,11.014,symbol(mall))
 batch(p,true)
 const move=slidingEntry(p,x,m.glass,m.metal,m.trim,mall)
 p.userData.update=(c,dt=1/60,lightness=1)=>{
  move(c,dt)
  lamps.visible=lightness<.55
 }
 return p
}
