// Three nested circuits, with fixed phase separations. Heading follows
// the analytic tangent even through the slowest part of each turn.
export const shoalSize=10
export function carpAt(index,time,out){
 const row=index%3,slot=Math.floor(index/3)
 const angle=(Math.PI*2*slot/(row?3:4))+row*1.72+time*(row===0?.134:row===1?.168:-.172)
 const a=angle+.116*Math.sin(angle*3+1.38*row)
 const speed=row===2?-1:1,dx=4.69-.887*row,dz=1.432-.452*row
 const c=Math.cos(a),s=Math.sin(a)
 out.x=dx*c
 out.z=dz*s
 out.y=.233+.039*Math.sin(3*a+index*4.3)+.022*row
 out.yaw=Math.atan2(-speed*dx*s,speed*dz*c)
 return out
}
