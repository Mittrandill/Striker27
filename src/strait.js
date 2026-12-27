import {T,V,PI,box,cyl,beam,batch,flat,mesh} from './engine.js'

// Only the roof line, windscreen and lamps are visible above the bridge
// railing at this distance. Both directions share one instanced mesh.
function roadTraffic(bridge){
 const q=new T.Group(),paint='#ffffff',rubber='#18232b'
 const mat=color=>new T.MeshLambertMaterial({color})
 const enamel=mat(paint),tyre=mat(rubber),glass=mat('#344d61'),rim=mat('#99aaba')
 // Bake the lateral offset before instancing, including the windscreen.
 // The cabin and wheels must share both shadow flags with the bodywork.
 function shell(points,half,bevel,m){
  const outline=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  const g=new T.ExtrudeGeometry(outline,{depth:2*half,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1})
  mesh(q,g,m,0,0,-half)
 }
 shell([[-1.513,.814],[-.827,1.352],[.294,1.352],[1.057,.799]],.627,.033,glass)
 shell([[-1.944,.461],[-1.91,.817],[-1.331,.884],[1.024,.849],[1.922,.742],
  [1.947,.457],[1.802,.398],[-1.82,.398]],.701,.069,enamel)
 box(q,1.222,.075,1.301,-.247,1.414,0,enamel)
 box(q,.077,.172,.886,2.01,.584,0,tyre)
 box(q,.098,.113,.415,2.021,.468,0,rim)
 box(q,.083,.164,.48,-2.017,.554,0,rim)
 for(const s of [-1,1]){
  box(q,.072,.514,.052,-.234,1.107,.671*s,enamel)
  box(q,.094,.822,.066,-1.151,1.12,.667*s,enamel).rotation.z=-.909
  box(q,.081,.979,.031,.697,1.098,.658*s,enamel).rotation.z=.937
  box(q,2.323,.061,.124,-.143,.859,.697*s,enamel)
  box(q,.186,.106,.173,.737,.953,.786*s,enamel)
  for(const side of [-1,1]){
   cyl(q,.326,.326,.221,1.21*side,.33,.699*s,tyre,10).rotation.x=PI/2
   cyl(q,.168,.168,.037,1.21*side,.33,.821*s,rim,8).rotation.x=PI/2
   box(q,.098,.148,.329,2.005*side,side===1?.66:.722,s*.546,flat(side===1?'#ffeabd':'#e93b29'))
  }
 }
 batch(q)
 const tint=['#d9e4df','#4d5863','#c48b46','#5e9794','#7b2e2d','#f1eee1','#28384d','#e0d0c4','#235a66','#eee8d9','#f6bf25','#8d3229']
 const lights=new T.MeshBasicMaterial({vertexColors:true})
 const traffic=q.children.map(part=>{
  const lit=part.material.isMeshBasicMaterial
  const m=lit?lights:new T.MeshLambertMaterial({vertexColors:true})
  // Preserve the dark glass and tyres when painting individual cars.
  if(!lit)m.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',`
    #include <color_vertex>
    if(color.g<.75)vColor.rgb=color;
   `)
  }
  const cars=new T.InstancedMesh(part.geometry,m,tint.length)
  if(!lit)tint.forEach((color,i)=>cars.setColorAt(i,new T.Color(color)))
  cars.boundingBox=new T.Box3(V(-124,10.3,-2.09),V(124,12.23,2.09))
  cars.boundingSphere=cars.boundingBox.getBoundingSphere(new T.Sphere())
  cars.instanceMatrix.setUsage(T.DynamicDrawUsage)
  bridge.add(cars)
  return cars
 })
 const pose=new T.Object3D(),spacing=[0,23.6,62.7,103.1,161,175.7]
 return (t,dusk)=>{
  lights.color.setScalar(.61+dusk*dusk*3.83)
  for(let i=0;i<tint.length;i++){
   const sign=i<6?1:-1
   const x=sign*((spacing[i%6]+t*(10.61+.45*sign)+i%2*4.75)%240-120)
   pose.position.set(x,10.337,sign*1.058)
   pose.rotation.y=sign>0?0:PI
   pose.scale.set(.879+.071*(i%4),i%3===0?1.188:1,.976)
   pose.updateMatrix()
   for(const o of traffic)o.setMatrixAt(i,pose.matrix)
  }
  for(const o of traffic)o.instanceMatrix.needsUpdate=true
 }
}

export function steelwork(bridge){
 const slate='#435262',light='#8194a2',inner='#354554'
 for(const side of [-1,1]){
  const z=2.55*side
  // Longitudinal I girders. Keep over a metre of air over the ferry mast.
  for(const f of [.37,1]){
   box(bridge,230,.324,.147,0,9.316,f*z,slate)
   box(bridge,230,.076,.362,0,9.149,f*z,light)
  }
  box(bridge,235,.076,.093,0,10.653,side*2.601,light)
  box(bridge,235,.079,.083,0,10.414,side*2.603,light)
  for(let x=-114;x<=114;x+=4){
   const outside=side*2.792
   box(bridge,.174,.819,.097,x,9.93,outside,light)
   box(bridge,.111,.744,.093,x,10.613,side*2.581,slate)
   const other=x+4
   if(side===1)box(bridge,1.733,.016,.089,x,10.341,0,'#f1e0c9')
   if(Math.abs(x+2)>59){
    box(bridge,.198,.317,2.74,x,9.306,side*1.369,inner)
    continue
   }
   beam(bridge,[x,9.214,side*2.46],[other,9.214,side*.978],.054,slate,5)
   beam(bridge,[x,9.214,side*.978],[other,9.214,side*2.46],.052,slate,5)
   if(side===1){
    box(bridge,.191,.271,5.38,x,9.309,0,inner)
    box(bridge,.266,.057,5.412,x,9.167,0,light)
   }
  }
  // Beacons marking the edges of the channel, mirrored for the return leg.
  for(const k of [-1,1]){
   const x=k*34
   box(bridge,.418,.354,.199,x,9.918,side*2.851,inner)
   box(bridge,.278,.178,.152,x,9.955,side*2.99,flat(side===k?'#f55036':'#35f8bc',3))
  }
 }
 const stream=roadTraffic(bridge)
 stream(0,0)
 return stream
}
