import {footballer} from './squad.js'
import {jot} from './diary.js'

// These are the three permanent roster slots from PassingArea. The tasks
// are optional and can be completed in a normal scored practice.
export const teammates=[
 {slot:6,id:'rondo',goal:3,title:'Tek dokunuş',target:'Üçe bir pasta en az 3/5 pas kalitesi',
  request:'Top ayağıma gelmeden nereye oynayacağıma bakıyorum. Üçe birde işimi en çok o kolaylaştırıyor.',
  answer:'Bu kez omzumun üzerinden bakıp oynayacağım. Sen de boşa çık.',
  success:'Top sana gelmeden beni gördün bu sefer. Yarın da benimle ısın.'},
 {slot:9,id:'drill',goal:2,title:'Uzak köşe',target:'Bitiricilikte 5 şutta en az 2 gol',
  request:'Kaleci bir adım attı mı uzak direk boş kalıyor. Şu beş topun ikisini ağda görmek istiyorum.',
  answer:'Ben vurayım, dönenleri sen tamamla. İki gol benden.',
  success:'Sonuncuda ben de kaleciyi seyrettim. File sesini buradan duydum.'},
 {slot:3,id:'slalom',goal:3,title:'Dar koridor',target:'Slalomda en az 3/5 kontrol',
  request:'Bizim çizgide boşluk bir ayakkabı kadar. Slalomda son iki kapıya girerken biraz yavaşla, top açılmasın.',
  answer:'Son iki kapıyı kısa adımlarla geçeceğim. Süremi sen tut.',
  success:'Gördün mü, top ayağından hiç kaçmadı. Çizgide ilk pası sana oynarım.'}
]
export const breakAt={x:-85.34,z:-46}
export const trainingPin=id=>id==='drill'?'court':id
export const mate=(c,i)=>footballer(c.club,teammates[i].slot,c)
export const promisesDone=c=>teammates.filter(t=>c.farm?.plans?.[t.id]?.done).length
export const squadPhotoOpen=c=>promisesDone(c)===teammates.length
export function pending(c,id){
 const plan=c.farm?.plans?.[id]
 return plan&&!plan.done?plan:null
}
export function progressText(id,g){
 if(id==='drill')return Math.min(g.goals,2)+'/2 gol'
 if(id==='slalom')return g.errors+' hata · hedef 3/5'
 const lost=g.tries-g.completed
 return lost+' kayıp · en fazla 2'
}
// A number in a different squad represents a different person. Keep at
// most one promise per teammate per club, even after a return transfer.
export function changeSquad(c,club){
 const f=c.farm
 if(!f||c.club===club)return
 if(f.plans){
  const archive=f.pastTeams??={}
  archive[c.club]=f.plans
  delete f.plans
 }
 if(f.pastTeams?.[club]){
  f.plans=f.pastTeams[club]
  delete f.pastTeams[club]
 }
}
export function acceptTask(c,i){
 const t=teammates[i]
 if(!t||!c.farm||c.farm.plans?.[t.id])return
 const player=mate(c,i)
 ;(c.farm.plans??={})[t.id]={club:c.club,name:player.name,number:player.number,at:c.date}
 jot(c,'shirt',player.name+' ile sözleştik',t.target)
 return true
}
export function practiceNote(c,id,venue,score){
 const t=teammates.find(o=>o.id===id),plan=c.farm?.plans?.[id]
 if(!t||!plan||plan.club!==c.club||plan.done||venue!=='club'||!Number.isFinite(score)||c.date<=plan.at)return
 plan.attempts=(plan.attempts||0)+1
 plan.best=Math.max(plan.best||0,Math.min(5,Math.round(score)))
 if(score<t.goal)return
 plan.done=c.date
 plan.score=Math.max(0,Math.min(5,Math.round(score)))
 jot(c,'shirt',plan.name+' · '+t.title,t.success)
 return squadPhotoOpen(c)?'Takım fotoğrafı için kulübün yedek kulübesine uğra.':plan.name+' · Sözünü tuttun.'
}
