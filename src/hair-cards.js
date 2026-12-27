import {BufferGeometry,BufferAttribute,Vector3,MeshStandardMaterial,DoubleSide,Color} from 'three'
const {sin,cos,PI,floor,min,max,abs,sqrt}=Math
const clamp=u=>max(0,min(1,u))
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const slots=[[.002,.285],[.289,.542],[.546,.747],[.75,.884],[.886,.952],[.954,1]]

// Two soft ends, individual strand ID and lateral slope in one linear
// texture sample. Use blended wisps over the solid silhouette. Mipmaps
// carry partial coverage as each hair becomes narrower than a pixel.
export function hairFibreMaterial(ink,map){
 const m=new MeshStandardMaterial({name:'hair_roots',color:new Color('#'+ink),
  side:DoubleSide,roughness:.73,transparent:true,depthWrite:false,opacity:.92})
 m.forceSinglePass=true
 m.customProgramCacheKey=()=>'card-layer-29'
 m.onBeforeCompile=s=>{
  const header='varying vec2 vHair; varying vec3 vFibre; varying vec4 shadeEdge;\n'
  s.uniforms.locks={value:map}
  s.vertexShader=header+'attribute vec3 strand;attribute vec4 shade;\n'+s.vertexShader
   .replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vHair=uv;
    shadeEdge=shade/1024.;
    float dist=length((modelViewMatrix*vec4(position,1.)).xyz)/clamp(projectionMatrix[1][1]*.5543,1.,1.54);
    shadeEdge.y*=1.-smoothstep(1.38,2.65,dist);
    vFibre=mat3(modelViewMatrix)*strand;
   `)
  s.fragmentShader=header+'uniform sampler2D locks;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 layer=texture2D(locks,vHair).rgb;
    float id=layer.g-.5;
    float endTaper=smoothstep(.017,.39,vHair.y)*(1.-smoothstep(.63,.981,vHair.y));
    diffuseColor.a*=layer.r*endTaper*shadeEdge.y;
    float width=shadeEdge.w;
    float phase=width*29.2+shadeEdge.x*4.3;
    float x=shadeEdge.z*width;
    float dx=fwidth(x);
    float irregular=sin(4.9*x+phase+sin(2.7*x+vHair.y*2.93));
    float along=x+.082*sin(phase+6.5*vHair.y+irregular*.77);
    float fly=cos(16.93*along+2.32*irregular+phase);
    float wisp=cos(8.18*along+1.71*fly+phase*.711)*(1.-smoothstep(.45,1.15,dx));
    float fibres=fly*(1.-smoothstep(.23,.63,dx))+.83*wisp;
    float edge=smoothstep(.0,.41,1.-abs(shadeEdge.z)+.067*irregular);
    float clumps=irregular*(1.-smoothstep(.67,2.71,dx));
    diffuseColor.a*=edge*min(1.,.789+.112*clumps+.205*fibres);
    diffuseColor.rgb*=clamp(.922+1.71*id+.29*clumps+.55*fibres,.18,2.53)*shadeEdge.x;
    diffuseColor.rgb+=vec3(.0016,.0014,.0013)*shadeEdge.x;
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 flow=normalize(vFibre+vec3(.00001));
    normal=normalize(normal+cross(normal,flow)*(.81*(layer.b-.5)+.21*clumps+.18*fibres));
   `)
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.23;')
   .replace('#include <opaque_fragment>',`
    #if NUM_DIR_LIGHTS > 0
     vec3 halfway=normalize(directionalLights[0].direction+normalize(vViewPosition));
     float across=dot(halfway,flow)-.09;
     float highlight=exp(-36.*across*across)*(.93+.33*clumps+.37*fibres);
     float rim=clamp(.23+.72*dot(normal,directionalLights[0].direction),0.,1.);
     outgoingLight+=(.0082+.058*sqrt(max(diffuseColor.rgb,vec3(0.))))*rim*highlight*directionalLights[0].color;
    #endif
    #include <opaque_fragment>
   `)
 }
 return m
}

