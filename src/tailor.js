import * as T from 'three'
import {fitWardrobe,garmentFrame} from './physique.js'
import {registerDetail} from './human-detail.js'
import {preserveDetail} from './texels.js'
import {clubEmblem} from './club-emblems.js'
import {clubs} from './data.js'
import {teamKit} from './team-kit.js'
import {outfit} from './wardrobe.js'
import {servicePrint,serviceColor} from './service-shirt.js'
import {glass} from './blue-hour.js'
import {glazes,radius,contour} from './throwing.js'

// The chest print uses the original profile, silhouette, glaze and rows.
// No texture or generated image is added to the career save.
function personalPrint(g,p,ink,gold){
 const n=p.r.length-1,scale=10.91/Math.max(...p.r)
 const rim=p.r[n]*scale
 const glaze=glazes[p.glaze]
 g.lineJoin='round'
 g.beginPath()
 g.moveTo(-rim,-6.8)
 g.bezierCurveTo(-rim,-17.8,rim,-17.8,rim,-6.8)
 g.strokeStyle=gold;g.lineWidth=.76;g.stroke()
 g.beginPath()
 for(let i=0;i<=n;i++)g.lineTo(p.r[i]*scale,11.43-i/n*18.53)
 for(let i=n;i>=0;i--)g.lineTo(-p.r[i]*scale,11.43-i/n*18.53)
 g.closePath()
 g.fillStyle=glaze.hex;g.fill()
 g.strokeStyle=ink;g.lineWidth=.78;g.stroke()
 g.fillStyle=glaze.detail
 g.fillRect(-rim,-6.54,2*rim,1.05)
 const foot=p.r[0]*scale
 g.fillRect(-foot,9.94,2*foot,.77)
 for(const [i,tint] of p.beads.entries()){
  const y=[.487,.227,.747][i]
  const r=radius(p.r,y)*scale
  for(const dx of [-.629,0,.629]){
   g.beginPath()
   for(let j=0;j<=32;j++){
    const [a,b]=contour(p.motif,Math.PI*j/16)
    g.lineTo(r*(dx+.244*a),11.43-18.53*y+b*(i?1.5:2.61))
   }
   g.closePath()
   g.fillStyle=glass[tint].hex;g.fill()
   g.lineWidth=.349;g.strokeStyle=gold;g.stroke()
  }
 }
}

