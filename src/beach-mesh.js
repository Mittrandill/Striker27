import {T,PI,box,beam,cyl,poster,group,canvasMat,mesh,finish,batch,blob,scene} from './engine.js'
import {sandHeight} from './waves.js'
import {ball} from './props.js'
import {time} from './data.js'
import {board,beachField as f,beachState,firstName,teamColors,teamNames,latestRound} from './beach-plans.js'

const {sin,cos,hypot,abs}=Math
const ivory='#fff2cf',gold='#ffc571'
function chalk(g,c,e,key){
 const w=640,h=536
 g.fillStyle='#113b3c';g.fillRect(0,0,w,h)
 g.strokeStyle='#ffecb595';g.lineWidth=3
 g.beginPath();g.roundRect(12,12,w-24,h-24,16);g.stroke()
 function write(x,y,text,font,tone=ivory,length=w-62){
  g.fillStyle=tone;g.font=font;g.textAlign='center';g.fillText(text,x,y,length)
 }
 write(320,59,'A S T E R    /    P L A J','bold 26px Arial',gold)
 write(320,142,'Kumda 2’ye 2','bold 78px Georgia')
 const status={soon:time(e.start),now:'Maç saati',rain:'Hava engeli',absent:'Ertelendi',over:'Maç bitti',done:'Maç sonucu'}
 const r=latestRound(c)
 write(320,213,key==='done'?r.score.join('  –  '):status[key],'bold 64px Arial',gold)
 for(const s of [0,1]){
  const x=174+s*292
  g.strokeStyle=teamColors[s];g.lineWidth=5;g.beginPath();g.moveTo(x-131,241);g.lineTo(x+131,241);g.stroke()
  write(x,304,teamNames[s],'bold 55px Georgia',teamColors[s],254)
  write(x,364,firstName(e.ids[2*s]),'bold 46px Arial',ivory,257)
  write(x,419,key==='done'&&r.side===s?c.name.split(' ')[0]:firstName(e.ids[2*s+1]),'bold 46px Arial',ivory,257)
 }
 write(320,497,key==='done'?'GÜN '+(e.day+1)+'  •  PORT AZURE':e.repeat?'RÖVANŞ  •  İLK 3 GOL':'İLK 3 GOL  •  75 SANİYE','bold 31px Arial',gold)
}
export function beachNotice(world){
 const {x,z}=board,y=sandHeight(x,z)
 const stand=group(world.static,x,y,z),frame=finish('timber','#925438')
 const trim=finish('bronze','#b68953'),slate=finish('enamel','#24423b')
 for(const s of [-1,1]){
  for(const r of [-1,1]){
   const u=s*.631
   beam(stand,[u,-.105,.201*r],[u,1.524,0],.041,frame)
   beam(stand,[u,.307,0],[u,.307,.165*r],.013,trim)
   beam(stand,[u,1.431,.082*r],[u,1.431,.099*r],.025,trim)
  }
  box(stand,1.398,.069,.159,0,.86+.562*s,0,frame,.009)
  box(stand,.074,1.138,.152,s*.642,.86,0,frame,.012)
 }
 box(stand,1.29,1.118,.123,0,.86,0,slate,.014)
 box(stand,1.355,.069,.215,0,1.487,0,frame,.012)
 box(stand,1.329,.019,.216,0,1.45,0,trim,.009)
 const paint=canvasMat(640,536,()=>{},false)
 for(const r of [-1,1])poster(stand,1.196,1.027,0,.86,.064*r,paint,r<0?PI:0)
 world.wall(x,z,1.34,.34,false)
 world.hotSpot(x,z,'beachBall','Kumda 2’ye 2 · Maç panosu',1.88)
 batch(stand)
 let last
 return e=>{
  const key=beachState(world.c,e),stamp=e.day+'/'+key+'/'+e.ids.join()
  if(last===stamp)return
  last=stamp
  chalk(paint.map.image.getContext('2d'),world.c,e,key)
  paint.map.needsUpdate=true
 }
}

