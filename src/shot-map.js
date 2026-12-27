import {minuteLabel} from './match-time.js'
import {clubs} from './data.js'
import {btn,icon} from './ui.js'
import {shotTotals} from './shots.js'

const outcomes={goal:'Gol',save:'Kurtarış',post:'Direk',block:'Blok',miss:'Dışarı',
 live:'Devam ediyor',stopped:'Top kontrolü',offside:'Ofsayt',ended:'Son düdük'}
const finishes={normal:'Şut',driven:'Yerden sert',power:'Güçlü şut',finesse:'Plase',
 chip:'Aşırtma',header:'Kafa',volley:'Vole',freeKick:'Frikik',penalty:'Penaltı'}
const metres=n=>n.toFixed(1).replace('.',',')+' m'
const symbol=s=>'<i class="shotSymbol '+s.outcome+'"></i>'
const who=(s,teams)=>teams[s.side][1]+' · #'+s.number+(s.you?' · Sen':'')
const label=(s,teams)=>minuteLabel(s.minute,s.half)+'′ · '+who(s,teams)+' · '+outcomes[s.outcome]

function totals(shots){
 const {count,onTarget,goals,average}=shotTotals(shots)
 return [['Şut',count],['İsabet',onTarget],['Gol',goals],['Ort. mesafe',count?metres(average):'–']]
  .map(([title,value])=>'<div><b>'+value+'</b>'+title+'</div>').join('')
}

// The view and the event log share the same decimetre grid. Expand the
// view for long efforts, keeping both the pitch and the trajectory to scale.
function pitch(shots,selected,teams){
 let depth=390
 for(const s of shots)for(let i=1;i<s.path.length;i+=2)depth=Math.max(depth,s.path[i]+35)
 const h=depth+40,w=Math.max(740,h*1.6)
 const turf='<svg class="shotTurf" aria-hidden="true" viewBox="'+(-w/2)+' -40 '+w+' '+h+'">'+
  '<defs><pattern id="mowing" width="10" height="104" patternUnits="userSpaceOnUse">'+
  '<rect width="10" height="52" fill="#c4fba9" opacity=".064"/></pattern>'+
  '<pattern id="mesh" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5V0H5" stroke="#c5f0ef" fill="none"/></pattern></defs>'+
  '<rect x="-340" width="680" height="1050" fill="url(#mowing)"/>'+
  '<g stroke="#d7fbe4" stroke-opacity=".6" stroke-width="2" fill="none">'+
  '<rect x="-340" width="680" height="1050"/><path d="M-201.6 0V165H201.6V0M-91.6 0V55H91.6V0M-73 165A91.5 91.5 0 0 0 73 165"/>'+
  '<circle cy="110" r="3" fill="white"/><path d="M-340 525H340"/><circle cy="525" r="91.5"/>'+
  '<path d="M-36.6 0V-20H36.6V0" stroke="white" stroke-width="4" fill="url(#mesh)"/>'+
  '<path d="M-201.6 1050V885H201.6V1050M-91.6 1050V995H91.6V1050M-73 885A91.5 91.5 0 0 1 73 885"/></g>'
 const p=selected.path,points=p.join(' ')
 const trace='<polyline points="'+points+'" fill="none" stroke="#061919" stroke-width="7" opacity=".55"/>'+
  '<polyline class="shotTrace" pathLength="1" points="'+points+'" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+
  '<circle cx="'+p.at(-2)+'" cy="'+p.at(-1)+'" r="7" fill="white" stroke="#071b23" stroke-width="3"/></svg>'
 const markers=shots.map(s=>{
  const left=50+s.path[0]*100/w,top=(s.path[1]+40)*100/h
  return '<button class="shotPin" data-shot="'+s.id+'" tabindex="-1" aria-pressed="'+(s===selected)+
   '" style="left:'+left+'%;top:'+top+'%" title="'+label(s,teams)+'" aria-label="'+label(s,teams)+'">'+symbol(s)+'</button>'
 }).join('')
 return '<div class="shotPitch '+selected.outcome+'" style="aspect-ratio:'+w+'/'+h+'">'+turf+trace+markers+'</div>'
}

