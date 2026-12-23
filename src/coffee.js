import {T,mat,mesh,scene,group,cyl,box,batch,label,finish,blob} from './engine.js'
import {liquid} from './liquid.js'
import {hold,held,espresso,itemName} from './belongings.js'
import {onBeach} from './waves.js'

export const bins=[[-2.85,-3.83],[-2.94,1.69],[9.84,-95.7],[5.69,21],[-20.16,-120.87]]
export function coffeeCup(parent){
 const q=group(parent)
 const wall=[[0,-71],[43,-71],[57,71],[59,72],[59,77],[55,77],[54,72],[41,-67],[0,-67]]
 mesh(q,new T.LatheGeometry(wall.map(([r,y])=>new T.Vector2(r/1000,y/1000)),32),mat('#fcf4da',.76),0,0,0)
 mesh(q,new T.CylinderGeometry(.055,.049,.072,32,1,true),'#135344',0,-.004,0)
 for(const side of [-1,1])label(q,'KIYI',.071,.029,0,0,side*.055,null,'#ffe6a5',side<0?Math.PI:0)
 batch(q)
 const {surface,level}=liquid(q,-.066,.073,.04,.053,mat('#552712',.24))
 const crema=cyl(surface,.034,.034,.001,0,.0006,0,mat('#c99259',.41),24)
 q.fill=(n,amount=0,sway=0)=>{
  level(.426*(n-amount),sway)
  crema.visible=n===2
 }
 q.fill(2)
 return q
}
export function wasteBins(w){
 w.bins=bins.slice()
 for(const [x,z] of bins){
  const q=group(w.static,x,0,z),metal=finish('bronze','#204941')
  cyl(q,.272,.234,.8,0,.42,0,metal,20)
  for(const y of [.08,.77])cyl(q,.28,.28,.04,0,y,0,'#ccad77',20)
  cyl(q,.296,.296,.059,0,.84,0,metal,20)
  cyl(q,.22,.22,.009,0,.873,0,'#141d24',20)
  for(const s of [-1,1]){
   box(q,.329,.159,.018,0,.57,s*.271,'#143832')
   label(q,'ATIK',.278,.096,0,.57,s*.282,null,'#ffedcd',s<0?Math.PI:0)
  }
  blob(q,0,.024,0,.95,.95,.74)
  w.wall(x,z,.54,.54,false)
 }
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export class Coffee{
 constructor(w){
  this.w=w
  this.models=[]
  this.sync()
 }
 sync(){
  const {c}=this.w
  this.models.forEach(o=>o.visible=false)
  for(const [i,p] of (c.cups||[]).entries()){
   if(c.place!==p.place)continue
   const o=this.models[i]??=coffeeCup(scene)
   o.scale.setScalar(.78)
   o.position.set(p.x,p.y+.057,p.z)
   o.visible=true;o.fill(p.sips)
  }
 }
 table(){
  const {c,home}=this.w
  if(home)return
  for(const x of [-5,5])for(const z of [2.1,-2.19,-5.31]){
   if((c.z>0)===(z>0)&&dist(c,{x,z})<1.68)return {x:x-.274,z:z+.194,y:.775}
  }
 }
 spot(){
  const {c,home}=this.w
  if(c.hand===espresso){
   if(!home&&this.w.bins.some(([x,z])=>(z>0)===(c.z>0)&&Math.hypot(c.x-x,c.z-z)<1.42))
    return {id:'dispose',name:'Bardağı çöpe at'}
   if(this.table())return {id:'putCup',name:'Masaya bırak'}
  }else if(c.hand==null){
   let nearest,limit=1.7
   for(const cup of c.cups||[]){
    if(cup.place!==c.place||dist(c,cup)>=limit)continue
    if(!home&&Math.abs(cup.x)<7&&(cup.z>0)!==(c.z>0)&&Math.abs(cup.z)<1.7)continue
    nearest=cup;limit=dist(c,cup)
   }
   if(nearest)return {id:'pickup',name:itemName({id:espresso,sips:nearest.sips})+' · Al',cup:nearest}
  }
 }
 use(s){
  const w=this.w,c=w.c
  if(s.id==='dispose'&&c.hand===espresso){
   hold(c,null)
   return 'Bardağı çöpe attın.'
  }
  if(s.id==='pickup'&&c.hand==null){
   w.grasp.pickup(s.cup)
   c.cups.splice(c.cups.indexOf(s.cup),1)
   hold(c,{id:espresso,sips:s.cup.sips})
   this.sync()
   return 'Bardağı aldın.'
  }
  if(c.hand!==espresso)return
  const cups=c.cups??=[]
  if(cups.length>=12)return 'Önce bıraktığın bardaklardan birkaçını topla.'
  let p=this.table()
  if(!p){
   const x=c.x+.78*Math.sin(w.yaw),z=c.z-.78*Math.cos(w.yaw)
   if(!w.can(x,z)||!w.home&&onBeach(x,z)&&z>24)return 'Bardağı bırakmak için düz bir yer seç.'
   p={x,z,y:!w.home&&onBeach(x,z)?w.sand.height(x,z):.025}
  }
  if(cups.some(o=>o.place===c.place&&dist(o,p)<.16))return 'Burada zaten bir bardak var.'
  cups.push({...p,sips:held(c).sips,place:c.place})
  hold(c,null)
  this.sync()
  return 'Bardağı bıraktın. E ile geri alabilirsin.'
 }
}
