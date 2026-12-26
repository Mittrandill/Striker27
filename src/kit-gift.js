import {contacts,smooth} from './data.js'
import {available,before,meet,meetTypes,day} from './career.js'

const responses=[
 'Yarın bunu giyersem sahada bizi ayırt edemezler.',
 'Şimdi fotoğraf sırası sende. Beni böyle çek!',
 'İlk deplasmanda cam kenarına bunu asacağım.',
 'Takım fotoğraflarının yanında bir yer açarım.',
 'Bunu sözleşmeye yazmamıştık. Teşekkür ederim.',
 'Bununla ilk turu koşunca haber veririm.'
]
export function giftIssue(c,i){
 if(!Number.isInteger(i)||!contacts[i])return 'Önce arkadaşını bul.'
 if(!available(c,'meet'+i))return 'Bugün buluştunuz. Yarın tekrar uğra.'
 if(c.hand!=null)return 'Formayı iki elinle vermek için önce elini boşalt.'
 if(c.outing||c.riding||c.driving||c.swim)return 'Önce mevcut yolculuğunu tamamla.'
 if(c.cash<meetTypes[4][1])return 'Bakiyen yetersiz.'
 if(before(c)<meetTypes[4][2])return 'Maç saati yaklaştı. Başka zaman uğra.'
}
export function giveShirt(c,s){
 if(s.settled||s.phase!=='portrait'||giftIssue(c,s.i))return
 const reply=responses[s.i]
 const note=meet(c,s.i,4,false,{line:'Bu paket benim için mi?',answer:'Sırtına bir bak.',reply})
 const gifts=c.gifts??={}
 gifts[s.i]={day:day(c),club:c.club,num:c.num,personal:s.personal}
 s.reply=reply;s.settled=true
 return note
}

// The top seam is steered by the four hands. Free vertices below respond
// to gravity, diagonal stretch and inertia during the exchange.
export const cols=20,rows=22
const dx=.696/cols,dy=.718/rows,count=(cols+1)*(rows+1),step=.01
const constraints=[]
function link(i,j,d,k){constraints.push([i*3,j*3,d,k])}
for(let y=1;y<=rows;y++)for(let x=0;x<=cols;x++){
 const i=y*(cols+1)+x
 link(i,i-cols-1,dy,.99)
 if(x)link(i,i-1,dx,.87)
 if(x)link(i,i-cols-2,Math.hypot(dx,dy),.19)
 if(x<cols)link(i,i-cols,Math.hypot(dx,dy),.19)
 if(y>1)link(i,i-2*(cols+1),2*dy,.32)
 if(x>1)link(i,i-2,2*dx,.12)
}
export class Shirt{
 constructor(i,wind=0){
  this.i=i;this.wind=wind
  this.age=this.time=this.left=0
  this.phase='offer';this.personal=true
  this.arms=true
  this.points=new Float32Array(3*count)
  this.prev=new Float32Array(3*count)
  this.grips()
  const p=this.points
  for(let y=1;y<=rows;y++)for(let x=0;x<=cols;x++){
   const j=3*(y*(cols+1)+x)
   p[j]=p[3*x];p[j+1]=p[3*x+1]-y*dy;p[j+2]=p[3*x+2]
  }
  this.prev.set(p)
 }
 give(){
  if(this.phase==='offer')this.phase='give'
 }
 grips(){
  const p=this.points,t=this.time
  const lift=smooth(t,.082,.89)
  const show=smooth(t,1.18,2.66)
  const y=1.375-.091*lift+.201*show+.009*Math.sin(this.age*1.764)
  const z=.587-.122*lift-.101*show+.01*Math.cos(this.age*1.725)
  const width=.873+.107*show-.058*Math.sin(lift*Math.PI)
  for(let i=0;i<=cols;i++){
   const u=dx*(i-cols/2)
   p[i*3]=u*width
   p[i*3+1]=y-.031*Math.cos(u*13)+u*.073*Math.sin(this.age*2.01)
   p[i*3+2]=z+.015*Math.sin(u*58+.39*this.age)
  }
 }
 solve(){
  const p=this.points,q=this.prev
  this.age+=step
  if(this.phase!=='offer')this.time+=step
  if(this.time>=1.91)this.arms=false
  if(this.time>=2.89)this.phase='portrait'
  this.grips()
  for(let i=3*(cols+1);i<p.length;i+=3){
   const x=p[i],y=p[i+1],z=p[i+2]
   p[i]+=(x-q[i])*.934
   p[i+1]+=(y-q[i+1])*.959-9.81*step*step
   p[i+2]+=(z-q[i+2])*.951+step*step*(this.wind*.58*Math.sin(this.age*3.81+x*8+y*5))
   q[i]=x;q[i+1]=y;q[i+2]=z
  }
  for(let k=0;k<4;k++)for(const [a,b,len,strength] of constraints){
   const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2]
   const weight=b<3*(cols+1)?1:.5
   const diff=weight*strength*(1-len/Math.sqrt(x*x+y*y+z*z+1e-12))
   p[a]-=x*diff;p[a+1]-=y*diff;p[a+2]-=z*diff
   if(weight===.5){p[b]+=x*diff;p[b+1]+=y*diff;p[b+2]+=z*diff}
  }
  for(let j=3*(cols+1)+2;j<p.length;j+=3)p[j]=Math.max(.218,Math.min(.818,p[j]))
 }
 step(dt){
  this.left+=dt
  while(this.left+1e-9>=step){this.left-=step;this.solve()}
 }
}
