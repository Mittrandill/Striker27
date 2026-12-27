import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {createCareer} from '../src/career.js'
import {contacts} from '../src/data.js'
import {locals,people,league as players} from '../src/cast-list.js'
import {portraitGrid} from '../src/portraits.js'
import {portraitCast} from '../tools/portrait-cast.mjs'

const labels=Object.fromEntries(people.map(p=>[p.id,p.name]))

export async function faces(page){
 const motion=process.argv.includes('--motion')
 if(motion)await page.setViewportSize({width:1280,height:720})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{...createCareer(),place:'street',x:4,z:20,date:550})
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.evaluate(()=>new Promise(done=>{
  const frame=window.requestAnimationFrame.bind(window)
  window.requestAnimationFrame=()=>0
  frame(()=>frame(()=>done()))
 }))
 await page.waitForLoadState('networkidle')
 if(motion){
  const {walkBy}=await import('./character-motion.mjs')
  return walkBy(page)
 }
 if(process.argv.includes('--book')){
  await portraits(page,false,false,false,true)
  await portraits(page,false,false,false,false,true)
  await portraits(page,true,false,false,false,true)
  return
 }
 if(process.argv.includes('--contacts'))return portraits(page,false,false,false,true)
 const all=process.argv.includes('--all')
 const options=flag=>all?[false,true]:[process.argv.includes(flag)]
 const gaps=[]
 for(const profile of options('--profile'))for(const collars of options('--collars')){
  const faces=[]
  for(const league of options('--league')){
   const result=await portraits(page,league,profile,collars)
   faces.push(...result.rows)
   gaps.push(...result.gaps)
  }
  if(collars)continue
  assert.equal(new Set(faces.map(r=>r.id)).size,faces.length)
  let closest=Infinity,pair
  for(let i=0;i<faces.length;i++)for(let j=0;j<i;j++){
   const {values,id}=faces[i],row=faces[j]
   const diff=values.reduce((sum,v,k)=>sum+Math.abs(v-row.values[k]),0)/values.length
   if(closest>diff){closest=diff;pair=[id,row.id]}
  }
  console.log(faces.length+' portraits, closest pair',pair,closest)
  assert(closest>2,'Repeated face or empty render target')
 }
 assert.deepEqual(gaps,[],'Open seam between head and body '+JSON.stringify(gaps))
}

