import * as T from 'three'
import {variation} from './squad.js'

const {sin,cos,PI,min,max,abs}=Math
const bell=(v,w)=>Math.exp(-(v*v)/(w*w))
function smooth(a,b,t){
 const f=min(1,max(0,(t-a)/(b-a)))
 return f*f*(3-2*f)
}
export const hairTones=[0x241c19,0x543323,0x31241c,0x956338,0x2b201c]

export function hairline(angle,a){
 const c=cos(angle),side=sin(angle)*a.part
 const front=smooth(.21,.90,c),temple=bell(c-.53,.165)
 const wave=.0016*sin(angle*12+a.seed)+.0012*sin(angle*21+a.seed)+.00069*cos(angle*55+a.seed)
 const part=a.cut===1?.009*bell(side+.52,.27)-.007*bell(side-.38,.38):a.cut===3?-.009*bell(side-.21,.56):0
 const edge=a.cut===2?.004+.007*a.temple:.003*a.temple
 return .122+(.046+part+edge)*front-(a.cut===2?.021:.027)*temple+.077*min(0,c)+wave
  +(.005+.004*a.brow)*bell(c-.82,.118)+.006*a.brow
}

export const cropped=a=>a.base==='striker'&&a.cut===2

// One greyscale strand atlas for every shade and haircut. The lower
// half tiles around the scalp, the upper half breaks up each hair card
// into fine irregular fibres. Masked strands write normal scene depth.
let atlas
function fibres(){
 if(atlas)return atlas
 const w=256,h=256,bytes=new Uint8Array(w*h*4)
 for(let j=0;j<h;j++){
  const card=j>=128,t=(j%128)/127
  for(let i=0;i<w;i++){
   const u=i/w,a=u*2*PI
   const wave=(card?8:3)*sin(t*3.7+sin(a)*1.2)+1.4*sin(5*a+6*t)
   const x=i+wave+.68*sin(9*a+t*4.)
   const id=(Math.floor(x*.52)+132)%132
   const n=variation(id,3),m=variation(id,17)
   const glint=.18*cos(2*PI*x*.48)+.1*sin(a*13+t*7.2)
   const value=clampByte(144+105*(m-.5)+91*(n-.5)+glint*162+31*cos(7*t+u*49))
   const k=4*(j*w+i)
   const edge=abs((x-128)/128)
   const limit=.7+.31*m-.22*edge*edge
   const cover=card?smooth(.01,.21,t)*(1-smooth(limit-.16,limit,t))*
    (1-smooth(.56+n*.26,1,edge))*(.48+.52*n):smooth(.008,.096,t+.054*(n-.5))
   bytes[k]=bytes[k+1]=bytes[k+2]=value
   bytes[k+3]=clampByte(cover*255)
  }
 }
 atlas=new T.DataTexture(bytes,w,h)
 atlas.wrapS=T.RepeatWrapping
 atlas.magFilter=T.LinearFilter;atlas.minFilter=T.LinearMipmapLinearFilter
 atlas.generateMipmaps=true;atlas.anisotropy=4
 atlas.userData.keep=true;atlas.needsUpdate=true
 return atlas
}
function clampByte(x){return max(0,min(255,Math.round(x)))}

