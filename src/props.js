import {T,group,box,ell,cyl,beam,blob,flat,mat,label,poster,tex,glow,batch,PI,tau,sin,cos,random} from './engine.js'
import {catalog,colors} from './data.js'
const metal='#26292b',wood='#95603d',white='#efe7d7',gold='#b48d4f'
export function plant(p,x,z,s=1){
 const q=group(p,x,0,z);q.scale.setScalar(s)
 cyl(q,.24,.175,.41,0,.205,0,'#a96749');cyl(q,.245,.245,.045,0,.4,0,'#ca8463');cyl(q,.214,.21,.012,0,.427,0,'#372619')
 for(let i=0;i<14;i++){
  const a=i*2.4,r=.12+.28*random(i+5),h=.69+random(i+3)*.8,b=sin(a)*r,d=cos(a)*r
  beam(q,[0,.41,0],[b,h,d],.009,'#345027')
  const o=ell(q,.083,.22,.037,b,h,d,['#436a38','#71923f','#28543c'][i%3],7)
  o.rotation.order='YXZ';o.rotation.y=a;o.rotation.x=.6+random(i)
 }
 batch(q);return q
}
export function ball(p,x,y,z,r=.121){
 const q=group(p,x,y,z)
 ell(q,r,r,r,0,0,0,'#fffaf2',18)
 const h=(1+Math.sqrt(5))/2
 for(const a of [-1,1])for(const b of [-1,1])for(const v of [[0,a,b*h],[b*h,0,a],[a,b*h,0]]){
  const dir=new T.Vector3(...v).normalize(),pos=dir.clone().multiplyScalar(r*.984)
  cyl(q,r*.27,r*.27,r*.02,pos.x,pos.y,pos.z,'#152036',5).quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir)
 }
 batch(q);return q
}
export function furniture(p,row,c){
 const [id,x,z,rot,col]=row,[,w,d]=catalog[id],cc=colors[col],q=group(p,x,0,z)
 q.rotation.y=rot*PI*.5
 if(id!=='carpet')blob(q,0,.025,0,w*1.76,d*1.72,.65)
 function B(w,h,d,x,y,z,color,r=.02){return box(q,w,h,d,x,y,z,color,r)}
 function legs(a,b,h){for(const i of [-1,1])for(const j of [-1,1])cyl(q,.029,.021,h,i*a,h/2,j*b,metal)}
 switch(id){
 case 'carpet':
  B(w,.018,d,0,.01,0,cc,0)
  for(const i of [-1,1]){
   B(w-.16,.003,.02,0,.021,i*(d/2-.08),white,0)
   B(.02,.003,d-.16,i*(w/2-.08),.021,0,white,0)
  }
  for(let i=-15;i<=15;i++)B(.008,.002,d-.3,i*.105,.02,0,wood,0)
  break
 case 'chair':case 'sofa':{
  const n=id==='sofa'?3:1
  legs(w*.41,.36,.18)
  B(w,.23,.99,0,.26,0,cc,.07)
  for(let i of [-1,1]){
    B(.19,.44,1,i*(w*.5-.095),.46,0,cc,.066)
    B(.37,.36,.17,i*(w*.5-.35),.62,-.12,i===1?'#c6804a':white,.074).rotation.z=-i*.3
  }
  for(let i=0;i<n;i++){
    const k=(w-.39)/n,b=(i-(n-1)*.5)*k
    B(k,.21,.81,b,.416,.088,cc,.069)
    B(k,.57,.26,b,.624,-.344,cc,.081).rotation.x=-.18
  }break}
 case 'table':case 'desk':{
  const h=id==='table'?.4:.76
  legs(w*.44,d*.39,h);B(w,.082,d,0,h,0,cc)
  if(id==='desk'){
   B(.63,.035,.43,0,h+.057,0,metal)
   B(.63,.42,.027,0,h+.255,-.2,metal).rotation.x=-.18
   B(.57,.353,.03,0,h+.26,-.19,'#689ca9').rotation.x=-.18
  }else{B(.32,.043,.22,.17,h+.065,0,white);B(.31,.03,.21,.16,h+.1,0,'#283841').rotation.y=.2}
  cyl(q,.051,.047,.123,-.34,h+.102,.12,white)
  break}
 case 'kitchen':case 'island':case 'tv':case 'coffee':case 'console':{
  const height=id==='tv'||id==='console'?.47:.93
  B(w-.05,height-.1,d-.08,0,height/2,0,cc)
  B(w,.072,d,0,height,0,id==='tv'?cc:'#e4d6c4')
  const count=Math.round(w/.54)
  for(let j=0;j<count;j++){
   const x=(j-(count-1)*.5)*(w-.06)/count
   B((w-.09)/count-.012,height-.15,.027,x,height*.5,d*.5-.032,cc,.004)
   B(.118,.013,.026,x,height-.18,d*.5,gold,0)
  }
  if(id==='tv'){
   B(1.89,1.08,.064,0,1.158,0,'#0e1017')
   poster(q,1.84,1.014,0,1.16,.034,tex('court',1,1,true,0xb4b4b4))
   for(const i of [-1,1])B(.034,.17,.1,i*.51,.56,0,metal)
  }
  if(id==='console')B(.46,.085,.3,0,.55,0,'#f6f6fa')
  if(id==='kitchen'){
   B(.66,.016,.48,.64,.97,0,'#101416')
   B(.68,.02,.4,-.56,.97,.02,'#7f8e92')
   B(.03,.28,.03,-.59,1.09,-.18,metal);B(.03,.031,.18,-.59,1.23,-.1,metal)
  }
  if(id==='coffee'){B(.32,.36,.3,0,1.14,0,metal);B(.33,.08,.35,0,1.25,.04,'#857864')}
  if(id==='island')for(let i=0;i<4;i++)ell(q,.078,.079,.078,i*.09,.999,i%2*.1,i%2?'#a7ba47':'#f68432')
  break}
 case 'fridge':B(.82,1.96,.73,0,.98,0,cc,.06)
  B(.8,1.26,.079,0,1.296,.371,cc);B(.8,.56,.077,0,.35,.37,cc)
  B(.039,.68,.06,-.29,1.32,.421,gold);break
 case 'plant':case 'cactus':plant(q,0,0,id==='plant'?1:.61);break
 case 'bed':
  B(2.07,.32,2.39,0,.22,0,wood,.06);B(2.12,1.1,.162,0,.56,-1.16,cc,.06)
  B(2.04,.29,2.24,0,.5,.05,white,.086);B(2.12,.19,1.71,0,.623,.39,cc,.08)
  B(2.12,.075,.38,0,.72,.85,'#bfa082')
  for(const s of [-1,1])B(.87,.204,.54,s*.49,.72,-.773,white,.1).rotation.x=.13
  break
 case 'book':case 'case':
  B(w,2,.05,0,1,-d/2,cc,0)
  for(const s of [-1,1])B(.063,2,d,s*(w/2-.03),1,0,cc,0)
  for(let j=0;j<=4;j++){
   B(w,.054,d,0,.05+j*.48,0,cc,0)
   if(j===4)continue
   if(id==='book')for(let k=0;k<12;k++){
    const h=.235+random(k*8+j)*.16
    B(.084,h,.28,-.55+k*.097,.08+j*.48+h*.5,0,colors[(k+j)%6],0)
   }else if(j<c.trophies){
    cyl(q,.17,.049,.243,0,.34+j*.48,0,gold)
    cyl(q,.04,.086,.16,0,.155+j*.48,0,gold)
   }
  }break
 case 'light':
  cyl(q,.2,.22,.05,0,.03,0,metal);cyl(q,.017,.017,1.59,0,.813,0,gold)
  cyl(q,.16,.25,.32,0,1.49,0,c.lamps?flat('#ffdda2'):cc)
  if(c.lamps)glow(q,0,1.47,0,1.6,1.54,'#ffb760')
  break
 case 'ball':B(.39,.51,.39,0,.255,0,cc);ball(q,0,.68,0,.168);break
 case 'weights':
  legs(.34,.196,.43);B(1,.14,.47,0,.48,0,cc,.06)
  for(const s of [-1,1]){
   B(.04,1.1,.05,s*.47,.55,-.32,metal)
   for(let j=0;j<3;j++)cyl(q,.205,.205,.064,s*(.565+.068*j),1.112,-.32,metal,20).rotation.z=PI/2
  }
  cyl(q,.021,.021,1.58,0,1.113,-.32,'#9fa1a2').rotation.z=PI/2;break
 case 'bike':
  for(const s of [-1,1])B(.75,.077,.124,0,.055,s*.52,metal)
  beam(q,[0,.08,.52],[0,1.21,-.44],.057,cc)
  beam(q,[0,.1,-.52],[0,.91,.27],.048,metal)
  B(.28,.1,.34,0,.925,.26,metal);B(.57,.047,.08,0,1.23,-.44,metal)
  cyl(q,.277,.277,.093,0,.353,-.22,metal,24).rotation.z=PI/2;break
 }
 batch(q);return q
}
