import {bayCentre,centreGate,cityLift,byLift} from './civic-sites.js'
import {inBay} from './motor-pool.js'
import {spec} from './car-specs.js'
import {btn,box,row,title} from './ui.js'
const {abs,hypot}=Math
export function platform(p){
 if(!p||p.store||!byLift(p.x,p.z))return false
 if(inBay(p,cityLift,.05))return true
 return p.x>bayCentre.x-.488&&abs(p.z-bayCentre.z)<.79&&abs(Math.sin(p.yaw))<.38
}
export function liftDesk(c){
 const p=c.car
 return title('Vine Katlı Otoparkı','B · Araç asansörü')+
  row('PA 27 SK',spec(p).name)+row('Konum',p.store?'B3 · Üst kat':platform(p)?'Giriş platformu':'Dışarıda')+
  (p.store?'<p>Araç giriş katına ön tarafı yola bakacak şekilde iner. Anahtar sende, bagaj kapalı.</p>'+btn('callLift','Aracını indir','primary'):
    platform(p)?'<p>Aracını asansöre bırak. Çıkışta direksiyon başına geçmeden önce buradan geri çağırabilirsin.</p>'+
    btn('callLift','B3’e park et','primary'):
    '<p>Orta bölmeye düz gir. Beyaz çizgiler arasında durunca E ile park et. Anahtar ve bagajdaki eşyalar sende kalır.</p>'+
    box('target:car','Arabama git','Yol tarifi'))+
  (c.driving?btn('leaveAtLift','Arabadan in','sub'):'')
}
// Store the end state before the cut so a reload never strands a car
// between floors. Contents, tank, paint and dents belong to this car.
export function operateLift(w){
 const {c,auto}=w,p=c.car
 if(w.streets?.fleet?.docks.has('Vine'))return 'Bir araç teslim ediliyor. Platformu boş bırak.'
 if(auto.busy||auto.manual||!auto.stopped||c.riding||c.swim||c.hand!=null||w.companion)return 'Önce durup etkinliğini tamamla.'
 if(p.open)return 'Bagajı kapat.'
 const lower=!!p.store
 if(!lower&&!platform(p))return 'Aracını orta bölmeye düz getir.'
 if(!c.driving&&hypot(c.x-centreGate.x,c.z-centreGate.z)>1.88)return 'Park asansörünün paneline yaklaş.'
 if(w.walkers.some(o=>!o.closed&&!o.aboard&&byLift(o.x,o.z))||c.bicycle&&byLift(c.bicycle.x,c.bicycle.z))
  return 'Platformun boşalmasını bekle.'
 if(lower&&auto.obstacle(bayCentre.x,bayCentre.z,cityLift.yaw,{model:p.model}))return 'Çıkış kapalı. Önce platformu boşalt.'
 if(lower)delete p.store
 else p.store='B3'
 Object.assign(p,bayCentre,{yaw:cityLift.yaw})
 Object.assign(c,{x:centreGate.x+.089,z:centreGate.z+.108,driving:false,yaw:-1.219})
 w.pov=false;w.ready=false;w.yaw=c.yaw;w.pace=w.jump=0
 Object.assign(auto.drive,{speed:0,slip:0,spin:0,steer:0,braking:false,signal:'',impact:null})
 auto.paths()
}
