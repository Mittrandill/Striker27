import {PI,group,box,cyl,ell,beam,floor,label,finish,flat,batch,random,scene,poster,canvasMat,blob,combineInterior} from './engine.js'
import {clad} from './house-fabric.js'
import {shopShell} from './shop-facades.js'
import {tree,shrub} from './foliage.js'
import {furniture} from './props.js'
import {floors,floorHeight,inMall,inSupermarket,levelAt,stores} from './retail.js'

const cream='#f1ead8',ink='#19323b',brass='#c79755',jade='#146754',red='#a9382f'
const palette=[red,jade,'#e59c2b','#53658b','#e7dac1','#783c4b']
const upper=s=>s.toLocaleUpperCase('tr-TR')

function parking(w,p){
 const paint=finish('paint','#e8dcc0'),asphalt=finish('road','#998e88',21,9)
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
  floor(p,19,18,x,.016,z,w.pools)
  label(p,'P',.95,.95,x,2.71,z+.16,'#235285',cream)
  w.wall(x,z,.4,.4)
 }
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
  label(p,'P    BEREKET     •     YAMAÇ  AVM',5.8,.78,x,4.11,-37.85,jade,cream)
  label(p,'→   SERVİLİ   •   GÜNEŞ ÇİFTLİĞİ',5.8,.55,x,3.43,-37.85,ink,cream)
  box(p,6.5,.08,.12,x-.29,4.55,-38,ink)
 }
 batch(p)
}

function park(w,p){
 const path=finish('plaza','#dcbf98',17,1),wood=finish('timber','#995433')
 floor(p,5,31,112,-.003,-111,finish('stone','#e2c7a1',2,11))
 for(const z of [-105,-122])floor(p,74,3.55,112,-.006,z,path)
 for(const s of [-1,1]){
  const u=112+35*s
  floor(p,3.33,17,u,-.007,-113,finish('plaza','#dcbf98',1,5))
  for(let j=0;j<8;j++){
   const x=112+s*(5.85+j*4.87)
   for(const z of [-101,-127]){
    tree(p,x,z,.86+.27*random(j+z),'plane');w.wall(x,z,.46,.46)
   }
   for(let k=0;k<4;k++)shrub(p,x+k*s,0,-126,.88,.96,15,k+x,true)
  }
  for(let i=0;i<3;i++){
   const x=112+s*(8.21+i*10)
   tree(p,x,-112,1.16,'plane');w.wall(x,-112,.54,.54)
   for(let j=0;j<8;j++)shrub(p,x+2.2*Math.cos(j*.785),0,-112+1.77*Math.sin(j*.785),1.1,.75,20,j,true)
   for(let k=0;k<4;k++)box(p,2.42,.089,.14,x,.46,-107.72+.152*k,wood)
   for(const t of [-1,1])box(p,.11,.474,.52,x+t*.99,.229,-107.52,ink)
   w.wall(x,-107.52,2.42,.6,false)
   w.hotSpot(x,-107.52,'parkseat','Ihlamur Parkı · Dinlen',1.38)
  }
 }
 for(const x of [109,115]){
  box(p,.17,3.32,.17,x,1.66,-99,wood);w.wall(x,-99,.18,.18)
 }
 box(p,7.62,.16,.45,112,3.35,-99,wood)
 label(p,'IHLAMUR    PARKI',5.84,.63,112,2.91,-98.92,jade,cream)
 batch(p)
}

