import {PI,group,scene,box,cyl,beam,poster,finish,flat,label,batch,canvasMat} from './engine.js'
import {seats} from './stand-seats.js'
import {crest} from './club-insignia.js'
import {fixedLamp} from './street-lights.js'

const ink='#133147',sea='#0d777f',sand='#f9ecca',gold='#f1bf65'
function banner(slogan){
 return canvasMat(1648,136,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  for(const side of [0,1]){
   g.save()
   if(side){g.translate(w,0);g.scale(-1,1)}
   for(let j=0;j<7;j++){
    g.fillStyle=j<2?sea:j===2?gold:'#1d4c60'
    const k=j*41-64
    g.beginPath();g.moveTo(k,0);g.lineTo(k+26,0);g.lineTo(k+110,h);g.lineTo(k+84,h);g.fill()
   }
   g.restore()
  }
  g.textAlign='center';g.fillStyle=sand;g.font='italic 900 82px Arial';g.fillText(slogan,w*.5,95,1004)
 },false)
}
function canopy(q,ox,oz){
 const frame=finish('enamel',ink),teal=finish('enamel',sea),trim=finish('bronze','#b1915b')
 const steel=finish('enamel','#80969e'),timber=finish('timber','#aa7242'),white=finish('enamel',sand)
 const badge=crest(),lights=flat('#fff4df',2.15)
 const roof=(x)=>5.76+.074*x
 // The gutter is at the back, with a downpipe on both ends of the stand.
 box(q,6.457,.127,38,.43,roof(.43),0,finish('lining','#dfded1',4,20)).rotation.z=.074
 for(let j=0;j<12;j++){
  const x=-2.728+j*.563
  box(q,.054,.075,37.934,x,roof(x)-.095,0,j%2?steel:white)
 }
 for(let j=-9;j<=9;j++){
  const z=j*2.028
  box(q,6.401,.069,.045,.423,roof(.423)+.081,z,steel).rotation.z=.074
 }
 box(q,.221,.729,38,3.57,5.967,0,frame)
 box(q,.082,.072,38.062,3.7,5.627,0,trim)
 box(q,.134,.06,38.045,3.673,6.347,0,teal)
 box(q,.269,.136,37.976,-2.787,5.528,0,steel)
 for(const s of [-1,1]){
  const z=s*18
  box(q,6.437,.366,.136,.425,roof(.425),18.944*s,frame).rotation.z=.074
  box(q,6.4,.033,.045,.425,roof(.425)-.12,19.028*s,trim).rotation.z=.074
  cyl(q,.074,.077,5.508,-2.675,2.755,z,steel,10)
  for(const h of [.282,1.498,3.652,5.396])box(q,.301,.059,.178,-2.573,h,z,frame)
  for(const k of [6,17.744])poster(q,.519,.611,3.695,5.998,k*s,badge,PI/2)
  for(let i=0;i<13;i++){
   const c=i<3?trim:i<8?teal:steel
   box(q,.029,.477,.117,3.707,5.984,s*(12.659+.298*i),c).rotation.x=.252*s
  }
  label(q,'BATI TRİBÜNÜ',4.026,.408,3.692,5.987,9.371*s,ink,gold,PI/2)
 }
 label(q,'A S T E R    S P O R    K U L Ü B Ü',10.593,.596,3.692,5.998,0,ink,sand,PI/2)
 // One cantilever truss per mast. Endpoints are sampled from the
 // actual roof slope so a steep sideline camera cannot see a gap.
 for(let j=-3;j<=3;j++){
  const z=j*6
  box(q,.233,5.503,.242,-2.33,2.755,z,frame)
  box(q,.386,.397,.424,-2.33,.184,z,steel)
  box(q,.312,.492,.31,-2.33,4.941,z,teal)
  const at=(t,high)=>[-2.334+5.748*t,high?5.428+.426*t:4.638+1.081*t,z]
  beam(q,[-2.338,3.79,z],at(.356,false),.06,teal)
  for(const high of [true,false])beam(q,at(0,high),at(1,high),high?.079:.056,frame)
  for(let k=0;k<10;k++)beam(q,at(k/10,k%2===0),at((k+1)/10,k%2!==0),.03,teal,6)
  if(j===3)continue
  const centre=z+3
  box(q,.26,.134,4.358,1.427,5.12,centre,frame)
  box(q,.193,.038,4.252,1.427,5.047,centre,lights)
  for(const s of [-1,1])cyl(q,.024,.024,.513,1.427,5.413,centre+1.686*s,steel,7)
  fixedLamp(scene,ox+1.397,4.946,oz+centre,9.653,7.456,{angle:PI/2,width:4.176,cone:.865})
 }
 for(let k=0;k<4;k++)box(q,.107,.107,36.103,-2.307,2.622+k*.162,0,k===3?timber:frame)
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const z=s*(3+6*i)
   box(q,.062,.609,5.781,-2.234,3.172,z,frame)
   const text=['AYNI MAHALLE','BİRLİKTE OYNA','ASTER • FUTBOL'][i]
   poster(q,5.669,.474,-2.191,3.172,z,banner(text),PI/2)
  }
 }
}

