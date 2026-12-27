import {BufferAttribute,DataTexture,DoubleSide,FloatType,InstancedBufferAttribute,InstancedBufferGeometry,
 Mesh,MeshStandardMaterial,RGBAFormat,Sphere,Vector2,Vector3,Vector4} from 'three'

const {sin,cos,sqrt,PI,min,max,abs,floor}=Math
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}

// Short hairs between the longer locks follow the fitted surface, including
// the two sides of the part. Do not scatter fibres into the shaved gaps of
// a braid. Each frame contains centre, tangent, width and normal.
function surfaceRows(cap,random){
 const {pos,map,line,side,cut,boundary,width}=cap
 if(cut==='woven'||cut==='rope')return []
 const buzz=cut==='buzz'
 const short=['fade','crew','hawk','undercut'].includes(cut)
 const back=['quiff','undercut','slick','pony','knot','bow','highbun','plait'].includes(cut)
 const part=['side','part','curtain'].includes(cut)
 const count=buzz?778:short?203:252
 const edgeCount=buzz?0:135
 const rows=[]
 const p=new Vector3(),v=new Vector3(),n=new Vector3(),w=new Vector3()
 const tmp=new Vector3(),end=new Vector3()
 function shell(az,row,rise,edge=0){
  const index=(az*80/PI+400)%160,i=floor(index),u=index-i
  const y=min(36.98,max(0,row)),j=floor(y),t=y-j
  const a=3*(j*160+i),b=3*(j*160+(i+1)%160)
  for(let k=0;k<3;k++)p.setComponent(k,mix(mix(pos[a+k],pos[b+k],u),mix(pos[a+k+480],pos[b+k+480],u),t))
  p.y-=line
  // Keep the roots inside the taper. Following the bare skin here
  // would leave small islands of long hairs in a short fade.
  let radius=p.length()
  if(edge>0){
   const h=min(62.99,max(0,23+Math.asin(min(.9999,p.y/radius))*80/PI))
   const k=floor(h),r=k*160+i,s=k*160+(i+1)%160
   const skin=mix(mix(map[r],map[s],u),mix(map[r+160],map[s+160],u),h-k)
   radius=mix(radius,max(skin,radius),edge)
  }
  p.setLength(radius+rise)
  p.y+=line
 }
 for(let i=0;i<count+edgeCount;i++){
  const edge=i>=count
  const az=edge?((i-count+random())/edgeCount-.5)*1.68:((i*.61803399+random()*.017)%1-.5)*2*PI
  const front=abs(az)<.97,ear=abs(az)>1.24&&abs(az)<1.86
  const tight=buzz||short
  const border=!tight&&i%3===0
  let row=tight?8+random()*26:border?6+random()*4:8+random()*(front?20:16)
  if(edge){
   const root=boundary(az)+width(az)*((short?.47:.19)+.53*random())+1.47*sin(az*38)
   let lo=0,hi=21
   for(let k=0;k<7;k++){
    const r=(lo+hi)*.5
    shell(az,r,0,1)
    if(1000*(p.y-line)<root)lo=r
    else hi=r
   }
   row=.5*(lo+hi)
  }
  const long=edge?4+random()*6:(tight?2.1+random()*1.36:6+random()*6.9)*(ear?.73:1)
  const yaw=(front?part?(Math.sign(az*side-(cut==='curtain'?0:.46))*.38)*side:
   side*(back?-.1:cut==='sweep'||cut==='taper'?-.28:-.069):Math.sign(az)*.138)
  const reverse=front&&(back||part||tight||cut==='spikes')&&!buzz
  const drift=(yaw+(edge?.62:.195)*(random()-.5))*(edge?.62:tight?.4:1)
  const lift=edge?.00084+.00131*random():tight?.0004+.00074*random():.001+.00141*random()
  const seedTilt=az*49+side
  const steps=5,frame=new Float32Array(12*(steps+1))
  for(let j=0;j<=steps;j++){
   const t=j/steps,h=4*t*(1-t),a=reverse?t:1-t
   const rise=edge?lift*h-.00082*(1-h)-.00039*a**3:lift*(h+.36*t)-.00123*(1-h)*(1-.37*t)
   const offset=edge?.047*h*sin(az*22+t*2.+seedTilt):0
   shell(az+drift*t+offset,row+long*a,rise,edge?1-smooth(.21,.82,a):0)
   p.toArray(frame,j*12)
  }
  for(let j=0;j<=steps;j++){
   const k=j*12
   n.fromArray(frame,k);n.y-=line;n.normalize()
   v.subVectors(end.fromArray(frame,min(j+1,steps)*12),tmp.fromArray(frame,max(0,j-1)*12)).normalize()
   w.crossVectors(v,n).normalize()
   n.crossVectors(w,v).normalize()
   v.toArray(frame,k+3);w.toArray(frame,k+6);n.toArray(frame,k+9)
  }
  rows.push({frame,flat:edge?.45:tight?.19:.31,r:(edge?.00218:tight?.00245:.00324)*(.76+.48*random()),
   light:.71+.51*random(),surface:true,edge})
 }
 return rows
}