function bank(capacity){
 const position=new Float32Array(capacity*3)
 const normal=new Int8Array(capacity*3),tangent=new Int8Array(capacity*3)
 const shade=new Int16Array(capacity*4),uv=new Uint16Array(capacity*2)
 const index=capacity>65535?new Uint32Array(capacity*3):new Uint16Array(capacity*3)
 let v=0,f=0
 const point=new Vector3(),out=new Vector3(),wide=new Vector3(),dir=new Vector3(),across=new Vector3()
 const strands=[]
 // A ribbon follows its centre line and twists a little with every turn.
 // The tips taper independently instead of ending at the last ring.
 function ribbon(steps,slot,radius,light,strength,roll,bend,path){
  const [u0,u1]=slots[slot]
  const flipped=roll<0,weight=abs(roll)
  for(let k=0;k<=steps;k++){
   const q=strands[k]??=new Vector3()
   path(q,k/steps)
  }
  const start=v
  for(let k=0;k<=steps;k++){
   const t=k/steps
   const s=strands[k]
   dir.subVectors(strands[min(k+1,steps)],strands[max(k-1,0)]).normalize()
   out.copy(s);out.y-=bend;out.normalize()
   wide.crossVectors(dir,out).normalize()
   out.crossVectors(wide,dir).normalize()
   const angle=roll*(t-.33)+.27*sin(5*t+weight)
   across.copy(wide).multiplyScalar(cos(angle)).addScaledVector(out,sin(angle))
   const tab=radius*(.39+.61*smooth(-.18,.36,t))*(1-.83*smooth(.5,1.04,t))
   for(let side=-1;side<2;side+=2){
    point.copy(s).addScaledVector(across,tab*side)
    point.toArray(position,3*v)
    point.copy(out).addScaledVector(wide,.22*side).setLength(127).round().toArray(normal,3*v)
    point.copy(dir).multiplyScalar(127).round().toArray(tangent,3*v)
    uv[v*2]=65535*((flipped?side<0:side>0)?u1:u0);uv[v*2+1]=65535*t
    shade[v*4]=1024*light*(.74+.44*t)
    shade[v*4+1]=1024*strength
    shade[v*4+2]=1024*side
    shade[v*4+3]=radius*1024000
    v++
   }
   if(v>start+2){
    index[f++]=v-4;index[f++]=v-3;index[f++]=v-2
    index[f++]=v-2;index[f++]=v-3;index[f++]=v-1
   }
  }
 }
 function finish(){
  if(v>capacity)throw Error('Saç geometrisi kapasiteyi aştı.')
  const g=new BufferGeometry()
  for(const [k,data,n] of [['position',position,3],['normal',normal,3],['strand',tangent,3],['shade',shade,4],['uv',uv,2]]){
   g.setAttribute(k,new BufferAttribute(v===capacity?data:data.slice(0,v*n),n,k!=='position'&&k!=='shade'))
  }
  g.setIndex(new BufferAttribute(index.slice(0,f),1))
  g.computeBoundingSphere()
  return g
 }
 return {ribbon,finish}
}

