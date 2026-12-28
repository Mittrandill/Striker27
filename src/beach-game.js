import {T,cam,PI} from './engine.js'
import {btn,icon} from './ui.js'
import {rating} from './career.js'
import {beachField as f,firstName,goalLimit,teamNames} from './beach-plans.js'
import {settleBeach} from './beach-results.js'
import {sandControls} from './beach-controls.js'

const {min,max,abs,exp,ceil,atan}=Math
const point=new T.Vector3()
const nameOf=p=>p.id===0?'Sen':firstName(p.id)
const clockText=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
const put=(node,text)=>{if(node.textContent!==text)node.textContent=text}
// Reserve the player's marker and the shot meter first. Give the other
// names the closest free row while all four converge on the ball. Size
// reads happen only when the viewport changes, never in the frame loop.
function markers(w,g,panel,power){
 const labels=panel.querySelector('.sandPeople').children
 const slots=g.players.map(p=>({p,label:labels[p.i]}))
 if(g.hero)slots.unshift(...slots.splice(g.hero.i,1))
 let width=0,height=0,ceiling=0
 return ()=>{
  if(width!==innerWidth||height!==innerHeight){
   width=innerWidth;height=innerHeight
   ceiling=panel.querySelector('.sandLive').getBoundingClientRect().bottom+4
   for(const m of slots){m.width=m.label.offsetWidth;m.height=m.label.offsetHeight}
  }
  for(let i=0;i<slots.length;i++){
   const m=slots[i],{p,label}=m,x=f.x-p.x,z=f.z-p.z,hero=p===g.hero
   const at=point.set(x,w.sand.height(x,z)+(hero?2.18:2.06),z).project(cam)
   const charging=hero&&g.control.power>0
   const h=charging?40:m.height
   m.half=charging?34:m.width*.5
   const centre=width*(.5+at.x*.5),head=max(ceiling+h,height*(.5-at.y*.5))
   let anchor=head,best=Infinity
   // On a short landscape screen, lifting all the names would hide them
   // behind the score. Consider the two free edges of each occupied row.
   for(let pass=0;pass<=i*2;pass++){
    const other=pass?slots[(pass-1)>>1]:null
    const candidate=pass?other.x+(pass%2?1:-1)*(other.half+m.half+4):centre
    const left=min(width-m.half-4,max(m.half+4,candidate))
    let y=head
    for(let j=0;j<i;j++){
     const n=slots[j]
     if(abs(left-n.x)>=m.half+n.half+3||y-h>=n.bottom+3||y<=n.top-3)continue
     y=n.top-3
     j=-1
    }
    const cost=abs(centre-left)+head-y+max(0,ceiling+h-y)*100
    if(cost<best){m.x=left;anchor=y;best=cost}
    if(!best)break
   }
   if(charging){
    power.firstElementChild.style.transform='scaleX('+g.control.power+')'
    power.style.left=m.x+'px'
    power.style.top=anchor+'px'
   }
   if(hero)power.hidden=!charging
   m.top=anchor-h;m.bottom=anchor+(hero?8:0)
   label.classList.toggle('owner',p===g.owner)
   label.style.left=m.x+'px'
   label.style.top=anchor+'px'
  }
 }
}
function controls(key){
 const legend=(code,action)=>'<span><kbd>'+code+'</kbd> '+action+'</span>'
 return '<div class="sandHelp">'+legend(key.move,'Koş')+legend(key.pass,'Pas / İste')+
  legend(key.shoot,'Şut / Müdahale')+legend(key.through,'Ara pas')+legend(key.run,'Sprint')+'</div>'+
  '<div class="sandTouch"><div class="sandStick" aria-label="Hareket"><i></i></div>'+
  '<div><button data-sand="run">Sprint</button><button data-sand="through">Ara</button>'+
  '<button data-sand="pass">Pas</button><button data-sand="shoot">Şut</button></div></div>'
}
function hud(g,home,key){
 const side=i=>'<div class="sandTeam side'+(home^i)+'"><i></i>'+teamNames[home^i]+'<b>0</b></div>'
 return '<section class="sandMatch'+(g.hero?'':' watching')+'">'+
  '<div class="sandLive">'+side(0)+'<div><time>1:15</time><small>İLK '+goalLimit+' GOL</small></div>'+side(1)+'</div>'+
  '<button class="sandPause" data-act="sand:pause" aria-label="Maçı duraklat">'+icon('pause')+'</button>'+
  '<div class="sandPeople">'+g.players.map(p=>'<div class="side'+(p.side^home)+(p===g.hero?' sandHero':'')+'">'+nameOf(p)+'</div>').join('')+'</div>'+
  '<div class="sandPower" hidden><i></i></div><div class="sandBanner" role="status" hidden></div>'+
  (g.hero?controls(key):'<div class="sandWatchHelp">'+icon('people')+'Kenardan izliyorsun'+btn('sand:camera',icon('camera')+'Açıyı değiştir')+btn('sand:leave','Ayrıl')+'</div>')+
  '<div class="sandPaused" hidden><article><small>Aster Plajı</small><h2>Mola</h2>'+
  (g.hero?'<p>Hücum sağa. Şutu basılı tutup bırak. Yukarı ve aşağıyla köşeyi seç. Top rakipteyken aynı tuşla müdahale et.</p>':'')+
  btn('sand:resume','Devam et','sandRematch')+btn('sand:leave','Maçtan ayrıl','sandDone')+'</article></div></section>'
}