// Height is in centimetres. Use the distance the ball actually travelled
// on the ground plane, including bends and any shortening by a block.
function profile(shot){
 const p=shot.path,dist=[0]
 for(let i=2;i<p.length;i+=2)dist.push(dist.at(-1)+Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])/10)
 const max=Math.max(300,shot.height*1.15)
 const y=value=>247-value*161/max
 const points=dist.map((d,i)=>(32+454*d/(dist.at(-1)||1))+','+y(shot.elevation[i]))
 const peak=(shot.height/100).toFixed(2).replace('.',',')
 return '<div class="shotPitch '+shot.outcome+'" style="aspect-ratio:740/430">'+
  '<svg class="shotTurf" viewBox="0 0 520 300" role="img" aria-label="Topun yüksekliği, en yüksek nokta '+peak+' metre">'+
  '<defs><linearGradient id="heightFill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="currentColor" stop-opacity=".34"/>'+
  '<stop offset="1" stop-color="currentColor" stop-opacity=".03"/></linearGradient></defs>'+
  '<path d="M32 77V247H486M146 77V247M259 77V247M373 77V247M486 77V247" stroke="#ffffff30" fill="none"/>'+
  '<path d="M32 '+y(244)+'H486" stroke="#ffffffaa" stroke-dasharray="6 6"/>'+
  '<g fill="white" font-size="17"><text x="30" y="41">En yüksek nokta <tspan font-weight="800">'+peak+' m</tspan></text>'+
  '<text x="32" y="'+(y(244)-10)+'" font-size="16">Üst direk · 2,44 m</text>'+
  '<text x="32" y="278">Vuruş</text><text x="486" y="278" text-anchor="end">Yatay mesafe · '+metres(dist.at(-1))+'</text></g>'+
  '<polygon points="32,247 '+points.join(' ')+' 486,247" fill="url(#heightFill)"/>'+
  '<polyline class="shotTrace" pathLength="1" points="'+points.join(' ')+'" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>'+
  '<circle cx="32" cy="'+y(shot.elevation[0])+'" r="7" fill="currentColor"/>'+
  '<circle cx="'+(dist.at(-1)?486:32)+'" cy="'+y(shot.elevation.at(-1))+'" r="7" fill="#fff" stroke="#13232b" stroke-width="3"/></svg></div>'
}

