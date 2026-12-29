import {homeDestination} from './career.js'
import {blueWalk} from './evening.js'
import {wheelStop} from './throwing.js'
import {blueStops} from './blue-hour.js'
import {shoreStops} from './shore.js'
import {landing} from './voyage.js'
import {blocks,meeting,changingRoom} from './training.js'
import {personPosition} from './pedestrians.js'
import {beachPin} from './beach-plans.js'
import {swimStops} from './swimming.js'
import {circuit} from './open-water.js'
import {course} from './cycle-trial.js'
import {bikeDestination} from './bicycle.js'
import {carDestination} from './driving.js'
import {stops as roadside} from './maintenance.js'
import {merchants,opening,trading} from './shops.js'
import {atHome} from './cat-care.js'
import {district,courts} from './lots.js'
import {sites,visits} from './world.js'
import {stops} from './town.js'
import {lineStops} from './municipal-routes.js'
import {civicStops} from './civic-sites.js'
import {roadPoints} from './streets.js'
import {coastPath} from './coast-road.js'
import {countryPath} from './country-path.js'
import {trainStop} from './match-day.js'
import {teamStop} from './team-bus.js'
import {arches,mill,track} from './valley-layout.js'
import {eastStops} from './retail.js'
import {rows as coastBlocks} from './coast-frontage.js'
import {contacts,clamp} from './data.js'
import {keywords,matches,category,routeLength} from './wayfinding.js'
import {icon,btn} from './ui.js'

