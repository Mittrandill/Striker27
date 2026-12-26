import {surfaceWeather,air} from './weather-surfaces.js'
import {T,random,quality,tex,floor,box} from './engine.js'

// Lit directional mowing stripes, with irregular traffic wear through midfield and in the boxes.
export function pitch(p){
 const grass=tex('turf',33,49,false,0xccdbb6)
 if(quality){
  grass.roughness=.84
  grass.bumpMap=grass.map;grass.bumpScale=.009
 }
 grass.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 vField;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vField=(modelMatrix*vec4(position,1.)).xz;
  `)
  shader.fragmentShader='varying vec2 vField;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 grainUV=mat2(.68,.57,-.57,.68)*vField;
    float cut=sin((vField.y+.003)*.5983986);
    float blade=smoothstep(-.09,.09,cut);
    vec3 growth=texture2D(map,vField.yx*.0221).rgb;
    float wear=exp(-abs(abs(vField.y)-48.)*.32-abs(vField.x)*.143);
    float scuff=(texture2D(map,grainUV).g-.22)*.41;
    wear+=.54*exp(-length(abs(vField)-vec2(0.,41.5))*.87);
    wear+=.34*exp(-length(vField)*.33);
    diffuseColor.rgb*=.79+.27*blade+scuff;
    diffuseColor.rgb*=.86+growth.g*.68;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.206,.157,.066),wear*clamp(.76-growth.g,0.,.53));
  `)
 }
 floor(p,96,140,0,-.01,0,grass)
 return turfBlades(p,-.01)
}

// One small instanced triangle per tuft. Wrap a stable bank around the
// player in pitch coordinates. Only the tips move in gusts of wind.
export function turfBlades(parent,height){
 if(!quality)return null
 const count=quality===2?47000:17500,span=quality===2?11:9
 const blades=new Float32Array(count*4)
 for(let j=0;j<count;j++){
  blades.set([span*(random(j*3+11)-.5),span*(random(j*3+97)-.5),random(j*5),random(j*7+5)],j*4)
 }
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-.005,-.003,0,.005,-.003,0,0,.034,.011],3))
 geo.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3))
 geo.setAttribute('color',new T.Float32BufferAttribute([.017,.066,.013,.018,.077,.016,.078,.246,.034],3))
 geo.setAttribute('tuft',new T.InstancedBufferAttribute(blades,4))
 geo.instanceCount=count
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const center=new T.Vector2()
 mat.onBeforeCompile=shader=>{
  shader.uniforms.turfEye={value:center}
  shader.uniforms.span={value:span}
  shader.uniforms.air=air
  shader.uniforms.weather=surfaceWeather
  shader.vertexShader=`
   uniform vec2 turfEye;
   uniform float span;
   uniform vec4 air,weather;
   attribute vec4 tuft;
  `+shader.vertexShader.replace('#include <begin_vertex>',`
   vec2 rel=tuft.xy-turfEye;
   vec2 offset=rel-span*floor(rel/span+.5);
   vec2 base=offset+turfEye;
   float distanceFade=1.-smoothstep(.21,.495,length(offset)/span);
   float lengthScale=(.65+.63*tuft.z)*distanceFade*(1.-smoothstep(.05,.62,weather.y));
   vec3 transformed=position;
   float a=tuft.w*6.283;
   transformed.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xz;
   transformed.xz+=base;
   transformed.y=mix(-.004,position.y,lengthScale);
   transformed.x+=max(0.,transformed.y)*air.y*(.35+.28*sin(dot(base,vec2(.86,.72))+air.x*2.));
   vColor.rgb*=(.68+.51*tuft.w)*(.97+.117*sign(sin(base.y*.5983986)));
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   normal*=faceDirection;
  `)
 }
 const turf=new T.Mesh(geo,mat)
 turf.position.y=height
 turf.userData.center=center
 turf.frustumCulled=false;turf.receiveShadow=true;parent.add(turf)
 return turf
}

export function flashlights(p,width,distance){
 const count=470,coords=[],sizes=[]
 for(let i=0;i<count;i++){
  const t=random(i+16)*2.97,y=(t%1)*5.6+Math.floor(t)*7.15+3.5
  const z=-distance-3.54-Math.floor(t)*7.35-(t%1)*6.66
  coords.push((random(i+5)-.5)*(width+14*Math.floor(t)),y,z)
  sizes.push(random(i+27))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setAttribute('speed',new T.Float32BufferAttribute(sizes,1))
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{clock:{value:0}},
  vertexShader:`
   uniform float clock;
   attribute float speed;
   varying float luminosity;
   void main(){
    luminosity=.08+pow(max(0.,sin(speed*742.+clock*(.52+2.*speed))),78.);
    gl_PointSize=1.3+luminosity*4.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying float luminosity;
   void main(){
    gl_FragColor=vec4(1.3,1.73,2.,(1.-smoothstep(.0,.48,length(gl_PointCoord-.5)))*luminosity);
   }`
 })
 p.add(new T.Points(g,mat))
 return mat.uniforms.clock
}

