import {T,PI,group,box,ell,cyl,mesh,beam,label,poster,mat,finish,canvasMat,batch,combineInterior,cos,sin} from './engine.js'
import {ball} from './props.js'
import {catalog,clubs} from './data.js'

const ink='#192c37',gold='#c49352',linen='#ffedc4'
function framedShirt(p,x,y,z,main,trim,name,num){
 const q=group(p,x,y,z),frame=finish('walnut','#d9a978')
 box(q,.79,.992,.065,0,0,0,finish('canvas','#203849'))
 for(const s of [-1,1]){
  box(q,.038,1.075,.091,s*.409,0,.01,frame,.008)
  box(q,.79,.042,.091,0,s*.517,.01,frame,.008)
 }
 const shirt=shirtPrint(main,trim,name,num)
 const cloth=new T.PlaneGeometry(.735,.841,32,9),a=cloth.attributes.position
 for(let j=0;j<a.count;j++){
  const u=a.getX(j),v=a.getY(j)
  a.setZ(j,.012*cos(u*39+v)+.004*sin(72*u-v*5))
 }
 cloth.computeVertexNormals()
 mesh(q,cloth,shirt,0,.014,.057)
 box(q,.261,.039,.008,0,-.46,.045,finish('bronze',gold))
}

export function shirtPrint(main,trim,name,num,signature){
 const shirt=canvasMat(576,630,(g,w,h)=>{
  const pts=[[205,9],[217,22],[245,33],[288,37],[331,33],[359,22],[371,9],[458,33],[574,163],[510,241],[466,204],[477,623],[99,623],[110,204],[66,241],[2,163],[118,33]]
  g.beginPath()
  for(const a of pts)g.lineTo(...a)
  g.closePath();g.clip()
  g.fillStyle=main;g.fillRect(0,0,w,h)
  g.fillStyle=trim
  for(let j=0;j<21;j++){
   g.globalAlpha=j%2?.08:.024
   g.fillRect(j*28,0,13,620)
  }
  g.globalAlpha=1
  for(let j=0;j<2;j++){
   g.save()
   if(j){g.translate(w,0);g.scale(-1,1)}
   g.strokeStyle=trim
   for(const [offset,thick] of [[0,18],[19,6]]){
    g.lineWidth=thick
    g.beginPath();g.moveTo(-13+offset,150-offset);g.lineTo(76+offset,249-offset);g.stroke()
    g.beginPath();g.moveTo(95+offset,200);g.lineTo(110+offset,644);g.stroke()
    g.beginPath();g.moveTo(98,47+offset);g.lineTo(213,13+offset);g.stroke()
   }
   g.restore()
  }
  g.fillStyle=trim;g.fillRect(0,595,w,9)
  g.beginPath();g.ellipse(288,0,88,48,0,0,PI);g.lineWidth=22;g.strokeStyle=trim;g.stroke()
  g.fillStyle=trim;g.textAlign='center'
  g.font='900 51px Arial';g.fillText(name,288,160,261)
  g.font='900 291px Arial';g.fillText(num,288,437,258)
  if(signature){
   g.save();g.translate(293,515);g.rotate(-.109)
   g.font='italic 600 40px "Segoe Script","Brush Script MT",cursive'
   g.fillText(signature,0,0,204)
   g.beginPath();g.moveTo(-93,18);g.quadraticCurveTo(47,-3,118,9);g.lineWidth=2.5;g.stroke()
   g.restore()
  }else{g.font='bold 19px Georgia';g.fillText('A S T E R   •   2 7',288,537)}
  const shade=g.createLinearGradient(0,0,w,0)
  for(const [f,a] of [[0,.22],[.08,.01],[.18,.27],[.26,.08],[.37,.01],[.72,.01],[.81,.29],[.86,0],[1,.18]])shade.addColorStop(f,'rgba(20,13,7,'+a+')')
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  for(let i=0;i<320;i++){
   g.fillStyle=i%2?'#0013230c':'#ffe6db13'
   g.fillRect(0,2*i,w,1)
  }
 },false,true)
 shirt.transparent=false;shirt.depthWrite=true;shirt.alphaTest=.42
 return shirt
}

