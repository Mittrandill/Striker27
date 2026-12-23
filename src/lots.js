// Metres. Parcel bounds are the source of truth, including the front garden.
// A street-facing frame (+Z outwards) keeps doors, fences, collisions and map aligned.
const {PI,sin,cos,abs}=Math
export const limits={side:62,east:166,west:168,north:131.5,south:25.53}
const parcels=[]
function parcel(street,x,z,frontage,depth,angle,style,detail=false,home=false){
 parcels.push({street,x,z,frontage,depth,angle,style,detail,home})
}
parcel('Riva 27',-28,-2.415,13.72,10.57,0,6,true,true)
for(const side of [-1,1]){
 const east=side>0
 const street=east?'Zeytin Yokuşu':'İncir Sokağı'
 // The two park entrances face a residential mews, separated from the square by shops.
 parcel(street,side*25.72,-35.86,8.46,9.38,0,east?3:2,true)
 parcel(street,side*34.04,-35.65,7.74,9.31,0,east?1:4,true)
 // Break the perimeter into detached plots with footpath gaps and view corridors.
 let start=-50.45
 // Keep the central alley aligned while clearing the south-east road exit.
 const frontages=east?[8.35,9.22,9.1,7.15,8.14,7.45]:[8.35,9.22,9.1,8.18,10.27,8.91]
 for(const [j,w] of frontages.entries()){
  const z=start+w/2,d=[10.5,9.74,10.12,10.6,9.21,10.48][j]
  const streetEdge=[49.55,48.5,48.82,50.1,51.2,50.73][j]
  parcel(east?'Yasemin Sokak':'Defne Sokak',side*(streetEdge+d/2),z,w,d,-side*PI/2,(j*5+(east?1:3))%6,j===1||j===4)
  start+=w+[.68,.83,2.41,.93,east?.88:1.55,.74][j]
 }
 let edge=1.87
 for(const [j,w] of [9.24,10.06,8.58,9.54,8.79].entries()){
  const x=side*(edge+w/2),d=9.77+.57*cos(j*3.41)
  parcel('Çamlı Yol',x,[-57.7,-57.58,-56.78,-55.75,-54.61][j]-d/2,w,d,0,(j*5+(east?0:3))%6,j===0||j===3)
  edge+=w+[.92,2.7,1.82,.64,.57][j]
 }
}

export function footprint(x,z,plot,depth,angle,i,detail,home){
 const a=sin(angle),b=cos(angle)
 // Reserve garden, rear and side setbacks before sizing the building.
 const len=home?2.87:Math.min(4.12,depth*(.316+.022*(i%4)))
 const rear=home?0:.58+.17*(i%3)
 const side=home?1.43:.74+.18*((i+1)%3)
 const w=plot-2*side,d=depth-len-rear,h=(home?3.53:3.042)+.078*(i%4)
 const u=x+a*(depth/2-len),v=z+b*(depth/2-len)
 return {u,v,a,b,w,d,h,len,rear,side,slim:w<5,
  door:[u,v],gate:[u+a*len,v+b*len],approach:[u+a*(len+1.21),v+b*(len+1.21)]}
}
export const lots=parcels.map(({x,z,frontage,depth,angle,style,detail,home})=>[x,z,frontage,depth,angle,style,detail,home])
export const district=parcels.map((lot,i)=>{
 const f=footprint(...lots[i])
 const width=abs(f.a)>.5?lot.depth:lot.frontage,depth=abs(f.a)>.5?lot.frontage:lot.depth
 return {...lot,...f,bounds:[lot.x-width/2,lot.z-depth/2,lot.x+width/2,lot.z+depth/2]}
})


// The two sides face a shared pedestrian street. Gaps in the short rows
// are public courtyards, never parcels, so routes can cross them.
export const extension=[],courts=[]
for(const b of [1,-1]){
 for(const villa of [true,false])for(let i=0;i<(villa?3:6);i++){
  const x=villa?-12-19*i:7.55+9.42*i
  const depth=villa?18.8:15.3
  const z=-92-b*(4.6+depth/2)
  if(!villa&&i===(b>0?2:4)){courts.push({x,z,b});continue}
  const frontage=villa?18.4:8.91,style=i+(b>0?0:3)
  const side=villa?3.36:1.04+.11*(style%3),w=frontage-2*side
  const len=villa?9.59:6.08+.32*(style%3),rear=villa?1.61:1.76
  const d=depth-len-rear,h=villa?6.36:3.19
  const u=x,v=z+b*(depth/2-len)
  const street=villa?'Sedir Evleri':'Kiremit Sokak'
  extension.push({street,x,z,villa,frontage,depth,angle:b===1?0:PI,style,
    u,v,a:0,b,w,d,h,len,rear,side,door:[u,v],gate:[u,v+b*len],approach:[u,v+b*(len+1.21)],
    bounds:[x-frontage/2,z-depth/2,x+frontage/2,z+depth/2]})
 }
}
district.push(...extension)
