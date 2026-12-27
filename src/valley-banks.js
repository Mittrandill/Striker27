import {T,scene,mesh,group,batch,cos,sin,random,quality} from './engine.js'
import {hillFinish} from './hill-finish.js'
import {tideStone} from './tide-rock.js'
import {tree,Leaves,sage} from './foliage.js'

// Long spurs below the main ridge give the olive groves shelter. Their
// bases leave a continuous lane around each field and behind the mill.
const shapes=[
 [179.672,-103.442,7.23,23.84,7.512,151],
 [224.92,-113.333,6.676,14.741,5.479,53],
 [367.342,-87.551,6.74,10.627,4.77,397],
 [363.573,-119.783,5.537,10.372,4.66,67]
]
export function onBank(x,z,margin=0){
 for(const [cx,cz,w,d] of shapes)
  if(Math.abs(z-cz)<d+margin&&Math.abs(x-cx)<w+margin)return true
 return false
}
export function valleyBanks(w,p){
 const stone=hillFinish(true)
 for(const [cx,cz,rx,rz,height,seed] of shapes){
  const columns=quality?24:16,rows=Math.ceil(rz*(quality?2.28:1.77))
  const geo=new T.PlaneGeometry(rx*2,rz*2,columns,rows).rotateX(-Math.PI/2)
  const {position:pt,uv}=geo.attributes
  const colours=[],centre=columns/2,stride=columns+1
  const tint=new T.Color(),leaves=new Leaves(),rocks=group(p),thicket=group(p)
  const planes=scene.userData.berms??=[]
  let last,prevWidth=0
  for(let j=0;j<=rows;j++){
   const z=cz-rz+2*rz*j/rows,v=j/rows
   const shoulder=sin(v*Math.PI)**.736
   const width=rx*(.347+.653*shoulder)*(.933+.094*sin(.351*z+seed)+.123*cos(.814*z-seed))
   const bend=.77+.126*cos(z*.491+seed)+.117*sin(z*.827)+.083*cos(z*.327+seed)
   const crest=.414+.149*sin(z*.387+seed)
   for(let i=0;i<=columns;i++){
    const k=j*stride+i,x=cx-width+2*width*i/columns,t=i/columns
    const rough=.047*cos(x*1.16-z*1.93)+.064*sin(z*1.75+x*.4)+.164*random(k+seed)
    const ratio=t<crest?t/crest:(1-t)/(1-crest)
    const wall=Math.pow(Math.max(0,sin(.5*Math.PI*ratio)),1.287)
    const h=-.107+height*shoulder*wall*(bend+rough)
    pt.setXYZ(k,x,h,z)
    uv.setXY(k,x*.121-.037*h,-z*.131+.088*h)
    tint.set(i+2<columns*.5?'#b8b679':'#a1b092').multiplyScalar(.707+.229*random(seed-k))
    colours.push(tint.r,tint.g,tint.b)
    if(h<.071||j===0||j===rows)continue
    const step=Math.min(columns-i,i)/columns
    const flank=Math.sign(x-cx),vein=sin(z*.581+seed+flank)+.495*cos(1.283*z-seed)
    if(step<.327&&step>.088&&vein>-.104&&random(324+k+seed)>.753){
     const r=.397+random(k+seed)*.942
     const base=Math.min(h*.47,r*.51),rise=Math.min(1.706*r,h-base+.57*r)
     const boulder=tideStone(rocks,x,h-.376*rise,z,r*.978,rise*.671,r*1.236,seed+k,'scree',quality?1:0)
     boulder.rotation.y=.58*cos(k)
    }
    if(i===1||i===columns-1){
     const bx=cx+flank*(width*.968+.327*random(k+31))
     if(vein>-.343){
      const y=.199+.482*random(217+k)
      tideStone(rocks,bx,-.003,z,.713*y,y,1.386*y,k*541+seed,'scree',1)
     }
     if(random(seed+k*57)<.84)leaves.bush(bx,-.016,z,.853,.48+.719*random(56+k),17,k,sage)
    }
    if(j%4===1&&i>=centre-3&&i<=centre+2&&i===centre-3+Math.floor(random(seed+j)*6)){
     const crown=tree(thicket,x,z,.641+random(k+61)*.432,j%12===1?'cypress':'olive')
     crown.position.y=h-.529
    }
    if(i%3===1&&random(k+seed)<.371)leaves.bush(x,h-.297,z,.833,.973,10,k,sage)
   }
   const h=pt.getY(j*stride+centre)
   if(j>0){
    // A crease is an actual edge shared by both adjoining triangles.
    // The lower endpoint bounds the height along its entire length.
    const depth=2*rz/rows
    w.wall(cx,z-depth/2,2*Math.max(width,prevWidth)-.249,depth+.018)
    const height=Math.min(last,h)-.157
    if(height>.254)planes.push({across:false,depth:cx,centre:z-rz/rows,half:rz/rows,height})
   }
   last=h;prevWidth=width
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colours,3));geo.computeVertexNormals()
  mesh(p,geo,stone,0,0,0)
  batch(rocks);leaves.finish(thicket,false)

 }
}
