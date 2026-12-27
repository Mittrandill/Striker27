// The harbour and pools sample the same cached district shadows. Only
// the channel uses the outer hills, beach profile and coastal lamps.
import {bankOcclusion} from './ridge-shadows.js'
import {seaLadders} from './waves.js'
import {landing} from './voyage.js'
import {buoys} from './open-water.js'
import {lanternRock} from './kayak.js'
import {lineFloats} from './swim-line.js'

export const shoreline=/* glsl */`
 #if defined(DETAIL) && (defined(HARBOUR) || defined(POOL))
  #include <packing>
   uniform mat4 bankMatrix;
   uniform sampler2D bankDepth;
   uniform float bankTexel;
   float coastShade(vec3 at){
    vec3 p=(bankMatrix*vec4(at,1.)).xyz;
    float edge=max(abs(p.x-.5),abs(p.y-.5));
    if(edge>.49||p.z<=0.||p.z>=1.)return 0.;
    vec2 d=bankTexel*vec2(.94,.41);
    float z=p.z-.00045;
    float total=step(unpackRGBAToDepth(texture2D(bankDepth,p.xy+d)),z)
      +step(unpackRGBAToDepth(texture2D(bankDepth,p.xy-d)),z)
      +step(unpackRGBAToDepth(texture2D(bankDepth,p.xy+vec2(d.y,-d.x))),z)
      +step(unpackRGBAToDepth(texture2D(bankDepth,p.xy+vec2(-d.y,d.x))),z);
    return total*.25*(1.-smoothstep(.35,.49,edge));
   }
 #endif
 #ifdef HARBOUR
  uniform sampler2D seaFloor,foamMap,cliffs;
  uniform vec2 boundary[${lineFloats}];
  uniform float uTrial;
  uniform highp sampler3D streetFlux;
  uniform float streetLevel;
  uniform vec3 lampMin,lampExtent;
  #ifdef DETAIL
   ${bankOcclusion}
  #endif
  float cove(vec2 p){
   return p.y-30.4-1.04*sin(.37*p.x)-.49*sin(.72*p.x);
  }
  float bedDepth(vec2 p,float d){
   if(d>=0.)return .12*d+.016*d*d;
   float m=max(0.,1.+d/8.2);
   float edge=clamp(min(p.x+57.5,-27.5-p.x)*.55,0.,1.);
   float ripple=.078+.05*sin(p.x*.83+p.y*1.23)+.047*sin(p.x*1.32-p.y*.54);
   return .492*(m*m-1.)-edge*ripple*(1.-m);
  }
  // Position of the grab rails, jetty piles and wet edge of the quay.
  float supports(vec2 p){
   vec3 approach=abs(vec3(p.x)-vec3(${seaLadders.map(x=>x.toFixed(3)).join(',')}));
   float ladder=length(vec2(abs(min(approach.x,min(approach.y,approach.z))-.749),p.y-26.269))-.039;
   vec2 jetty=abs(p-vec2(${landing.x},27.652))-vec2(1.464,1.332);
   return min(ladder,length(jetty)-.154);
  }
  float lace(vec2 pos,vec2 drift,float t,float shape){
   vec2 advect=pos+drift*.14+vec2(-.038*t,.149*t);
   vec4 cells=texture2D(foamMap,advect*vec2(1.67,2.54));
   vec4 mist=texture2D(foamMap,mat2(4.14,-2.19,2.19,4.14)*advect-drift*.142);
   float bubbles=1.-smoothstep(.043,.158,abs(cells.g-.237-.1*mist.r));
   float filament=cells.r*.631+mist.r*.59+.29*bubbles;
   float density=shape+.374*mist.a+.38*cells.b+.373*filament;
   return clamp(.016+.824*smoothstep(.831,1.47,density)+.173*filament,0.,1.);
  }
  // Two crossed, drifting ridge fields focus sunlight on the sand.
  float dancingLight(vec2 base,vec2 flow,float t){
   vec2 uv=base*.424+flow*.19+vec2(.024,-.031)*t;
   vec2 stretch=mat2(-.355,.914,.914,.355)*uv+vec2(-.015*t,.009*t);
   vec4 a=texture2D(foamMap,uv+.061*sin(uv.yx*8.7+t*.49));
   vec4 b=texture2D(foamMap,stretch*1.326+flow*.069+a.g*.089);
   return a.r*.56+b.r*.48+2.1*a.r*b.r;
  }
 #endif
`

