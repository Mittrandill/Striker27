import {T,PI,beam,cyl,ell,mesh,box,random,sin,cos,quality,finish} from './engine.js'

const leafTones=['#255431','#477d40','#306641','#528643','#236348']
const ivory='#f9e4b1'
function planter(p,cactus,color){
 const m=finish('enamel',color),trim=finish('bronze','#dc994d')
 const r=cactus?.198:.254,h=cactus?.262:.41
 const n=quality?28:15
 cyl(p,r*.824,r*.868,.042,0,.024,0,m,n)
 cyl(p,r,r*.69,h-.048,0,h*.5+.018,0,m,n)
 cyl(p,r*1.02,r*1.018,.052,0,h-.024,0,trim,n)
 cyl(p,r*1.018,r*1.026,.039,0,h-.021,0,m,n)
 cyl(p,r*.963,r*.96,.013,0,h,0,finish('timber','#443221'),n)
 for(let j=0;j<n;j++){
  const a=2*PI*j/n
  const d=r*.898
  const arc=ell(p,.015,h*.115,.008,d*sin(a),h*.635,d*cos(a),j%2?'#e5a64f':ivory,5)
  arc.rotation.set(.7*r,a,.273,'YXZ')
 }
 for(let i=0;i<(quality?33:12);i++){
  const a=i*2.399,d=r*(.55+.32*random(i)),l=.009+.012*random(i+31)
  ell(p,l,.009,l*.71,sin(a)*d,h+.008,cos(a)*d,cactus?i%3?ivory:'#b08055':'#a17650',5)
 }
 return h
}

function monstera(p,h){
 const v=[],shades=[],indices=[]
 const stem=finish('canvas','#618142')
 for(let i=0;i<(quality?13:9);i++){
  const t=i/(quality?12:8)
  const a=i*2.399+.82,dx=sin(a),dz=cos(a)
  const reach=.174-.139*t+.041*random(i+18),height=.294+.54*t
  const origin=[.033*dx,h,.033*dz],turn=[reach*.67*dx,h+height*.73,reach*.67*dz]
  beam(p,origin,turn,.011,stem,5)
  beam(p,turn,[reach*dx,h+height,dz*reach],.008,stem,5)
  const size=.88+.136*random(i)
  const color=new T.Color(leafTones[i%5])
  // Separate lobes on either side of an uncut midrib. The open notches
  // run into the leaf, progressively shorter towards the light new tips.
  const point=(u,f)=>{
   const l=(.257-.112*t)*size
   const r=reach+l*u
   const width=.156*size*Math.pow(Math.max(.001,sin(PI*u**.73)),.72)
   const lateral=width*f
   const z=r+Math.abs(lateral)*(.751*u-.295)
   const y=h+height+(.32*t-.145)*u+.093*sin(u*PI)-.24*Math.abs(lateral)+lateral*sin(2*i)*.25
   return [dx*z+dz*lateral,y,dz*z-dx*lateral]
  }
  const add=(u,f,b)=>{
   const k=v.length/3
   v.push(...point(u,f))
   shades.push(color.r*b,color.g*b,color.b*b)
   return k
  }
  for(const side of [-1,1]){
   const splits=quality?6:5
   for(let j=0;j<splits;j++){
    const a=j/splits,b=(j+1)/splits
    const cut=j=>.212+.145*random(j+i)
    const notch=j===0?.89:cut(j)
    const axis=add(a,0,1.246),edge=add(a,side*notch,.956)
    const next=add(b,0,1.27),rib=add(b,side*(j===splits-1?.98:cut(j+1)),1.05)
    const tip=add(a+.39*(b-a),side,.849)
    const lip=add(a+.859*(b-a),side*.974,.794)
    const teeth=add(a+.13*(b-a),side*.837,.965)
    for(const [l,m,n] of [[axis,next,edge],[edge,next,rib],[teeth,edge,tip],[tip,edge,rib],[tip,rib,lip]])indices.push(l,side===1?m:n,side===1?n:m)
   }
  }
  if(quality)for(let j=0;j<5;j++)beam(p,point(j*.19,0),point((j+1)*.19,0),.0028,'#86a352',4)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 g.setIndex(indices);g.computeVertexNormals()
 const params={side:T.DoubleSide,vertexColors:true}
 const leaves=quality?new T.MeshStandardMaterial({...params,roughness:.492}):new T.MeshLambertMaterial(params)
 mesh(p,g,leaves,0,0,0)
}

function buttons(p,x,h,z,width,height,phase){
 const v=[],color=[],idx=[]
 const ribs=11,n=ribs*(quality?4:3),levels=quality?13:9
 const light=new T.Color(phase?'#749250':'#43815a')
 const skin=(t,j)=>{
  const y=-.616+t*2.165,a=2*PI*j/n+phase+t*.171
  const d=width*cos(y)*(1+.071*cos((a-phase-t*.171)*ribs))
  return [x+sin(a)*d*1.003,h+height*(sin(y)+.578)*.634,z+cos(a)*d]
 }
 for(let i=0;i<=levels;i++)for(let j=0;j<=n;j++){
  const t=i/levels
  v.push(...skin(t,j))
  const factor=.566+t*.453+.196*cos(2*PI*j*ribs/n)
  color.push(light.r*factor,light.g*factor,light.b*factor)
  const k=i*(n+1)+j
  if(i&&j)idx.push(k-n-2,k,k-1,k-n-2,k-n-1,k)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(idx);g.computeVertexNormals()
 const skinMat=quality?new T.MeshStandardMaterial({vertexColors:true,roughness:.868}):new T.MeshLambertMaterial({vertexColors:true})
 mesh(p,g,skinMat,0,0,0)
 for(let i=0;i<ribs;i++)for(let j=0;j<(quality?6:3);j++){
  const [a,y,b]=skin((j+.42)/(quality?6:3),i*n/ribs)
  const spur=box(p,.004,.012,.014,a,y,b,ivory)
  spur.rotation.set(-.383,Math.atan2(a-x,b-z),.242,'YXZ')
 }
 const y=h+height-.009
 for(let k=0;k<8;k++){
  const a=k*PI/4
  const petal=ell(p,.014,.025,.012,x+.021*sin(a),y+.012,z+.021*cos(a),k%2?'#f48459':'#e04849',6)
  petal.rotation.set(.89,a,0,'YXZ')
 }
 ell(p,.016,.022,.018,x,y+.025,z,'#ffbd32',7)
}

// The smaller example at the counter and the full-size pot delivered
// to the flat use identical stems, glaze and silhouette.
export function houseplant(p,id,color){
 const cactus=id==='cactus'
 const h=planter(p,cactus,color??(cactus?'#156b73':'#b55336'))
 if(!cactus)monstera(p,h)
 else{
  buttons(p,-.043,h,.012,.104,.427,0)
  buttons(p,.086,h,.046,.067,.222,.56)
  buttons(p,.075,h,-.082,.058,.284,.22)
 }
}
