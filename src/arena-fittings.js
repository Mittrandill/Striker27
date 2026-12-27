import {T,box,beam,finish,flat,quality,canvasMat} from './engine.js'

// The LED fascia stays on the playing side of each pad. No solid rail
// crosses the access lane in front of the benches.
export function perimeter(p,width,x,z){
 const guard=finish('rubber','#101c2c'),edge=finish('paint','#263448')
 box(p,width-.018,.987,.137,x,.538,z-.076,guard)
 box(p,width,.083,.191,x,1.067,z-.073,guard)
 box(p,width,.047,.235,x,.033,z-.078,edge)
 for(const s of [-1,1])box(p,.028,1.032,.041,x+s*(width*.5-.014),.539,z+.001,edge)
 for(let i=-3;i<=3;i++){
  const u=x+i*width/7
  beam(p,[u,.093,z-.747],[u,.817,z-.121],.029,edge,5)
  box(p,.093,.055,.592,u,.121,z-.429,guard)
  box(p,.151,.207,.045,u,.728,z-.15,edge)
  if(quality)box(p,.027,.027,.012,u,.777,z-.182,flat('#79e589',1.47))
 }
}

export function screenFrame(p,z){
 const graphite=finish('paint','#111829'),anodised=finish('bronze','#597182')
 for(const s of [-1,1]){
  const x=7.301*s
  box(p,.153,4.412,.919,x,20.89,z,graphite)
  box(p,.051,4.491,.961,x+.104*s,20.891,z,anodised)
  for(let j=0;j<13;j++)box(p,.08,.103,.398,x+.181*s,19.251+j*.276,z,graphite)
  for(let j=0;j<4;j++){
   const y=23.148+j*.613
   beam(p,[s*5,y,z],[s*4.39,y+.625,z],.063,anodised,6)
   beam(p,[s*4.39,y,z],[s*5,y+.625,z],.063,anodised,6)
  }
  beam(p,[s*4.394,22.918,z],[s*4.394,25.704,z],.088,graphite,6)
  box(p,1.422,.197,.778,s*4.712,23.182,z,anodised)
  box(p,14.721,.123,.961,0,20.89+2.121*s,z,graphite)
 }
}

// A single small, mipmapped sheet holds every block number on one side.
// Each exit also has a real lintel, a landing and two lit edge rails.
export function aisleFittings(p,section){
 const signs=[],nosings=[]
 const metal=finish('enamel','#647d8f'),post=finish('paint','#3c4f5b')
 const lamp=flat('#ffdfa8',1.418),ivory=finish('paint','#cdc6ab')
 function build(i,k,x,y,z){
  const number=String((k+1)*100+section*20+i+9)
  signs.push({x,y:y+1.293,z:z+.31,number})
  box(p,1.658,.336,.161,x,y+1.296,z+.208,post)
  box(p,1.552,.053,.138,x,y+1.073,z+.183,lamp)
  box(p,1.521,.047,.611,x,y+.016,z+.16,post)
  for(const s of [-1,1]){
   const a=x+s*.747
   box(p,.074,1.181,.12,a,y+.567,z+.158,metal)
   box(p,.034,.874,.032,a,y+.528,z+.233,lamp)
   box(p,.551,.048,.083,x+.455*s,y+.16,z+.192,post)
   if(quality){
    for(let j=2;j<=10;j+=2){
     const u=z-.666*j
     box(p,.045,.917,.052,x+s*.749,y+.561*j+.409,u,metal)
    }
   }
  }
  for(let j=5;j<=20;j++)nosings.push([x,y+.28*j+.006,z-.333*j+.35])
  box(p,.329,.074,.076,x,y+.178,z+.498,ivory)
 }
 function complete(){
  const cols=6,rows=Math.ceil(signs.length/cols)
  const m=canvasMat(cols*256,rows*64,g=>{
   g.textAlign='center';g.textBaseline='middle'
   for(const [index,{number}] of signs.entries()){
    const x=index%cols*256,y=Math.floor(index/cols)*64
    g.fillStyle='#0d243a';g.fillRect(x,y,256,64)
    g.fillStyle='#efcd83';g.fillRect(x+7,y+7,4,50)
    g.fillStyle='#f8f5eb';g.font='900 45px Arial';g.fillText(number,x+135,y+35)
    g.fillStyle='#90edc8';g.font='bold 24px Arial';g.fillText('ÇIKIŞ',x+52,y+34)
    g.lineWidth=5;g.strokeStyle='#90edc8'
    g.beginPath()
    g.moveTo(x+202,y+29);g.lineTo(x+219,y+43);g.lineTo(x+236,y+29)
    g.moveTo(x+219,y+43);g.lineTo(x+219,y+16)
    g.stroke()
   }
  })
  m.side=T.FrontSide
  m.onBeforeCompile=s=>{
   s.uniforms.counts={value:new T.Vector2(cols,rows)}
   s.vertexShader='uniform vec2 counts;\n'+s.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    vec2 cell=vec2(mod(float(gl_InstanceID),counts.x),counts.y-1.-floor(float(gl_InstanceID)/counts.x));
    vMapUv=(cell+uv*.992+.004)/counts;
   `)
  }
  const labels=new T.InstancedMesh(new T.PlaneGeometry(1.482,.334),m,signs.length)
  const matrix=new T.Matrix4()
  for(const [i,{x,y,z}] of signs.entries())labels.setMatrixAt(i,matrix.makeTranslation(x,y,z))
  p.add(labels)
  const stairs=new T.InstancedMesh(new T.BoxGeometry(1.532,.296,.344),new T.MeshLambertMaterial({color:'#546375'}),nosings.length)
  for(const [i,[x,y,z]] of nosings.entries())stairs.setMatrixAt(i,matrix.makeTranslation(x,y-.15,z-.164))
  p.add(stairs)
  const step=new T.InstancedMesh(new T.BoxGeometry(1.526,.041,.066),new T.MeshLambertMaterial({color:'#e1c58b'}),nosings.length)
  for(const [i,pos] of nosings.entries())step.setMatrixAt(i,matrix.makeTranslation(...pos))
  p.add(step)
 }
 return {build,complete}
}
