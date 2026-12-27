import {T,canvasMat} from './engine.js'
import {clubEmblem} from './club-emblems.js'

export function diodes(material,width,height){
 // The actual canvas contains the typography. The gaps between the
 // diodes fade away before they can alias in a moving broadcast camera.
 material.onBeforeCompile=s=>{
  s.uniforms.spacing={value:new T.Vector2(width,height)}
  s.fragmentShader='uniform vec2 spacing;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 p=vMapUv*spacing;
   float visibility=1.-smoothstep(.209,.749,length(fwidth(p)));
   vec2 q=fract(p)-.5;
   float cell=smoothstep(.298,.556,length(q));
   diffuseColor.rgb=diffuseColor.rgb*(1.056+visibility*(.223-.674*cell))+.0013;
  `)
 }
 return material
}
export function scoreFace(host,opponent){
 const c=document.createElement('canvas')
 c.width=1024;c.height=288
 const g=c.getContext('2d')
 const fade=g.createLinearGradient(0,0,0,288)
 fade.addColorStop(0,'#14283e');fade.addColorStop(1,'#04101e')
 g.fillStyle=fade;g.fillRect(0,0,1024,288)
 for(const [team,x] of [[host,0],[opponent,762]]){
  g.save()
  g.translate(x,0)
  g.fillStyle=team[2]
  g.fillRect(0,0,262,288)
  g.beginPath();g.rect(0,0,262,288);g.clip()
  g.fillStyle=team[3]
  g.fillRect(0,281,262,7)
  g.globalAlpha=.104
  for(let i=-1;i<8;i++){
   const x=i*68-197
   g.beginPath();g.moveTo(x,288);g.lineTo(x+146,0)
   g.lineTo(x+177,0);g.lineTo(x+31,288);g.fill()
  }
  g.globalAlpha=1
  clubEmblem(g,team,131,103,176)
  g.font='900 36px Arial';g.textAlign='center'
  g.fillText(team[0].toLocaleUpperCase('tr-TR'),131,248,233)
  g.restore()
 }
 for(const x of [296,638]){
  g.fillStyle='#6e95ac';g.fillRect(x,212,93,2)
  g.fillStyle='#aabfc9';g.fillRect(x,218,93,1)
 }
 return c
}

// Alternate stripes and chevrons by section. The hem aligns with the
// vertical flagpole. The badge is woven into the same deforming surface.
export function bannerPrint(team){
 const banner=canvasMat(1024,576,(g,w,h)=>{
  g.fillStyle=team[2];g.fillRect(0,0,w,h)
  g.fillStyle=team[3]
  for(const y of [0,h-60])g.fillRect(0,y,w,60)
  for(const y of [78,h-88])g.fillRect(0,y,w,10)
  for(let k=0;k<2;k++){
   for(let j=0;j<3;j++){
    const x=34+j*77
    g.beginPath()
    g.moveTo(x,124);g.lineTo(x+84,h/2);g.lineTo(x,h-124)
    g.lineTo(x+39,h-124);g.lineTo(x+123,h/2);g.lineTo(x+39,124);g.fill()
   }
   g.translate(w,0);g.scale(-1,1)
  }
  clubEmblem(g,team,512,288,411)
  g.fillStyle='#fff2d8';g.fillRect(0,0,17,h)
  g.fillStyle='#00000019'
  for(let y=1;y<h;y+=4)g.fillRect(0,y,w,1)
  g.setLineDash([7,5]);g.strokeStyle='#ffffe2b8';g.lineWidth=2
  g.strokeRect(22,8,w-32,h-16)
 })
 return banner
}
