import {T,random} from './engine.js'
import {nearFigure} from './terrace-figures.js'
import {air} from './weather-surfaces.js'

// Scale the same silhouette used by the crowd up to the concourse.
// Keep the lowered sleeves, remove the waving scarf and fit safety gear.
function figure(){
 const base=nearFigure(),{position,detail}=base.attributes
 const g=new T.BufferGeometry()
 const pos=[],index=[],shade=[]
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i),part=detail.getX(i)
  const lower=part===2&&y<.85&&Math.abs(x)>.09
  const wrist=lower?Math.max(0,(z-.089)/.217):0
  pos.push(x*(1-.319*wrist),y+.492*T.MathUtils.smoothstep(y,.076,.412)-.125*wrist,z-.09*wrist)
  shade.push(part)
 }
 for(let i=0;i<base.index.count;i+=3){
  const a=base.index.array[i]
  if(shade[a]>3)continue
  index.push(...base.index.array.subarray(i,i+3))
 }
 // A curved peak, with its own lower face in shadow.
 const start=pos.length/3
 for(let j=0;j<=12;j++){
  const s=j/6-1
  for(let i=0;i<2;i++){
   pos.push(s*.102,1.594-.019*s*s-.009*i,.051+i*(.166-.076*s*s))
   shade.push(3)
  }
  if(j){
   const a=start+j*2
   index.push(a-2,a-1,a,a,a-1,a+1)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('section',new T.Float32BufferAttribute(shade,1))
 g.setIndex(index);g.computeVertexNormals()
 base.dispose()
 return g
}
function uniform(){
 const m=new T.MeshLambertMaterial({side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.air=air
  s.vertexShader=`
   attribute float section;
   uniform vec4 air;
   varying vec4 spread;
   varying float hue;
  `+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 seat=instanceMatrix[3].xyz;
   float a=seat.x*1.68+seat.z*2.87;
   hue=fract(a*6.77);
   spread=vec4(position,section);
   float shift=.031*sin(a+.844*air.x);
   transformed.x+=shift*smoothstep(.16,1.52,position.y);
   transformed.y+=.0035*sin(a*2.+air.x*2.489)*smoothstep(.88,1.54,position.y);
  `)
  s.fragmentShader=`
   varying vec4 spread;
   varying float hue;
  `+s.fragmentShader.replace('#include <color_fragment>',`
   float part=floor(spread.w+.5);
   vec3 p=spread.xyz;
   vec3 navy=vec3(.019,.034,.057);
   vec3 c=navy;
   if(part>2.5&&p.z>.081&&length(vec2(p.x,p.y-1.633))<.029)c=vec3(.763,.648,.342);
   if(part==1.&&abs(p.x)<.201&&p.y<1.361){
    c=vec3(.743,.892,.049);
    if(abs(p.y-1.026)<.034||abs(p.y-1.104)<.017||abs(abs(p.x)-.114)<.021&&p.y>1.112)c=vec3(.75,.809,.823);
    if(abs(p.x)<.007||p.y>1.271+abs(p.x)*.76)c=navy;
    if(p.z>.0&&abs(p.x+.084)<.046&&abs(p.y-1.215)<.049)c=navy;
    if(p.z>.0&&abs(p.x-.074)<.033&&abs(p.y-1.208)<.023)c=vec3(.89,.946,.918);
   }else if(part==2.){
    c=mix(vec3(.132,.066,.041),vec3(.717,.416,.246),hue);
    if(p.y<1.311&&p.z<.139)c=navy;
    if(p.y>1.406){
     vec2 at=vec2(abs(p.x)-.043,(p.y-1.545)*1.68);
     float eye=length(at);
     if(eye<.016&&p.z>.069)c=mix(c,vec3(.716,.632,.563),.57);
     if(p.z>.064&&(eye<.0094||abs(at.x)<.019&&abs(at.y-.027-at.x*.16)<.006))c*=.124;
     if(p.z>.061&&length(vec2(p.x,(p.y-1.462-p.x*p.x*1.674)*5.21))<.027)c*=vec3(.479,.384,.327);
     if(hue<.421&&p.y<1.447+.467*abs(p.x))c*=.342;
    }
   }
   diffuseColor.rgb*=c;
  `)
 }
 return m
}
export function stewards(p,length,d,side){
 const staff=[]
 for(let i=0;i<length/14;i++){
  const x=-length*.47+i*14
  if(side!==1||Math.abs(x)>4.6)staff.push(x)
 }
 const workers=new T.InstancedMesh(figure(),uniform(),staff.length)
 const mat=new T.Matrix4()
 for(let i=0;i<staff.length;i++){
  const k=i+side*17,x=staff[i]
  mat.makeRotationY(.686*(random(k+432)-.5))
  mat.scale(new T.Vector3(.937+.221*random(k+18),.955+random(k+41)*.096,1))
  mat.setPosition(x,.089,-d-1.12)
  workers.setMatrixAt(i,mat)
 }
 p.add(workers)
}
