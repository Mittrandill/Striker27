// Rain surfaces reserve the opaque colour target's alpha for water coverage.
// Trace only wet pixels at reduced resolution. View-space projection handles
// both the chase camera and the off-centre phone camera.
export const reflections=`
 uniform sampler2D base,roof;
 uniform mat4 projection,world;
 uniform vec3 up;
 uniform vec2 rain;
 vec2 projectPoint(vec3 p){
  vec4 clip=projection*vec4(p,1.);
  return .5+.5*clip.xy/max(.0001,clip.w);
 }
 float difference(vec2 uv,vec3 p){
  float d=textureLod(depth,uv,0.).r;
  vec4 q=invProjection*vec4(0.,0.,d*2.-1.,1.);
  return q.z/q.w-p.z;
 }
 vec3 seed(vec2 cell){
  vec3 a=fract(cell.xyx*vec3(.1031,.103,.0973));
  a+=dot(a,a.yxz+33.33);
  return fract((a.xxy+a.yzz)*a.zyx);
 }
 // A short train of rings follows an impact. Centres and phase are anchored
 // to the pavement, so a camera turn never slides drops along the ground.
 vec2 rings(vec2 surface){
  vec3 k=seed(floor(surface));
  vec2 r=fract(surface)-(.29+.42*k.xy);
  float t=fract(rain.x*(.65+.53*k.x)+k.z);
  float d=length(r);
  float rim=d-.374*t;
  float a=sin(rim*81.)*exp(-rim*rim*684.)*(1.-smoothstep(.24,.84,t));
  return r*(a/max(.011,d));
 }
 vec4 trace(vec3 p,vec3 d){
  float range=min(42.,10.-1.93*p.z);
  float a=.037;
  for(int i=1;i<=STEPS;i++){
   float t=float(i)/float(STEPS);
   float b=.047+range*t*t;
   vec3 at=p+b*d;
   vec2 uv=projectPoint(at);
   if(at.z>=-.073||any(greaterThan(abs(uv-.5),vec2(.499))))break;
   float gap=difference(uv,at);
   if(gap>=0.){
    for(int j=0;j<4;j++){
     float m=.5*(a+b);
     vec3 q=p+m*d;
     if(difference(projectPoint(q),q)>=0.)b=m;else a=m;
    }
    at=p+b*d;
    uv=projectPoint(at);
    float residual=difference(uv,at);
    float w=1.-smoothstep(.116,.35-.025*p.z,residual);
    w*=1.-smoothstep(.38,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
    w*=smoothstep(.028,.153,b*dot(up,d));
    vec3 c=textureLod(base,uv,0.).rgb;
    return vec4(clamp(c,vec3(0.),vec3(3.8)),w);
   }
   a=b;
  }
  return vec4(0.);
 }
 void main(){
  vec3 p=viewPos(coords);
  float film=1.-texture2D(base,coords).a;
  vec3 wp=(world*vec4(p,1.)).xyz;
  gl_FragColor=vec4(0.);
  if(film<.024||p.z< -33.||abs(wp.y)>.26)return;
  if(texture2D(roof,(wp.xz+192.)/vec2(720.,384.)).r>.03)return;
  vec3 incident=normalize(p);
  float f=-dot(incident,up);
  if(f<.028||f>.97)return;
  vec2 ground=wp.xz;
  vec2 ripple=sin(ground*vec2(41.,62.)+ground.yx*23.)*.0019;
  if(rain.y>.02&&p.z> -16.){
   float fade=smoothstep(-16.,-3.,p.z);
   ripple+=.036*rain.y*fade*(rings(ground*2.85)+rings(ground*4.13+146.9));
  }
  vec3 n=normalize(vec3(ripple.x,1.,ripple.y)*mat3(world));
  vec4 reflected=trace(p,reflect(incident,n));
  float fresnel=.17+.76*pow(1.-f,3.45);
  reflected.a*=smoothstep(-33.,-16.,p.z)*fresnel;
  gl_FragColor=reflected;
 }
`