export function hairMesh(head,a){
 if(!a.cut||cropped(a))return
 const random=i=>variation(a.seed,i+181)
 const xyz=[],nrm=[],tint=[],uv=[],indices=[]
 const part=a.part,cut=a.cut
 const volume=a.hero?[0,.016,.006,.024,.017][cut]*(.79+.47*a.length):
  [0,.014,.003,.025,.021][cut]*(.63+.72*a.length)
 const red=a.base==='red',broad=red||a.base==='tee'
 const depth=a.base==='coat'?.123:broad?.126:.116
 const size=.083*(1+.049*a.width)+(broad?.002:0)
 const colour=new T.Color(hairTones[a.hair])
 const curl=cut===4,short=cut===2
 const n=new T.Vector3()
 function point(angle,t,depthOffset,tone,u,v){
  const s=sin(angle),c=cos(angle)
  const front=smooth(.1,.99,c)
  const phi=Math.asin((hairline(angle,a)+.007-.106)/.116)
  const lat=phi+(PI*.5-phi)*t
  const atRoot=1-smooth(0,.153,t),top=smooth(.51,1,t)
  const ridge=bell(s*part+.41,.069)*front
  const curlNoise=(.56*sin(angle*22+t*17)+.44*cos(angle*31-t*22))*(curl?.0052:.00062)
  const amount=volume*(1-atRoot)*(.21+.45*top+front*(1-top)*(cut===3?1.12:.75))
  const d=amount+depthOffset+curlNoise*(1-top)-(cut===1?.0079:0)*ridge-.012*atRoot
  const r=cos(lat),h=sin(lat)
  const slope=(a.hero?(cut===1||cut===3?.012:.003):cut===1?.015:cut===3?.007:.001)*(1-atRoot)*(1-.8*top)
  const x=.106+(.117+d)*h
  const y=-.005+((c>0?.111:depth)+d)*r*c+(cut===3?.006:0)*front*(1-atRoot)
  const z=(size+d)*r*s+part*slope
  xyz.push(x,y,z)
  const comb=sin(angle*23+8*t)*.104+sin(angle*49-12*t)*.051
  n.set(h-.048*front,r*c-s*comb,r*s*1.28-.063*part+c*comb).normalize()
  nrm.push(n.x,n.y,n.z)
  const light=tone*(1.24+.83*top+.2*front)*(1-.66*ridge)*(.66+.34*smooth(0,.18,t))
  tint.push(colour.r*light,colour.g*light,colour.b*light)
  uv.push(u,v)
 }
 function quad(i,stride){indices.push(i,i+1,i+stride+1,i,i+stride+1,i+stride)}
 const meridians=56,rows=16
 for(let j=0;j<=rows;j++)for(let i=0;i<=meridians;i++){
  const f=i/meridians,t=j/rows
  point(2*PI*f,t,.0006,1,f*7-part*t*(short?.12:.52),.476*t+.018)
  if(i<meridians&&j<rows)quad(j*(meridians+1)+i,meridians+1)
 }
 // Stagger roots in each row. Follow the scalp normal across the width
 // of a lock so a grazing floodlight cannot expose a flat polygon.
 const count=short?149:curl?348:266
 for(let i=0;i<count;i++){
  const base=xyz.length/3,theta=(random(i+1400)*2-1)*PI
  const edge=i%3===0
  const start=edge?-.032+random(i+3100)*.069:random(i+1800)*.77
  const length=(short?.14:curl?.165:.245)+random(i+2200)*(short?.146:.26)
  const width=(.054+random(i+6000)*.074)*(edge?.42:1)
  const sweep=(cut===1&&part*sin(theta)<-.41?-part:part)*(short?.084:.29+.24*random(i+2600))
  const shade=.79+random(i+7200)*.74
  for(let j=0;j<=4;j++){
   const f=j/4,t=min(.998,start+length*f),arch=sin(f*PI)
   const direction=theta+(curl?.108*sin(f*5.7):sweep*f)
   const rise=(curl?.008:short?.0026:.0056)*arch+(edge?.0013*(1-f):0)+.001
   for(let k=0;k<=2;k++){
    point(direction+(k-1)*width*(1-.55*f*f),t,rise*(k===1?1:.64),shade*(.75+.41*f),
     k*.5,.506+f*.487)
    if(k<2&&j<4)quad(base+j*3+k,3)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices)
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const material=new T.MeshStandardMaterial({vertexColors:true,map:fibres(),roughness:.77,
  alphaTest:.39,alphaToCoverage:true,metalness:0})
 material.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>',
   '#include <lights_physical_fragment>\nmaterial.specularColor*=.168;')
 }
 const hair=new T.Mesh(g,material)
 hair.name='hair';hair.castShadow=true;hair.receiveShadow=true
 head.add(hair)
 return hair
}
