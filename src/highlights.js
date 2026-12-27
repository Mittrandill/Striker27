import {minuteLabel} from './match-time.js'
import {Review,replayView} from './replay.js'
import {clubs} from './data.js'
import {btn,icon,clipName} from './ui.js'
import {sound,cutReplaySound} from './audio.js'

const angles=['Yayın','Kale arkası','Kenar çizgisi']
const rates=[.55,.25,1]
const shortcuts={Space:'toggle',ArrowLeft:'back',ArrowRight:'forward',KeyC:'angle',KeyV:'rate',Escape:'exit'}
const seconds=x=>x.toFixed(2).replace('.',',')
const controls=back=>'<section id="review" aria-label="Maç özeti">'+
 '<div id="clipInfo" class="glass" aria-live="polite"></div>'+
 '<div id="strikeData" class="glass" hidden></div>'+
 btn('film:exit',icon('back')+back,'glass exitReview',back+' (Esc)')+
 '<div class="transport glass"><div class="timeline"><b id="filmCount"></b>'+
 '<div class="track"><i></i><input aria-label="Pozisyon zamanı" type="range" min="0" max="1" step=".001"></div>'+
 '<span id="filmTime"></span></div><div class="filmButtons">'+
 btn('film:angle',icon('camera')+'<span></span>','','Kamera değiştir (C)')+
 '<div>'+btn('film:prev',icon('prevClip'),'','Önceki pozisyon')+
 btn('film:toggle',icon('pause'),'filmToggle','Duraklat (Boşluk)')+
 btn('film:next',icon('nextClip'),'','Sonraki pozisyon')+'</div>'+
 btn('film:rate','','','Oynatma hızı (V)')+'</div></div></section>'

// Results stay mounted behind the viewer. Neither selecting another move
// nor closing this panel can settle the match a second time.
export class Highlights extends Review{
 constructor(field,pane,which,back){
  super(field.replay,which==='all'?0:Number(which))
  this.field=field;this.pane=pane;this.all=which==='all'
  this.teams=[clubs[field.m.c.club],clubs[field.m.foe]]
  this.film.hold()
  pane.innerHTML=controls(back)
  this.info=pane.querySelector('#clipInfo')
  this.count=pane.querySelector('#filmCount')
  this.time=pane.querySelector('#filmTime')
  this.seekbar=pane.querySelector('.track input')
  this.seekbar.oninput=()=>{
   this.paused=true
   this.seek(this.clip.start+Number(this.seekbar.value)*(this.clip.end-this.clip.start))
  }
  this.seekbar.onpointerdown=()=>{this.paused=true;this.dirty=true}
  this.button('toggle').focus({preventScroll:true})
 }
 button(id){return this.pane.querySelector('[data-act="film:'+id+'"]')}
 close(){
  cutReplaySound()
  this.pane.innerHTML=''
  this.film.restore()
 }
 keyboard(e){
  const command=shortcuts[e.code]
  if(!command)return
  e.preventDefault()
  if(!e.repeat||command==='back'||command==='forward')return command
 }
 command(id){
  const {clip,clock}=this
  if(id==='toggle'){
   if(clock>=clip.end){
    this.select(this.all?0:this.index)
    cutReplaySound()
   }else this.paused=!this.paused
  }else if(id==='next'||id==='prev'){
   const index=this.index+(id==='next'?1:-1)
   if(!this.film.clips[index])return
   cutReplaySound();this.select(index)
  }else if(id==='angle')this.angle=(this.angle+1)%angles.length
  else if(id==='rate')this.speed=rates[(rates.indexOf(this.speed)+1)%rates.length]
  else if(id==='back'||id==='forward'){
   this.paused=true
   const {times}=clip
   const next=times.findIndex(t=>t>clock+.00001)
   const prev=times.findIndex(t=>t>=clock-.00001)-1
   this.seek(id==='forward'?(times[next]??clip.end):(times[prev]??clip.start))
  }
  this.dirty=true
 }
 refresh(){
  const {clip,clock}=this
  const duration=clip.end-clip.start
  const fraction=(clock-clip.start)/duration
  const score=this.score.join(' – ')
  if(this.shown!==clip||this.lastScore!==score){
   const team=this.teams[clip.side]
   this.info.style.setProperty('--shirt',team[2])
   this.info.style.setProperty('--trim',team[3])
   this.info.innerHTML='<b>'+minuteLabel(clip.minute,clip.half)+'′</b><div><strong>'+clipName(clip)+'</strong><small>'+
    this.teams[0][1]+'　'+score+'　'+this.teams[1][1]+'</small></div>'
   const data=this.pane.querySelector('#strikeData')
   data.hidden=!clip.strike
   if(clip.strike)data.innerHTML='<span>Mesafe<b>'+clip.strike.distance.toFixed(1).replace('.',',')+' m</b></span>'+
    '<span>Top hızı<b>'+clip.strike.speed+' km/sa</b></span>'
   this.count.textContent=(this.index+1)+' / '+this.film.clips.length
   this.seekbar.previousElementSibling.style.left=Math.min(100,(clip.time-clip.start)/duration*100)+'%'
   this.button('prev').disabled=!this.index
   this.button('next').disabled=this.index===this.film.clips.length-1
   this.shown=clip;this.lastScore=score
  }
  this.seekbar.value=fraction
  const stamp=seconds(clock-clip.start)+' / '+seconds(duration)
  this.time.textContent=stamp
  this.seekbar.setAttribute('aria-valuetext',stamp+' saniye')
  this.seekbar.style.setProperty('--played',fraction*100+'%')
  const mode=clock>=clip.end?'again':this.paused?'play':'pause'
  if(mode!==this.mode){
   const b=this.button('toggle')
   b.innerHTML=icon(mode)
   b.title=({again:'Yeniden izle',play:'Oynat',pause:'Duraklat'})[mode]+' (Boşluk)'
   b.setAttribute('aria-label',b.title)
   this.mode=mode
  }
  if(this.lastAngle!==this.angle){
   this.button('angle').querySelector('span').textContent=angles[this.angle]
   this.lastAngle=this.angle
  }
  if(this.lastSpeed!==this.speed){
   this.button('rate').textContent=String(this.speed).replace('.',',')+'×'
   this.lastSpeed=this.speed
  }
 }
 render(dt,cam){
  if(this.paused&&!this.dirty)return false
  const previous=this.clip
  this.advance(dt,sound)
  if(previous!==this.clip)cutReplaySound(true)
  this.sample()
  replayView(this.field,cam,this)
  this.refresh()
  return true
 }
}