// Front and back islands of the cotton tee in the 288-unit reference atlas.
// Normal maps keep the original folds underneath the screen print.
function cotton(map,id,piece,previous){
 const side=id==='support'&&(piece||clubs[0]),sail=id==='sail',post=id==='post',blue=id==='craft'
 const canvas=previous?.image||document.createElement('canvas')
 if(!previous)canvas.width=canvas.height=1536
 const g=canvas.getContext('2d'),scale=canvas.width/288
 g.setTransform(scale,0,0,scale,0,0)
 g.clearRect(0,0,288,288)
 g.drawImage(map.image,0,0,288,288)
 const ink=side?side[3]:sail?'#20435a':'#ffe4ab',terra='#db6837',base=side?side[2]:blue?'#122c4a':sail?'#e3d8b5':post?'#813326':'#183538'
 function strip(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function line(coords,color,stroke=0){
  g.beginPath()
  for(let i=0;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1])
  if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke()}
  else{g.fillStyle=color;g.fill()}
 }
 function circle(x,y,r,color,w){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2)
  if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke()}
  else{g.fillStyle=color;g.fill()}
 }
 g.save()
 line([91,3,197,3,197,109,187,118,187,160,197,169,197,203,190,212,187,249,97,249,97,213,91,203,91,168,102,160,102,118,91,109],base)
 g.clip()
 if(side){
  for(let x=88;x<198;x+=11){
   strip(x,0,5,249,'#ffffff11')
   strip(x+5,0,.46,249,'#07142333')
  }
  for(const y of [10,12,236,238])strip(87,y,114,.92,ink)
  for(const x of [110,176])strip(x,6,2,236,ink)
  clubEmblem(g,side,144,181,25)
  g.fillStyle=ink;g.font='900 6px Arial';g.textAlign='center'
  g.fillText(side[0].toLocaleUpperCase('tr-TR'),144,203,54)
  g.save();g.translate(144,80);g.rotate(Math.PI)
  g.font='900 7px Arial';g.fillText(side[1],0,-14,36)
  g.font='900 38px Arial';g.fillText('27',0,22)
  g.restore()
 }else if(sail){
  for(let y=14;y<247;y+=9){
   if(y>107&&y<161)continue
   strip(86,y,115,3.3,ink);strip(86,y+4,115,.6,ink)
  }
  circle(158,229,6.4,'#eddbb7');circle(158,229,5.65,terra,.6)
  circle(158,226.2,1.13,ink,.66)
  line([158,227,158,232.5],ink,.88);line([155.7,228.4,160.3,228.4],ink,.85)
  line([154.6,230.6,158,232.5,161.4,230.6],ink,.86)
 }else if(blue){
  const mint='#63d9c2',gold='#efa749'
  g.save();g.translate(144,184)
  circle(0,0,20,ink,.39);circle(0,0,18.94,mint,.23)
  if(piece)personalPrint(g,piece,ink,gold)
  else{
   g.beginPath();g.ellipse(0,-5.78,5.7,9.5,0,Math.PI,Math.PI*2);g.strokeStyle=gold;g.lineWidth=.73;g.stroke()
   line([-6,-7,6,-7,5,-4,9.78,1,10,5.5,7.6,9.2,5,11.8,-5,11.8,-7.6,9.2,-10,5.5,-9.78,1,-5,-4,-6,-7],ink,.61)
   for(let i=-1;i<=1;i++){
    const x=i*5.71
    line([x,0,x+2.24,3.8,x,8,x-2.24,3.8],i?mint:gold)
   }
   for(let j=-2;j<=2;j++)circle(j*2.78,-1.51,1,gold)
   strip(-6,-6.15,12,1.13,gold)
  }
  for(let j=-1;j<=1;j++)strip(j*6-2.26,14,4.52,.72,mint)
  for(let j=0;j<35;j++){
   const x=Math.sin(j*173.5)*29,y=(j*37%35)-15
   const col=j%5?mint:gold
   strip(x-.28,y-123,.56,2.33,col)
   strip(x-1.17,y-122.11,2.33,.56,col)
  }
  line([-23,-98,-14,-103,-11,-99,0,-101,9,-99,14,-104,18,-100,24,-99],mint,.62)
  strip(-25,-96,50,.7,gold)
  g.restore()
 }else if(post){
  g.save();g.translate(144,186);g.rotate(-.081)
  const blue='#112f39',gold='#f4a452'
  strip(-17,-20,34,40,ink)
  for(let i=-4;i<=4;i++)for(const x of [-17,17])circle(x,i*4.5,1.02,base)
  for(let i=-3;i<=3;i++)for(const y of [-20,20])circle(i*4.5,y,1.02,base)
  strip(-14.8,-17.9,29.6,35.8,blue)
  strip(-13.9,-17,27.8,27.1,gold)
  circle(4,-7,7.3,terra)
  circle(4,-7,6.73,ink)
  for(let k=1;k<=3;k++){
   const a=k*2.5
   line([-9+a,-14+a*.4,-7+a,-13+a*.4,-5.5+a,-14.7+a*.4],blue,.48)
  }
  line([-14,-1,-10,-2,-8,-.9,-5,-1.2,-1,.2,3,-1,4,-.8,9,-1.9,11,-.7,14,-2,14,3,-14,3],terra)
  strip(-14,-3,28,1,blue)
  for(const x of [-9,9]){
   strip(x-.77,-10.7,1.54,13.8,blue)
   for(let i=-3;i<=3;i++)strip(x+i*1.26-.12,-9.1+Math.abs(i)*1.35,.24,6.7-Math.abs(i)*1.35,blue)
   line([x-5,-3.1,x,-10.2,x+5,-3.1],blue,.41)
  }
  strip(-14,1.4,28,9.1,blue)
  for(let j=0;j<4;j++)for(let i=0;i<5;i++)
   strip(-13+5.4*i,3.3+j*1.84,2.3+1.74*Math.abs(Math.sin(i*13+j)),.34,(i+j)%3?ink:gold)
  g.fillStyle=ink;g.font='bold 4.4px Georgia';g.textAlign='center'
  g.fillText('ASTER   27',0,15.37)
  g.restore()
 }else{
  // Bow, double deck, rails, funnel, sea and two gulls.
  g.save();g.translate(144,184)
  circle(0,0,19,ink,.57);circle(0,0,17.9,ink,.2)
  circle(5,-4.5,7.4,terra)
  for(let j=0;j<3;j++)for(let i=-2;i<=1;i++)
   line([i*5,9+2*j,i*5+2.5,8.25+2*j,i*5+5,9+2*j],ink,.56)
  line([-14.6,2,14.6,2,10.4,6.7,-11.3,6.7],ink)
  strip(-11,-1.7,22,3.9,ink);strip(-7.3,-4.4,14.6,3.2,ink)
  strip(-1.84,-9.1,3.68,5,ink);strip(-1.88,-8.1,3.76,1.58,terra)
  strip(-9,-9.9,.52,9.1,ink);line([-9,-9.7,-13,-8.6,-9,-7.55],terra)
  for(let i=0;i<10;i++)strip(-9.8+i*2.04,-.91,1.23,1.7,base)
  for(let i=0;i<6;i++)strip(-6+i*2.08,-3.98,1.28,1.48,base)
  for(let j=0;j<2;j++){
   const x=-4+6*j,y=-11.1-j*2
   line([x-2,y-1,x,y,x+2.2,y-.9],ink,.55)
  }
  g.restore()
 }
 const tint=g.createLinearGradient(95,0,193,0)
 for(const [point,color] of [[0,'#08130e66'],[.44,'#d5dbc109'],[.8,'#08130e08'],[1,'#08130e6c']])tint.addColorStop(point,color)
 strip(89,0,117,249,tint)
 circle(144,137,13.3,base);circle(144,137,12.8,ink,.52)
 g.restore()
 for(const x of [0,201]){
  strip(x,132,87,33,base)
  strip(x,162.5,87,1.1,ink)
  if(sail)for(let j=0;j<3;j++)strip(x,138+9*j,87,3.3,ink)
 }
 if(previous){previous.needsUpdate=true;return previous}
 const tex=new T.CanvasTexture(canvas)
 tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
}

