import {clubs,roles} from './data.js'
import {studioTiles,cutGroups,adjustments,beards,complexions,eyes,haircuts,pigments,shapes,sliders} from './player-style.js'

export const pages={
 profile:['Profil','Oyuncu bilgileri'],face:['Yüz','Yüz ve ten'],hair:['Saç','Saç modeli'],
 beard:['Sakal','Sakal ve bıyık'],eyes:['Göz','Göz ve kaş'],nose:['Burun','Burun'],
 mouth:['Ağız','Ağız ve dudak'],ears:['Kulak','Kulak']
}
export const groups={
 face:{shape:'Yüz tipi',face:'Hatlar',jaw:'Çene',skin:'Ten'},
 eyes:{eyes:'Gözler',brows:'Kaşlar'}
}
const paths={
 profile:'M6.5 2.5 2 5v5.5l3.5 1V21h13v-9.5l3.5-1V5l-4.5-2.5h-2a3.5 3.5 0 0 1-7 0zM14 11h2',
 face:'M4.5 9c0-5 3-7.5 7.5-7.5S19.5 4 19.5 9v4c0 3.5-4.7 9-7.5 9s-7.5-5.5-7.5-9ZM8 10h1m6 0h1m-6 6c1 1 3 1 4 0',
 hair:'M6 18.5C1 15 1 7 5.5 5c-.5-2 3-3 5.5-2 5.5 1.5 9 0 9 0l-1 3c4.5 3 2 10-1 12.5l-.5-6.5c-2-2.5-6.5-.5-10-4-2 3-1 7-1.5 10.5ZM6 5c2 3 9 2.5 10 2',
 beard:'M4 5c0 5 1 8 3 9 2-2 3-2 5-2s3 0 5 2c2-1 3-4 3-9v8c0 5-4.5 9-8 9s-8-4-8-9zM9 16h6m-8-6c1.5 0 3-2 5-2.5 2 .5 3.5 2.5 5 2.5',
 eyes:'M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 nose:'M11.5 2c0 6-1.8 9.6-4 13-1.2 1.9.1 3.1 2.4 3.1h.9c1.9 0 2.1 2.5 4.6 2.5 3.4 0 5.8-4.1 2.7-6.7M13 18c1-1.2 2.4-1.3 3.4-.7',
 mouth:'M1.5 12c4.6-.9 6.3-7.2 10.5-3.9 4.2-3.3 6 3 10.5 3.9-5 7.8-16 7.8-21 0ZM2 12c5 .8 8-.6 10 0 2-.6 5 .8 10 0',
 ears:'M5.5 12V9C5.5 4 8 2 12 2s7 2.3 7 6.4c0 5-4.6 6.5-5.2 10A4.1 4.1 0 0 1 6 18M9 9.5c0-5.9 7.1-5 6.5-.5-.1 1.2-1 2-2.4 3M9 10c3 0 2.7 5-.5 5',
 back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',prev:'M15 5l-7 7 7 7',after:'M9 5l7 7-7 7',
 undo:'M3 10h11a6 6 0 1 1 0 12h-4M9 4l-6 6 6 6',redo:'M21 10H10a6 6 0 1 0 0 12h4m1-18 6 6-6 6',
 reset:'M3 10a9 9 0 1 1 .5 6M3 4v6h6',
 random:'M3 6h3c4.5 0 7.5 12 12 12h3m-3-3 3 3-3 3M3 18h3c1.5 0 3-1.6 4.5-3.6m3-5C15 7.5 16.5 6 18 6h3m-3-3 3 3-3 3',
 full:'M9 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0M6 14l2-4h8l2 4m-9-3 .5 6-1 5m7-11-.5 6 1 5M10 16h4',
 kit:'M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0M3 21c0-8.5 18-8.5 18 0Z',
 head:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 11c0-6 8-6 8 0 0 3-2.5 6-4 6s-4-3-4-6Z',
 rotate:'M5 9c-2 1-3 2-3 3.5C2 18 22 18 22 12.5c0-1.5-1-2.5-3-3.5M8 13l4 3.6-4 3.5',
 mirror:'M12 3v18m-3-3H2L9 6zm6 0h7L15 6z',
 light:'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0ZM12 2v1m0 18v1M2 12h1m18 0h1M5 5l1 1m12 12 1 1M5 19l1-1M19 5l-1 1',
 check:'M5 12l5 5 9-10',add:'M4 12h16m-8-8v16',minus:'M4 12h16',
 ball:'M2.5 12a9.5 9.5 0 1 1 19 0 9.5 9.5 0 1 1-19 0M12 7.2l4.6 3.4-1.7 5.2H9l-1.6-5.2L12 7.2Zm0-4.7v4.7m9 2-4.5 1.4m-1.6 5.2 2.5 3.6m-11.1 0L9 15.8m-6-6.6 4.4 1.4'
}
export const glyph=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const button=(cmd,icon,label,visible=false,extra='')=>'<button type="button" data-cmd="'+cmd+'" title="'+label+'" aria-label="'+label+'" '+extra+'>'+glyph(icon)+(visible?'<span>'+label+'</span>':'')+'</button>'

