import {T,PI,cam,group,box,ell,blob,flat,poster,canvasMat} from './engine.js'
import {clamp} from './data.js'
import {ball} from './props.js'

const {cos,sin}=Math
const point=new T.Vector3()
const relative=new T.Quaternion(),rotation=new T.Quaternion()
const grasps=[1,-1].map(s=>{
 const x=new T.Vector3(s*.71,.53,-.46).normalize()
 const z=new T.Vector3(.53,-s*.71,0).normalize()
 return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,z.clone().cross(x),z))
})
export function holdEdge(o,panel,s,gesture,edge=.267){
 const b=o.bones,side=s===1?'L':'R',palm=b[side+'Hand'],fore=b[side+'Forearm']
 // Four fingers support the back. The thumb reaches around the short
 // edge and touches the screen, clear of the moving magnets.
 point.set(-s*edge,-Math.min(.116,edge*.43),-.006)
 o.reach(b[side+'UpperArm'],fore,palm,s,panel.localToWorld(point),1,0,.17,.61)
 o.wrist(s,-s*.42,.52,.81,1,.22,.12)
 rotation.copy(o.root.quaternion).multiply(panel.quaternion).multiply(grasps[s===1?0:1])
 fore.getWorldQuaternion(relative).invert().multiply(rotation)
 fore.rotateX(2*Math.atan2(relative.x,relative.w))
 palm.quaternion.copy(fore.getWorldQuaternion(relative)).invert().multiply(rotation)
 const thumb=side+'Finger0'
 point.set(s*.25,.27,1).applyQuaternion(panel.quaternion)
 o.aim(b[thumb],b[thumb+'1'],point.x,point.y,point.z)
 point.set(s*.85,.49,.35-.19*gesture).applyQuaternion(panel.quaternion)
 o.aim(b[thumb+'1'],b[thumb+'2'],point.x,point.y,point.z)
 b[thumb+'2'].rotation.z=.14+.15*gesture
}
const width=.436,height=.26
function pitch(g,w,h){
 const grad=g.createLinearGradient(0,0,w,h)
 grad.addColorStop(0,'#173f45');grad.addColorStop(1,'#0e272d')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 g.fillStyle='#ffffff06'
 for(let j=0;j<10;j+=2)g.fillRect(0,h*j/10,w,h/10)
 g.strokeStyle='#84b7b6';g.lineWidth=3
 g.strokeRect(28,24,w-56,h-47);g.strokeRect(278,24,w-556,141)
 g.strokeRect(403,24,w-806,46)
 g.beginPath();g.arc(w/2,116,93,.557,Math.PI-.557);g.stroke()
 g.beginPath();g.arc(w/2,h-23,103,Math.PI,Math.PI*2);g.stroke()
 g.fillStyle='#ccdada';g.fillRect(w*.5-65,6,130,18)
}
export function printIssue(g,issue){
 const paper=g.createLinearGradient(0,0,1536,0)
 for(const [stop,colour] of [[0,'#e4dcc7'],[.25,'#fff8e9'],[.458,'#f5f0e2'],[.5,'#a19785'],[.54,'#f0e8d7'],[.8,'#fffdf6'],[1,'#ebe6d8']])paper.addColorStop(stop,colour)
 g.fillStyle=paper;g.fillRect(0,0,1536,960)
 g.textAlign='left';g.fillStyle='#ce4d2c';g.fillRect(64,60,106,113)
 g.fillStyle='white';g.font='italic 900 82px Arial';g.fillText('27',70,145)
 g.fillStyle='#133d3f';g.font='italic 900 62px Arial';g.fillText('TAKTİK',193,122)
 g.font='bold 29px Arial';g.fillText('SAHA NOTLARI    /    SAYI '+(issue.n+1),198,165)
 g.fillRect(64,209,624,5)
 g.font='bold 76px Georgia'
 const words=issue.title.split(' ')
 let line='',y=326
 for(const word of words){
  if(g.measureText(line+word).width>620){
   g.fillText(line,62,y);line='';y+=82
  }
  line+=word+' '
 }
 g.fillText(line,62,y)
 g.fillStyle='#ce4d2c';g.fillRect(64,487,115,10)
 g.fillStyle='#203736';g.font='43px Arial'
 issue.lines.forEach((line,i)=>g.fillText(line,65,596+i*57,610))
 g.font='bold 31px Arial';g.fillText('ORBIT    /    SPOR',65,901)
 g.fillText('POZİSYON ANALİZİ',837,83)
 g.fillStyle='#cf512b';g.fillText('01',1404,83)
 g.save();g.translate(835,107);g.scale(642/1024,744/610)
 pitch(g,1024,610)
 g.restore();g.fillStyle='#183b38';g.fillText('Pas rotanı seç.',835,903)
}
export function tablet(root,issue){
 const panel=group(root)
 let paper
 if(issue){
  for(const s of [1,-1]){
   box(panel,.234,.289,.005,.117*s,0,-.005,'#173f3c')
   box(panel,.229,.285,.011,.116*s,0,.002,'#e6dece',.002)
  }
  paper=canvasMat(1536,960,g=>printIssue(g,issue))
  poster(panel,.461,.285,0,0,.009,paper)
 }else{
  box(panel,.467,.29,.017,0,0,0,'#232c33',.008)
  box(panel,.459,.284,.011,0,0,.005,'#09101b',.005)
  poster(panel,width,height,0,0,.011,canvasMat(1024,610,pitch))
 }
 const dot=(radius,color,label)=>{
  const g=group(panel)
  const m=canvasMat(128,128,(q)=>{
   q.beginPath();q.arc(64,64,56,0,2*PI);q.fillStyle=color;q.fill()
   q.strokeStyle='#fff';q.lineWidth=6;q.stroke()
   if(label){
    q.font='bold 84px Arial';q.textAlign='center';q.fillStyle='#071827'
    q.fillText(label,64,93)
   }
  },true,true)
  poster(g,radius,radius,0,0,.013,m)
  return g
 }
 const players=[0,1,2].map(i=>dot(.038,'#c4ff59',i+1))
 const blockers=[0,1,2].map(()=>dot(.029,'#ec623d'))
 const routes=players.map(()=>box(panel,.00146,1,.0002,0,0,.012,flat('#6c8887')))
 const selection=box(panel,.039,.003,.001,0,0,.014,flat('#cbfc4d'))
 const sender=dot(.032,'#b5f455')
 if(issue){
  sender.position.x=.116
  for(const player of players)player.scale.setScalar(.81)
  for(const defender of blockers)defender.scale.setScalar(.78)
 }
 sender.position.y=-.083
 const sphere=ell(panel,.007,.007,.003,0,0,.017,flat('#ffffff'),12)
 return {panel,players,blockers,routes,sphere,selection,paper,edition:issue?.n}
}
// The board moves with the player's breathing. Resolve both wrists in
// board coordinates so the gesture remains aligned after a change of yaw.
export function studyView(world,w){
 const o=world.player,{root}=o
 const kit=w.issue?(world.gear.issue??=tablet(root,w.issue)):(world.gear.tablet??=tablet(root))
 studyPose(o,w,kit)
 const {panel}=kit
 const distance=Math.max(.475,.506/cam.aspect)
 const offset=cam.aspect>1.42&&innerWidth>985?.094:0
 cam.position.copy(panel.localToWorld(point.set(0,0,distance)))
 cam.up.set(0,1,0).applyQuaternion(panel.getWorldQuaternion(rotation))
 cam.lookAt(panel.localToWorld(point.set(offset,cam.aspect<.72?-.156:offset?-.015:-.067,0)))
 cam.up.set(0,1,0)
}

