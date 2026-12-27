import {T,PI,sin,cos,box,group,beam,mat,finish,flat,poster,canvasMat,mesh,cyl,ell,batch,random} from './engine.js'
import {taps} from './drinks.js'

// In the back worktop's coordinate frame. The service view and the room
// use the same drip tray, nozzle heights and station spacing.
export const spoutZ=-6.493,trayY=1.046,spoutY=1.291,pitch=.323
export const dialHeight=1.509,dialOffset=.522,front=-6.423

function fascia(station){
 const face=canvasMat(2048,316,(g,w,h)=>{
  const dark='#0d3732',ivory='#fff0c9',gold='#d5a460'
  const shade=g.createLinearGradient(0,0,0,h)
  const colors=station?['#301812','#914834','#722f26','#361818']:['#092621','#245449','#133d38','#071d21']
  for(const [t,tint] of [[0,colors[0]],[.14,colors[1]],[.48,colors[2]],[1,colors[3]]])shade.addColorStop(t,tint)
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  g.lineWidth=4;g.strokeStyle=gold;g.strokeRect(8,8,w-16,h-16)
  g.lineWidth=1.5;g.strokeRect(16,16,w-32,h-32)
  g.textAlign='center'
  g.font='bold 56px Georgia';g.fillStyle=ivory
  g.fillText(station?'P E R O N':'B A Y',1024,91)
  g.fillStyle=gold;g.font='600 17px Arial';g.fillText(station?'A S T E R   G A R I':'A S T E R     •     1 9 8 7',1024,122)
  g.fillRect(671,71,184,3);g.fillRect(1193,71,184,3)
  for(let i=0;i<3;i++){
   g.fillStyle=ivory;g.font='bold 38px Georgia'
   g.fillText(taps[i],1024+(i-1)*500,267)
   g.fillStyle=gold;g.fillRect(963+(i-1)*500,282,122,1)
  }
  for(let k=0;k<18500;k++){
   g.fillStyle=k%6?'#ffedbf0e':'#0b120e42'
   g.fillRect(w*random(k*7),h*random(k+82),1+random(k+24)*5,.84)
  }
  for(const side of [-1,1]){
   g.save();g.translate(1024+side*808,158)
   function ring(radius,ink){g.fillStyle=ink;g.beginPath();g.arc(0,0,radius,0,2*PI);g.fill()}
   ring(123,dark);ring(116,gold);ring(108,'#46321c');ring(105,ivory)
   for(let j=0;j<=50;j++){
    const a=(j/50-.5)*4.62
    g.save();g.rotate(a);g.fillStyle=j>41?'#b03d24':dark
    g.fillRect(j%5===0?-2:-1,-98,j%5===0?4:2,j%5===0?20:10)
    g.restore()
    if(j%10===0){
     g.fillStyle=dark;g.font='bold 21px Georgia'
     g.fillText(side>0?j*2:j/5,65*sin(a),7-65*cos(a))
    }
   }
   g.font='bold 19px Georgia';g.fillText(side===1?'°C':'bar',0,39)
   if(station){
    g.save();g.rotate(side>0?1.912:1.743)
    g.fillStyle='#ac3523';g.fillRect(-3.8,-89,7.6,108);g.restore()
   }
   ring(7,dark);g.restore()
  }
 },false)
 face.roughness=.335;face.metalness=.14
 return face
}
export function espressoMachine(p,far,base,station=false){
 const q=group(p)
 const brass=finish('bronze','#d39f60'),steel=mat('#bac5cb',.24,.74)
 const body=mat(station?'#80372c':'#123f38',.265,.37),dark=mat('#161b1b',.34),china=mat('#f9e8c5',.27)
 box(q,1.39,.661,.568,0,1.308,-6.976,body,.044)
 box(q,1.365,.221,.296,0,dialHeight,-6.58,brass,.018)
 box(q,1.342,.012,.273,0,1.398,-6.585,dark,.003)
 // Even from across the street the brass dials and wordmark are visible.
 poster(base,1.324,.204,0,dialHeight,front,fascia(station))
 const distant=ink=>mat(ink,.77)
 if(far)box(far,1.39,.661,.568,0,1.308,-6.976,distant('#123f38'))
 if(far)box(far,1.365,.221,.296,0,dialHeight,-6.58,distant('#d39f60'))
 if(far)box(far,1.4,.06,.345,0,1.015,-6.557,distant('#b69876'))
 box(q,1.4,.056,.345,0,1.011,-6.557,brass,.012)
 box(q,1.369,.012,.304,0,1.028,-6.552,dark,.005)
 for(let i=-33;i<=33;i++)box(q,.011,.012,.283,.02*i,trayY-.006,-6.548,steel,.002)
 for(const side of [-1,1]){
  box(q,.091,.393,.189,.629*side,1.216,-6.623,body,.021)
  box(q,.044,.355,.013,.629*side,1.216,-6.521,brass,.006)
  for(const y of [1.081,1.355])ell(q,.006,.006,.005,.629*side,y,-6.51,steel)
  for(let i=0;i<3;i++){
   const x=side*(.542-.121*i)
   if(far)cyl(far,.049,.036,.071,x,1.679,-6.788,distant('#f9e8c5'),8)
   cyl(q,.049,.036,.071,x,1.679,-6.788,china,24)
   cyl(q,.042,.042,.002,x,1.715,-6.788,dark)
   mesh(q,new T.TorusGeometry(.022,.004,6,18),china,x+.043,1.681,-6.782)
  }
  beam(q,[.65*side,1.628,-6.761],[.65*side,1.709,-6.761],.009,brass)
 }
 beam(q,[-.65,1.704,-6.761],[.65,1.704,-6.761],.009,brass)
 for(let i=0;i<3;i++){
  const x=(i-1)*pitch
  if(far)cyl(far,.075,.05,.102,x,1.344,spoutZ,distant('#ae835b'),8)
  if(far)beam(far,[x,1.337,spoutZ],[x+.196,1.337,spoutZ+.169],.021,distant('#713821'),5)
  for(const [r,y,h,m] of [[.075,1.389,.022,steel],[.065,1.366,.039,brass],[.069,1.337,.021,dark],[.049,1.32,.018,steel],[.012,1.301,.02,brass]])
   cyl(q,r,r,h,x,y,spoutZ,m,24)
  for(const s of [-1,1])cyl(q,.018,.018,.005,x+s*.097,1.395,spoutZ,flat('#ffdeb1',2.4),12)
  beam(q,[x+.018,1.337,spoutZ+.022],[x+.098,1.337,spoutZ+.088],.013,brass)
  beam(q,[x+.078,1.337,spoutZ+.071],[x+.196,1.337,spoutZ+.169],.021,finish('walnut','#99512d'))
  ell(q,.021,.021,.021,x+.196,1.337,spoutZ+.169,dark)
  const sw=group(q,x,1.504,front);sw.rotation.x=PI/2
  for(const [r,y,h,m] of [[.024,0,.009,brass],[.019,.008,.012,dark],[.011,.014,.003,china]])cyl(sw,r,r,h,0,y,0,m,26)
 }
 batch(q,true)
}
