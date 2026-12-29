import {quality,tex} from './engine.js'
import {surfaceWeather} from './weather-surfaces.js'
import {turfTile} from './turf-fibres.js'

// The opaque lawn and the nearby geometry share the mowing direction
// and the same measured paint. No floating transparent plane over boots.
// Compute the pixel footprint BEFORE folding a coordinate about a line.
export const chalk=`
 float marking(float distanceMetres,float footprint){
  float w=max(.001,footprint);
  float coverage=1.-smoothstep(max(0.,.061-w*.59),.061+w*.731,abs(distanceMetres));
  return coverage*clamp(.157/w,.238,1.);
 }
 float chalkPaint(vec2 local,vec2 pixel){
  vec2 p=abs(local),edge=p-vec2(33.94,52.44);
  float border=max(edge.x,edge.y);
  float area1=max(p.x-20.16,36.-p.y);
  float area2=max(p.x-9.16,47.-p.y);
  vec2 penalty=p-vec2(0.,41.5);
  float circle=length(p),spot=length(penalty);
  float inner=max(marking(area1,area1==p.x-20.16?pixel.x:pixel.y),
                  marking(area2,area2==p.x-9.16?pixel.x:pixel.y));
  inner=max(inner,marking(local.y,pixel.y));
  vec2 unit=p/max(.001,circle);
  inner=max(inner,marking(circle-9.15,dot(pixel,unit)));
  float cornerW=dot(pixel,abs(edge))/max(.001,length(edge));
  inner=max(inner,marking(length(edge)-1.,cornerW));
  float arc=marking(spot-9.15,dot(pixel,abs(penalty))/max(.001,spot))*step(p.y,36.);
  float marks=1.-smoothstep(.093,.137,min(circle,spot));
  inner=max(inner,max(arc,marks));
  return max(marking(border,edge.x>=edge.y?pixel.x:pixel.y),inner*step(border,0.));
 }
`
const surface=`
 vec2 grassPos=pitchLocal;
 vec2 pixels=fwidth(grassPos);
 vec2 pos=abs(grassPos);
 float white=chalkPaint(grassPos,pixels);
 #ifdef STUD_MARKS
  float tracks=texture2D(studs,grassPos/vec2(80.,120.)+.5).r;
 #else
  float tracks=.0;
 #endif
 vec4 leaf=texture2D(sward,grassPos*1.17);
 float grain=texture2D(map,grassPos*.368).g;
 float sprigs=texture2D(map,mat2(.727,.419,-.419,.727)*grassPos).g;
 vec4 broad=texture2D(sward,mat2(.037,-.031,.031,.037)*grassPos);
 float roots=texture2D(sward,mat2(.223,.317,-.317,.223)*grassPos).a;
 vec4 scatter=texture2D(sward,grassPos*.109+vec2(.32,.351));
 float thin=clamp(.47*broad.a+.36*scatter.a+.17*roots,0.,1.);
 float bite=clamp((leaf.b-.5)*1.45+(grain-.21)*1.623+(sprigs-.21)*.867,-.481,.624);
 // Alternating reel passes. The sheen follows the viewing direction,
 // and a light overlap remains along the neighbouring pass.
 float period=sin(.5983986*(grassPos.y+.039*(roots-.5)));
 float mow=2.*smoothstep(-.056,.056,period)-1.;
 float overlap=1.-smoothstep(.014,.081,abs(period));
 float crosscut=smoothstep(-.091,.091,sin((grassPos.x+.019*roots)*.7392));
 vec3 viewWorld=(vec4(normalize(vViewPosition),0.)*viewMatrix).xyz;
 float sheen=mow*(.096+.073*viewWorld.z);
 vec3 grass=mix(vec3(.017,.081,.019),vec3(.088,.231,.043),.239+.406*thin);
 grass*=1.+bite+sheen+.043*overlap+.051*(crosscut-.5);
 // The mouth of each goal and both spot-kick run-ups have thin roots.
 // Stud scars expose just a little dry soil through the live turf.
 float worn=exp(-abs(pos.y-51.878)*.562-max(.0,pos.x-2.5)*.417);
 worn+=.68*exp(-length((pos-vec2(0.,41.3))*vec2(1.37,.86))*.87);
 worn+=.41*exp(-length(pos)*.43)+.21*exp(-abs(pos.x-33.16)*.75);
 worn=clamp(worn*(.41+.539*roots+.351*scatter.a),0.,1.);
 float bare=smoothstep(.394,.967,worn+(.51-leaf.a)*.269+.416*(.5-scatter.a));
 vec3 tired=vec3(.202,.138,.057)*(.827+.43*thin+.712*bite);
 grass=mix(grass,tired,.34*worn+.536*bare);
 float wet=pitchWeather.x;
 float water=wet*(.422+.578*smoothstep(.208,.752,.49*scatter.a+.51*broad.a));
 float cover=pitchWeather.y;
 // Heated playing area remains visible through a thin winter dusting.
 float beyond=smoothstep(-.13,1.86,max(pos.x-34.,pos.y-52.5));
 float frost=cover*clamp(.042+.097*roots+.269*smoothstep(.371,.89,thin)+.667*beyond,0.,.949);
 float tear=tracks*clamp(.476+roots*.712+(leaf.b-.5)*.646,0.,1.);
 frost*=1.-smoothstep(.019,.473,tear);
 grass=mix(grass,vec3(.093,.069,.023)*(.74+.41*thin+.487*bite),tear*(.42+.57*wet));
 grass*=1.-.23*water-.151*tear;
 grass=mix(grass,vec3(.706,.781,.812)*(.87+.42*bite),frost);
 white*=clamp(.987+.53*bite-.122*bare-.139*tear,.637,1.);
 vec3 paint=vec3(.848,.911,.815)*(.9+.127*thin+.524*bite)*(1.-.088*water);
 // Short contact occlusion under the posts, ground rail, corner poles
 // and the flat anchors. These still read inside the canopy's shade.
 float contact=0.;
 if(pos.y>51.88){
  #ifdef STUD_MARKS
   vec2 frame=vec2(3.66,54.54);
   contact=max(contact,.581*exp(-length(pos-frame-vec2(.179,.527))*12.24));
  #else
   vec2 frame=vec2(3.72,54.60);
  #endif
  vec2 delta=pos-vec2(frame.x,52.5);
  float sockets=.68*exp(-length(delta)*7.46);
  float rail=length(vec2(max(.0,pos.x-frame.x),pos.y-frame.y));
  float base=length(vec2(delta.x,max(max(.0,-delta.y),pos.y-frame.y)));
  contact=max(contact,max(sockets,.51*exp(-min(rail,base)*14.6)));
  contact=max(contact,.618*exp(-length(pos-vec2(34.,52.5))*10.9));
 }
 diffuseColor.rgb=mix(grass,paint,white)*(1.-contact);
`
const gloss=`
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(.868+.43*(leaf.b-.5)-.421*water-.113*white+.08*bare-.081*water*tear,.231,.989);
`
const relief=`
 #include <normal_fragment_maps>
 vec2 bent=leaf.rg-.5;
 bent+=.295*(scatter.rg-.5)+.127*(broad.rg-.5);
 bent.y+=mow*.031;
 float distant=smoothstep(.025,.287,max(pixels.x,pixels.y));
 float depth=(.79+.334*white-.176*water)*(1.-.549*distant);
 normal=normalize(normal+mat3(viewMatrix)*vec3(bent.x,.0,bent.y)*depth);
`
export function playingSurface(studs,lamps=null){
 const turned=!!lamps
 const m=tex('turf').clone()
 if(studs){
  m.defines={...m.defines,STUD_MARKS:1}
  m.addEventListener('dispose',()=>studs.dispose())
 }
 m.customProgramCacheKey=()=>'playing-surface-'+quality+Boolean(studs)+turned
 m.onBeforeCompile=shader=>{
  if(studs)shader.uniforms.studs={value:studs}
  shader.uniforms.pitchWeather=surfaceWeather
  shader.uniforms.sward={value:turfTile()}
  shader.vertexShader='varying vec2 pitchLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   pitchLocal=${turned?'position.xy*vec2(96.,-140.)':'(modelMatrix*vec4(position,0.)).xz'};
  `)
  shader.fragmentShader=`
   varying vec2 pitchLocal;
   uniform vec4 pitchWeather;
   uniform sampler2D sward;
   #ifdef STUD_MARKS
    uniform sampler2D studs;
   #endif
  `+chalk+shader.fragmentShader.replace('#include <map_fragment>',surface)
  // In the walkable stadium the emitters belong to the canopy, not
  // the city sun. Let the banks light only the grass and the chalk.
  if(lamps){
   shader.uniforms.bankPower=lamps
   shader.fragmentShader='uniform float bankPower;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec2 edge=abs(pitchLocal);
    vec2 spill=1.-smoothstep(vec2(33.,50.),vec2(44.,63.),edge);
    float wash=(.91+.079*cos(edge.y*.23)+.043*cos(edge.x*.24))*spill.x*spill.y;
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.83,.96,1.)*(.17+wash)*bankPower;
   `)
  }
  if(quality)shader.fragmentShader=shader.fragmentShader
   .replace('#include <roughnessmap_fragment>',gloss)
   .replace('#include <normal_fragment_maps>',relief)
 }
 return m
}
