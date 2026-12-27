export const floorHeight=4.6
export const arcade={x:134,width:32,levels:3}
export const grocery={x:89,width:30,levels:1}
export const retailFront=-74,retailDepth=20
export function withinShop(b,x,z){
 return Math.abs(x-b.x)<b.width/2&&z<retailFront&&z>retailFront-retailDepth
}
