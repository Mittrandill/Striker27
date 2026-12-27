import {canvasMat} from './engine.js'

const navy='#143043',sea='#047b80',gold='#ecbd65',white='#f5eed9'
export function crest(){
 return canvasMat(384,448,q=>{
  q.beginPath();q.moveTo(20,26);q.lineTo(364,26);q.lineTo(364,226)
  q.bezierCurveTo(364,341,249,397,192,424);q.bezierCurveTo(135,397,20,341,20,226)
  q.closePath();q.fillStyle=sea;q.fill()
  q.strokeStyle=gold;q.lineWidth=18;q.stroke()
  q.fillStyle=navy;q.fillRect(29,35,326,142)
  q.fillStyle=white;q.textAlign='center';q.font='900 105px Arial';q.fillText('AAC',192,144)
  q.strokeStyle=white;q.lineWidth=13
  for(let y=228;y<332;y+=43){
   q.beginPath();q.moveTo(108,y);q.quadraticCurveTo(147,y-35,192,y)
   q.quadraticCurveTo(237,y+35,276,y);q.stroke()
  }
 },true,true)
}
