import {PI,tau,group,canvasMat,poster,cyl,box,ell,batch,mat,finish,random} from './engine.js'
import {glazes,motifs,cleanName,contour} from './throwing.js'
import {glass} from './blue-hour.js'

const ink='#133d48',red='#a3321f'
export const sealAt=[-.091,0,.096]

// The image on the actual shop counter is traced from the turning, including
// the rows of coloured glass. The camera can read the pencil notes up close.
function draw(g,p,c){
 const {hex,detail}=glazes[p.glaze]
 g.fillStyle='#efdcb1'
 g.fillRect(0,0,512,704)
 g.lineWidth=1;g.strokeStyle='#526e7b35';g.beginPath()
 for(let i=0;i<704;i+=24){
  g.moveTo(i,0);g.lineTo(i,704);g.moveTo(0,i);g.lineTo(512,i)
 }
 g.stroke()
 for(let i=0;i<2919;i++){
  g.fillStyle=i%3?'#61361d14':'#fffde251'
  g.fillRect(512*random(i),704*random(i+289),1.4,1.4)
 }
 g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(22,22,468,660)
 g.fillStyle=ink;g.textAlign='center'
 g.font='bold 24px Arial';g.fillText('T O P R A K    /    № '+String(p.id).padStart(3,'0'),256,61)
 g.font='bold 43px Georgia';g.fillText(cleanName(p.name),256,120,406)
 g.strokeStyle=ink;g.lineWidth=5
 g.beginPath();g.moveTo(256-p.r.at(-1),265)
 g.bezierCurveTo(256-p.r.at(-1),125,256+p.r.at(-1),125,256+p.r.at(-1),265)
 g.stroke()
 g.fillStyle=hex;g.beginPath()
 const n=p.r.length-1
 for(let i=0;i<=n;i++)g.lineTo(256+p.r[i],515-254*i/n)
 for(let i=n;i>=0;i--)g.lineTo(256-p.r[i],515-254*i/n)
 g.closePath();g.fill();g.stroke()
 g.fillStyle=detail
 g.fillRect(256-p.r[n],271,p.r[n]*2,8)
 g.fillRect(158,491,196,8)
 for(let i=0;i<p.beads.length;i++){
  const tint=glass[p.beads[i]],v=[.49,.241,.751][i]
  const w=i?18:26,h=i?21:44,r=p.r[Math.round(v*n)]
  for(const side of [-1,0,1]){
   g.beginPath()
   for(let j=0;j<=32;j++){
    const [dx,dy]=contour(p.motif,tau*j/32)
    g.lineTo(256+r*side*.605+dx*w,515-254*v+dy*h)
   }
   g.closePath()
   g.fillStyle=tint.hex;g.fill()
   g.strokeStyle='#dda24f';g.lineWidth=4;g.stroke()
  }
 }
 g.fillStyle=ink;g.textAlign='right'
 g.font='italic bold 34px Georgia';g.fillText(c.name,453,603,224)
 g.font='bold 22px Arial';g.fillText(glazes[p.glaze].name+'  /  '+motifs[p.motif],451,646,253)
}
export function patternCard(){
 const root=group(),sheet=group(root)
 const paper=canvasMat(512,704,()=>{},false)
 const w=.276,h=.38
 box(sheet,w,.005,h,0,0,0,mat('#b18a67',.842))
 const page=poster(sheet,w,h,0,.0031,0,paper)
 page.rotation.x=-PI/2
 const seal=canvasMat(160,160,g=>{
  g.translate(80,80);g.rotate(-.245)
  g.lineWidth=5;g.strokeStyle=red;g.fillStyle=red
  for(const r of [74,65]){
   g.beginPath();g.arc(0,0,r,0,tau);g.stroke()
  }
  g.textAlign='center';g.font='bold 27px Arial';g.fillText('ONAY',0,-13)
  g.font='bold 57px Georgia';g.fillText('27',0,38)
  g.globalCompositeOperation='destination-out'
  g.fillStyle='#0009'
  for(let i=0;i<553;i++)g.fillRect(150*random(i+298)-75,150*random(i)-75,1.4,1.2)
 },true,true)
 const sealMark=poster(sheet,.081,.081,sealAt[0],.0038,sealAt[2],seal)
 sealMark.rotation.x=-PI/2
 const stamp=group(root)
 const base=finish('walnut','#713923'),brass=finish('bronze','#c38747')
 cyl(stamp,.045,.046,.014,0,.012,0,base,28)
 cyl(stamp,.042,.043,.005,0,.003,0,red,22)
 cyl(stamp,.029,.037,.012,0,.022,0,brass,18)
 cyl(stamp,.017,.012,.061,0,.055,0,base,20)
 ell(stamp,.024,.025,.024,0,.093,0,base,20)
 batch(stamp)
 root.visible=false
 return {root,sheet,stamp,sealMark,trace(piece,c){
  const g=paper.map.image.getContext('2d')
  draw(g,piece,c)
  paper.map.needsUpdate=true
  sealMark.visible=false
 }}
}
