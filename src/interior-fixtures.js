import {T,PI,cos,sin,beam,mesh,ell,cyl,flat,finish,glow,canvasMat,random,quality} from './engine.js'

const brass='#a67838',cord='#252422'
function turned(p,profile,x,y,z,surface,steps=36){
 const g=new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),quality?steps:Math.ceil(steps*.6))
 return mesh(p,g,surface,x,y,z)
}
function trim(p,radius,tube,x,y,z,surface){
 const torus=mesh(p,new T.TorusGeometry(radius,tube,6,quality?48:27),surface,x,y,z)
 torus.rotation.x=PI/2
 return torus
}

// Two enamel faces meet along a rolled lip. Keeping the lining separate
// lets the bulb tint it warm without illuminating the green upper face.
export function ceilingLamp(p,x,z,lit){
 const chain=finish('bronze',brass),paint=finish('enamel','#226263')
 const lining=lit?flat('#ffd69d',1.618):finish('enamel','#f3e3c2')
 cyl(p,.094,.071,.032,x,2.907,z,chain,24)
 cyl(p,.047,.023,.058,x,2.864,z,paint,16)
 beam(p,[x,2.846,z],[x,2.692,z],.009,cord)
 cyl(p,.036,.049,.081,x,2.665,z,chain,20)
 for(const y of [2.707,2.688,2.668])trim(p,.038,.004,x,y,z,chain)
 const top=[[.284,2.473],[.275,2.496],[.232,2.522],[.144,2.555],[.116,2.589],[.099,2.638],[.074,2.651],[.04,2.652]]
 turned(p,top,x,0,z,paint,48)
 turned(p,top.slice().reverse().map(([r,h])=>[r-.004,h-.006]),x,0,z,lining,48).castShadow=false
 trim(p,.284,.008,x,2.473,z,chain)
 trim(p,.106,.004,x,2.621,z,chain)
 cyl(p,.045,.038,.087,x,2.561,z,chain,16)
 ell(p,.07,.085,.07,x,2.473,z,lit?flat('#fff4d7',4.71):'#fff2cc',20).castShadow=false
 if(lit)glow(p,x,2.446,z,.964,.744,'#ffcf8a',.414)
}

function pleats(lit,colour){
 // Coordinate U is measured around the shade. Each fold has a narrow
 // seam along the ridge, with a softer pool of light halfway down.
 const folds=40
 const g=new T.CylinderGeometry(.136,.21,.319,folds*2,4,true)
 const {position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const peak=Math.round(uv.getX(i)*folds*2)%2
  const r=peak?1:.926
  position.setX(i,position.getX(i)*r)
  position.setZ(i,position.getZ(i)*r)
 }
 g.computeVertexNormals()
 const m=canvasMat(960,352,(q,w,h)=>{
  const colourBand=q.createLinearGradient(0,0,0,h)
  colourBand.addColorStop(0,lit?'#bc7751':'#cab9aa')
  colourBand.addColorStop(.125,lit?'#eeb06c':'#efe7da')
  colourBand.addColorStop(.467,lit?'#fff3c5':'#fffaf3')
  colourBand.addColorStop(.755,lit?'#f7c77f':'#efdfd1')
  colourBand.addColorStop(1,lit?'#ab6635':'#ddc8b4')
  q.fillStyle=colourBand;q.fillRect(0,0,w,h)
  for(let i=0;i<folds;i++){
   const a=i*w/folds,d=w/folds,f=q.createLinearGradient(a,0,a+d,0)
   f.addColorStop(0,'#3f1b155a');f.addColorStop(.477,'#fff5ed54')
   f.addColorStop(.517,'#fff2dcbb');f.addColorStop(1,'#5122135a')
   q.fillStyle=f;q.fillRect(a,0,d,h)
  }
  for(let y=0;y<h;y+=2){
   q.fillStyle=y%6?'#653a270b':'#ffffff12';q.fillRect(0,y,w,1)
  }
  for(let j=0;j<6408;j++){
   q.fillStyle=j%2?'#6d452917':'#ffffff1c'
   q.fillRect(random(j)*w,random(j+37)*h,1,random(j+438)*11)
  }
 },lit)
 if(lit)m.color.multiplyScalar(1.624)
 else m.color.set(colour)
 return [g,m]
}
export function readingLamp(q,lit,colour){
 const foot=finish('enamel','#254344'),metal=finish('bronze','#c39352')
 turned(q,[[.001,.004],[.198,.005],[.209,.015],[.209,.027],[.197,.044],[.141,.053],[.096,.061],[.061,.084],[.043,.122],[.018,.125]],0,0,0,foot)
 trim(q,.198,.005,0,.04,0,metal)
 trim(q,.104,.004,0,.061,0,metal)
 cyl(q,.013,.018,1.367,0,.786,0,metal,16)
 for(const h of [.136,.159,1.189,1.264,1.283])cyl(q,.024,.024,.018,0,h,0,foot,16)
 turned(q,[[.014,1.188],[.034,1.213],[.026,1.256],[.018,1.263]],0,0,0,metal)
 cyl(q,.027,.031,.073,0,1.409,0,foot,16)
 ell(q,.037,.058,.037,0,1.499,0,lit?flat('#ffe9bc',2.4):'#efe4ce',16).castShadow=false
 const [g,m]=pleats(lit,colour)
 mesh(q,g,m,0,1.491,0,false)
 for(let j=0;j<3;j++){
  const a=j*2*PI/3
  beam(q,[0,1.403,0],[.126*cos(a),1.647,.126*sin(a)],.003,metal)
 }
 for(const [r,h] of [[.202,1.332],[.131,1.649]])trim(q,r,.008,0,h,0,metal)
 beam(q,[.105,1.564,0],[.105,1.171,0],.002,metal,5)
 ell(q,.009,.017,.009,.105,1.168,0,metal,8)
 if(lit)glow(q,0,1.475,0,1.326,1.049,'#ffbd72',.245)
}