export const breaker=/* glsl */`
 #ifdef HARBOUR
  float beach=smoothstep(-57.81,-56.63,p.x)*(1.-smoothstep(-28.56,-27.249,p.x));
  float sand=cove(p);
  float wall=(1.-beach)*smoothstep(-67.,-64.,p.x)*(1.-smoothstep(166.,168.,p.x));
  float quay=p.y-25.835;
  float post=supports(p);
  float rock=length(vec2(abs(p.x+42.5)-15.,max(.0,p.y-31.319)))-.467+.113*sin(9.13*p.y);
  float bluffs=9.;
  float lateral=abs(p.x-10.);
  if(lateral>83.&&p.y>36.&&p.y<150.){
   vec2 id=vec2((p.y-35.)/116.,p.x<10.?.25:.75);
   bluffs=86.+23.*texture2D(cliffs,id).r-lateral;
  }
  float contactRock=exp(-max(.0,rock)*4.69);
  float atFloat=0.;
  if(p.y>37.&&p.y<50.8&&p.x>-54.&&p.x<56.){
   int j=int(clamp(floor((p.x+56.8)/2.77+.5),2.,${lineFloats-1}.));
   vec2 centre=p.y<44.29?boundary[0]:p.y<47.67?boundary[1]:boundary[j];
   vec2 delta=p-centre;
   float r=length(delta);
   float edge=r-.184;
   if(uTrial>.5){
    ${buoys.map(({x,z})=>`{
     vec2 d=p-vec2(${x.toFixed(3)},${z.toFixed(3)});
     if(length(d)-.493<edge){delta=d;r=length(d);edge=r-.493;}
    }`).join('\n')}
   }
   if(edge<1.1){
    float pulse=exp(-max(.0,edge)*3.711);
    float ring=26.*edge-3.985*uClock+.81*h;
    grad+=delta/max(.01,r)*pulse*(.053+.057*uWind)*cos(ring);
    atFloat=pulse*pulse;
    foam+=.375*atFloat*smoothstep(.38,.79,fine+.286*h+.18*sin(ring));
   }
  }
  float chop=.36*swell.x+.27*h+.37*fine;
  float basin=mix(1.22+.179*max(0.,quay),bedDepth(p,sand),beach);
  float layer=basin+crest;
  vec2 drift=swell-.5+micro*.29;
  float shelf=1.-smoothstep(14.,56.,dist);
  if(beach>.001&&sand<4.6&&p.y>25.){
   float holes=noise(p*vec2(3.71,5.81)+drift*2.316+vec2(.16,.913)*t);
   float front=layer+.092*(chop-.5)+.039*(holes-.5);
   coverage=mix(1.,smoothstep(.001,.051,front),beach);
   float lobe=front-.056-.019*sin(.9*p.x+t*1.7)-.034*(h-.5);
   float white=1.-smoothstep(.014,.088+.052*uWind,abs(lobe));
   float lacework=lace(p,drift,t,.237*white+.482*chop+.516*holes-.14);
   float ribbon=1.-smoothstep(.002,.024,abs(lobe+.027+.032*(fine-.5)+.029*(holes-.5)));
   float running=exp(-12.*abs(lobe-.167-.041*sin(1.62*p.x+1.8*t)));
   float breaker=smoothstep(.001,.089,crest+.062*(chop-.427))*(1.-smoothstep(.07,.74,layer));
   float laceMix=mix(.424*chop+.254*holes+.082,lacework,shelf);
   foam+=beach*(white*laceMix*.916+.46*ribbon*holes+.297*running*laceMix+.372*breaker*laceMix);
   grad*=mix(1.,.465+.54*smoothstep(.04,.57,layer),beach);
  }
  if(abs(bluffs)<3.1){
   float push=.19*sin(.653*p.y-1.87*t)+.36*(swell.x-.5)+.09*(fine-.5);
   float distEdge=abs(bluffs-.169-push);
   float curl=sin(9.*bluffs-3.1*t+4.*h);
   float band=exp(-distEdge*1.779)*(.66+.21*curl+.4*h);
   float fade=smoothstep(39.,47.,p.y)*(1.-smoothstep(137.,148.,p.y));
   contactRock=max(contactRock,.834*exp(-distEdge*2.32)*fade);
   grad.x+=.092*curl*band;
   foam+=fade*band*(.29+.799*lace(p,drift,t,.68*chop+.441*band));
  }
  if(rock<1.31){
   float whorl=sin(16.*rock-3.064*t+h);
   grad+=.071*contactRock*vec2(whorl,swell.x-.5);
   foam+=.526*contactRock*lace(p,drift,t,.236+.623*chop+.12*whorl);
  }
  if(wall>.001&&quay<4.1){
   float edge=min(post,abs(quay));
   float run=abs(edge-.09+.038*sin(t*2.1+p.x)+.12*(chop-.5));
   float fringe=exp(-run*4.01)*(.46+.34*uWind+.23*h);
   if(fringe>.01){
    float spray=lace(p,drift,t,.43*fringe+.81*chop);
    foam+=wall*fringe*(.126+.71*spray);
   }
   vec2 outDir=vec2(.16*(swell.x-.5),1.);
   grad+=.086*wall*outDir*sin(19.*edge-t*4.31+2.16*chop)*exp(-edge*1.97);
  }
  foam+=smoothstep(.083,.24,crest)*smoothstep(.51,.86,h)*uWind*(.6+.46*fine);
 #endif
`

