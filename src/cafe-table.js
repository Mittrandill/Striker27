import {cam,sin,cos,mat} from './engine.js'
import {setting,dine} from './table-view.js'
import {cafePlate,ayran} from './cafe-food.js'
import {coffeeCup} from './coffee.js'
import {espresso} from './drinks.js'
import {smooth} from './boarding.js'
import {sound} from './audio.js'

const lines=[
 ['Simitin en güzel yeri son lokması. Onu da senin için sakladım.','Ekmekle tabağın dibini sıyırmayı özlemişim.'],
 ['Şu tabağın kenarına da bir martı çizsem mi?','Şu ışığı yakala. Birazdan masanın rengi değişecek.'],
 ['Kaptan olmak kolaymış. Sıcak simidi pay etmek daha zor.','Bir ara bütün takımı buraya getirelim. Birleştiririz masaları.'],
 ['Kahvaltıda taktik anlatmama sözü verdim. Zor tutuyorum kendimi.','Şu son köfteyi bölüşelim. Takım oyunu dediğin böyle olur.'],
 ['Telefonu ters çevirdim. Şu çay bitene kadar kimse bizi bulmasın.','Teklifler yarına kaldı. Sen son maçtan beri nasılsın?'],
 ['Antrenmandan sonra buraya koşmak da sayılıyor mu?','Bu masaya hep merdivenlerden koşarak gelirdim. Bugün yürüdüm.']
]
function anecdote(w,i,id){
 const {c}=w
 if(i===4&&c.mail?.[4]&&!c.mail[4].done)return 'Gönderdiğin köprü fotoğrafı hâlâ ekranımda. Bak, buradan da görünüyor.'
 if(i===5&&c.tabby?.fed===Math.floor(c.date/1440))return 'Bizim forvet bugün doymuş. Bu kez simidi elimden almaya çalışmadı.'
 if(i===1&&c.postcards?.issued)return 'Dün iki kişi senin baskıya bakmak için dükkânın önünde durdu.'
 if(i===0&&c.shore?.album[0])return 'Rıhtımdaki yemeği hatırladım. Bence senin elin daha lezzetli.'
 return lines[i][id===5?0:1]
}

function prepare(set,id,c){
 const {cup,q}=set
 if(!set.ayran)set.ayran=ayran(cup)
 set.tea.visible=id===5
 set.ayran.visible=id===6
 const drink=id===espresso
 set.tool.visible=!drink
 set.saucer.visible=!drink
 for(const plate of Object.values(set.plates))plate.visible=false
 if(set.paper)set.paper.visible=false
 if(drink){
  set.plate=null
  if(!set.paper){
   set.paper=coffeeCup(cup)
   set.paper.scale.setScalar(.78)
   set.paper.position.y=.057
  }
  set.paper.visible=true
  set.paper.fill(c.sips??2,0,0,c.brew)
 }else{
  set.plate=set.plates[id]??=cafePlate(q,id)
  set.plate.visible=true
  set.bite.material=mat(id===5?'#f6dec3':'#8d4923',.43)
 }
 set.rimHeight=drink?.114:id===6?.116:.102
 set.rimDepth=drink?-.044:-.031
 set.radius=drink?.041:.029
}

export function cafeTable(w,booth,guest){
 const {c}=w,duo=guest!=null
 const id=duo?(c.date%1440<720?5:6):c.hand
 const {root,settings}=w.brunch??=setting(booth,.775,.344)
 root.position.set(booth.x,.775,booth.z);root.visible=true
 prepare(settings[0],id,c)
 settings[1].q.visible=duo
 const friend=duo?w.companion:null
 const saved=friend&&{pose:friend.pose,from:friend.q.root.position.clone(),angle:friend.q.root.rotation.y}
 if(friend){
  prepare(settings[1],id,c)
  friend.pose='sit'
 }
 const drink=id===espresso,oldFov=cam.fov
 const s={
  i:guest,booth,duo,id,line:duo?anecdote(w,guest,id):'',phase:'join',age:0,time:0,forward:0,
  go(phase){this.time=0;this.phase=phase},
  step(dt){
   this.time+=dt;this.age+=dt
   const {phase:p,time:t}=this
   if(p==='join'&&t>=1.19){sound('plate');this.go(drink?'share':'eat')}
   if(p==='eat'&&t>=3.08)this.go(duo?'remark':'share')
   if(p==='remark'&&t>=2.88)this.go('share')
   if(p==='share'&&t>=3.15)this.go('done')
   else if(p==='share'&&t>=1.03&&!this.sipped){this.sipped=true;sound('sip')}
  },
  view(){
   const t=this.age
   dine(w.player,settings[0],-1,this)
   if(friend)dine(friend.q,settings[1],1,this)
   if(drink)settings[0].paper.fill(c.sips??2,this.phase==='share'?smooth(this.time,.89,1.56):0,0,c.brew)
   const wide=cam.aspect>1.05
   const move=smooth(t,.05,1.9)
   const listen=duo?smooth(t,3.48,5.031)*(1-smooth(t,7.04,8.384)):0
   const x=booth.x,z=booth.z
   const fov=wide?oldFov-(duo?20*listen:11*move):oldFov
   if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
   if(wide&&duo){
    const range=Math.max(1.651,2.276/cam.aspect)+.239*(1-move)-.697*listen
    cam.position.set(x+.22*cos(t*.54)+.103*listen,1.476+.127*(1-move)-.148*listen,z-range)
    cam.lookAt(x+.762*listen,1.011+.157*listen,z)
   }else{
    // A portrait frame looks past the other seat and keeps the face central.
    const side=duo?1:-1
    cam.position.set(x-side*(.66+.123*cos(t*.82)),1.457+.122*(1-move),z-1.003+.092*sin(t*.55))
    cam.lookAt(x+side*.566,1.017,z)
   }
   w.shopLight.position.set(x,2.17,z-.53)
   w.shopLight.intensity=1.47+(1-w.weather.climate.now.daylight)*3.68
  },
  end(){
   cam.fov=oldFov;cam.updateProjectionMatrix()
   if(friend){
    friend.pose=saved.pose
    friend.q.root.position.copy(saved.from)
    friend.q.root.rotation.y=saved.angle
   }
   root.visible=false
  }
 }
 return s
}
