import {T,scene,cam,group,box,ell,cyl,beam,blob,flat,mat,label,poster,floor,tex,glow,batch,human,light,V,PI,ease,arc,hypot,min,max,sin,cos,abs,random} from './engine.js'
import {catalog,colors,clamp,contacts} from './data.js'
import {bounds} from './career.js'
import {plant,furniture} from './props.js'
import {Court} from './court.js'
import {Harbour} from './harbour.js'
export const sites=[['home','Daire',-28],['gym','Spor salonu',-14],['cafe','Kıyı Kafe',0],['store','Mobilya',14],['stadium','Stadyum',28]]
export const visits=[[-4,20,.4],[4.15,23,PI],[25,2,.37],[29.9,-3.8,0],[3,-2.55,-1.6],[-16.2,-3.5,0]]
export const plans=[
 {name:'Sahil bankı',x:4,z:21,spots:['bench']},
 {name:'Kıyı Kafe · Kasa',x:.38,z:-4.04,spots:['cafe']},
 null,
 {name:'Pulse · Kardiyo',x:-10.42,z:-1.52,spots:['lift','bike']}
]
const black='#19232a',wood='#905737',cream='#f4e5d1',glass=()=>new T.MeshStandardMaterial({color:'#618fa0',transparent:true,opacity:.19,roughness:.22,depthWrite:false})
function tree(p,x,z,size){
 const q=group(p,x,0,z);q.scale.setScalar(size)
 cyl(q,.119,.21,3.6,0,1.8,0,'#624736')
 for(let j=0;j<12;j++){
  const dx=cos(j*2.4)*1.12,dz=sin(j*2.4)*1.18,y=3.16+random(j)*1.76
  beam(q,[0,1.9,0],[dx,y,dz],.056,'#503d2e',6)
  const leaf=['#365733','#526830','#71843b','#364e2d'][j%4]
  for(let i=0;i<6;i++)ell(q,.63+random(j+i)*.38,.78,.88,dx+.56*cos(i),y+sin(j+i)*.6,dz+.59*sin(i),leaf,5)
 }
 batch(q);blob(q,0,.046,0,4.8,4.8)
}
function car(p,i){
 const a=group(p)
 const paint=['#e6e3d9','#253041','#d69a20','#873730','#455a5b'][i%5]
 box(a,4.26,.72,1.84,0,.71,0,paint,.19)
 box(a,2.56,.708,1.68,-.147,1.18,0,'#202f3b',.27)
 box(a,2.02,.115,1.51,-.181,1.49,0,paint,.065)
 for(const side of [-1,1]){
  box(a,.097,.48,1.678,0,1.25,0,black)
  box(a,.06,.16,.45,2.117,.8,side*.56,flat('#fff8da'))
  box(a,.06,.165,.48,-2.118,.83,side*.59,flat('#de3b27'))
  for(const x of [-1.32,1.31]){
   cyl(a,.365,.365,.233,x,.385,.84*side,'#151417',20).rotation.x=PI/2
   cyl(a,.233,.233,.25,x,.385,.847*side,'#898886',16).rotation.x=PI/2
  }
 }
 box(a,.04,.197,.6,2.14,.57,0,black);blob(a,0,.017,0,6.8,3,.9);batch(a)
 return a
}
export class World{
 constructor(c,editing=false){
  this.c=c;this.editing=editing;this.home=c.place==='home';this.static=group();c.positions??={}
  this.walls=[];this.hot=[];this.walkers=[];this.cars=[];this.items=[];this.yaw=c.yaw||0;this.pitch=.142
  this.door=[];this.sun=light(this.home);this.panorama=tex('city',1,1,true)
  this.sky=new T.Color(0xb3d4e0);scene.background=this.sky
  scene.fog=new T.FogExp2(0xc8d7dd,this.home?.004:.0088)
  if(this.home)this.apartment()
  else this.block()
  batch(this.static)
  this.player=human(scene,{street:true,skin:c.skin,hair:c.hair,shirt:'#16263d',trim:'#bcfb3d',name:c.name.split(' ').at(-1).toLocaleUpperCase('tr-TR'),num:c.num})
  this.player.root.rotation.y=PI-this.yaw
  this.cup=group(this.player.hand,0,-.303,.096)
  cyl(this.cup,.044,.034,.136,0,0,0,'#f1dfbe');cyl(this.cup,.046,.046,.012,0,.063,0,'#493724')
  this.cup.visible=false
  this.meal=group(this.player.hand,0,-.295,.059)
  for(let i=0;i<3;i++)ell(this.meal,.071,.024,.061,0,.038*i,0,i===1?'#694124':'#d69c5b')
  this.meal.visible=false;this.jump=0
  this.bar=group(this.player.body,0,.35,-.038)
  cyl(this.bar,.022,.022,1.27,0,0,0,'#bfc4c7').rotation.z=PI/2
  for(const s of [-1,1])for(let j=0;j<2;j++)cyl(this.bar,.16,.16,.042,s*(.51+j*.055),0,0,black,20).rotation.z=PI/2
  batch(this.bar);this.bar.visible=false
  this.clock=0;this.ready=false
  if(c.outing&&!this.home)this.follow(c.outing.i)
  this.update(.001,{},0)
 }
 wall(x,z,w,d,tall=true){
  this.walls.push([x,z,w/2,d/2,tall])
 }
 hotSpot(x,z,id,name,r=1.6){this.hot.push({x,z,id,name,r})}
 npc(x,z,i,angle=0,interact=true){
  const q=human(scene,{shirt:['#1f5062','#974937','#161a23','#242934','#cbbe9a','#573641'][i%6],hair:[0,3,2,1,0,2][i%6],skin:[1,0,3,1,0,1][i%6],street:true,longHair:i===1||i===4,trim:i===4?'#946e53':'#c2c5cf'})
  q.root.position.set(x,0,z);q.root.rotation.y=angle
  const o={q,x,z,i,friend:interact}
  if(interact){
   this.hotSpot(x,z,'friend:'+i,contacts[i][0]+' ile konuş',1.85);this.wall(x,z,.38,.38,false)
   o.spot=this.hot.at(-1);o.wall=this.walls.at(-1)
  }
  this.walkers.push(o);return q
 }
 follow(i){
  const o=this.walkers.find(v=>v.friend&&v.i===i)
  if(!o)return
  this.companion=o
  this.walls=this.walls.filter(w=>w!==o.wall)
  o.spot.r=-1
  this.trail=this.c.outing.trail??=[{x:this.c.x,z:this.c.z}]
 }
 goodbye(){
  const o=this.companion
  if(o){
   o.spot.r=1.85;o.spot.x=o.wall[0]=o.x;o.spot.z=o.wall[1]=o.z
   // After a walk the friend may stop in a doorway. Leave a clear passage.
   this.companion=null
  }
  this.c.outing=null
 }
 walkTogether(dt){
  const c=this.c,o=this.companion,t=this.trail
  const tail=t.at(-1)
  if(!tail||hypot(c.x-tail.x,c.z-tail.z)>.32)t.push({x:c.x,z:c.z})
  let left=dt*(t.length>9?6.1:3.45),speed=0
  while(t.length&&left>0){
   const p=t[0],dx=p.x-o.x,dz=p.z-o.z,d=hypot(dx,dz)
   if(t.length<6&&hypot(o.x-c.x,o.z-c.z)<1.21)break
   if(d<.01){t.shift();continue}
   const step=min(d,left)
   o.x+=dx*step/d;o.z+=dz*step/d;left-=step;speed+=step/dt
   if(step>=d)t.shift()
  }
  const a=t[0]||c
  o.q.root.rotation.y+=arc(o.q.root.rotation.y,Math.atan2(a.x-o.x,a.z-o.z))*min(1,dt*10)
  o.q.root.position.set(o.x,0,o.z)
  c.positions[o.i]=[o.x,o.z,o.q.root.rotation.y]
  return speed
 }
 destination(s){
  const plan=plans[this.c.outing?.k]
  return !!(plan&&this.companion&&plan.spots.includes(s?.id))
 }
 apartment(){
  const c=this.c,p=this.static
  this.title='Evim'
  floor(p,14,10,0,0,0,tex('oak',3,2,false,[0xfbf1da,0x876d60,0xcdd7db][c.floor]))
  const paint=colors[c.wall]
  for(const s of [-1,1]){
   box(p,.14,3.6,10,s*7,1.8,0,paint)
   box(p,.19,.14,10,s*6.99,.078,0,wood)
  }
  if(!this.editing){
   box(p,14,3.6,.13,0,1.8,5,paint)
   box(p,14,.15,10,0,3.6,0,cream)
   box(p,1.51,2.53,.21,0,1.26,4.91,wood)
   box(p,.051,.39,.051,-.53,1.12,4.756,black)
   poster(p,51,16,0,1.1,-12,tex('city',1,1,true))
   label(p,'27',.53,.33,0,1.85,4.79,null,cream,PI)
   for(const side of [-1,1])poster(p,2.92,1.74,6.92*side,1.8,.15,tex(side===1?'court':'city'),-side*PI/2)
   if(c.story===5){
    box(p,2.33,1.55,.085,-5.26,1.99,-4.92,wood)
    box(p,2.2,1.43,.09,-5.26,1.99,-4.91,cream)
    poster(p,2.04,1.19,-5.26,2.04,-4.857,tex('court',1,1,true))
    label(p,'YAMUK KALE    /    '+(c.storySponsor?'27':'BEBEK'),1.1,.12,-5.26,1.36,-4.85,null,black)
   }
  }
  for(let i=-7;i<=7;i+=1.4)box(p,.055,3.6,.075,i,1.8,-5,black)
  box(p,14,.22,.12,0,.11,-5,black);box(p,14,.07,.09,0,2.74,-5,black)
  for(const x of [-5.51,5.15])box(p,3.6,3.5,.15,x,1.73,-5.024,paint)
  this.hotSpot(0,4.5,'exit','Sokağa çık',2)
  for(const [i,row] of c.home.entries()){
   const [id,x,z,rot]=row,[,w,d,,action]=catalog[id]
   const obj=furniture(scene,row,c)
   this.items.push(obj)
   if(id!=='carpet')this.wall(...bounds(row),['kitchen','fridge','case','book'].includes(id))
   if(action)this.hotSpot(x,z,'item:'+i,catalog[id][0],Math.max(w,d)/2+1.36)
  }
  if(c.guest>=0)this.npc(1.52,2.7,c.guest,-1.86)
  this.indoor=new T.PointLight(0xffd9a8,c.lamps?23:2,12);this.indoor.position.set(0,3.22,.4);scene.add(this.indoor)
 }
 block(){
  const p=this.static
  floor(p,151,48,0,-.028,5,tex('pave',33,10))
  floor(p,151,7.47,0,-.015,10.2,tex('street',35,2))
  for(let j=-18;j<=18;j++)box(p,2,.01,.097,j*4,-.006,10.2,cream)
  for(let x=-1.6;x<1.7;x+=.58)box(p,.32,.012,7,x,-.003,10.2,cream)
  for(const z of [6.52,13.89])box(p,149,.09,.2,0,.02,z,'#acacaa')
  // Layered water, skyline, and the far bank.
  this.harbour=new Harbour()
  // Wrap the far bank continuously around the waterfront.
  const bank=new T.CylinderGeometry(107,107,82,112,1,true)
  const uv=bank.attributes.uv
  for(let j=0;j<uv.count;j++){
   const t=uv.getX(j)*4+.5
   uv.setX(j,1-abs(1-t%2))
  }
  const horizon=new T.Mesh(bank,this.panorama)
  horizon.position.set(0,5.1,9);p.add(horizon)
  for(let x=-65;x<=65;x+=2.5){
   cyl(p,.047,.06,1.1,x,.53,25.85,black)
   for(const y of [.39,.7,1.05])box(p,2.51,.038,.044,x+1.25,y,25.85,black)
  }
  this.court=new Court(this)
  for(let i=-7;i<=7;i++){
   const x=i*9+4
   if(x>=-54&&x<=-31)continue
   if(i%2===0){
    for(const z of [5.55,16]){
     cyl(p,.049,.09,4.83,x,2.4,z,black)
     cyl(p,.43,.37,.12,x,4.797,z,black)
     cyl(p,.35,.31,.046,x,4.71,z,flat('#fff0ce'))
     glow(p,x,4.68,z,2.27,1.32,'#ffbc6f',.3)
    }
   }
   if(abs(x)>2){
    tree(p,x,18.02,.85+random(i)*.39);this.wall(x,18,.56,.56)
    floor(p,5.5,3.55,x,.001,18,tex('turf',2,1))
    for(const s of [-1,1])box(p,5.6,.13,.14,x,.045,18+1.82*s,cream)
    for(let k=0;k<5;k++)ell(p,.67,.39,.68,x-2+k,.255,18.9,'#5f783d',8)
    for(const s of [-1,1])box(p,.09,.77,.46,x+s*.76,.38,21,black)
    for(let j=0;j<5;j++)box(p,2,.072,.1,x,.52,20.84+j*.116,wood)
    for(let j=0;j<4;j++)box(p,2,.094,.068,x,.67+j*.118,20.78,wood)
    this.wall(x,21,2,.54,false);this.hotSpot(x,21,'bench','Bankta dinlen')
   }
  }
  for(let i=0;i<6;i++){
   const q=car(scene,i),dir=i%2?1:-1
   q.position.set(21*i-60,0,dir>0?8.26:12.11);q.rotation.y=dir>0?0:PI
   this.cars.push({q,dir})
  }
  for(let i=-4;i<=4;i++)this.shop(i)
  visits.forEach((v,i)=>{
    const [x,z,a]=this.c.positions[i]||v
    this.npc(x,z,i,a)
    if(this.c.positions[i])this.walls.pop()
  })
  this.npc(.96,-5.82,3,-.22,false)
  for(let i=0;i<8;i++){
    this.npc(i*13-48,i%2?15.12:4.61,i%6,0,false)
    this.walkers.at(-1).dir=i%3?1:-1
  }
 }
 shop(i){
  const p=this.static,x=i*14
  const id=sites[i+2]?.[0]
  const accent=['#243d41','#232728','#173c37','#644933','#122642'][i+2]||'#434442'
  const name=['RIVA    •    27','P U L S E    /    G Y M','K I Y I    K A H V E','F O R M    E V','B O Ğ A Z    A R E N A'][i+2]||'B O Ğ A Z    P A S A J I'
  const high=i%2?10.3:9.75
  box(p,14,high,9,x,4+high/2,-4.55,cream)
  poster(p,13.99,high,x,4+high/2,.01,tex(i%2?'brick':'facade'))
  for(const y of [4,high+4])box(p,14,.22,.47,x,y,.015,cream)
  box(p,14,4,.19,x,2,-7.5,accent)
  box(p,14,.14,7.5,x,3.94,-3.75,cream)
  floor(p,14,7.39,x,.008,-3.7,tex(id==='gym'?'street':'oak',4,2))
  box(p,13.96,.91,.48,x,3.45,.02,accent)
  label(p,name,9.05,.77,x,3.46,.27,null,id==='gym'?'#c5ff4f':'#fff6da')
  for(const s of [-1,1]){
   box(p,.23,4,7.55,x+s*6.9,2,-3.7,accent)
   box(p,5.9,.37,.22,x+s*4,.18,0,accent)
   box(p,5.9,2.77,.086,x+s*4,1.66,0,glass()).castShadow=false
   for(const j of [1.11,3.01,4.95,6.86])box(p,.114,3.11,.24,x+s*j,1.55,0,accent)
   this.wall(x+s*4,0,5.92,.22)
   this.wall(x+s*6.9,-3.62,.25,7.62)
   for(let j=0;j<2;j++){
    const k=x+s*(1.65+j*3.15)
    cyl(p,.018,.018,.82,k,3.54,-3,black)
    cyl(p,.084,.32,.27,k,3.05,-3,black)
    cyl(p,.274,.292,.04,k,2.923,-3,flat('#fff0bd'))
    glow(p,k,2.87,-3,1.48,1.1,'#ffbb69')
   }
   if(id)plant(p,x+s*1.7,.69,1.04)
  }
  this.wall(x,-7.5,14,.3)
  if(id==='cafe'){this.shopLight=new T.PointLight(0xffd8a9,16,8);scene.add(this.shopLight)}
  if(!id||id==='home'){
   box(p,13.75,3,.26,x,1.5,-.36,wood);this.wall(x,-.28,13.82,.5)
   for(const s of [-1,1])box(p,.92,2.89,.135,x+.47*s,1.44,-.12,'#374041')
   if(id)this.hotSpot(x,.4,'enter','Dairene gir',1.91)
   return
  }
  if(id==='cafe'){
   poster(p,13.6,3.91,0,1.96,-7.384,tex('bar',1,1,true))
   box(p,7,1.04,.82,0,.52,-4.97,'#64402f')
   for(let j=0;j<70;j++)box(p,.046,1,.07,-3.42+j*.099,.52,-4.54,'#986542')
   box(p,7.19,.085,.91,0,1.078,-4.97,cream)
   box(p,.51,.42,.225,-.79,1.33,-4.9,black)
   for(let j=0;j<9;j++)cyl(p,.051,.04,.132,1.08+j*.135,1.19,-4.81,cream)
   this.wall(0,-4.93,7.16,.94,false)
   this.hotSpot(.38,-4.04,'cafe','Sipariş ver',1.66)
   for(const s of [-1,1])for(const z of [2.1,-2.19,-5.31]){
    const xx=s*5
    this.wall(xx,z,1.77,1.03,false)
    cyl(p,.6,.6,.074,xx,.79,z,wood,24);cyl(p,.055,.11,.79,xx,.39,z,black)
    for(const j of [-1,1]){
     box(p,.44,.1,.47,xx+j*.81,.455,z,'#b57749')
     box(p,.068,.56,.48,xx+j*1.01,.731,z,wood)
     cyl(p,.054,.103,.45,xx+j*.81,.22,z,black)
    }
    if(z>0){
     cyl(p,.029,.029,2.68,xx,1.34,z,cream)
     cyl(p,.093,1.51,.41,xx,2.58,z,'#b56c44')
    }
   }
  }else if(id==='gym'){
   poster(p,13.5,3.81,x,2,-7.38,tex('gym',1,1,true))
   for(const s of [-1,1])for(let j=0;j<3;j++){
    const row=[s>0?'bike':'weights',x+s*3.58,-1.52-j*2.32,0,3]
    furniture(scene,row,this.c);this.wall(...bounds(row),false)
    this.hotSpot(row[1],row[2],s>0?'bike':'lift',s>0?'Kardiyo yap':'Ağırlık çalış',1.97)
   }
  }else if(id==='store'){
   for(const row of [['sofa',x-3,-2.62,1,2],['bed',x+3,-4,0,3],['book',x,-7,0,2],['tv',x-4,-6,0,1],['light',x+4,-1,0,2]]){
    furniture(scene,row,this.c);this.wall(...bounds(row),false)
   }
   this.hotSpot(x,-2.9,'store','Mobilyaları incele',3.28)
  }else{
   label(p,'S T R I K E R    27',8,1.1,x,2.32,-7.37,null,'#baff51')
   for(const k of [-4,-2,0,2,4]){
    box(p,.56,1,.74,x+k,.5,-5.48,black)
    box(p,.59,.06,.79,x+k,1.03,-5.48,flat('#c0fa3d'))
   }
   this.wall(x,-5.48,9,.87,false);this.hotSpot(x,-4.27,'stadium','Oyuncu girişini kullan',2.18)
  }
 }
 location(){
  const c=this.c
  if(this.home)return 'Evim'
  if(c.z<0)return sites.find(s=>abs(s[2]-c.x)<7)?.[1]||'Pasaj'
  if(c.z>15&&c.x>=-51&&c.x<=-33)return 'Sahil sahası'
  return c.z>=14?'Sahil yolu':'Bebek Caddesi'
 }
 spot(){
  const c=this.c
  let best=null,score=1e3
  for(const s of this.hot){
   if(!this.home&&((s.z<0)!==(c.z<0)))continue
   const d=hypot(s.x-c.x,s.z-c.z)
   if(d>s.r)continue
   const k=d+.51*(cos(this.yaw)*(s.z-c.z)-sin(this.yaw)*(s.x-c.x))/(d+.01)
   if(this.destination(s))return s
   if(k<score){score=k;best=s}
  }
  return best
 }
 can(x,z){
  if(this.home?(abs(x)>6.68||abs(z)>4.64):(abs(x)>54||z< -7.12||z>25.53))return false
  return !this.walls.some(([a,b,w,d])=>abs(a-x)<w+.209&&abs(b-z)<d+.209)
 }
 update(dt,keys,clock){
  const c=this.c,avatar=this.player,root=avatar.root
  const hour=c.date/60%24,lightness=clamp(sin((hour-6)*PI/14)*1.68,0,1)
  this.sun.sun.intensity=lightness*(this.home?2.05:2.37)
  this.sun.hemi.intensity=(this.home?.65:.91)+lightness*.85
  const warm=1-lightness
  this.sun.sun.color.setRGB(1,.83-.46*warm,.61-.46*warm)
  this.sun.hemi.color.setRGB(.45+.49*lightness,.62+.31*lightness,1)
  this.panorama.color.setRGB(.14+.86*lightness,.21+.79*lightness,.41+.59*lightness)
  this.sun.offset.x=(this.home?13:29)*cos((hour-7)*PI/13)
  this.sun.offset.y=this.home?12:11+26*lightness
  scene.background.setRGB(.034+.47*lightness,.075+.61*lightness,.14+.71*lightness)
  scene.fog.color.copy(scene.background)
  if(this.editing){
   cam.position.set(0,16.8,3.6);cam.lookAt(0,0,0)
   const landscape=cam.aspect>1
   const panel=landscape?min(318,innerWidth*.29):0
   const usable=(innerWidth-panel)/innerHeight
   cam.fov=2*Math.atan(max(6.75,8.6/usable)/17)*180/PI
   cam.setViewOffset(innerWidth,innerHeight,panel/2,landscape?0:innerHeight*.17,innerWidth,innerHeight)
   cam.updateProjectionMatrix()
  }
  const turn=+!!keys.ArrowRight-+!!keys.ArrowLeft
  this.yaw+=turn*dt*2.3
  const sx=+!!keys.KeyD-+!!keys.KeyA,sz=+!!(keys.KeyW||keys.ArrowUp)-+!!(keys.KeyS||keys.ArrowDown)
  const dist=hypot(sx,sz),speed=dist?((keys.ShiftLeft||keys.ShiftRight)&&c.energy>8?5.16:2.31):0
  if(dist&&!this.editing&&this.pose!=='sit'){
   const heading=this.yaw+Math.atan2(sx,sz),u=c.x+sin(heading)*speed*dt,v=c.z-cos(heading)*speed*dt
   if(this.can(u,c.z))c.x=u
   if(this.can(c.x,v))c.z=v
   root.rotation.y+=arc(root.rotation.y,PI-heading)*min(1,dt*13)
   if(speed>3)c.energy=max(0,c.energy-dt*.26)
  }
  if(!this.can(c.x,c.z)&&!this.editing&&this.pose!=='sit'){
   for(let r=.25;r<14;r+=.25){
    let ok=false
    for(let j=0;j<16;j++){
     const x=c.x+cos(j*PI/8)*r,z=c.z+sin(j*PI/8)*r
     if(this.can(x,z)){c.x=x;c.z=z;ok=true;break}
    }
    if(ok)break
   }
  }
  c.yaw=this.yaw
  this.jump=Math.max(0,this.jump-dt)
  const up=sin(this.jump*PI/.63)*.61
  root.position.set(c.x,.025+up,c.z)
  avatar.shade.position.y=.018-up
  avatar.animate(dt,speed,0,this.jump?'jump':this.pose,clock)
  this.bar.visible=this.pose==='lift'
  const drink=[0,4,7,8].includes(c.hand)
  this.cup.visible=this.pose==='drink'||(c.hand!=null&&drink&&!this.pose)
  this.meal.visible=this.pose==='eat'||(c.hand!=null&&!drink&&!this.pose)
  for(const o of this.walkers){
   if(o.dir){
    o.x+=o.dir*dt*1.14
    if(abs(o.x)>54)o.dir*=-1
    o.q.root.position.x=o.x;o.q.root.rotation.y=o.dir*PI/2
   }
   const far=abs(o.x-c.x)>38
   o.q.root.visible=!far
   if(!far||this.companion===o)o.q.animate(dt,this.companion===o?this.walkTogether(dt):o.dir?1.2:0,0,'',clock+o.i)
  }
  for(const o of this.cars){
   const stop=abs(o.q.position.z-c.z)<1.39&&(c.x-o.q.position.x)*o.dir<5&&(c.x-o.q.position.x)*o.dir>0
   if(!stop)o.q.position.x+=o.dir*dt*6.9
   if(abs(o.q.position.x)>69)o.q.position.x=-o.dir*69
  }
  if(this.harbour)this.harbour.update(clock,lightness)
  if(this.court)this.court.root.visible=c.x<8
  if(this.shopLight)this.shopLight.position.set(Math.round(c.x/14)*14,3,-3.7)
  this.sun.sun.target.position.copy(root.position);this.sun.sun.position.copy(root.position).add(this.sun.offset)
  if(this.editing)return
  if(this.station){
   const {x,z,angle}=this.station
   const ride=this.pose==='pedal'
   if(ride){
    root.position.set(x+.19*sin(angle),.034,z+.19*cos(angle))
    root.rotation.y=PI+angle
   }else root.rotation.y=PI+angle
   root.visible=true
   const px=root.position.x,pz=root.position.z
   // Frame the rider from the aisle and keep space for the timing indicator.
   const side=px>0||px< -14?1:-1
   let d=3.3
   const dx=side*.94*cos(angle)-.3*sin(angle),dz=-side*.94*sin(angle)-.3*cos(angle)
   for(let r=.7;r<d;r+=.15){
    const a=px+r*dx,b=pz+r*dz
    if(this.home?(abs(a)>6.86||abs(b)>4.84):(a> -7.3||a< -20.6||b< -7.21||b>-.15)){d=r;break}
   }
   cam.position.set(px+dx*d,1.83,pz+dz*d)
   cam.lookAt(px-dz*.48,1,pz+dx*.48)
   return
  }
  const at=V(c.x,1.37+up*.32,c.z)
  const dx=-sin(this.yaw),dz=cos(this.yaw)
  let range=this.home||c.z<0?2.76:3.66
  for(let r=.37;r<range;r+=.09){
   const x=c.x+dx*r,z=c.z+dz*r
   if((this.home&&(abs(x)>6.87||abs(z)>4.87))||this.walls.some(([a,b,w,d,tall])=>tall&&abs(x-a)<w+.13&&abs(z-b)<d+.13)){range=r-.09;break}
  }
  if(this.pov)range=.09
  this.distance=this.ready?min(range,ease(this.distance,range,7,dt)):range
  this.ready=true;root.visible=this.distance>1.31
  if(!root.visible)at.y=1.595+up
  cam.position.set(c.x+this.distance*dx,at.y+this.distance*Math.tan(this.pitch),c.z+this.distance*dz)
  cam.lookAt(at)
 }
}
