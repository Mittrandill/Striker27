// Eight local silhouettes in one atlas. Work in a 512 by 640 cell from
// the roots upwards. Stamps are small sunlit sprays, reused across species.
const {max,min,sin,cos,PI}=Math
let seed
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const between=(a,b)=>a+(b-a)*random()
function surface(w,h){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 return c.getContext('2d')
}

const shade=(v,k=1)=>'rgb('+Math.round(v*k)+','+Math.round(v)+','+Math.round(v*.87)+')'
function spray(type,light){
 const g=surface(152,146)
 const n=type===1?317:179
 const radius=type===1?1.74:type===2?2.173:3.673
 // Ragged branch tips catch small patches of sun. Retain holes in the
 // shaded core so a second plane and neighbouring trees show through.
 const cloud=g.createRadialGradient(72,82,4,74,79,60)
 cloud.addColorStop(0,shade(light*.71))
 cloud.addColorStop(.33,shade(light*.61));cloud.addColorStop(1,'rgba(81,93,67,0)')
 g.fillStyle=cloud;g.fillRect(5,13,142,132)
 const phase=random()*6
 for(let i=0;i<n;i++){
  const a=2.39996*i
  const r=Math.sqrt(random())*(55+7*sin(a*4+phase)+5*sin(a*9-phase))
  const x=76+sin(a)*r,y=76+cos(a)*r*.93+4*cos(x*.247)
  const value=light+(75-y)*.69+between(-64,48)+19*sin(x*.17+y*.093)
  g.fillStyle=shade(value,between(.89,1.09))
  g.beginPath()
  const w=radius*between(.69,1.57)
  const turn=type===1?between(-.8,.8)-.53:between(-.81,1.74)
  g.ellipse(x,y,w*(type===1?5.7:type===2?3.74:1.86),w,turn,0,PI*2)
  g.fill()
 }
 return g.canvas
}
function limb(g,ax,ay,x,y,wide,bend=0){
 const mx=(ax+x)*.5+bend,my=(ay+y)*.5+Math.abs(bend)*.272
 const a=Math.atan2(y-ay,x-ax),dx=sin(a)*wide,dy=-cos(a)*wide
 g.beginPath()
 g.moveTo(ax+dx,ay+dy)
 g.quadraticCurveTo(mx+.65*dx,my+.65*dy,x+dx*.256,y+dy*.256)
 g.lineTo(x-dx*.256,y-dy*.256)
 g.quadraticCurveTo(mx-.65*dx,my-.65*dy,ax-dx,ay-dy)
 g.fillStyle='#927764';g.fill()
 if(wide<.97)return
 for(let i=0;i<5;i++){
  const f=between(-.77,.78)
  g.lineWidth=wide*(i?.131:.744)
  g.strokeStyle=i?(f<0?'#674d3c':'#a88f72'):'#624c41'
  g.beginPath();g.moveTo(ax+f*dx,ay+f*dy)
  g.quadraticCurveTo(mx+.63*f*dx,my+.63*f*dy,x+.2*f*dx,y+.2*f*dy);g.stroke()
 }
}