// Resample in the local transported frame so a sweep follows the actual
// bend of its guide. Store one row per guide, shared by all its filaments.
// Even a close-up with thousands of hairs keeps only these few control
// points and a single reusable strip in GPU memory.
function chart(guides,steps,cap,bounds){
 const brushed=['quiff','slick','part','side','undercut','taper','sweep','curtain','crew','hawk','spikes','fade','buzz','pony','knot','highbun','plait','bow','waves','loose','flow','bob','mullet'].includes(cap.cut)
 const width=3*(steps+1),data=new Float32Array(4*width*guides.length)
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),d=new Vector3()
 const p=new Vector3(),w=new Vector3(),up=new Vector3(),dir=new Vector3()
 for(let j=0;j<guides.length;j++){
  const {frame:f,r,curl,flat=.57,surface,edge}=guides[j]
  const last=f.length/12-1
  const breadth=r*1000
  for(let i=0;i<=steps;i++){
   const t=i/steps,x=t*last,k=min(last-1,floor(x)),s=x-k
   const q=k*12,l=q+12,at=j*width*4+i*12
   a.fromArray(f,max(q-12,0));b.fromArray(f,q);c.fromArray(f,l);d.fromArray(f,min(last*12,l+12))
   const u=1-s,h=u*s
   p.copy(b).lerp(c,s*s*(3-2*s)).addScaledVector(c,.5*h*u).addScaledVector(a,-.5*h*u)
    .addScaledVector(b,.5*h*s).addScaledVector(d,-.5*h*s)
   dir.fromArray(f,q+3).lerp(a.fromArray(f,l+3),s).normalize()
   w.fromArray(f,q+6).lerp(a.fromArray(f,l+6),s)
   up.crossVectors(w,dir)
   if(up.lengthSq()<1e-6)up.fromArray(f,q+9)
   up.normalize()
   w.crossVectors(dir,up).normalize()
   const arc=sin(PI*t)
   const span=edge?.94+.4*arc:surface?1:curl?.38+.72*arc**.45:.46+.61*arc**.66
   // Preserve a world-sized envelope for each pair of strip vertices.
   // Three.js measures these positions for bounds before the shader runs.
   const n=i*6,pad=.023+2*r
   bounds[n]=min(bounds[n],p.x-pad)
   bounds[n+1]=min(bounds[n+1],p.y-pad)
   bounds[n+2]=min(bounds[n+2],p.z-pad)
   bounds[n+3]=max(bounds[n+3],p.x+pad)
   bounds[n+4]=max(bounds[n+4],p.y+pad)
   bounds[n+5]=max(bounds[n+5],p.z+pad)
   p.toArray(data,at)
   data[at+3]=span*breadth
   w.toArray(data,at+4)
   data[at+7]=span*breadth*flat
   up.toArray(data,at+8)
   // Gradually emerge from the same contour as the skin pigments.
   // A fringe or a curl hanging in front of the brow keeps its tips.
   let growth=1
   if(brushed&&!curl&&p.z>.024){
    const az=Math.atan2(p.x,p.z)
    const above=(p.y-cap.line)*1000-cap.boundary(az)
    const root=smooth(5,27,above)
    growth=mix(edge?.14:.035,1,root*(.37+.63*root))
    growth=mix(growth,1,smooth(.69,1.04,abs(az)))
    if(!surface&&t>.56)growth=mix(growth,1,smooth(.56,.84,t))
   }
   data[at+11]=surface?-growth:growth
  }
 }
 const tex=new DataTexture(data,width,guides.length,RGBAFormat,FloatType)
 tex.name='Combed paths'
 tex.needsUpdate=true
 return tex
}

