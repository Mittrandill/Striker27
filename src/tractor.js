import {T,PI,group,box,cyl,mesh,beam,flat,finish,batch,blob} from './engine.js'
import {assignVehicle} from './transport.js'
import {glassPane} from './surfaces.js'

// Local +Z points down the bonnet. The tread bars sit in mirrored chevrons.
export function tractor(w,parent,x,z,color,back=false){
 const p=group(parent,x,0,z)
 const id=back?731:732
 assignVehicle(p,id)
 ;(w.tractors??=[]).push({id,x,z,yaw:back?PI/2:-PI/2,length:4.27,width:2.151})
 if(back)p.rotation.y=PI
 const iron=finish('enamel','#303735'),tyre=finish('rubber','#242524')
 const paint=finish('enamel',color),silver=finish('bronze','#c6bca6')
 const pane=glassPane({color:'#6b9b9b',roughness:.1,metalness:.35,transparent:true,opacity:.36,depthWrite:false})
 const lamp=flat('#ffe8ba',1.3)
 const axle=(r,h,u,y,v,m,n=18)=>{cyl(p,r,r,h,u,y,v,m,n).rotation.z=PI/2}
 function wheel(s,r,v,width){
  const u=s*.91
  axle(r*.956,width,u,r,v,tyre,28)
  const ring=new T.TorusGeometry(r*.695,r*.26,9,29)
  mesh(p,ring,tyre,u,r,v).rotation.y=PI/2
  axle(.55*r,width+.041,u,r,v,silver,24)
  axle(.397*r,width+.068,u,r,v,paint,24)
  axle(.144*r,width+.144,u,r,v,iron)
  for(let j=0;j<8;j++){
   const a=PI*j/4
   axle(.026,.044,u+s*(width/2+.04),r+.277*r*Math.cos(a),v+.277*r*Math.sin(a),silver,6)
  }
  for(let j=0;j<21;j++)for(const k of [-1,1]){
   const a=j*2*PI/21+.026*k
   const bar=box(p,width*.65,.09,r*.094,u+k*width*.236,r+.954*r*Math.cos(a),v+.954*r*Math.sin(a),tyre)
   bar.rotation.set(a,.56*k,0)
  }
 }
 for(const [v,r,width] of [[-1.07,.813,.492],[1.226,.542,.333]]){
  axle(.103,1.85,0,r,v,iron)
  for(const s of [-1,1])wheel(s,r,v,width)
 }
 box(p,1.05,.46,3.62,0,.85,.09,iron,.07)
 box(p,1.026,.82,1.73,0,1.345,1.057,paint,.096)
 box(p,.886,.668,.059,0,1.31,1.919,iron)
 for(let i=0;i<8;i++)box(p,.814,.021,.039,0,1.04+i*.077,1.955,silver)
 box(p,1.18,.235,.32,0,.678,1.927,iron,.035)
 box(p,1.45,.246,1.74,0,1.03,-.586,paint)
 box(p,.64,.145,.54,0,1.39,-.85,tyre,.043)
 box(p,.64,.65,.114,0,1.716,-1.115,tyre,.044)
 beam(p,[0,1.2,.08],[0,1.78,-.27],.037,iron)
 mesh(p,new T.TorusGeometry(.224,.021,6,20),tyre,0,1.79,-.27).rotation.x=1.04
 for(const s of [-1,1]){
  box(p,.604,.114,1.37,s*.915,1.742,-1.087,paint,.05)
  box(p,.29,.148,.062,s*.319,1.568,1.965,lamp,.025)
  box(p,.211,.115,.067,s*1.026,1.74,-1.797,flat('#d93616'))
  for(const k of [-1,1]){
   box(p,.074,1.57,.079,s*.681,1.891,-.619+.808*k,iron)
   box(p,.326,.056,.378,s*(.74-.081*k),.743+.13*k,-.028,silver)
  }
  box(p,.023,.854,1.49,s*.676,2.166,-.606,pane).castShadow=false
  box(p,1.34,.852,.022,0,2.166,-.617+s*.799,pane).castShadow=false
  beam(p,[.69*s,2.481,.13],[.994*s,2.416,.186],.021,iron)
  box(p,.185,.281,.065,s*.998,2.363,.182,iron,.025)
  for(let j=0;j<7;j++)box(p,.035,.279,.041,s*.514,1.267,.99+j*.108,iron)
  box(p,.032,.065,1.53,s*.514,1.574,1.073,'#efe1ab')
 }
 box(p,1.664,.141,1.967,0,2.7,-.61,paint,.06)
 cyl(p,.058,.058,1.19,.402,2.053,.42,iron)
 cyl(p,.09,.09,.61,.402,2.096,.42,silver)
 cyl(p,.11,.119,.166,-.648,2.853,-1.26,flat('#f2972c',1.2))
 blob(p,0,.047,0,3.66,5.88,.79)
 batch(p)
 w.wall(x,z,2.32,4.19)
 return p
}
