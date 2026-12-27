import {BufferAttribute,BufferGeometry} from 'three'
import {shortCut} from './short-cuts.js'
import {distantHair} from './hair-distance.js'

// The street uses the very same fitting code as the player's mirror.
// An initial job returns only the silhouette. A second job runs when
// approaching a person and supplies the combs needed for close-ups.
self.onmessage=({data:{id,close,position,index,profile,shape}})=>{
 const face=new BufferGeometry()
 face.setAttribute('position',new BufferAttribute(position,3))
 face.setIndex(new BufferAttribute(index,1))
 const {g,cap}=shortCut(profile,shape).fit(face)
 const model=close?g:distantHair(g)
 if(!model){self.postMessage({id});return}
 const buffers=new Set([model.index.array.buffer])
 const attributes={}
 for(const [k,a] of Object.entries(model.attributes)){
  buffers.add(a.array.buffer)
  attributes[k]=[a.array,a.itemSize,a.normalized]
 }
 let roots
 if(close){
  const {pos,map,guides,line,cut,side}=cap
  roots={pos,map,guides,line,cut,side}
  buffers.add(pos.buffer)
  buffers.add(map.buffer)
  for(const g of guides)buffers.add(g.frame.buffer)
 }
 self.postMessage({id,attributes,indices:model.index.array,info:model.userData,roots},[...buffers])
}
