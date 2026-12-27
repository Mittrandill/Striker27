import * as T from 'three'
const {max,min,sin,cos,abs,exp,floor}=Math
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)

// Match the two triangles of each terrain cell, even in Performance mode
// where the height samples are more widely spaced than individual trees.
export function groundAt(a,columns,col,row){
 const x=Math.floor(col),z=Math.floor(row),u=col-x,v=row-z
 const a0=z*(columns+1)+x,b=a0+columns+1
 if(u+v<=1)return a.getY(a0)*(1-u-v)+a.getY(b)*v+a.getY(a0+1)*u
 return a.getY(b+1)*(u+v-1)+a.getY(b)*(1-u)+a.getY(a0+1)*(1-v)
}

// The front row looks straight over the water. Cut a shallow terrace into
// the hill and blend back to the old ridge behind the first row of houses.
function terrace(u,s,h){
 const a=Math.min(1,Math.max(0,(s-7)/10))
 const b=Math.min(1,Math.max(0,(92-Math.abs(u-8))/17))
 const ledge=(1.49+.368*sin(u*.35)+.303*cos(u*.77))*(1-Math.exp(-s*.49))+s*.11
 const f=b*b*(3-2*b)*(1-a*a*(3-2*a))
 return h+(ledge-h)*f
}

