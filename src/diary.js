// Entries have no effect on attendance, rewards or story progression. Bound
// the history by both day and count; prints themselves live only in the album.
export const week=7
export function jot(c,mark,title,detail=''){
 const at=Math.floor(c.date)
 if(!Number.isFinite(at))return
 const day=Math.floor(at/1440)
 const pages=c.diary??={}
 for(const k of Object.keys(pages))if(day-k>=week)delete pages[k]
 const notes=pages[day]??=[]
 notes.unshift({at,mark,title,detail})
 if(notes.length>24)notes.length=24
}
export function notesFor(c,day){
 const notes=c.diary?.[day]||[]
 const shots=(c.postcards?.photos||[]).filter(p=>Math.floor(p.date/1440)===day).map(p=>
  ({at:p.date,mark:'shutter',title:p.name,detail:'Kıyı Kartpostalları',photo:p.id}))
 return [...notes,...shots].sort((a,b)=>b.at-a.at)
}
