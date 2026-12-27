import {PI,canvasMat,random,poster} from './engine.js'
import {sceneChoice} from './encounters.js'

// The two stands share a family motif. Zoe's gift for her brother
// hangs in the square the morning after she makes the sign.
function painted(w,h,bg,draw){
 return canvasMat(w,h,g=>{
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  g.save()
  g.lineWidth=7;g.strokeStyle='#deb064'
  g.strokeRect(13,13,w-26,h-26)
  g.strokeStyle='#ebdfac';g.lineWidth=1.6
  g.strokeRect(24,24,w-48,h-48)
  g.textAlign='center';g.textBaseline='middle'
  draw(g,w,h)
  g.restore()
  for(let j=0;j<3800;j++){
   g.fillStyle=j%3?'#e1d7a620':'#080b191c'
   g.fillRect(random(j+13)*w,random(j+48)*h,2+9*random(j),1+2*random(781+j))
  }
 },false)
}
function citrus(g,x,y,size){
 g.save()
 g.translate(x,y);g.scale(size,size)
 for(const side of [-1,1]){
  g.save();g.scale(side,1)
  g.beginPath();g.moveTo(0,-34);g.quadraticCurveTo(10,-88,74,-72)
  g.quadraticCurveTo(36,-21,0,-34);g.fillStyle='#90bf64';g.fill()
  g.restore()
 }
 g.rotate(-.49)
 g.beginPath();g.ellipse(0,1,58,44,0,0,PI*2)
 g.fillStyle='#f9bf33';g.fill()
 g.beginPath();g.ellipse(1,1,49,35,0,0,PI*2)
 g.fillStyle='#fff4b6';g.fill()
 g.scale(1,.73)
 for(let i=0;i<8;i++){
  g.rotate(PI/4)
  g.beginPath();g.moveTo(5,1);g.arc(0,0,42,.069,PI/4-.069)
  g.fillStyle=i%2?'#f3b22f':'#f4cc58';g.fill()
 }
 g.restore()
}
export function lemonadeSign(){
 return painted(1024,334,'#165652',(g,w,h)=>{
  citrus(g,123,168,1.21);citrus(g,w-123,168,1.21)
  g.font='bold italic 92px Georgia';g.fillStyle='#f8d879'
  g.fillText('Zoe Torres',w/2,94)
  g.font='bold 79px Arial';g.fillStyle='#fef6d5'
  g.fillText('L İ M O N A T A',w/2,185)
  g.font='bold 31px Georgia';g.fillStyle='#f5d890'
  g.fillText('S A H İ L   •   E V   Y A P I M I',w/2,262)
 })
}
export function gift(q,original){
 const plaque=poster(q,3.546,.483,0,2.341,1.384,painted(1536,212,'#156267',(g,w)=>{
  for(const x of [149,w-149])citrus(g,x,121,1.159)
  g.font='bold italic 87px Georgia';g.fillStyle='#fff0bd'
  g.fillText('Milo’nun Limonatası',w/2,81)
  g.font='bold 38px Georgia';g.fillStyle='#fad482'
  g.fillText('Bir bardağı ikiye böldüğümüz ilk yaza    •    Zoe',w/2,155)
 }))
 plaque.visible=false
 return c=>{
  plaque.visible=sceneChoice(c,224)===1
  original.visible=!plaque.visible
 }
}
