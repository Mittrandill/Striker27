import {scene,PI,group,poster,box,beam,cyl,ell,floor,blob,batch,combineInterior,canvasMat,label,finish,flat} from './engine.js'
import {reflectingWall} from './facade-light.js'
import {fixedLamp} from './street-lights.js'
import {clad} from './house-fabric.js'
import {glassPane} from './surfaces.js'
import {precinct,frontDesk,triage,ambulanceBay,inHospital,inPolice} from './civic-sites.js'

const navy='#163048',blue='#195987',sea='#166361',ice='#d6e0dd',steel='#53636d'
const chalk='#f4eddb',gold='#efbd55',red='#a73538',coal='#27343a',wood='#af7546'

function shell(w,x,z,east=false){
 const root=group(scene,x,0,z),detail=group(root)
 const at=(u,v)=>east?[x+v,z-u]:[x+u,z+v]
 if(east)root.rotation.y=PI/2
 function wall(u,v,a,b,high=true){
  w.wall(...at(u,v),east?b:a,east?a:b,high)
 }
 function lamp(u,h,v,strength=5){
  const [x,z]=at(u,v)
  fixedLamp(scene,x,h,z,strength,5.66,{cone:.356})
 }
 const glass=glassPane({color:'#58899c',transparent:true,opacity:.275,depthWrite:false,roughness:.14,metalness:.39})
 function window(u,v,width,storey=0,open=false){
  const y=1.815+storey
  const skin=finish('enamel',east?navy:'#315661')
  const frame=box(root,width,1.917,.08,u,y,v,skin)
  const pane=box(root,width-.142,1.746,.038,u,y,v+.066,open?glass:finish('enamel',east?'#47677a':'#4e767d'))
  pane.castShadow=false
  if(open){
   // Clear glazing and the collision rail share the same sill.
   frame.scale.y=.084;frame.position.y=y+.932
   box(root,width,.132,.147,u,y-.941,v,skin)
   for(const side of [-1,1])box(root,.068,1.898,.118,u+side*(width/2-.034),y,v+.04,skin)
  }else for(let j=0;j<5;j++)box(detail,width-.176,.023,.024,u,y+.798-.12*j,v+.103,'#a5b4ad')
  box(root,width,.067,.137,u,y+.334,v+.068,skin)
  box(root,.054,1.782,.133,u,y,v+.069,skin)
  box(root,width+.134,.096,.264,u,y-.975,v+.069,finish('stone','#ede7d6'))
 }
 function portal(cx,v,wide,accent){
  for(const s of [-1,1]){
   const u=cx+s*(wide*.5+.044)
   box(root,.102,3.014,.178,u,1.508,v,accent)
   box(root,.069,.984,.058,u,1.146,v+.123,steel)
   for(const h of [.697,1.59])box(root,.053,.058,.18,u,h,v+.126,steel)
  }
  box(root,wide,.321,.083,cx,2.795,v,glass).castShadow=false
  box(root,wide,.071,.121,cx,2.568,v,accent)
  floor(root,wide-.19,.837,cx,.022,v-.462,finish('rubber','#344453'))
  for(let j=-4;j<=4;j++)box(detail,wide-.244,.006,.013,cx,.026,v-.436+.075*j,steel)
  lamp(cx,2.89,v+.286,4.98)
 }
 function shut(){
  batch(detail,true);combineInterior(detail);batch(root,true)
  return {root,detail,x,z}
 }
 return {root,detail,at,wall,lamp,window,portal,shut}
}

