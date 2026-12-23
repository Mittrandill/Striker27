import {PI,group,box,cyl,flat,label,floor,blob,finish,batch,quality,random,poster,canvasMat} from './engine.js'
import {tree,Leaves,sage,GroundFlowers} from './foliage.js'
import {limits} from './lots.js'
import {railway} from './railway.js'
import {glassPane} from './surfaces.js'

const iron='#233437',gold='#b48d4f',ivory='#f4e5d1',teal='#245452',oak='#905737'

// Paving follows the actual setbacks between lots. One continuous stone
// pattern runs down each lane, with narrow brick courses at its edges.
function lane(t,x1,z1,x2,z2,w,tint='#dac6aa'){
 const x=(x1+x2)/2,z=(z1+z2)/2,length=Math.hypot(x2-x1,z2-z1)
 const p=group(t.root,x,0,z)
 p.rotation.y=Math.atan2(z1-z2,x2-x1)
 const height=z1===z2?-.009:-.014
 floor(p,length,w,0,height,0,finish('plaza',tint,length/3.4,w/3.4))
 for(const s of [-1,1]){
  const edge=s*(w/2-.078)
  box(p,length,.022,.133,0,height+.004,edge,'#a46950')
  box(p,length,.018,.062,0,height+.005,edge-s*.128,ivory)
 }
 for(let i=-length*.5+3;i<length*.5-1.9;i+=8.4){
  const u=w*.5-.369
  box(p,.497,.016,.326,i,height+.014,u,iron)
  for(let j=-3;j<=3;j++)box(p,.035,.015,.294,i+j*.059,height+.025,u,'#63645d')
 }
 batch(p)
 t.blocks.push({q:p,x,z,range:length/2+38})
}

function sign(t,x,z,lines,angle=0){
 const p=group(t.root,x,0,z)
 p.rotation.y=angle
 cyl(p,.057,.082,3.36,0,1.68,0,iron,9)
 cyl(p,.161,.194,.34,0,.17,0,iron,9)
 cyl(p,.128,.144,.06,0,3.12,0,gold,10)
 cyl(p,.176,.137,.365,0,3.33,0,flat('#ffddad',1.72),8)
 cyl(p,.043,.247,.125,0,3.562,0,iron,8)
 lines.forEach(([a,b],i)=>{
  const y=2.834-i*.399
  box(p,2.441,.378,.163,0,y,0,gold)
  for(const s of [-1,1])label(p,s===1?a:b,2.399,.344,0,y,s*.088,i?'#8a4634':teal,ivory,s>0?0:PI)
 })
 floor(p,8,8,0,.024,0,t.world.pools)
 batch(p);t.world.wall(x,z,.36,.36)
 t.blocks.push({q:p,x,z,range:44})
}

function bench(t,p,x,z){
 for(const s of [-1,1]){
  box(p,.095,.45,.58,x+s*.789,.226,z,iron)
  box(p,.093,.64,.065,x+s*.789,.681,z-.257,iron).rotation.x=-.145
 }
 for(let i=-2;i<=2;i++)box(p,1.976,.062,.102,x,.448,z+.116*i,oak)
 for(let i=0;i<3;i++)box(p,1.976,.119,.059,x,.631+.143*i,z-.241-.019*i,oak)
 blob(p,x,.019,z,3.06,1.62,.68)
 const u=p.position.x+x,v=p.position.z+z
 t.world.wall(u,v,1.98,.594,false)
 t.world.hotSpot(u,v,'parkseat','Gölgede dinlen',1.39)
}

function bin(t,p,x,z){
 t.world.bins.push([p.position.x+x,p.position.z+z])
 cyl(p,.237,.196,.742,x,.372,z,iron,10)
 for(const y of [.122,.688,.936])cyl(p,.261,.257,.059,x,y,z,y===.688?gold:iron,10)
 for(const s of [-1,1])box(p,.042,.268,.091,x+s*.206,.812,z,iron)
 t.world.wall(p.position.x+x,p.position.z+z,.49,.49,false)
}

