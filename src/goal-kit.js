import {T,PI,mesh,cyl,box,beam,finish,canvasMat} from './engine.js'
import {air,surfaceWeather} from './weather-surfaces.js'

// One UV unit is a cell of the net. Integrate coverage before the
// spacing falls below a pixel so the goal remains clear in a wide shot.
export function goalNet(columns,rows){
 const m=new T.MeshLambertMaterial({color:'#edf2f4',emissive:0x373c43,side:T.DoubleSide,transparent:true,depthWrite:false})
 m.forceSinglePass=true
 m.onBeforeCompile=s=>{
  s.uniforms.knots={value:new T.Vector2(columns,rows)}
  s.vertexShader='varying vec2 strand; uniform vec2 knots;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   strand=uv*knots;
  `)
  s.fragmentShader='varying vec2 strand;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   vec2 px=max(fwidth(strand),vec2(.001));
   vec2 q=fract(strand+.5)-.5,edge=abs(q);
   vec2 width=.0189+px*.676;
   vec2 wire=(1.-smoothstep(max(vec2(.0),.019-px*.637),width,edge))*min(vec2(1.),.073/px);
   wire=mix(wire,vec2(.037),smoothstep(vec2(.34),vec2(.75),px));
   float knot=(1.-smoothstep(.03,.053,length(q)))*(1.-smoothstep(.01,.106,length(px)));
   float braid=.876+.124*cos(56.*(wire.x>wire.y?strand.y:strand.x));
   float relief=1.-smoothstep(.031,.11,min(px.x,px.y));
   diffuseColor.rgb*=mix(1.,braid,relief);
   diffuseColor.a*=max(knot,max(wire.x,wire.y));
  `).replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   // Braided cord catches light from above on either side of the net.
   normal=normalize(normal*.55+mat3(viewMatrix)*vec3(.0,.83,.0));
  `)
 }
 return m
}

// Retaining frame behind the goal line. Feet, braces and cable tensioners
// stay outside the scoring plane and share the panel's pin coordinates.
export function ties(q,z,post,bar,depth,top,back,sign,practice=false){
 const sleeve=finish('enamel','#d6e0df'),white=finish('enamel','#f9fcfa')
 const rope=finish('canvas','#e5e6dc'),chrome=finish('bronze','#8d9b9e'),black=finish('rubber','#344455')
 for(const s of [-1,1]){
  const x=s*post
  cyl(q,.103,.128,.038,x,.029,z,sleeve,14)
  cyl(q,.073,.074,.171,x,.119,z,white,16)
  cyl(q,.091,.073,.028,x,.063,z,chrome,14)
  cyl(q,.076,.077,.189,x,bar-.032,z,white,16)
  cyl(q,.079,.079,.045,x,bar-.144,z,sleeve,16)
  const rear=z+sign*depth,apex=z+sign*top
  for(let j=0;j<=7;j++){
   const y=bar*(j+.39)/8
   box(q,.029,.038,.051,x,y,z+sign*.068,sleeve)
  }
  for(const [y,t] of [[.076,rear],[back-.032,apex]]){
   cyl(q,.062,.052,.143,x,y,t,chrome,10)
   cyl(q,.054,.057,.041,x,y+.058,t,white,10)
  }
  if(!practice)beam(q,[x,.035,z],[x,.035,rear],.027,white,9)
  beam(q,[x,.076,rear],[x,.076,z+sign*(depth-.336)],.031,chrome,8)
  beam(q,[x,bar-.439,z],[x,bar-.046,z+sign*.463],.023,sleeve,7)
  for(const k of [.15,.381,.596,.83]){
   const u=z+sign*(.078+depth*k)
   cyl(q,.033,.049,.052,x,.046,u,black,7)
  }
  if(practice)continue
  // Side net support and padded retaining cap on the rear upright.
  beam(q,[x,back,apex],[x+.179*s,back+.313,rear+sign*.527],.013,rope,6)
  beam(q,[x+.179*s,.023,rear+sign*.527],[x+.179*s,back+.316,rear+sign*.527],.032,chrome,8)
  cyl(q,.051,.056,.116,x+.179*s,back+.316,rear+sign*.527,white,8)
  cyl(q,.066,.078,.139,x+.179*s,.086,rear+sign*.527,black,10)
 }
 for(let j=-8;j<=8;j++)box(q,.062,.064,.081,j*post/8,.046,z+sign*depth,black)
 if(!practice)beam(q,[-post,.041,z+sign*depth],[post,.041,z+sign*depth],.023,white,9)
}

// Clipped to a flexible pole with two real ties. The free edge can
// gather in calm air, or straighten and flap in a squall.
export function flagCloth(a,b){
 const flag=canvasMat(384,256,(g,w,h)=>{
  g.fillStyle=a;g.fillRect(0,0,w,h)
  g.fillStyle=b;g.fillRect(0,0,w/2,h/2);g.fillRect(w/2,h/2,w/2,h/2)
  g.fillStyle='#f5efe0';g.fillRect(0,0,13,h)
  g.fillStyle='#00000013'
  for(let x=0;x<w;x+=4)g.fillRect(x,0,1,h)
  for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1)
  g.setLineDash([5,3]);g.lineWidth=2;g.strokeStyle='#f5edd4c8';g.strokeRect(6,6,w-12,h-12)
 },false)
 flag.onBeforeCompile=s=>{
  s.uniforms.air=air;s.uniforms.wet=surfaceWeather
  s.vertexShader='uniform vec4 air,wet;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float t=air.x*(3.7+min(air.y,1.)*3.3);
   float edge=uv.x,fall=1.-min(air.y,1.);
   float u=9.21*edge-t+.781*uv.y+position.x*2.;
   transformed.z+=edge*(.052+.096*air.y)*(sin(u)+.33*sin(.713*u+t*.37));
   transformed.y+=edge*(.016*cos(u)+.017*sin(.58*u))-edge*edge*(.056*wet.x+.125*fall);
   transformed.x-=edge*(.019+.043*fall+.022*sin(u));
  `)
 }
 return flag
}
export function cornerFlag(p,x,z,cloth){
 const paint=finish('enamel','#f1efe2')
 const rub=finish('rubber','#303f4e')
 const s=Math.sign(x)
 cyl(p,.019,.024,1.592,x,.798,z,paint,10)
 cyl(p,.027,.031,.113,x,1.541,z,paint,10)
 cyl(p,.052,.079,.088,x,.049,z,rub,10)
 for(let k=0;k<6;k++)cyl(p,.033,.033,.022,x,.094+k*.032,z,rub,10)
 for(const y of [1.267,1.532])cyl(p,.028,.027,.022,x,y,z,rub,10)
 const plane=mesh(p,new T.PlaneGeometry(.467,.324,18,6),cloth,x+s*.246,1.391,z,false)
 if(s<0)plane.rotation.y=PI
 plane.frustumCulled=false
}
