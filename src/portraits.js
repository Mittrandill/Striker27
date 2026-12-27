import {people} from './cast-list.js'

// One grid for the directory, messages and invitations, in stable ID order.
const columns=Math.ceil(Math.sqrt(people.length)),rows=Math.ceil(people.length/columns)
export const portraitGrid={columns,rows,side:144}
const cells=new Map(people.map(({id},i)=>[id,i]))
function image(id,kind){
 const i=cells.get(id)
 if(i==null)return ''
 const x=(i%columns)*100/Math.max(1,columns-1),y=Math.floor(i/columns)*100/Math.max(1,rows-1)
 return '<i class="'+kind+'" aria-hidden="true" style="background-size:'+columns*100+'% '+rows*100+
  '%;background-position:'+x+'% '+y+'%"></i>'
}
export const headshot=id=>image(id,'castFace')
export const face=i=>image(320+i,'face')
