import {CatmullRomCurve3,Vector3} from 'three'

const clamp=x=>Math.min(1,Math.max(0,x))

// Fit the lock to the crown, not to the jaw width. The change of angle
// at the fringe also tucks the ends toward the temples on shorter heads.
export function sculpt(pos,p,cap){
 const {cut,scale}=p
 const haircuts={
  // lateral volume, lift, depth, forward offset, drop at the hairline
  side:[1.115,.005,1.076,.011,.019],
  quiff:[1.086,.000,1.127,.013,.013],
  sweep:[1.042,.003,1.044,.010,.009],
  spikes:[1.052,.005,1.069,.004,.002],
  messy:[1.051,-.003,1.068,.006,.005],
  curls:[1.002,-.002,1.027,.001,.000],
  knot:[1.056,-.002,1.112,.019,.009],
  waves:[1.03,.002,1.092,.011,.006],
  watch:[1.02,-.006,1.034,.007,.012],
  rope:[1.026,-.008,1.014,.006,.013],
  fringe:[1.014,.000,1.029,.003,.000]
 }
 const [sx,dy,sz,dz,fall]=haircuts[cut]
 const flip=p.flip?-1:1
 function clearance(x,y,z){
  if(y<.012)return 1
  const d=Math.sqrt(x*x+y*y+z*z)
  const radius=scalpRadius(cap,x,y,z)
  const gap=radius-d
  const outside=.0025+(cut==='knot'||cut==='side'?.0025:.001)
  if(gap<-.017||gap>.056)return 1
  const blend=clamp((y-.012)/.019)*clamp((.056-gap)/.019)
  const correction=Math.max(0,outside+.62*gap,.91*gap+.001)
  return 1+correction*blend/d
 }
 const volume=cut==='watch'?.996:cut==='messy'?.94:p.volume
 for(let k=0;k<pos.length;k+=3){
  const x=pos[k]*flip*scale[0]/.102
  const y=pos[k+1]*scale[1]/.102
  const z=pos[k+2]*scale[2]/.102
  const crown=clamp(y/.111),band=clamp((y+.086)/.129),front=clamp((z-.006)/.06)
  const part=p.axis*crown*crown
  pos[k]=(x+part*.55)*(1+band*(sx-1))
  pos[k+1]=p.level+y*(1+crown*(volume-1))+dy-fall*front+part*x*1.84
  pos[k+2]=z*(1+band*(sz-1))+dz
  if(cut==='side'||cut==='sweep'||cut==='spikes'){
   const tip=clamp((z-.074)/.023)*clamp((.122-y)/.061)
   pos[k+2]-=tip*(cut==='side'?.013:.008)
  }
  if(cut==='spikes'||cut==='messy'){
   // Curve the short ends back into the nape.
   const t=clamp((-z-.064)/.052)*clamp((-.014-y)/.029)
   pos[k+2]+=t*.036
   pos[k+1]-=t*.007
  }
  if(cut==='knot'&&!p.female){
   const tuck=clamp((y-.088)/.05)
   pos[k]*=1-.22*tuck
   pos[k+1]-=tuck*(.024+.16*(y-.135))
   pos[k+2]-=tuck*(.04+.2*z)
  }
  if(cut==='rope'){
   const edge=clamp((.018-y)/.08)
   pos[k+1]-=.011*edge*(1+Math.sin(x*144)*.7)
   pos[k+2]+=.012*edge
  }
  if(cut==='waves'&&pos[k]*flip<-.022){
   const t=clamp((.058-y)/.041)*clamp((z-.017)/.035)
   const across=clamp((-flip*pos[k]-.041)/.028)
   const fringe=.018+1.19*Math.max(0,y-.005)
   pos[k+2]-=Math.max(0,pos[k+2]-fringe)*across*clamp((.065-y)/.039)
   pos[k]-=flip*t*.0016
   pos[k+1]+=t*.005
  }
  const fit=clearance(pos[k],pos[k+1]-p.level,pos[k+2])
  pos[k]*=fit
  pos[k+1]=p.level+(pos[k+1]-p.level)*fit
  pos[k+2]*=fit
  if(cut==='watch'){
   const u=pos[k]/(p.scale[0]*.93),v=(pos[k+2]+.004)/(p.scale[2]*1.13)
   const r=Math.sqrt(u*u+v*v)
   if(r>.82){
    const rise=pos[k+1]-p.level-.024*v/r
    const band=1-.1*clamp((.056-rise)/.019)
    const shrink=Math.min(1,band/r)
    pos[k]*=shrink
    pos[k+2]=(pos[k+2]+.004)*shrink-.004
   }
  }
 }
}

