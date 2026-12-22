import * as T from 'three'
import clear from '../maps/sky-day.jpg'
import grey from '../maps/sky-storm.jpg'
import evening from '../maps/sky-sunset.jpg'
import moon from '../maps/sky-moon.jpg'

const cache=new Map()
function skyMap(src){
 if(!cache.has(src)){
  const map=new T.TextureLoader().load(src)
  map.wrapS=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
  cache.set(src,map)
 }
 return cache.get(src)
}

export function sky(scene){
 const u={sun:{value:new T.Vector3()},luna:{value:new T.Vector3()},level:{value:1},twilight:{value:0},
  cloud:{value:0},wind:{value:0},phase:{value:0},flash:{value:0},bolt:{value:.3},
  dayMap:{value:skyMap(clear)},cloudMap:{value:skyMap(grey)},duskMap:{value:skyMap(evening)},
  moonMap:{value:skyMap(moon)}}
 const mat=new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,

  vertexShader:`varying vec3 ray;
  void main(){
   ray=position;
   gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
  }`,
  fragmentShader:`varying vec3 ray;
  uniform sampler2D dayMap,cloudMap,duskMap,moonMap;
  uniform vec3 sun,luna;
  uniform float level,twilight,cloud,wind,phase,flash,bolt;
  const float PI=3.14159265;
  float hash(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float strike(float h,float seed){
   float edge=0.,freq=4.;
   for(int i=0;i<6;i++){
    edge+=(noise(vec2(seed,h*freq))-.5)*.51/freq;
    freq*=2.55;
   }
   return edge;
  }
  void main(){
   vec3 d=normalize(ray);
   float alt=asin(d.y)/PI,az=atan(d.x,d.z)/(2.*PI);
   float horizon=smoothstep(-.04,.31,d.y);
   vec2 sphere=vec2(az+.5,.5+max(.001,alt));
   // The longitude wraps once at due north. Keep the texture footprint
   // local there instead of sampling the last mip across a full turn.
   vec2 dx=dFdx(sphere),dy=dFdy(sphere);
   dx.x-=round(dx.x);dy.x-=round(dy.x);
   vec3 a=textureGrad(dayMap,sphere+vec2(wind*.00115,0.),dx,dy).rgb;
   vec3 b=textureGrad(cloudMap,sphere+vec2(wind*.0026+.23,0.),dx,dy).rgb;
   vec3 e=textureGrad(duskMap,sphere+vec2(.1,0.),dx,dy).rgb;
   float grey=dot(b,vec3(.22,.69,.09));
   vec3 storm=vec3(.28,.39,.52)*(.13+1.44*pow(grey,1.45));
   float cover=smoothstep(.22,.98,cloud);
   float haze=1.-horizon;
   float toward=max(.0,dot(sun,d));
   float high=pow(max(d.y,0.),.54);
   vec3 vault=mix(vec3(.46,.69,.96),vec3(.021,.127,.43),high);
   // Recover cloud contrast from the linear photograph. Thin upper clouds
   // move on a different wind layer to the main cumulus bank.
   float cotton=smoothstep(.105,.55,a.r);
   vec3 day=mix(vault*.68+a*vec3(.38,.48,.54),a*vec3(1.43,1.51,1.59),cotton);
   day+=vec3(.17,.19,.205)*smoothstep(.28,.73,grey)*(1.-cotton)*horizon;
   day=mix(day,vec3(.74,.84,.96),.37*haze);
   vec3 warm=mix(e*vec3(1.68,1.15,1.13),a*vec3(1.22,.72,.49),.32);
   warm+=vec3(1.,.32,.073)*(.15+.78*pow(toward,8.))*haze;
   day=mix(day,warm,twilight);
   day=mix(day,storm,cover);
   vec3 night=mix(vec3(.053,.089,.165),vec3(.004,.012,.046),horizon);
   night+=b*vec3(.037,.061,.1)*cloud;
   vec3 col=mix(night,day,level);
   float disc=length(d-sun);
   col+=vec3(1.,.76,.44)*(1.-cover)*level*(6.*(1.-smoothstep(.019,.023,disc))+.065/(.011+disc*disc*11.));
   float dark=1.-level;
   vec2 stars=vec2(az*2.,alt)*449.;
   float mag=hash(floor(stars));
   col+=vec3(1.,.95,.87)*dark*(1.-cover)*horizon*step(.991,mag)*
        (1.-smoothstep(.022,.23,length(fract(stars)-.5)))*(.14+2.*hash(floor(stars)+8.));
   float distanceMoon=length(d-luna);
   if(distanceMoon<.42){
    vec3 side=normalize(cross(luna,vec3(0.,1.,0.))),up=cross(side,luna);
    vec2 p=vec2(dot(side,d),dot(up,d))/.046;
    float r=dot(p,p);
    vec3 n=vec3(p,sqrt(max(0.,1.-r)));
    vec2 lunarUV=vec2(.5+atan(n.x,n.z)/(2.*PI),.5+asin(clamp(n.y,-1.,1.))/PI);
    vec3 rock=texture2D(moonMap,lunarUV).rgb;
    float lit=smoothstep(-.04,.055,dot(n,vec3(sin(phase),.09,cos(phase))));
    vec3 face=vec3(.032,.056,.091)+lit*(vec3(.41,.52,.68)+rock*6.1);
    float visible=(1.-cover)*dark;
    col=mix(col,face,visible*(1.-smoothstep(.95,1.04,r)));
    col+=vec3(.12,.21,.34)*visible*(1.-smoothstep(.18,.416,distanceMoon))*(.55+.45*cos(phase))/(1.+r*.51);
   }
   if(flash>.01){
    float h=d.y;
    float x=atan(d.x,d.z)-bolt;
    float offset=strike(h,bolt*34.);
    float dist=abs(x+offset+.12*h);
    float strand=abs(x+.48*(h-.29)+strike(h+2.,bolt*17.)+strike(.29,bolt*34.)-strike(2.29,bolt*17.)+.035);
    if(h<.29&&h>.14)dist=min(dist,strand*1.78);
    float energy=smoothstep(.01,.14,h)*(1.-smoothstep(.46,.81,h));
    col+=flash*vec3(.55,.69,1.)*(.28+energy*(.012/(dist+.0014)+.76*exp(-abs(x)*5.)));
   }
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})
 const dome=new T.Mesh(new T.SphereGeometry(10,40,22),mat)
 dome.frustumCulled=false;dome.renderOrder=100
 dome.layers.enable(2);scene.add(dome)
 return (v,w)=>{
  u.wind.value=w.windOffset;u.cloud.value=v.cloud;u.level.value=v.daylight
  u.twilight.value=v.dusk;u.phase.value=v.phase
  u.sun.value.set(v.sunX*.9,v.sunY*.88,.52).normalize()
  u.luna.value.set(-v.sunX*.54,.18+.36*Math.max(0,-v.sunY),1).normalize()
  scene.userData.water?.sun.value.copy(v.daylight>.15?u.sun.value:u.luna.value)
  u.flash.value=w.lightning
  u.bolt.value=.22+.37*Math.sin(Math.floor(w.age*.07)*6.9)
 }
}
