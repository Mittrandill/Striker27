import {group,box,finish,floor,random,batch} from './engine.js'

// The joints in the small square scan run at 16 tiles per repeat. Colour
// individual tesserae on this grid. Keep both tile relief and wetness.
function decorate(m,code,id){
 if(m.userData.decorate===id)return m
 m.userData.decorate=id
 const compile=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-'+id
 m.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer)
  shader.fragmentShader=shader.fragmentShader.replace('// AWNING AND GROUND FINISH',code)
 }
 return m
}
const frieze=`
 vec2 tiles=floor(vMapUv*16.);
 float phase=tiles.x*.3926991;
 float row=mod(tiles.y,16.);
 float crest=floor(7.5+sin(phase)*2.13);
 float other=floor(7.5+sin(phase+1.57)*2.13);
 float d=abs(row-7.5);
 vec3 ivory=vec3(1.33,1.268,1.081);
 vec3 jade=vec3(.082,.386,.399);
 vec3 blue=vec3(.078,.171,.231);
 vec3 honey=vec3(1.02,.596,.244);
 vec3 piece=ivory;
 if(d>6.)piece=blue;
 else if(d>5.)piece=honey;
 else if(abs(row-crest)<=1.)piece=jade;
 else if(row==other)piece=blue;
 else if(d==3.5&&mod(tiles.x,4.)==1.)piece=honey;
 float density=smoothstep(.15,1.6,max(length(dFdx(vMapUv)),length(dFdy(vMapUv)))*16.);
 diffuseColor.rgb*=mix(piece,vec3(.804,.781,.634),density*.842);
`
const padding=`
 // Slightly salt-bleached edges. Keep the natural colour variation of
 // the individual stone slabs, including the darker cement in between.
 float lightness=dot(diffuseColor.rgb,vec3(.27,.62,.11));
 diffuseColor.rgb=mix(diffuseColor.rgb,lightness*vec3(1.01,1.,.946),.372);
 float joint=max(.0,1.-abs(ground.y-23.1)*.372);
 diffuseColor.rgb*=.971+.06*joint;
`

function walk(p,x0,x1){
 const x=(x0+x1)*.5,w=x1-x0
 const band=(a,b,m)=>floor(p,w,b-a,x,-.008,(a+b)*.5,m)
 band(15.5,16.167,finish('setts','#beae99',w/3.2,.21))
 const coarse=(a,b)=>band(a,b,decorate(finish('promenade','#fff9ee',w/2.288,(b-a)/2.288),padding,'walking-stone'))
 coarse(16.167,22.491)
 band(22.491,23.611,decorate(finish('tesserae','#f5ecd3',w/1.12,1),frieze,'shore-waves'))
 coarse(23.611,25.331)
 band(25.331,25.604,finish('tesserae','#cfb797',w/1.12,.24))
}

export function promenade(p){
 walk(p,-80,-57.5)
 walk(p,-27.5,166.4)
}

const salt=`
 float exposed=1.-smoothstep(-.45,.043,worldPoint.y);
 float height=worldPoint.y+.064*sin(ground.x*2.41)+.038*sin(ground.x*7.84)+.102*(stain-.13);
 float moss=1.-smoothstep(-.429,-.163,height+tide*.172);
 float damp=1.-smoothstep(-.241,-.013,height);
 vec3 mineral=vec3(1.11,1.13,.986);
 vec3 algae=vec3(.214,.354,.179);
 diffuseColor.rgb*=mix(mineral,algae,moss);
 diffuseColor.rgb*=1.-.286*damp*exposed;
 float salt=1.-smoothstep(.009,.052,abs(height+.136));
 diffuseColor.rgb+=salt*vec3(.043,.058,.051);
`

// A masonry retaining wall, a stone coping and a projecting drip edge.
// Each section ends at a post, including both sides of the beach mouth.
export function seawall(p,left,right){
 const width=right-left,x=(left+right)*.5
 const face=decorate(finish('quay','#dfcfad',width/3.293,.56),salt,'waterline')
 box(p,width,1.622,.446,x,-.815,25.612,face).castShadow=false
 const q=group(p)
 const n=Math.ceil(width/1.25),len=width/n
 for(let j=0;j<n;j++){
  const u=left+len*(j+.5)
  const tint=['#dfc8a0','#d6c9ab','#e1d3bc','#cec0a2'][Math.floor(random(j+left+11)*4)]
  const stone=finish('marble',tint,.612,.342)
  box(q,len-.014,.153,.636,u,-.068,25.617,stone,.009)
  box(q,len-.016,.061,.557,u,-.159,25.604,stone)
 }
 batch(q)
}
