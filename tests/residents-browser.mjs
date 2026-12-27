import assert from 'node:assert/strict'
import {createCareer} from '../src/career.js'
import {localVoice} from '../src/neighbour-talk.js'
import {meeting} from '../src/training.js'
import {people} from '../src/cast-list.js'
import {portraitGrid} from '../src/portraits.js'
import {backgrounds} from '../src/backgrounds.js'
import {localStories} from '../src/local-stories.js'

// Capture the actual printed maps, rather than testing a second copy of
// the text. The two reading spots must share one issue and change on the
// same date as the shopkeeper's reply.
async function pressProof(page){
 return page.evaluate(()=>{
  const {world:w}=inspectTown()
  const paper=[],root=w.town.root
  root.traverse(o=>{if(o.name==='daily-spread')paper.push(o.material.map)})
  if(paper.length!==2||paper[0]!==paper[1])throw Error('Reading corner and desk are not sharing the current issue')
  const note=root.getObjectByName('shop-note-201')
  if(!note||!note.parent.visible)throw Error('No note at the counter')
  return [note.material.map,paper[0]].map(m=>{
   const {width,height}=m.image
   const data=m.image.getContext('2d').getImageData(0,0,width,height).data
   let sum=0
   for(let j=0;j<data.length;j+=13)sum=(sum*31+data[j])|0
   return sum
  })
 })
}
async function otherCounterNotes(page){
 const counts=await page.evaluate(()=>{
  const {world:w,c}=inspectTown()
  const saved={encounters:c.encounters,date:c.date}
  const row=[]
  try{
   for(let id=200;id<=205;id++){
    const card=w.town.root.getObjectByName('shop-note-'+id)
    if(!card)throw Error('Missing merchant note '+id)
    const parent=card.parent,visible=parent.visible
    parent.visible=true
    const refresh=()=>{
     for(const update of w.town.shops)update(c.date,1,0)
     return card.material.map
    }
    c.date=620
    c.encounters={}
    const mat=refresh(),edition=mat.version
    const render=()=>refresh().image.toDataURL()
    const before=render()
    c.encounters[id]={choice:0,on:0}
    const unchanged=render()===before&&mat.version===edition
    c.date+=1440
    const a=render()
    c.encounters[id].heard=true
    const stays=render()===a
    c.encounters[id].choice=1
    row.push([unchanged,stays,new Set([before,a,render()]).size])
    parent.visible=visible
   }
  }finally{
   Object.assign(c,saved)
   for(const update of w.town.shops)update(c.date,1,0)
  }
  return row
 })
 for(const values of counts)assert.deepEqual(values,[true,true,3])
 console.log('All six counter notes hold until the next date. Both answers remain visible after opening the reply.')
}

