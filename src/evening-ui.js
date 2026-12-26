import {btn,icon} from './ui.js'
import {time,contacts} from './data.js'
import {crafts,glass,bagSize} from './blue-hour.js'
import {glazes,motifs,lampById,cleanName,lampLocation} from './throwing.js'
import {guestIssue,untilEvening,eveningIssue,eveningDuration} from './evening.js'

const action=(key,text,style='',tip='')=>btn('blue:'+key,text,style,tip)
const key=x=>'<kbd>'+x+'</kbd>'
const leave=()=>btn('close',icon('close'),'','Kapat')

export function lampPrint(p){
 const ink=glazes[p.glaze]
 const height=p.r.length-1
 const profile=p.r.map((r,i)=>[r*.32,137-i/height*97])
 const edge=profile.map(([r,y])=>(80+r)+','+y).join(' ')+' '+profile.reverse().map(([r,y])=>(80-r)+','+y).join(' ')
 const droplets=p.beads.map((id,i)=>{
  const h=[.49,.24,.75][i]
  const w=p.r[Math.round(h*height)]*.32
  const size=i?.48:1
  return [-1,0,1].map(side=>'<g transform="translate('+(80+side*w*.637)+' '+(137-h*97)+') scale('+size+')">'+
   '<path stroke="#c8945b" stroke-width="1.6" fill="'+glass[id].hex+'" d="'+['M0-15Q-16 1 0 15Q16 1 0-15','M0-15 -9 0 0 15 9 0Z','M-9 0a9 12 0 1 0 18 0 9 12 0 1 0-18 0'][p.motif]+'"/></g>').join('')
 }).join('')
 const r=profile[0][0]
 return '<svg class="printLamp" viewBox="0 0 160 160"><circle cx="80" cy="80" r="77" stroke="#f1cf8a59" fill="#072326"/>'+
  '<path d="M'+(80-r)+' 42C'+(80-r)+' 3 '+(80+r)+' 3 '+(80+r)+' 42" stroke="#e3bc7f" stroke-width="2" fill="none"/>'+
  '<polygon points="'+edge+'" fill="'+ink.hex+'" stroke="#f6deb2" stroke-width="1.3"/>'+
  '<path d="M'+(81-r)+' 45h'+(2*r-2)+' M52 131h56" fill="none" stroke="'+ink.detail+'" stroke-width="3"/>'+droplets+'</svg>'
}

export function invitation(c,plan){
 const m=crafts(c),p=lampById(c,plan.id)
 const close=leave()
 const heading='<header><div><small>KIYI AKŞAMLARI　/　18.30 – 23.45</small><h2>Mavi Saat</h2></div>'+close+'</header>'
 if(!p){
  const kiln=!!m.studio||bagSize(c)
  const where=kiln?'kiln':'kayak'
  const what=m.studio?'Fırındaki fenerini al.':kiln?'Camların hazır. Garın yanında seni bekliyorum.':'Şamandıranın altındaki sepette sana bir avuç deniz camı bıraktık.'
  return '<div class="inviteCard emptyLamp">'+heading+'<p>'+what+' Akşam olunca fenerini bu sıraya asarız.</p>'+
   '<footer><span>Nermin Usta</span>'+btn('target:'+where,kiln?'Atölyeyi bul':'Kanoyu bul','setOut')+'</footer></div>'
 }
 const {i}=plan,wait=untilEvening(c)
 const issue=eveningIssue(c,p.id,i)
 const where=lampLocation(m,p.id)
 const buttons=[-1,0,1,2,3,4,5].map(j=>{
  const no=guestIssue(c,j)
  const name=j===-1?'Tek başıma':contacts[j][0]
  return '<button class="'+(i===j?'selected':'')+'" data-act="blue:invite:'+j+'"'+
   (no?' disabled title="'+no+'"':'')+'>'+name+(j<0?'':'<b>'+c.bonds[j]+'</b>')+'</button>'
 }).join('')
 return '<div class="inviteCard">'+heading+'<section><div><div class="pickLamp">'+
  (m.lamps.length>1?action('lamp:-1',icon('back'),'','Önceki fener'):'')+lampPrint(p)+
  (m.lamps.length>1?action('lamp:1',icon('next'),'','Sonraki fener'):'')+'</div>'+
  '<b>'+cleanName(p.name)+'</b><p>'+where+' · '+motifs[p.motif]+'</p>'+
  (m.hung.includes(p.id)?action('returnLamp','Askıdan al','takeBack'):'')+'</div>'+
  '<div><small>BU AKŞAM KİM GELSİN?</small><div class="pickFriend">'+buttons+'</div>'+
  '<p>Davet için 15 yakınlık gerekiyor. Günde bir buluşma.</p></div></section>'+
  '<footer><p>'+(issue||(wait?'18.30’a kadar bekle · ':'')+'Bitiş '+time(c.date+eveningDuration(c))+' · Ücretsiz')+'</p>'+
  (issue?'':action('gather',key('E')+(wait?'Bekle ve yak':'Feneri yak'),'setOut'))+'</footer></div>'
}

function panel(s,c){
 const {meeting:m,stage}=s
 const person=contacts[m.i]?.[0]
 const plaque='<div class="potTop"><aside class="potLabel"><small>MAVİ SAAT　/　'+time(m.note?.at||c.date)+'</small><b>'+
  cleanName(m.piece.name)+'</b></aside><nav>'+leave()+'</nav></div>'
 if(stage==='wick'||stage==='lift'){
  return plaque+'<div class="blueWake"><div class="swingBar"><i></i></div>'+
   (stage==='wick'?'<button class="liftCatch" data-key="KeyE">'+key('E')+'Basılı tut · Fitili yak</button>':'<div class="oarHint">Feneri asıyorsun</div>')+'</div>'
 }
 if(stage==='chat'||stage==='reply'){
  const text=stage==='reply'?s.offer.answer:s.lines.text
  const greeting=s.lines.options?.map((entry,i)=>{
   if(crafts(c).friends[m.i].finished.includes(entry.id))return ''
   return action('reply:'+i,key(i+1)+entry.line)
  }).join('')||''
  const agree='<strong>'+(s.offer?.job||'')+'</strong>'+action('agree',key('E')+'Söz veriyorum','sayYes')+action('revise','Geri')
  return plaque+'<div class="lampChat"><small>'+person+'</small><p>'+text+'</p>'+
    (stage==='reply'?agree:greeting)+action('continue','Biraz manzarayı izleyelim.','later')+'</div>'
 }
 const status=m.note.choice!==-1?'<div class="oarHint">'+s.offer.title+' · Sözün Kıyı Defteri’nde.</div>':''
 return plaque+'<div class="blueWake">'+status+'<div class="lampSwitch">'+
  action('angle',key('V')+'Açı')+action('closeup','Yakınlaş')+action('snap',icon('photo')+key('Boşluk'),'','Fotoğraf çek')+
  action('finish',key('E')+'Bitir')+'</div></div>'
}
export function vigilUI(s,c){
 let root,progress
 s.mount=el=>{
  el.className='pastime framing'
  el.innerHTML='<div class="potView vigil" data-glass></div>'
  root=el.firstChild
  s.dirty=true
 }
 s.render=()=>{
  if(s.dirty){
   root.innerHTML=panel(s,c)
   progress=root.querySelector('.swingBar i')
   s.dirty=false
  }
  if(progress)progress.style.width=Math.ceil(100*s.charge)+'%'
 }
}
