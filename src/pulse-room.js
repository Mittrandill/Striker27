import {T,box,beam,cyl,group,mesh,poster,canvasMat,flat,finish,PI} from './engine.js'
import {blocks} from './training.js'
import {time} from './data.js'

const lime='#c2fc61',white='#e1f4f8',black='#18272d'
const sports=['lift','bike','stretch']
const colors=[lime,'#72ddeb','#ffac69']
const units=['tekrar','aralık','hareket']

function drawBoard(g,now,set){
 const text=(size,message,x,y,width,color=white,font='Arial')=>{
  g.fillStyle=color;g.font='bold '+size+'px '+font;g.fillText(message,x,y,width)
 }
 g.fillStyle='#0b1722';g.fillRect(0,0,896,448)
 g.fillStyle='#1e333e';g.fillRect(0,0,896,113)
 g.strokeStyle=lime;g.lineJoin='round';g.lineWidth=7;g.beginPath()
 for(const [x,y] of [[26,63],[47,63],[59,42],[74,86],[91,24],[105,64],[132,64]])g.lineTo(x,y)
 g.stroke()
 text(54,'P U L S E',158,78,224,lime)
 text(39,'STÜDYO   01',428,74,228)
 text(55,time(now),701,77,172,white,'monospace')
 for(const [j,k] of sports.entries()){
  const {name,goal,minutes}=blocks[k],y=114+110*j,active=k===set?.kind
  const color=colors[j]
  g.fillStyle=active?'#285153':j===1?'#122434':'#0e202c';g.fillRect(0,y,896,107)
  g.fillStyle=color;g.fillRect(0,y,10,107)
  text(27,'0'+(j+1),28,y+50,61,color,'monospace')
  text(39,name,91,y+50,318)
  text(31,active?set.reps+' / '+goal:goal+' '+units[j],434,y+47,201,color)
  text(31,active&&j===1?Math.round(set.rpm)+' dev/dk':minutes+' dk',677,y+47,198)
  if(active){
   text(26,set.cue,91,y+88,450,color)
   const fraction=Math.min(1,Math.max(0,set.percent))
   g.fillStyle='#0b1722';g.fillRect(570,y+71,298,13)
   g.fillStyle=color;g.fillRect(570,y+71,298*fraction,13)
  }else{
   for(let i=0;i<goal;i++)g.fillRect(91+i*36,y+74,30,7)
  }
 }
}
function trainingPanel(p,w){
 const x=-.188,z=-7.285
 box(p,2.962,1.531,.179,x,2.193,z,finish('enamel',black),.043)
 for(const s of [-1,1]){
  box(p,.059,2.283,.052,x+s*1.036,2.457,z-.086,black)
  for(const y of [1.463,2.924])cyl(p,.023,.024,.036,x+1.435*s,y,z+.09,finish('polished','#637d84'),6).rotation.x=PI/2
 }
 box(p,.131,.009,.026,x,1.425,z+.059,flat(lime,1.74))
 let ctx
 const display=canvasMat(896,448,g=>{ctx=g;drawBoard(g,w.c.date)})
 display.color.multiplyScalar(1.147)
 poster(p,2.804,1.402,x,2.193,z+.092,display)
 let last=Math.floor(w.c.date),stamp=''
 w.pulsePanel=()=>{
  const {c,station}=w
  if((c.x+14)**2+(c.z+36)**2>35*35)return
  const minute=Math.floor(c.date)
  const set=station?.set.venue==='gym'?station.set:null
  // The same set drives the motion, HUD and wall display. Redraw only on
  // a cue, rep, displayed cadence or 4% step of the progress bar.
  const state=set?[set.kind,set.cue,set.reps,Math.round(set.rpm),Math.floor(25*set.percent)].join('/'):''
  if(minute===last&&state===stamp)return
  last=minute;stamp=state
  drawBoard(ctx,minute,set)
  display.map.needsUpdate=true
 }
}

