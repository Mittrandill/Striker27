import {teammates,mate} from './sun-crew.js'
import {breakIssue,serveCrate} from './lemonade.js'

export class TeamBreak{
 constructor(c,photo=false){
  this.c=c
  this.box=c.farm.case
  this.age=this.time=this.poseIndex=0
  this.stage=photo?'portrait':'choose'
  this.photo=photo
  this.done=this.changed=this.wide=false
  this.people=teammates.map((_,i)=>mate(c,i))
  const next=teammates.findIndex(t=>!c.farm.plans?.[t.id])
  this.choose(next===-1?(c.farm.rounds||0)%3:next)
 }
 choose(i){
  if(this.stage!=='choose'||!teammates[i])return
  this.pick=i
  this.person=this.people[i]
  this.task=teammates[i]
  this.plan=this.c.farm.plans?.[this.task.id]
 }
 line(){
  const {stage,plan,task,box}=this
  if(stage==='offer'){
   if(plan?.done)return task.success
   if(plan)return 'Sözümüz söz. '+task.target+'. Antrenman bitince buradayım.'
   return task.request
  }
  if(stage==='pour')return box.herb?'Fesleğen koktu burası. Evde mi yetiştirdin?':
   box.fresh?'Kabuğunun kokusu buraya kadar geldi. Bugün mü topladın?':
   box.grade===3?'Üçünü de nasıl aynı hizada doldurdun?':'Şunu da bana uzatsana. Antrenmanda dilim damağım kurudu.'
  if(stage==='sip')return this.promised?task.answer:'Bugün sadece mola. Hadi, şişeler havaya!'
  if(stage==='finish')return this.promised?task.target+' · '+this.person.name+' seni bekliyor.':
   box.herb?'Bir dahakine de şu fesleğenden koysana.':'Bir dahakine limonları toplamaya ben de geleyim.'
  return ''
 }
 go(stage){
  this.stage=stage
  this.time=0
 }
 reply(yes){
  if(this.stage==='choose'&&yes){
   this.go('pour')
  }else if(this.stage==='offer'){
   this.promised=!!(yes&&!this.plan)
   this.go('sip')
  }else if(this.stage==='finish')this.done=true
 }
 step(dt){
  this.time+=dt
  this.age+=dt
  const cue=(at,key)=>{if(this.time-dt<at&&this.time>=at)this.onSound?.(key)}
  if(this.stage==='pour'){
   cue(.64,'basket');cue(1.025,'lid');cue(1.337,'lid')
   if(this.time>=2.79)this.go('offer')
  }else if(this.stage==='sip'){
   cue(.83,'lid');cue(1.41,'clink');cue(2.443,'sip')
   if(this.time<3.776)return
   this.result=serveCrate(this.c,this.box,this.promised?this.pick:-1)
   if(!this.result){this.done=true;this.error=breakIssue(this.c)||'Kasa yanında olmalı.';return}
   this.changed=true
   this.go('finish')
  }
 }
}
