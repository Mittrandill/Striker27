// Side-by-side appointments. Residents arrive on foot from their own
// jobs, can be delayed by traffic and give up the meeting at the end
// of the allotted time. Locations are on the public side of each shop.
const places={
 quay:['Rıhtım',[-3.1,20.46],[-1.73,20.61]],
 shore:['Aster sahili',[10.13,21.45],[11.51,21.61]],
 clock:['Atlas Meydanı',[-3.24,-21.65],[-4.58,-21.78]],
 park:['Bloom Parkı',[26.23,-22.69],[27.69,-22.54]],
 gate:['Stadyum önü',[29.35,2.16],[30.6,2.33]],
 cafe:['Café Mira',[-1.45,-2.79],[-.12,-2.72]],
 books:['Orbit Books',[16.84,-7.74],[18.19,-7.85]],
 gym:['Pulse',[-12.83,-35.48],[-13.1,-36.79]],
 bakery:['Alba Bakery',[-17.06,-1.83],[-18.39,-1.88]]
}
// Meetings follow the friendships in the address book. Some people catch
// up on a different day of the following week.
const week=[
 [[320,321,'quay','Eski maç fotoğrafları',914],[209,214,'clock','Yeni oyunun kostümleri',885],[664,667,'gate','Tribün provası',1012],[233,213,'books','Piyano tamiri',958]],
 [[322,320,'gate','Birlikte maç analizi',1071],[221,219,'clock','Yeni sokak numaraları',872],[237,211,'shore','Radyo röportajı',943],[212,325,'gym','Koşu sonrası esneme',993]],
 [[323,239,'shore','Dalış planı',892],[665,666,'gate','Eski formaların fotoğrafları',1024],[209,235,'books','Resim çalışması',958],[234,232,'quay','Kıyı haritası',919]],
 [[321,216,'cafe','Aile buluşması',889],[325,215,'park','Genç takımın ısınması',1005],[236,232,'shore','Tekne boyası',915],[667,211,'gate','Davul provası',967]],
 [[320,325,'gym','Bireysel çalışma',1040],[237,667,'cafe','Radyo söyleşisi',979],[212,223,'clock','Koşu güzergâhı',908],[233,216,'books','Konser programı',879]],
 [[324,321,'shore','Fotoğraf seçimi',987],[323,322,'gate','Kadro toplantısı',1056],[235,218,'books','Yeni kitabın cildi',946],[208,221,'bakery','Teslimat molası',899]],
 [[320,322,'quay','Sahilde çay',1012],[321,235,'park','Birlikte çizim',959],[324,325,'cafe','Kahve molası',1082],[211,237,'shore','Haftanın ses kaydı',886]]
]
const rooms=['cafe','books','gym','bakery']
const book=week.map(rows=>{
 const entries=new Map()
 const available=rooms.filter(spot=>!rows.some(r=>r[2]===spot))
 for(const [a,b,spot,reason,start] of rows){
  const indoor=rooms.includes(spot)?spot:available.shift()
  const data={a,b,spot,indoor,reason,start}
  entries.set(a,data);entries.set(b,data)
 }
 return entries
})
export function appointment(id,day,wet,after,close){
 const r=book[(day+2*Math.floor(day/7))%7].get(id)
 if(!r)return
 const {a,b,spot,reason,start}=r
 const index=id===a?1:2,other=index===1?b:a
 // Each sets off once their own lunch break is over. A harbour or
 // station shift may need time to cross several districts on foot.
 const at=Math.max(start,after+12)+(day*7+a+b)%13+id%6
 const returnBy=start+(a===223||b===223?174:99)+(a+b+day)%17
 const end=Math.min(close-4,returnBy+id%7)
 if(end<=at)return
 const room=wet?r.indoor:spot
 const xy=places[room]
 const [x,z]=xy[index]
 return {x,z,at,end,other,lead:a,room,reason,label:xy[0]+' · '+reason,activity:room==='gym'?'stretch':room==='books'?'paper':room==='cafe'?'drink':'watch'}
}
