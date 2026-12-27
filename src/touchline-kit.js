import {T,PI,group,box,beam,cyl,finish,batch,mesh} from './engine.js'

// A spare shirt follows the angle of the backrest with a weighted
// fold at the hem. It is only placed on an unoccupied seat.
function vest(q,x,color){
 const shape=new T.PlaneGeometry(.476,.943,13,18)
 const pos=shape.attributes.position
 for(let i=0;i<pos.count;i++){
  const u=pos.getX(i),t=.5-pos.getY(i)/.943
  const z=t<.23?-.396+t*.994:-.179+(t-.23)*.228
  const y=t<.23?1.539+.038*Math.sin(t*PI/.23):1.545-.987*(t-.23)
  const roll=.021*Math.sin(48*u+5.47*t)+.017*Math.sin(31*u-t)
  const dx=t<.58&&t>.224?1-.176*Math.sin((t-.224)/.356*PI):1
  pos.setXYZ(i,dx*u,y+roll*.695,z+roll)
 }
 shape.computeVertexNormals()
 const fabric=finish('canvas',color).clone()
 fabric.side=T.DoubleSide
 mesh(q,shape,fabric,x,0,.047)
}

export function dugoutKit(p,index,team){
 const q=group(p),direction=index?-1:1
 const metal=finish('bronze','#8296a2'),red=finish('enamel','#ca3e24')
 const navy=finish('rubber','#1d2931'),white=finish('paint','#f1eee1')
 const tote=finish('canvas','#243143'),light=finish('canvas','#dfdac9')
 const trim=finish('canvas',team[3]),jacket=finish('canvas',team[2])
 const bx=direction*3.232
 // Insulated bottle caddy, rubber spouts and folded towels.
 box(q,.439,.293,.312,bx,.302,.753,red,.026)
 box(q,.446,.059,.319,bx,.388,.753,white)
 for(const s of [-1,1]){
  box(q,.044,.249,.041,bx+s*.21,.527,.753,navy)
  for(let j=-1;j<=1;j++){
   const x=bx+j*.124,z=.753+s*.073
   cyl(q,.047,.06,.267,x,.481,z,j?white:navy,12)
   cyl(q,.053,.048,.041,x,.616,z,red,10)
   cyl(q,.014,.021,.049,x,.652,z,navy,10)
  }
 }
 box(q,.455,.04,.046,bx,.672,.753,navy)
 const tx=-direction*3.361
 for(let i=0;i<3;i++){
  box(q,.394,.073,.269,tx,.584+i*.071,.057,i===1?jacket:light,.026)
  for(const s of [-1,1])box(q,.024,.072,.273,tx+s*.143,.584+i*.071,.056,i===1?trim:jacket)
 }
 const x=direction*1.586
 // Padded canvas kit bag with twin carry straps and stitched piping.
 box(q,.709,.32,.344,x,.332,.714,tote,.069)
 box(q,.442,.179,.071,x,.298,.874,jacket,.024)
 for(const s of [-1,1]){
  box(q,.047,.332,.358,x+s*.228,.327,.711,trim,.022)
  beam(q,[x+s*.226,.492,.827],[x+s*.096,.64,.753],.02,navy)
  beam(q,[x+s*.226,.492,.638],[x+s*.096,.64,.731],.02,navy)
  cyl(q,.012,.012,.139,x+s*.301,.45,.714,metal,6).rotation.x=PI/2
 }
 box(q,.206,.046,.047,x,.64,.739,navy,.022)
 if(index){
  vest(q,-.837,'#ffe337');vest(q,0,'#f8c51d');vest(q,.837,'#eaba1e')
  for(const side of [-1,1]){
   const x=side*1.674
   box(q,.407,.262,.286,x,.688,.056,tote,.039)
   box(q,.419,.045,.294,x,.686,.056,jacket)
   box(q,.227,.075,.036,x,.834,.062,navy)
  }
 }else vest(q,-.837,'#e74f2a')
 const corner=group(q,4.154*direction,.023,.851)
 box(corner,.398,.337,.281,0,.194,0,red,.034)
 box(corner,.302,.23,.037,0,.188,.143,white,.018)
 box(corner,.048,.161,.025,0,.191,.163,red)
 box(corner,.159,.051,.025,0,.191,.164,red)
 box(corner,.154,.05,.041,0,.382,0,navy)
 batch(corner);batch(q)
}
