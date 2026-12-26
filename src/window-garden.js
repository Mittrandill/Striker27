import {T,group,scene,cam,poster,beam,mat,batch,blob,box,ell,cyl,finish,V,random,cos,sin,PI,max,combineInterior,canvasMat} from './engine.js'
import {basilLeaf,rim,lathe} from './meals.js'
import {plantState,growth} from './shore.js'
import {contacts,clamp} from './data.js'
import {smooth} from './boarding.js'
import {liquid} from './liquid.js'
import {sound} from './audio.js'

const clay='#b45533',teal='#1c676b',cord='#8c5433'


function memories(w){
 const shots=Object.entries(w.c.shore.album).filter(([,m])=>m.photo?.startsWith('data:image/jpeg;base64,'))
 if(!shots.length)return
 const tiny=w.c.starter
 const mount=tiny?group(w.static,-2.11,1.988,-3.396):group(w.static,3.075,1.94,4.827)
 if(!tiny)mount.rotation.y=PI
 const brass=finish('bronze','#d2a35e')
 for(let j=0;j<Math.ceil(shots.length/3);j++){
  const h=.24-j*.491
  const sag=x=>h+.124*x*x
  for(const x of [-.825,.825]){
   cyl(mount,.014,.014,.121,x,sag(x),-.028,brass).rotation.x=PI/2
   ell(mount,.025,.024,.013,x,sag(x),.033,brass)
  }
  for(let i=-5;i<5;i++)beam(mount,[i*.165,sag(i*.165),.027],[(i+1)*.165,sag((i+1)*.165),.027],.005,cord)
  const row=shots.slice(j*3,j*3+3)
  for(const [index,[guest,m]] of row.entries()){
   const u=(index-(row.length-1)*.5)*.513
   const paper=group(mount,u,sag(u),.037)
   paper.rotation.z=.078*sin(+guest*2.378+.5)
   box(paper,.471,.357,.006,0,-.161,0,mat('#fff4d8',.66))
   box(paper,.028,.084,.028,0,.01,.014,finish('walnut','#d5b486'),.004)
   const map=new T.TextureLoader().load(m.photo)
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   poster(paper,.424,.258,0,-.137,.004,new T.MeshBasicMaterial({map}))
   const label=canvasMat(512,61,(q,x,y)=>{
    q.fillStyle=teal;q.font='italic 53px Georgia';q.textAlign='center'
    q.fillText(contacts[guest][0]+'   ·   '+m.day+'. gün',x*.5,49,x-7)
   },true,true)
   poster(paper,.372,.044,0,-.304,.004,label)
   batch(paper)
  }
 }
 batch(mount)
}
export function windowGarden(w){
 memories(w)
 const tiny=w.c.starter,x=tiny?.511:.725,y=tiny?.871:.931,z=tiny?-3.356:-4.816
 const q=group(w.static,x,y,z),stoneware=mat(clay,.76),stripe=mat(teal,.39)
 if(!tiny){
  box(q,.581,.027,.235,0,-.017,0,finish('walnut','#bb8643'),.009)
  for(const u of [-.225,.225])beam(q,[u,-.18,-.123],[u,-.027,.078],.011,stripe)
 }
 blob(q,0,.003,0,.38,.275,.54)
 cyl(q,.096,.091,.021,0,.011,0,stoneware,32)
 lathe(q,[[.064,.019],[.083,.153],[.092,.153],[.093,.175],[.077,.175],[.067,.026]],stoneware)
 rim(q,.085,.005,.143,stripe)
 rim(q,.08,.003,.126,mat('#ebd090',.63))
 const soil=mat('#523221',.93).clone()
 cyl(group(q),.076,.078,.016,0,.151,0,soil,30)
 for(let i=0;i<32;i++){
  const a=i*2.399,r=.012*Math.sqrt(i)
  ell(q,r*.073+.002,.003,.002,r*sin(a),.159,r*cos(a),i%4?'#68391f':'#d8944e',6)
 }
 const crown=group(q,0,.159,0)
 for(let i=0;i<7;i++){
  const a=2.399*i,x=sin(a)*.031*Math.sqrt(i),z=cos(a)*.031*Math.sqrt(i)
  const h=.281-.016*i
  beam(crown,[x*.38,0,z*.38],[x,h,z],.0034,'#728226',6)
  for(let j=0;j<7;j++){
   const t=.337+.107*j
   const u=.38+.62*t
   basilLeaf(crown,x*u,t*h,z*u,a+2.373*j,.067+.033*random(i*17+j),.14+.57*t)
  }
 }
 batch(q);batch(crown);combineInterior(crown)
 w.hotSpot(x,z+.196,'plant','Fesleğene bak',1.25)
 const spot=w.hot.at(-1)
 // A small stem keeps growing in game time. No wall-clock timer.
 return {x,y,z,q,crown,update(){
  const {watered}=w.c.shore.plant
  const progress=watered==null?0:clamp((w.c.date-watered)/growth,0,1)
  crown.scale.set(.748+.277*progress,.551+.49*progress,.748+.277*progress)
  crown.rotation.z=.016*sin(w.clock*1.6)
  soil.color.set(watered!=null?'#30190e':'#6d4426')
  spot.name=watered==null?'Fesleğeni sula':progress===1?'Fesleğen topla':'Fesleğene bak'
  }}
}