export function studyPose(o,w,kit){
 const {root,bones:b}=o
 if(w.issue&&kit.edition!==w.issue.n){
  printIssue(kit.paper.map.image.getContext('2d'),w.issue)
  kit.paper.map.needsUpdate=true;kit.edition=w.issue.n
 }
 const {panel,players,blockers,routes,sphere,selection}=kit
 const centre=w.issue?.116:0
 const boxWidth=w.issue?.191:width,boxHeight=w.issue?.222:height
 panel.visible=true;root.visible=true
 panel.position.set(0,1.26+.007*sin(w.age*2),.407)
 panel.rotation.set(-.934+.013*cos(w.age*2),PI,.008*sin(w.age*2.8),'YXZ')
 const kick=w.phase==='pass'?w.flight:0
 const selected=w.lanes[w.chosen]
 for(const [i,lane] of w.lanes.entries()){
  const x=(lane.x-.5)*boxWidth,y=(.5-lane.y)*boxHeight
  const route=routes[i]
  route.rotation.z=-Math.atan2(x,y+.083)
  route.scale.y=Math.hypot(x,y+.083)
  route.position.set(centre+x*.5,(y-.083)*.5,.012)
  players[i].position.set(centre+x,y,0)
  blockers[i].visible=lane.blocked
  blockers[i].position.set(centre+x*lane.depth,-.083+(y+.083)*lane.depth,0)
 }
 const end=players[w.chosen].position
 selection.position.set(end.x,end.y-.024,.014)
 const dist=kick*(selected.blocked?selected.depth:1)
 sphere.position.set(centre+(end.x-centre)*dist,-.076+(end.y+.076)*dist,.017)
 if(b){
  const gesture=w.phase==='pass'?sin(PI*clamp(w.time/.66,0,1)):0
  o.tilt(b.Head,.54,0,0)
  holdEdge(o,panel,1,0)
  holdEdge(o,panel,-1,gesture)
 }
}

