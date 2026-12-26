import {PI,group,box,cyl,ell,beam,floor,label,finish,flat,batch,random,scene} from './engine.js'
import {clad} from './house-fabric.js'
import {glassPane} from './surfaces.js'
import {tree} from './foliage.js'
import {furniture} from './props.js'
import {floors,floorHeight,inMall,inSupermarket,levelAt,stores} from './retail.js'

const cream='#f1ead8',ink='#19323b',brass='#c79755',jade='#146754',red='#a9382f'
const palette=[red,jade,'#e59c2b','#53658b','#e7dac1','#783c4b']
const upper=s=>s.toLocaleUpperCase('tr-TR')

function parking(w,p){
 const paint=flat('#e8dcc0'),asphalt=finish('road','#998e88',21,9)
 floor(p,97,35,114,-.009,-54,asphalt)
 for(const [x,width] of [[100.8,5.12],[125,5.83]]){
  floor(p,width,12,x,-.003,-32,finish('road','#998e88',2,4))
  for(const s of [-1,1])box(p,.096,.009,11.1,x+s*(width*.5-.24),.005,-32.8,cream)
 }
 // Leave a clear cross-aisle, the two access roads and a protected
 // pedestrian approach between the two pairs of parking rows.
 for(const z of [-43,-48.6,-59.4,-65])for(const [x,count] of [[74,9],[130,9]]){
  for(let k=0;k<=count;k++)box(p,.084,.009,5.45,x-1.5+3*k,.003,z,paint)
  box(p,count*3,.009,.104,x-1.5+count*1.5,.003,z+(z===-43||z===-59.4?-2.73:2.73),cream)
 }
 for(const x of [112,120])box(p,.143,.014,31,x,.003,-54,brass)
 for(let i=0;i<39;i++)box(p,2.91,.014,.32,116,.003,-38.1-i*.86,cream)
 for(const x of [70,106,121.5,160])for(const z of [-43,-65]){
  cyl(p,.095,.157,5.67,x,2.84,z,ink,10)
  box(p,2.32,.157,.54,x,5.67,z,ink)
  box(p,2.27,.058,.48,x,5.56,z,flat('#ffe3ab',2.35))
  label(p,'P',.95,.95,x,2.71,z+.16,'#235285',cream)
  w.wall(x,z,.4,.4)
 }
 for(const x of [100.84,125]){
  const pole=x-3.44
  cyl(p,.074,.081,4.56,pole,2.28,-38,ink,9)
  w.wall(pole,-38,.21,.21)
  label(p,'P    BEREKET     •     YAMAÇ  AVM',5.8,.78,x,4.11,-37.85,jade,cream)
  label(p,'↑    SERVİLİ  MEZARLIĞI',5.8,.55,x,3.43,-37.85,ink,cream)
  box(p,6.5,.08,.12,x-.29,4.55,-38,ink)
 }
 batch(p)
}

function cemetery(w,p){
 const pale=finish('stonework','#e5dec8'),base=finish('masonry','#aba99e')
 function wall(x,z,width,depth){
  clad(p,width,1.17,depth,x,.58,z,base)
  box(p,width+.07,.123,depth+.07,x,1.19,z,pale)
  w.wall(x,z,width,depth,false)
 }
 wall(112,-129,78,.33)
 for(const s of [-1,1]){
  wall(112+s*39,-116, .34,26)
  wall(112+s*20.97,-103,36.06,.34)
  const x=112+s*2.97
  box(p,.72,3.25,.73,x,1.62,-103,pale)
  w.wall(x,-103,.72,.73)
  for(let i=0;i<4;i++){
   const u=112+s*(6.4+9*i)
   tree(p,u,-105,.87+random(i)*.28,'cypress')
   tree(p,u,-126.67,1.03,'cypress')
   for(const z of [-105,-126.67])w.wall(u,z,.53,.53)
  }
 }
 box(p,7.23,.93,.68,112,3.23,-103,pale)
 label(p,'SERVİLİ   MEZARLIĞI',5.83,.66,112,3.23,-102.63,jade,cream)
 floor(p,4.65,32,112,.002,-112,finish('stone','#e1d5bb',2,11))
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
   w.wall(x,z,1.39,2.8,false)
  }
 }
 for(const x of [108,116]){
  for(let j=0;j<4;j++)box(p,1.99,.092,.129,x,.47,-106.27+j*.144,'#8c5435')
  for(const s of [-1,1])box(p,.14,.432,.51,x+s*.76,.22,-106.08,ink)
  w.wall(x,-106.08,2,.58,false)
  w.hotSpot(x,-106.08,'gardenBench','Bankta sessizce dinlen',1.32)
 }
 batch(p)
}

