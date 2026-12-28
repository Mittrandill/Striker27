// Tabs normally autosave while walking or hiding. An old page must never
// replace a signed deal, a verdict or a closed career with its earlier copy.
// Compare the stored bytes first so ordinary saves do not parse the album.
function chapter(raw){
 let e
 try{e=JSON.parse(raw)?.envelope}catch{}
 if(!e)return ''
 const list=e.history,last=list?.at(-1)
 return [e.seed,list?.length,last?.season,last?.round,last?.outcome,e.ending,
  e.work?.day,e.work?.jobs].join('/')
}
export function decisionSave(storage,key,conflict){
 let locked=false,known
 try{known=storage().getItem(key)}catch{}
 function changed(){
  if(locked)return true
  const saved=storage().getItem(key)
  if(saved===known)return false
  if(chapter(saved)!==chapter(known)){
   locked=true
   conflict()
   return true
  }
  known=saved
  return false
 }
 return {
  changed,
  store(raw){
   if(changed())return false
   storage().setItem(key,raw)
   known=raw
   return true
  }
 }
}
