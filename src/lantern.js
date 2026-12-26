import {T,mesh,group,mat,flat,ell,cyl,batch,glow,PI,tau,cos,sin,random} from './engine.js'
import {cord} from './cedar.js'
import {glazes,radius,vesselHeight,windows,contour} from './throwing.js'
import {glass} from './blue-hour.js'

const {abs,pow,sign}=Math
function canvas(w,h){
 const sheet=document.createElement('canvas')
 sheet.width=w;sheet.height=h
 const tex=new T.CanvasTexture(sheet)
 tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=T.RepeatWrapping
 tex.anisotropy=4
 return tex
}

function glazing(texture,piece,wet){
 const map=texture.image,{width:w,height:h}=map,g=map.getContext('2d')
 const {hex,detail,clay}=glazes[piece.glaze]
 g.save()
 g.setTransform(w/1024,0,0,h/512,0,0)
 const bg=g.createLinearGradient(0,0,0,512)
 bg.addColorStop(0,wet?'#db9260':hex)
 bg.addColorStop(.94,wet?'#a15635':hex)
 bg.addColorStop(.98,wet?'#984c32':clay)
 g.fillStyle=bg;g.fillRect(0,0,1024,512)
 // Faint marks left by the sponge, flecks of grog and falling glaze.
 for(let j=0;j<389;j++){
  const y=random(604+j)*512
  g.globalAlpha=(wet?.089:.046)*random(132+j)
  g.fillStyle=j%3?'#652f20':'#fff6ca'
  g.fillRect(0,y,1024,.513+3*random(j)**3)
 }
 for(let j=0;j<2312;j++){
  g.globalAlpha=.21*random(234+j)
  g.fillStyle=j%3?'#522c14':'#fffde3'
  const v=.38+1.6*random(j+21)**3
  g.fillRect(1024*random(j),512*random(j+19),v,v*.814)
 }
 g.globalAlpha=1
 if(!wet){
  g.beginPath();g.moveTo(0,512)
  for(let j=0;j<=1024;j+=4){
   const theta=j*tau/1024
   g.lineTo(j,479+3*sin(theta*16)+13*pow(.5+.5*sin(theta*29+1.3*sin(theta*7)),5))
  }
  g.lineTo(1024,512);g.fillStyle=clay;g.fill()
  g.fillStyle=detail
  for(const [y,r] of [[8,7],[21,2],[81,2],[88,4],[418,3],[424,1],[465,4]])g.fillRect(0,y,1024,r)
  g.fillStyle='#c09147'
  for(const y of [1,15,83,427,469])g.fillRect(0,y,1024,3)
  for(const y of [51,447]){
   g.strokeStyle=detail;g.lineWidth=2;g.beginPath()
   const dir=y===51?1:-1
   for(let x=0;x<1025;x+=2)g.lineTo(x,y+dir*6*sin(tau*x/64))
   g.stroke()
   for(let j=0;j<32;j++){
    const a=j*32
    const d=dir*(j%2?-1:1)
    g.beginPath();g.ellipse(a+15,y-6*d,11,4,-d*.31,0,tau)
    g.fillStyle=detail;g.fill()
    g.beginPath();g.arc(a+1,y,2.84,0,tau);g.fillStyle='#e8bb72';g.fill()
   }
  }
  for(let j=0;j<9;j++){
   const x=1024*(j+1)/9
   g.fillStyle=detail
   for(const d of [-1,1]){
    g.beginPath();g.moveTo(x,252)
    g.quadraticCurveTo(x+24,259-28*d,x,259-61*d)
    g.quadraticCurveTo(x-24,259-28*d,x,252)
    g.fill()
   }
  }
  windows(piece,(u,v,a,b,ink,pattern)=>{
   g.beginPath()
   for(let j=0;j<=48;j++){
    const [x,y]=contour(pattern,j*tau/48)
    g.lineTo(1024*(u+a*x),512*(1-v-b*y))
   }
   g.closePath()
   g.strokeStyle=detail;g.lineWidth=12;g.stroke()
   g.strokeStyle='#d2a156';g.lineWidth=6;g.stroke()
   g.globalCompositeOperation='destination-out';g.fill()
   g.globalCompositeOperation='source-over'
  })
 }
 g.restore()
 texture.needsUpdate=true
}