function shopShell(w,parent,x,width,count){
 const facade=group(parent,x,0,-84),mall=count===3
 const glass=glassPane({color:'#6391a1',transparent:true,depthWrite:false,opacity:.36,roughness:.17,metalness:.49})
 const plaster=finish('limewash',cream),height=count*floorHeight
 for(const side of [-1,1]){
  const u=width*.5*side
  clad(facade,.29,height,20,u,height*.5,0,plaster)
  w.wall(x+u,-84,.29,20)
  w.wall(x+side*(width/4+1),-74,width/2-2,.26)
  for(let i=0;i<5;i++){
   const at=side*(2+i*(width*.5-2)/4)
   box(facade,.19,height,.35,at,height*.5,10,ink)
   box(facade,.083,height,.094,at+side*.15,height*.5,10.14,brass)
  }
 }
 clad(facade,width,height,.28,0,height*.5,-10,plaster)
 w.wall(x,-94,width,.28)
 for(let k=0;k<count;k++){
  const y=k*floorHeight
  box(facade,width+.55,.21,20.6,0,y+floorHeight-.115,0,cream)
  for(const s of [-1,1]){
   const u=s*(width*.25+1)
   box(facade,width*.5-2,3.61,.067,u,y+1.84,10,glass).castShadow=false
   box(facade,width*.5-2,.38,.3,u,y+.19,10,ink)
   box(facade,width*.5-2,.067,.27,u,y+2.83,10,ink)
   const store=mall?stores[k][+(s===1)].name:s<0?'MANAV':'ŞARKÜTERİ'
   label(facade,upper(store),5.11,.57,u,y+3.15,10.182,ink,cream)
  }
  if(k)box(facade,4,3.6,.14,0,y+1.8,10,glass)
  box(facade,width+.81,.93,.98,0,y+4.08,10.14,mall?ink:jade)
  box(facade,width+.86,.085,1.02,0,y+3.61,10.14,brass)
  for(let j=-3;j<=3;j++)box(facade,2.8,.072,.22,j*4.1,y+3.59,10.37,flat('#ffe6af',2))
 }
 const sign=mall?'Y A M A Ç     /     A V M':'BEREKET   SÜPERMARKET'
 box(facade,16,1.72,.66,0,height+.63,9.34,mall?ink:jade)
 label(facade,sign,15.45,1.41,0,height+.66,9.694,mall?ink:jade,cream)
 box(facade,8.44,.19,2.33,0,3.57,11.04,ink)
 label(facade,mall?'YAMAÇ    /    ANA GİRİŞ':'BEREKET    /    GİRİŞ',7.25,.68,0,3.31,12.22,mall?ink:jade,cream)
 batch(facade)
 return facade
}

function aisle(p,x){
 const shelf=group(p,x,0,.6)
 box(shelf,1.22,1.77,6.85,0,.902,0,cream)
 for(let k=0;k<4;k++){
  const y=.21+.405*k
  box(shelf,1.82,.059,6.91,0,y,0,ink)
  for(const s of [-1,1])for(let j=0;j<15;j++){
   const tint=palette[(k+Math.floor(j/3)+Math.abs(x))%palette.length]
   const z=-3.06+j*.44
   box(shelf,.321,.31,.39,s*.753,y+.185,z,tint)
   box(shelf,.332,.088,.31,s*.754,y+.201,z,cream)
  }
 }
 label(shelf,Math.abs(x)>7?'GIDA':'İÇECEK',1.73,.396,0,2,3.415,jade,cream)
 batch(shelf)
}

function wardrobe(p,x,s){
 for(const u of [-1,1])cyl(p,.035,.048,2.25,x+u*2.48,1.13,0,brass,9)
 beam(p,[x-2.48,2.23,0],[x+2.48,2.23,0],.042,ink)
 for(let i=0;i<6;i++){
  const a=x-2+i*.8,col=palette[(i+(s>0?3:0))%6]
  box(p,.04,.19,.05,a,2.15,0,ink)
  box(p,.526,.83,.207,a,1.629,0,col)
  for(const k of [-1,1])box(p,.172,.52,.192,a+k*.306,1.767,0,col).rotation.z=.32*k
  box(p,.179,.065,.219,a,2.013,0,cream)
 }
}

