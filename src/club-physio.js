import {group,box,ell,cyl,beam,canvasMat,poster,finish,batch,blob,PI,label} from './engine.js'
import {cord} from './cedar.js'

const ink='#193c49',rim='#b3aca1',lagoon='#188287',yellow='#ecc16c',ivory='#f7efdf',coral='#d85637'
function towel(q,x,y,z,w,d,trim){
 const white=finish('canvas',ivory)
 box(q,w,.068,d,x,y,z,white,.027)
 for(const i of [-1,1]){
  box(q,.023,.069,d+.005,x+i*(w/2-.068),y,z,trim)
  box(q,.008,.069,d+.005,x+i*(w/2-.092),y,z,trim)
 }
}

function table(q,z){
 const x=-3.63,steel=finish('polished',rim),black=finish('rubber','#152532')
 blob(q,x,.018,z,3.61,1.732,.593)
 // The legs telescope into steel sleeves. Two casters sit under each end.
 for(const a of [-1,1]){
  const k=x+.69*a
  box(q,.059,.062,.655,k,.177,z,steel)
  for(const s of [-1,1]){
   const d=z+s*.27
   box(q,.069,.391,.068,k,.316,d,ink)
   box(q,.052,.281,.05,k,.596,d,steel)
   box(q,.073,.04,.075,k,.49,d,black)
   cyl(q,.048,.048,.05,k,.065,d,black,12).rotation.x=PI/2
   cyl(q,.027,.027,.056,k,.065,d,steel,10).rotation.x=PI/2
   box(q,.035,.066,.036,k,.121,d,steel)
   blob(q,k,.019,d,.313,.224,.673)
   beam(q,[k,.417,d],[x+a*.19,.673,d],.024,steel)
   box(q,.079,.018,.068,k+.061*a,.093,d,coral)
  }
 }
 for(const s of [-1,1]){
  box(q,1.911,.082,.075,x,.676,z+.266*s,ink)
  box(q,2.017,.013,.017,x,.787,z+.412*s,'#dde7d5')
 }
 box(q,1.371,.089,.084,x,.171,z,steel)
 box(q,2.1,.16,.83,x,.795,z,finish('leather','#86c6b4'),.048)
 box(q,.35,.13,.56,x-.79,.931,z,finish('canvas',ivory),.06)
 blob(q,x+.719,.879,z,.718,.823,.642)
 blob(q,x-.789,.879,z,.618,.838,.715)
 towel(q,x+.719,.907,z-.005,.411,.561,z< -8?ink:lagoon)
 const white=finish('paper',ivory)
 cyl(q,.077,.077,.526,x-1.155,.628,z,white,18).rotation.x=PI/2
 cyl(q,.029,.029,.549,x-1.155,.628,z,black,10).rotation.x=PI/2
 for(const j of [-1,1])beam(q,[x-.834,.664,z+j*.279],[x-1.158,.628,z+j*.279],.014,steel)
 box(q,.01,.099,.51,x-1.23,.577,z,white)
}

function cabinet(q){
 const x=-3.894,z=-11.663
 const metal=finish('polished',rim),wood=finish('timber','#ba8256')
 box(q,2.776,.891,.383,x,.473,z,ink)
 box(q,2.811,.074,.45,x,.941,z+.015,wood)
 for(let i=0;i<4;i++){
  const u=x-.987+.654*i
  box(q,.643,.757,.031,u,.468,z+.2,finish('enamel','#d3e3d9'))
  box(q,.172,.032,.039,u,.751,z+.233,metal,.009)
 }
 blob(q,x,.019,z+.094,3.73,1.217,.628)
 for(let j=0;j<4;j++)towel(q,x+.927,1.012+.069*j,z,.565,.361,j%2?lagoon:coral)
 for(let i=0;i<3;i++){
  const k=x-1.194+.166*i
  const c=[ivory,lagoon,'#b8c95c'][i],h=[.219,.263,.177][i]
  cyl(q,.051,.065,h,k,.976+h*.5,z,c,14)
  cyl(q,.041,.045,.039,k,.981+h,z,ink,10)
  cyl(q,.018,.022,.027,k,1.011+h,z,ivory,8)
  cyl(q,.06,.061,.049,k,.989+h*.5,z,i===1?ivory:lagoon,14)
 }
 for(let i=0;i<3;i++)box(q,.319,.088,.276,x-.592,1.023+i*.089,z,i===1?ink:'#63b7c1',.021)
 for(let i=0;i<2;i++){
  const k=x-.205+.227*i
  for(let j=0;j<2-i;j++){
   cyl(q,.084,.084,.066,k,1.01+.067*j,z,ivory,16)
   cyl(q,.051,.051,.008,k,1.043+.067*j,z,ink,15)
  }
 }
 for(const j of [-1,1]){
  box(q,.039,1.34,.259,-3.62+.665*j,2.19,-11.759,metal)
  box(q,1.37,.039,.259,-3.62,2.19+j*.663,-11.759,metal)
 }
 box(q,.066,.173,.031,-3.104,2.191,-11.613,metal)
 label(q,'İLK YARDIM',.593,.098,-3.631,1.676,-11.629,ink,ivory)
}

