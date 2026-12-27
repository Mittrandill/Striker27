import * as T from 'three'
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js'
import {headProjection} from './head-view.js'
import {reflections} from './puddles.js'

const vertexShader=`
 varying vec2 coords;
 void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}
`
const highlights=`
 #include <packing>
 uniform sampler2D sunDepth,depth;
 uniform mat4 sunFromEye,invProjection;
 uniform float scatter;
 uniform vec3 towardSun;
 // Integrate sun visibility along a camera ray. Reuse the actual depth
 // map so off-screen awnings, trees and roofs occlude the shafts too.
 float inscatter(vec2 uv){
   if(scatter<=0.)return 0.;
   float z=textureLod(depth,uv,0.).x;
   vec4 eye=invProjection*vec4(uv*2.-1.,z*2.-1.,1.);
   vec3 ray=normalize(eye.xyz);
   float extent=min(22.,length(eye.xyz)/eye.w);
   float angle=max(0.,dot(ray,towardSun));
   float forward=.143+.83*angle*angle+1.38*pow(angle,12.);
   vec3 start=sunFromEye[3].xyz;
   vec3 line=mat3(sunFromEye)*ray*extent;
   float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float lit=0.;
   for(int i=0;i<STEPS;i++){
     float t=(float(i)+jitter)/float(STEPS);
     vec3 p=start+line*t;
     float edge=max(abs(p.x-.5),abs(p.y-.5));
     float nearest=unpackRGBAToDepth(textureLod(sunDepth,p.xy,0.));
     float light=step(p.z-.00022,nearest);
     lit+=mix(light,.68,smoothstep(.407,.5,edge))*(1.-.54*t);
   }
   return lit*forward*scatter*extent/(22.*float(STEPS));
 }

 uniform sampler2D base;
 uniform vec2 lensDepth;
 uniform vec2 px;
 varying vec2 coords;
 void main(){
   vec4 sum=vec4(0.);
   for(int i=0;i<4;i++){
     vec2 d=vec2(i%2,i/2)*2.-1.;
     vec3 c=texture2D(base,coords+px*d).rgb;
     if(lensDepth.x>0.){
      float mask=smoothstep(lensDepth.x,lensDepth.y,textureLod(depth,coords+px*d,0.).r);
      sum+=vec4(c*mask,mask);
     }else{
      float y=max(max(c.r,c.g),c.b);
      sum+=vec4(min(vec3(7.),c*smoothstep(1.05,2.1,y)),1.);
     }
   }
   gl_FragColor=sum*.25;
   if(lensDepth.x<=0.)gl_FragColor.a=inscatter(coords);
 }
`
const blur=`
 uniform sampler2D source;
 uniform vec2 axis;
 varying vec2 coords;
 void main(){
   vec4 c=texture2D(source,coords)*.227027;
   c+=.316216*(texture2D(source,coords+axis*1.384615)+texture2D(source,coords-axis*1.384615));
   c+=.070270*(texture2D(source,coords+axis*3.230769)+texture2D(source,coords-axis*3.230769));
   gl_FragColor=c;
 }
`
const space=`
 uniform sampler2D depth;
 uniform vec2 px;
 uniform mat4 invProjection;
 varying vec2 coords;
 vec3 viewPos(vec2 uv){
    // A half-size AO pixel otherwise straddles four depth texels. Round to
    // one consistent pixel centre for both depth reads and unprojection.
    uv=(floor(uv/px+0.001)+0.5)*px;
    float d=textureLod(depth,uv,0.).r;
    vec2 xy=(uv*2.-1.)*vec2(invProjection[0].x,invProjection[1].y)+invProjection[3].xy;
    return vec3(xy,-1.)/(invProjection[2].w*(d*2.-1.)+invProjection[3].w);
 }
`
const ambient=space+`
 float occlusion(vec3 p){
   // Reconstruct the most continuous local tangent, rejecting depth discontinuities.
   if(p.z < -49.)return 1.;
   vec3 xa=p-viewPos(coords-vec2(px.x,0.));
   vec3 xb=viewPos(coords+vec2(px.x,0.))-p;
   vec3 ya=p-viewPos(coords-vec2(0.,px.y));
   vec3 yb=viewPos(coords+vec2(0.,px.y))-p;
   vec3 n=normalize(cross(abs(xa.z)<abs(xb.z)?xa:xb,abs(ya.z)<abs(yb.z)?ya:yb)+vec3(0.,0.,1e-12));
   float angle=6.28318*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec2 dir=vec2(cos(angle),sin(angle));
   float rad=clamp(.42/(max(-p.z,.1)*px.y),7.,76.);
   float occ=0.;
   for(int j=0;j<SAMPLES;j++){
     float t=(float(j)+.5)/float(SAMPLES);
     vec2 delta=floor(dir*(2.+rad*t*t)+.5)*px;
     vec3 v=viewPos(coords+delta)-p;
     float l=max(length(v),.0001);
     occ+=max(0.,dot(v,n)/l-.085)*(1.-smoothstep(.12,.73,l));
     dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
   }
   return clamp(1.-2.78*occ/float(SAMPLES),.30,1.);
 }
 void main(){
    vec3 p=viewPos(coords);
    gl_FragColor=vec4(occlusion(p),min(-p.z/50.,1.),0.,1.);
 }
`
// Spatial reconstruction in linear light. Smooth along the edge, not across it.
// Limit overshoot independently per channel to protect emissive signs and fine branches.
const resolve=`
 uniform float detail;
 uniform float headLens;
 ${headProjection}
 vec2 samplePoint(){
   if(headLens==0.)return coords;
   return headSample(coords*2.-1.,headLens);
 }
 vec3 reconstruct(vec2 uv){
   vec3 c=texture2D(base,uv).rgb;
   if(detail<=0.)return c;
   vec2 dx=vec2(px.x,0.),dy=vec2(0.,px.y);
   vec3 l=texture2D(base,uv-dx).rgb,r=texture2D(base,uv+dx).rgb;
   vec3 t=texture2D(base,uv-dy).rgb,b=texture2D(base,uv+dy).rgb;
   vec3 lo=min(c,min(min(l,r),min(t,b))),hi=max(c,max(max(l,r),max(t,b)));
   vec3 lum=vec3(.2126,.7152,.0722);
   vec2 gradients=vec2(dot(abs(l-r),lum),dot(abs(t-b),lum));
   vec2 weight=gradients.yx+vec2(.026);
   weight/=weight.x+weight.y;
   vec3 along=.5*(weight.x*(l+r)+weight.y*(t+b));
   vec3 mean=mix(along,.25*(l+r+t+b),.48);
   float contrast=dot(hi-lo,lum)/(.04+dot(hi,lum));
   float edge=smoothstep(.39,.86,contrast);
   float gain=detail*(1.-.88*edge);
   vec3 limit=(hi-lo)*.065;
   vec3 crisp=clamp(c+(c-mean)*gain,max(vec3(0.),lo-limit),hi+limit);
   #ifdef EDGE_AA
    // Filter across the steps on slanted edges. Sample along their
    // tangent so fine, axis-aligned text and cables retain contrast.
    float diagonal=min(gradients.x,gradients.y)/(.012+max(gradients.x,gradients.y));
    if(edge*diagonal>.12){
     vec2 tangent=vec2(dot(t-b,lum),dot(r-l,lum));
     vec2 d=px*tangent*(.84/max(.01,max(abs(tangent.x),abs(tangent.y))));
     vec3 span=.5*(texture2D(base,uv+d).rgb+texture2D(base,uv-d).rgb);
     along=mix(along,clamp(span,lo,hi),.42);
    }
    crisp=mix(crisp,along,edge*(.15+.45*diagonal));
   #endif
   return crisp;
 }
`
const composite=space+`
 uniform sampler2D base,sheen,contact,mirror;
 uniform bool rainy;
`+resolve+`
 uniform float exposure;
 uniform vec3 glow;
 uniform vec2 lensDepth;
 uniform vec2 stepAO;
 // A depth-weighted reconstruction softens the sampling pattern without
 // dragging dark foreground silhouettes across the sky.
 float ambientTerm(vec2 uv){
   float z=min(-viewPos(uv).z/50.,1.);
   vec2 v=vec2(0.);
   vec2 grid=uv/stepAO-.5;
   vec2 blend=fract(grid);
   for(int i=0;i<2;i++)for(int j=0;j<2;j++){
    vec2 tap=vec2(i,j);
    vec2 sampleAt=(floor(grid)+tap+.5)*stepAO;
    vec2 spatial=1.-abs(blend-tap);
    vec2 info=texture2D(contact,sampleAt).rg;
    float weight=(1.-smoothstep(.0006,.004+z*.036,abs(z-info.g)))*spatial.x*spatial.y;
    v+=vec2(info.r,1.)*weight;
   }
   // A face in focus can fill half the viewport. Widen the reconstruction
   // locally to avoid projecting the half-resolution pattern onto the skin.
   if(lensDepth.x>0.&&z<.059){
    float close=1.-smoothstep(.036,.059,z);
    vec2 tap=vec2(1.45,.65)*close;
    for(int i=0;i<8;i++){
     vec2 info=texture2D(contact,uv+tap*stepAO).rg;
     float weight=(1.-smoothstep(.00014,.00085,abs(z-info.g)))*close*.39;
     v+=vec2(info.r,1.)*weight;
     tap=mat2(.7071,.7071,-.7071,.7071)*tap;
    }
    return mix(1.,v.y>.001?v.x/v.y:1.,1.-.46*close);
   }
   return v.y>.001?v.x/v.y:1.;
 }
 vec3 film(vec3 x){
   // Soft shoulder for direct sun and practical lights, with headroom for deep navy fabric.
   vec3 a=x*(2.51*x+.03),b=x*(2.43*x+.59)+.14;
   vec3 c=mix(x/(.86+x),a/b,.69);
   float y=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(y),c,1.032-.32*smoothstep(.69,1.,y));
   c*=mix(vec3(.91,.985,1.10),vec3(1.025,1.012,.976),smoothstep(.035,.61,y));
   return clamp(c+vec3(.001,.002,.003),0.,1.);
 }
 void main(){
   vec2 uv=samplePoint();
   vec3 c=reconstruct(uv);
   float ao=ambientTerm(uv);
   if(rainy){
     float coverage=1.-texture2D(base,uv).a;
     vec4 tint=texture2D(mirror,uv);
     c=mix(c,tint.rgb,tint.a*coverage);
   }
   vec4 blurred=texture2D(sheen,uv);
   vec3 sum=blurred.rgb;
   if(lensDepth.x>0.){
    // Weight by background coverage. No skin or scarf colour can bleed
    // into an out-of-focus surface behind the subject.
    float coc=smoothstep(lensDepth.x,lensDepth.y,textureLod(depth,uv,0.).r)*smoothstep(.035,.24,blurred.a);
    c=mix(c,blurred.rgb/max(.035,blurred.a),coc);
    ao=mix(ao,.965,coc);
    sum=vec3(0.);
   }
   vec2 r=coords-.5;
   vec3 haze=vec3(0.);
   if(lensDepth.x<=0.&&blurred.a>.00001){
     // Restrict the blurred light to the length of the full-res ray.
     float veil=min(blurred.a,-viewPos(uv).z*.016);
     haze=veil*glow*(1.-.72*clamp(c,0.,1.));
   }
   c=film((c*ao+sum*.113+haze)*exposure*(1.-.37*dot(r,r)));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }
`
function quad(fragmentShader,uniforms,q){
 return new FullScreenQuad(new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,
  defines:{SAMPLES:q===2?18:10,STEPS:q===2?20:13},depthTest:false,depthWrite:false}))
}
function resolveLens(u,cam,scale){
 u.headLens.value=cam.userData.headLens||0
 if(cam.userData.headGate)u.headGate.value.copy(cam.userData.headGate)
 u.detail.value=Math.min(.86,3.5*(1-scale)+.48*u.headLens.value)
}
export class Optics{
 constructor(renderer,q){
   this.q=q
   const hdr=renderer.extensions.has('EXT_color_buffer_float')
   const type=hdr?T.HalfFloatType:T.UnsignedByteType
   this.color=new T.WebGLRenderTarget(1,1,{type,samples:q===2?Math.min(renderer.capabilities.maxSamples,4):0,
     depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
   this.small=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
   this.temp=this.small.clone()
   this.ao=new T.WebGLRenderTarget(1,1,{type,format:T.RGFormat,depthBuffer:false,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
   const px={value:new T.Vector2(1,1)},base={value:this.color.texture}
   // A portrait temporarily uses the existing quarter-size bloom chain
   // for defocus. The depth thresholds are expressed in world metres.
   const lensDepth={value:new T.Vector2()}

   this.blur=quad(blur,{source:{value:null},axis:{value:new T.Vector2()}},q)
   const view={px,depth:{value:this.color.depthTexture},invProjection:{value:null}}
   this.bright=quad(highlights,{...view,base,lensDepth,scatter:{value:0},
    sunDepth:{value:null},sunFromEye:{value:new T.Matrix4()},towardSun:{value:new T.Vector3()}},q)
   this.contact=quad(ambient,view,q)
   this.mirror=this.small.clone()
   this.puddles=quad(space+reflections,{...view,base,world:{value:null},projection:{value:null},
    up:{value:new T.Vector3()},rain:{value:new T.Vector2()},roof:{value:null}},q)
   this.lens=quad(composite,{...view,base,glow:{value:new T.Color()},lensDepth,mirror:{value:this.mirror.texture},rainy:{value:false},headLens:{value:0},headGate:{value:new T.Vector3()},detail:{value:0},contact:{value:this.ao.texture},stepAO:{value:new T.Vector2()},sheen:{value:this.small.texture},exposure:{value:1}},q)
   if(q===1)this.lens.material.defines.EDGE_AA=1
   this.size=new T.Vector2()
 }
 draw(renderer,scene,cam,scale=1){
   renderer.getDrawingBufferSize(this.size)
   const w=Math.max(2,Math.round(this.size.x*scale)),h=Math.max(2,Math.round(this.size.y*scale))
   const a=Math.max(2,Math.ceil(w/4)),b=Math.max(2,Math.ceil(h/4))
   this.color.setSize(w,h);this.small.setSize(a,b);this.temp.setSize(a,b)
   const u=this.lens.material.uniforms
   const ratio=this.q===2?.75:.5
   this.ao.setSize(Math.ceil(w*ratio),Math.ceil(h*ratio))
   u.stepAO.value.set(1/this.ao.width,1/this.ao.height)
   u.px.value.set(1/w,1/h);u.invProjection.value=cam.projectionMatrixInverse
   resolveLens(u,cam,scale)
   u.detail.value=Math.max(.21,u.detail.value)
   u.exposure.value=scene.userData.exposure??1
   const focus=cam.userData.focusDistance||0
   if(focus>0){
    const {near,far}=cam,k=far/(far-near)
    u.lensDepth.value.set(k*(1-near/focus),k*(1-near/(focus+.394)))
   }else u.lensDepth.value.set(0,0)
   renderer.setRenderTarget(this.color);renderer.render(scene,cam)
   const path=scene.userData.daylight,shadow=scene.userData.keyShadow
   const shafts=this.bright.material.uniforms
   shafts.scatter.value=0
   if(!focus&&path?.haze>.005&&shadow?.map){
    shafts.scatter.value=path.haze
    shafts.sunDepth.value=shadow.map.texture
    shafts.sunFromEye.value.multiplyMatrices(shadow.matrix,cam.matrixWorld)
    shafts.towardSun.value.copy(path.sun).transformDirection(cam.matrixWorldInverse)
    u.glow.value.copy(path.glow)
   }else shafts.sunDepth.value=null
   const air=scene.userData.puddles
   u.rainy.value=!!air
   if(air){
    const v=this.puddles.material.uniforms
    const ratio=(this.q===2?.531:.359)*(scale<.9?.842:1)
    this.mirror.setSize(Math.ceil(w*ratio),Math.ceil(h*ratio))
    v.world.value=cam.matrixWorld
    v.projection.value=cam.projectionMatrix
    v.roof.value=scene.userData.roof
    v.up.value.set(0,1,0).transformDirection(cam.matrixWorldInverse)
    v.rain.value.set(air.age,air.now.rain)
    renderer.setRenderTarget(this.mirror);this.puddles.render(renderer)
   }
   renderer.setRenderTarget(this.ao);this.contact.render(renderer)
   renderer.setRenderTarget(this.small);this.bright.render(renderer)
   const blur=this.blur.material.uniforms
   const radius=focus?Math.min(1.171,Math.max(.77,b*.0058)):1.75
   blur.source.value=this.small.texture;blur.axis.value.set(radius/a,0)
   renderer.setRenderTarget(this.temp);this.blur.render(renderer)
   blur.source.value=this.temp.texture;blur.axis.value.set(0,radius/b)
   renderer.setRenderTarget(this.small);this.blur.render(renderer)
   renderer.setRenderTarget(null);this.lens.render(renderer)
 }
 dispose(){
   for(const rt of [this.color,this.small,this.temp,this.ao,this.mirror])rt.dispose()
   for(const q of [this.bright,this.blur,this.lens,this.contact,this.puddles]){q.material.dispose();q.dispose()}
 }
}

// Keep the same scene output space while switching between full size,
// adaptive resolution and the head camera. Otherwise Three has to link
// a second set of materials in the middle of a walk.
export class Scaler{
 constructor(renderer){
  this.q=0
  this.size=new T.Vector2()
  this.samples=Math.min(renderer.capabilities.maxSamples,4)
  this.color=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace})
  this.lens=quad(`
    uniform vec2 px;
    uniform sampler2D base;
    varying vec2 coords;
  `+resolve+`
    void main(){
      gl_FragColor=vec4(reconstruct(samplePoint()),1.);
      #include <colorspace_fragment>
    }
  `,{base:{value:this.color.texture},headLens:{value:0},headGate:{value:new T.Vector3()},detail:{value:0},px:{value:new T.Vector2()}},0)
 }
 draw(renderer,scene,cam,scale){
  renderer.getDrawingBufferSize(this.size)
  const w=Math.max(2,Math.round(this.size.x*scale)),h=Math.max(2,Math.round(this.size.y*scale))
  const samples=scale===1?this.samples:0
  // A window resize can offset an adaptive step exactly. Reallocate
  // if only the sample count changes, even at identical dimensions.
  if(this.color.width===w&&this.color.height===h&&this.color.samples!==samples)this.color.dispose()
  this.color.setSize(w,h)
  this.color.samples=samples
  const u=this.lens.material.uniforms
  u.px.value.set(1/w,1/h)
  resolveLens(u,cam,scale)
  renderer.setRenderTarget(this.color);renderer.render(scene,cam)
  renderer.setRenderTarget(null);this.lens.render(renderer)
 }
 dispose(){
  this.color.dispose();this.lens.material.dispose();this.lens.dispose()
 }
}