function displayWall(p,s,level,tone){
 const x=s*15.28,glow=flat('#ffe2ac',1.68)
 box(p,.13,3.42,14.4,x+s*.45,1.72,0,tone)
 for(let i=-3;i<=3;i++)box(p,.96,3.45,.085,x,1.73,2.39*i,ink)
 for(let i=0;i<=4;i++){
  const y=.23+i*.735
  box(p,.94,.079,14.36,x,y,0,ink)
  if(i)box(p,.058,.041,14.16,x-s*.38,y-.06,0,glow)
  if(i===4)break
  for(let j=0;j<12;j++){
   const z=(j-5.5)*1.195,color=palette[(j+i)%6]
   if(!level){
    for(let k=0;k<3;k++)box(p,.67,.114,.65,x,y+.1+.12*k,z,k===1?cream:color)
   }else if(level===1){
    box(p,.42,.46,.91,x,y+.27,z,cream)
    box(p,.045,.35,.63,x-s*.214,y+.27,z,j%3===0?ink:'#376583')
    box(p,.09,.024,.73,x-s*.226,y+.1,z,brass)
   }else{
    cyl(p,.156,.156,.65,x,y+.31,z,ink,10).rotation.x=PI/2
    for(const k of [-1,1])cyl(p,.248,.248,.16,x,y+.31,z+k*.27,color,12).rotation.x=PI/2
   }
  }
 }
}

function produce(p,x){
 const wood=finish('walnut','#b67d4e')
 for(let j=0;j<6;j++){
  const z=-3.2+j*1.37
  box(p,1.39,.81,1.3,x,.41,z,wood)
  for(const s of [-1,1]){
   box(p,.072,.21,1.34,x+s*.66,.88,z,wood)
   box(p,1.38,.21,.074,x,.88,z+s*.62,wood)
  }
  const color=['#d13a25','#f6a62e','#90ac3c'][j%3]
  for(let k=0;k<16;k++)ell(p,.149,.147,.145,x+(k%4-1.5)*.29,.96+.07*random(k),z+(Math.floor(k/4)-1.5)*.29,color,6)
 }
}

function interiors(w,parent,mall,level){
 const center=mall?134:89,width=mall?32:30
 const p=group(parent,center,level*floorHeight,-84)
 floor(p,width,20,0,.006,0,finish(mall?'floor':'ceramic',mall?'#dfcdb3':'#f6f6f0',10,7))
 for(const x of [-12,-6,0,6,12])for(const z of [-6,0,6])
  box(p,3.64,.118,.376,x,4.266,z,flat('#fff1d2',2))
 for(const s of [-1,1]){
  const x=s*8
  const brand=mall?stores[level][+(s>0)].name:s<0?'MANAV':'ŞARKÜTERİ'
  const tone=mall?[red,'#145571',ink][level]:jade
  box(p,10.9,3.48,.22,x,1.74,-9.7,tone)
  label(p,upper(brand),7.64,.942,x,2.66,-9.55,tone,cream)
  box(p,4.8,1.01,.98,x,.51,-6.58,tone)
  box(p,4.99,.098,1.099,x,1.064,-6.58,finish('walnut','#ae835f'))
  box(p,.73,.459,.061,x-.73,1.39,-6.59,ink)
  box(p,.095,.32,.079,x-.73,1.24,-6.59,ink)
  box(p,.41,.067,.35,x-.73,1.15,-6.59,ink)
  box(p,.34,.128,.28,x+.75,1.16,-6.31,ink)
  box(p,.24,.024,.17,x+.75,1.23,-6.31,flat('#97ccbe',1.25))
  label(p,'KASA',1.67,.45,x,.58,-6.079,tone,cream)
  if(!level){
   w.wall(center+x,-90.58,4.98,1.1,false)
   w.wall(center+x,-84,mall?6.26:2,mall?2.41:7.5,false)
  }
  if(mall){
   displayWall(p,s,level,tone)
   if(!level)w.wall(center+15.28*s,-84,1,14.4,false)
   box(p,6.26,.105,2.37,x,.064,0,ink)
   box(p,6.2,.026,2.33,x,.129,0,brass)
   box(p,6.14,.036,2.29,x,.154,0,cream)
   for(const a of [-1,1]){
    box(p,.07,1.16,.07,x+a*3.3,3.82,1.93,brass)
    box(p,.08,4.35,.12,x+a*5.38,2.18,-9.54,brass)
   }
   label(p,upper(brand),6.82,.59,x,3.31,1.96,tone,cream)
   if(!level)wardrobe(p,x,s)
   else for(const [i,id] of stores[level][+(s>0)].stock.entries()){
    const count=stores[level][+(s>0)].stock.length
    const q=furniture(p,[id,x+(i-(count-1)/2)*(count===2?2.65:1.94),0,0,i],w.c)
    q.position.y=.175
   }
  }else{
   aisle(p,x);aisle(p,s*4)
   w.wall(center+s*4,-83.4,1.84,6.89,false)
   produce(p,s*11.87)
   w.wall(center+s*11.87,-83.77,1.4,8.18,false)
   w.hotSpot(center+s*10.56,-83,'supermarket','Bereket · Meyve ve sebze',2.64)
  }
 }
 if(mall){
  box(p,4.22,3.43,.37,0,1.73,-8.18,ink)
  for(const s of [-1,1])box(p,1.197,2.7,.1,s*.612,1.37,-7.922,'#859292')
  label(p,'ASANSÖR   /   '+(level+1),3.34,.49,0,3.067,-7.94,ink,cream)
  if(!level)w.wall(center,-92.18,4.23,.59)
  label(p,'0'+(level+1)+'     '+upper(floors[level]),7.9,.78,0,3.33,-3.18,ink,cream)
 }else{
  label(p,'KASA    /    ÖDEME',5.9,.81,0,3.26,-5.8,jade,cream)
  box(p,3.06,1.08,.842,0,.56,-6.73,jade)
  w.wall(center,-90.73,3.06,.85,false)
 }
 batch(p)
 return p
}

