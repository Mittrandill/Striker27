import {T,PI,quality,mesh} from './engine.js'
import {sandHeight,shore,waveModes,duneBed} from './waves.js'
import {shades} from './beach-layout.js'
import {SandBed} from './sand.js'
import {spray} from './snow-surface.js'
import {strand,grains} from './sediment.js'

const cache=new Map()
function sediment(){
 const resolution=quality?36:20
 if(!cache.has(resolution)){
  const make=({width,height,data},repeat)=>{
   const tex=new T.DataTexture(data,width,height)
   if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping
   tex.generateMipmaps=true;tex.anisotropy=quality?4:2
   tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
   tex.needsUpdate=true
   return tex
  }
  cache.set(resolution,{strandMap:make(strand(resolution),false),grainMap:make(grains(quality?512:256),true)})
 }
 return cache.get(resolution)
}
const swell=waveModes(false).map(([x,z,w,a])=>a+'*sin(dot(position.xz,vec2('+x+','+z+'))-age*'+w+')').join('+')
function surface(bed){
 const dents=new T.DataTexture(bed.data,bed.n,bed.n,T.RedFormat)
 dents.minFilter=dents.magFilter=T.LinearFilter;dents.needsUpdate=true
 const sunbeds={value:shades.map(({x,z,angle})=>new T.Vector4(x,z,Math.cos(angle),Math.sin(angle)))}
 const age={value:0},wind={value:0},rain={value:0}
 const {strandMap,grainMap}=sediment()
 const mat=new T.MeshStandardMaterial({color:'#dbb987',roughness:.9})
 mat.userData.prewarm=true
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{sunbeds,dents:{value:dents},strandMap:{value:strandMap},grainMap:{value:grainMap},age,wind,rain})
  const shared='uniform sampler2D dents; uniform float rain; varying vec2 beachUV,strandUV; varying float waterline,coast,dune;\n'
  s.vertexShader=shared+'uniform float age,wind; attribute float distanceToSea,bed;\n'+
   s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    coast=distanceToSea;dune=bed;
    strandUV=uv;
    beachUV=(position.xz-vec2(-42.5,28.))/32.+.5;
    transformed.y-=texture2D(dents,beachUV).r*.039;
    waterline=-.49+(.65+wind*1.47)*(${swell})-transformed.y;
   `)
  s.fragmentShader=shared+'uniform vec4 sunbeds[4]; uniform sampler2D strandMap,grainMap;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec4 strata=texture2D(strandMap,strandUV)-vec4(128./255.);
    vec2 metre=strandUV*vec2(30.,20.);
    // Two grain sizes at different angles avoid a shared repeat distance.
    mat2 spin=mat2(.8,.6,-.6,.8);
    vec4 sand=texture2D(grainMap,metre*.319)-vec4(128./255.);
    vec4 quartz=texture2D(grainMap,spin*metre*.986)-vec4(128./255.);
    float fragments=smoothstep(.08,.37,abs(sand.a));
    float grit=.84*sand.b+.69*quartz.b+fragments*sand.a*(1.1-strata.a);
    float tint=strata.a+quartz.a*.27+sand.a*.46;
    float wet=max(.66*rain,smoothstep(-3.62,-.61,coast-1.13*strata.a+.12*grit));
    float film=smoothstep(-.109,.01,waterline+.042*strata.b+.012*grit);
    vec2 d=vec2(.00128,0.);
    float a=texture2D(dents,beachUV-d).r,b=texture2D(dents,beachUV+d).r;
    float c=texture2D(dents,beachUV-d.yx).r,e=texture2D(dents,beachUV+d.yx).r;
    float printDepth=texture2D(dents,beachUV).r;
    float ridge=max(0.,(a+b+c+e)*.25-printDepth);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.45,.49),wet);
    diffuseColor.rgb*=max(.13,1.+1.37*strata.b+grit-.14*film);
    diffuseColor.rgb*=vec3(1.+.075*tint,1.+.17*tint,1.+.32*tint);
    diffuseColor.rgb*=1.-.53*printDepth+.63*ridge;
    if(dune>.01){
     float under=smoothstep(.021,.94,dune+.22*grit);
     diffuseColor.rgb*=mix(vec3(1.),vec3(.477,.458,.292),under);
     diffuseColor.rgb*=1.+under*(.254*tint+.65*grit);
    }
    if(metre.y<9.){
     for(int i=0;i<4;i++){
      vec4 q=sunbeds[i];
      vec2 d=metre+vec2(-57.5,15.5)-q.xy;
      vec2 local=abs(vec2(dot(d,vec2(q.z,-q.w)),dot(d,q.wz)));
      float table=length(max(vec2(abs(local.x-.844)-.206,local.y-.714),vec2(0.)));
      diffuseColor.rgb*=1.-.308*(1.-smoothstep(.0,.471,table));
      diffuseColor.rgb*=1.-.48*(1.-smoothstep(.056,.263,length(local)));
     }
    }
   `)
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.9+.12*tint+.16*grit-.36*wet-.34*film-.094*printDepth,.16,.98);
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec2 slope=strata.rg+.75*sand.rg+.53*(quartz.rg*spin);
    slope*=1.-.37*wet-.5*film;
    slope+=vec2(b-a,e-c)*.45;
    normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
   `)
 }
 mat.addEventListener('dispose',()=>{dents.dispose();strandMap.dispose();grainMap.dispose()})
 return {mat,dents,age,wind,rain}
}

export function sandSurface(world,parent){
 const bed=world.sand=new SandBed(quality?1024:640),drops=spray(0xd4ae76)
 const {mat,dents,age,wind,rain}=surface(bed)
 const g=new T.PlaneGeometry(30,25,quality?300:150,quality?240:120).rotateX(-PI/2).translate(-42.5,0,28)
 const a=g.attributes.position,distance=new Float32Array(a.count),drift=new Float32Array(a.count)
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i)
  a.setY(i,sandHeight(x,z));distance[i]=z-shore(x);drift[i]=duneBed(x,z)
  g.attributes.uv.setXY(i,(x+57.5)/30,(z-15.5)/20)
 }
 g.setAttribute('bed',new T.BufferAttribute(drift,1))
 g.setAttribute('distanceToSea',new T.BufferAttribute(distance,1));g.computeVertexNormals()
 // Reuse the shoreline, UVs and erosion field at both distances. Only
 // change which grid intersections are drawn outside walking range.
 const dense=g.index.array,{widthSegments:w,heightSegments:h}=g.parameters
 const stride=quality?5:3
 const distant=new dense.constructor(dense.length+6*(w/stride)*(h/stride))
 distant.set(dense)
 let k=dense.length
 for(let j=0;j<h;j+=stride)for(let i=0;i<w;i+=stride){
  const a=j*(w+1)+i,b=a+stride*(w+1)
  distant[k++]=a;distant[k++]=b;distant[k++]=a+stride
  distant[k++]=b;distant[k++]=b+stride;distant[k++]=a+stride
 }
 g.setIndex(new T.BufferAttribute(distant,1))
 g.setDrawRange(0,dense.length)
 g.userData.coarse={range:quality===2?36:quality?26:18,start:dense.length,count:k-dense.length}
 mesh(parent,g,mat,0,0,0,false)
 bed.animate=(dt,time,v,angle,step,speed,snow,side)=>{
  age.value=time;wind.value=v.wind;rain.value=v.rain
  bed.update(dt,time,v.wind,v.rain)
  if(snow<.009)bed.contact(world.c,angle,step,speed,dt,drops,side)
  if(bed.dirty){dents.needsUpdate=true;bed.dirty=false}
  drops.update(dt)
 }
}