// Four blocks of twelve seats with a continuous stepped aisle between
// them. The bounding wall still uses the original terrace footprint.
export function westStand(world,p,centre){
 const q=group(p,-42,0,0),concrete=finish('brushed','#d3d6cc',1.23,16.21)
 const steel=finish('bronze','#90a3ac'),rail=finish('enamel',ink)
 const stair=finish('tread','#8e9690'),lip=finish('enamel',gold)
 const ox=centre.x-42,oz=centre.z
 const landing=finish('brushed','#c6b9a6',1.23,18.726)
 box(q,1.424,.046,37.481,3.267,-.014,0,landing)
 for(const sign of [-1,1]){
  box(q,.05,.024,37.482,3.267+sign*.643,.009,0,rail)
  box(q,.052,.024,37.482,3.267+sign*.576,.009,0,lip)
 }
 seats(q)
 for(let j=0;j<5;j++){
  const x=2.3-j*.915,y=.31+j*.38
  box(q,.929,y,37,x,y*.5,0,concrete)
  box(q,.041,.069,37,x+.462,y-.036,0,rail)
  box(q,.059,.016,37,x+.438,y+.001,0,sand)
  for(const s of [-1,1])for(const k of [4.55,13.65]){
   const z=k*s
   box(q,.142,.081,7.52,x-.061,y+.254,z,rail)
   box(q,.326,.043,7.64,x-.053,y+.016,z,rail)
  }
  for(const m of [-1,0,1]){
   const z=9.1*m
   box(q,.431,.194,1.217,x+.69,y-.281,z,stair)
   for(const r of [0,1]){
    const h=y-.19*r
    box(q,.098,.023,1.236,x+.407+.44*r,h+.012,z,lip)
    box(q,.029,.054,1.246,x+.49+.418*r,h-.032,z,lip)
   }
  }
 }
 box(q,.683,1.83,36.998,-2.156,.915,0,concrete)
 for(const z of [-18.12,-9.1,0,9.1,18.12]){
  const end=Math.abs(z)>16
  const side=end?0:.545
  for(const k of end?[0]:[-1,1]){
   const u=z+k*side
   for(const j of [0,2,4]){
    const x=2.585-.915*j,y=.321+.38*j
    cyl(q,.027,.027,.987,x,y+.49,u,steel,8)
    cyl(q,.066,.074,.041,x,y+.024,u,rail,9)
   }
   for(const h of [1.277,.796])beam(q,[2.589,h,u],[-1.082,h+1.52,u],.033,rail)
   beam(q,[-1.082,2.798,u],[-2.34,2.798,u],.033,rail)
  }
 }
 for(let j=0;j<4;j++){
  const z=9.1*(j-1.5)
  box(q,.133,.412,1.574,-2.332,4.069,z,rail)
  label(q,'BLOK  '+(4-j),1.495,.324,-2.255,4.069,z,ink,sand,PI/2)
  for(const s of [-1,1])beam(q,[-2.33,3.406,z+.539*s],[-2.33,3.89,z+.539*s],.023,steel)
 }
 canopy(q,ox,oz)
 world.wall(ox,oz,5.6,37.1)
 batch(q)
}
