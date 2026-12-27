// Generate a standalone preview from the two production renders of each
// character. No game code, network connection or save is used by the viewer.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {people,locals,league} from '../src/cast-list.js'
import {stories} from '../src/encounters.js'
import {clubs} from '../src/data.js'
import {backgrounds} from '../src/backgrounds.js'

const base='tests/captures/'
const bin=path=>readFileSync(path).toString('base64')
const atlas={},images=[]
for(const [part,list,columns] of [['town',locals,8],['league',league,11]]){
 const ids=angle=>JSON.parse(readFileSync(base+part+'-'+angle+'.json','utf8'))
 const front=ids('faces')
 assert.deepEqual(front,ids('profile'))
 assert.deepEqual(new Set(front),new Set(list.map(p=>p.id)))
 assert.equal(front.length,list.length)
 const rows=Math.ceil(front.length/columns)
 for(const angle of ['faces','profile']){
  const path=base+part+'-'+angle+'.png'
  const sheet=readFileSync(path)
  assert.equal(sheet.readUInt32BE(16),columns*192)
  assert.equal(sheet.readUInt32BE(20),rows*192)
  images.push('<img hidden alt="" id="'+part+'-'+angle+'" src="data:image/png;base64,'+sheet.toString('base64')+'">')
 }
 front.forEach((id,index)=>{
  const offset=index+columns*rows-front.length
  atlas[id]=[part,offset%columns,Math.floor(offset/columns)]
 })
}
const rows=people.map(p=>{
 const [memory,,,,link]=stories[p.id]
 const [town,history,goal]=backgrounds[p.id]
 return {...p,memory,link,town,history,goal,cell:atlas[p.id]}
})
const licenses=['Barlow','Inter'].map(name=>readFileSync('fonts/'+name+'-LICENSE','utf8')).join('\n')
const fonts=readFileSync('style.css','utf8').split(/\r?\n/).filter(line=>line.startsWith('@font-face'))
 .map(line=>line.replace(/url\(([^)]+)\)/,(_,file)=>'url(data:font/woff2;base64,'+bin(file)+')')).join('\n')
