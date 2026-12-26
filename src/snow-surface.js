import {T,scene,quality,random} from './engine.js'
import {depthProfile,footing,snowDepth,SnowPack,span} from './snow.js'
import {sheltered} from './rain-kit.js'
import {extension} from './lots.js'
import {onBeach,sandHeight,shore} from './waves.js'

// Share the precipitation mask with walking and wheel contact. The pool
// surface stays open to precipitation, but it never supports snow.
function snowMask(){
 const {data,width:n,height}=scene.userData.roof.image
 const bytes=data.slice()
 const ix=v=>Math.round((v/384+.5)*height)
 for(const {villa,u,v,b} of extension)if(villa){
  const x=u+4.55*b,z=v+4.545*b
  for(let j=ix(z-1.83);j<ix(z+1.83);j++)bytes.fill(255,j*n+ix(x-2.96),j*n+ix(x+2.96))
 }
 const mask=new T.DataTexture(bytes,n,height,T.RedFormat)
 mask.needsUpdate=true
 return mask
}
function surface(field,mask){
 const tracks=new T.DataTexture(field.data,field.n,field.n,T.RedFormat)
 tracks.magFilter=tracks.minFilter=T.LinearFilter
 tracks.needsUpdate=true
 const cells=[144,288,384][quality]
 const geometry=new T.PlaneGeometry(span,span,cells,cells).rotateX(-Math.PI/2)
 const material=new T.MeshLambertMaterial()
 const amount={value:0},focus={value:new T.Vector2()}
 material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{tracks:{value:tracks},mask:{value:mask},amount,focus})
  s.vertexShader=`
   uniform float amount;
   uniform vec2 focus;
   uniform sampler2D tracks,mask;
   varying vec2 bankPoint,packUV;
   varying float layer,exposure;
   ${depthProfile}
   // Fold two additional samples into the berm on either side of a rut.
   float packed(vec2 uv){return texture2D(tracks,uv).r;}
  `+s.vertexShader.replace('#include <beginnormal_vertex>',`
   #include <beginnormal_vertex>
   vec2 local=position.xz;
   bankPoint=local+modelMatrix[3].xz;
   packUV=local/${span.toFixed(1)}+.5;
   float h=snowDepth(amount,bankPoint);
   float p=packed(packUV);
   vec2 stepUV=vec2(.065/${span.toFixed(1)},0.);
   float l=packed(packUV-stepUV),r=packed(packUV+stepUV);
   float b=packed(packUV-stepUV.yx),t=packed(packUV+stepUV.yx);
   float edge=1.-smoothstep(7.6,10.95,length(bankPoint-focus));
   float gutter=max(0.,.25*(l+r+t+b)-p);
   objectNormal=normalize(vec3(.48*h*(r-l),.13,.48*h*(t-b)));
   float underRoof=texture2D(mask,(bankPoint+192.)/vec2(720.,384.)).r;
   float x=bankPoint.x,z=bankPoint.y;
   float base=-.005;
   float land=1.;
   // Keep the training pitch rolled so the ball stays above the snow.
   if(abs(x+120.)<37.&&abs(z+58.)<56.)h*=.16;
   if(x< -62. && (z>1.||z< -117.5||x< -168.))land=0.;
   if(x>506.||z< -131.8||(x>166.&&z> -32.))land=0.;
   if(z>=15.5&&x> -57.5&&x< -27.5){
    float d=z-(30.4+1.04*sin(.37*x)+.49*sin(.72*x));
    float m=clamp(1.+d/8.2,0.,1.);
    float rim=clamp(min((z-15.5)*.8,min((x+57.5)*.55,(-27.5-x)*.55)),0.,1.);
    base=.002+rim*(.078+.05*sin(x*.83+z*1.23)+.047*sin(x*1.32-z*.54))*(1.-m)-.492*m*m;
    land*=1.-smoothstep(-3.6,-1.8,d);
   }else if(z>25.55)land=0.;
   exposure=edge*land*(1.-step(.005,underRoof));
   layer=h*exposure;
   float surface=base+layer*(1.-.74*p+.43*gutter)-.036*(1.-exposure);
  `).replace('#include <begin_vertex>',`
   vec3 transformed=vec3(position.x,surface,position.z);
  `)
  s.fragmentShader=`
   varying vec2 bankPoint,packUV;
   varying float layer,exposure;
   uniform sampler2D tracks;
   float crystals(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float coarse=crystals(floor(bankPoint*13.));
   float grain=crystals(floor(bankPoint*146.));
   if(exposure<.14||layer<.003+.012*coarse+.008*grain)discard;
   float dent=texture2D(tracks,packUV).r;
   float ridge=texture2D(tracks,packUV+vec2(.0024,.0025)).r+texture2D(tracks,packUV-vec2(.0024,.0025)).r;
   float lip=texture2D(tracks,packUV+vec2(-.002,.0016)).r;
   float grainSize=1.-smoothstep(.006,.038,length(fwidth(bankPoint)));
   float variation=1.+.042*sin(bankPoint.x*3.6+sin(bankPoint.y*4.3))+.025*(coarse-.5)+.124*(grain-.5)*grainSize;
   float airy=sin(bankPoint.x*9.6+sin(bankPoint.y*8.))+cos(bankPoint.y*12.1+bankPoint.x*1.1);
   vec3 ice=vec3(.735,.818,.897)*(variation+grainSize*.037*airy);
   ice+=max(0.,lip-dent)*.133+.22*max(0.,.5*ridge-dent);
   ice+=.42*grainSize*smoothstep(.947,1.,grain);
   diffuseColor.rgb=mix(ice,vec3(.176,.256,.334)*variation,min(1.,dent*.97+.16*lip));
  `)
 }
 material.addEventListener('dispose',()=>{tracks.dispose();mask.dispose()})
 const mesh=new T.Mesh(geometry,material)
 mesh.receiveShadow=true;mesh.frustumCulled=false
 mesh.name='Kar tabakası'
 scene.add(mesh)
 return {mesh,amount,tracks,focus}
}

