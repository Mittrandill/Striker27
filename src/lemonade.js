import {day,advance,update,gain,record,before} from './career.js'
import {clamp} from './data.js'
import {choreIds,chores,helped,knowsRecipe,nightAtFarm,workIssue} from './farm-life.js'
import {acceptTask,teammates} from './sun-crew.js'
import {count,minutesError,usePortion} from './shore.js'
import {jot} from './diary.js'

export const pressAt={x:446.14,z:-83.38}
export const mixMinutes=15,breakMinutes=12
export const lowMark=.76,highMark=.9
export const onLine=f=>f>=lowMark&&f<=highMark
const drain=5.76,lag=1/16,rate=.466
export const stash=c=>c.car?.cargo?.find(item=>item.crate)?.crate
export const fullCase=c=>c.farm?.case||stash(c)
export const crateName=b=>b.herb?'Fesleğenli limonata':'Güneş limonatası'
export const blendName=b=>b.grade===3?'Tam ölçü':b.grade>0?'Ev usulü':'Dolu dolu'
const emptyHands=c=>c.riding||c.driving||c.swim||c.outing?'Yaya ve tek başına gel.':c.hand!=null?'Önce elindekini bırak.':undefined
export function mixIssue(c,herb=c.farm?.juice?.herb){
 if(!knowsRecipe(c))return 'Güneş ailesine dört işte de yardım et.'
 if(nightAtFarm(c))return 'Tezgâh 06.00–20.00 arasında açık.'
 if(c.date%1440+mixMinutes>1200)return 'Tezgâh kapanmadan yetişmez. Yarın yine uğra.'
 if(stash(c))return 'Kasan arabanın bagajında.'
 if(c.farm.case)return 'Önce hazırladığın kasayı takımla paylaş.'
 if(c.farm.pressed===day(c))return 'Bugünlük bu kadar. Yarın yine sıkalım.'
 if(!count(c,'lemon'))return 'Bir limon gerekli. Limonluğa veya aile tezgâhına uğra.'
 if(herb&&!count(c,'herb'))return 'Taze fesleğen için evde pencerenin önüne bak.'
 return emptyHands(c)||minutesError(c,mixMinutes)||undefined
}

// An optional pin should lead to work that can still be completed today.
// Leave a deliberate choice between helping again and using the press.
export function farmStop(c){
 if(fullCase(c))return
 if(!knowsRecipe(c)){
  const available=choreIds.filter(id=>!helped(c,id)&&!workIssue(c,id))
  const id=available.find(id=>c.farm?.picking?.[id]?.day===day(c))||available[0]
  return chores[id]
 }
 if(!mixIssue(c))return {name:'Limonata presi',target:'lemonPress'}
 if(c.farm.pressed!==day(c)&&!count(c,'lemon')&&!workIssue(c,'harvestLemon'))return chores.harvestLemon
}

