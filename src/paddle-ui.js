import {btn,icon} from './ui.js'
import {time} from './data.js'
import {pinnedOrder,materials,samples,completeCollection} from './commissions.js'
import {pots,slip,distance,lanternRock,piers} from './kayak.js'
import {glass,crafts,remaining,kayakIssue,availablePot,paddleTime} from './blue-hour.js'

const key=s=>'<kbd>'+s+'</kbd>'
const button=(a,b,style='',title='')=>btn('blue:'+a,b,style,title)
const pebble=i=>'<i style="--gem:'+glass[i].hex+'"></i>'
export function glassBag(c){
 return glass.map(({name},i)=>'<span title="'+name+'">'+pebble(i)+'<b>'+crafts(c).glass[i]+'</b></span>').join('')
}

// A hand-printed plan of the actual reach, seen looking out from the beach.
function chart(c){
 const at=(p,items)=>'<g transform="translate('+(-p.x*4)+' '+(p.z*4)+')">'+items+'</g>'
 const line=[slip,...pots,slip].map(p=>-p.x*4+','+p.z*4).join(' ')
 return '<svg role="img" aria-label="Kano parkurunun krokisi" viewBox="53 90 323 378" class="blueChart">'+
  '<defs><pattern id="seaInk" patternUnits="userSpaceOnUse" width="37" height="29">'+
  '<path d="M3 10q7 5 14 0t14 0" fill="none" stroke="#ebdfb2" opacity=".28"/></pattern></defs>'+
  '<path fill="#31777c" d="M53 90h323v378H53z"/><path fill="#5b9892" d="M53 434q76 28 151 9q89-20 172 0v25H53zM53 90h323v81q-48-18-96 2T53 162Z"/>'+
  '<path fill="url(#seaInk)" d="M53 90h323v378H53z"/>'+
  '<path fill="#dbbb83" d="M53 90h323v24H249q-57 9-79 14t-117-8zM53 463l105-4 113-19 105 16v12H53z"/>'+
  '<path d="M53 350 376 302" stroke-width="17" stroke="#265960"/><path d="M53 347 376 299M53 354 376 306" stroke="#f1d691" stroke-dasharray="6 3"/>'+
  piers.map(p=>at(p,'<rect x="-7" y="-14" width="14" height="28" fill="#153c45" transform="rotate(-8)"/>')).join('')+
  '<path d="M53 199H210V138" fill="none" stroke="#ffcc56" stroke-linecap="round" stroke-width="4" stroke-dasharray="1 11"/>'+
  '<polyline points="'+line+'" fill="none" stroke="#fbf1d4" stroke-dasharray="3 6" stroke-linecap="round" stroke-width="2"/>'+
  at(slip,'<path d="M-10-11 0 9 10-11 0-7Z" fill="#fff3ce"/><text x="0" y="-29">PLAJ</text>')+
  at(lanternRock,'<path d="m-24 13 13-10L-4 6 4-1l16 8 4 11-35 3Z" fill="#295560"/><path d="M-8 11 -4-24H5L8 11Z" fill="#fff1cc"/>'+
   '<path fill="#c35627" d="M-6 2h12v-7H-6zM-5-12H5v-6H-5zM-8-23h16L0-30Z"/><circle cy="-19" r="4" fill="#ffdd72"/><text y="38">FENER</text>')+
  '<text transform="translate(174 319) rotate(-8)" fill="#efdfb4">KÖPRÜ</text>'+
  pots.map((p,i)=>at(p,'<circle r="13.7" stroke="#153842" stroke-width="2.8" fill="'+(availablePot(c,i)?glass[p.glass].hex:'#658583')+
   '"/><text class="markNo" y="5">'+(i+1)+'</text>')).join('')+
  '<g transform="translate(94 256)" stroke="#dff6df" fill="none"><circle r="19"/><path d="M-24 0H24M0-24V24" opacity=".5"/>'+
  '<path d="M0 17 -4 0 0-12 4 0Z" fill="#f0cb8f"/><path d="M0 17 -4 0 4 0Z" fill="#133333"/></g><text x="94" y="292">K</text></svg>'
}
export function paddleMap(c){
 const issue=kayakIssue(c),n=remaining(c)
 const order=pinnedOrder(c)
 let note=completeCollection(c)&&!c.mavi.plain?'“Luna’yı boyadık. Önce gövdeye yakından bak, sonra bir kürek çek. Beş dükkânın ışığı da peşinde.”':'“Lodos dindi mi kayalıkların dibi cam dolar. Denizin kenarlarını yuvarladığı parçaları sepete ayırdım. Al da bir fener yap.”'
 if(order&&!samples(c,order).length){
  const {colors,extra,complete}=materials(c,order)
  const list=colors.map(i=>glass[i].name)
  if(extra)list.push(extra+' parça daha')
  if(!complete)note='“'+order.shop.name+' için lazımmış. '+list.join(' · ')+'. Elimde varsa seni o sepetlere yönlendiririm.”'
 }
 return '<article class="blueSlip"><div>'+chart(c)+'</div><section><small>CARLO MARINO’NUN KROKİSİ　 /　 07</small>'+
  '<h2>Kürek başına</h2><p>'+note+'</p>'+
  '<div class="gemLegend">'+glass.map(({name},i)=>'<span>'+pebble(i)+name+'</span>').join('')+'</div>'+
  '<ul><li>'+key('W')+' Kürek çek. '+key('A')+' '+key('D')+' Yön ver. '+key('S')+' Geri.</li>'+
  '<li>'+key('E')+' Yaklaşınca sepeti çek. '+key('C')+' Hedef seç.</li>'+
  '<li>'+key('Q')+' Rota yardımını aç veya kapat.</li></ul>'+
  '<p class="sailNote">'+(issue||((n?n+' sepet hazır.':'Serbest tur · Rota yardımı kapalı.')+' Ücretsiz tur · Dönüş '+time(c.date+paddleTime)))+'</p>'+
  '<footer>'+btn('close','Vazgeç')+(issue?'':button('launch','Açıl　·　30 dk','setOut'))+'</footer></section></article>'
}
const arrow='<svg viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="23" fill="none" stroke="#f4ebcd5c" stroke-width="3" stroke-dasharray="1 5"/><path fill="currentColor" d="M26 7 38 39 26 33 14 39Z"/></svg>'
const hold=(k,txt,label)=>'<button aria-label="'+label+'" data-key="Key'+k+'">'+txt+'</button>'
export function paddleControls(s,c){
 let root,needle,label,detail,lift,hint,bag,assist,eye,marks,progress
 s.mount=el=>{
  el.className='pastime framing'
  el.innerHTML='<div class="paddling" data-glass><div class="blueNav"><div class="courseCard">'+
   button('next',arrow+'<span><b></b><small></small></span>'+key('C'),'courseNeedle','Sonraki hedef')+
   '<div class="courseMarks">'+[...pots,slip].map((p,i)=>button('mark:'+i,i===pots.length?icon('anchor'):i+1,'',p.name)).join('')+'</div></div>'+
   '<div class="blueTools">'+button('assist',key('Q')+'<span>Rota</span>','courseAssist','Rota yardımı')+
   button('eye',key('V')+icon('camera'),'','Kamera açısı')+button('snap',key('Boşluk')+icon('photo'),'','Fotoğraf çek')+
   btn('close',icon('close'),'','Plaja dön')+'</div></div>'+
   '<div class="blueWake"><div class="cameo"></div><div class="oarHint"></div>'+
   button('lift','','liftCatch')+'<div class="swingBar"><i></i></div></div>'+
   '<div class="paddleKeys"><span>'+hold('A','‹','Sola dön')+hold('D','›','Sağa dön')+
   '</span><span>'+hold('S','↓','Geri çek')+hold('W','↑','Kürek çek')+'</span></div></div>'
  root=el.firstChild
  const find=k=>root.querySelector(k)
  needle=find('.courseNeedle svg');label=find('.courseNeedle b');detail=find('.courseNeedle small')
  lift=find('.liftCatch');bag=find('.cameo');hint=find('.oarHint')
  assist=find('.courseAssist');eye=find('[data-act="blue:eye"]')
  marks=[...find('.courseMarks').children]
  progress=find('.swingBar')
  s.nextDraw=0;s.lastTarget=-1;s.lastCount=-1
 }
 s.render=()=>{
  if(s.nextDraw>s.k.elapsed&&!s.haul&&s.lastTarget===s.target&&!s.hint)return
  s.nextDraw=s.k.elapsed+.057
  if(s.lastTarget!==s.target){
   s.lastTarget=s.target
   marks.forEach((b,i)=>{
    const g=pots[i]
    b.classList.toggle('on',i===s.target)
    b.disabled=!!g&&!availablePot(c,i)
    b.style.setProperty('--gem',g?glass[g.glass].hex:'#ffe3ae')
   })
  }
  const goal=pots[s.target],ink=goal?glass[goal.glass]:null
  const {haul,k}=s
  root.classList.toggle('hauling',!!haul)
  needle.style.color=ink?.hex||'#ffe3ae'
  needle.style.transform='rotate('+s.screen.toFixed(3)+'rad)'
  const near=s.near>=0,ready=near||s.ashore
  label.textContent=(goal?s.target+1+'  ·  ':'')+s.mark.name
  detail.textContent=(s.guide!==s.mark?'Geçiş':'')+(s.guide!==s.mark?'  ·  ':ink?ink.name+'  ·  ':'')+
   Math.round(distance(k,s.guide))+' m'
  lift.hidden=!!haul||!ready
  assist.setAttribute('aria-pressed',s.assist)
  eye.setAttribute('aria-pressed',s.eye)
  progress.hidden=!haul
  if(haul)progress.firstChild.style.width=100*haul.time/3.95+'%'
  else if(ready&&lift.dataset.label!==String(s.near)){
   lift.dataset.label=String(s.near)
   lift.innerHTML=key('E')+(near?'Sepeti çek · '+(s.near+1):'Kıyıya yanaş')
  }
  if(s.lastCount!==s.trip.found.length){
   s.lastCount=s.trip.found.length
   bag.innerHTML=glassBag(c)
  }
  let text=''
  if(haul)text=haul.time>2.13?glass[haul.color].name+' · Deniz camı':haul.time>1?'Sepet sudan çıkıyor':'Yanaşıyorsun'
  else if(s.hint>0)text='Sepete biraz daha yaklaş'
  else if(s.show>0&&s.complete)text='Siparişin camları hazır · C ile devam et'
  else if(s.show>0)text=s.find.name+' kesende · '+(goal?'Sırada '+goal.name:'Plaja dön')
  else if(!ready){
   text=s.assist?'W basılı tut · A D yön ver · S fren':'W kürek · A D yön ver · S geri'
   if(k.elapsed>8)text=Math.round(k.metres)+' m　·　'+(k.speed*3.6).toFixed(1).replace('.',',')+' km/sa'
  }
  hint.hidden=!text
  if(text!==hint.textContent)hint.textContent=text
 }
}
