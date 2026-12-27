import {CatmullRomCurve3,Vector3} from 'three'

const {PI,sin,cos,abs,max,min,asin,atan2}=Math
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}

// Normalised scalp coordinates for all the combs. Keep the first rows
// aligned with the painted roots. A second chart spans the pole so tufts
// can pass over the crown without converging at a single vertex.
export function combs(cap,seed,shape){
 const {pos,line,lower,side,volume}=cap
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const range=(a,b)=>mix(a,b,rand())
 function sample(az,row,raise=0){
  const x=(az*80/PI+400)%160,i=x|0,u=x-i
  const y=min(36.999,max(0,row)),j=y|0,v=y-j
  const a=3*(j*160+i),b=3*(j*160+(i+1)%160)
  const p=new Vector3()
  for(let k=0;k<3;k++)p.setComponent(k,mix(mix(pos[a+k],pos[b+k],u),mix(pos[a+k+480],pos[b+k+480],u),v))
  if(raise){
   p.y-=line
   p.setLength(p.length()+raise*.001)
   p.y+=line
  }
  return p
 }
 function skin(u,v,h=0,minimum=0){
  const x=sin(u)*side,y=cos(u)*sin(v),z=cos(u)*cos(v)
  const az=atan2(x,z),lat=asin(min(1,y))
  const id=(az*80/PI+400)%160,i=id|0
  const low=mix(lower[i],lower[(i+1)%160],id-i)
  const row=38*(lat-low)/(PI/2-low)
  return sample(az,max(minimum,row),h*volume)
 }
 function ring(angle,row,up=0,dz=0){
  const p=sample(angle*side,row)
  p.y+=up*.001*volume;p.z+=dz*.001*volume
  return p
 }
 function add(knots,width,light,options={}){
  const curve=new CatmullRomCurve3(knots)
  const steps=options.steps||11
  const path=curve.getPoints(steps)
  // Soften the elbows between the scalp and a swept-up crest. Preserve
  // both anchors and the deliberate corners of tightly braided rows.
  if(!options.curl){
   const prev=new Vector3(),next=new Vector3()
   for(let j=0;j<(steps>9?3:1);j++){
    prev.copy(path[0])
    for(let i=1;i<steps;i++){
     next.copy(path[i])
     path[i].multiplyScalar(.61).addScaledVector(prev,.195).addScaledVector(path[i+1],.195)
     prev.copy(next)
    }
   }
  }
  const length=path.reduce((s,p,i)=>s+(i?p.distanceTo(path[i-1]):0),0)
  if(length<.006)return
  cap.guides.push({path,r:width*.001,light,twist:range(-.46,.46),phase:rand()*2*PI,...options})
 }
 return {cut:cap.cut,side,line,volume,rand,range,sample,ring,skin,add,...shape}
}

// Form two fans on either side of a moving part. The first turns root
// below the outline and lift vertically, then bend across the forehead.
// Moving sideways below the hairline would leave horizontal ledges.
function partingWave(c){
 const {cut,ring,skin,rand,range,parting,add}=c
 const middle=cut==='curtain',neat=cut==='side'
 for(const sign of [-1,1]){
  const long=middle||sign<0
  const count=middle?42:long?48:31
  const span=long?middle?.76:.76+parting:.88-parting
  const roots=middle?16:long?18:11
  const roll=range(1,6)
  for(let i=0;i<count;i++){
   const f=(i+rand())/count
   const s=(i-roots)/max(1,count-roots)
   const turn=sin(17*f+roll)
   const wave=cos(31*f+roll)
   const shift=range(-.051,.051)
   const root=middle?.018:parting*(.97-.34*f)+.017*sin(9*f)
   const x=t=>root+sign*span*t+shift*.34
   const height=(long?1:.58)*(middle?1.86:neat?.61:1.18)
   const lift=(range(4.65,11)+1.8*wave+1.62*turn)*(1-.37*f)*height
   const drift=(middle?-.25:neat?.41:.092)+turn*.087+shift
   const light=range(.64,1.31)*(1-.08*wave)
   const radius=range(2.36,5.05)
   if(i<roots){
    const a=(i+rand()*.72)/roots
    const start=middle?.16:parting*1.28
    const edge=start+(sign*span*.41+.035*wave)*(1-a)**1.33
    const y=3.72+12.1*a
    const y2=9.77+11.49*a
    const h=lift*(.32+.76*a)
    const tilt=shift*.78
    const flick=middle?range(-8.3,2.8):neat?2.78:range(-1.16,3.83)
    const fall=middle?26*(1-a):0
    const over=.64+range(-.061,.124)
    const width=long?1:.81
    add([
     ring(edge+tilt,y,-2.06,-1.96),
     ring(mix(edge,x(.19),.32)+tilt,y+3.5,h*.57,1.66+wave*.79),
     ring(mix(edge,x(.37),.73),y2,h+2.27,4.26+turn*1.61),
     ring(x(.71),y2+turn*1.04,h*1.13+flick,5.52+.43*h),
     ring(sign*over,y2+wave*1.23+3.7*a,4.1+flick-fall*.49,6.74+turn*1.48),
     ring(sign*(over+.18+shift),y2+2+7.4*a,3.86-fall,1.68+turn*1.59),
     skin(sign*(.78+.067*wave),.88+.57*a+drift,-2.5,10)
    ],radius*width,light,{flat:.46,steps:15,tip:middle?.804:.877})
   }else{
    const v=.92+.98*s
    const u=sign*range(.78,.946)
    add([
     skin(x(.0),v+.08,-2.61,9),
     skin(x(.14),v+.01+shift,lift*.51,10),
     skin(x(.48),v-.05+shift,lift,12),
     skin(x(.8),v+.25*drift+shift,lift*.78,10),
     skin(mix(x(.86),u,.48),v+.6*drift,range(.74,3.72),11),
     skin(u,v+.14+drift,-2.96,12)
    ],radius*1.13,light,{flat:.49,steps:11})
   }
  }
 }
}

