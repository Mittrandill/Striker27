import {lindenPark} from './linden.js'
import {parkingWalk,bayLamps} from './yamac-walk.js'
import {parkingSurface} from './parking-bays.js'
import {vegetableStands} from './bereket.js'
import {salesDesk} from './shop-till.js'
import {concourse,recessed} from './concourse.js'
import {hangOuterwear} from './outerwear.js'
import {polishedFloors} from './polished-floors.js'
import {T,quality,PI,group,box,mesh,cyl,floor,label,finish,flat,batch,random,scene,poster,canvasMat,blob,combineInterior} from './engine.js'
import {fixedLamp} from './street-lights.js'
import {clad} from './house-fabric.js'
import {shopShell} from './shop-facades.js'
import {tree,shrub} from './foliage.js'
import {furniture} from './props.js'
import {floors,floorHeight,inMall,inSupermarket,levelAt,stores,market as supermarketStore} from './retail.js'

const cream='#f1ead8',ink='#19323b',brass='#c79755',jade='#146754',red='#a9382f'
const palette=[red,jade,'#e59c2b','#53658b','#e7dac1','#783c4b']
const upper=s=>s.toLocaleUpperCase('tr-TR')

function parking(w,p){
 floor(p,97,35,114,-.009,-54,parkingSurface())
 for(const [x,width] of [[100.8,5.12],[125,5.83]]){
  floor(p,width,12,x,-.003,-32,finish('road','#998e88',2,4))
  for(const s of [-1,1])box(p,.096,.009,11.1,x+s*(width*.5-.24),.005,-32.8,cream)
 }
 bayLamps(w,p)
 parkingWalk(w,p)
 for(const x of [89,134]){
  for(const k of [-1,0,1])floor(p,14,8,x+k*9,.017,-72.5,w.pools)
  for(const side of [-1,1]){
   const u=x+side*11.92
   clad(p,4.73,.55,1.18,u,.276,-72.03,finish('masonry','#c7b497'))
   box(p,4.86,.103,1.26,u,.571,-72.03,finish('stonework','#ecddc5'))
   box(p,4.57,.046,1.01,u,.633,-72.03,finish('highland','#856447'))
   for(let i=-2;i<=2;i++)shrub(p,u+i*.87,.61,-72.03,1.1,.9,22,u+i,true)
   blob(p,u,.013,-72.03,6.9,2.34,.87)
   w.wall(u,-72.03,4.85,1.26,false)
  }
 }
 for(const x of [100.84,125]){
  const pole=x-3.44
  cyl(p,.074,.081,4.56,pole,2.28,-38,ink,9)
  w.wall(pole,-38,.21,.21)
  label(p,'P    PANORA     •     ALTIS  AVM',5.8,.78,x,4.11,-37.85,jade,cream)
  label(p,'→   CYPRESS   •   SOLIS ÇİFTLİĞİ',5.8,.55,x,3.43,-37.85,ink,cream)
  box(p,6.5,.08,.12,x-.29,4.55,-38,ink)
 }
 batch(p)
}

// Map the grain in metres, then cut anti-aliased grout joints into a polished
// limestone base. The warm bands under the luminaires are fixed to the floor.
function stoneFloor(p,width,mall){
 const scan=finish('marble',mall?'#dfcbb2':'#c6d4d1',width/4.78,20/4.78)
 const tile=scan.clone()
 if(tile.normalScale){tile.normalScale.setScalar(.215);tile.roughness=.428}
 tile.customProgramCacheKey=()=>scan.customProgramCacheKey()+'-slabs-'+width
 tile.onBeforeCompile=(shader,renderer)=>{
  scan.onBeforeCompile.call(tile,shader,renderer)
  shader.vertexShader='varying vec2 groundUV;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   groundUV=(uv-.5)*vec2(${width}.,20.);
  `)
  shader.fragmentShader='varying vec2 groundUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 panel=groundUV/vec2(${mall?'1.2,.8':'.75,.75'});
   vec2 joint=abs(fract(panel+.5)-.5), fw=max(fwidth(panel),vec2(.001));
   vec2 edge=1.-smoothstep(vec2(.001),fw+.004,joint);
   float vein=fract(sin(dot(floor(panel),vec2(6.47,23.53)))*165.69);
   diffuseColor.rgb*=(.96+.072*vein)*(1.-.34*max(edge.x,edge.y)*clamp(.021/max(fw.x,fw.y),0.,1.));
   vec2 falloff=(mod(groundUV+3.,6.)-3.)*vec2(.32,.47);
   diffuseColor.rgb*=.84+.24*exp(-dot(falloff,falloff));
  `)
 }
 delete tile.userData.surface
 scene.userData.polish?.register(tile,p.position.x,p.position.y+.006,width)
 floor(p,width,20,0,.006,0,tile)
 for(const s of [-1,1]){
  const x=s*(mall?2.7:2.36)
  box(p,.12,.009,19.86,x,.011,0,finish(mall?'bronze':'enamel',mall?brass:jade))
  box(p,.026,.01,19.86,x+s*.124,.011,0,ink)
 }
 if(mall)for(const s of [-1,1]){
  floor(p,11.8,16,s*9.33,.012,0,finish('floor','#ddbf9c',4.73,6.41))
  box(p,.055,.009,16,3.43*s,.016,0,finish('bronze',brass))
 }
}

