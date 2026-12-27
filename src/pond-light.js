import {T,PI,quality,finish,mesh,scene} from './engine.js'
import {breakerTexture} from './tide-cells.js'
import {air,surfaceWeather} from './weather-surfaces.js'

// Two crossing wave trains, with short waves on top and rings from
// individual drops. Down-weight the short waves along the far edge.
const waterWaves=`
 uniform vec4 air,hydro;
 uniform sampler2D crystals;
 varying vec2 basin;
 vec2 rainDrops(vec2 p,float clock){
   vec2 tile=floor(p);
   float id=fract(sin(dot(tile,vec2(7.926,6.183)))*4826.15);
   vec2 uv=fract(p)-.5+.273*vec2(sin(id*39.31),cos(81.126*id));
   float r=length(uv),age=fract(clock*1.195+id*56.2);
   float d=r-.337*age;
   float pulse=(.5+.5*cos(127.*d))*(1.-smoothstep(.0,.066,abs(d)));
   return uv/max(.01,r)*pulse*(1.-age)*smoothstep(.0,.133,age);
 }
`
const colour=`
 #include <color_fragment>
 vec2 p=basin;
 float time=air.x;
 float reeds=min(5.279-abs(p.x),1.847-abs(p.y));
 float icy=smoothstep(.31,.743,hydro.y)*max(air.w,smoothstep(.37,.641,hydro.y));
 float swell=sin(p.y*4.104-time*1.491+sin(p.x*3.497)+p.x*2.13);
 float roll=cos(p.x*5.741+p.y*2.637+time*1.982);
 float streak=sin(p.y*21.47+p.x*5.181+time*2.15+roll*.57);
 float crossWind=cos(p.x*12.801-p.y*18.593-time*3.305+swell*.84);
 vec2 wave=vec2(swell+.45*crossWind,roll+.79*streak)*(.023+.036*air.y);
 float detail=1.-smoothstep(.026,.114,length(fwidth(p)));
 if(hydro.z>.03)wave+=.193*detail*hydro.z*(rainDrops(p*1.867,time)+rainDrops(p*2.773,time*.841));
 wave*=1.-icy;
 float margin=1.-smoothstep(.042,.491,reeds);
 diffuseColor.rgb*=1.-.447*margin;
 if(icy>.01){
   vec4 grit=texture2D(crystals,p*1.39);
   vec4 frosty=texture2D(crystals,p*.169+grit.rr*.00247);
   vec4 shallow=texture2D(crystals,p*.324+vec2(-.312,.548));
   float ridge=smoothstep(.23,.81,frosty.r)*(1.-smoothstep(.38,.69,shallow.b));
   float bubbly=1.-smoothstep(.018,.063,grit.g);
   float rime=clamp(frosty.g*.313+shallow.g*.357+grit.a*.174+.371*margin+ridge*.63+.7*bubbly,0.,1.);
   vec3 sheet=mix(vec3(.095,.318,.354),vec3(.712,.874,.886),rime);
   diffuseColor.rgb=mix(diffuseColor.rgb,sheet,icy);
 }
 diffuseColor.a=.222+icy*.756;
`
const reflected=`
 vec4 plane=slabReflected*vec4(point,1.);
 vec2 centre=plane.xy/max(.01,plane.w)*.5+.5;
 vec2 uv=centre+(viewMatrix*vec4(wave.x,0.,wave.y,0.)).xy*.146;
 float inside=1.-smoothstep(.442,.493,max(abs(uv.x-.5),abs(uv.y-.5)));
 vec3 view=textureLod(slabImage,clamp(uv,.0,1.),.354+.62*air.y+icy*2.6).rgb;
 float weight=(1.-icy*.692)*inside*slabLive;
 outgoingLight=mix(outgoingLight,min(view,vec3(4.21)),weight*(.362+.616*fresnel));
 diffuseColor.a+=weight*(.141+.59*fresnel);
`
export function lilyWater(q,x,z,y){
 const m=new T.MeshStandardMaterial({
  color:'#20716b',transparent:true,opacity:.46,roughness:.229,metalness:.048,
  depthWrite:false,side:T.FrontSide,envMapIntensity:.393
 })
 const live=quality&&scene.userData.polish
 m.customProgramCacheKey=()=>live?'lily-mirror':'lily'
 m.onBeforeCompile=s=>{
  s.uniforms.air=air;s.uniforms.hydro=surfaceWeather;s.uniforms.crystals={value:breakerTexture()}
  s.vertexShader='varying vec2 basin;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   basin=position.xz;
  `)
  s.fragmentShader=waterWaves+s.fragmentShader.replace('#include <color_fragment>',colour)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(normal+mat3(viewMatrix)*vec3(wave.x,0.,wave.y));
   `)
   .replace('#include <opaque_fragment>',`
    vec3 point=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec3 eye=normalize(cameraPosition-point);
    float fresnel=pow(1.-clamp(eye.y+.5*dot(eye.xz,wave),.0,1.),3.12);
    ${live?reflected:''}
    diffuseColor.a=min(1.,diffuseColor.a);
    float glints=pow(clamp(dot(wave,vec2(-4.897,8.47)),.0,1.),8.);
    outgoingLight+=vec3(.71,.856,.782)*glints*detail*hydro.w*.388;
    #include <opaque_fragment>
   `)
 }
 const geometry=new T.PlaneGeometry(10.572,3.716).rotateX(-PI/2)
 const surface=mesh(q,geometry,m,0,y,0,false)
 if(live){
  const box=new T.Box3(new T.Vector3(x-5.286,y-.03,z-1.858),new T.Vector3(x+5.286,y+.03,z+1.858))
  live.registerPool(m,box,y)
 }
 surface.renderOrder=1
}

export function pondBed(){
 const base=finish('tesserae','#80aea3',5.36,1.862)
 const m=base.clone()
 m.customProgramCacheKey=()=>'lily-bed-'+quality
 m.onBeforeCompile=s=>{
  base.onBeforeCompile.call(m,s)
  s.uniforms.clock=air;s.uniforms.hydro=surfaceWeather
  s.fragmentShader='uniform vec4 clock,hydro;\n'+s.fragmentShader.replace('// AWNING AND GROUND FINISH',`
   vec2 waterPt=ground*vec2(9.682,11.321);
   float t=clock.x*.626;
   float u=cos(waterPt.x+cos(waterPt.y+t)+t)+sin(waterPt.y*.686-waterPt.x*.321-t);
   float v=sin(waterPt.y+cos(waterPt.x*.821-t)+t)+cos(waterPt.y*.412+waterPt.x*.547+t);
   float luminance=pow(max(.0,1.-abs(u+v)),5.)+pow(max(.0,1.-abs(v-u)),8.);
   diffuseColor.rgb*=vec3(.173,.454,.411)*(1.+.873*luminance*hydro.w);
  `)
 }
 return m
}
