import {cash,contacts,food} from './data.js'
import {btn,icon} from './ui.js'
import {caption} from './camera-ui.js'
import {meetTypes} from './career.js'
import {fishName,fishLimit,bagName,prepNames} from './shore.js'

const action=(key,s)=>btn('coast:'+key,s,'seaChoice')
const back=label=>btn('close',icon('close')+label,'leaveSea')
const title=(k,label)=>'<div class="sceneLabel"><small>'+k+'</small><b>'+label+'</b></div>'
const gauge='<div class="shoreGauge"><i></i><b></b></div>'
const call='<button class="shoreKey" data-key="Space"><kbd>Boşluk</kbd> <span></span></button>'

function giftMenu(s){
 const contact=contacts[s.i][0]
 const header=title(s.club+' · İmzalı forma',contact)+back(s.settled?'Ayrıl':'Vazgeç')
 if(s.phase==='give')return header
 const body=s.settled?'<span>'+s.reply+'</span>'+action('snap','Fotoğraf çek · Boşluk')+action('finish','Tamam · E'):
  '<span>Sırt baskısı</span>'+s.labels.map((name,i)=>'<button class="seaChoice imprint" aria-pressed="'+(s.personal===(i===0))+
   '" data-act="coast:print:'+i+'">'+(i+1)+' · '+caption({name})+'</button>').join('')+
  action('give','E · Hediye et　'+cash(meetTypes[4][1]))
 return header+'<div class="shoreChoices" role="group" aria-label="Forma hediyesi">'+body+'</div>'
}
export function sceneHUD(type,s){
 if(type==='gift')return giftMenu(s)
 if(type==='brunch')return title(s.booth.z>0?'Mira · Teras':'Mira · Cam kenarı',s.duo?contacts[s.i][0]:s.id===7?'Kahve molası':food[s.id][0])+back('Kalk')+
  '<section id="atDinner" hidden><article class="seaDialogue"><b>'+(s.duo?contacts[s.i][0]:'')+'</b><p>'+s.line+'</p></article></section>'
 if(type==='tea')return title(s.home?'Evim · Çay saati':'Sahil · İki çay',contacts[s.i][0])+back('Ayrıl')+'<section id="atDinner"></section>'
 if(type==='dinner')return title('İki kişilik masa',contacts[s.i][0])+back('Kalk')+'<section id="atDinner"></section>'
 if(type==='plant')return title('Pencere önü',s.stage==='dry'?'Fesleğeni sula':'Yaprak topla')+back('Bırak')
 const cooking=type==='stove'
 return title(cooking?'Ev mutfağı':'Carlo Marino’nun oltası',cooking?s.recipe.name:'Rıhtım')+back('Bırak')+
 '<section class="shoreGuide"><div class="shoreCall"><b role="status"></b><small></small></div>'+
 gauge+call+'</section>'
}
export function decision(c,s){
 const {kind,cm,price}=s.fish
 return title(c.shore.best[kind]<cm?'Kişisel rekor':'Rıhtım',fishName[kind]+'　·　'+cm+' cm')+
  '<div class="shoreChoices">'+(c.shore.fish.length<fishLimit?action('land:keep','Buzluğa koy'):'<span>Buzluk dolu</span>')+
  action('land:sell','Sat · '+cash(price))+action('land:free','Suya bırak')+'</div>'
}

export function finishScene(c,s,msg){
 if(s.type==='stove'){
  const meal=c.shore.tin
  return title(prepNames[meal.grade],bagName(meal))+'<div class="shoreChoices">'+
   action('finish:take','Eline al')+action('finish:supper','Rıhtımda paylaş')+action('finish','Sefer tasında sakla')+'</div>'
 }
 return title('Rıhtım','Balık kaçtı')+'<div class="shoreChoices"><span>'+s.reason+'</span>'+
  action('finish:cast','Yeniden dene')+action('finish','Ayrıl')+'</div>'
}

export function tableChat(s){
 const {phase:p}=s
 if(p==='eat'&&s.firstBite)return '<article class="seaDialogue firstBite"><b>'+contacts[s.i][0]+'</b><p>'+s.firstBite+'</p></article>'
 if(p!=='talk'&&p!=='answer'&&p!=='photo')return ''
 const {line,choices}=s.lines
 if(p==='photo')return '<div class="shoreChoices">'+action('finish:memories','Albüme bak')+action('finish','Masadan kalk')+'</div>'
 return '<article class="seaDialogue"><b>'+contacts[s.i][0]+'</b><p>'+(p==='talk'?line:s.answer.reply)+'</p>'+
  (p==='talk'?choices.map(({answer},n)=>action('say:'+n,(s.type==='tea'?(n+1)+' · ':'')+answer)).join(''):action('share',s.type==='tea'?'Çaydan bir yudum al · E':'Afiyet olsun'))+'</article>'
}
function indicator(node,value){
 if(node.textContent!==value)node.textContent=value
}
function cue(overlay,text,detail,button,value,start,end,state){
 const zone=overlay.querySelector('.shoreGauge'),call=overlay.querySelector('.shoreCall')
 indicator(call.firstChild,text)
 indicator(call.lastChild,detail)
 indicator(overlay.querySelector('.shoreKey span'),button)
 call.dataset.phase=state
 zone.hidden=value==null
 if(value!=null){
  zone.firstChild.style.left=start*100+'%'
  zone.firstChild.style.width=(end-start)*100+'%'
  zone.lastChild.style.left=value*100+'%'
 }
}
export function guide(overlay,s){
 const p=s.phase
 if(s.type==='stove'){
  const mark=s.target,d=s.width,moving=p==='turn',on=Math.abs(s.heat-mark)<d
  const label=moving?['Fazla pişti','Az kaldı','Tam kıvamında'][s.scores.at(-1)]:s.recipe.steps[s.index]
  return cue(overlay,label,(s.index+1)+' / 3',moving?'Bekle':p==='heat'?'Yeşilde bırak':'Basılı tut',s.heat,mark-d,mark+d,on?'good':moving?'hot':'')
 }
 if(p==='charge'||p==='ready')return cue(overlay,'Sürüye doğru at',p==='ready'?'Yeşilde bırak':(3.2+9.6*s.power).toFixed(1)+' m',
  p==='charge'?'Bırak':'Basılı tut',s.power,s.target-.135,s.target+.135,Math.abs(s.target-s.power)<.135?'good':'')
 if(p==='reel'){
  const danger=s.tension>.75||s.loose>.4
  return cue(overlay,s.tension>.75?'Gerildi, biraz bırak':s.loose>.4?'Boşa çıktı, sar':'Misinayı sar',
   '%'+Math.floor(100*s.reel),s.tension>.75?'Bırak':'Basılı tut',s.tension,.1,.755,danger?'hot':'good')
 }
 if(p==='bite')return cue(overlay,'Şimdi çek!','Balık vurdu',s.held?'Bırakıp bas':'Basılı tut',null,0,0,'good')
 const spooked=s.spooked>s.time
 return cue(overlay,p==='throw'?'Misina açılıyor':p==='lift'?'Sudan kaldır':spooked?'Erken çektin':'Şamandırayı izle',
  s.onTarget?'Sürüde':(s.distance||0).toFixed(1)+' m','Bekle',null,0,0,'')
}
