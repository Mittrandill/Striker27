import {T,quality,cos,sin,PI,random} from './engine.js'

// A single mipmapped atlas is shared by every bank and by the view from home.
// The first tile is a branching broadleaf crown, the second a layered conifer.
let leaves
function treetops(){
 if(leaves)return leaves
 const page=document.createElement('canvas')
 page.width=1536;page.height=768
 const g=page.getContext('2d')
 let seed=127.35
 const r=()=>random(seed++),grey=v=>'rgb('+v+','+v+','+v+')'
 g.lineCap='round'
 function stroke(x,y,u,v,width,color){
  g.strokeStyle=color;g.lineWidth=width
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 function trunk(top,width){
  g.beginPath();g.moveTo(384-width,768);g.lineTo(381,top)
  g.lineTo(388,top);g.lineTo(384+width,768)
  g.fillStyle='#7c5a3c';g.fill()
  for(let i=0;i<12;i++){
   const side=(r()-.5)*width*1.64
   stroke(384+side,768,384+side*.15,top,1+r()*2,side>0?'#563b30':'#9e7655')
  }
 }
 function crown(x,y,radius,brightness){
  // Occlusion inside each clump and small leaves around the silhouette.
  const shade=g.createRadialGradient(x,y,0,x,y,radius)
  shade.addColorStop(0,'rgba(79,103,61,.98)');shade.addColorStop(.72,'rgba(91,111,72,.83)')
  shade.addColorStop(1,'rgba(102,119,77,0)')
  g.fillStyle=shade;g.fillRect(x-radius,y-radius,2*radius,2*radius)
  for(let j=0;j<79;j++){
   const angle=j*2.4,f=radius*Math.sqrt(r()),u=x+f*cos(angle),v=y+f*sin(angle)
   const t=brightness+(y-v)*1.18+(x-u)*.37+87*(r()-.5)
   g.fillStyle='rgb('+Math.round(t*.91)+','+Math.round(t)+','+Math.round(t*.76)+')'
   g.beginPath();g.ellipse(u,v,2.49+r()*8,1.35+r()*4,angle,0,2*PI);g.fill()
  }
 }
 const clumps=[]
 function limb(x,y,angle,length,width,order){
  const a=angle+(r()-.5)*.34,u=x+length*sin(a),v=y-length*cos(a)
  stroke(x,y,u,v,width,order>2?'#755841':'#5b5a39')
  if(order){
   for(const s of [-1,1])limb(u,v,a+s*(.27+r()*.41),length*(.61+.13*r()),width*.609,order-1)
  }else{
   clumps.push([u,v,24+31*r(),124+.125*(555-v)+78*r()])
  }
 }
 trunk(275,18)
 for(let j=0;j<16;j++)limb(384,565-174*r(),(j/15-.5)*2.27,90+29*r(),14,4)
 for(const args of clumps)crown(...args)
 // Pine boughs taper towards the crown. Draw the lower, shadowed needles
 // first, then the sunlit tips, keeping air between neighbouring tiers.
 g.save();g.translate(768,0)
 trunk(40,13)
 for(let i=0;i<21;i++){
  const y=535-i*25.1,span=21+(y/535)*275
  for(const sign of [-1,1]){
   const endX=384+sign*span*(.53+.62*r()),drop=15+.18*span+14*r()
   stroke(384,y,endX,y+drop,4.3,'#56503b')
   for(let j=0;j<48;j++){
    const t=r(),x=384+(endX-384)*t,v=y+t*drop+22*(r()-.5)
    const h=11+36*(1-t)+19*r(),a=119+r()*73+48*t
    stroke(x,v,x-sign*h*.4,v+h*.63,7,grey(a*.55))
    for(let k=0;k<10;k++){
     const z=k*.1,b=sign*(r()-.52)
     const u=x-sign*h*.4*z,w=v+h*.63*z
     stroke(u,w,u+b*34+sign*7,w+7+r()*23,1.45+r()*3,grey(Math.round(a-z*66+43*r())))
    }
   }
  }
 }
 g.restore()
 // Leave an alpha gutter between atlas tiles to prevent mip bleed.
 g.clearRect(758,0,20,768)
 g.clearRect(0,0,1536,4)
 leaves=new T.CanvasTexture(page)
 leaves.colorSpace=T.SRGBColorSpace
 leaves.userData.keep=true
 return leaves
}

export function woodland(){
 const foliage=new T.MeshLambertMaterial({map:treetops(),alphaTest:.425,side:T.DoubleSide,emissive:0x090c06})
 const weather={value:new T.Vector4()}
 foliage.onBeforeCompile=s=>{
  s.uniforms.woodWeather=weather
  s.vertexShader='uniform vec4 woodWeather;\n'+s.vertexShader
   .replace('#include <uv_vertex>',`
    #include <uv_vertex>
    float conifer=step(length(instanceMatrix[0].xyz),.27*length(instanceMatrix[1].xyz));
    vMapUv.x=.5*(conifer+.014+.972*vMapUv.x);
   `).replace('#include <color_vertex>',`
    #include <color_vertex>
    float tip=smoothstep(.44,.997,position.y);
    vec3 russet=vec3(1.89,.61,.49);
    vColor.rgb*=mix(vec3(1.),russet,(1.-conifer)*woodWeather.z);
    vColor.rgb=mix(vColor.rgb,vec3(.91,.96,1.),tip*woodWeather.w*.65);
    vColor.rgb*=.743+.31*tip;
    if(position.y<.19)vColor.rgb=vec3(.65,.51,.45);
   `).replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float phase=woodWeather.x*1.62+dot(instanceMatrix[3].xz,vec2(.224,.094));
    transformed.x+=tip*(.009+.048*woodWeather.y)*sin(phase);
   `)
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',
   '#include <normal_fragment_begin>\nnormal *= faceDirection;')
 }
 const position=[],normal=[],uv=[],index=[]
 const count=quality===2?4:quality?3:2,steps=quality?2:1
 for(let i=0;i<count;i++){
  const a=i*PI/count
  for(let j=0;j<=steps;j++)for(const side of [-1,1]){
   const t=j/steps,offset=sin(t*PI)*.056
   position.push(side*cos(a)+offset*sin(a),t*(1-.058*i),side*sin(a)-offset*cos(a))
   normal.push(side*cos(a)*.61,.16+t,side*sin(a)*.61)
   uv.push((side+1)/2,t)
   if(j&&side===1){
    const k=position.length/3-4
    index.push(k,k+1,k+2,k+1,k+3,k+2)
   }
  }
 }
 const canopy=new T.BufferGeometry()
 canopy.setAttribute('position',new T.Float32BufferAttribute(position,3))
 canopy.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
 canopy.setAttribute('uv',new T.Float32BufferAttribute(uv,2));canopy.setIndex(index)
 return {canopy,foliage,weather}
}
