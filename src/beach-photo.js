import {cam,PI,aimSun} from './engine.js'
import {btn,icon} from './ui.js'
import {films} from './postcards.js'
import {captureFrame} from './camera-view.js'
import {portraitStance} from './squad-portrait.js'
import {beachField as f} from './beach-plans.js'
import {playingOrder,scoreText} from './beach-results.js'

const poses=['Takım pozu','Kutlama','Omuz omuza']
const {atan,tan,max}=Math

// The photo uses the five actual participants (including the substitute).
// The camera frame and the saved JPEG are both 8:5 on any screen.
export function beachPhoto(w,canvas,round){
 const field=w.beachBall,ids=playingOrder(round,round.side)
 const group=ids.map(id=>field.roster.get(id))
 if(!field.pitch||group.some(o=>!o||o.aboard||o.closed||o.serving||o.chatting||o===w.companion))return
 const camera={fov:cam.fov,near:cam.near}
 const oldFilter=canvas.style.filter
 const turns=group.map(o=>o.q.root.rotation.y)
 for(const o of group)o.chatting=true
 const subjects=[group[1].q,group[0].q,group[2].q,group[3].q,w.player]
 const s={
  round,group,age:0,poseIndex:0,film:0,lens:34.8,subject:'',name:'Aster · '+scoreText(round),
  mount(node){
   node.innerHTML='<section class="sandStudio">'+
    '<header><div><small>Takım fotoğrafı</small><b>'+scoreText(round)+'</b></div>'+btn('close',icon('close'),'','Maç sonucuna dön')+'</header>'+
    '<div class="sandCrop" aria-hidden="true"></div><div class="sandStudioActions">'+
    btn('sand:pose','','','Pozu değiştir · Oklar')+btn('sand:snap',icon('shutter'),'','Fotoğraf çek · E')+
    btn('sand:film','','','Film değiştir · F')+'</div></section>'
   this.poseButton=node.querySelector('[data-act="sand:pose"]')
   this.filmButton=node.querySelector('[data-act="sand:film"]')
   this.render()
  },
  render(){
   this.poseButton.textContent=poses[this.poseIndex]
   this.filmButton.textContent=films[this.film][0]
  },
  control(k,down){
   if(!down||this.shot)return
   if(k==='Space'||k==='KeyE')return 'snap'
   if(k==='ArrowLeft'||k==='ArrowRight')this.poseIndex=(this.poseIndex+(k==='ArrowLeft'?2:1))%poses.length
   if(k==='KeyF'){
    this.film=(this.film+1)%films.length
    canvas.style.filter=films[this.film][1]
   }
   this.render()
  },
  step(dt){this.age+=dt},
  view(world,dt=0){
   const close=this.poseIndex===2,celebrate=+(this.poseIndex===1)
   const z=f.z+.88
   const lens=this.lens=close?29.7:34.8
   const distance=close?3.85:4.779
   const height=close?1.37:1.183
   const target=close?1.14:.946
   cam.position.set(f.x,height,z-distance)
   cam.lookAt(f.x,target,z-.13)
   cam.fov=360/PI*atan(tan(lens*PI/360)*max(1,1.6/cam.aspect))
   cam.near=.068;cam.updateProjectionMatrix()
   for(const [i,q] of subjects.entries()){
    const front=i===4&&!close
    const u=i===4?0:(i<2?i-2:i-1)*(close?.623:.696)
    const x=f.x-u,v=z-(front?.666:close&&i===4?.136:.086*u*u)
    const angle=atan(u/(distance+v-z))*.64
    q.root.visible=true
    q.root.position.set(x,w.sand.height(x,v)+.017,v)
    q.root.rotation.set(0,PI-angle,0,'YXZ')
    if(q.motion)Object.assign(q.motion,{glance:0,dip:0,notice:0,groundOffset:0,load:0,effort:0})
    q.shade.position.y=.01
    q.animate(dt,0,0,'',this.age+i*.347)
    portraitStance(q,front,i,angle,celebrate,this.age+i*.629)
   }
   const prop=field.pitch
   prop.display(w,{x:0,z:f.z-z+1.22,y:0,rollX:1.3,rollZ:2.48})
   // The town already has a local fill, normally parked inside a shop.
   // Reuse it like a warm sand reflector, without recompiling every material
   // for an extra light. The next street frame puts it back in its building.
   if(w.shopLight){
    w.shopLight.position.set(f.x+.42,2.51,z-3.38)
    w.shopLight.color.set('#fff0dc')
    w.shopLight.intensity=13.6
   }
   aimSun(w.sun,w.player.root.position)
  },
  capture(){
   this.view()
   return captureFrame(canvas,this.film,this.lens)
  },
  end(){
   for(const [i,o] of group.entries()){
    o.chatting=false
    o.q.root.rotation.y=turns[i]
   }
   for(const q of subjects)q.faceControls?.(0,0,0,0)
   field.end()
   Object.assign(cam,camera);cam.updateProjectionMatrix()
   canvas.style.filter=oldFilter
   return {beachRound:round}
  }
 }
 return s
}
