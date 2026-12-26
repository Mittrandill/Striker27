import {T,box,beam,poster,canvasMat,flat,ell,quality,group,batch,random} from './engine.js'
import {clubs} from './data.js'

const rail='#92a7ac',steel='#354958',navy='#101c2a'
const dark='#091522'
const pad=n=>String(n).padStart(2,'0')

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
 const screen=canvasMat(1024,288,()=>{})
 const board=canvasMat(2048,112,()=>{})
 const canvas=screen.map.image,ctx=canvas.getContext('2d')
 let last,shown
 function update(review){
  const [a,b]=review?.score??m.result.score
  const minute=review?.minute??m.minute
  const goal=review?review.clip.kind==='goal'&&review.clock>=review.clip.time:m.clock-m.goalTime<3.5
  const team=goal?((review?.clip.side??m.goalSide)?away:home):null
  if(shown!==team){
   shown=team
   paintPanels(board.map.image.getContext('2d'),team,m.isAway?away[0].toLocaleUpperCase('tr-TR'):'B O Ğ A Z    A R E N A')
   board.map.needsUpdate=true
  }
  const clock=team?'GOL!':pad(Math.floor(minute))+':'+pad(Math.floor(minute%1*60))
  const value=a+'   –   '+b,stamp=value+clock
  if(last===stamp)return
  last=stamp
  ctx.fillStyle=dark;ctx.fillRect(0,0,1024,288)
  ctx.textAlign='center'
  for(const [team,x] of [[home,0],[away,762]]){
   ctx.fillStyle=team[2];ctx.fillRect(x,0,262,288)
   ctx.fillStyle=team[3];ctx.fillRect(x,0,262,12)
   ctx.font='900 88px Arial';ctx.fillText(team[1],x+131,174)
  }
  ctx.font='900 148px Arial';ctx.fillStyle='#ffffff';ctx.fillText(value,512,155,422)
  if(team){ctx.fillStyle=team[2];ctx.fillRect(262,175,500,113)}
  ctx.font='bold 76px monospace';ctx.fillStyle=team?team[3]:'#adf7da';ctx.fillText(clock,512,251)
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
  c.fillStyle='#d9e4e4';c.font='bold 38px Arial'
  const city=visitorGame?team[5].toLocaleUpperCase('tr-TR'):'B O Ğ A Z    A R E N A'
  c.fillText(section%2?city:'T E K   Y Ü R E K',256,53,470)
  c.fillText('S T R I K E R   2 7',1792,53)
  c.fillStyle='#00000026'
  for(let i=1;i<h;i+=4)c.fillRect(0,i,w,1)
 })
}

// The leading edge is fixed to a pole. The free edge has the most
// displacement. Instance offsets and wave phase stay on the GPU.
function flags(side,d,half,team){
 const g=new T.PlaneGeometry(2.28,1.26,10,3)
 g.translate(1.14,0,0)
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{clock:{value:0},primary:{value:new T.Color(team[2])},accent:{value:new T.Color(team[3])}},
  vertexShader:`
   uniform float clock;
   varying vec2 coord;
   varying float shade;
   void main(){
    vec3 v=position;
    float t=clock*3.9+instanceMatrix[3].x;
    float ripple=sin(t-v.x*3.+v.y*1.26)+.33*sin(t*1.7-v.x*5.);
    v.z+=uv.x*(.34*ripple+.29);
    v.y+=uv.x*(.15*sin(t-.86*v.x)-.24);
    v.x*=.9+.035*ripple;
    shade=.74+.22*cos(t-v.x*3.+v.y*1.26);
    coord=uv;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(v,1.);
   }`,
  fragmentShader:`
   varying vec2 coord;
   varying float shade;
   uniform vec3 primary,accent;
   void main(){
    float stripe=step(abs(coord.y-.5),.117);
    gl_FragColor=vec4(mix(primary,accent,stripe)*shade,1.);
    #include <colorspace_fragment>
   }`
 })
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
 return mat.uniforms.clock
}