function weights(p,wall){
 // A dual rail cradles each pair by their rubber heads. The bright
 // collars, stamped ends and knurled bridges catch the side light.
 const frame=finish('enamel','#34434b'),grip=finish('polished','#b6c6cb'),pad=finish('rubber','#111c23')
 const q=group(p,6.431,0,-2.537)
 q.rotation.y=-PI/2
 for(const side of [-1,1]){
  const x=side*1.277
  box(q,.127,.119,.578,x,.064,0,pad)
  box(q,.081,1.016,.104,x,.598,-.015,frame).rotation.x=-.237
  for(const y of [.237,.583,.899])cyl(q,.017,.019,.118,x,y,.127-(y-.08)*.228,grip,6).rotation.x=PI/2
 }
 box(q,2.637,.125,.071,0,.136,-.142,frame)
 for(let j=0;j<2;j++){
  const y=.524+j*.428,z=.133-j*.244
  for(const sign of [-1,1]){
   box(q,2.772,.039,.102,0,y-.069,z+sign*.123,frame)
   box(q,2.78,.034,.017,0,y-.069,z+sign*.174,pad)
  }
  for(let i=0;i<10;i++){
   const x=(i-4.5)*.251,n=i>>1,r=.079+n*.0051+(1-j)*.012,cy=y-.052+r*.884
   const tint=finish('enamel',[lime,'#6bd9cf','#ff7948','#7a97fb','#ffe999'][n])
   cyl(q,.021,.022,.289,x,cy,z,grip,9).rotation.x=PI/2
   for(const s of [-1,1]){
    const end=z+s*.132
    const weight=cyl(q,r,r,.1,x,cy,end,pad,6)
    weight.rotation.set(PI/2,PI/6,0)
    cyl(q,r*.83,r*.848,.011,x,cy,end+s*.049,tint,12).rotation.x=PI/2
    cyl(q,r*.602,r*.603,.009,x,cy,end+s*.057,frame,10).rotation.x=PI/2
   }
  }
 }
 wall(6.445,-2.537,.62,2.795,false)
 const chart=canvasMat(1216,364,(g,b,h)=>{
  g.fillStyle='#122932';g.fillRect(0,0,b,h)
  for(let i=0;i<7;i++){
   g.beginPath();g.moveTo(790-i*56,0);g.lineTo(1180-i*56,h)
   g.strokeStyle=i===6?lime:'#316167';g.lineWidth=i===6?6:25;g.stroke()
  }
  g.font='bold 43px Arial';g.fillStyle=lime;g.fillText('02     /     KARDİYO',38,83)
  g.fillStyle=white;g.font='bold 97px Arial';g.fillText('BİSİKLET',35,201)
  g.font='bold 39px Arial';g.fillText(blocks.bike.task,39,298)
  g.strokeStyle=white;g.lineWidth=14;g.lineCap='round';g.lineJoin='round'
  for(const x of [878,1101]){
   g.beginPath();g.arc(x,237,74,0,PI*2);g.stroke()
  }
  g.beginPath()
  for(const [x,y] of [[878,237],[930,125],[1060,125],[972,237],[878,237],[972,237],[912,81],[878,81],[950,81]])g.lineTo(x,y)
  g.stroke()
  g.beginPath();g.moveTo(1101,237);g.lineTo(1036,62);g.lineTo(1098,62);g.stroke()
 },false)
 box(q,3.157,1.019,.081,0,2.32,-.3,frame)
 poster(q,3.054,.917,0,2.32,-.256,chart)
}

