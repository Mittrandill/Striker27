import {played,clockText} from './match-time.js'
import {aisleFittings,screenFrame} from './arena-fittings.js'
import {stewards} from './venue-crew.js'
import {goalCamera} from './goal-camera.js'
import {T,box,beam,poster,canvasMat,flat,quality,finish} from './engine.js'
import {tacticsBoard} from './touchline-board.js'
import {teamTunnel} from './team-tunnel.js'
import {dugoutKit} from './touchline-kit.js'
import {benchCover} from './touchline-seats.js'
import {diodes,scoreFace,bannerPrint} from './arena-graphics.js'
import {clubEmblem} from './club-emblems.js'
import {clubs} from './data.js'

const rail='#92a7ac',steel='#354958',navy='#101c2a'
const dark='#091522'

// A single texture feeds every pitchside panel, including goal celebrations.
function paintPanels(ctx,team,venue){
 ctx.fillStyle=team?team[2]:dark
 ctx.fillRect(0,0,2048,112)
 ctx.fillStyle=team?team[3]:'#bdff36'
 ctx.fillRect(0,0,1024,112)
 ctx.textAlign='center'
 ctx.font='italic 900 72px Arial'
 ctx.fillStyle=team?team[2]:navy
 ctx.fillText(team?team[0].toLocaleUpperCase('tr-TR'):'S T R I K E R   27',512,82,935)
 ctx.fillStyle=team?team[3]:'#ffffff'
 ctx.fillText(team?'G O L !':venue,1536,82,945)
 if(team)for(const dir of [-1,1]){
  for(let j=0;j<3;j++){
   const x=1536+dir*(271+68*j)
   ctx.beginPath()
   ctx.moveTo(x,0);ctx.lineTo(x-dir*43,56);ctx.lineTo(x,112)
   ctx.lineTo(x+dir*30,112);ctx.lineTo(x-dir*13,56);ctx.lineTo(x+dir*30,0)
   ctx.fill()
  }
 }
 ctx.fillStyle='#00000022'
 for(let y=0;y<112;y+=4)ctx.fillRect(0,y,2048,1)
}

// Both end screens share one texture, updated only on score or clock changes.
export function scoreboards(m){
 const home=clubs[m.c.club],away=clubs[m.foe]
 const screen=diodes(canvasMat(1024,288,()=>{}),1248,351)
 const backdrop=scoreFace(home,away)
 const board=diodes(canvasMat(2048,112,()=>{}),1688,86)
 const canvas=screen.map.image,ctx=canvas.getContext('2d')
 let last,shown
 function update(review){
  const [a,b]=review?.score??m.result.score
  const minute=review?.minute??played(m)
  const goal=review?review.clip.kind==='goal'&&review.clock>=review.clip.time:m.clock-m.goalTime<3.5
  const team=goal?((review?.clip.side??m.goalSide)?away:home):null
  if(shown!==team){
   shown=team
   paintPanels(board.map.image.getContext('2d'),team,m.isAway?away[0].toLocaleUpperCase('tr-TR'):'A Z U R E    A R E N A')
   board.map.needsUpdate=true
  }
  const clock=team?'GOL!':clockText(minute)
  const half=review?(review.clip.half??(minute<=45?1:2)):m.stoppage.half
  const added=half===1?m.result.addedFirst:m.result.added
  const period=m.over&&!review?'MAÇ SONU':m.interval>0&&!review?'DEVRE ARASI':
   minute>=half*45&&added?'İLAVE SÜRE   +'+added:half+'. DEVRE'
  const value=a+'   –   '+b,stamp=value+clock+period+(team?.[1]||'')
  if(last===stamp)return
  last=stamp
  ctx.drawImage(backdrop,0,0)
  ctx.textAlign='center'
  ctx.font='900 141px Arial';ctx.fillStyle='#ffffff';ctx.fillText(value,512,144,416)
  if(team){ctx.fillStyle=team[2];ctx.fillRect(262,171,500,117)}
  ctx.font='bold 63px monospace';ctx.fillStyle=team?team[3]:'#adf7da';ctx.fillText(clock,512,237)
  if(!team){
   ctx.font='bold 19px Arial';ctx.fillStyle='#b8c8d4'
   ctx.fillText(period,512,271)
  }
  screen.map.needsUpdate=true
 }
 update()
 return {screen,board,update}
}

function ribbon(team,section,visitorGame){
 return canvasMat(2048,80,(c,w,h)=>{
  c.fillStyle=dark;c.fillRect(0,0,w,h)
  c.fillStyle=team[2];c.fillRect(512,0,1024,h)
  c.fillStyle=team[3];c.fillRect(512,0,8,h);c.fillRect(1528,0,8,h)
  c.font='italic 900 54px Arial';c.textAlign='center'
  c.fillText(team[0].toLocaleUpperCase('tr-TR'),1024,59,890)
  clubEmblem(c,team,578,40,68)
  clubEmblem(c,team,1472,40,68)
  c.fillStyle='#d9e4e4';c.font='bold 38px Arial'
  const city=visitorGame?team[5].toLocaleUpperCase('tr-TR'):'A Z U R E    A R E N A'
  c.fillText(section%2?city:'T E K   Y Ü R E K',256,53,470)
  c.fillText('S T R I K E R   2 7',1792,53)
  c.fillStyle='#00000026'
  for(let i=1;i<h;i+=4)c.fillRect(0,i,w,1)
 })
}

