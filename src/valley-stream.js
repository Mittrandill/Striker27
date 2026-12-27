import {T,group,box,cyl,beam,mesh,batch,random,quality,sin,cos,finish} from './engine.js'
import {air,surfaceWeather} from './weather-surfaces.js'
import {breakerTexture} from './tide-cells.js'
import {arches} from './valley-layout.js'
import {Leaves,sage} from './foliage.js'
import {tideStone} from './tide-rock.js'

// Current follows the valley. The faster layer breaks at the rocks along
// the bank. Both displacement frequencies slow down under winter ice.
function flow(){
 const m=new T.MeshStandardMaterial({color:0x235551,roughness:.276,metalness:.042,envMapIntensity:.29})
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{air,streamWeather:surfaceWeather,streamCells:{value:breakerTexture()}})
  s.vertexShader='varying vec2 alongBank;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   alongBank=(modelMatrix*vec4(position,1.)).xz;
  `)
  s.fragmentShader=`
   varying vec2 alongBank;
   uniform vec4 air,streamWeather;
   uniform sampler2D streamCells;
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p=alongBank;
   vec2 d=vec2(p.x,p.y+.23*sin(.54*p.x)+.268*cos(p.x*.17));
   float rim=1.-smoothstep(-28.911,-26.482,d.y);
   vec2 cell=d*vec2(.233,.385);
   float ice=smoothstep(.39,.961,streamWeather.y)*air.w;
   float clock=air.x;
   vec4 fast=texture2D(streamCells,cell-vec2(.086*clock,.063*sin(clock+d.x)));
   vec4 swell=texture2D(streamCells,d.yx*vec2(.067,.039)+vec2(.116,-clock*.013));
   vec2 bend=vec2(swell.g-.543,fast.g-.526);
   vec2 flow=mat2(.562,.223,-.382,.896)*cell+vec2(-clock*.032,.016*clock)+bend*.078;
   vec4 eddy=texture2D(streamCells,flow*1.336);
   float arc=sin(17.01*d.y+3.114*d.x-clock*2.475+swell.g*4.533+eddy.b*4.8);
   float wake=cos(12.36*d.y-10.16*d.x+clock*5.623+fast.r*1.39+eddy.g*4.911);
   float jitter=arc*.036+wake*.035+.133*(fast.g-.59);
   float trail=smoothstep(.45,.96,fast.r)*(.036+rim*.206)*smoothstep(.362,.683,swell.g+.136*eddy.a);
   float ripple=1.-smoothstep(.074,.289,length(fwidth(d)));
   if(ice>.001){
    vec3 frost=texture2D(streamCells,cell*1.35).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.452,.676,.788)*(.69+.416*frost.r+.357*frost.g),ice);
   }
   float moving=1.-ice;
   diffuseColor.rgb*=mix(.592+.561*swell.g+.135*eddy.b-.265*rim,1.,ice);
   diffuseColor.rgb+=vec3(.52,.67,.623)*trail*moving;
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 tilt=vec3(jitter+.128*(eddy.g-.5),0.,.049*arc-.076*(fast.r-.31)+.099*(swell.g-.5));
   normal=normalize(normal+mat3(viewMatrix)*tilt*moving*(.495+.647*ripple+.39*air.y));
   roughnessFactor=mix(.226,.729,ice);
  `).replace('#include <opaque_fragment>',`
   float rimGlow=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   float pier=abs(mod(p.x-${arches.x.toFixed(2)}+jitter*3.6+${(arches.width/2).toFixed(3)},${arches.width.toFixed(3)})-${(arches.width/2).toFixed(3)});
   float gold=exp(-1.247*pier*pier)*smoothstep(.119,.832,swell.g+fast.r*.78);
   gold*=1.-smoothstep(25.,31.,abs(p.x-${arches.x.toFixed(2)}));
   vec3 greenReflection=vec3(.031,.087,.037)*(.632+.523*eddy.b+.48*swell.g);
   float dusk=mix(.123,1.,streamWeather.w);
   float fringe=smoothstep(-28.45,-23.13,p.y+jitter*1.7);
   outgoingLight=mix(outgoingLight,greenReflection*dusk,moving*(.257+.491*fringe));
   outgoingLight+=.094*rimGlow*vec3(.313,.619,.718)*streamWeather.w;
   outgoingLight+=vec3(.917,.313,.051)*gold*(1.-streamWeather.w)*.343;
   #include <opaque_fragment>
  `)
 }
 return m
}

function reeds(h,tuft,x,z,seed){
 const stem=new T.Color('#988259'),count=quality?26:15
 for(let j=0;j<count;j++){
  const r=seed*39+j,a=j*2.399,k=random(r)
  const u=sin(a),v=cos(a),height=.315+.642*random(r+76)
  const px=x+.316*k*u,pz=z+.274*k*v
  const h0=.223+.222*random(r+873)
  const tip=new T.Vector3(u*h0,height,v*h0)
  const base=new T.Vector3(px,-.096,pz)
  tuft.blade(base,tip,.023+.026*random(r+411),height*.24,sage[j%5],a)
  if(j%6)continue
  const point=[px+u*.095,height+.11,pz+v*.083]
  beam(h,[px,-.096,pz],point,.011,stem,5)
  cyl(h,.019,.022,.162,point[0],point[1],point[2],j%3?'#82572c':'#67412b',6)
 }
}

function shingle(root){
 const n=quality?374:242
 const g=new T.PlaneGeometry(349,4,n,4)
 const {position,uv}=g.attributes
 for(let i=0;i<=n;i++){
  const x=166+i*349/n
  const curl=.346*sin(x*.912)+.291*sin(x*.148)+.083*sin(x*3.114)
  for(let k=0;k<=4;k++){
   const index=k*(n+1)+i
   const z=-30.586+k*.821+curl
   const y=[-.091,-.011,-.058,-.293,-.741][k]+.028*sin(x*1.956+k*.34)
   position.setXYZ(index,x,y,z)
   uv.setXY(index,x*.548,z*.548)
  }
 }
 g.computeVertexNormals()
 mesh(root,g,finish('scree','#cab497'),0,0,0,false)
}

// Low rails on the near bank interrupt the path at the real playable edge.
// The light shafts, shadow of each arch and reflections stay visible above.
function bank(root,j){
 const bed=group(root),sprays=new Leaves()
 const start=arches.x+(j-4)*arches.width
 const width=arches.width
 const oak=finish('driftwood','#896c49'),iron=finish('oxide','#484339')
 const n=quality?18:13
 for(let i=0;i<n;i++){
  const seed=(j+15)*181+i
  const x=start+width*i/n+.119*random(seed),z=-29.136+.836*sin(x*.839)
  const r=.169+.453*random(seed+41)
  tideStone(bed,x,-.152,z,r,r*(.691+random(seed)*.611),.266+r*.786,seed,'scree',i%6?0:1)
  if(i%4===2)reeds(bed,sprays,x,z-.311,seed)
  if(i%3===1){
   const u=x+.376*cos(seed),v=-27.746+.503*sin(seed)+.334*cos(.54*x)
   tideStone(bed,u,-.344,v,.87*r,.569*r,r*.939,seed+481,'kelp',1)
  }
  const dx=x-start
  if(dx<.497||dx>width-.497)continue
  if(i%2===0){
   const u=x+.219*cos(seed),v=-31.526+.226*sin(seed*7.7)
   tideStone(bed,u,-.106,v,r*.853,.414*r,r*1.186,seed+71,'kelp',0)
   sprays.bush(u,-.058,v,.446,.344+.426*random(seed),quality?14:9,seed+13,sage)
  }
 }
 for(let i=1;i<3;i++){
  const x=start+i*width/3,z=-31.928
  box(bed,.154,.779,.161,x,.356,z,oak)
  box(bed,.167,.035,.182,x,.702,z,iron)
  box(bed,.169,.052,.182,x,.761,z,oak)
  for(const y of [.293,.621])cyl(bed,.018,.021,.194,x,y,z,iron,6).rotation.x=Math.PI/2
 }
 // Leave an opening around each spotlight to keep the lens clear.
 for(const y of [.293,.621])box(bed,width-1.436,.078,.082,start+width/2,y,-31.922,oak)
 for(const t of [-1,1]){
  const x=start+width/2+t*(width/2-.769)
  box(bed,.173,.791,.174,x,.356,-31.928,oak)
  box(bed,.194,.054,.19,x,.741,-31.928,iron)
  cyl(bed,.016,.018,.194,x,.623,-31.928,iron,6).rotation.x=Math.PI/2
 }
 sprays.finish(bed,false)
 batch(bed)
}

export function valleyStream(root){
 const bed=group(root),surface=flow()
 shingle(bed)
 const g=new T.PlaneGeometry(349,17).rotateX(-Math.PI/2)
 mesh(bed,g,surface,340.5,-.213,-21.27,false)
 for(let i=0;i<arches.bays;i++)bank(root,i)
}
