// A small set of original ink drawings. Keeping the shapes as paths lets the
// printed pages stay legible on a tiny screen and a high-DPI monitor alike.
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
export function postcard(weather){
 const night=weather.daylight<.28,dusk=weather.dusk>.36
 const paper=night?'#b6d0c3':'#ffebbd',ink=night?'#103442':'#164c52',red=night?'#c27852':'#d26a42'
 const water=night?'#2b6673':'#4d9c98',hill=night?'#316373':'#6eaca3'
 const gray=weather.rain||weather.snow
 const sky=night?'#254753':gray?weather.snow?'#c6d4d6':'#759797':dusk?'#f3b47b':'#afd0bb'
 const showers=gray?'<path fill="none" stroke="#fff" stroke-width="'+(weather.snow?3.7:1.3)+'" opacity=".58" stroke-linecap="round" d="'+
  repeat(134,i=>'M'+(i*71%431)+' '+(i*i*13%257)+(weather.snow?'v.5':'l-4 9'))+'"/>':''
 const houses=repeat(24,i=>{
  const x=i*19-8,y=145-(i*7)%14-(i%3)*4
  return '<path fill="'+(i%3===2?red:paper)+'" d="M'+x+' '+y+'h17V156H'+x+'Z"/><path fill="'+ink+'" d="M'+(x-2)+' '+y+'l11 -7 11 7Zm6 3h3v6h-3zm7 0h3v6h-3z"/>'
 })
 const cables=repeat(19,i=>{
  const x=88+i*15,y=38+63*Math.sin(Math.PI*i/18)
  return '<path d="M'+x+' '+y.toFixed(1)+'V115"/>'
 })
 const waves=repeat(78,i=>{
  const x=i*67%431,y=161+i*47%108
  return '<path stroke="'+(i%5===1?ink:paper)+'" opacity="'+(i%3===2?.74:.47)+'" d="M'+x+' '+y+'h'+(11+(i*11)%27)+'"/>'
 })
 return '<svg aria-hidden="true" class="shorePrint" viewBox="0 0 430 256" preserveAspectRatio="xMidYMid slice">'+
 '<path fill="'+sky+'" d="M0 0h430v256H0z"/><circle fill="'+(gray?'#dee0cf':night?'#ffe5a6':'#ef8a47')+'" cx="284" cy="70" r="42"/>'+
 '<path fill="'+paper+'" opacity=".55" d="M0 23h42l12 7h60L73 34H0zm207 29h124l-60 4h-41zm123-26 17-5h45l22 9h-95z"/>'+
 '<path fill="'+hill+'" d="M0 78Q31 57 68 95T165 99Q193 90 220 108T329 94T430 60V171H0z"/>'+
 '<path fill="'+ink+'" opacity=".77" d="M0 83 17 89 20 63 23 90 29 98 33 74 35 101Q55 86 80 104T149 126L156 91 160 128Q247 103 294 116L309 108 316 81 319 105Q360 78 392 97L399 54 402 93 412 100 416 77 419 98 430 97V167H0Z"/>'+
 '<g fill="none" stroke="'+ink+'"><g stroke-width="1.2">'+cables+'</g><path d="M0 105Q57 83 88 37Q223 166 358 37Q385 70 430 94" stroke-width="3"/>'+
 '<path d="M0 114H430M88 33V157M358 33V157" stroke-width="6"/></g>'+houses+
 '<path fill="'+water+'" d="M0 155h430v101H0z"/><path fill="'+ink+'" d="M0 154h430v5H0zM0 161l92 13-92 5zM430 161l-92 6 92 4z"/>'+
 '<g stroke-width="1.8">'+waves+'</g><g transform="translate(118 147)">'+
 '<path fill="'+ink+'" d="M16 51h183l-5 13-21 8H38L21 64zM83 21v-26h20v26zm53 1V-6h19v28zm45 9V-3h2v35z"/>'+
 '<path fill="'+red+'" d="M83 2h20v10H83zm53 0h19v10h-19zm46-5h18l-5 6 5 6h-18zm-161 64h173l-6 6H27z"/>'+
 '<path fill="'+paper+'" d="M20 34h174v19H20zm22-15h135v16H42zM35 4h34v16H35z"/>'+
 '<path fill="'+ink+'" d="M27 1h49v5H27zm10 17h144v4H37zM16 34h184v4H16z"/>'+
 '<path stroke="'+ink+'" stroke-width="7" stroke-dasharray="7 4" d="M42 11h25M48 28h123M26 45h162"/>'+
 '<path fill="'+paper+'" d="M-18 73h249l-35 5H13zm-18 10H71l-17 4h-95z"/></g>'+
 '<g fill="none" stroke="'+(night?paper:ink)+'" stroke-width="3.5" stroke-linecap="round"><path d="M127 39q10-4 18 5 6-13 18-12m10 25q8-2 13 5 5-10 14-9M37 49q7-2 11 3 5-9 12-7"/></g>'+showers+
 '<path fill="'+ink+'" d="M0 211 17 220V187h9v33l49 17v-41h8v44l41 16H0zm430-9-36 13v-33h-10v40l-46 19v-32h-8v37l-31 10H430z"/></svg>'
}
export function fishPrint(i){
 const tone=['#69918a','#dcab61','#527b8c','#788986'][i]
 const y=[13,25,15,19][i],h=2*y
 return '<svg class="sketch" viewBox="0 0 164 78" aria-hidden="true" fill="none" stroke="#224b4c" stroke-width="1.7" stroke-linejoin="round">'+
 '<path fill="'+tone+'" d="M123 41 155 20 146 41 156 60ZM42 26l20-20 38 18-8 6M75 55l21 13-6-14"/>'+
 '<path fill="#f2dfb4" d="M8 42Q42 '+(40-h)+' 124 38v6Q43 '+(41+h)+' 8 42Z"/>'+
 '<path fill="'+tone+'" d="M8 42Q42 '+(40-h)+' 124 38v4Q74 32 8 42Z"/>'+
 '<path d="M31 '+(44-y)+'q15 '+y+' 0 '+(2*y-6)+'M41 44l21 9-6-9M13 44l11 1"/>'+
 '<circle cx="24" cy="38" r="3.4" fill="#20434b"/>'+
 repeat(9,k=>'<path d="M'+(42+7*k)+' '+(40-k*.1)+'l4 4" opacity=".53"/>')+'</svg>'
}

