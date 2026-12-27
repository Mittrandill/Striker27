import {T,PI,group,box,ell,cyl,beam,mesh,mat,finish,canvasMat,random,batch,combineInterior,blob} from './engine.js'
import {flattenShell} from './house-fabric.js'
import {printCard} from './window-prints.js'
import {rug} from './interior-details.js'
import {teapot} from './kitchen-detail.js'
import {china,lathe} from './meals.js'
import {fruitSeal} from './sun-bottle.js'

function glassOfTea(q,x,z){
 const p=group(q,x,.811,z)
 const rim=finish('bronze','#d49340'),milk=finish('polished','#fef0d0')
 const glass=new T.MeshStandardMaterial({color:'#fdeed8',transparent:true,depthWrite:false,
  opacity:.29,metalness:.11,roughness:.103,envMapIntensity:1.78})
 lathe(p,[[0,0],[.049,.003],[.068,.012],[.067,.015],[.041,.009],[0,.009]],milk,20)
 cyl(p,.065,.066,.003,0,.012,0,mat('#8d201d',.32),22)
 lathe(p,[[0,.012],[.029,.012],[.034,.024],[.034,.038],[.025,.074],[.029,.097],[.038,.128],[.039,.13],[.035,.129],[.024,.09],[.022,.072],[.031,.031],[0,.022]],glass,22)
 lathe(p,[[.027,.017],[.031,.034],[.022,.074],[.024,.094],[.029,.111],[0,.111]],mat('#812a0d',.148),24)
 mesh(p,new T.TorusGeometry(.037,.0016,5,24),rim,0,.128,0).rotation.x=PI*.5
 const metal=finish('polished','#bebaa2')
 beam(p,[-.014,.041,0],[.048,.161,-.016],.0021,metal,6)
 ell(p,.004,.011,.002,.048,.161,-.016,metal,7).rotation.z=-.448
}
function breakfast(q){
 const runner=group(q,0,.803,0)
 runner.rotation.y=PI*.5
 rug(runner,1.046,.511,'#a5402a')
 for(const s of [-1,1])for(const k of [-1,1]){
  const x=s*.673,z=k*.291
  const plate=china(q)
  plate.position.set(x,.804,z)
  for(let j=0;j<5;j++){
   const v=(j-2)*.028
   const c=j%2?'#414026':'#211715'
   ell(q,.013,.009,.009,x+v,.831,z+.068*k,mat(c,.44),7).rotation.y=j
  }
  box(q,.077,.027,.058,x-.039,.835,z-.01*k,'#efe5c9',.005).rotation.y=.273
  for(let j=0;j<3;j++){
   const y=.827+j*.009
   cyl(q,.029,.029,.012,x+.036+j*.009,y,z-.042+j*.023,mat('#b43e1d',.45),12)
   cyl(q,.021,.021,.013,x+.036+j*.009,y,z-.042+j*.023,mat('#ec7040',.45),12)
  }
  const steel=finish('polished','#b6ada0')
  beam(q,[x+.171*k,.811,z+.091*k],[x+.171*k,.811,z-.081*k],.005,steel,6)
  ell(q,.019,.005,.031,x+.171*k,.811,z-.099*k,steel,9)
  glassOfTea(q,x-.199*k,z-.141*k)
 }
 teapot(q,0,.824,-.272)
 const bowl=group(q,0,.821,.174)
 lathe(bowl,[[0,0],[.096,.005],[.144,.033],[.183,.11],[.181,.117],[.138,.041],[.094,.017],[0,.016]],finish('polished','#e9b678'),28)
 for(const [r,y] of [[.128,.024],[.174,.091],[.168,.08]])
  mesh(bowl,new T.TorusGeometry(r,.003,4,28),finish('enamel','#2a675f'),0,y,0).rotation.x=PI*.5
 for(let i=0;i<9;i++){
  const r=i>5?.052:.105
  const x=r*Math.sin(i*PI/3),z=r*Math.cos(i*PI/3),y=i>5?.153:.087
  const fruit=ell(bowl,.054,.051,.052,x,y,z,mat(i%2?'#cd4c16':'#edb522',.407),11)
  fruit.rotation.y=i
  cyl(bowl,.002,.003,.027,x,y+.055,z,'#54321e',5).rotation.z=-.24
  ell(bowl,.01,.003,.026,x,y+.054,z+.019,'#447832',6).rotation.y=i
 }
}