export function yamac(w){
 const p=group(scene),garden=group(p)
 floor(p,104,98,114,-.022,-82.4,finish('lawn','#acbe7b',24,24))
 floor(p,97,27,114,-.014,-84,finish('plaza','#dac9b8',26,7))
 floor(p,8,35,112,-.009,-87,finish('stone','#dccdaf',3,9))
 parking(w,group(p));cemetery(w,garden)
 const mall=shopShell(w,p,134,32,3),market=shopShell(w,p,89,30,1)
 const shops=floors.map((_,i)=>interiors(w,p,true,i)),grocery=interiors(w,p,false,0)
 w.hotSpot(134,-90.69,'liftMall','Asansör · Kat seç',2.95)
 w.hotSpot(134,-75.79,'directory','Yamaç AVM · Kat rehberi',1.97)
 for(const s of [-1,1]){
  const id=s<0?'shopWest':'shopEast'
  for(const z of [-81.72,-89.12])w.hotSpot(134+8*s,z,id,'Mağaza · Ürünleri incele',3.45)
  w.hotSpot(89+s*8,-89.09,'supermarket','Bereket · Alışveriş yap',3.24)
  w.hotSpot(89+s*5.9,-82.14,'supermarket','Bereket · Reyonu incele',2.76)
 }
 w.hotSpot(89,-89.32,'supermarket','Bereket · Kasadan alışveriş yap',2.87)
 w.hotSpot(89,-77,'supermarket','Bereket · Alışveriş yap',2.22)
 for(const [x,z,i] of [[126,-91.93,1],[142,-91.93,3],[89,-91.95,4],[97,-92,0]]){
  w.npc(x,z,i,0,false,['blue','denim','sage','blue','courier'][i])
  w.walkers.at(-1).staff={angle:0}
  w.wall(x,z,.47,.47,false)
 }
 for(const x of [65.84,163.64])for(let z=-44;z>=-128;z-=12){
  tree(p,x,z,.82,'olive');w.wall(x,z,.56,.56)
 }
 return c=>{
  p.visible=c.x>35&&c.z<25||c.x>13&&c.z< -34
  if(!p.visible)return
  const floor=levelAt(c),inside=inMall(c.x,c.z),supermarket=inSupermarket(c.x,c.z)
  garden.visible=c.z< -45&&c.x>43
  mall.visible=market.visible=c.x>33
  for(const [i,g] of shops.entries())g.visible=Math.abs(c.x-134)<35&&c.z< -47&&(!inside||floor===i)
  grocery.visible=Math.abs(c.x-89)<32&&c.z< -48
  if(inside||supermarket){
   const lamp=w.shopLight
   lamp.position.set(c.x,3.84+floor*floorHeight,c.z-1.32)
   lamp.intensity=19
  }
 }
}