// Map the grain in metres, then cut anti-aliased grout joints into a polished
// limestone base. The warm bands under the luminaires are fixed to the floor.
function stoneFloor(p,width,mall){
 const scan=finish('limewash',mall?'#e4d6bf':'#d1d7d1',width/3.9,20/3.9)
 const tile=scan.clone()
 if(tile.normalScale){tile.normalScale.setScalar(.12);tile.roughness=.36}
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
 return ['SÜT','ZEYTİN','YULAF','KAHVE','UN','VİŞNE'].map((name,i)=>{
  const mat=canvasMat(192,224,(g,w,h)=>{
   g.fillStyle=palette[i];g.fillRect(0,0,w,h)
   g.fillStyle='#ffefcf';g.fillRect(0,22,w,87);g.fillRect(0,185,w,28)
   g.textAlign='center';g.fillStyle=ink;g.font='bold 17px Georgia';g.fillText('BEREKET',96,45)
   g.font='900 36px Arial';g.fillText(name,96,89,178)
   g.font='bold 14px Arial';g.fillText(i%2?'500 g':'1 kg',47,204)
   for(let j=0;j<19;j++)g.fillRect(90+j*4,189,j%2+1,18)
   g.fillStyle='#f1cb80'
   for(let j=0;j<4;j++)for(const s of [-1,1]){
    g.beginPath();g.ellipse(96+s*11,121+j*14,13,5,s*.46,0,Math.PI*2);g.fill()
   }
  },false)
  mat.roughness=.58
  return mat
 })
}
function aisle(p,x,prints){
 const shelf=group(p,x,0,.6)
 clad(shelf,1.22,1.77,6.85,0,.902,0,finish('clapboard','#dac7a9'),true)
 const printed=group(shelf)
 const metal=finish('enamel',ink)
 for(const k of [-1,1]){
  box(shelf,.078,1.87,.095,k*.672,.965,3.405,metal)
  box(shelf,.059,1.93,.089,k*.63,.985,-3.405,metal)
 }
 blob(shelf,0,.027,0,3.23,10.78,.88)
 for(let k=0;k<4;k++){
  const y=.21+.405*k
  box(shelf,1.82,.059,6.91,0,y,0,metal)
  box(shelf,1.78,.04,.36,0,y,3.54,metal)
  for(let j=-2;j<=2;j++){
   const i=(k+j+Math.abs(x))%6
   box(shelf,.293,.318,.31,j*.337,y+.185,3.55,finish('paper',palette[i]))
   poster(printed,.283,.31,j*.337,y+.185,3.709,prints[i])
  }
  for(const s of [-1,1])for(let j=0;j<15;j++){
   const tint=palette[(k+Math.floor(j/3)+Math.abs(x))%palette.length]
   const z=-3.06+j*.44
   const i=palette.indexOf(tint)
   if(Math.abs(x)===4&&k%2===0){
    cyl(shelf,.112,.122,.262,s*.752,y+.158,z,finish('enamel',tint))
    cyl(shelf,.052,.112,.062,s*.752,y+.318,z,cream)
    cyl(shelf,.052,.052,.043,s*.752,y+.367,z,tint)
    cyl(shelf,.123,.126,.083,s*.752,y+.176,z,cream)
   }else{
    box(shelf,.321,.316,.39,s*.753,y+.185,z,finish('paper',tint))
    poster(printed,.35,.309,s*.917,y+.185,z,prints[i],s*PI/2)
   }
  }
 }
 label(shelf,Math.abs(x)>7?'GIDA':'İÇECEK',1.73,.396,0,2,3.415,jade,cream)
 combineInterior(printed);batch(shelf)
}