function strip(steps){
 const g=new InstancedBufferGeometry(),pos=new Float32Array((steps+1)*6),index=new Uint16Array(steps*6)
 for(let i=0;i<=steps;i++){
  const k=i*2
  for(let j=0;j<2;j++){
   pos[3*(k+j)]=j?1:-1
   pos[3*(k+j)+1]=i
   pos[3*(k+j)+2]=i/steps
  }
  if(i<steps)index.set([k,k+1,k+2,k+2,k+1,k+3],i*6)
 }
 g.setAttribute('guideUV',new BufferAttribute(pos,3))
 g.setAttribute('position',new BufferAttribute(new Float32Array(pos.length),3))
 g.setIndex(new BufferAttribute(index,1))
 return g
}

function grow(cap,seed,atlas){
 let state=(seed|0)^2751071
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const scalp=surfaceRows(cap,random),locks=cap.guides
 const guides=locks.concat(scalp)
 const steps=min(36,max(6,...guides.map(g=>Math.ceil(g.frame.length/12*1.22))))
 const g=strip(steps)
 const bounds=g.attributes.position.array
 for(let i=0;i<bounds.length;i++)bounds[i]=i%6<3?Infinity:-Infinity
 const tex=chart(guides,steps,cap,bounds)
 const density=locks.length?Math.round(min(15200,213000/steps)):8280
 const roots=new Float32Array(4*density),shape=new Float32Array(4*density)
 // Sample by projected breadth and length. Scatter the layers in the draw
 // order so a distant player can show a shorter prefix of the same hairs.
 const totals=new Float32Array(guides.length)
 let sum=0
 for(const [i,{frame:f,r,surface,edge}] of guides.entries()){
  let length=0
  for(let k=12;k<f.length;k+=12)length+=Math.hypot(f[k]-f[k-12],f[k+1]-f[k-11],f[k+2]-f[k-10])
  sum+=r*min(1.42,sqrt(length*13))*(edge?.58:surface?.56:1)
  totals[i]=sum
 }
 const buzz=cap.cut==='buzz'
 for(let i=0;i<density;i++){
  const x=((i*.618033989+.037)%1)*sum
  let lo=0,hi=guides.length-1
  while(lo<hi){
   const k=(lo+hi)>>1
   if(x>totals[k])lo=k+1
   else hi=k
  }
  const {surface,curl,edge,light}=guides[lo]
  const j=i*4,free=random()<(surface?.073:.119)
  const a=2*PI*random(),radius=(curl?.06:.34)+(curl?1.03:.78)*sqrt(random())+(free?.51:0)
  const ink=.31+random()**1.51*1.47+.18*random()
  roots[j]=lo
  roots[j+1]=cos(a)*radius
  roots[j+2]=sin(a)*radius+(surface?.22:curl?.06:.13)
  roots[j+3]=(edge?-1:curl?.87:1)*ink*light
  shape[j]=(random()-.5)*(surface?.51:1)
  shape[j+1]=(random()-.5)*(surface?.68:curl?1.28:1)
  shape[j+2]=(edge?.61:surface?.83:.84)*(.127+.164*random())*(free?.61:buzz?.74:1)
  shape[j+3]=(free?1.83:1)*(.68+.54*random())*(edge?.85:surface?.35:1)
 }
 g.setAttribute('root',new InstancedBufferAttribute(roots,4))
 g.setAttribute('sweep',new InstancedBufferAttribute(shape,4))
 g.instanceCount=density
 g.computeBoundingBox()
 g.computeBoundingSphere()
 g.userData={density,steps,rows:guides.length}
 atlas.value=tex
 g.addEventListener('dispose',()=>{
  if(atlas.value===tex)atlas.value=null
  tex.dispose()
 })
 return g
}

