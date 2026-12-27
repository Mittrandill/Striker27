import {T,finish,quality,canvasMat,scene} from './engine.js'

// One single-channel stencil. The white marks in the first four rows
// identify a space. The lower strip contains the pavement symbols.
function bayStencil(){
 const texture=canvasMat(1800,480,g=>{
  g.fillStyle='#000';g.fillRect(0,0,1800,480)
  g.fillStyle=g.strokeStyle='#fff';g.textAlign='center'
  g.font='900 44px Arial'
  for(let i=0;i<4;i++)for(let j=0;j<18;j++){
   if(i===3&&(j===7||j===10))continue
   g.fillText('ABCD'[i]+String(j+1).padStart(2,'0'),50+j*100,47+i*64,82)
  }
  g.save();g.translate(112,368)
  g.lineWidth=13;g.lineCap='round';g.lineJoin='round'
  g.beginPath();g.arc(-16,30,47,.403,4.145);g.stroke()
  g.beginPath();g.arc(-24,-68,15,0,2*Math.PI);g.fill()
  g.beginPath();g.moveTo(-21,-42);g.lineTo(-11,14);g.lineTo(36,14)
  g.lineTo(59,61);g.lineTo(76,55);g.moveTo(-16,-11);g.lineTo(21,-11);g.stroke()
  g.restore()
  g.translate(336,368)
  g.beginPath();g.moveTo(-17,89);g.lineTo(-17,-13);g.lineTo(-65,10)
  g.lineTo(0,-91);g.lineTo(65,10);g.lineTo(17,-13);g.lineTo(17,89);g.fill()
 }).map
 texture.colorSpace=T.NoColorSpace
 texture.anisotropy=4
 return texture
}

