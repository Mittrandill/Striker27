import {checkOff} from './threads.js'
import {kept} from './evening-stories.js'
import {cash,clamp} from './data.js'
import {jot} from './diary.js'
import {coffees} from './drinks.js'
import {before,advance,day,pay,record,update} from './career.js'
import {espresso,hold} from './belongings.js'

export const cupTime=15,cupSize=190,shiftSize=3,freeAfter=5
export const shop=c=>c.kahve??={orders:0,beans:0,served:0,perfect:0,earned:0}
export const priceFor=(c,i)=>shop(c).beans>=freeAfter?0:coffees[i].price
export const shift=c=>shop(c).shift?.day===day(c)?shop(c).shift:{day:day(c),served:0,earned:0}
export const nextDrink=c=>(day(c)+shift(c).served)%coffees.length
export const cupsRemaining=c=>shiftSize-shift(c).served
export function coffeeIssue(c,kind){
 if(c.hand!=null)return 'Bardağı almak için önce elini boşalt.'
 const work=kind==null
 if(work){
  if(c.outing)return 'Vardiyadan önce yürüyüşü tamamla.'
  if(!cupsRemaining(c))return 'Bugünün vardiyası bitti. Yarın yine bekleriz.'
  const minute=c.date%1440
  if(minute<420||minute+cupTime>1260)return 'Mesai 07.00 – 21.00. Son sipariş 20.45’te.'
 }else{
  if(!coffees[kind])return 'Menüden bir kahve seç.'
  if(priceFor(c,kind)>c.cash)return 'Bakiyen yetersiz.'
 }
 if(before(c)<cupTime)return 'Maça 15 dakikadan az kaldı.'
}

// The shift accepts a full cup only at handover. Cancelling or reloading
// before then cannot spend time, pay wages or duplicate a loyalty stamp.
export function handover(c,s){
 if(s.phase!=='delivered'||s.receipt)return
 const work=s.work,kind=s.kind
 if(coffeeIssue(c,work?null:kind))return
 const bar=shop(c)
 if(!work){
  const price=priceFor(c,kind)
  if(pay(c,price,cupTime))return
  hold(c,{id:espresso,sips:2,brew:kind})
  bar.orders++;bar.beans=price?bar.beans+1:0
  const note=price?(bar.beans===freeAfter?'Sıradaki kahve ikram.':'F ile yudumla · G ile bırak.'):'Bu kahve ikramımız.'
  s.receipt={price,text:coffees[kind].name+' · '+note}
  return s.receipt
 }
 const ticket=shift(c)
 if(s.day!==ticket.day||s.index!==ticket.served||nextDrink(c)!==kind)return
 const stars=s.stars,tip=[0,12,28,45][stars],wage=55+tip
 advance(c,cupTime)
 update(c,{cash:wage,energy:-2,water:-2,mood:stars===3?3:0})
 bar.shift=ticket;ticket.served++;ticket.earned+=wage
 bar.served++;bar.earned+=wage
 kept(c,'serve')
 checkOff(c,'serve')
 if(stars===3)bar.perfect++
 const note=coffees[kind].name+' · Ücret '+cash(55)+(tip?' · Bahşiş '+cash(tip):'')
 record(c,'Café Mira · '+note)
 jot(c,'wallet','Café Mira · '+ticket.served+'/'+shiftSize,note)
 s.receipt={tip,wage,stars,total:ticket.earned,text:note}
 return s.receipt
}

const sum=xs=>xs[0]+xs[1]+xs[2]
const rates=[68,36,73]
const epsilon=.0001
export const serviceTime=2.17
export class Barista{
 constructor(c,kind){
  this.work=kind==null
  this.day=day(c);this.index=shift(c).served
  this.kind=this.work?nextDrink(c):kind
  this.ticket=coffees[this.kind]
  this.age=0
  this.reset()
 }
 reset(){
  if(this.receipt||this.phase==='serve'||this.phase==='delivered')return
  this.time=0;this.running=false
  this.phase='fill';this.spot=this.tap=1
  this.levels=[0,0,0];this.slope=0;this.flow=0
 }
 get goal(){return this.ticket.recipe}
 get milk(){return this.levels[2]}
 get total(){return sum(this.levels)}
 get full(){return this.total>=cupSize-epsilon}
 get canServe(){
  return this.phase==='fill'&&!this.running&&this.levels[1]>=this.goal[1]*.65&&
   this.total>=sum(this.goal)*.72
 }
 get stars(){
  const error=this.levels.reduce((n,v,i)=>n+Math.abs(this.goal[i]-v),0)
  return error<=8+epsilon?3:error<=19+epsilon?2:error<=38+epsilon?1:0
 }
 get target(){
  return [1,0,2].find(i=>this.levels[i]+4<this.goal[i])
 }
 input(down){
  if(!this.work||this.phase!=='fill')return
  this.running=!!down&&!this.full
 }
 select(n){
  if(!this.work||this.phase!=='fill'||this.running||![0,1,2].includes(n))return
  this.tap=n
 }
 serve(){
  if(!this.canServe)return
  this.phase='serve';this.running=false;this.flow=0;this.time=0
 }
 step(dt){
  this.age+=dt;this.time+=dt
  if(this.phase==='serve'){
   if(this.time>=serviceTime)this.phase='delivered'
   return
  }
  if(this.phase!=='fill')return
  // A customer sees the same machine and liquid levels with an accelerated
  // automatic pour. A shift uses the actual volume delivered at each tap.
  if(!this.work){
   const second=this.kind===1?0:2
   this.tap=this.time>1.15&&this.kind!==0?second:1
   this.running=this.time>.22&&this.levels[this.tap]<this.goal[this.tap]
   if(this.time>(this.kind?2.45:1.32)){this.running=false;this.serve();return}
  }
  const d=this.tap-this.spot
  const m=clamp(d,-dt*3.85,dt*3.85)
  this.spot+=m
  this.slope+=(m/Math.max(dt,.001)*.018-this.slope)*(1-Math.exp(-dt*10))
  const pouring=this.running&&Math.abs(this.tap-this.spot)<epsilon&&!this.full
  this.flow+=(Number(pouring)-this.flow)*(1-Math.exp(-dt*(pouring?21:32)))
  if(!pouring)return
  const rate=rates[this.tap]*(this.work?1:1.97)
  const limit=this.work?cupSize-this.total:this.goal[this.tap]-this.levels[this.tap]
  const portion=Math.min(rate*Math.max(0,dt-Math.abs(m)/3.85),limit)
  this.levels[this.tap]+=portion
  if(this.full)this.running=false
 }
}
