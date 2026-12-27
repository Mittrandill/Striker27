import {clubs,roles,clamp} from './data.js'
import {clubEmblem} from './club-emblems.js'
import {makePlayer} from './career.js'
import {cutGroups,playerStyle,previousStyle,shuffleStyle} from './player-style.js'
import {DressingRoom} from './dressing-room.js'
import {form,feature,pages,groups} from './creator-view.js'

const lights={studio:'Stüdyo',day:'Gündüz',sunset:'Gün batımı'}
const modes=['head','kit','full']
const clean=name=>name.normalize('NFC').replace(/[^\p{L}\p{M} '’\-]/gu,'').trim().replace(/ +/g,' ')
function crest(canvas,i){
 const g=canvas.getContext('2d'),w=canvas.width
 g.clearRect(0,0,w,w)
 clubEmblem(g,clubs[i],w/2,w/2,w*.97)
}

// Keep the live career (including its position, club and progression) untouched
// until the player explicitly commits a valid draft.
export function openCreator(pane,{existing,submit,cancel,toast}){
 const draft=existing?{...existing,appearance:previousStyle(existing)}:makePlayer(undefined,0,0,10,1,0,playerStyle())
 const initial=draft.appearance,past=[],future=[]
 const sub={face:'shape',eyes:'eyes'},tabs=Object.keys(pages)
 let tab='profile',category='all',room,drag,adjusting,jerseyKey,revealing=false,closed=false,ready=false
 pane.innerHTML=form(!!existing)
 const $=q=>pane.querySelector(q),all=q=>pane.querySelectorAll(q)
 const root=$('#make'),panel=$('#featurePanel'),section=$('.proSection'),stage=$('.mirror')
 const name=$('#name'),num=$('#num'),canvas=$('#livePro'),start=$('[type="submit"]')
 const cmd=k=>$('[data-cmd="'+k+'"]')
 const announce=message=>$('.proAnnounce').textContent=message
 const pressed=(el,on)=>el.setAttribute('aria-pressed',on)
 name.value=draft.name
 num.value=draft.num
 root.noValidate=true
 cmd('light').title='Işık değiştir · Stüdyo'
 cmd('light').setAttribute('aria-label',cmd('light').title)
 for(const el of all('[data-club]'))crest(el.querySelector('canvas'),+el.dataset.club)
 if(existing){
  const card=$('.proContract')
  crest(card.querySelector('canvas'),draft.club)
  card.querySelector('b').textContent=clubs[draft.club][0]
  card.querySelector('small').textContent=roles[draft.role][0]+'  ·  '+draft.age+' yaş'
 }
 function identity(){
  draft.name=clean(name.value)
  draft.num=existing?existing.num:clamp(Math.round(+num.value||1),1,99)
  $('.proNumber').textContent=draft.num
  const title=$('.proTag strong')
  title.textContent=draft.name
  title.style.setProperty('--letters',Math.max(12,draft.name.length))
  $('.proTag small').textContent=[clubs[draft.club][0],roles[draft.role][0],'#'+draft.num].join('  ·  ')
  crest($('.proTag canvas'),draft.club)
  if(!existing){
   for(const el of all('[data-role]'))pressed(el,+el.dataset.role===draft.role)
   for(const el of all('[data-club]'))pressed(el,+el.dataset.club===draft.club)
   $('#bio').textContent=roles[draft.role][3]
  }
  const print=[draft.name.split(' ').at(-1),draft.num,draft.club].join('|')
  if(jerseyKey!==print)room?.change(draft.appearance,draft)
  jerseyKey=print
 }
 function history(){
  cmd('undo').disabled=!past.length
  cmd('redo').disabled=!future.length
  cmd('reset').disabled=Object.keys(initial).every(k=>initial[k]===draft.appearance[k])
 }
 function showRange(input){
  const value=+input.value,min=+input.min,cell=input.parentElement
  input.style.setProperty('--fill',(value-min)*100/(input.max-min)+'%')
  cell.querySelector('output').value=value
  cell.querySelector('button').disabled=value===0
 }
 function render(fresh=false){
  const focus=document.activeElement,scroll=panel.scrollTop
  // Rebuild only when the contents change. Preserve keyboard position
  // across selected tiles, the linked-colour toggle and undo/redo.
  const id=section.contains(focus)?focus.id:''
  const mark=section.contains(focus)&&focus.dataset
  section.innerHTML=feature(draft.appearance,tab,sub[tab]||tab,category)
  for(const el of all('[data-tune]'))showRange(el)
  let next=id&&$('#'+id)
  if(!next&&mark){
   if(mark.pro)next=$('[data-pro="'+mark.pro+'"][data-value="'+mark.value+'"]')
   if(mark.group)next=$('[data-group="'+mark.group+'"]')
   if(mark.cmd)next=cmd(mark.cmd)
   if(mark.category)next=$('[data-category="'+mark.category+'"]')
  }
  if(next)next.focus({preventScroll:true})
  panel.scrollTop=fresh?0:scroll
 }
 // An inspection aid only. Never write the temporary shave to history or the save.
 function preview(){
  const v=sub[tab]||tab,hair=v==='ears'||v==='brows',s=draft.appearance
  const useful=hair?s.cut!=='none':(v==='mouth'||v==='jaw')&&s.beard!=='clean'
  if(!useful)revealing=false
  $('.proReveal').hidden=!useful
  const title=(hair?'Saçı ':'Sakalı ')+(revealing?'göster':'gizle')
  const btn=cmd('reveal')
  btn.title=title
  btn.setAttribute('aria-label',title)
  btn.querySelector('span').textContent=title
  pressed(btn,revealing)
  room?.change(revealing?{...s,...(hair?{cut:'none'}:{beard:'clean'})}:s)
 }
 function apply(style,refresh=true){
  if(draft.appearance.cut!==style.cut&&cutGroups[category]&&!cutGroups[category].includes(style.cut))category='all'
  draft.appearance=style
  preview()
  history()
  if(refresh)render()
 }
 function change(patch,slider){
  const before=draft.appearance
  if(Object.keys(patch).every(k=>before[k]===patch[k]))return
  if(!slider||slider!==adjusting){
   past.push(before)
   if(past.length>90)past.shift()
   future.length=0
  }
  adjusting=slider
  apply({...before,...patch},!slider)
 }
 function restore(undo){
  const from=undo?past:future,to=undo?future:past
  if(!from.length)return
  adjusting=null
  to.push(draft.appearance)
  apply(from.pop())
  announce(undo?'Son değişiklik geri alındı':'Son değişiklik yinelendi')
 }
 function view(mode,angle){
  room?.view(mode,angle)
  stage.dataset.mode=mode
  for(const k of modes)pressed(cmd(k),k===(modes.includes(mode)?mode:'head'))
 }
 function focusFeature(){
  revealing=false
  preview()
  const v=sub[tab]||tab
  view(v==='profile'?'kit':v==='mouth'||v==='eyes'?v:'head',
   v==='ears'?1.23:v==='nose'?.62:v==='profile'?.14:v==='hair'?.36:v==='jaw'?.41:v==='beard'?.33:0)
 }
 function selectTab(id,focus=false){
  tab=id
  for(const el of all('[role="tab"]')){
   const on=el.dataset.tab===id
   el.setAttribute('aria-selected',on)
   el.tabIndex=on?0:-1
   if(on){
    if(focus)el.focus({preventScroll:true})
    el.scrollIntoView({inline:'nearest',block:'nearest'})
   }
  }
  panel.setAttribute('aria-labelledby','tab-'+id)
  $('.proHeading h3').textContent=pages[id][1]
  $('.proHeading span').textContent='0'+(1+tabs.indexOf(tab))+' / 0'+tabs.length
  $('.proProfile').hidden=id!=='profile'
  section.hidden=id==='profile'
  render(true)
  focusFeature()
 }
 function zoom(factor){
  if(room)room.zoom=clamp(room.zoom*factor,.68,1.48)
 }
 function turn(x,y=0){
  if(!room)return
  room.angle+=x
  room.tilt=clamp(room.tilt+y,-.31,.37)
 }
 function light(){
  const keys=Object.keys(lights),id=keys[(keys.indexOf(stage.dataset.light)+1)%keys.length]
  stage.dataset.light=id
  room?.light(id)
  cmd('light').querySelector('span').textContent=lights[id]
  const title='Işık değiştir · '+lights[id]
  cmd('light').setAttribute('aria-label',title)
  cmd('light').title=title
  announce(lights[id])
 }
 root.onclick=e=>{
  const el=e.target.closest('button')
  if(!el||el.disabled||closed)return
  const d=el.dataset,k=d.cmd,s=draft.appearance
  if(d.tab)return selectTab(d.tab,true)
  if(d.category){
   category=d.category
   render()
   return
  }
  if(d.group){
   sub[tab]=d.group
   render(true)
   return focusFeature()
  }
  if(d.role||d.club){
   if(!existing){
    if(d.role)draft.role=+d.role
    if(d.club)draft.club=+d.club
    identity()
   }
   return
  }
  if(d.pro)return change({[d.pro]:['cut','beard'].includes(d.pro)?d.value:+d.value})
  if(modes.includes(k))return view(k,0)
  if(k?.startsWith('zero:')){
   const key=k.slice(5)
   change({[key]:0})
   $('#tweak-'+key).focus({preventScroll:true})
   return
  }
  switch(k){
   case 'cancel':return cancel()
   case 'undo':case 'redo':return restore(k==='undo')
   case 'reset':change(initial);return announce('Başlangıç görünümüne dönüldü')
   case 'random':change(shuffleStyle());return announce('Yeni görünüm oluşturuldu')
   case 'flip':return change({flip:!s.flip})
   case 'reveal':revealing=!revealing;return preview()
   case 'light':return light()
   case 'left':case 'right':return turn((k==='left'?-1:1)*Math.PI/4)
   case 'plus':case 'minus':return zoom(k==='plus'?.84:1/.84)
  }
 }
 root.oninput=e=>{
  const el=e.target,key=el.dataset.tune
  if(key){
   change({[key]:+el.value},key)
   showRange(el)
  }else if(el===name||el===num){
   el.setCustomValidity('')
   identity()
  }
 }
 root.onchange=e=>{
  adjusting=null
  if(e.target.id==='matchHair'){
   const s=draft.appearance
   change({linked:e.target.checked,beardColor:s.linked?s.color:s.beardColor})
  }
 }
 function invalid(field,message){
  if(tab!=='profile')selectTab('profile')
  field.setCustomValidity(message)
  field.focus()
  field.reportValidity()
 }
 root.onsubmit=e=>{
  e.preventDefault()
  if(!ready||closed||start.disabled)return
  identity()
  if((draft.name.match(/\p{L}/gu)||[]).length<2)return invalid(name,'En az iki harfli bir ad gir.')
  if(!existing&&(+num.value!==draft.num||!num.validity.valid))return invalid(num,'1 ile 99 arasında bir tam sayı seç.')
  start.disabled=true
  if(submit(draft)===false)start.disabled=false
 }
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 }
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  turn((e.clientX-drag.x)*5.9/Math.max(320,canvas.clientWidth),(e.clientY-drag.y)*.004)
  drag.x=e.clientX;drag.y=e.clientY
 }
 canvas.onlostpointercapture=()=>{drag=null}
 canvas.onwheel=e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  zoom(Math.exp(clamp(e.deltaY,-150,150)*.0014))
 }
 canvas.ondblclick=()=>focusFeature()
 function key(e){
  if(closed||e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();return cancel()}
  const el=e.target
  if(el===name||el===num)return
  if((e.metaKey||e.ctrlKey)&&['KeyZ','KeyY'].includes(e.code)){
   e.preventDefault()
   return restore(e.code==='KeyZ'&&!e.shiftKey)
  }
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(el.matches?.('[role="tab"]')){
   const i=tabs.indexOf(tab),n=tabs.length
   const target={ArrowLeft:(i+n-1)%n,ArrowUp:(i+n-1)%n,ArrowRight:(i+1)%n,ArrowDown:(i+1)%n,Home:0,End:n-1}[e.key]
   if(target!=null){e.preventDefault();return selectTab(tabs[target],true)}
  }
  if(el===canvas){
   const keys={ArrowLeft:'left',ArrowRight:'right','+':'plus','=':'plus','-':'minus'}
   if(keys[e.key]){e.preventDefault();cmd(keys[e.key]).click()}
   if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();turn(0,e.key==='ArrowUp'?.06:-.06)}
  }
 }
 function unavailable(error){
  if(closed)return
  console.warn('Oyuncu önizlemesi kullanılamıyor',error)
  room?.dispose()
  room=null
  $('.loadPro').hidden=false
  $('.loadPro').textContent='3B önizleme açılamadı. Grafik hızlandırmayı kontrol et.'
  for(const el of all('.mirror button'))el.disabled=true
 }
 async function init(){
  try{
   room=new DressingRoom(canvas)
   await room.start(draft)
   if(closed)return
   $('.loadPro').hidden=true
  }catch(error){unavailable(error)}
  if(!closed){ready=true;start.disabled=false}
 }
 identity()
 selectTab('profile')
 history()
 init()
 return {key,
  draw(dt){
   if(ready&&room){
    try{room.draw(dt)}catch(error){unavailable(error)}
   }
  },
  dispose(){
   closed=true
   room?.dispose()
   room=null
  }
 }
}