async function portraits(page,league,profile,collars,phone=false,book=false){
 const group=phone?locals.filter(p=>p.id>=320&&p.id<=325):league?players:locals
 const {image,ids,gaps,rows}=await page.evaluate(({configs,league,profile,labels,collars,phone,book,order,grid})=>{
  const {renderer,T,person}=inspectTown()
  // Build isolated subjects from the same casting records as the live world.
  // A driver can also be a pedestrian, and some residents may be at work.
  const casts=window.portraitSubjects??={}
  const parentGroup=new T.Group()
  const list=casts[phone?'friends':league?'league':'town']??=
   configs.map(cfg=>person(parentGroup,{...cfg,onPitch:true}))
  list.sort((a,b)=>(phone?0:a.identity.base.localeCompare(b.identity.base))||a.identity.seed-b.identity.seed)
  const rows=[],gaps=[],side=book?grid.side:phone?176:192,cols=book?grid.columns:phone?3:league?11:8,sheet=document.createElement('canvas')
  sheet.width=side*cols;sheet.height=(book?grid.rows:Math.ceil(list.length/cols))*side
  if(book)window.addressSheet??=sheet
  const ctx=(book?window.addressSheet:sheet).getContext('2d')
  const blank=cols*Math.ceil(list.length/cols)-list.length
  if(blank&&!book){
   ctx.fillStyle='#182132';ctx.fillRect(0,0,side*blank,side)
   ctx.fillStyle='#c3f539';ctx.font='bold 17px Arial';ctx.fillText('STRIKER 27',30,47)
   ctx.fillStyle='white';ctx.font='bold 28px Arial';ctx.fillText('Kasabanın insanları',28,100)
   ctx.fillStyle='#c6d3e2';ctx.font='20px Arial'
   ctx.fillText(list.length+' karakter  /  '+(profile?'Yan görünüm':'Önden görünüm'),30,143)
  }
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.02,3)
  const key=new T.DirectionalLight(0xffebda,2.31),rim=new T.DirectionalLight(0xb6e7ff,3.6)
  key.position.set(-2.7,3.6,4.9);rim.position.set(2.85,2.4,-3)
  scene.add(key,rim,new T.HemisphereLight(0xfffaff,0xc1d0de,1.2))
  scene.background=new T.Color(collars?'#ff00ff':'#35485b')
  const buffer=new T.WebGLRenderTarget(side,side,{samples:phone||book?4:2})
  buffer.texture.colorSpace=T.SRGBColorSpace
  const pixels=new Uint8Array(side*side*4),frame=ctx.createImageData(side,side)
  const old=renderer.getRenderTarget()
  for(const [i,q] of list.entries()){
   const {root,head,identity:a}=q,parent=root.parent,visible=root.visible
   const pos=root.position.clone(),rotation=root.quaternion.clone(),scale=root.scale.clone()
   scene.add(root);root.position.set(0,0,0);root.scale.setScalar(1);root.visible=true
   root.quaternion.identity()
   q.animate(.02,0,0,'',1.72-a.seed*.693)
   head.getWorldQuaternion(root.quaternion).invert()
   root.quaternion.premultiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0))))
   const center=head.localToWorld(new T.Vector3(collars?-.048:profile?.044:.102,.015,0))
   cam.position.copy(center).add(collars?new T.Vector3(profile?.47:.004,.033,.836):profile?new T.Vector3(.874,.017,.538):new T.Vector3(.057,.014,.771))
   if(phone){
    // Keep the original layout of the address book. Frame the live
    // character in the circle, including their collar and hairstyle.
    scene.background.set(['#819e95','#ebc799','#94b7bc','#b0b7ad','#99b5b8','#edb782'][i])
    q.faceControls?.([.47,.71,.28,.36,.53,.48][i],0,0,.02)
    head.localToWorld(center.set(.027,.018,0))
    cam.position.copy(center).add(new T.Vector3([.219,-.091,.142,.186,.032,-.132][i],.036,1.07))
   }
   if(book){
    const id=a.seed
    scene.background.set(['#739c96','#d5b375','#86a6b8','#c78976','#95a8aa','#a2b484'][id%6])
    q.faceControls?.(.24+.084*(id%5),0,0,0)
    head.localToWorld(center.set(.076,.018,0))
    cam.position.copy(center).add(new T.Vector3(.067*(id%7-3),.019,.868))
   }
   cam.lookAt(center)
   // Loose strands over the shoulders enclose small patches of
   // background. Exclude the separate hair cards from this check.
   const strands=collars?q.faceParts.filter(p=>p.visible&&(p.material.name.endsWith('_opacity')||['sculpt','hair','hairline','filaments','beard'].includes(p.name))):[]
   for(const p of strands)p.visible=false
   renderer.setRenderTarget(buffer);renderer.clear();renderer.render(scene,cam);renderer.setRenderTarget(old)
   for(const p of strands)p.visible=true
   renderer.readRenderTargetPixels(buffer,0,0,side,side,pixels)
   for(let y=0;y<side;y++)frame.data.set(pixels.subarray(y*side*4,(y+1)*side*4),(side-y-1)*side*4)
   const cell=book?order.indexOf(a.seed):i+blank
   const x=cell%cols*side,y=Math.floor(cell/cols)*side
   // Compare only the central face, excluding hair, clothing and labels.
   const values=[]
   if(collars){
    // Check the central opening and both sides. Ignore background
    // outside the silhouette, such as the space next to a raised hood.
    const pink=(u,h)=>{
     const k=4*(h*side+u)
     return frame.data[k]>235&&frame.data[k+1]<18&&frame.data[k+2]>235
    }
    const outside=new Uint8Array(side*side),open=[]
    function visit(u,h){
     const i=u+h*side
     if(u>=0&&u<side&&h>=0&&h<side&&!outside[i]&&pink(u,h)){outside[i]=1;open.push(i)}
    }
    for(let j=0;j<side;j++){visit(0,j);visit(side-1,j);visit(j,0);visit(j,side-1)}
    while(open.length){
     const k=open.pop(),u=k%side,h=Math.floor(k/side)
     visit(u-1,h);visit(u+1,h);visit(u,h-1);visit(u,h+1)
    }
    let missing=0
    for(let h=104;h<168;h++)for(let u=51;u<142;u++){
     if(!outside[h*side+u]&&pink(u,h))missing++
    }
    if(missing>2)gaps.push({id:a.seed,name:labels[a.seed],missing})
   }
   // In profile, the nose, lips and chin project left of centre.
   const [left,right,top,bottom]=profile?[48,95,56,122]:[65,127,75,145]
   if(!collars&&!phone&&!book)for(let h=top;h<bottom;h+=2)for(let u=left;u<right;u+=2){
    const k=4*(h*side+u)
    values.push((frame.data[k]+2*frame.data[k+1]+frame.data[k+2])/4)
   }
   rows.push({id:a.seed,values})
   ctx.putImageData(frame,x,y)
   if(!phone&&!book){
    ctx.fillStyle='#182132';ctx.fillRect(x,y+side-19,side,19)
    ctx.fillStyle='white';ctx.font='13px Arial';ctx.fillText(labels[a.seed]||String(a.seed),x+8,y+side-5)
   }
   parent.add(root);root.position.copy(pos);root.scale.copy(scale);root.quaternion.copy(rotation);root.visible=visible
  }
  renderer.setRenderTarget(old);buffer.dispose()
  return {image:ctx.canvas.toDataURL(),ids:rows.map(r=>r.id),gaps,rows}
 },{configs:group.map(portraitCast),league,profile,labels,collars,phone,book,order:people.map(p=>p.id),grid:portraitGrid})
 if(book&&league){
  assert.ok(image.length>1000000,'Directory canvas was not populated')
  writeFileSync('tests/captures/rehber.png',Buffer.from(image.split(',')[1],'base64'))
  console.log(people.length,'directory portraits')
 }
 if(phone){
  assert.deepEqual(ids,contacts.map((_,i)=>320+i))
  writeFileSync('tests/captures/mahalle.png',Buffer.from(image.split(',')[1],'base64'))
  return
 }
 if(book)return
 const name=(league?'league':'town')+(collars?'-collars':'')+(profile?'-profile':'-faces')
 writeFileSync('tests/captures/'+name+'.png',Buffer.from(image.split(',')[1],'base64'))
 if(!collars)writeFileSync('tests/captures/'+name+'.json',JSON.stringify(ids))
 console.log(ids.length+' '+name+' portraits',gaps.length?gaps:'OK')
 assert.equal(new Set(ids).size,ids.length)
 assert.equal(ids.length,group.length)
 assert.deepEqual(new Set(ids),new Set(group.map(p=>p.id)))
 return {rows,gaps}
}