// Hands, forearms, neckline and shorts occupy separate regions on the
// different Rocketbox atlases. Keep shading, fabric and prints intact.
const sourceSkin={
 red:0xc99377,tee:0xd09d7c,grey:0xc79279,denim:0x98674b,coat:0x82513c,
 track:0xaa7858,suit:0xc28e71,courier:0xca8f72,chef:0xd4a78a,rose:0xd3a085,
 blue:0xd2a084,pink:0xd19879,jacket:0xd2a084,trainer:0xd2a085
}
const hands='side<.198&&y<.257',legs='side<.29&&y>.781',neck='side>.413&&y>.388&&y<.561'
const arms='side<.345&&y>.264&&y<.537'
const zones={
 chef:hands,rose:hands+'||(side<.226&&y>.299&&y<.517)||('+neck+')',
 trainer:hands+'||(y>.248&&y<.56)',blue:hands+'||('+arms+')',pink:hands,
 jacket:hands+'||('+legs+')||('+neck+')',
 tee:'side<.302&&y>.568',red:'side<.251&&y>(vMapUv.x<.5?.721:.853)'
}
// The original f008 tee has an open panel under a long ponytail.
// Reuse the hem vertices so the fabric still follows its skin weights.
export function mendShirt(body){
 const g=body.geometry
 if(body.material.name!=='f008_body'||g.attributes.position.count!==2721)return
 const tri=Array.from(g.index.array)
 const hem=[349,346,345,343,344,293,290,289,287,285]
 for(let i=1;i<hem.length;i++)tri.push(352,hem[i],hem[i-1])
 g.setIndex(tri)
}