export const seaFloor=/* glsl */`
 #ifdef HARBOUR
  tint=mix(vec3(.062,.118,.209),vec3(1.),uLight);
  tint*=mix(vec3(1.),vec3(1.057,.819,.696),uDusk);
  tint*=1.-.466*uCloud;
  // Geometry away from the shore is not tessellated at the scale of
  // sand grains. Trace the refracted ray against the analytic foreshore.
  float depth=smoothstep(27.,51.,p.y+.97*(swell.y-.5));
  vec3 scattered=mix(vec3(.015,.164,.159),vec3(.003,.041,.074),depth);
  scattered*=.963+.14*h+.123*swell.y;
  scattered+=vec3(.007,.118,.106)*max(0.,crest*3.34)*(.61+.39*uLight);
  if(bluffs<8.92){
   float shoal=(1.-smoothstep(-.72,7.4,bluffs+swell.y))*smoothstep(39.,48.,p.y)*(1.-smoothstep(136.,146.,p.y));
   scattered=mix(scattered,vec3(.026,.208,.181)*(.68+.47*h+.27*fine),shoal*.812);
  }
  water=scattered;
  water*=1.-.51*atFloat;
  float edge=min(post,quay);
  float shadow=0.;
  #ifdef DETAIL
   if(wall>.001&&quay<9.)shadow=coastShade(wp)*(.953-.764*uCloud);
   if(p.y>29.&&uLight>.04){
    float spans=ridgeOcclusion(wp);
    occlusion=max(occlusion,spans*(.949-.87*uCloud));
   }
  #endif
  if(p.y<48.&&dist<64.){
   vec3 ray=refract(-v,n,.75188);
   vec2 bent=ray.xz/max(.457,-ray.y);
   vec2 floorP=p+bent*max(.0,layer);
   float d0=bedDepth(floorP,cove(floorP));
   float thickness=max(.0,mix(layer,d0+crest,.773*beach));
   floorP=p+bent*thickness;
   float trail=thickness*max(1.,1./max(.457,-ray.y));
   vec2 flow=swell-.5;
   vec3 albedo=texture2D(seaFloor,mat2(.204,.063,-.063,.204)*floorP+flow*.013).rgb;
   vec4 sandGrit=texture2D(foamMap,floorP*.99);
   float strand=.72+.21*sandGrit.a+.15*sandGrit.g;
   float waves=sin(floorP.y*29.+4.37*sin(.92*floorP.x+floorP.y)+2.36*albedo.r);
   vec3 sandbed=vec3(.356,.304,.207)*strand*(1.+.067*waves)+.27*albedo;
   vec3 rocks=albedo*vec3(1.21,1.81,1.69)+vec3(.043,.086,.082);
   float trench=smoothstep(27.,39.,floorP.y-5.21*albedo.g);
   vec3 floorTint=mix(rocks,sandbed,beach*(1.-.571*trench));
   float shimmer=dancingLight(floorP,flow,t)*smoothstep(.015,.29,trail);
   float clear=(1.-.91*uCloud)*smoothstep(.069,.458,uSun.y);
   floorTint*=.93+shimmer*clear*(.28+.63*uLight)*(.577+.54*swell.y);
   // Red light disappears first. A few metres below the swimmer the
   // contribution from the bottom has faded into the blue of the bay.
   vec3 trans=exp(-trail*vec3(1.956,.827,.523));
   trans*=1.-smoothstep(37.,48.,p.y);
   trans*=1.-smoothstep(36.,64.,dist);
   water=mix(scattered,floorTint,trans);
   water+=vec3(.0,.047,.058)*shimmer*clear*trans;
   // Contact shade where the supports enter the sea.
   float ledge=wall*exp(-max(.0,edge)*3.53);
   float pole=wall*exp(-max(.0,post)*6.9);
   float underneath=length(max(abs(p-vec2(${landing.x},27.593))-vec2(1.411,1.743),vec2(0.)));
   shadow=max(shadow,.79*(1.-smoothstep(.0,1.056,underneath)));
   water*=(1.-.62*ledge)*(1.-.63*pole)*(1.-.51*atFloat);
   occlusion=max(occlusion,shadow);
  }
 #else
  float depth=smoothstep(25.,45.,p.y+2.*(swell.y-.5));
  water=mix(vec3(.013,.185,.194),vec3(.004,.051,.087),depth);
  water*=.72+.44*h+.34*swell.y;
  water+=vec3(.018,.146,.127)*max(0.,crest*3.8)*(.46+.54*uLight);
 #endif
`