function cross(p,x,y,z,size,color){
 for(const k of [0,1])box(p,size*(k?.333:1),size*(k?1:.333),.073,x,y,z+(k?.007:0),color,.026)
}
function waiting(room,x,z,count,accent){
 const {detail:p,wall}=room,w=count*.643
 blob(p,x,.021,z,w*1.364,1.26,.57)
 wall(x,z,w+.05,.65,false)
 for(const s of [-1,1]){
  const u=x+s*(w/2-.241)
  box(p,.061,.434,.071,u,.226,z,steel)
  box(p,.091,.061,.517,u,.06,z,coal)
 }
 box(p,w-.14,.082,.096,x,.38,z,steel)
 for(let j=0;j<count;j++){
  const u=x+(j-(count-1)/2)*.643
  box(p,.589,.092,.512,u,.466,z+.013,finish('rubber',accent),.042)
  box(p,.564,.493,.097,u,.725,z-.227,finish('rubber',accent),.038).rotation.x=-.157
  box(p,.32,.028,.028,u,.854,z-.179,ice)
  const v=u-.306
  box(p,.041,.213,.044,v,.544,z+.061,steel)
  box(p,.063,.054,.316,v,.665,z+.018,coal,.019)
 }
}
function desk(room,x,z,w,title,accent){
 const {detail:p,wall}=room
 const timber=finish('timber',wood)
 wall(x,z,w+.12,.84,false)
 box(p,w,.948,.718,x,.49,z,accent)
 box(p,w+.096,.078,.838,x,.993,z,finish('marble',chalk))
 for(let j=0;j<12;j++)box(p,.033,.893,.036,x-w*.47+.061*j,.496,z+.375,timber)
 label(p,title,w*.53,.249,x+w*.098,.555,z+.367,accent,chalk)
 box(p,.32,.043,.213,x-.33,1.053,z,steel)
 box(p,.055,.218,.064,x-.33,1.151,z,coal)
 box(p,.684,.405,.076,x-.33,1.372,z+.043,coal,.016)
 box(p,.634,.355,.013,x-.33,1.372,z-.001,flat('#649da8',.69))
 box(p,.434,.022,.17,x-.32,1.043,z-.271,steel)
 for(let j=0;j<3;j++)box(p,.301,.032,.23,x+.34,1.048+.033*j,z+.042,j===1?navy:chalk).rotation.y=.063*j
 cyl(p,.064,.054,.143,x+.704,1.106,z-.057,steel)
 for(let i=0;i<4;i++)cyl(p,.009,.009,.235,x+.704+.019*i,1.171,z-.061,[gold,red,blue,navy][i],6).rotation.z=-.165*i
 blob(p,x,.023,z,w*1.42,1.46,.62)
}
function badge(p,x,y,z,width){
 const cloth=canvasMat(512,544,g=>{
  g.fillStyle=navy;g.fillRect(0,0,512,544)
  g.lineJoin='round'
  for(const [i,r] of [1,.891].entries()){
   g.save();g.translate(256,272);g.scale(r,r)
   g.beginPath();g.moveTo(-182,-160);g.lineTo(0,-231);g.lineTo(182,-160)
   g.lineTo(168,24);g.quadraticCurveTo(160,149,0,229);g.quadraticCurveTo(-160,149,-168,24);g.closePath()
   g.fillStyle=i?blue:gold;g.fill();g.restore()
  }
  g.fillStyle=chalk;g.textAlign='center';g.font='bold 41px Arial';g.fillText('A S T E R',256,182)
  g.fillStyle=gold;g.beginPath()
  for(let i=0;i<16;i++){
   const r=i%2?45:89,a=i*PI/8
   g.lineTo(256+r*Math.sin(a),292-r*Math.cos(a))
  }
  g.fill();g.fillStyle=navy;g.beginPath();g.arc(256,292,29,0,2*PI);g.fill()
  g.fillStyle=chalk;g.font='bold 32px Arial';g.fillText('27',256,304)
 },true)
 poster(p,width,width*1.062,x,y,z,cloth)
}
function patrolStation(w){
 const office=shell(w,40.31,-5.58,true)
 reflectingWall(scene,37.975,-5.58,4.67,9.4,3.74,'#c09273')
 const {root:q,detail:p,wall,window,portal,lamp}=office
 const brick=finish('brick','#bd8b68'),stone=finish('limewash','#e4d8bd'),roof=finish('oxide',navy)
 floor(q,9.4,4.67,0,.012,-2.335,finish('marble','#d6d4c5',4,2))
 wall(0,-4.582,9.37,.186)
 clad(q,9.37,3.741,.18,0,1.867,-4.58,stone)
 for(const s of [-1,1]){
  const x=s*4.579
  wall(x,-2.27,.184,4.54)
  clad(q,.178,3.73,4.54,x,1.854,-2.27,brick)
  for(let j=0;j<3;j++){
   const u=-.74-1.481*j
   box(q,.091,1.89,.987,x+.095*s,1.83,u,navy)
   box(q,.055,1.726,.868,x+.16*s,1.843,u,steel)
   for(const k of [-1,1])box(q,.039,1.862,.077,x+.195*s,1.819,u+k*.237,roof)
  }
  box(q,.071,.167,4.602,x+.182*s,.68,-2.26,navy)
  const u=2.866*s
  wall(u,-.037,3.58,.175)
  clad(q,3.578,.826,.188,u,.402,-.038,brick)
  clad(q,3.578,.88,.188,u,3.19,-.038,stone)
  window(u,.028,2.405,0,true)
  for(const v of [-1,1])clad(q,.59,3.59,.351,u+v*1.494,1.778,-.007,stone)
  for(let j=0;j<9;j++)box(q,.374,.111,.048,u+(j-4)*.371,.58,.087,j%2?chalk:blue)
  box(q,3.581,.123,.228,u,.162,-.019,navy)
  for(const a of [1.234,4.353]){
   box(q,.144,.453,.181,a*s,2.129,.211,coal)
   box(q,.151,.341,.176,a*s,2.129,.254,flat('#fff2c2',1.11))
  }
  box(q,3.41,.518,.292,s*2.864,3.144,.098,navy)
  lamp(s*2.71,2.831,.373)
 }
 portal(0,-.033,2.061,navy)
 box(q,9.64,.213,4.991,0,3.713,-2.243,roof)
 box(q,9.41,.406,4.746,0,4.012,-2.254,stone)
 box(q,9.66,.123,4.981,0,4.242,-2.254,roof)
 box(q,9.657,.047,4.903,0,3.555,-2.224,gold)
 box(q,4.33,.88,.352,0,3.396,.136,navy)
 label(q,'DOĞU KARAKOLU',3.26,.404,.314,3.413,.318,navy,chalk)
 badge(q,-1.632,3.416,.321,.698)
 label(q,'TRAFİK',1.552,.264,-3.231,3.139,.257,navy,chalk)
 label(q,'P O L İ S',1.51,.264,3.231,3.139,.257,navy,gold)
 box(q,2.989,.11,1.067,0,2.921,.384,navy)
 box(q,2.993,.067,.029,0,2.94,.924,gold)
 for(const s of [-1,1])beam(q,[s*1.221,3.151,.173],[s*1.221,2.928,.859],.022,steel)
 for(const side of [-1,1]){
  box(p,2.43,.078,.424,2.31*side,3.469,-2.38,flat('#f6f9ec',1.47))
  lamp(2.354*side,3.311,-2.112)
 }
 desk(office,-1.531,-2.69,2.824,'TRAFİK BÜROSU',navy)
 waiting(office,2.638,-3.848,4,blue)
 box(p,8.967,.854,.061,0,.439,-4.438,navy)
 box(p,8.957,.056,.088,0,.894,-4.419,wood)
 badge(p,-1.561,2.156,-4.466,1.071)
 label(p,'BİLDİRİMLER',2.145,.257,2.689,2.577,-4.47,navy,chalk)
 box(p,2.731,1.18,.093,2.689,1.805,-4.442,wood)
 for(let i=0;i<6;i++){
  box(p,.371,.714,.015,1.612+.43*i,1.802+.05*Math.sin(i*4),-4.387,chalk).rotation.z=.064*Math.cos(i*9)
  for(let j=0;j<6;j++)box(p,.267,.009,.011,1.61+.43*i,1.988-.082*j,-4.373,j?steel:blue)
 }
 w.hotSpot(precinct.x,precinct.z,'police','Trafik bürosu · Sicil ve kurallar',1.421)
 return office.shut()
}