// A continuous curved jet leaves the lip as the glass tilts. Its last
// segment lands inside the terracotta rim even as the wrist moves.
function tools(w){
 const cup=group(w.player.root)
 const glass=new T.MeshStandardMaterial({color:'#c7ebf1',transparent:true,opacity:.27,side:T.DoubleSide,depthWrite:false,roughness:.18})
 lathe(cup,[[.026,-.067],[.037,.064],[.034,.064],[.024,-.058],[0,-.058]],glass,36)
 rim(cup,.035,.0014,.064,mat('#abcad1',.14,.18))
 const water=new T.MeshStandardMaterial({color:'#60b1b2',transparent:true,opacity:.67,roughness:.14,depthWrite:false})
 const fill=liquid(cup,-.058,.064,.024,.034,water)
 const stream=group(scene)
 const bits=Array.from({length:10},()=>cyl(stream,.0049,.0058,1,0,0,0,water,7))
 const picked=group(w.player.root)
 for(let j=0;j<4;j++)basilLeaf(picked,0,0,0,j*1.03,.071,.44)
 return {cup,fill,bits,stream,picked}
}
const src=V(),end=V(),pos=V(),last=V(),delta=V(),up=V(0,1,0)
export function gardening(w){
 const {x,z,y,crown}=w.herbs,{player:o}=w,{root,bones:b}=o
 const stage=plantState(w.c),water=stage==='dry'
 const {cup,fill,bits,stream,picked}=w.gardenTools??=tools(w)
 cup.visible=water
 picked.visible=stream.visible=false
 const s={
  stage,arms:true,phase:'reach',time:0,
  step(dt){
   this.time+=dt
   if(this.time>.96&&this.phase==='reach'){
    this.phase='use';sound(water?'pour':'touch')
   }
   if(this.time>=3.06)this.phase='done'
  },
  view(){
   const t=this.time,reach=smooth(t,0,.84)*(1-smooth(t,2.15,3.06))
   const tilt=smooth(t,.642,1.19)*(1-smooth(t,1.92,2.29))
   const done=smooth(t,1.043,2.046)
   root.visible=!!b
   root.position.set(x,.024,z+.564);root.rotation.y=PI
   if(b){
    o.tilt(b.Spine1,.13*reach,0,0)
    o.tilt(b.Head,.12*reach,0,0)
   }
   if(water){
    cup.rotation.set(1.351*tilt,0,-.162*tilt)
    if(b)w.grasp.place(cup,-.186+.093*reach,1.052+(y-.87)+.297*reach,.197+.247*reach,.033,false,.09)
    else cup.position.set(-.16,1.25,.45)
    fill.level(.72-.683*done,0)
    stream.visible=t>1&&t<2.103
    if(stream.visible){
     cup.localToWorld(src.set(0,.064,.035))
     end.set(x+.038,y+.166,z+.018)
     last.copy(src)
     for(const [i,bit] of bits.entries()){
      const a=(i+1)/bits.length
      pos.lerpVectors(src,end,a);pos.y=src.y+(end.y-src.y)*a*a
      pos.x+=.002*sin(39*t+a*6)
      delta.subVectors(pos,last)
      bit.position.lerpVectors(pos,last,.5)
      bit.scale.set(1-a*.34,delta.length()+.002,1-a*.34)
      bit.quaternion.setFromUnitVectors(up,delta.normalize())
      last.copy(pos)
     }
    }
   }else if(b){
    const depth=.221*done
    pos.set(x+.134-.092*reach,y+.136+.231*reach,z+.316-.246*reach+depth)
    o.reach(b.RUpperArm,b.RForearm,b.RHand,-1,pos,reach,.104,.12,.62)
    o.wrist(-1,.13,-.097,.94,reach,.24+.47*done,1.37)
    b.RFinger0.rotation.set(-1.24,-.35,.59+.41*done,'ZYX')
    b.RFinger01.rotation.z=.34
    b.RFinger02.rotation.z=.38
    crown.scale.multiplyScalar(1-.386*done)
    picked.visible=done>.094
    b.RFinger12.getWorldPosition(picked.position);root.worldToLocal(picked.position)
   }
   const back=max(0,.825/cam.aspect-1)
   cam.position.set(x-.39-.216*back,y+.566+.127*back,z+.439)
   cam.lookAt(x+.008,y+.32,z+.052)
  },
  end(){cup.visible=stream.visible=picked.visible=false}
 }
 return s
}
