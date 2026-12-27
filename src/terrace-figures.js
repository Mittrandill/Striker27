import * as T from 'three'

// Shared, articulated sections close to the camera. Every ring carries
// its own neutral pose and a separate offset for the raised-arm pose.
// Use the same coordinates as the distant crowd so the two agree.
export function nearFigure(){
 const geo=new T.InstancedBufferGeometry(),points=[],indices=[],lift=[],detail=[]
 const {sin,cos,PI}=Math
 function strip(part,n,rows){
  let first=points.length/3
  for(let row=0;row<rows.length;row++){
   const [x,y,z,w,r,light=1,up=0,out=0,forward=0]=rows[row]
   for(let i=0;i<n;i++){
    const side=sin(i*2*PI/n),face=cos(i*2*PI/n)
    // Lowered wrists run towards the pitch. Turning these sections back
    // upright as the arms rise keeps the forearms round in both poses.
    const bend=part===2&&up>.1?Math.min(.992,(up-.291)*3.15):0
    const dy=face*r*bend,dz=face*r*bend*.71
    points.push(x+side*w,y+dy,z+face*r-dz)
    lift.push(out,up-dy,forward+dz)
    detail.push(part,light*(.722+.291*face-.12*side))
    if(row){
     const a=first+i,b=first+(i+1)%n
     indices.push(a-n,b-n,a,b-n,b,a)
    }
   }
   first+=n
  }
 }
 for(const k of [-1,1]){
  const d=k*.096
  strip(0,6,[[d,0,.041,.082,.132,.39],[d,.051,.039,.079,.127,.69],[d,.078,0,.068,.079,.59],
   [d,.226,.053,.081,.096,1],[d,.434,0,.087,.124,.724]])
 }
 // Shirt folds, collar and neck.
 strip(1,10,[[0,.381,0,.192,.162,.63],[0,.431,0,.193,.152,.92],
  [0,.51,0,.171,.142,.79],[0,.636,0,.183,.146,.91],
  [0,.771,0,.211,.152,1],[0,.851,0,.224,.111,1.1],[0,.918,0,.089,.091,1.17]])
 strip(2,8,[[0,.857,0,.077,.088,.562],[0,.978,.021,.067,.082,.73]])
 strip(2,12,[[0,.923,.071,.041,.049,.48],[0,.956,.043,.087,.087,.77],
  [0,1.014,.027,.109,.114,.99],[0,1.074,.02,.107,.117,.958],
  [0,1.13,.011,.104,.113,1.047],[0,1.163,.006,.069,.096,.89]])
 strip(2,5,[[0,1.003,.128,.016,.014,.79],[0,1.017,.143,.02,.018,1.08],[0,1.073,.124,.014,.011,1.03]])
 // A separate crown, a side part and a short or long back layer.
 strip(3,12,[[0,1.089,.006,.119,.141,.69],[0,1.154,0,.127,.148,.95],
  [0,1.199,.008,.091,.104,1.23],[0,1.219,.014,.036,.038,1.42],[0,1.224,.018,0,0,1.44]])
 strip(6,8,[[0,1.082,.087,.067,.057,.65],[0,1.117,.083,.108,.074,1.05],[0,1.176,.065,.071,.074,1.22]])
 strip(7,8,[[0,.893,-.108,.101,.068,.61],[0,1.018,-.07,.124,.083,.77],[0,1.15,-.033,.116,.113,.97]])
 for(const k of [-1,1]){
  strip(2,5,[[k*.106,.983,.025,.009,.021,.74],[k*.11,1.021,.023,.021,.032,.87],[k*.107,1.046,.024,.011,.017,.94]])
  // Rounded sleeve cap, bent elbow, forearm, wrist and fist.
  const elbow=[.426,k*.079,.045],palm=[.799,k*.237,-.151]
  strip(1,7,[[k*.146,.892,0,.039,.064,1.19],[k*.195,.857,.007,.075,.099,1.15],
   [k*.221,.76,.019,.071,.086,1,.19,k*.038,.022],[k*.238,.656,.051,.067,.081,.886,...elbow]])
  strip(2,7,[[k*.232,.688,.053,.053,.071,.71,...elbow],
   [k*.24,.609,.067,.064,.069,.85,...elbow],
   [k*.199,.597,.161,.062,.076,.94,.615,k*.169,-.047],
   [k*.159,.601,.235,.044,.046,1,.749,k*.214,-.122]])
  strip(2,7,[[k*.171,.61,.209,.034,.044,.76,.732,k*.192,-.107],
   [k*.137,.62,.249,.056,.052,1.03,...palm],[k*.112,.632,.294,.043,.043,1.08,.821,k*.245,-.19],
   [k*.106,.64,.322,.017,.011,.91,.844,k*.255,-.229],[k*.109,.64,.324,0,0,.84,.845,k*.256,-.23]])
 }
 for(let i=0;i<=10;i++){
  const x=(i-5)*.085,base=points.length/3
  for(let j=0;j<3;j++){
   points.push(x,1.329+.174*x*x+.055*j,.134+.016*sin(i*1.96))
   lift.push(0,0,0)
   detail.push(4,1+.22*sin(i*1.96))
   if(i&&j){
    const a=base+j
    indices.push(a-4,a-1,a-3,a-3,a-1,a)
   }
  }
 }
 geo.setIndex(indices)
 for(const [id,array,n] of [['position',points,3],['lift',lift,3],['detail',detail,2]])geo.setAttribute(id,new T.Float32BufferAttribute(array,n))
 return geo
}