// Garment colours stay with people even when they switch scenes. Use
// the original print and luminance for folds, seams and worn patches.
const dye={
 810:0x142d52,811:0x1b2952,812:0x98beb6,813:0x0b5965,814:0x02304c,815:0x745646,
 816:0x087579,818:0x0b294d,819:0x187377,820:0x663724,807:0x115966,
 202:0xa94752,204:0x74a9a8,206:0x44433c,207:0x88482c,209:0x445378,
 212:0x499991,215:0x841e32,216:0x884b23,217:0x427b7a,219:0x71819e,
 220:0x8d4257,221:0x324759,222:0x2c4841,223:0x855846,224:0xc4893d,231:0xb67158,
 233:0x70607e,234:0xa5566f,235:0x39644c,236:0x45314c,238:0x426571,
 240:0x483b36,242:0x4a7896,243:0x738664,244:0x719cbb,249:0x9d5629,
 250:0x633239,251:0x635782,255:0x384967,321:0x337275,323:0x846648,
 324:0xa55f55,325:0x1b5658,427:0x19334c,568:0x937e6b,569:0x384870,
 665:0x7b4651,666:0x567982,667:0x325e4d,731:0x447865,733:0xb14934
}
const shirts={
 // Test the atlas island before applying dye. Hands can be a similar
 // colour to the old fabric. Each swatch is measured in linear light.
 rose:['side>.312||(y>.268&&y<.552)',.31],
 pink:['(y<.76&&(side>.30||(y>.27&&y<.53)))&&diffuseColor.r>1.17*diffuseColor.b',.53],
 blue:['side>.328&&y<.78',.18],
 trainer:['side>.326&&y<.78',.28],
 courier:['side>.31&&y<.79||(side<.277&&y>.419&&y<.84)',.069],
 grey:['(side>.268&&y<.875)||(y>.423&&y<.84)',.151],
 track:['diffuseColor.b>diffuseColor.r*1.7&&diffuseColor.b>diffuseColor.g*1.67&&diffuseColor.b>.022',.032],
 red:['side>.32&&y<.879||side<.311&&y>.451&&y<(vMapUv.x<.5?.729:.853)',.10],
 tee:['(side>.28&&y<.85)||(y>.451&&y<.575)',.019],
 chef:['(side>.31&&y>.05)||(y>.241&&y<.62)',.766],
 jacket:['side>.296||y>.265&&y<.516',.024]
}
function handTint(model,identity){
 const target=new T.Color(identity.complexion??[0xebb68c,0xe7a57a,0xc48765,0x936045][identity.skin])
 const base=new T.Color(sourceSkin[model])
 return new T.Color(target.r/base.r,target.g/base.g,target.b/base.b)
}
// Keep a single GPU program for the street wardrobes. The atlas selection
// is constant for the whole draw, even when two people wear different dyes.
const layouts=Object.keys(sourceSkin)
const regions=layouts.map((model,i)=>{
 const skin=zones[model]||'side<.238&&y>.824'
 const fabric=shirts[model]?.[0]||'false'
 return `case ${i}: exposed=(${skin}); dyed=(${fabric}); break;`
}).join('\n')
const clothShader=`
   #include <color_fragment>
   float side=min(vMapUv.x,1.-vMapUv.x),y=vMapUv.y;
   bool exposed=false,dyed=false;
   switch(clothLayout){
    ${regions}
   }
   if(exposed&&diffuseColor.r>diffuseColor.b*1.27&&diffuseColor.g>diffuseColor.b*1.04){
    diffuseColor.rgb*=skinBalance;
    if(clothLayout==${layouts.indexOf('rose')}&&side>.414)diffuseColor.rgb*=1.33;
   }else if(garment.r>0.&&dyed){
    if(clothLayout==${layouts.indexOf('blue')}||clothLayout==${layouts.indexOf('trainer')}){
     // Sample an adjacent patch of cotton in the area of the old
     // ponytail shadow. The normal map retains the original creases.
     vec2 back=(vMapUv-vec2(.5,clothLayout==${layouts.indexOf('blue')}?.355:.298))/vec2(.094,.134);
     float blend=1.-smoothstep(.69,1.18,length(back));
     diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(map,vec2(vMapUv.x,.128+.35*y)).rgb,blend);
    }
    float luma=dot(diffuseColor.rgb,vec3(.308,.594,.098));
    diffuseColor.rgb=mix(diffuseColor.rgb,luma*garment,.95);
   }
`
export function streetMaterial(source,model,identity,tint){
 if(!source.map||!sourceSkin[model])return source
 const material=source.clone()
 const grey=shirts[model]?.[1]??1
 const swatch=tint??dye[identity.seed]
 const patch=servicePrint(material,identity.seed,model)
 material.customProgramCacheKey=()=>patch?'service-shirt':'street-body'
 material.onBeforeCompile=s=>{
  s.uniforms.clothLayout={value:layouts.indexOf(model)}
  s.uniforms.skinBalance={value:handTint(model,identity)}
  s.uniforms.garment={value:new T.Color(swatch??0xffffff).multiplyScalar(swatch?1/grey:0)}
  if(patch)s.uniforms.serviceMark={value:patch}
  s.fragmentShader='uniform vec3 skinBalance,garment; uniform int clothLayout;\n'+(patch?'uniform sampler2D serviceMark;\n':'')+
   s.fragmentShader.replace('#include <color_fragment>',patch?serviceColor(clothShader,layouts.indexOf('rose')):clothShader)
 }
 return preserveDetail(material)
}
function fabric(source,choice,identity,piece){
 const m=source.clone(),tee=choice.model==='tee'
 if(tee)m.map=cotton(source.map,choice.id,piece)
 const skin=handTint(choice.model,identity)
 m.customProgramCacheKey=()=>tee?'cotton-print':'outerwear'
 m.onBeforeCompile=shader=>{
  shader.uniforms.skinBalance={value:skin}
  shader.fragmentShader='uniform vec3 skinBalance;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 clothUV=vMapUv*288.;
   float side=min(clothUV.x,288.-clothUV.x);
   bool palm=clothUV.y>238.&&side<68.;
   ${tee?'palm=palm||(clothUV.y>165.&&side<84.);':''}
   if(palm&&diffuseColor.r>diffuseColor.b*1.23)diffuseColor.rgb*=skinBalance;
   else{
    vec2 texel=clothUV*3.82;
    float stitch=1.-smoothstep(.18,.55,length(fwidth(texel)));
    diffuseColor.rgb*=1.+stitch*.061*sin(texel.x*6.28)*cos(texel.y*6.28);
   }
  `)
 }
 return preserveDetail(m)
}

// Change the skinned layer only. The actor, face, skeleton, IK, blink and gait
// continue uninterrupted. An outfit allocates its atlas on the first fitting.
// A borrowed sports top uses the same bones, head, hands and skin as the
// street outfit. These layers never enter the purchased wardrobe.
function captainBand(garment){
 // In bind pose, one metre along the sleeve is one metre along the arm.
 // Interpolate that coordinate through the skinned triangles, including
 // on the sleeveless training top. No floating mesh or per-frame fitting.
 const {arm,elbow,local}=garmentFrame(garment)
 const mid=arm.clone().lerp(elbow,.536)
 const twist=new T.Quaternion().setFromUnitVectors(elbow.clone().sub(arm).normalize(),new T.Vector3(0,1,0))
 const matrix=new T.Matrix4().makeRotationFromQuaternion(twist)
  .multiply(new T.Matrix4().makeTranslation(-mid.x,-mid.y,-mid.z)).multiply(local)
 const m=garment.material,compile=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-captain'
 m.onBeforeCompile=function(s,r){
  compile.call(this,s,r)
  s.uniforms.sleeveFrame={value:matrix}
  s.vertexShader='uniform mat4 sleeveFrame; varying vec3 sleevePos;\n'+s.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nsleevePos=(sleeveFrame*vec4(position,1.)).xyz;')
  s.fragmentShader='varying vec3 sleevePos;\n'+s.fragmentShader.replace('#include <alphamap_fragment>',`
   #include <alphamap_fragment>
   float bandY=abs(sleevePos.y);
   float bandAA=clamp(fwidth(sleevePos.y)*.65,.0006,.021);
   float tape=(1.-smoothstep(.034-bandAA,.034+bandAA,bandY))*(1.-smoothstep(.093,.114,length(sleevePos.xz)));
   float piping=smoothstep(.024-bandAA,.024+bandAA,bandY);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.98,.72,.20),vec3(.012,.055,.068),piping),tape);
  `)
 }
}
function pitchWear(id,female,identity,number){
 if(id!=='sand0'&&id!=='sand1')return
 const coral=id==='sand1'
 return {model:female?'trainer':'striker',shirt:coral?'#f3623c':'#22c6a4',trim:coral?'#661f2d':'#064540',
  name:coral?'Mercan':'Laguna',club:coral?'MER':'LAG',pattern:coral?3:1,num:number??(identity.seed%32+1),
  complexion:identity.complexion,skin:identity.skin}
}
export function layers(parent,root,kit,cast,identity,female=false,number){
 const built=new Map([['kit',kit]])
 let current=kit,atlas,printed
 return (id,piece)=>{
  const sport=pitchWear(id,female,identity,number)
  const choice=sport||outfit(id)
  if(!choice)return
  const captain=sport&&piece===true,slot=captain?id+'Captain':id
  let next=built.get(slot)
  if(!next){
   let body
   cast.get(choice.model)?.traverse(p=>{
    if(p.isSkinnedMesh&&p.material.name.endsWith('_body'))body=p
   })
   if(!body)return
   next=body.clone(false)
   const bones=body.skeleton.bones.map(b=>kit.skeleton.bones.find(t=>t.name===b.name))
   if(!bones.every(Boolean))return
   next.skeleton=new T.Skeleton(bones,body.skeleton.boneInverses)
   fitWardrobe(next,identity.form,choice.model)
   next.material=!sport?fabric(body.material,choice,identity,piece):
    female?streetMaterial(body.material,choice.model,identity,sport.shirt):
     preserveDetail(teamKit(body.material,sport))
   if(captain)captainBand(next)
   if(id==='craft'){atlas=body.material.map;printed=piece}
   next.boundingSphere=kit.boundingSphere.clone()
   kit.parent.add(next)
   registerDetail(parent,root,[next],false)
   built.set(slot,next)
  }
  if(id==='craft'&&printed!==piece){
   cotton(atlas,id,piece,next.material.map)
   printed=piece
  }
  if(current===next)return current
  current.visible=false;current.userData.shelved=true
  next.visible=true;next.userData.shelved=false
  current=next
  return current
 }
}
