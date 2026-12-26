import * as T from 'three'
import {merchants} from './shops.js'
import {district} from './lots.js'
import {table} from './shore.js'

// Coordinates are world XZ. Roof masks cut precipitation off at the eaves,
// including when looking from indoors through the doors and windows.
function shelter(home,stadium){
 const n=2160,px=new Uint8Array(n*1152),index=x=>Math.round((x+192)*3)
 function cover(x,z,w,d,h=4.16){
  for(let j=index(z-d/2);j<index(z+d/2);j++)
   px.fill(Math.round(h*16),n*j+index(x-w/2),n*j+index(x+w/2))
 }
 if(home)cover(0,0,14.1,10.3,8)
 else if(!stadium){
  cover(82,-2.2,16.8,11,4.6)
  cover(82,-15.34,14.4,6.1,3.45)
  cover(104,-12.41,16.54,11.1,4.87)
  cover(400,-115,16.1,12.8,6.4)
  cover(443,-109,16.9,10.7,7.2)
  cover(443,-102.4,9.4,2.5,3.15)
  cover(450,-85,5.6,3,3)
  cover(89,-84,30.5,20.5,4.6)
  cover(134,-84,32.5,20.5,13.8)
  cover(-74,-68.5,12.7,19.7,4.1);cover(-74,-58.2,6.4,2,3.3)
  for(const z of [-46,-70])cover(-83.6,z,1.8,6,2.2)
  cover(-162,-58,6.5,38,5.9)
  cover(0,-126,17,6.4,4);cover(-36,-52.3,5,1.9,2.6)
  cover(0,-130.422,37.12,3.52,3.52)
  cover(63.75,25.52,3.38,2.16,3.31)
  for(const {u,v,a,b,d,w,h} of district)cover(u-a*d*.5,v-b*d*.5,(a?d:w)+.6,(a?w:d)+.6,h+1.45)
  for(const s of merchants){
   const d=s.depth/2-.45
   cover(s.x-d*Math.sin(s.angle),s.z-d*Math.cos(s.angle),s.angle?s.depth+1:s.width,s.angle?s.width:s.depth+1)
  }
  for(const [x,z] of [[-14,-33],[14,-33],[0,0],[28,0]])cover(x,z-4.3,14.22,9.4)
  cover(0,1,14,2,3.1);cover(0,-35,4.6,4.6,13)
  for(const x of [-14,14])cover(x,-18.1,4.64,2.44,3.12)
  cover(-9.832,24.471,5.736,2.274,2.967)
  cover(table.x,table.z+.57,2.59,2.62,2.43)
  cover(26.56,24.78,2.38,1.74,2.23)
 }
 const map=new T.DataTexture(px,n,1152,T.RedFormat)
 map.needsUpdate=true
 return map
}

export function precipitation(scene,quality,home,stadium){
 const roof=shelter(home,stadium)
 scene.userData.roof=roof
 const umbrella={value:scene.userData.umbrella=new T.Vector4(0,0,0,0)}
 let seed=27
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const time={value:0},breeze={value:0},shift={value:0},sun={value:1}
 const effects=['rain','snow','splash'].map((name,k)=>{
  const n=[17000,8000,1650][k]*[.46,1,1.43][quality]|0
  const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
  geo.instanceCount=n
  const data=new Float32Array(n*4)
  for(let i=0;i<data.length;i++)data[i]=rand()
  geo.setAttribute('seed',new T.InstancedBufferAttribute(data,4))
  const mat=new T.ShaderMaterial({defines:{LAYER:k},uniforms:{roof:{value:roof},time,breeze,shift,sun,umbrella},
   transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`
    uniform sampler2D roof;
    uniform vec4 umbrella;
    uniform float time,breeze,shift,sun;
    attribute vec4 seed;
    varying vec2 coord;
    varying float alpha;
    void main(){
     coord=uv-.5;
     float span=36.;
     float rate=1.+.25*seed.w;
     vec3 p;
     #if LAYER==0
       p.y=fract(seed.y-time*rate)*13.;
     #elif LAYER==1
       p.y=fract(seed.y-time*.116*rate)*13.;
     #else
       p.y=.028;
     #endif
     vec2 pos=seed.xz*span;
     #if LAYER!=2
      pos+=vec2(1.,-.35)*mod(shift*rate*1.54,span*20.);
     #endif
     #if LAYER==1
      pos+=vec2(cos(time*1.4+seed.y*20.),sin(time+seed.z*22.))*.38;
     #endif
     p.xz=cameraPosition.xz+mod(pos-cameraPosition.xz+span*.5,span)-span*.5;
     if(p.z>25.7&&p.y<.04)p.y=-.46;
     float mask=texture2D(roof,(p.xz+192.)/vec2(720.,384.)).r*15.94;
     #if LAYER!=1
      // Trace the short path of each drop up to the moving canopy.
      vec2 gap=p.xz-umbrella.xz-vec2(.31,-.108)*breeze*max(0.,umbrella.y-p.y);
      if(dot(gap,gap)<umbrella.w*umbrella.w)mask=max(mask,umbrella.y-.07);
     #endif
     float range=distance(cameraPosition,p);
     alpha=smoothstep(.56,1.6,range)*(1.-smoothstep(12.,18.,range))*step(mask,max(p.y,0.))*(.65+.35*sun);
     vec4 mv=viewMatrix*vec4(p,1.);
     #if LAYER==0
      vec3 dir=vec3(breeze*.37,-1.,-breeze*.13);
      mv.xyz+=mat3(viewMatrix)*dir*(position.y*(.16+.13*seed.x));
      mv.x+=position.x*(.009+.00132*range);
      alpha*=.37;
     #elif LAYER==1
      mv.xy+=position.xy*(.021+.044*seed.w+.0018*range);
      alpha*=.68+.32*cos(time*4.+seed.w*45.);
     #else
      float t=fract(time*2.31+seed.w);
      mv.xyz+=mat3(viewMatrix)*vec3(position.x,0.,position.y)*(.017+.218*t);
      alpha*=(1.-t)*.214;
     #endif
     gl_Position=projectionMatrix*mv;
    }`,
   fragmentShader:`
    varying vec2 coord;
    varying float alpha;
    void main(){
     float v=alpha;
     #if LAYER==0
      v*=(1.-abs(coord.y)*2.)*(1.-abs(coord.x)*1.8);
     #elif LAYER==1
      v*=1.-smoothstep(.18,.5,length(coord));
     #else
      float d=length(coord);
      v*=1.-smoothstep(.009,.057,abs(d-.37))+.34*(1.-smoothstep(.011,.074,abs(d-.237)));
     #endif
     gl_FragColor=vec4(.8,.9,1.,v);
     #include <colorspace_fragment>
    }`})
  const layer=new T.Mesh(geo,mat)
  layer.frustumCulled=false;layer.renderOrder=125
  scene.add(layer)
  return {layer,n,name}
 })
 effects[0].layer.material.addEventListener('dispose',()=>roof.dispose())
 return (v,w)=>{
  time.value=w.age;shift.value=w.windOffset;breeze.value=v.gust;sun.value=v.daylight
  for(const {n,layer,name} of effects){
   const strength=name==='snow'?v.snow:v.rain
   layer.visible=strength>.009
   layer.geometry.instanceCount=Math.floor(n*strength)
  }
 }
}
