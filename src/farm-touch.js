import {farmOnly} from './black-envelope.js'
import {btn,icon} from './ui.js'
import {chores,familyProgress} from './farm-life.js'
import {farmStop} from './lemonade.js'

const names={harvestVeg:['Domates','Biber','Domates'],harvestLemon:['Limon','Limon','Limon']}
const circle='<svg viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="22" class="rim"/><circle cx="25" cy="25" r="22"/><circle cx="25" cy="25" r="22" pathLength="1"/></svg>'
export const sunSeal='<svg class="sunSeal" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24.5" fill="#f8d681"/>'+
 '<path d="M5 28h42M8 34q11-8 36 1M11 38q10-8 29 0M17 42q10-8 17 0" stroke="#925432" fill="none" stroke-width="1.5"/>'+
 '<path d="M14 26a12 12 0 0 1 24 0" fill="#c05729"/>'+
 '<g stroke="#c05729" stroke-width="1.75">'+Array.from({length:9},(_,j)=>'<path transform="rotate('+(j*22.5-90)+' 26 26)" d="M26 5v7"/>').join('')+'</g></svg>'
export const fieldKeys=()=>'<nav>'+btn('farm:wide','<kbd>V</kbd><span>Kamera</span>')+
 btn('farm:snap','<kbd>Boşluk</kbd>'+icon('shutter'),'','Fotoğraf çek')+btn('close',icon('close'),'','Çık')+'</nav>'

export function farmTouch(s){
 let labels,bar,tip,done,keys,el,count,old
 const job=chores[s.id]
 s.input=down=>{s.hold(down);if(!down)s.finger=null}
 s.command=k=>{
  if(s.shot)return
  if(k==='wide'){
   s.wide=!s.wide;s.arms=!s.wide
  }else if(k==='snap'&&!s.down)return 'snap'
  else if(k==='finish'&&s.settled)s.done=true
  else if(k==='left'||k==='right')s.shift(k==='left'?-1:1)
 }
 s.control=(k,down)=>{
  if(s.shot)return
  if(k==='KeyE')return s.input(down)
  if(!down)return
  if(k==='KeyV')return s.command('wide')
  if(k==='Space')return s.command('snap')
  if(k==='KeyD'||k==='ArrowRight')s.shift(1)
  if(k==='KeyA'||k==='ArrowLeft')s.shift(-1)
  if(/^Digit[123]$/.test(k))s.choose(+k.at(-1)-1)
 }
 s.mount=overlay=>{
  const caption=s.feed?'Yemlik':'Sepet'
  overlay.innerHTML='<section class="sunHUD"><header>'+sunSeal+'<span><small>Solis Çiftliği · '+job.minutes+' dk</small><b>'+job.name+
    '</b></span><em>'+caption+' <strong></strong></em></header>'+fieldKeys()+
    '<div class="pickRing">'+[0,1,2].map(i=>'<button data-spot="'+i+'" aria-label="'+(i+1)+'. '+(names[s.id]?.[i]||'Yemlik')+'">'+circle+'</button>').join('')+'</div>'+
    '<footer>'+btn('farm:left','<kbd>A</kbd>'+'<span style="display:flex;rotate:180deg">'+icon('next')+'</span>','','Sola')+
    '<button class="picking" data-key="KeyE"><i></i><kbd>E</kbd><b></b></button>'+btn('farm:right',icon('next')+'<kbd>D</kbd>','','Sağa')+'</footer>'+
    '<article hidden><p></p>'+btn('farm:route','')+btn('farm:finish','<kbd>E</kbd> Tamam')+'</article></section>'
  el=overlay.querySelector('.sunHUD')
  labels=[...el.querySelectorAll('[data-spot]')]
  bar=el.querySelector('.picking i');tip=el.querySelector('.picking b');keys=el.querySelector('footer')
  done=el.querySelector('article');count=el.querySelector('strong');old=''
  for(const [j,b] of labels.entries()){
   b.onpointerdown=e=>{
    if(!e.isPrimary||e.button||!s.choose(j))return
    e.preventDefault()
    s.hold(true)
    b.setPointerCapture(e.pointerId)
    s.finger={id:e.pointerId,y:e.clientY}
   }
   b.onpointermove=e=>{
    if(s.finger?.id===e.pointerId)s.tug((e.clientY-s.finger.y)/Math.min(120,innerHeight*.18))
   }
   b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{
    if(s.finger?.id===e.pointerId)s.input(false)
   }
  }
 }
 s.render=()=>{
  const packed=s.stage==='packed',key=[s.stage,s.slots.length,s.target,s.down,s.wide].join(':')
  if(key!==old){
   old=key
   count.textContent=s.slots.length+' / 3'
   keys.hidden=packed;done.hidden=!packed
   if(packed){
    const pin=done.querySelector('[data-act="farm:route"]')
    const next=farmOnly(s.c)?null:farmStop(s.c)
    s.route=next?.target
    pin.hidden=!next
    if(next){
     pin.innerHTML='<kbd>M</kbd>'+icon('pin')+next.name
     pin.title=next.name+' için rota çiz'
    }
    done.querySelector('p').textContent=farmOnly(s.c)?s.result:job.note+' '+(s.learned?'Lucia’nın limonata tarifi sende.':
     familyProgress(s.c)<4?'Lucia’nın tarifi · '+familyProgress(s.c)+' / 4 iş':'')
   }
   const act=s.feed?s.id==='feedHens'?'Yem serp':'Ot koy':names[s.id][s.target]+' kopar'
   tip.textContent=s.stage==='pass'?s.feed?'Yem dökülüyor':'Sepete bırak':act+' · Basılı tut'
   for(let i=0;i<3;i++){
    const b=labels[i]
    b.hidden=s.stage!=='aim'||!s.available(i)
    b.classList.toggle('ready',i===s.target)
    b.classList.toggle('faint',s.down)
   }
  }
  if(s.stage!=='pass')for(const [j,mark] of s.marks.entries()){
   if(labels[j].hidden)continue
   // Move the projected target without laying out the overlay on each
   // frame. A stationary feeder should not dirty the SVG or its layer.
   const button=labels[j],x=Math.round(mark.x*innerWidth*2)/4,y=-Math.round(mark.y*innerHeight*2)/4
   if(button.px!==x||button.py!==y){
    button.px=x;button.py=y
    button.style.transform='translate3d('+x+'px,'+y+'px,0)'
   }
   const amount=j===s.target?s.charge:0
   if(button.amount!==amount){
    button.amount=amount
    button.lastChild.lastChild.style.strokeDashoffset=1-amount
   }
  }
  bar.style.transform='scaleX('+s.charge+')'
 }
}
