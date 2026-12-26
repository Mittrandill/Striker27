import {T,PI,group,V,cam,box,mesh,ell,beam,poster,finish,mat,batch,canvasMat,sin,cos} from './engine.js'
import {smooth} from './data.js'
import {btn,icon} from './ui.js'
import {sound} from './audio.js'
import {cleanName} from './throwing.js'
import {postbag,readCard,frameCard,framed} from './keepsakes.js'
import {drawNote,drawPrint} from './street-print.js'

const width=.222,height=width*.625,spacing=.249
const half=.5*width
const scaleAt=length=>Math.min(1,5/length)
const slot=(i,length)=>(i-(length-1)*.5)*spacing*scaleAt(length)
const sag=x=>.077+x*x*.124
const altitude=-.858
const lean=i=>.038*sin(i*3.86+1.26)
const clip=()=>finish('walnut','#bf7d3e')
function rail(parent){
 const g=group(parent)
 const steel=mat('#b98341',.33,.55),line=mat('#bc905a',.86)
 for(const side of [-1,1]){
  const x=side*.634,y=sag(x)
  box(g,.045,.065,.034,x,y,.026,clip(),.006)
  ell(g,.013,.013,.018,x,y,.055,steel)
 }
 for(let j=0;j<18;j++){
  const a=.634*(j/9-1),b=.634*((j+1)/9-1)
  beam(g,[a,sag(a),.052],[b,sag(b),.052],.0023,line,5)
 }
 batch(g)
}
function souvenir(c,root,card){
 const p=group(root)
 const peg=group(p,0,0,.055)
 const brass=mat('#a47438',.378,.514)
 for(const s of [-1,1])box(peg,.014,.042,.008,0,-.005,s*.008,clip(),.002).rotation.x=-s*.18
 beam(peg,[-.011,-.004,0],[.011,-.004,0],.004,brass)
 batch(peg)
 const tone=canvasMat(352,220,(g,w)=>{
  g.scale(w/960,w/960)
  drawPrint(g,c,card)
 },false)
 const print=poster(p,width,height,0,-.073,.055,tone)
 const ribbon=box(p,.023,.036,.004,.073,-.007,.062,'#c63820')
 const pin=ell(p,.008,.008,.005,.073,-.012,.068,brass)
 return {p,peg,print,card,pin,ribbon}
}
// Attach keepsakes to the hall in both homes. Only the thumbnails are
// allocated at delivery. The two large faces are reused for every reader.
export function garland(w,mount){
 const root=group(mount.q,0,w.sconce?altitude:-.32)
 const list=[]
 let last=-1
 const refresh=(age=0)=>{
  const date=Math.floor(w.c.date)
  if(last!==date){
   last=date
   const cards=postbag(w.c)
   if(cards.length&&!list.length){
    rail(root)
    if(!w.sconce)w.hotSpot(mount.x,mount.z-.584,'mail','Kartlara bak',1.228)
   }
   while(list.length<cards.length)list.push(souvenir(w.c,root,cards[list.length]))
   list.forEach(({p},i)=>{
    const x=slot(i,list.length)
    const size=scaleAt(list.length)
    p.scale.setScalar(size)
    p.position.set(x,sag(x),.055*(1-size))
    p.rotation.z=lean(i)
   })
  }
  for(const [i,{p,pin,ribbon,card}] of list.entries()){
   ribbon.visible=pin.visible=!card.sign.read
   p.rotation.x=-.055+.043*sin(age*1.272+i*.88)+.009*cos(age*3.33+i)
  }
 }
 refresh()
 return {root,list,refresh}
}
function sheet(root){
 const q=group(root)
 const faces=[]
 for(const side of [1,-1]){
  const m=canvasMat(960,600,()=>{},false)
  m.side=T.FrontSide
  m.roughness=.92
  m.emissiveMap=m.map
  m.emissive.setScalar(.45)
  // Slight bow across the paper. Each printed face has distinct UVs and
  // is visible on its own side, even in the middle of a turn.
  const geo=new T.PlaneGeometry(width,height,24,2)
  const pos=geo.attributes.position
  for(let j=0;j<pos.count;j++){
   const x=pos.getX(j)/half
   pos.setZ(j,side*.0046*(1-x*x)+.00038)
  }
  geo.computeVertexNormals()
  const page=mesh(q,geo,m,0,0,0,false)
  if(side<0)page.rotation.y=PI
  faces.push(m)
 }
 return {q,ink(c,card){
  for(const [i,m] of faces.entries()){
   const g=m.map.image.getContext('2d')
   ;(i===0?drawPrint:drawNote)(g,c,card)
   m.map.needsUpdate=true
  }
 }}
}
const at=V(),aim=V()
export function sortPost(w,category){
 const {c,mailRail:rail,player}=w
 const {list,root}=rail
 const page=rail.viewer??=sheet(root)
 const original=cam.fov
 const s={pose:'talk',selected:0,showing:0,age:0,lift:0,flip:0,reverse:false,dirty:true}
 const mismatch=()=>s.selected!==s.showing
 const count=list.length
 // When both stories are active, open the requested collection first.
 // Cycling left and right still traverses every card on the same rail.
 const wanted=o=>category==='farm'?o.card.visit:category==='shop'?!o.card.visit:true
 const first=list.findIndex(o=>wanted(o)&&!o.card.sign.read)
 function pick(i){
  s.showing=s.selected=i
  s.flip=s.lift=0;s.reverse=false
  const item=list[i]
  item.print.visible=false
  item.peg.rotation.z=-.138
  s.card=item.card
  page.ink(c,item.card)
  page.q.visible=true
  s.dirty=true
  sound('paper')
 }
 const drop=()=>{
  const item=list[s.showing]
  item.print.visible=true;item.peg.rotation.z=0
 }
 let start=first
 if(start<0){
  start=count-1
  while(start>0&&!wanted(list[start]))start--
 }
 pick(start)
 s.command=(cmd,n)=>{
  if(cmd==='post'&&count>1){
   s.selected=(s.selected+count+(+n<0?-1:1))%count
   s.dirty=true
  }
  if(mismatch())return
  if(cmd==='flip'){
   s.reverse=!s.reverse
   s.dirty=true
   sound('paper')
  }
  if(cmd==='frame'&&frameCard(c,s.card.id)){
   w.updateFrame()
   sound('bead')
   s.changed=s.dirty=true
  }
 }
 s.control=(k,down)=>{
  if(!down)return
  if(k==='KeyE')s.command('flip')
  if(k==='KeyF')s.command('frame')
  if(k==='KeyD'||k==='ArrowRight')s.command('post',1)
  if(k==='KeyA'||k==='ArrowLeft')s.command('post',-1)
 }
 s.step=dt=>{
  s.age+=dt
  if(mismatch()){
   s.lift=Math.max(0,s.lift-3.45*dt)
   if(!s.lift){drop();pick(s.selected)}
  }else s.lift=Math.min(1,s.lift+2.19*dt)
  s.flip=Math.min(1,Math.max(0,s.flip+(s.reverse&&!mismatch()?1:-1)*2.48*dt))
  if(s.lift===1&&s.flip===1&&readCard(c,s.card.id))s.dirty=s.changed=true
 }
 s.view=()=>{
  player.root.visible=player.shade.visible=false
  const up=smooth(s.lift,0,1),f=smooth(s.flip,0,1)
  const pivot=list[s.showing].p
  const x=pivot.position.x,y=pivot.position.y-.073*pivot.scale.y
  page.q.scale.setScalar(pivot.scale.y+(1-pivot.scale.y)*up)
  const d=.976
  root.localToWorld(at.set(0,0,d))
  root.localToWorld(aim.set(0,0,0))
  cam.position.copy(at);cam.lookAt(aim)
  // Keep the address and the artwork clear of the controls on portrait
  // phones and short landscape windows without a change of aspect.
  const field=Math.max(.784,.462/cam.aspect)
  const distance=Math.max(.224,height/(field*.64),width/(field*.92*cam.aspect))
  cam.fov=360/PI*Math.atan(field*.5)
  cam.updateProjectionMatrix()
  page.q.position.set(x*(1-up)+up*.0017*sin(1.3*s.age),
   y*(1-up)+up*.0014*cos(1.86*s.age)-.022*sin(PI*up),
   .056+up*(d-.056-distance-.084*sin(PI*f)))
  page.q.rotation.set(-.029*up-.131*sin(PI*up),PI*f+.017*cos(s.age*.69),lean(s.showing)*(1-up)-.022*up+.105*sin(PI*f),'YXZ')
  list[s.showing].ribbon.visible=list[s.showing].pin.visible=false
 }
 s.end=()=>{
  drop()
  page.q.visible=false
  cam.fov=original;cam.updateProjectionMatrix()
  player.root.visible=player.shade.visible=true
 }
 s.mount=el=>{el.className='pastime framing';s.dirty=true}
 s.render=el=>{
  if(!s.dirty)return
  s.dirty=false
  const {card}=s
  const pinned=framed(c)?.id===card.id
  const sub=(s.showing+1)+' / '+count+'　·　'+(card.sign.read?card.visit?'Kale arkası':'Esnaf postası':'Yeni kart')
  const back=count>1?btn('blue:post:-1',icon('back'),'','Önceki kart · A'):''
  const next=count>1?btn('blue:post:1',icon('next'),'','Sonraki kart · D'):''
  const flip=btn('blue:flip','<kbd>E</kbd>'+(s.reverse?'Resme bak':'Kartı çevir'))
  const display=card.sign.read?btn('blue:frame','<kbd>F</kbd>'+(pinned?'Çerçeveden al':'Çerçeveye as')):''
  const alt=s.reverse?card.message:cleanName(card.subject)
  el.innerHTML='<div class="potView postReader"><div class="potTop"><aside class="potLabel"><small>'+sub+'</small><b>'+
   card.sender+'</b></aside><nav>'+btn('close',icon('close'),'','Çık')+'</nav></div>'+
   '<p class="printedWords" aria-live="polite">'+alt+'</p><div class="lampSwitch">'+back+flip+display+next+'</div></div>'
 }
 return s
}
