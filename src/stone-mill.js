import {T,PI,group,scene,mesh,cyl,box,beam,ell,poster,blob,batch,canvasMat,finish,cos,sin,combineInterior} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {frosted,dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {mill} from './valley-layout.js'
import {millSails} from './mill-sails.js'

const copper=()=>finish('oxide','#31645a')
const bronze=()=>finish('bronze','#b38751')
const trim=()=>finish('stonework','#d7c292')
const blue=()=>finish('clapboard','#3e8992')
const teal=()=>finish('enamel','#23535d')

function casing(p){
 const cap=finish('marble','#f1debf'),crown=copper()
 const r=mill.r
 cyl(p,r+.1,r+.16,.429,0,.177,0,finish('masonry','#b89c72',13.36,.447),44)
 cyl(p,r-.015,r+.063,1.19,0,.879,0,finish('masonry','#d2c4ab',14.479,.902),44)
 cyl(p,r+.018,r+.006,.135,0,1.427,0,cap,44)
 cyl(p,3.241,r-.053,7.672,0,5.218,0,finish('limewash','#f3ebd6',9.284,3.131),44)
 for(const [y,d,a,b,m] of [[1.528,.11,3.722,3.737,teal()],[8.802,.312,3.318,3.319,trim()],
  [8.959,.14,3.56,3.431,crown],[9.111,.177,3.782,3.604,trim()],[9.211,.117,3.946,3.926,crown]])
  cyl(p,a,b,d,0,y,0,m,44)
 const roof=finish('tiles','#ffc298',10.283,2.864)
 const slope=new T.CylinderGeometry(.111,3.948,2.976,44,9,true)
 const uv=slope.attributes.uv
 // Narrow the upper courses to keep fired-clay shingles close in size.
 for(let j=0;j<uv.count;j++)uv.setX(j,.5+(uv.getX(j)-.5)*(1.-.68*uv.getY(j)))
 mesh(p,slope,roof,0,10.738,0)
 for(let j=0;j<22;j++){
  const a=2*PI*j/22
  beam(p,[3.95*sin(a),9.224,3.95*cos(a)],[.102*sin(a),12.244,.102*cos(a)],.038,finish('plaster','#a24e32'),7)
  const x=3.458*sin(a),z=3.458*cos(a)
  box(p,.161,.429,.46,x,8.884,z,crown).rotation.y=a
 }
 cyl(p,.079,.334,.491,0,12.241,0,crown,16)
 ell(p,.124,.137,.124,0,12.516,0,bronze())
 cyl(p,.016,.034,.603,0,12.921,0,crown)
}
function threshold(p){
 const q=group(p,0,0,3.783),brass=bronze(),dark=teal(),sill=trim()
 box(q,2.673,.139,.917,0,.051,.142,sill)
 box(q,2.41,.104,.643,0,.141,.072,finish('marble','#efddba'))
 box(q,1.982,2.568,.316,0,1.349,-.132,dark)
 const walnut=finish('clapboard','#25778b')
 for(let j=0;j<14;j++){
  const u=(j-6.5)*.123
  clad(q,.118,2.236,.115,u,1.334,.071,walnut,true)
  for(const h of [.546,1.958])cyl(q,.019,.019,.053,u,h,.188,brass,7).rotation.x=PI/2
 }
 for(const s of [-1,1]){
  clad(q,.264,2.482,.499,1.043*s,1.36,-.019,finish('marble','#f3dbb9'))
  for(const y of [.299,2.475])box(q,.342,.184,.531,1.041*s,y,.031,sill)
  for(const h of [.546,1.958])box(q,.827,.134,.054,.446*s,h,.158,dark)
  cyl(q,.083,.087,.042,.192*s,1.268,.167,brass).rotation.x=PI/2
  mesh(q,new T.TorusGeometry(.069,.013,6,18),brass,.192*s,1.202,.223)
  box(q,.154,.149,.056,.446*s,2.211,.157,dark).rotation.z=PI/4
 }
 box(q,2.789,.14,.841,0,2.613,-.054,sill)
 box(q,2.884,.109,.957,0,2.73,-.039,copper())
 const lintel=canvasMat(896,202,(g,w,h)=>{
  g.fillStyle='#225357';g.fillRect(0,0,w,h)
  g.strokeStyle='#e2bf81';g.lineWidth=5;g.strokeRect(9,9,w-18,h-18)
  g.textAlign='center';g.fillStyle='#fff0d7';g.font='bold 92px Georgia'
  g.fillText('YEL DEĞİRMENİ',w/2,105,767)
  g.fillStyle='#dfbd7a';g.font='bold 47px Georgia';g.fillText('C Y P R E S S     •     1 9 2 7',w/2,166,761)
 },false)
 box(q,1.863,.444,.326,0,3.136,-.075,brass)
 poster(q,1.799,.402,0,3.136,.092,lintel)
 for(const s of [-1,1]){
  const u=1.591*s
  beam(q,[u,2.24,-.873],[u,2.49,-.041],.041,dark)
  beam(q,[u,2.251,-.047],[u,2.511,-.047],.028,brass)
  dropLantern(q,u,1.907,-.041,1.319)
  fixedLamp(scene,mill.x+u,1.871,mill.z+3.819,8.822,5.897,{cone:.184})
 }
}
function windows(p){
 const metal=teal(),stone=trim(),paint=blue(),brass=bronze()
 for(let j=0;j<8;j++){
  const a=j*PI/4
  const y=j%2?4.626:6.24,r=3.863-y*.059
  const q=group(p,sin(a)*r,y,cos(a)*r)
  q.rotation.y=a
  box(q,1.336,1.664,.365,0,0,-.227,stone)
  box(q,1.181,1.516,.098,0,0,-.03,metal)
  box(q,.909,1.272,.066,0,.012,.021,frosted()).castShadow=false
  for(let k=-1;k<=1;k++){
   box(q,.051,1.482,.113,k*.474,0,.069,metal)
   box(q,.977,.058,.112,0,k*.415+.183,.069,metal)
  }
  for(const s of [-1,1]){
   const u=s*.898
   const cover=group(q,u,0,-.081)
   cover.rotation.y=s*.286
   clad(cover,.533,1.538,.123,0,0,0,paint,true)
   for(let j=-4;j<=4;j++)box(cover,.413,.089,.044,0,.143*j,.078,metal).rotation.x=-.391
   for(const h of [-.545,.546]){
    box(cover,.438,.046,.057,0,h,.11,brass)
    cyl(cover,.021,.021,.062,.14*s,h,.142,metal,6).rotation.x=PI/2
   }
   box(q,1.512,.134,.573,0,s*.816,-.085,stone)
  }
  if(j%2===0){
   fixedLamp(scene,mill.x+sin(a)*(r+.319),y+.183,mill.z+cos(a)*(r+.319),5.13,4.046)
  }
 }
}

export function stoneMill(w,parent){
 const p=group(parent,mill.x,0,mill.z)
 casing(p);threshold(p);windows(p)
 cyl(p,.517,.598,.715,0,mill.hub,3.484,teal(),16).rotation.x=PI/2
 cyl(p,.429,.436,.078,0,mill.hub,3.871,bronze(),16).rotation.x=PI/2
 // A static recessed lamp washes the pale lime, without lighting up
 // the field beyond it or adding another shadow map.
 for(const s of [-1,1]){
  for(const k of [-1,1]){
   const x=3.737*s,z=2.729*k
   cyl(p,.196,.237,.192,x,.069,z,teal())
   cyl(p,.151,.161,.027,x,.17,z,frosted(),12).castShadow=false
   fixedLamp(scene,mill.x+x,2.896,mill.z+z,11.48,6.72,{cone:.127})
  }
 }
 blob(p,0,.007,0,13.668,13.875,.874)
 flattenShell(p);batch(p);combineInterior(p)
 // Three solid bands follow the tower footprint, keeping the corners open.
 w.wall(mill.x,mill.z,7.68,4.04)
 w.wall(mill.x,mill.z,5.878,6.193)
 w.wall(mill.x,mill.z,3.634,7.818)
 w.wall(mill.x,mill.z+3.928,2.669,.872,false)
 return millSails(parent)
}
