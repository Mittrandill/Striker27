import {btn,icon} from './ui.js'
import {day} from './career.js'
import {banners,canInvite} from './farm-tickets.js'
import {matchPost} from './keepsakes.js'
import {clubs} from './data.js'
import {sunSeal} from './farm-touch.js'
import {chores,family,familyProgress,helped,harvested,harvestLog,knowsRecipe} from './farm-life.js'
import {count,pickedToday} from './shore.js'
import {stash,fullCase,mixIssue,crateName,blendName,mixMinutes,breakMinutes} from './lemonade.js'
import {teammates,promisesDone,trainingPin,mate,squadPhotoOpen} from './sun-crew.js'
import {photoData,printAt} from './postcards.js'

const paper=(id,text,style='paperLink')=>btn('coast:'+id,text,style)
const mark=(id,txt,sub,art=icon('pin'))=>paper('way:'+id,
 art+'<span>'+txt+'<small>'+sub+'</small></span>'+icon('next'))
const first=c=>teammates.find(t=>c.farm?.plans?.[t.id]&&!c.farm.plans[t.id].done)
const stamp=c=>c.farm?.portrait&&printAt(c,c.farm.portrait)
const currentPrint=c=>{
 const p=stamp(c)
 return p&&(p.teamClub==null||p.teamClub===c.club)
}
const orchard=c=>familyProgress(c)+' / 4 iş'
export function farmHint(c){
 const next=first(c)
 if(stash(c))return 'Limonata bagajda. Kulüp otoparkına gidip kasayı al.'
 if(fullCase(c))return 'Üç şişe hazır. Kulüp sahasının doğu kenarındaki yedek kulübesinde paylaş.'
 if(c.farm?.juice)return 'Çiftlikte yarım kalan limonatan var. Presin başından devam edebilirsin.'
 if(canInvite(c)&&!next)return 'Solis ailesini maça çağırmak için çiftlikte yanlarına uğra.'
 if(next)return c.farm.plans[next.id].name+' ile sözleştin. '+next.target+'.'
 if(squadPhotoOpen(c)&&!currentPrint(c))return 'Takım fotoğrafı için yedek kulübesine uğra. Solis ailesi de bir baskı bekliyor.'
 if(c.farm?.picking&&!knowsRecipe(c)&&Object.keys(chores).some(k=>!harvested(c,k)&&harvestLog(c,k).length))return 'Yarım kalan çiftlik işin var. Sepetin akşama kadar orada.'
}
export function farmLink(c){
 const team=fullCase(c)||first(c)||canInvite(c)||c.farm?.ticket||squadPhotoOpen(c)&&!currentPrint(c)
 const text=fullCase(c)?(stash(c)?'Kasayı bagajdan al':'Takım molası · 3 şişe hazır'):
  canInvite(c)&&!first(c)?'Solis ailesini maça davet et':
  team&&c.farm?.ticket&&!first(c)?'Maç daveti · 3 bilet':
  team?promisesDone(c)+' / 3 söz · '+(first(c)?.title||'Takım fotoğrafı'):
  knowsRecipe(c)?c.farm.juice?'Presten devam et':'Lucia’nın limonatası · Tarif sende':orchard(c)+' · Lucia’nın limonatası'
 return paper(team?'farm:team':'farm',sunSeal+'<span>Solis Çiftliği<small>'+text+'</small></span>'+icon('next'),'paperLink groveLink')
}
export function familyLine(c,i){
 if(!i&&stamp(c))return 'Bak, fotoğrafınızı presin hemen üstüne astım. Müşteriler soruyor, “Şu ortadaki bizim limonları toplayan çocuk” diyorum.'
 if(!i&&fullCase(c))return stash(c)?'Buz gibi içsinler. Kasayı bagaja koydun, kulübe varınca indirmeyi unutma.':'Kasan hazır. Yedek kulübesinde iki arkadaşını çağır. Üçüncü şişeyi de sen iç.'
 if(i===1&&fullCase(c))return 'Arabayla gidiyorsan açık bagajın arkasına geç. G ile kasayı koyarsın. Şişeleri dik tut, yolda sallanır.'
 if(!i&&knowsRecipe(c))return c.farm.juice?'Sürahini ayırdım, sıkılan limonu bir daha sıkmayalım. Aynı yerde seni bekliyor.':
  'Evde yetiştirdiğin fesleğenden bir tutam getir. Limonu ikiye bölüp iki yarısını da sık. Muslukta son damlaların payını bırak.'
 if(i===2&&helped(c,'feedHens'))return 'Yem atınca en arkadaki tavuk senin peşinden koşuyor artık. Yumurtalarla bostanın biberleri güzel menemen olur.'
 if(i===1&&helped(c,'feedCows'))return 'Büyük ineğin yemliğe nasıl koştuğunu gördün mü? Otu üçüne pay edince hiçbiri aç kalmıyor.'
 if(!i&&familyProgress(c))return 'Ahıra, kümese, bostana, bir de limonluğa el at. Hepsini bugün bitirmen gerekmez. Sonra şu presin başına geçeriz.'
 return family[i].line
}

