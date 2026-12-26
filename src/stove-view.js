import {T,cam,scene,group,mesh,box,cyl,beam,ell,batch,mat,flat,finish,blob,V,PI,sin,cos,min,max,ease,quality,random} from './engine.js'
import {servings,lemon,basilLeaf,lathe,rim} from './meals.js'
import {pourer} from './saucepan.js'
import {vapour} from './vapour.js'
import {Stove} from './stove.js'
import {smooth} from './boarding.js'
import {sound} from './audio.js'

const vec=V(),point=V()
const ink='#263238',copper='#d69461'


function oil(p){
 const geo=new T.CircleGeometry(.128,64).rotateX(-PI/2)
 const u={value:0},heat={value:0}
 const m=new T.MeshStandardMaterial({color:'#785021',metalness:.49,roughness:.21})
 if(quality){
  m.onBeforeCompile=s=>{
   s.uniforms.cookingTime=u;s.uniforms.heat=heat
   s.vertexShader='varying vec2 oilUV;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    oilUV=position.xz;
   `)
   s.fragmentShader='varying vec2 oilUV; uniform float heat,cookingTime;\n'+s.fragmentShader
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    float t=cookingTime;
    vec2 z=oilUV*330.;
    vec2 slope=sin(z.yx+sin(z*1.51+t*3.14)+t*4.2);
    normal=normalize(normal+vec3(slope*.135*heat,0.));
   `)
  }
 }
 const surface=mesh(p,geo,m,0,.013,0,false)
 const count=quality?66:24
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,7,5),mat('#eeb84a',.15,.34),count)
 const pose=new T.Matrix4()
 drops.instanceMatrix.setUsage(T.DynamicDrawUsage);drops.frustumCulled=false
 p.add(drops)
 return (t,h)=>{
  heat.value=h;u.value=t
  surface.position.y=.012+.002*h
  for(let j=0;j<count;j++){
   const phase=(t*(1.4+random(j)*2.61)+random(j+4))%1
   const size=(.001+.003*random(j+16))*sin(PI*phase)*h
   const r=.106+.021*random(j+17),a=j*2.4+.034*sin(t+4*j)
   pose.makeScale(size,size*.85,size).setPosition(r*cos(a),.013+.006*h*phase,r*sin(a))
   drops.setMatrixAt(j,pose)
  }
  drops.instanceMatrix.needsUpdate=true
 }
}

