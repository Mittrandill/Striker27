// All distances are metres. Rotating the match bowl by +90° places its
// players' tunnel on the south side, directly behind the team entrance.
export const centreZ=-97.5, front=-27.5, coachZ=-16.35, coachX=4.935
export const gateZ=-26.12, shopX=29,shopZ=-23.72
export const bays=[-14,14],gardens=[-42,-23,-7,7,23,42]
export const posts=[-39,-19.8,-8.04,8.04,19.8,39]
export const stationMouth=26.32
export const counters=[-30.54,-27.46]
export const portals=[
 ['railReturn','Aster Garı’na dön',0,6.05,2.65],
 ['tickets','Gişe · Maç ve tur biletleri',counters[0],-22.48,2.2],
 ['supportShop','Kulüp mağazası · Forma',shopX,-28.95,2.69],
 ['gateA','A1 · Batı tribünü',-14,-24.77,2.24],
 ['gateB','B1 · Doğu tribünü',14,-24.77,2.24],
 ['teamDoor','Takım girişi · Fikstür',0,-27.29,2.5]
]
export const atShop=(x,z)=>z<shopZ&&Math.abs(x-shopX)<6.51
export const sheltered=(x,z)=>z< -21.8&&Math.abs(x)<41||z<front+.9||z>4.02&&(Math.abs(x)<19.2||Math.abs(Math.abs(x)-27.54)<3.03)

// Mirror the facade openings and the furniture, leaving two open exits in
// the shop. Low rails should stop feet without pulling in the chase camera.
export function groundLayout(w){
 const wall=(...args)=>w.wall(...args)
 for(const [id,name,x,z,r] of portals)w.hotSpot(x,z,id,name,r)
 wall(0,7.55,112,.32,false)
 for(const s of [-1,1]){
  wall(54*s,-10.5,.4,37,false)
  wall(44.72*s,front-.25,19.14,.5)
  wall(20*s,front-.25,6,.5)
  wall(8.41*s,front-.25,5.68,.5)
  wall(5.67*s,-28.72,.36,5.49)
  wall(14*s,gateZ,7.46,.73,false)
  wall(14*s,-30.67,7.6,.23)
  for(const b of [-1,1])wall(s*14+b*3.64,-27.22,.36,7.12)
  wall(s*4.86,5.7,.31,.38)
  wall(s*17.44,5.7,.31,.38)
  wall(s*9.2,6.31,3.4,.68,false)
  wall(s*(stationMouth-1.649),5.601,.256,3.945)
  wall(s*(stationMouth+2.746),4.431,2.901,1.515)
  wall(s*(stationMouth+4.099),5.601,.256,3.945)
  for(const x of [9.1,18.93,21.16,37.4,50]){
   wall(x*s,-19.91,.25,.25,false)
   wall(x*s,-12.79,.25,.25,false)
  }
 }
 wall(0,-28.726,10.33,.95,false)
 wall(0,-30.38,11.5,.4)
 wall(-29.46,-27.51,13.56,7.68)
 for(const s of [-1,1]){
  wall(shopX+6.53*s,-27.95,.32,8.47)
  wall(shopX+4.61*s,shopZ,3.87,.198)
  wall(shopX+5.8*s,-28.46,1.13,6.4,false)
  wall(shopX+3.36*s,-26.44,1.49,1.49,false)
 }
 wall(shopX,-30.28,4.064,.832,false)
 wall(shopX,-32,13.44,.45)
 for(const x of gardens)wall(x,-4.62,Math.abs(x)===7?4.28:8.32,3.04,false)
 for(const x of posts)wall(x,-10.42,.36,.36,false)
}
export const withinGrounds=(x,z)=>Math.abs(x)<54&&z<7.54&&z> -32.28
