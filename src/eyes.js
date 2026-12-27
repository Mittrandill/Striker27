import {Color,Vector3,Vector4} from 'three'

const tones={brown:0x533222,brownlight:0x855239,green:0x586044,bluegreen:0x47616a,grey:0x606558,deepblue:0x37495f}

// Measure the eye opening after all of the player's targets have moved.
// The two halves of the shared mesh have mirrored irises. Align the pupil
// slightly above the centre of the lids, with natural near convergence.
export function fitGaze(eyes,head,centre){
 const p=head.geometry.attributes.position,e=eyes.geometry.attributes.position
 const {inner=2361,outer=2309,upper=3402,lower=3431}=head.geometry.userData.features||{}
 const sx=(p.getX(inner)+p.getX(outer))*.5
 const top=p.getY(upper),bottom=p.getY(lower),sy=(top+bottom)*.5
 if(head.geometry.userData.features){
  const aimX=Math.min(.0018,Math.max(-.0018,sx-centre.x))-.00058
  const aimY=Math.min(.0021,Math.max(-.0021,sy-centre.y))+.00037
  eyes.material.userData.opening.set(1000*(sy-centre.y),Math.max(2.4,500*(top-bottom)),aimX*1000,aimY*1000)
  return
 }
 const depth=Math.max(.009,e.getZ(269)-centre.z)
 const pan=(sx-.00049-e.getX(269))/depth
 const dip=(sy+.00096-e.getY(269))/depth
 eyes.material.userData.opening.set(1000*(sy-centre.y),Math.max(1.6,500*(top-bottom)),pan,dip)
}

export function cornea(m,profile){
 m.roughness=.295
 const look=m.userData.look=new Vector3()
 const opening=m.userData.opening=new Vector4()
 m.customProgramCacheKey=()=>'cast-eye'
 m.onBeforeCompile=s=>{
  s.uniforms.iris={value:new Color(profile.iris?'#'+profile.iris:tones[m.map?.name])}
  s.uniforms.look={value:look}
  s.uniforms.lids={value:opening}
  const header='uniform vec3 look; uniform vec4 lids; varying vec3 arc; varying vec2 orbital;\n'
  s.vertexShader=header+'attribute vec3 pivot;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 d=transformed-pivot;
   float pan=look.x+sign(pivot.x)*lids.z,dip=look.y+lids.w;
   d.xz=mat2(cos(pan),-sin(pan),sin(pan),cos(pan))*d.xz;
   d.yz=mat2(cos(dip),sin(dip),-sin(dip),cos(dip))*d.yz;
   transformed=pivot+d;
   arc=normalMatrix*(vec3(d.x,d.y-lids.x*.001,d.z)*vec3(.96,1.24,.84));
   orbital=d.xy*1000.;
  `)
  s.fragmentShader=header+'uniform vec3 iris;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 offset=vMapUv-(vMapUv.x<.5?vec2(.294,.300):vec2(.706,.700));
    float radius=length(offset);
    float splay=abs(orbital.x)/14.;
    float level=(orbital.y-lids.x)/lids.y;
    float brow=level+.72*splay*splay+1.78*look.z;
    float upper=smoothstep(-.56,1.06,brow);
    float lower=1.-smoothstep(-1.17,-.62,level-.39*splay*splay);
    float outer=smoothstep(.36,1.09,splay);
    float shade=1.-.464*upper-.21*lower;
    shade*=1.-.39*outer;
    float striae=dot(diffuseColor.rgb,vec3(.3,.56,.14));
    vec2 r=offset/max(radius,.001);
    float angle=atan(r.y,r.x+.00001);
    float thread=sin(54.*angle+36.*radius)+.72*sin(81.*angle+1.34)+.53*sin(31.*angle+1.1);
    float sharpness=1.-smoothstep(.002,.006,fwidth(radius));
    float brighten=1.-.25*r.y+.117*thread*sharpness;
    vec3 pigment=iris*(.55+min(.99,striae*3.2))*brighten;
    pigment*=1.-smoothstep(.074,.105,radius)*.84;
    pigment=mix(pigment,pigment*vec3(1.27,.84,.53),1.-smoothstep(.036,.066,radius));
    pigment=mix(vec3(.004,.002,.002),pigment,smoothstep(.031,.041,radius));
    vec3 white=mix(vec3(.489,.449,.419),diffuseColor.rgb,.287);
    white*=1.-smoothstep(.116,.244,radius)*vec3(.31,.56,.59);
    diffuseColor.rgb=mix(pigment,white,smoothstep(.102,.116,radius))*shade;
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(mix(normal,normalize(arc),.957));
   `)
   .replace('#include <lights_physical_fragment>',`
    #include <lights_physical_fragment>
    material.specularColor*=shade*.22;
   `)
   .replace('#include <opaque_fragment>',`
    // The corneal reflection follows the viewer and the key light. It
    // stays on the curved surface as the pupil moves under the eyelids.
    vec3 intoEye=normalize(vViewPosition);
    vec3 highlight=reflect(-intoEye,normal);
    vec3 glint=vec3(0.);
    #if NUM_DIR_LIGHTS > 0
     vec3 lightColor=directionalLights[0].color;
     float catchlight=clamp(dot(highlight,directionalLights[0].direction),.0,1.);
     float brightness=1.68*pow(catchlight,71.)+.14*pow(catchlight,7.);
     glint+=min(lightColor*.55,vec3(1.2))*brightness;
    #endif
    float pin=clamp(dot(highlight,normalize(vec3(.495,.223,.84))),0.,1.);
    float browLight=smoothstep(-.02,.69,highlight.y);
    glint+=vec3(.59,.65,.72)*pow(pin,128.)+vec3(.032,.04,.057)*browLight;
    outgoingLight+=glint*shade*(1.-.8*look.z)+.063*diffuseColor.rgb;
    #include <opaque_fragment>
   `)
 }
}
