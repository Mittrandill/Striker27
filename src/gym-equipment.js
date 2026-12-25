import {group,box,cyl,ell,beam,mat,finish,batch,PI,sin,cos} from './engine.js'
import {axle} from './training-motion.js'

const rubber='#191e26',iron='#333a44',rim='#afb5bb',mark='#c8e956'
const sides=[-1,1]
function disc(p,x,y,z,r,width,c,n=28){
 const mesh=cyl(p,r,r,width,x,y,z,c,n)
 mesh.rotation.z=PI/2
 return mesh
}

// The collars, knurled grips and the two sizes of bumper plates move
// as a single draw group. The same bar fits in the hooks of the rack.
export function barbell(parent,y=0,z=0){
 const q=group(parent,0,y,z)
 const metal=mat(rim,.34,.68),coat=mat(rubber,.68,.05)
 disc(q,0,0,0,.0154,1.553,metal,16)
 for(const s of sides){
  for(let i=0;i<9;i++)disc(q,s*(.293+.018*i),0,0,.0168,.012,mat('#666e76',.34,.68),14)
  disc(q,s*.623,0,0,.025,.304,metal)
  disc(q,s*.528,0,0,.046,.034,coat)
  for(let j=0;j<2;j++){
   const r=.172-j*.045,x=s*(.581+j*.066)
   const band=mat(j?mark:'#dd593d',.68,.05)
   disc(q,x,0,0,r,.061,coat,36)
   disc(q,x,0,0,r+.0008,.014,band,36)
   disc(q,x,0,0,r-.007,.065,coat,36)
   disc(q,x,0,0,r-.015,.067,band,36)
   disc(q,x,0,0,r-.019,.07,coat,36)
   disc(q,x,0,0,.047,.073,metal)
  }
  disc(q,s*.699,0,0,.043,.027,coat,20)
  box(q,.026,.021,.04,s*.699,.036,.02,mat('#dd593d',.68,.05),.004)
  disc(q,s*.777,0,0,.021,.004,coat,18)
 }
 batch(q)
 return q
}

export function weightBench(q,accent){
 const steel=mat(iron,.46,.42),pad=finish('leather','#21272e',1,1)
 for(const s of sides){
  box(q,.13,.051,.72,s*.47,.044,-.024,steel,.01)
  box(q,.062,1.071,.067,s*.47,.588,-.31,steel,.008)
  beam(q,[s*.47,.08,.21],[s*.47,.38,-.31],.023,steel)
  box(q,.048,.045,.127,s*.47,1.075,-.282,steel)
  box(q,.051,.063,.025,s*.47,1.103,-.222,steel)
  for(let i=0;i<9;i++)box(q,.017,.017,.002,s*.47,.62+i*.045,-.276,mat('#111721',.46,.42))
  cyl(q,.032,.032,.412,s*.359,.236,.026,steel)
 }
 box(q,.975,.068,.054,0,.178,-.31,steel)
 box(q,.901,.058,.078,0,.414,.023,steel,.009)
 box(q,.956,.122,.432,0,.492,.023,pad,.04)
 box(q,.945,.013,.433,0,.472,.023,mat(accent,.46,.42),.006)
 q.rackedBar=barbell(q,1.113,-.248)
}

function crankset(q,cy,cz){
 const cranks=[]
 for(const s of [1,-1]){
  const arm=group(q,s*.08,cy,cz)
  const metal=mat('#9da3ac',.42,.36)
  box(arm,.021,axle.r,.035,0,s*axle.r/2,0,metal,.008)
  disc(arm,0,0,0,.037,.039,mat(iron,.42,.36),18)
  disc(arm,.019*s,0,0,.015,.011,metal,8)
  const pedal=group(arm,s*.071,s*axle.r,0)
  box(pedal,.129,.033,.093,0,0,0,mat(rubber,.68,.06),.008)
  for(const d of sides)box(pedal,.096,.014,.006,0,0,.046*d,mat('#e9ae50',.68,.06))
  batch(arm);batch(pedal)
  cranks.push({arm,pedal})
 }
 return cranks
}