export function jugglingView(world,w){
 const o=world.player,{root}=o
 const prop=world.gear.touch??={ball:ball(root,0,.11,.34,.11),shade:blob(root,0,.01,.34,.34,.23,.7)}
 jugglePose(o,w,prop)
}
export function jugglePose(o,w,prop){
 const {bones:b}=o
 const t=w.phase==='flight'?clamp(4.905*w.time/(w.vy+9.81*w.time),0,1):0
 const x=w.side*.134*cos(t*PI),z=.348+sin(t*PI)*.074
 prop.ball.visible=prop.shade.visible=true
 prop.ball.position.set(x,w.y,z)
 prop.ball.rotation.set(w.angle,w.angle*.3,0)
 prop.shade.position.set(x,.011,z);prop.shade.scale.set(.34+w.y*.08,.24+w.y*.07,1)
 if(!b)return
 const rise=w.phase==='flight'?Math.max(0,1-w.time/.25):w.phase==='lift'?w.time/.21:0
 const load=w.phase==='flight'&&w.vy<0?clamp((.84-w.y)*1.85,0,1):0
 const hit=w.phase==='finish'?Math.max(0,1-w.time/.42):0
 const hip=o.jointInRoot(b.Pelvis)
 o.actor.position.y+=.848-hip.y
 o.actor.position.x-=hip.x+w.side*.067*cos(t*PI)
 o.tilt(b.Head,.46-.196*w.y,0,0)
 o.tilt(b.Spine1,.069,0,-x*.45)
 for(const s of [-1,1]){
  const side=s>0?'L':'R'
  const swing=s===w.side?rise:Math.max(load,hit)
  o.plantFoot(s,s*.134,.105+.133*swing,.025+.219*swing,.22*swing,1)
  o.aim(b[side+'UpperArm'],b[side+'Forearm'],s*(.51+.126*swing),-1,s*x)
  o.aim(b[side+'Forearm'],b[side+'Hand'],s*.36,-1,.48)
 }
}
