import {T,mesh,quality,random,scene} from './engine.js'
import {surfaceWeather} from './weather-surfaces.js'

// One atlas for the whole town. Rows are sitting room, bedroom, kitchen
// and study. The last two columns have alpha so the view can pass between
// the objects and the wall as the pedestrian moves past the window.
function interiors(){
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d')
 const scale=quality?1:.5
 canvas.width=2048*scale;canvas.height=1536*scale
 g.scale(scale,scale)
 const wood='#855335',cream='#fff0ca',ink='#302629'
 const rect=(x,y,w,h,c,r=0)=>{
  g.fillStyle=c
  if(!r)g.fillRect(x,y,w,h)
  else{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 }
 function gradient(x,y,w,h,...colors){
  const a=g.createLinearGradient(x,y,x+w,y+h)
  colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c))
  return a
 }
 function halo(x,y,r,c){
  const a=g.createRadialGradient(x,y,0,x,y,r)
  a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00')
  rect(x-r,y-r,2*r,2*r,a)
 }
 function books(x,y,n){
  let dx=x
  for(let j=0;j<n;j++){
   const w=5+random(x+j)*6,h=19+random(y+j)*18
   rect(dx,y-h,w,h,['#b1553b','#b99c5d','#ece1c3','#305761','#344138'][j%5])
   rect(dx,y-h+5,w,1,cream);rect(dx,y-h,2,h,'#190d0870');dx+=w
  }
 }
 function plant(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s)
  for(let j=0;j<19;j++){
   g.save();g.translate(0,-22);g.rotate((random(j)-.5)*2.61)
   const h=34+random(124+j)*52
   rect(-.9,-h,1.8,h,'#50492c')
   g.fillStyle=['#263d2c','#52713c','#7b9150'][j%3]
   g.beginPath();g.ellipse(0,-h,6,h*.38,.14,0,Math.PI*2);g.fill()
   g.restore()
  }
  rect(-17,-29,34,29,gradient(-17,0,34,0,'#753c29','#da8b57','#793e28'),6)
  rect(-19,-33,38,7,'#dc9765',2)
  g.restore()
 }
 function lamp(x,y){
  halo(x,y-63,108,'#ffb74880')
  rect(x-3,y-75,6,73,wood)
  rect(x-21,y-5,42,5,ink,2)
  g.beginPath();g.moveTo(x-20,y-93);g.lineTo(x+20,y-93);g.lineTo(x+32,y-54);g.lineTo(x-32,y-54)
  g.fillStyle=gradient(x-30,y,60,0,'#e9a24b','#fffdd2','#ffcd76');g.fill()
  rect(x-31,y-56,62,3,'#ffffe5')
 }
 function picture(x,y,w,h){
  rect(x+3,y+6,w,h,'#23171455')
  rect(x,y,w,h,ink);rect(x+4,y+4,w-8,h-8,cream)
  g.save();g.translate(x+10,y+10);g.scale((w-20)/100,(h-20)/70)
  rect(0,0,100,70,gradient(0,0,0,70,'#53859c','#f2b980','#c69763'))
  g.fillStyle='#fff0af';g.beginPath();g.arc(63,27,10,0,Math.PI*2);g.fill()
  for(let k=0;k<3;k++){
   g.beginPath();g.moveTo(0,70)
   for(let i=0;i<=100;i++)g.lineTo(i,37+9*k+9*Math.sin(i*.061+k*2)+random(i)*3)
   g.lineTo(100,70);g.fillStyle=['#9b6752','#665659','#264a4e'][k];g.fill()
  }
  g.restore()
 }
 function cabinet(x,y,w,h,n,color){
  rect(x,y,w,h,ink)
  const span=w/n
  for(let j=0;j<n;j++){
   const u=x+j*span
   rect(u+1,y+1,span-2,h-2,color)
   rect(u+6,y+6,span-12,h-12,'#00000028');rect(u+8,y+8,span-16,h-16,color)
   rect(u+span-12,y+h*.52,6,5,'#edc57e',2)
  }
  rect(x,y,w,10,gradient(0,y,0,10,'#190c0866','#190c0800'))
 }
 function shelf(x,y,n){
  rect(x,y,113,46*n+6,'#59321f')
  for(let j=0;j<n;j++){
   const top=y+j*46
   rect(x+6,top+6,101,40,gradient(0,top+6,0,40,'#261e1a','#725137'))
   books(x+9,top+46,6+j%4)
   rect(x,top,113,2,'#d7a975')
  }
 }
 const walls=['#bb9970','#7a9d98','#dfc49e','#a7957a']
 for(let row=0;row<4;row++)for(let col=0;col<4;col++){
  g.save();g.translate(col*512,row*384)
  g.beginPath();g.rect(0,0,512,384);g.clip()
  if(col<2){
   rect(0,0,512,384,walls[row])
   rect(0,0,512,15,cream);rect(0,15,512,3,wood)
   rect(0,265,512,119,'#492e294d');rect(0,264,512,5,cream);rect(0,364,512,20,wood)
   if(col===1){
    cabinet(62,61,106,323,1,wood)
    picture(217,91,121,143);shelf(375,120,5)
   }else if(row===2){
    cabinet(65,49,384,101,6,'#577777')
    rect(65,150,384,108,'#e9e2cd')
    for(let j=0;j<6;j++)rect(65,150+j*19,384,1,'#958e7c')
    for(let j=0;j<19;j++)rect(65+21*j,150,1,108,'#958e7c')
    cabinet(58,258,398,118,6,'#3f6a67');rect(51,250,412,10,wood)
    plant(166,250,.71);books(352,250,6)
    rect(239,201,7,48,'#444949');rect(239,201,30,6,'#444949')
   }else{
    picture(row===3?75:170,81,row===3?121:169,113)
    if(row===3){shelf(219,65,6);shelf(332,65,6)}
    else{
     shelf(row?374:33,72,6)
     rect(row?58:379,67,82,307,wood);cabinet(row?61:382,70,76,300,1,'#ad754b')
    }
   }
   halo(199,186,218,'#ffda959f')
   rect(0,0,512,384,gradient(0,0,0,384,'#1c0d0b96','#130c0800','#130c0822','#180d0bd0'))
   rect(0,0,512,384,gradient(0,0,512,0,'#27150fbf','#1f120c00','#1f120c00','#27150fbf'))
  }else if(col===2){
   if(row<2){
    const bed=row===1
    rect(134,237,239,139,bed?'#6f4633':'#713726',14)
    rect(140,249,227,110,bed?'#995634':'#b46442',12)
    for(const s of [0,1]){
     rect(154+s*101,269,93,49,gradient(0,269,0,49,'#fff7d8',bed?'#c3ab8d':'#dc985c'),13)
     rect(137+s*117,309,114,36,bed?'#efe0bd':'#ad5836',10)
    }
    rect(121,332,262,43,bed?'#536c6c':'#813c2e',8)
    if(!bed)for(const x of [117,349])rect(x,284,41,88,'#984429',12)
    cabinet(49,281,72,92,1,wood);lamp(87,281)
    plant(413,367,1.25)
   }else{
    for(const x of [170,326]){
     rect(x,235,62,136,wood,8);rect(x+8,246,46,60,'#493326')
     for(let i=0;i<3;i++)rect(x+14+i*14,245,6,62,wood)
    }
    if(row===3){
     rect(207,190,101,66,ink,5);rect(211,194,93,58,'#406173')
     rect(252,256,10,25,ink);lamp(342,281)
    }else plant(267,281,.72)
    rect(121,281,276,15,wood,4);rect(120,281,278,4,'#e9b67e')
    for(const x of [133,372])rect(x,296,12,88,ink)
   }
  }else{
   const x=[333,158,199,146][row]
   rect(x,0,3,78,ink);halo(x,97,62,'#ffc55282')
   rect(x-31,74,64,37,gradient(x-31,0,64,0,wood,'#fcc876','#ae6c36'),12)
   rect(x-32,105,66,6,'#ffedbc',3)
   if(row===3||row===0){rect(101,244,104,140,wood);books(119,244,5);plant(173,244,.73)}
   else plant(365,372,1.56)
  }
  g.restore()
 }
 const atlas=new T.CanvasTexture(canvas)
 atlas.colorSpace=T.SRGBColorSpace
 return atlas
}

