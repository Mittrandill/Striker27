import {T,PI,group,box,beam,cyl,mesh,finish,batch,flat,quality} from './engine.js'
import {flattenShell} from './house-fabric.js'

const teal='#28807c',plum='#9d4634',walnut='#39281f',linen='#f1d5a5'
const bar=()=>finish('polished','#e6c495')
const grip=()=>finish('rubber','#233536')

function vestibule(q,x,full){
 const brand=finish('enamel','#df9943'),chrome=bar()
 const foot=finish('rubber','#48504b')
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const z=s*(1.395-i*.198),y=.422+i*.216
   box(q,1.531,.216,.198,x,y-.121,z,foot)
   box(q,1.545,.029,.045,x,y-.014,z+s*.087,brand)
   if(full)for(const a of [-1,1])box(q,1.435,.007,.013,x,y-.012,z+a*.041,chrome)
  }
  for(const a of [-1,1]){
   const u=x+.786*a
   box(q,.052,.531,.608,u,.597,s*1.242,foot)
   if(!full)continue
   beam(q,[u,1.029,1.329*s],[u,2.122,s*1.329],.019,chrome)
   for(const y of [1.029,2.122])beam(q,[u,y,1.329*s],[u+a*.086,y,s*1.329],.021,brand)
   beam(q,[u+s*.03,.866,.893*s],[u+s*.03,2.982,s*.893],.023,chrome)
  }
 }
 box(q,1.739,.094,1.871,x,.807,0,foot)
 for(let j=-3;j<=3;j++)box(q,1.709,.011,.019,x,.857,j*.224,grip())
}

function seat(q,x,s,d,upholstery){
 const z=s*.921
 const chrome=bar(),dark=grip()
 box(q,.261,.456,.432,x,1.073,z,dark)
 box(q,.474,.111,.767,x,1.303,z,upholstery,.035)
 const back=group(q,x-.232*d,1.672,z)
 back.rotation.z=d*.109
 box(back,.117,.776,.746,0,0,0,upholstery,.039)
 box(back,.144,.205,.698,0,.332,0,finish('weave',linen,2,2),.026)
 box(q,.476,.046,.055,x,1.511,s*.578,dark,.009)
 beam(q,[x+.117*d,1.304,s*.578],[x+.117*d,1.51,s*.578],.017,chrome,6)
 for(const a of [-.177,0,.177])box(back,.009,.543,.008,.062*d,-.051,a,dark)
}
function compartment(q,full){
 const table=finish('walnut','#dea976')
 for(const side of [-1,1]){
  const fabric=finish('weave',side<0?plum:teal,3,2)
  for(let i=-3;i<3;i++){
   const x=(i+.5)*1.28
   if(full)seat(q,x,side,i%2===0?1:-1,fabric)
   else box(q,.132,.827,.711,x,1.639,side*.921,fabric)
   if(i%2===0)box(q,.528,.062,.719,x+.64,1.635,side*.945,table)
  }
  for(const z of [.681,.986,1.251])box(q,7.739,.041,.04,0,2.971,z*side,bar())
  box(q,7.762,.071,.563,0,2.976,.964*side,finish('enamel','#6e5744'))
  for(let i=-3;i<=3;i++){
   const x=i*1.343
   beam(q,[x,2.987,.661*side],[x,3.292,1.33*side],.018,bar(),6)
   if(!full)continue
   const z=side*.522
   cyl(q,.018,.018,.279,x,2.907,z,grip(),6)
   mesh(q,new T.TorusGeometry(.079,.014,5,13),finish('enamel','#d29135'),x,2.714,z).rotation.y=PI/2
  }
  for(let i=-2;i<=2;i++){
   const x=i*2.838,z=.491*side
   box(q,2.599,.065,.203,x,3.257,z,grip())
   box(q,2.508,.049,.17,x,3.204,z,flat('#fff0c3',2.09)).castShadow=false
  }
 }
}

export function carriageRoom(p,direction,full){
 const q=group(p,direction*7.71)
 if(direction<0)q.rotation.y=PI
 const ivory=finish('enamel','#cfae83'),trim=finish('enamel',walnut)
 const floor=finish('rubber','#5d6157')
 box(q,8.428,.115,2.589,0,.794,0,floor)
 for(const s of [-1,1]){
  box(q,1.562,.115,2.589,s*6.727,.794,0,floor)
  vestibule(q,s*5.049,full)
  for(const x of [-4.117,4.117]){
   box(q,.071,1.587,.808,x,1.623,s*.91,trim)
   box(q,.083,1.331,.717,x,1.632,s*.91,ivory)
   box(q,.102,.086,.848,x,2.412,s*.91,trim)
   cyl(q,.027,.027,2.387,x,2.035,s*.501,bar(),8)
  }
 }
 box(q,.117,2.637,2.622,5.983,2.134,0,ivory)
 box(q,.045,2.031,.733,5.899,1.904,0,trim)
 box(q,.053,.802,.529,5.866,2.317,0,grip())
 box(q,.063,.061,.708,5.826,1.655,0,bar())
 box(q,.081,2.527,2.601,-7.384,2.084,0,ivory)
 box(q,.098,2.211,1.189,-7.313,2.003,0,trim)
 for(const s of [-1,1])box(q,.111,.979,.439,-7.256,2.332,.277*s,grip())
 box(q,14.652,.172,2.615,0,3.422,0,ivory)
 compartment(q,full)
 // Driver's partition, instrument shelf and windscreen defroster slots.
 box(q,.491,.966,2.509,7.113,1.333,0,trim)
 box(q,.546,.182,2.587,7.094,1.821,0,grip()).rotation.z=-.197
 for(let i=-5;i<=5;i++)box(q,.109,.023,.145,7.019,1.948,i*.17,flat(i%3?'#60af94':'#e29554',.773))
 if(full)seat(q,6.489,-1,1,finish('weave',teal))
}

// Give the passenger saloon its own reading lights. Apply after batching,
// keeping all colours, normal maps, light volumes and exterior shadows.
export function lightInside(q){
 flattenShell(q);batch(q)
 for(const item of q.children){
  const m=item.material
  if(!m||m.isMeshBasicMaterial)continue
  // Save the underlying shader before the lighting pass wraps shared
  // materials in the rest of the coach.
  const coat=m.clone(),key=m.customProgramCacheKey(),compile=m.onBeforeCompile
  coat.customProgramCacheKey=()=>key+'-carriage'
  coat.onBeforeCompile=function(shader,renderer){
   compile.call(this,shader,renderer)
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.714,.514,.316);
   `)
  }
  item.material=coat
  item.castShadow=quality>1
 }
}
