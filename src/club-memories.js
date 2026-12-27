import {PI,box,finish,poster,canvasMat,random} from './engine.js'
import {sceneChoice} from './encounters.js'

const ink='#233b46',cream='#fff1d2',rust='#a94929',blue='#147678'
function text(g,s,x,y,n,w,color=ink,font='bold Arial'){
 g.fillStyle=color;g.font=font.replace(' ', ' '+n+'px ')
 g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,w)
}
function line(g,c,w,...points){
 g.lineWidth=w;g.strokeStyle=c;g.beginPath()
 for(const [x,y] of points)g.lineTo(x,y)
 g.stroke()
}
function disk(g,x,y,r,c){
 g.beginPath();g.fillStyle=c;g.arc(x,y,r,0,PI*2);g.fill()
}
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}

// An old team portrait in Bianca's files. The missing identity can be
// traced to a collar seam or to the family who saw the stand copy.
function archive(g,choice){
 rect(g,0,0,900,640,'#ebdcc1');rect(g,31,32,838,454,'#dac8a5')
 for(let j=0;j<71;j++){
  const y=121+44*Math.sin(j*.149)+24*Math.cos(j*.21)
  rect(g,31+11.8*j,y,12,408-y,'#ab9672')
 }
 rect(g,31,208,838,269,'#887b5e')
 for(let i=0;i<2;i++)for(let j=0;j<6-i;j++){
  const x=131+127*j+63*i,y=158+121*i-19*random(72*j+4*i)
  const coat=j%2?'#283436':'#ebe2cf'
  for(const s of [-1,1]){
   line(g,'#332e29',28,[x+s*19,y+127],[x+s*28,y+155],[x+s*28,449])
   line(g,'#242526',12,[x+s*21,446],[x+s*39,449])
   line(g,coat,27,[x+s*32,y+37],[x+s*53,y+48],[x+s*63,y+21])
  }
  rect(g,x-42,y+29,84,95,coat)
  line(g,j%2?'#dcd3ba':'#384445',9,[x-16,y+29],[x,y+49],[x+16,y+29])
  rect(g,x-38,y+118,76,32,'#3b3830')
  disk(g,x,y,30,'#362c25')
  disk(g,x,y+10,26,j%3?'#bb9372':'#916d51')
  for(const s of [-1,1])disk(g,x+s*10,y+8,2.6,'#3a3025')
  line(g,'#664939',2,[x-7,y+21],[x+7,y+21])
 }
 disk(g,450,423,38,'#e5d5b0');disk(g,450,422,16,'#72533b')
 for(let i=0;i<3200;i++)rect(g,32+834*random(i+654),33+439*random(885+i),1+i%5,2,'#2d271821')
 if(choice===0){
  g.save();g.translate(727,375);g.rotate(.17)
  rect(g,-82,-81,164,163,cream)
  line(g,ink,39,[-63,-26],[0,41],[63,-26])
  g.setLineDash([8,4]);line(g,cream,5,[-63,-26],[0,41],[63,-26]);g.restore()
 }else if(choice===1){
  g.save();g.translate(680,412);g.rotate(-.183)
  rect(g,-127,-41,254,82,'#f8e6ba')
  text(g,'TRİBÜN KOPYASI',0,2,25,234,rust)
  g.restore()
 }
 text(g,'ASTER   •   İLK ON BİR',451,535,40,806,ink,'bold Georgia')
 text(g,choice===0?'Annesinin diktiği yaka':choice===1?'Üç kardeş aynı adı söyledi':'Bu formayı kim giymişti?',450,593,34,726,rust,'italic Georgia')
}
function notice(g,choice){
 rect(g,0,0,640,782,cream)
 rect(g,0,0,640,96,ink)
 text(g,'MAYA REED',320,52,44,560,cream)
 if(choice===0){
  text(g,'Sahayı yukarıdan görmek',320,161,44,558)
  rect(g,43,218,554,329,blue)
  g.strokeStyle=cream;g.lineWidth=4
  g.strokeRect(61,234,518,295)
  g.beginPath();g.arc(320,382,47,0,PI*2);g.stroke()
  line(g,cream,4,[320,234],[320,528])
  for(const [x,y] of [[111,387],[228,427],[316,304],[397,394],[520,288]])disk(g,x,y,15,cream)
  g.setLineDash([11,5])
  line(g,'#f9c975',7,[111,387],[228,427],[316,304],[520,288])
  g.setLineDash([])
  text(g,'İlk çizim sende kalsın.',320,628,47,566,rust,'italic Georgia')
 }else if(choice===1){
  text(g,'TAKIM KAHVALTISI',320,168,49,544)
  for(const [i,name] of ['Sıcak simit','Bal, kaymak ve peynir','İki demlik çay','Marco için bol zeytin'].entries()){
   const y=265+i*105
   line(g,'#dfbc80',3,[56,y+51],[583,y+51])
   disk(g,83,y,9,blue)
   text(g,name,337,y,43,422,i===3?rust:ink,'italic Georgia')
  }
 }else{
  text(g,'Westport’te bir sabah',320,161,48,548)
  for(let i=0;i<39;i++)rect(g,32,221+i*10,576,11,'hsl(182,35%,'+(73-i*.91)+'%)')
  disk(g,451,305,57,'#ffe29b')
  for(let i=0;i<46;i++)rect(g,36+466*random(i+71),377+208*random(i+14),47*random(i+93),4,'#e2f2dda5')
  for(const s of [-1,1]){
   line(g,ink,9,[320-s*148,308],[320+s*134,512])
   line(g,rust,37,[320+s*115,498],[320+s*172,539])
  }
  text(g,'Kürek takımı',320,678,48,509,rust,'italic Georgia')
 }
 rect(g,31,739,578,7,blue)
}