export const destinations=[
 ...civicStops,...sites.map(([id,n,x,z])=>[id,n,x,id==='home'?.65:z-3]),
 [changingRoom.id,changingRoom.name,changingRoom.x,changingRoom.z],
 ['team','Takım idmanı · Orta saha',meeting.x,meeting.z],['freeKick','Kulüp · Frikik',blocks.freeKick.x,blocks.freeKick.z],
 ['court','Kulüp · Şut antrenmanı',blocks.drill.x,blocks.drill.z],['club','Kulüp binası',-74,-60],...stops,...swimStops,beachPin,bikeDestination({}),carDestination({}),...roadside,
 ['igde','Olive Parkı',130,-8],['slalom','Kulüp · Topla slalom',blocks.slalom.x,blocks.slalom.z],
 ['rondo','Kulüp · Üçe bir pas',blocks.rondo.x,blocks.rondo.z],...shoreStops,...blueStops,wheelStop,blueWalk,
 ['ferry','Aster İskelesi · Bay 27',landing.x,landing.z],teamStop,trainStop,...eastStops,
 ...lineStops.map(a=>['line'+a.i,'27A · '+a.name+' durağı',a.x,a.z])
]
export function addresses(c){
 return destinations.map(p=>p[0]==='home'?homeDestination(c):p[0]==='cycle'?bikeDestination(c):p[0]==='car'?carDestination(c):
  p[0]==='cat'&&c.tabby&&atHome(c)?['cat','Mochi · Evim',...homeDestination(c).slice(2)]:p)
}
// Small pen-and-ink details on the paper. The routes and markers above
// this layer always use the same metres as the town's collision grid.
function margins(w){
 let trees=''
 const grove=(x,z,n,dx,dz,r=1.22)=>{
  for(let i=0;i<n;i++){
   const u=(x+dx*i+.53*Math.sin(i*78)).toFixed(1),v=(z+dz*i+.74*Math.cos(i*12)).toFixed(1)
   const size=(r*(.86+.16*Math.sin(x+15*i))).toFixed(2)
   trees+='<use href="#fig" transform="translate('+u+' '+v+') scale('+size+')" fill="'+(i%2?'#477858':'#649362')+'"/>'
  }
 }
 grove(-60,18,24,4.96,0)
 grove(-56,-14,11,0,-3.3)
 grove(55,-44,11,0,3.3)
 for(const s of [-1,1]){
  grove(s*65,-122,21,s*4,0,2.41)
  grove(s*68,-128,19,s*4,0,2.22)
  grove(s*88,-134,14,s*4,0,1.83)
  grove(s*62,-112,11,0,4.74,1.46)
  grove(s*34,-30,5,0,3,1.41)
 }
 grove(78,-101,10,7.5,0,1.41)
 grove(163,-68,6,0,-12,1.62)
 grove(177,-121,9,6.6,-.45,2.35)
 grove(326,-107,9,6.5,1.6,2.17)
 grove(169,-39,34,6.1,-.16,1.36)
 for(const x of [245,286])grove(x,-97,6,6,0,1.25)
 for(const z of [-106,-113,-120])grove(465,z,6,6.1,0,1.72)
 grove(120,-18,7,3.87,0,1.5)
 grove(121,3,6,4.27,0,1.4)
 const boat=w.harbour?.ferry.position.x??-25
 return '<defs><g id="fig"><circle cx=".55" cy=".57" r="1.3" fill="#20382c" opacity=".31"/><circle r="1.28" stroke="#355735" stroke-width=".12"/>'+
  '<path d="M-.95 .07Q-.81-.98 .26-1" fill="none" stroke="#bbcb87" stroke-width=".24"/></g></defs>'+
  '<g>'+trees+'</g><path stroke="#ede3bf" opacity=".59" stroke-width=".57" d="M-148 36h40m14 7h23m-86-1h17M108 43h21m-4-5h17"/>'+
  '<g transform="translate('+boat+' 43)"><path fill="#fbf1d4" d="M-7-4h14V0H-7zm-2 4H9l-2 4H-6z"/>'+
  '<path fill="#19484b" d="M-9 0H9L6 4H-6ZM-8-4H8v1H-8Zm5-3h2v3h-2zm5 0h2v3H2z"/>'+
  '<path stroke="#f8d09e" stroke-width=".7" d="M-7 2H7"/><path stroke="#1f5658" stroke-width="1.14" stroke-dasharray="1 1" d="M-6-1.6H6"/></g>'+
  '<g transform="translate(-155 -29)" fill="#396a50" stroke="#335f50" stroke-width=".35">'+
  '<circle r="10.1" fill="none"/><circle r="8.6" fill="none"/><path d="M-3.6 6 0-14 3.6 6 0 3Z"/><path d="M0 3 0-14 3.6 6Z" fill="#f8eec9"/>'+
  '<text y="-16" text-anchor="middle" font-family="Georgia" font-size="5">K</text></g>'
}
function countrysideMap(){
 const road=countryPath+' M280-63V-90 M443-49V-82'
 return '<path fill="#92b17a" d="M166-131H506V-32H166Z"/>'+
  '<path fill="#74965e" d="M167-131H235L221-88L169-78ZM321-131H382V-89L351-82L320-93Z"/>'+
  '<g fill="none" stroke-linejoin="round"><path stroke="#dfcda8" stroke-width="11" d="'+road+'"/>'+
  '<circle cx="481" cy="-49" r="9" stroke="#dfcda8" stroke-width="2" fill="#938e82"/>'+
  '<path stroke="#938e82" stroke-width="7.4" d="'+road+'"/>'+
  '<path stroke="#fff0cb" stroke-width=".38" stroke-dasharray="2 1.5" d="'+road+'"/></g>'+
  '<path d="M'+track.map(([x,z])=>x.toFixed(2)+' '+z.toFixed(2)).join(' L')+'L204 -112" fill="none" stroke="#efd6aa" stroke-width="3.5"/>'+
  '<g transform="translate('+mill.x+' '+mill.z+')"><circle r="8.13" fill="#cfae7d"/><circle r="4.49" fill="#b95f43" stroke="#69442d" stroke-width=".6"/>'+
  '<path d="M0 0 -6-4 -4-6ZM0 0 6 4 4 6ZM0 0 -6 4 -4 6ZM0 0 6-4 4-6Z" fill="#fff2cd" stroke="#644733" stroke-width=".32"/></g>'+
  '<rect x="316" y="-59.56" width="20" height="11.91" rx=".9" fill="#dac5a0"/>'+
  '<path stroke="#aa8057" stroke-width="2.3" d="M320-52h12"/>'+
  '<path stroke="#9981a3" stroke-width="1.41" d="M312-45h28 M312-43h28 M312-41h28"/>'+
  '<path stroke="#f1d8b2" stroke-width="1.7" d="M326-53v15"/>'+
  '<g transform="translate('+(arches.x-arches.width*arches.bays/2)+' '+arches.z+')">'+
  '<path stroke="#b38657" stroke-width="1.73" d="M0 0h'+arches.width*arches.bays+'"/>'+
  Array.from({length:arches.bays+1},(_,i)=>'<rect x="'+(i*arches.width-1.31)+'" y="-1.85" width="2.62" height="3.72" fill="#e2c08f" stroke="#945732" stroke-width=".37"/>').join('')+'</g>'+
  '<rect x="264.5" y="-98" width="31" height="14" fill="#c5b899"/>'+
  '<rect x="241" y="-126" width="78" height="26" fill="#527964" stroke="#dfcca6" stroke-width=".66"/>'+
  '<path d="M242-112H318M280-126V-91" stroke="#e2d3af" stroke-width="3"/>'+
  '<path d="M245-119H276M285-119H316M245-106H276M285-106H316" stroke="#9eb399" stroke-width="7" stroke-dasharray="1 2"/>'+
  '<path d="M387-125H427V-87H387ZM461-125H499V-100H461Z" fill="#729456" stroke="#dfcca6" stroke-width=".7"/>'+
  '<path d="M466-82H497" stroke="#a47b4f" stroke-width="24" stroke-dasharray="2 1"/>'+
  '<rect x="427" y="-97" width="31" height="19" fill="#d9b577"/>'+
  '<path d="M392-85H468M443-106V-83M456-84V-99H485" fill="none" stroke="#ebd3aa" stroke-width="3"/>'+
  '<path fill="#b75d41" stroke="#764535" stroke-width=".45" d="M392-121h16v12h-16ZM435-114h16v10h-16ZM416-104h6v5h-6ZM447-88h6v4h-6Z"/>'+
  '<g fill="#315847" font-family="Georgia" font-size="4" font-weight="bold" font-style="italic" text-anchor="middle">'+
  '<text x="209" y="-64">Cypress yolu</text><text x="443" y="-119">Solis Çiftliği</text></g>'
}
function survey(world,c,goal){
 const path='M'+roadPoints.map(p=>p.join(' ')).join(' L')+' Z'
 let v='<svg class="survey" viewBox="-174 -141 348 197" aria-hidden="true">'+
 '<defs><pattern id="bayWaves" patternUnits="userSpaceOnUse" width="11" height="5"><path stroke="#b8ddc8" opacity=".58" stroke-width=".3" d="M0 2q2-1.5 4 0t4 0" fill="none"/></pattern></defs>'+
 '<path d="M-500 27H600V340H-500Z" fill="#488d92"/>'+
 '<path fill="#488d92" d="M-174 26H174V56H-174Z"/><path stroke="#fff0cb" stroke-width=".6" d="M-64 26H166"/>'+
 '<rect x="62" y="-37" width="104" height="62.8" fill="#8ab990"/><rect x="70" y="-20" width="46" height="25.3" fill="#dad0b4"/>'+
 '<rect x="65" y="-131" width="101" height="94" fill="#86aa78"/><rect x="73" y="-129" width="78" height="29" rx="3" fill="#7ca365"/>'+
 '<path d="M77-122H147V-105H77ZM112-127V-96" fill="none" stroke="#dbc8a9" stroke-width="3"/><rect x="65" y="-97" width="98" height="26" fill="#e5d2ae"/>'+
 '<rect x="74" y="-94" width="30" height="20" rx=".6" fill="#21765f"/><rect x="118" y="-94" width="32" height="20" rx=".6" fill="#364b61"/>'+
 '<rect x="65" y="-71" width="98" height="34" fill="#909590"/><path d="M101-27V-38M125-27V-38" stroke="#aaa79a" stroke-width="5"/>'+
 '<path d="M74-49H101M74-60H101M129-49H156M129-60H156" stroke="#ded5bc" stroke-dasharray=".25 2.75" stroke-width="8"/>'+
 '<rect x="118" y="-19.5" width="28" height="24" fill="#78ae77" rx="2"/>'+
 '<path d="M130-20V5M119-8H143M139-8V-14M124-8V-4M62 14.6H155M61-21H67" stroke="#f4e1b8" stroke-width="1.6"/>'+
 '<circle cx="134.7" cy="-7.8" r="1.35" fill="#72cce9"/><rect x="136.65" y="-15.9" width="5.1" height="4" fill="#c68d56"/>'+
 '<g fill="none"><path stroke="#bcaa8a" stroke-width="7.6" d="'+coastPath+'"/><path stroke="#fbf3d3" stroke-dasharray="1.4 1" stroke-width=".42" d="'+coastPath+'"/></g>'+
 '<rect x="74" y="-8" width="16" height="11" fill="#328b83"/><rect x="75" y="-18" width="14" height="5.5" fill="#609598"/><rect x="96" y="-17.7" width="16" height="10.4" fill="#cf7847"/>'+
 '<rect x="-168" y="-117.5" width="106" height="118.5" fill="#699c7c"/>'+
 '<path d="M-65-92H-83V-17H-65M-60-54H-83M-65-21H-83" fill="none" stroke="#b9ad8f" stroke-width="2"/>'+
 '<g stroke="#b9e2bc" stroke-width=".55" fill="none"><rect x="-154" y="-110.5" width="68" height="105" fill="#50845f"/><path d="M-154-58H-86M-140-110V-94H-100V-110M-140-6V-22H-100V-6"/><circle cx="-120" cy="-58" r="9.15"/></g>'+
 '<rect x="-80" y="-78" width="12" height="19" fill="#be7657"/><rect x="-165" y="-77" width="6" height="38" fill="#627d8e"/>'+
 '<rect x="-80" y="-48" width="16" height="23" fill="#868f92"/><rect x="-78" y="-46" width="2.6" height="11.6" fill="#173f65"/>'+
 '<path fill="#83a271" d="M-58 15h116v9H-58ZM21-31h14v15H21ZM-36-30h14v15H-36Z"/>'+
 '<path d="'+path+'" fill="none" stroke="#f9edce" stroke-linejoin="round" stroke-width="7"/>'+
 '<path d="'+path+'" fill="none" stroke="#b2a387" stroke-width=".31" stroke-dasharray="1.2 1.5"/>'+
 '<rect x="-21" y="-32" width="42" height="22" rx="2" fill="#d6b78d"/>'+
 '<g fill="#bb8269" stroke="#77513d" stroke-width=".3">'
 v+='<rect x="-40.7" y="-10.82" width="6.15" height="10.31" fill="#768c96"/><rect x="35.61" y="-10.26" width="4.69" height="9.38" fill="#30608b"/>'+
  '<rect x="103.81" y="-35.33" width="17.67" height="5.4" fill="#569285"/><path d="M112.6-34.5v3.66M110.8-32.7h3.6" stroke="#fff" stroke-width="1.2"/>'
 for(const block of coastBlocks)for(const [x,width] of block)
  v+='<rect x="'+(x-width/2)+'" y="-35.15" width="'+width+'" height="5.5" rx=".5" fill="#b67653"/>'
 for(const [id,,x,z] of sites)if(id!=='home')v+='<rect x="'+(x-7)+'" y="'+(z-9)+'" width="14" height="9" rx=".8"/>'
 for(const {x,z,width,depth,angle} of merchants){
  v+='<g transform="translate('+x+' '+z+') rotate('+(-angle*180/Math.PI)+')">'+
   '<rect x="'+(-width/2)+'" y="'+(-depth)+'" width="'+width+'" height="'+depth+'" rx=".4" fill="#d7a14b"/></g>'
 }
 v+='<path d="M-60-92H60M0-57V-132M-60-119H60" stroke="#efe3c5" stroke-width="3.7"/>'
 for(const {x,z} of courts)v+='<rect x="'+(x-4.36)+'" y="'+(z-7.5)+'" width="8.72" height="15" fill="#548457"/>'
 for(const {u:x,v:z,w,d,len,frontage:width,villa,angle} of district){
  v+='<g transform="translate('+x+' '+z+') rotate('+(-angle*180/Math.PI)+')">'+
   '<rect x="'+(-width/2)+'" width="'+width+'" height="'+len+'" fill="#94ac7d"/>'+
   (villa?'<rect x="1.75" y="2.87" width="5.6" height="3.35" fill="#4dd6ee"/>':'')+
   '<rect x="-.65" width="1.3" height="'+len+'" fill="#c0b794"/>'+
   '<rect x="'+(-w/2)+'" y="'+(-d)+'" width="'+w+'" height="'+d+'" rx=".44" fill="#b67653"/></g>'
 }
 v+='<rect x="-2.8" y="-37.8" width="5.6" height="5.6"/><path d="M0-32V-47" stroke="#efd0a1" stroke-width="2.7"/><circle cy="-20.6" r="2.42" fill="#75bcd3"/></g>'+
 '<path fill="#edd08a" d="M-57.5 15.5H-27.5V31Q-36 28-43 31T-57.5 30Z"/>'+
 '<path d="M-62-134H62" stroke="#826954" stroke-width="2.6" stroke-dasharray=".7 .42"/><rect x="-9" y="-131" width="18" height="8" fill="#b35238"/>'+
 '<path d="M-57 49H54" stroke="#efc164" stroke-dasharray="1.1 2"/>'
 v+='<rect x="-370" y="31" width="970" height="137" fill="url(#bayWaves)"/>'+
  '<g fill="#315847" font-family="Georgia" font-size="4" font-weight="bold" font-style="italic" text-anchor="middle">'+
  '<text x="-119" y="-121">Aster AC</text><text x="104" y="-45">Altis Caddesi</text>'+
  '<text x="-33" y="-72">Cedar</text><text x="34" y="-70">Terra</text>'+
  '<text fill="#fcf6d6" x="63" y="45" letter-spacing="2">AZURE</text></g>'
 v+=countrysideMap()+margins(world)
 if(world.cycleTrial?.active){
  const {next,target}=world.cycleTrial
  const line=next?[[c.x,c.z]]:world.paths.route(c.x,c.z,target)
  for(const p of course.slice(next||1))line.push([p.x,p.z])
  v+='<polyline points="'+line.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#da491f" stroke-width=".95" stroke-dasharray="1.4 .7"/>'
  for(const p of course.slice(next))v+='<circle cx="'+p.x+'" cy="'+p.z+'" r="1.65" fill="'+(p===target?'#da491f':'#ffb046')+'"/>'
 }else if(world.trial?.active){
  const line=[c,...circuit.slice(world.trial.next)]
  v+='<polyline points="'+line.map(p=>p.x+','+p.z).join(' ')+'" fill="none" stroke="#da491f" stroke-width=".85" stroke-dasharray="1.4 .7"/>'
  for(const p of circuit.slice(0,3))v+='<circle cx="'+p.x+'" cy="'+p.z+'" r="1.4" fill="'+(p===world.trial.target?'#da491f':'#ff843b')+'"/>'
 }else if(!world.home&&(goal||c.swim)){
  const exit=c.swim&&world.swimming.ladder()
  const line=exit?[[c.x,c.z],[exit.x,exit.z]]:goal?world.paths.route(c.x,c.z,world.access.target(c,goal)):[[c.x,c.z]]
  v+='<polyline points="'+line.map(([x,z])=>x+','+z).join(' ')+'" fill="none" stroke="#b44124" stroke-dasharray="1.4 .7" stroke-width=".75" stroke-linecap="round"/>'
 }
 v+='<path stroke="#94aaac" stroke-width=".78" d="M-62-117V-57M-62-51V1"/>'+
  '<g transform="translate(-63 -54)"><circle r="3.5" fill="#143043"/><path d="M-2-1H2V1H-2ZM-1-.9V-1.6a1 1 0 1 1 2 0V-1" stroke="#ecbd65" stroke-width=".7" fill="none"/></g><path class="previewRoute"/></svg>'
 return v
}