function spunShell(p,ink,high){
 const sectors=high?90:45,levels=high?48:24
 const geo=new T.BufferGeometry(),index=[],uv=[],samples=[]
 for(let j=0;j<=levels;j++)samples.push([j/levels,0])
 samples.push([1.009,-.001],[1.018,-.004],[1.012,-.009],[1,-.011])
 for(let j=levels-1;j>=0;j--)samples.push([j/levels,-.011])
 const row=sectors+1
 for(let i=0;i<samples.length;i++)for(let j=0;j<row;j++){
  uv.push(j/sectors,Math.min(1,samples[i][0]))
  if(i&&j){
   const d=i*row+j
   index.push(d-row-1,d-row,d,d-row-1,d,d-1)
  }
 }
 const pos=new T.BufferAttribute(new Float32Array(uv.length/2*3),3).setUsage(T.DynamicDrawUsage)
 const normal=new T.BufferAttribute(new Float32Array(pos.array.length),3).setUsage(T.DynamicDrawUsage)
 const sx=new Float32Array(row),cz=new Float32Array(row)
 const y=new Float32Array(samples.length),r=new Float32Array(samples.length)
 for(let j=0;j<row;j++){
  const t=tau*(j%sectors)/sectors
  sx[j]=sin(t);cz[j]=cos(t)
 }
 // Wheel limits are 161 mm in radius and 355 mm to the top of the lip.
 geo.boundingSphere=new T.Sphere(new T.Vector3(0,.181,0),.246)
 geo.setAttribute('normal',normal)
 geo.setAttribute('position',pos)
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(index)
 const wall=mesh(p,geo,ink,0,0,0)
 const foot=cyl(p,.102,.098,.017,0,.007,0,mat('#a45f39',.75),sectors)
 return {wall,foot,mould(piece,h){
  // A ring has one tangent in profile. Reuse it around the axis and
  // duplicate the seam normal exactly, including on the lip and inside.
  for(let i=0;i<samples.length;i++){
   const [v,gap]=samples[i]
   r[i]=radius(piece.r,v)*.001+gap
   y[i]=v*h+.011
  }
  for(let i=0;i<samples.length;i++){
   const a=Math.max(i-1,0),b=Math.min(i+1,samples.length-1)
   const dr=r[b]-r[a],dy=y[b]-y[a],length=Math.sqrt(dr*dr+dy*dy)
   const side=dy/length,up=-dr/length
   for(let j=0;j<row;j++){
    const k=i*row+j
    pos.setXYZ(k,r[i]*sx[j],y[i],r[i]*cz[j])
    normal.setXYZ(k,side*sx[j],up,side*cz[j])
   }
  }
  pos.needsUpdate=normal.needsUpdate=true
 }}
}

function setGlass(geometry,piece,h,fine){
 const xyz=[],tone=[],ix=[],uv=[]
 const col=new T.Color()
 const segments=fine?32:16
 windows(piece,(u,y,a,b,tint,pattern,id)=>{
  const center=xyz.length/3
  function point(q,t){
   const [dx,dy]=contour(pattern,t)
   const theta=tau*(u+dx*q*a)
   const v=y+dy*q*b
   const size=radius(piece.r,v)*.001+.0091-q*q*.008
   xyz.push(size*sin(theta),v*h+.011,size*cos(theta))
   col.set(glass[tint].hex)
   col.multiplyScalar(.861+.147*dy+.231*random(id+t)-.344*q**6)
   col.toArray(tone,tone.length)
   uv.push(.5+.481*q*dx,.5+.481*q*dy)
  }
  point(0,0)
  const rings=fine?[.195,.41,.59,.78,.942,1.064]:[.514,.931,1.064]
  for(let i=0;i<rings.length;i++)for(let j=0;j<segments;j++){
   point(rings[i],tau*j/segments)
   const d=center+1+i*segments+j,k=j===segments-1?d-j:d+1
   if(!i)ix.push(center,d,k)
   else ix.push(d-segments,d,k,d-segments,k,k-segments)
  }
 })
 geometry.setIndex(ix)
 geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setAttribute('color',new T.Float32BufferAttribute(tone,3))
 geometry.computeVertexNormals()
 if(xyz.length)geometry.computeBoundingSphere()
}

function bail(p){
 const handle=group(p)
 const gold=mat('#b4813c',.28,.594)
 const a=Array.from({length:17},(_,i)=>{
  const t=i*PI/16
  return [cos(t)*.108,.132*sin(t),0]
 })
 cord(handle,a,.0042,gold,42)
 cord(handle,a.slice(6,11),.0097,mat('#62442b',.575),16)
 for(const s of [-1,1])ell(handle,.012,.012,.008,s*.106,0,0,gold)
 batch(handle)
 return handle
}

