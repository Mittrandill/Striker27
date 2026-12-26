import {T,PI,group,box,cyl,ell,beam,floor,label,finish,flat,batch,random,scene,human} from './engine.js'
import {clad} from './house-fabric.js'
import {tree,shrub,Leaves} from './foliage.js'
import {farmhouse} from './farmhouse.js'
import {farmyard} from './farmyard.js'
import {countryRoad} from './country-road.js'
import {tractor} from './tractor.js'
import {family,familyCast,nightAtFarm,corners,feeders} from './farm-life.js'
import {pressStand} from './sun-counter.js'
import {makeVines} from './sun-garden.js'
import {feedingRig} from './farm-tools.js'

const cream='#f1ead8',ink='#19323b',jade='#146754',red='#a9382f'
function cemetery(w,root){
 const p=group(root,168,0,3)
 const block=(x,z,...args)=>w.wall(x+168,z+3,...args)
 const pale=finish('stonework','#e5dec8'),base=finish('masonry','#aba99e')
 function wall(x,z,width,depth){
  clad(p,width,1.17,depth,x,.58,z,base)
  box(p,width+.07,.123,depth+.07,x,1.19,z,pale)
  block(x,z,width,depth,false)
 }
 wall(112,-129,78,.33)
 for(const s of [-1,1]){
  wall(112+s*39,-116, .34,26)
  wall(112+s*20.97,-103,36.06,.34)
  const x=112+s*2.97
  box(p,.72,3.25,.73,x,1.62,-103,pale)
  block(x,-103,.72,.73)
  for(let i=0;i<4;i++){
   const u=112+s*(6.4+9*i)
   tree(p,u,-105,.87+random(i)*.28,'cypress')
   tree(p,u,-126.67,1.03,'cypress')
   for(const z of [-105,-126.67])block(u,z,.53,.53)
  }
 }
 box(p,7.23,.93,.68,112,3.23,-103,pale)
 label(p,'SERVİLİ   MEZARLIĞI',5.83,.66,112,3.23,-102.63,jade,cream)
 floor(p,4.65,30,112,.002,-112,finish('stone','#e1d5bb',2,11))
 floor(p,75,3.5,112,.003,-115,finish('plaza','#c1b59a',25,1))
 for(const s of [-1,1])for(const z of [-109.4,-120.71]){
  for(let j=0;j<12;j++){
   const x=112+s*(5.4+j*2.67)
   const h=.78+random(j+z)*.33
   box(p,1.39,.22,2.8,x,.12,z,pale)
   box(p,1.18,.07,2.51,x,.25,z,'#574332')
   box(p,.69,h,.17,x,.25+h/2,z-1.12,pale)
   cyl(p,.34,.34,.168,x,.25+h,z-1.12,pale,14).rotation.x=PI/2
   for(let a=0;a<3;a++)box(p,.36-.06*a,.027,.012,x,h+.23-.104*a,z-1.031,'#8a8a7e')
   if(j%3!==1)for(let a=0;a<5;a++){
    const u=x+.34*Math.sin(a*2),v=z+.62*Math.cos(a*3.8)
    cyl(p,.079,.128,.235,u,.399,v,'#496e32',6)
    cyl(p,.091,.067,.089,u,.54,v,a%2?cream:red,7)
   }
   block(x,z,1.39,2.8,false)
  }
 }
 for(const x of [108,116]){
  for(let j=0;j<4;j++)box(p,1.99,.092,.129,x,.47,-106.27+j*.144,'#8c5435')
  for(const s of [-1,1])box(p,.14,.432,.51,x+s*.76,.22,-106.08,ink)
  block(x,-106.08,2,.58,false)
  w.hotSpot(x+168,-103.08,'gardenBench','Bankta sessizce dinlen',1.32)
 }
 batch(p)
}

