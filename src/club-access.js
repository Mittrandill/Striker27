import {clubs} from './data.js'

export const reader={x:-62.86,z:-53.35,name:'Bebek SK · Kartlı giriş'}
export const issueCard=({name,club,num})=>({holder:name,team:club,number:num})
export function authorized(c){
 const card=c.clubCard
 return !!(card&&c.name&&Number.isInteger(c.club)&&clubs[c.club]&&c.num>0&&
  card.holder===c.name&&card.team===c.club&&card.number===c.num)
}

// The static pathfinder can plan through the arch. Only the outside reader
// grants one inward crossing. The inside sensor is always free for egress.
export class Access{
 constructor(){
  this.grant=0;this.denied=0;this.open=0;this.lobby=0;this.scan=0
 }
 target(c,destination){
  return destination.x< -64&&c.x>=-64&&!this.grant?reader:destination
 }
 near(c){
  return c.x>=-64&&c.x< -60.85&&Math.abs(c.z+54)<2.55
 }
 tap(c,guest){
  if(!this.near(c)||c.riding)return null
  if(guest||!authorized(c)){
   this.grant=0;this.denied=1.35
   return guest?'Giriş tek kişilik. Önce arkadaşınla yürüyüşünü bitir.':'Kart geçersiz · Giriş reddedildi.'
  }
  this.grant=5;this.denied=0;this.scan=.91
  return 'BSK  #'+c.num+'  ·  '+c.name+'  ·  Giriş onaylandı'
 }
 update(c,guest,dt){
  const x=c.x+64,z=Math.abs(c.z+54)
  this.denied=Math.max(0,this.denied-dt)
  this.scan=Math.max(0,this.scan-dt)
  if(x<0||c.riding||guest||!authorized(c))this.grant=0
  else if(x>.49||z>2.6)this.grant=Math.max(0,this.grant-dt)
  const leave=x<0&&x> -2.55&&z<2.67
  const hold=Math.abs(x)<.49&&z<2.6&&this.open>.05
  this.open=Math.min(1,Math.max(0,this.open+dt*(leave||this.grant||hold?1.46:-1.05)))
  const lobby=Math.abs(c.x+74)<1.92&&Math.abs(c.z+59)<2.17
  this.lobby=Math.min(1,Math.max(0,this.lobby+dt*(lobby?1.94:-1.45)))
 }
 blocks(x,z,r=.31){
  const offset=Math.abs(z+54)
  if(Math.abs(x+64)<r&&offset<2.57&&offset+r>=2.47*this.open)return true
  return Math.abs(z+59)<r&&Math.abs(x+74)<1.5&&Math.abs(x+74)+r>=1.49*this.lobby
 }
 can(c,x,z){
  if(this.blocks(x,z))return false
  if(c.x>=-64&&x< -64)return !!this.grant&&Math.abs(z+54)<2.17&&!c.riding&&authorized(c)
  return true
 }
}
