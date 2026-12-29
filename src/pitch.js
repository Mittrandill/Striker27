import {nearFigure,crowdShading} from './terrace-figures.js'
import {surfaceWeather,air} from './weather-surfaces.js'
import {T,random,quality,floor,box} from './engine.js'

import {playingSurface,chalk} from './playing-surface.js'

export function pitch(p,studs){
 floor(p,96,140,0,.011,0,playingSurface(studs))
 return turfBlades(p,.011)
}

// Two narrow, splayed blades per clump. Wrap a stable bank around the
// player in pitch coordinates. Only the tips move in gusts of wind.
export function turfBlades(parent,height){
 if(!quality)return null
 const count=quality===2?64000:30100,span=quality===2?7.1:6.16
 const blades=new Float32Array(count*4)
 for(let j=0;j<count;j++){
  blades.set([span*(random(j*3+11)-.5),span*(random(j*3+97)-.5),random(j*5),random(j*7+5)],j*4)
 }
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-.0027,-.002,0,.0027,-.002,0,.009,.026,.015, -.003,-.002,.004,.001,-.002,.005,-.011,.021,.014],3))
 geo.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3))
 geo.setAttribute('color',new T.Float32BufferAttribute([.043,.148,.026,.041,.124,.031,.109,.311,.054,.049,.141,.028,.033,.136,.019,.077,.264,.036],3))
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
   ${chalk}
  `+shader.vertexShader.replace('#include <begin_vertex>',`
   vec2 rel=tuft.xy-turfEye;
   vec2 offset=rel-span*floor(rel/span+.5);
   vec2 base=offset+turfEye;
   float distanceFade=1.-smoothstep(.21,.495,length(offset)/span);
   // Once blades are sub-pixel the filtered pitch material already
   // contains their colour. Fade by true eye distance, also in replays.
   vec3 eye=(modelViewMatrix*vec4(base.x,0.,base.y,1.)).xyz;
   float closeView=1.-smoothstep(1.86,4.35,length(eye));
   distanceFade*=closeView;
   float lengthScale=(.637+.756*tuft.z)*distanceFade*(1.-.48*smoothstep(.05,.62,weather.y));
   vec3 transformed=position;
   float a=tuft.w*6.283;
   transformed.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xz;
   transformed.xz=base+transformed.xz*distanceFade;
   transformed.z+=max(.0,transformed.y)*.354*sign(sin(base.y*.5983986));
   transformed.y=mix(-.0016,position.y,lengthScale);
   transformed.x+=max(0.,transformed.y)*air.y*(.35+.28*sin(dot(base,vec2(.86,.72))+air.x*2.));
   float paint=chalkPaint(base,vec2(.012));
   float wear=exp(-.846*abs(abs(base.y)-51.91)-.512*max(abs(base.x)-2.3,0.));
   transformed.y*=1.-.686*wear;
   vColor.rgb=mix(vColor.rgb,vec3(.714,.792,.698),paint);
   vColor.rgb*=(.848+.438*tuft.w)*(.98+.103*sign(sin(base.y*.5983986)))*(1.-.15*weather.x);
   vColor.rgb=mix(vColor.rgb,vec3(.63,.704,.731),.217*weather.y);
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   normal*=faceDirection;
  `)
 }
 const turf=new T.Mesh(geo,mat)
 turf.position.y=height
 turf.userData.center=center
 turf.userData.reach=4.35+span*.5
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
export function terrace(side,distance,section,club,guests,admission){
 const sections=new Map(),other=section%2?59:39.5
 const colors=[club[2],club[2],club[2],club[3],'#dadbd9','#344460','#151d2d','#56637b','#716963','#32526b'].map(c=>new T.Color(c))
 for(let k=0;k<3;k++){
  const z0=-distance-3.95-k*7.35,y0=2.45+k*7.15
  for(let j=0;j<11;j++){
   const y=y0+j*.56,z=z0-j*.666
   const half=other+3.95+k*7.35+j*.666
   const cut=section===1&&!k&&j<=2
   if(cut){
    for(const s of [-1,1])box(side,half-2.699,.59,.71,s*(half+2.699)*.5,y-.3,z,'#233247')
   }else box(side,half*2,.59,.71,0,y-.3,z,'#233247')
   const count=Math.floor(half/.595)
   for(let i=-count;i<=count;i++){
    const x=i*.595,u=section*81274+k*8174+j*399+i+175
    if(cut&&Math.abs(x)<3.048)continue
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
 const mat=crowdShading(uniforms)
 const profile=supporter(),fine=nearFigure(),districts=[]
 for(const [slot,data] of sections){
  const g=new T.InstancedBufferGeometry().setIndex(profile.index)
  admission?.(data,g,section*433+slot)
  for(const [id,a] of Object.entries(profile.attributes))g.setAttribute(id,a)
  for(const [id,a] of Object.entries(data))g.setAttribute(id,new T.InstancedBufferAttribute(new Float32Array(a),3))
  g.instanceCount=data.seat.length/3
  const bounds=new T.Box3().setFromArray(data.seat)
  bounds.min.add(new T.Vector3(-.91,-.12,-.61))
  bounds.max.add(new T.Vector3(.91,2.536,.88))
  g.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
  const fans=new T.Mesh(g,mat)
  fans.name='Tribün '+section
  side.add(fans)
  districts.push({fans,bounds,g,close:null})
  if(slot==='front')guests.occupy=near=>{fans.visible=!near}
 }
 const eye=new T.Vector3(),inverse=new T.Matrix4(),lens=new T.Frustum()
 // The same seat attributes are shared across both meshes. Switch before
 // renderer traversal, after the ceremony or replay has chosen its lens.
 return {...uniforms,focus(camera){
  inverse.copy(side.matrixWorld).invert()
  eye.copy(camera.position).applyMatrix4(inverse)
  lens.setFromProjectionMatrix(inverse.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(side.matrixWorld))
  const limit=(quality===2?18.6:quality?13.3:8.4)*camera.zoom
  for(const district of districts){
   const {fans,bounds,g}=district
   if(bounds.distanceToPoint(eye)>limit+(fans.geometry===g?0:1.7)||!lens.intersectsBox(bounds)){
    fans.geometry=g;continue
   }
   if(!district.close){
    const model=district.close=new T.InstancedBufferGeometry().setIndex(fine.index)
    for(const [id,a] of Object.entries(fine.attributes))model.setAttribute(id,a)
    for(const id of ['seat','tint','variation'])model.setAttribute(id,g.attributes[id])
    model.instanceCount=g.instanceCount
    model.boundingSphere=g.boundingSphere
   }
   fans.geometry=district.close
  }
 },dispose(){
  for(const {fans,close,g} of districts)if(close)(fans.geometry===g?close:g).dispose()
 }}
}
