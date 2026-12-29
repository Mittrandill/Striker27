import {T,mesh,group,scene,box,cyl,beam,flat,mat,PI,cos,sin,batch,label,blob,glow,poster,canvasMat} from './engine.js'
import {car,driver,movingLights} from './vehicles.js'

const ink='#122733',cream='#f6f7ee',trim='#e72f23',blue='#175fa5'
const tire='#191c20',rim='#d6d7d5',green='#107165',gold='#ffb734'

import {servicePlates,assignVehicle} from './transport.js'
export {servicePlates}
function lightBar(q,x,y,police=false){
 const bracket=group(q,x,y,0),flashes=[]
 for(const s of [-1,1]){
  box(bracket,.199,.054,.136,0,.023,s*.536,ink,.018)
  box(bracket,.235,.102,.523,0,.118,s*.425,police&&s===1?'#b82126':'#1957ad',.029)
  const light=group(q,x,y+.121,s*.424)
  const hue=police&&s===1?'#ff3015':'#368aff'
  box(light,.242,.101,.519,0,0,0,flat(hue,4.35),.021)
  glow(light,0,.076,0,1.98,.741,hue,.86)
  light.visible=false;flashes.push(light)
 }
 box(bracket,.243,.036,1.46,0,.059,0,ink,.015)
 box(bracket,.228,.1,.331,0,.117,0,cream)
 batch(bracket)
 return (active,clock)=>{
  const t=clock%1.16
  flashes[0].visible=active&&t<.31
  flashes[1].visible=active&&t>.58&&t<.89
 }
}

export function patrolCar(){
 const model=car(scene,5,false,false,{id:811,paint:5,plate:servicePlates[811]})
 const d=model.userData
 const plate=group(model)
 d.flash=lightBar(model,-.04,1.467,true)
 for(const s of [-1,1]){
  const panel=group(plate,-.198,.731,s*.911)
  panel.rotation.x=-s*.066
  box(panel,2.03,.328,.032,0,0,0,blue,.016)
  label(panel,'POLİS',1.03,.299,0,.004,s*.02,blue,cream,s<0?PI:0)
  for(const j of [-1,1])for(let i=0;i<4;i++){
   box(panel,.101,.094,.013,j*(.59+i*.103),.05*(i%2?1:-1),s*.02,cream)
  }
  box(panel,1.98,.027,.029,0,-.217,.007*s,gold)
 }
 batch(plate,true)
 return model
}

function axle(p,x,z,wheels){
 const mount=group(p,x,.369,z),hub=group(mount),s=Math.sign(z)
 hub.userData.radius=.369
 for(const [r,d,h,m] of [[.366,0,.209,tire],[.32,.088,.063,'#262c2d'],[.239,.112,.034,rim],
   [.202,.134,.018,'#6b747c'],[.104,.141,.027,rim],[.067,.159,.019,ink]]){
  cyl(hub,r,r,h,0,0,s*d,m,24).rotation.x=PI/2
 }
 for(let i=0;i<8;i++){
  const a=i*PI/4
  box(hub,.127,.047,.019,.151*cos(a),.151*sin(a),s*.143,rim,.01).rotation.z=a
  cyl(hub,.012,.012,.015,.079*cos(a),.079*sin(a),s*.161,ink,6).rotation.x=PI/2
 }
 batch(hub)
 wheels.push(hub)
 if(!scene.userData.contacts)blob(p,x,.009,z,1.17,.79,.89)
}
function arch(body,x,s,shell){
 const lip=new T.TorusGeometry(.396,.039,6,20,PI+.12)
 mesh(body,lip,ink,x,.375,.982*s).rotation.z=-.06
 cyl(body,.405,.405,.013,x,.391,.78*s,tire,22).rotation.x=PI/2
 const top=new T.Shape()
 top.moveTo(-.452,.82);top.lineTo(.452,.82);top.lineTo(.452,.37)
 top.absarc(0,.37,.405,0,PI,false);top.lineTo(-.452,.37)
 const g=new T.ExtrudeGeometry(top,{bevelEnabled:false,depth:.124,curveSegments:12})
 mesh(body,g,shell,x,0,s===1?.868:-.992)
}
function chair(p,x,z){
 box(p,.42,.613,.461,x-.148,1.141,z,'#293942',.068).rotation.z=.095
 box(p,.137,.283,.349,x-.18,1.521,z,'#374654',.047)
 box(p,.463,.14,.492,x+.09,.838,z,'#334757',.048)
}
function medicBadge(){
 return canvasMat(224,224,q=>{
  q.translate(112,112);q.fillStyle='#124c90'
  for(let j=0;j<3;j++){
   q.fillRect(-31,-101,62,202)
   q.rotate(PI/3)
  }
  q.rotate(PI);q.strokeStyle='#f5faff';q.lineWidth=10;q.lineJoin='round'
  q.beginPath();q.moveTo(-68,0);q.lineTo(-28,0);q.lineTo(-9,-41);q.lineTo(10,41);q.lineTo(27,0);q.lineTo(68,0);q.stroke()
 },false,true)
}