export function straightHair(c){
 const {cut,skin,ring,rand,range,add,line}=c
 const brush=['quiff','slick','undercut'].includes(cut)
 const part=['part','side','curtain'].includes(cut)
 const sweep=['sweep','taper','fringe','mullet'].includes(cut)
 const upright=['spikes','hawk'].includes(cut)
 const messy=cut==='messy',shaved=cut==='fade'||cut==='crew'
 const length=cut==='quiff'?1:cut==='slick'?.38:1.17
 if(part)partingWave(c)
 const offset=range(0,PI*2)
 const count=shaved?74:part?0:brush?61:upright?108:69
 for(let i=0;i<count;i++){
  const t=(i+range(.17,.83))/count
  const k=t*2-1,flank=1-k*k
  const wave=sin(9*t+offset),bend=cos(27*t+offset)
  const light=range(.57,1.29)*(.98+.11*bend)
  const shift=range(-.085,.085)
  const up=range(2.1,7.65)+2.1*bend
  if(brush){
   // Fan out at the hairline. Each section crests at a different height
   // and rolls back towards the ear or into the next section.
   const a=k*(cut==='undercut'?.666:.812)
   const u=k*(cut==='undercut'?.57:.69)
   const lift=length*(up+flank*4.81)*(.79+.16*wave)
   const sway=(cut==='undercut'?-.43:cut==='slick'?-.045:-.18)*flank
   const drift=sway+.061*wave+.84*shift
   const r=range(2.21,5.08)
   const depth=1.74+range(-.14,.43)
   const tuft=range(-1.88,2.13)
   add([
    ring(a+shift*.13,range(3.87,8.61),-2.62,-3.92),
    ring(a+shift*.51,9.83+tuft*.6,1.42,(1.87+tuft)*length),
    ring(a+shift+sway*.22,14.06+tuft,lift*.51,(2.91+tuft+.15*lift)*length),
    skin(u+drift*.71,1.13+.083*wave+.067*bend,lift),
    skin(u+drift,1.42+.081*bend,lift*.68),
    skin(u+drift*1.06,depth-.128,2.27+tuft),
    skin(u+drift*.87,depth,-1.86)
   ],r,light,{steps:14,flat:.46})
  }else if(upright){
   const crest=cut==='hawk'
   const u=k*(crest?.302:.657)
   const v=range(.831,crest?2.43:1.85)
   const sway=range(-.136,.137)
   const height=(crest?17+flank*12:5+6*flank)+up
   const drift=crest?-.013:range(-.13,.13)
   const start=skin(u,v+.102,-4.6,9)
   const mid=skin(u+sway*.31,v+.093,1.95,10)
   const tip=skin(crest?.71*u+sway*.41:u+sway,v+drift,height,10)
   const arch=mid.clone().lerp(tip,.571)
   arch.x+=.0019*wave
   arch.z+=.0027*bend
   add([start,mid,arch,tip],range(2.32,4.58),light,{flat:.54,steps:7,tip:.879})
  }else if(shaved){
   const a=.712*k
   const lean=range(-.128,.047)
   const flat=cut==='crew'
   const y=range(8.4,22.8)
   const rise=range(.84,3.24)+wave*1.04
   const lift=flat?5.6-1.8*bend:1.31
   add([
    ring(a,y,-2.4,-1.71),
    ring(a+lean*.14,y+2.2,1.64,1.64),
    ring(a+lean*.61,y+4.36,lift+rise,2.28),
    ring(a+lean,y+7.74,lift*.72,-.41),
    ring(a+lean*.94,y+9.75,-3.1,-2.42)
   ],range(1.76,3.15),light,{steps:7,flat:.53})
  }else{
   const a=(cut==='fringe'?.844:.788)*k
   const fringe=cut==='fringe',caesar=cut==='caesar'
   const length=fringe?1.64:cut==='sweep'?1.47:sweep?1.04:messy?.93:.45
   const drift=(sweep?(cut==='sweep'?-.34:fringe?-.102:-.18):messy?.266*wave:-.034)*length*flank+shift
   const swing=messy?.17*wave+.138*bend:sweep?(fringe?-.12:.141):0
   const rise=length*(3.62+up+1.87*wave+(messy?5.81*(1+bend):0))
   const center=1-smooth(.53,.79,abs(a+drift))
   const fall=(caesar?17.65+1.56*bend:fringe?29+11*wave+7*bend:
    sweep?(cut==='sweep'?12.41:5.21)+6.83*wave+3.34*bend:messy?range(-1,17)+9.3*wave:range(2,6.7)+3.2*bend)*center
   const flick=range(-1.63,1.91)
   const row=mix(9.26,range(2.76,5.23),center)
   const end=ring(a+drift+shift*.64,row,-fall,.64+center*(5.71+.233*fall+flick))
   end.y=max(line+.025,end.y)
   const width=range(1.71,4.45)*(1-.18*abs(k))
   const back=1.34+length*.129+shift
   const peak=.73*a-drift*.37+.78*shift+swing*.5
   add([
    skin(.74*a-drift*.25,back,-2.61,10),
    skin(peak,1.18+.12*bend,.43*rise,9),
    ring(a+.12*drift+.32*swing,16.7+wave*2,.72*rise,1.81+.23*rise),
    ring(a+.47*drift-.27*swing,11.9+.89*bend,.4*rise,2.84+.51*rise),
    ring(a+.82*drift,row+3.61,-fall*.31+flick,2.94+.19*fall+1.97*wave+center*2.2),
    end
   ],width,light,{steps:12,flat:.51,tip:caesar?.82:fringe?range(.71,.881):range(.64,.813)})
  }
 }
 // Carry the returning wave over the crown. A separate lower tier
 // narrows towards the short fade at the back and sides of the head.
 const mid=shaved?31:upright?37:51
 for(let i=0;i<mid;i++){
  const u=(shaved?1.31:1.57)*((i+rand())/mid-.5)
  const v=range(1.16,1.83)
  const forward=!(brush||part||upright||shaved)
  const steer=range(-.127,.145)+Math.sign(u)*.046
  const a=skin(u,v,-2.41,9)
  const b=skin(u+steer*.26,v+.185,range(.03,2.44),9)
  const e=skin(u+steer,v+.387,range(1.45,shaved?3.25:6.21),10)
  const f=skin(u+steer*1.34,v+.628+range(-.098,.098),range(.21,2.96),9)
  const g=skin(u+steer*1.47,v+.826+range(-.11,.038),-3.32,10)
  add(forward?[g,f,e,b,a]:[a,b,e,f,g],range(2.27,4.85),range(.65,1.19),{flat:.49,steps:9})
 }
 if(!shaved||cut==='crew')feather(c,shaved?37:69)
}

