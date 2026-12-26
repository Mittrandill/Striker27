import {T,PI,mat,group,mesh,glow,box,cyl,beam,batch,ell,label,finish,scene,cam,canvasMat,tau,sin,cos,random} from './engine.js'
import {studio,wheelStop,kilnLeft,glazes} from './throwing.js'
import {glass,crafts} from './blue-hour.js'
import {cord} from './cedar.js'
import {lantern} from './lantern.js'

const {x,z}=studio
export const centre={x:x+1.47,y:.782,z:z-1.547}
export const oven={x:x+1.253,y:1.241,z:z-3.781}
export const tray={x:oven.x,y:oven.y,z:oven.z+.889}
const steel=()=>mat('#3a4f52',.341,.46)
const bronze=()=>mat('#b78442',.41,.53)

function lathe(p){
 const stand=group(p,centre.x,0,centre.z)
 const white=finish('enamel','#e2daba'),wood=finish('walnut','#bb875b')
 const metal=steel(),gold=bronze()
 cyl(stand,.298,.327,.08,0,.087,0,metal,28)
 cyl(stand,.184,.239,.512,0,.368,0,white,32)
 for(const h of [.158,.564])cyl(stand,.247,.247,.033,0,h,0,metal,32)
 cyl(stand,.39,.25,.071,0,.604,0,metal,40)
 cyl(stand,.391,.387,.069,0,.668,0,white,44)
 cyl(stand,.384,.384,.017,0,.706,0,mat('#915139',.487),42)
 for(const h of [.685,.713])mesh(stand,new T.TorusGeometry(.382,.013,8,52),white,0,h,0).rotation.x=PI/2
 for(let j=0;j<53;j++){
  const a=j*.792,r=.291+.071*random(j+37)
  ell(stand,.002+.014*random(j),.003,.013,r*sin(a),.715,r*cos(a),j%3?'#b37048':'#753b2a',6)
 }
 const pedal=group(stand,-.407,.101,.191)
 pedal.rotation.z=-.18
 box(pedal,.268,.037,.113,0,0,0,metal,.029)
 for(let i=-4;i<=4;i++)box(pedal,.01,.01,.108,i*.021,.019,0,gold)
 cord(stand,[[.08,.171,.217],[.049,.063,.291],[-.442,.067,.27],[-.451,.068,.205]],.009,metal,24)
 const stool=group(stand,-.553,.423,0)
 cyl(stool,.221,.202,.071,0,-.018,0,wood,28)
 for(let j=0;j<4;j++){
  const t=(j+.5)*PI*.5,s=sin(t),c=cos(t)
  beam(stool,[s*.147,-.036,c*.147],[s*.182,-.417,c*.182],.021,metal)
 }
 batch(stool)
 batch(pedal)
 batch(stand)
 const wheel=group(stand,0,centre.y,0)
 const bat=canvasMat(512,512,(g,a,b)=>{
  g.fillStyle='#d6b594';g.fillRect(0,0,a,b)
  g.translate(256,256)
  for(let j=0;j<310;j++){
   const start=random(j+11)*tau
   g.beginPath();g.arc(0,0,random(j)*242,start,start+1.029+random(j+82)*5.127)
   g.lineWidth=.51+random(j+41)*4;g.strokeStyle=j%5?'#80483336':'#fffbd240';g.stroke()
  }
  for(const d of [82,138,181,216,251]){
   g.beginPath();g.arc(0,0,d,0,tau);g.lineWidth=2;g.strokeStyle='#63391985';g.stroke()
  }
  for(let j=0;j<500;j++){
   const k=random(j+4)*5+.821
   g.fillStyle=j%3?'#fff2d333':'#94482263'
   g.fillRect(random(j+51)*503-249,random(j+335)*507-251,k,k)
  }
 },false)
 bat.roughness=.46
 cyl(wheel,.29,.271,.079,0,-.042,0,metal,50)
 cyl(wheel,.282,.282,.01,0,-.005,0,bat,64)
 return {wheel,stool,pedal}
}

