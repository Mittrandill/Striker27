// Parameters of the flight paths above the cove, ferry lane and quay.
// Position, pitch, heading and turn bank all derive from the same curve.
const {sin,cos,hypot,atan2,atan,max,min}=Math
const loops=[
 // centre (X,Z), horizontal radii, base height, phase, rate, vertical travel
 [-42.9,40.6,13.94,7.6,3.235,.153,.451,2.46],
 [10.4,39.1,25.8,10.43,5.691,-1.61,-.254,3.152],
 [31.3,46.4,20.8,14.15,4.836,-.521,.319,2.757],
 [-34.09,51.9,23.7,11.8,7.523,.926,-.256,3.885],
 [9.5,44.1,42.7,16.38,10.71,-1.483,-.17,2.591],
 [16.2,48.8,38.73,15.26,11.63,-2.034,-.167,2.077],
 [-36.37,51.6,23.6,12.511,8.255,.873,-.247,3.094],
 [-21.81,41.8,28.31,11.15,7.421,.223,.214,3.129],
 [-23.8,42.52,30.2,12.2,6.71,.112,.211,2.54],
 [44.11,49.22,19.8,13.45,14.038,1.83,-.276,2.669],
 [37.9,51.3,25.8,14.48,13.667,2.112,-.282,3.012],
 [-13.8,58.41,39.32,17.11,15.392,2.672,.199,2.039]
]
export const flockSize=loops.length
export function flightPose(i,t,wind,day,player,out={},ship=null){
 const [x,z,a,b,h,phase,rate,lift]=loops[i]
 const u=phase+t*rate,c=cos(u),s=sin(u)
 const dx=-a*rate*s,dz=b*rate*c,speed=hypot(dx,dz)
 const roll=atan((a*b*rate*rate*rate)/(9.81*speed))
 const w=.312*t+i*1.683
 const flutter=t*(15.16+1.79*sin(i*2.97))+i*1.26
 const side=i===0?0:i*1.524
 const high=sin(u+side)
 const rise=lift*rate*cos(u+side)+.302*.312*cos(w)
 const effort=min(1,max(.0,.282+.55*sin(.953*t+2.026*i)+rise*.35+.178*wind))
 const sunset=max(.0,min(1,(.27-day)*4.6))
 const x0=x+a*c,z0=z+b*s
 const dx0=x0-player.x,dz0=z0-player.z
 const evade=h<5?max(0,1-(dx0*dx0+dz0*dz0)/48):0
 out.x=x0
 out.z=z0
 out.y=h+lift*high+.302*sin(w)-.027*effort*cos(flutter)+1.96*evade*evade+sunset*(5+i*.876)
 let vertical=rise-1.96*evade*(dx0*dx+dz0*dz)/12
 if(ship&&out.y<11.25){
  // Begin the climb well before crossing the funnel and the wheelhouse.
  const sx=x0-ship.x,sz=z0-ship.z,r=hypot(sx,sz)
  const q=max(0,min(1,(39-r)/27))
  const avoid=q*q*(3-2*q)
  const closing=-((dx+ship.speed*cos(ship.yaw))*sx+(dz-ship.speed*sin(ship.yaw))*sz)/max(.01,r)
  vertical=(1-avoid)*vertical+(11.25-out.y)*6*q*(1-q)*closing/27
  out.y+=avoid*(11.25-out.y)
 }
 out.yaw=atan2(dx,dz)
 out.pitch=max(-.63,min(.63,-atan2(vertical,speed)))+.026*effort*sin(flutter)
 out.bank=roll+.041*sin(w+.7)
 out.effort=effort
 out.beat=flutter
 out.gaze=.112+.22*max(0,-high)
 out.scale=.87+.116*cos(1.76*i)
 return out
}