export function beachGame(w,event,side,layout,legends){
 const original=cam.fov
 const home=+(side===1)
 let hint='',until=0
 const g=w.beachBall.create(event,side,rating(w.c),(kind,p)=>{
  if(kind==='ask'||kind==='post'||kind==='steal'&&p===g.hero){
   hint=kind==='ask'?'Pas istedin':kind==='post'?'Direk!':'Top sende'
   until=g.clock+.67
  }
 })
 const input=sandControls(g,layout)
 let panel,placeLabels,goals,time,banner,shade
 let target=0,far=false,cut=true,eye=0
 return {
  event,side,game:g,paused:false,
  mount(overlay){
   overlay.innerHTML=hud(g,home,legends)
   panel=overlay.firstElementChild
   goals=panel.querySelectorAll('.sandTeam b')
   time=panel.querySelector('time')
   placeLabels=markers(w,g,panel,panel.querySelector('.sandPower'))
   banner=panel.querySelector('.sandBanner')
   shade=panel.querySelector('.sandPaused')
   if(g.hero)input.bind(panel)
  },
  control(key,down){
   if(this.paused||g.done)return
   if(!g.hero&&down&&(key==='KeyC'||key==='Space'))return this.camera()
   input.control(key,down)
  },
  camera(){if(!g.hero){far=!far;cut=true}},
  input(down,blur){if(blur)this.pause(true)},
  pause(on=!this.paused){
   if(this.done||this.paused===on)return
   this.paused=on;input.release()
   shade.hidden=!on
   if(g.hero){
    panel.querySelector('.sandStick i').style.transform=''
    for(const b of panel.querySelectorAll('[data-sand]'))b.classList.remove('down')
   }
   panel.classList.toggle('paused',on)
   if(on)shade.querySelector('button').focus()
  },
  step(dt){
   if(this.paused||this.done)return
   input.axes()
   g.step(dt)
   this.done=!!g.done
  },
  view(world,dt){
   if(!g.hero)world.player.root.visible=false
   const narrow=cam.aspect<.85,tilt=far?1:0
   const focus=g.ball.x*.084
   target=cut?focus:target+(focus-target)*(1-exp(-dt*2.8))
   eye=cut?tilt:eye+(tilt-eye)*(1-exp(-dt*4))
   cut=false
   cam.position.set(f.x-target,6.85+eye*3.12,f.z-10.41+eye*4.2)
   cam.lookAt(f.x-target,narrow?.12:innerHeight<420?1.16:.71,f.z)
   const fov=2*atan(max(.447,(.82+eye*.081)/cam.aspect))*180/PI
   if(fov!==cam.fov){cam.fov=fov;cam.updateProjectionMatrix()}
   cam.updateMatrixWorld()
  },
  render(){
   for(const i of [0,1])put(goals[i],String(g.score[i]))
   put(time,clockText(ceil(g.remaining)))
   time.classList.toggle('closing',g.remaining<=10)
   placeLabels()
   const last=g.goals.at(-1),scorer=last?.id===0?'Sen':firstName(last?.id)
   const strike=g.phase==='goal'
   const msg=strike?'Gol!　'+scorer+(last.own?' · Kendi kalesine':''):
    g.out?g.out.label+' · '+teamNames[home^g.out.team]:
    g.phase==='ready'?(g.hero?'Sağ kaleye hücum　→':'Aster Plajı · Kumda 2’ye 2'):
    until>g.clock?hint:g.clock<6.22&&g.hero?'Şut için basılı tut ve bırak　·　↑ ↓ Köşeyi seç':''
   banner.hidden=!msg
   banner.classList.toggle('scored',strike)
   put(banner,msg)
  },
  end(){
   input.release()
   cam.fov=original;cam.updateProjectionMatrix()
   w.beachBall.end(g)
   const beachRound=settleBeach(w.c,event,side,g)
   return beachRound?{beachRound}:g.hero?'Maçtan ayrıldın. Skor kaydedilmedi.':'Sahile döndün.'
  }
 }
}
