import {T,scene,PI,group,box,cyl,ell,beam,mesh,finish,blob,batch,combineInterior,sin,cos,random} from './engine.js'
import {dropLantern,festoon} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {Leaves,GroundFlowers} from './foliage.js'

// The pens use their corner uprights. The two free-standing posts on
// the footpath have stone footings well clear of the tractor tracks.
function upright(p,x,z,dir,angle,power=7.5){
 const oak=finish('timber','#805132'),iron=finish('enamel','#244039')
 const brass=finish('bronze','#c0954f')
 const dx=cos(angle)*dir,dz=sin(angle)*dir
 box(p,.185,3.729,.185,x,1.861,z,oak)
 box(p,.231,.103,.231,x,3.706,z,iron)
 cyl(p,.038,.163,.126,x,3.827,z,iron,4).rotation.y=PI/4
 ell(p,.046,.062,.046,x,3.915,z,brass,7)
 for(const h of [1.263,3.191,3.568])box(p,.201,.067,.201,x,h,z,iron)
 const u=x+dx*.743,v=z+dz*.743
 beam(p,[x,3.345,z],[x+dx*.851,3.345,z+dz*.851],.043,iron,7)
 beam(p,[x,2.828,z],[x+dx*.551,3.345,z+dz*.551],.032,iron,7)
 mesh(p,new T.TorusGeometry(.109,.013,5,14),brass,x+dx*.172,3.213,z+dz*.172).rotation.y=-angle
 cyl(p,.021,.027,.106,u,3.284,v,brass,7)
 dropLantern(p,u,2.922,v,1.083)
 fixedLamp(scene,u,2.922,v,power,8.913,{cone:.791})
}
function flowerBox(p,x,z,leaves,flowers){
 const timber=finish('timber','#9a6643'),brass=finish('bronze','#be9f5a')
 const dirt=finish('loam','#86603a')
 box(p,1.109,.276,1.051,x,.133,z,dirt)
 for(const s of [-1,1]){
  for(const h of [.093,.253]){
   box(p,1.254,.145,.062,x,h,z+s*.559,timber)
   box(p,.064,.145,1.124,x+s*.571,h,z,timber)
  }
  for(const k of [-1,1]){
   const u=x+s*.538,v=z+k*.539
   box(p,.091,.364,.091,u,.184,v,timber)
   box(p,.11,.029,.111,u,.363,v,brass)
  }
 }
 for(let j=0;j<13;j++){
  const a=j*2*PI/13,r=.387+.051*random(j+x),h=.24+.247*random(j+17)
  const u=x+r*cos(a),v=z+r*sin(a)
  leaves.bush(u,.233,v,.197,h,17,j+x)
  flowers.cluster(u,.21+h,v,.138,.118,.128,7,j%4===0?'#fff2d9':'#eb665b')
 }
 blob(p,x,.011,z,2.23,2.13,.613)
}
export function courtLights(w,parent){
 const garden=group(parent),fresh=new Leaves(),petals=new GroundFlowers()
 for(const s of [-1,1]){
  const x=443+s*3.144,z=-94.26
  upright(garden,x,z,-s,0)
  flowerBox(garden,x,z,fresh,petals)
  w.wall(x,z,1.213,1.176,false)
  w.wall(x,z,.201,.201)
 }
 fresh.finish(garden,false);petals.draw(garden)
 festoon(garden,[439.856,3.603,-94.26],[446.144,3.603,-94.26],8,.491,.764)
 // Wrap the ends of the driveway strings around the plane tree trunks.
 for(const z of [-67,-75.34]){
  festoon(garden,[437.05,3.646,z],[448.95,3.646,z],13,.637,1.121)
 }
 batch(garden);combineInterior(garden)
 const pen=group(parent)
 for(const [x,z,d] of [[391.5,-89.9,1],[407.6,-89.9,1],[412.8,-89.9,1],[425.4,-89.9,1],[407.6,-81,-1]]){
  upright(pen,x,z,d,PI/2,8.328)
  w.wall(x,z,.185,.185)
 }
 festoon(pen,[407.6,3.61,-89.9],[412.8,3.61,-89.9],7,.409,.586)
 batch(pen);combineInterior(pen)
 return c=>{
  pen.visible=(c.x-410)**2+(c.z+89)**2<98**2
  garden.visible=(c.x-443)**2+(c.z+81)**2<103**2
 }
}