// Stereographic lookup on the upper hemisphere, including the temples.
export function scalpRadius(cap,x,y,z){
  y=Math.max(y,.078*Math.sqrt(x*x+z*z))
  const d=Math.sqrt(x*x+y*y+z*z)
  const u=16+16*x/(d+y),v=16+16*z/(d+y)
  const i=Math.floor(u),j=Math.floor(v),k=i*33+j
  const a=cap[k]+(cap[k+1]-cap[k])*(v-j)
  const b=cap[k+33]+(cap[k+34]-cap[k+33])*(v-j)
  const radius=.0005*(a+(b-a)*(u-i))

  return radius
}

// Folded band on the knitted caps. The visible edges turn inwards,
// covering the cut at the ear and the edge of the original wool.
function cuff(vertex,face,p,a){
 const start=vertex.count(),n=288
 const profile=[[.83,0],[.99,0],[1.014,2],[1.018,5],[1.013,25],
  [1.005,30],[.991,32],[.96,33],[.88,32],[.78,26]]
 const w=p.scale[0]*.93,d=p.scale[2]*1.13
 const tilt=a.seed===255?-.052:.036
 for(const [j,[radius,dy]] of profile.entries()){
  for(let i=0;i<n;i++){
   const u=i*Math.PI*2/n
   const rib=Math.cos(72*u+.023*dy)
   const r=radius+.007*rib
   const x=w*r*Math.sin(u)
   const y=p.level+.010+tilt*x+.024*Math.cos(u)+dy*.001
   const z=d*r*Math.cos(u)-.004
   const value=(.88+.13*rib)*(j>1&&j<6?1.21:.81)
   vertex(x,y,z,value)
   if(j)face(start+(j-1)*n+i,start+(j-1)*n+(i+1)%n,n)
  }
 }
}

// Free ends over a cropped base. The roots turn back into the volume
// of the crown. Each lock has an elliptical section and a tapered tip.
function tousled(tuft,p,a){
 const [part,lean,fall,height]={
  15:[-13,28,29,5],44:[27,-55,13,-3],250:[-32,41,19,10],667:[15,-16,26,6]
 }[a.seed]||[0,20,20,0]
 for(let i=-5;i<=5;i++){
  const x=i*13
  const across=x<part?-1:1
  const u=x/72,side=Math.abs(u)
  const wave=Math.sin(21*i+1.6*part),curl=Math.sin(i*2.7)
  const h=height+wave*4
  const tip=fall*(.41+.59*(1-side))+wave*9+curl*4
  const rise=side*31
  const bend=lean*(1-side*.91)+across*(7+side*15)
  const arch=1-side*side*.32
  const points=[
   [.45*x+part*.57,93+height-rise*.3,-15],
   [.62*x+part*.39,128+h-rise*.77,(28+wave*6)*arch],
   [.89*x+part*.13,119+h-rise,72*arch],
   [x+bend*.27-wave*5,97+h*.68-rise,(99+wave*4)*arch],
   [x+bend*.54+wave*6,73-tip*.42-rise*.47,(112+curl*4)*arch],
   [x+bend*.84+curl*4,63-tip-rise*.52,(113+wave*3)*arch],
   [x+bend+8*curl,56-tip-rise*.6,(106+curl*6)*arch]
  ]
  const width=12.2+wave*2.3
  tuft(points,width,.71,.99+.11*curl)
  const strand=points.map(([x,y,z],i)=>[x+5+4*Math.sin(i),y+5-i*1.79,z+4.7+i*.43])
  tuft(strand,2.8,.87,1.16+.14*wave)
  const curlTip=points.map(([x,y,z],k)=>[x-4-4*Math.cos(k+wave*2),y+5-k*1.45+curl*k,z+6.1+4*wave])
  tuft(curlTip,4.2,1,.9+.14*wave)
 }
}