// The drop-off court ends before the gate. Bollards keep both paths on foot.
function forecourt(w,p){
 const paving=finish('plaza','#dfd2ac',8,4)
 floor(p,9.4,14,280,-.012,-79,finish('stone','#d3c5a5',3,4))
 floor(p,6.4,13,280,-.006,-78.5,finish('road','#998d81',2,4))
 floor(p,31,14,280,-.003,-91,paving)
 for(const s of [-1,1]){
  for(const x of [1.46,3.38,5.3]){
   cyl(p,.108,.151,.69,280+s*x,.36,-97.68,ink)
   cyl(p,.118,.12,.077,280+s*x,.59,-97.68,cream)
   w.wall(280+s*x,-97.68,.28,.28,false)
  }
  for(let j=0;j<5;j++){
   const x=280+s*(4+2.77*j)
   box(p,.09,.008,5,x,.004,-94.6,cream)
  }
  for(let j=0;j<4;j++){
   const x=280+s*(4.83+6*j)
   tree(p,x,-81+.5*j,.84+.24*random(x),'cypress')
   w.wall(x,-81+.5*j,.55,.55)
   for(let k=0;k<4;k++)shrub(p,x+s*k*1.12,0,-81,.91,.71,16,x+k)
  }
  for(let j=0;j<6;j++){
   const x=280+s*(17.2+3.9*j)
   tree(p,x,-94.8+random(j)*4,.85+.38*random(x),j%3?'olive':'cypress')
   w.wall(x,-94.8+random(j)*4,.48,.48)
  }
 }
 for(let i=-3;i<=3;i++)box(p,.41,.01,3.22,280+.81*i,.008,-88.7,cream)
 for(const x of [271,289])label(p,'P   ZİYARETÇİ',2.7,.55,x,1.68,-98.5,ink,cream)
 for(const x of [271,289])box(p,.092,1.89,.092,x,.945,-98.55,ink)
 batch(p)
}

function farmGate(w,p){
 const wood=finish('timber','#84533a'),stone=finish('masonry','#ead8ba')
 floor(p,9.4,21,443,-.012,-70.5,finish('plaza','#dac8a4',3,7))
 floor(p,6.4,20,443,-.009,-70,finish('road','#ad9780',2,7))
 floor(p,31,19,442,-.007,-87,finish('highland','#e3b88f',5,3))
 floor(p,3.3,6,443,-.003,-99,finish('stone','#dfc8a0',1,2))
 floor(p,30,3.72,441,-.002,-85,finish('plaza','#d8b28a',8,1))
 for(const s of [-1,1]){
  const x=443+s*4.29
  clad(p,.78,1.42,.77,x,.71,-64,stone)
  box(p,.38,4.53,.39,x,2.26,-64,wood)
  beam(p,[x,2.8,-64],[x-s*1.47,4.21,-64],.105,wood)
  w.wall(x,-64,.8,.8)
  for(let i=0;i<14;i++){
   const u=x+s*(.51+i*3.34)
   box(p,.15,1.26,.15,u,.62,-64,wood)
   if(i<13)for(const y of [.52,1.03])box(p,3.36,.135,.081,u+s*1.67,y,-64,wood)
   if(i%3!==1)shrub(p,u,0,-64.56,1.28,1,19,i,true)
  }
  w.wall(x+s*22.22,-64,43.6,.2,false)
  for(let j=0;j<3;j++){
   const u=443+s*5.95,z=-67-j*4.17
   tree(p,u,z,.78+random(u+j)*.16,'plane')
   w.wall(u,z,.58,.58)
  }
  box(p,.48,.107,.76,x,3.39,-63.74,ink)
  box(p,.36,.076,.406,x,3.314,-63.632,flat('#ffdc9a',1.95))
  floor(p,10,11,x,.021,-63.2,w.pools)
 }
 box(p,9.8,.327,.43,443,4.34,-64,wood)
 box(p,7.49,1.29,.322,443,4.76,-64,wood)
 label(p,'GÜNEŞ   ÇİFTLİĞİ',7.05,.99,443,4.75,-63.76,'#205144','#ffe8b6')
 label(p,'YAMAÇ  •  BEBEK',5.3,.69,443,4.71,-64.27,jade,cream,PI)
 for(let j=0;j<4;j++)box(p,.082,.013,5.42,428+j*2.95,.005,-73,cream)
 for(let j=0;j<3;j++)box(p,.082,.013,5.42,451+j*2.95,.005,-73,cream)
 batch(p)
}

