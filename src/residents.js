// Stable casting keys. Reordering scene creation or inviting someone home
// must not change either their face or their clothes. Only exchange heads
// between rigs with the same facial joints and compatible collars.
export const civicCast={
 192:['referee','grey'],193:['refRight','grey'],194:['refLeft','track'],
 664:['terrace0','track',{face:'red',cut:3,facialHair:'goatee'}],665:['terrace1','blue',{dye:'chestnut',frames:'square'}],
 666:['terrace2','pink',{face:'rose',dye:'chestnut',frames:'square'}],667:['terrace3','red',{cut:2}],
 810:['traffic','rose'],811:['patrol','grey'],812:['doctor','rose',{frames:'round'}],
 813:['emt','rose'],814:['rescue','grey'],815:['shuttle','grey'],816:['liftOperator','rose'],
 817:['clubDriver','suit'],818:['chief','rose'],819:['triage','grey'],
 820:['connector','blue'],821:['engineer','denim',{frames:'square'}],
 800:['delivery','grey'],801:['luthier','coat'],802:['taxi','red'],803:['race','tee'],
 804:['freight','denim'],805:['studio','track'],806:['architect','suit'],807:['ambulance','grey'],
 808:['cook','grey'],809:['cameraCrew','red']
}
const locals={
 bakery:[200,'chef',{frames:'round'}],
 books:[201,'jacket',{dye:'copper'}],
 florist:[202,'rose',{dye:'chestnut'}],
 sports:[203,'track',{face:'keeper',facialHair:'full'}],
 roastery:[204,'chef',{face:'pink',dye:'plum'}],
 pottery:[205,'pink',{frames:'square'}],
 fruit:[206,'jacket',{face:'trainer',frames:'round',dye:'espresso'}],
 juice:[207,'courier',{face:'suit',cut:3}],
 coastJuice:[224,'blue',{face:'trainer',dye:'copper',traits:{lip:.82,brow:.78,warmth:.56}}],
 barista:[231,'chef'],
 attendant:[240,'courier'],
 mechanic:[241,'denim',{face:'keeper',frames:'square',facialHair:'goatee'}],
 cashier:[242,'blue',{frames:'round',dye:'rust'}],
 reception:[243,'blue',{face:'jacket',dye:'chestnut',traits:{speckles:.94,cheek:.84,brow:-.81}}],
 physio:[244,'trainer',{dye:'plum',frames:'round'}],
 kitman:[245,'denim',{face:'coat',cut:4}],
 gate:[246,'suit',{face:'grey',frames:'square',facialHair:'goatee'}],
 lobby:[247,'suit',{cut:1}],
 west:[248,'denim',{face:'keeper'}],
 east:[249,'rose',{dye:'auburn',traits:{chin:-.83,jaw:-.94,eyes:.8,cheek:.94,nose:-.8,speckles:.77}}],
 checkout:[250,'courier',{face:'red',cut:2,facialHair:'moustache'}],
 produce:[251,'blue',{dye:'plum',frames:'round'}],
 fishmonger:[255,'grey',{facialHair:'moustache',frames:'round'}]
}
const friends=[
 [320,'tee'],[321,'blue'],[322,'coat'],[323,'grey',{facialHair:'goatee'}],
 [324,'pink'],[325,'track']
]
const routes=[
 [208,'red',{frames:'square'}],[209,'rose',{dye:'espresso'}],[210,'grey',{face:'striker',cut:3,facialHair:'moustache'}],
 [211,'coat',{cut:2,facialHair:'goatee'}],[212,'trainer'],[213,'suit',{face:'tee'}],
 [214,'jacket'],[215,'track',{face:'coat',facialHair:'moustache',frames:'round'}],[216,'red',{cut:4}],
 [217,'pink',{dye:'teal'}],[218,'denim',{face:'striker',cut:2,facialHair:'goatee'}],[219,'pink',{dye:'copper'}],
 [220,'blue',{dye:'chestnut'}],[221,'courier',{face:'grey',cut:1}],
 [222,'tee',{cut:2,facialHair:'goatee'}],[223,'rose',{face:'jacket',frames:'round'}]
]
const promenade=[
 [232,'denim',{frames:'round'}],[233,'pink',{face:'rose',dye:'plum'}],
 [234,'trainer',{dye:'chestnut',frames:'square'}],[235,'courier',{frames:'square'}],
 [236,'tee',{cut:4,facialHair:'moustache'}],[237,'rose',{face:'blue',dye:'copper'}],
 [238,'grey',{face:'red',cut:1}],[239,'coat',{face:'denim',facialHair:'full',frames:'square'}]
]
for(const [id,[key,look,style]] of Object.entries(civicCast))locals[key]=[+id,look,style]
for(const [i,row] of routes.entries())locals['route'+i]=row
for(const [i,row] of promenade.entries())locals['walk'+i]=row

const passengers=[
 {look:'suit',frames:'square',facialHair:'moustache'},
 {look:'denim',face:'grey',cut:4,facialHair:'goatee'},
 {look:'blue',dye:'chestnut',frames:'square'},
 {look:'red',facialHair:'goatee'}
]
export function ferryCast(i){
 return {...passengers[i],street:true,serial:52+i,identity:566+i,shirt:'#243a55',hair:i+1,skin:1,trim:'#d1b980'}
}

export const trainingCoach={look:'track',street:true,coach:true,identity:427,face:'coat',cut:1,hair:2,skin:1}
export function supporterCast(i){
 return {...localCasting(i,'terrace'+i),serial:148+i,skin:i%3,hair:(i+3)%4,street:true}
}

export function localCasting(i,key=null){
 const friend=key===null
 const [identity,look,style]=friend?friends[i]:locals[key]
 return {identity,look,friend,coach:friend&&i===5,...style}
}

// Use the same casting records for the directory and the 3D world.
export function portraitCasting(id){
 if(id>=320&&id<=325)return localCasting(id-320)
 if(id===427)return trainingCoach
 if(id>=566&&id<=569)return ferryCast(id-566)
 if(id>=664&&id<=667)return supporterCast(id-664)
 const key=Object.keys(locals).find(k=>locals[k][0]===id)
 if(!key)throw Error('Missing resident '+id)
 return localCasting(0,key)
}
