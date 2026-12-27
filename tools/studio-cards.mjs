// Render the selector tiles from the playable meshes. No server or network
// fetch is needed. Use --proof to also inspect the studio at full resolution.
import {chromium} from 'playwright'
import {bundle} from '../bundle.cjs'
import {studioTiles} from '../src/player-style.js'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'

const epic=process.argv.includes('--metahuman')
const target=epic?'studio-epic':'studio'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:process.argv.includes('--software')?['--enable-unsafe-swiftshader']:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]})
try{
 const page=await browser.newPage({viewport:{width:720,height:720}})
 page.on('pageerror',err=>{console.error(String(err.stack||err).slice(0,700));process.exitCode=1})
 page.on('console',m=>{if(m.type()==='error'){console.error(m.text().slice(0,1200));process.exitCode=1}})
 if(epic)await page.addInitScript(bin=>{globalThis.strikerMetaHuman=bin},readFileSync('models/people/metahuman.bin').toString('base64'))
 const code=await bundle({stdin:{contents:`
  import {DressingRoom} from './src/dressing-room.js'
  import {playerStyle,eyes,haircuts,beards,complexions,shapes} from './src/player-style.js'
  import {createCareer} from './src/career.js'
  const canvas=document.querySelector('canvas')
  const room=new DressingRoom(canvas,true)
  const owner=createCareer()
  owner.appearance=playerStyle()
  Object.assign(window,{room,owner,eyes,haircuts,beards,complexions,shapes,playerStyle})
  window.started=room.start(owner)
 `,resolveDir:process.cwd()},bundle:true,format:'iife',write:false,minify:true,
 loader:{'.glb':'binary','.gz':'binary'}})
 await page.route('http://127.0.0.1:5277/**',r=>r.request().url().endsWith('.js')?
  r.fulfill({body:Buffer.from(code.outputFiles[0].contents),contentType:'text/javascript'}):
  r.fulfill({body:'<!doctype html><style>body{margin:0;background:#293b50}canvas{display:block;width:720px;height:720px}</style><canvas></canvas><script src="room.js"></script>',contentType:'text/html'}))
 await page.goto('http://127.0.0.1:5277/')
 await page.evaluate(()=>window.started)
 const proof=process.argv.includes('--proof')
 if(proof){
  mkdirSync('tests/captures/'+target,{recursive:true})
  for(const [name,mode,yaw,settings] of [
   ['signing','kit',.18,{}],['close','head',.03,{}],['near','head',1.21,{earAngle:50,beard:'scruff'}],
   ['body','full',.15,{}],['rear','kit',3.17,{}],
   ['portrait','head',-.37,{face:1,skin:11,cut:'fade',color:0,beard:'goatee',iris:2}],
   ['light','head',.16,{face:2,skin:3,cut:'waves',color:7,beard:'clean',iris:6}],
   ['sport','head',-.23,{face:9,skin:5,cut:'sweep',color:0,beard:'shadow',iris:1}],
   ['eyes','eyes',-.05,{iris:7,eyeTilt:40,brows:9}],
   ['strong','head',.23,{face:5,skin:6,cut:'curls',beard:'bushy',iris:5,freckles:65}]
  ]){
   await page.evaluate(([mode,angle,settings])=>{
    room.change(playerStyle(settings));room.view(mode,angle);room.draw(0,true)
   },[mode,yaw,settings])
   await page.screenshot({path:'tests/captures/'+target+'/'+name+'.png'})
  }
 }
 const image=await page.evaluate(({columns,rows,count:expected})=>{
  const canvas=document.createElement('canvas')
  const size=180
  canvas.width=columns*size;canvas.height=rows*size
  const ctx=canvas.getContext('2d')
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
  const v=room.canvas
  v.style.width=v.style.height='400px'
  let count=0
  function tile(style,yaw,mode='head',zoom=1,shift=0){
   room.change(playerStyle(style));room.view(mode,yaw)
   room.zoom=zoom;room.targetBias+=shift
   room.draw(0,true)
   ctx.drawImage(v,size*(count%columns),size*Math.floor(count/columns),size,size)
   count++
  }
  shapes.forEach((_,i)=>tile({face:i,cut:'buzz',beard:'clean',iris:1},.07,'head',.94,-.02))
  for(const cut of Object.keys(haircuts)){
   const back=['bow','knot','pony','highbun','plait','rope','mullet'].includes(cut)
   const tall=['afro','hawk','quiff','undercut'].includes(cut)
   const long=['bangs','bob','loose','dreads','flow'].includes(cut)
   tile({cut,color:3,beard:'clean'},back?1.89:.52,'head',back?1.18:long||tall?1.04:.924,back||long?-.009:-.119)
  }
  for(const beard of Object.keys(beards)){
   const long=['long','ducktail'].includes(beard)
   tile({cut:'crop',beard},.31,'head',long?.87:.702,long?.193:.207)
  }
  for(let brows=1;brows<=12;brows++)tile({brows,cut:'none',color:0,beard:'clean'},.12,'eyes',.78,-.055)
  if(count!==expected)throw Error('Update studio atlas dimensions for '+count+' tiles')
  room.dispose()
  return canvas.toDataURL().split(',')[1]
 },studioTiles)
 const png=Buffer.from(image,'base64')
 if(!process.exitCode)writeFileSync('art/'+target+'.png',png)
 console.log(target,studioTiles.count,'player style tiles ·',png.length,'bytes')
}finally{await browser.close()}
