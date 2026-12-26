import {T,group,box,cyl,beam,mesh,flat,finish,tex,floor,quality,PI,batch,label,canvasMat,poster} from './engine.js'
import {goal} from './drill.js'
import {breakAt} from './sun-crew.js'
import {exposedSurface} from './weather-surfaces.js'
import {turfBlades} from './pitch.js'

export const centre={x:-120,z:-58}
export const spot={x:centre.x,z:centre.z+52.5-goal.line}
const enamel='#eedfca',navy='#143043',gold='#ecbd65',sea='#047b80'

// Paint the 12 cm lines in metres at the same depth as the blades. This keeps
// the arcs round from ground level without a large transparent decal or z-fighting.
function grass(){
 const mat=tex('turf',27,40,false,0xd0dfbe).clone()
 if(quality){
  mat.roughness=.88
  mat.bumpMap=mat.map;mat.bumpScale=.009
 }
 exposedSurface(mat,'lawn',quality)
 const compile=mat.onBeforeCompile
 mat.customProgramCacheKey=()=>'training-grass'
 mat.onBeforeCompile=shader=>{
  compile(shader)
  // Measure the footprint *before* folding a signed distance to a white
  // line. Adjacent fragments can be equally far from opposite sides of an
  // arc. Using fwidth(abs(distance)) there gives gaps at grazing angles.
  shader.fragmentShader=`
   float marking(float distanceMetres, float footprint){
    float w=max(.001,footprint);
    float coverage=1.-smoothstep(max(0.,.06-w*.59),.06+w*.75,abs(distanceMetres));
    return coverage*clamp(.157/w,.235,1.);
   }
  `+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 pitch=worldPoint.xz-vec2(${centre.x.toFixed(1)},${centre.z.toFixed(1)});
   vec2 p=abs(pitch);
   vec2 edge=p-vec2(33.94,52.44);
   float stripe=smoothstep(-.04,.04,sin(pitch.y*.5983986));
   float grain=texture2D(map,pitch.yx*.057).g;
   float wear=exp(-abs(p.y-51.)*.48-p.x*.168)+.78*exp(-length(p-vec2(0.,41.5))*1.08);
   float blades=texture2D(map,mat2(.68,.57,-.57,.68)*pitch).g;
   diffuseColor.rgb*=(.85+.235*stripe)*(.82+.55*grain+.39*(blades-.2));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.204,.131,.057),wear*clamp(.8-grain,0.,.59));
   float border=max(edge.x,edge.y);
   float box1=max(p.x-20.16,36.-p.y);
   float box2=max(p.x-9.16,47.-p.y);
   float centreD=length(p),penaltyD=length(p-vec2(0.,41.5));
   float cornerD=length(edge);
   float whitePaint=max(marking(box1,fwidth(box1)),marking(box2,fwidth(box2)));
   whitePaint=max(whitePaint,marking(p.y,fwidth(pitch.y)));
   whitePaint=max(whitePaint,marking(centreD-9.15,fwidth(centreD)));
   whitePaint=max(whitePaint,marking(cornerD-1.,fwidth(cornerD)));
   float arcPaint=marking(penaltyD-9.15,fwidth(penaltyD))*step(p.y,36.);
   float spots=1.-smoothstep(.082,.135,min(centreD,penaltyD));
   whitePaint=max(whitePaint,max(arcPaint,spots));
   float line=max(marking(border,fwidth(border)),whitePaint*step(border,0.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.917,.81)*(.79+.35*grain+.47*blades),line);
  `)
 }
 return mat
}

function ropeTexture(){
 const m=canvasMat(64,64,q=>{
  q.strokeStyle='#f2f3dbed';q.lineWidth=3.2
  q.strokeRect(0,0,64,64)
  q.fillStyle='#edebde';q.fillRect(0,0,3,3)
 },true,true)
 m.map.wrapS=m.map.wrapT=T.RepeatWrapping
 return m
}
function goalFrame(world,p,s,net){
 const line=52.5*s,bar=goal.bar,post=goal.half+.06
 const q=group(p,0,0,line)
 const side=s*goal.depth
 const grid=(w,h,x,y,z,rotationY=0,back=false)=>{
  const geom=new T.PlaneGeometry(w,h,back&&s===1?38:1,back&&s===1?14:1)
  const uv=geom.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.round(w/.127),uv.getY(i)*Math.round(h/.127))
  const sheet=mesh(q,geom,net,x,y,z,false)
  sheet.rotation.y=rotationY
  return sheet
 }
 const coat=finish('enamel','#fcfcf5')
 for(const a of [-1,1]){
  const x=a*post
  cyl(q,.06,.06,bar+.06,x,bar/2+.03,0,coat,16)
  beam(q,[x,bar+.06,0],[x,bar,side],.024,coat)
  beam(q,[x,.03,side],[x,bar,side],.026,coat)
  beam(q,[x,.03,0],[x,.03,side],.026,coat)
  grid(goal.depth,bar,x,bar/2,side/2,PI/2)
  world.wall(centre.x+x,centre.z+line+side/2,.12,goal.depth+.12)
 }
 beam(q,[-post,bar+.06,0],[post,bar+.06,0],.06,coat,16)
 beam(q,[-post,.034,side],[post,.034,side],.026,coat)
 beam(q,[-post,bar,side],[post,bar,side],.022,coat)
 grid(post*2,goal.depth,0,bar,side/2).rotation.x=PI/2
 const rear=grid(post*2,bar,0,bar/2,side,0,true)
 world.wall(centre.x,centre.z+line+side,post*2,.08)
 batch(q)
 if(s<0)return
 const a=rear.geometry.attributes.position
 a.setUsage(T.DynamicDrawUsage)
 rear.geometry.computeBoundingSphere()
 rear.geometry.boundingSphere.radius+=.75
 let live=false
 return impact=>{
  if(!impact&&!live)return
  const t=impact?.age||0
  const reach=impact?.y||0,offset=impact?.z||0
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i)+bar/2
   const distance=Math.hypot(x+offset,y-reach)
   const wave=Math.max(0,t-distance/28)
   const pinned=Math.min(1,(post-Math.abs(x))*3,y*4,(bar-y)*4)
   const bend=.73*Math.sin(wave*20)*Math.exp(-wave*6-distance*.85)
   a.setZ(i,bend*pinned)
  }
  a.needsUpdate=true
  live=!!impact
 }
}

// A ball-stop screen stands clear of the goal frame and the goalkeeper.
// Its lower rail coincides with the solid perimeter fence.
function screen(p,s){
 const z=s*(52.5+goal.backstop)
 const mesh=canvasMat(64,64,q=>{
  q.strokeStyle='#30454f8f';q.lineWidth=3
  q.strokeRect(0,0,64,64)
 },true,true)
 mesh.map.wrapS=mesh.map.wrapT=T.RepeatWrapping
 mesh.map.repeat.set(112,21)
 poster(p,24,4.35,0,3.425,z,mesh)
 for(let i=-2;i<=2;i++){
  const x=i*6
  cyl(p,.045,.076,5.7,x,2.85,z,navy,8)
  box(p,.169,.23,.169,x,5.58,z,gold)
 }
 box(p,24,.05,.05,0,5.55,z,navy)
 for(const j of [-1,1]){
  box(p,11.98,.88,.085,6*j,.818,z-.08*s,j<0?sea:navy)
  label(p,j<0?'B E B E K   S P O R   K U L Ü B Ü':'F U T B O L    A K A D E M İ S İ',
    7.8,.627,6*j,.819,z-.127*s,j<0?sea:navy,enamel,s===1?PI:0)
 }
}

function terrace(world,p){
 const q=group(p,-42,0,0)
 const concrete=finish('concrete','#b6b8b2')
 for(let j=0;j<5;j++){
  const x=2.3-j*.915,y=.31+j*.38
  box(q,.93,y,37,x,y*.5,0,concrete)
  box(q,.038,.065,37,x+.47,y-.033,0,enamel)
  for(let i=-28;i<=28;i++){
   if(i%14===0||i%14===1)continue
   const z=i*.65,m=Math.abs(i)<14?(j%2?enamel:sea):navy
   box(q,.437,.11,.47,x,y+.16,z,m)
   box(q,.081,.485,.47,x-.196,y+.38,z,m).rotation.z=.107
   box(q,.226,.15,.276,x,y+.07,z,navy)
  }
 }
 for(let i=-3;i<=3;i++){
  const z=i*6
  box(q,.21,5.6,.22,-2.3,2.8,z,navy)
  beam(q,[-2.3,3.8,z],[1.52,5.73,z],.071,sea)
  beam(q,[-2.3,5.43,z],[3.51,5.86,z],.095,navy)
 }
 box(q,6.45,.18,38,.43,5.76,0,enamel).rotation.z=.074
 box(q,.22,.68,38,3.57,5.97,0,navy)
 box(q,.059,.07,38,3.71,5.62,0,gold)
 label(q,'B E B E K    S P O R    K U L Ü B Ü',11,.59,3.7,5.98,0,navy,enamel,PI/2)
 world.wall(centre.x-42,centre.z,5.6,37.1)
 batch(q)
}

// This is outside the touchline. Leave both the running lane and
// the path around the back of the shelter open.
function drinksBox(world,q){
 const red=finish('painted','#b84a24'),trim=finish('painted','#e8ddc6')
 const h=group(q,-1.176,0,0)
 box(h,.364,.456,.563,0,.586,0,red,.029)
 for(const end of [-1,1]){
  for(const leg of [-1,1]){
   beam(h,[leg*.174,.019,end*.264],[-leg*.154,.386,end*.264],.016,navy)
   cyl(h,.027,.029,.028,leg*.174,.018,end*.264,navy,8)
   cyl(h,.019,.019,.028,leg*.103,.714,end*.283,trim,9).rotation.x=PI/2
  }
  box(h,.24,.048,.033,0,.694,end*.299,trim,.007)
 }
 box(h,.379,.022,.593,0,.355,0,navy,.009)
 box(h,.378,.021,.589,0,.795,0,navy,.007)
 box(h,.405,.064,.61,0,.837,0,trim,.017)
 box(h,.363,.01,.54,0,.871,0,trim,.004)
 label(h,'BEBEK  •  SPOR',.386,.104,-.184,.6,0,enamel,navy,-PI/2)
 box(h,.037,.057,.068,-.187,.409,.197,trim,.009)
 for(const s of [-1,1]){
  const r=group(q,-.04,.531,s*2.496)
  for(let i=0;i<3;i++){
   box(r,.467,.059,.321,0,.04+i*.054,0,i===1?sea:trim,.023)
   box(r,.472,.061,.024,0,.04+i*.054,.108,i===1?trim:gold,.009)
  }
  cyl(q,.054,.062,.249,-.127,.655,s*2.144,trim,13)
  cyl(q,.054,.054,.034,-.127,.792,s*2.144,sea,13)
  cyl(q,.016,.022,.03,-.127,.823,s*2.144,navy,12)
 }
 box(q,.035,.27,3.06,-1.075,2.089,0,navy)
 label(q,'T A K I M    M O L A S I',2.48,.207,-1.098,2.09,0,navy,enamel,-PI/2)
 world.wall(breakAt.x+.564,breakAt.z,.409,.617)
 world.hotSpot(breakAt.x,breakAt.z,'teamBreak','Yedek kulübesi · Takım molası',1.46)
}

function dugout(world,p,z){
 const q=group(p,36.4,0,z)
 for(let i=-4;i<=4;i++){
  const u=i*.635
  box(q,.52,.16,.51,0,.45,u,navy)
  box(q,.18,.72,.52,.216,.76,u,sea).rotation.z=-.152
  box(q,.44,.35,.127,0,.19,u,'#657382')
 }
 for(const u of [-3,0,3]){
  box(q,.08,1.73,.075,.68,.87,u,navy)
  beam(q,[.68,1.71,u],[.29,2.16,u],.055,navy)
  beam(q,[.29,2.16,u],[-.99,2.21,u],.055,navy)
 }
 // Solid end panels meet the back and roof inside the same footprint.
 for(const side of [-1,1]){
  box(q,1.404,2.164,.056,0,1.086,side*2.981,navy)
  box(q,.047,2.128,.066,-.704,1.068,side*2.981,sea)
  for(let i=0;i<4;i++){
   const x=-.518+.32*i
   box(q,.12,1.269,.012,x,.904,side*3.013,sea).rotation.z=-.129
  }
  box(q,1.33,.029,.073,0,1.728,side*2.981,gold)
 }
 box(q,.1,1.698,6,.674,.849,0,navy)
 box(q,.047,.48,5.959,.344,1.925,0,navy)
 // Upholstered panels follow the individual seat pitch.
 const backing=finish('painted','#0d4157')
 for(let j=-4;j<=4;j++)box(q,.086,.47,.618,.544,1.423,j*.635,backing,.024)
 box(q,.046,.033,5.985,.478,1.671,0,gold)
 box(q,.623,.08,6,.48,1.933,0,sea).rotation.z=-.865
 box(q,1.37,.08,6.12,-.367,2.19,0,sea)
 box(q,.06,.13,6.16,-1.04,2.19,0,gold)
 if(centre.z+z===breakAt.z)drinksBox(world,q)
 world.wall(centre.x+36.4,centre.z+z,1.48,6.05)
 batch(q)
}

export function trainingGround(world,root){
 const p=group(root,centre.x,0,centre.z)
 floor(p,76,114,0,.002,0,grass())
 const net=ropeTexture(),lamps=group(p),turf=turfBlades(p,.002)
 let flex
 for(const s of [-1,1]){
  screen(p,s)
  const wave=goalFrame(world,p,s,net)
  if(s===1)flex=wave
  dugout(world,p,12*s)
  for(const a of [-1,1]){
   const x=s*34,z=a*52.5
   cyl(p,.019,.026,1.59,x,.795,z,enamel,8)
   world.wall(centre.x+x,centre.z+z,.072,.072,false)
   for(let k=0;k<4;k++){
    const flag=box(p,.128,.303,.012,x+s*(k+.5)*.116,1.432,z+.044*Math.sin(k*1.39),k<2?gold:sea)
    flag.rotation.y=-s*.43*Math.cos(k*1.39)
   }
   const u=s*37.5,v=a*41
   cyl(p,.126,.285,16.1,u,8.028,v,navy,9)
   world.wall(centre.x+u,centre.z+v,.48,.48)
   box(p,.23,1.76,3.54,u,15.9,v,navy)
   for(let j=-2;j<=2;j++)box(p,.059,1.46,.508,u-.121*s,15.9,v+.68*j,'#849297')
   for(let j=-2;j<=2;j++)for(const row of [-1,1]){
    const fixture=box(lamps,.114,.59,.544,u-.165*s,15.89+row*.382,v+.68*j,flat('#e2efff',2.46))
    fixture.rotation.z=s*.34
   }
  }
 }
 terrace(world,p)
 batch(p);batch(lamps)
 // Keep the fixture housings during the day, energise their lenses at dusk.
 return {flex,lights:lit=>{lamps.visible=lit},track({x,z}){
  if(!turf)return
  turf.visible=Math.abs(x-centre.x)<34&&Math.abs(z-centre.z)<52.5
  turf.userData.center.set(x-centre.x,z-centre.z)
 }}
}
