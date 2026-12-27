// IDs and slider keys are stored in careers. Labels may change independently.
export const haircuts={
 sweep:'Yana taralı',quiff:'Geri taralı',part:'Yan ayrım',side:'Klasik',crop:'Kısa kesim',
 buzz:'Üç numara',taper:'Katlı',spikes:'Dik',messy:'Dağınık',fringe:'Perçem',
 waves:'Dalgalı',curls:'Kıvırcık',coils:'Sık bukle',fade:'Geçişli',woven:'Örgü',
 dreads:'Rasta',rope:'Burgu',knot:'Topuz',bow:'Ense topuzu',pony:'At kuyruğu',none:'Kazınmış',
 crew:'Asker tıraşı',caesar:'Sezar',undercut:'Altı kısa',hawk:'Mohikan',curtain:'Ortadan ayrık',slick:'Islak tarama',
 mullet:'Mullet',afro:'Afro',twists:'İkili burgular',flow:'Uzun katlı',
 highbun:'Yarım topuz',bob:'Kısa bob',loose:'Omuz boyu',plait:'Tek örgü',bangs:'Kâkül'
}
export const beards={
 clean:'Sinekkaydı',shadow:'Kirli sakal',scruff:'Kısa sakal',brush:'Bıyık',
 goatee:'Keçi sakalı',bushy:'Tam sakal',long:'Uzun sakal',
 stubble:'Üç günlük',chinstrap:'Çene hattı',royale:'Royale',balbo:'Balbo',circle:'Halka sakal',
 chevron:'Gür bıyık',pencil:'İnce bıyık',handle:'Burma bıyık',ducktail:'Sivri sakal'
}
export const pigments=[
 ['Gece siyahı','221c20'],['Siyah','2c2121'],['Koyu kahve','402925'],['Kahve','55322a'],
 ['Kestane','6f3b27'],['Kızıl','853f2d'],['Bakır','aa5734'],['Bal','a77547'],
 ['Kumral','866349'],['Sarı','c29a6a'],['Platin','e1d6bd'],['Küllü','766860'],
 ['Gümüş','aba9a4'],['Bordo','702e41'],['Gece mavisi','243450'],['Çam','24504e']
]
export const eyes=[
 ['Koyu kahve','351e18','brown'],['Kahve','533222','brown'],['Bal','855239','brownlight'],
 ['Kehribar','a16c39','brownlight'],['Ela','797345','green'],['Yeşil','4d794f','green'],
 ['Deniz yeşili','458484','bluegreen'],['Mavi','557e99','bluegreen'],['Lacivert','37495f','deepblue'],
 ['Gri','7d8589','grey']
]
// swatch, diffuse map, linear tint, exposure, fallback kit skin
export const complexions=[
 ['Porselen','f2c7ad','caucasian',0xfffafa,1.16,0],
 ['Açık','e4b092','caucasian',0xfbf8f4,.982,0],
 ['Şeftali','dca38a','caucasian',0xf5e6e6,1.02,0],
 ['Açık buğday','d3a080','asian',0xfff5ed,1.08,1],
 ['Buğday','cc926e','caucasian',0xe9d9cd,.949,1],
 ['Altın','bf855c','asian',0xe8ceb8,1.02,1],
 ['Bronz','b47655','caucasian',0xc9ac98,1.04,2],
 ['Zeytin','a26e51','asian',0xc6b5a6,.87,2],
 ['Karamel','965e42','caucasian',0xb99883,.78,2],
 ['Açık kakao','85543d','african',0xfff2e8,2.78,3],
 ['Kakao','73462f','african',0xfff4ed,1.94,3],
 ['Kestane','623c2a','african',0xfff4ed,1.46,3],
 ['Koyu','4d3123','african',0xfff4ed,1.063,3],
 ['Abanoz','412d28','african',0xf6faff,.76,3]
]
export const shapes=[
 'Dengeli','Keskin','Oval','Kare','Üçgen','İnce','Yuvarlak','Köşeli',
 'Uzun','Elmas','Kalp','Düz','Geniş','Belirgin','Yumuşak','Atletik'
]

// The studio and the offline renderer share the exact same tile order.
// A filter changes visibility only. Saved keys and tile indices stay put.
export const cutGroups={
 short:['crop','buzz','spikes','coils','fade','none','crew','caesar','hawk','slick'],
 medium:['sweep','quiff','part','side','taper','messy','fringe','waves','curls','undercut','curtain','afro','twists'],
 long:['dreads','mullet','flow','bob','loose','bangs'],
 tied:['woven','rope','knot','bow','pony','highbun','plait']
}
const cut=shapes.length,beard=cut+Object.keys(haircuts).length
const brows=beard+Object.keys(beards).length
export const studioTiles={face:0,cut,beard,brows,count:brows+12,columns:8,rows:Math.ceil((brows+12)/8)}

