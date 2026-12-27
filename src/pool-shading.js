// Follow a refracted ray inside the tiled basin. At a shallow angle the
// ray reaches a wall before the floor, so the waterline motif stays on
// the coping while the caustics move across the wall below it.
export const poolFloor=/* glsl */`
 vec2 halfSpan=poolFrame.zw;
 vec2 origin=clamp(p-poolFrame.xy,-halfSpan,halfSpan);
 vec3 ray=refract(-v,n,.7502);
 float bottom=(1.417+crest)/max(.17,-ray.y);
 vec2 walls=(halfSpan-origin*sign(ray.xz))/max(vec2(.0001),abs(ray.xz));
 float path=min(bottom,min(walls.x,walls.y));
 vec2 hit=origin+ray.xz*path;
 float depth=max(0.,-ray.y*path-crest);
 float side=1.-step(bottom,min(walls.x,walls.y));
 float wallX=1.-step(walls.y,walls.x);
 vec2 st=mix(hit,vec2(mix(hit.x,hit.y,wallX),depth),side);
 // A 15 cm grid, with a second navy course and a patterned border.
 vec2 cells=(st+vec2(3.34,.029))*(1./.152);
 vec2 footprint=clamp(fwidth(cells),.011,1.);
 vec2 segment=abs(fract(cells)-.5);
 vec2 mortar=smoothstep(.458-.39*footprint,.499+.166*footprint,segment);
 float visible=1.-smoothstep(.207,1.03,max(footprint.x,footprint.y));
 float grout=mix(.107,max(mortar.x,mortar.y),visible);
 vec2 gap=halfSpan-abs(hit);
 float edge=mix(min(gap.x,gap.y),depth,side);
 float border=1.-smoothstep(.209,.243,abs(edge-.317));
 float diamond=abs(fract(cells.x)-.5)+abs(fract(cells.y)-.5);
 float motif=(1.-smoothstep(.246,.313,diamond))*visible;
 float tone=mix(.5,hash(floor(cells)),visible);
 vec3 ceramic=mix(vec3(.183,.658,.692),vec3(.557,.916,.864),tone);
 ceramic=mix(ceramic,vec3(.016,.214,.339)+motif*vec3(.207,.471,.382),border*.85);
 ceramic=mix(ceramic,vec3(.936,.981,.921),grout*.831);
 vec2 phaseUV=hit+depth*vec2(.127,.187)+.328*swell;
 float lightWave=sin(phaseUV.x*13.17+2.37*t+2.27*sin(phaseUV.y*9.81+1.61*t));
 float crossWave=sin(phaseUV.y*18.71+3.88*phaseUV.x-2.47*t+2.19*cos(phaseUV.x*6.25-1.107*t));
 float caustic=pow(1.-abs(.52*lightWave+.48*crossWave),5.41);
 float rim=min(halfSpan.x-abs(origin.x),halfSpan.y-abs(origin.y));
 float lip=1.-smoothstep(.003,.114,rim);
 float sun=uLight*(1.-.92*uCloud);
 #ifdef DETAIL
   vec3 surfacePoint=vec3(hit.x+poolFrame.x,wp.y,hit.y+poolFrame.y);
   surfacePoint.xz+=uSun.xz*depth*.688;
   occlusion=coastShade(surfacePoint);
 #endif
 sun*=1.-occlusion;
 vec3 transmittance=exp(-path*vec3(1.151,.448,.287));
 vec3 scattered=vec3(.018,.287,.327)*(1.-transmittance);
 float seams=.632+.368*smoothstep(.01,.239,mix(edge,1.417-depth,side));
 float illumination=.48+.481*sun+(.034+.683*sun)*caustic*detail;
 water=(ceramic*transmittance*illumination+scattered)*seams*(1.-.37*side);
 // Four submerged, flush lamp lenses. Their falloff follows the path
 // to the actual tile, not the horizontal distance from the camera.
 vec2 lamp=vec2(abs(hit.x)-1.57,gap.y);
 float d2=dot(lamp,lamp)+(depth-.466)*(depth-.466);
 float lens=1.-smoothstep(.0029,.0081,d2);
 float beam=(1.-smoothstep(.047,3.17,d2))/(1.+d2*1.317);
 float power=(1.-uLight)*(1.-uLight);
 vec3 rays=(.436+.564*transmittance)*vec3(.203,.844,1.);
 water+=power*rays*(.124+.232*caustic+.984*beam+2.813*lens);
 water*=1.-.627*lip;
 tint+=vec3(.136,.186,.194)*power;
`
