import {PI,box,beam,group,poster,flat,finish,batch,canvasMat} from './engine.js'
import {clubEmblem} from './club-emblems.js'
import {clubs} from './data.js'

const ink='#0a1e32',ice='#d8ecf2'
function entry(host,away){
 return canvasMat(2048,230,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  g.fillStyle=host[2];g.fillRect(0,0,w,27)
  g.fillStyle=host[3];g.fillRect(0,27,w,7)
  g.textAlign='center';g.font='italic 900 119px Arial';g.fillStyle=ice
  g.fillText(away?host[0].toLocaleUpperCase('tr-TR'):'A Z U R E    A R E N A',w/2,172,1402)
  for(let i=0;i<2;i++){
   for(let k=0;k<4;k++){
    g.fillStyle=k%2?host[3]:'#90aeb8'
    g.beginPath()
    const x=62+k*46
    g.moveTo(x,177);g.lineTo(x+44,72);g.lineTo(x+67,72);g.lineTo(x+23,177)
    g.fill()
   }
   g.translate(w,0);g.scale(-1,1)
  }
 })
}

function passage(team){
 return canvasMat(1536,384,(g,w,h)=>{
  g.fillStyle=team[2];g.fillRect(0,0,w,h)
  g.fillStyle=team[3]
  for(let i=0;i<16;i++){
   g.globalAlpha=.07+.01*(i%3)
   g.beginPath();g.moveTo(i*116,0);g.lineTo(i*116+53,0)
   g.lineTo(i*116-131,h);g.lineTo(i*116-188,h);g.fill()
  }
  g.globalAlpha=1;g.fillRect(0,343,w,17)
  g.fillRect(0,31,w,4)
  g.font='italic 900 184px Arial';g.textAlign='center'
  g.fillText(team[0].toLocaleUpperCase('tr-TR'),w/2,253,1354)
 },false)
}
function crest(host){
 return canvasMat(640,640,(g,w,h)=>{
  g.fillStyle=ink;g.fillRect(0,0,w,h)
  clubEmblem(g,host,w*.5,h*.5,563)
 },false)
}

export function teamTunnel(side,d,m){
 const p=group(side,0,0,-d),host=clubs[m.isAway?m.foe:m.c.club]
 const steel=finish('bronze','#96a9b0'),edge=finish('enamel','#244257')
 const wall=finish('brushed','#8393a2',4,1),rubber=finish('rubber','#142536')
 const paint=finish('paint','#d8dad0'),tile=finish('brushed','#566778',2,7)
 const lamp=flat('#e1f9ff',2.631),warm=flat('#ffc97e',2.12)
 box(p,5.419,.146,10.131,0,.049,-3.487,tile)
 box(p,3.624,.035,10.263,0,.123,-3.452,rubber)
 box(p,5.372,.044,.524,0,.054,1.891,rubber).rotation.x=.25
 box(p,5.409,.153,8.751,0,2.807,-4.061,edge)
 box(p,5.391,.565,.561,0,2.817,.043,edge)
 box(p,5.427,.094,.561,0,3.128,.075,steel)
 poster(p,5.311,.598,0,2.817,.357,entry(host,m.isAway))
 box(p,4.893,2.814,.247,0,1.43,-8.39,edge)
 poster(p,1.856,1.856,0,1.468,-8.228,crest(host))
 for(const s of [-1,1]){
  const team=clubs[s<0?m.c.club:m.foe]
  box(p,.255,2.882,8.675,s*2.547,1.461,-4.051,wall)
  box(p,.201,2.563,.432,s*2.333,1.342,.029,edge)
  box(p,.107,2.32,.046,2.38*s,1.357,.254,lamp)
  box(p,.048,.431,8.423,2.391*s,.461,-4.013,rubber)
  box(p,.104,.035,8.319,s*2.356,.373,-4.051,lamp)
  box(p,.043,.023,10.11,s*1.712,.145,-3.431,paint)
  box(p,.027,.022,10.113,s*1.643,.145,-3.431,finish('enamel',team[3]))
  poster(p,7.749,1.941,2.396*s,1.673,-4.116,passage(team),-s*PI/2)
  beam(p,[s*2.087,1.108,-.239],[s*2.087,1.108,-8.249],.042,steel,10)
  for(let i=0;i<6;i++){
   const u=-.381-i*1.538
   box(p,.271,.068,.066,s*2.229,1.036,u,edge)
   box(p,.079,.131,.079,s*2.09,1.044,u,steel)
  }
  for(let k=0;k<4;k++){
   const z=-.297-k*2.043
   box(p,.174,2.566,.163,s*2.291,1.42,z,edge)
   box(p,.043,2.329,.055,s*2.222,1.411,z+.079,lamp)
   box(p,.269,.077,1.549,s*1.383,2.694,z-.919,steel)
   box(p,.134,.056,1.376,s*1.383,2.642,z-.919,lamp)
   box(p,.142,.185,.138,s*2.294,.277,z+.044,warm)
  }
  box(p,1.077,2.101,.036,1.732*s,1.193,-8.243,rubber)
  box(p,.087,2.109,.103,1.172*s,1.203,-8.207,steel)
  box(p,1.148,.084,.124,1.704*s,2.288,-8.216,lamp)
  box(p,.082,.483,.067,1.378*s,1.236,-8.159,steel)
  for(let j=0;j<3;j++)box(p,.23,.022,.088,s*(1.793+.236*j),.126,1.409,paint)
 }
 for(let i=1;i<4;i++)box(p,4.731,.125,.181,0,2.632,-i*2.051-.271,steel)
 batch(p)
}