// Small-scale furnishings between driveways. Keep the parked bicycle,
// both foot traffic lanes and the view into the courtyards unobstructed.
function kerbside(t){
 for(const [x,z] of [[-35,-95.7],[-16.82,-95.7],[21.24,-95.7],[40.31,-95.7]]){
  const p=group(t.root,x,0,z)
  bench(t,p,0,0)
  bin(t,p,1.437,0)
  batch(p)
  t.blocks.push({q:p,x,z,range:34})
 }
 // Painted letter box, recessed mouth, hinged collection door.
 const x=4.46,z=-95.656,p=group(t.root,x,0,z)
 const enamel=finish('enamel','#a34230')
 cyl(p,.207,.225,.692,0,.351,0,iron,10)
 box(p,.593,.814,.492,0,1.024,0,enamel,.044)
 box(p,.625,.124,.518,0,1.426,0,enamel,.048)
 box(p,.464,.386,.021,0,.879,.25,iron)
 box(p,.434,.362,.026,0,.879,.264,enamel)
 box(p,.401,.049,.015,0,1.243,.251,iron)
 box(p,.461,.039,.085,0,1.289,.269,gold).rotation.x=.192
 cyl(p,.029,.029,.032,.14,.863,.289,gold,8).rotation.x=PI/2
 label(p,'POSTA',.331,.082,0,1.136,.253,'#a34230',ivory)
 batch(p)
 t.world.wall(x,z,.606,.507,false)
 t.blocks.push({q:p,x,z,range:31})
}

// Keep each bed's leaf and flower data in two buffers. The occasional
// open side of a pocket garden doubles as a place to rest.
function planter(t,x,z,width,kind,seat=false){
 const p=group(t.root,x,0,z),leaves=new Leaves(),petals=new GroundFlowers()
 const soil=finish('stonework','#584431')
 box(p,width,.31,1.162,0,.149,0,finish('stonework','#cdaf87'))
 box(p,width+.054,.073,1.228,0,.324,0,ivory)
 box(p,width-.203,.031,.973,0,.361,0,soil)
 const seed=x*19+z,n=Math.floor(width/.47)
 const colour=x<0?'#f2a380':z< -100?'#e76672':'#a99be2'
 for(let i=0;i<n;i++){
  const u=width*((i+.5)/n-.5),h=.37+.19*random(i+seed)
  leaves.bush(u,.364,.171,.334,h,quality?23:16,i+seed,i%3?sage:undefined)
  leaves.bush(u,.364,-.22,.325,h+.18,quality?27:17,i+seed+3)
  petals.cluster(u,h+.32,.279,.23,.095,.139,quality?8:4,i%3?colour:'#ffeac4')
 }
 leaves.finish(p,false)
 const near=group(p)
 near.userData.near=quality?28:17
 petals.draw(near)
 if(kind){
  const u=width*.231*(x<0?1:-1)
  tree(p,u,-.097,.89,kind)
  t.world.wall(x+u,z-.097,.375,.375)
 }
 t.world.wall(x,z,width,1.21,false)
 if(seat){
  bench(t,p,0,1.026)
  bin(t,p,1.66,1.084)
 }
 batch(p)
 t.blocks.push({q:p,x,z,range:quality?45:36})
}

function shelter(t){
 const x=-36.26,z=-52.65,p=group(t.root,x,0,z)
 const pane=glassPane({color:'#7bafb1',opacity:.29,transparent:true,depthWrite:false,roughness:.29,metalness:.22})
 for(const s of [-1,1]){
  box(p,.077,2.55,.084,1.195*s,1.261,0,teal)
  box(p,.084,.092,1.418,1.195*s,2.468,.56,teal)
  box(p,.065,.614,.078,1.195*s,2.238,.201,teal).rotation.x=.801
  box(p,.069,.457,.349,s*.61,.233,.245,iron)
 }
 box(p,2.32,2.117,.041,0,1.243,0,pane).castShadow=false
 for(const y of [.19,1.262,2.306])box(p,2.39,.049,.047,0,y,0,gold)
 for(let i=0;i<4;i++)box(p,1.74,.056,.092,0,.473,.098+i*.108,oak)
 box(p,2.71,.124,1.577,0,2.564,.585,teal).rotation.x=.069
 box(p,2.658,.243,.088,0,2.461,1.344,gold)
 box(p,2.289,.036,.14,0,2.471,.693,flat('#ffecc3',1.7))
 label(p,'27G    ÇAMLI YOL   •   GAR',2.613,.221,0,2.465,1.397,teal,ivory)
 const posterMap=canvasMat(224,284,g=>{
  g.fillStyle='#f9f1e4';g.fillRect(0,0,224,284)
  g.fillStyle='#133b3f';g.fillRect(0,0,224,65)
  g.fillStyle='#fbe4ad';g.font='bold 37px Arial';g.fillText('27G',15,45)
  g.font='bold 17px Arial';g.fillText('5 DAKİKA',124,40)
  g.fillStyle='#bb5a41';g.fillRect(25,103,7,89)
  for(const [i,name] of ['Çamlı Yol','Bebek Garı'].entries()){
   g.fillStyle='#175858';g.beginPath();g.arc(28,103+i*89,10,0,PI*2);g.fill()
   g.font='bold 24px Arial';g.fillText(name,52,113+i*89)
  }
  g.font='bold 19px Arial';g.fillText('Ücretsiz aktarma',28,258)
 })
 poster(p,.627,.797,.638,1.74,.058,posterMap)
 floor(p,3.04,1.114,0,-.004,.369,finish('stone','#dfd5be'))
 for(let i=-8;i<=8;i++)box(p,.084,.018,.183,i*.166,.009,1.011-.041*i,'#e0ae65').rotation.y=.242
 t.world.wall(x,z,2.46,.114)
 t.world.wall(x,z+.25,1.76,.437,false)
 t.world.hotSpot(-36,-51.7,'bus','27G ile Bebek Garı’na git · 5 dk',1.474)
 batch(p)
 t.blocks.push({q:p,x,z,range:50})
}