function cot(room,x,z){
 const {detail:p,wall}=room
 const pale=finish('canvas','#d3edee'),sheet=finish('canvas',chalk)
 wall(x,z,2.236,.9,false)
 blob(p,x,.027,z,3.26,1.37,.58)
 for(const s of [-1,1]){
  box(p,.073,.716,.95,x+s*1.074,.632,z,steel,.032)
  box(p,.045,.419,.791,x+s*1.104,.713,z,ice,.027)
  for(const k of [-1,1]){
   const u=x+s*.89,v=z+k*.351
   cyl(p,.077,.077,.053,u,.106,v,coal,11).rotation.x=PI/2
   box(p,.061,.393,.064,u,.307,v,steel)
  }
  box(p,1.115,.069,.034,x+.137,.854,z+s*.479,steel,.014)
  for(let i=0;i<4;i++)cyl(p,.018,.018,.375,x-.364+.331*i,.644,z+s*.478,steel,6)
 }
 box(p,2.112,.11,.954,x,.478,z,steel)
 box(p,2.06,.183,.921,x,.619,z,sheet,.061)
 box(p,.47,.156,.692,x-.708,.776,z,pale,.065)
 box(p,.692,.082,.929,x+.671,.733,z,pale,.046)
 box(p,.097,.068,.949,x+.413,.749,z,sea)
 cyl(p,.019,.017,1.906,x-.861,1.04,z-.519,steel,8)
 box(p,.38,.032,.029,x-.851,1.964,z-.514,steel)
 box(p,.176,.296,.089,x-.749,1.766,z-.515,ice,.018)
}
function ward(w){
 const room=shell(w,112.65,-29.94)
 reflectingWall(scene,112.65,-32.643,17.684,5.417,9.99,'#eee8d8')
 const {root:q,detail:p,window,wall,portal,lamp}=room
 const facade=finish('limewash','#f9f5dc'),stone=finish('masonry','#c5c6b9'),trim=finish('enamel',sea)
 floor(q,17.684,5.417,0,.006,-2.703,finish('tiles','#b4c1be',8,2.6))
 wall(0,-5.31,17.681,.181)
 clad(q,17.676,3.69,.182,0,1.84,-5.31,facade)
 clad(q,17.671,6.42,5.432,0,6.778,-2.68,facade)
 for(const s of [-1,1]){
  const x=8.752*s
  wall(x,-2.655,.166,5.311)
  clad(q,.179,3.637,5.397,x,1.797,-2.666,stone)
  for(const u of [-.75,-2.68,-4.61]){
   for(let j=0;j<3;j++){
    const y=1.82+3.137*j
    box(q,.11,1.967,1.337,x+.087*s,y,u,sea)
    box(q,.044,1.816,1.181,x+.17*s,y,u,steel)
    box(q,.194,.106,1.421,x+.125*s,y-.962,u,ice)
    box(q,.138,.079,1.253,x+.165*s,y+.306,u,ice)
   }
  }
 }
 for(let j=0;j<8;j++){
  const x=(j-3.5)*2.155
  for(const h of [3.295,6.482]){
   window(x,.106,1.842,h)
   window(x,-5.502,1.823,h)
   box(q,.126,2.859,.411,x+.946,h+1.537,.152,trim)
  }
 }
 for(const h of [3.583,6.539,9.802]){
  box(q,17.959,.179,5.927,0,h,-2.657,sea)
  box(q,17.984,.059,5.901,0,h+.114,-2.642,chalk)
 }
 box(q,17.767,.534,5.718,0,10.139,-2.683,facade)
 box(q,18,.113,5.891,0,10.465,-2.688,steel)
 for(const x of [-6.86,4.46]){
  box(q,3.147,.624,1.895,x,10.817,-2.713,ice)
  for(let j=0;j<6;j++)box(q,2.947,.039,.056,x,10.633+.072*j,-1.756,steel)
 }
 // Covered ambulance entrance set into the footprint of the west wing.
 for(const [u,a,v] of [[-6.307,4.89,-1.473],[-.579,1.159,-1.473],[1.247,2.494,0],[6.831,3.838,0]]){
  wall(u,v,a,.182)
  clad(q,a,.863,.197,u,.423,v,stone)
  clad(q,a,.882,.202,u,3.151,v,facade)
  const pieces=a>3?2:1,b=a/pieces
  for(let j=0;j<pieces;j++)window(u+(j-(pieces-1)/2)*b,v+.027,b-.197,0,true)
  for(let j=0;j<=pieces;j++)box(q,.183,1.972,.251,u+(j-pieces/2)*b,1.862,v,ice)
 }
 wall(-.011,-.735,.211,1.498)
 clad(q,.197,3.514,1.524,0,1.736,-.719,stone)
 portal(-2.521,-1.46,2.607,red)
 portal(3.693,0,2.339,sea)
 for(const [u,v] of [[-8.19,-1.829],[-.374,-1.959],[7.829,-.611],[.513,-.694]]){
  box(q,.134,.522,.135,u,2.134,v+.847,flat('#ffefcc',1.12))
 }
 for(let j=0;j<3;j++){
  const x=2.276+j*.981
  box(q,1.063,.062,1.427,x,2.859,.542,trim)
  beam(q,[x,3.421,.177],[x,2.867,1.036],.021,steel)
 }
 box(q,8.814,.653,.395,4.384,3.246,.188,sea)
 label(q,'MERIDIAN   HASTANESİ',6.496,.573,4.042,3.253,.399,sea,chalk)
 cross(q,7.912,3.225,.418,.491,chalk)
 box(q,8.805,.657,.392,-4.413,3.246,.185,red)
 label(q,'ACİL    /    ER',3.537,.59,-2.622,3.232,.397,red,chalk)
 label(q,'24  SAAT',1.69,.312,-7.048,3.23,.399,red,chalk)
 box(q,2.114,6.175,.372,-.058,6.765,.26,trim)
 cross(q,-.064,8.436,.488,1.596,flat('#fff5df',1.3))
 label(q,'M',1.277,1.436,-.068,6.249,.461,sea,chalk)
 for(const side of [-1,1]){
  box(q,.744,1.202,.055,side*4.252,2.106,-5.167,ice)
  cross(q,side*4.252,2.207,-5.116,.58,red)
 }
 const a=ambulanceBay.x-112.65,b=ambulanceBay.z+29.94
 floor(q,8.37,3.137,-4.455,.01,.317,finish('brushed','#a7a596',2,1))
 for(const s of [-1,1]){
  box(q,6.645,.009,.084,a,.017,b+s*1.264,chalk)
  box(q,.086,.009,2.612,a+3.272*s,.017,b,chalk)
 }
 for(let i=0;i<15;i++)box(q,.88,.009,.087,-7.391+.394*i,.017,b,red).rotation.y=.699
 box(q,3.385,.012,.521,-3.216,.018,b,red)
 label(q,'A M B U L A N S',3.341,.493,-3.216,.027,b,red,chalk).rotation.x=-PI/2
 desk(room,3.584,-3.161,3.234,'HASTA KABUL',sea)
 waiting(room,6.928,-4.686,4,sea)
 for(const x of [-6,-2.39,2.456,6.857]){
  box(p,2.723,.081,.462,x,3.387,-2.797,flat('#f1fff9',1.44))
  lamp(x,3.219,-2.697,4.628)
 }
 lamp(-4.177,2.937,.198)
 lamp(4.137,2.955,.42)
 box(p,17.38,.92,.102,0,.48,-5.154,'#7fb4ad')
 box(p,17.38,.093,.149,0,.948,-5.133,sea)
 for(const x of [-4.907,-.46,4.228])box(p,.095,.012,3.28,x,.018,-2.404,sea)
 for(const x of [-6.916,-.048])cot(room,x,-4.113)
 label(p,'ACİL MÜDAHALE',2.87,.322,-2.318,2.579,-5.176,red,chalk)
 label(p,'MERIDIAN',2.16,.352,2.329,2.524,-5.176,sea,chalk)
 for(const x of [-6.766,.129]){
  box(p,.886,.602,.117,x,1.82,-5.115,coal,.031)
  const trace=canvasMat(384,224,g=>{
   g.fillStyle='#12242b';g.fillRect(0,0,384,224)
   g.strokeStyle='#47deb7';g.lineWidth=3;g.beginPath()
   for(let i=0;i<264;i++){
    const d=i%87
    g.lineTo(12+i,104-57*Math.exp(-(((d-39)/2)**2))+23*Math.exp(-(((d-42)/2)**2))-6*Math.sin(d*.175))
   }
   g.stroke();g.fillStyle='#47deb7';g.font='bold 47px Arial';g.fillText('72',304,82)
   g.fillStyle='#7bb8e4';g.fillText('98',304,176)
  })
  poster(p,.824,.493,x,1.824,-5.052,trace)
  beam(p,[x-.196,1.529,-5.089],[x-.33,.91,-5.035],.008,coal)
 }
 w.hotSpot(frontDesk.x,frontDesk.z,'hospital','Meridian · Hasta kabul',1.368)
 w.hotSpot(triage.x,triage.z,'emergency','Acil servis · Muayene',1.307)
 return room.shut()
}

export function services(w){
 const district=[patrolStation(w),ward(w)]
 return (c,warm)=>{
  for(const b of district){
   const d=(b.x-c.x)**2+(b.z-c.z)**2
   b.root.visible=d<13924
   b.detail.visible=d<1280
  }
  const hospital=inHospital(c.x,c.z)
  if(hospital||inPolice(c.x,c.z)){
   w.shopLight.position.set(hospital?Math.max(105.67,Math.min(c.x,119.44)):38.148,2.971,hospital?-32.432:-5.265)
   w.shopLight.color.set(hospital?0xf3fff9:0xfff1da)
   w.shopLight.intensity=6.998+4.26*warm
  }
 }
}
