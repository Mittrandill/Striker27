import {T,group,box,cyl,mesh,beam,blob,mat,finish,poster,canvasMat,PI,random} from './engine.js'
import {clubs,roles,skills,time} from './data.js'
import {opponent,sorted,away,schedule} from './career.js'
import {flattenShell} from './house-fabric.js'
import {lathe,rim} from './meals.js'

const ink='#22456c',red='#af3723',blue='#145b64',milk='#f9eed2'
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function line(g,c,w,...pts){
 g.strokeStyle=c;g.lineWidth=w
 g.beginPath();for(const [x,y] of pts)g.lineTo(x,y)
 g.stroke()
}
function caption(g,s,x,y,size,w,color,font='bold Arial',align='left'){
 g.fillStyle=color;g.textAlign=align;g.textBaseline='middle'
 g.font=font.replace(' ',' '+size+'px ')
 g.fillText(s,x,y,w)
}
function sketch(g){
 g.save()
 g.translate(624,144);g.rotate(.012)
 g.lineWidth=4;g.lineCap='round';g.strokeStyle=ink
 g.strokeRect(1,0,432,441);g.strokeRect(87,1,257,132);g.strokeRect(158,1,119,49)
 g.beginPath();g.arc(213,441,78,PI,2*PI);g.stroke()
 g.beginPath();g.arc(219,100,56,.61,2.53);g.stroke()
 for(const [x,y] of [[22,211],[149,137],[281,122],[349,297],[192,323],[87,359]]){
  g.beginPath();g.arc(x,y,11,0,2*PI);g.stroke()
 }
 for(const [x,y] of [[93,113],[140,211],[196,174],[224,45],[324,78],[310,222]]){
  line(g,red,5,[x-9,y-9],[x+9,y+9]);line(g,red,5,[x+9,y-9],[x-9,y+9])
 }
 line(g,ink,4,[329,304],[245,263],[299,203])
 line(g,ink,4,[276,206],[299,203],[301,226])
 g.setLineDash([12,11])
 line(g,red,5,[150,117],[208,81],[287,60])
 g.setLineDash([])
 line(g,red,4,[259,49],[287,60],[269,82])
 g.restore()
}
// The farmhouse has the same model of table but a different owner.
function fieldBook(g){
 caption(g,'SOLIS ÇİFTLİĞİ',74,92,48,415,blue,'bold Georgia')
 caption(g,'Lucia’nın defteri',76,167,39,395,ink,'italic Georgia')
 for(const [j,s] of ['Limonları ayır','Fideleri sula','Kasaları say','Sepetleri hazırla'].entries()){
  const y=291+j*99
  g.strokeStyle=red;g.lineWidth=4;g.strokeRect(78,y-16,32,32)
  caption(g,s,131,y,37,369,ink,'italic Georgia')
 }
 caption(g,'Limonluk',634,79,52,414,blue,'italic Georgia')
 for(let j=0;j<4;j++){
  const x=671+j*96
  line(g,red,4,[x-38,148],[x-38,618])
  for(let i=0;i<5;i++){
   const y=194+90*i
   g.beginPath();g.fillStyle='#587143';g.arc(x,y,31,0,2*PI);g.fill()
   for(let k=0;k<3;k++){
    g.beginPath();g.fillStyle='#efc856';g.arc(x+17*Math.cos(k*2.1),y+21*Math.sin(k*2.1),8,0,2*PI);g.fill()
   }
  }
 }
 caption(g,'Su yolu',630,683,38,441,ink,'italic Georgia')
 line(g,ink,6,[831,684],[1027,684],[1001,671])
}
function journal(c){
 const seasonEnd=c.round>=7
 const next=seasonEnd?'Sezon sonu':clubs[opponent(c)][0]
 const latest=c.results[0]
 const tips=['Ön direğe kıvrıl','Çizgiden içeri kat et','Boşluğu gör, pası ver']
 return canvasMat(1120,760,(g,w,h)=>{
  rect(g,0,0,w,h,milk)
  for(let j=0;j<2;j++){
   const u=j*w/2
   for(let y=49;y<h;y+=34)rect(g,u,y,w/2,2,'#8da9b565')
   rect(g,u+54,0,2,h,'#ce7e665e')
  }
  for(let j=0;j<18098;j++)rect(g,random(j+513)*w,random(j-135)*h,random(j+71)*4,1,'#675d4221')
  const fold=g.createLinearGradient(471,0,649,0)
  fold.addColorStop(0,'#d5c09800');fold.addColorStop(.365,'#89654637')
  fold.addColorStop(.503,'#583410a1');fold.addColorStop(.6,'#97785f3a');fold.addColorStop(1,'#e5ce9d00')
  rect(g,0,0,w,h,fold)
  if(c.place!=='home')return fieldBook(g)
  caption(g,'MAÇ DEFTERİ',83,82,61,392,blue,'bold Georgia')
  line(g,blue,5,[79,129],[483,132])
  caption(g,c.num+'   '+c.name,80,183,38,416,ink)
  caption(g,roles[c.role][0],81,234,31,360,ink,'italic Georgia')
  caption(g,'Sezon '+c.season+'   /   '+(seasonEnd?'Lig bitti':(c.round+1)+'. hafta'),81,323,38,414,red,'bold Georgia')
  caption(g,next,81,379,52,414,ink,'italic Georgia')
  if(!seasonEnd)caption(g,(away(c)?'Deplasman':'İç saha')+'     '+time(c.next),81,431,36,399,ink,'italic Georgia')
  caption(g,c.goals+' gol     '+c.assists+' asist',79,548,39,420,blue)
  if(latest){
   caption(g,'Son maç',82,627,28,401,ink)
   caption(g,clubs[latest.foe][0]+'     '+latest.score.join(' – '),80,679,40,418,red,'italic Georgia')
  }else caption(g,'İlk maçım!',83,661,45,416,ink,'italic Georgia')
  caption(g,'Duran top',633,84,48,439,blue,'italic Georgia')
  sketch(g)
  caption(g,tips[c.role],630,669,39,448,red,'italic Georgia')
 },false)
}

