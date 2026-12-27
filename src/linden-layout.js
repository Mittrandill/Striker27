export const pavilion={x:98.547,z:-116.173,radius:3.668,posts:2.949,eaves:3.214,top:4.996}
const flat=pavilion.radius*Math.cos(Math.PI/8)
export function roofAt(dx,dz){
 const reach=Math.max(Math.abs(dx),Math.abs(dz),(Math.abs(dx)+Math.abs(dz))*Math.SQRT1_2)
 return reach>flat?0:pavilion.top-(pavilion.top-pavilion.eaves)*reach/flat
}
