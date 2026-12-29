import {T,PI,scene,box,cyl,beam,finish,flat,label,poster,canvasMat} from './engine.js'
import {reflectingWall} from './facade-light.js'
import {fixedLamp} from './street-lights.js'

export function clubhouseLamps(p,ox,oz){
 scene.userData.clubRoom=new T.Vector4(ox,oz-9.5,6,9.5)
 reflectingWall(scene,ox,oz-9.5,12,19,4.1,'#838c9a')
 const frame=finish('enamel','#34505a'),metal=finish('bronze','#c99f58')
 const warm=flat('#fff4d7',2.033),white=flat('#fff9ee',2.32)
 const slat=finish('timber','#966343'),sea=finish('enamel','#126b72')
 const lamp=(x,y,z,energy,range,shape)=>fixedLamp(scene,ox+x,y,oz+z,energy,range,shape)
 const paired=[[-2.672,-5.52,.09],[-8.794,-12.04,-5.41],[-15.257,-18.873,-12.01]]
 for(const [i,[z,lo,hi]] of paired.entries()){
  const clip=[ox-5.981,ox+5.981,oz+lo,oz+hi]
  box(p,11.6,.169,.187,0,3.637,z,frame)
  for(const s of [-1,1]){
   const x=3.129*s
   const panel=i===1?white:warm
   box(p,3.275,.074,.431,x,3.532,z,metal)
   box(p,3.22,.091,.38,x,3.48,z,frame)
   for(const j of [-1,1])box(p,3.017,.03,.109,x,3.431,z+j*.086,panel)
   for(const j of [-1,1])cyl(p,.026,.026,.247,x+j*1.376,3.614,z,metal,7)
   lamp(x,3.293,z,7.853,6.157,{width:3.017,cone:.89,clip})
  }
  for(const x of [-1.323,1.323]){
   const mid=(lo+hi)/2
   box(p,.094,.098,hi-lo-.134,x,3.612,mid,slat)
   box(p,.051,.023,hi-lo-.255,x,3.551,mid,frame)
  }
  for(const v of [z-1.634,z+1.643]){
   cyl(p,.162,.161,.062,0,3.716,v,frame,16)
   cyl(p,.117,.119,.017,0,3.676,v,warm,16)
   lamp(0,3.51,v,2.727,4.413,{cone:.89,clip})
  }
 }
 for(const s of [-1,1]){
  const x=s*5.122
  box(p,.065,.064,18.674,x,3.712,-9.533,sea)
  // A separate light track over the lockers and tactical wall.
  box(p,.128,.081,5.953,s*4.472,2.78,-15.347,frame)
  for(const dz of [-2.56,0,2.56])beam(p,[s*4.472,2.775,-15.347+dz],[s*4.472,3.744,-15.347+dz],.018,metal,6)
  box(p,.084,.022,5.793,s*4.472,2.731,-15.347,white)
  lamp(4.47*s,2.52,-15.347,1.412,2.755,{angle:PI/2,width:5.62,cone:.77})
 }
 lamp(0,3.231,-17.571,2.09,3.66,{width:3.04,cone:.543})
 // The front fascia sits ahead of the horizontal canopy. A lower
 // sightline at the revolving gate should still clear the lettering.
 box(p,6.558,.555,.196,0,3.113,2.094,frame)
 box(p,6.644,.047,.232,0,3.405,2.094,metal)
 box(p,6.604,.043,.226,0,2.824,2.094,metal)
 label(p,'A S T E R    S P O R    K U L Ü B Ü',6.521,.487,0,3.098,2.199,'#143043','#fff4d9')
 box(p,5.86,.038,.084,0,2.854,1.736,white)
 lamp(0,2.698,1.509,4.659,5.877,{width:5.443,cone:.712})
 for(const s of [-1,1]){
  box(p,.075,.06,1.926,2.746*s,2.849,1.033,metal)
  for(let j=0;j<13;j++)box(p,.033,.039,1.894,s*(.144+.186*j),2.867,1.045,slat)
  box(p,.952,.057,.136,s*5.118,4.153,.274,frame)
  box(p,.783,.028,.061,s*5.118,4.117,.318,warm)
  lamp(5.118*s,4.014,.464,1.09,2.849,{width:.789,cone:.821})
  lamp(-6.487,3.471,-9.448+5.737*s,1.859,4.638,{angle:-PI/2,width:6.356,front:true})
 }
}

export function gateLights(p){
 const frame=finish('enamel','#50606b'),lens=flat('#ffedca',1.76)
 for(const z of [-92,-54,-21.06])for(const s of [-1,1])for(const x of [-63.67,-80.34]){
  const offset=z===-54?5.64:3.55,v=z+s*offset*.611
  fixedLamp(scene,x,1.638,v,2.281,4.224)
  for(const i of [-1,1]){
   box(p,.045,.226,.441,x+i*.194,1.481,v,frame)
   box(p,.428,.035,.428,x,1.493+i*.069,v,frame)
  }
  box(p,.532,.122,.532,x,.059,v,frame)
 }
 fixedLamp(scene,-64.014,3.819,-54,7.763,6.439,{angle:PI/2,width:3.468,cone:.881})
 fixedLamp(scene,-66.375,2.236,-57.42,3.61,4.178,{width:1.777,cone:.84})
 box(p,1.953,.062,.219,-66.4,2.364,-57.392,lens)
 const stripe=canvasMat(1024,144,(g,w,h)=>{
  g.fillStyle='#143043';g.fillRect(0,0,w,h)
  for(let j=0;j<30;j++){
   g.fillStyle=j%2?'#efb85e':'#174653'
   g.beginPath()
   const x=56*j-128
   g.moveTo(x,0);g.lineTo(x+56,0);g.lineTo(x+146,h);g.lineTo(x+90,h)
   g.fill()
  }
 },false)
 for(const k of [-1,1]){
  poster(p,.423,.073,-63.517,.597,-54+2.807*k,stripe,PI/2)
  box(p,.112,.94,.078,-63.499,2.533,-54+2.812*k,frame)
  box(p,.058,.773,.063,-63.417,2.532,-54+2.812*k,lens)
 }
}