function openBook(p,c){
 const q=group(p,.143,.442,-.032)
 q.rotation.y=.079
 blob(q,0,.001,0,.695,.469,.823)
 box(q,.433,.006,.308,0,.003,0,finish('leather','#31524d'),.003)
 const paper=mat('#e9d4ad',.891)
 for(const s of [-1,1]){
  box(q,.207,.011,.288,s*.104,.011,0,paper,.003)
  for(let j=0;j<3;j++)box(q,.205,.001,.288,s*.106,.007+.002*j,0,mat('#ae9675',.82))
 }
 // Model the binding and bowed page edges so the lines bend with the paper.
 const pages=new T.PlaneGeometry(.418,.286,49,6),a=pages.attributes.position
 pages.rotateX(-PI/2)
 for(let i=0;i<a.count;i++){
  const x=Math.abs(a.getX(i))/.209
  a.setY(i,.017+.009*(1-x**1.76)-.012*Math.exp(-x*22))
 }
 pages.computeVertexNormals()
 mesh(q,pages,journal(c),0,.001,0)
 box(q,.012,.001,.097,.062,.008,.134,finish('canvas','#ac442f'))
 const pencil=group(q,-.089,.0063,.203)
 pencil.rotation.z=PI*.5
 cyl(pencil,.005,.005,.169,0,0,0,finish('enamel','#df9f39'),6)
 cyl(pencil,0,.005,.016,0,.092,0,'#e5cda5',8)
 cyl(pencil,.0055,.0055,.014,0,-.087,0,finish('bronze','#c4ad83'),12)
 cyl(pencil,.0048,.005,.008,0,-.098,0,'#cf6753')
 cyl(pencil,.0004,.0015,.005,0,.1,0,'#1b3043',6)
}

function tea(parent,x,y,z){
 const q=group(parent,x,y,z),china=mat('#f6e4be',.266)
 const stripe=mat('#1b5e65',.211),gold=mat('#cc873b',.291,.29)
 blob(q,0,.001,0,.246,.247,.87)
 cyl(q,.085,.087,.006,0,.003,0,finish('walnut','#e6b395'),32)
 lathe(q,[[0,.007],[.044,.007],[.071,.012],[.078,.021],[.075,.024],[.062,.018],[.043,.012],[0,.012]],china,36)
 rim(q,.071,.002,.02,stripe)
 lathe(q,[[0,.012],[.036,.012],[.038,.016],[.04,.028],[.047,.094],[.045,.1],[.041,.099],[.035,.024],[0,.023]],china,38)
 mesh(q,new T.TorusGeometry(.025,.005,8,24),china,-.048,.055,0)
 for(const [r,h] of [[.045,.096],[.042,.039],[.041,.031]])rim(q,r,.0019,h,stripe)
 rim(q,.044,.0017,.1,gold)
 cyl(q,.042,.042,.005,0,.085,0,mat('#601d0a',.113),36)
}

