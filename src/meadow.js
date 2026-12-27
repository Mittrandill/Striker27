import {T,PI,group,quality,random,cos,sin} from './engine.js'
import {air,surfaceWeather} from './weather-surfaces.js'
import {GroundFlowers} from './foliage.js'

// Curved blades with a shaded root, a broad lower section and a folded
// tip. Instance transforms scatter one tuft at several heights and widths.
function tuft(){
 const v=[],rgb=[],n=[],idx=[]
 for(let j=0;j<[5,9,14][quality];j++){
  const a=j*2.4,r=.45*Math.sqrt(random(j+53)),h=.56+.44*random(j*17)
  const x=r*cos(a),z=r*sin(a)
  const b=a+.44+.8*random(j+136),w=.037+.041*random(j*41)
  const base=v.length/3
  for(const [t,side,value] of [[0,-1,.27],[0,1,.314],[.57,-.73,.79],[.57,.73,.89],[1,0,1.239]]){
   const curve=t*t*(.28+r)
   v.push(x+cos(a)*curve+cos(b)*side*w,t*h-.106*curve,z+sin(a)*curve+sin(b)*side*w)
   n.push(cos(a)*.38,.921,sin(a)*.38)
   rgb.push(value*1.031,value,value*.908)
  }
  for(const i of [0,1,2,2,1,3,2,3,4])idx.push(base+i)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
 g.setIndex(idx)
 return g
}
function stems(distance){
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x080d02})
 m.onBeforeCompile=s=>{
  s.uniforms.air=air;s.uniforms.weather=surfaceWeather
  s.uniforms.limitTuft={value:distance}
  s.vertexShader='uniform vec4 air,weather;uniform float limitTuft;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 seed=(modelMatrix*instanceMatrix[3]).xyz;
   float away=length(cameraPosition.xz-seed.xz);
   float fade=1.-smoothstep(limitTuft*.64,limitTuft,away);
   float wind=sin(dot(seed.xz,vec2(.968,.727))+air.x*2.4);
   float flutter=sin(dot(seed.xz,vec2(.14,.39))-air.x*1.47);
   float tip=position.y*position.y;
   transformed.x+=tip*(.14+air.y*.44)*(wind+.54*flutter);
   transformed.z+=tip*.31*air.y*flutter;
   transformed.y*=fade*(1.-.74*weather.y);
   transformed.y-=.43*(1.-fade);
   vColor.rgb*=mix(vec3(1.),vec3(1.25,.693,.443),air.z);
   vColor.rgb=mix(vColor.rgb,vec3(.68,.73,.77),weather.y*tip);
   vColor.rgb*=1.-.213*weather.x;
  `)
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   // Both sides of a thin blade use its upward-facing shading normal.
   normal*=faceDirection;
  `)
 }
 m.customProgramCacheKey=()=>'verge-vegetation'
 return m
}

const hue=new T.Color()
const grass=['#729337','#5f852a','#4d7225','#a9a442','#8aa03a','#8f993a','#a8ac42']
const stone=['#897158','#b39c79','#b39877','#807562','#856858','#ceb995']
const drawCell=18