const categories={all:'Tümü',life:'Günlük',sport:'Spor',go:'Ulaşım',town:'Semt',friends:'Dostlar'}

function directory(c,loc,w){
 const rows=addresses(c).map(([id,name,x,z],i)=>{
  const shop=merchants.find(s=>s.id===id)
  const hours=shop?opening(shop):['fruit','juice','grocer'].includes(id)?'07.00–20.00':''
  const closed=shop?!trading(shop,c.date):!!hours&&(c.date%1440<420||c.date%1440>=1200)
  const hoursLine=hours?(closed?'Kapalı · ':'Açık · ')+hours:''
  return {id,name,x,z,closed,info:hoursLine,type:category(id),key:'target:'+id,pin:String(i+1),text:keywords(id,name)}
 })
 visits.forEach((p,i)=>{
  const actor=w.walkers.find(o=>o.friend&&o.i===i)
  const position=personPosition(actor)
  const [x,z]=actor&&!actor.aboard&&!actor.closed?[position.x,position.z]:p
  const [name,role]=contacts[i],info=actor?.closed?'Evinde · Buluşma yeri':actor?.activity||role
  rows.push({id:'friend'+i,x,z,name,info,type:'friends',key:'find:'+i,pin:name[0],text:keywords('',name+' '+info)})
 })
 for(const e of rows)e.distance=Math.round(Math.hypot(loc[0]-e.x,loc[1]-e.z))
 return rows.sort((a,b)=>a.distance-b.distance)
}