function fieldPage(c){
 const recipe=knowsRecipe(c),draft=c.farm?.juice
 const needs=mixIssue(c)
 const work=Object.entries(chores).map(([id,j])=>{
  const done=harvested(c,id)
  const n=done?3:harvestLog(c,id).length
  const dots='<i>'+[0,1,2].map(a=>'<u'+(n>a?' class="full"':'')+'></u>').join('')+'</i>'
  const label=done?'Bugün tamam':(n?n+' / 3 · ':'')+j.minutes+' dk'
  return paper('way:'+j.target,'<b>'+j.name+(helped(c,id)?' ✓':'')+'</b>'+icon('pin')+
   '<small>'+j.aim+'</small><div>'+dots+label+'</div>',done?'done':'')
 }).join('')
 const hint=!recipe?'Her işi bir kez bitir. Aynı gün olması gerekmiyor.':
  draft?'Sıkılan yarım limon '+draft.squeeze+' / 2 · Kapalı şişe '+draft.filled.length+' / 3':
  'Bir limon ve istersen pencere önünden taze fesleğen.'
 const fresh=Object.keys(c.farm?.fresh||{}).filter(k=>pickedToday(c,k))
 return '<p class="inkNote">'+hint+'</p><div class="farmList">'+work+'</div>'+
 '<small class="fieldHelp">A / D ile seç, E’yi basılı tut. Üçünü de bitirince ödülünü alırsın.</small>'+
 mark('lemonPress',recipe?'Lucia’nın limonatası':'Pres · '+orchard(c),needs||mixMinutes+' dk · 3 şişe · Her biri 228–270 ml',sunSeal)+
 '<div class="farmStock">'+paper('way:farmStand','Limon × '+count(c,'lemon')+' · Tezgâh')+
 paper('plant','Fesleğen × '+count(c,'herb')+' · Ev')+'</div>'+
 (fresh.length?paper('recipes',icon('food')+'<span>Bugünkü hasat<small>Bugün kullanırsan her ürün +2 moral verir. Kalanlar çantanda saklanır.</small></span>'+icon('next')):'')
}
function teamPage(c){
 const b=fullCase(c),photo=stamp(c),open=squadPhotoOpen(c)
 const box=b?crateName(b)+' · '+blendName(b):'Takım molası · '+breakMinutes+' dk'
 const line=b?stash(c)?'Bagajı açıp kasayı indir.':'Kasa sende. Yedek kulübesinde E ile arkadaşlarını çağır.':
  c.farm?.shared===day(c)?'Bugün paylaştın. Bir sonraki mola yarın.':'Çiftlikte bir kasa hazırla. Üç şişe, iki arkadaş ve sen.'
 const header=mark(stash(c)?'car':b?'teamBreak':'lemonPress',box,line,sunSeal)
 const list=teammates.map((t,i)=>{
  const plan=c.farm?.plans?.[t.id],p=plan||mate(c,i)
  const target=plan?trainingPin(t.id):'teamBreak'
  const best=plan?.attempts?' · En iyi '+plan.best+'/5':''
  const info=plan?.done?'Tamamlandı · '+plan.score+' / 5':plan?t.target+best:'Molada konuş · '+t.title
  const number='<em class="kitStamp">'+p.number+'</em>'
  return mark(target,p.name,info,number)
 }).join('')
 const note=currentPrint(c)?'Baskı Lucia’nın presinde. Albümden silersen oradan da kalkar.':
  open?'Kulübede poz ver. Boşluk ile çek, albüme koy.':'Üç sözü de tutunca açılır. Bireysel idmanlar da sayılır.'
 const ticket=c.farm?.ticket,visit=c.farm?.visit
 const invite=ticket?mark('stadium','Kale arkası · Ön sıra · 3 bilet',
  '“'+banners[ticket.sign]+'” · İlk oynayacağın iç saha maçı. Simülasyonda bilet saklanır.',icon('cup')):
  canInvite(c)?mark('farm','Solis ailesini maça davet et','Çiftlikte Lucia, Mateo veya Isabel’le konuş. Pankartı birlikte seçin.',icon('cup')):''
 const cards=matchPost(c),newMail=cards.filter(p=>!p.sign.read).length
 const prints=cards.length?paper('post:farm',icon('envelope')+'<span>Isabel’in kartları · '+cards.length+' / 3<small>'+
  (newMail?newMail+' yeni · ':'')+(c.place==='home'?'Girişteki kartlara bak':'Evinin yolunu göster')+'</small></span>'+icon('next')):''
 const stub=visit?'<p class="fieldHelp">Solis ailesi tribündeydi · '+clubs[visit.club][1]+' '+visit.score.join(' – ')+' '+clubs[visit.foe][1]+' · “'+banners[visit.sign]+'”</p>':''
 return '<section class="promiseList">'+invite+prints+header+list+
 mark('teamBreak','Takım fotoğrafı · '+promisesDone(c)+' / 3',note,icon('shutter'))+
 (photo?paper('frame:'+photo.id,currentPrint(c)?'Albümde aç':'Önceki takımla çekilen fotoğrafı aç','inkLink'):'')+stub+
 '<p class="fieldHelp">Sözler isteğe bağlı. Takım yoklaması için Marco Hoca’yla idmana çık.</p></section>'
}
export function farmPage(c,team){
 const tabs='<div class="farmTabs">'+paper('farm','Çiftlik · '+familyProgress(c)+'/4',team?'':'on')+
 paper('farm:team','Takım · '+promisesDone(c)+'/3',team?'on':'')+'</div>'
 return tabs+(team?teamPage(c):fieldPage(c))
}

