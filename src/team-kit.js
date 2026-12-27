import * as T from 'three'
import {skinVariant} from './human-detail.js'
import {clubEmblem} from './club-emblems.js'
import {clubs} from './data.js'

// UV islands of the two Rocketbox football kits (480-unit reference atlas).
// The original normal map still supplies folds, seams and shoe detail.
function print(original,{name='',num=10,shirt='#142338',trim='#bcfb3d',street=false,official=false,hero=false,club='S27',pattern=0}){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 const size=hero||street&&name?2048:1024
 c.width=c.height=size
 g.scale(size/480,size/480)
 g.drawImage(original.image,0,0,480,480)
 const dye=new T.Color(shirt),dark=dye.clone().multiplyScalar(.45).getStyle()
 const shade=dye.clone().multiplyScalar(.66).getStyle()
 const ink=dye.getHSL({}).l>.61?'#121f33':'#fff9e8'
 function strip(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function stroke(x1,y1,x2,y2,color,width){
  g.strokeStyle=color;g.lineWidth=width
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()
 }
 function ellipse(x,y,w,h,color,width){
  g.beginPath();g.ellipse(x,y,w,h,0,0,2*Math.PI)
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 // A raglan sleeve, a knitted collar and separate side gussets. Print
 // only inside clothing islands so fingers and knees keep their skin.
 strip(132,15,216,281,shirt);strip(149,290,182,118,shirt)
 const grad=g.createLinearGradient(167,0,314,0)
 for(const [p,color] of [[0,dark],[.26,shirt],[.74,shirt],[1,dark]])grad.addColorStop(p,color)
 strip(169,42,142,349,grad)
 g.save();g.beginPath();g.rect(169,44,142,345);g.clip()
 if(!official){
  g.globalAlpha=.082
  if(pattern%4===1){
   for(let x=-59;x<310;x+=28)stroke(x,44,x+184,390,trim,8)
  }else if(pattern%4===2){
   for(let y=66;y<390;y+=27)strip(169,y,142,11,trim)
  }else if(pattern%4===3){
   for(let y=43;y<392;y+=21){
    stroke(169,y-21,240,y,ink,1)
    stroke(240,y,311,y-21,ink,1)
   }
  }else{
   for(let x=179;x<310;x+=16){strip(x,41,6.5,358,ink);strip(x+8,41,.65,ink)}
  }
 }
 g.globalAlpha=1
 const hem=g.createLinearGradient(0,332,0,391)
 hem.addColorStop(0,'#020b1a00');hem.addColorStop(1,'#020b1a4a')
 strip(169,332,142,60,hem)
 g.restore()
 for(let side=0;side<2;side++){
  g.save()
  if(side){g.translate(480,0);g.scale(-1,1)}
  strip(0,0,132,99,official?'#16242b':dark)
  strip(0,0,132,10,'#01091737')
  strip(0,91,132,6,shade);strip(0,91,132,1.24,trim);strip(0,95,132,1,trim)
  strip(138,6,16,137,dark);strip(144,6,4,137,trim)
  strip(0,151,132,121,shirt)
  strip(0,155,132,16,shade)
  strip(0,159,132,3.2,trim);strip(0,164,132,1,ink)
  strip(0,226,132,47,shade);strip(0,249,132,6,trim)
  for(let i=0;i<132;i+=1.42)strip(i,153,.48,20,'#ffffff11')
  strip(125,144,44,149,shade)
  strip(125,150,11,133,trim);strip(132,150,1.4,133,shirt)
  strip(155,35,13,111,shade)
  strip(159,36,2.3,111,trim)
  stroke(149,222,213,215,trim,3.6)
  stroke(149,227,213,220,trim,1.15)
  for(const k of [-1,1]){
   const y=225+k*14
   g.strokeStyle=shade;g.lineWidth=4.4
   g.beginPath();g.moveTo(215,y)
   g.quadraticCurveTo(188,225+k*38,170,225+k*76);g.stroke()
   g.lineWidth=.64;g.strokeStyle='#ffffff43'
   g.setLineDash([1.16,.82]);g.stroke();g.setLineDash([])
  }
  g.restore()
 }
 // Thin rows of ribbing instead of a painted band around the throat.
 ellipse(240,229.5,26.3,17.6,dark,8)
 ellipse(240,229.5,26.9,18,trim,2.48)
 ellipse(240,229.5,29.6,20.8,shade,1.18)
 g.setLineDash([.59,.74]);ellipse(240,229.5,26.9,18,'#10182850',2.2);g.setLineDash([])
 ellipse(240,229.5,25,16.3,'#ffffff77',.49)
 g.textAlign='center';g.textBaseline='middle'
 if(official){
  for(const u of [186,263]){
   strip(u,273,31,29,dark);strip(u,274,31,2,ink)
  }
  strip(189,278,24,19,'#fff')
  g.font='900 9px Arial';g.fillStyle='#0c2736';g.fillText('27',201,291)
 }else{
  // Keep the club mark in its official colours on away and keeper kits.
  const badge=clubs.find(c=>c[1]===club)
  clubEmblem(g,badge||['',club,dark,ink],267,274,20)
  for(const y of [270,274,278])stroke(209,y+1,218-(y-270)*.71,y-2,trim,2.34)
  g.font='italic 900 17px Arial';g.fillStyle=ink;g.fillText('STRIKER',240,307,80)
  strip(224,318,32,1.37,trim)
  g.save();g.translate(240,139);g.rotate(Math.PI)
  g.fillStyle=ink;g.font='bold 14px Arial'
  g.fillText((name||'STRIKER').toUpperCase(),0,-47,107)
  g.font='900 79px Arial';g.lineWidth=2.65;g.strokeStyle=dark
  g.strokeText(String(num),0,3,80);g.fillText(String(num),0,3,80)
  strip(-12,55,24,1.6,trim)
  g.restore()
  g.font='900 21px Arial';g.fillText(String(num),81,75)
 }
 const tex=new T.CanvasTexture(c)
 tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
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
 skinVariant(mesh)
 mesh.geometry.setAttribute('glove',new T.BufferAttribute(values,1))
}
function skinMultiplier(tone,complexion){
 const baseSkin=new T.Color(0xd0987c)
 tone.set(complexion)
 tone.r/=baseSkin.r;tone.g/=baseSkin.g;tone.b/=baseSkin.b
}
export function dressPreview(m,complexion,kit){
 skinMultiplier(m.userData.multiplier,complexion)
 if(kit){
  m.map.dispose()
  m.map=print(m.userData.jersey,kit)
 }
}
export function teamKit(base,config){
 const m=base.clone(),body=m.name.endsWith('_body')
 const {skin=1,hair=0}=config
 if(body){
  m.map=print(base.map,config)
  if(m.normalMap)m.normalScale.multiplyScalar(1.16)
 }
 const skinTone=[0xfff8f5,0xf9dfc8,0xceab98,0x816764][skin]||0xf9dfc8
 const tone=new T.Color(skinTone)
 if(body&&config.complexion!=null)skinMultiplier(tone,config.complexion)
 if(body&&config.studio){
  m.userData.jersey=base.map
  m.userData.multiplier=tone
 }
 const dye=[0x47434b,0xbf9685,0x7a665b,0xffebb1,0x5f4534][hair]
 if(m.name.endsWith('opacity')){m.color.set(dye);return m}
 const gloves=body&&config.gloves
 m.customProgramCacheKey=()=>gloves?'kit-keeper':body?'kit-body':'kit-face'
 m.onBeforeCompile=shader=>{
  shader.uniforms.skin={value:tone}
  shader.uniforms.dye={value:new T.Color(dye)}
  if(body)shader.uniforms.bootInk={value:new T.Color(config.boots||'#e8ecf0')}
  if(gloves){
   shader.vertexShader='attribute float glove; varying float grip;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngrip=glove;')
   shader.fragmentShader='varying float grip;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 padding=mix(vec3(.014,.028,.06),vec3(.84,.94,1.),smoothstep(.69,.79,grip));
    diffuseColor.rgb=mix(diffuseColor.rgb,padding,smoothstep(.08,.14,grip));
   `)
  }
  shader.fragmentShader='uniform vec3 skin,dye,bootInk;\n'+shader.fragmentShader.replace('#include <map_fragment>',
   '#include <map_fragment>\n'+(body?`
    vec2 uvKit=vMapUv*480.;
    float side=min(uvKit.x,480.-uvKit.x);
    vec2 footprint=fwidth(uvKit);
    float closeWeave=1.-smoothstep(.19,.57,max(footprint.x,footprint.y));
    if((side<134. && uvKit.y>99. && uvKit.y<151.) || (uvKit.y>280. && side<130. && diffuseColor.r>diffuseColor.b*1.28)) diffuseColor.rgb*=skin;
    else if(uvKit.y>411. && side>98. && side<188.){
      float panel=smoothstep(6.,9.,abs(side-144.));
      diffuseColor.rgb*=mix(vec3(.93),bootInk,.78+.22*panel);
    }else if(uvKit.y<396. && side>152.){
      diffuseColor.rgb*=1.+.085*closeWeave*sin(uvKit.y*8.3)*cos(uvKit.x*7.2);
    }
   `:`
    vec3 skinRGB=diffuseColor.rgb;
    float hairline=(1.-smoothstep(.05,.24,skinRGB.r))*(1.-smoothstep(.22,.34,vMapUv.y));
    if(vMapUv.y<.76) diffuseColor.rgb*=mix(skin,dye,hairline);
   `))
 }
 return m
}