export class ShotMap{
 constructor(overlay,club,result,clips,trigger){
  this.parent=overlay.querySelector('.panel')
  this.trigger=trigger
  this.teams=[clubs[club],clubs[result.foe]]
  this.shots=result.shots
  this.clips=clips
  const [a,b]=this.teams
  this.panel=document.createElement('article')
  this.panel.className='panel shotMap'
  this.panel.innerHTML='<div class="shotTitle"><div><div class="cap">'+a[1]+'　'+result.score.join(' – ')+'　'+b[1]+
   '</div><h2>Şut haritası</h2></div>'+btn('close',icon('back')+'Geri','shotBack','Geri (Esc)')+'</div>'+
   '<div class="shotFilters" role="group" aria-label="Şutları filtrele">'+['Tümü',a[0],b[0],'Sen'].map((name,i)=>
    '<button data-filter="'+i+'">'+name+'</button>').join('')+'</div>'+
   '<div class="shotTotals"></div><div class="shotLayout"><div class="shotGraph" aria-live="polite"></div>'+
   '<div class="shotList" role="group" aria-label="Şutlar"></div></div>'
  this.graph=this.panel.querySelector('.shotGraph')
  this.list=this.panel.querySelector('.shotList')
  this.panel.onclick=e=>{
   const el=e.target.closest('button')
   if(el?.classList.contains('shotView')){
    this.sideView=!this.sideView
    this.select(this.selected)
    this.graph.querySelector('.shotView').focus({preventScroll:true})
   }
   if(el?.dataset.filter!=null)this.filter(+el.dataset.filter)
   if(el?.dataset.shot!=null){
    this.select(+el.dataset.shot)
    if(this.graph.getBoundingClientRect().top<this.panel.getBoundingClientRect().top)
     this.graph.scrollIntoView({block:'nearest'})
   }
  }
  this.panel.onkeydown=e=>{
   if(e.code==='Tab'){
    const buttons=this.panel.querySelectorAll('button:not([tabindex="-1"])')
    const first=buttons[0],last=buttons[buttons.length-1]
    if(e.shiftKey&&e.target===first||!e.shiftKey&&e.target===last){
     e.preventDefault()
     const target=e.shiftKey?last:first
     target.focus()
    }
    return
   }
   const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.code]
   if(!step||e.altKey||e.ctrlKey||e.metaKey)return
   e.preventDefault()
   if(e.target.dataset.filter!=null){
    const i=(+e.target.dataset.filter+step+4)%4
    this.filter(i)
    this.panel.querySelector('[data-filter="'+i+'"]').focus()
   }else if(this.visible.length){
    const i=this.visible.findIndex(s=>s.id===this.selected)
    this.select(this.visible[(i+step+this.visible.length)%this.visible.length].id)
    this.list.querySelector('[aria-pressed=true]').focus({preventScroll:true})
   }
  }
  this.parent.hidden=true
  overlay.append(this.panel)
  this.filter(0)
  this.panel.querySelector('.shotBack').focus({preventScroll:true})
 }
 filter(i){
  this.sideView=false
  this.panel.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.filter===i))
  this.visible=this.shots.filter(s=>!i||(i===3?s.you:s.side===i-1))
  this.panel.querySelector('.shotTotals').innerHTML=totals(this.visible)
  this.list.innerHTML=this.visible.map(s=>'<button data-shot="'+s.id+'">'+
   '<b>'+minuteLabel(s.minute,s.half)+'′</b>'+symbol(s)+'<span><strong>'+outcomes[s.outcome]+'</strong><small>'+who(s,this.teams)+'</small></span>'+
   '<span>'+metres(s.distance)+'</span></button>').join('')
  if(!this.visible.length){
   this.graph.innerHTML='<p class="shotEmpty">'+(i===3?'Henüz şut çekmedin.':'Bu takım henüz şut çekmedi.')+'</p>'
   return
  }
  this.select((this.visible.find(s=>s.id===this.selected)||this.visible.find(s=>s.outcome==='goal')||this.visible[0]).id)
 }
 select(id){
  const shot=this.visible.find(s=>s.id===id)
  this.selected=id
  for(const el of this.list.children){
   const active=+el.dataset.shot===id
   el.setAttribute('aria-pressed',active)
   if(active){
    const y=el.offsetTop
    if(y<this.list.scrollTop)this.list.scrollTop=y
    if(y+el.offsetHeight>this.list.scrollTop+this.list.clientHeight)this.list.scrollTop=y+el.offsetHeight-this.list.clientHeight
   }
  }
  const index=this.clips.findIndex(c=>c.strike?.id===id)
  this.graph.innerHTML='<div class="shotCanvas">'+(this.sideView?profile(shot):pitch(this.visible,shot,this.teams))+
   '<button class="shotView">'+(this.sideView?icon('back')+'Üstten':icon('up')+'Yükseklik')+'</button></div>'+
   '<div class="shotDetail"><div><b>'+minuteLabel(shot.minute,shot.half)+'′　'+finishes[shot.kind]+' · '+outcomes[shot.outcome]+
   '</b><small>'+who(shot,this.teams)+' · Kaleye '+metres(shot.distance)+' · '+shot.speed+' km/sa</small></div>'+
   (index<0?'':btn('watch:'+index,icon('play')+'İzle','watchShot','Pozisyonu izle'))+'</div>'
 }
 close(){
  this.panel.remove()
  this.parent.hidden=false
  this.trigger?.focus({preventScroll:true})
 }
}
