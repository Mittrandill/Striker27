import {T,PI,mesh,random,quality,cos,sin} from './engine.js'

// The two pools use the same local coordinates as the nozzles. The
// nearest impact is found by folding the basin into twelve sectors.
const waterColour=`
 #include <color_fragment>
 float t=flow.x;
 float night=flow.y;
 float r=length(bowl);
 float ang=atan(bowl.y,bowl.x);
 float beta=mod(ang+.2617994,.5235988)-.2617994;
 vec2 local=r*vec2(cos(beta),sin(beta));
 vec2 offset=local-vec2(1.835,0.);
 float hit=length(offset);
 vec2 radial=offset/max(.001,hit);
 vec2 tangent=vec2(cos(ang-beta),sin(ang-beta));
 radial=mat2(tangent.x,tangent.y,-tangent.y,tangent.x)*radial;
 float crest=hit*57.-t*8.3+sin(t*3.+ang*12.)*.24;
 float ripple=sin(crest)*exp(-hit*4.7);
 float swell=sin(r*34.-t*4.6);
 vec2 wave=sin(bowl.xy*vec2(23.,29.)+t*1.28+sin(bowl.yx*12.-t));
 wave+=.56*cos(bowl.yx*vec2(53.,49.)-t*2.9+wave);
 vec2 slope=wave*.034+radial*ripple*.38+.033*swell*bowl/max(.04,r);
 vec2 floorUV=(bowl+slope*.085)*11.37;
 vec2 grout=abs(fract(floorUV)-.5);
 float gap=smoothstep(.433,.499,max(grout.x,grout.y));
 float cell=fract(sin(dot(floor(floorUV),vec2(9.271,76.456)))*1961.31);
 vec2 caustic=sin(bowl.xy*25.+wave*1.1+t)+cos(bowl.yx*21.-t*.96);
 float lightNet=1.-smoothstep(.035,.38,abs(caustic.x+caustic.y));
 float foam=smoothstep(.67,1.,sin(crest))*.38*exp(-hit*6.);
 foam+=1.-smoothstep(.015,.142,hit+.029*wave.x);
 float lamp=exp(-length(local-vec2(2.046,0.))*6.35);
 vec3 blue=mix(vec3(.012,.166,.168),vec3(.024,.322,.332),cell);
 blue=mix(blue,vec3(.118,.254,.242),.61*gap);
 blue*=.73+.53*lightNet+.12*swell+.24*ripple;
 blue*=1.-.29*smoothstep(2.036,2.177,r);
 diffuseColor.rgb=mix(blue,vec3(.79,.97,.94),clamp(foam,0.,1.));
`
function basin(parent,radius,y,flow){
 const m=quality?new T.MeshStandardMaterial({metalness:.094,roughness:.146}):new T.MeshLambertMaterial()
 m.onBeforeCompile=shader=>{
  shader.uniforms.flow=flow
  shader.vertexShader='varying vec2 bowl;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   bowl=position.xz;
  `)
  shader.fragmentShader='varying vec2 bowl;uniform vec2 flow;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',waterColour)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
   `)
   .replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float sheen=pow(1.-max(.0,dot(normal,normalize(vViewPosition))),4.);
    totalEmissiveRadiance+=vec3(.21,.38,.52)*sheen*(1.-night*.79);
    totalEmissiveRadiance+=night*(vec3(.008,.053,.05)+
     vec3(.009,.208,.203)*(lamp+max(.0,ripple*.54)+.41*lightNet)+
     vec3(.97,.75,.37)*lamp*lamp*1.35+vec3(.22,.65,.56)*foam);
   `)
 }
 m.customProgramCacheKey=()=>'courtyard-water'
 const g=new T.CircleGeometry(radius,quality?96:48).rotateX(-PI/2)
 mesh(parent,g,m,0,y,0,false)
}

function stream(parent,flow){
 // A ballistic curve with a taper. The stream accelerates as it falls,
 // breaking up into finer droplets just before striking the lower pool.
 const at=u=>new T.Vector3(1.003+.832*u,1.696+.513*u-1.727*u*u,0)
 const path=new T.CatmullRomCurve3(Array.from({length:17},(_,i)=>at(i/16)))
 const n=quality?26:14,sides=quality?7:5
 const g=new T.TubeGeometry(path,n,.018,sides,false)
 const pos=g.attributes.position,pt=new T.Vector3()
 for(let j=0;j<=n;j++){
  const center=path.getPointAt(j/n)
  for(let k=0;k<=sides;k++){
   const i=j*(sides+1)+k
   pt.fromBufferAttribute(pos,i).sub(center).multiplyScalar(1.12-.63*j/n).add(center)
   pos.setXYZ(i,pt.x,pt.y,pt.z)
  }
 }
 const m=new T.ShaderMaterial({uniforms:{flow},transparent:true,depthWrite:false,
  vertexShader:`
   varying vec2 line;
   varying float glint;
   uniform vec2 flow;
   void main(){
    line=uv;
    vec3 centre=position;
    centre.z+=.004*sin(uv.x*43.-flow.x*13.)*uv.x;
    vec4 p=modelViewMatrix*instanceMatrix*vec4(centre,1.);
    vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);
    glint=pow(1.-abs(dot(n,normalize(p.xyz))),1.62);
    gl_Position=projectionMatrix*p;
   }
  `,
  fragmentShader:`
   varying vec2 line;
   varying float glint;
   uniform vec2 flow;
   void main(){
    float angle=line.y*6.28318;
    float flick=.5+.5*sin(line.x*114.+cos(angle*4.)*3.7-flow.x*27.);
    float sparkle=pow(flick,6.)*smoothstep(.17,.88,line.x);
    vec3 water=mix(vec3(.48,.83,.95),vec3(.176,.59,.62),flow.y);
    water+=vec3(.92,.95,1.)*(.26+glint*1.17+sparkle);
    float alpha=(.49+glint*.44+sparkle*.47)*(1.-smoothstep(.62,1.,line.x)*(.92-.65*flick));
    gl_FragColor=vec4(water,alpha);
    #include <colorspace_fragment>
   }`})
 const jets=new T.InstancedMesh(g,m,12),matrix=new T.Matrix4()
 for(let i=0;i<12;i++)jets.setMatrixAt(i,matrix.makeRotationY(-i*PI/6))
 parent.add(jets)
}
function spindrift(parent,flow){
 const count=quality?23:11,seeds=[]
 for(let j=0;j<12;j++)for(let i=0;i<count;i++){
  const k=j*count+i
  seeds.push(j*PI/6,random(k),random(k+483),random(k+782))
 }
 const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 g.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(seeds),4))
 g.instanceCount=12*count
 g.boundingSphere=new T.Sphere(new T.Vector3(0,1.2,0),2.7)
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{flow},
  vertexShader:`
   attribute vec4 seed;
   uniform vec2 flow;
   varying vec2 dotUV;
   varying float flash;
   void main(){
    float t=fract(flow.x*(1.55+seed.w)+seed.z);
    vec2 axis=vec2(cos(seed.x),sin(seed.x));
    float b=seed.y*62.8318;
    vec2 drift=vec2(cos(b),sin(b))*(.046+.179*seed.w);
    float tail=step(.627,seed.y);
    float u=.35+.65*t;
    vec2 p=mix(1.835*axis+t*drift,(1.003+.832*u)*axis+drift*(u*u*.293),tail);
    float y=mix(.487+(.239+.618*seed.z)*t*(1.-t),1.696+.513*u-1.727*u*u,tail);
    vec4 centre=modelViewMatrix*vec4(p.x,y,p.y,1.);
    float size=.011+seed.w*.022;
    centre.xy+=position.xy*size*vec2(1.,1.08+tail*u*1.67);
    gl_Position=projectionMatrix*centre;
    dotUV=uv*2.-1.;
    flash=(1.-abs(2.*t-1.))*(.64+.52*seed.y);
   }
  `,
  fragmentShader:`
   varying vec2 dotUV;
   varying float flash;
   void main(){
    float shape=1.-smoothstep(.18,1.,dot(dotUV,dotUV));
    gl_FragColor=vec4(vec3(1.18,1.73,1.81)*(.6+flash),shape*flash);
    #include <colorspace_fragment>
   }`})
 mesh(parent,g,m,0,0,0,false)
}
export function springWater(q,flow){
 basin(q,2.205,.482,flow)
 basin(q,.873,1.708,flow)
 stream(q,flow);spindrift(q,flow)
}
