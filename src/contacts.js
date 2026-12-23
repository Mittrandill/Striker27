import {spec} from './car-specs.js'

// Separating axes for a moving car against another oriented footprint.
// Normal points out of the obstacle. Distances are measured in metres.
const {abs,sin,cos}=Math
export function contact(x,z,yaw,cx,cz,halfLength,halfWidth,angle=0,p){
 const car=spec(p),length=car.length/2-.037,width=car.width/2-.018
 const dx=x-cx,dz=z-cz,a=cos(yaw),b=-sin(yaw),u=cos(angle),v=-sin(angle)
 // Treat narrow posts as circles against the car's rounded bumper.
 // Clipping a corner then produces a glancing blow and an off-centre impulse.
 if(Math.max(halfLength,halfWidth)<=.29){
  const f=-dx*a-dz*b,r=dx*b-dz*a,corner=.26
  const ex=Math.max(0,abs(f)-length+corner)*Math.sign(f)
  const ez=Math.max(0,abs(r)-width+corner)*Math.sign(r)
  const d=Math.hypot(ex,ez),depth=corner+Math.max(halfLength,halfWidth)-d
  if(depth<=0)return
  if(d>1e-6){
   const front=-ex/d,right=-ez/d
   const side=abs(front)>.56?(front<0?'front':'rear'):(right<0?'right':'left')
   return {depth,nx:front*a-right*b,nz:front*b+right*a,front,right,side,post:true,lever:r*front-f*right}
  }
 }
 const along=abs(a*u+b*v),across=abs(a*v-b*u)
 const l=length+along*halfLength+across*halfWidth-abs(dx*a+dz*b)
 if(l<=0)return
 const r=width+across*halfLength+along*halfWidth-abs(-dx*b+dz*a)
 if(r<=0)return
 const m=halfLength+along*length+across*width-abs(dx*u+dz*v)
 if(m<=0)return
 const n=halfWidth+across*length+along*width-abs(-dx*v+dz*u)
 if(n<=0)return
 const depth=Math.min(l,r,m,n)
 let nx=depth===l?a:depth===r?-b:depth===m?u:-v
 let nz=depth===l?b:depth===r?a:depth===m?v:u
 if(nx*dx+nz*dz<0){nx=-nx;nz=-nz}
 const front=nx*a+nz*b,right=-nx*b+nz*a
 const side=abs(front)>.56?(front<0?'front':'rear'):(right<0?'right':'left')
 return {depth,nx,nz,front,right,side}
}

// Ignore contact only while the new pose reduces an existing overlap.
// A stopped traffic car or a tight wall can then be backed away from.
export function closing(p,x,z,yaw,cx,cz,l,r,angle=0){
 const hit=contact(x,z,yaw,cx,cz,l,r,angle,p)
 if(!hit||p.x==null)return hit
 const previous=contact(p.x,p.z,p.yaw,cx,cz,l,r,angle,p)
 if(previous&&previous.depth>=hit.depth-1e-8)return
 return hit
}
