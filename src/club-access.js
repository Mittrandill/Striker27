import {clubs} from './data.js'

// The gate is recessed from the perimeter rail. Both strips along the
// inside of the rail are already on club grounds, even on a resumed save.
export const eastRail=-62.25
const onGrounds=({x,z})=>x<(Math.abs(z+54)<3?-64:eastRail)
export const reader={x:-62.86,z:-54,name:'Aster AC · Güvenlik'}
export const issueCard=({name,club,num})=>({holder:name,team:club,number:num})
export function authorized(c){
 const card=c.clubCard
 return !!(card&&c.name&&Number.isInteger(c.club)&&clubs[c.club]&&c.num>0&&
  card.holder===c.name&&card.team===c.club&&card.number===c.num)
}

// Guard and backup reader share the same single crossing. Let the tail
// of the vehicle clear the rails before closing either leaf.
export class Access{
 constructor(){
  this.grant=0;this.denied=0;this.open=0;this.lobby=0;this.scan=0
  this.wait=0;this.seen=false;this.automatic=false
 }
 target(c,destination){
  return onGrounds(destination)&&!onGrounds(c)&&!this.grant?reader:destination
 }
 near(c){
  return c.x>=-64&&c.x< -60.85&&Math.abs(c.z+54)<2.55
 }
 tap(c,guest){
  if(!this.near(c)||c.riding)return null
  this.seen=true;this.automatic=false
  if(guest||!authorized(c)){
   this.grant=0;this.denied=1.35
   return guest?'Giriş tek kişilik. Önce arkadaşınla yürüyüşünü bitir.':'Kart geçersiz · Giriş reddedildi.'
  }
  this.grant=5;this.denied=0;this.scan=.91
  return 'AAC  #'+c.num+'  ·  '+c.name+'  ·  Giriş onaylandı'
 }
 update(c,guest,dt){
  const x=c.x+64,z=Math.abs(c.z+54)
  this.denied=Math.max(0,this.denied-dt)
  this.scan=Math.max(0,this.scan-dt)
  const vehicle=c.driving&&z<3.3
  const approaching=x>=0&&(this.near(c)||vehicle&&x<10)
  const valid=!guest&&!c.riding&&authorized(c)
  if(!approaching)this.exiting=x<0&&z<2.67
  if(!approaching||!valid){this.wait=0;this.seen=this.automatic=false}
  if(approaching&&valid&&(!this.seen||this.automatic||vehicle)){
   this.wait+=dt
   if(vehicle||this.wait>=.23){
    if(!this.seen&&!this.exiting)this.welcome=true
    this.grant=5;this.denied=0;this.seen=this.automatic=true
   }
  }
  if(x<0||!valid)this.grant=0
  else if(x>.49||z>2.6)this.grant=Math.max(0,this.grant-dt)
  const leave=x<0&&x>(vehicle?-7.5:-2.55)&&z<2.67
  const hold=Math.abs(x)<(vehicle?3.3:.49)&&z<2.6&&this.open>.05
  this.open=Math.min(1,Math.max(0,this.open+dt*(leave||this.grant||hold?1.46:-1.05)))
  const lobby=Math.abs(c.x+74)<2.1&&Math.abs(c.z+59)<3.2&&(c.z< -59||authorized(c))
  this.lobby=Math.min(1,Math.max(0,this.lobby+dt*(lobby?1.94:-1.45)))
 }
 carBlocked(x,z,width,depth){
  if(x-width>=-61)return false
  if(x-width< -81.3||z-depth< -57||z+depth> -22.9)return true
  if(x+width> -64.14&&Math.abs(z+54)+depth>2.65)return true
  return Math.abs(x+64)<width+.12&&Math.abs(z+54)+depth>=this.open*2.47
 }
 blocks(x,z,r=.31){
  const offset=Math.abs(z+54)
  if(Math.abs(x+64)<r&&offset<2.57&&offset+r>=2.47*this.open)return true
  return Math.abs(z+59)<r&&Math.abs(x+74)<1.5&&Math.abs(x+74)+r>=1.49*this.lobby
 }
 can(c,x,z){
  if(this.blocks(x,z))return false
  if(!onGrounds(c)&&onGrounds({x,z}))return !!this.grant&&Math.abs(z+54)<2.17&&!c.riding&&authorized(c)
  return true
 }
}