// Furniture faces +Z. Turning the drive as a unit puts it in the rider's
// local frame so the crank pins meet the boots at all four room rotations.
export function spinBike(q,accent){
 const steel=mat(iron,.37,.49),black=mat(rubber,.76,.07),metal=mat(rim,.37,.49)
 const color=mat(accent,.37,.49),stripe=mat(mark,.76,.07)
 const frame=group(q,0,.018,.205)
 frame.rotation.y=PI
 const cy=axle.y,cz=axle.z
 for(const s of sides){
  const z=.195+.555*s
  box(frame,.735,.068,.094,0,.047,z,steel,.013)
  for(const k of sides){
   box(frame,.108,.081,.101,.328*k,.049,z,black,.012)
   cyl(frame,.039,.047,.029,.33*k,.018,z,black)
  }
  beam(frame,[s*.052,.092,z],[s*.052,cy,cz],.025,steel,12)
 }
 beam(frame,[0,.112,-.359],[0,.546,.034],.049,color)
 beam(frame,[0,.727,.004],[0,.128,-.349],.031,steel)
 beam(frame,[0,.549,.038],[0,.842,.003],.026,metal,12)
 cyl(frame,.052,.052,.041,0,.683,.019,black)
 disc(frame,.064,.679,.017,.027,.056,black,12)
 box(frame,.16,.048,.296,0,.838,.025,steel,.016)
 const leather=finish('leather','#23242b')
 ell(frame,.134,.053,.122,0,.879,-.034,leather,16)
 ell(frame,.062,.043,.172,0,.881,.061,leather,16)
 // Sloped top tube, adjustable post and brake resistance dial.
 beam(frame,[0,.525,.016],[0,.759,.564],.052,color,12)
 beam(frame,[0,.351,.406],[0,.782,.562],.048,steel,12)
 beam(frame,[0,.742,.563],[0,.975,.604],.039,color,12)
 beam(frame,[0,.93,.596],[0,1.217,.643],.024,metal,12)
 beam(frame,[0,.938,.596],[0,.98,.604],.047,black,12)
 cyl(frame,.018,.018,.088,0,.726,.329,metal)
 cyl(frame,.043,.035,.041,0,.783,.329,mat('#e84e31',.76,.07),16)
 disc(frame,0,1.212,.645,.023,.543,black,16)
 for(const s of sides){
  disc(frame,s*.257,1.212,.645,.024,.012,stripe,14)
  beam(frame,[s*.124,1.212,.645],[s*.124,1.271,.8],.017,black,12)
  beam(frame,[s*.124,1.271,.8],[s*.124,1.353,.795],.017,black,12)
 }
 box(frame,.143,.101,.042,0,1.251,.727,steel,.012).rotation.x=.65
 box(frame,.123,.06,.007,0,1.275,.716,mat('#6a9a99',.76,.07)).rotation.x=.65
 // Flywheel and directional markings sit behind the pedal arms.
 disc(frame,0,cy,cz,.269,.072,black,44)
 disc(frame,0,cy,cz,.254,.082,metal,44)
 disc(frame,0,cy,cz,.247,.086,steel,44)
 disc(frame,0,cy,cz,.201,.09,black,40)
 disc(frame,0,cy,cz,.084,.1,steel)
 const rotor=group(frame,0,cy,cz)
 for(const s of sides){
  for(let j=0;j<12;j++){
   const a=j*PI/6
   const m=j%4===0?stripe:mat('#5e6870',.76,.07)
   box(rotor,.003,.013,j%4===0?.069:.024,s*.044,.226*cos(a),.226*sin(a),m).rotation.x=a
   disc(rotor,s*.047,.158*cos(a),.158*sin(a),.009,.003,mat('#737e87',.76,.07),8)
  }
 }
 batch(rotor);batch(frame)
 q.drive={rotor,cranks:crankset(frame,cy,cz)}
}
