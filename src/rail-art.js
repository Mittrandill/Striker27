import {PI,group,poster,box,ell,canvasMat,finish,random} from './engine.js'
import {wheel} from './gar-signage.js'

// Four local excursion prints, screen-printed on the same cream paper.
const ink='#183548',teal='#246665',red='#c85335',paper='#fff1ce',mustard='#e8a342'
function artwork(id){
 const inked=canvasMat(448,544,g=>{
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const draw=(c,...points)=>{
   g.fillStyle=c;g.beginPath()
   for(let j=0;j<points.length;j+=2)g.lineTo(points[j],points[j+1])
   g.closePath();g.fill()
  }
  const circle=(x,y,r,c)=>{
   g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()
  }
  const line=(x,y,a,b,w,c)=>{
   g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()
  }
  rect(0,0,448,544,paper)
  g.save();g.beginPath();g.rect(14,15,420,405);g.clip()
  const water=(color)=>{
   rect(0,232,448,188,color)
   for(let j=0;j<70;j++)rect(random(j)*448,234+random(j+754)*188,8+random(126+j)*82,1+3*random(j+19),j%4?'#fff3c547':'#13315366')
  }
  if(id===0){
   rect(0,0,448,420,mustard);circle(126,153,82,paper)
   draw(red,0,200,84,180,265,230,453,175,454,350,0,370)
   water(teal)
   draw(ink,86,427,102,379,154,364,202,300,241,318,284,298,386,336,462,287,462,427)
   draw(paper,242,330,263,129,325,129,354,330)
   draw('#e6c787',305,327,291,127,325,129,354,330)
   for(const y of [187,262])draw(red,258-(y-187)*.113,y,335+(y-187)*.116,y,334+(y-187)*.116,y-26,261-(y-187)*.113,y-26)
   rect(279,284,24,45,ink)
   rect(262,93,61,43,ink);rect(271,101,43,26,paper)
   rect(238,130,111,14,ink);draw(ink,250,96,294,60,338,96)
   line(294,64,294,40,5,ink)
   for(const y of [208,239])rect(286,y,11,21,ink)
   for(const [x,y] of [[64,83],[130,103],[182,65]]){
    draw(ink,x-27,y-7,x-10,y-6,x,y+3,x+12,y-5,x+27,y-6,x,y+12)
   }
  }else if(id===1){
   rect(0,0,448,420,'#649d9b');circle(275,153,86,mustard)
   draw(teal,0,243,0,181,86,216,164,174,318,217,448,149,448,270)
   water(ink)
   for(const x of [83,324]){
    rect(x,62,13,178,red);rect(x+18,62,10,178,red)
    for(const y of [68,103,148,172])rect(x,y,23,7,red)
   }
   for(let j=0;j<45;j++){
    const a=j*11
    const cable=x=>x<89?65+(89-x)*.91:x>337?65+(x-337)*.78:65+78*(1-((x-213)/124)**2)
    line(a,cable(a),a+11,cable(a+11),4,paper)
    line(a,cable(a),a,168,2,paper)
   }
   rect(0,168,448,10,red)
   draw(red,43,358,336,358,303,385,74,385)
   rect(95,316,185,43,paper);rect(78,303,201,27,paper)
   rect(96,265,122,38,paper);rect(148,235,22,30,red)
   for(let k=0;k<8;k++)rect(99+22*k,312,14,16,ink)
   for(let k=0;k<4;k++)rect(108+23*k,275,16,17,ink)
   rect(60,330,230,8,red)
   draw(paper,306,389,466,395,446,420)
  }else if(id===2){
   rect(0,0,448,420,'#e9bf67')
   circle(307,103,58,paper)
   draw(teal,0,420,0,176,84,151,213,205,334,157,448,178,448,420)
   draw('#8c9b57',0,420,0,242,114,202,307,256,448,213,448,420)
   for(let j=-4;j<=4;j++)draw(mustard,198+j*24,246,212+j*24,246,247+j*122,424,186+j*122,424)
   rect(106,171,176,89,paper)
   draw(red,90,175,126,114,266,114,300,175)
   draw(ink,215,174,266,114,300,175)
   rect(196,175,88,85,red);rect(216,201,49,59,ink)
   for(const x of [117,148])rect(x,193,23,38,teal)
   for(const [x,h] of [[42,158],[73,126],[346,183],[389,138]]){
    rect(x-4,185,8,82,ink)
    draw(ink,x,270-h,x+23,208,x+13,238,x-14,238,x-21,208)
   }
  }else{
   rect(0,0,448,420,ink);circle(206,161,121,mustard)
   for(const x of [80,370]){
    line(x,134,x,306,9,teal)
    rect(x-39,88,78,58,teal)
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)circle(x+21*i,117+17*j,7,paper)
   }
   draw(red,0,216,448,276,448,352,0,352)
   draw(teal,0,311,448,284,448,420,0,420)
   line(88,420,448,318,8,paper)
   for(const x of [90,202,312])line(x,348,x-65,333,5,mustard)
   g.translate(211,204)
   circle(0,0,92,paper)
   for(let j=0;j<5;j++){
    draw(ink,-19,-87,12,-90,26,-64,2,-49,-21,-65)
    line(1,-64,1,-27,5,ink);g.rotate(2*PI/5)
   }
   draw(ink,0,-31,29,-9,18,26,-18,26,-29,-9)
  }
  g.restore()
  g.fillStyle=ink;g.textAlign='center';g.font='bold 42px Georgia'
  g.fillText(['CAPE SOL','AZURE TURU','ÇİFTLİK','MAÇ GÜNÜ'][id],224,477,411)
  wheel(g,224,511,.448,red)
  for(let j=0;j<13000;j++){
   g.fillStyle=j%2?'#501b0730':'#ffffd838'
   g.fillRect(random(j+91)*448,random(j+57)*544,1.5,1.6)
  }
 },false)
 inked.roughness=.819
 return inked
}
export function excursionPrints(){
 const set=Array.from({length:4},(_,i)=>artwork(i))
 const rail=finish('walnut','#d2a070'),trim=finish('bronze','#bc9551')
 return (parent,id,x,y,z,scale=1)=>{
  const q=group(parent,x,y,z)
  q.scale.setScalar(scale)
  box(q,.766,.914,.038,0,0,0,rail)
  box(q,.738,.883,.031,0,0,.016,trim)
  poster(q,.706,.857,0,0,.034,set[id])
  for(const s of [-1,1])for(const a of [-1,1])ell(q,.008,.008,.004,.361*s,.432*a,.031,rail,6)
 }
}
