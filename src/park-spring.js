import {T,PI,scene,group,box,beam,cyl,ell,finish,mesh,batch,blob,sin,cos,quality} from './engine.js'
import {faience} from './fountain.js'
import {lathe,rim} from './meals.js'
import {air,surfaceWeather} from './weather-surfaces.js'
import {fixedLamp} from './street-lights.js'
import {frosted} from './lamp-fittings.js'

// The narrow stream and the concentric ripples share a single timebase
// with wind and rain. The impact sits just forward of the spout.
export function springMaterials(){
 const water=quality?new T.MeshStandardMaterial({roughness:.142,metalness:.139}):new T.MeshLambertMaterial()
 water.onBeforeCompile=s=>{
  s.uniforms.air=air
  s.vertexShader='varying vec2 basin;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   basin=position.xz;
  `)
  s.fragmentShader='uniform vec4 air;varying vec2 basin;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float time=air.x,d=length(basin);
    float a=atan(basin.x,basin.y);
    float ripple=d*168.-time*15.+.17*sin(6.*a-time);
    float strength=exp(-d*10.4);
    float foam=1.-smoothstep(.006,.052,d+.009*sin(a*8.+time*19.));
    vec3 surface=vec3(.028,.259,.207)*(.74+.19*sin(ripple)+.15*sin(57.*d-time));
    surface+=vec3(.38,.69,.81)*strength*smoothstep(.79,.98,sin(ripple));
    diffuseColor.rgb=mix(surface,vec3(.78,.92,.94),foam);
    vec2 tilt=basin*(cos(ripple)*strength*.373/max(.002,d));
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(normal+mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y));
   `)
 }
 const jet=new T.ShaderMaterial({
  uniforms:{air,weather:surfaceWeather},transparent:true,depthWrite:false,
  vertexShader:`
   uniform vec4 air;
   varying vec2 section;
   varying float highlight;
   void main(){
    float u=uv.y;
    section=uv;
    vec3 flow=position;
    flow.x+=.0022*cos(36.*u+18.*air.x)*(1.-u);
    flow.z+=.024*(1.-u);
    vec4 v=modelViewMatrix*vec4(flow,1.);
    vec3 n=normalize(normalMatrix*normal);
    highlight=pow(1.-abs(dot(n,normalize(v.xyz))),2.);
    gl_Position=projectionMatrix*v;
   }
  `,
  fragmentShader:`
   uniform vec4 air,weather;
   varying vec2 section;
   varying float highlight;
   void main(){
    float flash=.5+.5*sin(105.*section.y+air.x*28.+3.2*sin(13.*section.x));
    vec3 colour=mix(vec3(.21,.34,.44),vec3(.51,.86,.94),weather.w);
    colour+=.73*highlight+.85*pow(flash,4.);
    gl_FragColor=vec4(colour,.43+.39*highlight+.2*flash);
    #include <colorspace_fragment>
   }
  `})
 return {jet,water}
}

export function drinkingFountain(b,x,z){
 const {wall,hot}=b,q=group(b.q,x,0,z)
 const stone=finish('marble','#f3ddbb'),gold=finish('bronze','#c08d40')
 const jade=finish('bronze','#23665c'),rimStone=finish('marble','#fff7e5')
 const shade=finish('enamel','#275e59')
 lathe(q,[[.676,-.016],[.676,.058],[.663,.083],[.606,.103],[.604,.13],[.584,.163],[.327,.197],
  [.326,.324],[.364,.348],[.366,.385],[.312,.407],[.312,1.332],[.404,1.357],[.412,1.429],[.321,1.45]],stone,8).rotation.y=PI/8
 for(const [r,h,y,m] of [[.609,.058,.112,jade],[.343,.063,.282,jade],[.374,.026,.379,gold],
  [.335,.034,.819,jade],[.335,.021,.854,gold],[.335,.025,1.257,gold],[.354,.052,1.296,jade],
  [.416,.031,1.364,gold],[.421,.032,1.441,gold]]){
  cyl(q,r,r,h,0,y,0,m,8).rotation.y=PI/8
 }
 const band=faience(2)
 for(const [r,y,h] of [[.326,.602,.399],[.343,1.066,.374]])
  mesh(q,new T.CylinderGeometry(r,r,h,8,1,true,PI/8),band,0,y,0)
 // Ribs between the tiled niches and on the oxidised copper dome.
 lathe(q,[[.412,1.436],[.39,1.512],[.359,1.591],[.26,1.694],[.119,1.76],[.032,1.779]],jade,32)
 for(let j=0;j<8;j++){
  const a=PI/8+j*PI/4,u=sin(a),v=cos(a)
  beam(q,[.331*u,.384,.331*v],[.331*u,1.257,.331*v],.018,rimStone,7)
  for(const h of [.431,.767,.917,1.238])cyl(q,.027,.027,.036,.331*u,h,.331*v,gold,7)
  const line=[[.418,1.441],[.359,1.599],[.257,1.702],[.113,1.765],[.055,1.78]]
  const curve=new T.CatmullRomCurve3(line.map(([r,y])=>new T.Vector3(u*r,y,v*r)))
  mesh(q,new T.TubeGeometry(curve,9,.011,5,false),gold,0,0,0)
 }
 cyl(q,.032,.082,.09,0,1.799,0,gold,12)
 ell(q,.066,.091,.066,0,1.894,0,gold)
 cyl(q,.006,.027,.116,0,1.992,0,gold)
 const {water,jet}=springMaterials()
 for(const s of [-1,1]){
  const tap=group(q)
  tap.rotation.y=s===1?0:PI
  const bowl=group(tap,0,0,.528)
  lathe(bowl,[[.081,.194],[.117,.224],[.094,.338],[.151,.368],
   [.221,.381],[.264,.442],[.267,.512],[.258,.534],[.229,.534],[.21,.447],[0,.39]],rimStone,28)
  rim(bowl,.258,.009,.523,gold)
  rim(bowl,.116,.008,.272,jade)
  mesh(bowl,new T.CircleGeometry(.226,32).rotateX(-PI/2),water,0,.505,0,false)
  cyl(tap,.122,.143,.056,0,1.077,.329,gold,16).rotation.x=PI/2
  cyl(tap,.079,.084,.036,0,1.077,.361,jade,16).rotation.x=PI/2
  beam(tap,[0,1.08,.365],[0,1.08,.531],.031,gold,12)
  cyl(tap,.031,.048,.085,0,1.052,.504,gold)
  cyl(tap,.041,.039,.024,0,1.018,.504,jade)
  cyl(tap,.013,.024,.113,0,1.15,.414,gold)
  beam(tap,[-.081,1.197,.414],[.081,1.197,.414],.012,gold,10)
  for(const d of [-1,1])ell(tap,.019,.018,.019,.081*d,1.197,.414,jade,9)
  mesh(tap,new T.CylinderGeometry(.012,.007,.515,8,3,true),jet,0,.755,.504,false)
  batch(bowl);batch(tap)
  cyl(q,.127,.132,.043,.494*s,.177,0,shade,12)
  cyl(q,.099,.106,.014,.494*s,.197,0,frosted(),12).castShadow=false
  fixedLamp(scene,b.q.position.x+x+.557*s,1.208,b.q.position.z+z,2.181,4.778)
 }
 blob(q,0,.004,0,2.976,3.348,.78)
 batch(q)
 wall(x,z,1.21,1.29,true)
 hot(x,z,'spring','Olive Çeşmesi’nden su iç',1.81)
}
