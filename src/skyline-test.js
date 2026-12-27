import {arcade,grocery,retailFront,retailDepth,floorHeight} from './retail-layout.js'

// Project upright, opaque spans onto four horizontal views. Each entry
// keeps its full angular interval, not a rounded screen-space footprint.
// A candidate must be behind the blockers and covered all the way across.
// Small openings, including the gap between adjacent cottages, stay open.
const bins=48,edge=1.5,rate=bins/(2*edge)
function bucket(slope){
 return Math.min(bins-1,Math.max(0,Math.floor((slope+edge)*rate)))
}
function createFace(){
 return Array.from({length:bins},()=>[])
}
const byLeft=(a,b)=>a.left-b.left

export function skylineTest(planes){
 const faces=[createFace(),createFace(),createFace(),createFace()]
 const projections=Array.from({length:planes.length*4},()=>({left:0,right:0,d:0,rise:0}))
 let x,y,z,used
 function project(i,start,end,side,depth,top,parallel){
  if(parallel){
   if(depth<.045)return
   start/=depth;end/=depth
  }else{
   if(end<.045||Math.abs(side)>edge*end||Math.abs(side)<.031)return
   depth=end
   start=side/Math.max(.045,start);end=side/end
   if(start>end){const k=start;start=end;end=k}
  }
  if(start>=edge||end<=-edge)return
  const face=faces[i],first=bucket(start),last=bucket(end)
  const span=projections[used++]
  span.left=start;span.right=end;span.d=depth+.015;span.rise=top/depth
  for(let j=first;j<=last;j++)face[j].push(span)
 }
 function update(eye){
  if(eye.x===x&&eye.y===y&&eye.z===z)return
  x=eye.x;y=eye.y;z=eye.z;used=0
  for(const face of faces)for(const row of face)row.length=0
  if(y<0)return
  for(const p of planes){
   const h=p.height-y
   if(h<=0)continue
   const u=p.centre-(p.across?x:z),v=p.depth-(p.across?z:x)
   const a=u-p.half,b=u+p.half,j=p.across?2:0
   project(j+(v<0?1:0),a,b,0,Math.abs(v),h,true)
   project(2-j,a,b,v,0,h,false)
   project(3-j,-b,-a,v,0,h,false)
  }
  for(const face of faces)for(const row of face)if(row.length>1)row.sort(byLeft)
 }
 function hidden(lo,hi){
  const x0=lo.x-x,x1=hi.x-x,z0=lo.z-z,z1=hi.z-z
  const dx=Math.max(-x1,x0),dz=Math.max(-z1,z0),across=dz>dx
  const near=across?dz:dx
  if(near<=.05)return false
  const far=across?Math.max(z1,-z0):Math.max(x1,-x0)
  const a=across?x0:z0,b=across?x1:z1
  let left=a/(a<0?near:far)
  const right=b/(b<0?far:near)
  if(left< -edge||right>edge)return false
  const face=faces[across?(z0>0?2:3):(x0>0?0:1)]
  const first=bucket(left),last=bucket(right),slope=(hi.y-y)/near
  // For objects extending underground the bottom must also project
  // above the foot of every blocker. Do not assume a solid ocean.
  const limit=lo.y<0?near*y/(y-lo.y):near
  for(let k=first;k<=last;k++){
   const row=face[k]
   for(let j=0;j<row.length;j++){
    const p=row[j]
    if(p.left>left)return false
    if(p.d>=limit||p.rise<slope||p.right<=left)continue
    left=p.right
    if(left>=right)return true
   }
   if(left<(k+1)/rate-edge)return false
  }
  return false
 }
 return {update,hidden}
}

// A store has one glazed wall. Keep a conservative border and the full
// transom for every floor, even when the sliding door is open.
export function shopWindow(sites){
 const rooms=sites.filter(([id])=>id!=='home').map(([,,cx,cz])=>({
  cx,cz,base:0,half:6.78,depth:7.5,height:3.13,ceiling:4.19
 }))
 for(const {x,width,levels} of [arcade,grocery])for(let i=0;i<levels;i++)
  rooms.push({cx:x,cz:retailFront,base:i*floorHeight,half:width/2,depth:retailDepth,height:3.484,ceiling:floorHeight})
 let active=false,open=false,left,right,front,back,top,bottom,x,y,z,a,b,up,down
 const glass={min:{x:0,y:0,z:0},max:{x:0,y:0,z:0}}
 function update(eye,lens){
  active=false
  for(const {cx,cz,half,depth,height,base,ceiling} of rooms){
   if(eye.y<base+.07||eye.y>base+height-.03)continue
   if(Math.abs(eye.x-cx)>half-.07||eye.z<cz-depth+.18||eye.z>cz-.17)continue
   active=true
   x=eye.x;y=eye.y;z=eye.z
   left=cx-half-.29;right=cx+half+.29;front=cz;back=cz-depth-.16
   bottom=base-.14;top=base+ceiling
   glass.min.x=cx-half;glass.max.x=cx+half
   glass.min.y=base-.09;glass.max.y=base+height
   glass.min.z=cz-.071;glass.max.z=cz+.071
   open=lens.intersectsBox(glass)
   const inv=1/(cz-z)
   a=(glass.min.x-x)*inv;b=(glass.max.x-x)*inv
   up=(glass.max.y-y)*inv;down=(glass.min.y-y)*inv
   break
  }
 }
 function blocked(lo,hi){
  if(!active)return false
  if(hi.x>=left&&lo.x<=right&&hi.z>=back&&lo.z<=front+.11&&hi.y>=bottom&&lo.y<=top)return false
  if(!open||hi.z<front)return true
  const far=hi.z-z
  return hi.x<x+a*far||lo.x>x+b*far||lo.y>y+up*far||hi.y<y+down*far
 }
 return {update,blocked}
}