function keyboard(){
 return canvasMat(768,488,(g,w,h)=>{
  rect(g,0,0,w,h,'#5a6364');rect(g,0,0,w,56,'#444843')
  const keys=['1234567890*-','QWERTYUIOPĞÜ','ASDFGHJKLŞİ','ZXCVBNMÖÇ']
  for(const [j,row] of keys.entries()){
   const x=(w-row.length*57)/2,y=64+53*j
   for(let i=0;i<row.length;i++){
    rect(g,x+i*57,y,51,46,'#16252a')
    caption(g,row[i],x+25+i*57,y+23,21,41,'#e4e3dd','bold Arial','center')
   }
  }
  rect(g,255,277,258,34,'#142529')
  rect(g,258,333,252,135,'#333d41');rect(g,261,335,246,130,'#727e81')
 },false)
}
function standings(c){
 const m=canvasMat(1024,600,(g,w,h)=>{
  rect(g,0,0,w,h,'#0c2029');rect(g,0,0,w,97,'#173845')
  caption(g,'LİG',41,52,46,110,'#d7ef68')
  caption(g,'SEZON  '+c.season,156,54,27,217,'#cce5de')
  caption(g,'O     G     B     M     P',311,54,28,255,'#aec8cf')
  for(const [i,row] of sorted(c).entries()){
   const y=129+i*58,[name,,colour]=clubs[row.id],accent=row.id===c.club
   rect(g,23,y-24,564,53,accent?'#d3ef68':i%2?'#112936':'#152f39')
   rect(g,78,y-18,11,36,colour)
   const tint=accent?'#14303a':'#f0eddf'
   caption(g,''+(i+1),45,y+3,24,51,tint)
   caption(g,name,106,y+3,26,189,tint)
   for(const [j,n] of [row.played,row.w,row.d,row.l,row.pts].entries())
    caption(g,''+n,324+j*56,y+4,26,51,tint,'bold Arial','center')
  }
  if(c.place!=='home'){
   caption(g,'Casa Studio',639,54,34,355,milk)
   caption(g,'FİKSTÜR',640,161,31,321,'#d3ef68')
   for(const [j,pair] of schedule(c.round%7).entries())caption(g,pair.map(i=>clubs[i][0]).join('     –     '),639,241+67*j,26,353,milk)
   return
  }
  caption(g,c.name,639,54,34,355,milk)
  caption(g,'#'+c.num+'    '+roles[c.role][0],639,144,32,332,'#d3ef68')
  for(const [j,n] of c.stats.entries()){
   const y=211+j*68
   caption(g,skills[j],640,y,26,261,milk)
   caption(g,''+Math.round(n),981,y,28,62,milk,'bold Arial','right')
   rect(g,640,y+21,339,10,'#23424a');rect(g,640,y+21,3.39*n,10,'#4fc6ac')
  }
 },true)
 m.color.multiplyScalar(.812)
 return m
}

// Leave the coffee anchors in table-space.js clear. Every accessory
// shares the transform and footprint of its movable piece of furniture.
export function studyTop(p,id,w,d,h,colour,c){
 const wood=finish('oakBoards',new T.Color(colour).lerp(new T.Color('#f3e0cc'),.212),.664,.392)
 box(p,w,.074,d,0,h+.004,0,wood,.017)
 box(p,w-.048,.039,d-.038,0,h-.04,0,finish('timber','#74402a'),.008)
 const clasp=finish('bronze','#c69c63')
 for(const s of [-1,1])for(const t of [-1,1]){
  const x=s*w*.44,z=t*d*.39
  cyl(p,.036,.024,h-.064,x,h*.5-.026,z,finish('enamel','#213438'),14)
  cyl(p,.029,.027,.037,x,.029,z,clasp,14)
  cyl(p,.038,.038,.014,x,h-.081,z,clasp,14)
 }
 if(id==='table'){
  openBook(p,c)
  tea(p,-.339,.441,.106)
  flattenShell(p)
  return
 }
 tea(p,-.459,.801,-.157)
 const body=finish('polished','#667b82'),edge=finish('enamel','#17252d')
 box(p,.651,.022,.414,0,h+.052,0,body,.011)
 const k=poster(p,.63,.394,0,h+.0645,0,keyboard())
 k.rotation.x=-PI/2
 beam(p,[-.31,h+.069,-.199],[.31,h+.069,-.199],.012,edge)
 const lid=group(p,0,h+.07,-.2)
 lid.rotation.x=-.193
 box(lid,.649,.392,.016,0,.196,0,edge,.007)
 poster(lid,.615,.356,0,.194,.009,standings(c))
 cyl(lid,.004,.004,.004,0,.382,.009,body).rotation.x=PI/2
 flattenShell(p)
}