// Sea level here is -.49. Most of the relief behind a cliff is untouched.
// On both ends of the strait fractures dip down to a foreshore that can
// be followed continuously from a passing ferry or a kayak.
export function headland(u,v,seed){
 const split=sin(.18*u+.15*v+seed)+.7*cos(.359*u-.57*v)+.429*sin(.67*u+.53*v+seed)
 const height=.416+2.69*smooth(.49+.46*sin(u*.157+seed)+.2*sin(.319*u+.471*seed))
 const shelf=smooth((v-2.317+.736*split)/2.681)
 const lip=.235*smooth((v-.86+.345*split)/1.357)
 return (lip+shelf*(height+.377*split))*(1-smooth((v-6.7)/22.88))
}
export const bankEdge=(u,seed,coast)=>2.01*sin(.072*u+seed)+1.371*cos(.12*u)+(coast?.33*sin(.462*u+.73*seed):0)
export function terrain({length,rise,seed,far=false,coast=false,backSlope=false,taper=22,quality=1,random}){
 const edge=u=>bankEdge(u,seed,coast)
 function natural(u,v){
  const s=max(0,v-3),r=u+v*.36
  const spine=1+.24*sin(r*.072+seed)+.28*sin(u*.028+seed+v*.026)+.14*cos(u*.15+v*.043)
  const crag=sin(u*.21+v*.38)+.64*sin(.69*r+seed)+.46*cos(.74*v-u*.27)
  const relief=(1-exp(-s/(far?48:64)))*rise*spine+crag*min(1,s*.079)
  const slope=far?terrace(u,s,relief):relief
  const lip=coast?headland(u,v,seed):0
  // Roll the exposed ends into the sea, even when seen end-on from
  // the goal line. Keep the eastern saddle clear of the country road.
  const fade=smooth((length*.5-abs(u))/taper)
  // The short inland ridge is visible from both the city and the valley.
  // Bring the back down to the ground so neither side sees its cut edge.
  const falloff=backSlope?1-smooth((v-73)/49):1
  return -.61+(slope+lip)*fade*falloff
 }
 const houses=[]
 if(far)for(let row=0;row<4;row++){
  for(let k=-15;k<=15;k++){
   const i=k+row*37+21
   if(random(i+483)<(row?.62:.12))continue
   const u=k*9.25+(row%2)*4.2+random(97+i)*.87
   const v=7.33+row*16+random(215+i)*(row?5.1:2.3)
   const w=5.17+random(i)*2.38,d=w*(.66+.19*random(i-122))
   const radius=w*.5+1.42
   // Set the floor a little into the hillside. A terrace can both
   // remove the uphill soil and fill in the downhill corners.
   const y=natural(u,v)-(row?.292:0)
   const a=(random(i+154)-.5)*(row?.45:.12)
   houses.push({u,v,w,d,row,id:i,y,radius,depth:v+edge(u),cx:cos(a),cz:sin(a)})
  }
 }
 const cols=Math.ceil(length/(coast?(quality?1.41:2.32):far?(quality?1.84:2.63):quality?3.17:4.6))
 const first=coast?(quality?16:10):far?(quality?37:26):0
 const breakAt=coast?15:far?66:-4
 const rows=first+(quality?(far?16:coast?31:35):far?10:20)
 const rowAt=v=>first&&v<breakAt?first*(v+4)/(breakAt+4):first+(rows-first)*(v-breakAt)/(124-breakAt)
 const geometry=new T.PlaneGeometry(length,128,cols,rows)
 const a=geometry.attributes.position,colors=new Float32Array(a.count*3)
 const shade=new Float32Array(a.count)
 for(let i=0;i<=cols;i++){
  const x=length*(i/cols-.5),offset=edge(x)
  const nearby=houses.filter(o=>abs(o.u-x)<o.radius+2.84)
  for(let j=0;j<=rows;j++){
   const v=j<first?-4+(breakAt+4)*j/first:breakAt+(124-breakAt)*(j-first)/(rows-first)
   const z=v+offset,k=j*(cols+1)+i
   let y=natural(x,v),nearest=Infinity,level=y
   for(const o of nearby){
    if(!o.row&&abs(o.u-8)<76)continue
    const u=x-o.u,d=z-o.depth
    const dx=abs(u*o.cx-d*o.cz)-o.w*.5,dz=abs(u*o.cz+d*o.cx)-o.d*.5
    const dist=max(dx,dz)
    if(dist<nearest){nearest=dist;level=o.y-.113}
   }
   y+=(level-y)*(1-smooth((nearest-(quality?1.079:1.338))/3.128))
   a.setXYZ(k,x,y,z)
   geometry.attributes.uv.setXY(k,(x+.83*sin(.18*v))/14,(v+y*.61+sin(.13*x))/14)
  }
 }
 geometry.computeVertexNormals()
 const n=geometry.attributes.normal
 const dirt=new T.Color('#e1d4ac'),wood=new T.Color('#acc58d'),stone=new T.Color('#f4eddd'),high=new T.Color('#9dac98')
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const k=j*(cols+1)+i,x=a.getX(k),y=a.getY(k),z=a.getZ(k)
  const c=y<.24?dirt:n.getY(k)<.706?stone:y>32?high:wood
  const b=cols+1
  const valley=!i||i===cols||!j||j===rows?0:max(0,.25*(a.getY(k+b)+a.getY(k-b)+a.getY(k+1)+a.getY(k-1))-y)
  const f=(.916+.11*cos(.056*x+.183*z)+.123*random(k+seed))/(1+.179*valley)
  colors[3*k]=c.r*f;colors[3*k+1]=c.g*f;colors[3*k+2]=c.b*f
 }
 const column=u=>min(cols-.00001,max(0,(u/length+.5)*cols))
 function sample(u,v){
  const col=column(u),left=floor(col),weight=col-left
  const z=a.getZ(left)*(1-weight)+a.getZ(left+1)*weight+v+4
  const y=groundAt(a,cols,col,min(rows-.00001,max(0,rowAt(v))))
  return [u,y,z]
 }
 // Bake the occlusion of clustered small objects into the grid. Saturate
 // in a dense stand instead of turning the whole slope black.
 function contact(u,v,w,density){
  const ix=Math.round(column(u)),iz=Math.round(rowAt(v)),depth=v+edge(u)
  const nx=Math.ceil(1.87*w*cols/length)+1
  const nz=coast||far?nx+1:3
  for(let j=max(0,iz-nz);j<=min(rows,iz+nz);j++){
   for(let k=max(0,ix-nx);k<=min(cols,ix+nx);k++){
    const i=j*(cols+1)+k
    const r=(a.getX(i)-u+.54)**2+(a.getZ(i)-depth+.36)**2
    shade[i]+=density*exp(-r/(1.673+w*w))
   }
  }
 }
 function finish(){
  for(let i=0;i<a.count;i++){
   const s=.23+.77*exp(-1.61*shade[i])
   for(let c=0;c<3;c++)colors[3*i+c]*=s
  }
  geometry.setAttribute('color',new T.BufferAttribute(colors,3))
  return geometry
 }
 return {sample,houses,contact,finish}
}
