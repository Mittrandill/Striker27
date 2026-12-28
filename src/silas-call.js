import * as T from 'three'
import {person} from './people.js'
import {playerStyle} from './player-style.js'
import {disposeLevel} from './engine.js'

// An isolated portrait scene also works when the player opens the team
// sheet indoors. No changes to the town camera, clock or exposure.
function nightWindow(){
 const canvas=document.createElement('canvas')
 canvas.width=1536;canvas.height=896
 const g=canvas.getContext('2d')
 const ink=g.createLinearGradient(0,0,0,896)
 ink.addColorStop(0,'#07121c');ink.addColorStop(.54,'#235162');ink.addColorStop(1,'#030813')
 g.fillStyle=ink;g.fillRect(0,0,1536,896)
 let seed=12
 const roll=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let x=0;x<1536;x+=43){
  const y=290+roll()*212
  g.fillStyle=roll()<.44?'#091d29':'#112d37'
  g.fillRect(x,y,64,594-y)
 }
 function spot(x,y,r,col){
  const grad=g.createRadialGradient(x,y,0,x,y,r)
  grad.addColorStop(0,col+'ae');grad.addColorStop(.53,col+'a9')
  grad.addColorStop(.71,col+'70');grad.addColorStop(.92,col+'18');grad.addColorStop(1,col+'00')
  g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
 }
 g.globalCompositeOperation='lighter'
 for(let i=0;i<97;i++){
  const x=roll()*1536,y=405+100*roll()+53*Math.sin(.012*x),r=4+roll()**3*25
  const col=['#efa359','#e97340','#57b3c2','#a6d4db'][i%4]
  g.globalAlpha=.49+roll()*.37;spot(x,y,r,col)
  if(i%5===0)spot(x,y,r*.7,'#ffeecc')
  g.globalAlpha=.21
  for(let n=0;n<10;n++)spot(x+roll()*24,562+n*19,r*(1.35-n*.08),col)
 }
 g.globalAlpha=1;g.globalCompositeOperation='source-over'
 g.fillStyle='#070e17de'
 for(const x of [117,805,1235])g.fillRect(x-21,0,48,896)
 g.fillRect(0,616,1536,44)
 g.filter='blur(10px)'
 g.drawImage(canvas,0,0)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 return map
}
export function silasCall(renderer){
 const room=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.05,9)
 room.background=nightWindow()
 const actor=person(room,{look:'suit',portrait:true,hero:true,serial:9,identity:927,skin:1,hair:0,
  age:54,mass:84,height:184,appearance:playerStyle({
   face:7,skin:4,iris:9,cut:'slick',color:12,beard:'balbo',linked:false,beardColor:11,
   brows:9,browAngle:31,faceHeight:17,eyeSize:-13,cheekbones:39,eyeHeight:-16,
   jaw:39,chinWidth:13,bridge:41,noseDepth:8,corners:-32,beardLength:16
  })})
 const key=new T.DirectionalLight(0xffd7ad,2.25)
 key.position.set(3.75,2.15,3.18)
 const rim=new T.DirectionalLight(0x77d7fb,3.89)
 rim.position.set(-3.43,1.25,-2.56)
 const lift=new T.HemisphereLight(0xddeeff,0x687583,.61)
 room.add(key,rim,lift)
 let clock=0,voice=0,age=0
 if(actor){
  actor.root.rotation.y=.14
  actor.motion.glance=-.038
  actor.animate(.01,0,0,'',0)
 }
 return {
  speak(){voice=3.9;age=0},
  render(dt,frame){
   clock+=dt;age+=dt
   const talk=voice>0
   voice-=dt
   const {width,height,x,y}=frame.getBoundingClientRect()
   const scale=actor?.root.scale.y||1
   const drift=.024*Math.sin(.58*clock),ease=1-Math.exp(-clock*.55)
   camera.position.set((.062+drift)*scale,1.617*scale,(1.36-.165*ease)*scale)
   camera.lookAt(0,1.527*scale,0)
   const span=Math.min(height,width*1.2)
   camera.fov=360/Math.PI*Math.atan(Math.tan(.28798)*innerHeight/Math.max(1,span))
   camera.setViewOffset(innerWidth,innerHeight,(innerWidth-width)/2-x,(innerHeight-height)/2-y,innerWidth,innerHeight)
   if(actor){
    actor.animate(dt,0,0,talk?'talk':'',clock)
    const pause=Math.sin(age*3.35+.35)<-.76
    const mouth=talk&&!pause?(.19+.115*Math.sin(age*15.1)+.055*Math.sin(age*23.7))*Math.min(1,voice*4+.5):0
    actor.faceControls?.(.011,0,.078,Math.max(0,mouth))
    actor.tilt(actor.bones.Head,.045+.018*Math.sin(clock*2.8),-.067+.025*Math.sin(clock*1.17),-.021)
   }
   renderer.render(room,camera)
  },
  close(){room.background.dispose();disposeLevel(room)}
 }
}
