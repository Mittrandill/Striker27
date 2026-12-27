// Small, original marks for the eight clubs. Paint each at the final
// resolution of the object it belongs to, from scoreboard to scarf.
export function clubEmblem(g,team,x,y,diameter){
 const [,code,field,ink]=team
 g.save()
 g.translate(x,y);g.scale(diameter/200,diameter/200)
 g.lineJoin='round';g.lineCap='round'
 function line(points,w=6,c=ink){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath()
  for(const [u,v] of points)g.lineTo(u,v)
  g.stroke()
 }
 function shape(points,c=ink){
  g.fillStyle=c;g.beginPath()
  for(const [u,v] of points)g.lineTo(u,v)
  g.closePath();g.fill()
 }
 function dot(x,y,r,c=ink){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
 }
 function pentagram(x,y,r){
  const star=[]
  for(let j=0;j<10;j++){
   const a=j*Math.PI/5
   const d=j%2?r*.431:r
   star.push([x+Math.sin(a)*d,y-Math.cos(a)*d])
  }
  shape(star)
 }
 const seal=['NVS','MAR','VER'].includes(code)
 for(const [scale,c] of [[1,'#e7ecdd'],[.966,field],[.915,ink],[.857,field]]){
  g.save()
  g.scale(scale,scale)
  if(seal)dot(0,0,99,c)
  else{
   g.beginPath()
   g.moveTo(-86,-78);g.lineTo(0,-94);g.lineTo(86,-78);g.lineTo(86,9)
   g.bezierCurveTo(86,52,47,75,0,98);g.bezierCurveTo(-47,75,-86,52,-86,9)
   g.closePath();g.fillStyle=c;g.fill()
  }
  g.restore()
 }
 g.fillStyle=ink
 switch(code){
  case 'AZR':
   // Bridge and gull over the strait.
   line([[-56,6],[56,6]],9)
   for(const s of [-1,1]){
    line([[s*35,-39],[s*35,14]],7)
    line([[s*35,-32],[s*57,-9]],4)
    line([[s*17,-14],[s*17,0]],4)
    line([[0,-40],[s*10,-49],[s*21,-49]],5)
   }
   g.beginPath();g.moveTo(-35,-33);g.quadraticCurveTo(0,12,35,-33)
   g.lineWidth=5;g.stroke()
   break
  case 'NVS':
   pentagram(0,-17,48)
   for(const s of [-1,1])line([[s*32,13],[s*51,1],[s*61,-19]],6)
   break
  case 'ATL':
   shape([[-56,-29],[0,-57],[56,-29]])
   dot(0,-38,6,field)
   for(let j=-2;j<=2;j++)g.fillRect(j*19-5,-21,10,33)
   line([[-51,17],[51,17]],7)
   break
  case 'MAR':
   dot(-31,-34,17)
   shape([[-2,-58],[-2,1],[42,1]])
   shape([[-10,-33],[-44,1],[-10,1]])
   shape([[-54,9],[53,9],[37,21],[-38,21]])
   break
  case 'SOL':
   dot(0,-24,22)
   for(const s of [-1,1]){
    line([[0,16],[s*29,3],[s*47,-28]],5)
    for(let j=0;j<3;j++){
     const x=45-j*7,y=-29+13*j
     shape([[s*x,y-12],[s*(x-3),y+5],[s*(x+13),y-4],[s*(x+16),y-16]])
    }
   }
   break
  case 'NHV':
   shape([[-58,15],[-20,-46],[-3,-24],[15,-57],[56,15]])
   shape([[-34,-7],[-20,-31],[-4,-11],[-20,-17]],field)
   shape([[-7,-6],[15,-43],[32,-10],[14,-23]],field)
   break
  case 'VER':
   for(const [a,b,r] of [[-31,-15,21],[28,-17,24],[7,-39,24],[-18,-34,20],[0,-11,26]])dot(a,b,r)
   shape([[-9,20],[0,-21],[10,20]])
   line([[-22,-5],[0,12],[26,-5]],7)
   break
  case 'ARC':
   shape([[-33,18],[-26,-17],[26,-17],[34,18]])
   line([[-33,-22],[33,-22]],8)
   shape([[-31,-31],[0,-63],[31,-31]])
   for(let j=-1;j<=1;j++){
    dot(j*14,-4,4,field)
    g.fillStyle=field;g.fillRect(j*14-4,-4,8,10)
   }
   break
 }
 g.fillStyle=ink;g.textBaseline='middle';g.textAlign='center'
 g.font='900 31px Arial'
 g.fillText(code,0,44,85)
 g.restore()
}
