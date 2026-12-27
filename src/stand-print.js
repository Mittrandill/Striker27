import {clubs} from './data.js'
import {cleanName} from './throwing.js'

// A linocut from the family's end of the ground. The horizon, paper,
// flags and lighting change with the banner. All marks are laid out
// once for the wall, the phone and the two physical sizes of the card.
const navy='#112d40',cream='#fff2d5',rust='#b14429'
const grounds=[
 ['#518ba6','#ffcf7a','#e59551','#805653','#367569','#619d69'],
 ['#325276','#f89962','#df6d42','#673f57','#126a66','#508e68'],
 ['#142543','#5c739b','#9a6f82','#413850','#145466','#258078']
]
function ink(v){
 let seed=37477+v.sign*13+v.club*347+v.foe
 return ()=>((seed=Math.imul(seed,16807)>>>0)%65536)/65536
}
function sun(g,x,y,r,t){
 const {dot,rect}=t
 g.save();g.translate(x,y)
 for(let i=0;i<16;i++){
  g.rotate(Math.PI/8)
  rect('#e99d37',-r*.066,r*1.15,r*.132,r*.41)
 }
 dot('#ffbb4b',0,0,r)
 g.fillStyle='#d45434';g.beginPath();g.arc(0,0,.81*r,0,Math.PI);g.fill()
 g.restore()
}
export function stampSun(g,tools){
 sun(g,75,72,36,tools)
}
function roof(g,v,t,rnd){
 const {rect,dot,path,patch}=t
 const [night,dusk,gold,hill,grass,green]=grounds[v.sign]
 const sky=g.createLinearGradient(0,20,0,172)
 sky.addColorStop(0,night);sky.addColorStop(1,dusk)
 rect(sky,0,0,960,260)
 const sx=[313,630,404][v.sign]
 dot(cream,sx,[87,116,80][v.sign],v.sign===2?25:47)
 if(v.sign===2)for(let j=0;j<76;j++)dot('#ffeddeaa',rnd()*960,rnd()*145,.6+rnd()*1.5)
 else for(let j=0;j<16;j++)dot('#fff7d73f',rnd()*960,rnd()*105+50,1+rnd()*1.8,rnd()*81)
 path(gold,'M0 110L130 138L211 107L323 154L452 135L576 150L648 136L725 144L873 106L960 114V245H0Z')
 for(let i=0;i<86;i++){
  const x=i*11.4,y=157-28*Math.cos(x/193-.26)+rnd()*12
  rect(hill,x,y,12,60)
  patch(hill,[[x-1,y],[x+13,y],[x+5,y-8*rnd()]])
  if(rnd()>.4)rect(cream,x+2,y+4,3,4)
 }
 // The bridge and a strip of sea behind the open roof.
 rect(hill,0,178,960,29)
 for(const x of [371,573]){
  rect(navy,x-3,94,6,88);rect(navy,x+10,94,5,88)
  rect(navy,x-2,99,16,4);rect(navy,x-2,120,16,3)
  dot('#ffb260',x,92,2)
 }
 path(navy,'M176 152Q299 153 371 97Q471 180 573 97Q655 153 802 151',2.8)
 rect(navy,230,143,523,5)
 for(let i=0;i<13;i++){
  const x=i/12
  rect(navy,371+202*x,99+164*x*(1-x),1.4,45-164*x*(1-x))
 }
 rect('#82b4a4',0,183,960,27)
 for(let j=0;j<84;j++)rect('#fce2a9',rnd()*960,184+rnd()*14,4+rnd()*45,1.3)
 for(const side of [0,1]){
  g.save()
  if(side){g.translate(960,0);g.scale(-1,1)}
  path(navy,'M0 71L297 154L312 178L260 187L0 134Z')
  path('#213d50','M0 123L258 176L317 176L317 192H0Z')
  path(cream,'M0 76L292 155',3)
  for(let i=0;i<14;i++){
   const x=6+i*19
   patch('#7c9491',[[x,116+x*.227],[x+12,89+x*.264],[x+16,91+x*.264]])
  }
  path(navy,'M154 197L177 61L194 195M162 152L185 121L170 94',5)
  g.save();g.translate(177,58);g.rotate(.118)
  rect(navy,-54,-17,108,36)
  g.shadowBlur=10;g.shadowColor=cream
  for(const y of [-7,6])for(let i=0;i<8;i++)dot(cream,-44+12.65*i,y,4.7)
  g.restore()
  g.restore()
 }
 rect(navy,0,199,960,122)
 for(let j=0;j<19;j++)for(let i=0;i<123;i++){
  const x=i*8+rnd()*4,y=201+j*6+rnd()*2.6-49*((x-480)/480)**2
  if(i%17<1.2)continue
  const color=rnd()>.69?cream:rnd()>.55?gold:rnd()>.48?'#569292':clubs[v.club][3]
  rect(color,x,y,3.3+rnd()*2,1.8+rnd()*2)
 }
 path(navy,'M0 192Q480 284 960 190',9)
 path(cream,'M0 272Q480 313 960 272',6)
 rect(grass,0,306,960,185)
 for(let j=-5;j<5;j+=2){
  const edge=i=>480+i*104
  patch(green,[[edge(j),306],[edge(j+1),306],[edge(j+1)+(j+1)*87,490],[edge(j)+j*87,490]])
 }
 path('#ffedbc','M130 432L314 314H646L830 432ZM230 368H730M480 314V430',2.3)
 g.beginPath();g.ellipse(480,368,64,18,0,0,2*Math.PI);g.stroke()
 path(cream,'M432 316V290H528V316M405 315L386 337H574L555 315',2)
 for(let j=1;j<13;j++)rect('#ffe6ae99',432+j*7.4,291,1.3,24)
 // Tiny silhouettes get larger along the vanishing lines of the pitch.
 for(const [x,y,side] of [[315,343,1],[275,354,0],[387,336,0],[548,341,1],
  [591,365,0],[584,354,1],[642,328,1],[681,363,0],[476,375,1],[463,369,0],
  [527,316,2],[130,419,2],[766,393,1],[164,394,0],[499,394,1]]){
  const size=.54+(y-309)*.006
  const shirt=side===2?gold:clubs[side?v.foe:v.club][2]
  g.save();g.translate(x,y);g.scale(x>480?size:-size,size)
  dot('#19364a66',5,0,13,2)
  path(navy,'M-7 -1L-1 -9L1 -9L5 -1',3)
  path(shirt,'M-7 -11L3 -17L8 -11',2.6)
  rect(shirt,-3,-18,7.5,9);dot(navy,2,-21,3.6)
  g.restore()
 }
 dot(cream,654,359,3.3)
}
function crowd(g,v,t,rnd){
 const {dot,rect,path,label}=t
 const [,,kit,trim]=clubs[v.club]
 const gold='#df8a34',leaf='#366b66'
 // The two near flags bracket the view. Printed cloth in club colours.
 for(const side of [0,1]){
  g.save()
  if(side){g.translate(960,0);g.scale(-1,1)}
  path(cream,'M138 456L103 176',6)
  path(kit,'M103 177Q35 206 15 176L-27 176V256Q50 274 111 239Z')
  path(trim,'M106 194Q41 224 0 199L0 222Q44 246 108 217Z')
  g.restore()
 }
 for(let j=0;j<27;j++){
  const x=j*38,y=421+rnd()*47-97*((x-480)/480)**2
  const fill=[kit,trim,leaf,navy,gold][j%5]
  dot(fill,x,y,30,41)
  dot(navy,x,y-31,18)
  rect(navy,x-6,y-23,12,15)
 }
 // Mateo and Lucia have short grey hair. Isabel holds the club colours.
 g.save();g.translate(255,375);g.rotate(-.1)
 path(navy,'M-85 162L-79 43Q-76 15 -30 10L26 12Q66 19 74 47L86 144Z')
 path(kit,'M-62 46Q-42 25 31 36L66 157H-72Z')
 rect(trim,-47,62,103,8)
 dot('#bd6133',0,-25,41,34)
 rect('#834432',-29,-20,58,41)
 path('#49444a','M-34 -23Q-46 -62 -10 -62Q20 -70 34 -51L36 -27L27 -7Q0 1 -20 -8Z')
 path('#969395','M-36 -22Q-48 -53 -21 -59Q1 -73 24 -57Q5 -57 1 -45Q-3 -39 -21 -38Z')
 path('#baa896','M-35 -44Q-18 -63 7 -57Q-12 -46 -35 -44Z')
 path('#79777c','M-22 -26Q-4 -26 9 -39Q25 -53 33 -42Q25 -47 14 -31Q2 -18 -22 -26Z')
 g.restore()
 g.save();g.translate(712,373);g.rotate(.099)
 path(leaf,'M-101 176L-66 44Q-28 -18 51 20Q92 51 96 187Z')
 rect('#c47546',-16,-15,32,42)
 path('#255456','M-38 13L-9 29L-21 45L-53 24ZM35 13L-7 29L6 49L51 21Z')
 dot('#da935f',1,-20,35,37)
 path('#646771','M-29 4Q-52 -5 -42 -27Q-54 -49 -26 -55Q-15 -73 8 -62Q38 -63 41 -41Q53 -28 39 -13Q45 -1 32 4L38 -9Q27 9 17 -2Q3 13 -11 0Q-23 10 -31 -6Z')
 path('#b4b6b5','M-42 -21Q-55 -42 -32 -53Q-20 -71 4 -62Q34 -67 40 -41Q23 -57 8 -38Q-20 -21 -31 -34Z')
 path(cream,'M-33 -43Q-26 -59 2 -55Q14 -57 22 -53Q9 -53 -2 -46Q-21 -35 -33 -43Z')
 path('#9a9e9e','M-23 -22Q-9 -11 5 -23Q24 -39 39 -25Q25 -31 12 -14Q-5 -3 -23 -22Z')
 g.restore()
 const sleeves='#bd4e35',shade='#813842'
 path(shade,'M400 495L408 412L333 355L311 267L347 259L387 327L459 363H522L589 315L617 259L650 265L625 354L559 412L567 495Z')
 path(sleeves,'M411 488L421 404L350 340L328 288L358 282L386 327L455 363H519L589 315L611 276L643 282L611 347L548 411L553 500Z')
 path(navy,'M443 335Q432 281 475 279Q520 271 523 327L499 361H463Z')
 dot('#482836',490,369,37,23,-.29)
 dot('#482836',510,409,43,17,-.38)
 path('#603339','M476 344Q452 356 485 386L531 444Q550 403 519 366Z')
 // Folded knit scarf, held at the ends.
 g.save();g.translate(480,241);g.rotate([-.067,.041,-.018][v.sign])
 path(kit,'M-189 -27Q0 -4 189 -27L193 24Q0 54 -193 24Z')
 path(trim,'M-187 -20Q0 3 187 -20M-187 18Q0 46 187 18',4)
 label(trim,'italic bold 23px Arial',0,18,clubs[v.club][0].toLocaleUpperCase('tr'),242,'center')
 for(const k of [-1,1]){
  for(let j=0;j<9;j++)rect(j%2?kit:trim,k*189,-25+6*j,k*(13+rnd()*12),4.6)
  rect('#ca6443',k*145-10,7,23,35)
  dot('#fdaf6b',k*144,8,17,13)
  for(let j=0;j<3;j++)dot('#ffd394',k*145-8+j*7,-3,10,3.6)
 }
 g.restore()
}
export function standPrint(g,card,t){
 const v=card.visit,rnd=ink(v)
 const {dot,rect,path,label}=t
 g.save()
 g.beginPath();g.rect(23,23,914,463);g.clip()
 roof(g,v,t,rnd);crowd(g,v,t,rnd)
 g.restore()
 const score=clubs[v.club][1]+'   '+v.score.join(' – ')+'   '+clubs[v.foe][1]
 label(navy,'bold 45px Georgia',34,559,card.title,396)
 const name=cleanName(v.name)
 label(rust,'bold 19px Arial',789,522,'AZURE ARENA     /     '+v.season+'. SEZON',322,'right')
 label(navy,'bold 32px Arial',789,562,score,323,'right')
 g.save();g.setLineDash([6,6])
 path('#b59063','M818 487V600',2.6)
 g.restore()
 dot(navy,877,541,40)
 label(cream,'900 37px Arial',877,554,v.number,61,'center')
 g.save();g.translate(36,460);g.rotate(-.042)
 const paper=Math.min(297,16+name.length*15)
 rect(cream,0,-27,paper,39)
 label(navy,'italic bold 24px Georgia',8,1,name,paper-16)
 g.restore()
}
