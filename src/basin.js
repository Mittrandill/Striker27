import {T,PI,cos,sin,box,mesh,cyl,finish,quality} from './engine.js'

// Both kitchens take the same inset steel bowl. Its opening goes through
// the counter AND through the top of the cabinet, even after a rotation.
function rounded(w,d,r,segment){
 const ring=[]
 for(let a=0;a<4;a++){
  const x=(a===0||a===3?1:-1)*(w-r)
  const z=(a<2?1:-1)*(d-r)
  for(let j=0;j<=segment;j++){
   const angle=(a+j/segment)*PI*.5
   ring.push([x+r*cos(angle),z+r*sin(angle)])
  }
 }
 return ring
}

function bowl(q,x,y,z,steel){
 // Cross-section through the roll, draining slope and recessed strainer.
 const levels=[
  [.362,.214,.052,-.008,1],[.362,.214,.052,.005,1],[.358,.21,.048,.011,1],
  [.34,.192,.041,.012,1],[.334,.186,.042,.014,1],[.328,.18,.043,.013,.96],
  [.322,.174,.044,.005,.932],[.318,.17,.045,-.009,.816],
  [.302,.154,.052,-.127,.642],[.298,.15,.054,-.139,.561],
  [.283,.135,.063,-.149,.597],[.272,.124,.066,-.152,.62],
  [.075,.075,.074,-.16,.68],[.051,.051,.05,-.163,.598],
  [.048,.048,.047,-.166,.531]
 ]
 const pos=[],uv=[],indices=[],pigment=[]
 const steps=quality?9:4,N=4*(steps+1)
 for(let row=0;row<levels.length;row++){
  const [w,d,r,h,shade]=levels[row]
  const ring=rounded(w,d,r,steps)
  for(let j=0;j<N;j++){
   const [a,b]=ring[j],i=row*N+j,next=row*N+(j+1)%N
   pos.push(a,h,b);uv.push(a*2,b*2-h*1.42)
   pigment.push(shade,shade,shade)
   if(row)indices.push(i-N,i,next,next,next-N,i-N)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(pigment,3))
 g.setIndex(indices);g.computeVertexNormals()
 const m=steel.clone()
 m.onBeforeCompile=steel.onBeforeCompile
 m.customProgramCacheKey=steel.customProgramCacheKey
 m.vertexColors=true
 mesh(q,g,m,x,y,z)
 const dark=finish('rubber','#182322')
 cyl(q,.049,.049,.011,x,y-.165,z,steel,32)
 cyl(q,.037,.037,.003,x,y-.159,z,dark,28)
 cyl(q,.028,.029,.004,x,y-.157,z,steel,24)
 for(let j=0;j<10;j++){
  const a=j*PI/5
  cyl(q,.0038,.0038,.002,x+cos(a)*.019,y-.154,z+sin(a)*.019,dark,7)
 }
 cyl(q,.006,.006,.004,x,y-.154,z,dark,8)
}

export function basin(q,w,d,y,x,z,compact){
 const width=w-(compact?.06:.05),depth=d-(compact?.102:.08)
 const x0=-width*.5,x1=width*.5,left=x-.34,right=x+.34
 const h=y-(compact?.034:.026),height=h-(compact?.045:0)
 const dense=compact?finish('timber','#84533b'):finish('walnut','#e5b996')
 box(q,left-x0,height,depth,(left+x0)/2,h-height/2,compact?-.037:0,dense)
 box(q,x1-right,height,depth,(right+x1)/2,h-height/2,compact?-.037:0,dense)
 box(q,right-left,height-.221,depth,x,h-(height+.221)/2,compact?-.037:0,dense)
 box(q,.68,.221,.032,x,h-.109,compact?.247:d*.5-.056,dense)
 const corners=rounded(w*.5-.004,d*.5-.004,.021,5)
 const slab=new T.Shape(corners.map(([u,v])=>new T.Vector2(u,-v)))
 const opening=rounded(.337,.188,.046,8)
 slab.holes.push(new T.Path(opening.map(([u,v])=>new T.Vector2(x+u,-z-v))))
 const g=new T.ExtrudeGeometry(slab,{depth:.059,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:4})
 g.rotateX(-PI/2)
 mesh(q,g,finish('marble',compact?'#f1e5cb':'#faefde',.79,.79),0,y-.063,0)
 bowl(q,x,y,z,finish('polished','#c7d2d3'))
}
