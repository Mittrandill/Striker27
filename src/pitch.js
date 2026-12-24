import {T,random,quality,scene,tex,floor,box} from './engine.js'

// Lit directional mowing stripes, with irregular traffic wear through midfield and in the boxes.
export function pitch(p){
 const grass=tex('turf',33,49,false,0xccdbb6)
 if(quality){
  grass.roughness=.78
  grass.bumpMap=grass.map;grass.bumpScale=.006
 }
 grass.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 vField;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vField=(modelMatrix*vec4(position,1.)).xz;
  `)
  shader.fragmentShader='varying vec2 vField;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 pitchUV=vField/vec2(68.,105.);
    float cut=sin((vField.y+.003)*.5983986);
    float blade=smoothstep(-.09,.09,cut);
    vec3 growth=texture2D(map,vField.yx*.0221).rgb;
    float wear=exp(-abs(abs(vField.y)-48.)*.32-abs(vField.x)*.143);
    float scuff=sin(vField.y*2.4)*.012+sin(vField.x*.903)*.012;
    diffuseColor.rgb*=.79+.27*blade+scuff;
    diffuseColor.rgb*=.86+growth.g*.68;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.206,.157,.066),wear*clamp(.76-growth.g,0.,.53));
  `)
 }
 floor(p,96,140,0,-.01,0,grass)
 if(!quality)return null
 const blades=quality===2?61000:29000
 const positions=new Float32Array(blades*9),shades=new Float32Array(blades*9),anchors=new Float32Array(blades*6)
 // Wrap a fixed bank of geometry around the active player in the vertex shader.
 // Blade positions are stable in pitch space, independent of animation time.
 for(let j=0;j<blades;j++){
  const x=14*(random(j*3+11)-.5),z=14*(random(j*3+97)-.5),h=.015+random(j*5)*.023
  const w=.004+random(j+19)*.006,i=j*9
  anchors.set([x,z,x,z,x,z],j*6)
  positions.set([x-w,-.012,z,x+w,-.012,z+.005,x+w*.6,h,z+.014],i)
  const c=.51+.55*random(j*7)
  shades.set([.024,.089,.018,.019,.104,.016,.087*c,.307*c,.039*c],i)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(positions,3))
 g.setAttribute('color',new T.BufferAttribute(shades,3))
 g.setAttribute('anchor',new T.BufferAttribute(anchors,2))
 const mat=new T.ShaderMaterial({
  uniforms:{center:{value:new T.Vector2()}},vertexColors:true,side:T.DoubleSide,
  vertexShader:`
   uniform vec2 center;
   attribute vec2 anchor;
   varying vec3 green;
   void main(){
    vec3 w=position;
    vec2 offset=14.*floor((center-anchor+7.)/14.);
    w.xz+=offset;
    float blend=1.-smoothstep(.85,6.94,length(anchor+offset-center));
    w.y=mix(-.018,w.y,blend);
    green=color*(.95+.15*sign(sin(w.z*.5983986)));
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
   }`,
  fragmentShader:`
   varying vec3 green;
   void main(){
    gl_FragColor=vec4(green,1.);
    #include <colorspace_fragment>
   }`
 })
 const turf=new T.Mesh(g,mat)
 turf.frustumCulled=false;scene.add(turf)
 return turf
}

export function flashlights(p,width,distance){
 const count=470,coords=[],sizes=[]
 for(let i=0;i<count;i++){
  const t=random(i+16)*2.97,y=(t%1)*5.6+Math.floor(t)*7.15+3.5
  const z=-distance-3.54-Math.floor(t)*7.35-(t%1)*6.66
  coords.push((random(i+5)-.5)*(width+14*Math.floor(t)),y,z)
  sizes.push(random(i+27))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setAttribute('speed',new T.Float32BufferAttribute(sizes,1))
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{clock:{value:0}},
  vertexShader:`
   uniform float clock;
   attribute float speed;
   varying float luminosity;
   void main(){
    luminosity=.08+pow(max(0.,sin(speed*742.+clock*(.52+2.*speed))),78.);
    gl_PointSize=1.3+luminosity*4.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying float luminosity;
   void main(){
    gl_FragColor=vec4(1.3,1.73,2.,(1.-smoothstep(.0,.48,length(gl_PointCoord-.5)))*luminosity);
   }`
 })
 p.add(new T.Points(g,mat))
 return mat.uniforms.clock
}

