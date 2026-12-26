import {T,V,PI,box,cyl,beam,batch,flat} from './engine.js'

// Only the roof line, windscreen and lamps are visible above the bridge
// railing at this distance. Both directions share one instanced mesh.
function roadTraffic(bridge){
 const q=new T.Group(),paint='#ffffff',rubber='#18232b'
 const profile=new T.Shape()
 profile.moveTo(-1.92,.556)
 for(const [x,y] of [[-1.881,.846],[-1.42,.917],[-.862,1.411],[.36,1.419],[1.09,.906],[1.946,.745],[1.986,.472]])profile.lineTo(x,y)
 profile.closePath()
 const g=new T.ExtrudeGeometry(profile,{depth:1.31,bevelEnabled:false})
 const cabin=new T.Mesh(g,new T.MeshLambertMaterial({color:'#243746'}))
 cabin.castShadow=true
 cabin.position.z=-.655
 q.add(cabin)
 const mat=color=>new T.MeshLambertMaterial({color})
 const enamel=mat(paint),tyre=mat(rubber)
 box(q,3.98,.408,1.57,0,.582,0,enamel)
 box(q,1.345,.099,1.347,-.247,1.413,0,enamel)
 for(const s of [-1,1]){
  box(q,.073,.561,.047,-.234,1.105,.67*s,enamel)
  box(q,.11,.792,.033,-1.109,1.136,.677*s,enamel).rotation.z=-.799
  box(q,.104,.938,.031,.736,1.101,.671*s,enamel).rotation.z=.937
  for(const side of [-1,1]){
   const wheel=cyl(q,.326,.326,.204,1.21*side,.33,.686*s,tyre,8)
   wheel.rotation.x=PI/2
   box(q,.062,.149,.358,1.995*side,.636,s*.541,flat(side===1?'#ffeabd':'#e93b29'))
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
   box(bridge,112,.324,.147,0,9.316,f*z,slate)
   box(bridge,112,.076,.362,0,9.149,f*z,light)
  }
  box(bridge,181,.076,.093,0,10.653,side*2.601,light)
  box(bridge,181,.079,.083,0,10.414,side*2.603,light)
  for(let x=-54;x<=54;x+=4){
   const outside=side*2.792
   box(bridge,.174,.819,.097,x,9.93,outside,light)
   box(bridge,.111,.744,.093,x,10.613,side*2.581,slate)
   const other=x+4
   beam(bridge,[x,9.214,side*2.46],[other,9.214,side*.978],.054,slate,5)
   beam(bridge,[x,9.214,side*.978],[other,9.214,side*2.46],.052,slate,5)
   if(side===1){
    box(bridge,.191,.271,5.38,x,9.309,0,inner)
    box(bridge,.266,.057,5.412,x,9.167,0,light)
    box(bridge,1.733,.015,.089,x,10.332,0,'#f1e0c9')
   }
  }
  // Beacons marking the edges of the channel, mirrored for the return leg.
  for(const k of [-1,1]){
   const x=k*34
   box(bridge,.418,.354,.199,x,9.918,side*2.851,inner)
   box(bridge,.278,.178,.152,x,9.955,side*2.99,flat(side===k?'#f55036':'#35f8bc',3))
   box(bridge,2.99,.206,8.216,k*43,1.69,0,light)
   for(let h=0;h<3;h++)box(bridge,1.46,.221,1.57,k*43,2.34+3.32*h,side*2.681,slate)
  }
 }
 const stream=roadTraffic(bridge)
 stream(0,0)
 return stream
}
