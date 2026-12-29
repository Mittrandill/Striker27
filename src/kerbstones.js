import * as T from 'three'

// One continuous mesh per street section. Each block keeps the actual
// length of its chord. A short return at the ends catches grazing light
// without a black seam drawn over the walking surface.
export function kerbCourse(parent,source){
 const positions=[],normals=[],colors=[],uv=[],index=[]
 let seed=93271
 function next(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
 }
 function stone(a,b,top,width=.173){
  const dx=b.x-a.x,dz=b.z-a.z,length=Math.hypot(dx,dz)
  if(length<.06)return
  const c=dx/length,s=dz/length,h=width*.5
  const bevel=.008+.006*next()
  const tint=.829+.163*next(),warm=next()-.5
  const u=next(),v=next()
  // Profile is ordered from one toe of the kerb to the other.
  // The lower arris picks up road run-off and the crown stays lighter.
  const profile=[
   [-h,-.043,0,-1,.32],[-h,top-bevel-.009,0,-1,.725],
   [-h,top-bevel,.34,-.94,.838],[-h+bevel,top,.94,-.34,1],
   [-h+bevel+.008,top,1,0,1],[h-bevel-.008,top,1,0,1],
   [h-bevel,top,.94,.34,1],[h,top-bevel,.34,.94,.838],
   [h,top-bevel-.009,0,1,.725],[h,-.043,0,1,.32]
  ]
  const n=profile.length
  let last=-1
  const end=.005+next()*.008
  for(const along of [.003,end+.005,length-end-.005,length-.003]){
   const edge=along<.004?-1:along>length-.004?1:0
   const start=positions.length/3
   let t=0
   for(let j=0;j<n;j++){
    const [offset,y,up,side,gain]=profile[j]
    if(j)t+=Math.hypot(offset-profile[j-1][0],y-profile[j-1][1])
    const z=offset*(edge?.961:1),rise=y-(edge?end:0)
    positions.push(a.x+c*along-s*z,rise,a.z+s*along+c*z)
    const lateral=edge?.798:1
    normals.push(c*edge*.603-s*side*lateral,up*lateral,s*edge*.603+c*side*lateral)
    const level=tint*gain*(edge?.59:1)
    colors.push(level*(1+.061*warm),level,level*(1-.09*warm))
    uv.push(u+along/1.47,v+t/1.47)
    if(j&&last>=0)index.push(last+j-1,last+j,start+j-1,start+j-1,last+j,start+j)
   }
   // Recess the cut faces behind the bevel, including at dropped kerbs.
   if(edge){
    const cap=positions.length/3
    const height=top-end
    for(const [z,y] of [[-h,-.043],[-h,height-bevel],[bevel-h,height],[h-bevel,height],[h,height-bevel],[h,-.043]]){
     positions.push(a.x+c*along-s*z*.961,y,a.z+s*along+c*z*.961)
     normals.push(c*edge,0,s*edge)
     colors.push(.407,.395,.373)
     uv.push(u+z/1.47,v+y/1.47)
    }
    for(let j=1;j<5;j++){
     if(edge<0)index.push(cap,cap+j+1,cap+j)
     else index.push(cap,cap+j,cap+j+1)
    }
   }
   last=start
  }
 }
 function build(){
  if(!index.length)return
  const geometry=new T.BufferGeometry()
  for(const [key,values,stride] of [['position',positions,3],['normal',normals,3],['uv',uv,2],['color',colors,3]]){
   geometry.setAttribute(key,new T.Float32BufferAttribute(values,stride))
  }
  geometry.setIndex(index)
  const m=source.clone()
  m.onBeforeCompile=source.onBeforeCompile
  m.customProgramCacheKey=source.customProgramCacheKey
  m.color.multiplyScalar(1.72)
  m.vertexColors=true
  const kerb=new T.Mesh(geometry,m)
  kerb.castShadow=kerb.receiveShadow=true
  kerb.name='Port Azure · cast stone kerbs'
  parent.add(kerb)
  return kerb
 }
 return {stone,build}
}