// A camera-facing ribbon follows one strand, not a group of parallel
// stripes. When it becomes subpixel wide, trade thickness for coverage.
// This keeps the same outline through turns and camera cuts.
const vary='varying vec4 fibreShade; varying vec3 strandAxis;\n'
const vertex=`
 uniform highp sampler2D guidePath;
 uniform vec2 imageScale;
 attribute vec4 root,sweep;
 attribute vec3 guideUV;
`
const point=`
 float sideHair=guideUV.x,tHair=guideUV.z;
 ivec2 knot=ivec2(int(guideUV.y)*3,int(root.x));
 vec4 anchor=texelFetch(guidePath,knot,0);
 vec4 wide=texelFetch(guidePath,knot+ivec2(1,0),0);
 vec4 outward=texelFetch(guidePath,knot+ivec2(2,0),0);
 vec3 growth=cross(outward.xyz,wide.xyz);
 float phaseHair=10.27*root.y+root.x;
 float bow=4.*tHair*(1.-tHair);
 float tip=smoothstep(.31,1.,tHair);
 float curlHair=sin(phaseHair+tHair*(5.64+4.5*sweep.y));
 float kink=sin(phaseHair*.73+12.*tHair+sweep.x);
 float fanning=sweep.w*(.38+.62*tip);
 float waveA=sweep.x*(.82*curlHair+.32*kink);
 float waveB=sweep.y*(.67*kink-.56*curlHair);
 float across=anchor.w*(root.y+waveA*fanning)+sweep.x*(6.86*tip-1.77)*sweep.w;
 float depth=wide.w*(root.z+waveB*fanning)+sweep.y*(4.42*tip+.94*bow)*sweep.w;
 float baseHair=1.-smoothstep(.0,.31,tHair);
 float lag=sweep.w*((15.8*sweep.x+8.2*sweep.y)*tip+6.2*sweep.y*baseHair);
 vec3 centre=anchor.xyz+.001*(wide.xyz*across+outward.xyz*depth+growth*lag);
 vec3 radial=wide.xyz*root.y+outward.xyz*root.z;
 vec3 objectNormal=normalize(outward.xyz+.66*radial+vec3(.00001));
 vec3 eye=normalize(-(modelViewMatrix*vec4(centre,1.)).xyz);
 float facing=smoothstep(-.83,.76,dot(mat3(modelViewMatrix)*radial,eye));
 float border=step(root.w,0.);
 strandAxis=normalize(mat3(modelViewMatrix)*(growth+.096*waveA*wide.xyz+.114*waveB*outward.xyz));
 float diameter=2.*sweep.z*(.72+.28*smoothstep(.0,.22,tHair))*(1.-.962*smoothstep(.52,1.,tHair));
 float gloss=(.57+.44*bow+.24*tHair+.086*curlHair)*clamp(.91+.23*root.z,.56,1.14);
 gloss*=mix(.67,1.21,facing);
 float atRoot=smoothstep(.0,.21,tHair+.062*sweep.x);
 float emerge=clamp(abs(outward.w)+(.36*root.z+.23*sweep.y)*sin(3.14159*abs(outward.w)),.012,1.);
 float mask=mix(.83,.46,step(outward.w,0.))*(.18+.82*atRoot)*(1.-.45*tip)*emerge;
 float feather=smoothstep(.03,.52,tHair+.22*sweep.x)*(1.-smoothstep(.55,1.,tHair));
 mask*=mix(.54,1.,facing)*mix(1.,.15+.77*feather,border);
 fibreShade=vec4(sideHair,abs(root.w)*gloss,mask,sweep.x);
`
const project=`
 #include <project_vertex>
 float px=diameter*.0005*imageScale.x*projectionMatrix[1][1]/max(.02,-mvPosition.z);
 float widthPx=max(1.17,px+.56);
 vec2 axisScreen=strandAxis.xy+strandAxis.z*mvPosition.xy/max(.02,-mvPosition.z);
 vec2 ribbon=normalize(vec2(axisScreen.y,-axisScreen.x)+vec2(.000001));
 gl_Position.xy+=ribbon*sideHair*gl_Position.w*(widthPx/imageScale.x)*vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
 fibreShade.z*=imageScale.y*min(1.,1.79*px/widthPx);
`
function threadMaterial(ink,atlas,scale){
 const m=new MeshStandardMaterial({name:'hair_fibres',color:'#'+ink,roughness:.79,side:DoubleSide,transparent:true,depthWrite:false})
 m.forceSinglePass=true
 m.customProgramCacheKey=()=>'s27-combed-fibres'
 m.onBeforeCompile=s=>{
  s.uniforms.guidePath=atlas
  s.uniforms.imageScale=scale
  s.vertexShader=vary+vertex+s.vertexShader
   .replace('#include <beginnormal_vertex>',point)
   .replace('#include <begin_vertex>','vec3 transformed=centre;')
   .replace('#include <project_vertex>',project)
  s.fragmentShader=vary+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float edge=1.-smoothstep(.21,1.,abs(fibreShade.x));
    diffuseColor.a*=fibreShade.z*(.13+.87*edge);
    diffuseColor.rgb=(diffuseColor.rgb+vec3(.00098,.00076,.00064))*fibreShade.y*(.87+.14*edge);
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal*=faceDirection;
    vec3 axis=normalize(strandAxis+vec3(.0001));
    normal=normalize(normal+cross(normal,axis)*(.39*fibreShade.x));
   `)
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.04;')
   .replace('#include <opaque_fragment>',`
    outgoingLight*=mix(vec3(.88,.81,.76),vec3(1.),smoothstep(.012,.071,diffuseColor.r));
    #if NUM_DIR_LIGHTS > 0
     vec3 hairHalf=normalize(normalize(vViewPosition)+directionalLights[0].direction);
     float shineAxis=dot(hairHalf,axis)-.098-.175*fibreShade.w;
     float shine=exp(-63.*shineAxis*shineAxis)*clamp(.21+.72*dot(normal,directionalLights[0].direction),.03,1.);
     outgoingLight+=directionalLights[0].color*shine*(.0023+.073*sqrt(max(vec3(0.),diffuseColor.rgb)))*fibreShade.y;
    #endif
    #include <opaque_fragment>
   `)
 }
 return m
}

export function hairFibres(hair,profile,seed){
 const atlas={value:null},scale={value:new Vector2(720,1)}
 const empty=strip(1)
 empty.setIndex([])
 empty.instanceCount=0
 empty.boundingSphere=new Sphere(new Vector3(0,profile.level,0),0)
 const mesh=new Mesh(empty,threadMaterial(profile.col,atlas,scale))
 mesh.name='filaments'
 mesh.quaternion.copy(hair.quaternion)
 mesh.receiveShadow=true
 mesh.userData.strands=()=>grow(hair.userData.cap,seed,atlas)
 const viewport=new Vector4()
 mesh.onBeforeRender=(renderer,scene,camera,g)=>{
  if(!g.userData.density)return
  const height=max(1,renderer.getCurrentViewport(viewport).w)
  const p=mesh.matrixWorld.elements,m=camera.matrixWorldInverse.elements
  const distance=max(.04,-(p[12]*m[2]+p[13]*m[6]+p[14]*m[10]+m[14]))
  const pixels=.05*height*camera.projectionMatrix.elements[5]/distance
  const weight=smooth(21,158,pixels)**1.42
  g.instanceCount=Math.ceil(g.userData.density*(.048+.952*weight))
  scale.value.set(height,smooth(12,48,pixels))
 }
 return mesh
}