const data=JSON.stringify([rows,clubs.map(c=>c[0])]).replaceAll('<','\\u003c')
const html=`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Striker 27 • Karakterler</title>
<style>
/* ${licenses} */
${fonts}
:root{color-scheme:dark;--ink:#071420;--sheet:#0e2030;--pale:#a6bcce;--line:#2b3d4e;--lime:#c0fb36;font:500 15px/1.4 Inter,Arial,sans-serif;color:#f9fcff;background:var(--ink)}
*{box-sizing:border-box}
[hidden]{display:none!important}
body,h1,h2,h3,p,blockquote{margin:0}
body{overflow:hidden}
button,input,select{font:inherit;color:inherit;border:0;outline-offset:3px;background:none;padding:0}
button,select{cursor:pointer}
button:hover{color:var(--lime)}
:focus-visible{outline:2px solid var(--lime)}
button:active{opacity:.8}
::selection{background:var(--lime);color:var(--ink)}
main{display:grid;grid-template-columns:minmax(0,1fr) clamp(360px,31vw,496px);height:100vh;height:100dvh;max-width:2080px;margin:auto}
#catalog{min-width:0;display:flex;flex-direction:column}
header{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:16px;padding:22px 2vw 17px}
h1{font:italic 900 35px/.98 Barlow,sans-serif;letter-spacing:-.3px;display:flex;align-items:center;gap:17px}
h1 span{color:var(--lime);padding-right:18px;border-right:1px solid var(--line);white-space:nowrap}
.search{display:flex;align-items:center;gap:11px;padding:11px 15px;background:var(--sheet);border:1px solid var(--line);border-radius:7px;flex:auto;max-width:360px}
.search:focus-within{border-color:var(--lime)}
.search svg{color:var(--pale);width:19px;height:19px}
.search input{min-width:0;flex:auto;outline:none;font-size:14px}
.search input::placeholder{color:var(--pale)}
nav,#tools,footer,.step,.ref,.heading,.sides{display:flex;align-items:center}
nav{gap:23px;margin:0 2vw;border-bottom:1px solid var(--line)}
nav button{color:var(--pale);padding:12px 0;font-weight:680;border-bottom:3px solid transparent}
nav button[aria-pressed=true]{border-bottom-color:var(--lime);color:white}
nav button small{font-size:12px;font-weight:500;color:var(--pale);padding-left:4px;font-variant-numeric:tabular-nums}
#clubs{min-width:0;font-size:13px;padding:5px;border:1px solid var(--line);border-radius:4px;background:var(--sheet)}
#tools{justify-content:space-between;gap:8px;padding:14px 2vw;flex-wrap:wrap}
#count{color:var(--pale);font-size:13px}
.sides{background:#101f2f;border-radius:7px;padding:3px}
.sides button{padding:6px 13px;border-radius:5px;font-size:13px;font-weight:630}
.sides button[aria-pressed=true]{background:var(--lime);color:var(--ink)}
#scroll{overflow:auto;overscroll-behavior:contain;scrollbar-color:#456077 transparent;padding:2px 2vw 32px;scroll-padding:10px}
#grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(clamp(134px,10.6vw,183px),1fr));gap:16px 12px}
#grid button{position:relative;text-align:left;display:flex;flex-direction:column;background:var(--sheet);border-radius:7px;overflow:hidden;min-width:0;transition:box-shadow .13s}
#grid button[aria-pressed=true]{box-shadow:0 0 0 2px var(--lime);background:#1b302d;color:var(--lime)}
#grid button[aria-pressed=true]::after{content:'✓';font-size:14px;color:var(--ink);background:var(--lime);position:absolute;right:7px;top:7px;line-height:22px;width:22px;text-align:center;border-radius:50%;font-weight:900}
#grid canvas{display:block;width:100%;height:auto;background:#35485b}
#grid b{font-size:14px;font-weight:690;padding:9px 9px 2px}
#grid small{color:var(--pale);font-size:12px;padding:0 9px 10px}
#grid small,#grid b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%}
#empty{color:var(--pale);text-align:center;padding:52px 10px}
#reset{display:block;margin:14px auto;color:var(--lime)}
aside{min-height:0;display:flex;flex-direction:column;background:var(--sheet);border-left:1px solid var(--line)}
.step{justify-content:space-between;padding:14px clamp(20px,2vw,32px);border-bottom:1px solid var(--line);gap:10px}
.step small,h3{font-weight:720;font-size:11px;text-transform:uppercase;letter-spacing:1.6px;color:var(--pale)}
.step small{margin-right:auto}
.step button{display:flex;align-items:center;justify-content:center;width:34px;height:34px;outline-offset:1px;border:1px solid #496071;border-radius:50%}
.step button:disabled{cursor:default;opacity:.4}
#bio{overflow:auto;padding:22px clamp(20px,2vw,32px);scrollbar-color:#456077 transparent;overscroll-behavior:contain}
.heading{gap:0;background:#35485b;justify-content:center;overflow:hidden;border-radius:8px}
.heading canvas{width:50%;max-width:202px;height:auto}
h2{font:800 clamp(32px,3vw,44px)/1.03 Barlow,sans-serif;margin:16px 0 5px}
#work{color:var(--lime);font-size:14px}
#where{font-size:14px;color:var(--pale);margin-top:3px}
blockquote{font-size:clamp(16px,1.22vw,21px);font-weight:630;line-height:1.43;margin:21px 0 22px}
h3{margin:21px 0 6px;color:var(--lime)}
#history,#goal{line-height:1.58;font-weight:440;color:#e5edf3}
.ref{gap:12px;width:100%;margin:24px 0 6px;padding:15px 0;border-top:1px solid var(--line);text-align:left}
.ref canvas{height:44px;width:49px;border-radius:6px}
.ref span{font-weight:660;flex:auto}
.ref small{display:block;font-size:11px;color:var(--pale);margin-bottom:2px}
footer{justify-content:center;flex-wrap:wrap;gap:6px 9px;padding:14px 12px;border-top:1px solid var(--line);color:var(--pale);font-size:12px}
footer span{white-space:nowrap}
kbd{color:#edf4fa;display:inline-block;font:bold 11px Inter,sans-serif;border:1px solid #496071;padding:3px 6px;border-radius:4px;margin-right:4px}
#close{display:none}
@media(min-width:901px) and (max-width:1070px){
 h1{font-size:28px;gap:10px}
 h1 span{padding-right:10px}
 .search{max-width:230px}
 nav{gap:16px}
}
@media(max-width:900px){
 main{display:block}
 #catalog{height:100%}
 header{padding:16px 15px 10px}
 nav{margin:0 15px;gap:18px;flex-wrap:wrap;row-gap:4px}
 #tools{padding:10px 15px}
 #scroll{padding:3px 15px 20px}
 aside{display:none;position:fixed;inset:0;z-index:2;max-width:560px;margin:auto;box-shadow:0 0 0 100vmax #050f1be0}
 .open aside{display:flex}
 #close{display:flex;margin-left:12px}
}
@media(max-width:680px){
 h1{font-size:31px}
 .search{max-width:100%;width:100%;padding:10px}
 nav{font-size:14px}
 #clubs{width:100%;margin:6px 0}
 #grid{gap:12px}
 .heading canvas{max-width:180px}
}
@media(max-width:350px){
 #grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 nav{gap:10px}
 #count{font-size:11px}
 .sides button{padding:6px 8px}
}
</style>
</head>
<body>
<main>
<section id="catalog">
 <header>
  <h1><span>STRIKER 27</span>Karakterler</h1>
  <label class="search">
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
   <input type="search" id="find" aria-label="Karakter ara" placeholder="Ad, meslek, yer veya takım ara" maxlength="80" autocomplete="off">
  </label>
 </header>
 <nav aria-label="Karakter grupları">
  <button data-list="all">Herkes <small>${people.length}</small></button>
  <button data-list="town">Kasaba <small>${locals.length}</small></button>
  <button data-list="league">Lig <small>${league.length}</small></button>
  <select id="clubs" aria-label="Takım" hidden><option value="">Tüm takımlar</option></select>
 </nav>
 <div id="tools">
  <div id="count" role="status"></div>
  <div class="sides" role="group" aria-label="Portre açısı">
   <button data-view="faces">Önden</button>
   <button data-view="profile">Yandan</button>
  </div>
 </div>
 <section id="scroll" aria-label="Portreler">
  <div id="grid"></div>
  <div id="empty" hidden>Aradığın kişiyi bulamadık.<button id="reset">Tümünü göster</button></div>
 </section>
</section>
<aside aria-label="Karakterin hikâyesi">
 <div class="step">
  <small>Hayat hikâyesi</small>
  <button id="prev" aria-label="Önceki kişi" title="Önceki kişi (←)"></button>
  <button id="next" aria-label="Sonraki kişi" title="Sonraki kişi (→)"></button>
  <button id="close" aria-label="Listeye dön"></button>
 </div>
 <article id="bio" aria-live="polite">
  <div class="heading" id="views"></div>
  <h2 id="name"></h2>
  <p id="work"></p>
  <p id="where"></p>
  <blockquote id="memory"></blockquote>
  <h3 id="origin"></h3>
  <p id="history"></p>
  <h3>Bundan sonrası</h3>
  <p id="goal"></p>
  <button id="link" class="ref"></button>
 </article>
 <footer><span><kbd>N</kbd> Yakınındakiyle konuş</span><span><kbd>Tab</kbd> Telefon → Rehber</span></footer>
</aside>
</main>
${images.join('\n')}
<script>
(${viewer.toString()})(...${data})
</script>
</body></html>`
const path=base+'Striker27-Karakterler.html'
writeFileSync(path,html)
console.log(rows.length+' people · '+path+' · '+Buffer.byteLength(html)+' bytes')