// Minimum and maximum default to −100 and +100. These neutral values keep
// every saved copy compact and make it easy to add another slider later.
export const sliders={
 faceWidth:['Yüz genişliği'],faceHeight:['Yüz uzunluğu'],fullness:['Dolgunluk'],temples:['Şakaklar'],
 cheeks:['Yanak hacmi'],cheekbones:['Elmacık kemikleri'],cheekHeight:['Yanak yüksekliği'],
 jaw:['Çene hattı'],chinWidth:['Çene genişliği'],chinLength:['Çene uzunluğu'],chinDepth:['Çene çıkıklığı'],cleft:['Çene çukuru'],
 freckles:['Çil yoğunluğu',0],warmth:['Ten sıcaklığı'],
 volume:['Saç hacmi'],beardLength:['Sakal boyu'],
 eyeSize:['Göz boyutu'],eyeHeight:['Göz açıklığı'],eyeSpace:['Göz aralığı'],eyeTilt:['Dış köşe eğimi'],
 browHeight:['Kaş yüksekliği'],browAngle:['Kaş eğimi'],browSize:['Kaş kalınlığı'],
 noseLength:['Burun uzunluğu'],noseWidth:['Burun genişliği'],noseDepth:['Burun çıkıklığı'],
 bridge:['Kemer'],tip:['Uç açısı'],tipWidth:['Uç genişliği'],nostrils:['Burun kanatları'],
 mouthWidth:['Ağız genişliği'],mouthHeight:['Ağız yüksekliği'],upperLip:['Üst dudak'],lowerLip:['Alt dudak'],
 cupid:['Dudak yayı'],corners:['Ağız köşeleri'],lipTone:['Dudak rengi'],
 earSize:['Kulak boyutu'],earHeight:['Kulak yüksekliği'],earAngle:['Dışa açıklık'],earTilt:['Kulak eğimi'],earLobe:['Kulak memesi']
}
export const adjustments={
 face:['faceWidth','faceHeight','fullness','temples','cheeks','cheekbones','cheekHeight'],
 jaw:['jaw','chinWidth','chinLength','chinDepth','cleft'],
 skin:['freckles','warmth'],hair:['volume'],beard:['beardLength'],
 eyes:['eyeSize','eyeHeight','eyeSpace','eyeTilt'],brows:['browHeight','browAngle','browSize'],
 nose:['noseLength','noseWidth','noseDepth','bridge','tip','tipWidth','nostrils'],
 mouth:['mouthWidth','mouthHeight','upperLip','lowerLip','cupid','corners','lipTone'],
 ears:['earSize','earHeight','earAngle','earTilt','earLobe']
}

const range=(n,lo,hi,fallback)=>Number.isFinite(n)?Math.max(lo,Math.min(hi,Math.round(n)))||0:fallback
const select=(n,items,fallback=0)=>Number.isInteger(n)&&items[n]?n:fallback
const valid=(name,items,fallback)=>typeof name==='string'&&Object.hasOwn(items,name)?name:fallback
export function playerStyle(s){
 const full={
  v:1,face:select(s?.face,shapes),skin:select(s?.skin,complexions,4),
  cut:valid(s?.cut,haircuts,'quiff'),color:select(s?.color,pigments,2),flip:s?.flip===true,
  beard:valid(s?.beard,beards,'shadow'),beardColor:select(s?.beardColor,pigments,2),linked:s?.linked!==false,
  iris:select(s?.iris,eyes,4),brows:range(s?.brows,1,12,1)
 }
 for(const [key,[,min=-100]] of Object.entries(sliders))full[key]=range(s?.[key],min,100,0)
 return full
}

// Model selection used to be tied to a gameplay seed. Keep that seed
// unchanged, even when changing every feature of a veteran player's face.
export function previousStyle(c){
 if(c?.appearance)return playerStyle(c.appearance)
 const skin=range(c?.skin,0,3,1),hair=range(c?.hair,0,4,0)
 return playerStyle({
  face:[12,11,hair===0||hair===3?13:14,15][skin],skin:[1,4,6,12][skin],
  cut:['sweep','quiff','crop','fringe','curls'][hair],color:[1,4,3,7,0][hair],
  iris:[1,2,8,2][skin],brows:[3,3,12,6][skin],flip:skin!==2
 })
}
export function shuffleStyle(random=Math.random){
 const pick=items=>items[Math.floor(random()*items.length)]
 const style=playerStyle({
  face:pick(shapes.map((_,i)=>i)),skin:Math.floor(random()*complexions.length),
  cut:pick(Object.keys(haircuts)),color:Math.floor(random()*12),flip:random()<.5,
  beard:pick([...Object.keys(beards),'clean','shadow','scruff']),iris:Math.floor(random()*eyes.length),
  brows:1+Math.floor(random()*12),freckles:random()<.27?random()*85:0
 })
 for(const key in sliders)if(key!=='freckles')style[key]=Math.round((random()-random())*72)||0
 return style
}
