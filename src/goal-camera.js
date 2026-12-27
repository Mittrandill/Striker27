import {PI,group,box,beam,cyl,ell,batch,finish,flat,blob,label} from './engine.js'
import {cord} from './cedar.js'

// Robotic broadcast camera behind each goal. The centre of the lens,
// tilt axis and pan yoke meet at the optical centre. During a replay
// take the actual displayed ball position, never a future simulation tick.
export function goalCamera(side,x,z,reverse,number){
 const head=group(side,x,1.113,z)
 head.name='Yayın kamerası '+number
 const dark=finish('rubber','#172431'),satin=finish('enamel','#3d5264')
 const chrome=finish('polished','#afc1c6'),trim=finish('enamel','#9dacb1')
 const ink=finish('paint','#090e14'),red=finish('enamel','#b7382f')
 blob(side,x,.019,z,1.78,1.56,.67)
 for(let k=0;k<3;k++){
  const u=Math.sin(2*PI*k/3),v=Math.cos(2*PI*k/3)
  const a=[x+u*.453,.058,z+v*.453],b=[x+u*.234,.449,z+v*.234],c=[x+u*.099,.821,z+v*.099]
  cyl(side,.045,.076,.059,a[0],.041,a[2],dark,9)
  beam(side,a,b,.026,chrome,9)
  for(const s of [-1,1])beam(side,[b[0]-s*v*.024,b[1],b[2]+s*u*.024],
   [c[0]-s*v*.027,c[1],c[2]+s*u*.027],.022,dark,8)
  cyl(side,.043,.056,.079,b[0],b[1],b[2],satin,9)
  beam(side,[x,.282,z],[x+.314*u,.306,z+.314*v],.011,chrome,7)
 }
 cyl(side,.079,.043,.601,x,.548,z,satin,12)
 cyl(side,.14,.111,.068,x,.816,z,dark,18)
 cyl(side,.103,.105,.031,x,.865,z,red,18)
 cyl(side,.092,.072,.095,x,.91,z,chrome,14)
 cord(side,[[x,.893,z-.064],[x-.216,.607,z-.157],[x-.293,.262,z-.174],
  [x-.36,.027,z-.257],[x-.69,.023,z-.63],[x-.628,.027,z-1.513],[x-.74,.036,z-2.229]],.011,dark,21,5)
 box(head,.429,.345,.478,0,0,-.029,dark,.039)
 box(head,.281,.286,.205,0,-.009,-.352,ink,.017)
 box(head,.437,.257,.32,0,.028,-.041,satin,.017)
 box(head,.242,.072,.171,0,.185,-.029,dark,.011)
 box(head,.178,.045,.142,0,.232,-.026,chrome,.009)
 box(head,.14,.035,.113,0,.273,-.023,flat('#ff3227',2.316),.007)
 for(const s of [-1,1]){
  const disk=cyl(head,.105,.111,.046,.232*s,-.034,-.044,ink,18)
  disk.rotation.z=PI*.5
  cyl(head,.076,.076,.054,s*.243,-.034,-.044,satin,18).rotation.z=PI*.5
  cyl(head,.027,.027,.063,s*.25,-.034,-.044,chrome,12).rotation.z=PI*.5
  for(let i=0;i<5;i++)box(head,.014,.132,.009,s*.144,0,-.282-.032*i,satin)
 }
 function front(r,a,b,m){
  cyl(head,r,r,b-a,0,0,(a+b)*.5,m,28).rotation.x=PI/2
 }
 front(.151,.156,.231,satin)
 front(.144,.231,.321,dark)
 for(let i=0;i<6;i++)front(.148,.238+.013*i,.244+.013*i,satin)
 front(.141,.317,.376,ink)
 front(.142,.364,.382,red)
 front(.176,.382,.441,dark)
 front(.156,.438,.449,chrome)
 front(.148,.448,.451,ink)
 front(.126,.451,.456,finish('polished','#1d4261'))
 front(.113,.455,.458,finish('polished','#141e34'))
 front(.065,.457,.462,finish('polished','#29344f'))
 front(.053,.462,.465,ink)
 ell(head,.027,.009,.004,-.064,.081,.468,flat('#9dc8eb'),10).rotation.z=.673
 ell(head,.009,.009,.004,-.031,.068,.468,flat('#f4e4f3'),9)
 box(head,.389,.014,.155,0,.18,.42,ink)
 label(head,'S 2 7   •   0'+number,.199,.062,0,.121,.217,'#172431','#e7e9de')
 batch(head)
 const sign=reverse?-1:1
 return b=>{
  const dx=sign*b.x-x,dz=sign*b.z-z
  head.rotation.set(-Math.atan2(b.y-1.113,Math.max(1.634,Math.hypot(dx,dz))),Math.atan2(dx,Math.max(.33,dz)),0,'YXZ')
  head.updateMatrixWorld(true)
 }
}