function mats(p){
 for(let i=0;i<3;i++){
  const x=-5.74+i*1.71,z=-6
  box(p,.763,.025,1.78,x,.044,z,finish('rubber',['#254647','#294054','#22484c'][i]),.011)
  for(const s of [-1,1]){
   const ink=finish('paint',colors[i])
   box(p,.009,.002,1.693,x+s*.351,.057,z,ink)
   box(p,.707,.002,.008,x,.057,z+s*.847,ink)
   for(let n=0;n<6;n++)box(p,n%2?.042:.091,.002,.009,x+.294*s,.057,-5.39-n*.264,ink)
   for(const y of [-.32,.32]){
    const o=box(p,.227,.002,.016,x+s*.087,.057,z+y,ink)
    o.rotation.y=Math.sign(y)*s*.824
   }
  }
  cyl(p,.104,.104,.737,x,.16,-6.778,finish('canvas','#9ebab6'),16).rotation.z=PI/2
  for(const s of [-1,1]){
   const side=x+s*.368
   cyl(p,.106,.106,.039,x+s*.22,.16,-6.778,finish('canvas',black)).rotation.z=PI/2
   for(let j=1;j<4;j++)cyl(p,.098-.022*j,.098-.022*j,.006,side+s*.005*j,.16,-6.778,j%2?'#5f817e':'#8fafa9').rotation.z=PI/2
  }
 }
}
function lockerKit(p){
 const linen=finish('canvas','#e8e1cc'),knit=finish('canvas','#386d78'),strap=finish('rubber','#12212b')
 const coat=finish('canvas','#244056')
 const bag=group(p,5.931,.524,-5.997)
 bag.rotation.y=.134
 box(bag,.604,.304,.342,0,.145,0,coat,.095)
 box(bag,.414,.172,.067,.026,.115,.154,knit,.033)
 box(bag,.367,.011,.012,.034,.164,.19,strap)
 for(let i=-1;i<=1;i++)box(bag,.023,.069,.007,.023+i*.033,.101,.191,linen).rotation.z=-.4
 for(const s of [-1,1]){
  for(const side of [-1,1]){
   const x=s*.195,z=side*.142
   box(bag,.034,.201,.018,x,.134,z*1.187,strap)
   beam(bag,[x,.237,z*1.102],[s*.098,.369,z*.431],.016,strap)
  }
  beam(bag,[-.098,.369,s*.061],[.098,.369,s*.061],.022,strap)
  box(bag,.528,.013,.01,0,.294,s*.013,strap)
 }
 const bottle=group(p,5.459,.518,-6.082)
 cyl(bottle,.042,.04,.2,0,.1,0,finish('polished','#5a8589'),16)
 cyl(bottle,.025,.042,.034,0,.217,0,knit)
 cyl(bottle,.027,.027,.036,0,.248,0,strap)
 cyl(bottle,.027,.027,.009,0,.231,0,colors[2])
 for(let i=0;i<3;i++){
  const x=4.461+i*.027,y=.542+.051*i
  box(p,.389,.057,.29,x,y,-6, i===1?knit:linen,.026)
  for(const d of [.09,.124])box(p,.013,.058,.292,x+d,y,-6,i===1?linen:knit,.006)
 }
 // Nine number plates share a single canvas, with a half-texel margin.
 const plates=canvasMat(936,62,g=>{
  for(let i=0;i<9;i++){
   const x=i*104
   g.fillStyle='#e8e4d3';g.fillRect(x,0,104,62)
   g.fillStyle='#1a3441';g.font='bold 51px Arial';g.textAlign='center';g.fillText('0'+(i+1),x+52,49)
  }
 },false)
 for(let i=0;i<9;i++){
  const x=2.005+i*.532
  const geo=new T.PlaneGeometry(.132,.081)
  const uv=geo.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,(i+.011+uv.getX(j)*.978)/9)
  mesh(p,geo,plates,x,1.539,-6.785,false)
  box(p,.147,.094,.028,x,1.539,-6.801,finish('bronze','#b89568'))
  for(const y of [.426,1.694])box(p,.022,.107,.051,x-.252,y,-6.809,finish('polished','#819393'))
  cyl(p,.027,.027,.024,x+.161,.962,-6.798,finish('polished','#d7ba89')).rotation.x=PI/2
  box(p,.006,.022,.008,x+.161,.962,-6.783,strap)
 }
}

export function pulseRoom(p,w,wall){
 trainingPanel(p,w)
 weights(p,wall)
 mats(p)
 lockerKit(p)
}
