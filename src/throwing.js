import {clamp} from './data.js'
import {day,before,pay,gain,record,update} from './career.js'
import {jot} from './diary.js'
import {merchants,trading,opening} from './shops.js'
import {crafts,bagSize} from './blue-hour.js'

export const studio=merchants.find(m=>m.id==='pottery')
export const wheelStop=['kiln','Toprak Atölye · Fener çarkı',studio.x+.706,studio.z-1.471]
export const workMinutes=25
export const firingTime=45
export const glazes=[
 {name:'Sedef',hex:'#e8d4a5',detail:'#165051',clay:'#b46c48'},
 {name:'İznik',hex:'#1e557c',detail:'#e9d29a',clay:'#bc7956'},
 {name:'Mercan',hex:'#bf4a32',detail:'#ffdf9e',clay:'#a85d39'},
 {name:'Yosun',hex:'#22776c',detail:'#eccb80',clay:'#a75938'},
 {name:'Gece',hex:'#283442',detail:'#e8b469',clay:'#a46646'}
]
export const motifs=['Badem','Pupa','Lomboz']
const words=['Ay izi','Gün doğumu','Yakamoz','Poyraz','Demir yeri','Yaz gecesi','Sırdaş','Lodos']
export const lampName=c=>words[crafts(c).serial%words.length]
export const cleanName=text=>Array.from(String(text||'').replace(/[^\p{L}\p{M}\p{N} .,'’!?-]/gu,'').trim().replace(/\s+/gu,' ')).slice(0,23).join('')
export const workFee=c=>crafts(c).serial?65:0
export const kilnLeft=c=>Math.max(0,(crafts(c).studio?.ready??0)-c.date)
export const lampById=(c,id)=>crafts(c).lamps.find(o=>o.id===+id)
export const atHomeLamp=c=>lampById(c,crafts(c).home)

export function benchIssue(c,mode='form'){
 if(!trading(studio,c.date))return 'Toprak Atölye kapalı · '+opening(studio)
 if(c.riding||c.driving||c.swim||c.outing)return 'Tezgâha yalnız ve yaya gel.'
 if(c.hand!=null)return 'Çark için önce elindekini bırak.'
 const s=crafts(c)
 if(mode==='try')return
 if(mode==='collect'||mode==='wait'){
  if(!s.studio)return 'Fırında bir parçan yok.'
  if(mode==='collect')return kilnLeft(c)>0?'Fener henüz soğumadı.':undefined
 }else{
  if(s.studio)return 'Önce fırındaki fenerini al.'
  if(!bagSize(c))return 'Deniz kanosuyla en az bir parça cam getir.'
  if(c.cash<workFee(c))return 'Malzeme için ₺'+workFee(c)+' gerekiyor.'
 }
 const minutes=mode==='wait'?kilnLeft(c):workMinutes
 if(before(c)<minutes)return 'Maç saatine yetişmiyor.'
 const closing=day(c)*1440+studio.hours[1]*60
 if(c.date+minutes>=closing)return mode==='wait'?'Bu akşam yetişmez. Fenerin yarın da burada.':'Bugün çarkı kapattık. Yarın sekizde açığız.'
}
export function colorsNeeded(beads){
 const cost=[0,0,0]
 for(const id of beads)cost[id]++
 return cost
}
export function canSet(c,beads,id){
 return id>=0&&id<3&&Number.isInteger(id)&&beads.length<3&&crafts(c).glass[id]>colorsNeeded(beads)[id]
}

const initial=[101,105,108,110,111,113,114,114,115,116,116,116,116,115,115,114,114,113,112,110,108,107,106,105,105]
const low=71,high=161
const {abs,cos,sin,exp,min,PI}=Math
const tick=1/120
// Body and glass are parameterised by the same angular coordinate and
// vertical fraction. A narrow waist therefore changes the cut-outs too.
export function windows(piece,emit){
 const bands=[[.49,9,.0405,.157],[.241,14,.023,.06],[.751,14,.023,.06]]
 piece.beads.forEach((tone,n)=>{
  const [y,count,w,h]=bands[n]
  for(let j=0;j<count;j++){
   const u=(j+.5)/count
   emit(u,y,w,h,tone,piece.motif,j)
  }
 })
}
export function contour(pattern,t){
 const a=cos(t),b=sin(t)
 if(pattern===0)return [a*abs(a),b]
 if(pattern===1)return [a*abs(a),b*abs(b)]
 return [a,.802*b]
}
export function radius(r,y){
 const q=clamp(y,0,1)*(r.length-1),i=Math.floor(q)
 return ((r[i+1]??r[i])-r[i])*(q-i)+r[i]
}
// Keep approximately the same amount of slip in the walls. Pinching the
// waist draws the rim a little higher. The foot stays fixed to the bat.
export function vesselHeight(r){
 return clamp(.288*2784/r.reduce((a,b)=>a+b,0),.235,.338)
}

export class Wheel{
 constructor(){
  this.r=initial.slice()
  this.glaze=0;this.motif=0;this.beads=[]
  this.angle=0;this.rpm=23;this.y=.47;this.wet=0;this.elapsed=0
  this.version=0;this.acc=0;this.edits=[];this.push=0
 }
 get height(){return vesselHeight(this.r)}
 get shaped(){
  return this.r.some((r,i)=>abs(r-initial[i])>=8)
 }
 remember(){
  this.edits.push(this.r.slice())
  if(this.edits.length>12)this.edits.shift()
 }
 undo(){
  if(this.edits.length)this.r=this.edits.pop()
  else this.r=initial.slice()
  this.version++
 }
 reset(){
  this.remember();this.r=initial.slice();this.version++
 }
 // Each pass affects the nearest rings in a cosine bell. Constrain the
 // adjacent slope in both directions to avoid creases and inverted faces.
 press(y,mm){
  if(!mm)return
  const r=this.r,n=r.length-1
  for(let i=1;i<=n;i++){
   const d=abs(i/n-y)
   if(d>=.271)continue
   const weight=.5+.5*cos(d*PI/.271)
   r[i]=clamp(r[i]+mm*weight*min(1,i*.39),low,high)
  }
  for(let i=1;i<=n;i++)r[i]=clamp(r[i],r[i-1]-10,r[i-1]+10)
  for(let i=n-1;i>0;i--)r[i]=clamp(r[i],r[i+1]-10,r[i+1]+10)
  this.version++
 }
 drag(dx,dy){
  this.y=clamp(this.y+dy*1.755,.07,.981)
  this.press(this.y,clamp(dx*272,-38,38))
  this.push=Math.sign(dx);this.wet=1
 }
 step(dt,dir,height,working=true){
  this.acc+=clamp(dt,0,.25)
  for(;this.acc>=tick-1e-10;this.acc-=tick){
   this.elapsed+=tick
   const speed=working?dir?37:22:7
   this.rpm+=(speed-this.rpm)*(1-exp(-3.19*tick))
   this.angle+=this.rpm*PI/30*tick
   this.wet*=exp(-4.62*tick)
   if(!working)continue
   this.y=clamp(this.y+height*.664*tick,.07,.981)
   if(dir){
    this.press(this.y,tick*dir*(31+this.rpm*.69))
    this.push=dir;this.wet=1
   }
  }
 }
}

export function fire(c,wheel,name){
 if(benchIssue(c)||!wheel.shaped||!wheel.beads.length||wheel.beads.length>3||
  !glazes[wheel.glaze]||!motifs[wheel.motif]||wheel.r.length!==initial.length||
  wheel.r.some(r=>!Number.isFinite(r)||r<low||r>high))return
 const cost=colorsNeeded(wheel.beads)
 const m=crafts(c)
 if(wheel.beads.some(i=>!Number.isInteger(i)||i<0||i>2)||cost.some((n,i)=>n>m.glass[i]))return
 const title=cleanName(name)||lampName(c)
 if(pay(c,workFee(c),workMinutes))return
 for(let i=0;i<3;i++)m.glass[i]-=cost[i]
 const piece={id:++m.serial,name:title,r:wheel.r.map(Math.round),glaze:wheel.glaze,motif:wheel.motif,
  beads:wheel.beads.slice(),made:day(c)}
 m.studio={piece,ready:c.date+firingTime}
 delete m.draft
 jot(c,'clock',title+' fırında',studio.name+' · '+glazes[wheel.glaze].name+' sır')
 return piece
}
export function collect(c){
 if(benchIssue(c,'collect'))return
 const s=crafts(c),{piece}=s.studio
 if(lampById(c,piece.id))return
 s.lamps.unshift(piece)
 s.studio=null
 if(c.dates.ceramic!==day(c)){
  update(c,{mood:4});gain(c,8)
  c.dates.ceramic=day(c)
 }
 jot(c,'home',piece.name,'Toprak Atölye · '+motifs[piece.motif]+' fener')
 record(c,'Fenerin hazır · '+piece.name)
 return piece
}
export function shelf(c,id){
 const s=crafts(c)
 if(id&&!lampById(c,id)||s.hung.includes(id))return false
 s.home=id
 if(id){
  if(s.carry===id)s.carry=0
  s.dark=false
 }
 return true
}

// A lantern occupies one location. The player can sling it out of sight
// temporarily for meals, workouts, swimming and driving without losing it.
export function carried(c){
 const m=c.mavi
 if(m?.carry&&m.carry!==m.home&&!m.hung.includes(m.carry))return lampById(c,m.carry)
}
export function carryLamp(c,id){
 const m=crafts(c)
 if(!id){m.carry=0;return true}
 if(!Number.isInteger(id)||!lampById(c,id)||m.hung.includes(id))return false
 if(c.hand!=null||c.driving||c.swim||c.riding)return false
 if(m.home===id){
  if(c.place!=='home')return false
  m.home=0
 }
 m.carry=id
 m.unlit=false
 return true
}
export function lampLocation(m,id){
 return m.hung.includes(id)?'Sahilde':m.home===id?'Evde':m.carry===id?'Yanında':'Çantada'
}

export function shelveDraft(c,wheel,name){
 const s=crafts(c)
 if(s.studio)return
 if(!wheel.shaped&&!wheel.beads.length){
  delete s.draft
  return
 }
 s.draft={name:cleanName(name),r:wheel.r.map(v=>Math.round(v*100)/100),
  glaze:wheel.glaze,motif:wheel.motif,beads:wheel.beads.slice(0,3)}
}
export function resumeWheel(c){
 const s=crafts(c)
 const w=new Wheel(),d=s.draft
 if(!d||!Array.isArray(d.r)||d.r.length!==initial.length||!d.r.every(r=>Number.isFinite(r)&&r>=low&&r<=high))return w
 w.r=d.r.slice()
 if(glazes[d.glaze])w.glaze=d.glaze
 if(motifs[d.motif])w.motif=d.motif
 if(Array.isArray(d.beads))for(const id of d.beads){
  if(canSet(c,w.beads,id))w.beads.push(id)
 }
 return w
}