function profileForm(locked){
 const role=roles.map(([name,code],i)=>
  '<button type="button" data-role="'+i+'"><i>'+code+'</i><span>'+name+'</span></button>').join('')
 const team=clubs.slice(0,3).map(([name,code,color],i)=>
  '<button type="button" lang="en" data-club="'+i+'" style="--team:'+color+'"><canvas width="120" height="120"></canvas><span>'+name+'</span></button>').join('')
 return '<div class="proFields"><label>Ad soyad<input id="name" maxlength="23" required autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Ad soyad"></label>'+
  '<label>Forma no.<input id="num" type="number" inputmode="numeric" min="1" max="99" value="10" required '+(locked?'disabled':'')+'></label></div>'+
  (locked?'<div class="proContract"><canvas width="120" height="120"></canvas><div><b lang="en"></b><small></small></div></div>':
   '<div class="proLegend">Mevki</div><div class="proPicks" role="group" aria-label="Mevki">'+role+'</div><p id="bio"></p>'+
   '<div class="proLegend">İlk kulübün</div><div class="proPicks teams" role="group" aria-label="Kulüp">'+team+'</div>')+
   '<button type="button" class="proExplore" data-tab="face">'+glyph('face')+'<span>Yüzünü düzenle</span>'+glyph('next')+'</button>'
}
export function form(edit){
 const tabs=Object.entries(pages).map(([id,[label]])=>'<button type="button" id="tab-'+id+'" role="tab" aria-controls="featurePanel" aria-selected="false" data-tab="'+id+'">'+glyph(id)+'<span>'+label+'</span></button>').join('')
 return '<form id="make" autocomplete="off" spellcheck="false">'+
  '<div class="proBar">'+button('cancel','back',edit?'Geri':'Ana menü',true)+
  '<div class="proBrand" lang="en">STRIKER <i>27</i></div><span class="proSlash"></span>'+
  '<h2>'+(edit?'Futbolcunu düzenle':'Futbolcunu oluştur')+'</h2>'+
  '<div class="proTools">'+button('undo','undo','Geri al')+button('redo','redo','Yinele')+button('reset','reset','Görünümü sıfırla')+
  button('random','random','Rastgele',true)+'</div></div>'+
  '<div class="mirror" data-light="studio"><div class="proField" aria-hidden="true"></div><div class="proNumber" aria-hidden="true"></div>'+
  '<canvas id="livePro" tabindex="0" aria-label="3B oyuncu. Sürükle veya yön tuşlarıyla döndür. Artı ve eksi ile yakınlaştır."></canvas>'+
  '<div class="loadPro" role="status"><i></i>Oyuncu hazırlanıyor…</div>'+
  '<div class="proLight">'+button('light','light','Stüdyo',true)+'</div>'+
  '<div class="proReveal" hidden>'+button('reveal','eyes','Saçı gizle',true,'aria-pressed="false"')+'</div>'+
  '<div class="proSpin">'+button('left','prev','Sola döndür')+button('right','after','Sağa döndür')+'</div>'+
  '<div class="proTag"><canvas width="144" height="144"></canvas><div><strong lang="en"></strong><small></small></div></div>'+
  '<div class="mirrorBar"><div class="proTip">'+glyph('rotate')+'<span>Sürükle ve döndür</span></div>'+
  '<div class="proViews">'+button('head','head','Yüz',true)+button('kit','kit','Portre',true)+button('full','full','Tam boy',true)+'</div>'+
  '<div class="proZoom">'+button('minus','minus','Uzaklaştır')+button('plus','add','Yakınlaştır')+'</div></div></div>'+
  '<div class="proTabs" role="tablist" aria-label="Oyuncu düzenleme">'+tabs+'</div>'+
  '<div class="proEditor">'+
  '<section id="featurePanel" role="tabpanel" aria-labelledby="tab-profile"><div class="proHeading"><h3></h3><span></span></div>'+
  '<div class="proProfile">'+profileForm(edit)+'</div><div class="proSection"></div></section>'+
  '<div class="proFooter"><button type="submit" disabled>'+(edit?'Değişiklikleri kaydet':'Kariyere başla')+glyph(edit?'check':'next')+'</button></div></div>'+
  '<span class="proAnnounce" aria-live="polite"></span></form>'
}