// The leading edge is fixed to a pole. The free edge has the most
// displacement. Instance offsets and wave phase stay on the GPU.
function flags(side,d,half,team){
 const g=new T.PlaneGeometry(2.28,1.26,21,7)
 g.translate(1.14,0,0)
 const mat=bannerPrint(team)
 mat.side=T.DoubleSide
 const clock={value:0}
 mat.onBeforeCompile=s=>{
  s.uniforms.clock=clock
  s.vertexShader='uniform float clock; varying float shade;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float t=clock*3.9+instanceMatrix[3].x;
   float u=t-position.x*3.+position.y*1.26;
   float ripple=sin(u)+.33*sin(t*1.7-position.x*5.);
   transformed.z+=uv.x*(.34*ripple+.29);
   transformed.y+=uv.x*(.15*sin(t-.86*position.x)-.24);
   transformed.x*=.9+.035*ripple;
   shade=.738+.234*cos(u)+.071*sin(19.*uv.x+4.*uv.y-t*1.72);
  `)
  s.fragmentShader='varying float shade;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    diffuseColor.rgb*=shade;
  `)
 }
 const flags=new T.InstancedMesh(g,mat,8)
 const transform=new T.Matrix4()
 let count=0
 for(let i=-3;i<=3;i++){
  const x=i*12.5+3.8
  if(Math.abs(x)>half-4)continue
  const k=i%2===0?0:1,z=-d-3.18-k*7.35,y=2.45+k*7.15
  beam(side,[x,y,z],[x,y+3.42,z],.033,rail)
  flags.setMatrixAt(count++,transform.makeTranslation(x,y+2.69,z))
 }
 flags.count=count;side.add(flags)
 return clock
}

export function tiers(side,d,j,club,screen,visitorGame){
 const other=j%2?59:39.5
 const strip=ribbon(club,j,visitorGame)
 const exits=aisleFittings(side,j)
 function terraceWall(row,w,h,d,y,z,m){
  if(j!==1||row)return box(side,w,h,d,0,y,z,m)
  const span=.5*w-2.671
  for(const s of [-1,1])box(side,span,h,d,(2.671+.5*span)*s,y,z,m)
 }
 box(side,2*other+52,4.2,1,0,23.7,-d-25.6,navy)
 terraceWall(0,2*other+9,1.5,1.1,.61,-d-3.92,steel)
 for(let i=-5;i<=5;i++){
  const u=i*(other+23)/5
  box(side,1.67,.16,.32,u,24.09,-d-25,flat('#ffd7a1',1.48))
  beam(side,[u,23.11,-d-25],[u,25.53,-d-20],.115,rail)
 }
 for(let k=0;k<3;k++){
  const half=other+3.95+k*7.35,y=2.45+k*7.15,z=-d-3.95-k*7.35
  const w=2*half
  terraceWall(k,w,1.54,1,y-.85,z+.14,navy)
  terraceWall(k,w,.12,1.35,y-.09,z+.21,steel)
  terraceWall(k,w,.057,.066,y+.899,z+.56,rail)
  terraceWall(k,w,.028,.032,y+.434,z+.56,steel)
  const count=Math.round(w/26)
  for(let i=0;i<count;i++){
   const x=-half+w*(i+.5)/count
   if(j===1&&!k&&Math.abs(x)<2.701+w/(2*count))continue
   poster(side,w/count-.045,.86,x,y-.67,z+.66,strip)
  }
  for(let i=-Math.floor((half-1)/12.5);i<=(half-1)/12.5;i++){
   const x=i*12.5
   if(j===1&&!k&&!i)continue
   // Stair treads split the blocks, with inset exits and illuminated lintels.
   exits.build(i,k,x,y,z)
   box(side,1.71,.13,8.82,x,y+2.513,z-3.33,'#677481').rotation.x=.70
   box(side,1.66,1.84,1,x,y+.58,z-.39,dark)
   box(side,1.84,.1,1.11,x,y+1.51,z-.38,flat('#ffd499',1.22))
   for(const s of [-1,1]){
    beam(side,[x+.76*s,y+1.58,z-.9],[x+.76*s,y+6.4,z-6.61],.04,rail,5)
    box(side,.1,1.67,.68,x+s*.879,y+.64,z-.12,steel)
   }
   for(let n=-2;n<=2;n++)box(side,.05,.969,.052,x+n*2.5,y+.432,z+.56,steel)
  }
 }
 exits.complete()
 if(j%2===0){
  screenFrame(side,-d-2.18)
  box(side,14.9,4.53,.83,0,20.89,-d-2.18,navy)
  poster(side,14.4,4.05,0,20.89,-d-1.736,screen)
  for(const s of [-1,1])beam(side,[s*5,22,-d-2.18],[s*5,25.76,-d-2.18],.13,steel)
 }
 return flags(side,d,other,club)
}

export function pitchside(side,d,j,m,cameras){
 const length=j%2?115:76
 box(side,length,.13,2.83,0,.025,-d-1.6,finish('brushed','#556573',length/3.8,.843))
 stewards(side,length,d,j)
 if(j%2===0&&quality)for(const s of [-1,1])cameras.push(goalCamera(side,s*7.5,-d+2.1,j===2,j+(s>0?2:1)))
 if(j!==1)return
 const boards=[m.c.club,m.foe].map((id,index)=>{
  const team=clubs[id]
  const bench=benchCover(side,index?11:-11,-d+2.61,team)
  dugoutKit(bench,index,team)
  return tacticsBoard(bench,team,index,m)
 })
 teamTunnel(side,d,m)
 for(const s of [-1,1]){
  box(side,11,.017,.067,s*11,.021,-d+4.18,'#ecefe4')
  for(const t of [-1,1]){
   for(let k=0;k<5;k++)box(side,.067,.017,.432,s*11+t*5.478,.021,-d+.791+k*.732,'#ecefe4')
  }
 }
 return ()=>{for(const redraw of boards)redraw()}
}