// One material per stand. Each tier is split into short sections with
// tight bounds so views from the touchline don't draw entire side stands.
// Only the GPU animates individual spectators.
function supporter(){
 const geo=new T.InstancedBufferGeometry(),points=[],indices=[],lift=[],detail=[]
 // The backs of the stands are never seen from the pitch. Use open
 // profiles on lighter settings, keeping both arm poses and the scarves.
 const profile=quality===2?[[-1,0,.6],[-.65,.85,.94],[.63,.9,1],[1,0,.65],[0,-.84,.43]]:
  quality?[[-1,0,.6],[0,1,1],[1,0,.7]]:[[-1,.65,.66],[1,.65,.93]]
 const edges=quality===2?profile.length:profile.length-1
 function ring(x,y,z,w,r,part,up=0,out=0,forward=0){
  const i=points.length/3
  for(const [a,b,light] of profile){
   points.push(x+a*w,y,z+r*b);lift.push(out,up,forward);detail.push(part,light)
  }
  return i
 }
 function join(a,b){
  for(let i=0;i<edges;i++){
   const j=(i+1)%profile.length
   indices.push(a+i,a+j,b+i,a+j,b+j,b+i)
  }
 }
 function torso(y,w,r,part,d,upper){
  const a=ring(0,y,0,w,r,part)
  join(a,ring(0,upper,0,d,r,part))
 }
 for(const k of [-1,1])join(ring(k*.092,.012,0,.068,.088,0),ring(k*.083,.42,0,.091,.13,0))
 torso(.38,.16,.142,1,.23,.84)
 torso(.84,.23,.14,1,.094,.935)
 torso(.916,.085,.108,2,.117,1.1)
 torso(1.093,.126,.122,3,.082,1.205)
 join(ring(0,1.204,0,.083,.12,3),ring(0,1.23,0,0,0,3))
 for(const k of [-1,1]){
  const shoulder=ring(k*.18,.843,0,.067,.091,1)
  const elbow=ring(k*.235,.623,.055,.059,.073,1,.426,k*.079,.045)
  join(shoulder,elbow)
  join(ring(k*.235,.623,.055,.056,.07,2,.426,k*.079,.045),
   ring(k*.137,.615,.25,.047,.06,2,.799,k*.237,-.151))
 }
 for(const [x,y,z] of [[-.425,1.362,0],[0,1.33,0],[.425,1.362,0]]){
  for(let i=0;i<3;i++){
   points.push(x,y+i*.058,.135);lift.push(0,0,0);detail.push(i===2?4:5,1)
  }
 }
 const s=points.length/3-9
 for(const i of [s,s+1,s+3,s+4])indices.push(i,i+3,i+1,i+1,i+3,i+4)
 geo.setIndex(indices)
 for(const [id,array,n] of [['position',points,3],['lift',lift,3],['detail',detail,2]])geo.setAttribute(id,new T.Float32BufferAttribute(array,n))
 return geo
}
export function terrace(side,distance,section,club,guests){
 const sections=new Map(),other=section%2?59:39.5
 const colors=[club[2],club[2],club[2],club[3],'#dadbd9','#344460','#151d2d','#56637b','#716963','#32526b'].map(c=>new T.Color(c))
 for(let k=0;k<3;k++){
  const z0=-distance-3.95-k*7.35,y0=2.45+k*7.15
  for(let j=0;j<11;j++){
   const y=y0+j*.56,z=z0-j*.666
   const half=other+3.95+k*7.35+j*.666
   box(side,half*2,.59,.71,0,y-.3,z,'#233247')
   const count=Math.floor(half/.595)
   for(let i=-count;i<=count;i++){
    const x=i*.595,u=section*81274+k*8174+j*399+i+175
    if(Math.abs(x-Math.round(x/12.5)*12.5)<.82||random(u+124)<.064)continue
    const sx=x+.075*(random(u+7)-.5)
    const block=Math.floor(x/12.5)
    const n=random(u*7),team=section===0||section===2
    const c=colors[n<(team?.44:.28)?(block%3===0?3:1):Math.floor(random(u+317)*colors.length)]
    const light=(.47+random(u*3)*.45)*(1-k*.17)
    const reserved=guests&&!k&&!j&&Math.abs(x-guests.x)<3.14
    const slot=reserved?'front':k*100+Math.floor(x/17)
    if(!sections.has(slot))sections.set(slot,{seat:[],tint:[],variation:[]})
    const blockData=sections.get(slot)
    blockData.seat.push(sx,y,z+.036)
    blockData.tint.push(c.r*light,c.g*light,c.b*light)
    blockData.variation.push(random(2*u),random(u+18),random(u+221))
   }
  }
 }
 const uniforms={clock:{value:0},cheer:{value:0},tension:{value:0},home:{value:new T.Color(club[2])},trim:{value:new T.Color(club[3])}}
 const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:`
   attribute vec3 seat,tint,variation,lift;
   attribute vec2 detail;
   uniform vec3 home,trim;
   uniform float clock,cheer,tension;
   varying vec3 cloth;
   varying vec4 printUV;
   void main(){
    float phase=variation.y*25.0+clock*(2.3+variation.x);
    float wave=sin(phase+seat.x*.13);
    float block=abs(seat.x)*.003+seat.y*.006;
    float joy=smoothstep(block,.98,cheer);
    float lean=tension*(1.-joy)*(.57+.43*variation.x);
    float scarf=step(.925-.18*joy,variation.z);
    float arms=max(scarf,max(smoothstep(.86,.99,variation.z+.08*wave),smoothstep(.08,.75,joy-.46*variation.x)*(.73+.27*variation.y)));
    vec3 v=position+lift*arms;
    if(detail.x>3.5){
     v.y+=.031*wave*position.x;
     if(scarf<.5)v=vec3(0.);
    }
    float jump=joy*(.17+.17*sin(phase*2.4));
    v.y*=.85+.21*variation.x;
    v.x*=.92+.17*variation.y;
    if(lift.y>.1)v.x+=arms*(.145*sin(phase)+.14*(variation.x-.5));
    float upper=max(0.,v.y-.4);
    v.z+=.075*variation.y+.17*upper*lean;
    v.y+=jump+.022*wave-.08*upper*lean;
    v.x+=v.y*(.032*wave+.07*joy*sin(phase*1.6));
    vec3 skin=mix(vec3(.14,.063,.037),vec3(.68,.39,.24),variation.x);
    vec3 hair=mix(vec3(.026,.016,.016),vec3(.23,.125,.055),pow(variation.y,5.));
    vec3 c=detail.x<.5?vec3(.021,.032,.055):detail.x<1.5?tint:detail.x<2.5?skin:detail.x<3.5?hair:detail.x<4.5?trim:home;
    cloth=c*(.57+.32*position.y)*detail.y*(.81+.17*variation.y)*(1.-.41*smoothstep(6.,24.,seat.y));
    printUV=vec4(position.xy,detail.x,variation.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(seat+v,1.);
   }`,
  fragmentShader:`
   varying vec3 cloth;
   varying vec4 printUV;
   uniform vec3 trim;
   void main(){
    vec3 c=cloth;
    vec2 p=printUV.xy;
    if(printUV.z==1.&&abs(p.x)<.176){
     float band=abs(p.y-.705);
     if(printUV.w>.73&&abs(p.x)<.049)c=mix(c,trim,.62);
     if(printUV.w<.24&&band<.049)c=mix(c,trim,.73);
     c*=.96+.075*sin(63.*p.x+5.*p.y);
     if(length(p-vec2(.084,.811))<.026)c=vec3(.83,.72,.51);
     if(p.y>.823+abs(p.x)*.64)c*=.34;
    }
    if(printUV.z==2.&&p.y>.939&&abs(p.x)<.107){
     float eye=length(vec2(abs(p.x)-.047,(p.y-1.049)*1.6));
     if(eye<.019||length(vec2(p.x,(p.y-.984)*2.3))<.031)c*=.24;
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const profile=supporter()
 for(const [slot,data] of sections){
  const g=new T.InstancedBufferGeometry().setIndex(profile.index)
  for(const [id,a] of Object.entries(profile.attributes))g.setAttribute(id,a)
  for(const [id,a] of Object.entries(data))g.setAttribute(id,new T.InstancedBufferAttribute(new Float32Array(a),3))
  g.instanceCount=data.seat.length/3
  // Account for arm extension, leaning, the high point of a jump and the scarf.
  const bounds=new T.Box3().setFromArray(data.seat)
  bounds.min.add(new T.Vector3(-.91,-.12,-.61))
  bounds.max.add(new T.Vector3(.91,2.15,.76))
  g.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
  const fans=new T.Mesh(g,mat)
  fans.name='Tribün '+section
  side.add(fans)
  if(slot==='front')guests.occupy=near=>{fans.visible=!near}
 }
 return uniforms
}