const labels={all:'Tümü',short:'Kısa',medium:'Orta',long:'Uzun',tied:'Toplu'}
function gallery(s,key,items,title,category='all'){
 const {columns,rows}=studioTiles
 const filter=key==='cut'?cutGroups[category]:null
 const menu=key==='cut'?'<div class="proGroups proCuts" role="group" aria-label="Saç grubu">'+
  Object.entries(labels).map(([k,label])=>'<button type="button" data-category="'+k+'" aria-pressed="'+(category===k)+'">'+label+'</button>').join('')+'</div>':''
 const size='background-size:'+columns*100+'% '+rows*100+'%'
 const offset=studioTiles[key]
 return '<div class="proLegend">'+title+'<b>'+items[s[key]]+'</b></div>'+menu+'<div class="proTiles '+key+'Tiles" role="group" aria-label="'+title+'">'+
  Object.entries(items).map(([id,name],i)=>{
   if(filter&&!filter.includes(id))return ''
   const n=offset+i
   const label=key==='face'?String(i+1).padStart(2,'0')+' · '+name:name
   return '<button type="button" data-pro="'+key+'" data-value="'+id+'" aria-pressed="'+(id===String(s[key]))+'" title="'+name+'" aria-label="'+label+'">'+
    '<i style="'+size+';background-position:'+(n%columns*100/(columns-1))+'% '+(Math.floor(n/columns)*100/(rows-1))+'%"></i><span>'+name+'</span></button>'
  }).join('')+'</div>'
}
function palette(key,items,value,label){
 return '<div class="proLegend">'+label+'<b>'+items[value][0]+'</b></div>'+
  '<div class="proSwatches '+key+'Swatches" role="group" aria-label="'+label+'">'+
  items.map(([name,color],i)=>'<button type="button" data-pro="'+key+'" data-value="'+i+'" title="'+name+'" aria-label="'+name+'" aria-pressed="'+(value===i)+'"><i style="--ink-sample:#'+color+'"></i></button>').join('')+'</div>'
}
function ranges(s,id){
 return '<div class="proRanges">'+adjustments[id].map(key=>{
  const [label,min=-100]=sliders[key]
  return '<div class="proSlider"><label for="tweak-'+key+'">'+label+'</label><output for="tweak-'+key+'">'+s[key]+'</output>'+
   button('zero:'+key,'reset',label+' ayarını sıfırla')+
   '<input type="range" min="'+min+'" max="100" step="1" id="tweak-'+key+'" data-tune="'+key+'" value="'+s[key]+'"></div>'
 }).join('')+'</div>'
}
const brows=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,'Kaş '+String(i+1).padStart(2,'0')]))
export function feature(s,tab,view,category='all'){
 let html=groups[tab]?'<div class="proGroups">'+Object.entries(groups[tab]).map(([key,t])=>
  '<button type="button" data-group="'+key+'" aria-pressed="'+(view===key)+'">'+t+'</button>').join('')+'</div>':''
 switch(view){
  case 'profile':return ''
  case 'shape':return html+gallery(s,'face',shapes,'Yüz tipi')
  case 'skin':return html+palette('skin',complexions,s.skin,'Ten tonu')+ranges(s,'skin')
  case 'hair':{
   const styled=s.cut!=='none'
   const flip=['sweep','side','part','quiff','spikes','messy','waves','fringe','curls','knot','taper','undercut','curtain','slick','flow','mullet','bob','loose','bangs','dreads'].includes(s.cut)
   return (styled?palette('color',pigments,s.color,'Saç rengi'):'')+
    (styled?'<div class="proCutOptions">'+ranges(s,'hair')+
    (flip?button('flip','mirror','Aynala',true,'aria-pressed="'+s.flip+'"'):'')+'</div>':'')+
    gallery(s,'cut',haircuts,'Saç kesimi',category)
  }
  case 'beard':return html+gallery(s,'beard',beards,'Sakal biçimi')+(s.beard==='clean'?'':(
   '<label class="proLink"><input type="checkbox" id="matchHair" '+(s.linked?'checked':'')+'>Saç rengiyle eşleştir</label>'+
   (!s.linked?palette('beardColor',pigments,s.beardColor,'Sakal rengi'):'')+
   (s.beard!=='shadow'?ranges(s,'beard'):'')))
  case 'eyes':return html+palette('iris',eyes,s.iris,'Göz rengi')+ranges(s,'eyes')
  case 'brows':return html+gallery(s,'brows',brows,'Kaş modeli')+ranges(s,'brows')
  default:return html+ranges(s,view)
 }
}
