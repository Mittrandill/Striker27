import {PI,T,group,box,poster,cyl,ell,mesh,canvasMat,finish,sin,cos,batch,quality,beam} from './engine.js'
import {departure,timeText} from './train-clock.js'
import {surfaceWeather} from './weather-surfaces.js'

const white='#f5e8c0',brass='#c99851',teal='#1c514f',ink='#112d32'

function dialFace(){
 const face=canvasMat(768,768,g=>{
  g.translate(384,384)
  const glow=g.createRadialGradient(-44,-59,4,0,0,382)
  glow.addColorStop(0,'#fff9d5');glow.addColorStop(.72,'#f9e7be');glow.addColorStop(.94,'#ead39c');glow.addColorStop(1,'#9c6a3a')
  g.fillStyle=glow;g.beginPath();g.arc(0,0,381,0,2*PI);g.fill()
  for(const [r,line,c] of [[365,5,ink],[353,3,brass],[310,3,ink],[207,4,brass],[199,2,teal],[34,4,brass]]){
   g.strokeStyle=c;g.lineWidth=line;g.beginPath();g.arc(0,0,r,0,PI*2);g.stroke()
  }
  for(let i=0;i<60;i++){
   g.fillStyle=i%5?ink:'#9f572d'
   g.fillRect(i%5?-2:-6,-348,i%5?4:12,i%5?23:37)
   if(i%5===0){
    g.save();g.translate(0,-257);g.rotate(-i*PI/30)
    g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle'
    g.font='bold 84px Georgia';g.fillText(i/5||12,0,3);g.restore()
   }
   g.rotate(PI/30)
  }
  g.textAlign='center'
  g.fillStyle=ink;g.font='bold 36px Georgia';g.fillText('A S T E R',0,-95)
  g.fillStyle='#8b4d21';g.font='bold 24px Arial';g.fillText('H A T   2 7',0,131)
  wheel(g,0,79,.709,teal)
 },true,true)
 face.depthWrite=true;face.alphaTest=.58;face.transparent=false
 return face
}
// A winged wheel is repeated on the enamel signs, clock and railcars.
export function wheel(g,x,y,s,color){
 g.save();g.translate(x,y);g.scale(s,s)
 g.strokeStyle=g.fillStyle=color
 g.lineWidth=8;g.beginPath();g.arc(0,0,27,0,2*PI);g.stroke()
 g.beginPath();g.arc(0,0,8,0,2*PI);g.fill()
 for(let i=0;i<6;i++){
  g.rotate(PI/3);g.fillRect(-2.5,-26,5,26)
 }
 for(let j=0;j<3;j++)for(const k of [-1,1]){
  g.fillRect(k*36,-19+13*j,k*(83-21*j),7)
 }
 g.restore()
}
export function stationClock(parent){
 const p=group(parent,0,5.579,3.804)
 const gilt=finish('bronze',brass),green=finish('enamel',teal)
 const face=dialFace()
 for(const [r,z,m] of [[.816,0,green],[.773,.094,gilt],[.727,.113,green],[.041,.227,gilt]]){
  cyl(p,r,r,.113,0,0,z,m,quality?56:36).rotation.x=PI/2
 }
 mesh(p,new T.TorusGeometry(.749,.016,7,52),gilt,0,0,.156)
 poster(p,1.435,1.435,0,0,.174,face)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  ell(p,.012,.012,.011,.786*sin(a),.786*cos(a),.061,gilt,7)
 }
 batch(p)
 const hands=[60,720].map((period,i)=>{
  const arm=group(p,0,0,.235-i*.037)
  arm.userData.moving=true
  const len=i?.398:.566,w=i?.056:.037
  box(arm,w,len+.123,.017,0,len/2-.061,0,ink)
  box(arm,w*.216,len-.081,.013,0,len*.5,.011,gilt)
  box(arm,w*1.62,w*1.62,.026,0,len-.027,0,ink).rotation.z=PI/4
  cyl(arm,w*.649,w*.649,.022,0,-.109,0,ink,12).rotation.x=PI/2
  batch(arm)
  return {arm,period}
 })
 return date=>{
  for(const {arm,period} of hands)arm.rotation.z=-2*PI*(date%period)/period
  const day=surfaceWeather.value.w,v=1.42-.54*day
  face.color.setRGB(v,v*(.934+.066*day),v*(.782+.218*day))
 }
}

