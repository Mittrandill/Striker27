import {extension} from './lots.js'

// The doorway, route destination and respawn point must follow the same plot.
export const starterLot=extension.find(lot=>!lot.villa&&lot.b===1&&lot.style===0)
export const studio={x:3.12,z:3.48}
export const starterKit=[
 ['pantry',-2.56,-1.91,1,3],['cot',2.22,-2.1,0,4],
 ['chair',-.89,-2.73,0,2],['table',-.91,-1.48,1,2],
 ['carpet',0,-1.39,0,5],['light',1.18,-2.88,0,2]
]
