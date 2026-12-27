import {contacts} from './data.js'
import {jot} from './diary.js'

// Branches refer to a real game action. Only compact choices and results are
// saved, never copies of the dialogue or of the photographs in the album.
const jobs={
 rondo:['Üçe bir pas','Kulüpte bir seri üçe bir pas çalış.','rondo','Üçe biri çalıştım.'],
 slalom:['Kapılar arasında','Kulüpte topla slalom parkurunu bitir.','slalom','Slalomu bitirdim.'],
 freeKick:['Barajın üzerinden','Kulüpte beş frikik kullan.','freeKick','Frikikleri tamamladım.'],
 drill:['Kaleciyle baş başa','Güney kalesinde beş şut at.','court','Beş topu da kullandım.'],
 bench:['Sahilde iki kişilik yer','Yanına git. Sahilde buluşmayı seçip banka birlikte yürü.','plan','Denize bakarken zaman nasıl da geçti.'],
 together:['Son tekrar','Yanına git. Birlikte idmanı seçip Pulse’ta antrenman yap.','plan','Beraber olunca son seti de bitirebildim.'],
 lunch:['İki kişilik masa','Yanına git. Kafede yemek yemeyi seçip Café Mira’ya birlikte yürü.','plan','Bir dahaki sefer de aynı masaya oturalım.'],
 boat:['Vapurun peşinde','Vapuru kadraja al. Vapur başlıklı fotoğrafı albüme kaydet.','ferry','Vapur geçerken çektim. Bir bakar mısın?'],
 guest:['Üst güvertede','İskelede Sofia’yı seç ve birlikte vapura bin.','ferry','Köprüden geçerken yüzüne baktım.'],
 serve:['Tezgâhın öteki tarafı','Café Mira’da bir kahve siparişi hazırla.','cafe','Siparişi verdim. Köpüğü bozmadan götürmek zormuş.'],
 cook:['Bu akşam mutfaktayım','Evdeki mutfakta bir yemek pişir.','home','Yemek hazır. Tüm tezgâhı kaplamışım, bir görsen!'],
 feed:['Mochi’nin mama saati','Mochi’nin mama kabını doldur.','cat','Mamasını koydum, başından ayrılmıyor.'],
 match:['Son düdük','Bir lig maçını sonuna kadar oyna.','match','Maç bitti. İlk dakikalara göre sonunda daha rahattım.'],
 contribute:['Skora katkı','Bir lig maçında gol at veya asist yap ve maçı bitir.','match','O koşuyu boşa yapmamışım.'],
 study:['Tahtada bir ok','Orbit Books’ta taktik dergisini incele.','books','Taktik dergisindeki koşuları defterime çizdim.'],
 bike:['Üç aralık','Pulse’ta bisiklet çalışmasını bitir.','gym','Üç aralığı da tamamladım. Sonuncuda tempomu buldum.'],
 stretch:['Omuzları gevşet','Pulse’ta esneme çalışmasını tamamla.','gym','Esnemeyi bitirdim. Omuzlarım hafifledi.'],
 sleep:['Kesintisiz uyku','Evinde tek seferde en az altı saat uyu.','home','Uyandım. İyi ki dün erkenden yatmışım.']
}
export function task(c,key){
 if(!Number.isInteger(key)||key<0||key>=contacts.length*3)return
 const mark=c.followUps?.[key],i=Math.floor(key/3),step=key%3
 if(!mark||![1,2].includes(mark.option)||mark.done!=null||!(step<c.talked[i]))return
 const [line,,bonus,reply,event,closing]=contacts[i][4][step][mark.option]
 const [title,hint,place,report]=jobs[event]
 return {i,key,mark,line,bonus,reply,event,closing,title,hint,place,report,ready:mark.ready!=null}
}
export function promises(c,i){
 if(!c.followUps)return []
 return [0,1,2].map(j=>task(c,i*3+j)).filter(Boolean)
  .sort((a,b)=>Number(b.ready)-Number(a.ready)||b.key-a.key)
}
export function offer(c,i,step,option){
 const key=i*3+step
 ;(c.followUps??={})[key]={option,at:Math.floor(c.date)}
 const job=task(c,key)
 jot(c,'people',contacts[i][0]+' · '+job.title,job.hint)
 return job
}
export function checkOff(c,event,who,value){
 if(!c.followUps)return
 for(const id of Object.keys(c.followUps)){
  const job=task(c,+id)
  if(!job||job.ready||job.event!==event||who!=null&&job.i!==who)continue
  if(job.mark.at>c.date||event==='sleep'&&!(value>=360))continue
  job.mark.ready=Math.floor(c.date)
  if(value!=null)job.mark.value=value
  const name=contacts[job.i][0]
  jot(c,'envelope',name+' · '+job.title,'Tamamladım. Mesajlardan haber verebilirim.')
  c.news.unshift(name+' · '+job.title+' · Mesajlardan haber ver.')
  c.news.length=Math.min(16,c.news.length)
 }
}
export function reportLine(job){
 const v=job.mark.value
 if(job.event==='sleep')return Math.floor(v/60)+' saat uyudum. '+job.report
 if(job.place==='match'&&v){
  if(job.i===4)return 'Maç '+v+' bitti. Primi onaylamak için rapor yeterli mi?'
  if(job.i===3&&job.event==='match')return 'Son düdüğe kadar oyundaydım hocam. Sonuç '+v+'.'
  return v+' · '+job.report
 }
 if(job.event!=='boat'&&typeof v==='number'&&v>=0)return job.report+' Sonucum '+v+'/5.'
 return job.report
}
