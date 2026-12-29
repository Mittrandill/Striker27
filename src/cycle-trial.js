import {before,day,available,gain,update,record} from './career.js'
import {seconds} from './open-water.js'

// The last turn lines up with the narrow lane leading to the card reader.
export const course=[
 {x:-31,z:13.3,r:2,name:'Sahil · Start'},
 {x:-41,z:8,r:2.2,name:'Kordon'},
 {x:-44.5,z:-9,r:2.2,name:'Sahil yolu'},
 {x:-42.5,z:-27,r:2.2,name:'Batı yolu'},
 {x:-43,z:-43,r:2.2,name:'Kavşak'},
 {x:-43,z:-53.55,r:1.1,name:'Sola dön'},
 {x:-59,z:-53.6,r:1.75,name:'Kulüp · Finiş'}
]

// Interpolate entry into the timing circle between physics samples.
function entry(p,x,z,c){
 const dx=c.x-x,dz=c.z-z,u=x-p.x,v=z-p.z
 const d=u*u+v*v-p.r*p.r
 if(d<=0)return 0
 const a=dx*dx+dz*dz,b=u*dx+v*dz,h=b*b-a*d
 if(b>=0||h<0)return
 const t=(-b-Math.sqrt(h))/a
 if(t<=1)return t
}

export class CycleTrial{
 next=-1
 elapsed=0
 get active(){return this.next>=0}
 get target(){return course[this.next]}
 get label(){return this.next?this.next+'/'+(course.length-1)+' · '+this.target.name:this.target.name}
 stop(){
  this.next=-1
  return 'Bisiklet parkurundan ayrıldın.'
 }
 toggle(c){
  if(this.active)return this.stop()
  if(!c.riding)return
  if(!before(c))return 'Maç vakti. Kulüpteki takım otobüsüne git.'
  this.elapsed=0
  this.splits=[]
  this.next=0
  return 'Sahildeki yeşil halkaya ulaşınca süre başlar.'
 }
 step(c,dt,x,z){
  if(!this.active)return
  if(!c.riding||!before(c))return this.stop()
  const t=entry(this.target,x,z,c)
  if(this.next)this.elapsed+=dt
  if(t==null)return
  if(this.next++===0){
   this.elapsed=dt*(1-t)
   return 'Süre başladı · Yeşil halkaları takip et.'
  }
  const time=Math.round((this.elapsed-dt*(1-t))*100)
  this.splits.push(time)
  if(this.next<course.length){
   const previous=c.cycleSplits?.[this.next-2]
   const delta=previous==null?'':(time>previous?'+':time<previous?'−':'±')+seconds(Math.abs(time-previous))
   if(this.next===course.length-2)return 'Dar dönüş · Fren yap ve sola dön.'
   return delta?'Rekora göre '+delta:'Ara süre · '+seconds(time)
  }
  this.next=-1
  const best=!c.cycleBest||time<c.cycleBest
  if(best){c.cycleBest=time;c.cycleSplits=this.splits}
  const reward=available(c,'cycleTrial')
  if(reward){
   c.dates.cycleTrial=day(c)
   gain(c,20);update(c,{mood:3})
  }
  const message=(best?'Yeni rekor':'Finiş')+' · '+seconds(time)+(reward?' · +20 XP · Moral +3':'')
  if(best||reward)record(c,'Sahilden kulübe · '+message)
  return message
 }
}
