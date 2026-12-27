import {group,box,floor,finish,batch,quality} from './engine.js'
import {drain} from './street-fittings.js'

// Strokes and wheel marks sit within the concrete finish, so the aggregate
// and rain remain visible through the paint. Local Y points towards the bay.
const apron=`
 vec2 lane=ground-vec2(82.,-2.25);
 vec2 pad=abs(lane);
 float edge=max(pad.x-6.745,pad.y-.728);
 vec2 pixel=max(vec2(.002),min(vec2(.121),fwidth(lane)*.565));
 vec2 cuts=vec2(3.748,3.157);
 vec2 grid=lane/cuts+.5;
 vec2 joints=abs(fract(grid)-.5)*cuts;
 vec2 gap=1.-smoothstep(.006-pixel,.013+pixel,joints);
 float grain=texture2D(map,vMapUv*1.826+vec2(.153,1.912)).g;
 float dirtScale=(grain-.12)*.433+tide*.051;
 float panelTone=patches(floor(grid)*.619)-.5;
 float track=abs(pad.y-2.672-.023*sin(lane.x*.79)-.102*tide);
 float inLane=1.-smoothstep(7.8,11.8,pad.x);
 float tyres=1.-smoothstep(.035,.182,abs(track-.782));
 float service=abs(ground.x-104.);
 float garage=1.-smoothstep(2.27,5.186,abs(ground.y+4.51));
 float approach=1.-smoothstep(.055,.257,abs(service-.794-.105*tide));
 float rubber=max(tyres*inLane,approach*garage)*(.76+.4*dirt);
 float stainMap=patches(lane*1.53)*.746+patches(lane*4.33)*.217+.12*tide;
 float leak=max(inLane*(1.-smoothstep(.09,.418,track)),garage*(1.-smoothstep(.064,.55,service)));
 float slick=smoothstep(.353,.678,stainMap)*leak;
 float seams=max(gap.x,gap.y);
 vec3 concrete=diffuseColor.rgb;
 concrete*=.913+ .197*panelTone+.168*dirt+.132*tide+dirtScale;
 float island=1.-smoothstep(.043,.33,edge);
 concrete*=1.-.18*rubber-.427*slick-.25*island;
 float collar=abs(edge-.213);
 float line=(1.-smoothstep(.023-pixel.y,.044+pixel.y,collar));
 float warning=smoothstep(.18,.22,edge)*(1.-smoothstep(.593,.651,edge));
 float stripes=.5-abs(fract((pad.x+lane.y)*2.064)-.5);
 line+=warning*(1.-smoothstep(.21-pixel.y*2.,.23+pixel.y*2.,stripes))*(1.-smoothstep(.63,.75,pad.y));
 line=max(line,garage*(1.-smoothstep(.038-pixel.x,.056+pixel.x,abs(service-1.84))));
 for(int i=0;i<2;i++){
  float mark=abs(lane.x-6.*float(i)+3.);
  line=max(line,(1.-smoothstep(2.377-pixel.x,2.391+pixel.x,mark))*(1.-smoothstep(.031-pixel.y,.054+pixel.y,abs(pad.y-4.19))));
 }
 float flakePaint=clamp(.636+grain*1.13+dirt*.41+tide*.11,.19,1.);
 float ink=clamp(line,0.,1.)*flakePaint;
 diffuseColor.rgb=mix(concrete,vec3(.912,.504,.067)*(.91+dirtScale),ink);
 diffuseColor.rgb*=1.-.614*seams;
`

export function forecourt(p){
 const slab=finish('brushed','#e4dfdd',13.71,7.55),compile=slab.onBeforeCompile
 slab.customProgramCacheKey=()=>'service-apron-'+quality
 slab.onBeforeCompile=(s,r)=>{
  compile.call(slab,s,r)
  s.fragmentShader=s.fragmentShader
   .replace('// AWNING AND GROUND FINISH',apron)
   .replace('// WATER RETENTION','waves+=.141*rubber+.258*slick+.22*seams;')
   .replace('#include <metalnessmap_fragment>',`
    #include <metalnessmap_fragment>
    roughnessFactor=max(.092,roughnessFactor-.142*rubber-.243*slick-.135*ink);
   `)
 }
 floor(p,46.12,25.39,93,-.012,-7.263,slab)
 const q=group(p)
 for(let i=-4;i<=4;i++)drain(q,{x:104+i*.683,z:-5.645,yaw:0},.002)
 for(let i=-1;i<=1;i++)for(const s of [-1,1])drain(q,{x:82+s*7.933,z:-2.25+i*.679,yaw:Math.PI/2},.002)
 for(const s of [-1,1]){
  box(q,6.146,.013,.024,104,-.006,-5.649+s*.146,finish('oxide','#e1dcce')).castShadow=false
 }
 batch(q)
}
