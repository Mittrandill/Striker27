import {group,PI,box,beam,cyl,poster,finish,batch,canvasMat} from './engine.js'
import {systems} from './formations.js'

export function drawTactics(g,team,shape,players,brief){
 const {name,spots}=systems[shape]
 g.fillStyle='#f8f2db';g.fillRect(0,0,1280,896)
 g.fillStyle=team[2];g.fillRect(0,0,1280,106)
 g.fillStyle=team[3];g.font='italic 900 62px Arial'
 g.textAlign='left'
 g.fillText(team[0].toLocaleUpperCase('tr'),54,74,711)
 g.textAlign='right';g.fillText(name,1228,74)
 g.fillStyle='#25614f';g.fillRect(17,116,1246,766)
 for(let i=0;i<8;i++){
  g.fillStyle='#edf8d409'
  g.fillRect(17+i*164,116,82,766)
 }
 g.strokeStyle='#e9fbdf';g.lineWidth=4
 g.strokeRect(46,139,1188,720)
 const arc=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,PI*2);g.stroke()}
 arc(640,499,97)
 g.fillStyle='#e9fbdf';g.fillRect(638,139,4,720)
 for(const s of [-1,1]){
  g.strokeRect(640+s*594,287,-s*171,424)
  g.strokeRect(640+s*594,399,-s*63,200)
 }
 for(let i=0;i<spots.length;i++){
  const [a,b]=spots[i],x=1221-b*22,y=499+a*11.21
  g.fillStyle='#11161599';g.beginPath();g.arc(x+3,y+7,34,0,2*PI);g.fill()
  g.fillStyle=team[2];g.beginPath();g.arc(x,y,35,0,2*PI);g.fill()
  g.strokeStyle=team[3];arc(x,y,34)
  g.fillStyle=team[3];g.textAlign='center';g.font='900 37px Arial'
  g.fillText(String(players.find(p=>p.j===i)?.number??i+1),x,y+12)
 }
 if(brief){
  const [a,b]=spots[brief.slot],x=1221-b*22,y=499+a*11.21
  // Draw a run towards the box, a press across the nearest lane or
  // a supporting run back into the pocket, starting at the real shirt.
  const press=brief.plan==='press',counter=brief.plan==='counter'
  const direction=a>0?-1:1
  const dx=Math.min(1161-x,counter?286:press?133:90)
  const dy=direction*(press?148:counter?79:117)
  g.save()
  g.strokeStyle='#ffe363';g.fillStyle='#ffe363';g.lineWidth=9;arc(x,y,43)
  g.translate(x,y);g.rotate(Math.atan2(dy,dx))
  const n=Math.hypot(dx,dy)
  g.setLineDash([19,13])
  g.beginPath();g.moveTo(53,0);g.lineTo(n-14,0);g.stroke()
  g.beginPath();g.moveTo(n+8,0);g.lineTo(n-23,-17);g.lineTo(n-23,17);g.fill()
  g.restore()
 }
}

export function tacticsBoard(p,team,index,m){
 const dir=index===0?1:-1
 const q=group(p,dir*4.99,0,-.181)
 q.rotation.y=-dir*.261
 const metal=finish('bronze','#74838a'),navy=finish('enamel','#1a2a35')
 const frame=finish('enamel','#e4e4d4')
 for(const k of [-1,1]){
  box(q,.069,.044,.644,k*.42,.136,0,navy)
  for(const s of [-1,1])cyl(q,.069,.069,.042,k*.42,.079,.24*s,navy,9).rotation.z=PI/2
  box(q,.048,1.376,.051,k*.424,.806,0,metal)
  beam(q,[k*.42,.127,-.288],[k*.42,.527,0],.021,metal,6)
 }
 box(q,1.237,.917,.088,0,1.161,.023,navy,.027)
 box(q,1.176,.843,.064,0,1.161,.051,frame)
 box(q,1.226,.047,.113,0,.683,.085,metal)
 for(let i=0;i<3;i++)cyl(q,.015,.015,.116,-.49+i*.136,.716,.104,[navy,'#d0482d','#3d6a93'][i],8).rotation.z=PI/2
 const note=canvasMat(1280,896,()=>{},false)
 poster(q,1.156,.813,0,1.161,.089,note)
 batch(q)
 let last
 return ()=>{
  const shape=m.formations[index]
  if(last===shape)return
  last=shape
  drawTactics(note.map.image.getContext('2d'),team,shape,m.players.filter(p=>p.side===index))
  note.map.needsUpdate=true
 }
}