function stall(w,p){
 const oak=finish('timber','#97623c')
 for(const x of [447.67,452.33])for(const z of [-83.88,-86.32]){
  box(p,.126,2.92,.126,x,1.46,z,oak)
  w.wall(x,z,.13,.13)
 }
 for(let j=0;j<15;j++){
  const cloth=finish('canvas',j%2?cream:'#b64831')
  const x=447.41+.37*j
  box(p,.372,.086,3.14,x,2.91,-85,cloth).rotation.x=.13
  box(p,.372,.33,.047,x,2.58,-83.46,cloth)
 }
 label(p,'BAHÇEDEN   •   GÜNLÜK',4.31,.47,450,2.68,-83.422,jade,cream)
 box(p,2.31,.062,.135,450,2.77,-84.22,flat('#ffe9c1',1.78))
 floor(p,10,6,450,.018,-83.87,w.pools)
 box(p,4.56,.79,1.11,450,.405,-84.53,oak)
 w.wall(450,-84.53,4.56,1.11,false)
 const colors=['#f1be31','#aabd5a','#c53a20','#f2e0be']
 for(let i=0;i<4;i++){
  const x=448.32+i*1.119
  for(const k of [-1,1]){
   box(p,1.066,.292,.041,x,.936,-84.53+.5*k,oak)
   box(p,.041,.292,1,x+.51*k,.936,-84.53,oak)
  }
  for(let j=0;j<25;j++){
   const u=(j%5-2)*.187,v=(Math.floor(j/5)-2)*.184
   ell(p,.105,i===3?.14:.101,.107,x+u,1.071+.082*random(j),-84.53+v,colors[i],7)
  }
 }
 w.hotSpot(450,-83,'farmStand','Güneş ailesi · Ürün al',2.07)
 batch(p)
}

function fields(w,parent){
 const p=group(parent),veg=group(p),foliage=new Leaves(),fruit=[]
 const soil=finish('highland','#ac7752',2,4)
 floor(p,41,59,478,-.01,-95.5,finish('lawn','#c7bd76',11,16))
 floor(p,4.2,53,460,-.004,-95,finish('highland','#e4bf8c',1,9))
 floor(p,37,3.8,479,-.002,-101,finish('highland','#d4ae79',8,1))
 // Raised tomato and pepper beds, tied stakes and drip lines with open paths between.
 const leaf=new T.Color('#678d3a'),post=finish('timber','#ad8955')
 for(let j=0;j<9;j++){
  const x=466.4+j*3.74
  box(p,1.53,.185,24,x,.062,-82,soil)
  w.wall(x,-82,1.54,24,false)
  for(const s of [-1,1])box(p,.096,.246,24,x+s*.793,.118,-82,post)
  box(p,.045,.049,23.74,x-.47,.184,-82,ink)
  for(let i=0;i<25;i++){
   const z=-70.86-i*.935,seed=j*27+i
   const h=.74+random(seed)*.46
   if(i%3===0)box(p,.051,1.54,.051,x,.824,z,post)
   if(!i)for(const y of [.58,.97])box(p,.02,.02,22.59,x,y,-82,ink)
   const a=x+.21*Math.sin(seed)
   cyl(p,.019,.028,h,a,.16+.5*h,z,'#59742c',5)
   for(let k=0;k<3;k++){
    const b=seed+k*2.12,u=Math.sin(b),v=Math.cos(b),y=.43+k*h*.26
    foliage.bush(a+.18*u,y,z+.19*v,.39,.336,7,seed+k)
    foliage.blade({x:a,y,z},{x:u*.57,y:.14,z:v*.57},.078,.108,leaf)
    ell(veg,.09,j%2?.14:.085,.083,a+.31*u,y+.038,z+.33*v,j%2?'#a6bd39':k===1?'#ef6338':'#cd3923',6)
   }
  }
 }
 foliage.finish(p,false)
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  const x=465+i*6.09,z=-105.8-7.33*j
  const plant=tree(p,x,z,.83+.13*random(x+z),'lemon')
  w.wall(x,z,.53,.53)
  fruit.push(plant.getObjectByName('lemons'))
 }
 for(const x of corners.harvestVeg)w.hotSpot(x,-82,'harvestVeg','Domates ve biber topla',3.2)
 for(const x of corners.harvestLemon)w.hotSpot(x,-103.66,'harvestLemon','Limon topla',3.73)
 for(const [title,x,z] of [['BOSTAN',462.6,-77.63],['LİMONLUK',464,-98.19]]){
  box(p,.112,1.7,.109,x,.85,z,post);w.wall(x,z,.112,.109)
  label(p,title,2.22,.46,x,1.52,z+.067,jade,cream)
 }
 batch(p);batch(veg)
 return c=>{
  const d=(c.x-478)**2+(c.z+95)**2
  p.visible=d<104**2
  veg.visible=d<49**2
  const ripe=d<49**2
  for(const f of fruit)f.visible=ripe
 }
}

