import {T,scene,group,box,cyl,beam,ell,blob,glow,floor,flat,tex,batch,label,PI,sin,cos,random} from './engine.js'

// Distort the reflection with two scales of wind-driven waves.
function surface(){
 const material=new T.ShaderMaterial({
   uniforms:{uClock:{value:0},uLight:{value:1},uBank:{value:tex('city',1,1,true).map}},
   vertexShader:`
     varying vec3 wp;
     void main(){
       wp=(modelMatrix*vec4(position,1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
     }`,
   fragmentShader:`
     varying vec3 wp;
     uniform float uLight,uClock;
     uniform sampler2D uBank;
     float hash(vec2 p){
       vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
       v+=dot(v,v.yzx+33.33);
       return fract((v.x+v.y)*v.z);
     }
     float noise(vec2 p){
       vec2 i=floor(p),f=fract(p);
       f=f*f*(3.-2.*f);
       return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
     }
     void main(){
       float t=uClock*.54;
       vec2 p=wp.xz;
       vec2 swell=vec2(noise(p*.23+vec2(t*.24,0.)),noise(p*.45+vec2(0.,t*.31)));
       float h=noise(p*vec2(.74,4.)+vec2(-t,.8*t)+swell*2.3);
       float fine=noise(p*vec2(2.4,14.)+vec2(t,t*2.7)+swell*3.1);
       vec3 v=normalize(cameraPosition-wp);
       vec3 reflected=reflect(-v,normalize(vec3((fine-.5)*.105,1.,(h-.5)*.23)));
       vec2 uv=vec2(.5-reflected.x*.48,.433+reflected.y*.64);
       vec3 bank=texture2D(uBank,uv).rgb;
       float f=pow(1.-abs(v.y),3.);
       vec3 water=mix(vec3(.006,.064,.087),vec3(.019,.131,.16),h*.7+fine*.3);
       vec3 col=mix(water,bank,.17+f*.43);
       float glint=pow(max(0.,dot(reflected,normalize(vec3(.31,.15,1.)))),220.);
       col+=glint*vec3(1.,.68,.31)*(.24+fine*.84);
       col*=mix(vec3(.14,.2,.39),vec3(1.),uLight);
       col+=vec3(.49,.31,.13)*smoothstep(.85,.95,h*.57+fine*.43);
       gl_FragColor=vec4(col,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`
 })
 const o=floor(scene,350,132,0,-.49,91.65,material)
 return o
}
function ferry(){
 const q=group(),ivory='#f6f0dc',blue='#122738',ochre='#d6813d'
 box(q,19.4,1.6,5.05,0,.3,0,blue,.69)
 box(q,19.28,.3,5.03,0,.7,0,'#c94e2d',.12)
 box(q,19.52,.16,5.29,0,1.07,0,ivory,.05)
 for(let k=0;k<2;k++){
  const y=1.85+k*1.52
  box(q,15-k*3,1.54,4.3-k*.5,0,y,0,ivory,.13)
  box(q,17.04-k*2,.18,5.05-k*.4,0,y+.76,0,ivory,.07)
  for(const s of [-1,1]){
   for(let j=-6+k;j<=6-k;j++)box(q,.84,.67,.06,j*1.05,y+.11,s*(2.15-k*.25),blue)
   for(let i=-7+k;i<=7-k;i++)cyl(q,.031,.031,.64,i*1.04,y-.36,s*(2.51-k*.18),ivory)
   box(q,15.5-2*k,.038,.038,0,y-.03,s*(2.52-k*.18),ivory)
  }
 }
 box(q,3.1,1.32,3.89,-3.64,4.75,0,ivory,.1)
 box(q,3.21,.56,3.98,-3.64,4.84,0,blue,.063)
 box(q,3.57,.13,4.53,-3.64,5.41,0,ivory)
 cyl(q,.56,.73,2.72,1.74,5.4,0,ochre);cyl(q,.58,.58,.58,1.74,6.55,0,blue)
 for(const s of [-1,1]){
  cyl(q,.043,.078,4.84,s*5.65,5.68,0,ivory)
  beam(q,[s*5.65,7.71,0],[s*7.46,2.81,0],.024,blue)
  box(q,1.78,.79,.044,s*5.65+.86,7.6,0,'#cc2026')
  glow(q,-3.58,5.07,s*2.06,2.81,1.86,'#ffda9c',.45)
  for(let i=-3;i<=3;i++)ell(q,.36,.36,.14,i*2.26,.98,s*2.58,blue,8)
 }
 label(q,'K I Y I     2 7',3.4,.49,0,1.41,-2.17,null,blue,PI)
 batch(q)
 return q
}
export class Harbour{
 constructor(){
  this.water=surface()
  this.ferry=ferry()
  this.birds=[]
  for(let i=0;i<12;i++){
    const q=group()
    const wings=[-1,1].map(s=>{
     const arm=group(q)
     beam(arm,[0,0,0],[.34*s,.14,0],.039,'#eeece0',5)
     beam(arm,[.34*s,.14,0],[.64*s,.02,-.094],.028,'#8b949a',5)
     batch(arm);return arm
    })
    this.birds.push({q,wings})
  }
 }
 update(clock,day){
  this.water.material.uniforms.uClock.value=clock
  this.water.material.uniforms.uLight.value=day
  this.ferry.position.set(120-((clock*1.98+121)%240),-.41+.062*sin(clock*2),62)
  this.ferry.rotation.x=.016*cos(clock*1.8)
  this.birds.forEach(({q,wings},i)=>{
   const t=clock*.116+i*2.5
   q.position.set(47*cos(t)+random(i)*18,6+random(i+3)*8+sin(t*3)*1.3,39+18*sin(t))
   q.rotation.y=-t
   wings[0].rotation.z=-.44*cos(6*t+clock*5+i)
   wings[1].rotation.z=-wings[0].rotation.z
  })
 }
}