// Print one paper label for each preserve and wrap it partway around
// the jar. All jars on the shelf use the family mark from the front gate.
function labels(name,tint){
 const paper=canvasMat(480,166,(g,w,h)=>{
  g.fillStyle='#ffefc7';g.fillRect(0,0,w,h)
  g.strokeStyle=tint;g.lineWidth=6;g.strokeRect(1,4,w-2,h-8)
  fruitSeal(g,240,44,28)
  g.textAlign='center'
  g.fillStyle='#1e493e';g.font='italic bold 62px Georgia'
  g.fillText(name,240,131,328)
 },false)
 paper.side=T.FrontSide
 return paper
}

export function pantry(q){
 const mixes=[['Vişne','#7c1717'],['Kayısı','#d17b1d'],['İncir','#763222'],['Limon','#df9d20']]
 const tags=mixes.map(([name,tint])=>labels(name,tint))
 const shelf=finish('timber','#774127'),brass=finish('bronze','#deb061')
 for(const [k,y] of [.44,1.04,1.64,2.24].entries()){
  box(q,.541,.059,2.19,-7.309,y,-.143,shelf,.006)
  box(q,.067,.048,2.249,-7.031,y-.022,-.143,finish('timber','#aa6839'))
  for(let j=-3;j<=3;j++){
   const h=.231+.063*random(k*31+j)
   const t=(j+7+k)%4
   const p=group(q,-7.197,y+.031,j*.293-.143+.014*random(j+k))
   p.rotation.y=PI/2+.5*(random(21*k+j)-.5)
   const jam=mat(mixes[t][1],.254,.046)
   lathe(p,[[0,0],[.093,0],[.106,.013],[.109,h-.051],[.101,h-.026],[.084,h-.012],[.084,h],[0,h]],jam,18)
   cyl(p,.096,.096,.03,0,h,0,brass,20)
   cyl(p,.098,.097,.007,0,h-.014,0,'#613526',20)
   cyl(p,.078,.079,.003,0,h+.016,0,finish('enamel','#294b3d'),20)
   mesh(p,new T.CylinderGeometry(.111,.11,.088,13,1,true,-1.18,2.36),tags[t],0,h*.43,0,false)
  }
 }
 for(const z of [-1.238,.952])box(q,.592,2.389,.057,-7.31,1.194,z,shelf,.01)
}

function frame(p,id,x,y,z,w,angle=0){
 const q=group(p,x,y,z),h=w*4/3
 q.rotation.y=angle
 box(q,w+.126,h+.132,.054,0,0,0,finish('walnut','#7c4827'),.008)
 box(q,w+.069,h+.071,.014,0,0,.032,finish('bronze','#dbb274'))
 box(q,w+.054,h+.057,.012,0,0,.041,'#fff3ce')
 printCard(q,id,0,0,.049,w,h)
}
export function familyDetails(parent){
 const q=group(parent)
 breakfast(group(q,-4.68,0,0))
 frame(q,2,1.96,1.881,-4.623,.831)
 frame(q,0,7.625,1.857,.019,.989,-PI/2)
 frame(q,2,5.234,1.968,-.475,.504)
 frame(q,1,6.155,1.968,-.475,.504)
 for(const [id,x] of [[0,5.014],[2,5.98]])frame(q,id,x,1.928,-4.624,.725)
 // Two antique copper pans beside the stove.
 const r=group(q,-4.352,2.182,-4.559)
 box(r,1.714,.059,.061,0,0,0,finish('timber','#914d2f'),.007)
 for(const s of [-1,1]){
  const u=.372*s
  beam(r,[u,.037,0],[u,-.057,.09],.012,'#413326')
  box(r,.054,.334,.036,u,-.207,.091,finish('timber','#814326'),.008)
  cyl(r,.171,.185,.086,u,-.497,.082,finish('bronze',s<0?'#d49756':'#b26c47'),28).rotation.x=PI/2
  cyl(r,.131,.156,.023,u,-.497,.138,finish('bronze','#a76137'),28).rotation.x=PI/2
 }
 for(const [x,z,width,depth] of [[-4.7,0,3.85,2.73],[7,2.108,1.92,3.288],[5.083,2.176,1.267,2.074],[5.59,-3.16,2.875,3.53]]){
  blob(q,x,.041,z,width,depth,.51)
 }
 flattenShell(q);batch(q);combineInterior(q)
 return q
}
