import {T,PI,scene,quality,mesh,random,finish,sin,cos} from './engine.js'
import {exposedSurface,surfaceWeather} from './weather-surfaces.js'

// Inlaid compass, with eight longer and eight shorter leaves. Evaluate
// the pattern in metres across the stone faces so the joints stay intact.
const compass=`
   #include <color_fragment>
   vec2 p=worldPoint.xz+vec2(0.,20.6);
   float radial=length(p);
   float angle=atan(p.x,p.y);
   float sector=floor(angle*2.546479+.5);
   float a=angle-sector*.39269908;
   vec2 q=radial*vec2(cos(a),sin(a));
   float minor=mod(sector,2.);
   float halfWidth=mix(.435,.329,minor);
   float point=mix(4.634,4.158,minor);
   float t=(q.x-2.96)/(point-2.96);
   float shape=abs(q.y)-halfWidth*min((q.x-2.54)*2.4,1.-t);
   float aa=max(.0015,.5*fwidth(shape));
   vec3 tint=mix(vec3(.19,.387,.345),vec3(.096,.158,.176),step(.0,q.y));
   tint=mix(tint,vec3(.817,.403,.156)*(.57+.43*step(q.y,.0)),minor);
   float stud=abs(q.x-4.421)+abs(q.y)*1.27;
   if(minor>.5)shape=min(shape,stud-.164);
   float leaf=1.-smoothstep(-aa,aa,shape);
   float brass=1.-smoothstep(.01-aa,.016+aa,abs(shape));
   vec3 stoneShade=mix(vec3(1.),tint,leaf);
   stoneShade=mix(stoneShade,vec3(1.34,.787,.246),brass);
   diffuseColor.rgb*=stoneShade;
`

// Low bevels catch grazing light, including in the dry season. One indexed
// mesh covers the full apron. The bevel depth stays below the foot IK step.
export function pavingRing(p){
 const verts=[],uv=[],colors=[],indices=[]
 const ink=new T.Color('#31505a'),gold=new T.Color('#c08748')
 const rings=[
  [2.29,2.68,56,ink],[2.68,2.738,64,gold],
  [2.738,3.032,48],[3.032,3.328,53],[3.328,3.644,60],[3.644,3.97,64],
  [3.97,4.284,70],[4.284,4.641,80],[4.641,4.716,80,gold],
  [4.716,4.891,80,ink],[4.891,5.082,80]
 ]
 const col=new T.Color()
 const vertex=(r,a,y,value)=>{
  const x=sin(a)*r,z=cos(a)*r
  verts.push(x,y,z);uv.push(x*.59,z*.59)
  colors.push(col.r*value,col.g*value,col.b*value)
 }
 for(const [row,[inside,outside,n,colour]] of rings.entries()){
  for(let j=0;j<n;j++){
   const v=random((row+1)*317+j),height=.0022+(v-.5)*.003
   const a=2*PI*(j+(row%2)*.49)/n,b=a+2*PI/n
   const i=verts.length/3
   if(colour)col.copy(colour)
   else col.set(['#e5d6bb','#f1e4cd','#ebdabd','#d5c7b5','#d8cab2'][Math.floor(v*5)])
   col.multiplyScalar(.91+.139*v)
   const inset=quality?.006:.002
   for(const f of [0,inset]){
    const v=f?.999:.56,y=f?height:-.008
    const k=(.0016+f)/inside
    vertex(inside+f,a+k,y,v);vertex(outside-f,a+k,y,v)
    vertex(outside-f,b-k,y,v);vertex(inside+f,b-k,y,v)
   }
   indices.push(i+4,i+5,i+6,i+4,i+6,i+7)
   for(let k=0;k<4;k++){
    const a=i+k,b=i+(k+1)%4
    indices.push(a,b,b+4,a,b+4,a+4)
   }
  }
 }
 const g=new T.BufferGeometry()
 for(const [id,array,size] of [['position',verts,3],['uv',uv,2],['color',colors,3]])
  g.setAttribute(id,new T.Float32BufferAttribute(array,size))
 g.setIndex(indices);g.computeVertexNormals()
 const marble=finish('limewash')
 const m=marble.clone()
 m.vertexColors=true
 m.onBeforeCompile=marble.onBeforeCompile
 exposedSurface(m,'plaza',quality)
 const compile=m.onBeforeCompile
 m.onBeforeCompile=s=>{
  compile(s)
  s.uniforms.weather=surfaceWeather
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',compass)
   .replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float wash=exp(-max(0.,radial-2.49)*1.81)*(1.-smoothstep(.13,.69,weather.w));
    wash*=.66+.34*cos(12.*angle);
    totalEmissiveRadiance+=wash*(.39+diffuseColor.rgb)*vec3(.137,.096,.047);
   `)
 }
 m.customProgramCacheKey=()=>'square-inlay'
 mesh(p,g,m,0,0,-20.6,false)
 scene.userData.walkingFloors?.add(0,.001,-20.6,9.52,9.52)
}