// The lower deck carries the wheel wells and running boards. Above the
// beltline the shuttle has actual windows, the rescue unit a patient bay.
export function van(rescue=false,id=rescue?814:815){
 const q=group(scene),length=rescue?5.43:5.96,half=length/2
 const d=q.userData={ownerId:id,plateText:servicePlates[id],length,width:2.04,height:2.576,wheels:[]}
 assignVehicle(q,id,rescue?[813]:[])
 q.name=rescue?'Meridian':id===815?'27A':'27G'
 const body=group(q),inside=group(q),details=group(q),rear=-half+.062
 const paint=mat(rescue?'#f3f2eb':'#f4efe2',.271,.28)
 const band=mat(rescue?trim:green,.239,.31)
 const bumper=mat('#252b31',.574,.17)
 const glass=new T.MeshStandardMaterial({color:'#557788',roughness:.084,metalness:.21,transparent:true,
  depthWrite:false,opacity:.391,envMapIntensity:1.66,side:T.DoubleSide})
 glass.forceSinglePass=true
 const frontAxle=half-.921,rearAxle=rear+1.031,seat=half-1.494
 const cabin=half-1.071,split=seat-.557
 const backLen=split-rear,mid=rear+backLen/2
 const dark=mat('#334854',.185,.36)
 const white=flat('#fff0cc',1.554)
 if(scene.userData.contacts)scene.userData.contacts.cars.push(q)
 else blob(q,0,.009,0,length*1.47,3.26,.94)
 box(body,length-.139,.252,1.586,0,.455,0,bumper,.079)
 if(rescue){
  for(const s of [-1,1])box(body,length-.093,.342,.173,0,.927,.909*s,paint,.032)
  box(body,1.833,.281,1.991,half-.967,.912,0,paint,.077)
 }else{
  box(body,length-.093,.281,1.991,0,.912,0,paint,.077)
  box(body,length-.34,.147,1.94,-.061,1.042,0,paint,.049)
 }
 box(body,length-1.394,.169,1.91,-.618,2.296,0,paint,.076)
 box(body,1.67,.145,1.318,-.685,2.415,0,paint,.05)
 for(let j=0;j<7;j++)box(details,.704,.009,.073,-.763,2.491,(j-3)*.141,ink)
 box(body,.963,.149,1.91,half-.545,1.124,0,paint,.052).rotation.z=-.157
 box(body,.917,.175,1.827,half-.459,.998,0,paint,.081)
 box(body,.233,.442,1.813,half-.237,.724,0,paint,.059)
 box(body,.162,.221,1.958,half-.079,.419,0,bumper,.057)
 box(body,.097,.298,.992,half-.074,.827,0,tire,.035)
 for(let j=0;j<4;j++)box(details,.035,.021,.952,half-.016,.753+j*.059,0,rim)
 box(body,.068,.099,.883,half-.047,.369,0,tire)
 cyl(body,.083,.083,.069,half-.006,.867,0,cream,20).rotation.z=PI/2
 box(body,.037,.044,.096,half+.024,.867,0,band)
 const front=cabin+.025
 const pane=box(body,.023,1.205,1.783,front,1.671,0,glass)
 pane.rotation.z=.445;pane.castShadow=false
 box(body,.578,.23,1.817,cabin-.009,1.118,0,ink,.071)
 box(body,.113,.219,1.857,cabin-.261,2.18,0,paint,.039).rotation.z=.247
 box(body,1.059,.12,1.921,seat-.251,2.249,0,paint,.048)
 const badge=rescue?medicBadge():null
 const doors=[]
 for(const s of [-1,1]){
  const side=s===1?0:PI
  for(const x of [rearAxle,frontAxle]){
   arch(body,x,s,paint)
   axle(q,x,.868*s,d.wheels)
  }
  for(const [a,b] of [[rear,rearAxle-.43],[rearAxle+.43,frontAxle-.43],[frontAxle+.43,half-.05]]){
   box(body,b-a,.424,.206,(a+b)/2,.598,.894*s,paint,.032)
   box(body,b-a,.108,.209,(a+b)/2,.384,.896*s,bumper,.03)
  }
  box(body,1.301,.287,.085,seat,1.174,.964*s,paint,.023)
  box(body,.117,.951,.138,split,1.744,.918*s,paint,.025)
  box(body,.118,.999,.119,front,1.683,.907*s,paint,.032).rotation.z=.452
  box(body,.147,.943,.078,split+.098,1.735,.954*s,bumper)
  const window=box(body,1.137,.896,.012,seat+.133,1.767,.937*s,glass)
  window.castShadow=false
  box(details,1.172,.061,.058,seat+.055,1.316,.979*s,ink)
  for(const x of [split,cabin+.326])box(details,.013,.864,.026,x,.888,s*.994,ink)
  box(details,.162,.038,.053,split+.17,1.196,1.016*s,ink,.017)
  beam(details,[front+.095,1.33,.884*s],[front+.159,1.534,1.147*s],.036,ink)
  box(details,.139,.31,.18,front+.147,1.559,1.156*s,bumper,.04)
  box(details,.012,.249,.135,front+.077,1.569,1.156*s,dark)
  box(details,.109,.041,.171,front+.17,1.531,1.179*s,gold,.014)
  beam(details,[front+.273,1.127,.529*s],[front+.245,1.196,.244*s],.017,ink)
  box(details,.025,.031,.674,front+.24,1.191,.443*s,ink)
  box(body,.106,.175,.398,half-.073,.87,.739*s,bumper,.051)
  box(body,.079,.111,.353,half-.034,.876,.739*s,white,.044)
  box(body,.084,.117,.079,half-.039,.881,.896*s,'#ff9526',.023)
  box(details,.037,.099,.172,half+.006,.438,.723*s,white,.023)
  box(body,.167,.178,.165,rear,.422,.909*s,bumper,.038)
  box(body,.132,1.781,.157,rear,1.383,.908*s,paint,.036)
  box(body,.055,.58,.125,rear-.056,.966,.919*s,tire,.041)
  for(const [k,t] of [trim,'#ef741b',cream,trim].entries())box(body,.039,.11,.101,rear-.083,.754+k*.135,.917*s,t,.021)
  const pane=group(q,rear,.01,.844*s)
  const centre=-.421*s
  box(pane,.091,1.731,.827,.001,1.369,centre,paint,.028)
  box(pane,.108,.639,.718,0,1.714,centre,bumper,.05)
  box(pane,.112,.565,.656,0,1.719,centre,dark,.036)
  box(pane,.124,.139,.827,0,1.049,centre,band)
  box(pane,.132,.063,.196,0,1.228,centre*.431,ink,.011)
  for(let j=0;j<3;j++)box(pane,.136,.139,.101,0,.757,centre+(j-1)*.213,s===1?gold:trim).rotation.x=.484*s
  if(rescue)label(pane,s>0?'ACİL':'112',.544,.176,-.07,.899,centre,null,blue,-PI/2)
  if(s===-1)label(pane,d.plateText,.539,.137,-.076,.602,centre,cream,ink,-PI/2)
  batch(pane);doors.push(pane)
  const start=rear+.075,span=backLen-.062
  if(rescue){
   box(body,span,1.26,.1,mid,1.683,.939*s,paint,.034)
   poster(body,.771,.771,mid-s*.839,1.728,1.008*s,badge,side)
   label(body,'AMBULANS',1.73,.348,mid+s*.546,1.859,1.008*s,null,trim,side)
   label(body,'MERIDIAN   /   112',1.61,.204,mid+s*.546,1.591,1.008*s,null,blue,side)
   box(body,span,.066,.031,mid,2.216,.979*s,band)
   label(body,'112',.563,.209,seat,.678,1.019*s,null,trim,side)
   for(let j=0;j<12;j++)box(body,.123,.113,.025,rear+.237+j*.25,.824,1.006*s,j%2?trim:'#e19421')
  }else{
   const pitch=span/3
   box(body,span,.287,.104,mid,1.174,.939*s,paint)
   box(body,span,.139,.078,mid,2.181,.918*s,paint)
   for(let i=0;i<3;i++){
    const x=start+(i+.5)*pitch
    box(body,.094,.907,.124,x-pitch/2,1.714,.933*s,ink,.021)
    box(body,pitch,.049,.06,x,1.304,.961*s,ink)
    const window=box(body,pitch-.069,.827,.015,x,1.717,.934*s,glass)
    window.castShadow=false
    box(details,pitch,.024,.02,x,1.919,.956*s,ink)
    chair(inside,x,-.604*s)
   }
   box(body,span,.331,.04,mid,.773,s*.988,band)
   label(body,'ASTER   /   '+q.name,1.823,.281,mid,.794,s*1.016,green,cream,side)
   box(body,span,.047,.029,mid,.551,s*.994,gold)
   if(s===1){
    for(const x of [split-.074,split-pitch])box(details,.022,1.804,.054,x,1.298,1.009,tire)
    box(details,.052,.209,.062,split-.219,1.124,1.023,bumper,.016)
    box(details,1.332,.049,.207,split-.686,.281,1.022,rim,.022)
   }
  }
  box(body,length-.612,.156,.046,-.186,1.036,.993*s,band)
  box(details,length-.769,.041,.046,-.228,.907,.991*s,rescue?gold:green)
  box(body,.234,.079,.082,rear+.252,2.192,.983*s,trim,.024)
 }
 box(body,.193,.121,2.032,rear,.407,0,bumper,.043)
 box(body,.196,.144,1.881,rear,2.279,0,paint,.047)
 box(body,.043,.043,.566,rear-.098,2.295,0,trim)
 for(const s of [-1,1])chair(inside,seat,s*.49)
 mesh(inside,new T.TorusGeometry(.174,.019,7,19),ink,seat+.348,1.302,-.464).rotation.y=PI/2
 box(inside,.119,.112,.183,seat+.342,1.292,-.465,ink,.011)
 if(rescue){
  box(body,backLen,.098,1.931,mid,.603,0,rim)
  box(body,.067,1.824,1.843,split,1.397,0,'#cfdee2')
  box(body,.056,.48,.828,split-.053,1.632,0,dark)
  for(const s of [-1,1]){
   box(inside,backLen-.341,.414,.332,mid,1.984,.701*s,'#c4dded',.034)
   box(inside,backLen-.493,.042,.086,mid,1.737,.661*s,white)
   box(inside,backLen-.521,.424,.294,mid,.889,.686*s,blue,.057)
  }
  d.flash=lightBar(q,split+.057,2.383)
 }else{
  box(body,.067,.281,1.689,front-.155,2.166,0,ink)
  label(body,q.name+(id===815?'    MIRA  ›  ALTIS':'    PINE  ›  GAR'),1.631,.196,front-.116,2.174,0,ink,gold,PI/2)
  for(const x of [rear+.505,mid,split-.21])beam(inside,[x,.714,.244],[x,2.243,.244],.016,gold)
 }
 batch(body);batch(inside);batch(details)
 d.cabin=inside;d.trim=details;d.rear=doors
 label(body,d.plateText,.557,.136,half+.015,.581,0,cream,ink,PI/2)
 if(rescue)label(body,'AMBULANS',1.056,.174,front-.138,2.189,0,cream,trim,PI/2)
 d.lights=movingLights(q,[half,.884,.732],[rear-.064,.894,.889])
 d.driver=driver(inside,[seat,1.613,-.483],id%3,id)
 if(rescue)d.medic=driver(inside,[seat,1.614,.49],1,813)
 return q
}
