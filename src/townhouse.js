import {glassPane} from './surfaces.js'
import {Blossoms} from './blossoms.js'
import {footprint} from './lots.js'
import {yard} from './yards.js'
import {clad,flattenShell} from './house-fabric.js'
import {porch,pitchedRoof} from './cottage-roof.js'
import {T,PI,group,box,ell,beam,flat,finish,label,poster,canvasMat,glow,batch,random,quality} from './engine.js'

const ivory='#fbe6bc',wood='#674631',iron='#2e3838',olive='#456037'
const colors=[['#ffd29e','#386c70'],['#d77c60','#304746'],['#ede5c7','#426e8a'],['#92b9b0','#304e4a'],['#e9bc72','#824436'],['#e2b49b','#536343']]
// One small curtain texture for the whole district. Reflections are still
// sampled from the environment while the folds remain visible behind the glass.
function glazing(){
 const cool=canvasMat(192,256,(g,w,h)=>{
  const recess=g.createLinearGradient(0,0,0,h)
  recess.addColorStop(0,'#171d25');recess.addColorStop(.38,'#4d5559')
  recess.addColorStop(.75,'#333e45');recess.addColorStop(1,'#182429')
  g.fillStyle=recess;g.fillRect(0,0,w,h)
  for(const edge of [0,w]){
   const s=edge===0?1:-1
   for(let j=0;j<51;j++){
    const a=edge+s*j,fold=Math.sin(j*.67)
    g.strokeStyle='hsl(36,18%,'+(49+18*fold+6*Math.sin(j*1.34))+'%)'
    g.lineWidth=1.61
    g.beginPath();g.moveTo(a,0)
    g.bezierCurveTo(a,h*.48,a-s*j*.76,h*.62,a-s*j*.28,h)
    g.stroke()
   }
  }
  const shade=g.createLinearGradient(0,0,0,h)
  shade.addColorStop(0,'#161410c9');shade.addColorStop(.28,'#16141000')
  shade.addColorStop(.79,'#16141000');shade.addColorStop(1,'#161410a8')
  g.fillStyle=shade;g.fillRect(0,0,w,h)
 },false)
 cool.side=T.FrontSide
 cool.roughness=.186;cool.metalness=.396;cool.envMapIntensity=1.78
 cool.userData.surface='window'
 const warm=cool.clone()
 warm.emissiveMap=warm.map;warm.emissive.set('#ffb05e');warm.emissiveIntensity=1.36
 warm.userData.surface='litWindow'
 return {cool,warm}
}