// Labels find the nearest open patch of paper in screen pixels. Fine leader
// lines end at the exact world coordinate even after zooming or dragging.
function locator(p,x,y,gap,w,h,occupied){
 for(let j=0;j<105;j++){
  const r=Math.sqrt(j)*gap*.74,dx=x+r*Math.sin(j*2.4),dy=y+r*Math.cos(j*2.4)
  if(dx<gap*.51||dx>w-gap*.51||dy<gap*.51||dy>h-gap*.51||
   occupied.some(([a,b])=>Math.abs(a-dx)<gap&&Math.abs(b-dy)<gap))continue
  occupied.push([dx,dy])
  p.style.left=dx+'px';p.style.top=dy+'px'
  p.hidden=false
  return j?'<path d="M'+x+' '+y+'L'+dx+' '+dy+'"/><circle cx="'+x+'" cy="'+y+'" r="1.6"/>':''
 }
 p.hidden=true
 return ''
}

export function townMap(overlay,w,c,goal,canClear){
 const loc=w.home?homeDestination(c).slice(2):[c.x,c.z],places=directory(c,loc,w)
 const pins=places.map((p,j)=>'<button data-place="'+j+'" data-act="'+p.key+'" tabindex="-1" class="pin '+p.type+(p.closed?' shutShop':'')+'" aria-label="'+p.name+'" title="'+p.name+'">'+p.pin+'</button>').join('')
 const list=places.map((p,j)=>'<button data-place="'+j+'" data-act="'+p.key+'" class="mapRow '+p.type+(p.closed?' shutShop':'')+'">'+
  '<b>'+p.pin+'</b><span>'+p.name+(p.info?'<small>'+p.info+'</small>':'')+'</span><i>~'+p.distance+' m</i></button>').join('')
 const tabs=Object.entries(categories).map(([id,n])=>'<button data-filter="'+id+'" aria-pressed="'+(id==='all')+'">'+n+'</button>').join('')
 const surveyLine=goal?goal.name:(w.home?'Evinin kapısı':w.location())
 overlay.innerHTML='<article id="atlas" aria-label="Aster haritası"><div class="chartTitle"><b>Aster <i>·</i> <span>Semt haritası</span></b>'+
  '<div>'+btn('phone',icon('phone'),'','Telefon')+btn('close',icon('close'),'','Haritayı kapat')+'</div></div>'+
  '<div class="chartLayout"><section class="places"><div class="placeQuery">'+icon('pin')+
  '<input type="search" autocomplete="off" id="searchTown" aria-label="Semtte ara" placeholder="Mekân, kişi veya etkinlik ara" maxlength="60"/></div>'+
  '<div class="filters">'+tabs+'</div><div class="gazetteer">'+list+'<p class="emptyMap" hidden>Burada bir sonuç yok. Başka bir sözcük veya kategori dene.</p></div></section>'+
  '<div class="openMap"><div class="map">'+survey(w,c,goal)+'<svg class="leaders" aria-hidden="true"></svg>'+pins+
  '<i class="me" title="Konumun" style="--bearing:'+w.yaw+'rad"></i></div>'+
  '<div class="zoom"><button data-scale="1" aria-label="Yaklaş">+</button><button data-scale="-1" aria-label="Uzaklaş">−</button>'+
  '<button data-scale="home" aria-label="Konumuma git">'+icon('target')+'</button><button data-scale="fit" aria-label="Tüm semti göster">'+icon('full')+'</button></div>'+
  '<div class="mapUnder"><span>'+icon('pin')+'<b class="mapLine">'+surveyLine+'</b></span>'+
  (canClear?btn('endRoute','Rotayı kaldır','endRoute'):'<small>Bir nokta seç</small>')+
  '</div></div></div></article>'
 const root=overlay.querySelector('#atlas'),query=root.querySelector('input'),area=root.querySelector('.map')
 const paper=area.querySelector('.survey'),leads=area.querySelector('.leaders'),here=area.querySelector('.me')
 const rows=[...root.querySelectorAll('.mapRow')],labels=[...area.querySelectorAll('.pin')]
 const empty=root.querySelector('.emptyMap'),title=root.querySelector('.mapLine'),path=area.querySelector('.previewRoute')
 let scale=1,cx=0,cz=-42.5,filter='all',selected=-1,drag,visible=places.map((_,i)=>i)
 const fit=width=>Math.min(area.clientWidth/width,area.clientHeight/197)
 const factor=()=>fit(348)*scale
 const minimum=()=>fit(688)/fit(348)
 const reset=(all=false)=>{scale=all?minimum():1;cx=all?170:loc[0]>166?loc[0]:0;cz=-42.5}
 function render(){
  const width=area.clientWidth,height=area.clientHeight
  if(!width||!height)return
  const zoom=factor(),dx=width/zoom,dz=height/zoom
  const px=(x,z)=>[(x-cx)*zoom+width/2,(z-cz)*zoom+height/2]
  const extent=Math.max(0,351-dx/2)
  cx=clamp(cx,170-extent,170+extent)
  const span=Math.max(0,105-dz/2)
  cz=clamp(cz,-42.5-span,-42.5+span)
  paper.setAttribute('viewBox',[cx-dx/2,cz-dz/2,dx,dz].join(' '))
  const [x,y]=px(...loc),occupied=[[x,y]]
  here.style.left=x+'px';here.style.top=y+'px'
  const gap=width<450?20:24
  let lines=''
  for(const i of visible){
   const p=places[i],pin=labels[i],[u,v]=px(p.x,p.z)
   if(u<0||u>width||v<0||v>height){pin.hidden=true;continue}
   lines+=locator(pin,u,v,gap,width,height,occupied)
  }
  leads.innerHTML=lines
 }
 function hover(i){
  if(selected===i)return
  if(selected>=0){
   labels[selected].classList.remove('picked')
   rows[selected].classList.remove('picked')
   rows[selected].querySelector('i').textContent='~'+places[selected].distance+' m'
  }
  selected=i
  const place=places[i]
  let line=null
  if(place){
   labels[i].classList.add('picked');rows[i].classList.add('picked')
   if(!w.home&&!c.swim&&!w.cycleTrial?.active&&!w.trial?.active){
    line=w.paths.route(c.x,c.z,w.access.target(c,place))
   }
  }
  const metres=line?Math.round(routeLength(line))+' m':''
  if(line)rows[i].querySelector('i').textContent=metres
  path.setAttribute('d',line?'M'+line.map(p=>p.join(' ')).join('L'):'')
  paper.classList.toggle('previewing',!!line)
  title.textContent=place?place.name+(line?' · '+metres:''):surveyLine
 }
 function search(){
  hover(-1);visible=[]
  places.forEach((p,i)=>{
   const yes=(filter==='all'||p.type===filter)&&matches(p.text,query.value)
   rows[i].hidden=!yes;labels[i].hidden=!yes
   if(yes)visible.push(i)
  })
  empty.hidden=visible.length>0
  empty.parentElement.scrollTop=0
  reset()
  if(visible.length===1){
   const place=places[visible[0]]
   cx=place.x;cz=place.z;scale=2.2
  }else if(visible.length&&visible.every(i=>places[i].x>166)){
   cx=visible.reduce((x,i)=>x+places[i].x,0)/visible.length;cz=-85;scale=1.35
  }
  render()
  if(visible.length===1)hover(visible[0])
 }
 function zoom(delta,x=0,y=0){
  const before=factor()
  scale=clamp(scale*1.58**delta,minimum(),6.24)
  if(scale===minimum())reset(true)
  else{cx+=x*(1/before-1/factor());cz+=y*(1/before-1/factor())}
  render()
 }
 root.onclick=e=>{
  const el=e.target.closest('button')
  if(!el)return
  const {filter:key,scale:by}=el.dataset
  if(key){
   filter=key
   for(const item of root.querySelectorAll('[data-filter]'))item.setAttribute('aria-pressed',item===el)
   search()
  }
  if(by==='fit'){reset(true);render()}
  else if(by==='home'){[cx,cz]=loc;scale=3.6;render()}
  else if(by)zoom(+by)
 }
 root.onpointerover=e=>{
  const b=e.target.closest('[data-place]')
  if(b)hover(+b.dataset.place)
  else if(!drag)hover(visible.length===1?visible[0]:-1)
 }
 root.onfocusin=e=>{if(e.target.matches('.mapRow'))hover(+e.target.dataset.place)}
 root.onkeydown=e=>{
  if(e.key==='Enter'&&e.target===query){e.preventDefault();rows[visible[0]]?.click()}
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&(e.target===query||e.target.matches('.mapRow'))){
   e.preventDefault()
   const j=visible.indexOf(+e.target.dataset.place)+(e.key==='ArrowDown'?1:-1)
   if(j<0)query.focus()
   else rows[visible[Math.min(j,visible.length-1)]]?.focus()
  }
 }
 query.oninput=search
 area.onwheel=e=>{
  e.preventDefault()
  const rect=area.getBoundingClientRect()
  zoom(-Math.sign(e.deltaY),e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2)
 }
 area.onpointerdown=e=>{
  if(e.target.closest('button')||scale<=minimum())return
  drag={x:e.clientX,y:e.clientY,id:e.pointerId}
  area.setPointerCapture(e.pointerId)
 }
 area.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  cx-=(e.clientX-drag.x)/factor();cz-=(e.clientY-drag.y)/factor()
  drag.x=e.clientX;drag.y=e.clientY
  render()
 }
 area.onlostpointercapture=()=>{drag=null}
 root.reflow=render
 reset()
 render()
}