export function farmPrint(c){
 const photo=stamp(c)
 if(photoData(photo?.src))return '<img class="groveArt" alt="Takım fotoğrafı" src="'+photo.src+'">'
 const leaf='#143f36',moss='#45634a',wheat='#e9af4c',red='#bc512d'
 const tree=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r+')">'+
  '<path fill="'+leaf+'" d="M-2 0h4l-3-34z"/><ellipse cy="-32" rx="7" ry="29" fill="'+moss+'"/>'+
  '<path d="M0-61q-13 49 0 57z" fill="'+leaf+'"/></g>'
 const lines=Array.from({length:11},(_,i)=>'<path d="M'+(93+i*9)+' 157L'+(-244+i*66)+' 288h-33Z" fill="'+red+'" opacity=".64"/>').join('')
 const grove=[1,2,3,4,5].map(j=>tree(265+21*j,156+3*j,.94+.25*Math.sin(j*4))).join('')
 return '<svg class="groveArt" viewBox="0 0 400 288" aria-hidden="true" preserveAspectRatio="xMidYMid slice">'+
  '<rect width="400" height="288" fill="#f4dba7"/><circle cx="263" cy="85" r="47" fill="#ed8e33"/>'+
  '<path d="M0 91Q52 83 133 119Q219 156 348 85L405 81V251H0" fill="#94a884"/>'+
  '<path d="M0 134Q180 87 248 141T408 118V198H0" fill="'+moss+'"/>'+
  '<path d="M0 151Q228 131 400 170V288H0" fill="'+wheat+'"/>'+lines+
  '<path d="M0 203Q196 122 400 141L400 174Q230 142 0 213Z" fill="#f4dba7"/>'+grove+
  tree(64,158,1.17)+tree(86,156,1.46)+tree(245,156,1.57)+tree(266,158,.91)+
  '<path d="M113 159V113L140 87H210L231 117V159Z" fill="#fff0c8"/>'+
  '<path d="M103 118L137 83H212L242 118H231L203 95L176 118Z" fill="'+red+'"/>'+
  '<path d="M113 119H174V159H113Z" fill="#dd8645"/><g fill="'+leaf+'">'+
  '<path d="M193 159V140a11 11 0 0 1 22 0V159Z"/><circle cx="204" cy="114" r="6"/>'+
  '<path d="M122 131h10v14h-10zm18 0h10v14h-10zm18 0h10v14h-10z"/>'+
  '<path d="M0 288V169Q58 221 120 253Q205 275 255 254L401 189V288Z"/>'+
  '<path d="M0 0H127Q104 27 52 34Q27 50 0 128ZM400 41Q350 33 334 0H400Z"/></g>'+
  '<g fill="#f0bc3d">'+[[14,67],[35,43],[71,21],[101,8],[374,27],[350,13]].map(([x,y])=>
   '<ellipse transform="translate('+x+' '+y+') rotate(27)" rx="9" ry="13"/>').join('')+'</g>'+
  '<path d="M98 49q10-1 14 5q3-8 13-10M142 30q7-1 12 3q4-7 11-8" stroke="'+moss+'" fill="none" stroke-width="2.5"/>'+
  '<g transform="translate(267 210) rotate(-9)"><path d="M-23 0Q-7-25 24 0Q7 30-23 0" fill="'+leaf+'"/>'+
  '<circle cx="53" cy="11" r="25" fill="#fadb71"/><path d="M36-7Q48-35 76-21Q70-3 36-7" fill="'+moss+'"/></g></svg>'
}