// Each boot or tyre throws a handful of short-lived particles. Reuse one
// instance buffer irrespective of how many vehicles are nearby.
export function spray(color=0xe6f4ff){
 const a=Array.from({length:168},()=>({t:1})),m=new T.Matrix4()
 const drops=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color}),a.length)
 drops.frustumCulled=false;drops.visible=false;drops.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(drops)
 let cursor=0
 return {
  kick(x,y,z,dx,dz,power,count){
   for(let j=0;j<count;j++){
    const i=cursor++%a.length
    Object.assign(a[i],{t:0,x,y,z,dx:dx+(random(i)-.5)*1.24,dz:dz+(random(i+25)-.5)*1.24,
     vy:(.66+random(i-17)*1.56)*power,size:(.008+.02*random(i+78))*power})
   }
  },
  update(dt){
   let n=0
   for(const p of a){
    if(p.t>=.51)continue
    const t=p.t+=dt,r=p.size*(1-1.95*t),h=t*(p.vy-4.905*t)
    if(h<-.028||r<=0){p.t=1;continue}
    m.makeScale(r,r*1.48,r).setPosition(p.x+t*p.dx,p.y+h,p.z+t*p.dz)
    drops.setMatrixAt(n++,m)
   }
   drops.count=n;drops.visible=n>0
   if(n)drops.instanceMatrix.needsUpdate=true
  }
 }
}

export class Snow{
 constructor(){
  this.cover=0;this.side=1
  this.axles=[{},{}];this.roll=0
 }
 start(c,climate,v,dt){
  this.cover=climate.cover
  const enabled=this.cover>.1
  if(!enabled){
   if(this.mesh?.visible){
    this.mesh.visible=false;this.field.data.fill(0);this.field.dirty=true
    this.drops.update(1)
   }
   return
  }
  if(!this.field){
   this.field=new SnowPack(quality?768:480)
   this.mask=snowMask()
   this.drops=spray()
   Object.assign(this,surface(this.field,this.mask))
  }
  this.mesh.visible=true
  this.amount.value=this.cover;this.focus.value.set(c.x,c.z)
  this.field.follow(c.x,c.z)
  this.mesh.position.set(this.field.x,0,this.field.z)
  this.field.refill(dt,v.snow,v.rain)
 }
 get active(){return !!this.mesh?.visible}
 depth(x,z){
  if(!this.active)return 0
  if(sheltered(this.mask.image,x,z))return 0
  const f=onBeach(x,z)?Math.min(1,Math.max(0,(shore(x)-z-1.8)/1.8)):z>25.55?0:1
  const pitch=Math.abs(x+120)<37&&Math.abs(z+58)<56
  return snowDepth(this.cover,x,z)*f*(pitch?.16:1)
 }
 grip(x,z){
  return footing(this.depth(x,z),this.field?.read(x,z)||0)
 }
 player(c,angle,step,speed,dt){
  if(!this.active||c.swim)return
  const {x,z}=c,d=this.depth(x,z)
  if(d<.009)return
  const y=d+(onBeach(x,z)?sandHeight(x,z):0)
  const dx=Math.sin(angle),dz=Math.cos(angle)
  if(c.riding){
   for(let i=0;i<2;i++){
    const offset=i?.63:-.49
    this.field.wheel(this.axles[i],x+dx*offset,z+dz*offset,.062,204)
   }
   this.roll+=dt*speed
   if(this.roll>.156){
    this.roll=0
    this.drops.kick(x-dx*.53,y,z-dz*.53,-dx*.58,-dz*.58,Math.min(1,d*5)*Math.min(1,speed*.31),4)
   }
  }else if(step){
   if(step==='land')this.field.foot(x,z,angle,-this.side)
   this.field.foot(x,z,angle,this.side)
   this.drops.kick(x+dz*this.side*.1,y,z-dx*this.side*.1,-dx*.36,-dz*.36,
    Math.min(1,d*6)*(step==='walk'?.72:1),step==='land'?25:12)
   this.side*=-1
  }
 }
 vehicle(car,point,speed,dt){
  if(!this.active||speed<=.02)return
  const {x,z,yaw}=point
  if(Math.abs(x-this.field.x)>14||Math.abs(z-this.field.z)>14)return
  const depth=this.depth(x,z)
  if(depth<.012)return
  const wheels=car.snowWheels??=[{},{},{},{}]
  car.throw=(car.throw||0)+speed*dt
  const {length,width}=car.model.userData
  const dx=Math.cos(yaw)*car.dir,dz=-Math.sin(yaw)*car.dir
  for(let i=0;i<4;i++){
   const along=(i<2?-1:1)*length*.31,across=(i%2?-1:1)*(width*.5-.138)
   const u=x+dx*along-dz*across,v=z+dz*along+dx*across
   this.field.wheel(wheels[i],u,v,.142,i<2?251:210)
   if(i<2&&car.throw>.39)this.drops.kick(u,depth,v,-dx*.95,-dz*.95,Math.min(1,depth*6),5)
  }
  if(car.throw>.39)car.throw=0
 }
 finish(dt){
  if(!this.active)return
  this.drops.update(dt)
  if(this.field.dirty){this.field.dirty=false;this.tracks.needsUpdate=true}
 }
}