function sparkle(){
 const tex=canvas(128,128),c=tex.image.getContext('2d')
 const light=c.createRadialGradient(47,41,1,64,64,66)
 light.addColorStop(0,'#ffffec');light.addColorStop(.59,'#e0efed');light.addColorStop(.921,'#b5bfc1');light.addColorStop(1,'#545566')
 c.fillStyle=light;c.fillRect(0,0,128,128)
 for(let i=0;i<676;i++){
  c.fillStyle=i%6?'#fffdf82b':'#1c526633'
  c.fillRect(128*random(i),128*random(i+45),2,2)
 }
 c.strokeStyle='#fffd';c.lineWidth=3;c.beginPath();c.arc(64,66,49,3.64,4.17);c.stroke()
 return tex
}

// Every wheel, shelf and festival hook displays the stored turning. Maps
// are repainted on decoration changes only, never during normal frames.
export function lantern(parent,high=false){
 const root=group(parent)
 const map=canvas(high?1024:512,high?512:256)
 const slip=new T.MeshStandardMaterial({map,roughness:.319,side:T.DoubleSide,alphaTest:.5})
 const shell=spunShell(root,slip,high)
 const glossy=new T.MeshStandardMaterial({map:sparkle(),roughness:.199,metalness:.08,
  vertexColors:true,side:T.DoubleSide,emissive:0x000000})
 // Illuminate each pane through its own coloured glass. A single mesh
 // serves all three bands, including on mobile.
 glossy.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
   'totalEmissiveRadiance *= diffuseColor.rgb;')
 }
 const tiles=mesh(root,new T.BufferGeometry(),glossy,0,0,0)
 const halo=glow(root,0,.16,0,.7,.7,'#ffc55f',.65)
 halo.material=halo.material.clone()
 const handle=bail(root)
 const wick=group(root)
 // A tall candle leaves its wick just under the lip. Its flame is
 // reachable through the mouth, even on a tall, narrow turning.
 const candle=cyl(wick,.033,.04,1,0,.057,0,mat('#eed1a2',.72),20)
 const thread=cyl(wick,.0023,.0032,.016,0,0,0,mat('#34241d',.6),7)
 const flame=ell(wick,.012,.029,.013,0,.137,0,flat('#ffc16e',3))
 let paint,shape,active=false
 const api={root,handle,tiles,halo,flame,wick,body:shell.wall,height:.26}
 api.set=(piece,wet=false)=>{
  const outline=piece.r.join(',')
  const surface=wet?'slip':[piece.glaze,piece.motif,...piece.beads].join(',')
  const height=vesselHeight(piece.r)
  if(surface!==paint){
   glazing(map,piece,wet)
   slip.roughness=wet?.518:.311
  }
  if(shape!==outline){
   shell.mould(piece,height)
   handle.position.y=height+.003
   handle.scale.x=radius(piece.r,1)*.00946
   api.height=height+.011
   candle.scale.y=height-.036
   candle.position.y=.014+candle.scale.y*.5
   thread.position.y=height-.017
   flame.position.y=height+.009
  }
  const glazed=!wet&&piece.beads.length>0
  if(glazed&&(surface!==paint||shape!==outline)){
   const old=tiles.geometry
   tiles.geometry=new T.BufferGeometry()
   setGlass(tiles.geometry,piece,height,high)
   old.dispose()
   halo.material.color.set(glass[piece.beads[0]].hex)
  }
  tiles.visible=glazed
  handle.visible=wick.visible=!wet
  paint=surface;shape=outline
  active=glazed
  if(!glazed)halo.visible=flame.visible=false
 }
 api.animate=(age,amount=1)=>{
  const glow=amount*(.901+.027*sin(age*8.63)+.056*cos(age*4.76)+.016*sin(age*17.4))
  halo.visible=flame.visible=!!(active&&glow>.001)
  if(active){
   flame.scale.z=.011+.004*cos(age*7.16)
   flame.rotation.z=.123*sin(age*6.21)
   halo.material.opacity=glow*.522
   glossy.emissive.setScalar(glow*.81)
   glossy.color.setScalar(1+glow*.414)
   slip.emissive.setRGB(.072*glow,.028*glow,.006*glow)
  }
 }
 return api
}
