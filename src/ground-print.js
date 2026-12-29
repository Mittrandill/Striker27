// Souvenir print on the loading card. Keep the stadium and coach in their
// own colours when the team travels to an away fixture.
export function groundPrint(host,team,name,night){
 const dark='#112b3d',slate='#385368',paper='#fff0c7',gold='#ffbe6d'
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const pillars=repeat(20,i=>{
  const x=60+i*27
  return '<path fill="'+(i%2?host[2]:slate)+'" d="M'+x+' 148h24l-5 105h-23Z"/>'+
   '<path d="M'+x+' 149l16 73M'+(x+22)+' 149l-24 73" stroke="'+paper+'" stroke-width="2.5" opacity=".59"/>'
 })
 const trees=repeat(8,i=>{
  const x=i%2?652-(i>>1)*24:-12+(i>>1)*24,y=276-(i*17%27)
  return '<g transform="translate('+x+' '+y+')"><path d="M0 -18V33" stroke="'+dark+'" stroke-width="5"/>'+
    '<ellipse rx="17" ry="'+(26+i%3*11)+'" fill="'+(i%3?'#185051':'#327269')+'"/><path d="M0 7Q-16 -16 2 -29" fill="#93b786" opacity=".58"/></g>'
 })
 return '<svg viewBox="0 0 660 392" class="shorePrint" role="img" aria-label="'+name+'">'+
  '<path fill="'+(night?'#173450':'#72b9c2')+'" d="M0 0h660v392H0z"/>'+
  '<circle cx="482" cy="95" r="72" fill="'+(night?paper:gold)+'"/>'+
  '<path fill="'+(night?'#655b77':'#eec297')+'" d="M0 63l85 27 112-29 114 40 93-10 111 25 138-32 32 8v112H0z"/>'+
  '<path fill="#517687" d="M0 86l135 36 97-42 139 46 155-29 100 24 34-16v111H0z"/>'+
  '<path fill="'+dark+'" d="M0 139l110-30 335-5 215 38v149H0z"/>'+
  '<path fill="'+paper+'" d="M0 298l42-138h574l44 132v100H0z"/>'+
  '<path fill="'+slate+'" d="M0 184h660v66H0z"/>'+
  '<path fill="'+dark+'" d="M31 137l30 141h537l29-141Z"/>'+pillars+
  '<path fill="'+host[2]+'" d="M27 143Q330 87 633 143v18H27Z"/>'+
  '<path d="M28 146Q330 98 632 146M46 159h568" fill="none" stroke="'+paper+'" stroke-width="5"/>'+
  '<path fill="'+dark+'" stroke="'+host[3]+'" stroke-width="4" d="M139 173h382v51H139z"/>'+
  '<text fill="'+paper+'" text-anchor="middle" x="330" y="209" letter-spacing="4" font-family="Arial" font-size="'+(name.length>15?23:30)+'" font-weight="900">'+name.toLocaleUpperCase('tr-TR')+'</text>'+
  '<path fill="#a4d8cc" d="M93 236h474v41H93z"/>'+
  repeat(16,i=>'<path fill="'+dark+'" d="M'+(92+i*31)+' 232h6v46h-6z"/>')+
  '<path fill="'+host[2]+'" d="M38 221h584l-12 19H50z"/><path stroke="'+host[3]+'" stroke-width="4" d="M48 235h566"/>'+
  '<path fill="#d0915b" d="M0 276h660v116H0z"/><path fill="'+slate+'" d="M0 312l660-17v97H0z"/>'+trees+
  '<path fill="'+paper+'" d="M0 344l660-31v4L0 352zM0 372l660-44v3L0 385z"/>'+
  '<g transform="translate(274 272) skewY(-2)">'+
  '<ellipse cx="140" cy="86" rx="165" ry="10" fill="'+dark+'"/>'+
  '<path fill="'+team[2]+'" stroke="'+dark+'" stroke-width="4" d="M6 0h233q10 0 14 13l8 28v35H0V6Z"/>'+
  '<path fill="'+dark+'" d="M5 8h240l9 31H5Z"/>'+
  repeat(8,i=>'<path fill="#86beba" d="M'+(9+i*28)+' 10h22v25h-22z"/>')+
  '<path fill="'+paper+'" d="M231 9h13l8 27h-21Z"/><path fill="'+team[3]+'" d="M3 41h255v5H3z"/>'+
  '<text x="128" y="65" font-family="Arial" font-weight="900" font-size="14" text-anchor="middle" fill="'+paper+'">'+team[0].toLocaleUpperCase('tr-TR')+'</text>'+
  [42,209].map(x=>'<circle cx="'+x+'" cy="72" r="16" fill="'+dark+'"/><circle cx="'+x+'" cy="72" r="7" fill="'+paper+'"/>').join('')+'</g></svg>'
}