function signedDisplay(q,x,y,z){
 const copper=finish('bronze','#edba71')
 cyl(q,.119,.144,.03,x,y+.017,z,copper,28)
 cyl(q,.094,.097,.034,x,y+.049,z,ink,28)
 ball(q,x,y+.16,z,.118).rotation.y=.27
 const glass=new T.MeshStandardMaterial({color:'#cfdfe4',roughness:.21,transparent:true,opacity:.08,depthWrite:false})
 box(q,.351,.312,.327,x,y+.154,z,glass).castShadow=false
 for(const i of [-1,1])for(const k of [-1,1])
  cyl(q,.0048,.0048,.315,x+i*.17,y+.154,z+k*.16,copper,6)
 box(q,.364,.014,.342,x,y+.314,z,copper)
 label(q,'İMZALI   •   €'+catalog.ball[3],.312,.07,x,y+.04,z+.168,ink,linen)
}
export function sportsCounter(parent,s,c){
 const q=group(parent),z=-s.depth+.35
 const iron=finish('enamel',ink),metal=finish('bronze',gold)
 const [,,shirt,trim]=clubs[c.club]
 const name=c.name.trim().split(' ').at(-1).toLocaleUpperCase('tr-TR')
 framedShirt(q,-1.029,1.988,z+.189,'#ece0bd','#1b4050','ASTER',7)
 framedShirt(q,0,2.122,z+.189,shirt,trim,name,c.num)
 framedShirt(q,1.029,1.988,z+.189,'#852f2c',linen,'RIHTIM',27)
 for(const side of [-1,1]){
  const display=group(q,side*1.604,1.254,-3.699)
  display.rotation.y=-side*PI/2
  box(display,2.932,2.53,.155,0,0,0,finish('clapboard','#3b4241',2,2))
  for(let j=0;j<4;j++){
   const y=-.768+j*.477
   box(display,2.867,.037,.238,0,y,.15,metal)
   for(let k=0;k<7;k++){
    const x=(k-3)*.396
    const paper=(k+j)%3===2?'#c06838':(k+j)%3===1?'#dacda6':'#314f57'
    box(display,.36,.229,.188,x,y+.138,.154,mat(paper,.83),.011)
    box(display,.374,.052,.204,x,y+.238,.154,mat(paper,.72),.007)
    box(display,.123,.056,.003,x-.083,y+.127,.249,linen)
    for(const u of [0,.011,.019,.034,.04,.05])box(display,.006,.035,.004,x-.131+u,y+.127,.251,ink)
   }
  }
 }
 const rail=finish('walnut','#e1b275')
 for(let j=0;j<3;j++){
  const y=.301+.394*j
  box(q,2.982,.048,.361,0,y,z+.111,rail)
  for(let i=-3;i<=3;i++){
   const x=i*.397
   if(j===2&&i){
    ball(q,x,y+.145,z+.101,.117)
    continue
   }
   for(let k=0;k<3;k++){
    const dye=['#10434f','#81372f','#dacbae','#344972','#617263'][(i+j+k+4)%5]
    box(q,.346,.079,.235,x,y+.061+.082*k,z+.124,mat(dye,.81),.023)
   }
  }
 }
 signedDisplay(q,.774,1.036,-2.921)
 box(q,2.334,.57,.026,0,.523,-2.497,iron,.018)
 box(q,2.251,.494,.021,0,.523,-2.472,metal)
 label(q,'VECTOR   SPORT',2.213,.453,0,.522,-2.451,ink,linen)
 const screen=group(q,-.81,1.234,-2.789)
 screen.rotation.x=.34
 label(screen,'HOŞ  GELDİN',.288,.107,0,0,0,'#173535','#a7edaa')
 for(const j of [-1,1])beam(q,[j*1.485,1.044,z+.211],[j*1.485,.166,z+.211],.022,metal)
 batch(q,true)
 combineInterior(q)
}
