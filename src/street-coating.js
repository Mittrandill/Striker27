import {bays} from './motor-pool.js'
import {T,finish,quality} from './engine.js'

// Use the UVs of the curved road ribbon. The paint, tyres and repairs stay
// aligned all the way around the circuit, including the join near the port.
const marks=`
  vec2 road=vec2((roadUV.x-.5)*asphalt.x,roadUV.y*circuit);
  float side=abs(road.x);
  float way=road.y;
  float across=min(.12,max(.003,.56*fwidth(road.x)));
  float along=min(.12,max(.003,.56*fwidth(way)));
  float stopAt=circuit;
  for(int k=0;k<STOP_COUNT;k++){
   float d=abs(way-crossings[k]);
   #ifndef EAST_CURVE
    d=min(d,circuit-d);
   #endif
   stopAt=min(stopAt,d);
  }
  float walk=1.-smoothstep(1.936-along,1.952+along,stopAt);
  float band=abs(fract(stopAt/.594+.5)-.5)*.594;
  float crossing=walk*(1.-smoothstep(.162-along,.171+along,band))*(1.-smoothstep(2.995-across,3.012+across,side));
  float stride=circuit/floor(circuit/3.62+.5);
  float interval=abs(fract(way/stride+.5)-.5)*stride;
  float dash=(1.-smoothstep(.598-along,.619+along,interval))*smoothstep(2.37,2.49,stopAt);
  float center=(1.-smoothstep(.033-across,.043+across,side))*dash;
  float margin=1.-smoothstep(.028-across,.04+across,abs(side-asphalt.y));
  #ifdef EAST_CURVE
    if(ground.y>4.82&&ground.y<13.18){
     if(ground.x<44.86){margin=.0;center=.0;}
     if(ground.x>62.48&&ground.x<72.14)center=.0;
     if(road.x<0.&&ground.x>62.72&&ground.x<116.28)margin=.0;
    }
    if(ground.y< -20.1&&road.x>0.&&(abs(ground.x-100.8)<2.82||abs(ground.x-125.)<3.26))margin=.0;
    if(ground.x>66.8&&ground.x<71.45&&ground.y> -9.62&&road.x<0.)margin=.0;
    margin*=1.-walk;
  #else
    if(road.x<0.&&(${bays.map(b=>'abs(way-'+b.d.toFixed(2)+')<'+b.half).join('||')}))margin*=1.-smoothstep(.25-along,.25+along,interval);
    if(ground.x>39.&&ground.y>4.82&&ground.y<13.18)margin=0.;
  #endif
  // Aggregate shows through thin paint before it wears away completely.
  float grit=texture2D(map,vMapUv*1.71+vec2(.407,.14)).g;
  float wear=clamp(.711+grit*1.81+dirt*.331+tide*.191,.29,.987);
  float paint=clamp(crossing+center+margin,0.,1.)*wear;
  float bend=.029*sin(way*.247)+.046*tide;
  float tyre=abs(abs(side-1.662-bend)-.763);
  float rut=(1.-smoothstep(.025,.344,tyre))*(.82+.325*tide);
  // Flaking starts where a tyre crosses the paint and where the binder
  // has worn through to the aggregate. Filter the islands out before
  // they shrink below a pixel and retain only the broad wheel tracks.
  float contact=1.-smoothstep(.025,.223,tyre);
  float closePaint=1.-smoothstep(.009,.069,max(across,along));
  float stripped=texture2D(map,vec2(vMapUv.x*.763,vMapUv.y*.49)+vec2(.118,.372)).r;
  float broken=patches(road*vec2(6.21,3.53)+vec2(.791,1.67));
  float thin=clamp(.154+.68*contact+.36*abs(dirt)+.213*(1.-smoothstep(.0,.034,.176-band))*walk,0.,1.);
  float loss=1.-smoothstep(.033,.102,.66*stripped+.34*grit+.074*(broken-.49));
  paint*=1.-thin*(.125+.68*mix(.146,loss,closePaint));
  float oil=(1.-smoothstep(0.,.247,abs(side-1.67-bend)))*(.49+.48*sin(way*.61+dirt));
  float repair=patches(vec2(floor(road.x*.85+2.25),floor(way*.139)));
  float service=(1.-smoothstep(.0,.067,abs(fract((road.x+.125)*.85)-.5)-.395));
  service*=smoothstep(.73,.85,repair)*(.78+.41*tide);
  float gutter=smoothstep(asphalt.x*.5-.404,asphalt.x*.5-.071,side);
  float shoulder=clamp(.218+.36*dirt+.161*sin(way*1.2)+.094*(broken-.5),.0,.56)*gutter;
  float soot=1.-.28*rut-.19*oil-.24*service-.117*contact;
  diffuseColor.rgb*=soot;
  diffuseColor.rgb+=vec3(.127,.094,.059)*shoulder;
  diffuseColor.rgb*=1.-.6*smoothstep(asphalt.x*.5-.235,asphalt.x*.5-.035,side);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.692,.634,.51)*(.746+1.93*min(.19,grit)),paint);
`
export function streetCoating(length,intersections,east=false){
 const m=finish('road','#a59d99',east?2.346:2.216,length/3.24)
 const compile=m.onBeforeCompile
 m.customProgramCacheKey=()=>'worn-road-'+quality+(east?'-east':'')+'-'+intersections.length
 m.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer)
  if(east)shader.fragmentShader='#define EAST_CURVE\n'+shader.fragmentShader
  shader.uniforms.asphalt={value:east?new T.Vector2(7.6,3.418):new T.Vector2(7.18,3.151)}
  shader.uniforms.circuit={value:length}
  shader.uniforms.crossings={value:new Float32Array(intersections)}
  shader.vertexShader='varying vec2 roadUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   roadUV=uv;
  `)
  shader.fragmentShader='#define STOP_COUNT '+intersections.length+'\nuniform float circuit;uniform vec2 asphalt;uniform float crossings[STOP_COUNT];varying vec2 roadUV;\n'+shader.fragmentShader
   .replace('// AWNING AND GROUND FINISH',marks)
   .replace('// WATER RETENTION','waves+=.11*rut+.24*gutter;')
   .replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     roughnessFactor-=(.095*rut+.079*oil+.105*paint+.046*contact)*(1.-flake);
   `)
 }
 return m
}