// The whorl rolls out from the crown and blends into the fade. The
// lighter outer layer starts under the first tier and follows its part.
function feather({sample,range,rand,side,add,cut},count){
 const clear=cut==='hawk'||cut==='undercut'
 for(let i=0;i<count;i++){
  const yaw=.95+(i+rand())/count*(PI-.88)
  const sign=i%2?-1:1
  const az=yaw*sign
  const near=smooth(2.62,1.16,yaw)
  const twist=side*range(-.09,.17)-sign*near*(.31+range(0,.271))
  const row=range(19,27)+near*3.69
  const end=range(8.56,13.94)+(clear?6:3.69)*near
  const rise=range(.14,3.36)*(clear?.54:1)
  const angle=range(-.05,.046)
  const s=sample(az+twist,row,-3.53)
  const a=sample(az+.67*twist,mix(row,end,.24),rise*.51)
  const b=sample(az+.39*twist+angle,mix(row,end,.51),rise)
  const e=sample(az+.09*twist,mix(row,end,.76),rise*.54)
  const f=sample(az,end,-2.37)
  add([s,a,b,e,f],range(2.15,4.38),range(.58,1.27),{steps:7,flat:.45,faces:5})
 }
}

// Parallel transport keeps neighbouring fibres together around a bend. A
// small flat core provides occlusion at pitch distances. The same frame
// drives the soft cards and single hairs in conversation and in the studio.
export function sections(cap,index){
 const {pos,col,flow,guides,line}=cap
 const coil=['woven','rope','plait','twists','dreads'].includes(cap.cut)?.61:cap.cut==='curls'?.17:.28
 const soft=['curls','coils','afro'].includes(cap.cut)
 let total=pos.length/3
 for(const g of guides){
  const end=g.curl?(soft?.78+.069*cos(g.phase):1):(g.tip??.863)
  g.coreSteps=Math.ceil((g.path.length-1)*end)
  total+=(1+g.coreSteps)*(g.faces||6)
 }
 const p=new Float32Array(3*total),c=new Float32Array(3*total),d=new Int8Array(3*total)
 const uv=new Float32Array(2*total)
 p.set(pos);c.set(col);d.set(flow)
 let count=pos.length/3
 const up=new Vector3(),w=new Vector3(),axis=new Vector3(),q=new Vector3(),n=new Vector3()
 for(const g of guides){
  const {path,r,light,twist,phase,flat=.57,tip=.863,faces=6}=g
  const steps=path.length-1
  const data=g.frame=new Float32Array(12*path.length)
  for(let i=0;i<=steps;i++){
   const t=i/steps,mid=path[i],start=count
   axis.subVectors(path[min(i+1,steps)],path[max(0,i-1)]).normalize()
   n.set(mid.x,mid.y-line,mid.z).normalize()
   if(!i)up.copy(n)
   else if(!g.curl)up.lerp(n,.29)
   w.crossVectors(axis,up)
   if(w.lengthSq()<.00001)w.set(1,0,0).applyAxisAngle(axis,phase)
   w.normalize()
   up.crossVectors(w,axis).normalize()
   mid.toArray(data,12*i);axis.toArray(data,12*i+3)
   w.toArray(data,12*i+6);up.toArray(data,12*i+9)
   if(i>g.coreSteps)continue
   const stop=soft?g.coreSteps/steps:tip
   const f=min(1,t/stop)
   const capEnd=g.end??.091
   const along=g.curl&&!soft?capEnd+(1-capEnd)*sin(PI*t)**.46:sin(PI*f)**(soft?.81:.58)
   // Leave a shadow-casting centre. The outer contour is carried by the
   // free hairs, including where the curls turn across the forehead.
   const inner=g.curl?coil:.52
   const radius=inner*r*(.014+along)*(.888-.165*t+.107*cos(t*5.8+phase))
   const shade=light*(.72+.25*t+.156*along)
   const angle=twist*(t-.43)
   // Move the last collapsed ring just inside the wispy ends.
   const tail=g.curl?0:max(0,t-tip)*steps
   const base=max(0,Math.floor(i-tail))
   const end=path[base],support=path[min(steps,base+1)]
   for(let j=0;j<faces;j++){
    const a=j*2*PI/faces+angle
    const across=sin(a),out=cos(a)
    q.copy(end).lerp(support,i-tail-base).addScaledVector(w,across*radius).addScaledVector(up,out*flat*radius)
    q.toArray(p,3*count)
    const grain=.06*cos(2.4*a+phase+t*2)
    c.fill(shade*(.914+.27*out+grain),3*count,3*count+3)
    for(let n=0;n<3;n++)d[3*count+n]=Math.round(127*axis.getComponent(n))
    uv[count*2]=(across+.13*out)*r*1000+phase*7
    uv[count*2+1]=1+t
    if(i){
     const next=start+(j+1)%faces
     index.push(count-faces,next-faces,count,next-faces,next,count)
    }
    count++
   }
  }
  delete g.path
 }
 return {pos:p,col:c,flow:d,uv}
}
