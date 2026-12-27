import {T,PI,group,box,beam,batch,scene,quality,finish,poster,blob,flat,canvasMat} from './engine.js'
import {glassPane} from './surfaces.js'
import {raceSeat} from './touchline-seats.js'
import {fixedLamp} from './street-lights.js'

const navy='#123047',sea='#116e79',gold='#eeb960',enamel='#ffeed6'
function sample(detailed){
 const seat=new T.Group()
 if(detailed)raceSeat(seat,0,['Aster AC','AAC',sea,gold])
 else{
  box(seat,.589,.134,.489,0,.463,0,navy)
  box(seat,.381,.232,.337,0,.25,-.037,navy)
  box(seat,.533,.846,.164,0,.916,-.194,sea).rotation.x=-.157
  box(seat,.348,.251,.166,0,1.398,-.298,sea)
  for(const s of [-1,1])box(seat,.047,.214,.133,s*.203,1.269,-.174,gold).rotation.z=s*.44
 }
 batch(seat)
 return seat.children[0]
}

// The two shelters share the same upholstered seat and the attendance
// markers sit against the headrests. Retain the silhouette from midfield.
export function shelterSeats(){
 const fine=sample(true),coarse=sample(false)
 fine.geometry.userData.distant=coarse.geometry
 fine.geometry.userData.switchDistance=[9,17,29][quality]
 const badge=canvasMat(384,124,(g,w,h)=>{
  g.fillStyle=sea;g.fillRect(0,0,w,h)
  g.fillStyle=enamel;g.font='900 italic 95px Arial';g.textAlign='center'
  g.fillText('A A C',w*.5,98)
 },false)
 return q=>{
  const seats=new T.InstancedMesh(fine.geometry,fine.material,9)
  seats.name='Aster AC · Yedek kulübesi'
  seats.castShadow=seats.receiveShadow=true
  const pose=new T.Matrix4()
  for(let i=-4;i<=4;i++){
   const x=i*.635
   seats.setMatrixAt(i+4,pose.makeTranslation(x,-.027,-.013))
   poster(q,.228,.078,x,1.403,-.229,badge).rotation.x=-.157
  }
  batchPrinted(q,badge)
  q.add(seats)
 }
}

function batchPrinted(q,m){
 const signs=q.children.filter(o=>o.material===m)
 const panel=new T.InstancedMesh(signs[0].geometry,m,signs.length)
 for(const [i,sign] of signs.entries()){
  sign.updateMatrix()
  panel.setMatrixAt(i,sign.matrix)
  q.remove(sign)
 }
 panel.receiveShadow=true
 q.add(panel)
}

export function shelter(p,x,z,south,placeSeats){
 const q=group(p)
 q.rotation.y=-PI/2
 const metal=finish('bronze','#adb6ae'),rubber=finish('rubber','#263c46')
 const blue=finish('enamel',navy),trim=finish('enamel',gold),paint=finish('enamel',sea)
 const oak=finish('timber','#a97648')
 const pane=glassPane({color:'#74aabc',opacity:.24,transparent:true,side:T.DoubleSide,roughness:.17,metalness:.29,depthWrite:false})
 pane.forceSinglePass=true
 box(q,6.008,.097,1.415,0,.041,0,rubber)
 box(q,5.985,.041,1.431,0,.105,0,metal)
 box(q,5.869,.034,1.343,0,.13,0,rubber)
 for(let j=0;j<3;j++)box(q,5.789,.011,.021,0,.151,.423+.094*j,metal)
 box(q,6.041,.668,.068,0,.402,-.668,blue)
 box(q,6.041,.081,.076,0,.749,-.662,trim)
 for(const i of [-1,1]){
  poster(q,2.837,.851,i*1.473,1.217,-.668,pane)
  box(q,.069,2.088,.066,i*2.945,1.064,.688,metal)
  box(q,.073,.797,1.377,i*2.971,.467,0,blue)
  box(q,.086,.04,1.39,i*2.975,.882,0,trim)
  poster(q,1.261,1.047,i*2.982,1.438,.009,pane,i*PI/2)
  box(q,.072,.126,1.388,i*2.959,2.01,.005,paint)
  for(let j=0;j<6;j++)box(q,.016,.579,.065,i*3.011,.473,-.501+.196*j,paint).rotation.x=.249
  beam(q,[i*2.945,1.216,.688],[i*2.945,2.073,-.327],.022,metal)
 }
 box(q,6.029,.087,.083,0,1.673,-.666,paint)
 box(q,6.052,.694,.068,0,1.926,-.461,blue).rotation.x=.696
 box(q,6.137,.108,1.349,0,2.181,.37,paint)
 box(q,6.111,.082,1.318,0,2.105,.349,blue)
 for(let j=-2;j<=2;j++){
  const x=j*1.47
  box(q,.075,1.699,.091,x,.883,-.666,metal)
  beam(q,[x,1.69,-.662],[x,2.109,-.296],.039,metal,7)
  box(q,.064,.054,1.341,x,2.056,.364,metal)
 }
 for(let j=0;j<9;j++)box(q,5.942,.016,.037,0,2.059,-.211+j*.112,oak)
 box(q,6.145,.27,.108,0,2.124,1.034,blue)
 box(q,6.133,.024,.111,0,2.26,1.037,trim)
 for(const s of [-1,1]){
  for(let i=0;i<6;i++)box(q,.073,.166,.024,(1.851+i*.148)*s,2.123,1.091,i<3?trim:paint).rotation.z=-.412*s
 }
 if(!south){
  const crest=canvasMat(1336,96,(g,w,h)=>{
   g.fillStyle=navy;g.fillRect(0,0,w,h)
   g.fillStyle=enamel;g.textAlign='center';g.font='900 74px Arial'
   g.fillText('A S T E R   F U T B O L   A K A D E M İ S İ',w*.5,75,w-41)
  },false)
  poster(q,3.278,.215,0,2.13,1.091,crest)
 }
 box(q,5.861,.038,.108,0,2.039,.796,flat('#eefaff',1.657))
 fixedLamp(scene,x-.553,1.919,z,4.9,3.943,{angle:PI/2,width:5.337,cone:.793})
 blob(q,0,.018,.132,8.205,2.842,.636)
 placeSeats(q)
 batch(q)
}
