import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
import {createCareer} from '../src/career.js'

// First three use the match's own camera. The others follow places on
// the same field without moving a player, goal or the ball for the photo.
const shots={
 pressClose:[[-7.748,1.175,-55.818,-7.477,1.14,-56.839]],
 standLamp:[[8.331,0.879,56.112,7.533,1.081,56.936],0,1278],
 lensLook:[[7.438,1.213,-55.958,7.438,1.137,-56.891]],
 lensWake:[[6.329,1.194,55.581,7.54,1.09,56.895]],
 pressLow:[[-8.528,0.392,55.804,-7.574,0.68,56.924]],
 crewBox:[[20.71,1.588,-58.246,20.318,1.387,-60.118]],
 crewEyes:[[20.456,1.562,-59.254,20.302,1.559,-60.247]],
 crewRound:[[36.851,1.487,6.22,40.783,1.166,5.996]],
 crewBack:[[-32.27,1.452,27.132,-40.546,1.315,25.769]],
 northExit:[[0.036,4.002,-60.351,-0.004,3.614,-62.646]],
 fenceGlass:[[14.817,3.53,-61.751,11.467,3.69,-62.85]],
 fenceFar:[[-25.94,6.921,59.637,-25.35,4.637,64.67]],
 goalSteps:[[19.55,1.172,-56.71,20.744,0.81,-59.668]],
 topEdge:[[3.712,23.892,57.314,6.18,22.18,61.485]],
 homeFlag:[[-4.891,5.184,59.174,-4.913,5.153,62.268]],
 awayFlag:[[4.61,5.181,-59.618,4.797,5.085,-62.194]],
 scoreHost:[[0.297,20.483,50.101,0,20.832,60.311]],
 boardMatch:[[3.701,0.719,-57.63,3.432,0.456,-59.126]],
 sideWall:[[6.35,1.799,-57.181,10.32,1.871,-62.155]],
 ourBanner:[[0.78,2.31,58.153,2.97,1.965,62.05]],
 scoreLight:[[0.014,20.687,51.412,0.01,20.819,60.691],0,1312,3,1,"goal",1.25],
 wholeStadium:[[-16.373,1.761,-30.757,-4.613,6.45,-59.64]],
 scoreField:[[-12.77,2.59,-38.632,5.64,11.7,-61.833],0,1297,0,1,"visitor",1.036],
 homeRoar:[[19.45,3.426,60.298,19.64,3.237,63.134],0,1327,0,1,"goal",0.89],
 visitorRoar:[[6.5,3.563,-59.252,6.55,3.463,-63.389],0,1281,0,1,"visitor",1.242],
 highScarf:[[-11.452,3.52,59.579,-7.66,3.612,62.939],0,947,0,1,"goal",1.18],
 nearCheer:[[19.335,3.8,61.372,19.731,3.637,62.972]],
 homeRoarWide:[[11.5,2.24,42.113,1.539,8.46,60.34],0,1303,0,1,"goal",0.93],
 visitorScreen:[[7.48,15.28,47.1,0.08,20.821,60.637],0,1271,0,1,"visitor",1.48],
 standKicks:[[5.7,1.811,-47.3,1.21,2.311,-61.15],0,876,0,1,"visitor",0.851],
 hood:[[6.5,3.563,-59.252,6.55,3.463,-63.389]],
 homeNear:[[-8.656,2.875,57.773,-5.23,4.211,63.884]],
 cheers:[[19.45,3.426,60.298,19.64,3.237,63.134]],
 homeScarf:[[-11.452,3.52,59.579,-7.66,3.612,62.939]],
 frontSeat:[[3.789,3.9,-60.727,6.015,3.427,-63.641]],
 turnSeat:[[-37.623,2.813,-7.077,-43.496,3.693,-6.148]],
 floodFans:[[6.5,3.553,-59.262,6.55,3.463,-63.389],0,1264],
 blockCam:[[14.142,3.217,-52.58,16.49,3.622,-62.14]],
 flagBlock:[[21.32,7.46,53.835,18.12,13.76,67.297]],
 visitorAisle:[[0.139,4.61,-57.458,0.01,4.283,-64.549]],
 scoreBox:[[-6.12,14.27,-44.44,0.08,20.821,-60.637]],
 scoreBoxNight:[[7.48,15.28,47.1,0.08,20.821,60.637],0,1271],
 crowdWide:[[18.29,10.147,19.112,-21.33,6.237,59.247]],
 fanEyes:[[37.02,3.517,24.899,43.11,3.511,21.552]],
 camLeft:[[-6.536,1.36,-55.462,-7.54,0.981,-56.935]],
 camStand:[[8.035,1.209,55.698,7.58,1.127,56.969]],
 security:[[18.94,1.58,-57.451,20.441,1.357,-60.949]],
 safety:[[22.829,1.767,-58.199,20.716,1.435,-59.841]],
 netStrand:[[2.82,1.62,53.79,3.4,1.669,54.571]],
 rearPole:[[4.633,0.816,55.271,3.538,0.647,54.198]],
 frameClip:[[3.206,2.184,53.421,3.592,2.374,52.453]],
 postBase:[[3.173,0.272,51.977,3.662,0.134,52.568]],
 netRoof:[[-2.517,1.69,53.369,-0.822,2.363,54.1]],
 throughGoal:[[-1.535,1.622,56.792,1.11,1.37,51.32]],
 coolNet:[[-1.535,1.622,56.792,1.11,1.37,51.32],0,1270,3],
 flagCloth:[[-33.376,1.45,51.761,-34.17,1.328,52.484]],
 hotCloth:[[-33.376,1.45,51.761,-34.17,1.328,52.484],0,1207,3],
 flagSide:[[34.896,0.618,53.483,34.058,1.468,52.487]],
 flagDay:[[32.922,1.67,-51.45,34.069,0.837,-52.464]],
 flagRain:[[32.922,1.67,-51.45,34.069,0.837,-52.464],0,1291,3],
 walk0:[null,0,807,0,1,"ceremony",0.06],
 walkNight0:[null,0,1253,0,1,"ceremony",0.06],
 walk1:[null,0,807,0,1,"ceremony",0.45],
 walkNight1:[null,0,1253,0,1,"ceremony",0.45],
 walk2:[null,0,807,0,1,"ceremony",1.02],
 walkNight2:[null,0,1253,0,1,"ceremony",1.02],
 walk3:[null,0,807,0,1,"ceremony",1.74],
 walkNight3:[null,0,1253,0,1,"ceremony",1.74],
 walk4:[null,0,807,0,1,"ceremony",1.921],
 walkNight4:[null,0,1253,0,1,"ceremony",1.921],
 walk5:[null,0,807,0,1,"ceremony",2.032],
 walkNight5:[null,0,1253,0,1,"ceremony",2.032],
 walk6:[null,0,807,0,1,"ceremony",2.561],
 walkNight6:[null,0,1253,0,1,"ceremony",2.561],
 walk7:[null,0,807,0,1,"ceremony",3.463],
 walk8:[null,0,807,0,1,"ceremony",4.627],
 walk9:[null,0,807,0,1,"ceremony",5.64],
 walk10:[null,0,807,0,1,"ceremony",7.57],
 walk11:[null,0,807,0,1,"ceremony",9.255],
 walk12:[null,0,807,0,1,"ceremony",10.69],
 tube:[[-37.141,1.422,-0.378,-43.55,1.51,0.258]],
 tunnelOut:[[-45.519,1.351,1.091,-37.91,1.412,0.028]],
 tunnelGames:[[-46.419,1.351,-0.847,-37.91,1.412,0.028],0,1257],
 tunnelAir:[[-42.553,1.451,0.881,-47.12,1.453,-0.294]],
 tunnelNightWide:[[-30.051,2.524,-0.256,-39.41,1.475,0.148],0,1291],
 doorBay:[[-38.88,1.584,0.418,-40.5,1.473,-1.764]],
 portal:[[-32.35,1.675,0.132,-38.71,1.873,-0.159]],
 tubeField:[[-47.32,1.741,0.019,-32.781,1.743,0.019],0,1250],
 boardHome:[[-35.86,1.347,6.155,-36.978,1.143,6.005]],
 boardSwitch:[[-35.86,1.347,6.155,-36.978,1.143,6.005]],
 boardVisitors:[[-35.776,1.23,-6.37,-36.978,1.12,-6.015]],
 stuff:[[-34.862,0.751,14.169,-36.58,0.689,12.213]],
 bottles:[[-34.75,0.761,7.1,-36.119,0.392,7.742]],
 anatomy:[[-33.52,1.67,12.1,-36.917,1.144,12.869]],
 openSeats:[[-32.342,1.895,-11.412,-36.619,1.093,-11.471]],
 teamBench:[[-32.211,1.93,11.31,-36.512,1.143,10.631]],
 ourBench:[[-30.38,1.81,6.78,-36.74,1.32,11.38]],
 ourNight:[[-30.38,1.81,6.78,-36.74,1.32,11.38],0,1249],
 doc:[[-35.314,1.68,11.924,-37.22,1.239,12.881]],
 coach:[[-32.1,1.64,7.29,-35.75,1.46,8.91]],
 coachNight:[[-32.1,1.64,7.29,-35.75,1.46,8.91],0,1294],
 assistant:[[-34.73,1.51,8.149,-37.13,1.251,9.83]],
 physic:[[-34.21,0.712,15.84,-37.2,0.92,14.127]],
 guests:[[-31.82,1.23,-14.72,-37.74,1.021,-10.74]],
 waterBreak:[[-35.34,0.916,-10.82,-37,0.73,-11.771]],
 tactic:[[-35.4,1.41,-8.971,-37.4,1.367,-7.95]],
 onLine:[[-36.81,1.436,11.695,-32.471,1.621,10.282]],
 chairSide:[[-36.371,1.256,15.346,-37.184,0.929,11.055]],
 benchHigh:[[-21.446,8.324,27,-36.274,1.484,8.59]],
 benchFront:[[-32.459,1.432,13.491,-37,1.205,11.332]],
 dugoutDusk:[[-27.151,1.174,11.494,-37,1.5,11.164],0,1158],
 newsLive:[[-38.79,1.441,0.362,-32.34,2.16,0.17]],
 accessTunnel:[[-34.679,1.365,2.12,-39.74,1.488,0.391]],
 tunnelNight:[[-34.679,1.365,2.12,-39.74,1.488,0.391],0,1222],
 tunnelSide:[[-36.47,1.914,5.74,-38.974,1.28,-0.246]],
 doctorZone:[[-35.479,1.656,-0.471,-37.196,0.865,-3.972]],
 understudy:[[-32.956,1.612,-8.914,-36.75,1.251,-10.271]],
 kickoff:[null,0],
 broadcast:[null,1],
 head:[null,2],
 reverse:[[.31,1.63,-4.71,1.51,1.731,.74]],
 grassCam:[[1.842,.282,2.22,.414,.142,.374]],
 shoeCam:[[.284,.187,1.202,0,.242,-1.14]],
 lines:[[11.729,1.714,6.128,5.9,.731,-1.52]],
 stripes:[[26.38,4.2,35.2,-9,.123,38.4]],
 corners:[[-31.5,1.39,49.7,-33.61,.842,52.3]],
 box:[[7.61,2.521,34.583,-.55,1.4,51.82]],
 pads:[[-1.781,.471,48.993,2.791,1.08,52.7]],
 netCam:[[2.844,1.162,53.83,-1.33,1.59,45.31]],
 pressCam:[[18,2.51,56.42,0,.57,49]],
 homeEnd:[[11.5,2.24,42.113,1.539,8.46,60.34]],
 tierCam:[[-11.164,3.171,-58,7.341,5.7,-62.35]],
 flagCam:[[9.78,12.45,-68.89,-22.31,9.24,-67.01]],
 technical:[[.43,2.04,12.86,-38,2.067,-8.75]],
 bench:[[-32.14,1.61,-7.6,-37.22,1.385,-11.043]],
 passage:[[-30.19,2.47,.035,-39,1.9,.16]],
 angle:[[3.848,4.1,3.468,-2.757,.561,.537]],
 crest:[[23.541,18.81,-53.4,1.52,14.62,-64.42]],
 deck:[[48.363,14.93,12.84,17,4.23,-5.29]],
 cloudArena:[[31,3.04,3.72,-18.71,11.244,-32.44],0,958,2],
 sunset:[[6.541,2.23,15.91,-33.27,9.84,-11.48],0,1118],
 roof:[[-24.648,8.62,-35.78,-36,19.58,-49.34]],
 skyBox:[[17,17.13,-68,-8.31,13,-12.7]],
 stream:[[-5.03,33.378,37.175,2.341,3.762,-18]],
 wide:[[11.05,42.71,17.094,0,1.61,-4.72]],
 nightField:[[8.74,1.73,5.214,-2.681,1.928,-4.603],0,1279],
 nightBox:[[7.61,2.521,34.583,-.55,1.4,51.82],0,1258],
 nightSky:[[6.541,2.23,15.91,-33.27,9.84,-11.48],0,1257],
 litTurn:[[-4.827,.69,-2.818,-1.853,1.42,.5],0,1320],
 floodlight:[[26.43,9.41,46.13,14.76,22.37,63.57],0,1294],
 blueHour:[[-13.48,1.9,-28.35,15.136,5.419,-53.712],0,1170],
 turfRain:[[1.842,.282,2.22,.414,.142,.374],0,785,3,2],
 rainy:[[11.729,1.714,6.128,5.9,.731,-1.52],0,1241,3,2],
 snowGrass:[[1.842,.282,2.22,.414,.142,.374],0,699,5,3],
 snowField:[[-10.15,8.33,2.47,.224,1.63,-10.61],0,807,5,3],
 dayGoal:[[-5.33,1.93,-42.182,-.48,1.561,-52.648]],
 hero:[['me',1.273,1.68,-2.371,.09,1.36,.085]],
 heroLit:[['me',1.273,1.68,-2.371,.09,1.36,.085],0,1248],
 heroShadow:[['me',2.05,2.516,1.55,.081,.642,0],0,740],
 gloveSun:[[3.98,1.11,46.91,1.346,1.135,50.1],0,822,0,1,'save'],
 gloveNight:[[3.98,1.11,46.91,1.346,1.135,50.1],0,1298,0,1,'save'],
 handShade:[[1.762,4.1,47.016,1.171,.711,50.14],0,1295,0,1,'save'],
 handGround:[[4.16,1.84,49.1,1.532,.453,50.14],0,1301,0,1,'fall'],
 slideDay:[[2.641,1.31,-2.34,0,.431,.182],0,714,0,1,'slide'],
 slideRain:[[2.641,1.31,-2.34,0,.431,.182],0,1291,3,2,'slide'],
 spotShadows:[[.177,6.72,.63,.01,0,.44],0,1267],
 lampShoes:[['me',.717,.461,.943,.033,.179,.14],0,1302],
 footDay:[['me',.717,.461,.943,.033,.179,.14],0,735],
 arenaDawn:[[16.14,3.91,.98,3.38,.614,-1.02],0,484],
 longShadows:[[5.71,4.84,4.21,.09,1.08,.02],0,976],
 standsLit:[[18.13,3.98,-41.63,1.01,8.846,-62.07],0,1271],
 matchDark:[null,1,1305],matchDarkHead:[null,2,1305],
 heroShadowLit:[['me',2.05,2.516,1.55,.081,.642,0],0,1283],
 studStart:[[1.75,1.483,5.773,0,.112,3.12],0,828,5,3],
 studSnow:[[1.75,1.483,5.773,0,.112,3.12],0,828,5,3,'run'],
 studDry:[[1.75,1.483,5.773,0,.112,3.12],0,828],
 studWet:[[1.75,1.483,5.773,0,.112,3.12],0,818,3,2]
}