const paint=`
 vec2 lane=ground-vec2(114.,-54.);
 vec2 grad=max(fwidth(lane),vec2(.0001)),aa=clamp(.657*grad,.002,.16);
 float grit=texture2D(map,vMapUv*1.697+.031).r;
 float flakePaint=clamp(.452+grit*2.719+dirt*.29+tide*.183,.31,.969);
 // Paired rows share a painted spine. A small asphalt patch between
 // the rollers near the front axle catches rain before the paint does.
 vec2 centre=vec2(lane.x<0.?-28.:28.,lane.y>0.?8.2:-8.2);
 vec2 local=lane-centre;
 float dir=local.y<0.?-1.:1.;
 float indexX=clamp(floor((local.x+13.5)/3.),0.,8.);
 float indexY=(lane.y>0.?0.:2.)+(dir<0.?1.:0.);
 vec2 cell=vec2(local.x+12.-3.*indexX,local.y-dir*2.8)*dir;
 vec2 end=1.-smoothstep(vec2(13.496,5.476)-aa,vec2(13.52,5.517)+aa,abs(local));
 float lines=(1.-smoothstep(.04-aa.x,.057+aa.x,abs(abs(cell.x)-1.5)))*end.y;
 lines=max(lines,(1.-smoothstep(.052-aa.y,.067+aa.y,abs(local.y)))*end.x);
 float strip=1.-smoothstep(.055-aa.x,.078+aa.x,abs(abs(ground.x-116.)-4.));
 strip*=1.-smoothstep(15.632-aa.y,15.672+aa.y,abs(lane.y));
 float seed=patches(vec2(indexX*4.07,indexY*3.113)+centre.xy);
 float slick=length((cell+vec2(dirt*.395,1.21+tide*.97))*vec2(1.2,1.49));
 float spot=(1.-smoothstep(.076,.491+.49*seed,slick))*end.x*end.y*seed;
 float tyre=1.-smoothstep(.039,.205,abs(abs(cell.x-.076*dirt)-.782));
 float drive=abs(abs(lane.y+.066*tide)-1.299);
 float trace=1.-smoothstep(.04,.227,abs(drive-.789));
 float entrances=min(abs(ground.x-100.82),abs(ground.x-125.));
 float entry=(1.-smoothstep(.025,.21,abs(abs(entrances-1.155)-.777)))*smoothstep(-3.,4.,lane.y);
 float rubber=max(max(tyre*end.x*end.y*.72,trace),entry);
 float shoulder=smoothstep(15.7,17.53,abs(lane.y));
 diffuseColor.rgb*=1.-.273*rubber-.47*spot-.139*shoulder;
 diffuseColor.rgb+=vec3(.031,.023,.016)*shoulder*(.7+tide);
 // A recessed blue zone and adjacent cross-hatched transfer aisle.
 float apron=0.;
 if(indexY==3.&&(abs(ground.x-93.5)<3.||abs(ground.x-131.5)<3.)){
   vec2 pad=1.-smoothstep(vec2(1.427,2.665)-aa,vec2(1.448,2.687)+aa,abs(cell));
   apron=pad.x*pad.y;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.135,.342),apron*flakePaint);
   if(indexX==7.||indexX==1.){
     float diag=abs(fract((cell.x+cell.y)*1.218)-.5);
     lines=max(lines,apron*(1.-smoothstep(.061-aa.x-aa.y,.08+aa.x+aa.y,diag)));
   }else{
     vec2 chair=cell/2.14;
     lines=max(lines,baySign(chair,vec2(112.,368.),vec2(224.),grad/2.14));
   }
 }
 float bay=indexX+(lane.x>0.?9.:0.);
 vec2 tag=(cell-vec2(0.,1.866))/vec2(1.073,.614);
 lines=max(lines,baySign(tag,vec2(bay*100.+50.,indexY*64.+32.),vec2(100.,64.),grad/vec2(1.073,.614)));
 // The shared footway crosses three traffic lanes. Keep the portion
 // through the planted islands quiet, with just its ochre edges.
 float mid=ground.x-116.;
 float zebra=(1.-smoothstep(1.683-aa.x,1.72+aa.x,abs(mid)));
 float stripes=abs(fract(lane.y/.797+.5)-.5)*.797;
 float road=(1.-smoothstep(2.181-aa.y,2.332+aa.y,abs(lane.y)));
 road=max(road,smoothstep(13.431-aa.y,13.665+aa.y,abs(lane.y)));
 zebra*=road*(1.-smoothstep(.173-aa.y,.19+aa.y,stripes));
 float way=1.-smoothstep(3.88-aa.x,3.98+aa.x,abs(mid));
 float pavers=way*(1.-road);
 vec2 squares=(ground+vec2(.02,0.))/vec2(.68,.413);
 vec2 edge=abs(fract(squares+.5)-.5);
 vec2 joints=1.-smoothstep(vec2(.005),vec2(.013)+aa*1.837,edge);
 float gap=max(joints.x,joints.y)*(1.-smoothstep(.031,.387,max(grad.x,grad.y)));
 vec3 clay=vec3(.253,.124,.066)*(.64+grit*2.19+patches(floor(squares))*.227);
 diffuseColor.rgb=mix(diffuseColor.rgb,clay*(1.-gap*.57),pavers*.898);
 vec2 arrow=vec2(abs(lane.y)-1.31,(lane.x-(lane.x>0.?22.:-22.))*(lane.y>0.?-1.:1.));
 float arrows=baySign(arrow/vec2(1.019,2.714),vec2(336.,368.),vec2(224.),grad.yx/vec2(1.019,2.714));
 float white=max(max(zebra,arrows),lines);
 vec3 pigment=mix(vec3(.656,.609,.493),vec3(.871,.46,.052),strip);
 float paint=clamp(max(white,strip)*flakePaint,0.,1.);
 diffuseColor.rgb=mix(diffuseColor.rgb,pigment*(.703+1.992*min(.19,grit)),paint);
`
const stencil=`
 uniform sampler2D bayMask;
 float baySign(vec2 uv,vec2 centre,vec2 size,vec2 dp){
   vec2 d=size/vec2(1800.,480.),pos=(centre+uv*size)/vec2(1800.,480.);
   vec2 stepUV=d*dp;
   float stamp=textureGrad(bayMask,vec2(pos.x,1.-pos.y),vec2(stepUV.x,0.),vec2(0.,stepUV.y)).r;
   float dist=max(abs(uv.x),abs(uv.y));
   return stamp*(1.-smoothstep(.429,.493,dist))*(1.-smoothstep(.046,.12,max(dp.x,dp.y)));
 }
`
// The smaller visitor court at Cypress shares the same paint atlas,
// but has a single row of spaces and a continuous pedestrian approach.
const visitors=`
 vec2 lane=ground-vec2(280.,-94.567);
 vec2 grad=max(fwidth(lane),vec2(.0001)),aa=clamp(.647*grad,.003,.133);
 float grit=texture2D(map,vMapUv*1.31-.138).r;
 float flakePaint=clamp(.466+grit*2.653+dirt*.311+tide*.172,.32,.974);
 float east=step(.0,lane.x);
 float i=clamp(floor((abs(lane.x)-4.)/2.77),0.,3.);
 vec2 cell=vec2(abs(lane.x)-5.385-i*2.77,lane.y);
 vec2 pad=1.-smoothstep(vec2(1.348,2.542)-aa,vec2(1.393,2.577)+aa,abs(cell));
 float line=1.-smoothstep(.041-aa.x,.057+aa.x,abs(abs(cell.x)-1.385));
 float lines=max(line*pad.y,(1.-smoothstep(.049-aa.y,.077+aa.y,abs(cell.y+2.53)))*pad.x);
 float apron=(1.-step(1.,i))*pad.x*pad.y;
 float rubber=1.-smoothstep(.044,.192,abs(abs(cell.x+tide*.188)-.773));
 rubber*=pad.x*pad.y;
 float seed=patches(vec2(i,east*97.353+14.));
 float spot=(1.-smoothstep(.07,.53+.49*seed,length((cell+vec2(dirt*.34,1.22+tide*.463))*vec2(.9,1.38))))*seed;
 float shoulder=smoothstep(13.618,16.,abs(lane.x));
 float pavers=1.-smoothstep(2.204-aa.x,2.291+aa.x,abs(lane.x));
 pavers*=1.-smoothstep(2.566-aa.y,2.843+aa.y,lane.y);
 diffuseColor.rgb*=1.-.225*rubber-.511*spot-.209*shoulder;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.115,.269),apron*flakePaint);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.331,.177,.089)*(.682+grit*2.31+tide*.172),pavers*.783);
 if(i<.5)lines=max(lines,baySign(vec2(cell.x*(2.*east-1.),cell.y)/2.34,vec2(112.,368.),vec2(224.),grad/2.34));
 else{
  vec2 tag=vec2((2.*east-1.)*cell.x,cell.y-1.917)/vec2(1.094,.672);
  lines=max(lines,baySign(tag,vec2(50.+100.*(i+4.*east),32.),vec2(100.,64.),grad/vec2(1.094,.672)));
 }
 float strip=abs(fract(lane.x/.775+.5)-.5)*.775;
 float zebra=(1.-smoothstep(.167-aa.x,.192+aa.x,strip))*(1.-smoothstep(2.442-aa.x,2.568+aa.x,abs(lane.x)));
 zebra*=1.-smoothstep(1.763-aa.y,1.801+aa.y,abs(lane.y-5.644));
 float paint=max(lines,zebra)*flakePaint;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.726,.679,.579)*(.724+1.931*min(grit,.19)),paint);
`
const atlases=new WeakMap()
export function parkingSurface(visitor=false){
 const asphalt=visitor?finish('road','#948c7e',9.29,4.18):finish('road','#aba39c',28.14,10.51)
 const m=asphalt.clone()
 if(!atlases.has(scene))atlases.set(scene,{value:bayStencil(),owners:new Set()})
 const bayMask=atlases.get(scene)
 bayMask.owners.add(m)
 m.addEventListener('dispose',()=>{
  if(bayMask.owners.delete(m)&&!bayMask.owners.size)bayMask.value.dispose()
 })
 m.customProgramCacheKey=()=>(visitor?'visitor-bays-':'parking-bays-')+quality
 m.onBeforeCompile=(shader,renderer)=>{
  asphalt.onBeforeCompile.call(m,shader,renderer)
  shader.uniforms.bayMask=bayMask
  shader.fragmentShader=stencil+shader.fragmentShader
   .replace('// AWNING AND GROUND FINISH',visitor?visitors:paint)
   .replace('// WATER RETENTION','waves+=.21*spot+.077*rubber+.129*shoulder-.114*pavers;')
   .replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     roughnessFactor-=.084*rubber+.183*spot+.067*paint;
   `)
 }
 return m
}