function hob(){
 const q=group(scene),pan=group(q),iron=finish('enamel',ink),edge=finish('bronze',copper),rivets=finish('polished','#b5b7ae')
 const kitchen=group(q)
 const grain=finish('walnut','#dcab77'),white=mat('#ffedcc',.29)
 lathe(pan,[[0,.001],[.115,.001],[.128,.003],[.135,.01],[.149,.049],[.15,.056],[.145,.056],[.13,.017],[.124,.011],[.093,.009],[0,.009]],iron)
 rim(pan,.148,.0027,.056,edge)
 rim(pan,.138,.0015,.025,edge)
 const handle=group(pan)
 handle.rotation.y=-.54
 box(handle,.035,.016,.092,0,.038,.181,rivets,.005).rotation.x=-.24
 box(handle,.043,.033,.22,0,.068,.302,grain,.013).rotation.x=-.164
 box(handle,.041,.033,.016,0,.054,.218,edge,.006).rotation.x=-.164
 for(const x of [-.018,.018])ell(handle,.006,.006,.006,x,.036,.137,rivets,12)
 for(let i=0;i<2;i++)ell(handle,.005,.003,.005,0,.08+i*.014,.273+i*.091,rivets)
 batch(pan,true)
 const flame=group(q,0,-.015,0)
 for(let j=0;j<32;j++){
  const a=j*PI/16
  const tip=ell(flame,.006,.016,.008,.104*cos(a),0,.104*sin(a),flat('#398cc3',1.65),7)
  tip.rotation.z=-.31*cos(a)
 }
 batch(flame)
 const glow=rim(q,.106,.0031,-.019,flat('#f55217',1.52))
 const lid=group(q)
 lathe(lid,[[.151,.001],[.148,.008],[.098,.028],[.061,.036],[.018,.04],[0,.04]],mat('#919e99',.32,.52))
 rim(lid,.149,.003,.004,edge)
 cyl(lid,.023,.011,.025,0,.05,0,iron,24)
 ell(lid,.029,.008,.029,0,.064,0,grain,22)
 batch(lid)
 const board=group(kitchen,-.43,-.1,.037)
 box(board,.313,.022,.243,0,0,0,grain,.01)
 for(let j=0;j<4;j++)box(board,.015,.001,.231,-.12+.033*j,.011,0,finish('walnut','#be926b'))
 const fruit=group(board)
 ell(fruit,.039,.038,.056,-.095,.051,-.045,mat('#efb834',.33),16).rotation.y=.75
 lemon(fruit,-.066,.017,.027)
 lemon(fruit,-.099,.02,.052,-.12)
 for(let j=0;j<10;j++)basilLeaf(board,.064,.015,.053,j*2.4,.05+.036*random(j),.18+.36*random(41+j))
 const bowl=group(board,.054,.012,-.05)
 lathe(bowl,[[0,0],[.041,0],[.057,.039],[.052,.039],[.037,.006],[0,.006]],white,28)
 for(let j=0;j<24;j++)box(bowl,.013,.011,.009,.008*Math.sqrt(j)*sin(j*2.4),.031+.009*random(j),.008*Math.sqrt(j)*cos(j*2.4),j%3?'#d74c24':'#428338',.003)
 batch(bowl)
 blob(board,0,-.008,0,.432,.312,.61)
 const turner=group(q)
 // A broad olive-wood spatula with a bevelled blade.
 const tip=ell(turner,.044,.005,.064,0,0,.003,grain,26)
 tip.rotation.x=-.095
 box(turner,.021,.013,.283,0,.029,.176,grain,.006).rotation.x=-.165
 box(turner,.024,.016,.113,0,.047,.269,grain,.007).rotation.x=-.165
 batch(turner)
 const steam=vapour(pan),sizzle=oil(pan)
 return {q,pan,handle,board,flame,glow,lid,turner,steam,sizzle,pour:pourer(q),meals:{}}
}

// Pin the closed palm to the axis of each handle. The utensil moves first,
// then the forearm follows the contact point, including during the flip.
const parentRotation=new T.Quaternion(),palmRotation=new T.Quaternion()
function restGrip(twist,lean,side){
 const finger=V(cos(twist),-lean,-sin(twist)).normalize()
 const normal=V(side*.69,-1,-.11)
 const thumb=V().crossVectors(finger,normal).normalize()
 normal.crossVectors(thumb,finger).normalize()
 return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(finger,normal,thumb))
}
const leftGrip=restGrip(1.427,.104,1),rightGrip=restGrip(1.209,.127,-1)
const spatulaGrip=restGrip(1.806,-.285,.29)
const knobGrip=restGrip(1.966,.242,-1)
function gripTool(o,side,tool,h,z,grip){
 const b=o.bones,k=side>0?'L':'R',fore=b[k+'Forearm'],palm=b[k+'Hand']
 const spatula=grip===spatulaGrip
 tool.getWorldQuaternion(palmRotation).multiply(grip)
 tool.localToWorld(point.set(0,h,z))
 point.sub(vec.set(.076,spatula?.034:.043,side*.004).applyQuaternion(palmRotation))
 o.reach(b[k+'UpperArm'],fore,palm,side,point,1,0,.092,.501)
 // Roll the forearm around its long axis before solving wrist flexion.
 const twist=fore.getWorldQuaternion(parentRotation).invert().multiply(palmRotation)
 fore.rotateX(2*Math.atan2(twist.x,twist.w))
 palm.quaternion.copy(fore.getWorldQuaternion(parentRotation).invert()).multiply(palmRotation)
 for(let i=1;i<=4;i++){
  const finger=k+'Finger'+i
  b[finger].rotation.set(0,0,.848+i*.038)
  b[finger+'1'].rotation.set(0,0,1.217)
  b[finger+'2'].rotation.set(0,0,.704)
 }
 b[k+'Finger0'].rotation.set(1.006*side,.28*side,.501,'ZYX')
 b[k+'Finger01'].rotation.set(0,.04*side,.65)
 b[k+'Finger02'].rotation.set(0,.19*side,.64)
}
function hands(o,kit,row,stir,lidLift){
 const {q,handle,turner,lid}=kit
 const {root,bones:b}=o
 root.position.copy(q.localToWorld(vec.set(-.016,.025-q.position.y,.497)))
 root.rotation.y=row[3]*PI/2+PI
 root.visible=!!b
 if(!b)return
 o.tilt(b.Spine1,.223,0,.022*stir)
 o.tilt(b.Head,.34,.07*stir,0)
 gripTool(o,1,handle,.07,.262,leftGrip)
 if(lidLift)gripTool(o,-1,lid,.062,0,knobGrip)
 else if(kit.pour.pot.visible)gripTool(o,-1,kit.pour.pot,.033,.184,rightGrip)
 else gripTool(o,-1,turner,.044,.258,spatulaGrip)
}

