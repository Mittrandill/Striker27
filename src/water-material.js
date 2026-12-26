import * as T from 'three'
import {Yakamoz,span,visibility} from './yakamoz.js'
import {waveModes,waveHeight} from './waves.js'

// Non-uniform tessellation concentrates vertices near the quay. Beyond
// the swimming lane, normals and highlights carry the high frequencies.
export function waveGrid(pool,quality){
 if(pool)return new T.PlaneGeometry(1,1,quality?24:12,quality?14:8)
 const w=[80,150,216][quality],h=[36,64,92][quality]
 const geo=new T.PlaneGeometry(1,1,w,h),a=geo.attributes.position
 for(let i=0;i<a.count;i++){
  const x=2*a.getX(i),t=.5-a.getY(i)
  a.setXY(i,x*(.128+.372*x**4),.5-t*(.221+.779*t*t))
 }
 return geo
}
// Small floating objects need the rendered triangle, especially with a
// low quality grid. Interpolate the same three displacements as the GPU.
export function seaSampler(water){
 const {position:p,scale,geometry:g}=water,a=g.attributes.position
 const {widthSegments:w,heightSegments:h}=g.parameters
 const x=Float32Array.from({length:w+1},(_,i)=>p.x+scale.x*a.getX(i))
 const z=Float32Array.from({length:h+1},(_,i)=>p.z-scale.y*a.getY(i*(w+1)))
 function cell(axis,q){
  let l=0,r=axis.length-1
  while(r-l>1){
   const i=l+r>>1
   if(axis[i]<q)l=i
   else r=i
  }
  return l
 }
 return (u,v,t,wind)=>{
  const i=cell(x,u),j=cell(z,v)
  const dx=(u-x[i])/(x[i+1]-x[i]),dz=(v-z[j])/(z[j+1]-z[j])
  const left=waveHeight(false,x[i],z[j+1],t,wind),right=waveHeight(false,x[i+1],z[j],t,wind)
  if(dx+dz<1)return p.y+left*dz+right*dx+(1-dx-dz)*waveHeight(false,x[i],z[j],t,wind)
  return p.y+left*(1-dx)+right*(1-dz)+(dx+dz-1)*waveHeight(false,x[i+1],z[j+1],t,wind)
 }
}
// Allocate on the first night-time entry. The pool and distant sea
// never need a second pass, a light, or a simulation texture.
export function nightWater(material,quality){
 const u=material.uniforms
 let image,bed,active=false
 const glow=u.afterglow.value
 material.addEventListener('dispose',()=>image?.dispose())
 return {
  splash(x,z,power){
   if(active)bed?.stir(x,z,.313+.453*power,power*1.05)
  },
  update(dt,c,sky,k){
   const light=visibility(sky)
   active=light>.015&&(!!k||c.swim==='sea'||c.z>24&&c.z<34&&c.x< -27&&c.x> -59)
   if(light<=.015||!active&&!bed?.left){
    glow.w=0
    if(bed?.left)bed.reset(c.x,c.z)
    return
   }
   const {x,z}=k||c
   if(!bed){
    bed=new Yakamoz(quality?160:100)
    bed.reset(x,z)
    image=new T.DataTexture(bed.data,bed.size,bed.size,T.RedFormat)
    image.magFilter=image.minFilter=T.LinearFilter
    image.needsUpdate=true
    u.traces.value=image
   }
   if(bed.step(dt,x,z,k)&&bed.left>0)image.needsUpdate=true
   glow.set(bed.x,bed.z,1/span,bed.left>0?light:0)
  }
 }
}