function stretchCard(){
 return canvasMat(1408,464,(g,w,h)=>{
  g.fillStyle='#f9f1d7';g.fillRect(0,0,w,h)
  g.lineCap='round';g.lineJoin='round'
  g.textBaseline='middle';g.textAlign='center'
  for(let n=0;n<3;n++){
   g.save();g.translate((n+.5)*w/3,0)
   const color=[lagoon,coral,ink][n]
   g.fillStyle=color;g.fillRect(-w/6,0,w/3+1,61)
   g.font='900 36px Arial';g.fillStyle=ivory;g.fillText('0'+(n+1),0,34)
   const path=(c,d,...ps)=>{
    g.strokeStyle=c;g.lineWidth=d;g.beginPath()
    for(const p of ps)g.lineTo(...p)
    g.stroke()
   }
   const head=(x,y)=>{g.fillStyle=ink;g.beginPath();g.arc(x,y,26,0,PI*2);g.fill()}
   path('#c1b79e',7,[-154,346],[154,346])
   if(!n){
    head(0,148);path(ink,39,[0,196],[0,253])
    for(const s of [-1,1]){
     path(ink,26,[0,248],[54*s,288],[37*s,331])
     path(lagoon,22,[0,203],[54*s,211],[79*s,147])
    }
   }else if(n===1){
    head(41,151);path(ink,44,[18,200],[-22,263])
    path(ink,29,[-136,330],[-22,267],[72,252],[98,333])
    path(coral,22,[13,195],[49,219],[104,185])
   }else{
    head(-97,233);path(ink,37,[-66,260],[-11,311])
    path(ink,24,[123,334],[-7,314],[28,216],[86,128])
    path(coral,20,[-59,263],[-18,215],[44,215])
   }
   g.fillStyle=ink;g.font='bold 41px Arial';g.fillText(['Omuz','Kalça','Arka bacak'][n],0,402)
   g.restore()
  }
 },false)
}

function mats(q){
 const rubber=finish('rubber',ink),steel=finish('polished',rim)
 for(const [i,x] of [2.39,3.79,5.09].entries()){
  const c=[yellow,'#e7e0ca','#e07541'][i]
  box(q,.893,.018,2.1,x,.026,-8.76,i===1?finish('rubber',lagoon):rubber)
  for(const s of [-1,1]){
   box(q,.013,.004,2.06,x+s*.391,.036,-8.76,c)
   box(q,.751,.004,.013,x,.036,-8.76+s*.917,c)
  }
  for(let j=0;j<7;j++)box(q,j%3?.049:.107,.004,.009,x,.036,-8.223-.181*j,c)
  // Short foam rollers and a pair of small dumbbells.
  const len=.621+.063*i
  cyl(q,.092,.092,len,x,.129,-9.573,c,18).rotation.z=PI/2
  blob(q,x,.039,-9.577,1.033,.329,.629)
  for(let j=-6;j<=6;j++)cyl(q,.097,.097,.019,x+j*len/14,.129,-9.573,c,14).rotation.z=PI/2
  for(const s of [-1,1]){
   cyl(q,.067,.067,.009,x+s*len/2,.129,-9.573,rubber,14).rotation.z=PI/2
   const k=x+s*.212
   cyl(q,.018,.018,.241,k,.092,-7.891,steel,10).rotation.z=PI/2
   for(const d of [-1,1])cyl(q,.059,.059,.058,k+.092*d,.092,-7.891,c,8).rotation.z=PI/2
   blob(q,k,.039,-7.891,.484,.215,.617)
  }
 }
 box(q,2.989,1.024,.071,3.558,1.682,-11.852,ink)
 poster(q,2.913,.955,3.558,1.682,-11.813,stretchCard())
 box(q,2.746,.198,.121,3.563,2.057,-5.719,finish('timber','#c29163'))
 for(let j=0;j<6;j++){
  const x=2.47+j*.437,y=1.126+.169*Math.cos(j*2.037)
  const color=[yellow,lagoon,coral][j%3]
  cyl(q,.028,.023,.146,x,2.06,-5.845,steel,9).rotation.x=PI/2
  cord(q,[[x,2.091,-5.86],[x-.062,1.912,-5.88],[x-.058,y,-5.833],[x,y-.061,-5.838],[x+.067,y,-5.837],[x+.061,1.877,-5.876]],.015,color,30,6,true)
  for(const s of [-1,1])cyl(q,.026,.025,.128,x+s*.061,y+.158,-5.85,rubber,8)
 }
}

export function recovery(inside){
 const q=group(inside)
 for(const z of [-7.31,-10.12])table(q,z)
 cabinet(q)
 mats(q)
 batch(q)
}