export function tiers(side,d,j,club,screen,visitorGame){
 const other=j%2?59:39.5
 const strip=ribbon(club,j,visitorGame)
 box(side,2*other+52,4.2,1,0,23.7,-d-25.6,navy)
 box(side,2*other+9,1.5,1.1,0,.61,-d-3.92,steel)
 for(let i=-5;i<=5;i++){
  const u=i*(other+23)/5
  box(side,1.67,.16,.32,u,24.09,-d-25,flat('#ffd7a1',1.48))
  beam(side,[u,23.11,-d-25],[u,25.53,-d-20],.115,rail)
 }
 for(let k=0;k<3;k++){
  const half=other+3.95+k*7.35,y=2.45+k*7.15,z=-d-3.95-k*7.35
  const w=2*half
  box(side,w,1.54,1,0,y-.85,z+.14,navy)
  box(side,w,.12,1.35,0,y-.09,z+.21,steel)
  box(side,w,.057,.066,0,y+.58,z+.56,rail)
  const count=Math.round(w/26)
  for(let i=0;i<count;i++)poster(side,w/count-.045,.86,-half+w*(i+.5)/count,y-.67,z+.66,strip)
  for(let i=-Math.floor((half-1)/12.5);i<=(half-1)/12.5;i++){
   const x=i*12.5
   // Stair treads split the blocks, with inset exits and illuminated lintels.
   box(side,1.71,.13,8.82,x,y+2.76,z-3.33,'#677481').rotation.x=.70
   box(side,1.66,1.84,1,x,y+.58,z-.39,dark)
   box(side,1.84,.1,1.11,x,y+1.51,z-.38,flat('#ffd499',1.22))
   for(const s of [-1,1]){
    beam(side,[x+.76*s,y+1.58,z-.9],[x+.76*s,y+6.4,z-6.61],.04,rail,5)
    box(side,.1,1.67,.68,x+s*.879,y+.64,z-.12,steel)
   }
   for(let n=-2;n<=2;n++)box(side,.05,.65,.052,x+n*2.5,y+.25,z+.56,steel)
  }
 }
 if(j%2===0){
  box(side,14.9,4.53,.83,0,20.89,-d-2.18,navy)
  poster(side,14.4,4.05,0,20.89,-d-1.736,screen)
  for(const s of [-1,1])beam(side,[s*5,22,-d-2.18],[s*5,25.76,-d-2.18],.13,steel)
 }
 return flags(side,d,other,club)
}

function shelter(side,x,z,team){
 const p=group(side)
 p.position.set(x,0,z)
 box(p,8,.13,2.22,0,.04,0,steel)
 box(p,8,2.07,.14,0,1.08,-.92,navy)
 box(p,8.22,.16,2.21,0,2.15,0,steel)
 box(p,8.26,.17,.06,0,2.13,1.12,team[2])
 box(p,8.26,.039,.06,0,2.02,1.12,flat(team[3],1.4))
 for(let i=-4;i<=4;i++){
  const u=i*.831
  box(p,.66,.18,.62,u,.55,0,team[2],.06)
  box(p,.61,.93,.18,u,1,-.28,team[2],.075).rotation.x=-.135
  box(p,.51,.12,.21,u,1.36,-.33,team[3])
  box(p,.26,.41,.35,u,.32,0,steel)
  if(i!==0&&i!==3){
   const skin=['#b78057','#d5a375','#6c432f'][(i+4)%3]
   const bib=i<0?'#eda04a':team[2]
   ell(p,.205,.364,.152,u,1.01,.012,bib,7)
   ell(p,.121,.151,.118,u,1.469,.083,skin,7)
   ell(p,.126,.088,.12,u,1.561,.065,dark,7)
   for(const s of [-1,1]){
    beam(p,[u+.086*s,.718,0],[u+.146*s,.593,.41],.096,navy)
    beam(p,[u+.146*s,.593,.41],[u+.146*s,.22,.43],.069,team[2])
    ell(p,.083,.066,.146,u+.146*s,.203,.485,rail,6)
    beam(p,[u+.162*s,1.221,0],[u+.239*s,.94,.242],.068,bib)
    beam(p,[u+.239*s,.94,.242],[u+.104*s,.789,.385],.049,skin)
   }
  }
 }
 for(const s of [-1,1]){
  box(p,.08,2,1.9,s*3.94,1.11,0,navy)
  box(p,.11,2.12,.09,s*3.94,1.11,1,rail)
 }
 batch(p)
}

