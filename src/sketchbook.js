import {T,PI,V,group,box,cyl,poster,canvasMat,mat,batch,cos,sin} from './engine.js'
import {smooth} from './boarding.js'

const point=V(),tip=V(),wrist=V(),goal=V(),shaft=V(.572,-.471,.736).normalize()
function basis(x,z){
 const y=V().crossVectors(z,x.normalize()).normalize()
 return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z.crossVectors(x,y)))
}
const under=basis(V(.749,.611,-.204),V(.611,-.749,0))
const over=basis(V(-.745,.331,-.563),V(-.382,-.887,.167))
const rotation=new T.Quaternion(),inv=new T.Quaternion()
function place(o,panel,left,at,grip){
 const b=o.bones,s=left?'L':'R',fore=b[s+'Forearm']
 o.reach(b[s+'UpperArm'],fore,b[s+'Hand'],left?1:-1,at,1,0,.13,.621)
 panel.getWorldQuaternion(rotation).multiply(grip)
 fore.getWorldQuaternion(inv).invert().multiply(rotation)
 fore.rotateX(2*Math.atan2(inv.x,inv.w))
 b[s+'Hand'].quaternion.copy(fore.getWorldQuaternion(inv).invert()).multiply(rotation)
}
const size=.329,tall=.212
const navy='#274853',teal='#74a5a0'
function watercolour(g,w,h){
 g.fillStyle='#f5e9cc';g.fillRect(0,0,w,h)
 g.fillStyle='#e38a53';g.beginPath();g.arc(493,99,54,0,2*PI);g.fill()
 g.strokeStyle=navy;g.lineWidth=3
 g.beginPath()
 for(let j=0;j<22;j++){
  const x=j*29+25,y=196+13*sin(j)
  g.lineTo(x,y)
  g.lineTo(x,y-24);g.lineTo(x+14,y-38);g.lineTo(x+29,y-24);g.lineTo(x+29,214)
 }
 g.fillStyle='#af8769';g.fill();g.stroke()
 g.fillStyle=teal;g.fillRect(24,215,w-48,116)
 for(let j=0;j<95;j++){
  g.fillStyle=j%3?'#f1ebce83':'#1859694c'
  g.fillRect(25+Math.abs(sin(j*24.4))*537,224+cos(2.32*j)*38+49,13+25*cos(.18*j),1+j%3)
 }
 g.fillStyle=navy
 for(const x of [175,433])g.fillRect(x,64,10,152)
 g.fillRect(24,151,w-48,7)
 g.beginPath();g.moveTo(23,158);g.lineTo(180,65)
 g.quadraticCurveTo(309,197,438,65);g.lineTo(633,150);g.stroke()
 for(let j=0;j<18;j++){
  const t=(j+1)/19,y=65+264*t*(1-t)
  g.fillRect(180+258*t,y,1,153-y)
 }
 g.fillStyle='#fff4df';g.fillRect(108,214,115,39)
 g.fillStyle=navy;g.fillRect(92,251,154,11);g.fillRect(143,196,18,21)
 for(let j=0;j<8;j++)g.fillRect(115+j*13,222,8,18)
 g.font='italic 27px Georgia';g.fillText('Bebek',40,386)
}
function pencil(panel){
 const p=group(panel)
 cyl(p,.0041,.0041,.144,0,.086,0,mat('#c46532'),6)
 cyl(p,.0041,.001,.012,0,.008,0,'#cf9b6c',7)
 cyl(p,.001,.0002,.003,0,.0015,0,'#202629',7)
 cyl(p,.0043,.0042,.019,0,.148,0,'#efc56c',8)
 cyl(p,.0043,.0043,.007,0,.161,0,'#eb9580',8)
 batch(p)
 p.quaternion.setFromUnitVectors(V(0,1,0),shaft)
 return p
}

export function drawing(root,o){
 const panel=group(root)
 box(panel,.342,.23,.009,0,0,0,'#204339',.003)
 box(panel,.331,.217,.014,0,0,.006,'#ebe2c7',.002)
 box(panel,.304,.008,.001,0,.088,-.0049,'#b49b68')
 poster(panel,size,tall,0,0,.0136,canvasMat(658,424,watercolour,false))
 for(let j=0;j<21;j++)cyl(panel,.0021,.0021,.024,-.152+j*.0152,.106,.002,'#56432f',6)
 batch(panel)
 const pen=pencil(panel),b=o.bones
 return (t,c,notice)=>{
  const pause=Math.max(notice,smooth(sin(t*.91),.63,.95))
  const arc=t*1.353
  const x=.048+.058*sin(arc)+.019*sin(t*9.08)
  const y=-.025+.018*cos(t*3.18)+.011*sin(arc)
  o.tilt(b.Spine1,.11-.07*pause,.128,-.027)
  o.tilt(b.Head,.482-.343*pause+.031*sin(arc),-.082-.16*sin(arc),.032)
  panel.position.set(.012,1.212-.023*pause+.009*sin(t*2.07),.292)
  panel.rotation.set(-.89-.233*pause+.033*cos(arc),PI-.219+.075*sin(t*.65),.063,'YXZ')
  o.wrist(1,.529,.49,.6,1,.114,.37)
  place(o,panel,true,panel.localToWorld(point.set(-.216,-.088,-.022)),under)
  point.set(.241,.27,1).applyQuaternion(panel.quaternion)
  o.aim(b.LFinger0,b.LFinger01,point.x,point.y,point.z)
  point.set(.87,.37,.592).applyQuaternion(panel.quaternion)
  o.aim(b.LFinger01,b.LFinger02,point.x,point.y,point.z)
  pen.position.set(x+.058*pause,y-.051*pause,.014+pause*.048)
  // Keep the two fingertips straddling the shaft as the page tilts.
  goal.copy(pen.position).addScaledVector(shaft,.05)
  panel.localToWorld(goal)
  o.wrist(-1,.721,-.293,.34,1,.55,.44)
  panel.getWorldQuaternion(inv).multiply(over)
  wrist.copy(goal).sub(tip.set(.116,.036,.028).applyQuaternion(inv))
  for(let j=0;j<2;j++){
   place(o,panel,false,wrist,over)
   b.RFinger12.getWorldPosition(tip)
   tip.lerp(b.RFinger02.getWorldPosition(point),.42)
   wrist.add(goal).sub(tip)
  }
 }
}
