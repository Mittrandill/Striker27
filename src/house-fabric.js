import {T,mesh} from './engine.js'

// A texture repeat in metres. The white timber scan runs along V.
// Rotate its coordinates through 90 degrees for horizontal weatherboards.
const widths={brick:2.65,painted:1.6,lining:2.9,walnut:1.4,tiles:2,limewash:1,masonry:1.31,marble:2.79,clapboard:1.8}
function cover(geometry,material,vertical=false){
 const kind=material.userData.surface?.split(':')[0]
 const scale=widths[kind]||1
 const uv=geometry.attributes.uv
 for(let k=0;k<uv.count;k++){
  const a=uv.getX(k)/scale,b=uv.getY(k)/scale
  if(kind==='clapboard'&&!vertical)uv.setXY(k,-b,a)
  else uv.setXY(k,a,b)
 }
 return geometry
}

// Bake the dimensions into the UVs. All sizes can share one material.
export function clad(p,w,h,d,x,y,z,m,vertical=false){
 const g=new T.BoxGeometry(w,h,d)
 const {uv,normal}=g.attributes
 for(let k=0;k<uv.count;k++){
  const a=normal.getX(k)?d:w,b=normal.getY(k)?d:h
  uv.setXY(k,uv.getX(k)*a,uv.getY(k)*b)
 }
 return mesh(p,cover(g,m,vertical),m,x,y,z)
}

// Three or four corners, counterclockwise from the eave. The UV distances
// along a sloping surface differ from its footprint on the ground.
export function face(p,corners,coords,m){
 if(coords.length!==corners.length*2)throw Error('Expected one UV pair per corner')
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(corners.flat(),3))
 g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
 g.setIndex(corners.length===4?[0,1,2,0,2,3]:[0,1,2])
 g.computeVertexNormals()
 return mesh(p,cover(g,m),m,0,0,0)
}

// Window and roof assemblies use local axes. Bake just those rigid frames
// into the house before batch() so every façade can share its draw calls.
// Keep instanced flowers, distance groups and the moving garden swing intact.
export function flattenShell(parent){
 for(const frame of parent.children.slice()){
  if(!frame.isGroup||frame.userData.near)continue
  flattenShell(frame)
  frame.updateMatrix()
  for(const part of frame.children.slice()){
   part.applyMatrix4(frame.matrix)
   parent.add(part)
  }
  parent.remove(frame)
 }
}
