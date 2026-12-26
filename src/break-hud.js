import {btn} from './ui.js'
import {canInvite} from './farm-tickets.js'
import {sunSeal,fieldKeys} from './farm-touch.js'
import {teammates,promisesDone} from './sun-crew.js'
import {breakMinutes} from './lemonade.js'

function choose(s){
 return '<div class="buddies">'+s.people.map(({name,number},i)=>{
  const task=teammates[i]
  const signed=s.c.farm.plans?.[task.id]
  return btn('farm:mate:'+i,'<kbd>'+(i+1)+'</kbd><span>'+name+'<small>'+task.title+
   (signed?.done?' ✓':signed?' · Söz':' · '+number)+'</small></span>',i===s.pick?'chosen':'')
 }).join('')+'</div>'+btn('farm:offer','<kbd>E</kbd> İkram et','picking')
}
function words(s){
 const {stage,plan,promised,person}=s
 const finished=stage==='finish'
 let buttons=''
 if(stage==='offer')buttons=(plan?'':btn('farm:skip','<kbd>R</kbd> Sadece mola'))+
  btn('farm:offer','<kbd>E</kbd> '+(plan?'İç':'Söz ver'),'picking')
 if(finished)buttons=(promised||plan&&!plan.done?btn('farm:practice','<kbd>M</kbd> Çalışmaya git'):'')+
  btn('farm:offer','<kbd>E</kbd> Tamam','picking')
 const label=stage==='sip'?'Sen':finished&&promised?'Söz verdin':person.name+' · '+person.number
 return '<div class="benchLine"><small>'+label+'</small><p>'+s.line()+'</p>'+
 (stage==='offer'&&!plan?'<b>'+s.task.target+'</b>':finished&&canInvite(s.c)?'<b>Çiftlikte Güneş ailesini maça davet edebilirsin.</b>':'')+'</div>'+(buttons?'<div>'+buttons+'</div>':'')
}

const poses=['İlk on bir','Galibiyet']
export function breakHUD(s){
 let footer,old
 s.command=(k,n)=>{
  if(s.shot)return
  if(k==='wide'){s.wide=!s.wide;s.arms=!s.photo&&!s.wide}
  if(k==='snap')return 'snap'
  if(s.photo){
   if(k==='mate'&&poses[+n])s.poseIndex=+n
   if(k==='offer')s.poseIndex=1-s.poseIndex
  }else{
   if(k==='mate')s.choose(+n)
   if(k==='offer'||k==='skip')s.reply(k==='offer')
  }
 }
 s.control=(k,down)=>{
  if(!down||s.shot)return
  if(k==='KeyV')return s.command('wide')
  if(k==='Space')return s.command('snap')
  if(k==='KeyE')return s.command('offer')
  if(k==='KeyR')return s.command('skip')
  if(['Digit1','Digit2','Digit3'].includes(k))return s.command('mate',+k.at(-1)-1)
  if(['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(k)){
   const delta=k==='KeyA'||k==='ArrowLeft'?-1:1
   s.command('mate',s.photo?1-s.poseIndex:(s.pick+delta+3)%3)
  }
 }
 s.mount=overlay=>{
  overlay.innerHTML='<section class="sunHUD breakHUD"><header>'+sunSeal+'<span><small>'+
   (s.photo?'Kulüp sahası':breakMinutes+' dk · '+(s.box.herb?'Fesleğen':'Klasik'))+'</small><b>'+s.name+
   '</b></span><em>Sözler<strong>'+promisesDone(s.c)+' / 3</strong></em></header>'+fieldKeys()+'<footer></footer></section>'
  footer=overlay.querySelector('footer')
  old=''
 }
 s.render=()=>{
  const stamp=s.stage+':'+s.pick+':'+s.poseIndex
  if(old===stamp)return
  old=stamp
  footer.className=s.stage
  footer.innerHTML=s.photo?poses.map((txt,i)=>btn('farm:mate:'+i,'<kbd>'+(i+1)+'</kbd>'+txt,
    s.poseIndex===i?'chosen':'')).join(''):s.stage==='choose'?choose(s):words(s)
 }
}
