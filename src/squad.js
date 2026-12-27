import {clubs,clamp} from './data.js'
import {roleSlot} from './formations.js'

// The shirt slot is the player's identity, not their current assignment
// on the tactics board. Names, traits and faces survive role changes.
const squads=[
 'Leon Hartmann|Nelson Mota|Isaac Okoro|Max Lind|Julian Fox|Iker Mora|Andrej Pavic|Ren Ito|Pablo Ortega|Jadon Wells|Enzo Vidal',
 'Lucas Brandt|Ivo Costa|Fabio Bassi|Milan Horvat|Joel Romero|Rayan Diallo|Thiago Gomes|Haru Kato|Soren Dahl|Nabil Idris|Pietro Guerra',
 'Dario Leoni|Emil Novak|Alonso Rocha|Marcel Duval|Youssef Haddad|Ravi Shah|James Knight|Silas Vela|Sergio Ruiz|Bela Varga|Aron Becker',
 'Oliver Berg|Gabriel Nunes|Idris Mensah|Matias Solano|Dani Lopes|Arturo Diaz|Roman Keller|Eric Sorensen|Akira Mori|Elio Marino|Alejandro Reyes',
 'David Laurent|Kofi Boateng|Jamal Bello|Lars Vogel|Adam Cole|Erik Holm|Rocco Ferraro|Stefan Marin|Yanis Dembele|Tiago Cardoso|Ryan Hayes',
 'Magnus Larsen|Luis Mendez|Minho Kim|Adil Rahman|Tobias Winter|Florian Haas|Abel Moreira|Dennis Mensah|Hadi Haddadi|Valentin Klein|Jun Aoki',
 'Jonas Richter|Rene Olivier|Cristian Mora|Edson Pires|Sven Jansen|Daniel Becker|Antonio Rios|Kian Walker|Mario Alba|Salif Kamara|Ben Walsh',
 'Gustavo Navarro|Fabian Weiss|Keita Sato|Ruben Paz|Morgan Ellis|Miguel Costa|Rui Fonseca|Dylan West|Ken Okada|Mustafa Diarra|Matteo Conti'
].map(row=>row.split('|'))
const shirts=[1,2,4,5,3,6,8,18,11,7,9]
export const attributes={pace:'Hız',shot:'Şut',pass:'Pas',touch:'Teknik',stamina:'Dayanıklılık',
 defence:'Top kapma',strength:'Güç',vision:'Oyun görüşü',jump:'Sıçrama',reflex:'Refleks',handling:'Top tutma'}
const fields=Object.keys(attributes)
// Preference, centimetres and offsets from the league rating. A useful
// specialist can have one excellent attribute at this level.
const styles={
 keeper:['Çizgi kalecisi',189,-10,-31,-7,-11,-2,-18,3,0,4,8,7],
 sweeper:['Libero kaleci',185,0,-27,4,-3,0,-8,1,5,2,4,2],
 stopper:['Kesici',187,-6,-21,-6,-10,0,8,10,-3,7],
 builder:['Pasör stoper',184,-4,-17,6,-1,0,4,5,5,3],
 back:['Bindiren bek',177,7,-15,2,-1,9,2,-1,0,-3],
 anchor:['Çapa',182,-3,-11,3,-1,6,8,7,5,1],
 engine:['İki yönlü',179,2,-3,3,2,10,1,1,3,-2],
 creator:['Oyun kurucu',176,0,0,10,7,-3,-10,-5,11,-7],
 wide:['Çizgi oyuncusu',175,11,-2,3,6,3,-13,-5,1,-5],
 dribbler:['Çalımcı',174,7,1,1,12,-2,-16,-6,2,-7],
 inside:['İçe kat eden',178,7,6,0,5,-1,-15,-2,3,-1],
 target:['Hedef santrfor',188,-4,7,-4,-2,1,-16,10,-1,9],
 poacher:['Fırsatçı',181,5,10,-6,3,-2,-18,1,3,3]
}
const options=[['keeper','sweeper'],['back','back','engine'],['builder','stopper'],['stopper','builder'],
 ['back','engine','back'],['anchor','builder','anchor'],['engine','creator','engine'],['creator','creator','inside'],
 ['wide','dribbler','inside'],['dribbler','inside','wide'],['poacher','target']]
export function variation(seed,salt){
 let n=Math.imul(seed+1,2654435761)^Math.imul(salt+103,1597334677)
 n=Math.imul(n^(n>>>16),2246822507)
 n=Math.imul(n^(n>>>13),3266489909)
 return ((n^(n>>>16))>>>0)/4294967296
}
const grade=n=>clamp(Math.round(n),1,99)
const league=n=>clamp(Math.round(n),55,65)
export function footballer(club,j,career){
 const you=!!career&&j===roleSlot(career.role)
 const id=you?88+(career.skin??1)*7+(career.hair??0):club*11+j
 const roll=k=>variation(id,k)
 const style=you?['poacher','dribbler','creator'][career.role]:options[j][(club+(j===3?2:j))%options[j].length]
 const [specialty,cm,...offsets]=styles[style]
 const name=you?career.name:squads[club][j]
 const number=you?career.num:career&&shirts[j]===career.num?22:shirts[j]
 // Each team has an asymmetric mix around its strength. Scale trained
 // profiles only for this division. Never write the scaled values to a save.
 const natural=you?career.stats.reduce((a,b)=>a+b,0)/5:clubs[club][4]+(j*7+club*3+2)%11-5
 const overall=league(natural),stats={}
 for(const [i,key] of fields.entries()){
  const talent=overall+(offsets[i]??-43)+Math.round(roll(i)*8-4)
  stats[key]=you&&i<5?grade(career.stats[i]+overall-natural):grade(talent)
 }
 if(you)stats.vision=grade(.57*stats.pass+.43*stats.touch+(j===7?5:0))
 const foot=you?(j===8?1:-1):roll(15)<(j===8||j===1?.68:.21)?1:-1
 const height=cm+Math.round(roll(18)*10-5)
 const skin=you?career.skin??1:Math.floor(roll(20)*4)
 const hair=you?career.hair??0:Math.floor(roll(21)*5)
 const mass=Math.round((height-100)*(.945+.0026*(stats.strength-60)+.085*(roll(22)-.5)))
 return {id,name,number,overall,stats,style,specialty,foot,height,mass,skin,hair}
}
export function lineupFor(c,opponent){
 return Array.from({length:22},(_,i)=>footballer(i<11?c.club:opponent,i%11,i<11?c:null))
}
