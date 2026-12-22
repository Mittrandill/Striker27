import * as T from 'three'
import {finish} from './surfaces.js'

const {cos,sin,PI,abs,exp}=Math
function kitPrint(shirt,trim,name,num,street){
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d')
 const w=name?1536:512,h=w*.5
 canvas.width=w;canvas.height=h
 g.scale(w/1536,w/1536)
 g.fillStyle=shirt;g.fillRect(0,0,1536,768)
 // Faint woven herringbone and tonal inserts are printed beneath the lettering.
 g.save()
 const base=new T.Color(shirt)
 g.fillStyle=base.r+base.g+base.b>1.6?'#141e33':'#9cbaff'
 for(let j=0;j<16;j++){
  g.globalAlpha=.028+.038*(1+sin(3.4*j))*.5
  g.beginPath();g.moveTo(0,j*54-280)
  for(let i=0;i<5;i++)g.lineTo(384*i,j*54-69-176*(i%2))
  for(let i=4;i>=0;i--)g.lineTo(384*i,j*54-40-176*(i%2))
  g.closePath();g.fill()
 }
 g.globalAlpha=.73
 const hem=g.createLinearGradient(0,0,0,768)
 hem.addColorStop(0,'#00000080');hem.addColorStop(.2,'#475c8521');hem.addColorStop(.83,'#00000025');hem.addColorStop(.965,'#0000004d');hem.addColorStop(1,'#ffffff22')
 g.fillStyle=hem;g.fillRect(0,0,1536,768)
 g.globalAlpha=1
 for(const center of [384,1152]){
  g.fillStyle='#0412226e';g.fillRect(center-69,0,138,768)
  for(const s of [-1,1]){
   g.fillStyle=trim;g.fillRect(center+s*68-4,0,8,720)
   g.fillStyle='#ffffff45';g.fillRect(center+s*51-2,0,4,744)
  }
 }
 g.fillStyle=trim;g.fillRect(0,12,1536,12);g.fillRect(0,731,1536,7)
 g.restore()
 g.textAlign='center';g.textBaseline='middle'
 const ink=street?'#f6f4e4':trim
 if(name){
  g.fillStyle=ink
  g.font='800 65px Barlow, Arial, sans-serif'
  g.fillText(name.toLocaleUpperCase('tr-TR'),768,161,362)
  g.fillStyle=trim
  g.beginPath();g.moveTo(730,78);g.lineTo(768,88);g.lineTo(806,78);g.lineTo(768,102);g.fill()
 }
 if(!street||name){
  const value=String(num)
  g.font='800 402px Barlow, Arial, sans-serif'
  g.lineWidth=12;g.strokeStyle='#0c16294d';g.strokeText(value,768,387,335)
  g.fillStyle=ink;g.fillText(value,768,387,335)
  g.fillStyle=trim;g.fillRect(742,635,52,5)
  g.font='700 21px Arial';g.fillText('S  T  R  I  K  E  R',768,670)
 }
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=6
 return texture
}

// A fitted shirt around the articulated torso. UVs follow physical height so
// the player name and numbers drape with the cotton folds, including in replays.
export function jersey(body,shirt,trim,name,num,street,quality){
 const print=kitPrint(shirt,trim,name,num,street)
 const m=quality?new T.MeshStandardMaterial({
  map:print,normalMap:finish('weave','#ffffff',3,2).normalMap,
  normalScale:new T.Vector2(.41,.41),roughness:.68
 }):new T.MeshLambertMaterial({map:print})
 const n=name?52:24,l=name?42:17
 const rings=[
  [-.053,.177,.131],[-.021,.177,.132],[.037,.186,.131],[.094,.17,.119],
  [.16,.161,.111],[.236,.169,.118],[.3,.186,.123],[.372,.209,.129],[.419,.213,.127],
  [.445,.214,.116],[.47,.187,.111],[.489,.133,.089],[.51,.077,.077]
 ]
 const verts=[],uv=[],index=[]
 for(let j=0;j<=l;j++){
  const v=j/l,y=-.053+.563*v
  let k=1
  while(k<rings.length-1&&rings[k][0]<y)k++
  const [a,rx,rz]=rings[k-1],[b,sx,sz]=rings[k],blend=(y-a)/(b-a)
  const w=rx+(sx-rx)*blend,d=rz+(sz-rz)*blend
  for(let i=0;i<=n;i++){
   const t=2*PI*i/n,x=sin(t),z=cos(t)
   const rib=exp(-((y-.049)**2)*85),flank=abs(x)**3
   const wrinkles=.0062*rib*sin(y*87+x*4+z*3)+(.0019+flank*.002)*sin(15*t+sin(21*y))+.0024*flank*sin(43*y+9*x)
   const offset=(.0034*sin(4*t)+.005*sin(t*2))*Math.max(0,1-v*6)
   verts.push(x*(w+wrinkles),y+offset,z*(d+wrinkles)+.008*sin(PI*v))
   uv.push(i/n,v)
   if(j&&i){const s=j*(n+1)+i;index.push(s-n-2,s-n-1,s,s-n-2,s,s-1)}
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 const o=new T.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;body.add(o)
}
