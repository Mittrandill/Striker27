import {PI,box,beam,cyl,ell,blob,group,finish,label,floor,random,sin,cos,batch,flat,quality} from './engine.js'
import {tree,Leaves,sage,GroundFlowers} from './foliage.js'

const cream='#fae8c5',stone='#ceb99a',iron='#253c39'
// The same local run can turn down the side of a plot. All rails and posts
// stay in the parent batch, with no draw call per fence or upright.
function fence(q,x,z,w,trim,side,detail,style){
 const base=style===1?.41:style===2?.26:side?.248:.156
 const run=(length,h,depth,dx,y,dz,m)=>side
  ?box(q,depth,h,length,x+dz,y,z+dx,m)
  :box(q,length,h,depth,x+dx,y,z+dz,m)
 const plinth=style===1&&!side?finish('masonry','#ffefd5',1.75,.34):stone
 run(w,base,.213,0,base/2,0,plinth)
 if(style===2){
  for(let j=0;j<3;j++)run(w,.123,.074,0,.354+j*.227,0,trim)
 }else{
  const wrought=style===1
  for(const y of [base+.066,.726])run(w,wrought?.035:.085,.073,0,y,0,trim)
  const n=Math.max(1,Math.round(w/(detail?.177:.231)))
  for(let k=0;k<n;k++){
   const u=((k+.5)/n-.5)*w,peak=(wrought?.873:.921)+.047*cos(PI*4*k/n)
   run(wrought?.024:.103,peak-base,wrought?.026:.056,u,(base+peak)/2,wrought?0:.062,trim)
   if(detail&&!side)run(.073,.073,.055,u,peak,wrought?0:.062,trim).rotation.z=PI/4
  }
 }
 if(side)return
 for(const s of [-1,1]){
  const u=x+s*(w/2-.019)
  box(q,.178,1.074,.182,u,.53,z,cream)
  box(q,.237,.069,.237,u,1.056,z,stone)
  if(style===1||style===2){
   cyl(q,.072,.083,.175,u,1.169,z,flat('#ffe5a1',1.37),8)
   cyl(q,.031,.146,.084,u,1.287,z,iron,4).rotation.y=PI/4
  }else cyl(q,.019,.153,.128,u,1.148,z,cream,4).rotation.y=PI/4
 }
}

function vine(p,leaves,blossoms,x,y,seed,tone){
 const dir=-Math.sign(x)
 let last=[x,0,.177]
 for(let j=0;j<23;j++){
  const u=x+dir*(Math.max(0,j-13)*.22+.115*sin(j)),v=.32+Math.min(13,j)*(y-.46)/13+.078*sin(j*2),z=.19+.078*cos(seed*j)
  beam(p,last,[u,v,z],.027,'#68482d',5)
  last=[u,v,z]
  leaves.bush(u,v-.15,z+.047,.274,.315,12,seed*47+j)
  if(j>2&&j%4!==0)blossoms.cluster(u,v+.025,z+.211,.19,.16,.113,8,tone)
 }
}

function path(q,len,gate,style,home){
 const w=2*gate-.087,n=Math.ceil(len/(style===1?.61:.432))
 // Continuous scan across each path. Only the thin recessed joints repeat.
 floor(q,w,len,0,.004,len/2,finish('plaza',['#eddcb9','#e1cbc1','#ffe0ba'][style],.74,1.42))
 const joint='#a7947c'
 for(let j=1;j<n;j++)box(q,w,.004,.014,0,.006,j*len/n,joint).castShadow=false
 for(const s of [-1,1])box(q,.077,.042,len,s*w/2,.005,len/2,style===2?'#bb7954':cream)
 if(style===1)for(let j=0;j<n;j++){
  box(q,.014,.004,len/n-.014,(j%2?.185:-.185)*w,.006,len*(j+.5)/n,joint).castShadow=false
 }
 if(home){
  floor(q,3.184,.77,2.708,.005,2.189,finish('plaza','#eddcb9',1,.35))
  for(let j=1;j<5;j++)box(q,.015,.004,.77,1.116+j*.637,.008,2.189,joint).castShadow=false
 }
}