function wardrobe(p,x,s){
 for(const u of [-1,1])cyl(p,.035,.048,2.25,x+u*2.48,1.13,0,brass,9)
 beam(p,[x-2.48,2.23,0],[x+2.48,2.23,0],.042,ink)
 for(let i=0;i<6;i++){
  const a=x-2+i*.8,col=finish('canvas',palette[(i+(s>0?3:0))%6],1.85,1.85)
  box(p,.04,.19,.05,a,2.15,0,ink)
  box(p,.526,.83,.207,a,1.629,0,col,.041)
  for(let j=-2;j<=2;j++)box(p,.067,.632,.065,a+.096*j,1.55,.087,col,.023)
  for(const k of [-1,1])beam(p,[a,2.106,0],[a+.294*k,1.98,0],.016,brass)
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

function produce(p,x){
 const wood=finish('walnut','#b67d4e')
 blob(p,x,.024,.23,3.65,11.3,.82)
 for(let j=0;j<6;j++){
  const z=-3.2+j*1.37
  box(p,1.39,.81,1.3,x,.41,z,wood)
  for(const s of [-1,1]){
   box(p,.072,.21,1.34,x+s*.66,.88,z,wood)
   box(p,1.38,.21,.074,x,.88,z+s*.62,wood)
  }
  const color=['#d13a25','#f6a62e','#90ac3c'][j%3]
  for(let k=0;k<16;k++){
   const u=x+(k%4-1.5)*.29,y=.94+.083*random(k+j),v=z+(Math.floor(k/4)-1.5)*.29
   ell(p,.145,.123+.034*random(k+3),.145,u,y,v,color,7)
   if(j%3!==1){
    cyl(p,.009,.016,.078,u,y+.155,v,'#624928',5)
    ell(p,.063,.014,.03,u+.048,y+.17,v,'#537334',6).rotation.z=.32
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
 label(p,'BEREKET',.505,.237,.866,1.522,-6.835,jade,cream)
 box(p,.226,.132,.254,1.19,1.146,-6.433,metal,.019)
 box(p,.163,.015,.085,1.19,1.217,-6.484,flat('#a1daba'))
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
  box(p,.039,.015,.024,1.14+i*.05,1.215,-6.416+j*.03,i===2?jade:cream)
 label(p,'B E R E K E T',1.88,.351,0,.602,-6.302,jade,cream)
 blob(p,0,.029,-6.73,5.4,2.49,.86)
}

function interiors(w,parent,mall,level){
 const center=mall?134:89,width=mall?32:30
 const p=group(parent,center,level*floorHeight,-84)
 stoneFloor(p,width,mall)
 const prints=mall?null:cartons()
 const metal=finish('enamel',ink),trim=finish('bronze',brass)
 for(const x of [-12,-6,0,6,12])for(const z of [-6,0,6])
  box(p,3.81,.146,.513,x,4.294,z,metal)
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
   if(!level)w.wall(center+at,z-84,.58,.65)
  }
 }
 for(const x of [-12,-6,0,6,12])for(const z of [-6,0,6])
  box(p,3.64,.118,.376,x,4.266,z,flat('#fff1d2',2))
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
  box(p,.73,.459,.061,x-.73,1.39,-6.59,ink)
  box(p,.095,.32,.079,x-.73,1.24,-6.59,ink)
  box(p,.41,.067,.35,x-.73,1.15,-6.59,ink)
  box(p,.34,.128,.28,x+.75,1.16,-6.31,ink)
  box(p,.24,.024,.17,x+.75,1.23,-6.31,flat('#97ccbe',1.25))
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
   label(p,upper(brand),6.82,.59,x,3.31,1.96,tone,cream)
   if(!level)wardrobe(p,x,s)
   else for(const [i,id] of stores[level][+(s>0)].stock.entries()){
    const count=stores[level][+(s>0)].stock.length
    const q=furniture(p,[id,x+(i-(count-1)/2)*(count===2?2.65:1.94),0,0,i],w.c)
    q.position.y=.175
   }
  }else{
   aisle(p,x,prints);aisle(p,s*4,prints)
   w.wall(center+s*4,-83.28,1.84,7.12,false)
   produce(p,s*11.87)
   w.wall(center+s*11.87,-83.77,1.4,8.18,false)
   w.hotSpot(center+s*10.56,-83,'supermarket','Bereket · Meyve ve sebze',2.64)
  }
 }
 if(mall){
  clad(p,4.22,4.33,.37,0,2.17,-8.18,finish('lining','#aa9c81'))
  box(p,2.72,2.88,.097,0,1.44,-7.949,metal)
  box(p,.229,.41,.065,1.69,1.29,-7.952,metal)
  cyl(p,.058,.058,.034,1.69,1.29,-7.907,flat('#e9af54',2)).rotation.x=PI/2
  for(const s of [-1,1])box(p,1.197,2.7,.1,s*.612,1.37,-7.833,finish('polished','#b9b4a6'))
  label(p,'ASANSÖR   /   '+(level+1),3.34,.49,0,3.253,-7.83,ink,cream)
  if(!level)w.wall(center,-92.18,4.23,.59)
  label(p,'0'+(level+1)+'     '+upper(floors[level]),7.9,.78,0,3.33,-3.18,ink,cream)
 }else{
  label(p,'KASA    /    ÖDEME',5.9,.81,0,3.26,-5.8,jade,cream)
  checkout(p,metal)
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
 parking(w,group(p));park(w,garden)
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
  if(x>160&&Math.abs(z+54)<7)continue
  tree(p,x,z,.82,'olive');w.wall(x,z,.56,.56)
 }
 return (c,dt,light)=>{
  p.visible=c.x<306&&(c.x>35&&c.z<25||c.x>13&&c.z< -34)
  if(!p.visible)return
  const floor=levelAt(c),inside=inMall(c.x,c.z),supermarket=inSupermarket(c.x,c.z)
  garden.visible=c.z< -45&&c.x>43&&c.x<223&&!supermarket&&!inside
  mall.visible=c.x>33&&!supermarket
  market.visible=c.x>33&&!inside
  mall.userData.update(c,dt,light);market.userData.update(c,dt,light)
  for(const [i,g] of shops.entries())g.visible=!supermarket&&Math.abs(c.x-134)<35&&c.z< -38&&(!inside||floor===i)
  grocery.visible=!inside&&Math.abs(c.x-89)<32&&c.z< -38
  if(inside||supermarket){
   // Reuse the town's three local lights. Two banks light the displays,
   // the third fills the aisle. Position them at actual ceiling fixtures.
   const center=inside?134:89,h=3.79+floor*floorHeight
   w.sun.hemi.intensity+=.58+(1-light)*.83
   w.sun.hemi.color.set(inside?'#ffeacc':'#f3f4ff')
   w.sun.hemi.groundColor.set('#bdac9a')
   scene.environmentIntensity=.4
   for(const [lamp,k] of [[w.shopLight,0],[w.streetLight,1],[w.doorLight,-1]]){
    lamp.position.set(center+6*k,h,k?Math.max(-90,Math.min(-84,c.z)):-78)
    lamp.color.set(inside?'#ffe6be':'#fff7e7')
    lamp.intensity=k?33:23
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