export function crowdShading(uniforms){
 return new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:`
   attribute vec3 seat,tint,variation,lift;
   attribute vec2 detail;
   uniform vec3 home,trim;
   uniform float clock,cheer,tension;
   varying vec3 cloth;
   varying vec4 printUV;
   varying vec3 style;
   void main(){
    float phase=variation.y*25.0+clock*(2.3+variation.x);
    float wave=sin(phase+seat.x*.13);
    float block=abs(seat.x)*.003+seat.y*.006;
    float joy=smoothstep(block,.98,cheer);
    float lean=tension*(1.-joy)*(.57+.43*variation.x);
    float scarf=step(.925-.18*joy,variation.z);
    float arms=max(scarf,max(smoothstep(.86,.99,variation.z+.08*wave),smoothstep(.08,.75,joy-.46*variation.x)*(.73+.27*variation.y)));
    float gesture=fract(variation.x*33.67);
    float which=variation.y>.5?1.:-1.;
    float opposite=step(.0,-position.x*which);
    // The two hands stay on the same scarf. Other spectators can clap,
    // salute with one arm or let both hands fall past the waist.
    if(scarf<.5&&gesture<.451)arms*=1.-opposite*.949;
    vec3 v=position+lift*arms;
    if(lift.y>.383&&scarf<.5){
     float reach=smoothstep(.428,.829,lift.y)*(1.-arms);
     float side=sign(position.x);
     if(gesture>.748){
      float clap=.5+.5*sin(phase*3.362);
      v.x-=side*reach*(.011+.067*clap);
      v.y+=reach*(.154+.054*clap);
     }else if(gesture<.236||gesture>.562){
      v.x+=side*reach*.108;
      v.z-=reach*.21;
      v.y-=reach*.224;
     }else{
      v.y+=.065*reach*(wave+.36*side);
      v.x+=side*reach*.031;
     }
    }
    float part=detail.x>5.5?3.:detail.x;
    vec3 pick=fract(variation.zyx*vec3(34.91,5.47,14.71));
    float cut=pick.x;
    bool head=part>1.5&&part<3.5&&position.y>.849;
    bool raised=part>3.5;
    if(head){
     if(part>2.5){
      if(detail.x==7.)v.y-=smoothstep(.568,.94,cut)*(.21+(pick.y-.5)*.185)*(1.-smoothstep(.833,1.135,position.y));
      if(detail.x==6.){
       v.x+=(variation.y-.5)*.082;
       v.y+=(variation.z-.5)*.045+v.x*(pick.y-.5)*.481;
      }
      v.y+=(position.y-1.089)*(variation.y-.5)*.723;
      v.xz*=.978+.133*pick.y;
      if(detail.x>=5.5&&cut<.237)v=vec3(0.,1.088,0.);
      if(cut<.148){v.y=mix(v.y,1.101,.47);v.xz*=.91;}
      if(detail.x==3.&&cut>.753)v.y+=.017*cos(47.*v.x-31.*v.z);
     }
     float jaw=1.-smoothstep(.916,1.09,position.y);
     v.x*=.864+.232*variation.z+.29*jaw*(variation.x-.5);
     v.y+=(v.y-.916)*(.217*variation.y-.105);
     v.z*=.91+.177*variation.x;
     float a=-.009*seat.x+.23*(pick.z-.5)+.152*wave;
     v.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*v.xz;
     v.y-=.117*v.z;
    }
    if(raised){
     v.y+=.031*wave*position.x;
     if(scarf<.5)v=vec3(0.);
    }
    float jump=joy*(.15+.15*sin(phase*2.4));
    // Longer stride below the hip. Keep boot soles on their own step.
    v.y+=.397*smoothstep(.076,.412,v.y);
    v.y*=.913+.164*variation.x;
    v.x*=.928+.148*variation.y;
    float liftX=arms*(.121*sin(phase)+.122*(variation.x-.5));
    v.x+=liftX*(raised?1.:min(1.,lift.y*1.374));
    float upper=max(0.,v.y-.73);
    v.z+=.074*variation.y+.175*upper*lean;
    v.y+=jump+(.024*wave-.073*lean)*upper;
    v.x+=v.y*(.029*wave+.044*joy*sin(phase*1.6));
    vec3 skin=mix(vec3(.109,.043,.027),vec3(.773,.433,.272),.053+.946*pow(pick.y,.684));
    vec3 hair=mix(vec3(.019,.013,.011),vec3(.292,.152,.068),pow(pick.z,3.));
    if(variation.y<.114)hair=mix(hair,vec3(.51,.449,.379),.68);
    if(cut<.148)hair=mix(hair,skin,.46);
    vec3 lower=mix(vec3(.014,.019,.037),vec3(.092,.137,.202),pick.z);
    vec3 c=part<.5?lower:part<1.5?tint:part<2.5?skin:part<3.5?hair:part<4.5?trim:home;
    float light=(.65+.374*position.y)*detail.y*(.842+.176*variation.y)*(1.-.328*smoothstep(6.,24.,seat.y));
    cloth=c*light;
    printUV=vec4(position.xy,part,variation.y);
    style=vec3(pick.x,joy*(.39+.606*variation.z)+lean*.363,position.z);
    if(head)printUV.w=fract(variation.z*9.732);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(seat+v,1.);
   }`,
  fragmentShader:`
   varying vec3 cloth;
   varying vec4 printUV;
   varying vec3 style;
   uniform vec3 home,trim;
   void main(){
    vec3 c=cloth;
    float part=floor(printUV.z+.5);
    vec2 p=printUV.xy;
    if(part==1.&&abs(p.x)<.19){
     float band=abs(p.y-.705);
     if(printUV.w>.71&&abs(p.x)<.055)c=mix(c,trim,.67);
     if(printUV.w<.23&&band<.048)c=mix(c,trim,.68);
     c*=.96+.071*sin(64.*p.x+5.*p.y);
     if(length(p-vec2(.081,.816))<.024)c=vec3(.876,.79,.574);
     float neck=p.y-.819-abs(p.x)*.72;
     if(neck>-.014)c=mix(c,trim,.412);
     if(neck>.005)c*=.369;
     if(p.y<.451)c*=.61;
    }
    if(part==2.&&p.y>.93&&abs(p.x)<.111&&style.z>.049){
     float f=printUV.w;
     float x=abs(p.x)-(.033+.017*f);
     float y=p.y-1.041-.013*fract(f*17.);
     float lip=p.y-.967-.017*fract(f*23.)-p.x*p.x*(3.2+style.y*1.81);
     float mouth=length(vec2(p.x,lip*(2.98-1.85*style.y)));
     float eye=length(vec2(x,y*1.61));
     float open=clamp(.095+style.y+step(.89,f)*.731,0.,1.);
     if(eye<.0171)c=mix(c,vec3(.778,.713,.631),.31);
     if(eye<.012+.004*f||abs(y-.024-.151*x)<.0054&&abs(x)<.021)c*=.124;
     if(mouth<.022+.009*fract(f*7.))c*=mix(vec3(.46,.21,.171),vec3(.127,.041,.032),open);
     if(style.x<.326&&p.y<.954+.57*abs(p.x))c*=.297;
     if(style.x<.211&&abs(lip-.014)<.009&&abs(p.x)<.037)c*=.331;
     c*=1.-.172*smoothstep(.076,.106,abs(p.x));
    }
    if(part>3.5){
     float seam=abs(p.y-.055-.174*p.x*p.x-1.329);
     if(seam<.015||abs(p.x)>.352)c=mix(c,home,.814);
     if(abs(p.x)>.386)c=mix(c,trim,.782);
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
}
