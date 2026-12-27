import * as T from 'three'
import {loadPeople,person} from './people.js'
import {lineupFor,attributes} from './squad.js'
import {systems,selectedSystem,clubSystem,positionName,roleSlot} from './formations.js'
import {clubs} from './data.js'
import {opponent} from './career.js'
import {byId} from './cast-list.js'
import {backgrounds} from './backgrounds.js'

const escape=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const previews=new Map()

function sheet(c,index){
 const side=index>=11,slot=index%11,foe=opponent(c)
 const team=side?foe:c.club,system=systems[side?clubSystem(foe):selectedSystem(c)]
 const players=lineupFor(c,foe)
 return {side,team,slot,system,player:players[index],players,foe}
}

export function roster(c,index=roleSlot(c.role)){
 const {side,team,system,slot,player:p,players,foe}=sheet(c,index)
 const buttons=[c.club,foe].map((id,i)=>
  '<button data-act="squad:'+(i*11+(i?10:roleSlot(c.role)))+'" aria-pressed="'+(id===team)+'">'+escape(clubs[id][0])+'</button>').join('')
 const start=side?11:0
 const rows=players.slice(start,start+11).map((q,j)=>
  '<button data-act="player:'+(start+j)+'" aria-pressed="'+(j===slot)+'"><i>'+q.number+'</i><span>'+escape(q.name)+
  (!side&&j===roleSlot(c.role)?' <em>Sen</em>':'')+'</span><small>'+positionName(system,j)+'</small><b>'+q.overall+'</b></button>').join('')
 const teammate=byId.get(p.id)
 const description=[...new Set([positionName(system,slot),p.specialty])].join(' · ')
 const life=teammate?'<details class="scoutLife"><summary>'+teammate.age+' yaşında · Hayat hikâyesi</summary>'+
  '<p>'+escape(backgrounds[p.id][1])+'</p>'+
  '<small>Kariyerde Rehber’i açarak '+escape(teammate.name.split(' ')[0])+' ile konuşabilirsin.</small></details>':''
 const bars=Object.entries(attributes).filter(([key])=>!slot||!['reflex','handling'].includes(key))
  .sort(([a],[b])=>p.stats[b]-p.stats[a]).map(([key,label],i)=>
   '<div class="ratingBar"><span>'+label+'</span><meter min="0" max="99" value="'+p.stats[key]+'" class="'+(i<2?'best':'')+'"></meter><b>'+p.stats[key]+'</b></div>').join('')
 return '<div class="cap">Oyuncu profilleri</div><h2>Kadrolar</h2>'+
  '<div class="planTabs" aria-label="Takım seçimi">'+buttons+'</div>'+
  '<div class="rosterGrid"><div class="rosterList" aria-label="'+system.name+'">'+rows+'</div>'+
  '<section class="scout" aria-live="polite"><div class="scoutTop" style="--club:'+clubs[team][2]+'">'+
  '<canvas id="portrait" width="256" height="286" aria-label="'+escape(p.name).replaceAll('"','&quot;')+'"></canvas>'+
  '<div><strong>'+p.overall+'<i> / 99</i></strong><h3 lang="en">'+escape(p.name)+'</h3><small>'+description+'</small></div></div>'+
  '<div class="build"><span>'+p.height+' cm</span><span>'+p.mass+' kg</span><span>'+(p.foot>0?'Sol':'Sağ')+' ayak</span></div>'+
  life+bars+'</section></div><button class="sub" data-act="squadBack">Dizilişe dön</button>'
}

// One still from the same skinned model used on the pitch. Render on
// demand into a small target without advancing or redrawing a paused match.
export async function portraitCard(c,index,canvas,getRenderer){
 const {team,slot,player:p}=sheet(c,index)
 const key=[p.id,team,p.number,p.id>=88?JSON.stringify([p.name,c.appearance,c.age]):''].join('-'),context=canvas.getContext('2d',{willReadFrequently:true})
 if(previews.has(key)){context.putImageData(previews.get(key),0,0);return}
 await loadPeople()
 if(!canvas.isConnected)return
 const scene=new T.Scene()
 const goalkeeper=!slot
 const o=person(scene,{onPitch:true,portrait:true,identity:p.id,serial:0,hero:p.id>=88,
  height:p.height,mass:p.mass,skin:p.skin,hair:p.hair,appearance:c.appearance,age:c.age,name:p.name.split(' ').at(-1),gloves:goalkeeper,num:p.number,club:clubs[team][1],pattern:team,
  shirt:goalkeeper?(index===0?'#ed4094':'#ffb617'):clubs[team][2],trim:goalkeeper?'#07162b':clubs[team][3]})
 if(!o)return
 const renderer=getRenderer(),w=canvas.width,h=canvas.height
 const keyLight=new T.DirectionalLight(0xffebda,2.31)
 keyLight.position.set(-2.7,3.6,4.9)
 const rim=new T.DirectionalLight(0xb6e7ff,3.6)
 rim.position.set(2.85,2.4,-3)
 scene.add(keyLight,rim,new T.HemisphereLight(0xfffaff,0xc1d0de,1.2))
 o.root.rotation.y=.196
 o.animate(.02,0,0,'',1.73)
 const cam=new T.PerspectiveCamera(33,w/h,.05,5)
 cam.position.set(0,1.664*o.root.scale.y,.893*o.root.scale.y);cam.lookAt(.006,1.572*o.root.scale.y,0)
 const old=renderer.getRenderTarget(),alpha=renderer.getClearAlpha()
 const bg=renderer.getClearColor(new T.Color())
 const buffer=new T.WebGLRenderTarget(w,h,{samples:2})
 buffer.texture.colorSpace=T.SRGBColorSpace
 try{
  renderer.setRenderTarget(buffer)
  renderer.setClearColor(0,0)
  renderer.render(scene,cam)
  const pixels=new Uint8Array(w*h*4)
  renderer.readRenderTargetPixels(buffer,0,0,w,h,pixels)
  const sample=context.createImageData(w,h)
  for(let y=0;y<h;y++)sample.data.set(pixels.subarray(y*w*4,(y+1)*w*4),(h-1-y)*w*4)
  context.putImageData(sample,0,0)
  if(previews.size>=44)previews.delete(previews.keys().next().value)
  previews.set(key,sample)
 }finally{
  renderer.setRenderTarget(old);renderer.setClearColor(bg,alpha)
  buffer.dispose()
  o.root.traverse(obj=>{
   if(!obj.isMesh)return
   obj.skeleton?.dispose()
   if(!obj.material.map?.userData.keep)obj.material.map?.dispose()
   obj.geometry.dispose()
   obj.material.dispose()
  })
 }
}