export function hairCards(cap,seed){
 const {pos,map,line,boundary,width,cut,side}=cap
 // Keep only the soft layer between the individual filaments. A
 // translucent undercoat helps a few-pixel lock read at lower resolutions.
 const cards=2
 const loose=cap.guides.filter(g=>!g.curl&&g.frame[g.frame.length-11]<line-.048)
 const {ribbon,finish}=bank(14900+72*loose.length+cards*cap.guides.reduce((n,g)=>n+g.frame.length/6,0))
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const buzz=cut==='buzz',fade=['fade','crew','hawk','undercut'].includes(cut),tight=buzz||fade
 const brushed=['slick','quiff','undercut'].includes(cut),parted=['curtain','part','side'].includes(cut)
 const tumble=cut==='messy'||cut==='spikes'||cut==='hawk'
 // Sample the cap in its own angular coordinates. The back wraps across
 // zero, including when the user flips the direction of the part.
 function shell(out,az,row,offset,skinFit=0){
  const id=(az*80/PI+400)%160,i=floor(id),u=id-i
  const r=min(36.999,max(.001,row)),j=floor(r),v=r-j
  const a=3*(j*160+i),b=3*(j*160+(i+1)%160)
  for(let k=0;k<3;k++)out.setComponent(k,mix(mix(pos[a+k],pos[b+k],u),mix(pos[a+k+480],pos[b+k+480],u),v))
  out.y-=line
  if(skinFit){
   const y=min(62.999,max(0,23+Math.asin(min(.9999,out.y/out.length()))*80/PI)),m=floor(y),l=y-m
   const a=m*160+i,b=m*160+(i+1)%160
   const d=mix(mix(map[a],map[b],u),mix(map[a+160],map[b+160],u),l)
   const h=out.length()
   out.setLength(mix(h,max(h,d),skinFit)+offset)
  }else out.setLength(out.length()+offset)
  out.y+=line
 }
 const tmp=new Vector3()
 function ring(az,mm){
  let low=0,high=29
  for(let n=0;n<7;n++){
   const t=(low+high)/2
   shell(tmp,az,t,0)
   if((tmp.y-line)*1000<mm)low=t
   else high=t
  }
  return (low+high)*.5
 }
 // The first row connects the embedded scalp to the visible coloured
 // strands. Thin irregular tips trail below the temple and nape.
 const count=buzz?520:734
 for(let i=0;i<count;i++){
  const az=(i+rand())*2*PI/count-PI,angle=abs(az)
  const limit=boundary(az),blend=width(az)
  const front=1-smooth(.51,.94,angle)
  const ear=smooth(1.22,1.38,angle)*(1-smooth(1.65,1.79,angle))
  const fleck=rand()<.34
  const curl=rand()-.5
  const loose=fleck&&rand()<.42
  const falling=!front||(!brushed&&!parted&&!buzz&&cut!=='spikes')
  const lift=(buzz?.62:fade?.83:1)*(1-.59*ear)
  const root=limit+blend*(tight?.55:.29)+(rand()-.5)*6
  const tip=limit+blend*(loose?-.082:.21)+rand()*blend*.43+(tight?5:3*ear)
  const high=ring(az,max(root,tip)+(.36+rand()*.79)*blend)
  const low=ring(az,min(root,tip)-rand()*(tight?2:5)*lift)
  if(high-low<.35)continue
  const bend=(.047+.109*rand())*(tight?.53:1)
  const drift=(front*side*(cut==='taper'?.84:brushed?.58:.42)+.4*Math.sign(az)*(1-front)+curl*.69)*bend
  const length=(.38+.77*rand())*lift
  const spread=(.87+rand()*.29)*(fleck?1.97:3.31)*(tight?.77:1)*.001
  const power=(tight?.29:loose?.28:.43)*(.68+.47*rand())*(1-.51*ear)*(1-.47*front)
  const light=.67+rand()**1.4*.91
  ribbon(5,fleck?5:rand()<.31?3:4,spread,light,power,rand()*2-1,line,(out,t)=>{
   const q=falling?1-t:t
   const bow=4*q*(1-q)
   const yaw=az+drift*(1-q)+.049*curl*bow
   shell(out,yaw,mix(low,high,q),(length*(.25+1.3*bow)-.72*q**4)*.001,.97)
  })
 }
 if(buzz)return finish()
 // A second, less regular layer breaks up the ridge just above the fade.
 for(let i=0;i<416;i++){
  const az=(i+rand())*2*PI/416-PI
  const angle=abs(az),flank=smooth(.53,1.09,angle)
  const a=(flank>.36?14:7)+rand()*(flank>.36?14:19)
  const drift=flank*Math.sign(az)*.103+(1-flank)*side*(brushed?-.24:parted?-.51:.16)
  const tail=clamp((angle-1.2)*1.3)
  const elevation=(1+rand()*1.85)*(tumble?1.63:1)*(1-.34*tail)
  const run=(rand()-.5)*.251+drift
  const width=(.0025+.0024*rand())*(fade?.81:1)
  const forward=angle<.9&&(brushed||parted||cut==='spikes')
  const colour=.54+rand()**1.41*1.11
  const n=a+4.9+rand()*9
  const roll=rand()*1.7-.85
  ribbon(6,rand()<.34?4:3,width,colour,.664,roll,line,(out,t)=>{
   const j=forward?t:1-t
   const bow=4*t*(1-t)
   shell(out,az+j*run+sin(t*PI)*roll*.048,mix(a,n,j),.001*(elevation*bow-.85))
  })
 }
 // Transport the soft undercoat around curls without flipping UVs.
 const up=new Vector3(),dir=new Vector3(),axis=new Vector3(),next=new Vector3()
 for(const {frame,r,light,curl,flat=.57,phase} of cap.guides){
  const steps=frame.length/12-1
  for(let j=0;j<cards;j++){
   const angle=j*2.399+phase
   const width=r*(j?.68:1.07)
   const slot=j?3:1
   const drift=rand()-.5,bend=rand()-.5,spread=rand()-.5
   const distance=.61
   const growth=rand()*.003
   const length=.94+.055*rand()
   const brightness=light*(.82+rand()*.36)
   const strength=curl?.51:.74
   const twist=2.12*bend
   ribbon(steps,slot,width,brightness,strength,twist,line,(out,t)=>{
    const f=t*length*steps
    const k=min(steps-1,floor(f)),s=f-k
    function blend(q,index){
     const i=k*12+index
     q.fromArray(frame,i).lerp(next.fromArray(frame,i+12),s)
    }
    blend(out,0);blend(dir,3);blend(axis,6);blend(up,9)
    const rise=sin(PI*t)**.618
    const swell=curl?.31+.69*rise:rise
    const turn=angle+1.33*drift*sin(t*4.6)
    const end=smooth(.42,1,t)
    const off=.00164*sin(t*5+phase)*bend
    const lateral=cos(turn)*distance*r*swell+.0047*spread*end+off
    const height=r*flat*(1.14+distance*sin(turn))*swell+end*.0038*bend
    out.addScaledVector(axis,lateral).addScaledVector(up,height).addScaledVector(dir,growth*end)
   })
  }
 }
 // Stagger individual wisps through the last third of a long lock.
 // They pick up the tangent before the solid section tapers and carry
 // on beyond it with their own slight curl and a transparent tip.
 for(const {frame,r,light,phase,flat=.57} of loose){
  const steps=frame.length/12-1
  for(let j=0;j<4;j++){
   const side=j%2?-1:1
   const thin=j>1
   const width=thin?.00026+.00038*rand():.00131+.00183*rand()
   const reach=rand()*(thin?.019:.012)
   const lean=rand()-.5,fan=rand()-.5
   const seed=phase+rand()*1.32
   const start=rand()*.124+.51
   const finish=.858+rand()*.142
   const taper=r*(.416+.58*rand())
   const amount=light*(.68+.83*rand())
   ribbon(8,thin?5:j?4:3,width,amount,.89,lean,line,(out,t)=>{
    const f=mix(start,finish,t)*steps,k=min(steps-1,floor(f))
    const blend=(v,q)=>v.fromArray(frame,k*12+q).lerp(next.fromArray(frame,k*12+12+q),f-k)
    blend(out,0);blend(dir,3);blend(axis,6);blend(up,9)
    const arc=sin(t*PI)
    const end=smooth(.29,1,t)
    const drift=sin(t*4.12+seed)
    const spread=side*taper*(arc*.81+t*.64)+end*.013*lean+.0023*arc*drift
    const depth=flat*r*(arc*.82+.46*t)+.008*fan*end+.0019*drift*end
    out.addScaledVector(axis,spread).addScaledVector(up,depth).addScaledVector(dir,reach*end)
   })
  }
 }
 return finish()
}