export function waterMaterial(pool,quality){
 const material=new T.ShaderMaterial({
  // Let the sand show through the last centimetres of the incoming wave.
  // Keep depth writes for swimmers and spray beyond the water surface.
  transparent:!pool,depthWrite:true,
  defines:{...(pool?{POOL:1}:{}),...(quality?{DETAIL:1}:{})},
  uniforms:{uClock:{value:0},uLive:{value:0},uWind:{value:0},uDusk:{value:0},uLight:{value:1},uCloud:{value:0},
    waves:{value:waveModes(pool).map(v=>new T.Vector4(...v))},
    boat:{value:new T.Vector4(400,62,1,0)},throttle:{value:0},
    skiff:{value:new T.Vector4(400,50,0,1)},stroke:{value:0},
    afterglow:{value:new T.Vector4()},traces:{value:null},
    wash:{value:Array.from({length:6},()=>new T.Vector2())},
    wake:{value:Array.from({length:5},()=>new T.Vector4(0,0,-100,0))}},
  vertexShader:`
   varying vec3 wp;
   varying vec2 slope;
   varying float crest;
   uniform float uClock,uWind;
   uniform vec4 waves[4];
   void main(){
    wp=(modelMatrix*vec4(position,1.)).xyz;
    slope=vec2(0.);
    crest=0.;
    for(int i=0;i<4;i++){
     vec4 w=waves[i];
     float phase=dot(w.xy,wp.xz)-uClock*w.z;
     float a=w.w*(.65+1.47*uWind);
     crest+=a*sin(phase);
     slope+=a*w.xy*cos(phase);
    }
    wp.y+=crest;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,
  fragmentShader:`
   varying vec3 wp;
   varying vec2 slope;
   varying float crest;
   uniform float uLight,uClock,uLive,uWind,uDusk,uCloud,throttle;
   uniform vec4 boat,skiff;
   #ifndef POOL
    uniform vec4 afterglow;
    uniform sampler2D traces;
   #endif
   uniform float stroke;
   uniform vec2 wash[6];
   uniform vec4 wake[5];
   uniform mat4 uProjection;
   uniform sampler2D uMirror;
   uniform vec3 uSun;
   float hash(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
   }
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    vec2 p=wp.xz;
    vec3 v=normalize(cameraPosition-wp);
    float dist=distance(cameraPosition,wp);
    float t=uClock*(.66+.29*uWind);
    vec2 swell=vec2(noise(p*.33+vec2(.33*t,.1*t)),noise(p*.5-vec2(.06*t,.43*t)));
    vec2 a=mat2(.92,-.39,.39,.92)*p;
    float h=noise(p*vec2(1.31,4.1)+vec2(-t,1.45*t)+swell*2.);
    float fine=noise(a*vec2(4.8,12.)+vec2(t,2.8*t)+swell*2.67);
    float detail=1.-smoothstep(6.,50.,dist);
    vec2 micro=vec2(swell.x-.5,h-.5)*vec2(.16,.27)+(fine-.5)*vec2(.13,.18)*detail;
    #ifdef DETAIL
     micro+=(noise(p*vec2(22.,38.)+swell*4.+vec2(-t,4.4*t))-.5)*detail*vec2(.064,.091);
    #endif
    micro*=.64+uWind*1.3;
    #ifdef POOL
     micro*=.32;
    #endif
    vec2 grad=slope+micro;
    float foam=0.,coverage=1.;
    if(uClock-wake[0].z<2.5&&distance(p,wake[0].xy)<8.){
     for(int i=0;i<5;i++){
      vec2 d=p-wake[i].xy;
      float age=uClock-wake[i].z;
      float r=length(d);
      float ring=r-.13-age*1.28;
      float strength=wake[i].w*exp(-age*1.62-abs(ring)*4.3);
      grad+=strength*d/max(r,.04)*cos(ring*23.)*.34;
      foam+=strength*(.31+.69*fine);
     }
    }
    #ifndef POOL
     vec2 local=p-boat.xy;
     if(dot(local,local)<2116.&&throttle>.001){
      vec2 side=vec2(-boat.w,boat.z);
      float aft=dot(local,boat.zw),keel=abs(dot(local,side));
      float wakeLine=keel-(3.55+aft*.224)+.31*(swell.x-.5);
      float trail=(1.-smoothstep(2.,22.,aft))*smoothstep(-10.5,-8.,aft);
      float bow=throttle*trail*exp(-abs(wakeLine)*1.5);
      grad+=side*bow*.269*sin(7.*wakeLine+uClock*3.);
      foam+=bow*(fine+.29);
      // Interpolate the actual path of the stern, including the turns.
      float turbulence=0.;
      for(int i=1;i<6;i++){
       vec2 initial=wash[i-1],d=wash[i]-initial;
       float u=clamp(dot(p-initial,d)/max(dot(d,d),.001),0.,1.);
       float age=(float(i)-1.+u)*.2;
       vec2 delta=p-initial-d*u;
       float r=length(delta);
       float band=abs(r-1.8-age*6.2+.43*swell.x);
       float fringe=.49*exp(-band*1.49);
       float core=(1.-smoothstep(1.,3.3+age*4.,r))*(1.-age);
       turbulence=max(turbulence,(core+fringe)*(1.-age));
      }
      grad+=throttle*turbulence*micro*1.36;
      foam+=throttle*turbulence*(fine*.74+h*.72);
     }
     // Project the stems and a pair of oblique bow waves in the canoe's
     // frame. The froth left by each blade stays in world space above.
     float contact=0.,spume=0.;
     vec2 dp=p-skiff.xy;
     if(dot(dp,dp)<72.){
      vec2 flank=vec2(-skiff.w,skiff.z);
      float s=dot(dp,skiff.zw),l=dot(dp,flank);
      float edge=abs(l)-.414+.097*s*s;
      contact=(1.-smoothstep(-.29,.32,edge))*(1.-smoothstep(1.87,2.38,abs(s)));
      float aft=1.97-s*sign(stroke);
      float line=abs(l)-(.306*aft+.049)+.076*(h-.5);
      float head=smoothstep(-.19,.47,aft);
      float strength=abs(stroke)*head*(1.-smoothstep(.75,7.56,aft));
      float pressure=strength*exp(-abs(line)*4.1);
      float trough=cos(23.*line+.91*fine+.47*swell.y);
      grad+=.34*pressure*trough*(sign(l)*flank+.38*skiff.zw);
      float stern=strength*smoothstep(2.99,4.16,aft)*exp(-2.76*abs(l));
      spume=(pressure*.84+stern)*smoothstep(.16,.73,fine+.18*h);
      foam+=spume*.72;
      grad+=micro*stern;
     }
     float beach=smoothstep(-57.8,-56.6,p.x)*(1.-smoothstep(-28.4,-27.3,p.x));
     float shore=30.4+1.04*sin(.37*p.x)+.49*sin(.72*p.x);
     float sand=p.y-shore+crest*6.3;
     float swash=abs(sand-.24+.17*sin(.9*p.x+t*1.7)+.33*(fine-.5));
     float froth=.48*fine+.35*h+.17*swell.y;
     if(beach>0.&&sand<2.3&&p.y>25.){
      float bubbles=noise(p*vec2(18.,29.)+micro*2.+vec2(0.,t*2.6));
      froth+=.48*(bubbles-.5);
      // Use the local crest of the rendered grid and the slope at the
      // shoreline, so the foam is not clipped to a hard triangle edge.
      float d=p.y-shore;
      float thickness=crest+.12*d+(d>0. ? .016 : -.0073)*d*d;
      coverage=mix(1.,smoothstep(.002,.09,thickness+(.058*froth-.029)),beach);
     }
     foam+=mix((1.-smoothstep(.02,.63,abs(p.y-25.78)))*(.36+h)*(.36+uWind),
       (1.-smoothstep(.05,.93,swash))*(.1+.85*smoothstep(.31,.69,froth))+
       .33*smoothstep(.42,.97,h)*exp(-abs(sand-1.86)),beach);
     foam+=smoothstep(.108,.23,crest)*smoothstep(.45,.88,h)*uWind;
    #endif
    vec3 n=normalize(vec3(-grad.x,1.,-grad.y));
    vec3 reflected=reflect(-v,n);
    float facing=clamp(dot(v,n),0.,1.);
    float fresnel=.022+.978*pow(1.-facing,5.);
    vec3 tint=mix(vec3(.125,.196,.36),vec3(1.),uLight);
    vec3 sky=mix(vec3(.22,.493,.76),vec3(1.,.417,.19),uDusk);
    sky=mix(sky,vec3(.21,.29,.37),uCloud);
    vec3 bank=sky*tint*(.38+.62*smoothstep(-.08,.29,reflected.y));
    if(uLive>.5){
     vec4 q=uProjection*vec4(wp,1.);
     vec2 uv=.5+.5*q.xy/max(.01,q.w)-grad*vec2(.062,.144);
     vec2 margin=min(uv,1.-uv);
     float inside=smoothstep(0.,.043,min(margin.x,margin.y));
     bank=mix(bank,texture2D(uMirror,clamp(uv,.001,.999)).rgb,inside);
    }
    vec3 water;
    float occlusion=0.;
    #ifdef POOL
     vec2 bed=(p-grad*1.36-v.xz*.62)*6.5;
     vec2 tile=abs(fract(bed)-.5);
     float grout=smoothstep(.435,.502,max(tile.x,tile.y));
     vec2 rays=bed*1.48+sin(bed.yx*.72+t)+swell*3.5;
     float caustic=pow(1.-abs(.5*sin(rays.x-t)+.5*sin(rays.y+.48*t)),6.);
     water=mix(vec3(.007,.171,.251),vec3(.047,.614,.685),hash(floor(bed))*.28+grout*.39+.45*caustic);
     tint+=vec3(.03,.13,.16)*(1.-uLight);
    #else
     float depth=smoothstep(25.,45.,p.y+2.*(swell.y-.5));
     water=mix(vec3(.013,.185,.194),vec3(.004,.051,.087),depth);
     water=mix(water,vec3(.31,.44,.309),beach*(1.-smoothstep(-.3,3.18,sand)));
     water=mix(water,vec3(.36,.291,.18),beach*(1.-smoothstep(-.14,.56,sand)));
     water*=.72+.44*h+.34*swell.y;
     water+=vec3(.018,.146,.127)*max(0.,crest*3.8)*(.46+.54*uLight);
     // Project the deck and the flared hull onto the moving water. Keep the
     // reflected bank intact. Only direct sky glints and the water below
     // the surface lose light in the shadow.
     if(boat.x<300.){
      vec2 sunOffset=uSun.xz/max(.193,uSun.y);
      vec2 bridge=p+sunOffset*(9.63-wp.y)-vec2(10.,91.);
      float crossDist=abs(dot(bridge,vec2(-.14548,.98936)));
      float under=1.-smoothstep(2.34,3.39,crossDist+.19*(swell.x-.5));
      vec2 deck=local+sunOffset*(1.24-wp.y);
      vec2 hull=abs(vec2(dot(deck,boat.zw),dot(deck,vec2(-boat.w,boat.z))));
      float radius=2.44-.98*smoothstep(5.3,9.45,hull.x);
      float keelShade=1.-smoothstep(-.35,.63,max(hull.x-9.,hull.y-radius));
      occlusion=max(under,keelShade)*(.24+.76*smoothstep(.023,.254,uSun.y))*(1.-.82*uCloud);
      occlusion=max(occlusion,contact);
      water*=(1.-.51*occlusion)*(1.-.56*contact);
     }
    #endif
    vec3 col=mix(water*tint,bank,.1+.805*fresnel);
    float light=max(0.,dot(reflected,uSun));
    float glint=pow(light,342.)*2.25+pow(light,26.)*.172;
    col+=glint*mix(vec3(.26,.41,.71),vec3(1.,.85,.59),uLight)*(1.-uCloud)*(1.-occlusion);
    col=mix(col,vec3(.76,.89,.91)*tint,clamp(foam,0.,.87));
    #ifndef POOL
     col*=1.-.55*contact;
     float dark=1.-smoothstep(.04,.41,uLight);
     col+=vec3(.011,.117,.169)*spume*dark;
     if(afterglow.w>.001){
      vec2 q=(p-afterglow.xy)*afterglow.z;
      float edge=max(abs(q.x-.5),abs(q.y-.5));
      if(edge<.496){
       vec2 drift=(swell-.5)*.32+micro*.49+vec2(h-.5,fine-.5)*.119;
       float flux=texture2D(traces,q+drift*afterglow.z).r;
       float energy=flux*(1.-smoothstep(.417,.492,edge))*afterglow.w;
       // Bright grains fade out before they shrink below one pixel.
       // Advect them with the swell instead of tying them to the camera.
       vec2 cell=(p+.112*(swell-.5)+.008*micro)*28.;
       vec2 key=floor(cell);
       vec2 r=fract(cell)-.5+.59*(vec2(hash(key),hash(key+8.44))-.5);
       float sampleSize=max(.048,length(fwidth(cell))*.44);
       float dust=1.-smoothstep(.033,.106+sampleSize,length(r));
       float lit=smoothstep(.72,.889,hash(key+4.9))*(1.-smoothstep(.25,.798,sampleSize));
       float salt=noise(a*vec2(21.9,14.331)+swell*2.51-t*.79);
       float s=.19*h+.38*fine+.43*salt;
       float flash=smoothstep(.596,.821,s)*smoothstep(.05,.598,energy);
       float glower=energy*(.132+.741*s)+.33*flash;
       vec3 glow=mix(vec3(.001,.113,.621),vec3(.013,.933,.83),s);
       vec3 grains=vec3(.196,1.41,1.7)*dust*lit*smoothstep(.051,.432,energy);
       col+=(glow*glower+grains)*(1.-contact);
      }
     }
    #endif
    gl_FragColor=vec4(col,coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 return material
}
