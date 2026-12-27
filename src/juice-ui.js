import {btn,icon} from './ui.js'
import {sunSeal,fieldKeys} from './farm-touch.js'
import {mixMinutes,crateName,onLine,lowMark,highMark} from './lemonade.js'
import {count} from './shore.js'

export function pressHUD(s){
 let gauge,label,num,tip,bar,action,hand,flavours,keys,done,old,level,cursor,reading
 s.input=down=>s.hold(down)
 s.control=(key,down)=>{
  if(s.shot)return
  if(key==='KeyE')return s.hold(down)
  if(!down)return
  if(key==='KeyV')return s.command('wide')
  if(key==='Space')return s.command('snap')
  if(key==='Digit1'||key==='ArrowLeft')s.flavour(false)
  if(key==='Digit2'||key==='ArrowRight')s.flavour(true)
 }
 s.command=(id,n)=>{
  if(s.shot)return
  if(id==='wide'){s.wide=!s.wide;s.arms=!s.wide}
  if(id==='snap'&&!s.down)return 'snap'
  if(id==='taste')s.flavour(n==='1')
  if(id==='finish'&&s.stage==='packed')s.done=true
 }
 s.mount=overlay=>{
  overlay.innerHTML='<section class="sunHUD mixHUD"><header>'+sunSeal+
    '<span><small>Solis Çiftliği · '+mixMinutes+' dk</small><b>Limonata</b></span><em>Şişe<strong></strong></em></header>'+fieldKeys()+
    '<footer class="mixKeys"><div class="blend">'+btn('farm:taste:0','<kbd>1</kbd>Klasik')+btn('farm:taste:1','<kbd>2</kbd>Fesleğen')+
    '</div><section class="dose"><small></small><div><i></i><em></em><u></u></div></section>'+
    '<button class="picking" data-key="KeyE"><i></i><kbd>E</kbd><b></b></button></footer>'+
    '<article hidden><p></p>'+btn('farm:route','<kbd>M</kbd>'+icon('pin')+'Kulübe','','Kulüp sahasındaki yedek kulübesine rota çiz')+btn('farm:finish','<kbd>E</kbd> Tamam')+'</article></section>'
  const el=overlay.querySelector('.sunHUD')
  action=el.querySelector('.picking')
  hand=action.querySelector('kbd')
  tip=action.querySelector('b')
  bar=action.querySelector('i')
  label=el.querySelector('header b');num=el.querySelector('strong')
  flavours=el.querySelector('.blend')
  if(!count(s.c,'herb')){
   flavours.lastChild.innerHTML=icon('home')+' Fesleğen yok'
   flavours.lastChild.disabled=true
   flavours.lastChild.title='Evde pencerenin önünde fesleğen yetiştir.'
  }
  gauge=el.querySelector('.dose')
  level=gauge.querySelector('i');cursor=gauge.querySelector('u');reading=gauge.querySelector('small')
  keys=el.querySelector('footer');done=el.querySelector('article')
  old=''
 }
 s.render=()=>{
  const {stage,filled,fill,dose}=s
  const k=[stage,filled.length,s.squeeze,s.herb,s.down,onLine(dose),dose>=lowMark,fill>0].join(':')
  const filling=stage==='fill',pressing=stage==='press'
  if(k!==old){
   old=k
   num.textContent=filled.length+' / 3'
   label.textContent=s.herb?'Fesleğenli':'Limonata'
   flavours.hidden=!pressing||s.squeeze>0
   for(const [j,button] of [...flavours.children].entries())button.setAttribute('aria-pressed',j===+s.herb)
   gauge.hidden=!filling
   gauge.classList.toggle('rightAmount',filling&&onLine(dose))
   keys.hidden=stage==='packed';done.hidden=!keys.hidden
   hand.hidden=!filling&&!pressing
   tip.textContent=pressing?(s.squeeze?'İkinci yarı':'Limonu sık')+' · Basılı tut':stage==='lift'?'Pres kalkıyor':stage==='mix'?'Sürahiye aktarılıyor':
     stage==='cap'?'Kapak kapanıyor':dose>highMark?'Şişe doldu':dose>=lowMark?s.down?'Şimdi bırak':'Son damlalar':fill>0&&!s.down?'Biraz daha ekle':'Doldur · Basılı tut'
   if(keys.hidden)done.querySelector('p').textContent=crateName(s.c.farm.case)+' · '+filled.filter(onLine).length+' / 3 tam ölçü. Takım kulübede bekliyor.'
  }
  if(filling){
   level.style.transform='scaleX('+fill+')'
   cursor.style.transform='translateX('+100*dose+'%)'
   const value=(s.down?'Bırakınca ':'')+Math.round(300*dose)+' ml · Hedef 228–270'
   if(reading.textContent!==value)reading.textContent=value
  }
  bar.style.transform='scaleX('+(pressing?s.lever:filling?s.turn:0)+')'
 }
}
