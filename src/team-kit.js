import * as T from 'three'

// UV islands of the two Rocketbox football kits (480-unit reference atlas).
// The original normal map still supplies folds, seams and shoe detail.
function print(original,{name='',num=10,shirt='#142338',trim='#bcfb3d',street=false,official=false,hero=false}){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 const size=hero||street&&name?2048:768
 c.width=c.height=size
 g.scale(size/480,size/480)
 g.drawImage(original.image,0,0,480,480)
 const dark=new T.Color(shirt).multiplyScalar(.48).getStyle()
 const ink=new T.Color(shirt).getHSL({}).l>.61?'#121f33':'#fff9e8'
 function strip(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 strip(132,18,216,279,shirt);strip(149,290,182,118,shirt)
 for(const x of [0,349]){
  strip(x,0,132,99,dark);strip(x,92,132,5,trim)
  strip(x,151,132,122,shirt)
  strip(x,158,132,6,trim);strip(x,167,132,2,ink)
 }
 for(const x of [125,345]){
  strip(x,151,12,129,trim);strip(x+4,151,3,129,shirt)
 }
 for(let i=0;i<16;i++){
  g.globalAlpha=.082
  strip(159+10*i,31,3,375,ink)
 }
 g.globalAlpha=1
 for(const x of [160,310])strip(x,41,8,366,dark)
 for(const x of [166,310])strip(x,48,3,355,trim)
 g.strokeStyle=trim;g.lineWidth=5
 g.beginPath();g.ellipse(240,230,27,18,0,0,2*Math.PI);g.stroke()
 g.textAlign='center';g.textBaseline='middle'
 if(official){
  for(const u of [0,349])strip(u,0,132,98,'#16242b')
  for(const u of [186,263]){
   strip(u,273,31,29,dark);strip(u,274,31,2,ink)
  }
  strip(189,278,24,19,'#fff')
  g.font='900 9px Arial';g.fillStyle='#0c2736';g.fillText('27',201,291)
 }else{
 g.fillStyle=ink;g.font='900 17px Arial'
 g.fillText('S T R I K E R',240,311,107)
 g.font='bold 9px Arial';g.fillStyle=trim;g.fillText('27',269,274)
 g.fillText('◆',210,274)
 g.save();g.translate(240,139);g.rotate(Math.PI)
 g.fillStyle=ink;g.font='bold 15px Arial'
 g.fillText((name||'STRIKER').toLocaleUpperCase('tr-TR'),0,-47,114)
 g.font='900 82px Arial';g.fillText(String(num),0,3,80)
 strip(-15,59,30,1.8,trim)
 g.restore()
 g.fillStyle=ink;g.font='bold 21px Arial';g.fillText(String(num),81,77)
 }
 const tex=new T.CanvasTexture(c)
 tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return tex
}
// The keeper shares the outfield mesh. Use the hand and finger skinning
// weights for the latex and cuff, without repainting either shared atlas.
export function gloveWeights(mesh){
 const hand=mesh.skeleton.bones.map(b=>/Hand|Finger/.test(b.name))
 const {skinIndex,skinWeight}=mesh.geometry.attributes
 const values=new Float32Array(skinIndex.count)
 for(let i=0;i<values.length;i++)for(let j=0;j<4;j++){
  if(hand[skinIndex.getComponent(i,j)])values[i]+=skinWeight.getComponent(i,j)
 }
 mesh.geometry=mesh.geometry.clone()
 mesh.geometry.setAttribute('glove',new T.BufferAttribute(values,1))
}
export function teamKit(base,config){
 const m=base.clone(),body=m.name.endsWith('_body')
 const {skin=1,hair=0}=config
 if(body)m.map=print(base.map,config)
 const skinTone=[0xfff8f5,0xf9dfc8,0xd19f80,0x9a6650][skin]||0xf9dfc8
 const dye=[0x47434b,0xbf9685,0x7a665b,0xffebb1,0x5f4534][hair]
 if(m.name.endsWith('opacity')){m.color.set(dye);return m}
 const gloves=body&&config.gloves
 m.customProgramCacheKey=()=>gloves?'kit-keeper':body?'kit-body':'kit-face'
 m.onBeforeCompile=shader=>{
  shader.uniforms.skin={value:new T.Color(skinTone)}
  shader.uniforms.dye={value:new T.Color(dye)}
  if(gloves){
   shader.vertexShader='attribute float glove; varying float grip;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngrip=glove;')
   shader.fragmentShader='varying float grip;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 padding=mix(vec3(.014,.028,.06),vec3(.84,.94,1.),smoothstep(.69,.79,grip));
    diffuseColor.rgb=mix(diffuseColor.rgb,padding,smoothstep(.08,.14,grip));
   `)
  }
  shader.fragmentShader='uniform vec3 skin,dye;\n'+shader.fragmentShader.replace('#include <map_fragment>',
   '#include <map_fragment>\n'+(body?`
    vec2 uvKit=vMapUv*480.;
    float side=min(uvKit.x,480.-uvKit.x);
    if((side<134. && uvKit.y>99. && uvKit.y<151.) || (uvKit.y>280. && side<130. && diffuseColor.r>diffuseColor.b*1.28)) diffuseColor.rgb*=skin;
   `:`
    vec3 skinRGB=diffuseColor.rgb;
    float hairline=(1.-smoothstep(.05,.24,skinRGB.r))*(1.-smoothstep(.22,.34,vMapUv.y));
    if(vMapUv.y<.76) diffuseColor.rgb*=mix(skin,dye,hairline);
   `))
 }
 return m
}