export function townMaterials(){
 const roof=finish('tiles','#ffbea8'),oldTile=finish('tiles','#e6bc9e'),slate=finish('tiles','#aeafaf')
 const pediment=finish('limewash',ivory)
 const pane=glassPane({color:'#344854',roughness:.18,metalness:.49,envMapIntensity:1.84})
 const windows=glazing()
 const stone=finish('masonry','#d6c8b7')
 const strips=[]
 for(const color of ['#ae4338','#2c6862','#335883','#e0a530']){
  const m=canvasMat(512,192,(g,w,h)=>{
   g.fillStyle='#fff3ce';g.fillRect(0,0,w,h)
   for(let j=0;j<10;j++){
    g.fillStyle=color;g.fillRect(j*51.2,0,25,192)
    g.fillStyle='#60462940';g.fillRect(j*51.2+29,0,2,192)
   }
   g.fillStyle='#43230f33';g.fillRect(0,183,w,9)
  },false)
  m.normalMap=finish('weave','#ffffff',4,1).normalMap
  m.normalScale.set(.64,.64);m.roughness=.93
  strips.push(m)
 }
 return {roof,oldTile,slate,pediment,stone,pane,windows,strips}
}
export function awning(q,w,y,z,m,depth=1.4){
 const cover=poster(q,w,Math.hypot(depth,.43),0,y-.215,z+depth/2,m)
 cover.rotation.x=-PI/2+Math.atan2(.43,depth);cover.castShadow=true
 poster(q,w,.21,0,y-.525,z+depth,m)
 for(const s of [-1,1])beam(q,[s*(w/2-.12),y-1.05,z],[s*(w/2-.12),y-.45,z+depth],.027,wood,6)
}
export function flowers(p,x,y,z,w,seed=0){
 const colors=['#f75277','#f4e1ca','#d4264f','#ff9155','#d64d8b']
 box(p,w,.216,.284,x,y,z,'#a35538')
 box(p,w+.071,.061,.328,x,y+.099,z,'#c37351')
 const petals=new Blossoms()
 const n=quality?11:6
 for(let i=0;i<n;i++){
  const u=x+(i/(n-1)-.5)*(w-.109),v=y+.215+.113*random(i+seed)
  for(const side of [-1,1]){
   const leaf=ell(p,.129,.065,.119,u,v-.033,z+.059*side,i%2?olive:'#647933',6)
   leaf.rotation.z=side*(.28+.58*random(i))
  }
  petals.cluster(u,v+.058,z+.044,.076,.071,.107,quality?5:3,colors[(seed+i%2)%5])
 }
 const blooms=group(p)
 blooms.userData.near=23
 petals.draw(blooms)
}
function windows(p,m,w,y,d,trim,i,detail,perRow=3){
 const span=w/perRow
 const a=Math.min(i%3===1?1.16:1.31,span*.5)
 const shutter=Math.min(.401,(span-a)*.5-.156)
 for(let j=0;j<perRow;j++){
  const x=(j+.5)*span-w/2,z=d/2,lit=(i*11+j+Math.round(y*3))%4===0
  box(p,a+.178,1.872,.148,x,y,z+.029,ivory)
  const glass=box(p,a,1.676,.068,x,y,z+.094,lit?m.windows.warm:m.windows.cool)
  glass.castShadow=false
  box(p,a+.375,.112,.301,x,y-.95,z+.131,ivory)
  box(p,.048,1.714,.05,x,y,z+.145,ivory)
  box(p,a,.05,.05,x,y+.34,z+.15,ivory)
  if(detail){
   box(p,a+.247,.074,.195,x,y+.936,z+.083,ivory)
   box(p,a,.033,.045,x,y-.269,z+.144,ivory)
  }
  if(shutter>.19)for(const s of [-1,1]){
   const u=x+s*(a*.5+.099+shutter/2)
   box(p,shutter,1.743,.077,u,y,z+.117,trim)
   if(!detail)continue
   // Leave a shadow line under each tilted shutter slat.
   for(let k=-4;k<=4;k++)box(p,shutter-.047,.106,.032,u,y+k*.164,z+.164,trim).rotation.x=-.367
   for(const dy of [-.765,.765])box(p,shutter,.088,.046,u,y+dy,z+.167,trim)
  }
 }
}
function frontWindow(q,m,wall,w,trim,i,s,detail,home){
 const bay=!home&&w>6.72&&(i%3===1||i%6===5)&&s===(i%2?-1:1)
 const u=w*.31*s,breadth=Math.min(2.485,w*.351),panel=group(q,u,0,bay?.276:0)
 if(bay){
  clad(panel,breadth,2.71,.307,0,1.355,-.139,wall)
  clad(panel,breadth+.089,.441,.357,0,.213,-.116,m.stone)
  box(panel,breadth+.158,.106,.438,0,2.679,-.115,ivory)
  box(panel,breadth+.223,.088,.557,0,2.782,-.086,trim).rotation.x=.215
 }
 windows(panel,m,breadth,1.659,0,trim,i+(s>0?1:2),detail,1)
 if(detail)flowers(panel,0,.788,.31,1.33,i+1)
}

