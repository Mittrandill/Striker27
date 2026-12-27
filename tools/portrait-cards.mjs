// Render the game's people at full head detail without starting a town or server.
import {chromium} from 'playwright'
import {bundle} from '../bundle.cjs'
import {people} from '../src/cast-list.js'
import {portraitGrid} from '../src/portraits.js'
import {portraitCast} from './portrait-cast.mjs'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'

const epic=process.argv.includes('--metahuman')
const target=epic?'rehber-epic':'rehber'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:process.argv.includes('--software')?['--enable-unsafe-swiftshader']:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])]})
try{
 const page=await browser.newPage({viewport:{width:384,height:384}})
 page.on('pageerror',err=>{console.error(String(err.stack||err).slice(0,700));process.exitCode=1})
 page.on('console',m=>{if(m.type()==='error'){console.error(m.text().slice(0,1200));process.exitCode=1}})
 if(epic)await page.addInitScript(bin=>{globalThis.strikerMetaHuman=bin},readFileSync('models/people/metahuman.bin').toString('base64'))
 const code=await bundle({stdin:{contents:`
  import {DressingRoom} from './src/dressing-room.js'
  import {loadPeople,person} from './src/people.js'
  import {Color} from 'three'
  const room=new DressingRoom(document.querySelector('canvas'),true)
  Object.assign(window,{room,person,Color,started:loadPeople()})
 `,resolveDir:process.cwd()},bundle:true,format:'iife',write:false,minify:true,
 loader:{'.glb':'binary','.gz':'binary'}})
 await page.route('http://127.0.0.1:5277/**',r=>r.request().url().endsWith('.js')?
  r.fulfill({body:Buffer.from(code.outputFiles[0].contents),contentType:'text/javascript'}):
  r.fulfill({body:'<!doctype html><style>body{margin:0;background:#293b50}canvas{display:block;width:384px;height:384px}</style><canvas></canvas><script src="room.js"></script>',contentType:'text/html'}))
 await page.goto('http://127.0.0.1:5277/')
 await page.evaluate(()=>window.started)
 const data=await page.evaluate(({actors,grid,epic})=>{
  const {columns,rows,side}=grid
  const sheet=document.createElement('canvas')
  sheet.width=columns*side;sheet.height=rows*side
  const ctx=sheet.getContext('2d',{willReadFrequently:true})
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
  const colors=['#739c96','#d5b375','#86a6b8','#c78976','#95a8aa','#a2b484']
  const samples=new Map()
  let closest=Infinity,pair
  for(const [i,{id,cfg}] of actors.entries()){
   const q=room.pro=person(room.scene,{...cfg,portrait:true,onPitch:true})
   const head=q?.faceParts.find(p=>p.name==='head')
   if(!head||q.identity.seed!==id||head.userData.metaId!==(epic?String(id):undefined)||samples.has(id))
    throw Error('Wrong portrait model for '+id)
   q.motion.glance=0;q.motion.dip=.006
   q.faceControls?.(.23+(id%5)*.078,0,0,.02)
   room.view('head',.068*(id%7-3));room.zoom=1.1
   room.scene.background=new Color(colors[id%colors.length])
   room.draw(0,true)
   const x=i%columns*side,y=Math.floor(i/columns)*side
   ctx.drawImage(room.canvas,x,y,side,side)
   const pixels=ctx.getImageData(x+side/2-21,y+side/2-22,42,48).data
   const values=[]
   for(let h=0;h<48;h+=3)for(let u=0;u<42;u+=3){
    const k=4*(42*h+u)
    values.push((pixels[k]+2*pixels[k+1]+pixels[k+2])/4)
   }
   if(Math.max(...values)-Math.min(...values)<15)throw Error('Empty portrait '+id)
   for(const [other,row] of samples){
    const diff=values.reduce((sum,v,k)=>sum+Math.abs(v-row[k]),0)/values.length
    if(diff<closest){closest=diff;pair=[id,other]}
   }
   samples.set(id,values)
   q.root.removeFromParent()
   q.root.traverse(o=>{
    if(!o.isMesh)return
    o.skeleton?.dispose()
    if(!o.material.map?.userData.keep)o.material.map?.dispose()
    o.material.dispose();o.geometry.dispose()
   })
  }
  if(closest<2)throw Error('Repeated portraits '+pair.join(', '))
  room.dispose()
  return {png:sheet.toDataURL().split(',')[1],pair,closest}
 },{actors:people.map(p=>({id:p.id,cfg:portraitCast(p)})),grid:portraitGrid,epic})
 const png=Buffer.from(data.png,'base64')
 const dir=process.argv.includes('--proof')?'tests/captures/portraits':'art'
 if(!process.exitCode){
  mkdirSync(dir,{recursive:true})
  writeFileSync(dir+'/'+target+'.png',png)
 }
 console.log(target,people.length,'portraits ·',png.length,'bytes · closest pair',data.pair,data.closest)
}finally{await browser.close()}