export function neighbourhood(t){
 // Bound the two corners outside the campus, including pathfinding cells.
 const span=limits.west-limits.side,mid=-limits.side-span/2
 t.world.wall(mid,-(limits.north+117.5)/2,span,limits.north-117.5)
 t.world.wall(mid,(limits.south+1)/2,span,limits.south-1)
 lane(t,0,-56,0,-122,3.22)
 lane(t,-62,-54,-42,-54,1.93)
 lane(t,-62,-21.06,-46,-21.06,1.956)
 lane(t,46,-21.06,61,-21.06,1.956)
 lane(t,60.62,-53,60.62,-117.48,1.79)
 lane(t,-60.62,-54,-60.62,-117.48,1.794)
 lane(t,41,-52.92,61.6,-52.92,2.2)
 lane(t,23.44,-55.08,23.44,-69.988,1.991)
 lane(t,0,-69.98,61,-69.98,2.48,'#dac1a5')
 lane(t,45.22,-71.19,45.22,-79.6,2.321)
 lane(t,26.39,-106.28,26.39,-118.99,2.536)
 lane(t,-34.302,-53.15,-34.302,-66.86,1.461)
 lane(t,-61.46,-66.86,-33.61,-66.86,2.33)
 lane(t,-61.58,-118.93,61.58,-118.93,4.584)
 sign(t,-1.938,-70.45,[['↑  BEBEK GARI','↑  ÇAMLI YOL'],['DUTLU AVLU  ›','‹  DUTLU AVLU']])
 sign(t,46.815,-70.855,[['‹  SEDİR GEÇİDİ','SEDİR GEÇİDİ  ›']])
 sign(t,-54.806,-55.431,[['‹  KULÜP TESİSLERİ','KULÜP TESİSLERİ  ›']])
 sign(t,10.96,-116.91,[['‹  KAHVECİ','KAHVECİ  ›'],['ATÖLYE  ›','‹  ATÖLYE']])
 for(const [x,z,w,k,seat] of [
  [-56.78,-63.28,4.18,'olive',true],[56.69,-63.91,4.02,'lemon',true],
  [-50.88,-51.61,3.29,null],[48.32,-51.25,3.51,null],
  [-44.568,-88.36,4.563,null],[-26.628,-88.35,3.793,null],
  [-6.97,-88.36,4.215,null],[10.313,-88.36,2.64,null],
  [29.66,-88.4,2.12,null],[52.14,-88.387,2.621,null],
  [8.19,-71.49,5.42,null],[33.88,-68.23,6.764,'olive'],
  [50.43,-67.743,4.82,'lemon'],[-44.39,-65.508,4.32,null],
  [7.55,-114.41,6.287,'olive',true],[17.32,-115.461,6.06,'lemon'],
  [36.22,-115.19,7.92,'plane',true],[48.45,-115.219,6.5,'olive'],
  [-13.74,-123.29,5.3,'cypress',true],[13.74,-123.29,5.3,'cypress',true],
  [-31.69,-122.62,6.4,'olive',true],[31.69,-122.62,6.4,'lemon',true],
  [-46.44,-122.6,10,'plane'],[46.44,-122.6,10,'olive']
 ])planter(t,x,z,w,k,seat)
 kerbside(t)
 shelter(t)
 t.railService=railway(t)
}
