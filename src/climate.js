// The month of atmospheric time is separate from the league season.
export const seasons=['İlkbahar','Yaz','Sonbahar','Kış']
export const skies=['Açık','Parçalı bulutlu','Rüzgârlı','Yağmur','Gök gürültülü fırtına','Kar','Tipi']
export const times=['Şafak','Öğle','Gün batımı','Gece']
export const timeHours=[6.7,12.3,18.86,22.8]
// cloud, wind, rain, snow, lightning, temperature change
const states=[
 [.055,.12,0,0,0,3],[.32,.23,0,0,0,1],[.53,.87,0,0,0,-1],
 [.86,.47,.82,0,0,-4],[1,1,1,0,1,-7],[.74,.23,0,.83,0,-6],[1,.98,0,1,0,-11]
]
// Six four-hour periods per day. A deterministic forecast survives save/load.
const cycles=[
 [0,1,0,2,3,1,1,3,3,1,0,0,0,2,1,3,4,3,1,0,0,0,1,1],
 [0,0,0,0,1,0,1,0,0,2,1,0,0,1,0,0,4,1,1,0,0,1,0,0],
 [3,1,2,2,3,4,3,2,0,1,3,1,2,3,4,3,1,1,1,2,1,2,3,3],
 [5,5,1,0,2,5,6,5,5,1,2,3,3,1,0,1,5,6,5,2,1,1,5,5]
]
function pick(value,max,other){
 return Number.isInteger(value)&&value>=0&&value<max?value:other
}
export function forecast(c){
 const date=Math.max(0,c.date),options=c.climate||{},day=Math.floor(date/1440)
 const season=pick(options.season,4,Math.floor(day/7)%4)
 const schedule=cycles[season],slot=(Math.floor(date/240)+5*Math.floor(day/4))%schedule.length
 const nextDate=(Math.floor(date/240)+1)*240,nextDay=Math.floor(nextDate/1440)
 const upcoming=cycles[pick(options.season,4,Math.floor(nextDay/7)%4)]
 const next=upcoming[(nextDate/240+5*Math.floor(nextDay/4))%upcoming.length]
 const index=pick(options.sky,skies.length,schedule[slot])
 const hour=timeHours[pick(options.time,4,-1)]??date/60%24
 const [cloud,wind,rain,snow,thunder,delta]=states[index]
 const temp=Math.round([15,26,14,4][season]+delta+4*Math.cos((hour-14)*Math.PI/12))
 const degrees=snow?Math.min(-1,temp):Math.max(rain?3:0,temp)
 const arc=(hour-6)*Math.PI/13.45
 const sun=Math.sin(arc),daylight=Math.max(0,Math.min(1,.22+sun*1.84))
 const dusk=Math.max(0,1-Math.abs(sun-.088)*2.42)
 return {season,index,day,hour,cloud,wind,rain,snow,thunder,degrees,daylight,dusk,
  sunX:Math.cos(arc),sunY:sun,fall:season===2?1:0,cold:season===3?1:0,
  phase:2*Math.PI*((date/1440+2)%28)/28,next,
  label:seasons[season]+' · '+skies[index]+' · '+degrees+'°'}
}
const channels=['cloud','wind','rain','snow','thunder','daylight','dusk','sunX','sunY','fall','cold']
// Keep contrast across the 90–145 m strait. Local visibility in a storm
// also depends on the density of falling snow and rain within 18 m.
export function fogDensity(v,home=false){
 return (home?.0015:.00195)+.00148*v.cloud+.00155*v.rain+.00165*v.snow+.0016*v.snow*v.wind+.00056*v.thunder
}
export class Climate{
 constructor(c){
  this.windOffset=0
  this.age=0
  this.lightning=0
  this.strike=4.7
  this.reset(c)
  if(Number.isFinite(c.snowCover))this.cover=Math.max(0,Math.min(1,c.snowCover))
 }
 reset(c){
  this.current=forecast(c)
  this.now={...this.current}
  this.wet=this.now.rain
  this.cover=this.now.snow
 }
 update(c,dt){
  const f=forecast(c),v=this.now
  this.current=f
  this.age+=dt
  for(const k of channels)v[k]+=(f[k]-v[k])*(1-Math.exp(-dt*.59))
  v.phase=f.phase
  const gust=.76+.14*Math.sin(this.age*1.75)+.105*Math.sin(this.age*.67)
  v.gust=gust*v.wind
  this.windOffset+=dt*(.17+v.gust*2.5)
  this.wet+=(v.rain-this.wet)*(1-Math.exp(-dt*(v.rain>this.wet?.21:.044)))
  this.cover+=(v.snow-this.cover)*(1-Math.exp(-dt*(v.snow>this.cover?.118:.033+.064*v.rain)))
  c.snowCover=this.cover<.001?0:this.cover
  this.lightning=Math.max(0,this.lightning-dt*2.41)
  if(v.thunder>.7){
   this.strike-=dt
   if(this.strike<=0){this.lightning=1;this.strike=8.7+4.96*Math.abs(Math.sin(this.age*9.38))}
  }else this.strike=3.25
  return v
 }
}
