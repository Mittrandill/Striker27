import {T,PI,canvasMat,box,beam,cyl,ell,mesh,poster,finish,flat,glow,random,cos,sin} from './engine.js'
import {clad} from './house-fabric.js'

// A convected band of noise for the core, a second for the edges.
// The second, shallower bank of flames flickers between the logs.
function hearth(){
 const time={value:0}
 const m=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{time},
  vertexShader:`
   varying vec2 vPlace;
   void main(){
    vPlace=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }
  `,
  fragmentShader:`
   uniform float time;
   varying vec2 vPlace;
   float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1135,.1961,.1357));
    q+=dot(q,q.yxz+13.59);
    return fract((q.x+q.y)*q.z);
   }
   float grain(vec2 p){
    vec2 i=floor(p),d=fract(p);
    d=d*d*(3.-2.*d);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),d.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),d.x),d.y);
   }
   void main(){
    vec2 a=vPlace;
    float t=time;
    vec2 q=a*vec2(7.3,3.1)-vec2(0.,t*1.53);
    float curl=grain(q*vec2(.85,1.24)+vec2(.28*t,0.))-.5;
    q.x+=curl*(1.12+a.y*1.78);
    float flame=grain(q+vec2(.0,.523*t))*.65+grain(2.45*q+vec2(.1,t))*.255+grain(q*4.451)*.095;
    float root=sin(a.x*3.14159);
    float fire=flame*(.63+.37*root)+root*.163-a.y*.91-.073;
    float base=smoothstep(.0,.098,a.y)*smoothstep(.0,.29,root);
    float tip=1.-smoothstep(.72,.987,a.y);
    vec3 color=vec3(1.8,.191,.012)*smoothstep(-.05,.16,fire);
    color+=vec3(1.32,.678,.023)*smoothstep(.127,.21,fire);
    color+=vec3(.88,.92,.423)*smoothstep(.296,.43,fire);
    color+=vec3(.324,.036,.007)*max(.0,root-a.y*.83);
    gl_FragColor=vec4(color,base*tip);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `
 })
 return {time,m}
}
function voussoir(q,x,a,b,stone){
 const r=.568,thick=.157
 const p=new T.Shape()
 p.moveTo(cos(a)*r,sin(a)*r*.788)
 for(const [t,d] of [[b,r],[b,r+thick],[a,r+thick]])p.lineTo(cos(t)*d,sin(t)*d*.788)
 p.closePath()
 mesh(q,new T.ExtrudeGeometry(p,{steps:1,depth:.161,bevelEnabled:true,bevelSegments:1,bevelSize:.005,bevelThickness:.007}),stone,x,1.37,-4.966)
}
// A split log shows long carbon plates and hot fissures running with
// the grain. Reuse the same texture with a different roll on each log.
function charcoal(){
 const m=canvasMat(256,384,(g,w,h)=>{
  g.fillStyle='#3d1e17';g.fillRect(0,0,w,h)
  for(let j=0;j<480;j++){
   const x=w*random(j),y=h*random(j+431)
   g.fillStyle=['#281d19','#1b1918','#361e15','#7c3319','#4c2e24'][j%5]
   g.fillRect(x,y,1+12*random(j+21),13+62*random(j+27))
  }
  for(let j=0;j<29;j++){
   const x=random(j+311)*w,y=random(j+497)*h
   g.beginPath();g.moveTo(x,y)
   for(let k=1;k<10;k++)g.lineTo(x+5*(random(j*211+k)-.5)+k*sin(j),y+k*(4+7*random(j+15)))
   for(const [width,c] of [[6,'#7f2109'],[2.3,'#d94103'],[.9,'#ff9f24']]){
    g.lineWidth=width;g.strokeStyle=c;g.stroke()
   }
  }
 },false)
 m.emissiveMap=m.map;m.emissive.setRGB(1.268,.761,.381)
 m.roughness=.93
 return m
}
function firewood(q,x){
 const bark=finish('timber','#664028'),pith=finish('timber','#d6995b')
 const iron=finish('enamel','#373532')
 box(q,1.469,.62,.128,x,.488,-4.93,'#30241e')
 for(const y of [.183,.76])box(q,1.506,.064,.328,x,y,-4.832,iron)
 for(let i=0;i<4;i++)box(q,.026,.609,.331,x-.717+.478*i,.474,-4.823,iron)
 for(let j=0;j<3;j++)for(let k=0;k<3;k++)for(let i=0;i<3;i++){
  const n=i+3*k+9*j,r=.057+.013*random(n)
  const u=x-.478+.478*j+(i-1)*.14+.012*sin(n),v=.286+k*.14+.009*cos(n*4),z=-4.749+.081*random(n+6)
  cyl(q,r,r*.91,.268,u,v,z-.134,bark,8).rotation.x=PI/2
  cyl(q,r*.863,r*.85,.012,u,v,z,pith,8).rotation.x=PI/2
  cyl(q,r*.469,r*.473,.007,u,v,z+.006,finish('timber','#a66b3a'),6).rotation.x=PI/2
  box(q,.008,.047,.006,u+.016,v-.012,z+.01,bark).rotation.z=.44+n*.736
 }
}
export function stoneOven(q,x){
 const brick=finish('brick','#ffe0bb'),stone=finish('masonry','#ffeac6')
 const black=finish('enamel','#362e2b'),brass=finish('bronze','#ce9750')
 const face=finish('plaster','#c69262')
 // Masonry on four sides of the recessed opening. No solid panel across
 // the front of the firebox, so the effect has real depth at an angle.
 clad(q,1.71,2.496,.217,x,1.248,-5.487,brick)
 clad(q,1.71,.93,.523,x,.454,-5.151,brick)
 clad(q,1.71,.649,.523,x,2.181,-5.151,brick)
 box(q,1.357,.961,.028,x,1.445,-5.365,'#271615')
 for(const s of [-1,1]){
  clad(q,.282,1.023,.556,x+s*.715,1.372,-5.15,brick)
  for(let i=0;i<2;i++)box(q,.17,.182,.178,x+s*.658,1.09+i*.19,-4.88,face,.009)
  box(q,.22,.059,.217,x+s*.659,1.37,-4.87,stone,.011)
 }
 for(let i=0;i<15;i++){
  const a=PI*i/15,b=a+PI/15
  voussoir(q,x,a+.008,b-.008,i===7?stone:i%3?face:finish('plaster','#e5b986'))
 }
 // Curve the two shoulders under the rectangular brick courses.
 const arch=new T.Shape()
 arch.moveTo(-.613,.558);arch.lineTo(.613,.558)
 arch.lineTo(.613,0);arch.absellipse(0,0,.61,.488,0,PI,false);arch.closePath()
 mesh(q,new T.ExtrudeGeometry(arch,{depth:.417,bevelEnabled:false,curveSegments:15}),brick,x,1.366,-5.301)
 for(const h of [.835,2.429]){
  clad(q,1.734,.101,.746,x,h,-5.115,stone)
  box(q,1.738,.023,.127,x,h+.042,-4.773,brass)
 }
 clad(q,1.675,.115,.964,x,.944,-5.151,finish('marble','#e9bf92'))
 clad(q,1.191,1.328,.474,x,3.075,-5.337,brick)
 for(const y of [2.601,3.498])box(q,1.216,.064,.532,x,y,-5.337,face)
 firewood(q,x)
 const {time,m}=hearth()
 poster(q,1.198,.859,x,1.419,-5.235,m)
 poster(q,.91,.595,x-.056,1.277,-5.039,m)
 const glowmat=flat('#ff6515',1.843)
 for(let i=0;i<45;i++){
  const u=x+random(i+6)*1.024-.512,z=-5.213+.363*random(i+39)
  ell(q,.031+.025*random(i),.028,.044,u,1.027,z,i%3?glowmat:black,6)
 }
 const wood=charcoal()
 for(let k=0;k<6;k++){
  const u=x+(k%3-1)*.297,z=-5.086+.148*(k%2),y=1.088+.089*(k%2)
  const v=[-.036,.041,.084,-.067,.041,.049][k]
  const log=beam(q,[u-.171,y-v,z+.051],[u+.176,y+v,z-.065],.054,wood,9)
  log.rotateY(k*1.967)
 }
 beam(q,[x-.557,1.089,-4.799],[x+.557,1.089,-4.799],.015,black)
 for(let i=-4;i<=4;i++)box(q,.021,.162,.031,x+.127*i,1.087,-4.805,black).rotation.x=-.227
 for(let i=-6;i<=6;i++)ell(q,.017,.017,.009,x+i*.117,.913,-4.664,brass,6)
 glow(q,x,1.26,-4.806,1.882,1.381,'#ff7a1c',.539)
 return time
}