// Each plot has one front path. Local wall rectangles rotate with the plot,
// so the actual gate and the navigation grid use identical dimensions.
export function house(t,x,z,plot,depth,angle,i,detail=true,home=false){
 const m=t.materials
 const {u,v,a,b,slim,w,h,d,len}=footprint(x,z,plot,depth,angle,i,detail,home)
 const [stucco,trim]=home?['#f9e4bd','#245f58']:colors[i%colors.length]
 const q=group(t.root,u,0,v)
 q.rotation.y=angle
 q.userData.house=true
 const wall=(dx,dz,width,thick,tall=true)=>{
  t.world.wall(u+dx*b+dz*a,v+dz*b-dx*a,Math.abs(a)>.5?thick:width,Math.abs(a)>.5?width:thick,tall)
 }
 wall(0,-d/2,w,d)
 const style=i%6
 const cladding=style===2||style===4?'clapboard':style===5?'masonry':'limewash'
 const plaster=finish(cladding,style===5?'#fff5e6':stucco)
 const core=group(q,0,0,-d/2)
 const plinth=style===5?.316:style===1?.594:.421
 clad(core,w,h,d,0,h/2,0,plaster)
 clad(core,w+.122,plinth,d+.127,0,plinth/2-.013,0,m.stone)
 box(core,w+.169,.079,d+.169,0,plinth-.013,0,ivory)
 for(const s of [-1,1]){
  for(const side of [-1,1])box(core,.166,h-plinth,.138,s*(w/2-.065),(h+plinth)/2,side*d/2,ivory)
  const end=group(core,s*w/2,0,0)
  end.rotation.y=s*PI/2
  windows(end,m,d,1.68,0,trim,i,false,home?3:d>5.12?2:1)
 }
 const rear=group(core,0,0,-d/2)
 rear.rotation.y=PI
 windows(rear,m,w,1.685,0,trim,i,false,slim?1:home?4:w>8.4?3:2)
 pitchedRoof(core,m,w,d,h,i,plaster,detail)
 // Panelled door, fanlight, raised threshold and brass handle.
 box(q,1.526,2.58,.138,0,1.29,0,ivory)
 const boards=detail?finish('clapboard',trim):trim
 if(detail){
  clad(q,1.29,2.413,.123,0,1.207,.042,boards,true)
  box(q,1.643,.089,.189,0,2.597,.052,ivory)
  box(q,1.312,.064,.189,0,.054,.102,'#ae9074')
 }else box(q,1.29,2.413,.123,0,1.207,.042,trim)
 box(q,1.126,.326,.045,0,2.153,.108,m.pane)
 for(const s of [-1,1]){
  for(const y of [.585,1.476]){
   box(q,.484,.753,.031,s*.302,y,.112,trim)
   if(detail&&y<1)clad(q,.389,.642,.034,s*.302,y,.123,boards,true)
   else box(q,.389,.642,.034,s*.302,y,.123,y>1?m.pane:trim)
  }
  box(q,.041,.36,.048,s*.21,2.153,.129,trim)
 }
 box(q,.071,.3,.055,-.501,1.069,.156,'#c39753')
 ell(q,.071,.069,.082,-.501,1.021,.194,'#c39753',9)
 if(!slim)for(const s of [-1,1])frontWindow(q,m,plaster,w,trim,i,s,detail,home)
 if(detail){
  porch(q,m,trim,home,style)
  const x=home?1.033:.831
  box(q,.122,.356,.151,-x,2.141,.119,iron)
  box(q,.156,.212,.12,-x,2.145,.192,flat('#ffcb8d',2.66))
  glow(q,-x,2.141,.235,1.24,1.37,'#fdbc6e',.38)
  if(home){
   label(q,'RİVA',.481,.171,0,1.18,.167,'#f4e2b1',trim)
   label(q,'27',.317,.246,x,1.773,.091,trim,ivory)
  }
 }
 flattenShell(q)
 const swing=yard(q,plot-.23,len,trim,i,detail,home,wall)
 if(swing){
  t.swing=swing
  t.world.hotSpot(u+swing.position.x,v+swing.position.z,'swing','Salıncakta dinlen',1.5)
 }
 batch(q)
 t.blocks.push({q,x,z,range:detail?62:70})
 return q
}

// Ground-floor shops keep their original counters, doorways and window fronts.
export function shopBack(p,x,z,t,i){
 const m=t.materials,trim=colors[i%6][1]
 const roof=group(p,x,0,z-4.53),plaster=i<3?finish('brick','#ffddbe'):finish('painted','#eadfc5')
 pitchedRoof(roof,m,14,9,4.125,i,plaster)
 clad(roof,14,4.054,1.52,0,1.997,-3.826,plaster)
 const back=group(roof,0,0,-4.602)
 back.rotation.y=PI
 windows(back,m,13.94,1.95,0,trim,i,false,5)
 for(const y of [.22,3.66])box(back,14,.19,.254,0,y,0,ivory)
 for(const s of [-1,1]){
  const end=group(roof,s*7.018,0,0)
  end.rotation.y=s*PI/2
  windows(end,m,8.87,1.9,0,trim,i,false,3)
  for(let j=0;j<3;j++)flowers(end,(j-1)*2.98,1.031,.19,1.5,i)
  for(const y of [.28,3.55])box(end,9,.156,.23,0,y,0,ivory)
 }
 flattenShell(roof)
 batch(roof)
}
