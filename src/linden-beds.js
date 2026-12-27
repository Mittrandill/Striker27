import {T,V,PI,group,box,batch,quality,cos,sin,random,finish,blob} from './engine.js'
import {Leaves,GroundFlowers} from './foliage.js'
import {Meadow} from './meadow.js'

const flowers=['#ad3f60','#cf7488','#f0af5a','#f7eed8','#b28ad5','#885dae']
const greens=['#8f9c42','#798528','#577546','#597456','#739555'].map(s=>new T.Color(s))
const stem=new T.Color('#688645')
const sprays=['#7655ac','#a782cd','#d9ceff','#e7c079','#ffea9e','#f9efd8']
const qStone=()=>finish('masonry','#cfb18a')

function blossom(leaf,bud,x,y,z,n,tint,h){
 const r=.227+.116*random(n+6)
 leaf.bush(x,y,z,r,h*.8,quality?11:6,n,greens)
 for(let i=0;i<(quality?8:4);i++){
  const a=i*2.39+n,d=r*Math.sqrt(random(n+3278+i)),dx=cos(a)*d,dz=sin(a)*d
  const l=h*(.671+.392*random(7*n+i))
  leaf.blade(V(x,y,z),V(dx,l,dz),.011,.013,stem)
  bud.add(x+dx,y+l-.01,z+dz,.044+.041*random(i+n),tint,.47)
 }
}
function herbs(q,x,z,hues,seed,r=.636){
 const n=quality?24:13,leaf=new Leaves(),bud=new GroundFlowers()
 for(let j=0;j<n;j++){
  const a=j*2.399963+seed,k=j+seed*97,d=(.69+.414*random(k+79))*r
  blossom(leaf,bud,x+d*cos(a),.016,z+d*.843*sin(a),k,hues[Math.floor(random(k)*hues.length)],.317+.204*random(58+k))
 }
 leaf.finish(q,false)
 bud.draw(q)
}
function planter(p,x,z,seed){
 // A low stone rim keeps the flower spikes along the cross paths.
 const q=group(p,x,0,z),edge=qStone(),plant=new Leaves(),bud=new GroundFlowers()
 const width=4.071
 for(const s of [-1,1]){
  box(q,width,.173,.106,0,.069,.484*s,edge)
  box(q,.119,.173,.893,s*1.993,.069,0,edge)
 }
 box(q,3.977,.139,.909,0,.053,0,finish('loam','#b49169',5,1))
 for(let j=0;j<25;j++){
  const n=j+seed*611,u=(j-12)*.137
  const hue=sprays[(seed*3+(j%3))%6],h=.346+.194*random(n+7)
  const v=j%2?.231:-.203
  for(let k=0;k<6;k++){
   const a=k*2.4+n
   plant.blade(V(u,.12,v),V(.273*sin(a),h*.981,.241*cos(a)),.063,.097,greens[(j+k)%5],.527)
  }
  plant.blade(V(u,.121,v),V(0,h*1.306,.053),.013,.009,stem)
  for(let k=0;k<6;k++){
   const angle=k*2.399+n
   bud.add(u+.036*sin(angle),.121+h*(1.266-k*.078),v+.046+.027*cos(angle),.052+.027*random(n+k),hue,.982)
  }
 }
 blob(q,0,.013,0,width*1.74,2.581,.632)
 plant.finish(q,false);bud.draw(q)
 batch(q)
}

export function lindenBeds(w,p){
 const meadow=new Meadow()
 const n=[4290,8520,12600][quality]
 for(let j=0;j<n;j++){
  const k=1612+j*5,x=69+random(k)*86,z=-99.353-random(k+1)*31.263
  const u=Math.abs(x-112)
  if(u<2.615||Math.abs(z+105)<1.84||Math.abs(z+122)<1.82||
    Math.abs(u-35)<1.689&&z> -121&&z< -106||
    Math.abs(z+116.747)<2.214&&Math.abs(x-126.031)<5.638||
    Math.abs(z+116.173)<3.374&&Math.abs(x-98.547)<3.421||
    Math.abs(z+107.5)<1.076&&u<30.46||
    Math.abs(x-116.3)<.922&&Math.abs(z+107.819)<1.126)continue
  const border=Math.min(Math.abs(z+105)-1.84,Math.abs(z+122)-1.82,u-2.615)
  const radial=Math.abs(z+111.7)
  const near=border<.567||radial<1.71||z< -125
  const h=(.082+.171*random(k+2)+.058*sin(1.936*x))* (near?1:.493)
  const tone=near&&random(k+3)<.12?flowers[Math.floor(random(k+32)*flowers.length)]:null
  meadow.grass(x,-.022,z,h,.146+.079*random(j+67),2*PI*random(k+4),random(k+24),tone)
  if(border<.232&&j%3===0)meadow.stone(x,-.014,z,.023+.018*random(k+5),j*.771,random(k+27))
 }
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const x=112+s*(8.21+i*10),shade=flowers.slice(i*2,i*2+2)
   for(const t of [-1,1])herbs(p,x+t*1.283,-110.515,shade,i+19+t,radius(i,t))
   herbs(p,x,-112.976,shade,i+9,.953)
  }
  for(const z of [-101.693,-127.401])for(let i=0;i<3;i++){
   const u=112+s*(8.26+i*9.731)
   planter(p,u,z+(z< -120?2.517:0),i)
   w.wall(u,z+(z< -120?2.517:0),4.121,1.044,false)
  }
  for(let j=0;j<2;j++)herbs(p,112+(4.286+2.262*j)*s,-98.014,s>0?flowers.slice(0,3):sprays,j*113,.679)
  herbs(p,112+32*s,-116.39,sprays,36,1.274)
 }
 return meadow.grow(p)
}
function radius(i,t){return .714+.085*sin(i*3.01+t)}
