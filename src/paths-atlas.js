// Paint a metric mask shared by the ground shader and the foliage scatter.
// The four channels are a dirt path, fieldstone, topsoil and tire ruts.
export function pathsAtlas(xmin,zmin,span,depth,density){
 const w=span*density,h=depth*density
 const data=new Uint8Array(w*h*4)
 function stroke(layer,from,to,radius,fade,pressure=1){
  const [x,z]=from,[endX,endZ]=to,dx=endX-x,dz=endZ-z
  const inverse=1/Math.max(.001,dx*dx+dz*dz)
  const reach=radius+fade
  const l=Math.max(0,Math.floor((Math.min(x,endX)-reach-xmin)*density))
  const r=Math.min(w-1,Math.ceil((Math.max(x,endX)+reach-xmin)*density))
  const top=Math.max(0,Math.floor((Math.min(z,endZ)-reach-zmin)*density))
  const bottom=Math.min(h-1,Math.ceil((Math.max(z,endZ)+reach-zmin)*density))
  for(let j=top;j<=bottom;j++){
   const b=zmin+(j+.5)/density-z
   for(let i=l;i<=r;i++){
    const a=xmin+(i+.5)/density-x
    const t=Math.max(0,Math.min(1,(a*dx+b*dz)*inverse))
    const distance=Math.sqrt((a-t*dx)**2+(b-t*dz)**2)
    const f=Math.max(0,Math.min(1,(reach-distance)/fade))
    const value=Math.round(255*pressure*f*f*(3-2*f)),k=(j*w+i)*4+layer
    data[k]=Math.max(value,data[k])
   }
  }
 }
 function brush(layer,path,radius,fade,strength=1){
  for(let i=1;i<path.length;i++)stroke(layer,path[i-1],path[i],radius,fade,strength)
 }
 function track(path,r,width,wear=.93){
  brush(0,path,r,1.093,wear)
  for(const s of [-1,1]){
   const row=path.map(([x,z],i)=>{
    const a=path[Math.max(i-1,0)],b=path[Math.min(i+1,path.length-1)]
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]),f=s*width/l
    return [x+(b[1]-a[1])*f,z-(b[0]-a[0])*f]
   })
   brush(3,row,.078,.207,.85)
  }
 }
 function at(x,z,layer){
  const i=Math.floor((x-xmin)*density),j=Math.floor((z-zmin)*density)
  return i<0||j<0||i>=w||j>=h?0:data[(i+j*w)*4+layer]/255
 }
 function cover(x,z){
  const path=at(x,z,0),stone=at(x,z,1),soil=at(x,z,2)
  return Math.max(path,stone,soil*.87)
 }
 return {data,w,h,xmin,zmin,span,depth,at,cover,brush,stroke,track}
}