export class LemonPress{
 constructor(c){
  this.c=c;this.day=day(c)
  this.age=this.time=this.lever=this.turn=this.fill=this.flow=this.coasting=0
  this.stage='press'
  this.down=this.done=this.changed=false
  this.filled=[]
  this.herb=false;this.squeeze=0
  const draft=c.farm?.juice
  if(draft){
   this.herb=!!draft.herb
   this.squeeze=draft.squeeze
   this.filled=draft.filled.slice()
   if(this.squeeze===2)this.stage=draft.combined?'fill':'mix'
  }
 }
 // Once released, the valve travels to its stop and the liquid in
 // transit drains into the bottle. Predict the resting line, not the meniscus.
 get dose(){
  return Math.min(.99,this.fill+rate*(.5*this.turn*this.turn/drain+this.flow*lag))
 }
 flavour(value){
  if(this.down||this.stage!=='press'||this.squeeze||value&&!count(this.c,'herb'))return false
  this.herb=!!value
  return true
 }
 hold(down){
  if(this.stage==='packed'&&down){this.done=true;return}
  this.down=down&&(this.stage==='press'||this.stage==='fill')
 }
 next(stage){
  this.down=false;this.time=0;this.stage=stage
 }
 saveDraft(){
  this.c.farm.juice={herb:this.herb,filled:this.filled.slice(),squeeze:this.squeeze,combined:this.stage==='fill'}
  this.changed=true
 }
 tick(dt){
  this.age+=dt
  this.time+=dt
  if(this.stage==='press'){
   // The lever rebounds before it reaches the press stop. At the
   // stop it latches for the short lift and swap of the lemon half.
   this.lever=clamp(this.lever+(this.down?1.22:-1.88)*dt,0,1)
   if(this.lever===1){
    this.next('lift')
    this.onSound?.('juicePress')
   }
  }else if(this.stage==='lift'){
   this.lever=clamp(1-(this.time-.119)*1.686,0,1)
   if(this.time>=1.017){
    this.squeeze++
    this.next(this.squeeze===2?'mix':'press')
    this.saveDraft()
   }
  }else if(this.stage==='mix'){
   if(this.time>=.764&&this.time-dt<.764)this.onSound?.('juicePour')
   if(this.time>2.01){this.next('fill');this.saveDraft()}
  }else if(this.stage==='fill'){
   if(this.time<=.38)return
   dt=Math.min(this.time-.38,dt)
   const on=this.down,speed=on?4.48:-drain
   if(on&&this.turn===0)this.onSound?.('valve')
   const start=this.turn,prior=this.flow
   this.turn=clamp(start+speed*dt,0,1)
   // Integrate a linear valve ramp, then its open or closed stop.
   const moving=(this.turn-start)/speed
   const out=(start+this.turn)*moving*.5+this.turn*(dt-moving)
   this.flow=this.turn+(prior-start)*Math.exp(-dt/lag)-
    speed*lag*(1-Math.exp(-moving/lag))*Math.exp((moving-dt)/lag)
   if(!this.turn&&this.flow<.0005)this.flow=0
   if(this.flow>.06&&(this.splash=(this.splash||0)-dt)<=0){
    this.splash=.256;this.onSound?.('bottleFill')
   }
   this.fill=clamp(this.fill+(out+lag*(prior-this.flow))*rate,0,.99)
   if(this.fill===.99)this.down=false
   if(!this.down&&!this.flow&&this.fill>=lowMark){
    this.next('cap')
   }
  }else if(this.stage==='cap'){
   if(this.time>=.475&&this.time-dt<.475)this.onSound?.('lid')
   if(this.time<1.039)return
   this.filled.push(this.fill);this.fill=0
   if(this.filled.length===3){
    this.next('packed')
    const text=packCrate(this.c,this)
    if(!text){this.error=mixIssue(this.c,this.herb)||'Yeniden deneyelim.';this.done=true}
    else{this.changed=true;this.result=text}
   }else{
    this.next('fill')
    this.saveDraft()
   }
  }
 }
 step(dt){
  if(this.stage==='packed'){this.age+=dt;this.time+=dt;return}
  const n=Math.ceil(dt*120)
  for(let i=0;i<n;i++)this.tick(dt/n)
 }
}

function packCrate(c,s){
 if(s.day!==day(c)||s.squeeze!==2||s.filled.length!==3||mixIssue(c,s.herb))return
 const grade=s.filled.filter(onLine).length
 const fresh=usePortion(c,'lemon')
 if(s.herb)c.shore.stock.herb--
 advance(c,mixMinutes)
 c.farm.pressed=day(c)
 const b=c.farm.case={herb:s.herb,fresh,grade,at:c.date,levels:s.filled.slice()}
 delete c.farm.juice
 delete c.farm.stowed
 jot(c,'food',crateName(b),blendName(b)+' · Üç şişe · Kulübeye götür')
 return record(c,crateName(b)+' · Kasada üç şişe var. Kulüp sahasındaki yedek kulübesine götür.')
}

export function teamHours(c,minutes=0){
 if(c.date%1440<420||c.date%1440+minutes>1260||c.date%1440>=1260)return 'Takım 07.00–21.00 arasında tesiste.'
 if(before(c)<minutes||!before(c))return 'Maça yetişmek için yola çıkmalısın.'
 return emptyHands(c)
}
export function breakIssue(c){
 if(!c.farm?.case)return stash(c)?'Önce bagajı açıp G ile kasanı al.':'Güneş Çiftliği’nden üç şişe limonata getir.'
 if(c.farm.shared===day(c))return 'Takım bugün molasını verdi. Yarın yine bekleriz.'
 return teamHours(c,breakMinutes)
}
export function serveCrate(c,b,i){
 if(c.farm?.case!==b||breakIssue(c)||i!==-1&&!teammates[i])return
 delete c.farm.case
 delete c.farm.stowed
 advance(c,breakMinutes)
 c.farm.shared=day(c)
 c.farm.rounds=(c.farm.rounds||0)+1
 const accepted=i!==-1&&acceptTask(c,i)
 const xp=5+b.grade
 update(c,{water:29+b.grade*3,mood:5+(b.herb?3:0)+(b.fresh?2:0)})
 gain(c,xp)
 const text=crateName(b)+' · Takım molası · +'+xp+' XP'
 jot(c,'food','Takım molası',text)
 return record(c,text+(accepted?' · '+teammates[i].title+' için söz verdin.':''))
}
