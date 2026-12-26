import {T,group,V,PI,mesh,mat,sin,cos,quality} from './engine.js'
import {lathe,rim} from './meals.js'
import {vapour} from './vapour.js'

// Local coordinates in metres. Use the same tulip profile for the glass
// highlights, inner wall, tea volume and the moving surface at the rim.
const profile=[[.019,.014],[.024,.016],[.0264,.022],[.0268,.031],[.025,.039],
 [.021,.051],[.0184,.061],[.0187,.069],[.021,.078],[.0294,.102]]
const sides=36
const rays=Array.from({length:sides},(_,j)=>[sin(j*2*PI/sides),cos(j*2*PI/sides)])
const q=new T.Quaternion(),up=V()

function brew(parent){
 const p=profile.length,N=(p+1)*sides
 const geo=new T.BufferGeometry(),indices=[]
 const pos=new T.BufferAttribute(new Float32Array(N*3),3)
 const colors=new T.BufferAttribute(new Float32Array(N*3),3)
 const dark=new T.Color('#52160c'),light=new T.Color('#c34410'),tint=new T.Color()
 for(let j=0;j<sides;j++){
  const next=(j+1)%sides
  for(let k=0;k<=p;k++){
   const a=k*sides+j,b=k*sides+next
   if(k<p-1)indices.push(a,b,a+sides,a+sides,b,b+sides)
   if(k===p&&j>0&&j<sides-1)indices.push(sides*p,a,b)
   tint.copy(dark).lerp(light,k===p?.64:k/p)
   colors.setXYZ(a,tint.r,tint.g,tint.b)
  }
 }
 geo.setAttribute('position',pos);geo.setAttribute('color',colors);geo.setIndex(indices)
 const m=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:81,specular:'#ffdba1',emissive:'#180300'})
 mesh(parent,geo,m,0,0,0,false)
 const air=group(parent),steam=quality?vapour(air,.39):null
 const heel=profile[0][1]
 let oldX=1,oldZ=1,oldLevel=0
 return (t,drunk=0,sway=0)=>{
  // Intersect the gravity plane with each segment of the curved glass.
  parent.getWorldQuaternion(q)
  up.set(0,1,0).applyQuaternion(q.invert())
  const x=up.x+sway,z=up.z,y=Math.max(.46,up.y)
  const level=Math.min(.088-.029*drunk,.102-.0295*Math.hypot(x,z)/y)
  if(steam){
   steam.age.value=t*.77
   steam.power.value=Math.max(0,.67-.35*drunk-.91*Math.hypot(x,z))
   air.quaternion.copy(q)
   air.position.y=level
  }
  if(Math.abs(oldX-x)+Math.abs(oldZ-z)+Math.abs(oldLevel-level)<.00017)return
  oldX=x;oldZ=z;oldLevel=level
  for(let j=0;j<sides;j++){
   const [a,b]=rays[j],slope=(a*x+b*z)/y
   let h=heel,r=profile[0][0],full=false
   for(let k=0;k<p;k++){
    const [radius,height]=profile[k]
    if(!full){
     if(height+radius*slope<=level){r=radius;h=height}
     else{
      const fraction=Math.max(0,(level-h-r*slope)/(height-h+(radius-r)*slope))
      r+=(radius-r)*fraction;h+=(height-h)*fraction;full=true
     }
    }
    pos.setXYZ(k*sides+j,a*r,h,b*r)
   }
   pos.setXYZ(sides*p+j,a*r,h,b*r)
  }
  pos.needsUpdate=true
  geo.computeVertexNormals()
 }
}
export function tulip(cup){
 const tea=group(cup)
 const glass=new T.MeshStandardMaterial({color:'#fff6e7',transparent:true,opacity:.215,
  roughness:.113,envMapIntensity:1.86,depthWrite:false})
 const shape=[[0,.009],[.022,.009],...profile.map(([r,h])=>[r+.0024,h]),[.032,.104],[.0298,.104]]
 const body=lathe(tea,shape,glass,48)
 body.castShadow=false
 const glint=mat('#ffe6cb',.17,.61)
 rim(tea,.0309,.00116,.104,glint)
 rim(tea,.023,.00161,.011,glint)
 tea.fill=brew(tea)
 tea.fill(0)
 return tea
}