// One instanced mesh per stand. The second pose raises the arms and a
// scarf. The GPU staggers the reaction so it travels through the blocks.
function supporter(){
 const geo=new T.InstancedBufferGeometry(),points=[],indices=[],lift=[],detail=[]
 // The backs of the stands are never seen from the pitch. Use open
 // profiles on lighter settings, keeping both arm poses and the scarves.
 const profile=quality===2?[[-1,0,.6],[-.65,.85,.94],[.63,.9,1],[1,0,.65],[0,-.84,.43]]:
  quality?[[-1,0,.6],[0,1,1],[1,0,.7]]:[[-1,.65,.66],[1,.65,.93]]
 const edges=quality===2?profile.length:profile.length-1
 function ring(x,y,z,w,r,part,up=0,out=0,forward=0){
  const i=points.length/3
  for(const [a,b,light] of profile){
   points.push(x+a*w,y,z+r*b);lift.push(out,up,forward);detail.push(part,light)
  }
  return i
 }
 function join(a,b){
  for(let i=0;i<edges;i++){
   const j=(i+1)%profile.length
   indices.push(a+i,a+j,b+i,a+j,b+j,b+i)
  }
 }
 function torso(y,w,r,part,d,upper){
  const a=ring(0,y,0,w,r,part)
  join(a,ring(0,upper,0,d,r,part))
 }
 for(const k of [-1,1])join(ring(k*.092,.012,0,.068,.088,0),ring(k*.083,.42,0,.091,.13,0))
 torso(.38,.16,.142,1,.23,.84)
 torso(.84,.23,.14,1,.094,.935)
 torso(.916,.085,.108,2,.117,1.1)
 torso(1.093,.126,.122,3,.082,1.205)
 join(ring(0,1.204,0,.083,.12,3),ring(0,1.23,0,0,0,3))
 for(const k of [-1,1]){
  const shoulder=ring(k*.18,.843,0,.067,.091,1)
  const elbow=ring(k*.235,.623,.055,.059,.073,1,.426,k*.079,.045)
  join(shoulder,elbow)
  join(ring(k*.235,.623,.055,.056,.07,2,.426,k*.079,.045),
   ring(k*.137,.615,.25,.047,.06,2,.799,k*.237,-.151))
 }
 for(const [x,y,z] of [[-.425,1.362,0],[0,1.33,0],[.425,1.362,0]]){
  for(let i=0;i<3;i++){
   points.push(x,y+i*.058,.135);lift.push(0,0,0);detail.push(i===2?4:5,1)
  }
 }
 const s=points.length/3-9
 for(const i of [s,s+1,s+3,s+4])indices.push(i,i+3,i+1,i+1,i+3,i+4)
 geo.setIndex(indices)
 for(const [id,array,n] of [['position',points,3],['lift',lift,3],['detail',detail,2]])geo.setAttribute(id,new T.Float32BufferAttribute(array,n))
 return geo
}
export function terrace(side,distance,section,club){
 const rows=[],hues=[],seed=[],other=section%2?59:39.5
 const colors=[club[2],club[2],club[2],club[3],'#dadbd9','#344460','#151d2d','#56637b','#716963','#32526b'].map(c=>new T.Color(c))
 for(let k=0;k<3;k++){
  const z0=-distance-3.95-k*7.35,y0=2.45+k*7.15
  for(let j=0;j<11;j++){
   const y=y0+j*.56,z=z0-j*.666
   const half=other+3.95+k*7.35+j*.666
   box(side,half*2,.59,.71,0,y-.3,z,'#233247')
   const count=Math.floor(half/.595)
   for(let i=-count;i<=count;i++){
    const x=i*.595,u=section*81274+k*8174+j*399+i+175
    if(Math.abs(x-Math.round(x/12.5)*12.5)<.82||random(u+124)<.064)continue
    rows.push(x+.075*(random(u+7)-.5),y,z+.036)
    const block=Math.floor(x/12.5)
    const n=random(u*7),team=section===0||section===2
    const c=colors[n<(team?.44:.28)?(block%3===0?3:1):Math.floor(random(u+317)*colors.length)]
    const light=(.47+random(u*3)*.45)*(1-k*.17)
    hues.push(c.r*light,c.g*light,c.b*light)
    seed.push(random(2*u),random(u+18),random(u+221))
   }
  }
 }
 const g=supporter()
 g.instanceCount=rows.length/3
 for(const [id,a] of [['seat',rows],['tint',hues],['variation',seed]])g.setAttribute(id,new T.InstancedBufferAttribute(new Float32Array(a),3))
 g.boundingSphere=new T.Sphere(new T.Vector3(0,13,-distance-14),other+29)
 const uniforms={clock:{value:0},cheer:{value:0},tension:{value:0},home:{value:new T.Color(club[2])},trim:{value:new T.Color(club[3])}}
 const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:`
   attribute vec3 seat,tint,variation,lift;
   attribute vec2 detail;
   uniform vec3 home,trim;
   uniform float clock,cheer,tension;
   varying vec3 cloth;
   varying vec4 printUV;
   void main(){
    float phase=variation.y*25.0+clock*(2.3+variation.x);
    float wave=sin(phase+seat.x*.13);
    float block=abs(seat.x)*.003+seat.y*.006;
    float joy=smoothstep(block,.98,cheer);
    float lean=tension*(1.-joy)*(.57+.43*variation.x);
    float scarf=step(.925-.18*joy,variation.z);
    float arms=max(scarf,max(smoothstep(.86,.99,variation.z+.08*wave),smoothstep(.08,.75,joy-.46*variation.x)*(.73+.27*variation.y)));
    vec3 v=position+lift*arms;
    if(detail.x>3.5){
     v.y+=.031*wave*position.x;
     if(scarf<.5)v=vec3(0.);
    }
    float jump=joy*(.17+.17*sin(phase*2.4));
    v.y*=.85+.21*variation.x;
    v.x*=.92+.17*variation.y;
    if(lift.y>.1)v.x+=arms*(.145*sin(phase)+.14*(variation.x-.5));
    float upper=max(0.,v.y-.4);
    v.z+=.075*variation.y+.17*upper*lean;
    v.y+=jump+.022*wave-.08*upper*lean;
    v.x+=v.y*(.032*wave+.07*joy*sin(phase*1.6));
    vec3 skin=mix(vec3(.14,.063,.037),vec3(.68,.39,.24),variation.x);
    vec3 hair=mix(vec3(.026,.016,.016),vec3(.23,.125,.055),pow(variation.y,5.));
    vec3 c=detail.x<.5?vec3(.021,.032,.055):detail.x<1.5?tint:detail.x<2.5?skin:detail.x<3.5?hair:detail.x<4.5?trim:home;
    cloth=c*(.57+.32*position.y)*detail.y*(.81+.17*variation.y)*(1.-.41*smoothstep(6.,24.,seat.y));
    printUV=vec4(position.xy,detail.x,variation.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(seat+v,1.);
   }`,
  fragmentShader:`
   varying vec3 cloth;
   varying vec4 printUV;
   uniform vec3 trim;
   void main(){
    vec3 c=cloth;
    vec2 p=printUV.xy;
    if(printUV.z==1.&&abs(p.x)<.176){
     float band=abs(p.y-.705);
     if(printUV.w>.73&&abs(p.x)<.049)c=mix(c,trim,.62);
     if(printUV.w<.24&&band<.049)c=mix(c,trim,.73);
     c*=.96+.075*sin(63.*p.x+5.*p.y);
     if(length(p-vec2(.084,.811))<.026)c=vec3(.83,.72,.51);
     if(p.y>.823+abs(p.x)*.64)c*=.34;
    }
    if(printUV.z==2.&&p.y>.939&&abs(p.x)<.107){
     float eye=length(vec2(abs(p.x)-.047,(p.y-1.049)*1.6));
     if(eye<.019||length(vec2(p.x,(p.y-.984)*2.3))<.031)c*=.24;
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const fans=new T.Mesh(g,mat)
 fans.name='Tribün '+section
 side.add(fans)
 return uniforms
}