export function nameplate(p,title,x,y,z,w,h,{arrow=0,back=0,seal=false,shade=teal}={}){
 const ratio=w/h,height=Math.round(1424/ratio)
 const signFace=(legend)=>{
  const plate=canvasMat(1424,height,(g,width,H)=>{
   g.fillStyle=shade;g.fillRect(0,0,width,H)
   for(const edge of [7,14]){
    g.beginPath();g.roundRect(edge,edge,width-2*edge,H-2*edge,edge)
    g.strokeStyle=edge===7?brass:white;g.lineWidth=edge===7?7:3;g.stroke()
   }
   const pad=seal?247:0,end=arrow?174:0
   if(seal)wheel(g,158,H/2,.937,white)
   if(arrow){
    g.save();g.translate(width-105,H/2);g.rotate(arrow)
    g.strokeStyle=white;g.lineWidth=18;g.beginPath()
    g.moveTo(-59,0);g.lineTo(53,0);g.moveTo(3,-51);g.lineTo(54,0);g.lineTo(3,51);g.stroke();g.restore()
   }
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=white
   g.font='bold '+Math.round(H*.577)+'px Arial'
   g.fillText(legend,(width+pad-end)/2,H*.533,width-137-pad-end)
   for(const a of [36,width-36])for(const b of [35,H-35]){
    g.fillStyle=brass;g.beginPath();g.arc(a,b,6,0,2*PI);g.fill()
   }
  },false)
  plate.roughness=.517;plate.metalness=.044;plate.side=T.FrontSide
  plate.emissiveMap=plate.map;plate.emissive.setRGB(.133,.124,.098)
  return plate
 }
 const plate=signFace(title),sign=group(p,x,y,z)
 box(sign,w+.114,h+.097,.126,0,0,-.068,finish('enamel',ink),.021)
 box(sign,w+.047,h+.044,.069,0,0,-.031,finish('bronze',brass),.012)
 poster(sign,w,h,0,0,.005,plate)
 if(back)poster(sign,w,h,0,0,-.133,back===true?plate:signFace(back),PI)
 return plate
}

// The two frames look at the same canvas. A minute change is painted
// once, whether the player is in the concourse or in Platform Roasters.
export function departures(p,town,x=2.057,y=1.641,z=0,size=1){
 const gold=finish('bronze',brass),dark=finish('enamel',ink)
 const frame=group(p,x,y,z)
 frame.scale.setScalar(size)
 frame.rotation.y=-PI/2
 box(frame,2.559,1.536,.146,0,0,0,dark,.039)
 box(frame,2.502,1.477,.079,0,0,.057,gold,.022)
 box(frame,2.455,1.429,.062,0,0,.077,dark,.015)
 const display=town.departureDisplay??={board:canvasMat(896,512,()=>{}),minute:-1}
 const {board}=display
 board.toneMapped=false
 poster(frame,2.392,1.367,0,0,.116,board).name='train-timetable'
 for(const s of [-1,1]){
  for(const k of [-1,1])cyl(frame,.014,.014,.031,1.216*s,.698*k,.106,gold,8).rotation.x=PI/2
  beam(frame,[-1.143,.797*s,.107],[1.143,.797*s,.107],.017,gold)
 }
 return date=>{
  const now=Math.floor(date)
  if(now===display.minute)return
  display.minute=now
  const {arrives,parked,scheduled,waiting}=departure(now)
  const g=board.map.image.getContext('2d')
  const yellow='#ffbf5a',mint='#90e5ce',ivory='#f5e7ca'
  g.fillStyle='#101e22';g.fillRect(0,0,896,512)
  g.fillStyle='#224640';g.fillRect(0,0,896,99)
  wheel(g,95,49,.613,yellow)
  const text=(value,x,y,size,color,width=827)=>{
   g.fillStyle=color;g.font='bold '+size+'px Arial';g.fillText(value,x,y,width)
  }
  text('ASTER GARI',193,68,51,ivory)
  text(timeText(date),682,69,55,yellow)
  text('BANLİYÖ',35,172,43,ivory)
  text('27',276,172,44,yellow)
  text('PERON 1',598,172,37,mint)
  g.fillStyle='#57716e';g.fillRect(37,201,822,2)
  text('VARIŞ',36,259,27,mint)
  text('KALKIŞ',256,259,27,mint)
  text(timeText(arrives),35,324,51,ivory)
  text(timeText(scheduled),254,324,51,yellow)
  g.fillStyle='#25413d';g.beginPath();g.roundRect(461,224,399,115,12);g.fill()
  text(parked?'PERONDA':'YOLDA',485,267,33,mint)
  text((parked?'Kalkışa ':'Gelişe ')+waiting+' dk',484,316,36,yellow,341)
  g.fillStyle='#57716e';g.fillRect(37,363,822,2)
  text('27G',35,424,39,yellow)
  text('PINE YOLU',168,424,38,ivory)
  text('5 dk',744,426,38,mint)
  text('Ücretsiz otobüs aktarması',168,475,30,mint)
  for(let j=0;j<512;j+=5){g.fillStyle='#102a2a24';g.fillRect(0,j,896,1)}
  board.map.needsUpdate=true
 }
}
