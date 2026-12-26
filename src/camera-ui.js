import {btn,icon} from './ui.js'
import {time} from './data.js'
import {getRoll,films,rollLimit,caughtOnFilm,photoData} from './postcards.js'

const button=(id,label,style='',title='')=>btn('coast:'+id,label,style,title)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const caption=p=>esc(p.name)
export function printed(p){
 return photoData(p.src)?'<img class="shorePicture" alt="Kıyı fotoğrafı" src="'+p.src+'"/>':''
}
export function shotInfo(p){
 return (Math.floor(p.date/1440)+1)+'. gün　·　'+time(p.date)+'　·　'+films[p.film][0]
}
export function cameraHUD(c,s){
 const n=getRoll(c).photos.length
 if(s.shot){
  const added=s.shot.subject&&!caughtOnFilm(c).has(s.shot.subject)
  return '<div class="photoReview"><figure>'+printed(s.shot)+
   '<figcaption><b>'+caption(s.shot)+'</b><span>'+shotInfo(s.shot)+'</span></figcaption></figure>'+
   '<div>'+(added?'<span>Defne’nin serisi için yeni bir kare</span>':'')+
   button('saveShot','Albüme koy','acceptPrint')+button('retake','Tekrar çek')+btn('close','Vazgeç')+'</div></div>'
 }
 return '<div class="lens" data-glass><div class="sight lined" aria-hidden="true"><i></i></div>'+
  '<div class="cameraTop">'+btn('close',icon('close'),'','Kapat')+
   '<div><small>KIYI　/　27</small><b id="focal"></b></div>'+
   button('photos',icon('book')+n+' / '+rollLimit,'','Fotoğraflarım')+'</div>'+
  '<div class="focusPill"><span id="looking"></span>'+button('aim','Odakla','','Yakındaki bir konuya çevir')+'</div>'+
  '<div class="lensSettings">'+button('film','','','Film değiştir')+
   button('low','','','Bakış yüksekliği')+
   button('grid','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3h18v18H3ZM9 3v18M15 3v18M3 9h18M3 15h18"/></svg>','','Kılavuz çizgileri')+'</div>'+
  '<div class="shutter">'+button('lens:1','+','','Yaklaş')+button('snap','<i></i>','','Fotoğraf çek · Boşluk')+button('lens:-1','−','','Uzaklaş')+'</div>'+
  '<span class="lensKeys">Sürükle veya yön tuşlarını kullan　 ·　 Boşluk ile çek</span></div>'
}
export function refreshCamera(el,s){
 if(s.shot)return
 const signature=[s.zoom,s.name,s.film,s.low,s.grid,s.near.length,s.selected].join(':')
 if(signature===s.display&&s.element===el.firstChild)return
 s.display=signature;s.element=el.firstChild
 const set=(selector,text)=>{
  const q=el.querySelector(selector)
  if(q.textContent!==text)q.textContent=text
 }
 set('#focal',s.zoom.toFixed(1).replace('.',',')+'×')
 set('#looking',s.name)
 set('[data-act="coast:film"]',films[s.film][0])
 set('[data-act="coast:low"]',s.low?'Ayağa kalk':'Çömel')
 const aim=el.querySelector('[data-act="coast:aim"]')
 aim.hidden=!s.near.length
 const line=s.near.length>1&&s.selected?'Sonraki':'Odakla'
 if(aim.textContent!==line)aim.textContent=line
 el.querySelector('.focusPill').classList.toggle('found',!!s.subject)
 el.querySelector('.sight').classList.toggle('lined',s.grid)
 el.querySelector('[data-act="coast:grid"]').setAttribute('aria-pressed',s.grid)
}