function tools(p){
 const shelf=group(p,x+2.051,0,z-1.571)
 const wood=finish('timber','#b3784b'),oak=finish('walnut','#925c37'),brass=bronze()
 for(const t of [-.706,.706]){
  box(shelf,.114,1.974,.074,.068,1.358,t,oak)
  for(const y of [1.08,1.542,2.003])beam(shelf,[.043,y-.235,t],[-.232,y,t],.017,brass)
 }
 for(const y of [1.08,1.542,2.003]){
  box(shelf,.435,.048,1.748,-.041,y,0,wood)
  for(let i=0;i<5;i++){
   const z=(i-2)*.316
   const clay=mat(glazes[i].hex,.358)
   if(y<1.5){
    cyl(shelf,.119,.059,.089,-.09,y+.069,z,clay,21)
    cyl(shelf,.114,.114,.016,-.09,y+.115,z,brass,21)
    for(let j=0;j<11;j++){
     const a=j*2.717
     const ink=glass[(i+j%2)%3].hex
     ell(shelf,.017,.016,.031,-.09+.07*sin(a),y+.125+.023*random(i+j),z+.067*cos(a),mat(ink,.246),7).rotation.z=a
    }
   }else if(y>1.6&&i%2){
    cyl(shelf,.081,.064,.171,-.062,y+.108,z,clay,22)
    for(let k=-2;k<=2;k++){
     const dx=.024*sin(i+k),tip=-.063+dx
     beam(shelf,[-.071,y+.063,z+k*.009],[tip,y+.303,z+.033*k],.007,wood)
     ell(shelf,.012,.033,.014,tip,y+.321,z+.037*k,'#bb7645',7)
    }
   }else{
    cyl(shelf,.09,.089,.187,-.059,y+.117,z,clay,18)
    cyl(shelf,.083,.087,.028,-.059,y+.221,z,oak,18)
    cyl(shelf,.022,.024,.022,-.059,y+.246,z,brass,12)
    cyl(shelf,.091,.091,.037,-.059,y+.114,z,mat(glazes[i].detail,.527),18)
   }
  }
 }
 label(shelf,'TOPRAK    •    SERAMİK',1.187,.154,-.276,1.863,.017,'#205155','#ffe7aa',-PI/2)
 const board=group(shelf,-.279,.995,-.579)
 box(board,.304,.041,.421,0,0,0,oak)
 cyl(board,.102,.086,.162,-.025,.098,0,'#f1d8ad',20)
 for(let j=-3;j<=3;j++){
  beam(board,[.011,.04,.014*j],[-.083,.32+random(j)*.12,.035*j],.008,'#986340')
 }
 batch(board)
 batch(shelf)
 return board
}

// Each pair of sliding rails overlaps its neighbour even at full travel.
// Both the refractory tile and the pot ride on the innermost pair.
function sled(p){
 const brass=bronze(),iron=steel()
 const rail=mat('#b6b0a2',.334,.46)
 const track=group(p,0,oven.y,0)
 const runners=[]
 for(let j=0;j<=3;j++){
  const row=group(track)
  runners.push(row)
  for(const side of [-1,1]){
   const dx=side*(.292-.031*j)
   box(row,.029,.055,.51,dx,-.069,.043,j%2?rail:iron,.004)
   for(const z of [-.12,.18]){
    cyl(row,.018,.018,.037,dx,-.067,z,brass,12).rotation.z=PI/2
    cyl(row,.007,.007,.04,dx,-.067,z,iron,8).rotation.z=PI/2
   }
   box(row,.025,.046,.015,dx,-.068,.294,brass,.003)
  }
  batch(row)
 }
 const plate=group(runners.at(-1))
 box(plate,.476,.025,.448,0,-.039,0,iron,.012)
 cyl(plate,.216,.218,.021,0,-.012,0,finish('masonry','#d0946a',.82,.925),44)
 cyl(plate,.203,.204,.004,0,-.002,0,mat('#deb27a',.862),44)
 for(const side of [-1,1]){
  beam(plate,[side*.147,-.039,.188],[side*.147,-.044,.301],.012,brass)
  cyl(plate,.023,.023,.061,side*.148,-.044,.292,brass,12).rotation.z=PI/2
 }
 cyl(plate,.017,.017,.274,0,-.044,.292,iron,18).rotation.z=PI/2
 batch(plate)
 return {track,slide(d){
  for(let i=1;i<4;i++)runners[i].position.z=(tray.z-oven.z)*d*i/3
 }}
}

