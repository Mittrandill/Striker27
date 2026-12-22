import {merchants,opening,trading,localPoint} from './shops.js'
import {district,courts} from './lots.js'
import {sites,visits} from './world.js'
import {stops} from './town.js'
import {roadPoints} from './streets.js'
import {contacts} from './data.js'
import {title,box,icon,back} from './ui.js'

export const destinations=[
 ...sites.map(([id,n,x,z])=>[id,n,x,id==='home'?.65:z-3]),
 ['court','Sahil sahası',-47,20.3],...stops
]
export function townMap(world,c,goal){
 const loc=world.home?[-28,.4]:[c.x,c.z]
 const pos=(x,z)=>'left:'+((x+64)/128*100)+'%;top:'+((z+120)/152*100)+'%'
 let v=title('Boğaz kıyısı','Bebek')+'<div class="map">'
 const path='M'+roadPoints.map(p=>p.join(' ')).join(' L')+' Z'
 v+='<svg viewBox="-64 -120 128 152" preserveAspectRatio="none" aria-hidden="true">'+
 '<path fill="#1a5972" d="M-64 26h128v8H-59Z"/><path stroke="#97caba" stroke-width=".6" d="M-64 26h128"/>'+
 '<path fill="#325144" d="M-58 15h116v9H-58ZM21-31h14v15H21ZM-36-30h14v15H-36Z"/>'+
 '<path d="'+path+'" fill="none" stroke="#435768" stroke-linejoin="round" stroke-width="7"/>'+
 '<path d="'+path+'" fill="none" stroke="#728794" stroke-width=".31" stroke-dasharray="1.2 1.5"/>'+
 '<rect x="-21" y="-32" width="42" height="22" rx="2" fill="#584f41"/>'+
 '<g fill="#7e8f99" stroke="#2e4252" stroke-width=".3">'
 for(const [id,,x,z] of sites)if(id!=='home')v+='<rect x="'+(x-7)+'" y="'+(z-9)+'" width="14" height="9" rx=".8"/>'
 for(const {x,z,width,depth,angle} of merchants){
  v+='<g transform="translate('+x+' '+z+') rotate('+(-angle*180/Math.PI)+')">'+
   '<rect x="'+(-width/2)+'" y="'+(-depth)+'" width="'+width+'" height="'+depth+'" rx=".4" fill="#d7a14b"/></g>'
 }
 v+='<path d="M-60-92H60M0-57V-117" stroke="#526371" stroke-width="3.7"/>'
 for(const {x,z} of courts)v+='<rect x="'+(x-4.36)+'" y="'+(z-7.5)+'" width="8.72" height="15" fill="#548457"/>'
 for(const {u:x,v:z,w,d,len,frontage:width,villa,angle} of district){
  v+='<g transform="translate('+x+' '+z+') rotate('+(-angle*180/Math.PI)+')">'+
   '<rect x="'+(-width/2)+'" width="'+width+'" height="'+len+'" fill="#467455"/>'+
   (villa?'<rect x="1.75" y="2.87" width="5.6" height="3.35" fill="#4dd6ee"/>':'')+
   '<rect x="-.65" width="1.3" height="'+len+'" fill="#c0b794"/>'+
   '<rect x="'+(-w/2)+'" y="'+(-d)+'" width="'+w+'" height="'+d+'" rx=".44" fill="#ae7155"/></g>'
 }
 v+='<rect x="-2.8" y="-37.8" width="5.6" height="5.6"/><path d="M0-32V-47" stroke="#efd0a1" stroke-width="2.7"/><circle cy="-20.6" r="2.42" fill="#75bcd3"/></g>'+
 '<g fill="none" stroke="#8abb98" stroke-width=".4"><rect x="-52" y="15.63" width="18.8" height="9.43"/><circle cx="-51" cy="20.3" r="2.32"/></g>'
 if(!world.home&&goal){
  const line=world.paths.route(c.x,c.z,goal)
  v+='<polyline points="'+line.map(([x,z])=>x+','+z).join(' ')+'" fill="none" stroke="#c1f940" stroke-dasharray="1.4 .7" stroke-width=".75" stroke-linecap="round"/>'
 }
 v+='</svg>'
 destinations.forEach(([id,n,x,z],j)=>{
   const shop=merchants.find(s=>s.id===id)
   const point=shop?localPoint(shop,0,-4):[x,j<5?(id==='home'?-5:z-3):id==='clock'?-27.7:z]
   v+='<button class="pin" style="'+pos(...point)+'" data-act="target:'+id+'" aria-label="'+n+'" title="'+n+'">'+(j+1)+'</button>'
 })
 visits.forEach((p,i)=>{
   const [x,z]=c.positions[i]||p
   v+='<button class="mapFriend" style="'+pos(x,z+1.7)+'" title="'+contacts[i][0]+'" data-act="find:'+i+'">'+contacts[i][0][0]+'</button>'
 })
 v+='<i class="me" style="'+pos(...loc)+'"></i></div><small>Yeşil nokta sensin. Harfler arkadaşlarını gösteriyor.</small><div class="routes">'
 for(const [j,[id,name,x,z]] of destinations.entries()){
  const shop=merchants.find(s=>s.id===id)
  const hint=shop&&!trading(shop,c.date)?'Kapalı · '+opening(shop):(id==='fruit'||id==='juice')&&(c.date%1440<420||c.date%1440>=1200)?'Kapalı · 07.00–20.00':Math.round(Math.hypot(loc[0]-x,loc[1]-z))+' m · Yönü göster'
  v+=box('target:'+id,(j+1)+'　'+name,hint,icon('pin'))
 }
 return v+'</div>'+back('phone')
}