async function viewer(rows,clubs){
 const $=selector=>document.querySelector(selector)
 const byId=new Map(rows.map(p=>[p.id,p]))
 const mobile=matchMedia('(max-width:900px)')
 const search=$('#find'),team=$('#clubs'),grid=$('#grid')
 const normalize=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
 const keys=new Map(rows.map(p=>[p.id,normalize([p.name,p.job,p.town,p.place].join(' '))]))
 const featured=[731,217,242,201,0,237,3,732,733,566,211,7,219,8,212,207,20,203]
 const order=p=>featured.indexOf(p.id)<0?featured.length:featured.indexOf(p.id)
 const alpha=(a,b)=>a.name.localeCompare(b.name,'tr')
 const nav=document.querySelectorAll('[data-list]')
 const angles=document.querySelectorAll('[data-view]')
 let tab='all',angle='faces',current=byId.get(731),list=[]
 const icon=path=>'<svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>'
 const right=icon('M5 12h14m-6-6 6 6-6 6')
 $('#next').innerHTML=right
 $('#prev').innerHTML=icon('M19 12H5m6-6-6 6 6 6')
 $('#close').innerHTML=icon('M6 6l12 12M6 18 18 6')
 clubs.forEach((club,i)=>team.add(new Option(club,i)))
 await Promise.all([...document.images].map(img=>img.decode()))
 function face(p,view){
  const [sheet,x,y]=p.cell
  const canvas=document.createElement('canvas')
  canvas.width=192;canvas.height=173
  canvas.setAttribute('aria-hidden','true')
  canvas.getContext('2d').drawImage($('#'+sheet+'-'+view),x*192,y*192,192,173,0,0,192,173)
  return canvas
 }
 function element(tag,text){
  const el=document.createElement(tag)
  el.textContent=text
  return el
 }
 function tile(p){
  const button=document.createElement('button')
  button.dataset.person=p.id
  button.setAttribute('aria-pressed',p===current)
  button.title=p.name+' · '+p.job+' · '+p.place
  button.append(face(p,angle),element('b',p.name),element('small',p.club==null?p.job:p.place))
  button.onclick=()=>show(p,true)
  return button
 }
 const active=()=>grid.querySelector('[aria-pressed=true]')
 function show(p,popup=false,follow=false){
  if(!p)return
  current=p
  active()?.setAttribute('aria-pressed',false)
  const card=grid.querySelector('[data-person="'+p.id+'"]')
  card?.setAttribute('aria-pressed',true)
  if(follow)card?.scrollIntoView({block:'nearest'})
  $('#views').replaceChildren(face(p,'faces'),face(p,'profile'))
  $('#name').textContent=p.name
  $('#work').textContent=p.age+' yaşında · '+p.job
  $('#where').textContent=p.place
  $('#memory').textContent='“'+p.memory+'”'
  $('#origin').textContent=p.town+' yılları'
  $('#history').textContent=p.history
  $('#goal').textContent=p.goal
  const other=byId.get(p.link)
  const label=element('span',other.name)
  label.prepend(element('small','Tanıdığı biri'))
  const arrow=element('i','')
  arrow.innerHTML=right
  $('#link').replaceChildren(face(other,'faces'),label,arrow)
  $('#link').onclick=()=>{
   if(!list.includes(other))reset(other)
   show(other,true,true)
  }
  $('#bio').scrollTop=0
  if(mobile.matches&&popup){
   document.body.classList.add('open')
   $('#catalog').inert=true
   $('#close').focus({preventScroll:true})
  }
 }
 function update(top=true){
  const tokens=normalize(search.value).trim().replace(/\bliman\s+kitabe/,'limon kitabe').split(/\s+/)
  team.hidden=tab!=='league'
  list=rows.filter(p=>(tab==='all'||p.cell[0]===tab)&&
   (team.hidden||team.value===''||p.club===Number(team.value))&&tokens.every(t=>keys.get(p.id).includes(t)))
  list.sort(tab==='league'?(a,b)=>a.club-b.club||a.slot-b.slot:
   tab==='town'?alpha:(a,b)=>order(a)-order(b)||alpha(a,b))
  for(const btn of nav)btn.setAttribute('aria-pressed',btn.dataset.list===tab)
  for(const btn of angles)btn.setAttribute('aria-pressed',btn.dataset.view===angle)
  $('#count').textContent=list.length+' kişi'
  $('#empty').hidden=!!list.length
  $('#bio').hidden=!list.length
  $('#next').disabled=$('#prev').disabled=list.length<2
  grid.replaceChildren(...list.map(tile))
  if(top)$('#scroll').scrollTop=0
  if(list.length)show(list.includes(current)?current:list[0])
 }
 function reset(p){
  tab='all'
  current=p||byId.get(731)
  search.value=team.value=''
  update()
 }
 function move(step){
  if(list.length<2)return
  const focus=grid.contains(document.activeElement)
  show(list[(list.indexOf(current)+step+list.length)%list.length],false,true)
  if(focus)active()?.focus({preventScroll:true})
 }
 function close(){
  document.body.classList.remove('open')
  $('#catalog').inert=false
  if(mobile.matches)active()?.focus({preventScroll:true})
 }
 for(const btn of nav)btn.onclick=()=>{tab=btn.dataset.list;team.value='';update()}
 for(const btn of angles)btn.onclick=()=>{angle=btn.dataset.view;update(false)}
 search.oninput=team.onchange=()=>update()
 $('#reset').onclick=()=>reset()
 $('#close').onclick=close
 $('#prev').onclick=()=>move(-1)
 $('#next').onclick=()=>move(1)
 mobile.onchange=close
 document.addEventListener('keydown',ev=>{
  if(ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey)return
  if(ev.key==='Escape'&&document.body.classList.contains('open'))return close()
  if(ev.target===search&&ev.key==='Enter'&&list.length){show(list[0],true,true);if(!mobile.matches)active()?.focus();return}
  if(ev.target===search||ev.target===team)return
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
   ev.preventDefault()
   move(ev.key==='ArrowLeft'?-1:1)
  }
 })
 const hashId=Number(location.hash.slice(1))
 if(location.hash&&byId.has(hashId))current=byId.get(hashId)
 update()
 if(location.hash&&byId.has(hashId))show(current,true,true)
}
