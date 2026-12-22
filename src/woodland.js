import {T,quality,cos,sin,PI,random} from './engine.js'

// Each stand uses one instanced mesh. Three intersecting boughs have a common
// trunk, a varied crown profile, and spherical normals pointing out from it.
// Only the individual twigs and leaf clusters live in the transparency map.
export function woodland(){
 const page=document.createElement('canvas')
 page.width=page.height=768
 const g=page.getContext('2d')
 let seed=127.35
 const r=()=>random(seed++),grey=v=>'rgb('+v+','+v+','+v+')'
 function limb(x,y,angle,length,width,order){
  const a=angle+(r()-.5)*.47,u=x+length*sin(a),v=y-length*cos(a)
  g.strokeStyle=order>2?'#79654b':'#655d42'
  g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
  if(order>0){
   for(const s of [-1,1])limb(u,v,a+s*(.34+r()*.53),length*(.56+.19*r()),width*.625,order-1)
  }else{
   const value=134+.109*(640-v)+54*r()
   for(let j=0;j<59;j++){
    const theta=j*2.4,f=44*Math.sqrt(r()),lx=u+f*cos(theta),ly=v+f*sin(theta)
    g.fillStyle=grey(Math.floor(value+(v-ly)*.863+47*(r()-.5)))
    g.beginPath();g.ellipse(lx,ly,4+r()*10,3+r()*5,theta,0,2*PI);g.fill()
   }
  }
 }
 g.lineCap='round'
 g.strokeStyle='#756849';g.lineWidth=24
 g.beginPath();g.moveTo(382,775);g.lineTo(385,523);g.stroke()
 for(let j=0;j<15;j++)limb(384,524-82*r(),(j/14-.5)*2.51,73+r()*69,13,4)
 const map=new T.CanvasTexture(page)
 map.colorSpace=T.SRGBColorSpace;map.userData.keep=false
 const foliage=new T.MeshLambertMaterial({map,alphaTest:.36,side:T.DoubleSide,emissive:0x0a0b06})
 // Both sides of a branch carry the same outward-facing canopy normal.
 foliage.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',
   '#include <normal_fragment_begin>\nnormal *= faceDirection;')
 }
 const position=[],normal=[],uv=[],index=[]
 const count=quality?3:2
 for(let i=0;i<count;i++){
  const a=i*PI/count
  for(const y of [0,1])for(const s of [-1,1]){
   position.push(s*cos(a),y*(1-.062*i),s*sin(a))
   normal.push(s*cos(a)*.32,y+.04,s*sin(a)*.32)
   uv.push((s+1)/2,y)
  }
  const k=i*4
  index.push(k,k+1,k+2,k+1,k+3,k+2)
 }
 const canopy=new T.BufferGeometry()
 canopy.setAttribute('position',new T.Float32BufferAttribute(position,3))
 canopy.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
 canopy.setAttribute('uv',new T.Float32BufferAttribute(uv,2));canopy.setIndex(index)
 return {canopy,foliage}
}
