import {scene,group,box,cyl,ell,beam,finish,flat,label,batch,PI,quality} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {pitchedRoof} from './cottage-roof.js'
import {fixedLamp} from './street-lights.js'
import {festoon} from './lamp-fittings.js'
import {trailingVines} from './trailing-vines.js'
import {lemonade} from './juice-stand.js'
import {quaySeat} from './promenade.js'

const cream='#fae5c1',iron='#273d40',oak='#83512d',brass='#b48d4f'
// Fronts face south. The gaps between the short rows frame the cypresses.
// Centre, width, storeys, roof, plaster, shutters.
export const rows=[
 [[74.6,7.36,2,1,'#ecc797','#2c6566'],[84.2,8.32,2,2,'#a8c3ba','#304951'],[94.1,7.97,1,0,'#f0dec2','#844835']],
 [[132.4,8.05,1,2,'#eab488','#4e4b43'],[143.4,8.61,2,1,'#b2ccca','#37526a']]
]

function sash(p,m,x,y,z,paint,warm){
 box(p,1.39,1.742,.124,x,y,z+.061,cream)
 m.windows(p,x,y,z+.154,1.21,1.553,warm)
 box(p,.046,1.55,.049,x,y,z+.16,paint)
 box(p,1.22,.051,.049,x,y+.303,z+.16,paint)
 box(p,1.57,.092,.245,x,y-.881,z+.11,cream)
}

function front(w,row,detail,[x,width,storeys,style,tint,paint]){
 const t=w.town,m=t.materials,depth=5.5,h=3.18*storeys,z=-32.4
 const p=group(row,x,0,z),f=group(p,0,0,depth/2),rear=group(p,0,0,-depth/2)
 rear.rotation.y=PI
 const trim=group(detail,x,0,z+depth/2)
 const plaster=finish('limewash',tint)
 clad(p,width,h,depth,0,h/2,0,plaster)
 clad(p,width+.094,.442,depth+.102,0,.202,0,m.stone)
 pitchedRoof(p,m,width,depth,h,style,plaster,false)
 w.wall(x,z,width+.12,depth+.26)
 for(const side of [-1,1]){
  const flank=group(p,side*width/2,0,0)
  flank.rotation.y=side*PI/2
  const u=side*width*.317
  box(f,.143,h,.119,side*(width/2-.082),h/2,.051,cream)
  for(let k=0;k<storeys;k++){
   const y=1.64+3.18*k
   for(const offset of [-1.19,1.19])sash(flank,m,offset,y,0,paint,false)
   sash(f,m,u,y,0,paint,side===1&&k===style%2)
   sash(rear,m,u,y,0,paint,false)
   for(const s of [-1,1]){
    const dx=u+s*.892
    box(f,.328,1.734,.078,dx,y,.083,paint)
    for(let j=-4;j<=4;j++)box(trim,.296,.088,.037,dx,y+j*.17,.141,paint).rotation.x=-.416
   }
  }
  beam(trim,[side*.743,2.044,.11],[side*.743,2.576,.762],.036,oak)
 }
 box(f,1.46,2.539,.171,0,1.263,.084,cream)
 box(f,1.259,2.42,.092,0,1.202,.164,finish('timber',paint))
 for(const s of [-1,1]){
  box(trim,.517,1.024,.05,s*.287,1.615,.213,m.pane)
  box(trim,.495,.791,.053,s*.287,.599,.214,paint)
 }
 box(trim,.084,.223,.035,.445,1.047,.251,brass)
 box(f,1.837,.112,.908,0,2.622,.381,oak).rotation.x=.131
 box(f,1.673,.099,.599,0,.041,.301,finish('stonework','#cbb298'))
 box(trim,.148,.32,.109,-.895,2.026,.097,iron)
 box(trim,.118,.234,.079,-.895,2.036,.157,flat('#ffcf85',1.51))
 if(storeys===1)return
 box(p,width+.179,.155,depth+.191,0,3.131,0,cream)
 const bay=style===2||style===4
 if(bay){
  clad(f,2.622,2.88,.893,0,4.648,.408,finish('clapboard',cream))
  box(f,2.86,.144,1.135,0,6.093,.518,paint)
  for(const s of [-1,1])box(f,.14,2.808,.147,1.241*s,4.644,.854,paint)
 }
 sash(f,m,0,4.822,bay?.857:0,paint,true)
 box(f,2.814,.161,1.065,0,3.122,.512,cream)
 for(const s of [-1,1])beam(f,[s*1.121,2.407,.067],[s*1.121,3.052,.864],.071,oak)
 if(!bay){
  for(const y of [3.285,4.152])box(f,2.701,.065,.062,0,y,.959,iron)
  for(let i=-8;i<=8;i++)box(f,.03,.853,.033,i*.165,3.715,.961,iron)
  for(const s of [-1,1])box(f,.057,.062,.979,s*1.318,4.152,.489,iron)
 }
 box(trim,1.31,.194,.284,0,3.841,1.104,'#b86b49')
 for(let j=-4;j<=4;j++){
  const u=j*.137,y=3.971+.031*(j%2)
  ell(trim,.128,.101,.098,u,y,1.101,j%2?'#567236':'#687c39',6)
  ell(trim,.059,.05,.051,u,y+.081,1.145,j%3?'#cf4156':cream,6)
 }
}

function overlook(w,x,shade){
 const z=17.56,p=group(w.town.root,x,0,z)
 const timber=finish('timber','#a76942')
 quaySeat(p,0,0)
 w.wall(x,z,2.16,.691,false)
 w.hotSpot(x,z,'bench','Denize karşı dinlen',1.53)
 if(shade){
  for(const side of [-1,1]){
   const dx=side*1.575
   box(p,.141,2.65,.141,dx,1.318,-.558,timber)
   box(p,.248,.244,.254,dx,.112,-.558,finish('concrete','#d3b891'))
   for(const h of [.249,.975,1.929,2.388])box(p,.164,.057,.165,dx,h,-.558,brass)
   trailingVines(p,dx*.996,2.711,.929,-side*(x===83?1.22:.882),.683,Math.round(x+side),x===83?'#d93665':'#9966b9')
   box(p,.148,.149,2.221,dx,2.568,-.103,oak)
   beam(p,[dx,1.897,-.558],[dx,2.507,.479],.055,oak)
   w.wall(x+dx,z-.558,.17,.17)
  }
  festoon(p,[-1.562,2.541,.663],[1.562,2.541,.663],7,.223,0)
  fixedLamp(scene,x,2.323,z+.664,3.116,5.991,{width:2.993,cone:.531})
  for(let j=-5;j<=5;j++)box(p,3.73,.091,.114,0,2.689,j*.206-.098,timber).rotation.x=.34
 }
 batch(p)
 w.town.blocks.push({q:p,x,z,range:shade?65:43})
}

export function coastFrontage(w){
 const t=w.town
 for(const lots of rows){
  const q=group(t.root),trim=group(q)
  trim.userData.near=quality?32:21
  for(const lot of lots)front(w,q,trim,lot)
  flattenShell(q);flattenShell(trim);batch(q);batch(trim)
  const x=(lots[0][0]+lots.at(-1)[0])/2,z=-32.4
  t.blocks.push({q,x,z,range:88})
  t.near.push({q:trim,x,z,range:trim.userData.near+9})
 }
 for(const x of [70,83,122,141])overlook(w,x,x===83||x===141)
 lemonade(w)
}