function steward(p,x,z,i){
 const skin=['#bd8b67','#9e714d','#794f3c'][i%3]
 const y=random(i*15)*.08
 for(const s of [-1,1]){
  box(p,.136,.82+y,.16,x+s*.113,.47,z,steel)
  box(p,.153,.12,.26,x+s*.113,.067,z+.04,dark)
  beam(p,[x+s*.18,1.375+y,z],[x+s*.247,1.04+y,z+.031],.074,navy)
  beam(p,[x+s*.247,1.04+y,z+.031],[x+s*.097,.91+y,z+.147],.064,navy)
  ell(p,.059,.073,.064,x+s*.07,.909+y,z+.15,skin,6)
 }
 box(p,.397,.605,.25,x,1.145+y,z,'#d9e83c',.065)
 box(p,.4,.068,.26,x,1.04+y,z,'#dddcca')
 ell(p,.122,.162,.128,x,1.6+y,z,skin,7)
 ell(p,.138,.081,.154,x,1.72+y,z,navy,7)
}

export function pitchside(side,d,j,m){
 const length=j%2?115:76
 box(side,length,.13,2.83,0,.025,-d-1.6,'#374451')
 for(let i=0;i<length/14;i++)steward(side,-length*.47+i*14,-d-1.12,i+j)
 if(j%2===0&&quality){
  // Broadcast cameras outside the net and away from the goal line.
  for(const s of [-1,1]){
   const x=s*7.5,z=-d+2.1
   for(let i=-1;i<=1;i++)beam(side,[x+i*.39,.03,z+(i?-.18:.39)],[x,.81,z],.034,steel,6)
   box(side,.4,.36,.67,x,1.06,z,navy)
   box(side,.34,.3,.23,x,1.06,z+.41,dark)
   box(side,.073,.042,.04,x+.11,1.18,z+.54,flat('#ed3948'))
  }
 }
 if(j!==1)return
 shelter(side,-11,-d+2.61,clubs[m.c.club])
 shelter(side,11,-d+2.61,clubs[m.foe])
 box(side,5.1,2.91,.14,0,1.44,-d-3.19,dark)
 box(side,5.38,.24,3.45,0,2.96,-d-1.53,steel)
 box(side,5.1,.064,4.9,0,.089,-d-.84,navy)
 const entry=canvasMat(1024,106,(c,w,h)=>{
  c.fillStyle=navy;c.fillRect(0,0,w,h)
  c.fillStyle='#effaff';c.font='italic 900 64px Arial';c.textAlign='center'
  c.fillText('B O Ğ A Z    A R E N A',512,76)
 })
 poster(side,5.12,.53,0,2.71,-d+.23,entry)
 for(const s of [-1,1]){
  box(side,.18,2.97,3.31,s*2.56,1.52,-d-1.48,steel)
  box(side,.08,.23,3.21,s*2.42,1.28,-d-1.46,clubs[s===1?m.c.club:m.foe][2])
  box(side,.048,.05,3.18,s*2.41,.33,-d-1.47,flat('#9fe6ef',1.6))
  for(let i=0;i<3;i++)box(side,.1,.06,.86,s*1.43,2.77,-d-.61-i,flat('#f7ffff',2))
  box(side,.049,2.47,.14,s*2.33,1.26,-d+.011,flat('#abefff',2))
  box(side,11,.02,.066,s*11,.018,-d+4.18,'#ecefe4')
 }
}

// A single draw for all of a stand's floodlight halos.
export function floodlights(side,d,w){
 const g=new T.PlaneGeometry(15,8)
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   varying vec2 coord;
   void main(){
    coord=uv-.5;
    vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    p.xy+=position.xy;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   varying vec2 coord;
   void main(){
    float r=dot(coord,coord);
    gl_FragColor=vec4(.55,.77,1.,.48*exp(-24.*r)+.08*exp(-11.*r));
   }`})
 const lamps=new T.InstancedMesh(g,mat,21)
 for(let i=-10;i<=10;i++)lamps.setMatrixAt(i+10,new T.Matrix4().makeTranslation(i*w/20,24.86,-d+.18))
 side.add(lamps)
}
