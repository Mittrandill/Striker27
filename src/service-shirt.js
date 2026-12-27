import {CanvasTexture,SRGBColorSpace} from 'three'
import {byId} from './cast-list.js'

const outfits={
 807:'rescue',810:'road',811:'patrol',812:'doctor',813:'rescue',814:'rescue',
 816:'lift',818:'chief',819:'desk'
}
const ink='#142a43',white='#edf4e7',silver='#cedfd9'
const colors={rescue:'#fb5327',lift:'#f79924',road:'#cced38',patrol:'#1e3751'}
export const dutyColor=id=>colors[outfits[id]]

// Map the front, shoulders and back onto the shirt's own atlas. All
// markings follow its skin weights, seams, folds and normal map at any LOD.
export function servicePrint(material,id,model){
 const role=outfits[id]
 const short=model==='rose'
 if(!role||(!short&&model!=='grey'))return
 const police=role==='road'||role==='patrol'||role==='chief'
 const aid=role==='rescue',lift=role==='lift',coat=role==='doctor'
 const cloth=dutyColor(id)
 const unit=police?'POLİS':lift?'VINE':aid?'ACİL':'MERIDIAN'
 const name=byId.get(id).name.split(' ').at(-1).toUpperCase()
 const canvas=document.createElement('canvas')
 canvas.width=576;canvas.height=1248
 const g=canvas.getContext('2d')
 g.setTransform(1.5,0,0,1.5,288,-60)
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
 function text(label,x,y,size,color,width){
  g.fillStyle=color;g.textAlign='center';g.textBaseline='middle'
  g.font='bold '+size+'px Arial'
  g.fillText(label,x,y,width)
 }
 function edge(path,color,width){
  g.beginPath();g.moveTo(...path[0])
  for(let i=1;i<path.length;i++)g.lineTo(...path[i])
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 function cross(x,y,r){
  g.save();g.translate(x,y)
  rect(-r,-r,2*r,2*r,ink)
  for(let i=0;i<3;i++){
   rect(-.18*r,-.85*r,.36*r,1.7*r,white)
   g.rotate(Math.PI/3)
  }
  g.restore()
 }
 function band(x,y,w,h){
  rect(x,y-1.25,w,h+2.5,'#192c3f6b')
  rect(x,y,w,h,silver);rect(x,y+1.3,w,h*.23,white)
 }
 function pocket(x,y,w){
  rect(x-w/2-1,y,w+2,46,'#07112458')
  rect(x-w/2,y,w,44,cloth)
  rect(x-w/2,y,w,12,'#00000029')
  rect(x-w/2+1.5,y+1.5,w-3,1,'#ffffff87')
  rect(x-6,y+3,12,5,ink)
 }
 // The back panel of each UV island is upside down.
 const shoulder=short?435:544
 for(const front of [true,false]){
  const length=front?(short?303:309):(short?356:328)
  g.save()
  g.translate(0,shoulder);g.scale(front?1:-1,(front?1:-1)*length/280)
  if(cloth){
   const n=front?(short?89:98):54
   g.beginPath()
   g.moveTo(-90,-1)
   g.lineTo(-90,1);g.bezierCurveTo(-65,18,-63,n*.78,0,n)
   g.bezierCurveTo(63,n*.78,65,18,90,1)
   g.lineTo(119,1);g.bezierCurveTo(118,86,104,105,short?151:168,143)
   g.lineTo(short?151:168,280);g.lineTo(short?-151:-168,280)
   g.lineTo(short?-151:-168,143);g.bezierCurveTo(-104,105,-118,86,-119,1)
   g.closePath()
   g.fillStyle=cloth;g.fill();g.strokeStyle=ink;g.lineWidth=4;g.stroke()
   g.clip()
   for(const s of [-1,1]){
    const path=[[s*99,0],[s*87,90],[s*86,182]]
    edge(path,'#19314865',22);edge(path,silver,19);edge(path,white,3.5)
    edge([[s*110,92],[s*108,161],[s*124,272]],'#10294554',2)
   }
   band(-170,175,340,19);band(-170,227,340,17)
   rect(-172,266,344,16,ink)
   if(police){
    rect(-169,199,338,22,ink)
    for(let i=-15;i<=15;i++)rect(i*11,199+(i%2?0:11),11,11,white)
   }
   if(front){
    pocket(62,157,73);pocket(-62,157,73)
    rect(-5.5,98,11,186,'#0a1c2c');rect(-1,98,2,184,'#82949a')
    for(let i=102;i<275;i+=3.5)rect(-2,i,4,1.2,'#b6bcb9')
    rect(-3.5,105,7,15,silver)
    rect(-87,106,67,21,ink);text(unit,-53.5,117,16,white,60)
    rect(20,108,68,17,ink);text(name,54,117,12,white,60)
    if(aid)cross(49,145,13.5)
    if(police){
     rect(39,130,25,23,ink);text('27',51,142,15,'#f4d174',20)
    }
    // Clip-on radio with a speaker grille, side switch and cable.
    edge([[-89,121],[-102,105],[-105,91],[-99,73],[-97,42]],ink,3)
    rect(-105,121,40,55,'#0b1721');rect(-101,126,32,45,'#27313a')
    rect(-100,117,10,6,ink);rect(-70,125,4,8,'#dd6f29')
    for(let i=0;i<6;i++)rect(-98,135+i*4,25,1.6,'#62717b')
    rect(-98,129,5,2.6,'#68df80');rect(-98,163,24,5,'#131e29')
   }else{
    rect(-97,74,194,61,ink)
    text(unit,0,106,47,white,172)
    if(aid)cross(0,154,15)
    else text(police?'PORT AZURE':'ASANSÖR',0,153,16,role==='patrol'?white:ink,147)
   }
  }else if(front){
   rect(24,101,64,19,ink);text(police?'POLİS':'MERIDIAN',56,111,13,white,58)
   rect(-88,101,62,16,ink);text(name,-57,110,12,white,54)
   if(police){
    for(let i=0;i<3;i++)rect(32+i*15,125,10,8,'#edc275')
   }else{
    cross(56,142,16)
    if(coat){
     const tube=[[-62,34],[-28,79],[-20,130],[-16,151],[-11,155],[-4,157],[4,152],[18,138],[28,78],[59,33]]
     edge(tube,'#184458',4.8);edge(tube,'#9fbfbf',1.4)
     edge([[-6,156],[-4,169],[5,176],[15,176]],'#2d3d45',4.5)
     for(const [r,color] of [[10,ink],[8,silver],[6,'#96afaf']]){
      g.beginPath();g.arc(21,176,r,0,Math.PI*2);g.fillStyle=color;g.fill()
     }
    }
   }
  }
  g.restore()
 }
 const tex=new CanvasTexture(canvas)
 tex.flipY=false;tex.colorSpace=SRGBColorSpace;tex.anisotropy=4
 material.addEventListener('dispose',()=>tex.dispose())
 return tex
}

export function serviceColor(base,rose){
 return 'vec3 originalCloth=diffuseColor.rgb;\n'+base+`
   bool shortSleeve=clothLayout==${rose};
   // A cotton inset fills the low V on the short-sleeved uniform.
   // This UV island belongs to the shirt, below the rigged neck seam.
   if(shortSleeve&&side>.438&&y>.437&&y<.555&&originalCloth.g>1.15*originalCloth.b){
    diffuseColor.rgb=vec3(.009,.021,.039)*clamp(3.7*originalCloth.g,.4,1.5);
   }
   bool pants=shortSleeve?(y>.554&&side<.317):(y<.416&&side<.298);
   if(pants){
    float shade=dot(originalCloth,vec3(.299,.587,.114));
    diffuseColor.rgb=vec3(.015,.032,.058)*clamp(shade*(shortSleeve?5.8:3.),.27,2.2);
   }
   vec4 patchInk=texture2D(serviceMark,(vMapUv-vec2(.308,.04))/vec2(.384,.832));
   if(side>.319&&y<.87){
    float folds=mix(1.,dot(originalCloth,vec3(.308,.594,.098))*(shortSleeve?3.68:6.36),.77);
    diffuseColor.rgb=mix(diffuseColor.rgb,patchInk.rgb*clamp(folds,.3,1.44),patchInk.a);
   }
 `
}
