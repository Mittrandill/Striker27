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
  const t=random(i+16)*2.97,y=(t%1)*6.8+Math.floor(t)*7.46+3.44
  const z=-distance-7.2-Math.floor(t)*6.3-(t%1-.5)*6.1+.24
  coords.push((random(i+5)-.5)*width,y,z)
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

// Each spectator occupies a seat in the terrace. Use point primitives for
// sub-pixel heads and shirts so the entire end needs only one draw.
export function terrace(side,width,distance,section){
 const positions=[],tints=[],seed=[]
 const colors=['#e1d6c2','#626f80','#20304a','#295671','#983c42','#193d68','#a8a299','#223249','#e6ba64','#8d9da5'].map(c=>new T.Color(c))
 for(let k=0;k<3;k++){
  const w=width+14*k
  for(let j=0;j<11;j++){
   const y=3.11+k*7.46+j*.639,z=-distance-3.933-k*6.3-j*.622
   box(side,w,.684,.729,0,y-.348,z,j%3?'#243447':'#182538')
   const count=Math.floor(w/.582)
   for(let i=0;i<count;i++){
    const u=section*82319+k*7601+j*331+i
    if((i+4)%23<2||random(u+124)<.058)continue
    const x=(i-(count-1)*.5)*.582
    positions.push(x+.067*random(u+7),y+.486+.153*random(u+88),z+.036)
    const c=colors[Math.floor(random(u*7)*colors.length)],brightness=(.25+random(u*3)*.55)*(1-k*.17)
    tints.push(c.r*brightness,c.g*brightness,c.b*brightness)
    seed.push(random(2*u))
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 g.setAttribute('seed',new T.Float32BufferAttribute(seed,1))
 const uniforms={clock:{value:0},pixels:{value:675}}
 const m=new T.ShaderMaterial({uniforms,vertexColors:true,
  vertexShader:`
   attribute float seed;
   uniform float clock,pixels;
   varying vec3 shirt;
   varying float tone;
   void main(){
    vec3 p=position;
    p.y+=.081*sin(2.3*clock+seed*18.);
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp(pixels*projectionMatrix[1][1]*.574/max(.01,-v.z),1.,28.);
    shirt=color;
    tone=seed;
   }`,
  fragmentShader:`
   varying vec3 shirt;
   varying float tone;
   void main(){
    vec2 p=gl_PointCoord-vec2(.5,.22);
    float head=length(p);
    float shoulder=length((p-vec2(0.,.52))*vec2(2.92,2.05));
    if(head>.177&&shoulder>1.)discard;
    vec3 skin=vec3(.38,.216,.137)*(.35+.76*tone);
    vec3 c=head<.177?(p.y<-.063?skin*.23:skin):shirt*(1.-.58*shoulder);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const fans=new T.Points(g,m)
 const size=new T.Vector2()
 fans.onBeforeRender=renderer=>{uniforms.pixels.value=renderer.getRenderTarget()?.height||renderer.getDrawingBufferSize(size).y}
 side.add(fans)
 return uniforms.clock
}