function residents(w){
 const folk=family.map(({name},i)=>{
  const o={q:human(scene,familyCast(i)),i,x:0,z:0,friend:false,staff:{angle:0}}
  w.walkers.push(o)
  w.hotSpot(0,0,'family:'+i,name+' ile konuş',1.97)
  o.spot=w.hot.at(-1)
  return o
 })
 let atHome
 return c=>{
  const home=nightAtFarm(c)
  if(home===atHome)return
  atHome=home
  folk.forEach((o,i)=>{
   const [x,z]=home?family[i].home:family[i].out
   o.x=o.spot.x=x;o.z=o.spot.z=z
   o.q.root.position.set(x,0,z)
   o.q.root.rotation.y=o.staff.angle=home?[1.6,-.45,-1.32][i]:[0,-1.27,1.51][i]
  })
 }
}

export function countryside(w){
 const root=group(scene),valley=group(root),cem=group(root),farm=group(root)
 // This rectangle is hillside above the headland, outside the playable strip.
 w.wall(336,-3,340,58)
 floor(root,352,108,339,-.026,-83,finish('lawn','#abb66e',92,28))
 const road=countryRoad(w,root)
 cemetery(w,cem);forecourt(w,cem)
 const trees=[]
 for(let j=0;j<11;j++){
  const p=group(valley),base=170+30*j
  for(let i=0;i<13;i++){
   const x=base+random(j*29+i)*29,z=-78-random(i*79+j)*52
   if(x>238&&x<322||x>384)continue
   tree(p,x,z,.76+.51*random(i+base),i%4?'olive':'cypress')
   w.wall(x,z,.45,.45)
   for(let k=0;k<3;k++)shrub(p,x+1.3*k,0,z-1,.95,1.1,14,i+k,true)
  }
  trees.push([p,base+15])
 }
 farmGate(w,group(farm));stall(w,group(farm))
 const vehicles=group(farm)
 tractor(w,vehicles,431,-91.8,'#bd3c28')
 tractor(w,vehicles,454.5,-92.35,'#206483',true)
 const house=farmhouse(w,farm),yard=farmyard(w,farm),crops=fields(w,farm)
 const vines=makeVines(farm),stand=pressStand(w,farm)
 return {vines,stand,family:residents(w),inside:house.inside,feed:yard.feed,
  name(c){
   if(house.inside(c.x,c.z))return 'Güneş ailesi · Çiftlik evi'
   if(c.x>388&&c.z< -63)return 'Güneş Çiftliği · '+(c.x<427?'Ağıllar':c.x<458?'Avlu':c.z< -100?'Limonluk':'Bostan')
   if(c.x>240&&c.x<320&&c.z< -97)return 'Servili Mezarlığı'
   if(Math.abs(c.x-280)<17&&c.z< -71)return 'Servili · Ziyaretçi otoparkı'
   return 'Servili yolu'
  },
  update(c,dt,light){
   for(const id of feeders)if(w.country[id]&&Math.abs(c.x-corners[id][0])>=19)w.country[id].root.visible=false
   root.visible=c.x>25
   if(!root.visible)return
   road(c,dt,light)
   for(const [p,x] of trees)p.visible=Math.abs(c.x-x)<76
   cem.visible=Math.abs(c.x-280)<156
   farm.visible=c.x>250
   if(!farm.visible)return
   vehicles.visible=Math.abs(c.x-443)<85
   house.update(c,dt);yard(c,dt);crops(c);stand.update(c)
   if(c.x>410)vines.update(c,w.pastime)
   if(c.x<449)for(const id of feeders){
    if(w.pastime?.id===id)continue
    const close=Math.abs(c.x-corners[id][0])<19&&Math.abs(c.z+90)<19
    const rig=w.country[id]||(close&&c.farm?.picking?.[id]?feedingRig(w,id):null)
    rig?.refresh(c,close,dt)
   }
   if(house.inside(c.x,c.z)){
    for(const [lamp,x] of [[w.doorLight,438.32],[w.shopLight,443.25],[w.streetLight,448.167]]){
     lamp.position.set(x,3.12,-107.07)
     lamp.color.set('#ffe0b7')
     lamp.intensity=12+9*(1-light)
    }
   }else if(Math.hypot(c.x-450,c.z+85)<12){
    w.shopLight.position.set(450,2.62,-84.22)
    w.shopLight.intensity=22*(1-light)
   }
  }}
}
