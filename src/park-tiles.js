import {T,PI,scene,mesh,finish} from './engine.js'

// A glazed olive-leaf wind rose at the crossing. The pattern follows
// the colour and bevel of each little tessera in the scanned mosaic.
export function oliveMedallion(q){
 const stone=finish('tesserae','#fff9ec',3,3),m=stone.clone()
 m.customProgramCacheKey=()=>'park-rosette'
 m.onBeforeCompile=s=>{
  stone.onBeforeCompile(s)
  s.fragmentShader=s.fragmentShader.replace('// AWNING AND GROUND FINISH',`
   vec2 pq=(floor(vMapUv*16.)+.5)/24.-1.;
   float reach=length(pq),angle=atan(pq.x,pq.y);
   float branch=floor(angle*1.27323954+.5);
   float a=angle-branch*.78539816;
   vec2 leaf=vec2(cos(a),sin(a))*reach;
   vec3 copper=vec3(1.,.478,.138),green=vec3(.046,.32,.259),glaze=vec3(.042,.132,.173);
   float outer=step(.81,reach);
   vec3 pattern=mix(vec3(1.064,.97,.83),glaze,outer);
   if(reach>.87&&reach<.943)pattern=mod(floor(angle*12.7324),2.)==0.?copper:green;
   vec2 bud=leaf-vec2(.459,.011);
   float point=abs(bud.y)*1.03+.43*abs(bud.x)+.71*length(bud);
   if(point<.31)pattern=leaf.y<.02?green:glaze;
   if(abs(leaf.y)<.027&&reach<.763)pattern=copper;
   if(length(leaf-vec2(.423,.14))<.053)pattern=vec3(.792,.163,.061);
   if(reach<.208)pattern=reach<.092?copper:green;
   diffuseColor.rgb*=pattern;
  `)
 }
 mesh(q,new T.CircleGeometry(1.268,80).rotateX(-PI/2),m,0,.006,0,false)
 scene.userData.walkingFloors?.add(q.position.x,.006,q.position.z,2.015,2.015)
}
