import {T,PI,scene,box,cyl,ell,beam,mesh,finish,glow,sin,cos,lightString,canvasMat,random} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {surfaceWeather} from './weather-surfaces.js'

const glassByScene=new WeakMap()
export function frosted(){
 if(!glassByScene.has(scene)){
  const m=new T.MeshBasicMaterial({color:0xffdf9a})
  m.onBeforeCompile=s=>{
   s.uniforms.weather=surfaceWeather
   s.fragmentShader='uniform vec4 weather;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float level=1.-smoothstep(.14,.926,weather.w);
    diffuseColor.rgb*=mix(vec3(.857,.91,1.04),vec3(3.4,2.57,1.83),level);
   `)
  }
  glassByScene.set(scene,m)
 }
 return glassByScene.get(scene)
}

// Metal cages, turned collars, crown and a softly lit opal centre.
export function dropLantern(p,x,y,z,size=1){
 const iron=finish('enamel','#213739'),brass=finish('bronze','#d19b4a')
 const body=cyl(p,.147*size,.112*size,.324*size,x,y,z,frosted(),8)
 body.castShadow=false
 cyl(p,.181*size,.175*size,.039*size,x,y+.172*size,z,brass,8)
 cyl(p,.061*size,.19*size,.105*size,x,y+.239*size,z,iron,8)
 cyl(p,.124*size,.071*size,.075*size,x,y-.194*size,z,iron,8)
 cyl(p,.13*size,.124*size,.024*size,x,y-.161*size,z,brass,8)
 ell(p,.035*size,.059*size,.035*size,x,y-.254*size,z,brass,8)
 for(let j=0;j<8;j++){
  const dx=sin(j*PI/4)*size,dz=cos(j*PI/4)*size
  beam(p,[x+.116*dx,y-.155*size,z+.116*dz],[x+.154*dx,y+.167*size,z+.154*dz],.01*size,iron,5)
 }
 glow(p,x,y,z,1.29*size,1.39*size,'#ffb058',.265)
}

export function signLight(p,x,y,z,width=.15){
 const iron=finish('enamel','#284342'),brass=finish('bronze','#cd9743')
 cyl(p,.083,.083,.043,x,y,z,iron,10).rotation.x=PI/2
 beam(p,[x,y,z],[x,y+.086,z+.227],.021,iron,7)
 beam(p,[x,y+.086,z+.227],[x,y+.056,z+.393],.021,iron,7)
 cyl(p,.037,.042,.109,x,y+.01,z+.389,brass,8)
 cyl(p,.066,width,.085,x,y-.072,z+.389,iron,14).rotation.x=-.32
 cyl(p,width,width*.96,.014,x,y-.114,z+.401,brass,14).rotation.x=-.32
 cyl(p,width*.89,width*.76,.018,x,y-.12,z+.406,frosted(),14).rotation.x=-.32
}

export function plaqueBracket(p,x,y,z,angle,span=1){
 const iron=finish('enamel','#203436'),brass=finish('bronze','#c79953')
 const at=(side,h,d)=>[x+side*cos(angle)+d*sin(angle),y+h,z-side*sin(angle)+d*cos(angle)]
 box(p,.117,.419,.072,...at(0,0,.018),iron).rotation.y=angle
 beam(p,at(0,.137,0),at(0,.157,span),.03,iron)
 beam(p,at(0,-.13,0),at(0,.152,span*.54),.019,brass)
 ell(p,.048,.05,.048,...at(0,.16,span),brass)
}

// Turned cast-iron bases and bronze collars repeat along the waterfront.
// The arm is curved tubing. It leaves the walking strip unobstructed.
export function promenadePost(p,x,z,side){
 const black=finish('enamel','#243638'),brass=finish('bronze','#bc8f4c')
 for(const [a,b,h,y,m] of [
  [.177,.196,.037,-.02,black],[.166,.18,.061,.025,black],[.108,.156,.115,.108,black],
  [.098,.11,.46,.393,black],[.108,.113,.031,.657,brass],
  [.065,.107,.128,.739,black],[.042,.066,3.922,2.746,black],
  [.062,.072,.145,4.467,black],[.078,.078,.036,4.541,brass],
  [.062,.081,.075,4.647,black]
 ])cyl(p,a,b,h,x,y,z,m,10)
 ell(p,.067,.094,.067,x,4.758,z,brass,9)
 const curve=new T.CatmullRomCurve3([[0,4.574],[.226,4.574],[.489,4.725],[.824,4.807],[1.056,4.682],[1.089,4.463]].map(([u,y])=>new T.Vector3(0,y,side*u)))
 mesh(p,new T.TubeGeometry(curve,14,.037,6,false),black,x,0,z)
 beam(p,[x,4.105,z],[x,4.685,z+side*.73],.023,black)
 for(const [u,y,r] of [[.238,4.524,.101],[.091,4.354,.06]]){
  mesh(p,new T.TorusGeometry(r,.014,5,15).rotateY(PI/2),brass,x,y,z+u*side)
 }
 dropLantern(p,x,4.014,z+side*1.089,1.58)
}
export function marketPost(p,x,z){
 const dark=finish('enamel','#233437'),gold=finish('bronze','#bd934e')
 cyl(p,.053,.092,6.25,x,3.088,z,dark)
 cyl(p,.112,.163,.398,x,.193,z,dark)
 cyl(p,.164,.184,.058,x,-.009,z,dark)
 cyl(p,.166,.168,.018,x,.023,z,gold)
 for(const [r,h] of [[.137,.388],[.103,.74],[.114,3.91],[.103,4.557],[.086,6.118]])
  cyl(p,r,r,.041,x,h,z,gold)
 ell(p,.092,.118,.092,x,6.258,z,gold,10)
 cyl(p,.173,.262,.091,x,4.482,z,dark,12)
 cyl(p,.263,.263,.037,x,4.422,z,gold,12)
 cyl(p,.209,.145,.293,x,4.259,z,frosted(),10).castShadow=false
 for(let i=0;i<6;i++){
  const dx=cos(i*PI/3),dz=sin(i*PI/3)
  beam(p,[x+dx*.158,4.106,z+dz*.158],[x+dx*.231,4.421,z+dz*.231],.012,dark,6)
 }
 cyl(p,.166,.098,.067,x,4.082,z,dark)
 glow(p,x,4.236,z,1.631,1.733,'#ffcd83',.252)
}


// A thin cable is slightly slack between the two real fixing points.
// Bulbs follow the same quadratic as the cable, including on sloped spans.
export function festoon(p,start,end,count,sag=.32,level=1){
 const wire=finish('rubber','#252627'),brass=finish('bronze','#aa7842')
 const haloes=[]
 const at=t=>[start[0]+(end[0]-start[0])*t,
  start[1]+(end[1]-start[1])*t-4*sag*t*(1-t),
  start[2]+(end[2]-start[2])*t]
 const steps=2*count
 for(let i=0;i<steps;i++){
  const a=at(i/steps),b=at((i+1)/steps)
  beam(p,a,b,.011,wire,5)
  if(i%2)continue
  const [x,y,z]=b
  cyl(p,.021,.026,.073,x,y-.032,z,wire,7)
  cyl(p,.027,.023,.022,x,y-.068,z,brass,7)
  const h=y-.126
  ell(p,.046,.061,.046,x,h,z,frosted(),8).castShadow=false
  haloes.push([x,h,z])
  if(level)fixedLamp(scene,x,h,z,level,6.7,{cone:.555})
 }
 lightString(p,haloes)
}

const windows=new WeakMap()
// Shallow glazed openings on inaccessible storage buildings. Draw the
// mottled backing through a reflective skin, with warm light after dusk.
export function glazedPane(){
 if(windows.has(scene))return windows.get(scene)
 const m=canvasMat(256,256,(g,w,h)=>{
  const shade=g.createLinearGradient(0,0,0,h)
  shade.addColorStop(0,'#858e8b');shade.addColorStop(.24,'#f7f5dc')
  shade.addColorStop(.66,'#cccbbe');shade.addColorStop(1,'#686c64')
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  for(let j=0;j<42;j++){
   const x=random(j+4)*w
   g.fillStyle='#2236441e'
   g.fillRect(x,.76*h+random(j+7)*.209*h,13*random(j+67),h)
  }
  for(let i=0;i<3200;i++){
   g.fillStyle=i%2?'#29383c21':'#ffffff22'
   g.fillRect(random(i)*w,random(i+1)*h,1+random(i+3)*1.3,2+random(i+4)*6)
  }
 },false)
 m.color.set('#475858')
 m.userData.surface='glazed'
 m.metalness=.29;m.roughness=.264;m.envMapIntensity=1.35
 m.onBeforeCompile=s=>{
  s.uniforms.weather=surfaceWeather
  s.fragmentShader='uniform vec4 weather;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   float lamp=1.-smoothstep(.117,.694,weather.w);
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(17.4,6.011,2.416)*lamp;
  `)
 }
 windows.set(scene,m)
 return m
}