export function cooking(w,row,recipe,herb){
 const kit=w.stove??=hob()
 const {q,pan,board,lid,flame,glow,turner,meals,sizzle,steam}=kit
 const s=new Stove(recipe,herb),id=recipe.id,compact=row[0]==='pantry'
 const meal=meals[id]??=servings(pan,id,true)
 for(const o of Object.values(meals))o.q.visible=o===meal
 const {veg,sauce,egg,green}=meal
 q.visible=true
 const theta=row[3]*PI/2,u=compact?.485:.41,v=compact?.053:.146
 q.rotation.y=theta
 q.position.set(row[1]+u*cos(theta)+v*sin(theta),compact?1.006:1.017,row[2]+v*cos(theta)-u*sin(theta))
 board.position.set(compact?-.484:-.426,(compact?.888:.977)-q.position.y,compact?.044:-.024)
 board.rotation.y=-.09
 flame.visible=compact;glow.visible=!compact
 s.arms=true
 let age=0,heat=.08,fx=0,spoon=0,last,angle=0,previous=-1,elapsed=0
 s.view=(world,dt)=>{
  age+=dt;fx-=dt
  const t=s.time,i=s.index,turn=s.phase==='turn',done=s.phase==='done'
  if(previous!==i){previous=i;elapsed=0}
  elapsed+=dt
  const progress=turn?smooth(t,0,1.41):done?1:0
  const rising=s.phase==='heat'
  const toss=turn?sin(progress*PI):0
  const action=turn?t:done?1.41:0
  const reach=smooth(elapsed,0,.38)
  const serving=done?smooth(t,0,.749):0
  const liftLid=id===13&&i===2
  const power=done?0:rising?.6+.4*s.heat:.35
  heat=ease(heat,power,4.3,dt)
  if(fx<=0&&heat>.16){sound('sear');fx=.329+.073*sin(age)}
  if(last!==s.phase){
   if(turn||done)sound('plate')
   last=s.phase
  }
  flame.scale.y=.578+heat*.72+.24*sin(age*22)
  flame.scale.x=flame.scale.z=1.034+.108*heat
  glow.visible=!compact&&!done
  sizzle(age,heat)
  steam.age.value=age
  steam.power.value=liftLid&&progress<.05?0:heat*.86+.23+(liftLid?toss*.9:0)
  const pouring=done?null:id===11&&i===1||id===13&&i===0?'tomato':id===11&&i===2?'egg':id===12&&i===2?'lemon':null
  kit.pour.update(pouring,action,reach,herb,rising?s.heat:0)
  const shake=(pouring?.24:id===11?.86:.07)*toss*sin(t*9.74)
  pan.position.set(0,.009*toss,.021*shake)
  pan.rotation.set(-.109*shake,.022*sin(age*2),.023*shake)
  meal.q.position.set(0,.014+.009*toss,.008*shake)
  veg.rotation.y=shake*.55
  veg.position.y=.019*max(0,shake)
  const amount=(stage,from,to)=>i===stage?smooth(action,from,to):i>stage?1:0
  const tomato=amount(id===11?1:0,.473,1.057)
  sauce.visible=id!==12&&tomato>0
  sauce.position.y=-.01*(1-tomato)
  sauce.scale.y=tomato
  const lower=amount(id===12?0:1,.169,.995),flip=amount(1,.473,.912)
  const lifting=id===12&&i===1?smooth(action,.217,.545)*(1-smooth(action,.677,.97)):0
  const rest=id===12?.021:0
  const slide=(1-lower)*(.17-.124*reach)
  if(id===11){
   const spread=amount(2,.449,1.017)
   egg.visible=spread>0
   egg.scale.y=spread
   egg.position.y=-.007*(1-spread)
   egg.rotation.y=shake*.09
  }else{
   egg.visible=id===12||i>=1
   egg.position.set(slide,rest+.097*(1-lower)+.061*lifting,.082*(1-lower)-.012*lifting)
   egg.rotation.set(id===12?PI*(1-flip):0,.016*(1-lower),.083*(1-lower))
  }
  const garnish=id===13?amount(1,.961,1.346):id===11?amount(2,.944,1.192):amount(2,.463,.768)
  green.visible=garnish>0
  green.position.set(.025*(1-garnish),.087*(1-garnish),.009*(1-garnish))
  if(id===12&&garnish>0&&garnish<1){
   green.position.copy(kit.pour.mouth).multiplyScalar(1-garnish)
   green.position.y+=.032*sin(garnish*PI)-.029*(1-garnish)
   green.rotation.z=-.957*(1-garnish)
  }else green.rotation.z=0
  for(const child of green.children)if(child.isMesh)child.visible=herb
  const lift=smooth(action,.212,.987)
  lid.visible=liftLid&&progress<.966&&!done
  lid.position.set(.283*(1-reach)+.326*lift,.058+.126*(1-reach)+.173*lift,.139*(1-reach)+.116*lift)
  lid.rotation.x=-.367*lift
  spoon=ease(spoon,rising||turn?1:0,5,dt)
  angle+=dt*(1.84+spoon*4.74)
  turner.visible=!pouring&&!liftLid&&!done
  const away=smooth(action,1,1.395)
  if(id===11){
   turner.position.set(.061*cos(angle)*spoon+.068*(1-spoon)+.24*away,.055-.019*spoon+.093*away,.048*sin(angle)*spoon+.032-.033*away)
   turner.rotation.set(-.356-.11*cos(angle),.286-.112*spoon*cos(angle),-.129*sin(angle),'YXZ')
  }else{
   const shift=i===1&&id===12?.066*(1-smooth(action,0,.31)):0
   turner.position.set(slide+.02+shift+.245*away,.018+rest+.091*(1-lower)+.056*lifting+.097*away,.017+.082*(1-lower)-.021*away)
   turner.rotation.set(-.241+.08*lifting,.413+.172*lifting,-.279*lifting,'YXZ')
  }
  hands(w.player,kit,row,shake,liftLid)
  if(done)w.player.root.visible=false
  // Frame the actual burner in the furniture's frame even after an editor
  // rotation. No camera path crosses the cabinets or the player's head.
  const back=max(0,.78/cam.aspect-1)
  cam.position.copy(q.localToWorld(vec.set(-.078-.013*cos(age*.72),.431+.154*back+.037*serving,.374+.108*back-.127*serving)))
  cam.lookAt(q.localToWorld(vec.set(-.019,.029-.017*serving,.053)))
 }
 s.end=()=>{q.visible=false}
 return s
}