export function yard(q,w,len,trim,i,detail,home,wall){
 const blossoms=new GroundFlowers(),leaves=new Leaves(),close=group(q)
 close.userData.near=home?28:19
 let swing
 const gate=home?1.126:.842,span=w/2-gate
 const seed=Math.floor(random(q.position.x*7+q.position.z*19)*983)
 const style=home?0:(i+seed)%3
 const tone=['#eb405a','#ff8d52','#e63b89','#fff5d2','#d33355','#a483da'][i%6]
 const paint=style===1?iron:style===2||i%3===1?trim:cream
 const treeSide=seed%2?1:-1
 floor(q,w,len,0,-.008,len/2,finish('lawn','#eeedc5',3,1))
 path(q,len,gate,style,home)
 for(const s of [-1,1]){
  const x=s*(span/2+gate),kitchen=home&&s===1
  fence(q,x,len,span,paint,false,detail,style)
  fence(q,s*w/2,len/2,len-.1,paint,true,detail,style)
  // Reserve the kitchen path to the swing. It is also the dismount point.
  if(kitchen){
   wall(x,len-.063,span,.157,false)
   wall(w/2-.525,len/2,1.05,len,false)
   wall(x,.854,span,1.708,false)
  }else wall(x,len/2,span,len,false)

  const count=Math.ceil(span/.567)
  for(let j=0;j<count;j++){
   const u=x+span*((j+.5)/count-.5),z=len-.486+.094*sin(i+j*3)
   if(kitchen&&u<4.78)continue
   const f=seed+i*10+j,h=.61+.52*random(f)
   ell(q,.36,h*.38,.307,u,h*.435,z,j%2?'#395628':'#59792e',6)
   leaves.bush(u,.082,z,.389,h,quality?39:20,f,style===1?sage:undefined)
   blossoms.cluster(u,h*.808,z+.044,.297,.158,.24,detail?11:6,j%4?tone:'#ffdf93')
  }
  const edge=gate+.375
  if(!kitchen){
   for(let k=0;k<Math.floor((len-.48)/.46);k++){
    const z=.31+k*.46
    leaves.bush(s*edge,.02,z,.314,.527,quality?44:22,seed+k*51,sage)
    if(style===1||home)for(let j=0;j<3;j++){
     const u=s*(edge+.137*cos(j*2)),v=z+.138*sin(j*2),h=.54+.183*random(j*24+k)
     beam(close,[s*edge,.157,z],[u,h,v],.008,'#5b7341',4)
     blossoms.add(u,h,v,.056,'#a787e6',.37)
    }
   }
   box(q,.085,.086,len-.051,gate*s,.03,len/2,stone)
  }
  if(detail)blob(q,x,.032,.184,span*1.72,1.844,.64)
  if(span>2.1&&(s===treeSide||home)){
   const kind=home?s<0?'lemon':'cypress':['olive','cypress','lemon'][style]
   const size=home?s<0?.752:.646:Math.min(.653,len*.23)*(.823+.151*random(seed))
   tree(q,s*(w/2-Math.min(.405*span,1.146)),len*.541,size,kind)
  }else if(span>2.4&&len>2.2){
   // Herbs in a tapered terracotta planter on the sunnier side of the door.
   const z=len*.404
   cyl(q,.328,.198,.49,x,.235,z,'#b85835',10)
   cyl(q,.366,.364,.092,x,.472,z,'#d2815c',10)
   cyl(q,.319,.316,.035,x,.516,z,'#453528',10)
   leaves.bush(x,.493,z,.414,.544,43,seed,sage)
   blossoms.cluster(x,.947,z,.287,.111,.205,9,'#fff2df')
  }
 }
 if(detail&&span>1.9){
  vine(close,leaves,blossoms,(i%2?1:-1)*(home?4.897:w/2-.833),3.01,i,tone)
  const post=gate+.228
  box(q,.34,.276,.211,post,1.055,len+.04,trim,.027)
  box(q,.391,.054,.261,post,1.205,len+.043,'#794836')
  box(q,.221,.024,.012,post,1.114,len+.147,'#241f19')
  label(close,home?'27':String(i*2+5),.179,.135,post,1.005,len+.15,null,cream)
 }
 leaves.finish(close,false)
 blossoms.draw(close)
 batch(close)
 if(home){
  const timber=finish('walnut','#f9ca96')
  swing=group(q,3.16,2.25,1.015)
  for(const x of [2.34,3.98]){
   for(const z of [.35,1.69])beam(q,[x,0,z],[x,2.25,1.015],.05,timber,8)
   for(const z of [.85,1.258])beam(swing,[x-3.16,-1.774,z-1.015],[x-3.16,0,0],.014,'#a98d64',6)
  }
  box(q,2,.111,.099,3.16,2.22,1.025,timber)
  for(let k=0;k<4;k++){
   box(swing,1.743,.059,.133,0,-1.776,-.194+k*.146,trim)
   box(swing,1.741,.143,.066,0,-1.706+k*.151,-.258-k*.029,trim)
  }
  batch(swing)
 }
 return swing
}