const foodIcons={
 veg:'<path fill="#cc5c37" d="M12 34Q7 21 17 18Q22 14 30 17Q39 11 45 21Q51 34 39 42Q19 50 12 34Z"/><path fill="#507158" d="M24 16 22 9 29 15 39 13 32 19 34 25 25 21 17 22Z"/><path d="M37 41Q50 43 49 26Q52 21 55 24Q61 45 38 48Z" fill="#669673"/>',
 eggs:'<path fill="#db9958" d="M9 37C8 27 23 7 30 13S43 41 29 46Q10 50 9 37Z"/><path fill="#f9e3b9" d="M29 37C30 20 35 10 43 12S61 32 54 42Q38 55 29 37Z"/>',
 lemon:'<path fill="#f2ba40" d="M9 40Q5 19 35 14L48 9 52 15Q60 37 28 46L17 50 14 45Z"/><path fill="#699268" d="M36 17Q15 18 9 8Q28 1 36 17Z"/><path stroke="#fff3c6" stroke-width="4" d="M16 34q3-10 13-12"/>',
 herb:'<path fill="#77975f" d="M32 50Q26 19 53 10Q61 41 32 41Q30 16 7 13Q6 39 30 39M27 24Q16 13 29 5Q44 12 27 24Z"/><path d="M31 38 18 24M35 35 47 21"/>',
 tin:'<path fill="#88afa3" d="M10 18h43v24Q33 53 10 42Z"/><path fill="#efc377" d="M9 17Q31 4 54 17V23Q31 31 9 23Z"/><path d="M10 33Q33 43 52 33M23 11V5h17v6"/>',
 pot:'<path d="M10 28h42l-7 19H18L10 28Z" fill="#c97142"/><path d="M8 27Q31 7 54 27ZM10 30H4m48 0h7M27 16v-5h9v5" fill="#dcb762"/>',
 cat:'<path d="M9 30 8 5 23 15Q32 11 41 15L56 5 55 32C55 56 9 56 9 30Z" fill="#db8b47"/><path d="M20 34Q29 27 32 29Q35 27 44 34L46 41Q33 54 18 41Z" fill="#ffe5b5" stroke="none"/><path d="m17 27 5-3 4 3m12 0 4-3 5 3M27 15l2 5m8-5-2 5m-3-6v4m-3 14h6l-3 3Zm-3 5q5 4 6-2 3 6 7 2m-19-2-16-1m17 5-15 4m38-8 17-1m-17 5 14 4"/>',
 kibble:'<path fill="#dd9b4c" d="M13 6h38l-3 7 4 36H12l4-36Z"/><path fill="#317571" d="M11 20h42v20H11Z"/><path d="M26 34q5-14 12 0Z" fill="#fff1ca"/><circle cx="24" cy="27" r="2" fill="#fff1ca"/><circle cx="40" cy="27" r="2" fill="#fff1ca"/><circle cx="32" cy="24" r="2" fill="#fff1ca"/>'
}
export const imprint=k=>k==='fish'?fishPrint(0):'<svg class="doodle" viewBox="0 0 64 56" fill="none" aria-hidden="true" stroke="#284c44" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+foodIcons[k]+'</svg>'
