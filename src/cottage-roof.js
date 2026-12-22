import {PI,box,group,beam,cyl} from './engine.js'
import {clad,face} from './house-fabric.js'

const ecru='#f6e3be',timber='#654435',ridge='#99452c'

// +Z faces the street. Each pitch has its own tangent along the eave,
// with V running uphill, including the two triangular ends of a hip roof.
function roof(p,width,depth,h,rise,tiles,wall,lip,hip=0){
 const e=depth/2+lip,run=width/2+lip,r=run-hip
 const y=h+.06,crest=y+rise,slope=Math.hypot(e,rise)
 box(p,2*run,.129,2*e,0,h-.006,0,timber)
 for(const s of [-1,1]){
  face(p,[[-s*run,y,s*e],[s*run,y,s*e],[s*r,crest,0],[-s*r,crest,0]],
    [0,0,2*run,0,run+r,slope,hip,slope],tiles)
  box(p,2*run+.05,.116,.073,0,h-.006,s*e,ecru)
  if(hip){
   face(p,[[s*run,y,s*e],[s*run,y,-s*e],[s*r,crest,0]],
    [0,0,2*e,0,e,Math.hypot(hip,rise)],tiles)
   box(p,.073,.116,2*e,s*run,h-.006,0,ecru)
   for(const a of [-1,1])beam(p,[s*run,y,a*e],[s*r,crest,0],.073,ridge,7)
  }else{
   const x=s*(run-.034)
   face(p,[[x,y,s*e],[x,y,-s*e],[x,crest,0]],[0,0,2*e,0,e,rise],wall)
   for(const a of [-1,1]){
    box(p,.126,.139,slope+.103,s*run,y+rise*.5,a*e/2,ecru).rotation.x=a*Math.atan2(rise,e)
   }
   box(p,.127,.11,2*e,s*run,h+.02,0,ecru)
  }
 }
 beam(p,[-r-.076,crest,0],[r+.076,crest,0],.092,ridge,8)
}

function vent(p,m,x,y,z,trim,r){
 cyl(p,r,r,.093,x,y,z,trim,16).rotation.x=PI/2
 cyl(p,r*.785,r*.785,.101,x,y,z+.009,m.pane,16).rotation.x=PI/2
 for(const a of [-1,1])box(p,1.64*r,.026,.027,x,y,z+.079,ecru).rotation.z=a*PI/4
}

function dormer(p,m,wall,tiles,x,y,z){
 const q=group(p,x,y,z)
 clad(q,1.394,.937,1.84,0,.457,0,wall)
 box(q,1.148,.876,.091,0,.453,.939,ecru)
 box(q,.974,.699,.058,0,.456,.997,m.pane)
 box(q,.049,.773,.028,0,.453,1.038,ecru)
 box(q,1.074,.045,.028,0,.454,1.038,ecru)
 const cap=group(q)
 cap.rotation.y=PI/2
 roof(cap,1.84,1.41,.915,.482,tiles,wall,.143)
}

export function pitchedRoof(p,m,w,d,h,i,wall,detail=true){
 const tiles=[m.roof,m.oldTile,m.roof,m.slate,m.oldTile,m.roof][i%6]
 const style=i%6
 const cross=w<11&&style===2
 const hip=(style===1||style===4)&&w>5
 const length=cross?d:w,span=cross?w:d
 const lip=w<5?.153:.344
 const rise=Math.min(2.28,span*(cross?.256:.238+.023*(i%3)))
 const frame=cross?group(p):p
 if(cross)frame.rotation.y=PI/2
 box(p,w+.223,.094,d+.189,0,h-.148,0,ecru)
 roof(frame,length,span,h,rise,tiles,wall,lip,hip?Math.min(span*.49,length*.362):0)
 if(cross){
  const front=d/2+lip
  vent(p,m,0,h+rise*.45,front,timber,.306)
  for(const s of [-1,1]){
   const u=s*w*.239
   box(p,.109,rise*.485,.085,u,h+rise*.238,front,timber)
  }
 }

 // Start the stack inside the slope so it never floats above the attic.
 const x=(i%2?1:-1)*w*(hip?.188:.295)
 const z=d*(cross?-.213:-.155),top=h+rise+(cross?.197:.641)
 clad(p,.503,top-h,.526,x,(h+top)/2,z,wall)
 box(p,.586,.077,.611,x,top-.188,z,'#97533b')
 box(p,.677,.114,.69,x,top,z,ridge)
 for(const side of [-1,1])cyl(p,.087,.113,.237,x+.13*side,top+.149,z,'#bd724c',8)
 if(!detail)return
 // Copper gutter with elbows and clips on the street-facing corners.
 if(!cross){
  const edge=d/2+lip+.062
  beam(p,[-w/2-lip,h-.037,edge],[w/2+lip,h-.037,edge],.054,'#714732')
  for(const s of [-1,1]){
   const x=s*(w*.5-.155)
   beam(p,[x,.134,d/2+.109],[x,h-.352,d/2+.109],.047,'#765341')
   beam(p,[x,h-.352,d/2+.109],[x,h-.037,edge],.047,'#765341')
   for(const y of [.621,h-.761])box(p,.142,.043,.182,x,y,d/2+.085,'#342e28')
  }
  const n=Math.ceil(w/.538)
  for(let j=0;j<n;j++){
   box(p,.074,.157,.324,((j+.5)/n-.5)*w,h-.14,d/2+.152,timber).rotation.x=.168
  }
 }
 if(!cross&&!hip&&rise>1.5&&w>5){
  const y=h+rise*.298
  for(const s of [-1,1])dormer(p,m,wall,tiles,s*w*.271,y,d*.276)
 }
}

export function porch(p,m,trim,home,style=0){
 const end=home?1.5:1.035,span=home?1.408:1.026,h=2.661
 if(style===1||style===4){
  // A lower canopy leaves the projecting eave and gutter clear.
  const dx=span+.172,dz=end+.151
  const depth=Math.hypot(dz,.363)
  face(p,[[-dx,h,dz],[dx,h,dz],[dx,h+.363,0],[-dx,h+.363,0]],[0,0,2*dx,0,2*dx,depth,0,depth],m.oldTile)
  box(p,2*dx,.105,depth,0,h+.121,dz/2,timber).rotation.x=Math.atan2(.363,dz)
  box(p,2*dx,.095,.097,0,h-.053,dz,ecru)
 }else{
  const top=group(p,0,0,end/2-.122)
  top.rotation.y=PI/2
  roof(top,end+.244,span*2,h,home?.965:.678,m.oldTile,m.pediment,.163)
  vent(p,m,0,h+.321,end+.164,trim,.167)
 }
 box(p,span*2+.123,.173,.151,0,h-.109,end,trim)
 for(const s of [-1,1]){
  const x=span*s
  box(p,.124,h,.124,x,h/2,end,ecru)
  box(p,.214,.535,.212,x,.27,end,trim)
  for(const y of [.556,h-.252])box(p,.222,.081,.22,x,y,end,ecru)
  beam(p,[x,h-.61,end],[x*.56,h-.096,end],.059,trim,6)
  beam(p,[x,h-.61,end],[x,h-.096,.248],.056,trim,6)
 }
}