export async function checkResidents(page,pic){
 const click=action=>page.locator('#overlay [data-act="'+action+'"]').first().click({timeout:12000})
 const press=code=>page.keyboard.press(code)
 const checkHover=async action=>{
  const button=page.locator('#overlay [data-act="'+action+'"]')
  await button.hover()
  await page.waitForTimeout(220)
  const contrast=await button.evaluate(el=>{
   const light=color=>{
    const [r,g,b]=color.match(/\d+/g).slice(0,3).map(n=>n/255)
     .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    return .2126*r+.7152*g+.0722*b
   }
   const style=getComputedStyle(el)
   const a=light(style.backgroundColor),b=light(style.color)
   return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
  })
  assert.ok(contrast>=4.5,action+' hover contrast '+contrast)
 }
 const next=async()=>{
  await page.reload()
  await page.locator('[data-act="resume"]').click()
  await page.waitForSelector('#where')
  await page.waitForFunction(()=>inspectTown().world?.walkers.length>45)
 }
 await page.setViewportSize({width:1320,height:768})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{...createCareer(),place:'street',x:16.811,z:-4.88,yaw:Math.PI/2,date:630})
 await next()
 const census=await page.evaluate(async()=>{
  const {world:w,c}=inspectTown()
  const cars=w.streets.traffic.map(v=>v.model)
  await Promise.all(cars.map(car=>car.userData.ready))
  await w.auto.model.userData.ready
  const drivers=cars.map(car=>{
   const seat=car.userData.driver
   const face=seat.getObjectByName('head')
   return face?.geometry.attributes.whisker&&face.morphTargetInfluences.length>=5?seat.userData.identity:null
  })
  const [x,z,yaw]=[c.x,c.z,w.yaw],seen=[],missing=[],inactive=[]
  for(const o of w.walkers){
   if(o.closed||o.serving||o.aboard||o.jump>0){inactive.push(o.id);continue}
   let found=false
   // A player can approach either side of the counter or walkway.
   for(let i=0;i<8&&!found;i++){
    w.yaw=i*Math.PI/4
    c.x=o.x-.96*Math.sin(w.yaw);c.z=o.z+.96*Math.cos(w.yaw)
    found=w.speaker()===o&&w.speaker(o.id)===o
   }
   if(found&&o.id===o.q.identity.seed)seen.push(o.id)
   else missing.push(o.id)
  }
  c.x=x;c.z=z;w.yaw=yaw
  return {seen,missing,inactive,drivers}
 })
 console.log('Walkers',census.seen.length,'inactive',census.inactive,'unreachable',census.missing,'drivers',census.drivers)
 assert.deepEqual(census.drivers,Array.from({length:10},(_,i)=>800+i))
 assert.equal(census.seen.length,new Set(census.seen).size)
 assert.deepEqual(census.missing,[])
 assert.ok(census.seen.length>=46)
 const here=await page.evaluate(()=>{
  const {world:w,setHUD}=inspectTown()
  setHUD()
  return [w.spot()?.id,w.speaker()?.id,document.querySelector('#prompt').textContent]
 })
 console.log(here)
 assert.deepEqual(here.slice(0,2),['books',201])
 assert.match(here[2],/Iris Vega/)
 await otherCounterNotes(page)
 const firstImpression=await pressProof(page)
 assert.equal(await page.locator('#prompt').getAttribute('data-id'),'books')
 assert.equal(await page.locator('#prompt').getAttribute('data-speaker'),'201')
 await press('KeyN')
 const words=()=>page.locator('#overlay .theirWords').first().textContent({timeout:13000})
 const greeting=localVoice({},201).intro
 assert.equal(await words(),greeting)
 await press('Digit1')
 assert.equal(await words(),greeting,'Number keys only select visible, numbered responses')
 await pic('iris-vega',1300)
 await click('storyline:201:roots')
 assert.equal(await words(),backgrounds[201][1])
 await pic('iris-hayati',850)
 await click('storyline:201:future')
 assert.equal(await words(),backgrounds[201][2])
 await checkHover('storyline:201:question')
 await click('storyline:201:question')
 await checkHover('opinion:201:1')
 await pic('iris-karar',640)
 await press('Digit2')
 await page.waitForSelector('.storyOwn')
 assert.equal(await words(),localStories[201][3][1])
 assert.deepEqual(await pressProof(page),firstImpression)
 await press('Escape')
 await press('Tab')
 await click('directory')
 const query=page.locator('#personQuery')
 assert.equal(await page.locator('.personRow').count(),people.length)
 const tiles=await page.locator('.personRow .castFace').evaluateAll(async(elements,{columns,rows,side})=>{
  const urls=new Set(),result={}
  for(const e of elements){
   const style=getComputedStyle(e),id=e.parentElement.dataset.act.split(':')[1]
   urls.add(style.backgroundImage)
   if(style.backgroundSize!==columns*100+'% '+rows*100+'%')throw Error('Wrong atlas dimensions')
   const x=Math.round(parseFloat(style.backgroundPositionX)*(columns-1)/100)
   const y=Math.round(parseFloat(style.backgroundPositionY)*(rows-1)/100)
   result[id]=y*columns+x
  }
  const image=new Image()
  image.src=getComputedStyle(elements[0]).backgroundImage.split('"')[1]
  await image.decode()
  if(urls.size!==1||image.naturalWidth!==columns*side||image.naturalHeight!==rows*side)throw Error('Portrait sheet failed to load')
  return result
 },portraitGrid)
 assert.deepEqual(tiles,Object.fromEntries(people.map((p,i)=>[p.id,i])))
 assert.ok(await page.locator('.personSearch').evaluate(o=>o.clientHeight<=50))
 await checkHover('directory:all')
 await pic('rehber-acik',500)
 await query.fill('orbit books')
 await click('contact:201')
 assert.equal(await words(),localStories[201][3][1])
 await click('bookBack')
 assert.equal(await query.inputValue(),'orbit books')
 await query.fill('')
 await click('directory:known')
 assert.equal(await page.locator('.personRow').count(),1)
 await press('Escape')
 await page.evaluate(()=>{
  const state=JSON.parse(localStorage.getItem('s27.epic.career'))
  state.date+=1440
  inspectTown().c.date=state.date
  localStorage.setItem('s27.epic.career',JSON.stringify(state))
 })
 await next()
 await press('KeyN')
 assert.equal(await words(),localStories[201][3][2])
 const nextImpression=await pressProof(page)
 for(let i=0;i<2;i++)assert.notEqual(nextImpression[i],firstImpression[i])
 await pic('iris-ertesi-gun',650)
 await click('askAbout:201')
 assert.match(await words(),/Iris’in annesi/)
 assert.ok(await page.evaluate(()=>inspectTown().c.encounters[201].shared!=null))
 await pic('iris-elias',300)
 await click('close')
 const walker=await page.evaluate(()=>{
  const {world:w,c,setHUD}=inspectTown()
  const o=w.walkers.find(o=>o.id===237)
  c.x=o.x-1.18;c.z=o.z;w.yaw=Math.PI/2
  setHUD()
  return {spot:w.spot()?.id,person:w.speaker()?.id,x:o.x,z:o.z}
 })
 assert.equal(walker.person,237,JSON.stringify(walker))
 await press(walker.spot?'KeyN':'KeyE')
 await page.waitForSelector('.lifeStory')
 const pos=()=>page.evaluate(()=>{const o=inspectTown().world.walkers.find(o=>o.id===237);return [o.x,o.z]})
 const stop=await pos()
 await page.waitForTimeout(740)
 assert.deepEqual(await pos(),stop)
 await pic('noa-adler',300)
 await press('Escape')
 await page.waitForTimeout(850)
 const pause=await page.evaluate(()=>inspectTown().world.walkers.find(o=>o.id===237).resting)
 if(!pause)assert.notDeepEqual(await pos(),stop)
 await page.setViewportSize({width:390,height:844})
 await press('Tab')
 await click('directory')
 await pic('rehber-telefon',420)
 await click('directory:league')
 await query.fill('Leon Hartmann')
 await click('contact:0')
 assert.ok(await words())
 assert.ok(await page.locator('.storyPortrait .castFace').evaluate(o=>o.clientWidth>=100))
 await pic('leon-hartmann',490)
 assert.equal(await page.evaluate(()=>!!document.querySelector('.lifeStory')&&document.body.scrollWidth<=innerWidth),true)
 await click('bookBack')
 await query.fill('')
 await click('directory:all')
 await query.fill('Luca Ferri')
 await click('contact:320')
 assert.equal(await words(),localStories[320][0])
 await click('friend:0')
 await click('friend:0:plan')
 await click('friendBio:0')
 assert.equal(await words(),localStories[320][0])
 await click('storyline:320:roots')
 assert.equal(await words(),backgrounds[320][1])
 // Visit every live walker, then use every contact button in the same
 // play session. Going through the UI catches a falsey ID of 0, duplicated
 // keys and accidental interactions with a counter instead of its owner.
 await press('Escape')
 await page.setViewportSize({width:1320,height:768})
 const checked=await page.evaluate(({list,meeting,training})=>{
  const {world:w,c,key,setHUD,T}=inspectTown()
  const button=act=>{
   const btn=document.querySelector('#overlay [data-act="'+act+'"]')
   if(!btn)throw Error('Missing button '+act)
   btn.click()
  }
  const tap=k=>{key(k,true);key(k,false)}
  const open=(id,local)=>{
   const [name]=list.find(row=>row[1]===id)
   const label=document.querySelector('.lifeStory')?.getAttribute('aria-label')
   if(label!==name+' ile sohbet'||!document.querySelector('.theirWords')?.textContent?.trim())throw Error('Missing dialogue '+id+' '+name+' / '+label)
   if(!!w.conversation!==local||local&&w.conversation.i!=='resident:'+id)throw Error('Camera '+name)
  }
  const results=[],street=[]
  for(const o of w.walkers){
   if(o.closed||o.serving||o.aboard||o.jump>0)continue
   for(let i=0;i<8;i++){
    w.yaw=i*Math.PI/4
    c.x=o.x-.96*Math.sin(w.yaw);c.z=o.z+.96*Math.cos(w.yaw)
    if(w.speaker()===o)break
   }
   if(w.speaker()!==o)throw Error('Position '+o.id)
   setHUD()
   tap('KeyN')
   if(o.id===321){
    if(!document.querySelector('[data-act="chapter:1:1"]')||w.conversation?.i!==1)throw Error('Sofia mission')
    button('friendBio:1')
   }
   open(o.id,true)
   button('close')
   if(o.chatting||w.conversation)throw Error('Resident still talking '+o.id)
   street.push(o.id)
  }
  tap('Tab');button('directory')
  for(const [,id] of list){
   button('contact:'+id)
   open(id,false)
   button('storyline:'+id+':roots')
   if(!document.querySelector('.theirWords')?.textContent?.trim())throw Error('History '+id)
   button('bookBack')
   results.push(id)
  }
  const saved=Object.keys(JSON.parse(localStorage.getItem('s27.epic.career')).encounters).length
  // Talk to the ten players and the coach gathered at training. The
  // keeper has ID zero in the starter club, which must survive HUD refresh.
  tap('Escape')
  Object.assign(c,meeting,{date:630,training})
  w.court.view(c,1)
  const squad=w.court.squad,field=[]
  if(!squad.root.visible||!squad.coach)throw Error('Missing training group')
  for(const q of [squad.coach,...squad.players]){
   const id=q.identity.seed
   const {x,z}=q.root.getWorldPosition(new T.Vector3())
   w.yaw=Math.atan2(x-meeting.x,meeting.z-z)
   c.x=x-.92*Math.sin(w.yaw);c.z=z+.92*Math.cos(w.yaw)
   if(w.speaker()?.q!==q)throw Error('Pitch position '+id)
   setHUD()
   if(document.querySelector('#prompt').dataset.speaker!==String(id))throw Error('Pitch prompt '+id)
   tap('KeyN')
   open(id,true)
   button('storyline:'+id+':roots')
   open(id,true)
   field.push(id)
   if(q!==w.court.keeper)button('close')
  }
  return {street:street.length,people:results.length,saved,field}
 },{list:people.map(p=>[p.name,p.id]),meeting,training:createCareer().training})
 assert.equal(checked.people,people.length)
 assert.equal(checked.saved,people.length)
 assert.ok(checked.street>=46)
 assert.equal(new Set(checked.field).size,11)
 assert.equal(checked.field[0],427)
 assert.equal(checked.field.at(-1),0)
 await pic('leon-antrenman',800)
 assert.equal(await words(),backgrounds[0][1])
 await press('Escape')
 console.log('Conversations opened',checked)
 console.log('Street, shop, choices, next-day reload, directory, phone, footballer and friend history passed')
}