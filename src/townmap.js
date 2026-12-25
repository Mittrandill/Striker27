import {homeDestination} from './career.js'
import {blocks} from './training.js'
import {swimStops} from './swimming.js'
import {circuit} from './open-water.js'
import {course} from './cycle-trial.js'
import {bikeDestination} from './bicycle.js'
import {carDestination} from './driving.js'
import {stops as roadside} from './maintenance.js'
import {merchants,opening,trading,localPoint} from './shops.js'
import {district,courts} from './lots.js'
import {sites,visits} from './world.js'
import {stops} from './town.js'
import {roadPoints} from './streets.js'
import {coastPath} from './coast-road.js'
import {rows as coastBlocks} from './coast-frontage.js'
import {contacts} from './data.js'
import {title,box,icon,back} from './ui.js'

export const destinations=[
 ...sites.map(([id,n,x,z])=>[id,n,x,id==='home'?.65:z-3]),
 ['court','Kulüp · Şut antrenmanı',blocks.drill.x,blocks.drill.z],['club','Kulüp binası',-74,-60],...stops,...swimStops,bikeDestination({}),carDestination({}),...roadside,
 ['igde','İğde Parkı',130,-8],['slalom','Kulüp · Topla slalom',blocks.slalom.x,blocks.slalom.z],
 ['rondo','Kulüp · Üçe bir pas',blocks.rondo.x,blocks.rondo.z]
]
export function addresses(c){
 return destinations.map(p=>p[0]==='home'?homeDestination(c):p[0]==='cycle'?bikeDestination(c):p[0]==='car'?carDestination(c):p)
}
export function townMap(world,c,goal){
 const destinations=addresses(c)
 const loc=world.home?homeDestination(c).slice(2):[c.x,c.z]
 const pos=(x,z)=>'left:'+((x+174)/348*100)+'%;top:'+((z+141)/197*100)+'%'
 let v=title('Boğaz kıyısı','Bebek')+'<div class="map">'
 const path='M'+roadPoints.map(p=>p.join(' ')).join(' L')+' Z'
 v+='<svg viewBox="-174 -141 348 197" preserveAspectRatio="none" aria-hidden="true">'+
 '<path fill="#1a5972" d="M-174 26H174V56H-174Z"/><path stroke="#97caba" stroke-width=".6" d="M-64 26H166"/>'+
 '<rect x="62" y="-37" width="104" height="62.8" fill="#345643"/><rect x="70" y="-20" width="46" height="25.3" fill="#727573"/>'+
 '<rect x="118" y="-19.5" width="28" height="24" fill="#497e50" rx="2"/>'+
 '<path d="M130-20V5M119-8H143M139-8V-14M124-8V-4M62 14.6H155M61-21H67" stroke="#b9ad90" stroke-width="1.6"/>'+
 '<circle cx="134.7" cy="-7.8" r="1.35" fill="#72cce9"/><rect x="136.65" y="-15.9" width="5.1" height="4" fill="#c68d56"/>'+
 '<g fill="none"><path stroke="#475b65" stroke-width="7.6" d="'+coastPath+'"/><path stroke="#ddc988" stroke-dasharray="1.4 1" stroke-width=".42" d="'+coastPath+'"/></g>'+
 '<rect x="74" y="-8" width="16" height="11" fill="#328b83"/><rect x="75" y="-18" width="14" height="5.5" fill="#609598"/><rect x="96" y="-17.7" width="16" height="10.4" fill="#cf7847"/>'+
 '<rect x="-168" y="-117.5" width="106" height="118.5" fill="#294f42"/>'+
 '<path d="M-65-92H-83V-17H-65M-60-54H-83M-65-21H-83" fill="none" stroke="#b9ad8f" stroke-width="2"/>'+
 '<g stroke="#b9e2bc" stroke-width=".55" fill="none"><rect x="-154" y="-110.5" width="68" height="105" fill="#3e8356"/><path d="M-154-58H-86M-140-110V-94H-100V-110M-140-6V-22H-100V-6"/><circle cx="-120" cy="-58" r="9.15"/></g>'+
 '<rect x="-80" y="-78" width="12" height="19" fill="#be7657"/><rect x="-165" y="-77" width="6" height="38" fill="#627d8e"/>'+
 '<path fill="#325144" d="M-58 15h116v9H-58ZM21-31h14v15H21ZM-36-30h14v15H-36Z"/>'+
 '<path d="'+path+'" fill="none" stroke="#435768" stroke-linejoin="round" stroke-width="7"/>'+
 '<path d="'+path+'" fill="none" stroke="#728794" stroke-width=".31" stroke-dasharray="1.2 1.5"/>'+
 '<rect x="-21" y="-32" width="42" height="22" rx="2" fill="#584f41"/>'+
 '<g fill="#7e8f99" stroke="#2e4252" stroke-width=".3">'
 for(const block of coastBlocks)for(const [x,width] of block)
  v+='<rect x="'+(x-width/2)+'" y="-35.15" width="'+width+'" height="5.5" rx=".5" fill="#ae7155"/>'
 for(const [id,,x,z] of sites)if(id!=='home')v+='<rect x="'+(x-7)+'" y="'+(z-9)+'" width="14" height="9" rx=".8"/>'
 for(const {x,z,width,depth,angle} of merchants){
  v+='<g transform="translate('+x+' '+z+') rotate('+(-angle*180/Math.PI)+')">'+
   '<rect x="'+(-width/2)+'" y="'+(-depth)+'" width="'+width+'" height="'+depth+'" rx=".4" fill="#d7a14b"/></g>'
 }
 v+='<path d="M-60-92H60M0-57V-132M-60-119H60" stroke="#526371" stroke-width="3.7"/>'
 for(const {x,z} of courts)v+='<rect x="'+(x-4.36)+'" y="'+(z-7.5)+'" width="8.72" height="15" fill="#548457"/>'
 for(const {u:x,v:z,w,d,len,frontage:width,villa,angle} of district){
  v+='<g transform="translate('+x+' '+z+') rotate('+(-angle*180/Math.PI)+')">'+
   '<rect x="'+(-width/2)+'" width="'+width+'" height="'+len+'" fill="#467455"/>'+
   (villa?'<rect x="1.75" y="2.87" width="5.6" height="3.35" fill="#4dd6ee"/>':'')+
   '<rect x="-.65" width="1.3" height="'+len+'" fill="#c0b794"/>'+
   '<rect x="'+(-w/2)+'" y="'+(-d)+'" width="'+w+'" height="'+d+'" rx=".44" fill="#ae7155"/></g>'
 }
 v+='<rect x="-2.8" y="-37.8" width="5.6" height="5.6"/><path d="M0-32V-47" stroke="#efd0a1" stroke-width="2.7"/><circle cy="-20.6" r="2.42" fill="#75bcd3"/></g>'+
 '<path fill="#dcbe82" d="M-57.5 15.5H-27.5V31Q-36 28-43 31T-57.5 30Z"/>'+
 '<path d="M-62-134H62" stroke="#9d927e" stroke-width="2.6" stroke-dasharray=".7 .42"/><rect x="-9" y="-131" width="18" height="8" fill="#b5755a"/>'+
 '<path d="M-57 49H54" stroke="#efc164" stroke-dasharray="1.1 2"/>'
 if(world.cycleTrial?.active){
  const {next,target}=world.cycleTrial
  const line=next?[[c.x,c.z]]:world.paths.route(c.x,c.z,target)
  for(const p of course.slice(next||1))line.push([p.x,p.z])
  v+='<polyline points="'+line.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#bcfb3d" stroke-width=".95" stroke-dasharray="1.4 .7"/>'
  for(const p of course.slice(next))v+='<circle cx="'+p.x+'" cy="'+p.z+'" r="1.65" fill="'+(p===target?'#bcfb3d':'#ffb046')+'"/>'
 }else if(world.trial?.active){
  const line=[c,...circuit.slice(world.trial.next)]
  v+='<polyline points="'+line.map(p=>p.x+','+p.z).join(' ')+'" fill="none" stroke="#bcfb3d" stroke-width=".85" stroke-dasharray="1.4 .7"/>'
  for(const p of circuit.slice(0,3))v+='<circle cx="'+p.x+'" cy="'+p.z+'" r="1.4" fill="'+(p===world.trial.target?'#bcfb3d':'#ff843b')+'"/>'
 }else if(!world.home&&(goal||c.swim)){
  const exit=c.swim&&world.swimming.ladder()
  const line=exit?[[c.x,c.z],[exit.x,exit.z]]:world.paths.route(c.x,c.z,world.access.target(c,goal))
  v+='<polyline points="'+line.map(([x,z])=>x+','+z).join(' ')+'" fill="none" stroke="#c1f940" stroke-dasharray="1.4 .7" stroke-width=".75" stroke-linecap="round"/>'
 }
 v+='<path stroke="#94aaac" stroke-width=".78" d="M-62-117V-57M-62-51V1"/>'+
 '<g transform="translate(-63 -54)"><circle r="3.5" fill="#143043"/><path d="M-2-1H2V1H-2ZM-1-.9V-1.6a1 1 0 1 1 2 0V-1" stroke="#ecbd65" stroke-width=".7" fill="none"/></g></svg>'
 // Deconflict adjacent pins in map metres without moving destinations.
 const occupied=[loc]
 const pin=(x,z)=>{
  const clearance=innerWidth<550?11.8:8.4
  for(let i=0;i<55;i++){
   const r=Math.sqrt(i)*2.82,u=x+r*Math.sin(i*2.4),v=z+r*Math.cos(i*2.4)
   if(v< -135||u>166||occupied.some(([a,b])=>Math.abs(u-a)<clearance&&Math.abs(v-b)<clearance))continue
   occupied.push([u,v]);return pos(u,v)
  }
  return pos(x,z)
 }
 destinations.forEach(([id,n,x,z],j)=>{
   const shop=merchants.find(s=>s.id===id)
   const point=shop?localPoint(shop,0,-4):[x,j<5?(id==='home'?z-5:z-3):id==='clock'?-27.7:z]
   v+='<button class="pin" style="'+pin(...point)+'" data-act="target:'+id+'" aria-label="'+n+'" title="'+n+'">'+(j+1)+'</button>'
 })
 visits.forEach((p,i)=>{
   const [x,z]=c.positions[i]||p
   v+='<button class="mapFriend" style="'+pin(x,z+1.7)+'" title="'+contacts[i][0]+'" data-act="find:'+i+'">'+contacts[i][0][0]+'</button>'
 })
 v+='<i class="me" style="'+pos(...loc)+'"></i></div><small>Yeşil nokta sensin. Harfler arkadaşlarını gösteriyor.</small><div class="routes">'
 for(const [j,[id,name,x,z]] of destinations.entries()){
  const shop=merchants.find(s=>s.id===id)
  const hint=shop&&!trading(shop,c.date)?'Kapalı · '+opening(shop):(id==='fruit'||id==='juice')&&(c.date%1440<420||c.date%1440>=1200)?'Kapalı · 07.00–20.00':Math.round(Math.hypot(loc[0]-x,loc[1]-z))+' m · Yönü göster'
  v+=box('target:'+id,(j+1)+'　'+name,hint,icon('pin'))
 }
 return v+'</div>'+back('phone')
}
