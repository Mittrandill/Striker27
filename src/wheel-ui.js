import {btn,icon,restWarning} from './ui.js'
import {pinnedOrder,spec} from './commissions.js'
import {time} from './data.js'
import {glass,crafts,bagSize} from './blue-hour.js'
import {canSet,colorsNeeded,glazes,motifs,kilnLeft,workFee,workMinutes,firingTime,radius,benchIssue,cleanName} from './throwing.js'

const act=(id,label,style='',title='')=>btn('blue:'+id,label,style,title)
const option=(id,name,active)=>act(id,name,active?'chosen':'')
const key=t=>'<kbd>'+t+'</kbd>'
const submit=text=>act('next',key('E')+text,'blueGo')
const hold=(key,display,label)=>'<button data-key="Key'+key+'" aria-label="'+label+'"><kbd>'+key+'</kbd>'+display+'</button>'
const names={shape:'Kile biçim ver',inlay:'Camları yerleştir',sign:'İmzanı at',fire:'Fırın ısınıyor',wait:'Fırında',
 cool:'Fırın soğuyor',ready:'Fırından çıktı',packed:'Fenerin hazır',warning:'Antrenman'}
function checkList(order,piece){
 const tags=spec(order,piece).map(([label,ok])=>'<span class="'+(ok?'hit':'')+'">'+(ok?'✓ ':'○ ')+label+'</span>')
 return '<small>'+order.shop.name+'</small><div>'+tags.join('')+'</div>'
}
const tag=s=>'<small>TERRA STUDIO　/　'+(s.piece?'№ '+String(s.piece.id).padStart(2,'0'):'EL İŞİ')+'</small>'
const inventory=(w,c)=>{
 const have=crafts(c).glass,spend=colorsNeeded(w.beads)
 return glass.map(({name,hex},i)=>'<button '+(canSet(c,w.beads,i)?'':'disabled ')+'style="--gem:'+hex+'" data-act="blue:bead:'+i+'">'+
 '<i></i><span>'+name+'</span><b>×'+(have[i]-spend[i])+'</b>'+key(i+1)+'</button>').join('')
}
function content(s,c){
 const {wheel:w,stage:k}=s
 const legend='<aside class="potLabel">'+tag(s)+'<b>'+names[k]+'</b></aside>'
 const leave=btn('close',icon('close'),'','Çık')
 const view=act('wide',key('V')+icon('camera'),'','Kamerayı değiştir')
 const bar='<div class="potTop">'+legend+'<nav>'+(['shape','inlay'].includes(k)?view:'')+leave+'</nav></div>'
 const back=act('back',icon('back')+'Geri')
 let body='',actions='',extra=''
 if(k==='shape'){
  extra='<div class="wheelData"><b></b><small></small></div>'
  body='<p>İki elinle kile biçim ver. Ekranda sürükleyebilir veya tuşları kullanabilirsin.</p>'+
   '<div class="clayPad">'+hold('A','Sık','Daralt')+hold('D','Aç','Genişlet')+hold('W','Yukarı','Yukarı')+hold('S','Aşağı','Aşağı')+'</div>'
  actions=act('undo',key('Z')+'Geri al')+act('reset','Sıfırla')+submit('Süsle')
 }else if(k==='inlay'){
  body='<small>SIR　·　'+glazes[w.glaze].name+'</small><div class="glazes">'+
   glazes.map(({name,hex},i)=>act('glaze:'+i,'<i style="background:'+hex+'"></i>',w.glaze===i?'chosen':'',name)).join('')+'</div>'+
   '<small>MOTİF</small><div class="tileTabs">'+motifs.map((m,i)=>option('motif:'+i,m,i===w.motif)).join('')+'</div>'+
   '<small>DENİZ CAMI　·　'+w.beads.length+' / 3</small><div class="tileTray">'+inventory(w,c)+'</div>'
  actions=back+(bagSize(c)?act('undo','Son camı al')+submit('İmzala'):act('route','Kano rotası','blueGo'))
  if(!bagSize(c))body+='<p>Carlo Marino’nun sepetlerinden cam getir. Tasarımını saklarım.</p>'
 }else if(k==='sign'){
  const cost=workFee(c)
  body='<label>FENERİN ADI<input autocomplete="off" maxlength="23" value="'+cleanName(s.name)+'" id="potName" spellcheck="false"></label>'+
   '<p>'+glazes[w.glaze].name+' sır · '+motifs[w.motif]+' · '+w.beads.length+' deniz camı</p>'+
   '<p>Çarkta '+workMinutes+' dk · Fırında '+firingTime+' dk<br>Hazır olacağı saat '+time(c.date+workMinutes+firingTime)+'</p>'+
   '<p>'+(cost?'Malzeme ücreti €'+cost:'İlk fenerin atölyeden.')+'</p>'
  actions=back+submit('Fırına ver')
 }else if(k==='warning'){
  return '<section class="wheelConflict">'+restWarning(c,s.duration)
   .replace('data-act="trainingPlan"','data-act="blue:revise"').replace('Antrenman programını aç','Geri dön')
   .replace('data-act="restAnyway"','data-act="blue:proceed"')+'</section>'
 }else{
  body='<h3>'+cleanName(s.piece.name)+'</h3>'
  if(k==='wait'){
   const issue=benchIssue(c,'wait')
   body+='<p>'+Math.ceil(kilnLeft(c))+' dk kaldı · '+time(crafts(c).studio.ready)+'</p><p>'+
    (issue||'Burada bekleyebilir ya da hazır olduğunda uğrayabilirsin.')+'</p>'
   actions=btn('close','Sonra al')+(issue?'':submit('Bekle'))
  }else if(k==='ready'){
   body+='<p>Sır soğudu. Kulpunu ve mumunu takıp eve götürebilir veya sahilde yakabilirsin.</p>'
   actions=submit('Tamamla ve al')
  }else if(k==='packed'){
   body+='<p>İstersen evinin duvarına as. Sahile götürdüğünde evden alınır.</p>'
   actions=act('home','Eve as')+act('carry','Eline al')+submit('Çantaya koy')
  }else body+='<div class="clayTimer"><i></i></div>'
 }
 if(pinnedOrder(c)&&['shape','inlay','sign'].includes(k))extra+='<aside class="workBrief"></aside>'
 return bar+extra+'<section class="potPanel">'+body+'<output></output>'+(actions?'<footer>'+actions+'</footer>':'')+'</section>'
}