export function woodlandPage(){
 seed=14417
 const g=surface(2048,1280)
 const brushes=[0,1,2].map(type=>[103,137,168,194,227,246].map(v=>spray(type,v)))
 const leaves=[]
 function point(x,y,r,w,l,angle=0,type=0){
  if(x-r<1||x+r>511||y-w<2||y+w>632)return
  leaves.push({x,y,r,w,l,angle,type})
 }
 function bloom(){
  // Paint in height order with the shaded spray behind the sunlit one.
  leaves.sort((a,b)=>b.y-a.y+29*(a.l-b.l))
  for(const {x,y,r,w,l,angle,type} of leaves){
   g.save()
   g.translate(x,y);g.rotate(angle)
   g.drawImage(brushes[type][min(5,max(0,Math.round(l)))],-r,-w,2*r,2*w)
   g.restore()
  }
  leaves.length=0
 }
 function canopy(kind){
  const olive=kind===5,wide=kind===2,scrub=kind===6,bloom=kind===7
  const root=scrub?601:wide?331:olive?442:kind===1?389:406
  const count=scrub?13:wide?12:kind===1?12:9
  const off=between(-15,15)
  const thick=olive?26:wide?15:scrub?7:17
  const fork=256+off
  limb(g,256,652,fork,root,thick,olive?32:between(-19,19))
  for(let i=0;i<count;i++){
   const t=2*i/(count-1)-1
   const k=t*.946+between(-.069,.069),f=Math.abs(k)
   const x0=fork+between(-3.5,3.5),y0=root+between(1,13)
   const x=256+k*between(151,214),y=(wide?103:106)+f**1.59*(wide?101:scrub?282:149)+between(-46,61)
   const mx=x0+.39*(x-x0)+between(-32,32)
   const my=y0*.56+y*.44+(wide?21:0)
   limb(g,x0,y0,mx,my,between(5,11),between(-18,19))
   const twigs=scrub?11:wide?9:olive?9:8
   for(let j=0;j<twigs;j++){
    const side=between(-1,1)
    const a=min(467,max(45,x+side*between(21,78))),b=min(526,max(49,y+between(-38,wide?65:116)+side*17))
    const xx=mx*.36+a*.64+between(-14,14),yy=my*.36+b*.64+between(-6,16)
    limb(g,mx,my,xx,yy,between(1.9,5),between(-22,22))
    limb(g,xx,yy,a,b,2.191,between(-16,11))
    const size=(wide?48:olive?36:kind===1?41:46)*between(.61,1.4)
    const u=wide?1.12:kind===1?.873:1
    const v=wide?.518:kind===1?1.23:.838
    const l=1.48+between(-1.036,1.24)+(y-b)*.017
    const type=wide?1:olive||bloom?2:0
    const turn=between(-.73,.73)*(wide?.418:1)
    point(a,b,size*u,size*v,l,turn,type)
    point(a+between(-13,13),b-size*v*.476,.728*size*u,.763*size*v,l+between(.29,2.74),turn,type)
    // Inner sprays keep crooked lower boughs partly visible.
    if(j%4===0)point(xx,yy,size*u,size*v,l-.734,turn,type)
    if(scrub||kind===1&&j%4===0){
     const m=scrub?my:yy+62
     for(let p=0;p<3;p++)
      point(xx+between(-28,28),m+between(-68,33),size*.84,size,l,turn,type)
    }
   }
  }
 }
 function spire(){
  limb(g,256,640,251,36,19)
  for(let i=0;i<234;i++){
   const t=random(),y=61+t*452
   const x=247+sin(4*t)*14+between(-1,1)*163*(.044+.956*Math.pow(sin(2.14*t),.919))
   const r=between(28,63)
   const l=1.7+(256-x)*.008+between(-1.91,1.38)
   point(x,y,r,r*1.18,l,between(-.627,.624),1)
   if(i%4===0)point(x,y-r*.543,r*.65,r*.893,l+1.4,.16,2)
  }
  for(let k=0;k<11;k++)point(252+between(-21,21),42+k*12,28+k*1.67,43,3.95,.24,1)
 }
 function cedar(){
  limb(g,256,643,253,67,13.82)
  for(let i=0;i<16;i++){
   const t=i/16,y=526-469*t
   for(const sign of [-1,1]){
    const width=between(124,248)*(1-t*.89)
    const x=256+sign*width,v=y+between(-14,14)+.175*width
    limb(g,256,y,x,v,3.91-2.14*t,sign*13)
    for(let k=0;k<7;k++){
     const f=(k+random())/7
     const a=256+sign*f*width,b=y+(v-y)*f+11*sin(f*PI)
     const r=between(29,56)*(1-.41*t)
     point(a,b,r,r*.751,between(.31,3.26),sign*.57,1)
     point(a+sign*11,b-r*.417,r*.779,r*.478,between(2.28,4.82),-sign*.174,1)
    }
   }
  }
  point(255,63,36,54,3,.067,1)
 }
 for(let species=0;species<8;species++){
  g.save()
  g.translate((species%4)*512,(species>>2)*640)
  g.beginPath();g.rect(7,7,498,627);g.clip()
  if(species===3)spire()
  else if(species===4)cedar()
  else canopy(species)
  bloom()
  g.restore()
 }
 return g.canvas
}
