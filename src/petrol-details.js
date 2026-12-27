import {PI,scene,box,beam,ell,cyl,finish,canvasMat,poster,batch,group,flat,blob} from './engine.js'
import {cord} from './cedar.js'
import {fixedLamp} from './street-lights.js'
import {price} from './maintenance.js'

const green='#076052',white='#fff6db',orange='#ffb52b'
const coating=()=>finish('enamel',green)
const yellow=()=>finish('enamel',orange)
const aluminium=()=>finish('polished','#b9c8c5')

function badge(wide){
 const width=wide?1024:512,height=wide?152:714
 const sign=canvasMat(width,height,(g,w,h)=>{
  g.fillStyle=green;g.fillRect(0,0,w,h)
  g.strokeStyle=orange;g.lineWidth=6;g.strokeRect(9,9,w-18,h-18)
  g.fillStyle=white
  g.textAlign='center';g.textBaseline='middle'
  g.font='900 italic 109px Arial'
  if(wide){
   g.fillText('B A Y    2 7',w*.53,h*.532)
  }else{
   g.fillText('BAY 27',w*.5,216)
   g.fillStyle=orange;g.fillRect(29,289,w-58,11)
   g.fillStyle='#09272a';g.fillRect(29,318,w-58,139)
   g.fillStyle=white;g.font='bold 58px Arial';g.fillText('95',98,394)
   g.fillStyle='#d7ffae';g.font='bold 73px monospace';g.fillText('€'+price.toFixed(2).replace('.',','),318,391)
   g.fillStyle=white;g.font='bold 62px Arial';g.fillText('MARKET',w/2,525)
   g.fillStyle=orange;g.fillText('SERVİS',w/2,622)
  }
  g.translate(wide?147:w*.5,wide?65:78)
  g.fillStyle=orange
  g.beginPath();g.arc(0,0,32,PI,PI*2);g.fill()
  for(const y of [17,34]){
   g.beginPath();g.moveTo(-94,y);g.bezierCurveTo(-35,y-28,31,y+23,94,y-3)
   g.lineWidth=7;g.strokeStyle=white;g.stroke()
  }
 })
 sign.color.setRGB(1.156,1.159,1.116)
 return sign
}
export function canopyFrame(parent){
 const p=group(parent),dark=coating(),metal=aluminium(),gold=yellow()
 const glow=flat('#fcf4d3',1.64)
 const strip=badge(true),pricePanel=badge(false)
 // The columns sit within the original collision footprint and leave
 // an uninterrupted lane on both sides of the two dispensers.
 for(const s of [-1,1]){
  const x=72.38+s*.252
  box(p,.038,2.336,1.826,x,4.944,3.65,metal,.017)
  poster(p,1.592,2.204,x+s*.022,4.944,3.65,pricePanel,s*PI/2)
  box(p,.048,.026,1.566,x,1.311,3.65,gold)
  for(let j=-3;j<=3;j++)box(p,.057,2.17,.083,x,2.537,3.65+j*.203,finish('enamel','#164c43'))
  box(p,.046,.074,1.631,x,3.749,3.65,gold)
  box(p,.042,.164,1.586,x,.066,3.65,metal)
  fixedLamp(scene,x+s*.198,4.986,3.65,1.861,4.182,{angle:s*PI/2,width:1.528,front:true})
  const v=-2.2+s*5.528
  box(p,16.897,.064,.093,82,4.649,v,metal)
  box(p,16.847,.067,.083,82,4.159,v,gold)
  box(p,16.847,.028,.089,82,4.114,v,glow).castShadow=false
  box(p,4.732,.763,.094,82,4.536,v+s*.071,dark,.035)
  poster(p,4.596,.686,82,4.535,v+s*.121,strip,s<0?PI:0)
  {
   const u=82+8.422*s
   box(p,.084,.106,11.064,u,4.183,-2.2,gold)
   box(p,.087,.064,11.064,u,4.649,-2.2,metal)
   box(p,.088,.029,11.064,u,4.117,-2.2,glow).castShadow=false
  }
  const c=82+6*s
  for(const h of [.267,1.372,3.739])box(p,.471,.063,.526,c,h,-2.25,metal)
  box(p,.777,.21,.837,c,3.969,-2.25,dark,.027)
  for(const d of [-1,1]){
   beam(p,[c,3.616,-2.25],[c,4.049,-2.25+1.22*d],.067,metal,7)
   const a=c+.349*s,z=-2.25+d*.421
   cyl(p,.052,.052,.659,a,.467,z,gold,10)
   cyl(p,.084,.082,.038,a,.164,z,metal,9)
   for(const h of [.484,.642])cyl(p,.054,.054,.066,a,h,z,dark,10)
   ell(p,.053,.057,.053,a,.797,z,gold,9)
  }
  box(p,.681,.072,.078,c,3.409,-1.976,dark)
  const u=82+5.42*s
  cord(p,[[u,.708,-2.02],[u+s*.14,.694,-2.02],[u+s*.174,.511,-2.02],[u+s*.131,.351,-2.03]],.014,finish('rubber','#222934'),13)
  cyl(p,.044,.044,.029,u-.082*s,.733,-1.967,metal,10).rotation.x=PI/2
  cyl(p,.039,.039,.033,u-.082*s,.733,-1.964,white).rotation.x=PI/2
  box(p,.011,.028,.008,u-.084*s,.746,-1.942,green).rotation.z=.436
 }
 // A matte, segmented soffit replaces the mirror-like ceiling.
 const ceiling=finish('paint','#d4d4c6')
 for(let i=-4;i<=4;i++){
  box(p,1.839,.057,10.924,82+i*1.861,4.103,-2.2,ceiling)
  box(p,.034,.052,10.922,82+(i+.5)*1.861,4.082,-2.2,metal)
 }
 for(const i of [-2,0,2])box(p,16.72,.058,.052,82,4.077,-2.2+2.07*i,metal)
 // The central diffuser encloses the local point light above the island.
 for(const d of [-1,1]){
  beam(p,[82+d*.716,3.844,-2.25],[82+d*.716,4.09,-2.25],.021,metal)
 }
 box(p,1.853,.084,.63,82,3.836,-2.25,dark,.027)
 box(p,1.744,.041,.558,82,3.783,-2.25,flat('#f5f4e7',1.752),.02).castShadow=false
 for(const c of [79,85])for(const s of [-1,1]){
  const z=-2.25+s*2.65
  box(p,3.937,.073,.308,c,4.049,z,dark,.019)
  for(const d of [-1,1]){
   box(p,3.712,.015,.076,c,4.008,z+d*.064,flat('#f3fffd',2.47)).castShadow=false
   box(p,3.783,.019,.021,c,4.013,z+d*.124,metal)
  }
  fixedLamp(scene,c,3.954,z,10.93,7.764,{width:3.686,cone:.84})
  // Faceplate grab rails and the lower service grille.
  const face=-2.25+s*.358
  box(p,1.084,.086,.063,c,.914,face,dark,.023)
  for(let i=0;i<4;i++)box(p,.786,.013,.021,c,.345+.036*i,face+s*.007,metal)
  for(const d of [-1,1]){
   box(p,.043,.734,.044,c+d*.488,1.309,face,dark)
   for(const h of [1.006,1.574])cyl(p,.011,.011,.011,c+d*.486,h,face+s*.023,metal,6).rotation.x=PI/2
  }
  box(p,.097,.045,.043,c-.341,1.627,face,dark)
  cyl(p,.016,.017,.017,c-.345,1.625,face+s*.021,flat('#72ffc1',1.23),8).rotation.x=PI/2
 }
 blob(p,72.38,.014,3.65,2.3,3.19,.573)
 batch(p)
}