export function wheelControls(s,c){
 let root,notice,meter,diameter,height,action,list,last
 s.readName=()=>root?.querySelector('#potName')?.value
 s.mount=el=>{
  el.className='pastime framing'
  el.innerHTML='<div class="potView" data-glass></div>'
  root=el.firstChild
  s.rebuild=true
 }
 s.render=()=>{
  const {stage,wheel:w}=s
  if(s.rebuild){
   const selected=document.activeElement.dataset?.act
   root.dataset.phase=stage
   root.innerHTML=content(s,c)
   s.rebuild=false
   list=root.querySelector('.workBrief')
   last=-1
   notice=root.querySelector('output')
   action=root.querySelector('.blueGo')
   meter=root.querySelector('.clayTimer i')
   diameter=root.querySelector('.wheelData b')
   height=root.querySelector('.wheelData small')
   if(selected){
    const same=[...root.querySelectorAll('button')].find(el=>el.dataset.act===selected)
    same?.focus({preventScroll:true})
   }
  }
  if(list&&last!==w.version){
   const next=checkList(pinnedOrder(c),w)
   if(next!==list.previous){list.innerHTML=next;list.previous=next}
   last=w.version
  }
  if(notice)notice.textContent=s.hint||''
  if(stage==='shape'){
   action.disabled=!w.shaped
   const a='Ø '+(radius(w.r,w.y)*.2).toFixed(1).replace('.',',')+' cm'
   const b='Boy '+Math.round(w.height*100)+' cm　·　'+Math.round(w.rpm)+' dev/dk'
   if(diameter.textContent!==a)diameter.textContent=a
   if(height.textContent!==b)height.textContent=b
  }
  if(stage==='inlay'&&bagSize(c))action.disabled=!!s.dab||!w.beads.length
  if(meter)meter.style.width=Math.min(100,100*s.timer/(stage==='fire'?2.47:6.114))+'%'
 }
}
