import {PI,group,box,floor,finish,batch,random,cyl,poster,canvasMat,scene,blob,ell} from './engine.js'
import {tree,shrub} from './foliage.js'
import {fixedLamp} from './street-lights.js'
import {drain,tactile} from './street-fittings.js'
import {parkingSurface} from './parking-bays.js'
import {gardenLamp} from './linden-gate.js'
import {frosted} from './lamp-fittings.js'

const cream='#f8f0df',pine='#244139',caramel='#cf9f55'
function panel(out){
 return canvasMat(1024,252,(g,w,h)=>{
  g.fillStyle=pine;g.fillRect(0,0,w,h)
  g.strokeStyle=caramel;g.lineWidth=6;g.strokeRect(10,10,w-20,h-20)
  g.fillStyle=out?'#37675e':'#234876';g.fillRect(31,31,189,189)
  g.textAlign='center';g.fillStyle=cream
  g.font='bold 148px Arial';g.fillText(out?'↑':'P',124,176,159)
  g.font='bold 85px Arial';g.fillText(out?'ÇIKIŞ':'ZİYARETÇİ',604,122,696)
  g.font='bold 45px Arial';g.fillStyle='#dfc998'
  g.fillText(out?'CYPRESS YOLU':'C Y P R E S S',604,195,585)
 },false)
}

function visitorSigns(w,p){
 const back=panel(true),front=panel(false)
 const iron=finish('enamel',pine),trim=finish('bronze','#ae804e'),stone=finish('concrete','#e4d4ae')
 for(const s of [-1,1]){
  const u=280+9*s,z=-98.724
  for(const k of [-1,1]){
   const x=u+.975*k
   box(p,.09,2.042,.084,x,1.016,z,iron)
   for(const y of [.121,.21,1.389])box(p,.115,.054,.104,x,y,z,trim)
   box(p,.177,.18,.167,x,.083,z,stone)
   w.wall(x,z,.165,.165,false)
  }
  box(p,2.973,.784,.148,u,1.877,z,iron)
  for(const k of [-1,1]){
   poster(p,2.89,.706,u,1.878,z+.079*k,k===1?front:back,k===1?0:PI)
   box(p,2.786,.027,.049,u,2.242,z+.149*k,frosted())
   fixedLamp(scene,u,2.17,z+.524*k,4.071,3.578,{width:2.338})
  }
  box(p,3.077,.076,.397,u,2.29,z,trim)
 }
}

// Through route x = 280. Reserve the short row south of the wall for
// visitors and leave a curb-free transfer strip between the inner spaces.
export function visitorCourt(w,root){
 const p=group(root)
 const curb=finish('concrete','#d1c7b4'),iron=finish('enamel',pine),trim=finish('bronze','#b48448')
 const light=finish('paint',cream)
 floor(p,9.4,14,280,-.012,-79,finish('stone','#d3c5a5',3,4))
 floor(p,6.4,13,280,-.006,-78.5,finish('road','#998d81',2,4))
 floor(p,31.378,14,280,-.003,-91,parkingSurface(true))
 for(const s of [-1,1]){
  const u=280+3.242*s
  for(let k=0;k<9;k++)box(p,.153,.123,1.321,u,.022,-72.67-1.334*k,curb)
  for(const x of [1.46,3.38,5.3]){
   const a=280+s*x,v=-97.68
   cyl(p,.086,.118,.698,a,.354,v,iron,10)
   cyl(p,.124,.164,.175,a,.084,v,iron,10)
   for(const y of [.187,.51,.682])cyl(p,.12,.119,.048,a,y,v,trim,10)
   cyl(p,.103,.109,.132,a,.588,v,frosted(),10)
   ell(p,.099,.047,.099,a,.71,v,iron,10)
   blob(p,a,.013,v,1.08,.87,.696)
   fixedLamp(scene,a,.592,v,2.972,3.443,{cone:.187})
   w.wall(a,v,.295,.295,false)
  }
  for(let j=0;j<4;j++){
   const x=280+s*(4.983+6*j),z=-81+.5*j
   tree(p,x,z,.931+.241*random(x),'cypress')
   w.wall(x,z,.55,.55)
   for(let k=0;k<4;k++)shrub(p,x+s*k*1.12,0,-81,.91,.71,16,x+k)
   const dx=280+s*(5.385+j*2.77)
   box(p,1.784,.116,.166,dx,.052,-96.875,iron)
   for(const d of [-1,1]){
    box(p,.419,.025,.182,dx+.539*d,.107,-96.872,light)
    box(p,.419,.087,.018,dx+.539*d,.074,-96.785,light)
   }
   w.wall(dx,-96.875,1.777,.173,false)
  }
  for(let j=0;j<6;j++){
   const x=280+s*(17.2+3.9*j),z=-94.8+random(j)*4
   tree(p,x,z,.85+.38*random(x),j%3?'olive':'cypress')
   w.wall(x,z,.48,.48)
  }
  for(let i=0;i<15;i++){
   const x=280+(4.872+.724*i)*s
   shrub(p,x,-.03,-83.143,.823,.45+.411*random(71+x),18,i+45,true)
   shrub(p,x,-.02,-99.067,.743,.364+.213*random(x),13,i,true)
  }
  for(let j=0;j<9;j++){
   const x=280+(5.303+1.221*j)*s
   box(p,1.216,.136,.176,x,.029,-84.03,curb)
   box(p,.183,.136,1.525,280+15.647*s,.029,-84.781-j*1.531,curb)
  }
  drain(p,{x:280+s*3.703,z:-92.074,yaw:PI/2},.017)
  drain(p,{x:280+s*12.836,z:-84.413,yaw:0},.017)
  for(const [u,z,d] of [[4.658,-75.331,-1],[6.386,-83.616,-1],[15.923,-88.431,-1],[13.687,-98.321,1]]){
   const x=280+s*u
   gardenLamp(w,p,x,z,d)
   fixedLamp(scene,x-.657*s,2.461,z+1.204*d,11.5,7.841,{cone:.368})
  }
 }
 visitorSigns(w,p)
 tactile(p,{at:(a,b)=>({x:280+a,z:-88.924+b,yaw:0})},[0],2.274)
 batch(p)
}