// The light streak on the original side part crosses several texture
// islands. Give it a continuous profile from the part to the temple.
function flowing(vertex,face,p,a){
 const sign=p.flip?-1:1
 const sx=sign*p.scale[0]/102,sy=p.scale[1]/102,sz=p.scale[2]/102
 function tuft(path,width,ratio,brightness){
  const spline=new CatmullRomCurve3(path.map(([x,y,z])=>new Vector3(x*sx,y*sy+p.level,z*sz)))
  const v=new Vector3(),u=new Vector3(),d=new Vector3(),k=new Vector3(),point=new Vector3()
  const start=vertex.count(),length=32,n=16
  for(let i=0;i<=length;i++){
   const t=i/length
   spline.getPoint(t,v)
   spline.getTangent(t,d)
   u.set(v.x*.74,0,v.z).normalize()
   k.crossVectors(u,d).normalize()
   u.crossVectors(d,k).normalize()
   const scale=width*.001*(.017+Math.sin(Math.PI*t)**.56)*(1.24-.55*t)
   for(let j=0;j<n;j++){
    const r=j*Math.PI*2/n
    const sheen=Math.sin(r*5+.16*Math.cos(t*5))
    point.copy(v).addScaledVector(k,scale*Math.cos(r))
     .addScaledVector(u,scale*ratio*(1+.037*sheen)*Math.sin(r))
    vertex(point.x,point.y,point.z,brightness*(.8+.19*sheen+.23*Math.sin(r)),d)
    if(i)face(start+(i-1)*n+j,start+(i-1)*n+(j+1)%n,n)
   }
  }
 }
 if(p.cut==='messy')return tousled(tuft,p,a)
 const fall=a.seed===206?10:a.seed===201?6:2
 const low=47-fall
 // Turn the longer side around the temple, tuck under at the ear
 // and return the ends to the back of the bob.
 tuft([[-84,low-5,78],[-98,low-19,65],[-112,15,44],[-123,4,23],[-126,-8,-4],[-124,-27,-32],[-115,-46,-51],[-103,-71,-65]],12.7,.8,.944)
 tuft([[-92,low-13,73],[-110,10,47],[-123,-5,28],[-126,-15,4],[-125,-31,-18],[-120,-53,-32],[-109,-70,-29],[-99,-81,-24]],10.56,.74,1.12)
 tuft([[-98,27,58],[-108,10,50],[-117,-6,37],[-123,-16,22],[-126,-29,7],[-123,-49,-4],[-111,-65,-2]],7.83,.91,.89)
 tuft([[29,76,73],[8,91,90],[-21,88,105],[-39,66,109],[-51,low,105],[-70,low-17,91],[-89,low-24,69],[-105,low-15,41]],12,1.17,a.seed===206?1.36:1.01)
 tuft([[27,70,72],[6,78,96],[-20,74,107],[-40,low+9,103],[-56,low-11,97],[-80,low-26,71],[-99,low-25,45]],9,1,.83)
 tuft([[28,79,80],[10,93,90],[-12,93,104],[-35,76,115],[-55,low+5,116],[-68,low-11,103],[-90,low-12,77]],3.3,1,1.43)
}

export function crownDetail(p,a,pos,index,shade){
 const build=p.cut==='watch'?cuff:p.cut==='waves'||p.cut==='messy'?flowing:null
 if(!build)return {pos,index,shade}
 const points=Array.from(pos),faces=Array.from(index),shades=Array.from(shade),directions=[]
 function vertex(x,y,z,v,dir){
  if(dir)directions.push(Math.round(dir.x*127),Math.round(dir.y*127),Math.round(dir.z*127))
  points.push(x,y,z)
  shades.push(clamp(v*.5)*250)
 }
 vertex.count=()=>shades.length
 function face(i,j,n){faces.push(i,j,i+n,i+n,j,j+n)}
 build(vertex,face,p,a)
 return {pos:new Float32Array(points),index:new Uint16Array(faces),shade:new Uint8Array(shades),directions}
}