export async function arenaReview(page){
 const args=process.argv.slice(2)
 const list=args.filter(k=>Object.hasOwn(shots,k))
 const quick='kickoff broadcast head hero nightField rainy homeNear accessTunnel walkNight1 coachNight lampShoes snowGrass studDry studWet'.split(' ')
 const names=list.length?list:args.includes('--all')?Object.keys(shots):quick
 for(const key of names)assert.ok(Object.hasOwn(shots,key),'Missing arena view '+key)
 const key=args.find(a=>a.startsWith('set='))?.slice(4)||'arena'
 assert.match(key,/^[a-zA-Z0-9_-]+$/)
 const q=args.includes('--ultra')?2:args.includes('--low')?0:1
 const dir='tests/captures/lighting/'+key
 mkdirSync(dir,{recursive:true})
 const width=args.includes('--hd')?1920:args.includes('--mini')?960:1280
 const stats={quality:q,width,scenes:{}}
 await page.setViewportSize({width,height:width*9/16})
 await page.addInitScript(({c,q})=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:q,sound:false,adaptive:false,ceremony:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },{q,c:createCareer()})
 await page.reload()
 await page.locator('[data-act="quick"]').click()
 await page.locator('[data-act="startmatch"]').click()
 await page.waitForSelector('#score')
 await page.waitForSelector('#fade',{state:'hidden'})
 await page.waitForLoadState('networkidle')
 await page.evaluate(async()=>{
  const tick=requestAnimationFrame
  window.requestAnimationFrame=()=>0
  await new Promise(r=>tick(()=>tick(r)))
  const {field,match}=inspectTown()
  if(!field||!match)throw Error('Kickoff failed')
  if(field.intro!=null)inspectTown().action('skipFilm')
 })
 for(const name of names){
  const timing=args.includes('--measure')&&(list.length||['kickoff','broadcast','head','hero','nightField','rainy'].includes(name))
  const {img,data}=await page.evaluate(({shot,timing,name})=>{
   const {cam,match:m,field:f,draw,renderer:r,scene,T}=inspectTown()
   const [pose,mode=0,date=812,sky=0,season=1,test,seconds]=shot
   const c=m.c
   const formation=m.formations[0]
   if(name==='boardSwitch')m.formations[0]=formation===3?1:3
   Object.assign(c,{date,climate:{season,sky,time:-1}})
   const w=f.weather.climate
   w.reset(c);Object.assign(w,{age:4,lightning:0,windOffset:.5})
   m.cam=mode
   if(mode===2){m.viewYaw=m.me.face;m.viewTilt=0;m.manualUntil=m.clock+.48}
   const goaltender=m.players.find(p=>!p.j&&!p.side)
   const player=test==='slide'||test==='run'?m.me:goaltender
   const old={...player},before={...m.ball},state=[m.owner,m.clock,m.awaiting]
   const cheers=test==='goal'||test==='visitor',last=[m.goalTime,m.goalSide,f.reaction]
   if(cheers){
    m.clock=m.goalTime=23
    m.goalSide=test==='visitor'?1:0
    m.result.score[m.goalSide]++
    m.clock+=seconds
    f.reaction={kind:'goal',at:m.goalTime,side:m.goalSide,weight:1,drama:.729}
   }
   if(test==='run'){
    m.owner=null;m.awaiting=false
    const marks=f.arena.wear.map
    for(let i=0;i<43;i++){
     m.clock+=.051
     Object.assign(player,{x:0,z:8.6-.267*i,vx:0,vz:-5.23,face:Math.PI})
     if(i===15)m.act(player,'slide',.899,{foot:1,wind:.046})
     if(i===33)player.action=null
     f.move(.051,true)
     scene.updateMatrixWorld(true)
     scene.onBeforeRender(r,scene,cam,null)
    }
    const imprints=marks.image.data.filter(n=>n>11).length
    if(imprints<28||imprints>2200)throw Error('Stud marks '+imprints)
   }else if(test==='slide'){
    m.act(player,'slide',.88,{foot:-1,wind:.04})
    m.clock+=.29
    Object.assign(m.ball,{x:.11,z:-.677})
   }else if(test==='save'||test==='fall'){
    const {commitDive,advanceSave}=inspectTown()
    m.owner=null
    Object.assign(player,{x:0,z:50.19,vx:0,vz:0})
    Object.assign(m.ball,{x:1.653,y:1.21,z:44.627,vx:.86,vy:1.92,vz:18})
    commitDive(m,player,.297)
    if(!player.save)throw Error('No dive')
    m.clock+=test==='save'?player.save.contact:player.save.land+.084
    advanceSave(m,player,1/60)
    Object.assign(m.ball,{x:player.x+player.save.handX,y:player.save.handY,z:player.z-player.save.handZ})
   }
   function frame(i){
    f.move(cheers?.148:1/60,true)
    if(test==='ceremony'){
     f.intro=seconds-1/60
     inspectTown().ceremony(f,1/60)
     if(m.clock!==state[1])throw Error('Match clock changed during the walkout')
    }
    if(pose){
     const a=pose[0]==='me'?pose.slice(1).map((n,i)=>n+[m.me.x,0,m.me.z][i%3]):pose
     cam.position.set(...a.slice(0,3))
     cam.lookAt(...a.slice(3))
     if(f.arena.turf&&cam.position.y<=3.32)f.arena.turf.userData.center.set(cam.position.x,cam.position.z)
    }
    cam.updateMatrixWorld(true)
   }
   for(let i=0;i<6;i++)frame(i)
   draw()
   let tv=0,close=0
   scene.traverse(o=>{
    if(/^Tribün [0-3]$/.test(o.name)&&o.geometry.attributes.position.count>270)close++
    if(!o.name.startsWith('Yayın kamerası '))return
    const ray=o.getWorldDirection(new T.Vector3())
    const aim=f.ball.position.clone().sub(o.getWorldPosition(new T.Vector3())).normalize()
    if(aim.dot(ray)<.999)throw Error('Broadcast camera turned away from the ball')
    tv++
   })
   if(tv!==(f.arena.cameras?.length||0))throw Error('Missing broadcast kit')
   if(f.arena.cameras&&['kickoff','broadcast'].includes(name)&&close)throw Error('Unneeded close rows')
   if(f.arena.cameras&&['hood','homeFlag','cheers'].includes(name)&&!close)throw Error('Missing close rows')
   const gl=r.getContext(),buf=new Uint8Array(4)
   const wait=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf)
   r.info.autoReset=false;r.info.reset()
   draw()
   const data={tv,close,calls:r.info.render.calls,triangles:r.info.render.triangles,programs:r.info.programs.length,...r.info.memory,
    cam:[...cam.position.toArray(),...cam.getWorldDirection(new T.Vector3()).toArray()],player:[m.me.x,m.me.z],time:m.clock,poses:scene.children.find(o=>o.name.startsWith('Stadium · boot'))?.geometry.instanceCount}
   const img=r.domElement.toDataURL('image/jpeg',.965).split(',')[1]
   if(timing){
    const ms=[]
    for(let i=0;i<5;i++){
     wait()
     const t=performance.now()
     for(let j=0;j<12;j++){frame(j);draw(10000+(i*12+j)*1000/60,false)}
     wait()
     ms.push(+((performance.now()-t)/12).toFixed(2))
    }
    data.ms=ms.sort((a,b)=>a-b)[2];data.laps=ms
   }
   if(test==='ceremony'){
    f.intro=null
    f.ball.visible=f.shadow.visible=true
    for(const o of [...f.humans,...f.officials])o.root.visible=true
   }else if(test){
    for(const key in player)if(!Object.hasOwn(old,key))delete player[key]
    Object.assign(player,old);Object.assign(m.ball,before)
    m.owner=state[0];m.clock=state[1];m.awaiting=state[2]
    if(cheers){
     m.result.score[m.goalSide]--
     m.goalTime=last[0];m.goalSide=last[1];f.reaction=last[2]
     for(const u of f.arena.fans)u.cheer.value=0
    }
   }
   if(data.poses!=null&&test!=='ceremony'&&data.poses<(date>1200?880:20))throw Error('Missing contact shadows '+data.poses)
   m.formations[0]=formation
   r.info.autoReset=true
   if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())throw Error('WebGL error in arena')
   return {img,data}
  },{shot:shots[name],timing,name})
  assert.ok(img.length>22000,'Blank match capture '+name)
  console.log(name,data.calls,data.triangles,data.ms||'')
  writeFileSync(dir+'/'+name+'.jpg',Buffer.from(img,'base64'))
  stats.scenes[name]=data
  writeFileSync(dir+'/stats.json',JSON.stringify(stats,null,2))
 }
 console.log(dir,names.length+' views')
}
