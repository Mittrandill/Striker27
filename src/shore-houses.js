import {T,PI,cos,sin,group,batch,beam,finish} from './engine.js'

// Measure a projecting bay from the window centres. A sash remains at
// its own depth when seen from the ferry, even on an angled frontage.
export function shoreJoinery(root,instances,{trim,lamps,roofs,windows,stonework}){
 const screens=[],fret=[],timber=[],eaves=[],brackets=group(root)
 const ivory='#f7ecd1',iron='#29414c',bronze='#a37041',oak='#754331'
 const post=finish('timber','#714734')
 function house(part,cast,x,y,z,w,h,d,angle,id,accent,shore){
  const front=-.5*d,edge=.5*w-.08
  const stained=id%4===1||id%4===2
  const wood=stained?(id%2?'#663728':'#22444e'):ivory
  const local=(u,v,t)=>[x+u*cos(angle)+t*sin(angle),y+v,z+t*cos(angle)-u*sin(angle)]
  const projects=id%3===0||id%5===3
  if(!shore){
   const span=w*(id%2?.74:.835)
   part(stonework,0,-1.823,front-.737,span,4.074,1.783,'#dccbb9')
   part(trim,0,.238,front-.793,span+.115,.143,1.866,ivory)
   for(const side of [-1,1]){
    part(trim,side*span*.478,.724,front-1.537,.16,1.017,.193,ivory)
    part(trim,side*span*.267,.941,front-1.53,span*.442,.083,.08,wood)
   }
   part(timber,0,1.318,front-.141,1.068,2.216,.25,accent)
   part(eaves,0,2.614,front-.462,1.721,.156,1.109,oak)
  }
  for(const s of [-1,1]){
   part(timber,s*edge,h*.5,front-.046,.151,h-.24,.144,wood)
   part(timber,s*edge,h*.5,d*.5,.143,h-.27,.135,wood)
   if(!shore)continue
   const pipe=s*(edge-.216)
   part(fret,pipe,h*.497,front-.124,.064,h*.97,.067,bronze)
   for(let j=0;j<3;j++)part(fret,pipe,.73+j*h*.32,front-.147,.11,.061,.088,iron)
  }
  part(eaves,0,h-.164,front-.241,w+.68,.173,.461,wood)
  part(timber,0,h-.309,front-.093,w+.381,.106,.274,ivory)
  if(shore){
   const n=Math.round(w/.406)
   for(let i=0;i<=n;i++){
    const u=w*(i/n-.5)
    part(fret,u,h-.344,front-.233,.11,.164,.361,wood)
   }
  }

  function bay(j){
   if(!projects||j===0||!shore&&j!==1)return 0
   const b=2.69*j,box=id%2?.829:1.051,wall=front-box
   const width=Math.min(w*.377,2.461)
   const cladding=id%2?accent:'#e7c699'
   part(timber,0,b+1.521,wall+box*.5,width,2.426,box+.047,cladding)
   part(eaves,0,b+.237,wall+box*.49,width+.161,.176,box+.261,wood)
   part(trim,0,b+.582,wall+box*.5,width+.088,.091,box+.113,ivory)
   for(const s of [-1,1]){
    const e=s*(width*.5-.073)
    part(timber,e,b+1.494,wall-.061,.109,2.396,.103,ivory)
    part(windows,s*width*.505,b+1.463,front-box*.532,box*.618,1.344,1,'#384f54',s*PI/2)
    part(fret,e,b+2.635,wall-.089,.207,.121,.24,wood)
    if(j===1){
     beam(brackets,local(e*.911,b-.473,front-.069),local(e*.911,b+.227,wall+.011),.098,post,5)
     beam(brackets,local(e*.911,b-.25,front-.073),local(e*.911,b+.198,wall+.164),.042,post,5)
    }
   }
   if(j===Math.round(h/2.69)-1||!shore){
    part(eaves,0,b+2.708,front-box*.548,width+.441,.193,box+.63,wood)
    part(roofs,0,b+2.79,front-box*.548,width+.497,.453,box+.711,'#a24c39')
   }
   return box
  }
  function window(u,v,face,width,lit){
   if(!shore)return
   part(timber,u,v-.797,face-.143,width+.386,.087,.224,wood)
   part(timber,u,v+.834,face-.143,width+.414,.069,.216,ivory)
   for(const s of [-1,1]){
    const at=u+s*(width*.5+.17)
    if(id%3!==1&&face===front)
     part(screens,at,v,face-.171,.236,1.49,1,accent,PI)
    if(face!==front){
     part(fret,u+s*width*.278,v,face-.17,.041,1.446,.063,ivory)
    }
   }
   if(!lit&&v>3.2&&id%4===1&&Math.abs(u)>.5){
    part(screens,u+.201*width,v,face-.199,width*.486,1.48,1,accent,PI)
   }
  }
  function balcony(j,span){
   const v=2.69*j+.842,f=front-1.061
   const count=Math.max(4,Math.floor(span*.53))
   for(let k=0;k<count;k++){
    const u=span*((k+.5)/count-.5)
    if(shore)for(const s of [-1,1]){
     const p=u+s*.194
     beam(brackets,local(p,v-.383,f),local(u,v-.06,f),.017,iron,4)
     beam(brackets,local(u,v-.06,f),local(p,v+.263,f),.017,iron,4)
    }
    part(fret,u,v-.081,f,.061,.118,.075,bronze)
   }
   if(shore&&id%3===1){
    const u=span*.284
    part(lamps,u,v+.723,front-.268,.112,.202,.107,'#ffca73')
    cast(u,v+.729,front-.467,1.502,2.923,.259,.647)
   }
  }
  return {bay,window,balcony}
 }
 function complete(){
  const shutter=new T.MeshLambertMaterial()
  shutter.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 slat;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nslat=uv;')
   s.fragmentShader='varying vec2 slat;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float frame=min(min(slat.x,1.-slat.x),6.*min(slat.y,1.-slat.y));
    float v=slat.y*18.;
    float edge=smoothstep(.034,.14,frame)*(1.-smoothstep(.37,1.33,fwidth(v)));
    diffuseColor.rgb*=mix(1.,.623+.62*smoothstep(.03,.84,fract(v)),edge);
   `)
  }
  instances(new T.PlaneGeometry(),screens,shutter)
  const cube=new T.BoxGeometry()
  instances(cube,timber,finish('clapboard','#ffffff',1,2))
  instances(cube,eaves,finish('timber','#ffffff',2,.48))
  instances(cube,fret,new T.MeshLambertMaterial())
  batch(brackets)
  brackets.traverse(o=>o.castShadow=false)
 }
 return {house,complete}
}