function kiln(p){
 const outer=group(p,oven.x,0,oven.z)
 const iron=steel(),gold=bronze(),shell=finish('enamel','#28565d')
 const brick=finish('masonry','#aa704a',.786,.45)
 box(outer,.91,1.057,.755,0,.574,0,shell,.055)
 box(outer,.9,.842,.088,0,1.46,-.336,iron)
 box(outer,.83,.642,.028,0,1.46,-.282,brick)
 for(const s of [-1,1]){
  box(outer,.081,.8,.771,s*.415,1.482,0,shell)
  box(outer,.04,.754,.664,s*.361,1.486,0,brick)
  box(outer,.045,.8,.046,s*.425,1.462,.377,gold)
 }
 box(outer,.932,.111,.801,0,1.86,0,shell,.023)
 box(outer,.776,.052,.691,0,1.781,0,brick)
 box(outer,.887,.046,.737,0,1.119,0,brick)
 const {track,slide}=sled(outer)
 cyl(outer,.217,.248,.473,0,2.121,-.14,iron,28)
 cyl(outer,.113,.156,.856,0,2.697,-.14,iron,24)
 for(let i=-6;i<7;i++)box(outer,.037,.186,.045,i*.053,.866,.367,iron)
 const black=mat('#202729',.478)
 box(outer,.763,.111,.055,0,1.842,.391,black,.016)
 for(const dx of [-1,1])cyl(outer,.035,.035,.043,.313*dx,1.842,.422,gold,10).rotation.x=PI/2
 label(outer,'T O P R A K    /    1984',.37,.058,0,1.843,.42,'#19282b','#f9e6b5')
 batch(outer)
 const door=group(outer,.441,0,.398)
 const face=group(door,-.441,1.482,.018)
 for(const s of [-1,1]){
  box(face,.221,.636,.079,s*.332,0,0,shell,.016)
  box(face,.445,.131,.079,0,s*.251,0,shell)
  box(face,.866,.027,.012,0,s*.283,.04,gold)
 }
 for(const dx of [.32,-.32])box(face,.122,.208,.069,dx,0,.028,iron,.024)
 beam(face,[-.319,-.12,.101],[-.319,.12,.101],.017,gold)
 for(const y of [-.223,.223]){
  cyl(face,.031,.031,.155,.443,y,0,iron)
  for(const s of [-1,1])cyl(face,.034,.034,.016,.443,y+s*.064,0,gold)
 }
 batch(face)
 const pane=new T.MeshStandardMaterial({transparent:true,opacity:.302,roughness:.19,metalness:.44,color:'#385b64',depthWrite:false})
 box(face,.451,.385,.019,0,0,.012,pane)
 const heat=glow(outer,0,1.503,.282,1.53,1.7,'#ff913b',.6)
 heat.material=heat.material.clone()
 const coal=new T.MeshBasicMaterial({color:'#843326'})
 box(outer,.681,.568,.031,0,1.456,-.245,coal)
 return {door,heat,coal,track,slide}
}

// All moving pieces are owned by the street scene and allocated only
// when the player first approaches the station.
export function workshop(w){
 const [,label,cx,cz]=wheelStop
 w.wall(centre.x,centre.z,.793,.812,false)
 w.hotSpot(cx,cz,'kiln','Seramik çarkına otur',1.039)
 const bench={
  build(){
   if(this.root)return
   this.root=group(scene)
   this.root.name=label
   Object.assign(this,lathe(this.root),kiln(this.root))
   this.brushes=tools(this.root)
   // The roof and awning already shadow the room. Let the large pieces
   // occlude the bench up close, keeping the tiny fittings out of the
   // sun pass. Lamps and the player still cast their own shadows.
   this.shadows=[]
   this.root.traverse(o=>{
    if(!o.castShadow||!o.isMesh)return
    if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
    if(o.geometry.boundingSphere.radius>.31&&!o.material.transparent)this.shadows.push(o)
    o.castShadow=false
   })
   this.light=lantern(this.root,true)
   this.light.root.visible=false
   this.trinket=mesh(this.root,new T.IcosahedronGeometry(.031,1),mat('#eef2f4',.336).clone(),0,0,0)
   this.trinket.visible=false
  },
  refresh(){
   this.build()
   const m=crafts(w.c)
   const pending=m.studio
   if(this.loaded!==pending){
    this.loaded=pending
    if(pending)this.light.set(pending.piece)
   }
   const body=this.light.root
   const ready=pending&&!kilnLeft(w.c)
   if(pending){
    body.rotation.y=0
    body.position.copy(ready?tray:oven)
    this.light.wick.visible=this.light.handle.visible=false
   }
   this.slide(ready?1:0)
   body.visible=!!pending
   this.stool.visible=!!w.pastime&&w.pastime.type==='wheel'
   this.wheel.rotation.y=0
   this.trinket.visible=false
   this.door.rotation.y=ready?1.715:0
  },
  glow(t,power){
   this.heat.visible=power>0
   this.heat.material.opacity=power*(.51+.04*sin(6*t))
   this.coal.color.setRGB(.15+power*1.33,.047+power*.194,.011+power*.028)
   this.light.animate(t,power)
   this.light.wick.visible=this.light.handle.visible=false
  },
  update(t){
   const active=w.pastime?.type==='wheel'
   const distance=(cam.position.x-centre.x)**2+(cam.position.z-centre.z)**2
   const visible=active||distance<22**2&&cam.position.z>z-studio.depth
   if(visible&&!this.root)this.refresh()
   if(!this.root)return
   this.root.visible=visible
   if(!visible)return
   const close=active||distance<6.5**2
   if(this.close!==close){
    this.close=close
    this.pedal.visible=this.brushes.visible=close
    for(const o of this.shadows)o.castShadow=close
   }
   this.track.visible=close||this.door.rotation.y>0
   if(active)return
   const pending=crafts(w.c).studio
   if(pending!==this.loaded||pending&&!kilnLeft(w.c)&&this.light.root.position.z===oven.z)this.refresh()
   this.glow(t,pending&&kilnLeft(w.c)>0?.71:0)
  }
 }
 return bench
}
