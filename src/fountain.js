import {T,PI,quality,group,mesh,cyl,ell,beam,batch,finish,canvasMat,blob,sin,cos} from './engine.js'
import {springWater} from './spring-water.js'

// Hand-painted tiles. Keep a single repeat of four panels so each medallion
// can still be read from the edge of the basin.
export function faience(repeat=13){
 const tile=canvasMat(1024,256,g=>{
  g.fillStyle='#102e3e';g.fillRect(0,0,1024,256)
  for(let i=0;i<4;i++){
   g.save()
   g.translate(128+i*256,128)
   g.fillStyle=i%2?'#105963':'#175268'
   g.fillRect(-126,-126,252,252)
   g.fillStyle='#dbbe74'
   for(const y of [-113,108])g.fillRect(-120,y,240,5)
   g.strokeStyle='#a7dfd5';g.lineWidth=6
   g.save();g.rotate(PI/4)
   g.strokeRect(-65,-65,130,130);g.restore()
   g.strokeRect(-65,-65,130,130)
   for(let k=0;k<8;k++){
    g.rotate(PI/4)
    g.fillStyle=k%2?'#eeddae':'#f7f2d2'
    g.beginPath();g.moveTo(-1,-8)
    g.bezierCurveTo(-22,-38,-16,-49,0,-60)
    g.bezierCurveTo(13,-47,20,-32,-1,-8)
    g.fill()
   }
   for(const s of [-1,1]){
    g.save();g.scale(s,1)
    for(const t of [-1,1]){
     g.save();g.scale(1,t)
     g.strokeStyle='#7ed2c4';g.lineWidth=5
     g.beginPath();g.moveTo(66,73);g.bezierCurveTo(102,62,89,16,118,9);g.stroke()
     g.fillStyle='#f1bc71';g.beginPath();g.arc(94,71,8,0,2*PI);g.fill()
     g.restore()
    }
    g.restore()
   }
   g.fillStyle='#dc673c';g.beginPath();g.arc(0,0,13,0,PI*2);g.fill()
   g.restore()
  }
 },false)
 tile.map.wrapS=T.RepeatWrapping;tile.map.repeat.x=repeat
 tile.roughness=.247;tile.metalness=.052;tile.emissiveMap=tile.map
 return tile
}

function carved(q,points,material,segments=quality?96:64){
 const g=new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),segments)
 const uv=g.attributes.uv
 let height=0
 const distance=points.map(([r,y],i)=>{
  if(i)height+=Math.hypot(r-points[i-1][0],y-points[i-1][1])
  return height
 })
 const around=Math.max(1,Math.round(PI*points[0][0]))
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*around,.047+distance[i%points.length]*.5)
 return mesh(q,g,material,0,0,0)
}
function bead(q,r,y,d,m){
 const bead=new T.TorusGeometry(r,d,6,quality?84:56).rotateX(PI/2)
 return mesh(q,bead,m,0,y,0)
}

export function fountain(t){
 const q=group(t.root,0,0,-20.6)
 t.world.wall(0,-20.6,4.43,4.43,false)
 t.world.hotSpot(0,-20.6,'spring','Çeşmeden su iç',3.26)
 const flow={value:new T.Vector2()}
 const ivory=finish('marble','#fffaff'),sand=finish('marble','#ded2bd')
 const verdigris=finish('bronze','#347267'),brass=finish('bronze','#e1b469')
 const tile=faience()
 // Undercut plinth, faience frieze and bullnose rim with a low inside wall.
 carved(q,[[2.541,-.019],[2.541,.064],[2.518,.085],[2.463,.09],[2.456,.131],
  [2.389,.157],[2.381,.199]],sand)
 bead(q,2.405,.168,.017,brass)
 const band=new T.CylinderGeometry(2.389,2.389,.29,quality?96:64,1,true)
 mesh(q,band,tile,0,.322,0)
 carved(q,[[2.397,.431],[2.398,.462],[2.483,.49],[2.498,.529],[2.487,.579],
  [2.465,.598],[2.422,.605],[2.226,.605],[2.178,.575],[2.178,.36]],ivory)
 bead(q,2.392,.608,.012,brass)
 bead(q,2.409,.438,.012,brass)
 // Central pedestal, fluting and a second, shallower bowl.
 carved(q,[[.708,.315],[.704,.55],[.643,.592],[.565,.595],[.552,.651],
  [.519,.69],[.424,.73],[.358,1.12],[.44,1.183],[.444,1.298]],ivory)
 bead(q,.547,.645,.026,brass)
 bead(q,.449,1.201,.034,verdigris)
 for(let i=0;i<24;i++){
  const a=i*PI/12,dx=cos(a),dz=sin(a)
  beam(q,[.428*dx,.736,.428*dz],[.361*dx,1.137,.361*dz],.024,finish('concrete','#e0c99d'),6)
 }
 carved(q,[[.325,1.19],[.436,1.22],[.516,1.328],[.734,1.391],
  [.864,1.472],[.915,1.55],[.948,1.623]],sand)
 carved(q,[[.95,1.574],[1.003,1.625],[1.006,1.672],[.962,1.7],
  [.964,1.756],[.943,1.77],[.876,1.77],[.847,1.736],[.847,1.67]],ivory)
 bead(q,.919,1.561,.029,verdigris)
 bead(q,.964,1.613,.016,brass)
 bead(q,.949,1.757,.014,brass)
 carved(q,[[.313,1.64],[.312,1.773],[.276,1.82],[.177,1.875],
  [.157,1.991],[.21,2.052],[.128,2.116],[.016,2.121]],ivory,48)
 bead(q,.177,1.955,.026,brass)
 ell(q,.164,.198,.164,0,2.237,0,verdigris,24)
 bead(q,.163,2.235,.011,brass)
 cyl(q,.026,.064,.141,0,2.461,0,brass,16)
 ell(q,.037,.05,.037,0,2.537,0,brass,12)
 for(let j=0;j<12;j++){
  const a=j*PI/6,dx=cos(a),dz=sin(a)
  ell(q,.083,.086,.083,.971*dx,1.678,.971*dz,verdigris,10)
  beam(q,[1.001*dx,1.675,1.001*dz],[1.059*dx,1.726,1.059*dz],.047,brass,12)
  beam(q,[1.047*dx,1.72,1.047*dz],[1.061*dx,1.73,1.061*dz],.027,verdigris,10)
 }
 batch(q)
 blob(q,0,.012,0,6.91,6.91,.89)
 springWater(q,flow)
 return (time,light)=>{
  const night=1-T.MathUtils.smoothstep(light,.154,.76)
  flow.value.set(time,night)
  tile.emissive.setRGB(.014+.37*night,.018+.43*night,.022+.425*night)
 }
}