// Share printed cartons across all four gondolas, with a paper label,
// colour band, product silhouette, net weight and barcode.
function cartons(){
 const prints=['SÜT','ZEYTİN','YULAF','KAHVE','UN','VİŞNE'].map((name,i)=>{
  const mat=canvasMat(232,244,(g,w,h)=>{
   g.fillStyle=i===4?'#c68242':palette[i];g.fillRect(0,0,w,h)
   g.fillStyle='#ffefcf';g.fillRect(0,14,w,82);g.fillRect(0,202,w,31)
   g.textAlign='center';g.fillStyle=ink;g.font='bold 18px Georgia';g.fillText('PANORA',116,38)
   g.font='900 39px Arial';g.fillText(name,116,82,198)
   g.font='bold 16px Arial';g.fillText(i===0||i===5?'1 L':i===4?'1 kg':'500 g',59,223)
   for(let j=0;j<27;j++)g.fillRect(114+j*4,207,j%2+1,22)
   g.save();g.translate(116,149)
   if(i===0){
    g.fillStyle=cream;g.beginPath();g.arc(0,10,28,0,PI)
    g.lineTo(0,-41);g.fill()
   }else if(i===1||i===3||i===5){
    for(const s of [-1,1]){
     g.fillStyle=i===1?'#a5c448':i===3?'#462719':'#e3432c'
     g.beginPath();g.ellipse(26*s,11,23,i===5?22:30,-s*.423,0,PI*2);g.fill()
     g.fillStyle='#ffdf9f';g.beginPath();g.ellipse(27*s-6,1,4,i===3?24:8,-s*.423,0,PI*2);g.fill()
     if(i!==3){
      g.strokeStyle='#e7be79';g.lineWidth=4;g.beginPath()
      g.moveTo(20*s,-4);g.lineTo(5,-37);g.stroke()
     }
    }
   }else{
    g.fillStyle='#ffdd9f'
    for(let j=0;j<5;j++)for(const s of [-1,1]){
     g.beginPath();g.ellipse(s*16,j*17-35,17,6,s*.46,0,PI*2);g.fill()
    }
   }
   g.restore()
  },false)
  mat.roughness=.58
  return mat
 })
 const wraps=['SU','SÜT','VİŞNE','MADEN SUYU','AYRAN','ELMA'].map((name,i)=>canvasMat(376,124,(g,w,h)=>{
  g.fillStyle=i===4?'#2a8177':palette[i];g.fillRect(0,0,w,h)
  g.fillStyle='#fbedd0';g.fillRect(0,13,w,91)
  for(let j=0;j<2;j++){
   const x=94+j*188
   g.fillStyle=ink;g.textAlign='center';g.font='bold 15px Georgia';g.fillText('PANORA',x,37)
   g.font='900 29px Arial';g.fillText(name,x,72,119)
   g.font='bold 13px Arial';g.fillText('750 ml',x,95)
  }
 },false))
 return {prints,wraps}
}
function aisle(p,x,{prints,wraps}){
 const shelf=group(p,x,0,.6)
 clad(shelf,1.22,1.77,6.85,0,.902,0,finish('clapboard','#dac7a9'),true)
 const printed=group(shelf),goods=Math.abs(x)>7
 const metal=finish('enamel',ink),edge=finish('bronze',brass)
 const sleeve=new T.CylinderGeometry(.083,.086,.138,10,1,true)
 for(const k of [-1,1]){
  box(shelf,.078,1.87,.095,k*.672,.965,3.405,metal)
  box(shelf,.059,1.93,.089,k*.63,.985,-3.405,metal)
  for(const z of [-3.416,-1.375,1.375,3.416])box(shelf,.041,1.664,.033,k*.943,.988,z,metal)
 }
 blob(shelf,0,.027,0,3.23,10.78,.88)
 for(let k=0;k<4;k++){
  const y=.21+.405*k
  box(shelf,1.891,.059,6.923,0,y,0,metal)
  box(shelf,1.78,.05,.36,0,y,3.54,metal)
  box(shelf,1.781,.022,.014,0,y+.008,3.724,edge)
  for(let j=-2;j<=2;j++){
   const i=goods?[1,2,3,4][(k+j+10)%4]:[0,5][(k+j+4)%2]
   box(shelf,.293,.318,.31,j*.337,y+.185,3.55,finish('paper',palette[i]))
   poster(printed,.283,.31,j*.337,y+.185,3.709,prints[i])
  }
  for(const s of [-1,1]){
   box(shelf,.026,.024,6.889,s*.946,y+.007,0,edge)
   const bottles=!goods&&k%2===0,n=bottles?26:15
   for(let j=0;j<n;j++){
    const kind=k+Math.floor(j/(bottles?5:3))+Math.abs(x)
    const i=bottles?kind%6:goods?[1,2,3,4][kind%4]:[0,5][Math.floor(kind/2)%2],tint=palette[i]
    const z=(j-(n-1)/2)*(bottles?.253:.44)
    if(bottles){
     const u=s*(.789+.021*random(k*74+j))
     cyl(shelf,.077,.081,.237,u,y+.15,z,finish('enamel',i===0||i===3?'#457984':i===1||i===4?cream:tint),10)
     cyl(shelf,.032,.077,.056,u,y+.295,z,cream,10)
     cyl(shelf,.032,.032,.041,u,y+.343,z,i===1?'#418bd8':tint,9)
     mesh(printed,sleeve,wraps[i],u,y+.153,z,false).rotation.y=.126*(random(j)-.5)
    }else{
     box(shelf,.321,.316,.39,s*.753,y+.185,z,finish('paper',tint))
     poster(printed,.35,.309,s*.917,y+.185,z,prints[i],s*PI/2)
    }
   }
  }
 }
 box(shelf,1.912,.061,6.957,0,1.824,0,metal)
 for(const k of [-1,1])box(shelf,.042,.019,6.778,k*.888,1.789,0,flat('#ffeca4',1.821))
 const number=[-8,-4,4,8].indexOf(x)+1
 const caption='0'+number+'    /    '+(goods?'GIDA':'İÇECEK')
 for(const d of [-1,1]){
  const z=d*3.451
  box(shelf,1.891,.441,.105,0,2.053,z,metal)
  label(shelf,caption,1.811,.382,0,2.053,z+.057,jade,cream)
  label(shelf,caption,1.811,.382,0,2.053,z-.057,jade,cream,PI)
 }
 combineInterior(printed);batch(shelf)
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
    for(let k=0;k<3;k++)box(p,.67,.114,.65,x,y+.1+.12*k,z,finish('canvas',k===1?cream:color),.034)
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

function checkout(p,metal){
 // A belt, recessed scanner and a customer-facing card reader at the till.
 clad(p,3.06,1.01,.842,0,.51,-6.73,finish('lining','#236348'))
 box(p,3.11,.127,.871,0,.076,-6.73,metal)
 clad(p,3.17,.096,.939,0,1.052,-6.73,finish('walnut','#ce9261'))
 box(p,1.55,.025,.64,-.662,1.112,-6.73,finish('rubber','#333630'))
 for(const z of [-7.08,-6.38])box(p,1.59,.052,.043,-.662,1.125,z,metal)
 box(p,.531,.029,.562,.429,1.115,-6.72,metal)
 box(p,.417,.012,.44,.429,1.132,-6.72,finish('polished','#142b35'))
 box(p,.351,.009,.012,.429,1.14,-6.72,flat('#fd4c33',1.52))
 box(p,.064,.441,.061,.866,1.324,-6.87,metal)
 box(p,.565,.329,.063,.866,1.524,-6.87,metal,.02)
 label(p,'ÖDEME',.505,.237,.866,1.522,-6.835,jade,cream)
 box(p,.226,.132,.254,1.19,1.146,-6.433,metal,.019)
 box(p,.163,.015,.085,1.19,1.217,-6.484,flat('#a1daba'))
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
  box(p,.039,.015,.024,1.14+i*.05,1.215,-6.416+j*.03,i===2?jade:cream)
 label(p,'P A N O R A',1.88,.351,0,.602,-6.302,jade,cream)
 blob(p,0,.029,-6.73,5.4,2.49,.86)
}

// One repeated photometric layout for all three decks. Keep the ceiling
// field between the walls so the car park still receives its own light.
function retailLights(x,width,mall){
 const clip=[x-width/2,x+width/2,-94.16,-74.1],band=[-.9,4.58]
 if(mall){
  fixedLamp(scene,x,3.483,-81.075,6.45,4.871,{width:2.721,cone:.427,clip,band})
  fixedLamp(scene,x,2.682,-91.397,5.367,3.671,{width:2.578,cone:.739,clip,band})
 }
 for(const u of [-12,-6,0,6,12])for(const v of [-6,0,6]){
  fixedLamp(scene,x+u,4.162,v-84,mall?17.31:23.51,6.749,{width:3.586,cone:.833,clip,band})
 }
 for(const s of [-1,1]){
  fixedLamp(scene,x+s*8,3.324,-91.162,7.475,4.712,{width:4.311,cone:.57,clip,band})
  fixedLamp(scene,x+s*(mall?14.214:11.87),2.752,-84,mall?3.779:6.973,3.357,{angle:PI/2,width:mall?12.621:7.84,cone:.45,clip,band})
  if(!mall)fixedLamp(scene,x+s*13.875,3.467,-84,3.671,3.13,{angle:PI/2,width:11.62,cone:.5,clip,band})
  for(const u of [5.47,11.683]){
   const front=[x-width/2,x+width/2,-74.11,-69.844]
   fixedLamp(scene,x+s*u,3.241,-73.337,9.47,4.52,{width:5.161,cone:.661,clip:front})
   if(mall)fixedLamp(scene,x+s*u,7.894,-73.161,6.25,4.417,{width:5.17,cone:.54,clip:front})
  }
  fixedLamp(scene,x+s*2.075,3.122,-72.981,12.874,4.736,{width:3.462,cone:.743})
 }
}
function interiors(w,parent,mall,level){
 const center=mall?134:89,width=mall?32:30
 const p=group(parent,center,level*floorHeight,-84)
 stoneFloor(p,width,mall)
 if(!level)retailLights(center,width,mall)
 const prints=mall?null:cartons()
 const metal=finish('enamel',ink),trim=finish('bronze',brass)
 recessed(p,mall)
 for(const s of [-1,1]){
  const u=s*(width/2-.196)
  clad(p,.084,1.046,19.8,u,.531,0,finish('lining','#aa9178'))
  box(p,.125,.058,19.84,u,1.06,0,trim)
  clad(p,.085,3.17,19.72,u,2.68,0,finish(mall?'clapboard':'painted',mall?'#d4c6b2':'#ebe2cc'))
  for(const z of [-4.27,5.64]){
   const at=s*(mall?3.61:2.84)
   clad(p,.54,4.37,.61,at,2.19,z,finish(mall?'lining':'brick',mall?'#d3b48f':'#dbad8b'))
   blob(p,at,.028,z,1.95,2.09,.79)
   for(const y of [.14,3.74,4.19])box(p,.59,.118,.66,at,y,z,metal)
   box(p,.069,3.37,.634,at,1.946,z,trim)
   if(!level)w.wall(center+at,z-84,mall?.863:.58,mall?.853:.65)
  }
 }
 for(const s of [-1,1]){
  const x=s*8
  const brand=mall?stores[level][+(s>0)].name:s<0?'MANAV':'ŞARKÜTERİ'
  const tone=mall?[red,'#145571',ink][level]:jade
  clad(p,10.9,3.95,.22,x,1.976,-9.7,finish(mall?'clapboard':'brick',mall?'#d2b087':'#edb489'),true)
  for(let j=-16;j<=16;j++)box(p,.057,3.86,.079,x+j*.325,1.933,-9.559,finish('timber','#80563d'))
  box(p,8.32,1.17,.129,x,2.66,-9.48,metal)
  label(p,upper(brand),7.64,.942,x,2.66,-9.394,tone,cream)
  clad(p,4.8,1.01,.98,x,.51,-6.58,finish('lining',tone))
  box(p,4.855,.111,1.028,x,.118,-6.58,metal)
  box(p,4.877,.043,1.055,x,.955,-6.58,trim)
  blob(p,x,.033,-6.56,8.61,2.55,.91)
  clad(p,4.99,.098,1.099,x,1.064,-6.58,finish('walnut','#ae835f'))
  salesDesk(p,w.c,x,mall?stores[level][+(s>0)]:supermarketStore,tone)
  label(p,'KASA',1.67,.45,x,.58,-6.079,tone,cream)
  if(!level){
   w.wall(center+x,-90.58,4.98,1.1,false)
   w.wall(center+x,mall?-84:-83.28,mall?6.26:2,mall?2.41:7.12,false)
  }
  if(mall){
   displayWall(p,s,level,tone)
   if(!level)w.wall(center+15.28*s,-84,1,14.4,false)
   box(p,6.26,.105,2.37,x,.064,0,ink)
   box(p,6.2,.026,2.33,x,.129,0,brass)
   clad(p,6.14,.036,2.29,x,.154,0,finish('walnut','#fad7a8'))
   blob(p,x,.034,0,10.4,4.58,.92)
   for(const a of [-1,1]){
    box(p,.07,1.16,.07,x+a*3.3,3.82,1.93,brass)
    box(p,.08,4.35,.12,x+a*5.38,2.18,-9.54,brass)
   }
   box(p,6.934,.675,.069,x,3.31,1.916,metal)
   label(p,upper(brand),6.82,.59,x,3.31,1.96,tone,cream)
   label(p,upper(brand),6.82,.59,x,3.31,1.877,tone,cream,PI)
   if(!level)hangOuterwear(p,stores[0][+(s>0)],x)
   else for(const [i,id] of stores[level][+(s>0)].stock.entries()){
    const count=stores[level][+(s>0)].stock.length
    const q=furniture(p,[id,x+(i-(count-1)/2)*(count===2?2.65:1.94),0,0,i],w.c)
    q.position.y=.175
   }
  }else{
   aisle(p,x,prints);aisle(p,s*4,prints)
   w.wall(center+s*4,-83.28,1.84,7.12,false)
   w.wall(center+s*11.87,-83.77,1.4,8.18,false)
   w.hotSpot(center+s*10.56,-83,'supermarket','Panora · Meyve ve sebze',2.64)
  }
 }
 if(mall){
  concourse(p,level)
  if(!level)w.wall(center,-92.18,4.23,.951)
 }else{
  box(p,6.017,.906,.109,0,3.26,-5.862,metal)
  for(const x of [-2.63,2.63])box(p,.034,.78,.037,x,4.02,-5.861,metal)
  label(p,'KASA    /    ÖDEME',5.9,.81,0,3.26,-5.8,jade,cream)
  label(p,'↑   ÇIKIŞ   /   OTOPARK',5.9,.81,0,3.26,-5.923,jade,cream,PI)
  box(p,5.06,1.193,.13,0,2.643,-9.69,metal)
  label(p,'İYİ   GÜNLER',4.94,1.075,0,2.643,-9.62,jade,cream)
  vegetableStands(p)
  checkout(p,metal)
  w.wall(center,-90.73,3.06,.85,false)
 }
 batch(p)
 return p
}

export function yamac(w){
 // The fixed walls, shop displays and trees take part in town occlusion.
 // The moving door leaves are separate roots tagged in shop-facades.
 const p=group(w.static),garden=group(p)
 if(quality)scene.userData.polish=polishedFloors(scene,w)
 floor(p,104,114,114,-.022,-90.4,finish('lawn','#acbe7b',24,27.918))
 floor(p,97,27,114,-.014,-84,finish('plaza','#dac9b8',26,7))
 floor(p,8,35,112,-.009,-87,finish('stone','#dccdaf',3,9))
 parking(w,group(p))
 const park=lindenPark(w,garden)
 const mall=shopShell(w,p,134,32,3),market=shopShell(w,p,89,30,1)
 const shops=floors.map((_,i)=>interiors(w,p,true,i)),grocery=interiors(w,p,false,0)
 scene.userData.polish?.parts.push(mall,market,...shops,grocery,garden)
 w.hotSpot(134,-90.69,'liftMall','Asansör · Kat seç',2.95)
 w.hotSpot(134,-75.79,'directory','Altis AVM · Kat rehberi',1.97)
 for(const s of [-1,1]){
  const id=s<0?'shopWest':'shopEast'
  for(const z of [-81.72,-89.12])w.hotSpot(134+8*s,z,id,'Mağaza · Ürünleri incele',3.45)
  w.hotSpot(89+s*8,-89.09,'supermarket','Panora · Alışveriş yap',3.24)
  w.hotSpot(89+s*5.9,-82.14,'supermarket','Panora · Reyonu incele',2.76)
 }
 w.hotSpot(89,-89.32,'supermarket','Panora · Kasadan alışveriş yap',2.87)
 w.hotSpot(89,-77,'supermarket','Panora · Alışveriş yap',2.22)
 for(const [x,z,i,key] of [[126,-91.93,1,'west'],[142,-91.93,3,'east'],[89,-91.95,4,'checkout'],[97,-92,0,'produce']]){
  w.npc(x,z,i,0,key)
  w.walkers.at(-1).staff={angle:0}
  w.wall(x,z,.47,.47,false)
 }
 for(const x of [65.84,163.64])for(let z=-44;z>=-128;z-=12){
  if(x>160&&Math.abs(z+54)<7)continue
  tree(p,x,z,.82,'olive');w.wall(x,z,.56,.56)
 }
 return (c,dt,light)=>{
  p.visible=c.x<306&&(c.x>35&&c.z<25||c.x>13&&c.z< -34)
  if(!p.visible)return
  const floor=levelAt(c),inside=inMall(c.x,c.z),supermarket=inSupermarket(c.x,c.z)
  garden.visible=c.z< -45&&c.x>43&&c.x<223&&!supermarket&&!inside
  if(garden.visible)park(c,w.weather.climate)
  mall.visible=c.x>33&&!supermarket
  market.visible=c.x>33&&!inside
  mall.userData.update(c,dt,light);market.userData.update(c,dt,light)
  // Neither the loading wall nor the side returns have openings. Preserve
  // the displays at the entrance and while looking through the front glass.
  const shopfront=c.z> -94.31&&c.z< -38
  for(const [i,g] of shops.entries())g.visible=shopfront&&!supermarket&&Math.abs(c.x-134)<35&&(!inside||floor===i)
  grocery.visible=shopfront&&!inside&&Math.abs(c.x-89)<32
  if(inside||supermarket){
   // Reuse the town's three local lights. Two banks light the displays,
   // the third fills the aisle. Position them at actual ceiling fixtures.
   const center=inside?134:89,h=3.79+floor*floorHeight
   w.sun.hemi.intensity+=.074+(1-light)*.279
   w.sun.hemi.color.set(inside?'#ffeacc':'#f3f4ff')
   w.sun.hemi.groundColor.set('#bdac9a')
   scene.environmentIntensity=.4
   for(const [lamp,k] of [[w.shopLight,0],[w.streetLight,1],[w.doorLight,-1]]){
    lamp.position.set(center+6*k,h,k?Math.max(-90,Math.min(-84,c.z)):-78)
    lamp.color.set(inside?'#ffe6be':'#fff7e7')
    lamp.intensity=k?7.1:5.45
   }
  }else if(c.z< -36&&c.z> -75){
   const x=c.x<112?89:134
   w.shopLight.position.set(x,3.36,-72.66)
   w.shopLight.intensity=21*(1-light)
   w.streetLight.position.set(c.x<88?70:c.x<114?106:c.x<143?121.5:160,5.44,c.z< -54?-65:-43)
   w.streetLight.intensity=59*(1-light)
  }
 }
}
