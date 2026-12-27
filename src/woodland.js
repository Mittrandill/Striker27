import {T,quality,cos,sin,PI,random} from './engine.js'
import {woodlandPage} from './tree-plates.js'

let leaves
function treetops(){
 if(!leaves){
  leaves=new T.CanvasTexture(woodlandPage())
  leaves.colorSpace=T.SRGBColorSpace
  leaves.userData.keep=true
  leaves.anisotropy=2
 }
 return leaves
}

// Branch heights, lateral offsets and wind phases differ between the
// radial slices. Normals form a crown rather than the face of a card.
function crown(){
 const xyz=[],normal=[],uv=[],index=[]
 const count=quality===2?4:quality?3:2,steps=quality?2:1
 for(let i=0;i<count;i++){
  const a=i*PI/count
  for(let j=0;j<=steps;j++)for(const side of [-1,1]){
   const t=j/steps,offset=sin(t*PI)*.052
   const s=side*(1-i*.066)
   xyz.push(s*cos(a)+offset*sin(a),t*(1-.059*i),s*sin(a)-offset*cos(a))
   normal.push(side*cos(a)*.68,.21+t*.843,side*sin(a)*.68)
   uv.push((1+side*(i%2?-1:1))/2,t)
   if(j&&side===1){
    const k=xyz.length/3-4
    index.push(k,k+1,k+2,k+1,k+3,k+2)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index)
 return g
}

export function woodland(){
 const foliage=new T.MeshLambertMaterial({map:treetops(),alphaTest:.405,side:T.DoubleSide,emissive:0x050804})
 const weather={value:new T.Vector4()},flower={value:0}
 foliage.onBeforeCompile=s=>{
  s.uniforms.woodWeather=weather;s.uniforms.springBud=flower
  s.vertexShader='attribute vec3 variety; uniform vec4 woodWeather; uniform float springBud;\n'+s.vertexShader
   .replace('#include <uv_vertex>',`
    #include <uv_vertex>
    float kind=variety.x;
    vec2 tile=vec2(mod(kind,4.),1.-floor(kind*.25));
    vMapUv=(tile+.008+.984*vMapUv)*vec2(.25,.5);
   `).replace('#include <color_vertex>',`
    #include <color_vertex>
    float tip=smoothstep(.278,.991,position.y);
    float season=woodWeather.z*max(1.-step(1.5,kind),step(6.5,kind));
    vec3 russet=mix(vec3(2.18,.49,.256),vec3(2.38,.876,.34),variety.z);
    vColor.rgb*=mix(vec3(1.),russet,season);
    float blossoms=step(6.5,kind)*springBud*smoothstep(.62,1.,position.y);
    vColor.rgb=mix(vColor.rgb,vec3(.797,.249,.379),blossoms*.93);
    vColor.rgb=mix(vColor.rgb,vec3(.894,.933,1.),tip*woodWeather.w*.76);
    vColor.rgb*=(.64+.48*tip)*variety.y;
    if(position.y<.13&&kind!=6.)vColor.rgb=vec3(.527,.468,.411);
   `).replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float phase=woodWeather.x*1.54+dot(instanceMatrix[3].xz,vec2(.224,.094));
    transformed.x+=tip*((.006+.048*woodWeather.y)*sin(phase)+.137*(variety.z-.5));
    transformed.z+=tip*(.006+.035*woodWeather.y)*cos(phase*.834);
   `)
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',
   '#include <normal_fragment_begin>\nnormal *= faceDirection;')
 }
 // One instance attribute per bank. A cypress by a villa can share a
 // draw with an olive tree and a thorn patch on the slope behind it.
 const base=crown()
 function canopy(list){
  const array=new Float32Array(list.length*3)
  for(let i=0;i<list.length;i++){
   const [x,,,width,h,,,k,kind]=list[i]
   array[3*i]=kind??(width/h<.27?3:0)
   array[3*i+1]=.729+.514*random(x*4.32+k)
   array[3*i+2]=random(k*2.153+x)
  }
  const g=base.clone()
  g.setAttribute('variety',new T.InstancedBufferAttribute(array,3))
  return g
 }
 return {canopy,foliage,weather,flower}
}
