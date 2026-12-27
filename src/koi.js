import {T,PI,quality,sin,cos} from './engine.js'
import {air} from './weather-surfaces.js'
import {carpAt,shoalSize} from './koi-path.js'

function koiForm(){
 const pos=[],uv=[],idx=[],n=quality?14:8,long=quality?23:12
 function vertex(x,y,z,u,v){
  uv.push(u,v);pos.push(x,y,z)
  return pos.length/3-1
 }
 for(let i=0;i<=long;i++){
  const u=i/long,h=Math.pow(Math.max(.0006,sin(PI*u)),.59)*(1.36-.91*u)+.147*u
  for(let j=0;j<=n;j++){
   const a=2*PI*j/n
   const k=vertex(sin(a)*.068*h,cos(a)*.079*h,.271-.475*u,u,j/n)
   if(i&&j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
 }
 // The fork and pectoral fins use the same travelling wave as the tail.
 function fin(centre,edge){
  const a=vertex(...centre,2,0)
  for(const [i,v] of edge.entries()){
   const k=vertex(...v,2.5,i/(edge.length-1))
   if(i)idx.push(a,k-1,k)
  }
 }
 fin([0,0,-.167],[[0,.013,-.207],[0,.082,-.345],[0,.053,-.32],[0,0,-.293],[0,-.065,-.347],[0,-.046,-.286],[0,-.011,-.201]])
 for(const s of [-1,1]){
  fin([.054*s,0,.142],[[.063*s,.011,.118],[.132*s,-.009,.05],[.138*s,-.012,.024],[.094*s,-.022,.022],[.058*s,-.025,.061]])
  fin([.025*s,-.019,-.052],[[.047*s,-.021,-.027],[.084*s,-.038,-.128],[.027*s,-.029,-.09]])
 }
 fin([0,.057,.077],[[0,.083,.09],[0,.098,.053],[0,.078,-.058],[0,.053,-.112],[0,.041,-.141]])
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}

export function carp(q){
 const skin=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide})
 skin.customProgramCacheKey=()=>'koi'
 skin.onBeforeCompile=s=>{
  s.uniforms.air=air
  s.vertexShader='varying vec3 carpUV;uniform vec4 air;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float id=float(gl_InstanceID);
   float distanceFromHead=.284-position.z;
   float phase=air.x*(7.532+.711*sin(id*23.73))-distanceFromHead*7.386+id*2.347;
   transformed.x+=sin(phase)*distanceFromHead*distanceFromHead*.297;
   transformed.y+=.009*cos(phase*.5);
   carpUV=vec3(uv,id);
  `)
  s.fragmentShader='varying vec3 carpUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p=carpUV.xy;
   p.y=abs(fract(p.y+.5)-.5);
   float seed=carpUV.z;
   float spots=sin(p.x*29.+seed*19.)+cos(p.y*16.+seed*11.)+.71*sin(p.x*41.+p.y*17.);
   vec3 orange=diffuseColor.rgb;
   float fleck=sin(p.y*106.+1.1*cos(p.x*156.));
   vec3 ivory=vec3(.927,.898,.701)*(.93+.078*fleck);
   float f=sin(seed*23.187);
   if(p.x<1.5){
    diffuseColor.rgb=mix(ivory,orange,smoothstep(-.254,.064,spots+f));
    if(f<.6)diffuseColor.rgb*=1.-.88*smoothstep(1.485,1.68,spots);
    float eyes=distance(p,vec2(.123,.183));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.019,.014),1.-smoothstep(.012,.028,eyes));
   }else diffuseColor.rgb=mix(orange,ivory,.36+.19*sin(79.*p.y));
  `)
 }
 const school=new T.InstancedMesh(koiForm(),skin,shoalSize)
 school.receiveShadow=true;school.castShadow=false
 school.boundingSphere=new T.Sphere(new T.Vector3(0,.24,0),5.247)
 for(let j=0;j<shoalSize;j++)school.setColorAt(j,new T.Color(['#ed5a13','#f0b33f','#ea3a1d','#ab3218'][j%4]))
 q.add(school)
 const pose=new T.Object3D(),out={}
 const move=time=>{
  for(let i=0;i<shoalSize;i++){
   const {x,y,z,yaw}=carpAt(i,time,out)
   pose.position.set(x,y,z);pose.rotation.y=yaw
   pose.scale.setScalar(.789+.15*cos(i*7.3))
   pose.updateMatrix()
   school.setMatrixAt(i,pose.matrix)
  }
  school.instanceMatrix.needsUpdate=true
 }
 move(0)
 return move
}
