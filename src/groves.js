// Species indices match the two rows of tree-plates. Group related trees
// over tens of metres, then vary girth, height and individual leaf tone.
const {sin,cos}=Math
const palettes=[
 ['#779343','#78934f','#8f9b4a','#60844e','#a0a751'],
 ['#7fa365','#87a955','#7e9642','#7c9842','#73985f'],
 ['#5d8656','#577749','#4c7551','#517147','#687c47'],
 ['#356644','#355a3e','#405e3b','#2d5139','#3d6a4f'],
 ['#597d67','#3d704f','#517556','#437161','#5d7a64'],
 ['#90a07b','#879967','#97a982','#92a470','#88996d'],
 ['#6f8144','#717738','#465e37','#77934d','#8a9651'],
 ['#888c41','#66803c','#749746','#72934f','#81a159']
]
const scale=[[4.02,4.11],[3.75,5.06],[5.78,5.12],[6.37,6.52],[5.92,5.27],[3.1,3.54],[1.17,2.19],[3.19,3.41]]
const span=[[.381,.22],[.339,.174],[.451,.224],[.089,.069],[.232,.114],[.426,.213],[.607,.439],[.467,.218]]

export function groveKind(u,v,seed,r,garden=false){
 const copse=.38*sin(.131*u+.037*v+seed)+.23*sin(.254*v+.172*u)+.39*cos(.061*u-.174*v+2*seed)
 if(garden){
  if(r<.41)return 3
  if(r<.61)return 7
  return r<.84?5:0
 }
 if(v<12&&r<.562)return r<.251?6:r<.394?5:2
 if(copse>.39&&r<.84)return r<.193?3:r<.622?2:4
 if(copse<-.291&&r<.76)return r<.46?5:r<.582?6:7
 if(r<.158)return 6
 if(r<.271)return 3
 if(r<.361)return 4
 if(r<.644)return 0
 return r<.817?1:r<.939?2:7
}
export function plantGrove(trees,x,y,z,k,species,random,factor=1){
 const [base,variation]=scale[species]
 const [width,girth]=span[species]
 const h=(base+variation*random(k+311))*factor
 const w=h*(width+girth*random(k+149))
 const tint=palettes[species][Math.floor(5*random(3*k+11))]
 const root=Math.min(.657,.106*h)
 trees.push([x,y-root,z,w,h,w*(.764+.431*random(k+84)),tint,k*1.997,species])
 return w
}