// Each pane is just two triangles. Intersect the eye ray with the room
// bounds and two furniture planes, keeping the glass reflection at the sash.
export function glazing(){
 const atlas=scene.userData.interiorAtlas??=interiors()
 const material=new T.MeshStandardMaterial({map:atlas,roughness:.16,envMapIntensity:.79})
 material.userData.surface='roomPane'
 material.customProgramCacheKey=()=>'furnishedWindows'
 material.onBeforeCompile=shader=>{
  shader.uniforms.weather=surfaceWeather
  const vary='varying vec4 pane; varying vec3 viewRay;\n'
  shader.vertexShader=vary+'attribute vec4 room;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 wall=normalize(mat3(modelMatrix)*normal);
   vec3 eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
   viewRay=vec3(-dot(eye,cross(vec3(0.,1.,0.),wall)),-eye.y,dot(eye,wall));
   pane=room;
  `)
  shader.fragmentShader=vary+shader.fragmentShader.replace('#include <map_pars_fragment>',`
   #include <map_pars_fragment>
   uniform vec4 weather;
   vec4 furnishing(float layer,vec2 coords){
    vec2 tile=vec2(layer,3.-floor(pane.z+.001));
    return texture2D(map,(tile+clamp(coords,.008,.992))*.25);
   }
  `).replace('#include <map_fragment>',`
   vec2 uvGlass=vMapUv;
   vec2 origin=(uvGlass-.5)*pane.xy+vec2(0.,1.55);
   vec2 slope=viewRay.xy/max(.001,viewRay.z);
   if(fract(pane.z+.1)>.35){origin.x=-origin.x;slope.x=-slope.x;}
   vec2 halfRoom=vec2(max(2.13,pane.x*.59),1.49);
   vec2 mid=vec2(0.,halfRoom.y);
   vec2 travel=(halfRoom-sign(slope)*(origin-mid))/max(abs(slope),vec2(.0001));
   float depth=min(3.18,min(travel.x,travel.y));
   vec2 hit=(origin+slope*depth-mid)/halfRoom*.5+.5;
   vec3 roomColor;
   if(depth>=3.18)roomColor=furnishing(0.,hit).rgb;
   else if(travel.x<travel.y)roomColor=furnishing(1.,vec2(depth/3.18,hit.y)).rgb*.79;
   else{
    float slat=fract(18.*hit.x);
    roomColor=slope.y>0.?vec3(.45,.392,.324):vec3(.23,.118,.061)*(.78+.22*smoothstep(.01,.085,slat));
    roomColor*=.86-.28*depth/3.18;
   }
   for(int i=0;i<2;i++){
    float d=i==0?2.51:1.01;
    vec4 layer=furnishing(2.+float(i),(origin+slope*d-mid)/halfRoom*.5+.5);
    if(depth>d)roomColor=mix(roomColor,layer.rgb,layer.a);
   }
   float edge=min(uvGlass.x,1.-uvGlass.x)*pane.x;
   float hem=.12+.15*pow(abs(uvGlass.y-.38),1.28);
   float fold=(edge/hem)*19.+.4*sin(uvGlass.y*6.);
   vec3 fabric=vec3(.68,.554,.41)*(.72+.21*cos(fold)+.07*cos(fold*2.));
   roomColor=mix(fabric,roomColor,smoothstep(hem-.004,hem+.004,edge));
   float reveal=min(edge,min(uvGlass.y,1.-uvGlass.y)*pane.y);
   float shadow=.48+.52*smoothstep(.0,.105,reveal);
   float facing=clamp(normalize(viewRay).z,0.,1.);
   vec3 light=mix(vec3(.022+.66*weather.w)*vec3(.81,.92,1.),vec3(1.07,.739,.454),pane.w);
   totalEmissiveRadiance+=roomColor*shadow*light*smoothstep(.06,.65,facing);
   diffuseColor.rgb=vec3(.01,.024,.036);
  `)
 }
 let number=0
 return (p,x,y,z,w,h,lit,style)=>{
  const geo=new T.PlaneGeometry(w,h)
  const seed=random(++number)
  const index=style??(Math.floor(seed*8)*.5)
  const params=new Float32Array(16)
  for(let i=0;i<4;i++)params.set([w,h,index,lit?1:0],i*4)
  geo.setAttribute('room',new T.BufferAttribute(params,4))
  return mesh(p,geo,material,x,y,z,false)
 }
}