// Narrow canvas boundary straps lie along the dune mesh instead of a
// floating horizontal plane. All strips share one indexed geometry.
function lines(p){
 const coords=[],triangles=[]
 function ribbon(count,path,thick){
  for(let i=0;i<=count;i++){
   const [x,z,dx,dz]=path(i/count)
   const j=coords.length/3
   for(const s of [-1,1]){
    const u=x+dx*s*thick,v=z+dz*s*thick
    coords.push(u,sandHeight(u,v)+.011,v)
   }
   if(i)triangles.push(j-2,j-1,j,j,j-1,j+1)
  }
 }
 for(const s of [-1,1]){
  ribbon(100,t=>[f.x+(2*t-1)*f.half,f.z+s*f.width,0,1],.032)
  ribbon(56,t=>[f.x+s*f.half,f.z+(2*t-1)*f.width,1,0],.032)
  const x=f.x+s*f.half
  ribbon(49,t=>{
   const a=PI*(t-.5)
   return [x-s*cos(a)*1.54,f.z+sin(a)*1.8,-s*cos(a),sin(a)]
  },.019)
 }
 ribbon(48,t=>[f.x,f.z+(2*t-1)*f.width,1,0],.022)
 for(const radius of [.86,.056])ribbon(50,t=>{
  const a=2*PI*t
  return [f.x+cos(a)*radius,f.z+sin(a)*radius,cos(a),sin(a)]
 },radius>.1?.024:.056)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setIndex(triangles);g.computeVertexNormals()
 const m=new T.MeshLambertMaterial({color:'#fff2d4',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 mesh(p,g,m,0,0,0,false)
}

function goal(p,s){
 const trim=group(p)
 const x=f.x+s*f.half,z=f.z,y=sandHeight(x,z),frame=finish('enamel','#f8f1d9')
 const brace=finish('enamel','#ffffff'),net=[],top=y+f.bar
 const cord=(a,b)=>net.push(...a,...b)
 const bar=(a,b,r=.034,m=frame)=>beam(m===brace?trim:p,a,b,r,m,10)
 for(const t of [-1,1]){
  const v=z+t*f.goal,back=x+s*.61
  const level=sandHeight(x,v),base=sandHeight(back,v)
  bar([x,level-.089,v],[x,top,v])
  bar([x,top,v],[back,base-.03,v],.022,brace)
  bar([x,level,v],[back,base,v],.022,brace)
  for(const h of [0,.14,.28])bar([x,top-h-.09,v],[x,top-h,v],.035,brace)
  for(let i=1;i<8;i++){
   const u=i/8
   cord([x,top+(level-top)*u,v],[x+s*.61*u,top+(base-top)*u,v])
   cord([x+s*.61*u,top+(base-top)*u,v],[x+s*.61*u,level+(base-level)*u,v])
  }
 }
 bar([x,top,z-f.goal],[x,top,z+f.goal])
 bar([x+s*.61,sandHeight(x+s*.61,z-f.goal),z-f.goal],[x+s*.61,sandHeight(x+s*.61,z+f.goal),z+f.goal],.024,brace)
 const point=(u,t)=>{
  const v=z+f.goal*(t*2-1),stretch=sin(u*PI)*sin(t*PI)
  return [x+s*(.61*u+.102*stretch),top+(sandHeight(x+s*.61,v)-top)*u-.057*stretch,v]
 }
 const knot=[9,16]
 for(let i=0;i<=knot[0];i++)for(let j=0;j<=knot[1];j++){
  const u=i/knot[0],t=j/knot[1],a=point(u,t)
  if(i)cord(a,point(u-1/knot[0],t))
  if(j)cord(a,point(u,t-1/knot[1]))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(net,3))
 const mesh=new T.LineSegments(g,new T.LineBasicMaterial({color:'#f0edd2',transparent:true,opacity:.62,depthWrite:false}))
 p.add(mesh)
 batch(trim)
 for(const pole of trim.children)pole.material=new T.MeshLambertMaterial()
 return {mesh,x,s,trim}
}

function pennant(p,x,z,color){
 const y=sandHeight(x,z)
 cyl(p,.012,.018,.584,x,y+.253,z,ivory,7)
 const flag=new T.PlaneGeometry(.252,.17,5,1)
 const m=new T.MeshLambertMaterial({color,side:T.DoubleSide})
 const cloth=mesh(p,flag,m,x,y+.456,z,false)
 return (t,wind,home)=>{
  m.color.set(teamColors[+(x<f.x)^home])
  const pos=flag.attributes.position
  for(let j=0;j<pos.count;j++){
   const u=j%6/5,angle=7*u-t*(4+wind*4)+x
   pos.setXYZ(j,-u*.262,(j<6?1:-1)*(.083-.045*u)-(.087-.054*wind)*u*u+.012*u*sin(angle),
    u*(.082+(.021+.033*wind)*sin(angle)))
  }
  pos.needsUpdate=true;flag.computeVertexNormals()
 }
}
export function sandPitch(){
 const root=group(scene),goals=[],flags=[]
 const players=group(root)
 const prop=ball(players,0,0,0,f.radius,'#ffe55a','#192e54'),shadow=blob(players,0,0,0,.44,.32,.67)
 lines(root)
 for(const s of [-1,1]){
  const color=teamColors[+(s===-1)]
  goals.push(goal(root,s))
  for(const t of [-1,1])flags.push(pennant(root,f.x+s*(f.half+.08),f.z+t*(f.width+.122),color))
 }
 batch(root)
 return {root,players,prop,
  flags(t,wind,home){
   for(const flag of flags)flag(t,wind,home)
   for(const {trim,s} of goals)for(const pole of trim.children)pole.material.color.set(teamColors[+(s<0)^home])
  },
  display(world,b,side,bend=0){
   const x=f.x-b.x,z=f.z-b.z,y=world.sand.height(x,z)
   prop.position.set(x,y+b.y+f.radius,z);prop.rotation.set(b.rollX,0,b.rollZ)
   shadow.position.set(x,y+.023,z)
   shadow.visible=b.y<1.48
   for(const {mesh,x,s} of goals){
    const tension=(s===-1?0:1)===side?bend:0
    mesh.scale.x=1+tension;mesh.position.x=-x*tension
   }
  }
 }
}

// A new goal can be put up while someone is walking here. Always allow
// movement out of the footprint, including for a save made the day before.
export function touchesNet(x,z,c){
 const overlap=(x,z)=>Math.min(.586-abs(abs(x-f.x)-(f.half+.304)),f.goal+.24-abs(z-f.z))
 const depth=overlap(x,z)
 return depth>0&&depth>overlap(c.x,c.z)
}