// Both readings of the old number belong to Frank's family story.
function sewing(g,choice){
 rect(g,0,0,768,712,ink)
 for(let i=0;i<768;i+=6)rect(g,i,0,1,712,'#f6ecd512')
 text(g,choice==null?'MALZEME ODASI':'FRANK OLSEN',384,76,48,661,cream)
 if(choice===0){
  for(const s of [-1,1]){
   const x=384+s*154
   g.save();g.translate(x,345);g.rotate(-s*.124)
   rect(g,-125,-97,250,194,blue)
   for(const k of [-1,1])rect(g,-125,k*81-4,250,8,'#e8b763')
   text(g,s>0?'6':'9',0,12,164,154,cream)
   g.restore()
  }
  text(g,'Aynı formadan iki kol bandı',384,607,40,658,cream,'italic Georgia')
 }else if(choice===1){
  line(g,blue,122,[185,281],[266,203],[510,203],[583,281])
  rect(g,262,144,241,362,blue)
  text(g,'9',383,349,201,192,cream)
  for(const s of [-1,1]){
   const x=383+s*233
   disk(g,x,457,32,'#dfb16d')
   for(let i=-2;i<=2;i++){
    const k=i*14
    line(g,'#dfb16d',11,[x+k,436],[x+k*1.5,387+8*Math.abs(i)])
   }
  }
  text(g,'İki odanın arasında',384,608,46,615,cream,'italic Georgia')
 }else{
  for(let i=0;i<3;i++){
   const x=195+189*i
   rect(g,x-65,232,130,231,[blue,'#bc553f','#c7924b'][i])
   for(let j=0;j<36;j++)line(g,'#ffffff38',3,[x-64,231+6*j],[x+65,239+6*j])
   for(const s of [-1,1])rect(g,x-82,351+121*s-11,164,23,cream)
  }
  text(g,'Dikiş kutusundan',384,604,48,632,cream,'italic Georgia')
 }
}

export function clubKeepsakes(p,c){
 const bronze=finish('bronze','#c79957')
 const prints=[]
 for(const [id,x,y,z,w,h,pw,ph,paint] of [
  [243,2.278,1.264,-3.077,.493,.351,900,640,archive],
  [244,-2.114,1.978,-11.819,.876,1.069,640,782,notice],
  [245,3.664,1.873,-18.621,1.875,1.739,768,712,sewing]
 ]){
  const mat=canvasMat(pw,ph,()=>{},false)
  const width=id===243?.036:.104
  box(p,w+width,h+width,.053,x,y,z,bronze)
  box(p,w+.018,h+.019,.042,x,y,z+.018,ink)
  poster(p,w,h,x,y,z+.041,mat)
  if(id===243)box(p,w+.032,.033,.189,x,1.073,z,ink)
  prints.push({id,mat,paint,last:null})
 }
 return ()=>{
  for(const item of prints){
   const choice=sceneChoice(c,item.id)
   if(item.last===choice)continue
   const g=item.mat.map.image.getContext('2d')
   g.save();item.paint(g,choice);g.restore()
   item.mat.map.needsUpdate=true
   item.last=choice
  }
 }
}