// Chunking the scatter keeps farms, pens and woodland verges independent.
// A material and geometry are shared across all patches in the same set.
export class Meadow{
 constructor(){
  this.cells=new Map()
  this.distance=[16,26,36][quality]
 }
 cell(x,z){
  const a=Math.floor(x/drawCell),b=Math.floor(z/drawCell),key=b*2048+a
  if(!this.cells.has(key))this.cells.set(key,{x:(a+.5)*drawCell,z:(b+.5)*drawCell,herbs:[],gravel:[],flowers:new GroundFlowers()})
  return this.cells.get(key)
 }
 grass(x,y,z,size,width,angle,seed,flower){
  const cell=this.cell(x,z)
  const c=grass[Math.floor(seed*grass.length)%grass.length]
  cell.herbs.push(x,y,z,width,size,width*.796,angle,c)
  if(flower)cell.flowers.add(x,y+size*.638,z,.031+seed*.032,flower,.31)
 }
 stone(x,y,z,size,angle,seed){
  this.cell(x,z).gravel.push(x,y,z,size,size*.507,size*.816,angle,stone[Math.floor(seed*stone.length)%stone.length])
 }
 grow(parent){
  const blades=tuft(),m=stems(this.distance),pebble=new T.IcosahedronGeometry(1,0)
  const gravel=new T.MeshLambertMaterial({color:0xffffff})
  const pages=[],pose=new T.Matrix4(),size=new T.Vector3()
  function places(p,geometry,material,instances){
   if(!instances.length)return
   const batch=new T.InstancedMesh(geometry,material,instances.length/8)
   for(let i=0;i<instances.length;i+=8){
    const turn=pose.makeRotationY(instances[i+6])
    size.fromArray(instances,i+3)
    turn.scale(size).setPosition(instances[i],instances[i+1],instances[i+2])
    batch.setMatrixAt(i/8,turn)
    batch.setColorAt(i/8,hue.set(instances[i+7]))
   }
   batch.receiveShadow=true
   batch.computeBoundingSphere()
   p.add(batch)
  }
  for(const {x,z,herbs,gravel:rocks,flowers} of this.cells.values()){
   const p=group(parent)
   places(p,blades,m,herbs)
   places(p,pebble,gravel,rocks)
   flowers.draw(p)
   pages.push({x,z,p})
  }
  this.cells.clear()
  const range=(this.distance+drawCell*.72)**2
  return c=>{
   for(const {x,z,p} of pages)p.visible=(c.x-x)**2+(c.z-z)**2<range
  }
 }
}

export function farmMeadow(parent,map){
 const field=new Meadow()
 // A private seed keeps vegetation out of gameplay and career RNG streams.
 let state=34027
 const sample=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const flowers=['#f5f2cf','#d14424','#deb843','#8185b9','#f6e6aa']
 const count=[14300,36200,57900][quality]
 for(let j=0;j<count;j++){
  const x=386+sample()*117,z=-65.13-sample()*63
  if(x>434&&x<452&&z< -102&&z> -115||x>391&&x<409&&z< -108&&z> -122)continue
  const cover=map.cover(x,z)
  const roots=map.at(x,z,2),wheel=map.at(x,z,3)
  if(cover>.71||wheel>.46){
   if(sample()<.14&&wheel<.28&&roots<.72&&map.at(x,z,1)<.74)
    field.stone(x,-.001,z,.017+.055*sample(),2*PI*sample(),sample())
   continue
  }
  const patch=.5+.179*sin(.76*x+z*.626)+.26*cos(x*1.38-z*1.59)+.173*sin(.33*z+.129*x)
  const edge=cover>.083
  if(!edge&&sample()>.18+patch*.49)continue
  const pen=x<408&&z> -106||x<425.5&&z> -105&&z< -90
  const high=pen?.69:x>463&&z> -97?.54:1.06
  const height=(.06+.164*patch+.123*sample())*(1.-cover*.77)*high
  const blossom=height>.198&&sample()<(edge?.136:.055)
  field.grass(x,-.009,z,height,.12+.122*sample(),6.28*sample(),sample(),
   blossom?flowers[Math.floor(sample()*flowers.length)]:null)
 }
 // A dense fringe hides the change from the loam to the cut orchard grass.
 for(let i=0;i<6;i++)for(let k=0;k<3;k++){
  const a=465+i*6.09,b=-105.8-7.33*k
  for(let j=0;j<(quality?49:19);j++){
   const t=j*2.4,r=.746+sample()*.669
   field.grass(a+r*cos(t),-.006,b+r*sin(t),.078+.239*sample(),.157,t,sample(),
    sample()>.91?'#eeeadc':null)
  }
 }
 return field.grow(parent)
}