export const streetReflections=/* glsl */`
 #ifdef HARBOUR
  col*=(1.-.282*atFloat)*(1.-.48*contactRock);
  if(streetLevel>.001){
   // Hit the actual lamps in the reflected scene. Restore some of the
   // luminance of tiny lanterns lost when filtering their glowing glass.
   float amber=max(0.,bank.r-bank.b*.91);
   col+=vec3(1.,.572,.218)*min(amber,1.547)*streetLevel*(.162+.844*fresnel);
   vec2 lighthouse=vec2(${lanternRock.x},${lanternRock.z})-p;
   float gap=length(lighthouse);
   if(gap>1.984&&gap<58.){
    vec2 towards=lighthouse/gap;
    vec2 source=vec2(sin(uClock*.614),cos(uClock*.614));
    float sweep=pow(max(0.,-dot(source,towards)),48.);
    vec3 incoming=normalize(vec3(lighthouse.x,9.534-wp.y,lighthouse.y));
    float angle=max(0.,dot(reflected,incoming));
    float fall=1.-smoothstep(23.,58.,gap);
    float stripe=pow(max(.0,dot(towards,-v.xz)),97.);
    // Small facets and the broad skirt of spray light up in sequence.
    float image=pow(angle,72.)*.13+pow(angle,376.)*1.312;
    float trail=stripe*smoothstep(.414,.871,.72*fine+.593*h-.14)*.079;
    col+=vec3(1.,.573,.167)*(trail+image)*(.137+1.224*sweep)*fall*streetLevel;
   }
   if(p.y<40.||gap<12.){
    vec3 loc=(wp-lampMin)/lampExtent;
    vec4 power=texture(streetFlux,loc);
    if(power.a>.021){
     vec3 source=power.rgb*(2./power.a)-1.;
     float amount=power.a*power.a*streetLevel;
     float shine=max(0.,dot(reflected,source));
     float glimmer=pow(shine,18.)+3.14*pow(shine,127.);
     float glow=.073+.417*glimmer;
     col+=vec3(1.,.516,.186)*amount*glow;
     col+=vec3(.476,.237,.097)*power.a*streetLevel*foam;
    }
   }
  }
 #endif
`
