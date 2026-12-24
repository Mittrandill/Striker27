(()=>{var m_=Object.defineProperty;var Xx=(n,e,t)=>e in n?m_(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var g_=(n,e)=>{for(var t in e)m_(n,t,{get:e[t],enumerable:!0})};var w0=(n,e,t)=>Xx(n,typeof e!="symbol"?e+"":e,t);var d0=(()=>{for(var n=new Uint8Array(128),e=0;e<64;e++)n[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var o=t.length,s=new Uint8Array((o-(t[o-1]=="=")-(t[o-2]=="="))*3/4|0),i=0,r=0;i<o;){var a=n[t.charCodeAt(i++)],f=n[t.charCodeAt(i++)],p=n[t.charCodeAt(i++)],c=n[t.charCodeAt(i++)];s[r++]=a<<2|f>>4,s[r++]=f<<4|p>>2,s[r++]=p<<6|c}return s}})();var H={};g_(H,{ACESFilmicToneMapping:()=>A$,AddEquation:()=>$i,AddOperation:()=>T$,AdditiveAnimationBlendMode:()=>Mu,AdditiveBlending:()=>ta,AgXToneMapping:()=>E$,AlphaFormat:()=>Xu,AlwaysCompare:()=>q$,AlwaysDepth:()=>o8,AlwaysStencilFunc:()=>Pd,AmbientLight:()=>b7,AnimationAction:()=>S7,AnimationClip:()=>jn,AnimationLoader:()=>Yd,AnimationMixer:()=>$a,AnimationObjectGroup:()=>cu,AnimationUtils:()=>PS,ArcCurve:()=>R8,ArrayCamera:()=>F8,ArrowHelper:()=>Au,AttachedBindMode:()=>bd,Audio:()=>T7,AudioAnalyser:()=>fu,AudioContext:()=>O2,AudioListener:()=>ru,AudioLoader:()=>su,AxesHelper:()=>Wu,BackSide:()=>To,BasicDepthPacking:()=>v$,BasicShadowMap:()=>Ix,BatchedMesh:()=>k8,Bone:()=>Fr,BooleanKeyframeTrack:()=>Es,Box2:()=>yu,Box3:()=>mt,Box3Helper:()=>Su,BoxGeometry:()=>yn,BoxHelper:()=>Ou,BufferAttribute:()=>y0,BufferGeometry:()=>c0,BufferGeometryLoader:()=>g7,ByteType:()=>Fu,Cache:()=>Bs,Camera:()=>aa,CameraHelper:()=>Tu,CanvasTexture:()=>Hs,CapsuleGeometry:()=>Y8,CatmullRomCurve3:()=>I8,CineonToneMapping:()=>H$,CircleGeometry:()=>J8,ClampToEdgeWrapping:()=>d3,Clock:()=>C7,Color:()=>ve,ColorKeyframeTrack:()=>B2,ColorManagement:()=>F0,CompressedArrayTexture:()=>Rd,CompressedCubeTexture:()=>Id,CompressedTexture:()=>da,CompressedTextureLoader:()=>Jd,ConeGeometry:()=>Z8,ConstantAlphaFactor:()=>m$,ConstantColorFactor:()=>x$,Controls:()=>Gu,CubeCamera:()=>L8,CubeReflectionMapping:()=>Os,CubeRefractionMapping:()=>yi,CubeTexture:()=>Er,CubeTextureLoader:()=>Zd,CubeUVReflectionMapping:()=>wa,CubicBezierCurve:()=>u2,CubicBezierCurve3:()=>M8,CubicInterpolant:()=>$7,CullFaceBack:()=>$d,CullFaceFront:()=>f$,CullFaceFrontBack:()=>Rx,CullFaceNone:()=>a$,Curve:()=>W3,CurvePath:()=>N8,CustomBlending:()=>p$,CustomToneMapping:()=>W$,CylinderGeometry:()=>mi,Cylindrical:()=>$u,Data3DTexture:()=>f2,DataArrayTexture:()=>sa,DataTexture:()=>Fo,DataTextureLoader:()=>g2,DataUtils:()=>Pa,DecrementStencilOp:()=>nB,DecrementWrapStencilOp:()=>iB,DefaultLoadingManager:()=>u6,DepthFormat:()=>Br,DepthStencilFormat:()=>Sr,DepthTexture:()=>Lr,DetachedBindMode:()=>L$,DirectionalLight:()=>Ci,DirectionalLightHelper:()=>Cu,DiscreteInterpolant:()=>w7,DodecahedronGeometry:()=>e7,DoubleSide:()=>Yt,DstAlphaFactor:()=>$$,DstColorFactor:()=>y$,DynamicCopyUsage:()=>yB,DynamicDrawUsage:()=>UB,DynamicReadUsage:()=>hB,EdgesGeometry:()=>t7,EllipseCurve:()=>ua,EqualCompare:()=>R$,EqualDepth:()=>s8,EqualStencilFunc:()=>pB,EquirectangularReflectionMapping:()=>Cr,EquirectangularRefractionMapping:()=>n2,Euler:()=>No,EventDispatcher:()=>R3,ExtrudeGeometry:()=>o7,FileLoader:()=>_3,Float16BufferAttribute:()=>Hd,Float32BufferAttribute:()=>Me,FloatType:()=>wo,Fog:()=>v8,FogExp2:()=>V8,FramebufferTexture:()=>Qd,FrontSide:()=>$n,Frustum:()=>bn,GLBufferAttribute:()=>Uu,GLSL1:()=>PB,GLSL3:()=>xd,GreaterCompare:()=>I$,GreaterDepth:()=>r8,GreaterEqualCompare:()=>j$,GreaterEqualDepth:()=>i8,GreaterEqualStencilFunc:()=>uB,GreaterStencilFunc:()=>DB,GridHelper:()=>mu,Group:()=>yo,HalfFloatType:()=>G3,HemisphereLight:()=>Ua,HemisphereLightHelper:()=>Bu,IcosahedronGeometry:()=>n7,ImageBitmapLoader:()=>T2,ImageLoader:()=>kr,ImageUtils:()=>E8,IncrementStencilOp:()=>oB,IncrementWrapStencilOp:()=>sB,InstancedBufferAttribute:()=>A3,InstancedBufferGeometry:()=>ha,InstancedInterleavedBuffer:()=>uu,InstancedMesh:()=>Bi,Int16BufferAttribute:()=>Od,Int32BufferAttribute:()=>Sd,Int8BufferAttribute:()=>gd,IntType:()=>E7,InterleavedBuffer:()=>Ss,InterleavedBufferAttribute:()=>In,Interpolant:()=>Ws,InterpolateDiscrete:()=>Hr,InterpolateLinear:()=>Ar,InterpolateSmooth:()=>Jp,InvertStencilOp:()=>rB,KeepStencilOp:()=>_r,KeyframeTrack:()=>E3,LOD:()=>X8,LatheGeometry:()=>$2,Layers:()=>ia,LessCompare:()=>Q$,LessDepth:()=>n8,LessEqualCompare:()=>qu,LessEqualDepth:()=>gr,LessEqualStencilFunc:()=>cB,LessStencilFunc:()=>fB,Light:()=>qn,LightProbe:()=>B7,Line:()=>I3,Line3:()=>bu,LineBasicMaterial:()=>ro,LineCurve:()=>U2,LineCurve3:()=>j8,LineDashedMaterial:()=>h7,LineLoop:()=>ca,LineSegments:()=>U3,LinearFilter:()=>ct,LinearInterpolant:()=>x2,LinearMipMapLinearFilter:()=>Nx,LinearMipMapNearestFilter:()=>qx,LinearMipmapLinearFilter:()=>S3,LinearMipmapNearestFilter:()=>xr,LinearSRGBColorSpace:()=>kt,LinearToneMapping:()=>O$,LinearTransfer:()=>E2,Loader:()=>bo,LoaderUtils:()=>mn,LoadingManager:()=>m2,LoopOnce:()=>z$,LoopPingPong:()=>V$,LoopRepeat:()=>F$,LuminanceAlphaFormat:()=>Qu,LuminanceFormat:()=>Ku,MOUSE:()=>Kx,Material:()=>Ct,MaterialLoader:()=>m7,MathUtils:()=>Yu,Matrix2:()=>wu,Matrix3:()=>P0,Matrix4:()=>s0,MaxEquation:()=>u$,Mesh:()=>R0,MeshBasicMaterial:()=>vt,MeshDepthMaterial:()=>c2,MeshDistanceMaterial:()=>D2,MeshLambertMaterial:()=>l3,MeshMatcapMaterial:()=>_7,MeshNormalMaterial:()=>l7,MeshPhongMaterial:()=>u7,MeshPhysicalMaterial:()=>Yo,MeshStandardMaterial:()=>Zt,MeshToonMaterial:()=>U7,MinEquation:()=>d$,MirroredRepeatWrapping:()=>Tr,MixOperation:()=>C$,MultiplyBlending:()=>yd,MultiplyOperation:()=>S2,NearestFilter:()=>St,NearestMipMapLinearFilter:()=>jx,NearestMipMapNearestFilter:()=>Mx,NearestMipmapLinearFilter:()=>wi,NearestMipmapNearestFilter:()=>H2,NeutralToneMapping:()=>G$,NeverCompare:()=>K$,NeverDepth:()=>t8,NeverStencilFunc:()=>aB,NoBlending:()=>ms,NoColorSpace:()=>hn,NoToneMapping:()=>gs,NormalAnimationBlendMode:()=>V7,NormalBlending:()=>Pr,NotEqualCompare:()=>M$,NotEqualDepth:()=>a8,NotEqualStencilFunc:()=>dB,NumberKeyframeTrack:()=>Mn,Object3D:()=>I0,ObjectLoader:()=>nu,ObjectSpaceNormalMap:()=>k$,OctahedronGeometry:()=>P2,OneFactor:()=>l$,OneMinusConstantAlphaFactor:()=>g$,OneMinusConstantColorFactor:()=>B$,OneMinusDstAlphaFactor:()=>w$,OneMinusDstColorFactor:()=>b$,OneMinusSrcAlphaFactor:()=>e8,OneMinusSrcColorFactor:()=>h$,OrthographicCamera:()=>Rn,PCFShadowMap:()=>zu,PCFSoftShadowMap:()=>A7,PMREMGenerator:()=>Gr,Path:()=>vr,PerspectiveCamera:()=>bt,Plane:()=>K3,PlaneGeometry:()=>u3,PlaneHelper:()=>Hu,PointLight:()=>_a,PointLightHelper:()=>xu,Points:()=>Da,PointsMaterial:()=>Vr,PolarGridHelper:()=>gu,PolyhedronGeometry:()=>gi,PositionalAudio:()=>au,PropertyBinding:()=>tt,PropertyMixer:()=>O7,QuadraticBezierCurve:()=>l2,QuadraticBezierCurve3:()=>_2,Quaternion:()=>Ut,QuaternionKeyframeTrack:()=>Pn,QuaternionLinearInterpolant:()=>y7,RED_GREEN_RGTC2_Format:()=>A8,RED_RGTC1_Format:()=>Iu,REVISION:()=>kx,RGBADepthPacking:()=>X$,RGBAFormat:()=>Co,RGBAIntegerFormat:()=>F7,RGBA_ASTC_10x10_Format:()=>g8,RGBA_ASTC_10x5_Format:()=>x8,RGBA_ASTC_10x6_Format:()=>B8,RGBA_ASTC_10x8_Format:()=>m8,RGBA_ASTC_12x10_Format:()=>C8,RGBA_ASTC_12x12_Format:()=>T8,RGBA_ASTC_4x4_Format:()=>l8,RGBA_ASTC_5x4_Format:()=>_8,RGBA_ASTC_5x5_Format:()=>h8,RGBA_ASTC_6x5_Format:()=>$8,RGBA_ASTC_6x6_Format:()=>w8,RGBA_ASTC_8x5_Format:()=>y8,RGBA_ASTC_8x6_Format:()=>b8,RGBA_ASTC_8x8_Format:()=>P8,RGBA_BPTC_Format:()=>J4,RGBA_ETC2_EAC_Format:()=>U8,RGBA_PVRTC_2BPPV1_Format:()=>D8,RGBA_PVRTC_4BPPV1_Format:()=>c8,RGBA_S3TC_DXT1_Format:()=>q4,RGBA_S3TC_DXT3_Format:()=>N4,RGBA_S3TC_DXT5_Format:()=>Y4,RGBDepthPacking:()=>Jx,RGBFormat:()=>ku,RGBIntegerFormat:()=>Yx,RGB_BPTC_SIGNED_Format:()=>O8,RGB_BPTC_UNSIGNED_Format:()=>S8,RGB_ETC1_Format:()=>d8,RGB_ETC2_Format:()=>u8,RGB_PVRTC_2BPPV1_Format:()=>p8,RGB_PVRTC_4BPPV1_Format:()=>f8,RGB_S3TC_DXT1_Format:()=>j4,RGDepthPacking:()=>Zx,RGFormat:()=>Ru,RGIntegerFormat:()=>z7,RawShaderMaterial:()=>d7,Ray:()=>bi,Raycaster:()=>lu,RectAreaLight:()=>P7,RedFormat:()=>ya,RedIntegerFormat:()=>A2,ReinhardToneMapping:()=>S$,RenderTarget:()=>G8,RepeatWrapping:()=>qo,ReplaceStencilOp:()=>tB,ReverseSubtractEquation:()=>D$,RingGeometry:()=>s7,SIGNED_RED_GREEN_RGTC2_Format:()=>W8,SIGNED_RED_RGTC1_Format:()=>H8,SRGBColorSpace:()=>J0,SRGBTransfer:()=>pt,Scene:()=>fa,ShaderChunk:()=>m0,ShaderLib:()=>_n,ShaderMaterial:()=>Xt,ShadowMaterial:()=>D7,Shape:()=>Ts,ShapeGeometry:()=>i7,ShapePath:()=>Eu,ShapeUtils:()=>Qn,ShortType:()=>Vu,Skeleton:()=>xi,SkeletonHelper:()=>H7,SkinnedMesh:()=>Pi,Source:()=>xs,Sphere:()=>gt,SphereGeometry:()=>As,Spherical:()=>hu,SphericalHarmonics3:()=>x7,SplineCurve:()=>h2,SpotLight:()=>la,SpotLightHelper:()=>Pu,Sprite:()=>pa,SpriteMaterial:()=>zr,SrcAlphaFactor:()=>Zp,SrcAlphaSaturateFactor:()=>P$,SrcColorFactor:()=>_$,StaticCopyUsage:()=>wB,StaticDrawUsage:()=>i2,StaticReadUsage:()=>_B,StereoCamera:()=>iu,StreamCopyUsage:()=>bB,StreamDrawUsage:()=>lB,StreamReadUsage:()=>$B,StringKeyframeTrack:()=>Gs,SubtractEquation:()=>c$,SubtractiveBlending:()=>wd,TOUCH:()=>Qx,TangentSpaceNormalMap:()=>Ti,TetrahedronGeometry:()=>r7,Texture:()=>Ht,TextureLoader:()=>Bn,TextureUtils:()=>HO,TorusGeometry:()=>a7,TorusKnotGeometry:()=>f7,Triangle:()=>kn,TriangleFanDrawMode:()=>ba,TriangleStripDrawMode:()=>W2,TrianglesDrawMode:()=>ju,TubeGeometry:()=>p7,UVMapping:()=>W7,Uint16BufferAttribute:()=>Wr,Uint32BufferAttribute:()=>p2,Uint8BufferAttribute:()=>Cd,Uint8ClampedBufferAttribute:()=>Td,Uniform:()=>Du,UniformsGroup:()=>du,UniformsLib:()=>Ne,UniformsUtils:()=>e6,UnsignedByteType:()=>Q3,UnsignedInt248Type:()=>Or,UnsignedInt5999Type:()=>vu,UnsignedIntType:()=>wn,UnsignedShort4444Type:()=>G7,UnsignedShort5551Type:()=>L7,UnsignedShortType:()=>oa,VSMShadowMap:()=>Xn,Vector2:()=>ge,Vector3:()=>v,Vector4:()=>S0,VectorKeyframeTrack:()=>xn,VideoTexture:()=>Kd,WebGL3DRenderTarget:()=>md,WebGLArrayRenderTarget:()=>Bd,WebGLCoordinateSystem:()=>Kn,WebGLCubeRenderTarget:()=>z8,WebGLMultipleRenderTargets:()=>Lu,WebGLRenderTarget:()=>Jt,WebGLRenderer:()=>d2,WebGLUtils:()=>r6,WebGPUCoordinateSystem:()=>r2,WireframeGeometry:()=>c7,WrapAroundEnding:()=>s2,ZeroCurvatureEnding:()=>wr,ZeroFactor:()=>U$,ZeroSlopeEnding:()=>yr,ZeroStencilOp:()=>eB,createCanvasElement:()=>Y$});var kx="170",Kx={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qx={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},a$=0,$d=1,f$=2,Rx=3,Ix=0,zu=1,A7=2,Xn=3,$n=0,To=1,Yt=2,ms=0,Pr=1,ta=2,wd=3,yd=4,p$=5,$i=100,c$=101,D$=102,d$=103,u$=104,U$=200,l$=201,_$=202,h$=203,Zp=204,e8=205,$$=206,w$=207,y$=208,b$=209,P$=210,x$=211,B$=212,m$=213,g$=214,t8=0,o8=1,n8=2,gr=3,s8=4,i8=5,r8=6,a8=7,S2=0,C$=1,T$=2,gs=0,O$=1,S$=2,H$=3,A$=4,W$=5,E$=6,G$=7,bd="attached",L$="detached",W7=300,Os=301,yi=302,Cr=303,n2=304,wa=306,qo=1e3,d3=1001,Tr=1002,St=1003,H2=1004,Mx=1004,wi=1005,jx=1005,ct=1006,xr=1007,qx=1007,S3=1008,Nx=1008,Q3=1009,Fu=1010,Vu=1011,oa=1012,E7=1013,wn=1014,wo=1015,G3=1016,G7=1017,L7=1018,Or=1020,vu=35902,Xu=1021,ku=1022,Co=1023,Ku=1024,Qu=1025,Br=1026,Sr=1027,ya=1028,A2=1029,Ru=1030,z7=1031,Yx=1032,F7=1033,j4=33776,q4=33777,N4=33778,Y4=33779,f8=35840,p8=35841,c8=35842,D8=35843,d8=36196,u8=37492,U8=37496,l8=37808,_8=37809,h8=37810,$8=37811,w8=37812,y8=37813,b8=37814,P8=37815,x8=37816,B8=37817,m8=37818,g8=37819,C8=37820,T8=37821,J4=36492,O8=36494,S8=36495,Iu=36283,H8=36284,A8=36285,W8=36286,z$=2200,F$=2201,V$=2202,Hr=2300,Ar=2301,Jp=2302,wr=2400,yr=2401,s2=2402,V7=2500,Mu=2501,ju=0,W2=1,ba=2,v$=3200,X$=3201,Jx=3202,Zx=3203,Ti=0,k$=1,hn="",J0="srgb",kt="srgb-linear",E2="linear",pt="srgb",eB=0,_r=7680,tB=7681,oB=7682,nB=7683,sB=34055,iB=34056,rB=5386,aB=512,fB=513,pB=514,cB=515,DB=516,dB=517,uB=518,Pd=519,K$=512,Q$=513,R$=514,qu=515,I$=516,M$=517,j$=518,q$=519,i2=35044,UB=35048,lB=35040,_B=35045,hB=35049,$B=35041,wB=35046,yB=35050,bB=35042,PB="100",xd="300 es",Kn=2e3,r2=2001,R3=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[e]===void 0&&(o[e]=[]),o[e].indexOf(t)===-1&&o[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let o=this._listeners;return o[e]!==void 0&&o[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let i=s.indexOf(t);i!==-1&&s.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let o=this._listeners[e.type];if(o!==void 0){e.target=this;let s=o.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,e);e.target=null}}},Go=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],C_=1234567,mr=Math.PI/180,na=180/Math.PI;function H3(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Go[n&255]+Go[n>>8&255]+Go[n>>16&255]+Go[n>>24&255]+"-"+Go[e&255]+Go[e>>8&255]+"-"+Go[e>>16&15|64]+Go[e>>24&255]+"-"+Go[t&63|128]+Go[t>>8&255]+"-"+Go[t>>16&255]+Go[t>>24&255]+Go[o&255]+Go[o>>8&255]+Go[o>>16&255]+Go[o>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function xB(n,e,t,o,s){return o+(n-e)*(s-o)/(t-e)}function BB(n,e,t){return n!==e?(t-n)/(e-n):0}function Z4(n,e,t){return(1-t)*n+t*e}function mB(n,e,t,o){return Z4(n,e,1-Math.exp(-t*o))}function gB(n,e=1){return e-Math.abs(Nu(n,e*2)-e)}function CB(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function TB(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function OB(n,e){return n+Math.floor(Math.random()*(e-n+1))}function SB(n,e){return n+Math.random()*(e-n)}function HB(n){return n*(.5-Math.random())}function AB(n){n!==void 0&&(C_=n);let e=C_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function WB(n){return n*mr}function EB(n){return n*na}function GB(n){return(n&n-1)===0&&n!==0}function LB(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zB(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function FB(n,e,t,o,s){let i=Math.cos,r=Math.sin,a=i(t/2),f=r(t/2),p=i((e+o)/2),c=r((e+o)/2),D=i((e-o)/2),d=r((e-o)/2),u=i((o-e)/2),U=r((o-e)/2);switch(s){case"XYX":n.set(a*c,f*D,f*d,a*p);break;case"YZY":n.set(f*d,a*c,f*D,a*p);break;case"ZXZ":n.set(f*D,f*d,a*c,a*p);break;case"XZX":n.set(a*c,f*U,f*u,a*p);break;case"YXY":n.set(f*u,a*c,f*U,a*p);break;case"ZYZ":n.set(f*U,f*u,a*c,a*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function O0(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Yu={DEG2RAD:mr,RAD2DEG:na,generateUUID:H3,clamp:Lt,euclideanModulo:Nu,mapLinear:xB,inverseLerp:BB,lerp:Z4,damp:mB,pingpong:gB,smoothstep:CB,smootherstep:TB,randInt:OB,randFloat:SB,randFloatSpread:HB,seededRandom:AB,degToRad:WB,radToDeg:EB,isPowerOfTwo:GB,ceilPowerOfTwo:LB,floorPowerOfTwo:zB,setQuaternionFromProperEuler:FB,normalize:O0,denormalize:jo},ge=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,o=this.y,s=e.elements;return this.x=s[0]*t+s[3]*o+s[6],this.y=s[1]*t+s[4]*o+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let o=this.dot(e)/t;return Math.acos(Lt(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,o=this.y-e.y;return t*t+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let o=Math.cos(t),s=Math.sin(t),i=this.x-e.x,r=this.y-e.y;return this.x=i*o-r*s+e.x,this.y=i*s+r*o+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},P0=class n{constructor(e,t,o,s,i,r,a,f,p){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,o,s,i,r,a,f,p)}set(e,t,o,s,i,r,a,f,p){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=i,c[5]=f,c[6]=o,c[7]=r,c[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],this}extractBasis(e,t,o){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let o=e.elements,s=t.elements,i=this.elements,r=o[0],a=o[3],f=o[6],p=o[1],c=o[4],D=o[7],d=o[2],u=o[5],U=o[8],_=s[0],l=s[3],h=s[6],$=s[1],w=s[4],y=s[7],x=s[2],B=s[5],P=s[8];return i[0]=r*_+a*$+f*x,i[3]=r*l+a*w+f*B,i[6]=r*h+a*y+f*P,i[1]=p*_+c*$+D*x,i[4]=p*l+c*w+D*B,i[7]=p*h+c*y+D*P,i[2]=d*_+u*$+U*x,i[5]=d*l+u*w+U*B,i[8]=d*h+u*y+U*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],o=e[1],s=e[2],i=e[3],r=e[4],a=e[5],f=e[6],p=e[7],c=e[8];return t*r*c-t*a*p-o*i*c+o*a*f+s*i*p-s*r*f}invert(){let e=this.elements,t=e[0],o=e[1],s=e[2],i=e[3],r=e[4],a=e[5],f=e[6],p=e[7],c=e[8],D=c*r-a*p,d=a*f-c*i,u=p*i-r*f,U=t*D+o*d+s*u;if(U===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/U;return e[0]=D*_,e[1]=(s*p-c*o)*_,e[2]=(a*o-s*r)*_,e[3]=d*_,e[4]=(c*t-s*f)*_,e[5]=(s*i-a*t)*_,e[6]=u*_,e[7]=(o*f-p*t)*_,e[8]=(r*t-o*i)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,o,s,i,r,a){let f=Math.cos(i),p=Math.sin(i);return this.set(o*f,o*p,-o*(f*r+p*a)+r+e,-s*p,s*f,-s*(-p*r+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(HD.makeScale(e,t)),this}rotate(e){return this.premultiply(HD.makeRotation(-e)),this}translate(e,t){return this.premultiply(HD.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,o,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,o=e.elements;for(let s=0;s<9;s++)if(t[s]!==o[s])return!1;return!0}fromArray(e,t=0){for(let o=0;o<9;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){let o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e}clone(){return new this.constructor().fromArray(this.elements)}},HD=new P0;function N$(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var VB={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function N1(n,e){return new VB[n](e)}function a2(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y$(){let n=a2("canvas");return n.style.display="block",n}var T_={};function R4(n){n in T_||(T_[n]=!0,console.warn(n))}function vB(n,e,t){return new Promise(function(o,s){function i(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(i,t);break;default:o()}}setTimeout(i,t)})}function XB(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kB(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var F0={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=Z1(n.r),n.g=Z1(n.g),n.b=Z1(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hn?E2:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Z1(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var O_=[.64,.33,.3,.6,.15,.06],S_=[.2126,.7152,.0722],H_=[.3127,.329],A_=new P0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W_=new P0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);F0.define({[kt]:{primaries:O_,whitePoint:H_,transfer:E2,toXYZ:A_,fromXYZ:W_,luminanceCoefficients:S_,workingColorSpaceConfig:{unpackColorSpace:J0},outputColorSpaceConfig:{drawingBufferColorSpace:J0}},[J0]:{primaries:O_,whitePoint:H_,transfer:pt,toXYZ:A_,fromXYZ:W_,luminanceCoefficients:S_,outputColorSpaceConfig:{drawingBufferColorSpace:J0}}});var A1,E8=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{A1===void 0&&(A1=a2("canvas")),A1.width=e.width,A1.height=e.height;let o=A1.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),t=A1}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=a2("canvas");t.width=e.width,t.height=e.height;let o=t.getContext("2d");o.drawImage(e,0,0,e.width,e.height);let s=o.getImageData(0,0,e.width,e.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=Cs(i[r]/255)*255;return o.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let o=0;o<t.length;o++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[o]=Math.floor(Cs(t[o]/255)*255):t[o]=Cs(t[o]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},KB=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:KB++}),this.uuid=H3(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let o={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?i.push(AD(s[r].image)):i.push(AD(s[r]))}else i=AD(s);o.url=i}return t||(e.images[this.uuid]=o),o}};function AD(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?E8.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var QB=0,Ht=class n extends R3{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,o=d3,s=d3,i=ct,r=S3,a=Co,f=Q3,p=n.DEFAULT_ANISOTROPY,c=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:QB++}),this.uuid=H3(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=o,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=p,this.format=a,this.internalFormat=null,this.type=f,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new P0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let o={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),t||(e.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W7)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case d3:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case d3:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=W7;Ht.DEFAULT_ANISOTROPY=1;var S0=class n{constructor(e=0,t=0,o=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=o,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,o,s){return this.x=e,this.y=t,this.z=o,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,o=this.y,s=this.z,i=this.w,r=e.elements;return this.x=r[0]*t+r[4]*o+r[8]*s+r[12]*i,this.y=r[1]*t+r[5]*o+r[9]*s+r[13]*i,this.z=r[2]*t+r[6]*o+r[10]*s+r[14]*i,this.w=r[3]*t+r[7]*o+r[11]*s+r[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,o,s,i,f=e.elements,p=f[0],c=f[4],D=f[8],d=f[1],u=f[5],U=f[9],_=f[2],l=f[6],h=f[10];if(Math.abs(c-d)<.01&&Math.abs(D-_)<.01&&Math.abs(U-l)<.01){if(Math.abs(c+d)<.1&&Math.abs(D+_)<.1&&Math.abs(U+l)<.1&&Math.abs(p+u+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(p+1)/2,y=(u+1)/2,x=(h+1)/2,B=(c+d)/4,P=(D+_)/4,g=(U+l)/4;return w>y&&w>x?w<.01?(o=0,s=.707106781,i=.707106781):(o=Math.sqrt(w),s=B/o,i=P/o):y>x?y<.01?(o=.707106781,s=0,i=.707106781):(s=Math.sqrt(y),o=B/s,i=g/s):x<.01?(o=.707106781,s=.707106781,i=0):(i=Math.sqrt(x),o=P/i,s=g/i),this.set(o,s,i,t),this}let $=Math.sqrt((l-U)*(l-U)+(D-_)*(D-_)+(d-c)*(d-c));return Math.abs($)<.001&&($=1),this.x=(l-U)/$,this.y=(D-_)/$,this.z=(d-c)/$,this.w=Math.acos((p+u+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this.z=e.z+(t.z-e.z)*o,this.w=e.w+(t.w-e.w)*o,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},G8=class extends R3{constructor(e=1,t=1,o={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new S0(0,0,e,t),this.scissorTest=!1,this.viewport=new S0(0,0,e,t);let s={width:e,height:t,depth:1};o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},o);let i=new Ht(s,o.mapping,o.wrapS,o.wrapT,o.magFilter,o.minFilter,o.format,o.type,o.anisotropy,o.colorSpace);i.flipY=!1,i.generateMipmaps=o.generateMipmaps,i.internalFormat=o.internalFormat,this.textures=[];let r=o.count;for(let a=0;a<r;a++)this.textures[a]=i.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.depthTexture=o.depthTexture,this.samples=o.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,o=1){if(this.width!==e||this.height!==t||this.depth!==o){this.width=e,this.height=t,this.depth=o;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=o;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let o=0,s=e.textures.length;o<s;o++)this.textures[o]=e.textures[o].clone(),this.textures[o].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends G8{constructor(e=1,t=1,o={}){super(e,t,o),this.isWebGLRenderTarget=!0}},sa=class extends Ht{constructor(e=null,t=1,o=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:o,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=d3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Bd=class extends Jt{constructor(e=1,t=1,o=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=o,this.texture=new sa(null,e,t,o),this.texture.isRenderTargetTexture=!0}},f2=class extends Ht{constructor(e=null,t=1,o=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:o,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=d3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=class extends Jt{constructor(e=1,t=1,o=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=o,this.texture=new f2(null,e,t,o),this.texture.isRenderTargetTexture=!0}},Ut=class{constructor(e=0,t=0,o=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=o,this._w=s}static slerpFlat(e,t,o,s,i,r,a){let f=o[s+0],p=o[s+1],c=o[s+2],D=o[s+3],d=i[r+0],u=i[r+1],U=i[r+2],_=i[r+3];if(a===0){e[t+0]=f,e[t+1]=p,e[t+2]=c,e[t+3]=D;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=U,e[t+3]=_;return}if(D!==_||f!==d||p!==u||c!==U){let l=1-a,h=f*d+p*u+c*U+D*_,$=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let x=Math.sqrt(w),B=Math.atan2(x,h*$);l=Math.sin(l*B)/x,a=Math.sin(a*B)/x}let y=a*$;if(f=f*l+d*y,p=p*l+u*y,c=c*l+U*y,D=D*l+_*y,l===1-a){let x=1/Math.sqrt(f*f+p*p+c*c+D*D);f*=x,p*=x,c*=x,D*=x}}e[t]=f,e[t+1]=p,e[t+2]=c,e[t+3]=D}static multiplyQuaternionsFlat(e,t,o,s,i,r){let a=o[s],f=o[s+1],p=o[s+2],c=o[s+3],D=i[r],d=i[r+1],u=i[r+2],U=i[r+3];return e[t]=a*U+c*D+f*u-p*d,e[t+1]=f*U+c*d+p*D-a*u,e[t+2]=p*U+c*u+a*d-f*D,e[t+3]=c*U-a*D-f*d-p*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,o,s){return this._x=e,this._y=t,this._z=o,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let o=e._x,s=e._y,i=e._z,r=e._order,a=Math.cos,f=Math.sin,p=a(o/2),c=a(s/2),D=a(i/2),d=f(o/2),u=f(s/2),U=f(i/2);switch(r){case"XYZ":this._x=d*c*D+p*u*U,this._y=p*u*D-d*c*U,this._z=p*c*U+d*u*D,this._w=p*c*D-d*u*U;break;case"YXZ":this._x=d*c*D+p*u*U,this._y=p*u*D-d*c*U,this._z=p*c*U-d*u*D,this._w=p*c*D+d*u*U;break;case"ZXY":this._x=d*c*D-p*u*U,this._y=p*u*D+d*c*U,this._z=p*c*U+d*u*D,this._w=p*c*D-d*u*U;break;case"ZYX":this._x=d*c*D-p*u*U,this._y=p*u*D+d*c*U,this._z=p*c*U-d*u*D,this._w=p*c*D+d*u*U;break;case"YZX":this._x=d*c*D+p*u*U,this._y=p*u*D+d*c*U,this._z=p*c*U-d*u*D,this._w=p*c*D-d*u*U;break;case"XZY":this._x=d*c*D-p*u*U,this._y=p*u*D-d*c*U,this._z=p*c*U+d*u*D,this._w=p*c*D+d*u*U;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let o=t/2,s=Math.sin(o);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,o=t[0],s=t[4],i=t[8],r=t[1],a=t[5],f=t[9],p=t[2],c=t[6],D=t[10],d=o+a+D;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-f)*u,this._y=(i-p)*u,this._z=(r-s)*u}else if(o>a&&o>D){let u=2*Math.sqrt(1+o-a-D);this._w=(c-f)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(i+p)/u}else if(a>D){let u=2*Math.sqrt(1+a-o-D);this._w=(i-p)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(f+c)/u}else{let u=2*Math.sqrt(1+D-o-a);this._w=(r-s)/u,this._x=(i+p)/u,this._y=(f+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let o=e.dot(t)+1;return o<Number.EPSILON?(o=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=o):(this._x=0,this._y=-e.z,this._z=e.y,this._w=o)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=o),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let o=this.angleTo(e);if(o===0)return this;let s=Math.min(1,t/o);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let o=e._x,s=e._y,i=e._z,r=e._w,a=t._x,f=t._y,p=t._z,c=t._w;return this._x=o*c+r*a+s*p-i*f,this._y=s*c+r*f+i*a-o*p,this._z=i*c+r*p+o*f-s*a,this._w=r*c-o*a-s*f-i*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let o=this._x,s=this._y,i=this._z,r=this._w,a=r*e._w+o*e._x+s*e._y+i*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=o,this._y=s,this._z=i,this;let f=1-a*a;if(f<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*o+t*this._x,this._y=u*s+t*this._y,this._z=u*i+t*this._z,this.normalize(),this}let p=Math.sqrt(f),c=Math.atan2(p,a),D=Math.sin((1-t)*c)/p,d=Math.sin(t*c)/p;return this._w=r*D+this._w*d,this._x=o*D+this._x*d,this._y=s*D+this._y*d,this._z=i*D+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,o){return this.copy(e).slerp(t,o)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),o=Math.random(),s=Math.sqrt(1-o),i=Math.sqrt(o);return this.set(s*Math.sin(e),s*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class n{constructor(e=0,t=0,o=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=o}set(e,t,o){return o===void 0&&(o=this.z),this.x=e,this.y=t,this.z=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(E_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(E_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,o=this.y,s=this.z,i=e.elements;return this.x=i[0]*t+i[3]*o+i[6]*s,this.y=i[1]*t+i[4]*o+i[7]*s,this.z=i[2]*t+i[5]*o+i[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,o=this.y,s=this.z,i=e.elements,r=1/(i[3]*t+i[7]*o+i[11]*s+i[15]);return this.x=(i[0]*t+i[4]*o+i[8]*s+i[12])*r,this.y=(i[1]*t+i[5]*o+i[9]*s+i[13])*r,this.z=(i[2]*t+i[6]*o+i[10]*s+i[14])*r,this}applyQuaternion(e){let t=this.x,o=this.y,s=this.z,i=e.x,r=e.y,a=e.z,f=e.w,p=2*(r*s-a*o),c=2*(a*t-i*s),D=2*(i*o-r*t);return this.x=t+f*p+r*D-a*c,this.y=o+f*c+a*p-i*D,this.z=s+f*D+i*c-r*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,o=this.y,s=this.z,i=e.elements;return this.x=i[0]*t+i[4]*o+i[8]*s,this.y=i[1]*t+i[5]*o+i[9]*s,this.z=i[2]*t+i[6]*o+i[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let o=this.length();return this.divideScalar(o||1).multiplyScalar(Math.max(e,Math.min(t,o)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,o){return this.x=e.x+(t.x-e.x)*o,this.y=e.y+(t.y-e.y)*o,this.z=e.z+(t.z-e.z)*o,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let o=e.x,s=e.y,i=e.z,r=t.x,a=t.y,f=t.z;return this.x=s*f-i*a,this.y=i*r-o*f,this.z=o*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let o=e.dot(this)/t;return this.copy(e).multiplyScalar(o)}projectOnPlane(e){return WD.copy(this).projectOnVector(e),this.sub(WD)}reflect(e){return this.sub(WD.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let o=this.dot(e)/t;return Math.acos(Lt(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,o=this.y-e.y,s=this.z-e.z;return t*t+o*o+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,o){let s=Math.sin(t)*e;return this.x=s*Math.sin(o),this.y=Math.cos(t)*e,this.z=s*Math.cos(o),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,o){return this.x=e*Math.sin(t),this.y=o,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),o=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=o,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,o=Math.sqrt(1-t*t);return this.x=o*Math.cos(e),this.y=t,this.z=o*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},WD=new v,E_=new Ut,mt=class{constructor(e=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,o=e.count;t<o;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,o=e.length;t<o;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let o=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(o),this.max.copy(e).add(o),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let o=e.geometry;if(o!==void 0){let i=o.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=i.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,un):un.fromBufferAttribute(i,r),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ap.copy(e.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),ap.copy(o.boundingBox)),ap.applyMatrix4(e.matrixWorld),this.union(ap)}let s=e.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,o;return e.normal.x>0?(t=e.normal.x*this.min.x,o=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,o=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,o+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,o+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,o+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,o+=e.normal.z*this.min.z),t<=-e.constant&&o>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(W4),fp.subVectors(this.max,W4),W1.subVectors(e.a,W4),E1.subVectors(e.b,W4),G1.subVectors(e.c,W4),Di.subVectors(E1,W1),di.subVectors(G1,E1),nr.subVectors(W1,G1);let t=[0,-Di.z,Di.y,0,-di.z,di.y,0,-nr.z,nr.y,Di.z,0,-Di.x,di.z,0,-di.x,nr.z,0,-nr.x,-Di.y,Di.x,0,-di.y,di.x,0,-nr.y,nr.x,0];return!ED(t,W1,E1,G1,fp)||(t=[1,0,0,0,1,0,0,0,1],!ED(t,W1,E1,G1,fp))?!1:(pp.crossVectors(Di,di),t=[pp.x,pp.y,pp.z],ED(t,W1,E1,G1,fp))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_s=[new v,new v,new v,new v,new v,new v,new v,new v],un=new v,ap=new mt,W1=new v,E1=new v,G1=new v,Di=new v,di=new v,nr=new v,W4=new v,fp=new v,pp=new v,sr=new v;function ED(n,e,t,o,s){for(let i=0,r=n.length-3;i<=r;i+=3){sr.fromArray(n,i);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),f=e.dot(sr),p=t.dot(sr),c=o.dot(sr);if(Math.max(-Math.max(f,p,c),Math.min(f,p,c))>a)return!1}return!0}var RB=new mt,E4=new v,GD=new v,gt=class{constructor(e=new v,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let o=this.center;t!==void 0?o.copy(t):RB.setFromPoints(e).getCenter(o);let s=0;for(let i=0,r=e.length;i<r;i++)s=Math.max(s,o.distanceToSquared(e[i]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let o=this.center.distanceToSquared(e);return t.copy(e),o>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;E4.subVectors(e,this.center);let t=E4.lengthSq();if(t>this.radius*this.radius){let o=Math.sqrt(t),s=(o-this.radius)*.5;this.center.addScaledVector(E4,s/o),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(GD.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(E4.copy(e.center).add(GD)),this.expandByPoint(E4.copy(e.center).sub(GD))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new v,LD=new v,cp=new v,ui=new v,zD=new v,Dp=new v,FD=new v,bi=class{constructor(e=new v,t=new v(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let o=t.dot(this.direction);return o<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,o,s){LD.copy(e).add(t).multiplyScalar(.5),cp.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(LD);let i=e.distanceTo(t)*.5,r=-this.direction.dot(cp),a=ui.dot(this.direction),f=-ui.dot(cp),p=ui.lengthSq(),c=Math.abs(1-r*r),D,d,u,U;if(c>0)if(D=r*f-a,d=r*a-f,U=i*c,D>=0)if(d>=-U)if(d<=U){let _=1/c;D*=_,d*=_,u=D*(D+r*d+2*a)+d*(r*D+d+2*f)+p}else d=i,D=Math.max(0,-(r*d+a)),u=-D*D+d*(d+2*f)+p;else d=-i,D=Math.max(0,-(r*d+a)),u=-D*D+d*(d+2*f)+p;else d<=-U?(D=Math.max(0,-(-r*i+a)),d=D>0?-i:Math.min(Math.max(-i,-f),i),u=-D*D+d*(d+2*f)+p):d<=U?(D=0,d=Math.min(Math.max(-i,-f),i),u=d*(d+2*f)+p):(D=Math.max(0,-(r*i+a)),d=D>0?i:Math.min(Math.max(-i,-f),i),u=-D*D+d*(d+2*f)+p);else d=r>0?-i:i,D=Math.max(0,-(r*d+a)),u=-D*D+d*(d+2*f)+p;return o&&o.copy(this.origin).addScaledVector(this.direction,D),s&&s.copy(LD).addScaledVector(cp,d),u}intersectSphere(e,t){hs.subVectors(e.center,this.origin);let o=hs.dot(this.direction),s=hs.dot(hs)-o*o,i=e.radius*e.radius;if(s>i)return null;let r=Math.sqrt(i-s),a=o-r,f=o+r;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(e.normal)+e.constant)/t;return o>=0?o:null}intersectPlane(e,t){let o=this.distanceToPlane(e);return o===null?null:this.at(o,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let o,s,i,r,a,f,p=1/this.direction.x,c=1/this.direction.y,D=1/this.direction.z,d=this.origin;return p>=0?(o=(e.min.x-d.x)*p,s=(e.max.x-d.x)*p):(o=(e.max.x-d.x)*p,s=(e.min.x-d.x)*p),c>=0?(i=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(i=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),o>r||i>s||((i>o||isNaN(o))&&(o=i),(r<s||isNaN(s))&&(s=r),D>=0?(a=(e.min.z-d.z)*D,f=(e.max.z-d.z)*D):(a=(e.max.z-d.z)*D,f=(e.min.z-d.z)*D),o>f||a>s)||((a>o||o!==o)&&(o=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(o>=0?o:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,o,s,i){zD.subVectors(t,e),Dp.subVectors(o,e),FD.crossVectors(zD,Dp);let r=this.direction.dot(FD),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ui.subVectors(this.origin,e);let f=a*this.direction.dot(Dp.crossVectors(ui,Dp));if(f<0)return null;let p=a*this.direction.dot(zD.cross(ui));if(p<0||f+p>r)return null;let c=-a*ui.dot(FD);return c<0?null:this.at(c/r,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},s0=class n{constructor(e,t,o,s,i,r,a,f,p,c,D,d,u,U,_,l){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,o,s,i,r,a,f,p,c,D,d,u,U,_,l)}set(e,t,o,s,i,r,a,f,p,c,D,d,u,U,_,l){let h=this.elements;return h[0]=e,h[4]=t,h[8]=o,h[12]=s,h[1]=i,h[5]=r,h[9]=a,h[13]=f,h[2]=p,h[6]=c,h[10]=D,h[14]=d,h[3]=u,h[7]=U,h[11]=_,h[15]=l,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,o=e.elements;return t[0]=o[0],t[1]=o[1],t[2]=o[2],t[3]=o[3],t[4]=o[4],t[5]=o[5],t[6]=o[6],t[7]=o[7],t[8]=o[8],t[9]=o[9],t[10]=o[10],t[11]=o[11],t[12]=o[12],t[13]=o[13],t[14]=o[14],t[15]=o[15],this}copyPosition(e){let t=this.elements,o=e.elements;return t[12]=o[12],t[13]=o[13],t[14]=o[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,o){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this}makeBasis(e,t,o){return this.set(e.x,t.x,o.x,0,e.y,t.y,o.y,0,e.z,t.z,o.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,o=e.elements,s=1/L1.setFromMatrixColumn(e,0).length(),i=1/L1.setFromMatrixColumn(e,1).length(),r=1/L1.setFromMatrixColumn(e,2).length();return t[0]=o[0]*s,t[1]=o[1]*s,t[2]=o[2]*s,t[3]=0,t[4]=o[4]*i,t[5]=o[5]*i,t[6]=o[6]*i,t[7]=0,t[8]=o[8]*r,t[9]=o[9]*r,t[10]=o[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,o=e.x,s=e.y,i=e.z,r=Math.cos(o),a=Math.sin(o),f=Math.cos(s),p=Math.sin(s),c=Math.cos(i),D=Math.sin(i);if(e.order==="XYZ"){let d=r*c,u=r*D,U=a*c,_=a*D;t[0]=f*c,t[4]=-f*D,t[8]=p,t[1]=u+U*p,t[5]=d-_*p,t[9]=-a*f,t[2]=_-d*p,t[6]=U+u*p,t[10]=r*f}else if(e.order==="YXZ"){let d=f*c,u=f*D,U=p*c,_=p*D;t[0]=d+_*a,t[4]=U*a-u,t[8]=r*p,t[1]=r*D,t[5]=r*c,t[9]=-a,t[2]=u*a-U,t[6]=_+d*a,t[10]=r*f}else if(e.order==="ZXY"){let d=f*c,u=f*D,U=p*c,_=p*D;t[0]=d-_*a,t[4]=-r*D,t[8]=U+u*a,t[1]=u+U*a,t[5]=r*c,t[9]=_-d*a,t[2]=-r*p,t[6]=a,t[10]=r*f}else if(e.order==="ZYX"){let d=r*c,u=r*D,U=a*c,_=a*D;t[0]=f*c,t[4]=U*p-u,t[8]=d*p+_,t[1]=f*D,t[5]=_*p+d,t[9]=u*p-U,t[2]=-p,t[6]=a*f,t[10]=r*f}else if(e.order==="YZX"){let d=r*f,u=r*p,U=a*f,_=a*p;t[0]=f*c,t[4]=_-d*D,t[8]=U*D+u,t[1]=D,t[5]=r*c,t[9]=-a*c,t[2]=-p*c,t[6]=u*D+U,t[10]=d-_*D}else if(e.order==="XZY"){let d=r*f,u=r*p,U=a*f,_=a*p;t[0]=f*c,t[4]=-D,t[8]=p*c,t[1]=d*D+_,t[5]=r*c,t[9]=u*D-U,t[2]=U*D-u,t[6]=a*c,t[10]=_*D+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(IB,e,MB)}lookAt(e,t,o){let s=this.elements;return T3.subVectors(e,t),T3.lengthSq()===0&&(T3.z=1),T3.normalize(),Ui.crossVectors(o,T3),Ui.lengthSq()===0&&(Math.abs(o.z)===1?T3.x+=1e-4:T3.z+=1e-4,T3.normalize(),Ui.crossVectors(o,T3)),Ui.normalize(),dp.crossVectors(T3,Ui),s[0]=Ui.x,s[4]=dp.x,s[8]=T3.x,s[1]=Ui.y,s[5]=dp.y,s[9]=T3.y,s[2]=Ui.z,s[6]=dp.z,s[10]=T3.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let o=e.elements,s=t.elements,i=this.elements,r=o[0],a=o[4],f=o[8],p=o[12],c=o[1],D=o[5],d=o[9],u=o[13],U=o[2],_=o[6],l=o[10],h=o[14],$=o[3],w=o[7],y=o[11],x=o[15],B=s[0],P=s[4],g=s[8],m=s[12],C=s[1],T=s[5],A=s[9],W=s[13],X=s[2],G=s[6],L=s[10],j=s[14],R=s[3],q=s[7],re=s[11],ce=s[15];return i[0]=r*B+a*C+f*X+p*R,i[4]=r*P+a*T+f*G+p*q,i[8]=r*g+a*A+f*L+p*re,i[12]=r*m+a*W+f*j+p*ce,i[1]=c*B+D*C+d*X+u*R,i[5]=c*P+D*T+d*G+u*q,i[9]=c*g+D*A+d*L+u*re,i[13]=c*m+D*W+d*j+u*ce,i[2]=U*B+_*C+l*X+h*R,i[6]=U*P+_*T+l*G+h*q,i[10]=U*g+_*A+l*L+h*re,i[14]=U*m+_*W+l*j+h*ce,i[3]=$*B+w*C+y*X+x*R,i[7]=$*P+w*T+y*G+x*q,i[11]=$*g+w*A+y*L+x*re,i[15]=$*m+w*W+y*j+x*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],o=e[4],s=e[8],i=e[12],r=e[1],a=e[5],f=e[9],p=e[13],c=e[2],D=e[6],d=e[10],u=e[14],U=e[3],_=e[7],l=e[11],h=e[15];return U*(+i*f*D-s*p*D-i*a*d+o*p*d+s*a*u-o*f*u)+_*(+t*f*u-t*p*d+i*r*d-s*r*u+s*p*c-i*f*c)+l*(+t*p*D-t*a*u-i*r*D+o*r*u+i*a*c-o*p*c)+h*(-s*a*c-t*f*D+t*a*d+s*r*D-o*r*d+o*f*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,o){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=o),this}invert(){let e=this.elements,t=e[0],o=e[1],s=e[2],i=e[3],r=e[4],a=e[5],f=e[6],p=e[7],c=e[8],D=e[9],d=e[10],u=e[11],U=e[12],_=e[13],l=e[14],h=e[15],$=D*l*p-_*d*p+_*f*u-a*l*u-D*f*h+a*d*h,w=U*d*p-c*l*p-U*f*u+r*l*u+c*f*h-r*d*h,y=c*_*p-U*D*p+U*a*u-r*_*u-c*a*h+r*D*h,x=U*D*f-c*_*f-U*a*d+r*_*d+c*a*l-r*D*l,B=t*$+o*w+s*y+i*x;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/B;return e[0]=$*P,e[1]=(_*d*i-D*l*i-_*s*u+o*l*u+D*s*h-o*d*h)*P,e[2]=(a*l*i-_*f*i+_*s*p-o*l*p-a*s*h+o*f*h)*P,e[3]=(D*f*i-a*d*i-D*s*p+o*d*p+a*s*u-o*f*u)*P,e[4]=w*P,e[5]=(c*l*i-U*d*i+U*s*u-t*l*u-c*s*h+t*d*h)*P,e[6]=(U*f*i-r*l*i-U*s*p+t*l*p+r*s*h-t*f*h)*P,e[7]=(r*d*i-c*f*i+c*s*p-t*d*p-r*s*u+t*f*u)*P,e[8]=y*P,e[9]=(U*D*i-c*_*i-U*o*u+t*_*u+c*o*h-t*D*h)*P,e[10]=(r*_*i-U*a*i+U*o*p-t*_*p-r*o*h+t*a*h)*P,e[11]=(c*a*i-r*D*i-c*o*p+t*D*p+r*o*u-t*a*u)*P,e[12]=x*P,e[13]=(c*_*s-U*D*s+U*o*d-t*_*d-c*o*l+t*D*l)*P,e[14]=(U*a*s-r*_*s-U*o*f+t*_*f+r*o*l-t*a*l)*P,e[15]=(r*D*s-c*a*s+c*o*f-t*D*f-r*o*d+t*a*d)*P,this}scale(e){let t=this.elements,o=e.x,s=e.y,i=e.z;return t[0]*=o,t[4]*=s,t[8]*=i,t[1]*=o,t[5]*=s,t[9]*=i,t[2]*=o,t[6]*=s,t[10]*=i,t[3]*=o,t[7]*=s,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],o=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,o,s))}makeTranslation(e,t,o){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,o,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),o=Math.sin(e);return this.set(1,0,0,0,0,t,-o,0,0,o,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,0,o,0,0,1,0,0,-o,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),o=Math.sin(e);return this.set(t,-o,0,0,o,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let o=Math.cos(t),s=Math.sin(t),i=1-o,r=e.x,a=e.y,f=e.z,p=i*r,c=i*a;return this.set(p*r+o,p*a-s*f,p*f+s*a,0,p*a+s*f,c*a+o,c*f-s*r,0,p*f-s*a,c*f+s*r,i*f*f+o,0,0,0,0,1),this}makeScale(e,t,o){return this.set(e,0,0,0,0,t,0,0,0,0,o,0,0,0,0,1),this}makeShear(e,t,o,s,i,r){return this.set(1,o,i,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,o){let s=this.elements,i=t._x,r=t._y,a=t._z,f=t._w,p=i+i,c=r+r,D=a+a,d=i*p,u=i*c,U=i*D,_=r*c,l=r*D,h=a*D,$=f*p,w=f*c,y=f*D,x=o.x,B=o.y,P=o.z;return s[0]=(1-(_+h))*x,s[1]=(u+y)*x,s[2]=(U-w)*x,s[3]=0,s[4]=(u-y)*B,s[5]=(1-(d+h))*B,s[6]=(l+$)*B,s[7]=0,s[8]=(U+w)*P,s[9]=(l-$)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,o){let s=this.elements,i=L1.set(s[0],s[1],s[2]).length(),r=L1.set(s[4],s[5],s[6]).length(),a=L1.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let p=1/i,c=1/r,D=1/a;return Un.elements[0]*=p,Un.elements[1]*=p,Un.elements[2]*=p,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=D,Un.elements[9]*=D,Un.elements[10]*=D,t.setFromRotationMatrix(Un),o.x=i,o.y=r,o.z=a,this}makePerspective(e,t,o,s,i,r,a=Kn){let f=this.elements,p=2*i/(t-e),c=2*i/(o-s),D=(t+e)/(t-e),d=(o+s)/(o-s),u,U;if(a===Kn)u=-(r+i)/(r-i),U=-2*r*i/(r-i);else if(a===r2)u=-r/(r-i),U=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=p,f[4]=0,f[8]=D,f[12]=0,f[1]=0,f[5]=c,f[9]=d,f[13]=0,f[2]=0,f[6]=0,f[10]=u,f[14]=U,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,o,s,i,r,a=Kn){let f=this.elements,p=1/(t-e),c=1/(o-s),D=1/(r-i),d=(t+e)*p,u=(o+s)*c,U,_;if(a===Kn)U=(r+i)*D,_=-2*D;else if(a===r2)U=i*D,_=-1*D;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-d,f[1]=0,f[5]=2*c,f[9]=0,f[13]=-u,f[2]=0,f[6]=0,f[10]=_,f[14]=-U,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,o=e.elements;for(let s=0;s<16;s++)if(t[s]!==o[s])return!1;return!0}fromArray(e,t=0){for(let o=0;o<16;o++)this.elements[o]=e[o+t];return this}toArray(e=[],t=0){let o=this.elements;return e[t]=o[0],e[t+1]=o[1],e[t+2]=o[2],e[t+3]=o[3],e[t+4]=o[4],e[t+5]=o[5],e[t+6]=o[6],e[t+7]=o[7],e[t+8]=o[8],e[t+9]=o[9],e[t+10]=o[10],e[t+11]=o[11],e[t+12]=o[12],e[t+13]=o[13],e[t+14]=o[14],e[t+15]=o[15],e}},L1=new v,Un=new s0,IB=new v(0,0,0),MB=new v(1,1,1),Ui=new v,dp=new v,T3=new v,G_=new s0,L_=new Ut,No=class n{constructor(e=0,t=0,o=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=o,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,o,s=this._order){return this._x=e,this._y=t,this._z=o,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,o=!0){let s=e.elements,i=s[0],r=s[4],a=s[8],f=s[1],p=s[5],c=s[9],D=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(d,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-D,i),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-D,u),this._z=Math.atan2(-r,p)):(this._y=0,this._z=Math.atan2(f,i));break;case"ZYX":this._y=Math.asin(-Lt(D,-1,1)),Math.abs(D)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(f,i)):(this._x=0,this._z=Math.atan2(-r,p));break;case"YZX":this._z=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,p),this._y=Math.atan2(-D,i)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Lt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,p),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,o===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,o){return G_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G_,t,o)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return L_.setFromEuler(this),this.setFromQuaternion(L_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};No.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jB=0,z_=new v,z1=new Ut,$s=new s0,up=new v,G4=new v,qB=new v,NB=new Ut,F_=new v(1,0,0),V_=new v(0,1,0),v_=new v(0,0,1),X_={type:"added"},YB={type:"removed"},F1={type:"childadded",child:null},VD={type:"childremoved",child:null},I0=class n extends R3{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jB++}),this.uuid=H3(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new v,t=new No,o=new Ut,s=new v(1,1,1);function i(){o.setFromEuler(t,!1)}function r(){t.setFromQuaternion(o,void 0,!1)}t._onChange(i),o._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new s0},normalMatrix:{value:new P0}}),this.matrix=new s0,this.matrixWorld=new s0,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return z1.setFromAxisAngle(e,t),this.quaternion.multiply(z1),this}rotateOnWorldAxis(e,t){return z1.setFromAxisAngle(e,t),this.quaternion.premultiply(z1),this}rotateX(e){return this.rotateOnAxis(F_,e)}rotateY(e){return this.rotateOnAxis(V_,e)}rotateZ(e){return this.rotateOnAxis(v_,e)}translateOnAxis(e,t){return z_.copy(e).applyQuaternion(this.quaternion),this.position.add(z_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F_,e)}translateY(e){return this.translateOnAxis(V_,e)}translateZ(e){return this.translateOnAxis(v_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($s.copy(this.matrixWorld).invert())}lookAt(e,t,o){e.isVector3?up.copy(e):up.set(e,t,o);let s=this.parent;this.updateWorldMatrix(!0,!1),G4.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$s.lookAt(G4,up,this.up):$s.lookAt(up,G4,this.up),this.quaternion.setFromRotationMatrix($s),s&&($s.extractRotation(s.matrixWorld),z1.setFromRotationMatrix($s),this.quaternion.premultiply(z1.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X_),F1.child=e,this.dispatchEvent(F1),F1.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(YB),VD.child=e,this.dispatchEvent(VD),VD.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$s.multiply(e.parent.matrixWorld)),e.applyMatrix4($s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X_),F1.child=e,this.dispatchEvent(F1),F1.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let o=0,s=this.children.length;o<s;o++){let r=this.children[o].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,o=[]){this[e]===t&&o.push(this);let s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(e,t,o);return o}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(G4,e,qB),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(G4,NB,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let o=0,s=t.length;o<s;o++)t[o].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let o=0,s=t.length;o<s;o++)t[o].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let o=0,s=t.length;o<s;o++)t[o].updateMatrixWorld(e)}updateWorldMatrix(e,t){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",o={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function i(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let f=a.shapes;if(Array.isArray(f))for(let p=0,c=f.length;p<c;p++){let D=f[p];i(e.shapes,D)}else i(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let f=0,p=this.material.length;f<p;f++)a.push(i(e.materials,this.material[f]));s.material=a}else s.material=i(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let f=this.animations[a];s.animations.push(i(e.animations,f))}}if(t){let a=r(e.geometries),f=r(e.materials),p=r(e.textures),c=r(e.images),D=r(e.shapes),d=r(e.skeletons),u=r(e.animations),U=r(e.nodes);a.length>0&&(o.geometries=a),f.length>0&&(o.materials=f),p.length>0&&(o.textures=p),c.length>0&&(o.images=c),D.length>0&&(o.shapes=D),d.length>0&&(o.skeletons=d),u.length>0&&(o.animations=u),U.length>0&&(o.nodes=U)}return o.object=s,o;function r(a){let f=[];for(let p in a){let c=a[p];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let o=0;o<e.children.length;o++){let s=e.children[o];this.add(s.clone())}return this}};I0.DEFAULT_UP=new v(0,1,0);I0.DEFAULT_MATRIX_AUTO_UPDATE=!0;I0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new v,ws=new v,vD=new v,ys=new v,V1=new v,v1=new v,k_=new v,XD=new v,kD=new v,KD=new v,QD=new S0,RD=new S0,ID=new S0,kn=class n{constructor(e=new v,t=new v,o=new v){this.a=e,this.b=t,this.c=o}static getNormal(e,t,o,s){s.subVectors(o,t),ln.subVectors(e,t),s.cross(ln);let i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(e,t,o,s,i){ln.subVectors(s,t),ws.subVectors(o,t),vD.subVectors(e,t);let r=ln.dot(ln),a=ln.dot(ws),f=ln.dot(vD),p=ws.dot(ws),c=ws.dot(vD),D=r*p-a*a;if(D===0)return i.set(0,0,0),null;let d=1/D,u=(p*f-a*c)*d,U=(r*c-a*f)*d;return i.set(1-u-U,U,u)}static containsPoint(e,t,o,s){return this.getBarycoord(e,t,o,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,o,s,i,r,a,f){return this.getBarycoord(e,t,o,s,ys)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(i,ys.x),f.addScaledVector(r,ys.y),f.addScaledVector(a,ys.z),f)}static getInterpolatedAttribute(e,t,o,s,i,r){return QD.setScalar(0),RD.setScalar(0),ID.setScalar(0),QD.fromBufferAttribute(e,t),RD.fromBufferAttribute(e,o),ID.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(QD,i.x),r.addScaledVector(RD,i.y),r.addScaledVector(ID,i.z),r}static isFrontFacing(e,t,o,s){return ln.subVectors(o,t),ws.subVectors(e,t),ln.cross(ws).dot(s)<0}set(e,t,o){return this.a.copy(e),this.b.copy(t),this.c.copy(o),this}setFromPointsAndIndices(e,t,o,s){return this.a.copy(e[t]),this.b.copy(e[o]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,o,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,o),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),ln.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,o,s,i){return n.getInterpolation(e,this.a,this.b,this.c,t,o,s,i)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let o=this.a,s=this.b,i=this.c,r,a;V1.subVectors(s,o),v1.subVectors(i,o),XD.subVectors(e,o);let f=V1.dot(XD),p=v1.dot(XD);if(f<=0&&p<=0)return t.copy(o);kD.subVectors(e,s);let c=V1.dot(kD),D=v1.dot(kD);if(c>=0&&D<=c)return t.copy(s);let d=f*D-c*p;if(d<=0&&f>=0&&c<=0)return r=f/(f-c),t.copy(o).addScaledVector(V1,r);KD.subVectors(e,i);let u=V1.dot(KD),U=v1.dot(KD);if(U>=0&&u<=U)return t.copy(i);let _=u*p-f*U;if(_<=0&&p>=0&&U<=0)return a=p/(p-U),t.copy(o).addScaledVector(v1,a);let l=c*U-u*D;if(l<=0&&D-c>=0&&u-U>=0)return k_.subVectors(i,s),a=(D-c)/(D-c+(u-U)),t.copy(s).addScaledVector(k_,a);let h=1/(l+_+d);return r=_*h,a=d*h,t.copy(o).addScaledVector(V1,r).addScaledVector(v1,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},J$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Up={h:0,s:0,l:0};function MD(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ve=class{constructor(e,t,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,o)}set(e,t,o){if(t===void 0&&o===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,o);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=J0){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,F0.toWorkingColorSpace(this,t),this}setRGB(e,t,o,s=F0.workingColorSpace){return this.r=e,this.g=t,this.b=o,F0.toWorkingColorSpace(this,s),this}setHSL(e,t,o,s=F0.workingColorSpace){if(e=Nu(e,1),t=Lt(t,0,1),o=Lt(o,0,1),t===0)this.r=this.g=this.b=o;else{let i=o<=.5?o*(1+t):o+t-o*t,r=2*o-i;this.r=MD(r,i,e+1/3),this.g=MD(r,i,e),this.b=MD(r,i,e-1/3)}return F0.toWorkingColorSpace(this,s),this}setStyle(e,t=J0){function o(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return o(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return o(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return o(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(i,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=J0){let o=J$[e.toLowerCase()];return o!==void 0?this.setHex(o,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=Z1(e.r),this.g=Z1(e.g),this.b=Z1(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=J0){return F0.fromWorkingColorSpace(Lo.copy(this),e),Math.round(Lt(Lo.r*255,0,255))*65536+Math.round(Lt(Lo.g*255,0,255))*256+Math.round(Lt(Lo.b*255,0,255))}getHexString(e=J0){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=F0.workingColorSpace){F0.fromWorkingColorSpace(Lo.copy(this),t);let o=Lo.r,s=Lo.g,i=Lo.b,r=Math.max(o,s,i),a=Math.min(o,s,i),f,p,c=(a+r)/2;if(a===r)f=0,p=0;else{let D=r-a;switch(p=c<=.5?D/(r+a):D/(2-r-a),r){case o:f=(s-i)/D+(s<i?6:0);break;case s:f=(i-o)/D+2;break;case i:f=(o-s)/D+4;break}f/=6}return e.h=f,e.s=p,e.l=c,e}getRGB(e,t=F0.workingColorSpace){return F0.fromWorkingColorSpace(Lo.copy(this),t),e.r=Lo.r,e.g=Lo.g,e.b=Lo.b,e}getStyle(e=J0){F0.fromWorkingColorSpace(Lo.copy(this),e);let t=Lo.r,o=Lo.g,s=Lo.b;return e!==J0?`color(${e} ${t.toFixed(3)} ${o.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(o*255)},${Math.round(s*255)})`}offsetHSL(e,t,o){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+o)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,o){return this.r=e.r+(t.r-e.r)*o,this.g=e.g+(t.g-e.g)*o,this.b=e.b+(t.b-e.b)*o,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Up);let o=Z4(li.h,Up.h,t),s=Z4(li.s,Up.s,t),i=Z4(li.l,Up.l,t);return this.setHSL(o,s,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,o=this.g,s=this.b,i=e.elements;return this.r=i[0]*t+i[3]*o+i[6]*s,this.g=i[1]*t+i[4]*o+i[7]*s,this.b=i[2]*t+i[5]*o+i[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lo=new ve;ve.NAMES=J$;var JB=0,Ct=class extends R3{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JB++}),this.uuid=H3(),this.name="",this.blending=Pr,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zp,this.blendDst=e8,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let o=e[t];if(o===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(o):s&&s.isVector3&&o&&o.isVector3?s.copy(o):this[t]=o}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let o={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(o.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(e).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(e).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(e).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(e).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(e).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.shadowSide!==null&&(o.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(o.blending=this.blending),this.side!==$n&&(o.side=this.side),this.vertexColors===!0&&(o.vertexColors=!0),this.opacity<1&&(o.opacity=this.opacity),this.transparent===!0&&(o.transparent=!0),this.blendSrc!==Zp&&(o.blendSrc=this.blendSrc),this.blendDst!==e8&&(o.blendDst=this.blendDst),this.blendEquation!==$i&&(o.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(o.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(o.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(o.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(o.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(o.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(o.depthFunc=this.depthFunc),this.depthTest===!1&&(o.depthTest=this.depthTest),this.depthWrite===!1&&(o.depthWrite=this.depthWrite),this.colorWrite===!1&&(o.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(o.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(o.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(o.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(o.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(o.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(o.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(o.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(o.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(o.rotation=this.rotation),this.polygonOffset===!0&&(o.polygonOffset=!0),this.polygonOffsetFactor!==0&&(o.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(o.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(o.linewidth=this.linewidth),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.dithering===!0&&(o.dithering=!0),this.alphaTest>0&&(o.alphaTest=this.alphaTest),this.alphaHash===!0&&(o.alphaHash=!0),this.alphaToCoverage===!0&&(o.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(o.premultipliedAlpha=!0),this.forceSinglePass===!0&&(o.forceSinglePass=!0),this.wireframe===!0&&(o.wireframe=!0),this.wireframeLinewidth>1&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(o.flatShading=!0),this.visible===!1&&(o.visible=!1),this.toneMapped===!1&&(o.toneMapped=!1),this.fog===!1&&(o.fog=!1),Object.keys(this.userData).length>0&&(o.userData=this.userData);function s(i){let r=[];for(let a in i){let f=i[a];delete f.metadata,r.push(f)}return r}if(t){let i=s(e.textures),r=s(e.images);i.length>0&&(o.textures=i),r.length>0&&(o.images=r)}return o}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,o=null;if(t!==null){let s=t.length;o=new Array(s);for(let i=0;i!==s;++i)o[i]=t[i].clone()}return this.clippingPlanes=o,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vt=class extends Ct{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new No,this.combine=S2,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ps=ZB();function ZB(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),o=new Uint32Array(512),s=new Uint32Array(512);for(let f=0;f<256;++f){let p=f-127;p<-27?(o[f]=0,o[f|256]=32768,s[f]=24,s[f|256]=24):p<-14?(o[f]=1024>>-p-14,o[f|256]=1024>>-p-14|32768,s[f]=-p-1,s[f|256]=-p-1):p<=15?(o[f]=p+15<<10,o[f|256]=p+15<<10|32768,s[f]=13,s[f|256]=13):p<128?(o[f]=31744,o[f|256]=64512,s[f]=24,s[f|256]=24):(o[f]=31744,o[f|256]=64512,s[f]=13,s[f|256]=13)}let i=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let f=1;f<1024;++f){let p=f<<13,c=0;for(;(p&8388608)===0;)p<<=1,c-=8388608;p&=-8388609,c+=947912704,i[f]=p|c}for(let f=1024;f<2048;++f)i[f]=939524096+(f-1024<<13);for(let f=1;f<31;++f)r[f]=f<<23;r[31]=1199570944,r[32]=2147483648;for(let f=33;f<63;++f)r[f]=2147483648+(f-32<<23);r[63]=3347054592;for(let f=1;f<64;++f)f!==32&&(a[f]=1024);return{floatView:e,uint32View:t,baseTable:o,shiftTable:s,mantissaTable:i,exponentTable:r,offsetTable:a}}function D3(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Lt(n,-65504,65504),Ps.floatView[0]=n;let e=Ps.uint32View[0],t=e>>23&511;return Ps.baseTable[t]+((e&8388607)>>Ps.shiftTable[t])}function I4(n){let e=n>>10;return Ps.uint32View[0]=Ps.mantissaTable[Ps.offsetTable[e]+(n&1023)]+Ps.exponentTable[e],Ps.floatView[0]}var Pa={toHalfFloat:D3,fromHalfFloat:I4},Nt=new v,lp=new ge,y0=class{constructor(e,t,o=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=o,this.usage=i2,this.updateRanges=[],this.gpuType=wo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,o){e*=this.itemSize,o*=t.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[e+s]=t.array[o+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,o=this.count;t<o;t++)lp.fromBufferAttribute(this,t),lp.applyMatrix3(e),this.setXY(t,lp.x,lp.y);else if(this.itemSize===3)for(let t=0,o=this.count;t<o;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,o=this.count;t<o;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,o=this.count;t<o;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,o=this.count;t<o;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let o=this.array[e*this.itemSize+t];return this.normalized&&(o=jo(o,this.array)),o}setComponent(e,t,o){return this.normalized&&(o=O0(o,this.array)),this.array[e*this.itemSize+t]=o,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jo(t,this.array)),t}setX(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jo(t,this.array)),t}setY(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jo(t,this.array)),t}setW(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,o){return e*=this.itemSize,this.normalized&&(t=O0(t,this.array),o=O0(o,this.array)),this.array[e+0]=t,this.array[e+1]=o,this}setXYZ(e,t,o,s){return e*=this.itemSize,this.normalized&&(t=O0(t,this.array),o=O0(o,this.array),s=O0(s,this.array)),this.array[e+0]=t,this.array[e+1]=o,this.array[e+2]=s,this}setXYZW(e,t,o,s,i){return e*=this.itemSize,this.normalized&&(t=O0(t,this.array),o=O0(o,this.array),s=O0(s,this.array),i=O0(i,this.array)),this.array[e+0]=t,this.array[e+1]=o,this.array[e+2]=s,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==i2&&(e.usage=this.usage),e}},gd=class extends y0{constructor(e,t,o){super(new Int8Array(e),t,o)}},Cd=class extends y0{constructor(e,t,o){super(new Uint8Array(e),t,o)}},Td=class extends y0{constructor(e,t,o){super(new Uint8ClampedArray(e),t,o)}},Od=class extends y0{constructor(e,t,o){super(new Int16Array(e),t,o)}},Wr=class extends y0{constructor(e,t,o){super(new Uint16Array(e),t,o)}},Sd=class extends y0{constructor(e,t,o){super(new Int32Array(e),t,o)}},p2=class extends y0{constructor(e,t,o){super(new Uint32Array(e),t,o)}},Hd=class extends y0{constructor(e,t,o){super(new Uint16Array(e),t,o),this.isFloat16BufferAttribute=!0}getX(e){let t=I4(this.array[e*this.itemSize]);return this.normalized&&(t=jo(t,this.array)),t}setX(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize]=D3(t),this}getY(e){let t=I4(this.array[e*this.itemSize+1]);return this.normalized&&(t=jo(t,this.array)),t}setY(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize+1]=D3(t),this}getZ(e){let t=I4(this.array[e*this.itemSize+2]);return this.normalized&&(t=jo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize+2]=D3(t),this}getW(e){let t=I4(this.array[e*this.itemSize+3]);return this.normalized&&(t=jo(t,this.array)),t}setW(e,t){return this.normalized&&(t=O0(t,this.array)),this.array[e*this.itemSize+3]=D3(t),this}setXY(e,t,o){return e*=this.itemSize,this.normalized&&(t=O0(t,this.array),o=O0(o,this.array)),this.array[e+0]=D3(t),this.array[e+1]=D3(o),this}setXYZ(e,t,o,s){return e*=this.itemSize,this.normalized&&(t=O0(t,this.array),o=O0(o,this.array),s=O0(s,this.array)),this.array[e+0]=D3(t),this.array[e+1]=D3(o),this.array[e+2]=D3(s),this}setXYZW(e,t,o,s,i){return e*=this.itemSize,this.normalized&&(t=O0(t,this.array),o=O0(o,this.array),s=O0(s,this.array),i=O0(i,this.array)),this.array[e+0]=D3(t),this.array[e+1]=D3(o),this.array[e+2]=D3(s),this.array[e+3]=D3(i),this}},Me=class extends y0{constructor(e,t,o){super(new Float32Array(e),t,o)}},em=0,k3=new s0,jD=new I0,X1=new v,O3=new mt,L4=new mt,$o=new v,c0=class n extends R3{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=H3(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N$(e)?p2:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,o=0){this.groups.push({start:e,count:t,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let i=new P0().getNormalMatrix(e);o.applyNormalMatrix(i),o.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return k3.makeRotationFromQuaternion(e),this.applyMatrix4(k3),this}rotateX(e){return k3.makeRotationX(e),this.applyMatrix4(k3),this}rotateY(e){return k3.makeRotationY(e),this.applyMatrix4(k3),this}rotateZ(e){return k3.makeRotationZ(e),this.applyMatrix4(k3),this}translate(e,t,o){return k3.makeTranslation(e,t,o),this.applyMatrix4(k3),this}scale(e,t,o){return k3.makeScale(e,t,o),this.applyMatrix4(k3),this}lookAt(e){return jD.lookAt(e),jD.updateMatrix(),this.applyMatrix4(jD.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(X1).negate(),this.translate(X1.x,X1.y,X1.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let o=[];for(let s=0,i=e.length;s<i;s++){let r=e[s];o.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Me(o,3))}else{for(let o=0,s=t.count;o<s;o++){let i=e[o];t.setXYZ(o,i.x,i.y,i.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let i=t[o];O3.setFromBufferAttribute(i),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,O3.min),this.boundingBox.expandByPoint($o),$o.addVectors(this.boundingBox.max,O3.max),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(O3.min),this.boundingBox.expandByPoint(O3.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(e){let o=this.boundingSphere.center;if(O3.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];L4.setFromBufferAttribute(a),this.morphTargetsRelative?($o.addVectors(O3.min,L4.min),O3.expandByPoint($o),$o.addVectors(O3.max,L4.max),O3.expandByPoint($o)):(O3.expandByPoint(L4.min),O3.expandByPoint(L4.max))}O3.getCenter(o);let s=0;for(let i=0,r=e.count;i<r;i++)$o.fromBufferAttribute(e,i),s=Math.max(s,o.distanceToSquared($o));if(t)for(let i=0,r=t.length;i<r;i++){let a=t[i],f=this.morphTargetsRelative;for(let p=0,c=a.count;p<c;p++)$o.fromBufferAttribute(a,p),f&&(X1.fromBufferAttribute(e,p),$o.add(X1)),s=Math.max(s,o.distanceToSquared($o))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=t.position,s=t.normal,i=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new y0(new Float32Array(4*o.count),4));let r=this.getAttribute("tangent"),a=[],f=[];for(let g=0;g<o.count;g++)a[g]=new v,f[g]=new v;let p=new v,c=new v,D=new v,d=new ge,u=new ge,U=new ge,_=new v,l=new v;function h(g,m,C){p.fromBufferAttribute(o,g),c.fromBufferAttribute(o,m),D.fromBufferAttribute(o,C),d.fromBufferAttribute(i,g),u.fromBufferAttribute(i,m),U.fromBufferAttribute(i,C),c.sub(p),D.sub(p),u.sub(d),U.sub(d);let T=1/(u.x*U.y-U.x*u.y);isFinite(T)&&(_.copy(c).multiplyScalar(U.y).addScaledVector(D,-u.y).multiplyScalar(T),l.copy(D).multiplyScalar(u.x).addScaledVector(c,-U.x).multiplyScalar(T),a[g].add(_),a[m].add(_),a[C].add(_),f[g].add(l),f[m].add(l),f[C].add(l))}let $=this.groups;$.length===0&&($=[{start:0,count:e.count}]);for(let g=0,m=$.length;g<m;++g){let C=$[g],T=C.start,A=C.count;for(let W=T,X=T+A;W<X;W+=3)h(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let w=new v,y=new v,x=new v,B=new v;function P(g){x.fromBufferAttribute(s,g),B.copy(x);let m=a[g];w.copy(m),w.sub(x.multiplyScalar(x.dot(m))).normalize(),y.crossVectors(B,m);let T=y.dot(f[g])<0?-1:1;r.setXYZW(g,w.x,w.y,w.z,T)}for(let g=0,m=$.length;g<m;++g){let C=$[g],T=C.start,A=C.count;for(let W=T,X=T+A;W<X;W+=3)P(e.getX(W+0)),P(e.getX(W+1)),P(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let o=this.getAttribute("normal");if(o===void 0)o=new y0(new Float32Array(t.count*3),3),this.setAttribute("normal",o);else for(let d=0,u=o.count;d<u;d++)o.setXYZ(d,0,0,0);let s=new v,i=new v,r=new v,a=new v,f=new v,p=new v,c=new v,D=new v;if(e)for(let d=0,u=e.count;d<u;d+=3){let U=e.getX(d+0),_=e.getX(d+1),l=e.getX(d+2);s.fromBufferAttribute(t,U),i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,l),c.subVectors(r,i),D.subVectors(s,i),c.cross(D),a.fromBufferAttribute(o,U),f.fromBufferAttribute(o,_),p.fromBufferAttribute(o,l),a.add(c),f.add(c),p.add(c),o.setXYZ(U,a.x,a.y,a.z),o.setXYZ(_,f.x,f.y,f.z),o.setXYZ(l,p.x,p.y,p.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),i.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,i),D.subVectors(s,i),c.cross(D),o.setXYZ(d+0,c.x,c.y,c.z),o.setXYZ(d+1,c.x,c.y,c.z),o.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,o=e.count;t<o;t++)$o.fromBufferAttribute(e,t),$o.normalize(),e.setXYZ(t,$o.x,$o.y,$o.z)}toNonIndexed(){function e(a,f){let p=a.array,c=a.itemSize,D=a.normalized,d=new p.constructor(f.length*c),u=0,U=0;for(let _=0,l=f.length;_<l;_++){a.isInterleavedBufferAttribute?u=f[_]*a.data.stride+a.offset:u=f[_]*c;for(let h=0;h<c;h++)d[U++]=p[u++]}return new y0(d,c,D)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,o=this.index.array,s=this.attributes;for(let a in s){let f=s[a],p=e(f,o);t.setAttribute(a,p)}let i=this.morphAttributes;for(let a in i){let f=[],p=i[a];for(let c=0,D=p.length;c<D;c++){let d=p[c],u=e(d,o);f.push(u)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,f=r.length;a<f;a++){let p=r[a];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let o=this.attributes;for(let f in o){let p=o[f];e.data.attributes[f]=p.toJSON(e.data)}let s={},i=!1;for(let f in this.morphAttributes){let p=this.morphAttributes[f],c=[];for(let D=0,d=p.length;D<d;D++){let u=p[D];c.push(u.toJSON(e.data))}c.length>0&&(s[f]=c,i=!0)}i&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let o=e.index;o!==null&&this.setIndex(o.clone(t));let s=e.attributes;for(let p in s){let c=s[p];this.setAttribute(p,c.clone(t))}let i=e.morphAttributes;for(let p in i){let c=[],D=i[p];for(let d=0,u=D.length;d<u;d++)c.push(D[d].clone(t));this.morphAttributes[p]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let p=0,c=r.length;p<c;p++){let D=r[p];this.addGroup(D.start,D.count,D.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},K_=new s0,ir=new bi,_p=new gt,Q_=new v,hp=new v,$p=new v,wp=new v,qD=new v,yp=new v,R_=new v,bp=new v,R0=class extends I0{constructor(e=new c0,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,o=Object.keys(t);if(o.length>0){let s=t[o[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let a=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let o=this.geometry,s=o.attributes.position,i=o.morphAttributes.position,r=o.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(i&&a){yp.set(0,0,0);for(let f=0,p=i.length;f<p;f++){let c=a[f],D=i[f];c!==0&&(qD.fromBufferAttribute(D,e),r?yp.addScaledVector(qD,c):yp.addScaledVector(qD.sub(t),c))}t.add(yp)}return t}raycast(e,t){let o=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),_p.copy(o.boundingSphere),_p.applyMatrix4(i),ir.copy(e.ray).recast(e.near),!(_p.containsPoint(ir.origin)===!1&&(ir.intersectSphere(_p,Q_)===null||ir.origin.distanceToSquared(Q_)>(e.far-e.near)**2))&&(K_.copy(i).invert(),ir.copy(e.ray).applyMatrix4(K_),!(o.boundingBox!==null&&ir.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,o){let s,i=this.geometry,r=this.material,a=i.index,f=i.attributes.position,p=i.attributes.uv,c=i.attributes.uv1,D=i.attributes.normal,d=i.groups,u=i.drawRange;if(a!==null)if(Array.isArray(r))for(let U=0,_=d.length;U<_;U++){let l=d[U],h=r[l.materialIndex],$=Math.max(l.start,u.start),w=Math.min(a.count,Math.min(l.start+l.count,u.start+u.count));for(let y=$,x=w;y<x;y+=3){let B=a.getX(y),P=a.getX(y+1),g=a.getX(y+2);s=Pp(this,h,e,o,p,c,D,B,P,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=l.materialIndex,t.push(s))}}else{let U=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let l=U,h=_;l<h;l+=3){let $=a.getX(l),w=a.getX(l+1),y=a.getX(l+2);s=Pp(this,r,e,o,p,c,D,$,w,y),s&&(s.faceIndex=Math.floor(l/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(r))for(let U=0,_=d.length;U<_;U++){let l=d[U],h=r[l.materialIndex],$=Math.max(l.start,u.start),w=Math.min(f.count,Math.min(l.start+l.count,u.start+u.count));for(let y=$,x=w;y<x;y+=3){let B=y,P=y+1,g=y+2;s=Pp(this,h,e,o,p,c,D,B,P,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=l.materialIndex,t.push(s))}}else{let U=Math.max(0,u.start),_=Math.min(f.count,u.start+u.count);for(let l=U,h=_;l<h;l+=3){let $=l,w=l+1,y=l+2;s=Pp(this,r,e,o,p,c,D,$,w,y),s&&(s.faceIndex=Math.floor(l/3),t.push(s))}}}};function tm(n,e,t,o,s,i,r,a){let f;if(e.side===To?f=o.intersectTriangle(r,i,s,!0,a):f=o.intersectTriangle(s,i,r,e.side===$n,a),f===null)return null;bp.copy(a),bp.applyMatrix4(n.matrixWorld);let p=t.ray.origin.distanceTo(bp);return p<t.near||p>t.far?null:{distance:p,point:bp.clone(),object:n}}function Pp(n,e,t,o,s,i,r,a,f,p){n.getVertexPosition(a,hp),n.getVertexPosition(f,$p),n.getVertexPosition(p,wp);let c=tm(n,e,t,o,hp,$p,wp,R_);if(c){let D=new v;kn.getBarycoord(R_,hp,$p,wp,D),s&&(c.uv=kn.getInterpolatedAttribute(s,a,f,p,D,new ge)),i&&(c.uv1=kn.getInterpolatedAttribute(i,a,f,p,D,new ge)),r&&(c.normal=kn.getInterpolatedAttribute(r,a,f,p,D,new v),c.normal.dot(o.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:f,c:p,normal:new v,materialIndex:0};kn.getNormal(hp,$p,wp,d.normal),c.face=d,c.barycoord=D}return c}var yn=class n extends c0{constructor(e=1,t=1,o=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:o,widthSegments:s,heightSegments:i,depthSegments:r};let a=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);let f=[],p=[],c=[],D=[],d=0,u=0;U("z","y","x",-1,-1,o,t,e,r,i,0),U("z","y","x",1,-1,o,t,-e,r,i,1),U("x","z","y",1,1,e,o,t,s,r,2),U("x","z","y",1,-1,e,o,-t,s,r,3),U("x","y","z",1,-1,e,t,o,s,i,4),U("x","y","z",-1,-1,e,t,-o,s,i,5),this.setIndex(f),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(D,2));function U(_,l,h,$,w,y,x,B,P,g,m){let C=y/P,T=x/g,A=y/2,W=x/2,X=B/2,G=P+1,L=g+1,j=0,R=0,q=new v;for(let re=0;re<L;re++){let ce=re*T-W;for(let ye=0;ye<G;ye++){let be=ye*C-A;q[_]=be*$,q[l]=ce*w,q[h]=X,p.push(q.x,q.y,q.z),q[_]=0,q[l]=0,q[h]=B>0?1:-1,c.push(q.x,q.y,q.z),D.push(ye/P),D.push(1-re/g),j+=1}}for(let re=0;re<g;re++)for(let ce=0;ce<P;ce++){let ye=d+ce+G*re,be=d+ce+G*(re+1),Z=d+(ce+1)+G*(re+1),fe=d+(ce+1)+G*re;f.push(ye,be,fe),f.push(be,Z,fe),R+=6}a.addGroup(u,R,m),u+=R,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ra(n){let e={};for(let t in n){e[t]={};for(let o in n[t]){let s=n[t][o];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][o]=null):e[t][o]=s.clone():Array.isArray(s)?e[t][o]=s.slice():e[t][o]=s}}return e}function Mo(n){let e={};for(let t=0;t<n.length;t++){let o=ra(n[t]);for(let s in o)e[s]=o[s]}return e}function om(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Z$(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:F0.workingColorSpace}var e6={clone:ra,merge:Mo},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Ct{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let o={};for(let s in this.extensions)this.extensions[s]===!0&&(o[s]=!0);return Object.keys(o).length>0&&(t.extensions=o),t}},aa=class extends I0{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new s0,this.projectionMatrix=new s0,this.projectionMatrixInverse=new s0,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new v,I_=new ge,M_=new ge,bt=class extends aa{constructor(e=50,t=1,o=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=o,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,o){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,I_,M_),t.subVectors(M_,I_)}setViewOffset(e,t,o,s,i,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=o,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,o=2*t,s=this.aspect*o,i=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let f=r.fullWidth,p=r.fullHeight;i+=r.offsetX*s/f,t-=r.offsetY*o/p,s*=r.width/f,o*=r.height/p}let a=this.filmOffset;a!==0&&(i+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,t,t-o,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},k1=-90,K1=1,L8=class extends I0{constructor(e,t,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bt(k1,K1,e,t);s.layers=this.layers,this.add(s);let i=new bt(k1,K1,e,t);i.layers=this.layers,this.add(i);let r=new bt(k1,K1,e,t);r.layers=this.layers,this.add(r);let a=new bt(k1,K1,e,t);a.layers=this.layers,this.add(a);let f=new bt(k1,K1,e,t);f.layers=this.layers,this.add(f);let p=new bt(k1,K1,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[o,s,i,r,a,f]=t;for(let p of t)this.remove(p);if(e===Kn)o.up.set(0,1,0),o.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===r2)o.up.set(0,-1,0),o.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,r,a,f,p,c]=this.children,D=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),U=e.xr.enabled;e.xr.enabled=!1;let _=o.texture.generateMipmaps;o.texture.generateMipmaps=!1,e.setRenderTarget(o,0,s),e.render(t,i),e.setRenderTarget(o,1,s),e.render(t,r),e.setRenderTarget(o,2,s),e.render(t,a),e.setRenderTarget(o,3,s),e.render(t,f),e.setRenderTarget(o,4,s),e.render(t,p),o.texture.generateMipmaps=_,e.setRenderTarget(o,5,s),e.render(t,c),e.setRenderTarget(D,d,u),e.xr.enabled=U,o.texture.needsPMREMUpdate=!0}},Er=class extends Ht{constructor(e,t,o,s,i,r,a,f,p,c){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,o,s,i,r,a,f,p,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},z8=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let o={width:e,height:e,depth:1},s=[o,o,o,o,o,o];this.texture=new Er(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ct}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yn(5,5,5),i=new Xt({name:"CubemapFromEquirect",uniforms:ra(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:To,blending:ms});i.uniforms.tEquirect.value=t;let r=new R0(s,i),a=t.minFilter;return t.minFilter===S3&&(t.minFilter=ct),new L8(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,o,s){let i=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,o,s);e.setRenderTarget(i)}},ND=new v,im=new v,rm=new P0,K3=class{constructor(e=new v(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,o,s){return this.normal.set(e,t,o),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,o){let s=ND.subVectors(o,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let o=e.delta(ND),s=this.normal.dot(o);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:t.copy(e.start).addScaledVector(o,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),o=this.distanceToPoint(e.end);return t<0&&o>0||o<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let o=t||rm.getNormalMatrix(e),s=this.coplanarPoint(ND).applyMatrix4(e),i=this.normal.applyMatrix3(o).normalize();return this.constant=-s.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rr=new gt,xp=new v,bn=class{constructor(e=new K3,t=new K3,o=new K3,s=new K3,i=new K3,r=new K3){this.planes=[e,t,o,s,i,r]}set(e,t,o,s,i,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(o),a[3].copy(s),a[4].copy(i),a[5].copy(r),this}copy(e){let t=this.planes;for(let o=0;o<6;o++)t[o].copy(e.planes[o]);return this}setFromProjectionMatrix(e,t=Kn){let o=this.planes,s=e.elements,i=s[0],r=s[1],a=s[2],f=s[3],p=s[4],c=s[5],D=s[6],d=s[7],u=s[8],U=s[9],_=s[10],l=s[11],h=s[12],$=s[13],w=s[14],y=s[15];if(o[0].setComponents(f-i,d-p,l-u,y-h).normalize(),o[1].setComponents(f+i,d+p,l+u,y+h).normalize(),o[2].setComponents(f+r,d+c,l+U,y+$).normalize(),o[3].setComponents(f-r,d-c,l-U,y-$).normalize(),o[4].setComponents(f-a,d-D,l-_,y-w).normalize(),t===Kn)o[5].setComponents(f+a,d+D,l+_,y+w).normalize();else if(t===r2)o[5].setComponents(a,D,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){return rr.center.set(0,0,0),rr.radius=.7071067811865476,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,o=e.center,s=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(o)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let o=0;o<6;o++){let s=t[o];if(xp.x=s.normal.x>0?e.max.x:e.min.x,xp.y=s.normal.y>0?e.max.y:e.min.y,xp.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let o=0;o<6;o++)if(t[o].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function t6(){let n=null,e=!1,t=null,o=null;function s(i,r){t(i,r),o=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(o=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(o),e=!1},setAnimationLoop:function(i){t=i},setContext:function(i){n=i}}}function am(n){let e=new WeakMap;function t(a,f){let p=a.array,c=a.usage,D=p.byteLength,d=n.createBuffer();n.bindBuffer(f,d),n.bufferData(f,p,c),a.onUploadCallback();let u;if(p instanceof Float32Array)u=n.FLOAT;else if(p instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)u=n.SHORT;else if(p instanceof Uint32Array)u=n.UNSIGNED_INT;else if(p instanceof Int32Array)u=n.INT;else if(p instanceof Int8Array)u=n.BYTE;else if(p instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:d,type:u,bytesPerElement:p.BYTES_PER_ELEMENT,version:a.version,size:D}}function o(a,f,p){let c=f.array,D=f.updateRanges;if(n.bindBuffer(p,a),D.length===0)n.bufferSubData(p,0,c);else{D.sort((u,U)=>u.start-U.start);let d=0;for(let u=1;u<D.length;u++){let U=D[d],_=D[u];_.start<=U.start+U.count+1?U.count=Math.max(U.count,_.start+_.count-U.start):(++d,D[d]=_)}D.length=d+1;for(let u=0,U=D.length;u<U;u++){let _=D[u];n.bufferSubData(p,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function i(a){a.isInterleavedBufferAttribute&&(a=a.data);let f=e.get(a);f&&(n.deleteBuffer(f.buffer),e.delete(a))}function r(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let p=e.get(a);if(p===void 0)e.set(a,t(a,f));else if(p.version<a.version){if(p.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(p.buffer,a,f),p.version=a.version}}return{get:s,remove:i,update:r}}var u3=class n extends c0{constructor(e=1,t=1,o=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:o,heightSegments:s};let i=e/2,r=t/2,a=Math.floor(o),f=Math.floor(s),p=a+1,c=f+1,D=e/a,d=t/f,u=[],U=[],_=[],l=[];for(let h=0;h<c;h++){let $=h*d-r;for(let w=0;w<p;w++){let y=w*D-i;U.push(y,-$,0),_.push(0,0,1),l.push(w/a),l.push(1-h/f)}}for(let h=0;h<f;h++)for(let $=0;$<a;$++){let w=$+p*h,y=$+p*(h+1),x=$+1+p*(h+1),B=$+1+p*h;u.push(w,y,B),u.push(y,x,B)}this.setIndex(u),this.setAttribute("position",new Me(U,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ag=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eC=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tC=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oC=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fC=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cC=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uC=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,UC=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lC=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_C=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$C=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wC=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yC=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bC=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,PC=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xC=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BC=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mC=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gC=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CC=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,TC=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,OC=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SC=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HC=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,AC=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WC=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EC=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GC=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,LC=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zC=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FC=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,VC=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vC=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,m0={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:cm,alphamap_pars_fragment:Dm,alphatest_fragment:dm,alphatest_pars_fragment:um,aomap_fragment:Um,aomap_pars_fragment:lm,batching_pars_vertex:_m,batching_vertex:hm,begin_vertex:$m,beginnormal_vertex:wm,bsdfs:ym,iridescence_fragment:bm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:Cm,color_pars_fragment:Tm,color_pars_vertex:Om,color_vertex:Sm,common:Hm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Em,displacementmap_vertex:Gm,emissivemap_fragment:Lm,emissivemap_pars_fragment:zm,colorspace_fragment:Fm,colorspace_pars_fragment:Vm,envmap_fragment:vm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:km,envmap_pars_vertex:Km,envmap_physical_pars_fragment:eg,envmap_vertex:Qm,fog_vertex:Rm,fog_pars_vertex:Im,fog_fragment:Mm,fog_pars_fragment:jm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Jm,lights_pars_begin:Zm,lights_toon_fragment:tg,lights_toon_pars_fragment:og,lights_phong_fragment:ng,lights_phong_pars_fragment:sg,lights_physical_fragment:ig,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:fg,lights_fragment_end:pg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:ug,map_fragment:Ug,map_pars_fragment:lg,map_particle_fragment:_g,map_particle_pars_fragment:hg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:wg,morphinstance_vertex:yg,morphcolor_vertex:bg,morphnormal_vertex:Pg,morphtarget_pars_vertex:xg,morphtarget_vertex:Bg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:Cg,normal_pars_vertex:Tg,normal_vertex:Og,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Eg,opaque_fragment:Gg,packing:Lg,premultiplied_alpha_fragment:zg,project_vertex:Fg,dithering_fragment:Vg,dithering_pars_fragment:vg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Ig,skinbase_vertex:Mg,skinning_pars_vertex:jg,skinning_vertex:qg,skinnormal_vertex:Ng,specularmap_fragment:Yg,specularmap_pars_fragment:Jg,tonemapping_fragment:Zg,tonemapping_pars_fragment:eC,transmission_fragment:tC,transmission_pars_fragment:oC,uv_pars_fragment:nC,uv_pars_vertex:sC,uv_vertex:iC,worldpos_vertex:rC,background_vert:aC,background_frag:fC,backgroundCube_vert:pC,backgroundCube_frag:cC,cube_vert:DC,cube_frag:dC,depth_vert:uC,depth_frag:UC,distanceRGBA_vert:lC,distanceRGBA_frag:_C,equirect_vert:hC,equirect_frag:$C,linedashed_vert:wC,linedashed_frag:yC,meshbasic_vert:bC,meshbasic_frag:PC,meshlambert_vert:xC,meshlambert_frag:BC,meshmatcap_vert:mC,meshmatcap_frag:gC,meshnormal_vert:CC,meshnormal_frag:TC,meshphong_vert:OC,meshphong_frag:SC,meshphysical_vert:HC,meshphysical_frag:AC,meshtoon_vert:WC,meshtoon_frag:EC,points_vert:GC,points_frag:LC,shadow_vert:zC,shadow_frag:FC,sprite_vert:VC,sprite_frag:vC},Ne={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new P0},alphaMap:{value:null},alphaMapTransform:{value:new P0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new P0}},envmap:{envMap:{value:null},envMapRotation:{value:new P0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new P0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new P0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new P0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new P0},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new P0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new P0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new P0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new P0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new P0},alphaTest:{value:0},uvTransform:{value:new P0}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new P0},alphaMap:{value:null},alphaMapTransform:{value:new P0},alphaTest:{value:0}}},_n={basic:{uniforms:Mo([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:m0.meshbasic_vert,fragmentShader:m0.meshbasic_frag},lambert:{uniforms:Mo([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)}}]),vertexShader:m0.meshlambert_vert,fragmentShader:m0.meshlambert_frag},phong:{uniforms:Mo([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:m0.meshphong_vert,fragmentShader:m0.meshphong_frag},standard:{uniforms:Mo([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:m0.meshphysical_vert,fragmentShader:m0.meshphysical_frag},toon:{uniforms:Mo([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)}}]),vertexShader:m0.meshtoon_vert,fragmentShader:m0.meshtoon_frag},matcap:{uniforms:Mo([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:m0.meshmatcap_vert,fragmentShader:m0.meshmatcap_frag},points:{uniforms:Mo([Ne.points,Ne.fog]),vertexShader:m0.points_vert,fragmentShader:m0.points_frag},dashed:{uniforms:Mo([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:m0.linedashed_vert,fragmentShader:m0.linedashed_frag},depth:{uniforms:Mo([Ne.common,Ne.displacementmap]),vertexShader:m0.depth_vert,fragmentShader:m0.depth_frag},normal:{uniforms:Mo([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:m0.meshnormal_vert,fragmentShader:m0.meshnormal_frag},sprite:{uniforms:Mo([Ne.sprite,Ne.fog]),vertexShader:m0.sprite_vert,fragmentShader:m0.sprite_frag},background:{uniforms:{uvTransform:{value:new P0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:m0.background_vert,fragmentShader:m0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new P0}},vertexShader:m0.backgroundCube_vert,fragmentShader:m0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:m0.cube_vert,fragmentShader:m0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:m0.equirect_vert,fragmentShader:m0.equirect_frag},distanceRGBA:{uniforms:Mo([Ne.common,Ne.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:m0.distanceRGBA_vert,fragmentShader:m0.distanceRGBA_frag},shadow:{uniforms:Mo([Ne.lights,Ne.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:m0.shadow_vert,fragmentShader:m0.shadow_frag}};_n.physical={uniforms:Mo([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new P0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new P0},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new P0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new P0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new P0},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new P0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new P0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new P0},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new P0},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new P0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new P0},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new P0}}]),vertexShader:m0.meshphysical_vert,fragmentShader:m0.meshphysical_frag};var Bp={r:0,b:0,g:0},ar=new No,XC=new s0;function kC(n,e,t,o,s,i,r){let a=new ve(0),f=i===!0?0:1,p,c,D=null,d=0,u=null;function U($){let w=$.isScene===!0?$.background:null;return w&&w.isTexture&&(w=($.backgroundBlurriness>0?t:e).get(w)),w}function _($){let w=!1,y=U($);y===null?h(a,f):y&&y.isColor&&(h(y,1),w=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?o.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function l($,w){let y=U(w);y&&(y.isCubeTexture||y.mapping===wa)?(c===void 0&&(c=new R0(new yn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ra(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:To,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ar.copy(w.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XC.makeRotationFromEuler(ar)),c.material.toneMapped=F0.getTransfer(y.colorSpace)!==pt,(D!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,D=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),$.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(p===void 0&&(p=new R0(new u3(2,2),new Xt({name:"BackgroundMaterial",uniforms:ra(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=y,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.toneMapped=F0.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),p.material.uniforms.uvTransform.value.copy(y.matrix),(D!==y||d!==y.version||u!==n.toneMapping)&&(p.material.needsUpdate=!0,D=y,d=y.version,u=n.toneMapping),p.layers.enableAll(),$.unshift(p,p.geometry,p.material,0,0,null))}function h($,w){$.getRGB(Bp,Z$(n)),o.buffers.color.setClear(Bp.r,Bp.g,Bp.b,w,r)}return{getClearColor:function(){return a},setClearColor:function($,w=1){a.set($),f=w,h(a,f)},getClearAlpha:function(){return f},setClearAlpha:function($){f=$,h(a,f)},render:_,addToRenderList:l}}function KC(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),o={},s=d(null),i=s,r=!1;function a(C,T,A,W,X){let G=!1,L=D(W,A,T);i!==L&&(i=L,p(i.object)),G=u(C,W,A,X),G&&U(C,W,A,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,y(C,T,A,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function f(){return n.createVertexArray()}function p(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function D(C,T,A){let W=A.wireframe===!0,X=o[C.id];X===void 0&&(X={},o[C.id]=X);let G=X[T.id];G===void 0&&(G={},X[T.id]=G);let L=G[W];return L===void 0&&(L=d(f()),G[W]=L),L}function d(C){let T=[],A=[],W=[];for(let X=0;X<t;X++)T[X]=0,A[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:A,attributeDivisors:W,object:C,attributes:{},index:null}}function u(C,T,A,W){let X=i.attributes,G=T.attributes,L=0,j=A.getAttributes();for(let R in j)if(j[R].location>=0){let re=X[R],ce=G[R];if(ce===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;L++}return i.attributesNum!==L||i.index!==W}function U(C,T,A,W){let X={},G=T.attributes,L=0,j=A.getAttributes();for(let R in j)if(j[R].location>=0){let re=G[R];re===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(re=C.instanceColor));let ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),X[R]=ce,L++}i.attributes=X,i.attributesNum=L,i.index=W}function _(){let C=i.newAttributes;for(let T=0,A=C.length;T<A;T++)C[T]=0}function l(C){h(C,0)}function h(C,T){let A=i.newAttributes,W=i.enabledAttributes,X=i.attributeDivisors;A[C]=1,W[C]===0&&(n.enableVertexAttribArray(C),W[C]=1),X[C]!==T&&(n.vertexAttribDivisor(C,T),X[C]=T)}function $(){let C=i.newAttributes,T=i.enabledAttributes;for(let A=0,W=T.length;A<W;A++)T[A]!==C[A]&&(n.disableVertexAttribArray(A),T[A]=0)}function w(C,T,A,W,X,G,L){L===!0?n.vertexAttribIPointer(C,T,A,X,G):n.vertexAttribPointer(C,T,A,W,X,G)}function y(C,T,A,W){_();let X=W.attributes,G=A.getAttributes(),L=T.defaultAttributeValues;for(let j in G){let R=G[j];if(R.location>=0){let q=X[j];if(q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let re=q.normalized,ce=q.itemSize,ye=e.get(q);if(ye===void 0)continue;let be=ye.buffer,Z=ye.type,fe=ye.bytesPerElement,He=Z===n.INT||Z===n.UNSIGNED_INT||q.gpuType===E7;if(q.isInterleavedBufferAttribute){let ie=q.data,Ve=ie.stride,We=q.offset;if(ie.isInstancedInterleavedBuffer){for(let J=0;J<R.locationSize;J++)h(R.location+J,ie.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let J=0;J<R.locationSize;J++)l(R.location+J);n.bindBuffer(n.ARRAY_BUFFER,be);for(let J=0;J<R.locationSize;J++)w(R.location+J,ce/R.locationSize,Z,re,Ve*fe,(We+ce/R.locationSize*J)*fe,He)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<R.locationSize;ie++)h(R.location+ie,q.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<R.locationSize;ie++)l(R.location+ie);n.bindBuffer(n.ARRAY_BUFFER,be);for(let ie=0;ie<R.locationSize;ie++)w(R.location+ie,ce/R.locationSize,Z,re,ce*fe,ce/R.locationSize*ie*fe,He)}}else if(L!==void 0){let re=L[j];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(R.location,re);break;case 3:n.vertexAttrib3fv(R.location,re);break;case 4:n.vertexAttrib4fv(R.location,re);break;default:n.vertexAttrib1fv(R.location,re)}}}}$()}function x(){g();for(let C in o){let T=o[C];for(let A in T){let W=T[A];for(let X in W)c(W[X].object),delete W[X];delete T[A]}delete o[C]}}function B(C){if(o[C.id]===void 0)return;let T=o[C.id];for(let A in T){let W=T[A];for(let X in W)c(W[X].object),delete W[X];delete T[A]}delete o[C.id]}function P(C){for(let T in o){let A=o[T];if(A[C.id]===void 0)continue;let W=A[C.id];for(let X in W)c(W[X].object),delete W[X];delete A[C.id]}}function g(){m(),r=!0,i!==s&&(i=s,p(i.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:g,resetDefaultState:m,dispose:x,releaseStatesOfGeometry:B,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:l,disableUnusedAttributes:$}}function QC(n,e,t){let o;function s(p){o=p}function i(p,c){n.drawArrays(o,p,c),t.update(c,o,1)}function r(p,c,D){D!==0&&(n.drawArraysInstanced(o,p,c,D),t.update(c,o,D))}function a(p,c,D){if(D===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,p,0,c,0,D);let u=0;for(let U=0;U<D;U++)u+=c[U];t.update(u,o,1)}function f(p,c,D,d){if(D===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let U=0;U<p.length;U++)r(p[U],c[U],d[U]);else{u.multiDrawArraysInstancedWEBGL(o,p,0,c,0,d,0,D);let U=0;for(let _=0;_<D;_++)U+=c[_]*d[_];t.update(U,o,1)}}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function RC(n,e,t,o){let s;function i(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==Co&&o.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let g=P===G3&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Q3&&o.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wo&&!g)}function f(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp",c=f(p);c!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",c,"instead."),p=c);let D=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),U=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),l=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),$=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=U>0,B=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:f,textureFormatReadable:r,textureTypeReadable:a,precision:p,logarithmicDepthBuffer:D,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:U,maxTextureSize:_,maxCubemapSize:l,maxAttributes:h,maxVertexUniforms:$,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:x,maxSamples:B}}function IC(n){let e=this,t=null,o=0,s=!1,i=!1,r=new K3,a=new P0,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(D,d){let u=D.length!==0||d||o!==0||s;return s=d,o=D.length,u},this.beginShadows=function(){i=!0,c(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(D,d){t=c(D,d,0)},this.setState=function(D,d,u){let U=D.clippingPlanes,_=D.clipIntersection,l=D.clipShadows,h=n.get(D);if(!s||U===null||U.length===0||i&&!l)i?c(null):p();else{let $=i?0:o,w=$*4,y=h.clippingState||null;f.value=y,y=c(U,d,w,u);for(let x=0;x!==w;++x)y[x]=t[x];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=$}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=o>0),e.numPlanes=o,e.numIntersection=0}function c(D,d,u,U){let _=D!==null?D.length:0,l=null;if(_!==0){if(l=f.value,U!==!0||l===null){let h=u+_*4,$=d.matrixWorldInverse;a.getNormalMatrix($),(l===null||l.length<h)&&(l=new Float32Array(h));for(let w=0,y=u;w!==_;++w,y+=4)r.copy(D[w]).applyMatrix4($,a),r.normal.toArray(l,y),l[y+3]=r.constant}f.value=l,f.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,l}}function MC(n){let e=new WeakMap;function t(r,a){return a===Cr?r.mapping=Os:a===n2&&(r.mapping=yi),r}function o(r){if(r&&r.isTexture){let a=r.mapping;if(a===Cr||a===n2)if(e.has(r)){let f=e.get(r).texture;return t(f,r.mapping)}else{let f=r.image;if(f&&f.height>0){let p=new z8(f.height);return p.fromEquirectangularTexture(n,r),e.set(r,p),r.addEventListener("dispose",s),t(p.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function i(){e=new WeakMap}return{get:o,dispose:i}}var Rn=class extends aa{constructor(e=-1,t=1,o=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=o,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,o,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=o,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=o-e,r=o+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=p*this.view.offsetX,r=i+p*this.view.width,a-=c*this.view.offsetY,f=a-c*this.view.height}this.projectionMatrix.makeOrthographic(i,r,a,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Y1=4,j_=[.125,.215,.35,.446,.526,.582],$r=20,YD=new Rn,q_=new ve,JD=null,ZD=0,ed=0,td=!1,hr=(1+Math.sqrt(5))/2,Q1=1/hr,N_=[new v(-hr,Q1,0),new v(hr,Q1,0),new v(-Q1,0,hr),new v(Q1,0,hr),new v(0,hr,-Q1),new v(0,hr,Q1),new v(-1,1,-1),new v(1,1,-1),new v(-1,1,1),new v(1,1,1)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,o=.1,s=100){JD=this._renderer.getRenderTarget(),ZD=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,o,s,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(JD,ZD,ed),this._renderer.xr.enabled=td,e.scissorTest=!1,mp(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),JD=this._renderer.getRenderTarget(),ZD=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let o=t||this._allocateTargets();return this._textureToCubeUV(e,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:ct,minFilter:ct,generateMipmaps:!1,type:G3,format:Co,colorSpace:kt,depthBuffer:!1},s=Y_(e,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y_(e,t,o);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jC(i)),this._blurMaterial=qC(i,e,t)}return s}_compileMaterial(e){let t=new R0(this._lodPlanes[0],e);this._renderer.compile(t,YD)}_sceneToCubeUV(e,t,o,s){let a=new bt(90,1,t,o),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],c=this._renderer,D=c.autoClear,d=c.toneMapping;c.getClearColor(q_),c.toneMapping=gs,c.autoClear=!1;let u=new vt({name:"PMREM.Background",side:To,depthWrite:!1,depthTest:!1}),U=new R0(new yn,u),_=!1,l=e.background;l?l.isColor&&(u.color.copy(l),e.background=null,_=!0):(u.color.copy(q_),_=!0);for(let h=0;h<6;h++){let $=h%3;$===0?(a.up.set(0,f[h],0),a.lookAt(p[h],0,0)):$===1?(a.up.set(0,0,f[h]),a.lookAt(0,p[h],0)):(a.up.set(0,f[h],0),a.lookAt(0,0,p[h]));let w=this._cubeSize;mp(s,$*w,h>2?w:0,w,w),c.setRenderTarget(s),_&&c.render(U,a),c.render(e,a)}U.geometry.dispose(),U.material.dispose(),c.toneMapping=d,c.autoClear=D,e.background=l}_textureToCubeUV(e,t){let o=this._renderer,s=e.mapping===Os||e.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J_());let i=s?this._cubemapMaterial:this._equirectMaterial,r=new R0(this._lodPlanes[0],i),a=i.uniforms;a.envMap.value=e;let f=this._cubeSize;mp(t,0,0,3*f,2*f),o.setRenderTarget(t),o.render(r,YD)}_applyPMREM(e){let t=this._renderer,o=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let i=1;i<s;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=N_[(s-i-1)%N_.length];this._blur(e,i-1,i,r,a)}t.autoClear=o}_blur(e,t,o,s,i){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,o,s,"latitudinal",i),this._halfBlur(r,e,o,o,s,"longitudinal",i)}_halfBlur(e,t,o,s,i,r,a){let f=this._renderer,p=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,D=new R0(this._lodPlanes[s],p),d=p.uniforms,u=this._sizeLods[o]-1,U=isFinite(i)?Math.PI/(2*u):2*Math.PI/(2*$r-1),_=i/U,l=isFinite(i)?1+Math.floor(c*_):$r;l>$r&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${$r}`);let h=[],$=0;for(let P=0;P<$r;++P){let g=P/_,m=Math.exp(-g*g/2);h.push(m),P===0?$+=m:P<l&&($+=2*m)}for(let P=0;P<h.length;P++)h[P]=h[P]/$;d.envMap.value=e.texture,d.samples.value=l,d.weights.value=h,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=U,d.mipInt.value=w-o;let y=this._sizeLods[s],x=3*y*(s>w-Y1?s-w+Y1:0),B=4*(this._cubeSize-y);mp(t,x,B,3*y,2*y),f.setRenderTarget(t),f.render(D,YD)}};function jC(n){let e=[],t=[],o=[],s=n,i=n-Y1+1+j_.length;for(let r=0;r<i;r++){let a=Math.pow(2,s);t.push(a);let f=1/a;r>n-Y1?f=j_[r-n+Y1-1]:r===0&&(f=0),o.push(f);let p=1/(a-2),c=-p,D=1+p,d=[c,c,D,c,D,D,c,c,D,D,c,D],u=6,U=6,_=3,l=2,h=1,$=new Float32Array(_*U*u),w=new Float32Array(l*U*u),y=new Float32Array(h*U*u);for(let B=0;B<u;B++){let P=B%3*2/3-1,g=B>2?0:-1,m=[P,g,0,P+2/3,g,0,P+2/3,g+1,0,P,g,0,P+2/3,g+1,0,P,g+1,0];$.set(m,_*U*B),w.set(d,l*U*B);let C=[B,B,B,B,B,B];y.set(C,h*U*B)}let x=new c0;x.setAttribute("position",new y0($,_)),x.setAttribute("uv",new y0(w,l)),x.setAttribute("faceIndex",new y0(y,h)),e.push(x),s>Y1&&s--}return{lodPlanes:e,sizeLods:t,sigmas:o}}function Y_(n,e,t){let o=new Jt(n,e,t);return o.texture.mapping=wa,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function mp(n,e,t,o,s){n.viewport.set(e,t,o,s),n.scissor.set(e,t,o,s)}function qC(n,e,t){let o=new Float32Array($r),s=new v(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function J_(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Z_(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Ju(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function NC(n){let e=new WeakMap,t=null;function o(a){if(a&&a.isTexture){let f=a.mapping,p=f===Cr||f===n2,c=f===Os||f===yi;if(p||c){let D=e.get(a),d=D!==void 0?D.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gr(n)),D=p?t.fromEquirectangular(a,D):t.fromCubemap(a,D),D.texture.pmremVersion=a.pmremVersion,e.set(a,D),D.texture;if(D!==void 0)return D.texture;{let u=a.image;return p&&u&&u.height>0||c&&u&&s(u)?(t===null&&(t=new Gr(n)),D=p?t.fromEquirectangular(a):t.fromCubemap(a),D.texture.pmremVersion=a.pmremVersion,e.set(a,D),a.addEventListener("dispose",i),D.texture):null}}}return a}function s(a){let f=0,p=6;for(let c=0;c<p;c++)a[c]!==void 0&&f++;return f===p}function i(a){let f=a.target;f.removeEventListener("dispose",i);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:o,dispose:r}}function YC(n){let e={};function t(o){if(e[o]!==void 0)return e[o];let s;switch(o){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(o)}return e[o]=s,s}return{has:function(o){return t(o)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(o){let s=t(o);return s===null&&R4("THREE.WebGLRenderer: "+o+" extension not supported."),s}}}function JC(n,e,t,o){let s={},i=new WeakMap;function r(D){let d=D.target;d.index!==null&&e.remove(d.index);for(let U in d.attributes)e.remove(d.attributes[U]);for(let U in d.morphAttributes){let _=d.morphAttributes[U];for(let l=0,h=_.length;l<h;l++)e.remove(_[l])}d.removeEventListener("dispose",r),delete s[d.id];let u=i.get(d);u&&(e.remove(u),i.delete(d)),o.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(D,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function f(D){let d=D.attributes;for(let U in d)e.update(d[U],n.ARRAY_BUFFER);let u=D.morphAttributes;for(let U in u){let _=u[U];for(let l=0,h=_.length;l<h;l++)e.update(_[l],n.ARRAY_BUFFER)}}function p(D){let d=[],u=D.index,U=D.attributes.position,_=0;if(u!==null){let $=u.array;_=u.version;for(let w=0,y=$.length;w<y;w+=3){let x=$[w+0],B=$[w+1],P=$[w+2];d.push(x,B,B,P,P,x)}}else if(U!==void 0){let $=U.array;_=U.version;for(let w=0,y=$.length/3-1;w<y;w+=3){let x=w+0,B=w+1,P=w+2;d.push(x,B,B,P,P,x)}}else return;let l=new(N$(d)?p2:Wr)(d,1);l.version=_;let h=i.get(D);h&&e.remove(h),i.set(D,l)}function c(D){let d=i.get(D);if(d){let u=D.index;u!==null&&d.version<u.version&&p(D)}else p(D);return i.get(D)}return{get:a,update:f,getWireframeAttribute:c}}function ZC(n,e,t){let o;function s(d){o=d}let i,r;function a(d){i=d.type,r=d.bytesPerElement}function f(d,u){n.drawElements(o,u,i,d*r),t.update(u,o,1)}function p(d,u,U){U!==0&&(n.drawElementsInstanced(o,u,i,d*r,U),t.update(u,o,U))}function c(d,u,U){if(U===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,u,0,i,d,0,U);let l=0;for(let h=0;h<U;h++)l+=u[h];t.update(l,o,1)}function D(d,u,U,_){if(U===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<d.length;h++)p(d[h]/r,u[h],_[h]);else{l.multiDrawElementsInstancedWEBGL(o,u,0,i,d,0,_,0,U);let h=0;for(let $=0;$<U;$++)h+=u[$]*_[$];t.update(h,o,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=p,this.renderMultiDraw=c,this.renderMultiDrawInstances=D}function eT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(i,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(i/3);break;case n.LINES:t.lines+=a*(i/2);break;case n.LINE_STRIP:t.lines+=a*(i-1);break;case n.LINE_LOOP:t.lines+=a*i;break;case n.POINTS:t.points+=a*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:o}}function tT(n,e,t){let o=new WeakMap,s=new S0;function i(r,a,f){let p=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,D=c!==void 0?c.length:0,d=o.get(a);if(d===void 0||d.count!==D){let m=function(){P.dispose(),o.delete(a),a.removeEventListener("dispose",m)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,U=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,l=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],$=a.morphAttributes.color||[],w=0;u===!0&&(w=1),U===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let B=new Float32Array(y*x*4*D),P=new sa(B,y,x,D);P.type=wo,P.needsUpdate=!0;let g=w*4;for(let C=0;C<D;C++){let T=l[C],A=h[C],W=$[C],X=y*x*4*C;for(let G=0;G<T.count;G++){let L=G*g;u===!0&&(s.fromBufferAttribute(T,G),B[X+L+0]=s.x,B[X+L+1]=s.y,B[X+L+2]=s.z,B[X+L+3]=0),U===!0&&(s.fromBufferAttribute(A,G),B[X+L+4]=s.x,B[X+L+5]=s.y,B[X+L+6]=s.z,B[X+L+7]=0),_===!0&&(s.fromBufferAttribute(W,G),B[X+L+8]=s.x,B[X+L+9]=s.y,B[X+L+10]=s.z,B[X+L+11]=W.itemSize===4?s.w:1)}}d={count:D,texture:P,size:new ge(y,x)},o.set(a,d),a.addEventListener("dispose",m)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let u=0;for(let _=0;_<p.length;_++)u+=p[_];let U=a.morphTargetsRelative?1:1-u;f.getUniforms().setValue(n,"morphTargetBaseInfluence",U),f.getUniforms().setValue(n,"morphTargetInfluences",p)}f.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:i}}function oT(n,e,t,o){let s=new WeakMap;function i(f){let p=o.render.frame,c=f.geometry,D=e.get(f,c);if(s.get(D)!==p&&(e.update(D),s.set(D,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==p&&(t.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,n.ARRAY_BUFFER),s.set(f,p))),f.isSkinnedMesh){let d=f.skeleton;s.get(d)!==p&&(d.update(),s.set(d,p))}return D}function r(){s=new WeakMap}function a(f){let p=f.target;p.removeEventListener("dispose",a),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:i,dispose:r}}var Lr=class extends Ht{constructor(e,t,o,s,i,r,a,f,p,c=Br){if(c!==Br&&c!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");o===void 0&&c===Br&&(o=wn),o===void 0&&c===Sr&&(o=Or),super(null,s,i,r,a,f,c,o,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:St,this.minFilter=f!==void 0?f:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},o6=new Ht,eh=new Lr(1,1),n6=new sa,s6=new f2,i6=new Er,th=[],oh=[],nh=new Float32Array(16),sh=new Float32Array(9),ih=new Float32Array(4);function xa(n,e,t){let o=n[0];if(o<=0||o>0)return n;let s=e*t,i=th[s];if(i===void 0&&(i=new Float32Array(s),th[s]=i),e!==0){o.toArray(i,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(i,a)}return i}function so(n,e){if(n.length!==e.length)return!1;for(let t=0,o=n.length;t<o;t++)if(n[t]!==e[t])return!1;return!0}function io(n,e){for(let t=0,o=e.length;t<o;t++)n[t]=e[t]}function v7(n,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let o=0;o!==e;++o)t[o]=n.allocateTextureUnit();return t}function nT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(so(t,e))return;n.uniform2fv(this.addr,e),io(t,e)}}function iT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(so(t,e))return;n.uniform3fv(this.addr,e),io(t,e)}}function rT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(so(t,e))return;n.uniform4fv(this.addr,e),io(t,e)}}function aT(n,e){let t=this.cache,o=e.elements;if(o===void 0){if(so(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),io(t,e)}else{if(so(t,o))return;ih.set(o),n.uniformMatrix2fv(this.addr,!1,ih),io(t,o)}}function fT(n,e){let t=this.cache,o=e.elements;if(o===void 0){if(so(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),io(t,e)}else{if(so(t,o))return;sh.set(o),n.uniformMatrix3fv(this.addr,!1,sh),io(t,o)}}function pT(n,e){let t=this.cache,o=e.elements;if(o===void 0){if(so(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),io(t,e)}else{if(so(t,o))return;nh.set(o),n.uniformMatrix4fv(this.addr,!1,nh),io(t,o)}}function cT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function DT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(so(t,e))return;n.uniform2iv(this.addr,e),io(t,e)}}function dT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(so(t,e))return;n.uniform3iv(this.addr,e),io(t,e)}}function uT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(so(t,e))return;n.uniform4iv(this.addr,e),io(t,e)}}function UT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(so(t,e))return;n.uniform2uiv(this.addr,e),io(t,e)}}function _T(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(so(t,e))return;n.uniform3uiv(this.addr,e),io(t,e)}}function hT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(so(t,e))return;n.uniform4uiv(this.addr,e),io(t,e)}}function $T(n,e,t){let o=this.cache,s=t.allocateTextureUnit();o[0]!==s&&(n.uniform1i(this.addr,s),o[0]=s);let i;this.type===n.SAMPLER_2D_SHADOW?(eh.compareFunction=qu,i=eh):i=o6,t.setTexture2D(e||i,s)}function wT(n,e,t){let o=this.cache,s=t.allocateTextureUnit();o[0]!==s&&(n.uniform1i(this.addr,s),o[0]=s),t.setTexture3D(e||s6,s)}function yT(n,e,t){let o=this.cache,s=t.allocateTextureUnit();o[0]!==s&&(n.uniform1i(this.addr,s),o[0]=s),t.setTextureCube(e||i6,s)}function bT(n,e,t){let o=this.cache,s=t.allocateTextureUnit();o[0]!==s&&(n.uniform1i(this.addr,s),o[0]=s),t.setTexture2DArray(e||n6,s)}function PT(n){switch(n){case 5126:return nT;case 35664:return sT;case 35665:return iT;case 35666:return rT;case 35674:return aT;case 35675:return fT;case 35676:return pT;case 5124:case 35670:return cT;case 35667:case 35671:return DT;case 35668:case 35672:return dT;case 35669:case 35673:return uT;case 5125:return UT;case 36294:return lT;case 36295:return _T;case 36296:return hT;case 35678:case 36198:case 36298:case 36306:case 35682:return $T;case 35679:case 36299:case 36307:return wT;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return bT}}function xT(n,e){n.uniform1fv(this.addr,e)}function BT(n,e){let t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function mT(n,e){let t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function gT(n,e){let t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function CT(n,e){let t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function TT(n,e){let t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function OT(n,e){let t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ST(n,e){n.uniform1iv(this.addr,e)}function HT(n,e){n.uniform2iv(this.addr,e)}function AT(n,e){n.uniform3iv(this.addr,e)}function WT(n,e){n.uniform4iv(this.addr,e)}function ET(n,e){n.uniform1uiv(this.addr,e)}function GT(n,e){n.uniform2uiv(this.addr,e)}function LT(n,e){n.uniform3uiv(this.addr,e)}function zT(n,e){n.uniform4uiv(this.addr,e)}function FT(n,e,t){let o=this.cache,s=e.length,i=v7(t,s);so(o,i)||(n.uniform1iv(this.addr,i),io(o,i));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||o6,i[r])}function VT(n,e,t){let o=this.cache,s=e.length,i=v7(t,s);so(o,i)||(n.uniform1iv(this.addr,i),io(o,i));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||s6,i[r])}function vT(n,e,t){let o=this.cache,s=e.length,i=v7(t,s);so(o,i)||(n.uniform1iv(this.addr,i),io(o,i));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||i6,i[r])}function XT(n,e,t){let o=this.cache,s=e.length,i=v7(t,s);so(o,i)||(n.uniform1iv(this.addr,i),io(o,i));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||n6,i[r])}function kT(n){switch(n){case 5126:return xT;case 35664:return BT;case 35665:return mT;case 35666:return gT;case 35674:return CT;case 35675:return TT;case 35676:return OT;case 5124:case 35670:return ST;case 35667:case 35671:return HT;case 35668:case 35672:return AT;case 35669:case 35673:return WT;case 5125:return ET;case 36294:return GT;case 36295:return LT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return FT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return vT;case 36289:case 36303:case 36311:case 36292:return XT}}var Ad=class{constructor(e,t,o){this.id=e,this.addr=o,this.cache=[],this.type=t.type,this.setValue=PT(t.type)}},Wd=class{constructor(e,t,o){this.id=e,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kT(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,o){let s=this.seq;for(let i=0,r=s.length;i!==r;++i){let a=s[i];a.setValue(e,t[a.id],o)}}},od=/(\w+)(\])?(\[|\.)?/g;function rh(n,e){n.seq.push(e),n.map[e.id]=e}function KT(n,e,t){let o=n.name,s=o.length;for(od.lastIndex=0;;){let i=od.exec(o),r=od.lastIndex,a=i[1],f=i[2]==="]",p=i[3];if(f&&(a=a|0),p===void 0||p==="["&&r+2===s){rh(t,p===void 0?new Ad(a,n,e):new Wd(a,n,e));break}else{let D=t.map[a];D===void 0&&(D=new Ed(a),rh(t,D)),t=D}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let o=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<o;++s){let i=e.getActiveUniform(t,s),r=e.getUniformLocation(t,i.name);KT(i,r,this)}}setValue(e,t,o,s){let i=this.map[t];i!==void 0&&i.setValue(e,o,s)}setOptional(e,t,o){let s=t[o];s!==void 0&&this.setValue(e,o,s)}static upload(e,t,o,s){for(let i=0,r=t.length;i!==r;++i){let a=t[i],f=o[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){let o=[];for(let s=0,i=e.length;s!==i;++s){let r=e[s];r.id in t&&o.push(r)}return o}};function ah(n,e,t){let o=n.createShader(e);return n.shaderSource(o,t),n.compileShader(o),o}var QT=37297,RT=0;function IT(n,e){let t=n.split(`
`),o=[],s=Math.max(e-6,0),i=Math.min(e+6,t.length);for(let r=s;r<i;r++){let a=r+1;o.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return o.join(`
`)}var fh=new P0;function MT(n){F0._getMatrix(fh,F0.workingColorSpace,n);let e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(F0.getTransfer(n)){case E2:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ph(n,e,t){let o=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(o&&s==="")return"";let i=/ERROR: 0:(\d+)/.exec(s);if(i){let r=parseInt(i[1]);return t.toUpperCase()+`

`+s+`

`+IT(n.getShaderSource(e),r)}else return s}function jT(n,e){let t=MT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qT(n,e){let t;switch(e){case O$:t="Linear";break;case S$:t="Reinhard";break;case H$:t="Cineon";break;case A$:t="ACESFilmic";break;case E$:t="AgX";break;case G$:t="Neutral";break;case W$:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gp=new v;function NT(){F0.getLuminanceCoefficients(gp);let n=gp.x.toFixed(4),e=gp.y.toFixed(4),t=gp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(M4).join(`
`)}function JT(n){let e=[];for(let t in n){let o=n[t];o!==!1&&e.push("#define "+t+" "+o)}return e.join(`
`)}function ZT(n,e){let t={},o=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<o;s++){let i=n.getActiveAttrib(e,s),r=i.name,a=1;i.type===n.FLOAT_MAT2&&(a=2),i.type===n.FLOAT_MAT3&&(a=3),i.type===n.FLOAT_MAT4&&(a=4),t[r]={type:i.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function M4(n){return n!==""}function ch(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eO=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(n){return n.replace(eO,oO)}var tO=new Map;function oO(n,e){let t=m0[e];if(t===void 0){let o=tO.get(e);if(o!==void 0)t=m0[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,o);else throw new Error("Can not resolve #include <"+e+">")}return Gd(t)}var nO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(n){return n.replace(nO,sO)}function sO(n,e,t,o){let s="";for(let i=parseInt(e);i<parseInt(t);i++)s+=o.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function uh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iO(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===A7?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function rO(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case yi:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aO(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yi:e="ENVMAP_MODE_REFRACTION";break}return e}function fO(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case S2:e="ENVMAP_BLENDING_MULTIPLY";break;case C$:e="ENVMAP_BLENDING_MIX";break;case T$:e="ENVMAP_BLENDING_ADD";break}return e}function pO(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,o=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:o,maxMip:t}}function cO(n,e,t,o){let s=n.getContext(),i=t.defines,r=t.vertexShader,a=t.fragmentShader,f=iO(t),p=rO(t),c=aO(t),D=fO(t),d=pO(t),u=YT(t),U=JT(i),_=s.createProgram(),l,h,$=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U].filter(M4).join(`
`),l.length>0&&(l+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U].filter(M4).join(`
`),h.length>0&&(h+=`
`)):(l=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(M4).join(`
`),h=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,U,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+c:"",t.envMap?"#define "+D:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?m0.tonemapping_pars_fragment:"",t.toneMapping!==gs?qT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",m0.colorspace_pars_fragment,jT("linearToOutputTexel",t.outputColorSpace),NT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(M4).join(`
`)),r=Gd(r),r=ch(r,t),r=Dh(r,t),a=Gd(a),a=ch(a,t),a=Dh(a,t),r=dh(r),a=dh(a),t.isRawShaderMaterial!==!0&&($=`#version 300 es
`,l=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,h=["#define varying in",t.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=$+l+r,y=$+h+a,x=ah(s,s.VERTEX_SHADER,w),B=ah(s,s.FRAGMENT_SHADER,y);s.attachShader(_,x),s.attachShader(_,B),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(T){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(x).trim(),X=s.getShaderInfoLog(B).trim(),G=!0,L=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,x,B);else{let j=ph(s,x,"vertex"),R=ph(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+j+`
`+R)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(W===""||X==="")&&(L=!1);L&&(T.diagnostics={runnable:G,programLog:A,vertexShader:{log:W,prefix:l},fragmentShader:{log:X,prefix:h}})}s.deleteShader(x),s.deleteShader(B),g=new ea(s,_),m=ZT(s,_)}let g;this.getUniforms=function(){return g===void 0&&P(this),g};let m;this.getAttributes=function(){return m===void 0&&P(this),m};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,QT)),C},this.destroy=function(){o.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RT++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=B,this}var DO=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,o=e.fragmentShader,s=this._getShaderStage(t),i=this._getShaderStage(o),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,o=t.get(e);return o===void 0&&(o=new Set,t.set(e,o)),o}_getShaderStage(e){let t=this.shaderCache,o=t.get(e);return o===void 0&&(o=new zd(e),t.set(e,o)),o}},zd=class{constructor(e){this.id=DO++,this.code=e,this.usedTimes=0}};function dO(n,e,t,o,s,i,r){let a=new ia,f=new Ld,p=new Set,c=[],D=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,U={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return p.add(m),m===0?"uv":`uv${m}`}function l(m,C,T,A,W){let X=A.fog,G=W.geometry,L=m.isMeshStandardMaterial?A.environment:null,j=(m.isMeshStandardMaterial?t:e).get(m.envMap||L),R=j&&j.mapping===wa?j.image.height:null,q=U[m.type];m.precision!==null&&(u=s.getMaxPrecision(m.precision),u!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=re!==void 0?re.length:0,ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let be,Z,fe,He;if(q){let l0=_n[q];be=l0.vertexShader,Z=l0.fragmentShader}else be=m.vertexShader,Z=m.fragmentShader,f.update(m),fe=f.getVertexShaderID(m),He=f.getFragmentShaderID(m);let ie=n.getRenderTarget(),Ve=n.state.buffers.depth.getReversed(),We=W.isInstancedMesh===!0,J=W.isBatchedMesh===!0,we=!!m.map,M=!!m.matcap,I=!!j,k=!!m.aoMap,De=!!m.lightMap,ae=!!m.bumpMap,Be=!!m.normalMap,me=!!m.displacementMap,Oe=!!m.emissiveMap,Pe=!!m.metalnessMap,z=!!m.roughnessMap,S=m.anisotropy>0,N=m.clearcoat>0,de=m.dispersion>0,Ce=m.iridescence>0,xe=m.sheen>0,Ye=m.transmission>0,Xe=S&&!!m.anisotropyMap,je=N&&!!m.clearcoatMap,B0=N&&!!m.clearcoatNormalMap,Fe=N&&!!m.clearcoatRoughnessMap,Ze=Ce&&!!m.iridescenceMap,U0=Ce&&!!m.iridescenceThicknessMap,_0=xe&&!!m.sheenColorMap,o0=xe&&!!m.sheenRoughnessMap,k0=!!m.specularMap,T0=!!m.specularColorMap,ft=!!m.specularIntensityMap,ee=Ye&&!!m.transmissionMap,Le=Ye&&!!m.thicknessMap,le=!!m.gradientMap,Te=!!m.alphaMap,qe=m.alphaTest>0,Re=!!m.alphaHash,i0=!!m.extensions,N0=gs;m.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(N0=n.toneMapping);let W0={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:be,fragmentShader:Z,defines:m.defines,customVertexShaderID:fe,customFragmentShaderID:He,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:J,batchingColor:J&&W._colorsTexture!==null,instancing:We,instancingColor:We&&W.instanceColor!==null,instancingMorph:We&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:kt,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:M,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:R,aoMap:k,lightMap:De,bumpMap:ae,normalMap:Be,displacementMap:d&&me,emissiveMap:Oe,normalMapObjectSpace:Be&&m.normalMapType===k$,normalMapTangentSpace:Be&&m.normalMapType===Ti,metalnessMap:Pe,roughnessMap:z,anisotropy:S,anisotropyMap:Xe,clearcoat:N,clearcoatMap:je,clearcoatNormalMap:B0,clearcoatRoughnessMap:Fe,dispersion:de,iridescence:Ce,iridescenceMap:Ze,iridescenceThicknessMap:U0,sheen:xe,sheenColorMap:_0,sheenRoughnessMap:o0,specularMap:k0,specularColorMap:T0,specularIntensityMap:ft,transmission:Ye,transmissionMap:ee,thicknessMap:Le,gradientMap:le,opaque:m.transparent===!1&&m.blending===Pr&&m.alphaToCoverage===!1,alphaMap:Te,alphaTest:qe,alphaHash:Re,combine:m.combine,mapUv:we&&_(m.map.channel),aoMapUv:k&&_(m.aoMap.channel),lightMapUv:De&&_(m.lightMap.channel),bumpMapUv:ae&&_(m.bumpMap.channel),normalMapUv:Be&&_(m.normalMap.channel),displacementMapUv:me&&_(m.displacementMap.channel),emissiveMapUv:Oe&&_(m.emissiveMap.channel),metalnessMapUv:Pe&&_(m.metalnessMap.channel),roughnessMapUv:z&&_(m.roughnessMap.channel),anisotropyMapUv:Xe&&_(m.anisotropyMap.channel),clearcoatMapUv:je&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:B0&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:U0&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:_0&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:o0&&_(m.sheenRoughnessMap.channel),specularMapUv:k0&&_(m.specularMap.channel),specularColorMapUv:T0&&_(m.specularColorMap.channel),specularIntensityMapUv:ft&&_(m.specularIntensityMap.channel),transmissionMapUv:ee&&_(m.transmissionMap.channel),thicknessMapUv:Le&&_(m.thicknessMap.channel),alphaMapUv:Te&&_(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Be||S),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!G.attributes.uv&&(we||Te),fog:!!X,useFog:m.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:D,reverseDepthBuffer:Ve,skinning:W.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ye,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:N0,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&F0.getTransfer(m.map.colorSpace)===pt,decodeVideoTextureEmissive:Oe&&m.emissiveMap.isVideoTexture===!0&&F0.getTransfer(m.emissiveMap.colorSpace)===pt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yt,flipSided:m.side===To,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:i0&&m.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(i0&&m.extensions.multiDraw===!0||J)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return W0.vertexUv1s=p.has(1),W0.vertexUv2s=p.has(2),W0.vertexUv3s=p.has(3),p.clear(),W0}function h(m){let C=[];if(m.shaderID?C.push(m.shaderID):(C.push(m.customVertexShaderID),C.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)C.push(T),C.push(m.defines[T]);return m.isRawShaderMaterial===!1&&($(C,m),w(C,m),C.push(n.outputColorSpace)),C.push(m.customProgramCacheKey),C.join()}function $(m,C){m.push(C.precision),m.push(C.outputColorSpace),m.push(C.envMapMode),m.push(C.envMapCubeUVHeight),m.push(C.mapUv),m.push(C.alphaMapUv),m.push(C.lightMapUv),m.push(C.aoMapUv),m.push(C.bumpMapUv),m.push(C.normalMapUv),m.push(C.displacementMapUv),m.push(C.emissiveMapUv),m.push(C.metalnessMapUv),m.push(C.roughnessMapUv),m.push(C.anisotropyMapUv),m.push(C.clearcoatMapUv),m.push(C.clearcoatNormalMapUv),m.push(C.clearcoatRoughnessMapUv),m.push(C.iridescenceMapUv),m.push(C.iridescenceThicknessMapUv),m.push(C.sheenColorMapUv),m.push(C.sheenRoughnessMapUv),m.push(C.specularMapUv),m.push(C.specularColorMapUv),m.push(C.specularIntensityMapUv),m.push(C.transmissionMapUv),m.push(C.thicknessMapUv),m.push(C.combine),m.push(C.fogExp2),m.push(C.sizeAttenuation),m.push(C.morphTargetsCount),m.push(C.morphAttributeCount),m.push(C.numDirLights),m.push(C.numPointLights),m.push(C.numSpotLights),m.push(C.numSpotLightMaps),m.push(C.numHemiLights),m.push(C.numRectAreaLights),m.push(C.numDirLightShadows),m.push(C.numPointLightShadows),m.push(C.numSpotLightShadows),m.push(C.numSpotLightShadowsWithMaps),m.push(C.numLightProbes),m.push(C.shadowMapType),m.push(C.toneMapping),m.push(C.numClippingPlanes),m.push(C.numClipIntersection),m.push(C.depthPacking)}function w(m,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),m.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reverseDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),m.push(a.mask)}function y(m){let C=U[m.type],T;if(C){let A=_n[C];T=e6.clone(A.uniforms)}else T=m.uniforms;return T}function x(m,C){let T;for(let A=0,W=c.length;A<W;A++){let X=c[A];if(X.cacheKey===C){T=X,++T.usedTimes;break}}return T===void 0&&(T=new cO(n,C,m,i),c.push(T)),T}function B(m){if(--m.usedTimes===0){let C=c.indexOf(m);c[C]=c[c.length-1],c.pop(),m.destroy()}}function P(m){f.remove(m)}function g(){f.dispose()}return{getParameters:l,getProgramCacheKey:h,getUniforms:y,acquireProgram:x,releaseProgram:B,releaseShaderCache:P,programs:c,dispose:g}}function uO(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function o(r){n.delete(r)}function s(r,a,f){n.get(r)[a]=f}function i(){n=new WeakMap}return{has:e,get:t,remove:o,update:s,dispose:i}}function UO(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Uh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lh(){let n=[],e=0,t=[],o=[],s=[];function i(){e=0,t.length=0,o.length=0,s.length=0}function r(D,d,u,U,_,l){let h=n[e];return h===void 0?(h={id:D.id,object:D,geometry:d,material:u,groupOrder:U,renderOrder:D.renderOrder,z:_,group:l},n[e]=h):(h.id=D.id,h.object=D,h.geometry=d,h.material=u,h.groupOrder=U,h.renderOrder=D.renderOrder,h.z=_,h.group=l),e++,h}function a(D,d,u,U,_,l){let h=r(D,d,u,U,_,l);u.transmission>0?o.push(h):u.transparent===!0?s.push(h):t.push(h)}function f(D,d,u,U,_,l){let h=r(D,d,u,U,_,l);u.transmission>0?o.unshift(h):u.transparent===!0?s.unshift(h):t.unshift(h)}function p(D,d){t.length>1&&t.sort(D||UO),o.length>1&&o.sort(d||Uh),s.length>1&&s.sort(d||Uh)}function c(){for(let D=e,d=n.length;D<d;D++){let u=n[D];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:o,transparent:s,init:i,push:a,unshift:f,finish:c,sort:p}}function lO(){let n=new WeakMap;function e(o,s){let i=n.get(o),r;return i===void 0?(r=new lh,n.set(o,[r])):s>=i.length?(r=new lh,i.push(r)):r=i[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function _O(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new v,color:new ve};break;case"SpotLight":t={position:new v,direction:new v,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new v,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new v,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new v,halfWidth:new v,halfHeight:new v};break}return n[e.id]=t,t}}}function hO(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $O=0;function wO(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yO(n){let e=new _O,t=hO(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)o.probe.push(new v);let s=new v,i=new s0,r=new s0;function a(p){let c=0,D=0,d=0;for(let m=0;m<9;m++)o.probe[m].set(0,0,0);let u=0,U=0,_=0,l=0,h=0,$=0,w=0,y=0,x=0,B=0,P=0;p.sort(wO);for(let m=0,C=p.length;m<C;m++){let T=p[m],A=T.color,W=T.intensity,X=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=A.r*W,D+=A.g*W,d+=A.b*W;else if(T.isLightProbe){for(let L=0;L<9;L++)o.probe[L].addScaledVector(T.sh.coefficients[L],W);P++}else if(T.isDirectionalLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,R=t.get(T);R.shadowIntensity=j.intensity,R.shadowBias=j.bias,R.shadowNormalBias=j.normalBias,R.shadowRadius=j.radius,R.shadowMapSize=j.mapSize,o.directionalShadow[u]=R,o.directionalShadowMap[u]=G,o.directionalShadowMatrix[u]=T.shadow.matrix,$++}o.directional[u]=L,u++}else if(T.isSpotLight){let L=e.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(A).multiplyScalar(W),L.distance=X,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,o.spot[_]=L;let j=T.shadow;if(T.map&&(o.spotLightMap[x]=T.map,x++,j.updateMatrices(T),T.castShadow&&B++),o.spotLightMatrix[_]=j.matrix,T.castShadow){let R=t.get(T);R.shadowIntensity=j.intensity,R.shadowBias=j.bias,R.shadowNormalBias=j.normalBias,R.shadowRadius=j.radius,R.shadowMapSize=j.mapSize,o.spotShadow[_]=R,o.spotShadowMap[_]=G,y++}_++}else if(T.isRectAreaLight){let L=e.get(T);L.color.copy(A).multiplyScalar(W),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),o.rectArea[l]=L,l++}else if(T.isPointLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let j=T.shadow,R=t.get(T);R.shadowIntensity=j.intensity,R.shadowBias=j.bias,R.shadowNormalBias=j.normalBias,R.shadowRadius=j.radius,R.shadowMapSize=j.mapSize,R.shadowCameraNear=j.camera.near,R.shadowCameraFar=j.camera.far,o.pointShadow[U]=R,o.pointShadowMap[U]=G,o.pointShadowMatrix[U]=T.shadow.matrix,w++}o.point[U]=L,U++}else if(T.isHemisphereLight){let L=e.get(T);L.skyColor.copy(T.color).multiplyScalar(W),L.groundColor.copy(T.groundColor).multiplyScalar(W),o.hemi[h]=L,h++}}l>0&&(n.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2)),o.ambient[0]=c,o.ambient[1]=D,o.ambient[2]=d;let g=o.hash;(g.directionalLength!==u||g.pointLength!==U||g.spotLength!==_||g.rectAreaLength!==l||g.hemiLength!==h||g.numDirectionalShadows!==$||g.numPointShadows!==w||g.numSpotShadows!==y||g.numSpotMaps!==x||g.numLightProbes!==P)&&(o.directional.length=u,o.spot.length=_,o.rectArea.length=l,o.point.length=U,o.hemi.length=h,o.directionalShadow.length=$,o.directionalShadowMap.length=$,o.pointShadow.length=w,o.pointShadowMap.length=w,o.spotShadow.length=y,o.spotShadowMap.length=y,o.directionalShadowMatrix.length=$,o.pointShadowMatrix.length=w,o.spotLightMatrix.length=y+x-B,o.spotLightMap.length=x,o.numSpotLightShadowsWithMaps=B,o.numLightProbes=P,g.directionalLength=u,g.pointLength=U,g.spotLength=_,g.rectAreaLength=l,g.hemiLength=h,g.numDirectionalShadows=$,g.numPointShadows=w,g.numSpotShadows=y,g.numSpotMaps=x,g.numLightProbes=P,o.version=$O++)}function f(p,c){let D=0,d=0,u=0,U=0,_=0,l=c.matrixWorldInverse;for(let h=0,$=p.length;h<$;h++){let w=p[h];if(w.isDirectionalLight){let y=o.directional[D];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(l),D++}else if(w.isSpotLight){let y=o.spot[u];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(l),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(l),u++}else if(w.isRectAreaLight){let y=o.rectArea[U];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(l),r.identity(),i.copy(w.matrixWorld),i.premultiply(l),r.extractRotation(i),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),U++}else if(w.isPointLight){let y=o.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(l),d++}else if(w.isHemisphereLight){let y=o.hemi[_];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(l),_++}}}return{setup:a,setupView:f,state:o}}function _h(n){let e=new yO(n),t=[],o=[];function s(c){p.camera=c,t.length=0,o.length=0}function i(c){t.push(c)}function r(c){o.push(c)}function a(){e.setup(t)}function f(c){e.setupView(t,c)}let p={lightsArray:t,shadowsArray:o,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:p,setupLights:a,setupLightsView:f,pushLight:i,pushShadow:r}}function bO(n){let e=new WeakMap;function t(s,i=0){let r=e.get(s),a;return r===void 0?(a=new _h(n),e.set(s,[a])):i>=r.length?(a=new _h(n),r.push(a)):a=r[i],a}function o(){e=new WeakMap}return{get:t,dispose:o}}var c2=class extends Ct{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=v$,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},D2=class extends Ct{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},PO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xO=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function BO(n,e,t){let o=new bn,s=new ge,i=new ge,r=new S0,a=new c2({depthPacking:X$}),f=new D2,p={},c=t.maxTextureSize,D={[$n]:To,[To]:$n,[Yt]:Yt},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:PO,fragmentShader:xO}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let U=new c0;U.setAttribute("position",new y0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new R0(U,d),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zu;let h=this.type;this.render=function(B,P,g){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||B.length===0)return;let m=n.getRenderTarget(),C=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),A=n.state;A.setBlending(ms),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let W=h!==Xn&&this.type===Xn,X=h===Xn&&this.type!==Xn;for(let G=0,L=B.length;G<L;G++){let j=B[G],R=j.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let q=R.getFrameExtents();if(s.multiply(q),i.copy(R.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(i.x=Math.floor(c/q.x),s.x=i.x*q.x,R.mapSize.x=i.x),s.y>c&&(i.y=Math.floor(c/q.y),s.y=i.y*q.y,R.mapSize.y=i.y)),R.map===null||W===!0||X===!0){let ce=this.type!==Xn?{minFilter:St,magFilter:St}:{};R.map!==null&&R.map.dispose(),R.map=new Jt(s.x,s.y,ce),R.map.texture.name=j.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();let re=R.getViewportCount();for(let ce=0;ce<re;ce++){let ye=R.getViewport(ce);r.set(i.x*ye.x,i.y*ye.y,i.x*ye.z,i.y*ye.w),A.viewport(r),R.updateMatrices(j,ce),o=R.getFrustum(),y(P,g,R.camera,j,this.type)}R.isPointLightShadow!==!0&&this.type===Xn&&$(R,g),R.needsUpdate=!1}h=this.type,l.needsUpdate=!1,n.setRenderTarget(m,C,T)};function $(B,P){let g=e.update(_);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,u.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Jt(s.x,s.y)),d.uniforms.shadow_pass.value=B.map.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,n.setRenderTarget(B.mapPass),n.clear(),n.renderBufferDirect(P,null,g,d,_,null),u.uniforms.shadow_pass.value=B.mapPass.texture,u.uniforms.resolution.value=B.mapSize,u.uniforms.radius.value=B.radius,n.setRenderTarget(B.map),n.clear(),n.renderBufferDirect(P,null,g,u,_,null)}function w(B,P,g,m){let C=null,T=g.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(T!==void 0)C=T;else if(C=g.isPointLight===!0?f:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let A=C.uuid,W=P.uuid,X=p[A];X===void 0&&(X={},p[A]=X);let G=X[W];G===void 0&&(G=C.clone(),X[W]=G,P.addEventListener("dispose",x)),C=G}if(C.visible=P.visible,C.wireframe=P.wireframe,m===Xn?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:D[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,g.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let A=n.properties.get(C);A.light=g}return C}function y(B,P,g,m,C){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Xn)&&(!B.frustumCulled||o.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,B.matrixWorld);let W=e.update(B),X=B.material;if(Array.isArray(X)){let G=W.groups;for(let L=0,j=G.length;L<j;L++){let R=G[L],q=X[R.materialIndex];if(q&&q.visible){let re=w(B,q,m,C);B.onBeforeShadow(n,B,P,g,W,re,R),n.renderBufferDirect(g,null,W,re,B,R),B.onAfterShadow(n,B,P,g,W,re,R)}}}else if(X.visible){let G=w(B,X,m,C);B.onBeforeShadow(n,B,P,g,W,G,null),n.renderBufferDirect(g,null,W,G,B,null),B.onAfterShadow(n,B,P,g,W,G,null)}}let A=B.children;for(let W=0,X=A.length;W<X;W++)y(A[W],P,g,m,C)}function x(B){B.target.removeEventListener("dispose",x);for(let g in p){let m=p[g],C=B.target.uuid;C in m&&(m[C].dispose(),delete m[C])}}}var mO={[t8]:o8,[n8]:r8,[s8]:a8,[gr]:i8,[o8]:t8,[r8]:n8,[a8]:s8,[i8]:gr};function gO(n,e){function t(){let ee=!1,Le=new S0,le=null,Te=new S0(0,0,0,0);return{setMask:function(qe){le!==qe&&!ee&&(n.colorMask(qe,qe,qe,qe),le=qe)},setLocked:function(qe){ee=qe},setClear:function(qe,Re,i0,N0,W0){W0===!0&&(qe*=N0,Re*=N0,i0*=N0),Le.set(qe,Re,i0,N0),Te.equals(Le)===!1&&(n.clearColor(qe,Re,i0,N0),Te.copy(Le))},reset:function(){ee=!1,le=null,Te.set(-1,0,0,0)}}}function o(){let ee=!1,Le=!1,le=null,Te=null,qe=null;return{setReversed:function(Re){if(Le!==Re){let i0=e.get("EXT_clip_control");Le?i0.clipControlEXT(i0.LOWER_LEFT_EXT,i0.ZERO_TO_ONE_EXT):i0.clipControlEXT(i0.LOWER_LEFT_EXT,i0.NEGATIVE_ONE_TO_ONE_EXT);let N0=qe;qe=null,this.setClear(N0)}Le=Re},getReversed:function(){return Le},setTest:function(Re){Re?ie(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Re){le!==Re&&!ee&&(n.depthMask(Re),le=Re)},setFunc:function(Re){if(Le&&(Re=mO[Re]),Te!==Re){switch(Re){case t8:n.depthFunc(n.NEVER);break;case o8:n.depthFunc(n.ALWAYS);break;case n8:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case s8:n.depthFunc(n.EQUAL);break;case i8:n.depthFunc(n.GEQUAL);break;case r8:n.depthFunc(n.GREATER);break;case a8:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Re}},setLocked:function(Re){ee=Re},setClear:function(Re){qe!==Re&&(Le&&(Re=1-Re),n.clearDepth(Re),qe=Re)},reset:function(){ee=!1,le=null,Te=null,qe=null,Le=!1}}}function s(){let ee=!1,Le=null,le=null,Te=null,qe=null,Re=null,i0=null,N0=null,W0=null;return{setTest:function(l0){ee||(l0?ie(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(l0){Le!==l0&&!ee&&(n.stencilMask(l0),Le=l0)},setFunc:function(l0,Eo,ho){(le!==l0||Te!==Eo||qe!==ho)&&(n.stencilFunc(l0,Eo,ho),le=l0,Te=Eo,qe=ho)},setOp:function(l0,Eo,ho){(Re!==l0||i0!==Eo||N0!==ho)&&(n.stencilOp(l0,Eo,ho),Re=l0,i0=Eo,N0=ho)},setLocked:function(l0){ee=l0},setClear:function(l0){W0!==l0&&(n.clearStencil(l0),W0=l0)},reset:function(){ee=!1,Le=null,le=null,Te=null,qe=null,Re=null,i0=null,N0=null,W0=null}}}let i=new t,r=new o,a=new s,f=new WeakMap,p=new WeakMap,c={},D={},d=new WeakMap,u=[],U=null,_=!1,l=null,h=null,$=null,w=null,y=null,x=null,B=null,P=new ve(0,0,0),g=0,m=!1,C=null,T=null,A=null,W=null,X=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,j=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(R)[1]),L=j>=1):R.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),L=j>=2);let q=null,re={},ce=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),be=new S0().fromArray(ce),Z=new S0().fromArray(ye);function fe(ee,Le,le,Te){let qe=new Uint8Array(4),Re=n.createTexture();n.bindTexture(ee,Re),n.texParameteri(ee,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ee,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let i0=0;i0<le;i0++)ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?n.texImage3D(Le,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,qe):n.texImage2D(Le+i0,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,qe);return Re}let He={};He[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),r.setFunc(gr),ae(!1),Be($d),ie(n.CULL_FACE),k(ms);function ie(ee){c[ee]!==!0&&(n.enable(ee),c[ee]=!0)}function Ve(ee){c[ee]!==!1&&(n.disable(ee),c[ee]=!1)}function We(ee,Le){return D[ee]!==Le?(n.bindFramebuffer(ee,Le),D[ee]=Le,ee===n.DRAW_FRAMEBUFFER&&(D[n.FRAMEBUFFER]=Le),ee===n.FRAMEBUFFER&&(D[n.DRAW_FRAMEBUFFER]=Le),!0):!1}function J(ee,Le){let le=u,Te=!1;if(ee){le=d.get(Le),le===void 0&&(le=[],d.set(Le,le));let qe=ee.textures;if(le.length!==qe.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,i0=qe.length;Re<i0;Re++)le[Re]=n.COLOR_ATTACHMENT0+Re;le.length=qe.length,Te=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,Te=!0);Te&&n.drawBuffers(le)}function we(ee){return U!==ee?(n.useProgram(ee),U=ee,!0):!1}let M={[$i]:n.FUNC_ADD,[c$]:n.FUNC_SUBTRACT,[D$]:n.FUNC_REVERSE_SUBTRACT};M[d$]=n.MIN,M[u$]=n.MAX;let I={[U$]:n.ZERO,[l$]:n.ONE,[_$]:n.SRC_COLOR,[Zp]:n.SRC_ALPHA,[P$]:n.SRC_ALPHA_SATURATE,[y$]:n.DST_COLOR,[$$]:n.DST_ALPHA,[h$]:n.ONE_MINUS_SRC_COLOR,[e8]:n.ONE_MINUS_SRC_ALPHA,[b$]:n.ONE_MINUS_DST_COLOR,[w$]:n.ONE_MINUS_DST_ALPHA,[x$]:n.CONSTANT_COLOR,[B$]:n.ONE_MINUS_CONSTANT_COLOR,[m$]:n.CONSTANT_ALPHA,[g$]:n.ONE_MINUS_CONSTANT_ALPHA};function k(ee,Le,le,Te,qe,Re,i0,N0,W0,l0){if(ee===ms){_===!0&&(Ve(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),ee!==p$){if(ee!==l||l0!==m){if((h!==$i||y!==$i)&&(n.blendEquation(n.FUNC_ADD),h=$i,y=$i),l0)switch(ee){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFunc(n.ONE,n.ONE);break;case wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}$=null,w=null,x=null,B=null,P.set(0,0,0),g=0,l=ee,m=l0}return}qe=qe||Le,Re=Re||le,i0=i0||Te,(Le!==h||qe!==y)&&(n.blendEquationSeparate(M[Le],M[qe]),h=Le,y=qe),(le!==$||Te!==w||Re!==x||i0!==B)&&(n.blendFuncSeparate(I[le],I[Te],I[Re],I[i0]),$=le,w=Te,x=Re,B=i0),(N0.equals(P)===!1||W0!==g)&&(n.blendColor(N0.r,N0.g,N0.b,W0),P.copy(N0),g=W0),l=ee,m=!1}function De(ee,Le){ee.side===Yt?Ve(n.CULL_FACE):ie(n.CULL_FACE);let le=ee.side===To;Le&&(le=!le),ae(le),ee.blending===Pr&&ee.transparent===!1?k(ms):k(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),r.setFunc(ee.depthFunc),r.setTest(ee.depthTest),r.setMask(ee.depthWrite),i.setMask(ee.colorWrite);let Te=ee.stencilWrite;a.setTest(Te),Te&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),Oe(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(ee){C!==ee&&(ee?n.frontFace(n.CW):n.frontFace(n.CCW),C=ee)}function Be(ee){ee!==a$?(ie(n.CULL_FACE),ee!==T&&(ee===$d?n.cullFace(n.BACK):ee===f$?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),T=ee}function me(ee){ee!==A&&(L&&n.lineWidth(ee),A=ee)}function Oe(ee,Le,le){ee?(ie(n.POLYGON_OFFSET_FILL),(W!==Le||X!==le)&&(n.polygonOffset(Le,le),W=Le,X=le)):Ve(n.POLYGON_OFFSET_FILL)}function Pe(ee){ee?ie(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function z(ee){ee===void 0&&(ee=n.TEXTURE0+G-1),q!==ee&&(n.activeTexture(ee),q=ee)}function S(ee,Le,le){le===void 0&&(q===null?le=n.TEXTURE0+G-1:le=q);let Te=re[le];Te===void 0&&(Te={type:void 0,texture:void 0},re[le]=Te),(Te.type!==ee||Te.texture!==Le)&&(q!==le&&(n.activeTexture(le),q=le),n.bindTexture(ee,Le||He[ee]),Te.type=ee,Te.texture=Le)}function N(){let ee=re[q];ee!==void 0&&ee.type!==void 0&&(n.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function xe(){try{n.texSubImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ye(){try{n.texSubImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Xe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function je(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function B0(){try{n.texStorage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Fe(){try{n.texStorage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ze(){try{n.texImage2D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function U0(){try{n.texImage3D.apply(n,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function _0(ee){be.equals(ee)===!1&&(n.scissor(ee.x,ee.y,ee.z,ee.w),be.copy(ee))}function o0(ee){Z.equals(ee)===!1&&(n.viewport(ee.x,ee.y,ee.z,ee.w),Z.copy(ee))}function k0(ee,Le){let le=p.get(Le);le===void 0&&(le=new WeakMap,p.set(Le,le));let Te=le.get(ee);Te===void 0&&(Te=n.getUniformBlockIndex(Le,ee.name),le.set(ee,Te))}function T0(ee,Le){let Te=p.get(Le).get(ee);f.get(Le)!==Te&&(n.uniformBlockBinding(Le,Te,ee.__bindingPointIndex),f.set(Le,Te))}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},q=null,re={},D={},d=new WeakMap,u=[],U=null,_=!1,l=null,h=null,$=null,w=null,y=null,x=null,B=null,P=new ve(0,0,0),g=0,m=!1,C=null,T=null,A=null,W=null,X=null,be.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:ie,disable:Ve,bindFramebuffer:We,drawBuffers:J,useProgram:we,setBlending:k,setMaterial:De,setFlipSided:ae,setCullFace:Be,setLineWidth:me,setPolygonOffset:Oe,setScissorTest:Pe,activeTexture:z,bindTexture:S,unbindTexture:N,compressedTexImage2D:de,compressedTexImage3D:Ce,texImage2D:Ze,texImage3D:U0,updateUBOMapping:k0,uniformBlockBinding:T0,texStorage2D:B0,texStorage3D:Fe,texSubImage2D:xe,texSubImage3D:Ye,compressedTexSubImage2D:Xe,compressedTexSubImage3D:je,scissor:_0,viewport:o0,reset:ft}}function CO(n,e){let t=n.image&&n.image.width?n.image.width/n.image.height:1;return t>e?(n.repeat.x=1,n.repeat.y=t/e,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2):(n.repeat.x=e/t,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0),n}function TO(n,e){let t=n.image&&n.image.width?n.image.width/n.image.height:1;return t>e?(n.repeat.x=e/t,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0):(n.repeat.x=1,n.repeat.y=t/e,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2),n}function OO(n){return n.repeat.x=1,n.repeat.y=1,n.offset.x=0,n.offset.y=0,n}function Fd(n,e,t,o){let s=SO(o);switch(t){case Xu:return n*e;case Ku:return n*e;case Qu:return n*e*2;case ya:return n*e/s.components*s.byteLength;case A2:return n*e/s.components*s.byteLength;case Ru:return n*e*2/s.components*s.byteLength;case z7:return n*e*2/s.components*s.byteLength;case ku:return n*e*3/s.components*s.byteLength;case Co:return n*e*4/s.components*s.byteLength;case F7:return n*e*4/s.components*s.byteLength;case j4:case q4:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case N4:case Y4:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case p8:case D8:return Math.max(n,16)*Math.max(e,8)/4;case f8:case c8:return Math.max(n,8)*Math.max(e,8)/2;case d8:case u8:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case U8:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case l8:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _8:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case h8:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $8:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case w8:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case y8:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case b8:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case P8:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case x8:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case B8:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case m8:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case g8:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case C8:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case T8:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case J4:case O8:case S8:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Iu:case H8:return Math.ceil(n/4)*Math.ceil(e/4)*8;case A8:case W8:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function SO(n){switch(n){case Q3:case Fu:return{byteLength:1,components:1};case oa:case Vu:case G3:return{byteLength:2,components:1};case G7:case L7:return{byteLength:2,components:4};case wn:case E7:case wo:return{byteLength:4,components:1};case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var HO={contain:CO,cover:TO,fill:OO,getByteLength:Fd};function AO(n,e,t,o,s,i,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ge,c=new WeakMap,D,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function U(z,S){return u?new OffscreenCanvas(z,S):a2("canvas")}function _(z,S,N){let de=1,Ce=Pe(z);if((Ce.width>N||Ce.height>N)&&(de=N/Math.max(Ce.width,Ce.height)),de<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let xe=Math.floor(de*Ce.width),Ye=Math.floor(de*Ce.height);D===void 0&&(D=U(xe,Ye));let Xe=S?U(xe,Ye):D;return Xe.width=xe,Xe.height=Ye,Xe.getContext("2d").drawImage(z,0,0,xe,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+xe+"x"+Ye+")."),Xe}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),z;return z}function l(z){return z.generateMipmaps}function h(z){n.generateMipmap(z)}function $(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(z,S,N,de,Ce=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let xe=S;if(S===n.RED&&(N===n.FLOAT&&(xe=n.R32F),N===n.HALF_FLOAT&&(xe=n.R16F),N===n.UNSIGNED_BYTE&&(xe=n.R8)),S===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(xe=n.R8UI),N===n.UNSIGNED_SHORT&&(xe=n.R16UI),N===n.UNSIGNED_INT&&(xe=n.R32UI),N===n.BYTE&&(xe=n.R8I),N===n.SHORT&&(xe=n.R16I),N===n.INT&&(xe=n.R32I)),S===n.RG&&(N===n.FLOAT&&(xe=n.RG32F),N===n.HALF_FLOAT&&(xe=n.RG16F),N===n.UNSIGNED_BYTE&&(xe=n.RG8)),S===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(xe=n.RG8UI),N===n.UNSIGNED_SHORT&&(xe=n.RG16UI),N===n.UNSIGNED_INT&&(xe=n.RG32UI),N===n.BYTE&&(xe=n.RG8I),N===n.SHORT&&(xe=n.RG16I),N===n.INT&&(xe=n.RG32I)),S===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(xe=n.RGB8UI),N===n.UNSIGNED_SHORT&&(xe=n.RGB16UI),N===n.UNSIGNED_INT&&(xe=n.RGB32UI),N===n.BYTE&&(xe=n.RGB8I),N===n.SHORT&&(xe=n.RGB16I),N===n.INT&&(xe=n.RGB32I)),S===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(xe=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(xe=n.RGBA16UI),N===n.UNSIGNED_INT&&(xe=n.RGBA32UI),N===n.BYTE&&(xe=n.RGBA8I),N===n.SHORT&&(xe=n.RGBA16I),N===n.INT&&(xe=n.RGBA32I)),S===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(xe=n.RGB9_E5),S===n.RGBA){let Ye=Ce?E2:F0.getTransfer(de);N===n.FLOAT&&(xe=n.RGBA32F),N===n.HALF_FLOAT&&(xe=n.RGBA16F),N===n.UNSIGNED_BYTE&&(xe=Ye===pt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(xe=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(xe=n.RGB5_A1)}return(xe===n.R16F||xe===n.R32F||xe===n.RG16F||xe===n.RG32F||xe===n.RGBA16F||xe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function y(z,S){let N;return z?S===null||S===wn||S===Or?N=n.DEPTH24_STENCIL8:S===wo?N=n.DEPTH32F_STENCIL8:S===oa&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wn||S===Or?N=n.DEPTH_COMPONENT24:S===wo?N=n.DEPTH_COMPONENT32F:S===oa&&(N=n.DEPTH_COMPONENT16),N}function x(z,S){return l(z)===!0||z.isFramebufferTexture&&z.minFilter!==St&&z.minFilter!==ct?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function B(z){let S=z.target;S.removeEventListener("dispose",B),g(S),S.isVideoTexture&&c.delete(S)}function P(z){let S=z.target;S.removeEventListener("dispose",P),C(S)}function g(z){let S=o.get(z);if(S.__webglInit===void 0)return;let N=z.source,de=d.get(N);if(de){let Ce=de[S.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&m(z),Object.keys(de).length===0&&d.delete(N)}o.remove(z)}function m(z){let S=o.get(z);n.deleteTexture(S.__webglTexture);let N=z.source,de=d.get(N);delete de[S.__cacheKey],r.memory.textures--}function C(z){let S=o.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),o.remove(z.deß®·ç®úo+^²‰¢¶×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");var aW={m4:{data:cb},w212:{data:Db},mini:{data:db},fiat:{data:ub}},fW={m4:{data:rb,...nt.m4},w212:{data:ab,...nt.w212},mini:{data:fb,...nt.mini},fiat:{data:pb,...nt.fiat}},pW=[["mini","#285848"],["m4","#1255a2"],["w212","#ffc024"],["mini","#b82927"],["fiat","#91cab6"],["w212","#657586"],["mini","#315b54"],["fiat","#f4e0b6"],["m4","#a6b0b5"],["w212","#5a2730"]],cW=new Ta().setMeshoptDecoder(R7);function Ub(n){return n.ready??(n.ready=cW.parseAsync(n.data.buffer,"").then(({scene:e})=>(e.traverse(t=>{if(!t.isMesh)return;let o=t.material;for(let s of Object.values(o))s?.isTexture&&(s.anisotropy=4,s.userData.keep=!0);o.transparent&&(o.depthWrite=!1,o.side=H.FrontSide),o.envMapIntensity=o.name==="glass"?1.85:1.18,Ls(o),t.castShadow=!o.transparent,t.receiveShadow=!0}),e)))}function DW(n,e,t,o,s,i){let r=ze?new H.MeshPhysicalMaterial({color:n,metalness:.35,roughness:.31,clearcoat:.91,clearcoatRoughness:.16,envMapIntensity:1.35}):new H.MeshStandardMaterial({color:n,metalness:.13,roughness:.36});return r.customProgramCacheKey=()=>s?"ownerPaint":t?"taxiPaint":"carPaint",r.onBeforeCompile=a=>{a.uniforms.surfaceWeather=Mr,s&&(a.uniforms.dents={value:s},a.uniforms.hullScale={value:new H.Vector2(nt.m4.length/i.length,nt.m4.width/i.width)}),a.uniforms.retention={value:o?1:.56},a.uniforms.chassis={value:new H.Vector4(...e.position.toArray(),e.scale.x)},a.vertexShader=`uniform vec4 chassis; varying vec3 vCar; varying float catchSnow;
`+a.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vCar=position*chassis.w+chassis.xyz;
   catchSnow=smoothstep(.19,.91,normal.y);
  `),a.fragmentShader=`uniform vec4 surfaceWeather; uniform float retention; varying float catchSnow; varying vec3 vCar;
`+a.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float footprint=length(fwidth(vCar));
   float metallicGrain=fract(sin(dot(floor(vCar*613.),vec3(17.12,11.73,37.84)))*3973.);
   diffuseColor.rgb*=1.+(metallicGrain-.5)*.17*(1.-smoothstep(.001,.007,footprint));
   float dirt=1.0-smoothstep(.12,.44,vCar.y);
   float grains=fract(sin(dot(floor(vCar.xy*480.),vec2(19.82,43.24)))*17983.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.205,.155,.104),dirt*(.05+.14*grains));
   float powder=surfaceWeather.y*retention;
   float flakes=powder*(catchSnow+.31*dirt)*(.89+.11*sin(vCar.x*17.+vCar.z*12.));
   float coat=smoothstep(.026,.67,flakes-.112*grains);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.81,.915)*(.94+.1*metallicGrain),coat);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.307,.33),dirt*powder*grains*.59);
  `+(t?`
   vec2 stripe=vec2(vCar.x,vCar.y-.795+.028*vCar.x);
   if(abs(vCar.z)>.76 && abs(stripe.x)<1.76 && abs(stripe.y)<.049){
    float checker=mod(floor(stripe.x/.04)+floor(stripe.y/.04),2.);
    if(abs(stripe.y)>.04||checker<.5)diffuseColor.rgb=vec3(.011,.032,.074);
   }
  `:"")),s&&(a.vertexShader=`uniform vec2 hullScale; uniform vec4 dents; varying float scuff;
`+a.vertexShader.replace("#include <project_vertex>",`
    vec2 ends=smoothstep(vec2(1.53),vec2(2.32),vec2(vCar.x,-vCar.x)*hullScale.x)*dents.xy;
    vec2 sides=smoothstep(vec2(.63),vec2(.94),vec2(-vCar.z,vCar.z)*hullScale.y)*dents.zw;
    sides*=1.-smoothstep(.95,1.39,vCar.y);
    float crease=.65+.25*sin(vCar.y*31.+vCar.z*9.)+.1*cos(vCar.x*17.);
    scuff=max(max(ends.x,ends.y),max(sides.x,sides.y));
    transformed.x+=(ends.y-ends.x)*.22*crease/chassis.w;
    transformed.z+=(sides.x-sides.y)*.117*crease/chassis.w;
    transformed.y+=scuff*.048*sin(14.*vCar.x+10.*vCar.z)/chassis.w;
    #include <project_vertex>
   `),a.fragmentShader=`varying float scuff;
`+a.fragmentShader.replace("#include <alphamap_fragment>",`
    float scrape=sin(vCar.y*339.+vCar.x*15.+vCar.z*22.+2.*sin(vCar.z*14.));
    float chip=smoothstep(.67,1.,scuff*(grains*.72+.71+.24*scrape));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.16,.15)*(.67+scrape*.28),chip);
    #include <alphamap_fragment>
   `)),a.fragmentShader=a.fragmentShader.replace("#include <metalnessmap_fragment>",`
   #include <metalnessmap_fragment>
   metalnessFactor*=1.-coat;
   roughnessFactor=mix(roughnessFactor,.9,coat);
  `)},r}function dW(n){let e="#171e26",t=O("enamel","#ffbf27");b(n,.22,.039,.586,-.098,1.449,0,e,.015),b(n,.18,.157,.531,-.098,1.537,0,t,.036);for(let o of[-1,1])Ae(n,"TAKS\u0130",.479,.139,-.098+o*.092,1.535,0,null,e,o*E/2)}var uW={m4:[[.058,1.118,-.379],[2.114,.691,.648],[-2.252,.899,.691]],w212:[[.052,1.151,-.36],[2.175,.709,.648],[-2.329,.826,.667]],mini:[nt.mini.seat,nt.mini.head,nt.mini.tail],fiat:[nt.fiat.seat,nt.fiat.head,nt.fiat.tail]};function il(n,e,t){let o=K(n,...e),s=["#263b54","#a5a599","#513844"][t%3],i=["#b27650","#854f38","#d29874"][t%3],r="#301f19";Ee(o,.136,.301,.202,-.06,-.386,0,s).rotation.z=.17,F(o,.065,.077,.166,-.032,-.125,0,i),Ee(o,.111,.138,.093,0,-.004,0,i),Ee(o,.118,.093,.103,-.024,.071,0,r),Ee(o,.073,.108,.094,-.063,.021,0,r),Ee(o,.027,.031,.021,.103,-.013,0,i);for(let a of[-1,1])Ee(o,.012,.008,.011,.101,.006,a*.034,"#211c18",6),se(o,[-.044,-.219,a*.186],[.077,-.429,a*.228],.057,s),se(o,[.077,-.429,a*.228],[.353,-.307,a*.166],.041,i),Ee(o,.057,.046,.04,.353,-.307,a*.166,i,8);return Ue(o),o}var sl=new Map;function rl(n,e,t){let o=K(n);for(let s of[-1,1])L0(o,e[0],e[1],e[2]*s,.934,.717,"#fff2cc",.49),L0(o,t[0],t[1],t[2]*s,.673,.454,"#ff2110",.56);if(!sl.has(e[2])){let s=r0(256,128,(i,r,a)=>{let f=i.createImageData(r,a);for(let p=0;p<a;p++)for(let c=0;c<r;c++){let D=c/r*9,d=Math.abs((p/a-.5)*5),u=.34+D*.184,U=(d-e[2])/u,_=Math.exp(-U*U*1.5)*Math.min(1,D*1.5)*Math.pow(1-D/9,1.76);f.data.set([255,236,198,Math.round(83*_)],(c+r*p)*4)}i.putImageData(f,0,0)},!0,!0);s.blending=H.AdditiveBlending,s.map.userData.keep=!0,sl.set(e[2],s)}return ke(o,9,5,e[0]+4.49,.018,0,sl.get(e[2])),o.visible=!1,o}function Pf(n,e,t=!1,o=!1){let s=K(n),[i,r]=pW[e],a=fW[i],f=e===2,{length:p,width:c}=a;s.name=i,s.userData={wheels:[],length:p,width:c,parked:t},G0(s,0,.003,0,p*1.46,c*1.57,.95);let D=K(s);return s.userData.ready=Promise.all([Ub(a),Ub(aW[i])]).then(([d,u])=>{let U=u.clone(!0);U.traverse($=>{$.isMesh&&$.material.name==="coat"&&($.material=$.material.clone(),$.material.color.set(r))}),s.add(U),U.visible=!1,s.userData.far=U,s.userData.local=D;let _=d.clone(!0),l=_.getObjectByName("body");o&&(s.userData.dents=new H.Vector4(0,0,0,0));let h=DW(r,l,f,t,s.userData.dents,a);for(let $ of _.children.slice()){if(!$.name.startsWith("wheel"))continue;let w=$.userData.pivot,y=K(_,w[0],w[1],$.position.z),x=K(y);x.userData.radius=y.position.y,$.position.sub(y.position),x.add($),s.userData.wheels.push(x),G0(D,y.position.x,.005,y.position.z,.92,.49,.84)}if(l.traverse($=>{$.isMesh&&(s.userData.dents&&$.material.name==="paint"&&($.userData.paintwork=!0),($.material.name==="paint"||$.material.name==="overlay")&&($.material=h))}),f&&dW(s),i==="w212"||i==="m4"){let $=i==="m4"?2.415:2.424,w=i==="m4"?.439:.455,y=149+e*64+(t?0:33),x=o?"34 SK 027":f?t?"34 T 2727":"34 T 2742":"34 BK "+y,B=K(D,$,w,0);s.userData.dents&&(s.userData.plate=B),b(B,.027,.144,.561,-.011,0,0,"#12171c",.009),Ae(B,x,.52,.113,.006,0,0,"#f6f6e9","#15191c",E/2),b(B,.005,.113,.044,.009,0,.241,"#133a87")}if(!t){let[$,w,y]=uW[i];il(D,$,e),s.userData.lights=rl(s,w,y)}D.add(_)}),s}function xf(n,e){n.visible=e<(ze?56:46);let{far:t,local:o}=n.userData;if(!n.visible||!t)return;let s=ze===2?24:ze?n.userData.parked?18:13:7.8;t.visible=e>s+(t.visible?-1:1),o.visible=!t.visible}var{abs:as,sin:lb,cos:_b}=Math;function vc(n,e,t,o,s,i,r,a=0,f){let p=js(f),c=p.length/2-.037,D=p.width/2-.018,d=n-o,u=e-s,U=_b(t),_=-lb(t),l=_b(a),h=-lb(a);if(Math.max(i,r)<=.29){let X=-d*U-u*_,G=d*_-u*U,L=.26,j=Math.max(0,as(X)-c+L)*Math.sign(X),R=Math.max(0,as(G)-D+L)*Math.sign(G),q=Math.hypot(j,R),re=L+Math.max(i,r)-q;if(re<=0)return;if(q>1e-6){let ce=-j/q,ye=-R/q,be=as(ce)>.56?ce<0?"front":"rear":ye<0?"right":"left";return{depth:re,nx:ce*U-ye*_,nz:ce*_+ye*U,front:ce,right:ye,side:be,post:!0,lever:G*ce-X*ye}}}let $=as(U*l+_*h),w=as(U*h-_*l),y=c+$*i+w*r-as(d*U+u*_);if(y<=0)return;let x=D+w*i+$*r-as(-d*_+u*U);if(x<=0)return;let B=i+$*c+w*D-as(d*l+u*h);if(B<=0)return;let P=r+w*c+$*D-as(-d*h+u*l);if(P<=0)return;let g=Math.min(y,x,B,P),m=g===y?U:g===x?-_:g===B?l:-h,C=g===y?_:g===x?U:g===B?h:l;m*d+C*u<0&&(m=-m,C=-C);let T=m*U+C*_,A=-m*_+C*U,W=as(T)>.56?T<0?"front":"rear":A<0?"right":"left";return{depth:g,nx:m,nz:C,front:T,right:A,side:W}}function Bf(n,e,t,o,s,i,r,a,f=0){let p=vc(e,t,o,s,i,r,a,f,n);if(!p||n.x==null)return p;let c=vc(n.x,n.z,n.yaw,s,i,r,a,f,n);if(!(c&&c.depth>=p.depth-1e-8))return p}var al=[[-32,10.1],[-20,9.8],[-5,10.18],[4,10.15],[21,9.45],[34,9.98],[41,7.7],[44.8,.1],[44.7,-13],[41.6,-25],[42,-39],[38,-47],[25,-50.9],[7,-50],[-9,-52.2],[-24,-50.1],[-37,-47],[-43.5,-40],[-43,-25],[-45,-10],[-44,1],[-40,8.2]],UW=[[-10.7,5.18,.037,2],[36.22,-20,E/2+.22,4],[-37.1,-29,-E/2,5],[32.33,-42,.15,6],[-23.78,5.12,-.076,3],[30.61,4.86,.094,7]],Xc=class{constructor(e){let t=new H.CatmullRomCurve3(al.map(([u,U])=>new H.Vector3(u,0,U)),!0);t.arcLengthDivisions=1200,this.length=t.getLength(),this.at=(u,U=0)=>{let _=(u/this.length%1+1)%1,l=t.getPointAt(_),h=t.getTangentAt(_);return{x:l.x-h.z*U,z:l.z+h.x*U,yaw:Math.atan2(-h.z,h.x)}};let o=K(),s=O("road","#998f88",2.2,this.length/3.3),i=[],r=[],a=[];for(let u=0;u<=336;u++){for(let _ of[-1,1]){let{x:l,z:h}=this.at(this.length*u/336,_*3.59);i.push(l,-.013,h),r.push((_+1)/2,u/336)}let U=2*u;u&&a.push(U-2,U-1,U,U,U-1,U+1)}let f=new H.BufferGeometry;f.setAttribute("position",new H.Float32BufferAttribute(i,3)),f.setAttribute("uv",new H.Float32BufferAttribute(r,2)),f.setIndex(a),f.computeVertexNormals(),e0(o,f,s,0,0,0,!1);let p="#d6cdb6",c=Math.ceil(this.length/1.21),D=t.getSpacedPoints(1500),d=[[0,10.2],[0,-51.2],[-43,-22.37],[42,-22.37]].map(([u,U])=>{let _=1/0,l=0;return D.forEach((h,$)=>{let w=(h.x-u)**2+(h.z-U)**2;w<_&&(_=w,l=$)}),this.length*l/(D.length-1)});for(let u=0;u<c;u++){let U=this.length*u/c,_=this.at(U),l=d.some(h=>n0(h-U)<2.72);u%3===0&&!l&&(b(o,1.26,.006,.081,_.x,-.005,_.z,p).rotation.y=_.yaw);for(let h of[-1,1]){let $=this.at(U,3.62*h);if($.x>39&&$.z>4.82&&$.z<13.18)continue;let w=this.at(U-.5*this.length/c,3.62*h),y=this.at(U+.5*this.length/c,3.62*h);b(o,j0(y.x-w.x,y.z-w.z)-.007,l?.051:.123,.173,$.x,-.014,$.z,["#bfb7a8","#cbc3b3","#ada99e"][u%3]).rotation.y=$.yaw;let x=this.at(U,3.22*h);b(o,1.46,.005,.057,x.x,-.005,x.z,p).rotation.y=x.yaw}}for(let u of d)for(let U=-3;U<=3;U++){let _=this.at(u+U*.594);b(o,.348,.006,6.09,_.x,-.005,_.z,p).rotation.y=_.yaw}Ue(o),this.parked=UW.map(([u,U,_,l])=>{let h=Pf(Qe,l,!0);h.position.set(u,0,U),h.rotation.y=_;let{length:$,width:w}=h.userData;return e.wall(u,U,$*n0(_e(_))+w*n0(Y(_)),$*n0(Y(_))+w*n0(_e(_)),!1),h}),this.traffic=[11,23,45,58,86,116,151,185,218,260].map((u,U)=>({d:u*this.length/280,dir:U%2?-1:1,speed:3,model:Pf(Qe,U)}))}update(e,t,o=0,s){for(let i of this.parked)xf(i,j0(e.x-i.position.x,e.z-i.position.z)),i.visible&&(i.position.y=s?.active?s.depth(i.position.x,i.position.z)*.18:0);for(let i of this.traffic){let r=this.at(i.d,i.dir*(1.73-(i.offset||0))),a=e.x-r.x,f=e.z-r.z,p=_e(r.yaw)*i.dir,c=-Y(r.yaw)*i.dir,D=a*p+f*c,d=n0(a*c-f*p),u=r.z>4?5.65:7.72,U=1/0;!e.driving&&d<1.69&&D>=0&&(U=Z0(0,D-i.model.userData.length/2-.86));let _=!1;if(e.car&&j0(e.car.x-r.x,e.car.z-r.z)<16)for(let m of[-1.52,0,1.52]){let C=e.car.x+m*_e(e.car.yaw)-r.x,T=e.car.z-m*Y(e.car.yaw)-r.z,A=C*p+T*c;A>=0&&n0(C*c-T*p)<2.03&&(_=!0,U=Q0(U,Z0(0,A-i.model.userData.length/2-1.55)))}i.wait=_&&U<2.8?(i.wait||0)+t:0,i.wait>1.35&&!i.passing&&i.shoulder==null&&this.traffic.every(C=>{if(C===i)return!0;if(C.passing||C.offset>.04)return!1;let T=((C.d-i.d)*i.dir+this.length)%this.length;return C.dir===i.dir||T>26&&T<this.length-5})&&(i.passing=!0,i.start=i.d,i.wait=0),i.passing&&((i.d-i.start)*i.dir+this.length)%this.length>12&&(i.passing=!1);let l=i.passing?3.46:0;if(e.car&&_&&!i.passing&&i.wait>.65&&i.shoulder==null){let m=this.at(i.d,0),C=(e.car.x-m.x)*Y(m.yaw)+(e.car.z-m.z)*_e(m.yaw);n0(C)<.45&&n0(Y(e.car.yaw-m.yaw))<.23&&(i.shoulder=i.d)}i.shoulder!=null&&(((i.d-i.shoulder)*i.dir+this.length)%this.length>12?i.shoulder=null:l=-.82);let h=(i.offset||0)+Z0(-t*2.4,Q0(t*2.4,l-(i.offset||0)));if(h!==i.offset){let m=this.at(i.d,i.dir*(1.73-h)),{length:C,width:T}=i.model.userData;(!e.car||!vc(e.car.x,e.car.z,e.car.yaw,m.x,m.z,C/2,T/2,m.yaw,e.car))&&(i.offset=h)}for(let m of this.traffic){if(m===i)continue;let C=((m.d-i.d)*i.dir+this.length)%this.length;if(m.dir!==i.dir){if(m.passing||m.offset>.04){let T=((m.d-m.start)*m.dir+this.length)%this.length;U=Q0(U,Z0(0,C-Z0(6,26-T)))}continue}U=Q0(U,Z0(0,C-5.54))}let $=s?.active?s.grip(r.x,r.z):null;i.speed=$?dy(i.speed,u,U,$,t):Q0(u,U*1.55,i.speed+t*2.63),i.passing&&(i.speed=Q0(i.speed,4.2)),i.d=(i.d+i.dir*t*i.speed+this.length)%this.length;let w=i.model;i.point=r;let y=j0(a,f);if(xf(w,y),!w.visible)continue;w.position.set(r.x,$?s.depth(r.x,r.z)*.18:0,r.z),$&&s.vehicle(i,r,i.speed,t),w.rotation.y=r.yaw+(i.dir===1?0:E);let{wheels:x,lights:B}=w.userData;B&&(B.visible=o>.37);let P=this.at(i.d+i.dir*2.5).yaw,g=So(r.yaw,P);for(let m of x)m.parent.position.x>0&&(m.parent.rotation.y=g),m.rotation.z-=t*i.speed/m.userData.radius}}};function mf(n,e,t,o,s,i){let r=t-e,a=new H.CylinderGeometry(s,o,r,32),f=e0(n,a,i,0,e+r/2,0,!1),p=a.attributes.position,c=a.attributes.normal,D=[];for(let l=0;l<p.count;l++)p.getY(l)<0||D.push([l,p.getX(l)/s,p.getZ(l)/s,c.getY(l)>.9]);let d=K(n),u=new H.Vector3(0,1,0),U=new H.Vector3,_=new H.Quaternion;return{surface:d,level(l,h=0){if(d.visible=f.visible=l>.005,!f.visible)return;U.copy(u).applyQuaternion(_.copy(n.quaternion).invert());let $=U.x+h*.3,w=U.z,y=Math.max(.32,U.y),x=(s-o)/r;for(let[B,P,g,m]of D){let C=(P*$+g*w)/y,T=Math.max(2e-4,Math.min(r,(l*r-o*C)/(1+x*C))),A=o+x*T;p.setXYZ(B,P*A,T-r/2,g*A),m&&c.setXYZ(B,$,y,w)}c.needsUpdate=p.needsUpdate=!0,d.position.y=e+l*r,d.quaternion.setFromUnitVectors(u,U.set($,y,w).normalize())}}}var Wt=7,qa=6;function ei(n){return n.hand==null?null:n.hand===Wt?{id:Wt,sips:n.sips??2}:{id:n.hand}}function vi(n,e){n.hand=e?.id??null,n.hand===Wt?n.sips=e.sips??2:delete n.sips}function Xi(n){return n.goods?eo[n.goods][0]:n.id===Wt?["Bo\u015F bardak","Yar\u0131m espresso","\xC7ift espresso"][n.sips]:Vo[n.id][0]}function hb(n){if(n.hand!==Wt||!ei(n).sips)return!1;n.sips=ei(n).sips-1;let e=Vo[Wt][3];return Kt(n,Object.fromEntries(Object.entries(e).map(([t,o])=>[t,o/2]))),!0}function $b(n,e,t){let o=n.car.cargo;if(e==="take"){let s=o[t];if(!s)return;if(s.goods)n.bag.push(s.goods);else{if(n.hand!=null)return"\xD6nce elini bo\u015Falt.";vi(n,s)}return o.splice(t,1),Xi(s)+" bagajdan al\u0131nd\u0131."}if(o.length>=qa)return"Bagaj dolu.";if(e==="store"&&n.hand!=null)o.push(ei(n)),vi(n,null);else if(e==="pack"&&n.bag[t])o.push({goods:n.bag.splice(t,1)[0]});else return;return Xi(o.at(-1))+" bagaja kondu."}var Kc=[[-2.85,-3.83],[-2.94,1.69],[9.84,-95.7],[5.69,21],[-20.16,-120.87]];function gf(n){let e=K(n),t=[[0,-71],[43,-71],[57,71],[59,72],[59,77],[55,77],[54,72],[41,-67],[0,-67]];e0(e,new H.LatheGeometry(t.map(([r,a])=>new H.Vector2(r/1e3,a/1e3)),32),Rs("#fcf4da",.76),0,0,0),e0(e,new H.CylinderGeometry(.055,.049,.072,32,1,!0),"#135344",0,-.004,0);for(let r of[-1,1])Ae(e,"KIYI",.071,.029,0,0,r*.055,null,"#ffe6a5",r<0?Math.PI:0);Ue(e);let{surface:o,level:s}=mf(e,-.066,.073,.04,.053,Rs("#552712",.24)),i=F(o,.034,.034,.001,0,6e-4,0,Rs("#c99259",.41),24);return e.fill=(r,a=0,f=0)=>{s(.426*(r-a),f),i.visible=r===2},e.fill(2),e}function wb(n){n.bins=Kc.slice();for(let[e,t]of Kc){let o=K(n.static,e,0,t),s=O("bronze","#204941");F(o,.272,.234,.8,0,.42,0,s,20);for(let i of[.08,.77])F(o,.28,.28,.04,0,i,0,"#ccad77",20);F(o,.296,.296,.059,0,.84,0,s,20),F(o,.22,.22,.009,0,.873,0,"#141d24",20);for(let i of[-1,1])b(o,.329,.159,.018,0,.57,i*.271,"#143832"),Ae(o,"ATIK",.278,.096,0,.57,i*.282,null,"#ffedcd",i<0?Math.PI:0);G0(o,0,.024,0,.95,.95,.74),n.wall(e,t,.54,.54,!1)}}var kc=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Qc=class{constructor(e){this.w=e,this.models=[],this.sync()}sync(){var t;let{c:e}=this.w;this.models.forEach(o=>o.visible=!1);for(let[o,s]of(e.cups||[]).entries()){if(e.place!==s.place)continue;let i=(t=this.models)[o]??(t[o]=gf(Qe));i.scale.setScalar(.78),i.position.set(s.x,s.y+.057,s.z),i.visible=!0,i.fill(s.sips)}}table(){let{c:e,home:t}=this.w;if(!t){for(let o of[-5,5])for(let s of[2.1,-2.19,-5.31])if(e.z>0==s>0&&kc(e,{x:o,z:s})<1.68)return{x:o-.274,z:s+.194,y:.775}}}spot(){let{c:e,home:t}=this.w;if(e.hand===Wt){if(!t&&this.w.bins.some(([o,s])=>s>0==e.z>0&&Math.hypot(e.x-o,e.z-s)<1.42))return{id:"dispose",name:"Barda\u011F\u0131 \xE7\xF6pe at"};if(this.table())return{id:"putCup",name:"Masaya b\u0131rak"}}else if(e.hand==null){let o,s=1.7;for(let i of e.cups||[])i.place!==e.place||kc(e,i)>=s||!t&&Math.abs(i.x)<7&&i.z>0!=e.z>0&&Math.abs(i.z)<1.7||(o=i,s=kc(e,i));if(o)return{id:"pickup",name:Xi({id:Wt,sips:o.sips})+" \xB7 Al",cup:o}}}use(e){let t=this.w,o=t.c;if(e.id==="dispose"&&o.hand===Wt)return vi(o,null),"Barda\u011F\u0131 \xE7\xF6pe att\u0131n.";if(e.id==="pickup"&&o.hand==null)return t.grasp.pickup(e.cup),o.cups.splice(o.cups.indexOf(e.cup),1),vi(o,{id:Wt,sips:e.cup.sips}),this.sync(),"Barda\u011F\u0131 ald\u0131n.";if(o.hand!==Wt)return;let s=o.cups??(o.cups=[]);if(s.length>=12)return"\xD6nce b\u0131rakt\u0131\u011F\u0131n bardaklardan birka\xE7\u0131n\u0131 topla.";let i=this.table();if(!i){let r=o.x+.78*Math.sin(t.yaw),a=o.z-.78*Math.cos(t.yaw);if(!t.can(r,a)||!t.home&&It(r,a)&&a>24)return"Barda\u011F\u0131 b\u0131rakmak i\xE7in d\xFCz bir yer se\xE7.";i={x:r,z:a,y:!t.home&&It(r,a)?t.sand.height(r,a):.025}}return s.some(r=>r.place===o.place&&kc(r,i)<.16)?"Burada zaten bir bardak var.":(s.push({...i,sips:ei(o).sips,place:o.place}),vi(o,null),this.sync(),"Barda\u011F\u0131 b\u0131rakt\u0131n. E ile geri alabilirsin.")}};var{min:Na,max:Rc,abs:ki,sin:r1,cos:Cf}=Math;function lW(n,e,t){let o=e.attributes.position,s=e.index.array,i=n.scale.x,r=Uint32Array.from({length:o.count},(D,d)=>d);function a(D){for(;r[D]!==D;)D=r[D]=r[r[D]];return D}for(let D=0;D<s.length;D+=3){let d=a(s[D]);r[a(s[D+1])]=d,r[a(s[D+2])]=d}let f=new Uint8Array(o.count),p=new Uint8Array(o.count),c=new Uint8Array(o.count);for(let D=0;D<o.count;D++){let d=o.getX(D)*i,u=o.getY(D)*i+n.position.y,U=o.getZ(D)*i,_=a(D);d<.241||d>.465||u<.721||u>1.099||U<-.572||U>-.155?c[_]=2:c[_]||(c[_]=1),t&&d>1.25&&d<1.72&&u>.93&&ki(U)<.29&&(f[_]=1),(d<-.56||d>.94||u<.26||u>1.335||ki(U)<.58)&&(p[_]=1),!f[_]&&ki(U)>.695&&u<1.07&&(f[_]=U<0?4:5)}for(let D=0;D<o.count;D++){let d=a(D);f[D]=c[d]===1?6:f[d]===1?1:p[d]?0:f[d]}return f}function yb(n,e){let t=new H.BufferGeometry;for(let[o,s]of Object.entries(n.attributes))t.setAttribute(o,s);return t.setIndex(e),t}function bb(n,e,t){let o=t===nt.m4,s=t.length<4,[i,r,a]=t.door,[f,p,c]=t.mirror,[D,d,u,U,_]=t.wheel,l=Cf(U),h=r1(U),$=K(n,s?-1.03:-1.79,s?.86:1.04,0),w=K(n,s?.74:.9,s?.85:1,0),y=[-1,1].map(T=>K(n,f,p,T*c)),x=[-1,1].map(T=>K(n,i,.71,T*r));x[0].name="leftDoor",x[1].name="rightDoor",w.name="hood",y[0].name="leftMirror",y[1].name="rightMirror";let B=[$,w,...y,...x].map(T=>K(T,-T.position.x,-T.position.y,-T.position.z)),P=K(n,D,d,u);P.rotation.z=-U;let g=K(P),m=K(g);g.name="steeringWheel",m.rotation.z=U,B.push(K(m,-D,-d,-u)),y.forEach((T,A)=>B[A+4].add(T));let C=B.map(T=>{let A=K(T);return A.position.copy(e.position),A.scale.copy(e.scale),A});for(let T of e.children){if(!T.isMesh)continue;let A=T.geometry,W=A.index.array,X=A.attributes.position,G=o?lW(e,A,T.userData.paintwork):null,L=q=>{let re=(X.getY(q)*e.scale.x+e.position.y-d)*l+(X.getX(q)*e.scale.x-D)*h,ce=X.getZ(q)*e.scale.x-u;return re*re+ce*ce>(_-.024)**2},j=[],R=C.map(()=>[]);for(let q=0;q<W.length;q+=3){let re=W[q],ce=W[q+1],ye=W[q+2],be=e.scale.x/3,Z=(X.getX(re)+X.getX(ce)+X.getX(ye))*be,fe=e.position.y+(X.getY(re)+X.getY(ce)+X.getY(ye))*be,He=(X.getZ(re)+X.getZ(ce)+X.getZ(ye))*be,ie=ki(He);if(!o){let M=T.material.name;if(M.startsWith("Wiper_")||t===nt.mini&&(M.startsWith("WoodFine")||M==="Alu_int"&&Z<.515&&He>.13&&fe>.647)||t===nt.fiat&&M==="Volante"||t===nt.w212&&M.startsWith("mat_")&&Z>.3&&Z<.552&&Math.abs(He-u)<.205&&fe>.65&&fe<.985)continue;let I=ki(Z-f)<.143&&ki(fe-p)<.09&&ie>c-.065&&M!=="glass",k=Z>i-a&&Z<i&&ie>r-.115&&fe>.26&&fe<(s?1.23:1.34),De=Z>w.position.x&&ie<r*.73&&fe>(s?.7:.865)&&M==="paint",ae=Z<$.position.x&&ie<r*.71&&fe>(s?.4:.65)&&M!=="glass";(I?R[He<0?2:3]:k?R[He<0?4:5]:De?R[1]:ae?R[0]:j).push(re,ce,ye);continue}if(G[re]===6&&L(re)&&L(ce)&&L(ye))continue;let Ve=Z<-1.89&&fe>1.069&&ie<.74,We=Z<-1.78&&ie<.607&&fe>.655&&(Z<-2.16||fe>1.015)&&T.material.name!=="glass",J=Z>.35&&Z<.75&&ie>.805&&fe>.935&&fe<1.11;(Ve||We?R[0]:J?R[He<0?2:3]:G[re]?R[G[re]]:j).push(re,ce,ye)}j.length!==W.length&&(R.forEach((q,re)=>{if(!q.length)return;let ce=new H.Mesh(yb(A,q),T.material);ce.castShadow=T.castShadow,ce.receiveShadow=!0,C[re].add(ce)}),j.length?T.geometry=yb(A,j):T.visible=!1)}return{pivot:$,lid:B[0],hood:w,mirrors:y,doors:x,steering:g}}function _W(n,e,t){let o=e.parent,s=e.position.clone(),i=new H.Vector3,r=null,a=0;return(f,p)=>{let c=t<0?f.leftMirror:f.rightMirror,D=c<=0;if(D?r===!1?(Qe.attach(e),i.set(.64,1.06,t*1.23).applyQuaternion(n.getWorldQuaternion(new H.Quaternion)),a=0):r===null&&(e.visible=!1):(r&&(o.add(e),e.position.copy(s),e.visible=!0,e.rotation.set(0,0,0)),e.rotation.x=t*(100-c)*.007),r=D,!(!D||!e.visible)){if(a+=p,a>9){e.visible=!1;return}a>2||(i.y-=9.81*p,e.position.addScaledVector(i,p),e.position.y<.078&&(e.position.y=.078,i.y=ki(i.y)>.55?-i.y*.32:0,i.x*=.65,i.z*=.65),i.y&&(e.rotateX(t*p*7),e.rotateZ(p*4)))}}}function hW(n,e){let t=r0(128,128,i=>{for(let r=0;r<46;r++){let a=19+9*Cf(r*2.7),f=64+32*r1(r*3.4)*Cf(r),p=64+33*Cf(r*.77),c=i.createRadialGradient(f,p,0,f,p,a);c.addColorStop(0,"#ffffff80"),c.addColorStop(1,"#ffffff00"),i.fillStyle=c,i.fillRect(f-a,p-a,a*2,a*2)}},!0,!0),o=Array.from({length:12},(i,r)=>{let a=new H.Sprite(new H.SpriteMaterial({map:t.map,transparent:!0,depthWrite:!1}));return a.name="engineSmoke",a.material.color.set(r%3?"#aeb4ba":"#414448"),n.add(a),a}),s=0;return(i,r,a,f,p,c,D)=>{s=c?0:s+p;let d=Na(1,Rc((r-.45)*1.9,(58-i.cooling)/60,(52-i.engine)/52,0))*Rc(0,1-s/55);for(let u=0;u<o.length;u++){let U=o[u];if(U.visible=d>.01,!U.visible)continue;let _=(f*.54+u/o.length)%1;U.position.set(e*.405-_*(.49+a*.14)+.11*r1(u+4*_),.93+_*(2.03+.24*r1(u)),.19*r1(u*4)+.39*_*Cf(u+3*_)),U.scale.setScalar(.49+1.72*_),U.material.rotation=2*u+_*(u%2?1:-1),U.material.opacity=d*Na(1,_*9)*(1-_*_)*(D?.27:.72)}}}function Pb(n,e){let{local:t,plate:o}=n.userData,{hood:s,mirrors:i}=e,r=i.map((d,u)=>_W(t,d,u?1:-1)),a=hW(t,n.userData.length),f=0,p=0,c=0,D=0;return(d,u,U,_,l)=>{let h=d.health,$=1-h.front/100,w=ki(u.speed),y=Rc(0,($-.18)/.82);f+=U,f>U&&$>p&&(c+=5*($-p)),p=$;let x=Na(1,w*.08)+(_&&h.engine>0?.13:0),B=y*(.145+x*(.048+.063*r1(f*19)+.026*r1(f*33)));if(!y)D=c=0;else for(let P=Na(.1,U);P>0;P-=1/120){let g=Na(P,.008333333333333333);c+=((B-D)*280-c*6.2)*g,D=Rc(0,Na(.43,D+c*g))}s.rotation.z=D,s.rotation.x=y*.028,o&&(o.rotation.x=y*.28,o.rotation.z=-y*.33,o.position.y=(n.name==="m4"?.439:.455)-y*.09,o.position.x=(n.name==="m4"?2.415:2.424)-.105*$);for(let P of r)P(h,U);a(h,d.heat,w,f,U,_,l)}}var{cos:fl,sin:pl,min:$W,abs:xb}=Math,Bb=n=>E*(.75+1.5*n),a1="#eee5cb",f1="#151b1f";function Ja(n,e,t,o,s){return e0(n,new H.TorusGeometry(e,t,16,e>.12?128:64),s,0,0,o)}function ti(n,e,t,o,s=.009){let i=F(n,e,e,s,0,0,t,o,48);return i.rotation.x=E/2,i}function Ya(n,e,t,o,s=.18){let i=K(n,e,t,o);return i.rotation.set(0,-E/2,-s,"ZYX"),i}function wW(n,e,t,o){let s=e==="w212",i=e==="mini",r=Ya(n,0,0,0,0),a=O(s?"leather":i?"walnut":"enamel",s?"#22202a":i?"#ed9957":a1);Ja(r,t,s?.019:.014,0,a),Ja(r,t-.009,.002,-.009,o);let f=i?3:s?4:2;for(let c=0;c<f;c++){let D=K(r);if(D.rotation.z=s?[.09,E-.09,1.36*E,1.64*E][c]:i?2*E*c/3+E/6:c*E,b(D,t-.018,s?.051:.024,.014,t*.55,0,-.008,s?a:o,.006),s){b(D,.066,.034,.008,.108,0,.003,O("rubber",f1),.004);for(let d=-1;d<=1;d++)b(D,.009,.002,.002,.108+d*.016,0,.008,Se(a1))}else if(i)for(let d=0;d<4;d++){let u=ti(D,.007-d*8e-4,0,f1,.002);u.position.x=.05+d*.023}else b(D,.105,.014,.006,.09,0,.001,a,.003)}let p=s?.057:.039;if(ti(r,p,-.019,s?a:o,.056),Ja(r,p*.81,.003,.01,o),ti(r,p*.77,.011,s?a:i?f1:"#972e20"),s){Ja(r,.021,.0018,.016,o);for(let c=0;c<3;c++){let D=K(r);D.rotation.z=c*E*2/3,b(D,.0025,.021,.002,0,.01,.017,o)}}else Ae(r,i?"MINI":"500",.042,.017,0,0,.017,null,a1);Ue(r,!0)}function yW(n,e,t,o,s,i,r){let a=K(n,e,t,.009),f=s==="clock",p=i?"#362d26":"#fff0d0";ti(a,o+.008,-.014,O("rubber",f1),.029),Ja(a,o+.002,.004,.001,r);let c=r0(384,384,U=>{U.translate(192,192);let _=U.createRadialGradient(0,0,42,0,0,192);_.addColorStop(0,i?"#fff1cd":"#2d3339"),_.addColorStop(1,i?"#c1ac85":"#09151a"),U.fillStyle=_,U.fillRect(-192,-192,384,384),U.textAlign="center",U.textBaseline="middle";let l=f?60:s==="fuel"?10:40;for(let h=0;h<=(f?59:l);h++){let $=f?h*E/30-E/2:Bb(h/l),w=h%5===0;if(U.strokeStyle=U.fillStyle=s==="rpm"&&h>31||s==="fuel"&&h<2?"#dc4730":p,U.lineWidth=w?6:2.5,U.beginPath(),U.moveTo(177*fl($),177*pl($)),U.lineTo((w?148:163)*fl($),(w?148:163)*pl($)),U.stroke(),!w)continue;let y=f?h/5||12:s==="km/h"?4*h:s==="fuel"?["E","\xBD","F"][h/5]:h/5;U.font="bold 31px Arial",U.fillText(String(y),121*fl($),121*pl($))}f||(U.font="bold 23px Arial",U.fillStyle=p,U.fillText(s==="rpm"?"\xD71000":s==="fuel"?"L":s,0,63))});e0(a,new H.CircleGeometry(o,56),c,0,0,.003,!1);let D=(U,_)=>{let l=K(a,0,0,_);return b(l,U*o,o*.041,.001,o*(U/2-.13),0,0,Se(f?p:"#e33b23")),l},d=D(.99,.006),u=f?D(.72,.008):null;return ti(a,o*.083,.009,r,.004),d.name=s==="km/h"?"speedometer":s==="rpm"?"tachometer":s,U=>{d.rotation.z=f?E/2-U*E/30:-Bb($W(1,U)),u&&(u.rotation.z=E/2-U*E/360)}}function mb(n,e,t,o){let s=t==="w212",i=t==="mini",r=O("polished","#b2b5b6"),a=O("leather",s?"#292529":"#272620"),f=O(s||i?"walnut":"enamel",s?"#ac7146":i?"#e29558":"#87c7b1");wW(e,t,o.wheel[4],r);let p=K(n);b(p,.22,.497,o.width*.85,.677,.412,0,a,.038),b(p,.83,.065,o.width*.85,.226,.334,0,a);let c=Ya(p,s?.493:i?.55:.561,s?.834:.744,0),D=s?1.48:i?1.186:1.089;b(c,D,.182,.041,0,0,-.023,f,.016),b(c,D,.039,.081,0,.104,-.024,a,.017);for(let x of[-.086,.084])b(c,D-.016,.006,.005,0,x,0,r,.002);let d=(x,B,P,g,m,C=!1)=>yW(x,B,P,g,m,C,r),u,U,_,l,h;if(s){let x=Ya(p,.432,.923,-.36,.26);b(x,.392,.108,.118,0,.038,-.052,a,.035),b(x,.411,.179,.078,0,-.009,-.042,a,.035),u=d(x,0,0,.06,"km/h"),U=d(x,-.128,-.008,.046,"rpm"),_=d(x,.128,-.008,.046,"fuel"),l=d(c,0,.03,.034,"clock");for(let B of[-.106,.106,-.654]){b(c,.118,.063,.018,B,.031,.006,r,.008),b(c,.111,.055,.008,B,.031,.014,f1,.004);for(let P=-2;P<=2;P++)b(c,.104,.003,.009,B,.031+P*.009,.018,"#515155");b(c,.017,.006,.014,B,.031,.021,r,.003)}h=K(x,0,-.041,.016)}else if(i){let x=Ya(p,.48,.797,-.049,.27);x.rotation.y+=.19,b(x,.236,.207,.128,0,-.013,-.071,a,.062),u=d(x,0,0,.084,"km/h",!0);let B=Ya(p,.505,.813,.319,.37);b(B,.203,.113,.1,0,0,-.052,a,.046),_=d(B,.048,0,.039,"fuel"),U=d(B,-.048,0,.039,"rpm"),h=K(x,0,-.053,.017),Ae(c,"COOPER",.128,.028,-.357,.008,.004,null,a1)}else{let x=Ya(p,.51,.853,-.25,.36);ti(x,.09,-.048,O("enamel",a1),.094),u=d(x,0,0,.071,"km/h",!0),h=K(x,0,-.044,.017),_=d(c,.06,.043,.032,"fuel",!0),Ae(c,"500",.093,.051,.228,0,.004,null,a1),b(c,.164,.011,.013,.227,-.045,.004,r,.005)}if(!s)for(let x of[-1,1]){let B=K(c,x*(D/2-.062),.02,.003);ti(B,.038,.002,f1),Ja(B,.04,.004,.004,r);for(let P=-2;P<=2;P++)b(B,.068-.005*xb(P),.004,.005,0,P*.012,.008,"#52534e")}let $=K(c,i?0:.062,s?-.044:-.019,.005);b($,.151,.046,.013,0,0,0,r,.007),b($,.144,.039,.009,0,0,.008,f1,.004);for(let x of[-1,1]){let B=K($,.056*x,0,.016);ti(B,.014,0,r),ti(B,.011,.006,a)}Ae($,s?"FM   97.2":"88  92  96  100  104",.076,.022,0,0,.014,"#20231e","#f4cb89");let w=r0(256,62,()=>{});h0(h,.062,.015,0,0,.002,w),Ue(c,!0);let y="";return(x,B,P,g,m)=>{if(e.rotation.x=-x.steer*2.03,p.visible=P,!P)return;let C=xb(x.speed)*3.6;u(C/160),U?.(mo(B)?0:x.rpm/8e3),_(B.fuel/Do),l?.(m);let T=x.flash?x.signal:"",A=String(Math.floor(B.mileage/100)).padStart(6,"0"),W=A+T+g;if(W===y)return;y=W;let X=w.map.image.getContext("2d");X.fillStyle="#0d1513",X.fillRect(0,0,256,62),X.font="bold 39px monospace",X.fillStyle=g?"#ffce7b":a1,X.textAlign="center",X.fillText(A.slice(0,-1)+"."+A.slice(-1),128,45),X.fillStyle="#6aff9a",(T==="left"||T==="hazard")&&X.fillText("\u25C0",23,43),(T==="right"||T==="hazard")&&X.fillText("\u25B6",233,43),w.map.needsUpdate=!0}}var{sin:cl,cos:Dl,abs:bW,min:gb,round:dl}=Math,Tf=n=>E*(.75+1.5*n),oi="#d8f5ff",ul="#ffbd50",Ul="#ff5536";function PW(n,e,t){let o=n.createLinearGradient(0,0,0,t);o.addColorStop(0,"#172635"),o.addColorStop(.7,"#050d13"),o.addColorStop(1,"#101922"),n.fillStyle=o,n.fillRect(0,0,e,t),n.textBaseline="middle",n.textAlign="center";function s(i,r,a){n.save(),n.translate(i,198);for(let f of[176,171,144])n.beginPath(),n.arc(0,0,f,Tf(0),Tf(1)),n.lineWidth=f===171?5:1.8,n.strokeStyle=f===171?"#419cb4":"#8095a0",n.stroke();for(let f=0;f<=40;f++){let p=Tf(f/40),c=f%5===0,D=i>512&&f>=33?Ul:oi;n.lineWidth=c?5:2.4,n.strokeStyle=D,n.beginPath(),n.moveTo(164*Dl(p),164*cl(p)),n.lineTo((c?145:154)*Dl(p),(c?145:154)*cl(p)),n.stroke(),c&&(n.fillStyle=D,n.font="bold 28px Arial",n.fillText(String(f/5*r),121*Dl(p),121*cl(p)))}n.fillStyle=oi,n.font="bold 21px Arial",n.fillText(a,0,76),n.restore()}s(204,20,"km/h"),s(820,1,"\xD71000")}function Cb(n,e,t,o,s,i,r){let a=K(n,o,s,i);a.rotation.z=-.3;let f=K(a);return f.rotation.y=-E/2,b(f,e+.009,t+.009,.008,0,0,-.005,"#0e1017",.004),h0(f,e,t,0,0,0,r),f}function Tb(n,e){let t=K(n,e,0,.002);return b(t,.052,.0019,9e-4,.019,0,0,Se("#ff3c17",1.7)),b(t,.027,68e-5,.001,.029,0,21e-5,Se("#ffeeb8",1.3)),Ee(t,.006,.006,.002,0,0,6e-4,"#475867"),t}function Ob(n,e,t){let{local:o}=n.userData;if(n.userData.steering=e,n.name!=="m4")return mb(o,e,n.name,t);let s=K(o),i=Cb(s,.338,.131,.565,.926,-.375,r0(1024,396,PW)),r=Tb(i,-.1017),a=Tb(i,.1017);r.name="speedometer",a.name="tachometer";let f=r0(256,288,()=>{});h0(i,.078,.087,0,.002,.001,f);let p=r0(640,288,()=>{}),c=Cb(s,.26,.118,.489,.943,.011,p);c.parent.rotation.y=.11;let D=O("polished","#8794a3");for(let $ of[-1,1])b(c,.277,.002,.003,0,.06*$,0,D);let d=K(e);d.rotation.y=-E/2;let u=t.wheel[4];e0(d,new H.TorusGeometry(u,.019,20,160),O("leather","#24262b",18,2),0,0,0).name="steeringRim";let U=new H.TorusGeometry(u,.01935,20,6,.075);e0(d,U,O("leather","#c9dc67"),0,0,0).rotation.z=E/2-.0375;let _=K(e);for(let $ of[-1,1]){let w=K(_,-.028,-.012,$*.103);w.rotation.x=-$*.24,b(w,.014,.042,.054,0,0,0,O("rubber","#181e24"),.006),b(w,.004,.03,.011,-.008,0,-$*.013,D,.002);for(let x=0;x<3;x++)b(w,.002,.002,.008,-.011,.005*(x-1),-$*.013,"#323843");for(let x of[-.009,.009])b(w,.004,.014,.021,-.007,x,$*.008,"#313943",.002),b(w,.001,.0014,.007,-.0095,x,$*.008,Se(oi)),x>0&&b(w,.001,.007,.0014,-.0095,x,$*.008,Se(oi));let y=K(s,.412,.921,-.375+$*.139);y.rotation.z=-.365,b(y,.008,.078,.026,0,0,0,D,.004),b(y,.004,.002,.011,-.005,.022,0,"#141b20"),$>0&&b(y,.004,.011,.002,-.005,.022,0,"#141b20")}Ue(_,!0),b(c,.257,.002,.002,0,-.061,.002,Se("#51cfdf")),b(c,.273,.012,.018,0,.064,-.003,O("leather","#161b21"),.004);let l="",h="";return($,w,y,x)=>{if(e.rotation.x=-$.steer*2.03,s.visible=y,!y)return;let B=bW($.speed)*3.6,P=mo(w)?0:$.rpm;r.rotation.z=-Tf(gb(1,B/160)),a.rotation.z=-Tf(gb(1,P/8e3));let g=$.speed<-.05?"R":B<.2?"P":"D"+$.gear,m=$.flash?$.signal:"",C=[g,dl(B),m,x,P>0].join();if(C!==l){l=C;let W=f.map.image.getContext("2d");W.fillStyle="#09131d",W.fillRect(0,0,256,288),W.textAlign="center",W.fillStyle=oi,W.font="bold 109px Arial",W.fillText(String(dl(B)),128,155),W.font="bold 30px Arial",W.fillText("km/h",128,191),W.font="bold 42px Arial",W.fillStyle=ul,W.fillText(g,128,232),W.fillStyle="#7bf998",W.font="bold 56px Arial",(m==="left"||m==="hazard")&&W.fillText("\u25C0",41,54),(m==="right"||m==="hazard")&&W.fillText("\u25B6",215,54),x&&W.fillText("\u25D6\u2261",125,52),f.map.needsUpdate=!0}let T=[w.fuel.toFixed(1),Math.floor(w.mileage/10),dl(w.heat*40)].join();if(T===h)return;h=T;let A=p.map.image.getContext("2d");A.fillStyle="#091421",A.fillRect(0,0,640,288),A.fillStyle="#273748",A.fillRect(0,0,640,54),A.fillStyle=oi,A.font="bold 26px Arial",A.fillText("S  /  27     \u2022     YOL B\u0130LG\u0130S\u0130",25,37),A.font="bold 21px Arial",A.fillStyle="#97bccb",A.fillText("YAKIT",28,95),A.fillText("MESAFE",353,95),A.font="bold 46px Arial",A.fillStyle=w.fuel<=5?ul:oi,A.fillText(w.fuel.toFixed(1)+" L",26,155),A.fillStyle=oi,A.fillText((w.mileage/1e3).toFixed(2)+" km",350,155,268);for(let W=0;W<40;W++)A.fillStyle=W<w.fuel?W<5?ul:"#83cdda":"#26384b",A.fillRect(29+W*14.65,179,11,20);A.font="bold 24px Arial",A.fillStyle=w.heat>.7?Ul:oi,A.fillText("HARARET",28,259),A.fillStyle="#1f364a",A.fillRect(195,240,414,14),A.fillStyle=w.heat>.7?Ul:"#77c7d7",A.fillRect(195,240,414*w.heat,14),p.map.needsUpdate=!0}}function xW(n,{pivot:e,lid:t},o){if(o.length<4){n=K(n),t=K(t);for(let r of[n,t])r.scale.set(o.length/4.78,.77,o.width/1.9)}let s=O("canvas","#21272e");b(t,.41,.035,1.09,-2.008,1.022,0,s,.012),b(t,.036,.35,1.068,-2.185,.847,0,s,.016),b(t,.014,.146,.55,-2.326,.771,0,"#13181e",.008),Ae(t,"34  SK  027",.515,.115,-2.335,.77,0,"#f1f4e9","#132131",-E/2),b(n,.75,.045,1.19,-1.9,.665,0,s),b(n,.05,.356,1.18,-1.62,.86,0,s);for(let r of[-1,1])b(n,.646,.356,.055,-1.94,.85,.564*r,s),se(t,[-1.797,.99,.51*r],[-2.125,1,.51*r],.021,"#484e53");let i=Array.from({length:qa},(r,a)=>{let f=K(n,-2.117+Math.floor(a/3)*.27,.686,(a%3-1)*.346),p=K(f);b(p,.244,.168,.302,0,.085,0,O("canvas",a%2?"#b37b46":"#377568"),.024);for(let d of[-1,1])b(p,.247,.17,.021,0,.086,d*.09,"#eac17b");let c,D;return d=>{f.visible=!!d,d&&(d.id===Wt&&!c&&(c=gf(f),c.position.y=.074),d.goods==="ball"&&!D&&(D=s1(f,0,.112,0,.112)),c&&(c.visible=d.id===Wt,c.fill(d.sips)),D&&(D.visible=d.goods==="ball"),p.visible=d.goods!=="ball"&&d.id!==Wt)}});return{pivot:e,boxes:i}}function BW(n,e){let t=e.glass[6],o=(_,l)=>Pc(e,_*t,l),s=new H.Vector3,i=new H.Vector3(0,0,1),r=[K(n),K(n)];for(let _ of r)b(_,.014,.012,.554*t,0,0,.276*t,"#121b23");let a=new H.BufferGeometry,f=[],p=120;for(let _=0;_<p;_++){let l=(Math.random()-.5)*1.24,[h,$,w]=o(l,.009+Math.random()**2*(.03+.24*(Math.abs(l)/.62)**12));f.push(h+.008,$+.011,w)}a.setAttribute("position",new H.Float32BufferAttribute(f,3));let c=new H.Points(a,new H.PointsMaterial({color:"#cebda6",size:.0025,opacity:.18,transparent:!0,depthWrite:!1}));c.name="sealDust",n.add(c);let D=new H.BufferGeometry,d=new Float32Array(440*3),u=new H.Points(D,new H.PointsMaterial({color:15005183,size:.0036,transparent:!0,opacity:.55,depthWrite:!1}));D.setAttribute("position",new H.BufferAttribute(d,3)),u.frustumCulled=!1,n.add(u);let U=Array.from({length:440},()=>({u:Math.random()*1.27-.635,h:Math.random()*.62,delay:0}));return(_,l,h,$,w,y)=>{if(c.visible=w>.35&&!$,a.setDrawRange(0,Math.round(Math.max(0,w-.35)/.65*p)),y)for(let P of U)P.delay=2;let x=.055+1.53*(.5-.5*Math.cos(_*2*E));for(let[P,g]of[-.01,.57].entries()){let m=o(g,.007),C=o(g-.55*Math.cos(x),.55*Math.sin(x)+.007),T=r[P];T.position.set(...m),T.quaternion.setFromUnitVectors(i,s.set(...C).sub(T.position).normalize())}if(u.visible=$&&l>.04,!u.visible)return;let B=0;for(let P of U){let{u:g,h:m}=P,C=g<-.01?-.01:.57;_&&Math.hypot(g-C,m)<.56&&Math.abs(Math.atan2(m,C-g)-x)<.22&&(P.delay=1+Math.random()*2),P.delay-=h*l,!(P.delay>0)&&(d.set(o(g,m),B++*3),P.h-=h*.022,P.h<0&&(P.h=.62))}D.setDrawRange(0,B),D.attributes.position.needsUpdate=!0}}function Sb(n){let{local:e}=n.userData,t=nt[n.name],o=bb(e,e.getObjectByName("body"),t);n.userData.doors=o.doors,n.userData.radius=t.wheel[4];let s=Ob(n,o.steering,t),i=Pb(n,o),{pivot:r,boxes:a}=xW(e,o,t),f=il(e,t.seat,0),p=rl(e,t.head,t.tail),c=[-1,1].map(U=>{let _=K(e),l=Se("#ff9409",3.1);for(let[$,w,y]of t===nt.m4?[[2.22,.708,.702],[-2.258,.903,.664]]:[t.head,t.tail])b(_,.05,.052,.19,$,w,y*U,l).rotation.y=-U*.41,L0(_,$+.08*Math.sign($),w,y*U,.69,.45,"#ff770a",.89);let h=o.mirrors[U<0?0:1];return _.userData.blinker=b(h,.1,.026,.028,.012,-.007,U*.091,l),_}),D=K(e),d=K(e);for(let U of[D,d])U.scale.set(-t.tail[0]/2.27,t.tail[1]/.9,t.tail[2]/.691);for(let U of[-1,1])b(D,.044,.045,.29,-2.261,.86,.528*U,Se("#ff1610",2)).rotation.y=-U*.18,L0(D,-2.345,.86,.53*U,.68,.34,"#ff1f0f",.77),b(d,.048,.035,.116,-2.303,.81,.406*U,Se("#fffcce",2));let u=BW(e,t);return(U,_,l,h,$,w,y,x)=>{let B=_.health;n.userData.dents.set(1-B.front/100,1-B.rear/100,1-B.left/100,1-B.right/100),i(_,U,l,h,$),f.visible=h&&!$,p.visible=B.front>8&&(U.lights??(h&&w)),s(U,_,$,p.visible,x),D.visible=h&&U.braking&&B.rear>6,d.visible=h&&U.speed<-.02,c[0].visible=U.flash&&(U.signal==="left"||U.signal==="hazard"),c[1].visible=U.flash&&(U.signal==="right"||U.signal==="hazard"),c.forEach((g,m)=>{g.userData.blinker.visible=g.visible&&o.mirrors[m].parent.parent===o.doors[m]});let P=Math.max(0,.7-B.rear/100);r.rotation.z+=((_.open?-1.31:-P*.09)-r.rotation.z)*(1-Math.exp(-l*7)),r.rotation.x=P*.034,a.forEach((g,m)=>g(_.cargo[m])),u(U.sweep,y,l,$,_.grime,U.cleaning)}}function st(n,e,t){let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)}var b3=(n,e,t)=>n+(e-n)*t,Ic=class{constructor(e,t,o){w0(this,"time",0);w0(this,"duration",1.95);let{w:s,p:i}=e;this.entering=s.c.driving,this.heading=o,this.camera=u0.position.clone(),this.focus=new H.Vector3,u0.getWorldDirection(this.focus).multiplyScalar(this.entering?3.8:6.5).add(u0.position);let[r,a]=Js(i,t.x,t.z);this.x=r,this.z=a,this.side=a<0?-1:1,this.handle=new H.Vector3,this.limit=1.08;let[f,p,c]=e.spec.door;for(let D=.2;D<=1.08;D+=.08){let d=Tt(i,f-c*Math.cos(D),this.side*(p+.02+c*Math.sin(D)));if(s.paths.hits(d.x,d.z,.08)||e.inTraffic(d.x,d.z,.08)){this.limit=Math.max(.24,D-.09);break}}}step(e,t){let{w:o,p:s,model:i}=e,r=this.side,a=o.player,f=a.root,p=this.time;this.time+=t;let c=this.entering?this.time:this.duration-this.time,D=st(c,.29,.83)*(1-st(c,1.48,1.91)),d=this.limit*D,u=i.userData.doors?.[r<0?0:1];u&&(u.rotation.y=r*d);let U=this.entering?.28:.05,_=this.entering?1.89:1.65;p<U&&this.time>=U&&A0("doorOpen"),p<_&&this.time>=_&&A0("doorClose");let l=st(c,0,.36),h=st(c,.31,.78),$=st(c,.76,1.45),w=st(c,.68,1.1)*(1-st(c,1.21,1.54)),[y,x,B]=e.spec.door,P=b3(b3(this.x,y-B+.12,l)-.38*h,e.spec.seat[0],$),g=b3(b3(this.z,r*(x+.61),l)+r*.16*h,e.spec.seat[2],$),m=Tt(s,P,g),C=s.yaw+E/2+r*E/2;if(f.rotation.y=this.heading+So(this.heading,C)*l-r*E*.5*st(c,.62,1.21),f.position.set(m.x,.025+i.position.y-.032*w-.05*$,m.z),f.visible=c<1.44,a.shade.visible=c<1.09,a.motion){let T=Tt(s,y-(B-.22)*Math.cos(d),r*(x+.04+(B-.22)*Math.sin(d)));Object.assign(a.motion,{target:this.handle.set(T.x,.85,T.z),arm:r<0?0:1,weight:st(c,.04,.29)*(1-st(c,.69,1.03)),seated:$,lean:.17*l*(1-$)+.62*w,step:c<.68?mW(this.x,this.z,c):0})}return this.time>=this.duration?(this.entering&&s.health.engine>0&&s.fuel>0&&A0("ignition"),a.shade.visible=!0,a.motion&&Object.assign(a.motion,{target:null,seated:null,lean:0,step:0}),e.blend={time:0,eye:u0.position.clone(),rotation:u0.quaternion.clone()},!0):!1}view(e){let t=e.p,o=this.side,s=st(this.time,0,.38),i=Tt(t,-2.56,o*4.14),r=Tt(t,-.1,o*.66),a=1;for(let f=.1;f<=1;f+=.045)if(e.w.paths.hits(b3(r.x,i.x,f),b3(r.z,i.z,f),.16,!0)){a=f-.055;break}u0.position.set(b3(this.camera.x,b3(r.x,i.x,a),s),b3(this.camera.y,1.59+.48*a,s),b3(this.camera.z,b3(r.z,i.z,a),s)),u0.lookAt(b3(this.focus.x,r.x,s),b3(this.focus.y,.89,s),b3(this.focus.z,r.z,s))}};function mW(n,e,t){return t<.36?Math.min(1.5,Math.hypot(n+.39,Math.abs(e)-1.45)*3):.81}var{min:Mc,max:qc,abs:gW,sin:ll,cos:Of,atan2:Hb,hypot:Wb,PI:Ab}=Math;var jc=(n,e)=>Wb(n.x-e.x,n.z-e.z),p1=(n,e)=>new H.Vector3(n.x,e,n.z);function CW(){let n=O("rubber","#151a1c"),e=O("polished","#a7b1b3"),t=K(),o=K(),s=K();b(t,.112,.105,.255,0,.067,.036,O("enamel","#0f995a"),.03),b(t,.09,.18,.08,0,-.018,-.043,n,.014).rotation.x=.21,se(t,[0,.076,.137],[0,.042,.295],.024,e),se(t,[0,.016,.103],[0,-.07,.089],.013,n),se(t,[0,-.07,.089],[0,-.084,-.036],.014,n),se(t,[0,-.086,-.045],[0,-.166,-.105],.032,e),Ue(t),b(o,.334,.025,.049,0,0,0,n),b(o,.317,.037,.034,0,.023,0,"#1d9b7e"),Ue(o);let i=se(o,[0,0,0],[0,0,1],.017,e),r=new H.Vector3(0,1,0),a=new H.Vector3,f=Array.from({length:24},()=>se(s,[0,0,0],[0,1,0],.024,n,8));function p(u,U,_){a.subVectors(_,U),u.position.copy(U).lerp(_,.5),u.scale.y=a.length()+.011,u.quaternion.setFromUnitVectors(r,a.normalize())}let c=new H.Vector3,D=new H.Vector3;function d(u,U){c.copy(u);let _=qc(.23,1.26-u.distanceTo(U)*.15);for(let l=0;l<f.length;l++){let h=(l+1)/f.length;D.copy(u).lerp(U,h),D.y=qc(.082,D.y-4*_*h*(1-h)),p(f[l],c,D),c.copy(D)}}return t.visible=o.visible=s.visible=!1,{nozzle:t,wiper:o,hose:s,line:d,shaft:i,segment:p}}var Nc=class{constructor(e){w0(this,"wait",0);w0(this,"greeted",!1);this.auto=e,this.worker=e.w.walkers.find(t=>t.staff?.id==="attendant")}arrive(e,t){let{p:o,w:s,stopped:i,boarding:r}=this.auto;if(!on(o)){this.greeted=!1,this.wait=0,this.question=null;return}if(this.greeted||r||!s.c.driving||!i||t.KeyW||t.KeyS||t.ArrowUp||t.ArrowDown){this.wait=0;return}this.wait+=e,this.wait>.55&&o.fuel<Do-.01&&(this.greeted=!0,this.question="fuel")}order(e){let{p:t,w:o,stopped:s}=this.auto,i=o.c;if(!s||!on(t)||this.active)return"Pompan\u0131n yan\u0131nda dur.";let r=E5(t,e);if(!r)return t.fuel>=Do?"Depo dolu.":"Depoya s\u0131\u011Facak bir tutar gir.";if(r.fee>i.cash)return"Bakiyen yetersiz.";let a=Tt(t,-this.auto.spec.length*.275,0),f=o.dispensers.filter(p=>p.s===(t.z>-2.25?1:-1));this.rack=f.sort((p,c)=>jc(p,a)-jc(c,a))[0],this.side=Js(t,this.rack.x,this.rack.z)[1]<0?-1:1,this.quote=r,this.job=e,this.greeted=!0,this.rack.meter.display(0,0),this.start(!1)}start(e){let{p:t,drive:o}=this.auto,s=this.side,i=this.rack;this.tools??(this.tools=CW()),this.active=!0,this.wash=e,this.question=null,o.speed=o.slip=0,o.cleaning=e,this.elapsed=0,this.amount=0,this.lastMeter=-1,this.lastSweep=-1,this.origin=p1(this.worker.staff,.15),this.pick=p1({x:i.x+.52*i.dir,z:i.z},.15),this.lane=this.pick.clone(),this.lane.z+=i.s*.67,this.lane.y=0,this.mount=p1(i,1.22),this.anchor=this.mount.clone().add(new H.Vector3(-.1*i.dir,.48,0));let{length:r,width:a}=this.auto.spec;this.inlet=p1(Tt(t,-r*.275,s*a*.485),r<4?.675:.79),this.goal=p1(Tt(t,e?.68:-r*.275-s*.24,s*(a/2+(e?.27:.5))),0),this.goal.y=gW(this.goal.z+2.25)<.62?.15:0,this.out=jc(this.origin,this.pick)/1.85,this.walk=.36+jc(this.lane,this.goal)/1.89,this.duration=e?3.25:2.15+this.quote.litres*.121,this.end=this.out+.35+this.walk+.55,this.initialDirt=t.grime,this.target=new H.Vector3,this.worker.serving=!0,this.worker.pose="",this.worker.q.shade.visible=!0,this.caption=e?"Cam temizli\u011Fi":"Pompa haz\u0131rlan\u0131yor"}update(e){let{w:t,p:o,drive:s}=this.auto,i=this.worker,r=i.q,a=this.side,f=this.rack,p=this.tools,{nozzle:c,hose:D,wiper:d}=p;this.elapsed+=e;let u=this.elapsed,U=this.end+this.duration,_=u>=U,l=_?this.end-(u-U):Mc(u,this.end),h=st(l,this.out+.35,this.out+.71),$=st(l,this.out+.71,this.out+.35+this.walk),w=st(l,0,this.out),y=st(l,this.end-.55,this.end),x=qc(0,Mc(1,(u-this.end)/this.duration)),B=r.root.position;B.copy(this.origin).lerp(this.pick,w).lerp(this.lane,h).lerp(this.goal,$);let P=Mc(2.1,Wb(i.x-B.x,i.z-B.z)/qc(.001,e)),g=Hb(B.x-i.x,B.z-i.z);i.x=B.x,i.z=B.z,i.pace=P;let m=st(l,this.out-.18,this.out+.21),C=Hb(f.x-this.pick.x,f.z-this.pick.z),T=o.yaw+(a>0?Ab:0),A=P>.15&&y<.05?g:l<this.out+.38?C:T;r.root.rotation.y+=So(r.root.rotation.y,A)*Mc(1,e*9);let W=r.root.rotation.y;this.target.set(B.x+ll(W)*.42-Of(W)*.18,B.y+1.02,B.z+Of(W)*.42+ll(W)*.18),this.target.lerp(this.mount,1-st(l,this.out+.17,this.out+.61));let X=l>this.out+.16;if(this.wash){this.caption=x===1?"Cam temizlendi":"Emre \xF6n cam\u0131 siliyor";let G=x*Ab*6,L=.5-.5*Of(G),j=this.auto.spec,R=.19+.36*(.5-.5*Of(G*.5)),q=a*(.55-1.06*L)*j.glass[6],[re,ce]=Pc(j,q,R),ye=p1(Tt(o,re,q),ce+.025),be=p1(Tt(o,re-.08,a*(j.width/2-.1-.23*L)),ce+.11);d.visible=X,X&&(this.target.lerp(be,y),d.position.copy(this.target).add(new H.Vector3(.03,.37,.02)).lerp(ye,y),d.rotation.set(0,o.yaw,-.48,"YXZ"),d.worldToLocal(be.copy(this.target)),p.segment(p.shaft,be,be.clone().set(0,.023,0))),x>0&&x<1&&Math.floor(x*6)!==this.lastSweep&&(this.lastSweep=Math.floor(x*6),A0("wipe")),o.grime=this.initialDirt*(1-x)}else{let G=this.inlet.clone().addScaledVector(new H.Vector3(ll(T),0,Of(T)),-.28);if(G.y-=.038,this.target.lerp(G,y),X!==c.visible&&A0("latch"),f.rack.visible=!X,D.visible=c.visible=X,X&&(c.position.copy(this.target),c.rotation.y=W+So(W,T)*y,c.rotation.x=-.12*(1-y),p.line(this.anchor,c.localToWorld(new H.Vector3(0,-.158,-.103)))),x>0){this.lastMeter<0&&A0("pump");let L=Math.floor(x*50);L!==this.lastMeter&&(this.lastMeter=L,this.amount=this.quote.litres*x,f.meter.display(this.amount,Math.round(this.quote.fee*x)),this.caption=this.amount.toFixed(2)+" L  \xB7  \u20BA"+Math.round(this.quote.fee*x))}x===1&&(this.caption="Dolum tamamland\u0131")}if(r.motion&&Object.assign(r.motion,{arm:1,target:this.target,weight:m,lean:y*(this.wash?.36:.29)}),l<=0&&_){if(this.active=!1,s.cleaning=!1,i.serving=!1,delete i.pace,r.motion&&Object.assign(r.motion,{target:null,lean:0}),r.root.position.copy(this.origin),i.x=this.origin.x,i.z=this.origin.z,this.question=this.wash?"tip":"wash",!this.wash){let G=o.fuel,L=bc(t.c,this.job);o.fuel<=G&&(this.auto.message=L,this.question=null,f.meter.display(0,0))}this.auto.saveNeeded=!0}}view(){let e=this.auto.p,t=this.side,o=this.wash,s=Tt(e,o?3.04:-4.34,t*(o?2.72:2.24)),i=Tt(e,o?.68:-1.1,t*.95);u0.position.set(s.x,o?2.2:1.84,s.z),u0.lookAt(i.x,1.02,i.z)}};var{east:TW,west:Za,north:e4,south:OW}=At,Wn=2*(Za+TW)+1,$l=Math.floor(2*(e4+OW))+1,Yc=Wn*$l,_l=(n,e)=>n+e*Wn,Eb=n=>[n%Wn*.5-Za,Math.floor(n/Wn)*.5-e4],hl=(n,e)=>n+e*Wn,Ki=n=>Math.floor(n/4),Jc=class{constructor(e){this.walls=e,this.buckets=new Map;let t=this.blocked=new Uint8Array(Yc);for(let o of e){let[s,i,r,a]=o;for(let d=Ki(i-a-.435);d<=Ki(i+a+.435);d++)for(let u=Ki(s-r-.435);u<=Ki(s+r+.435);u++){let U=hl(u,d);this.buckets.has(U)||this.buckets.set(U,[]),this.buckets.get(U).push(o)}let f=Math.max(0,Math.ceil((s+Za-r-.36)*2)),p=Math.min(Wn-1,Math.floor((s+Za+r+.36)*2)),c=Math.max(0,Math.ceil((i+e4-a-.36)*2)),D=Math.min($l-1,Math.floor((i+e4+a+.36)*2));for(let d=c;d<=D;d++)p>=f&&t.fill(1,_l(f,d),_l(p+1,d))}this.next=new Int32Array(Yc),this.queue=new Int32Array(Yc)}hits(e,t,o=.209,s=!1){let i=this.buckets.get(hl(Ki(e),Ki(t)));if(!i)return!1;for(let r=0;r<i.length;r++){let a=i[r];if((!s||a[4])&&Math.abs(a[0]-e)<a[2]+o&&Math.abs(a[1]-t)<a[3]+o)return!0}return!1}nearest(e,t){let o=Math.round((e+Za)*2),s=Math.round((t+e4)*2),i=-1,r=1/0;for(let a=0;a<12&&i<0;a++)for(let f=Math.max(s-a,0);f<=Math.min($l-1,s+a);f++)for(let p=Math.max(0,o-a);p<=Math.min(Wn-1,o+a);p++){let c=_l(p,f),D=(e+Za-p*.5)**2+(t+e4-f*.5)**2;!this.blocked[c]&&D<r&&(i=c,r=D)}return i}flood(e){this.end=e;let{blocked:t,next:o,queue:s}=this;o.fill(-1),s[0]=e,o[e]=e;let i=0,r=1;for(;i<r;){let a=s[i++],f=a%Wn;for(let p=-1;p<=1;p++)for(let c=-1;c<=1;c++){let D=a+p+c*Wn;f+p<0||f+p>=Wn||D<0||D>=Yc||o[D]>=0||t[D]||p&&c&&(t[a+p]||t[a+c*Wn])||(o[D]=a,s[r++]=D)}}}line(e,t){if(!Number.isFinite(e[0]+e[1]+t[0]+t[1]))return!1;let o=e[0],s=e[1],i=t[0]-o||1e-9,r=t[1]-s||1e-9,a=Math.sign(i),f=Math.sign(r),p=4/Math.abs(i),c=4/Math.abs(r),D=Ki(o),d=Ki(s),u=((a>0?D+1:D)*4-o)/i,U=((f>0?d+1:d)*4-s)/r;for(;;){let _=this.buckets.get(hl(D,d));if(_)for(let l=0;l<_.length;l++){let h=_[l],$=h[0]-o,w=h[1]-s,y=($-h[2]-.285)/i,x=($+h[2]+.285)/i,B=(w-h[3]-.285)/r,P=(w+h[3]+.285)/r;if(Math.max(0,Math.min(y,x),Math.min(B,P))<Math.min(1,Math.max(y,x),Math.max(B,P)))return!1}if(u>=1&&U>=1)return!0;u<U?(D+=a,u+=p):(d+=f,U+=c)}}route(e,t,o){let s=this.nearest(e,t),i=this.nearest(o.x,o.z),r=[o.x,o.z],a=[e,t];if(s<0||i<0||this.line(a,r))return[a,r];if(this.end!==i&&this.flood(i),this.next[s]<0)return[a,r];if(this.start!==s||this.lastEnd!==i||!this.bends?.length){let f=[];for(let c=s;c!==i;c=this.next[c])f.push(Eb(c));f.push(Eb(i));let p=[];f[0]=a;for(let c=0;c<f.length-1;){let D=f.length-1;for(;D>c+1&&!this.line(f[c],f[D]);)D--;p.push(f[D]),c=D}this.bends=p,this.start=s,this.lastEnd=i}return[a,...this.bends.filter(([f,p])=>Math.hypot(f-e,p-t)>.55),r]}};var{abs:Bt,cos:wl,sin:t4,hypot:SW}=Math,Zc=class{constructor(e){w0(this,"drive",new xc);w0(this,"dir",1);let t=e.c;this.w=e,this.p=t.car??(t.car={...z5,cargo:[],open:!1}),Y9(this.p),this.manual=0,this.station=new Nc(this),this.fleet=new Map,this.mount(Object.hasOwn(nt,this.p.model)?this.p.model:"m4"),this.blocked=(o,s,i)=>this.obstacle(o,s,i),this.paths()}mount(e){this.model&&(this.model.visible=!1),this.p.model=e,this.spec=nt[e];let t=this.fleet.get(e);t||(t=Pf(Qe,this.spec.index,!0,!0),this.fleet.set(e,t),t.userData.ready=t.userData.ready.then(()=>{t.userData.kit=Sb(t)})),this.model=t,this.pushDistance=this.spec.length/2+.593}get canChoose(){let{c:e}=this.w;return this.nearby&&this.stopped&&!this.busy&&!this.manual&&!e.driving&&!e.riding&&!e.swim&&!this.p.open}choose(e){if(!this.canChoose||!Object.hasOwn(nt,e))return"Arac\u0131n yan\u0131nda dur ve bagaj\u0131 kapat.";let{p:t,w:o}=this,{length:s,width:i}=nt[e],[r,a]=Js(t,o.c.x,o.c.z);if(Math.abs(r)<s/2+.25&&Math.abs(a)<i/2+.25)return"Yeni ara\xE7 i\xE7in biraz geriye \xE7ekil.";if(this.obstacle(t.x,t.z,t.yaw,{model:e}))return"Burada yeterli bo\u015Fluk yok. A\xE7\u0131k bir yere park et.";this.mount(e),this.paths(),this.update(0,{},0,0)}paths(){let e=this.w;this.near=null,e.paths=new Jc(e.c.driving||this.manual?e.walls:[...e.walls,...ty(this.p)])}spot(){let{c:e}=this.w;if(this.busy)return;if(this.manual)return{id:"releaseCar",name:"Arabay\u0131 b\u0131rak"};if(e.driving)return{id:"driver",name:this.stopped?"Arabadan in":"\u0130nmek i\xE7in dur"};let[t,o]=Js(this.p,e.x,e.z),s=this.spec.length/2;if(t<.54-s&&t>-s-1.71&&Bt(o)<1.56)return{id:"trunk",name:this.p.open?"Bagaj\u0131 kapat":"Bagaj\u0131 a\xE7"};if(Bt(t)<s-.49&&Bt(o)<2.28)return{id:"driver",name:"Arabaya bin"};if(t>s-.55&&t<s+1.61&&Bt(o)<1.58)return{id:"push",name:"Arabay\u0131 it / \xE7ek"}}get busy(){return!!this.boarding||this.station.active===!0}get stopped(){return Math.hypot(this.drive.speed,this.drive.slip)<.2}get nearby(){return Math.hypot(this.p.x-this.w.c.x,this.p.z-this.w.c.z)<4.42}moveByHand(){let e=this.w,t=e.c,o=this.p;if(this.manual)return this.manual=0,this.drive.speed=0,this.paths(),e.pace=0,"Arabay\u0131 b\u0131rakt\u0131n.";if(!this.nearby||t.driving||t.riding||t.swim||e.companion||e.pose||t.hand!=null)return"Arabaya elin bo\u015Fken ve yaya yakla\u015F.";if(o.open)return"\xD6nce bagaj\u0131 kapat.";let[s]=Js(o,t.x,t.z),i=s>0?-1:1;for(let r of[i,-i]){let a=Tt(o,-r*this.pushDistance,0);if(!(!e.can(a.x,a.z)||this.inTraffic(a.x,a.z,.34)))return this.manual=r,Object.assign(t,a),e.pov=!1,e.jump=e.pace=0,this.drive.steer=0,this.paths(),"W ile it \xB7 S ile \xE7ek \xB7 A / D ile y\xF6n ver \xB7 E ile b\u0131rak"}return"Tamponlar\u0131n \xF6n\xFC kapal\u0131. Y ile yol yard\u0131m\u0131 \xE7a\u011F\u0131r."}tow(e=!1){let t=this.w,o=t.c,s=this.p,i=this.drive;return!this.stopped||o.swim||o.riding||t.companion||t.pose||t.trial?.active?"\xD6nce dur ve etkinli\u011Fi tamamla.":(this.manual=0,Object.assign(i,{speed:0,slip:0,spin:0,steer:0,braking:!1,signal:"",impact:null}),Object.assign(s,e?{x:82,z:.8,yaw:0}:{x:104,z:-5.4,yaw:Math.PI/2}),this.station.greeted=!1,s.open=!1,o.driving=!1,Object.assign(o,Tt(s,0,1.75)),t.pov=!1,t.ready=!1,t.yaw=-Math.PI/2,t.pace=t.jump=0,this.paths(),this.update(0,{},0,0),e?"K\u0131y\u0131 27\u2019ye geldin. Y ile benzin al.":"\xC7ekici araban\u0131 Sahil Oto\u2019ya getirdi. Y ile servisi a\xE7.")}toggle(){let e=this.w,t=e.c,o=this.p,s=this.drive;if(this.boarding)return;let i={x:t.x,z:t.z},r=e.player.root.rotation.y;if(t.driving){if(!this.stopped)return"\xD6nce fren yap ve dur.";let a;for(let f of[-.38,-.95,1.32]){let p=Math.sign(this.spec.seat[2]);for(let c of[p,-p]){let D=Tt(o,f,1.56*c);if(!(!e.can(D.x,D.z)||this.inTraffic(D.x,D.z,.35))){a=D;break}}if(a)break}if(!a)return"Kap\u0131lar engellendi. Y ile \xE7ekici \xE7a\u011F\u0131rabilirsin.";Object.assign(t,a),t.driving=!1,s.speed=s.slip=s.steer=s.wipers=0,s.braking=!1,s.signal!=="hazard"&&s.signalTo(""),e.player.root.rotation.y=E-e.yaw}else{if(e.companion)return"\xD6nce y\xFCr\xFCy\xFC\u015F\xFCn\xFC tamamla.";if(t.hand!=null)return"\xD6nce elindekini bagaja koy veya elini bo\u015Falt.";if(o.open)return"\xD6nce bagaj\u0131 kapat.";t.driving=!0,t.x=o.x,t.z=o.z,e.yaw=E/2-o.yaw}return this.paths(),e.pov=!1,e.pitch=.105,e.ready=!1,e.jump=e.pace=0,e.pose="",this.boarding=new Ic(this,t.driving?i:t,t.driving?r:E-e.yaw),t.driving&&mo(o)?mo(o)+" \xB7 Y ile yol yard\u0131m\u0131, E ile in.":t.driving?"W / S \xB7 Gaz ve geri\u3000 A / D \xB7 Direksiyon\u3000 V \xB7 Kamera":"Araban\u0131 park ettin. Bagaj i\xE7in arka tampona yakla\u015F."}inTraffic(e,t,o){for(let s of this.w.streets.traffic){if(!s.point||Bt(s.point.x-e)>5||Bt(s.point.z-t)>5)continue;let[i,r]=Js(s.point,e,t);if(Bt(i)<s.model.userData.length/2+o&&Bt(r)<s.model.userData.width/2+o)return!0}return!1}obstacle(e,t,o,s=this.p){let i=wl(o),r=t4(o),a=Bt(i),f=Bt(r),p=js(s),c=p.length/2,D=p.width/2,d=c*a+D*f,u=c*f+D*a;if(e-d<-61||e+d>At.east||t+u>15.3||t-u<-At.north)return!0;if(this.manual){let l=Tt({x:e,z:t,yaw:o},-this.manual*this.pushDistance,0);if(!this.w.can(l.x,l.z)||this.inTraffic(l.x,l.z,.34))return!0}(!this.near||Bt(this.lastX-e)>1||Bt(this.lastZ-t)>1)&&(this.lastX=e,this.lastZ=t,this.near=this.w.walls.filter(([l,h,$,w])=>Bt(l-e)<$+4&&Bt(h-t)<w+4));for(let[l,h,$,w]of this.near){let y=l-e,x=h-t;if(Bt(y)>=d+$||Bt(x)>=u+w)continue;let B=Bf(s,e,t,o,l,h,$,w);if(B)return B}let[,,U,_]=df(this.w.c);if(Bt(U-e)<3&&Bt(_-t)<3&&Bf(s,e,t,o,U,_,.36,.36))return!0;for(let l of this.w.walkers)if(!l.closed&&Bt(l.x-e)<3&&Bt(l.z-t)<3&&Bf(s,e,t,o,l.x,l.z,.23,.23))return!0;for(let l of this.w.streets.traffic){let h=l.point;if(!h||Bt(h.x-e)>5.5||Bt(h.z-t)>5.5)continue;let{length:$,width:w}=l.model.userData,y=Bf(s,e,t,o,h.x,h.z,$/2,w/2,h.yaw);if(y)return y.traffic=l,y.approach=(y.nx*wl(h.yaw)-y.nz*t4(h.yaw))*l.dir*l.speed,y}return!1}control(e){let t=this.drive;if(e==="horn")return A0("horn");e==="wipers"?t.wipers=(t.wipers+1)%3:e==="lights"?t.lights=!(t.lights??this.night):t.signalTo(e),A0("indicator")}update(e,t,o,s){let i=this.w,r=i.c,a=this.p,f=this.drive,p=this.model;this.night=o>.37;let c=SW(r.x-a.x,r.z-a.z);if(xf(p,c),!p.visible)return;let D=f.flash;if(f.accessories(e),D!==f.flash&&f.signal&&c<6&&A0("indicator"),this.station.active)this.station.update(e);else if(!this.boarding&&(r.driving||this.manual)){let _=mo(a),l=a.fuel;f.advance(a,e,t,i.snow.grip(a.x,a.z),i.weather.climate.wet,this.blocked,this.manual);let h=f.impact;h&&(A0("crash"),this.shake=Math.min(.19,h.speed*.012),this.saveNeeded=!0,f.impact=null),!_&&mo(a)?(this.saveNeeded=!0,!h&&a.fuel<=0&&!on(a)&&(this.message="Benzin bitti \xB7 Y ile yol yard\u0131m\u0131."),f.signalTo(""),f.signalTo("hazard")):!h&&l>5&&a.fuel<=5&&(this.message="Yedek yak\u0131t \xB7 M ile K\u0131y\u0131 27\u2019yi bul.");let $=this.manual?Tt(a,-this.manual*this.pushDistance,0):a;r.x=$.x,r.z=$.z,this.manual?(i.yaw=E/2-a.yaw+(this.manual<0?E:0),i.player.root.rotation.y=E-i.yaw,r.energy=Math.max(0,r.energy-Bt(f.speed)*e*.23)):i.yaw+=So(i.yaw,E/2-a.yaw)*(1-Math.exp(-e*(i.pov?40:6.5))),i.snow.active&&i.snow.vehicle(this,a,Bt(f.speed),e),this.station.arrive(e,t)}this.shake=(this.shake||0)*Math.exp(-e*7),p.position.set(a.x,i.snow.depth(a.x,a.z)*.18,a.z),p.rotation.y=a.yaw,p.rotation.x=this.shake*.22*t4(i.clock*39);let d=p.userData.local;if(d){let _=1-Math.exp(-e*8),l=r.driving&&!this.busy;d.rotation.x+=((l?f.lateral*.0028:0)-d.rotation.x)*_,d.rotation.z+=((l?f.acceleration*.00165:0)-d.rotation.z)*_}for(let _ of p.userData.wheels){let l=_.parent.position;l.y=_.userData.radius+l.z*d.rotation.x-l.x*d.rotation.z,_.parent.position.x>0&&(_.parent.rotation.y=f.steer),_.rotation.z-=e*f.speed/_.userData.radius}let u=this.boarding,U=u?(u.entering?u.time:u.duration-u.time)>=1.44:r.driving;c<24&&p.userData.kit?.(f,a,e,!!U,!!(r.driving&&i.pov&&!this.busy),this.night,s,r.date)}settle(e){if(!this.blend)return;let t=this.blend;if(t.time+=e,t.time>=.39||this.w.pov){this.blend=null;return}let o=t.time/.39,s=1-o*o*(3-2*o);u0.position.lerp(t.eye,s),u0.quaternion.slerp(t.rotation,s)}camera(){let e=this.w,t=this.p;if(e.pov){let[r,a,f]=this.spec.eye,p=this.drive,c=Tt(t,r-p.acceleration*.0026,f+p.lateral*.0018),D=Tt(t,14,f-p.steer*.66);u0.position.set(c.x,a+this.model.position.y,c.z),u0.lookAt(D.x,-1.55+this.shake*4*t4(e.clock*43)-p.acceleration*.014,D.z),u0.rotateZ(p.lateral*.0017);return}let o=t4(e.yaw),s=-wl(e.yaw),i=6.72+Bt(this.drive.speed)*.067;for(let r=1.1;r<i;r+=.17)if(e.paths.hits(t.x-r*o,t.z-r*s,.38,!0)){i=r-.18;break}u0.position.set(t.x-i*o,2.68+i*Math.max(-.12,e.pitch),t.z-i*s),u0.lookAt(t.x+o*2.37,1.04+this.shake*t4(e.clock*43),t.z+s*2.37)}};var sn="#ede3ce",o4="#414e50",HW="#edaa3f",Qi=3.8,c1=39.6,Gn=143-c1,En=Gn+E*16.6,D1=En+65.7,n4=D1+5*E,bl=n4+19.4;function Ri(n,e=0){let t,o,s;return n<Gn?(t=c1+n,o=9,s=0):n<En?(s=(n-Gn)/16.6,t=143+16.6*Y(s),o=-7.6+16.6*_e(s)):n<D1?(t=143-(n-En),o=-24.2,s=E):n<n4?(s=E+(n-D1)/10,t=77.3+10*Y(s),o=-14.2+10*_e(s)):(t=67.3,o=-14.2+n-n4,s=1.5*E),{x:t+e*Y(s),z:o+e*_e(s),yaw:s}}var Pl="M"+Array.from({length:133},(n,e)=>{let{x:t,z:o}=Ri(bl*e/132);return t.toFixed(2)+" "+o.toFixed(2)}).join(" L")+" V9";function yl(n,e,t,o,s,i,r){let a=Math.ceil((t-e)/.58),f=[],p=[],c=[];for(let d=0;d<=a;d++){let u=e+(t-e)*d/a;for(let _ of[o,s]){let{x:l,z:h}=Ri(u,_);f.push(l,i,h),p.push((_-o)/3.21,u/3.21)}let U=2*d;d&&c.push(U-2,U-1,U,U,U-1,U+1)}let D=new H.BufferGeometry;D.setAttribute("position",new H.Float32BufferAttribute(f,3)),D.setAttribute("uv",new H.Float32BufferAttribute(p,2)),D.setIndex(c),D.computeVertexNormals(),e0(n,D,r,0,0,0,!1)}function AW(n){let e=O("road","#998f88"),t=O("stone","#e9d7b9"),o=[57-c1,130-c1,En+13,En+48];for(let[i,r]of[[0,42],[42,Gn],[Gn,En],[En,D1],[D1,bl]]){let a=K(n.static);yl(a,i,r,-Qi,Qi,-.006,e),i>=Gn&&yl(a,i,r,Qi,Qi+1.74,-.013,t),i>=Gn&&i<D1&&yl(a,i,r,-Qi-1.58,-Qi,-.016,t);let f=Math.ceil((r-i)/1.128),p=(r-i)/f;for(let c=0;c<f;c++){let D=i+(c+.5)*p,{x:d,z:u,yaw:U}=Ri(D),_=o.some(h=>Math.abs(D-h)<1.848),l=D<Gn&&d>62.48&&d<72.14;!_&&!l&&c%3===1&&D>5&&D<bl-2.56&&(b(a,1.441,.006,.089,d,.002,u,sn).rotation.y=U);for(let h of[-1,1]){if(h<0&&(D<Gn&&d>62.72&&d<116.28||D>n4&&u>-9.62)||D<5.21)continue;let w=Ri(D,h*3.418),y=Ri(D,h*Qi),x=D<Gn||D>=En&&D<D1||D>n4?1:1+h*Qi/(D<En?16.6:10);_||(b(a,p*x+.023,.006,.073,w.x,.002,w.z,sn).rotation.y=U),b(a,p*x-.018,_?.029:.103,.164,y.x,0,y.z,["#b7b1a3","#d5cabb","#c5bcad"][c%3]).rotation.y=U}}Ue(a)}let s=K(n.static);for(let i of o){let{x:r,z:a}=Ri(i);for(let f=-2;f<=2;f++)b(s,.327,.008,6.466,r+f*.619,.003,a,sn);for(let f of[-1,1])for(let p=-5;p<=5;p++)b(s,.176,.015,.322,r+.242*p,.009,a+4.12*f,"#e5b853")}for(let i of[65.43,69.18])b(s,3.27,.007,.196,i,.004,4.89,sn);for(let[i,r]of[[49-c1,1],[103-c1,-1],[137-c1,1],[En+6,1],[En+58,1],[n4+13,1]]){let{x:a,z:f,yaw:p}=Ri(i,1.842*r),c=K(s,a,.003,f);c.rotation.y=p+(r<0?E:0),b(c,2.24,.009,.157,-.08,0,0,sn);for(let D of[-1,1])b(c,.963,.009,.152,.678,0,.236*D,sn).rotation.y=D*.513;Ue(c)}Ue(s)}function WW(n){let e=K(n.static),t="#233437";ke(e,104.8,12.74,114,-.017,19.18,O("stone","#ede4d6",24,3)),b(e,99.18,1.47,.38,117.09,-.74,25.61,O("masonry","#9b917e",48,1));for(let o=67.5;o<166;o+=2.5){let s=Math.min(2.5,166-o);F(e,.047,.06,1.1,o,.53,25.75,t,8);for(let i of[.39,.7,1.05])b(e,s,.038,.044,o+s*.5,i,25.75,t)}for(let o of[13.272,23.626,24.168])b(e,104,.016,.089,114,-.001,o,o<14?"#a97f5c":sn);Ue(e)}function EW(n){let e=K(n.static),t=O("polished","#889394");for(let o of[.42,.679,1.061,1.46,1.867,2.266,2.643]){let s=Ri(Gn+o*16.6,4.779),i=Math.round(s.x*10)/10,r=Math.round(s.z*10)/10,a=K(e,i,0,r);a.rotation.y=o-E/2-.44,F(a,.069,.116,1.54,0,.774,0,t,9),F(a,.168,.192,.371,0,.188,0,o4,9),b(a,1.094,.809,.082,0,1.59,0,sn);for(let f of[-1,1]){b(a,1.016,.745,.016,0,1.59,.045*f,"#a52d23");for(let p of[-1,1])b(a,.552,.183,.019,-.018,1.59+.142*p,f*.056,sn).rotation.z=p*.635}n.wall(i,r,.359,.359,!1),Ue(a)}for(let[o,s,i,r]of[[120.4,4.119,-E/2,"\u0130\u011EDE PARKI   \u2022   10 m"],[136.4,13.373,-E/2,"YAMA\xC7 CADDES\u0130   \u21B0"],[72.02,-14.674,E,"\u21B1   BEBEK MERKEZ"],[61.7,13.395,E/2,"\u2190   MEYDAN  \u2022  SAH\u0130L"]]){F(e,.052,.075,2.965,o,1.49,s,o4,9);let a=d=>[o+Y(i)*d,s+_e(i)*d],[f,p]=a(.084),[c,D]=a(.133);b(e,3.133,.617,.086,f,2.665,p,sn).rotation.y=i,Ae(e,r,3.056,.549,c,2.665,D,"#165648",sn,i),n.wall(o,s,.176,.176)}Ue(e)}function GW(n){for(let t=0;t<5;t++){let o=K(n.static),s=63+20.5*t;for(let i=0;i<3;i++){let r=s+2.52+6.09*i;ut(o,r,-37.22,.937+.28*te(r),i%2?"olive":"cypress")}for(let i=0;i<16;i++)$t(o,s+1.281*i,0,-37.27,.983,.827+.47*te(i+s),24,i)}let e=K(n.static);for(let[t,o,s]of[[65.8,-32,"olive"],[69,-30.5,"cypress"],[153,-31.2,"olive"],[158,-28.4,"cypress"],[161,-25.8,"cypress"],[164.4,-22.3,"olive"],[164.54,11.42,"cypress"],[164.16,-30.6,"cypress"],[165.18,-27.84,"cypress"],[164.12,19.72,"cypress"],[161.34,14.18,"olive"],[157.98,19.8,"cypress"],[164.32,23.7,"olive"]]){ut(e,t,o,.818+.165*te(t),s),n.wall(t,o,.481,.481);for(let i=-1;i<=1;i++)$t(e,t+i*.527,0,o,.549,.692,30,i,!0)}for(let t of[84.54,110.73,125.91,142.85])F(e,.063,.081,4.718,t,2.339,13.28,o4,9),F(e,.157,.184,.423,t,.217,13.28,o4,9),F(e,.136,.142,.049,t,.484,13.28,HW,9),se(e,[t,4.3,13.28],[t,4.81,13.28-1.137],.051,o4),b(e,.326,.106,.83,t,4.71,13.28-1.324,o4),b(e,.237,.049,.756,t,4.639,13.28-1.322,Se("#ffe8b4",1.56)),n.wall(t,13.28,.337,.337);Ue(e)}function Gb(n){let e=At.east-At.side,t=At.north-37;n.wall(At.side+e/2,-37-t/2,e,t);let o=K(n.static);ke(o,115,86.6,119.5,-.024,-17.7,O("lawn","#c5c790",29,22)),ke(o,46.12,25.39,93,-.012,-7.263,O("plaza","#c6bdb0",18,10)),ke(o,77,2.23,112,-.019,-28.9,O("stone","#e9d7b9",23,1)),ke(o,7.71,3.54,152.62,-.017,-7.92,O("plaza","#ddc7ab",3,1));for(let[s,i]of[[-37,-22.19],[-19.93,3.83]]){let r=i-s,a=(s+i)*.5;b(o,.46,.651,r,62.39,.315,a,O("stonework","#c7b5a1")),b(o,.51,.099,r,62.39,.658,a,sn),n.wall(62.39,a,.466,r,!1);for(let f=0;f<r-.37;f+=.631)$t(o,62.383,.661,s+.316+f,.372,.6,19,f)}ke(o,3.35,1.964,62.14,-.012,-21.06,O("plaza","#dac6aa")),Ue(o),AW(n),WW(n),EW(n),GW(n)}var Sf=(n,e)=>Math.abs(n-82)<7&&e<-12.46&&e>-18.16,zb=(n,e)=>Math.abs(n-104)<8&&e<-7.3&&e>-17.7;function LW(n,e){n.root.traverse(t=>{if(!t.isSkinnedMesh||!t.material.name.endsWith("_body"))return;let o=t.material.clone(),s=document.createElement("canvas");s.width=s.height=896;let i=s.getContext("2d");i.drawImage(o.map.image,0,0,896,896);let r=e==="mechanic",a=e==="cashier",f=r?"#152437":"#02694e",p=r?"#ff792f":"#ffca42";function c(d,u,U,_,l){i.fillStyle=l,i.fillRect(d,u,U,_)}function D(d,u,U,_,l=!1){i.save(),i.translate(d,u),l&&i.rotate(E),c(-U/2,-U*.2,U,U*.4,f),c(-U/2,U*.16,U,U*.04,p),i.font="900 "+Math.round(U*.22)+"px Arial",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff8e1",i.fillText(_,0,-U*.01,U*.92),i.restore()}if(!r){if(i.globalCompositeOperation="color",a)c(0,302,896,594,f);else{c(282,0,330,696,f);for(let d of[0,620])c(d,370,276,381,f)}i.globalCompositeOperation="source-over"}if(a)D(524,602,72,"DERYA");else{for(let d of[0,641])c(d,503,255,23,p),c(d,530,255,9,"#e7e9df");for(let d of[106,603])c(298,d,300,16,p),c(298,d+20,300,8,"#d6e0d7");D(448,220,178,r?"SAH\u0130L OTO":"KIYI 27",!0),D(518,518,72,r?"CEM":"EMRE"),D(377,518,70,r?"SAH\u0130L":"KIYI 27")}o.map=new H.CanvasTexture(s),o.map.flipY=!1,o.map.colorSpace=H.SRGBColorSpace,o.map.anisotropy=4,t.material=Ls(o)})}function Fb(n){n.staff=[];function e(t,o,s,i,r,a,f,p,c=0){let D=n.npc(r,a,i,f,!1,s);LW(D,t),D.root.position.y=c;let d={id:t,name:o,x:r,z:a,angle:f,r:p};n.walkers.at(-1).staff=d,n.staff.push(d),c||n.wall(r,a,.44,.44,!1)}e("attendant","Emre ile konu\u015F \xB7 Benzin","courier",0,82,-2.25,0,1.85,.15),e("mechanic","Cem Usta ile konu\u015F \xB7 Servis","denim",3,106.62,-8.55,-.86,1.86),e("cashier","Derya ile konu\u015F \xB7 Market","sage",1,82,-16.91,0,2.36)}function Vb(n){let e=K(n.static),t="#162b36",o="#f2eee2",s="#116655",i="#e76625",r=O("bronze","#63727b"),a=Se("#fff3cd",2),f=(u,U,_,l,h,$)=>{$.userData?.surface&&!$.userData.profile?Ge(e,_,h,l,u,h/2,U,$):b(e,_,h,l,u,h/2,U,$),n.wall(u,U,_,l,h>1.35)};Gb(n),f(72.38,3.65,.47,1.73,6.14,s);for(let u of[-1,1])Ae(e,"KIYI 27",1.67,.66,72.38+u*.245,5.65,3.65,"#f9bc4f",t,u*E/2),Ae(e,"95   \u20BA"+Hn,1.56,.54,72.38+u*.245,4.82,3.65,t,"#ebffbb",u*E/2),Ae(e,"SERV\u0130S",1.56,.5,72.38+u*.245,4.17,3.65,t,o,u*E/2);for(let u of[46,61.9])f(u,4.44,.092,.092,2.8,r),Ae(e,u===46?"BENZ\u0130N  \u2022  36 m":"OTO SERV\u0130S  \u2022  40 m",3.13,.63,u-.058,2.49,4.44,"#115141",o,-E/2);b(e,16.8,.43,11,82,4.39,-2.2,O("enamel",s)),b(e,16.84,.092,11.05,82,4.19,-2.2,"#ffbf48"),Ge(e,16.76,.075,10.94,82,4.1,-2.2,O("lining",o)),Ae(e,"K I Y I    2 7",4.15,.51,82,4.42,3.34,s,o);for(let u of[76,88])f(u,-2.25,.41,.48,4.11,O("enamel",o)),b(e,.44,1.24,.5,u,.77,-2.25,O("enamel",s)),b(e,.45,.067,.51,u,1.28,-2.25,"#ffbb32"),Ae(e,u===76?"01":"02",.68,.58,u,3.32,-1.98,t,o);f(82,-2.25,13.14,1.21,.15,O("concrete","#c4c2b7"));let p=[Lb(),Lb()];n.dispensers=[];for(let u=0;u<4;u++)b(e,.092,.041,10.62,75.9+4.07*u,4.043,-2.25,r);for(let u of[-1,1]){b(e,13.08,.06,.014,82,.085,-2.25+u*.605,"#e6b13c");let U=82+u*5.42;F(e,.113,.115,.53,U,.42,-2.04,O("enamel","#c02919")),F(e,.095,.095,.077,U,.71,-2.04,t),b(e,.145,.21,.01,U,.44,-1.925,o),b(e,.22,.041,.061,U,.764,-2.04,t)}for(let u of[79,85]){b(e,1.08,1.82,.64,u,1,-2.25,O("enamel",o),.07),b(e,1.16,.32,.71,u,1.86,-2.25,O("enamel",s),.042),b(e,1.14,.14,.69,u,.22,-2.25,r),G0(e,u,.155,-2.25,2.2,1.25,.74);for(let U of[-1,1]){let _=-2.25+U*.335;Ae(e,"95   \u2022   E5",.89,.245,u,1.85,_+U*.026,s,o,U===1?0:E),h0(e,.91,.682,u,1.319,_,p[u===79?0:1].panel,U===1?0:E),b(e,.99,.62,.04,u,.59,_,O("enamel",s)),Ae(e,"KIYI 27",.64,.178,u,.62,_+U*.023,s,o,U===1?0:E),b(e,4.78,.012,.082,u,.012,-2.25+U*4.19,"#eed987");let l=u===79?1:-1,h=u+l*.59,$=K(e);n.dispensers.push({x:h+l*.1,z:_,dir:l,s:U,rack:$,meter:p[u===79?0:1]});let w=new H.CatmullRomCurve3([[0,1.7],[.28,1.48],[.48,.57],[.34,.39],[.17,.48],[.13,1.11]].map(([y,x])=>new H.Vector3(h+l*y,x,_)));e0($,new H.TubeGeometry(w,22,.024,7,!1),O("rubber","#14191c"),0,0,0),b(e,.14,.32,.11,h,1.22,_,t,.017),b($,.094,.24,.12,h+l*.1,1.22,_,O("enamel","#098f56"),.018).rotation.z=l*.38,se($,[h+l*.09,1.32,_],[h,1.42,_],.025,r),Ue($),b(e,3.76,.04,.18,u,4.047,-2.25+U*2.65,a)}}let c=K(e),D=K(e);zW(e,f,c);let d=O("lining","#586b7b");f(104,-17.64,16,.34,4.74,d);for(let u of[-1,1])f(104+7.85*u,-12.44,.33,10.34,4.74,d),f(104+5.62*u,-7.39,4.68,.3,4.67,d),f(104+2.26*u,-11.51,.31,.51,3.41,O("enamel",i)),b(e,.42,.16,.77,104+2.26*u,.11,-11.51,t),b(e,1.81,.087,.19,104+1.51*u,.12,-11.51,r),b(e,.096,.012,13,104+u*1.84,.012,-6.37,"#edb655"),b(e,.23,.07,6,104+u*2.63,4.52,-12.4,a);b(e,16.54,.22,11.1,104,4.76,-12.41,t),b(e,16.44,.96,.41,104,4.35,-7.04,i),Ae(e,"SAH\u0130L  /  OTO SERV\u0130S",9.3,.77,104,4.37,-6.82,i,o),Ae(e,"01",1.19,1.05,100.14,2.65,-7.21,t,o),Ae(e,"BAKIM",2.7,.65,109.62,2.65,-7.21,t,o),f(104,-16.59,4.7,1.24,1.12,O("enamel","#b03924"));for(let u=0;u<4;u++)b(e,4.6,.027,.034,104,.28+.21*u,-15.95,r);for(let u=0;u<4;u++)F(e,.39,.39,.23,109.2,.115+u*.238,-6.68,t,24);n.wall(109.2,-6.68,.8,.8,!1),VW(e,f,D),Ue(c),Ue(D),Ue(e),n.shopInteriors.push({decor:c,x:82,z:-12.5},{decor:D,x:104,z:-9})}function Lb(){let n=(t,o,s)=>{t.fillStyle="#bcd2bb",t.fillRect(22,22,468,192),t.fillStyle="#192e30",t.font="bold 63px monospace",t.textAlign="right",t.fillText(s+" \u20BA",464,98,304),t.fillText(o.toFixed(2)+" L",464,184,304),t.font="bold 24px Arial",t.textAlign="left",t.fillText("TUTAR",40,93),t.fillText("HAC\u0130M",40,178)},e=r0(512,384,t=>{t.fillStyle="#243238",t.fillRect(0,0,512,384),n(t,0,0),t.fillStyle="#edf0d7",t.fillText("\u20BA "+Hn.toFixed(2)+" / L",22,264),t.fillStyle="#108367",t.fillRect(22,290,193,72),t.fillStyle="#ffffff",t.fillText("KUR\u015EUNSUZ",40,336);for(let o=0;o<12;o++)t.fillStyle=o>8?["#b14c3b","#f6b745","#2ab686"][o-9]:"#c6d0d1",t.fillRect(259+o%3*81,232+Math.floor(o/3)*35,71,27)});return{panel:e,display(t,o){n(e.map.image.getContext("2d"),t,o),e.map.needsUpdate=!0}}}function zW(n,e,t){let o="#116655",s="#fbf4dc",i=O("enamel","#1d3534"),r=O("walnut","#d79a62"),a=O("painted","#f5ecd7"),f=vo({color:"#9ed0d7",metalness:.28,roughness:.15,transparent:!0,opacity:.24,depthWrite:!1,side:H.DoubleSide}),p=Se("#fff2ce",2.1);e(82,-18.05,14,.21,3.39,a),ke(n,13.93,5.77,82,.002,-15.37,O("ceramic","#d3ccb9",5,2)),b(n,14.38,.2,6.15,82,3.42,-15.34,O("enamel","#243c38")),Ge(n,14,.72,.26,82,2.98,-12.48,O("clapboard","#d7a46f")),Ae(n,"K I Y I    M A R K E T",6.27,.61,82,2.97,-12.34,o,s),b(n,14.09,.054,.41,82,2.61,-12.38,"#df9c29");for(let c of[-1,1]){let D=82+3.98*c,d=82+c*.85;e(d,-11.84,.16,.16,.81,i),b(n,.164,.083,.164,d,.72,-11.84,"#fdbb3e"),e(82+c*6.9,-15.34,.21,5.63,3.39,a),e(D,-12.52,6.04,.18,2.64,f),Ge(n,6.04,.41,.31,D,.21,-12.52,O("brick","#c99471"));for(let _=0;_<=3;_++)b(n,.091,2.61,.23,82+c*(.96+_*2),1.305,-12.52,i);b(n,6.05,.072,.22,D,2.17,-12.52,i),b(n,6,.071,.196,D,1.04,-12.52,o),b(n,6,.03,.195,D,.97,-12.52,"#eeb958"),b(n,4.36,.045,.19,D,3.27,-15.29,p);let u=82+c*4.38;e(u,-17.55,3.53,.67,2.23,i),Ae(n,c>0?"SO\u011EUK \u0130\xC7ECEKLER":"AT I \u015E T I R M A L I K",3.35,.298,u,2.08,-17.2,o,s);for(let _=0;_<5;_++){let l=.18+.339*_;b(n,3.51,.043,.4,u,l,-17.08,s);for(let h=0;h<16;h++){let $=u+(h-7.5)*.21,w=["#cd4d28","#1f837b","#ffc044","#84a547","#c78d5d","#5799a8"][(_+Math.floor(h/4)+(c>0?0:2))%6];c===1?(F(t,.071,.078,.221,$,l+.134,-17.04,O("enamel",w),10),F(t,.061,.065,.019,$,l+.25,-17.04,"#e4dac5",10),b(t,.084,.047,.01,$,l+.16,-16.965,s)):(b(t,.183,.268,.17,$,l+.154,-17.05,w),b(t,.14,.056,.01,$,l+.174,-16.96,s))}}e(u,-17.07,3.55,.39,.15,i);for(let _=-1;_<=1;_++)b(n,.056,1.89,.415,u+_*1.73,1.02,-17.04,i);let U=c>0?"SER\u0130NLE":"TAZE FIRIN";Ae(n,U,1.73,.34,D,2.36,-12.39,o,s)}b(n,2.73,.053,.26,82,3.264,-15.29,p),ke(n,1.83,1.21,82,.009,-13.07,O("rubber","#26463f")),e(82,-15.92,4.46,.77,.97,O("clapboard","#b97b4e")),Ge(n,4.56,.087,.865,82,.995,-15.92,r),Ae(n,"K I Y I   /   2 7",1.87,.37,82,.58,-15.523,o,s),b(n,.36,.08,.28,82.77,1.08,-15.97,i),b(n,.06,.29,.075,82.77,1.19,-15.97,i),b(n,.5,.31,.067,82.77,1.35,-15.95,i,.02),Ae(n,"\u20BA  0,00",.442,.215,82.77,1.35,-15.913,"#142d2f","#aff4cf"),b(n,.139,.061,.198,82.64,1.074,-15.657,i,.017),b(n,1.02,.14,.49,80.56,1.11,-15.92,r);for(let c=0;c<4;c++)F(n,.098,.113,.085,80.2+.24*c,1.22,-15.92,"#d79144");Ae(n,"KASA",1.35,.39,82,2.36,-17.93,o,s)}function FW(){return r0(1024,768,n=>{for(let e=1;e<3200;e++)n.fillStyle=e%2?"#221b131e":"#ffeccf20",n.fillRect(te(e)*1024,te(e+4)*768,1+te(e+1)*4,1.4);for(let e=0;e<64;e++){let t=390+te(31*e+2)*240,o=122+te(31*e+3)*310,s=2+te(31*e+4)**4*26,i=n.createRadialGradient(t,o,0,t,o,s);i.addColorStop(0,"#26201960"),i.addColorStop(.77,"#29242144"),i.addColorStop(1,"#211b1300"),n.fillStyle=i,n.fillRect(t-s,o-s,2*s,2*s)}for(let e of[460,564])for(let t=0;t<8;t++){n.fillStyle="#1f252712",n.save(),n.translate(e+te(t+12)*28-14,140+te(t+2)*200),n.rotate((te(t+6)-.5)*.083);for(let o=0;o<4;o++)n.fillRect(o*4,0,3.5,660);n.restore()}},!1,!0)}function VW(n,e,t){let o=O("enamel","#293847"),s=O("polished","#afbec3"),i=O("painted","#b9c2c3"),r=O("rubber","#141921"),a=O("enamel","#ed6b24"),f=Se("#f3f9ff",2.6),p=r0(512,64,c=>{c.fillStyle="#1c2328",c.fillRect(0,0,512,64),c.fillStyle="#fab72c";for(let D=0;D<=512;D+=64)c.beginPath(),c.moveTo(D,0),c.lineTo(D+32,0),c.lineTo(D-12,64),c.lineTo(D-44,64),c.fill()},!1);ke(n,15.5,11.6,104,.001,-11.72,O("stone","#929da5",5,4)),ke(n,15.42,11.45,104,.004,-11.72,FW()),Ge(n,15.36,3.14,.095,104,1.59,-17.41,i),b(n,15.39,.16,.102,104,1.49,-17.4,a),b(n,15.39,.12,.103,104,.072,-17.4,o);for(let c of[-1,1]){let D=104+7.61*c,d=104+2.26*c;Ge(n,.095,3.14,10,D,1.59,-12.36,i),b(n,.112,.16,10,D,1.49,-12.36,a),b(n,.11,.12,10,D,.072,-12.36,o),Ge(n,4.69,1.13,.087,104+5.62*c,.57,-7.2,i),b(n,4.68,.16,.098,104+5.62*c,1.18,-7.2,a),b(n,.18,3.96,.39,104+3.31*c,1.98,-7.35,o);for(let _=0;_<4;_++)b(n,.11,.23,.413,104+3.31*c,.24+_*.38,-7.306,"#ffbb34").rotation.z=.35*c;b(n,3.21,.098,.135,104+5.59*c,3.56,-7.117,f),b(n,.12,2.87,.05,d,1.77,-11.232,s),b(n,.26,.45,.15,d,1.44,-11.2,o,.019);for(let _=0;_<2;_++)b(n,.11,.095,.031,d,1.361+.16*_,-11.112,_?"#47c693":"#cf3726");h0(n,1.12,.14,d,.665,-11.244,p).rotation.z=E/2;for(let _=0;_<2;_++){let l=-11.51+(_?1:-1)*.99;se(n,[d,.16,-11.51],[104+.83*c,.16,l],.065,a),F(n,.146,.146,.085,104+.83*c,.24,l,r)}let u=104+5.3*c;b(n,3.04,.12,.26,u,4.29,-12.35,o),b(n,2.92,.052,.21,u,4.204,-12.35,f);for(let _=0;_<3;_++){let l=-10-_*2.57;b(n,.16,4.5,.17,D-c*.12,2.25,l,o),b(n,.19,.19,2.6,D-c*.14,3.17,l,o)}ke(n,1.56,.21,104+2.86*c,.009,-7.01,p);let U=104+5.71*c;e(U,-16.76,2.79,.98,.96,o),Ge(n,2.92,.083,1.1,U,1,-16.76,O("walnut","#976949"));for(let _=0;_<4;_++){b(n,2.7,.04,.061,U,.21+_*.2,-16.244,s);let l=U-.99+_*.45;b(n,.33,.48,.29,l,1.29,-16.77,_%2?a:o,.036),F(n,.067,.067,.061,l-.055,1.56,-16.77,s),b(n,.221,.18,.015,l,1.28,-16.62,"#dfcfaa")}Ae(n,c>0?"YA\u011E   /   F\u0130LTRE":"LAST\u0130K   /   BALANS",3,.55,U,2.29,-17.34,"#1c2c36","#f2d097")}b(n,4.83,.09,1.3,104,1.159,-16.59,s),b(n,4.48,1.65,.097,104,2.15,-17.27,o),Ae(n,"SAH\u0130L    /    27",3.66,.5,104,3.48,-17.34,"#e56023","#ffffff"),b(n,4.68,.079,.274,104,3.03,-17.01,f);for(let c=0;c<18;c++){let D=102.01+c*.235,d=.35+.036*(c%6);b(t,.107,.064,.086,D,2.69,-17.181,a),b(t,.046,d,.041,D,2.61-d*.5,-17.12,s),c<9?(F(t,.064,.064,.041,D,2.61-d,-17.12,s,8).rotation.x=E/2,F(t,.037,.037,.046,D,2.61-d,-17.12,o,6).rotation.x=E/2):b(t,.092,.228,.066,D,2.57-d,-17.11,c%2?a:r,.019)}for(let c=0;c<9;c++)b(t,.31,.061,.071,102.17+c*.46,1.646,-17.136,s);b(n,3.03,.032,.27,104,.013,-8,o);for(let c=0;c<38;c++)b(n,.032,.022,.237,102.53+c*.079,.026,-8,s);for(let c=0;c<3;c++){let D=97.33+c*.8;for(let d=0;d<=c+1;d++){let u=.123+d*.236;F(n,.373,.373,.231,D,u,-10.24,r,24),F(n,.213,.213,.011,D,u+.116,-10.24,o,24)}}e(98.13,-10.24,2.39,.77,.08,o)}function vW(){let n=document.createElement("canvas"),e=n.getContext("2d"),t=ze?1:.5;n.width=2048*t,n.height=1536*t,e.scale(t,t);let o="#855335",s="#fff0ca",i="#302629",r=(h,$,w,y,x,B=0)=>{e.fillStyle=x,B?(e.beginPath(),e.roundRect(h,$,w,y,B),e.fill()):e.fillRect(h,$,w,y)};function a(h,$,w,y,...x){let B=e.createLinearGradient(h,$,h+w,$+y);return x.forEach((P,g)=>B.addColorStop(g/(x.length-1),P)),B}function f(h,$,w,y){let x=e.createRadialGradient(h,$,0,h,$,w);x.addColorStop(0,y),x.addColorStop(1,y.slice(0,7)+"00"),r(h-w,$-w,2*w,2*w,x)}function p(h,$,w){let y=h;for(let x=0;x<w;x++){let B=5+te(h+x)*6,P=19+te($+x)*18;r(y,$-P,B,P,["#b1553b","#b99c5d","#ece1c3","#305761","#344138"][x%5]),r(y,$-P+5,B,1,s),r(y,$-P,2,P,"#190d0870"),y+=B}}function c(h,$,w){e.save(),e.translate(h,$),e.scale(w,w);for(let y=0;y<19;y++){e.save(),e.translate(0,-22),e.rotate((te(y)-.5)*2.61);let x=34+te(124+y)*52;r(-.9,-x,1.8,x,"#50492c"),e.fillStyle=["#263d2c","#52713c","#7b9150"][y%3],e.beginPath(),e.ellipse(0,-x,6,x*.38,.14,0,Math.PI*2),e.fill(),e.restore()}r(-17,-29,34,29,a(-17,0,34,0,"#753c29","#da8b57","#793e28"),6),r(-19,-33,38,7,"#dc9765",2),e.restore()}function D(h,$){f(h,$-63,108,"#ffb74880"),r(h-3,$-75,6,73,o),r(h-21,$-5,42,5,i,2),e.beginPath(),e.moveTo(h-20,$-93),e.lineTo(h+20,$-93),e.lineTo(h+32,$-54),e.lineTo(h-32,$-54),e.fillStyle=a(h-30,$,60,0,"#e9a24b","#fffdd2","#ffcd76"),e.fill(),r(h-31,$-56,62,3,"#ffffe5")}function d(h,$,w,y){r(h+3,$+6,w,y,"#23171455"),r(h,$,w,y,i),r(h+4,$+4,w-8,y-8,s),e.save(),e.translate(h+10,$+10),e.scale((w-20)/100,(y-20)/70),r(0,0,100,70,a(0,0,0,70,"#53859c","#f2b980","#c69763")),e.fillStyle="#fff0af",e.beginPath(),e.arc(63,27,10,0,Math.PI*2),e.fill();for(let x=0;x<3;x++){e.beginPath(),e.moveTo(0,70);for(let B=0;B<=100;B++)e.lineTo(B,37+9*x+9*Math.sin(B*.061+x*2)+te(B)*3);e.lineTo(100,70),e.fillStyle=["#9b6752","#665659","#264a4e"][x],e.fill()}e.restore()}function u(h,$,w,y,x,B){r(h,$,w,y,i);let P=w/x;for(let g=0;g<x;g++){let m=h+g*P;r(m+1,$+1,P-2,y-2,B),r(m+6,$+6,P-12,y-12,"#00000028"),r(m+8,$+8,P-16,y-16,B),r(m+P-12,$+y*.52,6,5,"#edc57e",2)}r(h,$,w,10,a(0,$,0,10,"#190c0866","#190c0800"))}function U(h,$,w){r(h,$,113,46*w+6,"#59321f");for(let y=0;y<w;y++){let x=$+y*46;r(h+6,x+6,101,40,a(0,x+6,0,40,"#261e1a","#725137")),p(h+9,x+46,6+y%4),r(h,x,113,2,"#d7a975")}}let _=["#bb9970","#7a9d98","#dfc49e","#a7957a"];for(let h=0;h<4;h++)for(let $=0;$<4;$++){if(e.save(),e.translate($*512,h*384),e.beginPath(),e.rect(0,0,512,384),e.clip(),$<2){if(r(0,0,512,384,_[h]),r(0,0,512,15,s),r(0,15,512,3,o),r(0,265,512,119,"#492e294d"),r(0,264,512,5,s),r(0,364,512,20,o),$===1)u(62,61,106,323,1,o),d(217,91,121,143),U(375,120,5);else if(h===2){u(65,49,384,101,6,"#577777"),r(65,150,384,108,"#e9e2cd");for(let w=0;w<6;w++)r(65,150+w*19,384,1,"#958e7c");for(let w=0;w<19;w++)r(65+21*w,150,1,108,"#958e7c");u(58,258,398,118,6,"#3f6a67"),r(51,250,412,10,o),c(166,250,.71),p(352,250,6),r(239,201,7,48,"#444949"),r(239,201,30,6,"#444949")}else d(h===3?75:170,81,h===3?121:169,113),h===3?(U(219,65,6),U(332,65,6)):(U(h?374:33,72,6),r(h?58:379,67,82,307,o),u(h?61:382,70,76,300,1,"#ad754b"));f(199,186,218,"#ffda959f"),r(0,0,512,384,a(0,0,0,384,"#1c0d0b96","#130c0800","#130c0822","#180d0bd0")),r(0,0,512,384,a(0,0,512,0,"#27150fbf","#1f120c00","#1f120c00","#27150fbf"))}else if($===2)if(h<2){let w=h===1;r(134,237,239,139,w?"#6f4633":"#713726",14),r(140,249,227,110,w?"#995634":"#b46442",12);for(let y of[0,1])r(154+y*101,269,93,49,a(0,269,0,49,"#fff7d8",w?"#c3ab8d":"#dc985c"),13),r(137+y*117,309,114,36,w?"#efe0bd":"#ad5836",10);if(r(121,332,262,43,w?"#536c6c":"#813c2e",8),!w)for(let y of[117,349])r(y,284,41,88,"#984429",12);u(49,281,72,92,1,o),D(87,281),c(413,367,1.25)}else{for(let w of[170,326]){r(w,235,62,136,o,8),r(w+8,246,46,60,"#493326");for(let y=0;y<3;y++)r(w+14+y*14,245,6,62,o)}h===3?(r(207,190,101,66,i,5),r(211,194,93,58,"#406173"),r(252,256,10,25,i),D(342,281)):c(267,281,.72),r(121,281,276,15,o,4),r(120,281,278,4,"#e9b67e");for(let w of[133,372])r(w,296,12,88,i)}else{let w=[333,158,199,146][h];r(w,0,3,78,i),f(w,97,62,"#ffc55282"),r(w-31,74,64,37,a(w-31,0,64,0,o,"#fcc876","#ae6c36"),12),r(w-32,105,66,6,"#ffedbc",3),h===3||h===0?(r(101,244,104,140,o),p(119,244,5),c(173,244,.73)):c(365,372,1.56)}e.restore()}let l=new H.CanvasTexture(n);return l.colorSpace=H.SRGBColorSpace,l}function vb(){let n=new H.MeshStandardMaterial({map:vW(),roughness:.16,envMapIntensity:.79});n.userData.surface="roomPane",n.customProgramCacheKey=()=>"furnishedWindows",n.onBeforeCompile=t=>{t.uniforms.weather=Mr;let o=`varying vec4 pane; varying vec3 viewRay;
`;t.vertexShader=o+`attribute vec4 room;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 wall=normalize(mat3(modelMatrix)*normal);
   vec3 eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
   viewRay=vec3(-dot(eye,cross(vec3(0.,1.,0.),wall)),-eye.y,dot(eye,wall));
   pane=room;
  `),t.fragmentShader=o+t.fragmentShader.replace("#include <map_pars_fragment>",`
   #include <map_pars_fragment>
   uniform vec4 weather;
   vec4 furnishing(float layer,vec2 coords){
    vec2 tile=vec2(layer,3.-floor(pane.z+.001));
    return texture2D(map,(tile+clamp(coords,.008,.992))*.25);
   }
  `).replace("#include <map_fragment>",`
   vec2 uvGlass=vMapUv;
   vec2 origin=(uvGlass-.5)*pane.xy+vec2(0.,1.55);
   vec2 slope=viewRay.xy/max(.001,viewRay.z);
   if(fract(pane.z+.1)>.35){origin.x=-origin.x;slope.x=-slope.x;}
   vec2 halfRoom=vec2(max(2.13,pane.x*.59),1.49);
   vec2 mid=vec2(0.,halfRoom.y);
   vec2 travel=(halfRoom-sign(slope)*(origin-mid))/max(abs(slope),vec2(.0001));
   float depth=min(3.18,min(travel.x,travel.y));
   vec2 hit=(origin+slope*depth-mid)/halfRoom*.5+.5;
   vec3 roomColor;
   if(depth>=3.18)roomColor=furnishing(0.,hit).rgb;
   else if(travel.x<travel.y)roomColor=furnishing(1.,vec2(depth/3.18,hit.y)).rgb*.79;
   else{
    float slat=fract(18.*hit.x);
    roomColor=slope.y>0.?vec3(.45,.392,.324):vec3(.23,.118,.061)*(.78+.22*smoothstep(.01,.085,slat));
    roomColor*=.86-.28*depth/3.18;
   }
   for(int i=0;i<2;i++){
    float d=i==0?2.51:1.01;
    vec4 layer=furnishing(2.+float(i),(origin+slope*d-mid)/halfRoom*.5+.5);
    if(depth>d)roomColor=mix(roomColor,layer.rgb,layer.a);
   }
   float edge=min(uvGlass.x,1.-uvGlass.x)*pane.x;
   float hem=.12+.15*pow(abs(uvGlass.y-.38),1.28);
   float fold=(edge/hem)*19.+.4*sin(uvGlass.y*6.);
   vec3 fabric=vec3(.68,.554,.41)*(.72+.21*cos(fold)+.07*cos(fold*2.));
   roomColor=mix(fabric,roomColor,smoothstep(hem-.004,hem+.004,edge));
   float reveal=min(edge,min(uvGlass.y,1.-uvGlass.y)*pane.y);
   float shadow=.48+.52*smoothstep(.0,.105,reveal);
   float facing=clamp(normalize(viewRay).z,0.,1.);
   vec3 light=mix(vec3(.022+.66*weather.w)*vec3(.81,.92,1.),vec3(1.07,.739,.454),pane.w);
   totalEmissiveRadiance+=roomColor*shadow*light*smoothstep(.06,.65,facing);
   diffuseColor.rgb=vec3(.01,.024,.036);
  `)};let e=0;return(t,o,s,i,r,a,f,p)=>{let c=new H.PlaneGeometry(r,a),D=te(++e),d=p??Math.floor(D*8)*.5,u=new Float32Array(16);for(let U=0;U<4;U++)u.set([r,a,d,f?1:0],U*4);c.setAttribute("room",new H.BufferAttribute(u,4)),e0(t,c,n,o,s,i,!1)}}var Hf="#fae8c5",xl="#ceb99a",kb="#253c39";function Xb(n,e,t,o,s,i,r,a){let f=a===1?.41:a===2?.26:i?.248:.156,p=(D,d,u,U,_,l,h)=>i?b(n,u,d,D,e+l,_,t+U,h):b(n,D,d,u,e+U,_,t+l,h),c=a===1&&!i?O("masonry","#ffefd5",1.75,.34):xl;if(p(o,f,.213,0,f/2,0,c),a===2)for(let D=0;D<3;D++)p(o,.123,.074,0,.354+D*.227,0,s);else{let D=a===1;for(let u of[f+.066,.726])p(o,D?.035:.085,.073,0,u,0,s);let d=Math.max(1,Math.round(o/(r?.177:.231)));for(let u=0;u<d;u++){let U=((u+.5)/d-.5)*o,_=(D?.873:.921)+.047*_e(E*4*u/d);p(D?.024:.103,_-f,D?.026:.056,U,(f+_)/2,D?0:.062,s),r&&!i&&(p(.073,.073,.055,U,_,D?0:.062,s).rotation.z=E/4)}}if(!i)for(let D of[-1,1]){let d=e+D*(o/2-.019);b(n,.178,1.074,.182,d,.53,t,Hf),b(n,.237,.069,.237,d,1.056,t,xl),a===1||a===2?(F(n,.072,.083,.175,d,1.169,t,Se("#ffe5a1",1.37),8),F(n,.031,.146,.084,d,1.287,t,kb,4).rotation.y=E/4):F(n,.019,.153,.128,d,1.148,t,Hf,4).rotation.y=E/4}}function XW(n,e,t,o,s,i,r){let a=-Math.sign(o),f=[o,0,.177];for(let p=0;p<23;p++){let c=o+a*(Math.max(0,p-13)*.22+.115*Y(p)),D=.32+Math.min(13,p)*(s-.46)/13+.078*Y(p*2),d=.19+.078*_e(i*p);se(n,f,[c,D,d],.027,"#68482d",5),f=[c,D,d],e.bush(c,D-.15,d+.047,.274,.315,12,i*47+p),p>2&&p%4!==0&&t.cluster(c,D+.025,d+.211,.19,.16,.113,8,r)}}function kW(n,e,t,o,s){let i=2*t-.087,r=Math.ceil(e/(o===1?.61:.432));ke(n,i,e,0,.004,e/2,O("plaza",["#eddcb9","#e1cbc1","#ffe0ba"][o],.74,1.42));let a="#a7947c";for(let f=1;f<r;f++)b(n,i,.004,.014,0,.006,f*e/r,a).castShadow=!1;for(let f of[-1,1])b(n,.077,.042,e,f*i/2,.005,e/2,o===2?"#bb7954":Hf);if(o===1)for(let f=0;f<r;f++)b(n,.014,.004,e/r-.014,(f%2?.185:-.185)*i,.006,e*(f+.5)/r,a).castShadow=!1;if(s){ke(n,3.184,.77,2.708,.005,2.189,O("plaza","#eddcb9",1,.35));for(let f=1;f<5;f++)b(n,.015,.004,.77,1.116+f*.637,.008,2.189,a).castShadow=!1}}function Kb(n,e,t,o,s,i,r,a){let f=new os,p=new Ho,c=K(n);c.userData.near=r?28:19;let D,d=r?1.126:.842,u=e/2-d,U=Math.floor(te(n.position.x*7+n.position.z*19)*983),_=r?0:(s+U)%3,l=["#eb405a","#ff8d52","#e63b89","#fff5d2","#d33355","#a483da"][s%6],h=_===1?kb:_===2||s%3===1?o:Hf,$=U%2?1:-1;ke(n,e,t,0,-.008,t/2,O("lawn","#eeedc5",3,1)),kW(n,t,d,_,r);for(let w of[-1,1]){let y=w*(u/2+d),x=r&&w===1;Xb(n,y,t,u,h,!1,i,_),Xb(n,w*e/2,t/2,t-.1,h,!0,i,_),x?(a(y,t-.063,u,.157,!1),a(e/2-.525,t/2,1.05,t,!1),a(y,.854,u,1.708,!1)):a(y,t/2,u,t,!1);let B=Math.ceil(u/.567);for(let g=0;g<B;g++){let m=y+u*((g+.5)/B-.5),C=t-.486+.094*Y(s+g*3);if(x&&m<4.78)continue;let T=U+s*10+g,A=.61+.52*te(T);Ee(n,.36,A*.38,.307,m,A*.435,C,g%2?"#395628":"#59792e",6),p.bush(m,.082,C,.389,A,ze?39:20,T,_===1?t3:void 0),f.cluster(m,A*.808,C+.044,.297,.158,.24,i?11:6,g%4?l:"#ffdf93")}let P=d+.375;if(!x){for(let g=0;g<Math.floor((t-.48)/.46);g++){let m=.31+g*.46;if(p.bush(w*P,.02,m,.314,.527,ze?44:22,U+g*51,t3),_===1||r)for(let C=0;C<3;C++){let T=w*(P+.137*_e(C*2)),A=m+.138*Y(C*2),W=.54+.183*te(C*24+g);se(c,[w*P,.157,m],[T,W,A],.008,"#5b7341",4),f.add(T,W,A,.056,"#a787e6",.37)}}b(n,.085,.086,t-.051,d*w,.03,t/2,xl)}if(i&&G0(n,y,.032,.184,u*1.72,1.844,.64),u>2.1&&(w===$||r)){let g=r?w<0?"lemon":"cypress":["olive","cypress","lemon"][_],m=r?w<0?.752:.646:Math.min(.653,t*.23)*(.823+.151*te(U));ut(n,w*(e/2-Math.min(.405*u,1.146)),t*.541,m,g)}else if(u>2.4&&t>2.2){let g=t*.404;F(n,.328,.198,.49,y,.235,g,"#b85835",10),F(n,.366,.364,.092,y,.472,g,"#d2815c",10),F(n,.319,.316,.035,y,.516,g,"#453528",10),p.bush(y,.493,g,.414,.544,43,U,t3),f.cluster(y,.947,g,.287,.111,.205,9,"#fff2df")}}if(i&&u>1.9){XW(c,p,f,(s%2?1:-1)*(r?4.897:e/2-.833),3.01,s,l);let w=d+.228;b(n,.34,.276,.211,w,1.055,t+.04,o,.027),b(n,.391,.054,.261,w,1.205,t+.043,"#794836"),b(n,.221,.024,.012,w,1.114,t+.147,"#241f19"),Ae(c,r?"27":String(s*2+5),.179,.135,w,1.005,t+.15,null,Hf)}if(p.finish(c,!1),f.draw(c),Ue(c),r){let w=O("walnut","#f9ca96");D=K(n,3.16,2.25,1.015);for(let y of[2.34,3.98]){for(let x of[.35,1.69])se(n,[y,0,x],[y,2.25,1.015],.05,w,8);for(let x of[.85,1.258])se(D,[y-3.16,-1.774,x-1.015],[y-3.16,0,0],.014,"#a98d64",6)}b(n,2,.111,.099,3.16,2.22,1.025,w);for(let y=0;y<4;y++)b(D,1.743,.059,.133,0,-1.776,-.194+y*.146,o),b(D,1.741,.143,.066,0,-1.706+y*.151,-.258-y*.029,o);Ue(D)}return D}var s3="#fbe6bc",KW="#674631",QW="#2e3838",RW="#456037",Bl=[["#ffd29e","#386c70"],["#d77c60","#304746"],["#ede5c7","#426e8a"],["#92b9b0","#304e4a"],["#e9bc72","#824436"],["#e2b49b","#536343"]];function Qb(){let n=O("tiles","#ffbea8"),e=O("tiles","#e6bc9e"),t=O("tiles","#aeafaf"),o=O("limewash",s3),s=vo({color:"#344854",roughness:.18,metalness:.49,envMapIntensity:1.84}),i=vb(),r=O("masonry","#d6c8b7"),a=[];for(let f of["#ae4338","#2c6862","#335883","#e0a530"]){let p=r0(512,192,(c,D,d)=>{c.fillStyle="#fff3ce",c.fillRect(0,0,D,d);for(let u=0;u<10;u++)c.fillStyle=f,c.fillRect(u*51.2,0,25,192),c.fillStyle="#60462940",c.fillRect(u*51.2+29,0,2,192);c.fillStyle="#43230f33",c.fillRect(0,183,D,9)},!1);p.normalMap=O("weave","#ffffff",4,1).normalMap,p.normalScale.set(.64,.64),p.roughness=.93,a.push(p)}return{roof:n,oldTile:e,slate:t,pediment:o,stone:r,pane:s,windows:i,strips:a}}function s4(n,e,t,o,s,i=1.4){let r=h0(n,e,Math.hypot(i,.43),0,t-.215,o+i/2,s);r.rotation.x=-E/2+Math.atan2(.43,i),r.castShadow=!0,h0(n,e,.21,0,t-.525,o+i,s);for(let a of[-1,1])se(n,[a*(e/2-.12),t-1.05,o],[a*(e/2-.12),t-.45,o+i],.027,KW,6)}function eD(n,e,t,o,s,i=0){let r=["#f75277","#f4e1ca","#d4264f","#ff9155","#d64d8b"];b(n,s,.216,.284,e,t,o,"#a35538"),b(n,s+.071,.061,.328,e,t+.099,o,"#c37351");let a=new zi,f=ze?11:6;for(let c=0;c<f;c++){let D=e+(c/(f-1)-.5)*(s-.109),d=t+.215+.113*te(c+i);for(let u of[-1,1]){let U=Ee(n,.129,.065,.119,D,d-.033,o+.059*u,c%2?RW:"#647933",6);U.rotation.z=u*(.28+.58*te(c))}a.cluster(D,d+.058,o+.044,.076,.071,.107,ze?5:3,r[(i+c%2)%5])}let p=K(n);p.userData.near=23,a.draw(p)}function Af(n,e,t,o,s,i,r,a,f=3){let p=t/f,c=Math.min(r%3===1?1.16:1.31,p*.5),D=Math.min(.401,(p-c)*.5-.156);for(let d=0;d<f;d++){let u=(d+.5)*p-t/2,U=s/2,_=(r*11+d+Math.round(o*3))%4===0;if(b(n,c+.178,1.872,.148,u,o,U+.029,s3),e.windows(n,u,o,U+.128,c,1.676,_),b(n,c+.375,.112,.301,u,o-.95,U+.131,s3),b(n,.048,1.714,.05,u,o,U+.145,s3),b(n,c,.05,.05,u,o+.34,U+.15,s3),a&&(b(n,c+.247,.074,.195,u,o+.936,U+.083,s3),b(n,c,.033,.045,u,o-.269,U+.144,s3)),D>.19)for(let l of[-1,1]){let h=u+l*(c*.5+.099+D/2);if(b(n,D,1.743,.077,h,o,U+.117,i),!!a){for(let $=-4;$<=4;$++)b(n,D-.047,.106,.032,h,o+$*.164,U+.164,i).rotation.x=-.367;for(let $ of[-.765,.765])b(n,D,.088,.046,h,o+$,U+.167,i)}}}}function IW(n,e,t,o,s,i,r,a,f){let p=!f&&o>6.72&&(i%3===1||i%6===5)&&r===(i%2?-1:1),c=o*.31*r,D=Math.min(2.485,o*.351),d=K(n,c,0,p?.276:0);p&&(Ge(d,D,2.71,.307,0,1.355,-.139,t),Ge(d,D+.089,.441,.357,0,.213,-.116,e.stone),b(d,D+.158,.106,.438,0,2.679,-.115,s3),b(d,D+.223,.088,.557,0,2.782,-.086,s).rotation.x=.215),Af(d,e,D,1.659,0,s,i+(r>0?1:2),a,1),a&&eD(d,0,.788,.31,1.33,i+1)}function Rb(n,e,t,o,s,i,r,a=!0,f=!1){let p=n.materials,{u:c,v:D,a:d,b:u,slim:U,w:_,h:l,d:h,len:$}=kU(e,t,o,s,i,r,a,f),[w,y]=f?["#f9e4bd","#245f58"]:Bl[r%Bl.length],x=K(n.root,c,0,D);x.rotation.y=i,x.userData.house=!0;let B=(G,L,j,R,q=!0)=>{n.world.wall(c+G*u+L*d,D+L*u-G*d,Math.abs(d)>.5?R:j,Math.abs(d)>.5?j:R,q)};B(0,-h/2,_,h);let P=r%6,m=O(P===2||P===4?"clapboard":P===5?"masonry":"limewash",P===5?"#fff5e6":w),C=K(x,0,0,-h/2),T=P===5?.316:P===1?.594:.421;Ge(C,_,l,h,0,l/2,0,m),Ge(C,_+.122,T,h+.127,0,T/2-.013,0,p.stone),b(C,_+.169,.079,h+.169,0,T-.013,0,s3);for(let G of[-1,1]){for(let j of[-1,1])b(C,.166,l-T,.138,G*(_/2-.065),(l+T)/2,j*h/2,s3);let L=K(C,G*_/2,0,0);L.rotation.y=G*E/2,Af(L,p,h,1.68,0,y,r,!1,f?3:h>5.12?2:1)}let A=K(C,0,0,-h/2);A.rotation.y=E,Af(A,p,_,1.685,0,y,r,!1,U?1:f?4:_>8.4?3:2),e3(C,p,_,h,l,r,m,a),b(x,1.526,2.58,.138,0,1.29,0,s3);let W=a?O("clapboard",y):y;a?(Ge(x,1.29,2.413,.123,0,1.207,.042,W,!0),b(x,1.643,.089,.189,0,2.597,.052,s3),b(x,1.312,.064,.189,0,.054,.102,"#ae9074")):b(x,1.29,2.413,.123,0,1.207,.042,y),b(x,1.126,.326,.045,0,2.153,.108,p.pane);for(let G of[-1,1]){for(let L of[.585,1.476])b(x,.484,.753,.031,G*.302,L,.112,y),a&&L<1?Ge(x,.389,.642,.034,G*.302,L,.123,W,!0):b(x,.389,.642,.034,G*.302,L,.123,L>1?p.pane:y);b(x,.041,.36,.048,G*.21,2.153,.129,y)}if(b(x,.071,.3,.055,-.501,1.069,.156,"#c39753"),Ee(x,.071,.069,.082,-.501,1.021,.194,"#c39753",9),!U)for(let G of[-1,1])IW(x,p,m,_,y,r,G,a,f);if(a){sy(x,p,y,f,P);let G=f?1.033:.831;b(x,.122,.356,.151,-G,2.141,.119,QW),b(x,.156,.212,.12,-G,2.145,.192,Se("#ffcb8d",2.66)),L0(x,-G,2.141,.235,1.24,1.37,"#fdbc6e",.38),f&&(Ae(x,"R\u0130VA",.481,.171,0,1.18,.167,"#f4e2b1",y),Ae(x,"27",.317,.246,G,1.773,.091,y,s3))}uo(x);let X=Kb(x,o-.23,$,y,r,a,f,B);return X&&(n.swing=X,n.world.hotSpot(c+X.position.x,D+X.position.z,"swing","Sal\u0131ncakta dinlen",1.5)),Ue(x),n.blocks.push({q:x,x:e,z:t,range:a?62:70}),x}function Ib(n,e,t,o,s){let i=o.materials,r=Bl[s%6][1],a=K(n,e,0,t-4.53),f=s<3?O("brick","#ffddbe"):O("painted","#eadfc5");e3(a,i,14,9,4.125,s,f),Ge(a,14,4.054,1.52,0,1.997,-3.826,f);let p=K(a,0,0,-4.602);p.rotation.y=E,Af(p,i,13.94,1.95,0,r,s,!1,5);for(let c of[.22,3.66])b(p,14,.19,.254,0,c,0,s3);for(let c of[-1,1]){let D=K(a,c*7.018,0,0);D.rotation.y=c*E/2,Af(D,i,8.87,1.9,0,r,s,!1,3);for(let d=0;d<3;d++)eD(D,(d-1)*2.98,1.031,.19,1.5,s);for(let d of[.28,3.55])b(D,9,.156,.23,0,d,0,s3)}uo(a),Ue(a)}var Ln="#fae5c1",Wf="#273d40",d1="#83512d",Mb="#b48d4f",ml=[[[74.6,7.36,2,1,"#ecc797","#2c6566"],[84.2,8.32,2,2,"#a8c3ba","#304951"],[94.1,7.97,1,0,"#f0dec2","#844835"]],[[107.8,8.71,2,4,"#db9978","#394d56"],[118,7.86,2,0,"#e3d8af","#50726c"]],[[132.4,8.05,1,2,"#eab488","#4e4b43"],[143.4,8.61,2,1,"#b2ccca","#37526a"]]];function tD(n,e,t,o,s,i,r){b(n,1.39,1.742,.124,t,o,s+.061,Ln),e.windows(n,t,o,s+.154,1.21,1.553,r),b(n,.046,1.55,.049,t,o,s+.16,i),b(n,1.22,.051,.049,t,o+.303,s+.16,i),b(n,1.57,.092,.245,t,o-.881,s+.11,Ln)}function MW(n,e,t,[o,s,i,r,a,f]){let p=n.town,c=p.materials,D=5.5,d=3.18*i,u=-32.4,U=K(e,o,0,u),_=K(U,0,0,D/2),l=K(U,0,0,-D/2);l.rotation.y=E;let h=K(t,o,0,u+D/2),$=O("limewash",a);Ge(U,s,d,D,0,d/2,0,$),Ge(U,s+.094,.442,D+.102,0,.202,0,c.stone),e3(U,c,s,D,d,r,$,!1),n.wall(o,u,s+.12,D+.26);for(let y of[-1,1]){let x=K(U,y*s/2,0,0);x.rotation.y=y*E/2;let B=y*s*.317;b(_,.143,d,.119,y*(s/2-.082),d/2,.051,Ln);for(let P=0;P<i;P++){let g=1.64+3.18*P;for(let m of[-1.19,1.19])tD(x,c,m,g,0,f,!1);tD(_,c,B,g,0,f,y===1&&P===r%2),tD(l,c,B,g,0,f,!1);for(let m of[-1,1]){let C=B+m*.892;b(_,.328,1.734,.078,C,g,.083,f);for(let T=-4;T<=4;T++)b(h,.296,.088,.037,C,g+T*.17,.141,f).rotation.x=-.416}}se(h,[y*.743,2.044,.11],[y*.743,2.576,.762],.036,d1)}b(_,1.46,2.539,.171,0,1.263,.084,Ln),b(_,1.259,2.42,.092,0,1.202,.164,O("timber",f));for(let y of[-1,1])b(h,.517,1.024,.05,y*.287,1.615,.213,c.pane),b(h,.495,.791,.053,y*.287,.599,.214,f);if(b(h,.084,.223,.035,.445,1.047,.251,Mb),b(_,1.837,.112,.908,0,2.622,.381,d1).rotation.x=.131,b(_,1.673,.099,.599,0,.041,.301,O("stonework","#cbb298")),b(h,.148,.32,.109,-.895,2.026,.097,Wf),b(h,.118,.234,.079,-.895,2.036,.157,Se("#ffcf85",1.51)),i===1)return;b(U,s+.179,.155,D+.191,0,3.131,0,Ln);let w=r===2||r===4;if(w){Ge(_,2.622,2.88,.893,0,4.648,.408,O("clapboard",Ln)),b(_,2.86,.144,1.135,0,6.093,.518,f);for(let y of[-1,1])b(_,.14,2.808,.147,1.241*y,4.644,.854,f)}tD(_,c,0,4.822,w?.857:0,f,!0),b(_,2.814,.161,1.065,0,3.122,.512,Ln);for(let y of[-1,1])se(_,[y*1.121,2.407,.067],[y*1.121,3.052,.864],.071,d1);if(!w){for(let y of[3.285,4.152])b(_,2.701,.065,.062,0,y,.959,Wf);for(let y=-8;y<=8;y++)b(_,.03,.853,.033,y*.165,3.715,.961,Wf);for(let y of[-1,1])b(_,.057,.062,.979,y*1.318,4.152,.489,Wf)}b(h,1.31,.194,.284,0,3.841,1.104,"#b86b49");for(let y=-4;y<=4;y++){let x=y*.137,B=3.971+.031*(y%2);Ee(h,.128,.101,.098,x,B,1.101,y%2?"#567236":"#687c39",6),Ee(h,.059,.05,.051,x,B+.081,1.145,y%3?"#cf4156":Ln,6)}}function jW(n,e,t){let s=K(n.town.root,e,0,17.56),i=O("timber","#a76942"),r=O("bronze",Wf);for(let a of[-1,1])b(s,.079,.568,.693,a*.824,.287,0,r),b(s,.077,.649,.07,a*.824,.733,-.276,r).rotation.x=-.103,b(s,.077,.061,.563,a*.824,.656,-.031,i);for(let a=-2;a<=2;a++)b(s,2.16,.067,.103,0,.511,a*.116,i);for(let a=0;a<3;a++)b(s,2.16,.102,.058,0,.721+a*.133,-.313-a*.014,i);if(n.wall(e,17.56,2.16,.691,!1),n.hotSpot(e,17.56,"bench","Denize kar\u015F\u0131 dinlen",1.53),t){for(let a of[-1,1]){let f=a*1.575;b(s,.141,2.65,.141,f,1.318,-.558,d1),b(s,.148,.149,2.221,f,2.568,-.103,d1),se(s,[f,1.897,-.558],[f,2.507,.479],.055,d1),n.wall(e+f,17.56-.558,.17,.17)}for(let a=-5;a<=5;a++)b(s,3.73,.091,.114,0,2.689,a*.206-.098,i).rotation.x=.34}Ue(s),n.town.blocks.push({q:s,x:e,z:17.56,range:t?65:43})}function qW(n){let e=n.town,t=99,o=17.23,s=K(e.root,t,0,o),i="#245b50";s.rotation.y=E;let r=O("timber",d1);for(let f of[-1,1])for(let p of[-1,1])b(s,.071,2.462,.071,1.223*f,1.234,.766*p,r);s4(s,2.862,2.691,-.924,e.materials.strips[3],1.936),b(s,2.546,.953,.558,0,.476,.54,O("timber",i)),b(s,2.702,.081,.726,0,.938,.542,r),Ae(s,"L\u0130MONATA",1.816,.353,0,.533,.828,i,Ln);for(let f of[-1,1]){let p=f*.916;F(s,.134,.14,.373,p,1.171,.488,"#e7b947",14),F(s,.153,.148,.046,p,1.373,.488,Ln,14),se(s,[p,1.072,.567],[p,1.072,.703],.021,Mb),b(s,1.231,.092,.045,0,1.03,.533+f*.212,r)}for(let f=-3;f<=3;f++)for(let p=-1;p<=1;p++)Ee(s,.076,.071,.064,f*.156,1.054+.051*(1-Math.abs(p)),.531+p*.139,"#f1cd43",7);Ue(s);let a=K(s);b(a,2.45,1.344,.079,0,1.631,.93,i),Ae(a,"07.00 \u2013 20.00",1.542,.315,0,1.628,.972,i,Ln),n.wall(t,o,2.663,1.92),n.npc(t,o+.22,4,E,!1,"blue"),e.sellers.push({o:n.walkers.at(-1),shutter:a}),n.hotSpot(t,o-1.051,"juice","Limonata al \xB7 \u20BA"+Vo[8][1],1.45),n.hot.at(-1).open=()=>e.open,e.blocks.push({q:s,x:t,z:o,range:61})}function jb(n){let e=n.town;for(let t of ml){let o=K(e.root),s=K(o);s.userData.near=ze?32:21;for(let a of t)MW(n,o,s,a);uo(o),uo(s),Ue(o),Ue(s);let i=(t[0][0]+t.at(-1)[0])/2,r=-32.4;e.blocks.push({q:o,x:i,z:r,range:88}),e.near.push({q:s,x:i,z:r,range:s.userData.near+9})}for(let t of[70,83,122,141])jW(n,t,t===83||t===141);qW(n)}var Gf="#e4d2ac",Ii="#28716e",fs="#254945",oD="#c6934c",NW="#af5e39",gl=n=>n.map(e=>new H.Color(e)),YW=gl(["#69884d","#9baa65","#71834c","#b3be8f","#587343"]),JW=gl(["#9d984b","#688343","#ccc682","#668a61"]),ZW=gl(["#49797a","#759a90","#71a18c","#436c5d"]),eE=new H.Color("#69814a");function Ef(n,e,t,o){let s=K(n.town.root,e,0,t),i=K(s),r=new Ho,a=new Ho,f=new os;return n.town.blocks.push({q:s,x:e,z:t,range:o}),n.town.blocks.push({q:i,x:e,z:t,range:Math.min(o,ze===2?45:ze?36:26)}),{q:s,near:i,plants:r,flowers:f,crowns:a,wall:(p,c,D,d,u=!1)=>n.wall(e+p,t+c,D,d,u),hot:(p,c,...D)=>n.hotSpot(e+p,t+c,...D),finish(){r.finish(i,!1),f.draw(i),a.finish(s),Ue(i),Ue(s)}}}function qb(n,e,t,o,s){let{q:i,crowns:r,wall:a}=n,f=O("timber","#79654a"),p=.14*Y(s),c=[e+p,1.82*o,t+.05];se(i,[e,-.15,t],c,.118*o,f,9),a(e,t,.37,.37,!0);let D=g0(),d=g0();for(let u=0;u<8;u++){let U=2.4*u+s,_=o*(1.18-u*.108),l=c[0]+_*_e(U),h=t+_*Y(U),$=o*(2.29+u*.154),w=[e+(l-e)*.61,1.99*o+u*.071,t+.44*(h-t)];se(i,c,w,.059*o,f,6),se(i,w,[l,$,h],.036*o,f,6);for(let y=0;y<(ze?56:30);y++){let x=y+u*97+s,B=x*2.399,P=o*Math.sqrt(te(x))*.865;D.set(l+P*_e(B),$+o*(.76*te(x+49)-.329)-.22*P,h+P*Y(B));for(let g of[-1,1]){let m=B+.793*g,C=o*(.21+.16*te(x+g));d.set(C*_e(m),o*(.027+.217*te(x+23)),C*Y(m)),r.blade(D,d,C*.232,.105*o,YW[(u+y)%5],g*.56)}}}}function tE(n,e,t,o,s,i,r){let{plants:a,flowers:f}=n,p=g0(e,t,o),c=g0(),D=ze?21:13;for(let d=0;d<D;d++){let u=r+d*2.399,U=d/D,_=s*(.27+.64*U),l=s*(.66+.45*te(r+d)-.41*U),h=i===0?ZW:i===1?t3:JW;c.set(_e(u)*_,l,Y(u)*_),a.blade(p,c,s*(i===0?.127:.041),s*(i===0?.136:.46)*U,h[d%h.length],Y(u)*.83)}if(i)for(let d=0;d<(i===1?5:3);d++){let u=r+2.399*d,U=s*(1.07+.39*te(r+2*d));c.set(.39*s*_e(u),U,.39*s*Y(u)),a.blade(p,c,.009,0,eE,u);let _=e+c.x,l=o+c.z;if(i===1){let h=ze?3:2;for(let $=0;$<h;$++)f.add(_,t+U+.035*$,l,.05-$*.006,$?"#ae8ad8":"#724592",.41)}else f.add(_,t+U,l,.082,i===2?"#fff5db":"#ecae36",.35)}}function i4(n,e,t,o,s,i,r=!1){let{q:a,plants:f,wall:p}=n,c=(u,U)=>r?[e+U,t+u]:[e+u,t+U];function D(u,U,_,l,h,$,w){let[y,x]=c(l,$);b(a,r?U:u,_,r?u:U,y,h,x,w)}D(o,s,.205,0,.079,0,O("stonework","#bfaf89")),D(o+.018,s+.018,.049,0,.176,0,Ii),D(o+.063,s+.063,.072,0,.225,0,O("concrete",Gf)),D(o-.22,s-.2,.033,0,.251,0,O("stonework","#685340")),p(e,t,r?s:o,r?o:s);let d=Math.round(o/.46);for(let u=0;u<d;u++){let U=u+i*37,_=(u-(d-1)*.5)*(o-.51)/d,[l,h]=c(_,(s-.44)*.24*Y(U*2.41)),$=.41+.18*te(U);f.bush(l,.219,h,.367,$,ze?17:10,U,t3);let[w,y]=c(_+.046,(s-.46)*.36*(u%2?-1:1));tE(n,w,.257,y,.305+.145*te(U+19),(u+i)%4,U)}}function Nb(n,e,t){let{q:o,wall:s,hot:i}=n,r=O("timber","#b97941");for(let a of[-1,1]){let f=e+a*.86;b(o,.083,.49,.572,f,.235,t,fs),b(o,.061,.59,.07,f,.693,t-.236,fs),b(o,.081,.096,.589,f,.697,t,fs),se(o,[f,.412,t+.148],[f,.683,t+.23],.032,fs)}for(let a=-2;a<=2;a++)b(o,2.2,.07,.091,e,.488,t+.105*a,r);for(let a=0;a<3;a++)b(o,2.2,.1,.057,e,.658+.128*a,t-.247,r);s(e,t,2.2,.592),i(e,t,"parkseat","\u0130\u011Fde Park\u0131 \xB7 G\xF6lgede dinlen",1.58)}function oE(n,e,t){let{q:o,wall:s,hot:i}=n,r=O("concrete","#f0e3cc"),a=O("bronze",oD);for(let[f,p,c,D]of[[.69,.12,.054,r],[.572,.125,.163,Ii],[.294,1.12,.754,r],[.373,.117,1.349,Ii],[.4,.108,1.437,Gf]])F(o,f,f,p,e,c,t,D,8).rotation.y=E/8;F(o,.071,.403,.226,e,1.6,t,a,8).rotation.y=E/8,F(o,.043,.057,.236,e,1.773,t,a);for(let f of[-1,1]){let p=t+f*.437;se(o,[e,1.09,t+f*.216],[e,1.09,p],.039,a),F(o,.055,.04,.108,e,1.052,p,a),F(o,.011,.016,.483,e,.757,p,Se("#afd9de",.88),6),F(o,.267,.14,.182,e,.416,p,r,12),F(o,.223,.225,.019,e,.515,p,Ii,12)}s(e,t,1.21,1.29,!0),i(e,t,"spring","\u0130\u011Fde \xC7e\u015Fmesi\u2019nden su i\xE7",1.81)}function nE(n,e,t){let{q:o,wall:s,crowns:i,flowers:r}=n,a=O("timber","#98603b"),f=["#f0788a","#eb4367","#ffe3ce"];for(let p of[-1,1]){for(let c of[-1,1]){let D=e+p*2.23,d=t+c*1.61;b(o,.39,.42,.39,D,.203,d,Gf),b(o,.166,2.77,.166,D,1.435,d,a),b(o,.229,.112,.235,D,.457,d,Ii),s(D,d,.382,.382,!0),se(o,[D,2.1,d],[D-p*.685,2.694,d],.054,a);for(let u=0;u<8;u++){let U=u*1.35+p;i.bush(D+Y(U)*.146,.31+u*.307,d+.135*_e(U),.247,.53,11,u+D),u%2===1&&r.cluster(D+Y(U)*.197,.65+u*.306,d+.159*_e(U),.189,.129,.144,5,f[u%3])}}b(o,5.134,.186,.185,e,2.763,t+p*1.61,a),b(o,.16,.151,3.88,e+p*2.23,2.76,t,a)}for(let p=-5;p<=5;p++){let c=e+p*.47;b(o,.118,.138,4.08,c,2.916,t,a);for(let D of[-1,1]){let d=t+D*(1.65+.146*Y(p));i.bush(c,2.768,d,.506,.57,ze?29:17,p*41+D),r.cluster(c,2.914,d+.206*D,.27,.153,.214,ze?9:4,f[(p+6)%3])}}for(let p of[-1,1]){let c=e+1.17*p;F(o,.014,.014,.301,c,2.655,t,fs,6),F(o,.101,.176,.096,c,2.5,t,fs,8),F(o,.104,.121,.184,c,2.371,t,Se("#ffdea6",1.38),8)}Nb(n,e,t-.6)}function sE(n){let e=Ef(n,130,-8,74),{q:t}=e,o=O("plaza","#eddaba"),s=(i,r,a,f,p)=>Ge(t,a,.022,f,i,p-.011,r,o);s(0,.45,3,25.5,-.003),s(1.45,0,24.5,2.76,-.008),s(4.7,.2,4.1,4.4,-.005),s(9.2,-4.76,5.65,6.94,-.006),s(-6,3.12,4.91,6.24,-.006);for(let i of[-1,1]){for(let[r,a]of[[-6.863,10.874],[7.313,11.774]])b(t,.083,.009,a,i*1.365,.001,r,Ii);for(let[r,a]of[[-6.145,9.29],[7.445,11.89]])b(t,a,.008,.082,r,-.001,i*1.253,NW)}for(let[i,r,a]of[[1.162,.002,Ii],[1.104,.005,Gf],[.984,.008,Ii]])F(t,i,i,.004,0,r,0,a,40);for(let i=0;i<8;i++){let r=E*i/4,a=i%2?.34:.465;b(t,.081,.007,1.78*a,Y(r)*a,.015,_e(r)*a,i%2?oD:Gf).rotation.y=r}F(t,.196,.196,.009,0,.021,0,oD,16),oE(e,4.7,.2),Nb(e,-6,4.4),nE(e,9.2,-5.9);for(let[i,r,a]of[[-7.87,3.92,1.18],[-6.03,-6.71,1.26],[8.69,5.16,1.09],[3.64,-7.58,.94]])qb(e,i,r,a,i+16);for(let[i,r,a,f,p]of[[-5.64,-3.11,6.41,1.48,3],[4,-4.09,2.8,1.19,1],[7.5,8.42,6.28,1.46,4],[-6.11,8.28,4.96,1.32,2]])i4(e,i,r,a,f,p);for(let i of[-1,1]){let r=2.42*i;for(let a of[-9.34,9.43])F(t,.093,.122,.716,r,.33,a,fs,8),F(t,.125,.125,.167,r,.754,a,Se("#ffda98",1.32),8),F(t,.143,.143,.048,r,.856,a,fs,8),e.wall(r,a,.26,.26)}b(t,3.42,.51,.146,-6,.85,8.989,fs),Ae(t,"\u0130 \u011E D E    P A R K I",3.14,.411,-6,.859,9.071,fs,"#ffebbb");for(let i of[-7.33,-4.67])b(t,.083,.98,.071,i,.494,8.957,oD);e.finish()}function Yb(n){for(let[o,s]of[76,91,111,131,148].entries()){let i=Ef(n,s,17.8,62);i4(i,0,0,5.53,1.57,o),qb(i,o%2?1.15:-1.16,0,.9+.22*te(s),s),i.finish()}let e=Ef(n,82,-14.6,46);i4(e,-7.75,-.43,4.39,.95,2,!0),i4(e,7.79,-.43,4.39,1.02,3,!0),i4(e,-9.85,3.06,2.73,.96,1,!0),e.finish();let t=Ef(n,113.2,-11.72,49);i4(t,0,0,7.75,1.34,2,!0),t.finish();for(let o of[101,125]){let s=Ef(n,o,-32.4,71);ut(s.q,0,0,1.056,"cypress"),s.wall(0,0,.51,.51,!0),s.finish()}sE(n)}function r4(n,e,t,o,s){let i=e0(n,new H.TorusGeometry(e,t,10,40),s,0,o,0);return i.rotation.x=E/2,i}function iE(n,e){let t=e===4,o=e===8,s=new H.MeshStandardMaterial({color:t?"#258c56":"#e4fbff",roughness:.13,metalness:.08,transparent:!0,opacity:t?.57:.22,depthWrite:!1,side:H.DoubleSide}),i=t?[[0,-76],[26,-76],[31,-71],[31,51],[29,64],[15,87],[13,114],[16,116],[16,122],[11,122]]:[[0,-62],[31,-62],[34,-58],[40,62],[38,62],[32,-53],[0,-53]];e0(n,new H.LatheGeometry(i.map(([c,D])=>new H.Vector2(c/1e3,D/1e3)),32),s,0,0,0);let r=t?"#57b47b":"#c7e3e9";if(r4(n,t?.014:.039,.0017,t?.122:.062,r),r4(n,.03,.0026,t?-.072:-.057,r),t){F(n,.0315,.0315,.051,0,-.009,0,"#e7e3c6",32);for(let c of[-.031,.014])r4(n,.031,.0014,c,"#1f7759");for(let c of[-1,1])Ee(n,.016,.018,.004,0,-.009,c*.031,"#237959");e0(n,new H.CylinderGeometry(.0148,.015,.018,24,1,!0),"#eda14d",0,.102,0)}Ue(n);let a=new H.MeshStandardMaterial({color:o?"#ffbf29":t?"#127656":"#7dd5ec",emissive:o?"#ad6902":"#001219",roughness:.17,transparent:!o,opacity:o?1:.67,depthWrite:o}),{surface:f,level:p}=t?mf(n,-.071,.056,.029,.029,a):mf(n,-.052,.059,.031,.037,a);if(o){let c=K(f,0,0,0);c.rotation.x=.38,F(c,.026,.026,.006,0,0,0,"#ff9f16",24),F(c,.023,.023,.007,0,0,0,"#fff696",24);for(let D=0;D<3;D++)Ee(f,.013,.002,.006,.013*D-.012,.006,.008*D-.01,"#5c973f").rotation.y=D*2}n.fill=(c,D,d)=>{p((t?.95:.81)*(1-D),d)}}function rE(n,e){if(e===9){for(let t=0;t<5;t++){let o=2*E*t/5;Ee(n,.031,.039,.031,.011*Math.cos(o),.002,.011*Math.sin(o),t%2?"#c82a18":"#d8351d",18)}se(n,[0,.034,0],[.006,.054,0],.0024,"#62422b"),Ee(n,.018,.003,.008,.018,.05,0,"#5c9132").rotation.z=.18}else{let t=e===5,o=t?.057:.037,s=K(n,0,0,-o);s.rotation.z=.36,r4(s,o,t?.018:.028,0,t?"#b95217":"#d48236");for(let i=0;i<(t?48:14);i++){let r=E*2*i/(t?48:14),a=o+.008*Math.sin(i*6.7);Ee(s,t?.002:.012,t?.0016:.005,t?.004:.023,a*Math.sin(r),t?.017:.025,a*Math.cos(r),t?"#f8d596":"#e7a65b",7).rotation.y=r+.51}}Ue(n,!0)}function aE(n,e){let t=K(n),o=K(n);F(t,.09,.057,.053,0,0,0,"#e8efe8",32),r4(t,.09,.003,.026,"#1c695e"),r4(t,.058,.003,-.026,"#e5ddc5");let s=e===2?"#f3b532":"#fff3db";Ee(t,.084,.021,.084,0,.021,0,s,24);let i={1:["#ffda71","#ffe694"],2:["#458942","#cf3717"],3:["#d19a60","#ebbc7c"],6:["#753b1a","#73351a"]}[e];for(let f=0;f<11;f++){let p=f*2.4,c=.019*Math.sqrt(f),D=Ee(t,e===2?.009:.015,e===6?.012:.007,e===6?.022:.013,Math.sin(p)*c,.043-c*.08,Math.cos(p)*c,i[f%2]);D.rotation.y=p}let r=O("polished","#bdc6c9");se(o,[-.052,0,.026],[.122,0,-.061],.004,r),Ee(o,.029,.004,.018,.134,0,-.067,r).rotation.y=.46;let a=Ee(o,.019,.009,.014,.134,.008,-.067,e===6?i[0]:s);return Ue(t),{dish:t,spoon:o,bite:a}}function Jb(n,e){let t=e===7?gf(n):K(n);if(t.name="held-"+e,[1,2,3,6].includes(e))return{o:t,...aE(t,e)};e===7?t.scale.setScalar(.78):[0,4,8].includes(e)?iE(t,e):rE(t,e);let o=[0,4,7,8].includes(e),s={4:.031,5:.021,7:.041,9:.04,10:.029}[e]||.036;return{o:t,radius:s,tip:o?[0,e===4?.122:.062,e===4?-.012:-.038]:[0,.018,e===5?-.127:e===10?-.095:-.035],drink:o}}var Cl=new WeakMap;function Zb(n,e){if(Cl.has(n))return Cl.get(n);let{position:t,uv:o,skinIndex:s,skinWeight:i}=n.attributes,r=new Map,a=new Map,f=[],p=[],c=y=>{if(f[y])return f[y];let x=new v().fromBufferAttribute(t,y),B=x.toArray().join();return r.has(B)||r.set(B,{p:x,i:y,ring:new Set}),f[y]=r.get(B)};function D(y,x,B){y>x&&([y,x]=[x,y]);let P=y*t.count+x;a.has(P)||a.set(P,{a:y,b:x,opposite:[]}),a.get(P).opposite.push(B),c(y).ring.add(c(x)),c(x).ring.add(c(y))}for(let y=0;y<e.length;y+=3){let x=e[y],B=e[y+1],P=e[y+2];D(x,B,P),D(B,P,x),D(P,x,B)}let d=[],u=[],U=[],_=[];function l(y,x,B){let P=new v,g=new Map;for(let[T,A]of B){P.addScaledVector(T.p,A);for(let W=0;W<4;W++){let X=s.getComponent(T.i,W),G=A*i.getComponent(T.i,W);G&&g.set(X,(g.get(X)||0)+G)}}let m=[...g].sort((T,A)=>A[1]-T[1]).slice(0,4),C=m.reduce((T,A)=>T+A[1],0);for(let T=0;T<4;T++)U.push(m[T]?.[0]??0),_.push(m[T]?m[T][1]/C:0);return u.push((o.getX(y)+o.getX(x))*.5,(o.getY(y)+o.getY(x))*.5),d.push(P.x,P.y,P.z),d.length/3-1}let h=f.map((y,x)=>{let B=y.ring.size,P=B===3?.1875:.375/B;return l(x,x,[[y,1-B*P],...[...y.ring].map(g=>[g,P])])});for(let y of a.values()){let x=f[y.a],B=f[y.b],P=y.opposite.length===2?y.opposite.map(g=>f[g]):[...x.ring].filter(g=>B.ring.has(g));y.mid=l(y.a,y.b,P.length===2?[[x,.375],[B,.375],[P[0],.125],[P[1],.125]]:[[x,.5],[B,.5]])}let $=(y,x)=>a.get(Math.min(y,x)*t.count+Math.max(y,x)).mid;for(let y=0;y<e.length;y+=3){let x=e[y],B=e[y+1],P=e[y+2],g=$(x,B),m=$(B,P),C=$(P,x);p.push(h[x],g,C,g,h[B],m,C,m,h[P],g,m,C)}let w=new c0;return w.setAttribute("position",new Me(d,3)),w.setAttribute("uv",new Me(u,2)),w.setAttribute("skinIndex",new Wr(U,4)),w.setAttribute("skinWeight",new Me(_,4)),w.setIndex(p),w.computeVertexNormals(),Cl.set(n,w),w}var{sin:a4,cos:Tl,exp:Ol,min:nD,max:Lf,PI:Sl}=Math,zf=()=>new H.Vector3,Al=new H.Vector3(0,1,0),Wl=new H.Vector3(0,0,1),Hl=new H.Vector3(1,0,0),El=(n,e,t)=>new H.Quaternion().setFromRotationMatrix(new H.Matrix4().makeBasis(n,e,t)),fE=El(Wl,new H.Vector3(1,0,0),Al),pE=El(Wl,Al,new H.Vector3(-1,0,0)),cE=[-1,1].map(n=>El(new H.Vector3(1,0,0),new H.Vector3(0,0,-n),new H.Vector3(0,n,0)));function eP(n,e,t,o=!1){let s=e==="R"?1:-1;for(let r=1;r<=4;r++){let a=e+"Finger"+r;n[a].rotation.set(0,0,o?.14:.69+t*.32+r*.056),n[a+"1"].rotation.set(0,0,o?.25:.59+t*.53),n[a+"2"].rotation.set(0,0,o?.19:.37+t*.42)}let i=e+"Finger0";n[i].rotation.set(-s*1.36,-s*(o?.62:.35),o?.51:.84+.22*t,"ZYX"),n[i+"1"].rotation.set(0,0,o?.19:.42),n[i+"2"].rotation.set(0,0,.29)}function DE(n){let e=[];return n.traverse(t=>{if(!t.isSkinnedMesh)return;let o=t.geometry,{skinIndex:s,skinWeight:i}=o.attributes,r=t.skeleton.bones.map(D=>/UpperArm|Forearm|Hand|Finger/.test(D.name)),a=new Uint8Array(s.count);for(let D=0;D<a.length;D++){let d=0;for(let u=0;u<4;u++)r[s.getComponent(D,u)]&&(d+=i.getComponent(D,u));a[D]=d>.15}let f=[],p=o.index?.array;for(let D=0;D<(p?.length??a.length);D+=3){let d=p?p[D]:D,u=p?p[D+1]:D+1,U=p?p[D+2]:D+2;(a[d]||a[u]||a[U])&&f.push(d,u,U)}let c=f.length?Zb(o,f):null;e.push(D=>{t.visible=!D||!!c,t.geometry=D&&c?c:o})}),t=>e.forEach(o=>o(t))}var sD=class{constructor(e){w0(this,"items",new Map);w0(this,"target",zf());w0(this,"offset",zf());w0(this,"lip",zf());w0(this,"source",zf());w0(this,"tip",zf());w0(this,"orientation",new H.Quaternion);w0(this,"parent",new H.Quaternion);w0(this,"frame",new H.Quaternion);w0(this,"spin",new H.Quaternion);w0(this,"wrist",new H.Quaternion);w0(this,"tilt",0);w0(this,"velocity",0);w0(this,"pace",0);w0(this,"phase",0);this.avatar=e;let{bones:t,trackJoint:o}=e;if(t)for(let[s,i]of Object.entries(t))s.includes("Finger")&&o(i)}view(e){!this.avatar.actor||this.inside===e||(e&&(this.sleeves??(this.sleeves=DE(this.avatar.actor))),this.sleeves?.(e),this.inside=e)}steer(e,t){let{root:o,bones:s,reach:i}=this.avatar,{steering:r,radius:a=.17}=e.userData;if(!r||!s)return!1;let f=r.parent;o.position.copy(f.position);let p=r.rotation.x,c=st(Math.abs(p),.52,1.24);o.position.x-=.492-c*(.014+(a<.17?.022:0)),o.position.z+=p*.017,o.position.y-=1.334,f.parent.localToWorld(o.position),o.rotation.y=t+Sl/2,r.getWorldQuaternion(this.frame);for(let D=0;D<2;D++){let d=D?1:-1,u=D?"R":"L",U=s[u+"Hand"],_=s[u+"Forearm"],l=p*d,h=Lf(0,l),$=Lf(0,-l);this.spin.setFromAxisAngle(Hl,-d*(.366+D*.019));let w=this.orientation.copy(this.frame).multiply(this.spin).multiply(cE[D]);w.multiply(this.wrist.setFromAxisAngle(Wl,-.608+.52*h-.085*$)),w.multiply(this.wrist.setFromAxisAngle(Al,-d*(.58-.3*h-.05*$))),w.multiply(this.wrist.setFromAxisAngle(Hl,-d*(.295-.11*h))),this.target.set(0,0,a*d).applyQuaternion(this.spin),r.localToWorld(this.target),this.offset.set(.072,.038,-d*.006).applyQuaternion(w),i(s[u+"UpperArm"],_,U,-d,this.target.sub(this.offset),1,0,0,.115+.33*$-.17*h);let y=_.getWorldQuaternion(this.parent).invert().multiply(w);_.rotateX(2*Math.atan2(y.x,y.w)),U.quaternion.copy(_.getWorldQuaternion(this.parent)).invert().multiply(w),eP(s,u,e.name==="m4"?.64:e.name==="w212"?.71:.86),s[u+"Finger0"].rotation.set(-d*(.72+.4*h),-d*(.445-.183*h),.28+.4*h-.07*$,"ZYX"),s[u+"Finger01"].rotation.set(0,0,.66-.46*h+.187*$),s[u+"Finger02"].rotation.set(0,0,.12)}return!0}place(e,t,o,s,i,r=!1,a=0){let{bones:f,root:p,reach:c}=this.avatar,D=r?"L":"R",d=f[D+"Hand"],u=f[D+"Forearm"],U=this.orientation.copy(e.quaternion).multiply(r?pE:fE);a&&U.premultiply(this.wrist.setFromAxisAngle(Hl,-.56*a));let _=i>=.031;this.offset.set(r?.084:_?.065:.073,r?.044:i+.016,r?0:-.006).applyQuaternion(U),this.target.set(t,o,s).sub(this.offset),p.localToWorld(this.target),c(f[D+"UpperArm"],u,d,r?1:-1,this.target,1,0,a),u.getWorldQuaternion(this.parent).invert(),d.quaternion.copy(this.parent).multiply(p.quaternion).multiply(U);let l=r?.05:nD(1,Lf(0,(.045-i)/.036));eP(f,D,l,r),r||(f.RFinger0.rotation.set(-1.54,-.08,(_?1.68:1.56)-.57*l,"ZYX"),f.RFinger01.rotation.set(0,-.14,.38),f.RFinger02.rotation.set(0,-.23,.35)),d.getWorldPosition(e.position),p.worldToLocal(e.position).add(this.offset)}pickup(e){this.current&&(this.current.o.visible=!1),this.current=null,this.pick={x:e.x,y:e.y+.057,z:e.z}}approach(e,t){if(!this.pick)return;if(e.c.hand!==7||e.c.driving||e.pose){this.pick=null;return}let{root:o}=this.avatar,s=this.pick,i=Math.atan2(s.x-o.position.x,s.z-o.position.z)+.25-o.rotation.y;e.pov||(o.rotation.y+=Math.atan2(a4(i),Tl(i))*(1-Ol(-t*16))),this.current&&this.age>.5&&(this.pick=null)}update(e,t,o,s){let{c:i,pose:r}=e,a=this.avatar,f=r==="eat"||r==="drink",p=s||i.driving||i.riding||!f&&r?null:f?e.ate:i.hand;if(this.current?.o&&(this.current.o.visible=!1),p==null){this.current=null,this.using=!1,this.lift=0;return}this.items.has(p)||this.items.set(p,Jb(a.root,p));let c=this.items.get(p),{o:D,dish:d,spoon:u,tip:U,drink:_,radius:l}=c;if(this.current!==c&&(this.current=c,this.age=0,this.tilt=this.velocity=0,this.yaw=a.root.rotation.y),D.visible=!0,!a.bones){D.position.copy(a.hand?.position||this.target.set(-.2,1.42,.3)),D.position.y-=.31;return}(!f||!this.using)&&(this.time=0),this.using=f,this.age+=t,this.time+=t;let h=f?this.time/(p===7?1.28:1.52):0,$=st(h,.06,.41)*(1-st(h,.68,.98));this.lift=$;let w=st(h,.34,.56)*(1-st(h,.65,.87)),y=1-st(this.age,0,.34),x=a.root.rotation.y,B=Math.atan2(a4(x-this.yaw),Tl(x-this.yaw));this.yaw=x,this.pace+=(o-this.pace)*(1-Ol(-t*9)),this.phase+=t*(7+this.pace*1.95);let P=nD(1,this.pace*.53),g=a4(this.phase)*P,m=Lf(-.18,nD(.18,-B*.042/Lf(.001,t)+g*.044));this.velocity+=(m-this.tilt)*135*t,this.velocity*=Ol(-t*15),this.tilt+=this.velocity*t;let{bones:C,root:T}=a;if(this.pick){let L=st(this.age,0,.14)*(1-st(this.age,.2,.49));a.tilt(C.Spine1,nD(.86,.92-this.pick.y*.59)*L,0,0)}a.head.rotateZ((_?-.115:.08)*w),C.MBottomLip.getWorldPosition(this.lip),T.worldToLocal(this.lip);let A=-.172+this.tilt*.17+.021*g,W=(e.pov?1.37:1.18)+.012*Tl(this.phase*2)*P-.23*y+.004*a4(e.clock*2.7),X=.398-.06*y+.013*g+.016*(o-this.pace);if(d){this.place(d,.087,W-.04,X,.06,!0);let L=1-st(h,.04,.21);u.rotation.set(.18*$,.12+.44*$,this.tilt*.4),this.tip.set(.134,.008,-.067).applyQuaternion(u.quaternion),this.target.set(A+.083*L,W+.1-.069*L,X+.059).lerp(this.lip.sub(this.tip),$),this.place(u,this.target.x,this.target.y,this.target.z,.009,!1,$),c.bite.visible=f&&h>.16&&h<.57;return}let G=_?-.18*$-(p===4?1.01:.68)*w:-.17*$;if(D.rotation.set(G+.021*(this.pace-o)*(1-$),0,this.tilt*(1-$)-.085*$),this.tip.fromArray(U).applyQuaternion(D.quaternion),this.lip.sub(this.tip),this.target.set(A,W,X).lerp(this.lip,$),this.target.z+=.049*a4($*Sl),p===7&&this.pick){T.worldToLocal(this.source.copy(this.pick));let L=st(this.age,.17,.49);this.target.lerp(this.source,1-L),this.target.y+=.056*a4(L*Sl)}this.place(D,this.target.x,this.target.y,this.target.z,l,!1,_?0:$),p===7&&this.pick&&D.position.lerp(this.source,1-st(this.age,.145,.32)),D.fill?.((i.sips??2)+(p===7&&f?1:0),st(h,.39,.69),-this.tilt*1.5)}};var u1="#1b2221",ni="#d1a564",ps="#f0e1c6";function dE(n,e,t,o,s=!0){let i=O("enamel",ps);F(n,.096,.063,.018,e,t+.009,o,i,20),F(n,.053,.039,.085,e,t+.059,o,i,20),F(n,.046,.045,.003,e,t+.103,o,s?"#623617":"#cec3a4",20);let r=new H.Mesh(new H.TorusGeometry(.026,.006,5,12),i);r.position.set(e+.051,t+.065,o),n.add(r)}function tP(n,e,t,o){let s=O("enamel","#384e40");F(n,.056,.07,.143,e,t+.073,o,s,16);for(let i=0;i<6;i++){let r=[e+.083*Y(i),t+.214+.093*te(i),o+.076*_e(i)];se(n,[e,t+.122,o],r,.004,"#315233",5),Ee(n,.033,.043,.033,...r,i%2?"#c95a46":"#f4ce89",7)}}function uE(n,e,t){let o=K(n,e,0,t);o.rotation.y=-.35;let s=r0(384,576,(i,r,a)=>{i.fillStyle="#1e302b",i.fillRect(0,0,r,a),i.strokeStyle="#c6995d",i.lineWidth=3,i.strokeRect(12,12,r-24,a-24),i.textAlign="center",i.fillStyle="#fff1cb",i.font="italic 700 52px Georgia",i.fillText("G\xFCn\xFCn",r/2,104),i.font="700 47px Georgia",i.fillText("men\xFCs\xFC",r/2,164);for(let[f,p]of["Simit & \xE7ay","K\xF6fte & ayran","\xC7ift espresso","Limonata"].entries())i.font="italic 34px Georgia",i.fillText(p,r/2,268+55*f);i.fillStyle="#dca657",i.font="600 21px Arial",i.fillText("K I Y I    \u2022    B E B E K",r/2,518)},!1);for(let i of[-1,1]){let r=K(o,0,.58,.14*i);r.rotation.x=-i*.24;for(let a of[-1,1])b(r,.043,1.19,.052,a*.357,0,0,O("walnut"));b(r,.69,1.047,.035,0,.041,0,O("walnut")),i>0&&h0(r,.65,.98,0,.04,.023,s)}G0(o,0,.01,0,1.25,1,.7),Ue(o,!0)}function UE(n,e){let t=K(n,4*e,2.99,.098),o=O("bronze",ni),s=r0(1024,512,(r,a,f)=>{r.fillStyle="#e6d3b3",r.fillRect(0,0,a,f);for(let p=0;p<a;p+=128)r.fillStyle="#1d4337",r.fillRect(p,0,60,f),r.fillStyle="#2a5341",r.fillRect(p+66,0,3,f),r.fillRect(p+119,0,3,f),r.fillStyle="#8f703f",r.fillRect(p+62,0,1,f);r.fillStyle="#00000022",r.fillRect(0,f-8,a,8)},!1),i=h0(t,5.65,1.82,0,-.191,.91,s);i.rotation.x=-E/2+.211,i.castShadow=!0,h0(t,5.65,.157,0,-.458,1.796,s).castShadow=!0;for(let r of[-1,1])se(t,[r*2.69,-.87,.01],[r*2.69,-.383,1.793],.016,o);b(t,5.68,.033,.035,0,-.54,1.799,o);for(let r=0;r<7;r++){let a=(r-3)*.79;Ee(t,.036,.052,.036,a,-.6,1.745,Se("#ffcd87",3.9),9),r%2===1&&L0(t,a,-.602,1.77,.58,.54,"#ffb964",.44)}Ue(t)}function lE(n,e,t){let o=K(n,e,0,t),s=O("bronze","#625743"),i=O("walnut","#f8dfc7");F(o,.566,.566,.054,0,.746,0,i,40),F(o,.57,.562,.014,0,.717,0,O("bronze",ni),40),F(o,.047,.064,.71,0,.37,0,s,16),F(o,.115,.312,.111,0,.074,0,s,22);for(let r of[-1,1]){let a=K(o,.837*r,0,0);a.rotation.y=-r*E*.5+.12;let f=O("leather","#9f5939",2,2);b(a,.452,.082,.438,0,.477,0,f,.038);for(let p of[-1,1])se(a,[p*.2,.02,.21],[p*.166,.446,.16],.02,s),se(a,[p*.211,.02,-.21],[p*.177,.91,-.264],.021,s),se(a,[p*.183,.231,.19],[p*.187,.231,-.21],.011,s);for(let p=0;p<3;p++)b(a,.473,.073,.046,0,.718+.091*p,-.258,i,.015);G0(a,0,.019,0,.98,.89,.69)}G0(o,0,.021,0,1.67,1.57,.85),dE(o,.325,.773,.027),tP(o,-.069,.773,-.035),Ue(o,!0)}function oP(n){let e=K(n),t=O("bronze",ni),o=O("enamel","#103d31"),s=Se("#ffcc83",2.2);for(let p of[-1,1]){for(let D of[3.082,3.846])b(e,6.88,.019,.028,p*3.46,D,.269,t);b(e,6.94,.057,.062,p*3.45,3.006,.207,o),b(e,1.92,.02,.02,p*4.62,3.451,.28,t);for(let D of[-1,1])b(e,.1,.1,.019,p*(4.62+D*1.03),3.448,.281,t).rotation.z=E/4;for(let D of[1.1,3.01,4.95,6.86])b(e,.036,2.91,.026,D*p,1.548,.13,t),b(e,.167,.14,.28,D*p,.27,0,o);for(let D of[2.04,4.03,5.92]){b(e,1.85,.052,.057,D*p,2.31,.072,o);for(let d of[-1,1])b(e,.035,.62,.042,D*p+d*.31,2.65,.07,o)}b(e,.141,2.98,.32,1.011*p,1.5,.056,o),b(e,.025,.634,.074,1.008*p,1.31,.236,t),UE(e,p);for(let D=0;D<2;D++){let d=(2.42+D*3.64)*p;b(e,1.47,.32,.36,d,.235,.316,O("walnut"),.027);for(let u of[-1,1])b(e,1.51,.044,.39,d,.235+u*.141,.318,t);for(let u=0;u<4;u++)$t(e,d+(u-1.5)*.33,.36,.32,.178,.24,30,D*17+u*7,!0)}ns(e,p*1.62,.89,1.07);for(let D of[2.1,-2.19,-5.31])lE(e,p*5,D);let c=K(e,.84*p,2.984,.481);se(c,[0,0,-.42],[0,.08,0],.029,t),F(c,.069,.165,.106,0,.035,0,t,24),F(c,.13,.13,.023,0,-.027,0,Se("#ffce88",4),24),L0(c,0,-.059,.01,.87,.75,"#ffbd77",.55)}uE(e,2.744,1.81),ke(e,1.81,1.13,0,.019,.656,O("canvas","#2e3930",4,2)),ke(e,7.19,1.395,0,.013,-3.824,O("ceramic","#d9eee6",1.8,.35));for(let p of[-4.533,-3.117])b(e,7.195,.009,.026,0,.015,p,t);for(let p of[.19,1.12])b(e,1.66,.003,.023,0,.023,p,"#c3a878");let i=K(e,0,0,-4.97);b(i,7,1.04,.82,0,.52,0,O("walnut","#7d6954",3,1));for(let p=0;p<76;p++)b(i,.054,.893,.071,-3.446+p*.092,.532,.432,O("walnut",p%3?"#ffeac8":"#e3c5ab"),.007);b(i,7.18,.083,.931,0,1.078,0,O("limewash",ps,4,.5),.018),b(i,7.07,.027,.077,0,1.017,.422,s),b(i,7.05,.067,.076,0,.087,.448,t);for(let p=-3;p<=3;p++)L0(i,p,1.002,.458,1.68,.231,"#ffad54",.36),se(i,[p,.21,.41],[p,.21,.62],.016,t);se(i,[-3.39,.21,.61],[3.39,.21,.61],.021,t,12);let r=K(i,-.918,1.12,.04);b(r,.27,.027,.193,0,.014,0,u1,.012),b(r,.053,.216,.062,0,.127,0,u1),b(r,.481,.3,.047,0,.268,0,u1,.018).rotation.x=-.18,Ae(r,"K I Y I",.43,.19,0,.272,.047,"#123129","#ffdca9");let a=K(i,2.303,1.14,.01),f=vo({color:13494770,transparent:!0,opacity:.15,metalness:.7,roughness:.08,depthWrite:!1});b(a,1.83,.58,.656,0,.285,0,f).castShadow=!1;for(let p of[-1,1])for(let c of[-1,1])b(a,.022,.58,.023,.907*p,.279,.317*c,t);for(let p=0;p<3;p++)if(b(a,1.86,.027,.67,0,p*.281,0,p===1?t:O("walnut")),p<2)for(let c=0;c<6;c++){let D=(c-2.5)*.28;for(let d=0;d<3;d++){let u=.069+p*.281,U=.148-d*.139;Ee(a,.124,.059,.065,D,u,U,p?"#bb642e":"#dda055",10);for(let _ of[-1,0,1])Ee(a,.027,.048,.063,D+_*.057,u+.014,U,"#f4c17d",7).rotation.z=_*.32}}for(let p=0;p<5;p++){let c=.24+p*.198;F(i,.053,.046,.122,c,1.19,.179,ps,16),F(i,.055,.056,.021,c,1.254,.179,"#413024",16),F(i,.054,.051,.061,c,1.186,.179,"#285143",16)}tP(i,-1.61,1.12,.13);for(let p of[-2.76,-2.32])F(i,.176,.17,.362,p,1.31,0,O("enamel",p<-2.5?u1:ps),22),F(i,.18,.18,.049,p,1.513,0,t,22);Ue(e,!0)}function _E(n,e,t){let o=O("bronze","#544733"),s=O("walnut","#f8dbb5"),i=f=>2.43+.944*(1-(f/3.6)**2);for(let f=-3;f<=3;f++){let p=f*1.2,c=i(p);b(n,f%3?.041:.101,c,.081,p,c/2,-5,o)}b(n,7.21,.124,.162,0,.061,-5,s),b(n,7.2,.037,.071,0,2.414,-5,o);for(let f of[-1,1])b(n,.027,.241,.045,f*.049,1.168,-4.923,O("bronze",ni));if(t)return;let r=new H.Shape;r.moveTo(-3.6,3.57),r.lineTo(3.6,3.57);for(let f=0;f<=32;f++){let p=3.6-f*.225;r.lineTo(p,i(p)),f&&se(n,[p,i(p),-4.936],[p+.225,i(p+.225),-4.936],.041,s,8)}r.closePath();let a=new H.ExtrudeGeometry(r,{bevelEnabled:!1,depth:.113});e0(n,a,O("limewash",gn[e.wall],.5,.5),0,0,-5.071);for(let f of[-1,1]){let p=new H.PlaneGeometry(.959,3.197,54,12),c=p.attributes.position;for(let d=0;d<c.count;d++){let u=c.getX(d),U=c.getY(d),_=Math.exp(-((U+.414)**2)*1.832);c.setZ(d,.059*Y(u*49+U*.207)+.013*_e(u*32-.17*U)),c.setX(d,u*(1.118-.581*_)-f*.251*(1-_))}p.computeVertexNormals(),e0(n,p,O("canvas","#e2caab",2,5),f*3.48,1.626,-4.76);let D=O("bronze",ni);b(n,1.4,.053,.098,f*3.265,3.248,-4.764,D),b(n,.564,.066,.156,f*3.48,1.212,-4.758,D,.022)}}function hE(n,e){let o=O("walnut","#f1ca99"),s=O("bronze",ni),i=new H.Shape;i.moveTo(-1.322,.155),i.lineTo(1.322,.155),i.lineTo(1.322,1.826),i.absarc(0,1.826,1.322,0,E,!1),i.closePath(),e0(n,new H.ShapeGeometry(i,16),O("limewash","#bf7657",.56,.56),5.244,0,-4.95,!1);for(let r=-13;r<=13;r++)b(n,.082,1.237,.048,5.244+r*.097,.668,-4.91,o);b(n,2.676,.06,.104,5.244,1.304,-4.897,o);for(let[r,a,f,p]of[[0,2.225,.353,"#21535b"],[-.461,2.472,.171,ps],[.474,2.032,.149,"#406a66"]]){let c=O("enamel",p);for(let[D,d]of[1,.895,.804,.706,.611].entries())F(n,f*d,f*d,.032,5.244+r,a,-4.911+D*.012,D%2?s:c,28).rotation.x=E/2;if(!r)for(let D=0;D<12;D++){let d=D*E/6;Ee(n,.019,.081,.009,5.244+.108*Y(d),a+.108*_e(d),-4.834,ps,7).rotation.z=-d}}for(let r of[-1,1]){let a=5.244+1.193*r;F(n,.088,.088,.081,a,1.651,-4.91,s,18).rotation.x=E/2,b(n,.041,.041,.156,a,1.651,-4.828,s),F(n,.071,.081,.267,a,1.711,-4.748,e?Se("#ffdc94",1.97):ps,14);for(let f of[1.579,1.844])F(n,.086,.086,.023,a,f,-4.748,s,14);e&&L0(n,a,1.723,-4.66,.957,.921,"#ffb46c",.437)}}function $E(n,e){let t=O("walnut","#ebcaad"),o=O("bronze",ni);for(let s of[-1,1]){let i=e.story===5&&s<0,r=s*6.916,a=1.965,f=-s*E/2;b(n,.051,1.789,2.592,r,a,.138,t),b(n,.03,1.697,2.492,r-s*.034,a,.138,ps),h0(n,2.216,1.345,r-s*.051,a+(i?.056:0),.138,Ei(s>0||i?"court":"city",1,1,!0,15129803),f),b(n,.109,.045,1.12,r-s*.091,2.983,.138,o),e.lamps&&b(n,.069,.015,1.043,r-s*.091,2.956,.138,Se("#ffe4bd",1.85)),i&&Ae(n,"YAMUK KALE    /    "+(e.storySponsor?"27":"BEBEK"),1.42,.129,r+.056,1.235,.138,null,u1,f)}}function wE(n,e){let t=K(n,0,0,.235),o=O("walnut","#cfa57b"),s=O("bronze",ni);b(t,1.68,2.61,.209,0,1.303,4.911,o),b(t,1.427,2.477,.061,0,1.241,4.789,O("clapboard","#295758",.845,1.414));for(let i of[-1,1]){b(t,.093,2.58,.056,i*.785,1.291,4.779,o);for(let a of[.617,1.574])b(t,.528,.762,.043,i*.303,a,4.744,O("walnut","#70867a"));b(t,.085,.389,.067,i*.507,1.117,4.707,s,.016),b(t,.187,.04,.041,i*.423,1.145,4.665,s,.008);let r=i*1.36;b(n,.106,.404,.032,r,1.932,4.923,s),b(n,.069,.338,.024,r,1.932,4.902,e?Se("#ffdfad",1.8):ps),e&&L0(n,r,1.93,4.881,.637,.864,"#ffc575",.36)}b(t,1.749,.095,.231,0,2.569,4.822,o),Ae(t,"27",.308,.193,0,2.219,4.742,"#212f32",ps,E),b(t,1.648,.023,.249,0,.011,4.81,o),Ue(t)}function nP(n,e,t){let o=K(n),s=O("bronze",ni),i=O("walnut","#f6d6a9",3,1);_E(o,e,t);for(let r of[-1,1])if(b(o,.093,.162,9.955,r*6.908,.081,0,i),b(o,3.382,.162,.072,r*5.278,.081,-4.927,i),!t){b(o,6.069,.162,.084,r*3.912,.081,4.898,i),b(o,.152,.157,9.91,r*6.861,3.434,0,i),b(o,.037,.039,9.83,r*6.767,3.401,0,e.lamps?Se("#ffd28d",2.5):u1);for(let a of[1.817,3.611,5.382])b(o,.109,.12,9.96,a*r,3.487,0,i)}if(!t){hE(o,e.lamps),$E(o,e),wE(o,e.lamps);for(let r of[-3.311,3.348])for(let a of[-5.827,-2.839,0,2.839,5.827])F(o,.088,.091,.023,a,3.506,r,s,18),F(o,.067,.067,.017,a,3.491,r,e.lamps?Se("#ffda92",3):u1,18),e.lamps&&L0(o,a,3.47,r,.63,.58,"#ffbc77",.32)}Ue(o)}var Et="#22534c",lt="#233437",F3="#b48d4f",go="#f4e5d1",Gl="#674631",iD=-134;function yE(n){let e=K(n,0,5.579,3.781);F(e,.808,.828,.184,0,0,0,Et,36).rotation.x=E/2,F(e,.753,.753,.043,0,0,.101,F3,36).rotation.x=E/2,F(e,.704,.704,.048,0,0,.127,Se("#fceac1",1.24),36).rotation.x=E/2;for(let o=0;o<60;o++){let s=o*E/30;b(e,o%5?.011:.045,o%5?.044:.137,.021,.6*Y(s),.6*_e(s),.154,lt).rotation.z=-s}F(e,.049,.056,.104,0,0,.207,F3,12).rotation.x=E/2,Ue(e);let t=[60,720].map((o,s)=>{let i=K(e,0,0,.183+s*.023);i.userData.moving=!0;let r=s?.381:.553;return b(i,s?.067:.038,r+.112,.022,0,r/2-.056,0,lt),i});return o=>{t[0].rotation.z=-o*E/30,t[1].rotation.z=-o*E/360}}function bE(n){let o=K(n.root,0,0,-125.5),s=K(o),i=K(o),r=O("brick","#ebc699"),a=O("limewash","#f9e5c3"),f=(d,u,U,_,l)=>n.world.wall(0+d,-125.5+u,U,_,l),p=K(s);p.rotation.y=E/2,e3(p,n.materials,7.21,5.31,6.512,0,a,!1);for(let d of[-1,1]){let u=K(s,5.807*d,0,0);e3(u,n.materials,6.31,6.239,3.91,1,a,!1),Ge(u,6.27,3.84,6.198,0,1.897,0,r),f(d*5.807,0,6.27,6.2),b(u,6.373,.587,6.338,0,.284,0,"#ae7e5e"),b(u,6.423,.113,6.379,0,.597,0,go);for(let U of[-1,1]){let _=K(u,0,0,U*3.117);_.rotation.y=U>0?0:E;for(let l of[-1.843,0,1.843]){let h=l*d<0;b(_,1.39,2.177,.084,l,1.837,0,go),b(_,1.176,1.981,.079,l,1.857,.083,Et),n.materials.windows(_,l,1.856,.155,1.031,1.854,h,3);for(let $ of[1.336,2.21])b(_,1.079,.049,.061,l,$,.165,Et);b(_,.043,1.876,.061,l,1.855,.165,Et),b(_,1.534,.134,.262,l,.815,.119,go),b(_,1.539,.113,.216,l,2.941,.078,go)}for(let l of[-1,1])b(_,.299,3.264,.184,l*2.931,2.047,.046,go);b(_,6.266,.193,.183,0,3.322,.073,go)}Ge(s,.54,6.446,7.149,d*2.416,3.217,0,a),f(d*2.416,0,.542,7.15),Ge(s,5.14,2.206,.248,0,5.391,3.456*d,a);for(let U of[-1,1]){b(s,.542,2.589,.512,d*2.241,1.299,U*3.471,r),b(s,.668,.154,.647,d*2.241,2.527,U*3.471,go),b(s,.654,.387,.597,d*2.241,.193,U*3.471,go),f(d*2.241,U*3.471,.56,.57);for(let _=0;_<8;_++){let l=(_+.5)*E/16,h=(_+.5)*2.143/8,$=4.5-2.56-Math.sqrt(Math.max(0,1.948**2-h*h));$>.003&&b(s,.271,$,.242,h*d,4.5-$/2,U*3.466,a),b(s,.459,.423,.484,d*2.079*Y(l),2.556+2.079*_e(l),U*3.506,_%2?go:"#ebcca1").rotation.z=-d*l}}b(s,.171,3.871,7.168,d*1.998,4.544,0,Et);for(let U of[1.447,1.698])b(s,.046,1.525,.092,U*d,5.611,3.719,Et);se(s,[d*2.881,6.502,3.885],[0,7.79,3.885],.091,Et);for(let U of[-2.759,2.759])b(i,.202,.538,1.224,d*2.011,.269,U*.744,Gl),b(i,.404,.088,1.291,d*1.916,.529,U*.744,Gl),f(d*1.916,U*.744,.406,1.294,!1)}for(let d of[4.823,6.433])b(s,5.434,.091,.227,0,d,3.617,Et);for(let d of[-2.159,2.159]){b(s,.396,1.542,.185,d,5.607,3.63,Et);for(let u=0;u<8;u++)b(i,.314,.058,.138,d,5.105+u*.144,3.743,go).rotation.x=.31}b(s,2.72,.149,.412,0,4.78,3.745,F3),b(s,4.654,.067,6.701,0,4.934,0,Et);for(let d of[-2.63,0,2.63])F(i,.014,.014,.983,0,4.434,d,lt,7),F(i,.091,.314,.179,0,3.894,d,Et,12),F(i,.261,.156,.176,0,3.756,d,Se("#ffda9c",1.921),12);let c=yE(o);b(s,4.652,.761,.113,-5.779,3.373,3.33,F3),Ae(o,"B E B E K   G A R I",4.574,.704,-5.779,3.378,3.399,Et,go),b(s,4.652,.761,.113,5.779,3.373,3.33,F3),Ae(o,"27G   \u2022   AKTARMA",4.574,.704,5.779,3.378,3.399,Et,go);let D=r0(640,380,d=>{d.fillStyle="#192925",d.fillRect(0,0,640,380),d.font="bold 40px Arial",d.fillStyle="#ffcf7c",d.fillText("BEBEK   /   HAT 27",36,64),d.font="bold 32px Arial";for(let[u,U]of["BANL\u0130Y\xD6  \u2022  PERON 1","Kalk\u0131\u015F her saat  :10  ve  :40","27G  \u2022  \xC7aml\u0131 Yol","\xDCcretsiz aktarma   /   5 dk"].entries())d.fillStyle=u%2?"#fff1cb":"#99dccf",d.fillText(U,36,132+u*67)});b(s,.108,1.49,2.47,2.091,1.59,0,F3),h0(o,2.378,1.41,2.027,1.59,0,D,-E/2),b(s,.578,1.013,.691,-1.824,.506,.146,Et),b(s,.584,.45,.61,-1.794,1.213,.146,F3).rotation.z=-.14,b(s,.045,.223,.415,-1.477,1.247,.146,Se("#9bf8ce",1.15)).rotation.z=-.14,f(-1.821,.146,.747,.711,!1),Ae(o,"27G   \u2022   \xC7AMLI YOL",2.354,.391,0,3.158,1.752,Et,go);for(let d of[-1,1])F(s,.015,.015,1.578,d*.95,4.116,1.753,lt,6);ke(o,4.29,7.361,0,.007,0,O("ceramic","#f2d6af",2,3));for(let d of[-1,1])b(s,.079,.012,7.36,d*1.624,.015,0,Et);return n.world.hotSpot(0,-125,"station","27G ile \xC7aml\u0131 Yol\u2019a git \xB7 5 dk",1.727),i.userData.near=ze?38:24,uo(s),Ue(s),Ue(i),n.blocks.push({q:o,x:0,z:-125.5,range:82}),c}function PE(n){let e=K(n.root,0,0,-130.422),t=K(e),o=K(e);ke(e,64,3.746,0,.006,0,O("plaza","#ccc5ae",23,1.32)),b(t,64,.062,.314,0,.007,-1.724,"#e8b852"),b(t,64,.133,.168,0,-.032,-1.901,go);for(let i=-76;i<=76;i++)b(o,.027,.024,.301,i*.418,.037,-1.707,lt);for(let i of[-1,1]){b(t,37.07,.107,1.861,0,3.449,i*.861,Et).rotation.x=-i*.138,b(t,37.24,.121,.119,0,3.537,i*1.76,F3);for(let r of[3.71,10.87,17.5]){let a=r*i;F(t,.094,.143,3.306,a,1.651,.017,Et,9),F(t,.204,.227,.454,a,.229,.017,Et,9);for(let f of[-1,1])se(t,[a,2.457,0],[a,3.439,1.424*f],.068,Et,6),se(t,[a,2.527,0],[a+1.311*f,3.191,0],.048,Et,6);n.world.wall(a,-130.405,.372,.372),F(o,.159,.164,.089,a,2.413,0,F3,8),b(o,1.749,.047,.162,a,3.189,-.682,Se("#ffe7ad",1.943))}b(t,2.561,.469,.048,i*6.96,2.762,-1.117,F3);for(let r of[-1,1])Ae(e,"BEBEK   /   1",2.485,.422,i*6.96,2.762,-1.117+r*.032,Et,go,r<0?E:0);for(let r of[-.872,.872])b(t,.023,.606,.022,i*6.96+r,3.211,-1.117,lt)}let s=K(n.root,0,0,iD);ke(s,130,4.102,0,-.021,0,O("road","#726b67",66,2));for(let i=-96;i<=96;i++)b(s,.238,.078,2.337,i*.64,.029,0,i%2?"#634733":Gl);for(let i of[-1,1])b(s,127,.138,.111,0,.127,i*.718,O("polished","#a69a86")),b(s,127,.042,.162,0,.081,i*.718,lt);for(let i=-3;i<=3;i++){let r=i*18;b(s,.116,5.554,.122,r,2.752,-2.318,lt),b(s,.087,.105,2.874,r,5.443,-.988,lt),se(s,[r,4.326,-2.318],[r,5.443,-.371],.04,lt)}se(s,[-62,5.161,0],[62,5.161,0],.024,lt,5),se(s,[-62,5.444,0],[62,5.444,0],.024,lt,5);for(let i=-15;i<=15;i++)b(s,.026,.289,.025,i*4,5.304,0,lt);for(let i of[-1,1]){let r=K(s,56*i,0,0);r.rotation.y=-i*E/2;for(let a of[-1,1])b(r,1.547,4.957,32,a*3.021,2.46,-15.96,O("stonework","#6f6251")),b(r,1.791,4.68,.501,a*3.047,2.34,.044,"#bfa888"),b(r,1.986,.241,.592,a*3.047,4.594,.044,go);for(let a=-8;a<=8;a++){let f=a*E/17;b(r,.543,1.261,32,2.734*Y(f),4.617+2.734*_e(f),-15.96,O("stonework","#6f6251")).rotation.z=-f,b(r,.487,.873,.531,2.53*Y(f),4.617+2.53*_e(f),.064,a%2?go:"#ccb696").rotation.z=-f}b(r,6.2,7.15,.031,0,3.57,-31,lt),n.world.wall(68*i,iD,25,7.7)}o.userData.near=36,uo(s),Ue(s),Ue(t),Ue(o),n.blocks.push({q:e,x:0,z:-130,range:85},{q:s,x:0,z:iD,range:88})}function xE(n){let e=K(n.root,0,0,iD);e.userData.moving=!0;let t=Rs("#226358",.36,.32),o=Rs("#f2e4c6",.36,.32),s=n.materials.pane.clone();s.userData.surface="trainWindow";for(let i of[-1,1]){let r=K(e,i*7.71);r.rotation.y=i===1?0:E,b(r,15.076,2.844,2.773,0,2.28,0,o,.219),b(r,15.144,.721,2.808,0,1.215,0,t,.144),b(r,14.611,.183,2.451,0,3.73,0,lt,.061),b(r,13.74,.461,2.183,0,.782,0,lt);for(let a of[-1,1]){for(let f of[-.66,.66]){let p=4.71*a+f;F(r,.421,.421,1.617,p,.612,0,lt,14).rotation.x=E/2}b(r,14.858,1.183,.056,0,2.647,a*1.389,t),b(r,14.761,.057,.068,0,1.907,a*1.387,Rs("#d5a85b",.36,.32));for(let f of[-6.569,-3.367,-2.041,-.715,.611,1.937,3.263,6.588])b(r,1.145,.965,.091,f,2.662,a*1.414,lt,.04),b(r,1.043,.863,.04,f,2.662,a*1.461,s),b(r,1.084,.031,.046,f,2.868,a*1.489,lt);for(let f of[-1,1]){let p=5.049*f;b(r,1.778,2.538,.092,p,2.204,a*1.453,t);for(let c of[-1,1])b(r,.792,2.476,.062,p+.421*c,2.204,a*1.51,o),b(r,.649,1.036,.052,p+.421*c,2.648,a*1.577,s),b(r,.058,.248,.057,p+.124*c,1.697,a*1.562,lt),b(r,.731,.037,.048,p+.421*c,1.132,a*1.555,F3),b(r,.641,.031,.038,p+.421*c,2.045,a*1.581,F3);b(r,1.888,.085,.249,p,.967,a*1.533,lt),b(r,1.774,.034,.119,p,1.016,a*1.592,F3),b(r,1.589,.094,.083,p,.715,a*1.065,"#586063")}b(r,.072,1.156,1.19,7.549,2.646,a*.628,s).rotation.z=.121,F(r,.141,.141,.139,7.546,1.531,a*.948,Se(i===1?"#fff2ba":"#de4639",2.15),12).rotation.z=E/2,se(r,[1.913,3.831,a*.322],[.797,4.536,a*.322],.036,lt,6),se(r,[.797,4.536,a*.322],[1.91,5.084,a*.322],.036,lt,6)}b(r,.061,.077,1.366,1.91,5.097,0,lt),b(r,2.11,.189,1.72,-2.28,3.913,0,"#637376");for(let a=-5;a<=5;a++)b(r,.041,.028,1.336,-2.28+a*.166,4.016,0,lt);Ae(r,"BEBEK   \u2022   27",2.443,.327,7.54,3.431,0,lt,"#ebad55",E/2);for(let a of[-1,1])Ae(r,"BEBEK   \u2022   27",2.327,.327,.1,1.698,a*1.424,Et,go,a===1?0:E)}return b(e,.422,2.342,2.163,0,2.187,0,lt),G0(e,0,.163,0,31.51,4.15,.74),uo(e),Ue(e),e}function sP(n){ke(n.root,128,21.8,0,-.028,-131.2,O("stone","#ede4d6",29,5));let e=bE(n),t=xE(n);return PE(n),(o,s)=>{if(t.visible=o.z<-77&&Math.abs(o.x)<78,o.z>-46)return;e(o.date);let i=o.date%30;if(t.position.x=i<10?0:i<20?.733*(i-10)**2:-.733*(30-i)**2,o.z<-112&&Math.abs(o.x)<30){let r=Math.abs(o.x)<13?0:Math.sign(o.x)*22,a=Math.max(0,1-Math.abs(o.x-r)/11);n.lamp.position.set(r,3.026,-123.447),n.lamp.intensity=a*(14+48*(1-s))*Math.min(1,Math.abs(o.z+112)/6)}}}var V3="#233437",U1="#b48d4f",Ff="#f4e5d1",f4="#245452",Ll="#905737";function P3(n,e,t,o,s,i,r="#dac6aa"){let a=(e+o)/2,f=(t+s)/2,p=Math.hypot(o-e,s-t),c=K(n.root,a,0,f);c.rotation.y=Math.atan2(t-s,o-e);let D=t===s?-.009:-.014;ke(c,p,i,0,D,0,O("plaza",r,p/3.4,i/3.4));for(let d of[-1,1]){let u=d*(i/2-.078);b(c,p,.022,.133,0,D+.004,u,"#a46950"),b(c,p,.018,.062,0,D+.005,u-d*.128,Ff)}for(let d=-p*.5+3;d<p*.5-1.9;d+=8.4){let u=i*.5-.369;b(c,.497,.016,.326,d,D+.014,u,V3);for(let U=-3;U<=3;U++)b(c,.035,.015,.294,d+U*.059,D+.025,u,"#63645d")}Ue(c),n.blocks.push({q:c,x:a,z:f,range:p/2+38})}function rD(n,e,t,o,s=0){let i=K(n.root,e,0,t);i.rotation.y=s,F(i,.057,.082,3.36,0,1.68,0,V3,9),F(i,.161,.194,.34,0,.17,0,V3,9),F(i,.128,.144,.06,0,3.12,0,U1,10),F(i,.176,.137,.365,0,3.33,0,Se("#ffddad",1.72),8),F(i,.043,.247,.125,0,3.562,0,V3,8),o.forEach(([r,a],f)=>{let p=2.834-f*.399;b(i,2.441,.378,.163,0,p,0,U1);for(let c of[-1,1])Ae(i,c===1?r:a,2.399,.344,0,p,c*.088,f?"#8a4634":f4,Ff,c>0?0:E)}),ke(i,8,8,0,.024,0,n.world.pools),Ue(i),n.world.wall(e,t,.36,.36),n.blocks.push({q:i,x:e,z:t,range:44})}function iP(n,e,t,o){for(let r of[-1,1])b(e,.095,.45,.58,t+r*.789,.226,o,V3),b(e,.093,.64,.065,t+r*.789,.681,o-.257,V3).rotation.x=-.145;for(let r=-2;r<=2;r++)b(e,1.976,.062,.102,t,.448,o+.116*r,Ll);for(let r=0;r<3;r++)b(e,1.976,.119,.059,t,.631+.143*r,o-.241-.019*r,Ll);G0(e,t,.019,o,3.06,1.62,.68);let s=e.position.x+t,i=e.position.z+o;n.world.wall(s,i,1.98,.594,!1),n.world.hotSpot(s,i,"parkseat","G\xF6lgede dinlen",1.39)}function rP(n,e,t,o){n.world.bins.push([e.position.x+t,e.position.z+o]),F(e,.237,.196,.742,t,.372,o,V3,10);for(let s of[.122,.688,.936])F(e,.261,.257,.059,t,s,o,s===.688?U1:V3,10);for(let s of[-1,1])b(e,.042,.268,.091,t+s*.206,.812,o,V3);n.world.wall(e.position.x+t,e.position.z+o,.49,.49,!1)}function BE(n){for(let[i,r]of[[-35,-95.7],[-16.82,-95.7],[21.24,-95.7],[40.31,-95.7]]){let a=K(n.root,i,0,r);iP(n,a,0,0),rP(n,a,1.437,0),Ue(a),n.blocks.push({q:a,x:i,z:r,range:34})}let e=4.46,t=-95.656,o=K(n.root,e,0,t),s=O("enamel","#a34230");F(o,.207,.225,.692,0,.351,0,V3,10),b(o,.593,.814,.492,0,1.024,0,s,.044),b(o,.625,.124,.518,0,1.426,0,s,.048),b(o,.464,.386,.021,0,.879,.25,V3),b(o,.434,.362,.026,0,.879,.264,s),b(o,.401,.049,.015,0,1.243,.251,V3),b(o,.461,.039,.085,0,1.289,.269,U1).rotation.x=.192,F(o,.029,.029,.032,.14,.863,.289,U1,8).rotation.x=E/2,Ae(o,"POSTA",.331,.082,0,1.136,.253,"#a34230",Ff),Ue(o),n.world.wall(e,t,.606,.507,!1),n.blocks.push({q:o,x:e,z:t,range:31})}function mE(n,e,t,o,s,i=!1){let r=K(n.root,e,0,t),a=new Ho,f=new os,p=O("stonework","#584431");b(r,o,.31,1.162,0,.149,0,O("stonework","#cdaf87")),b(r,o+.054,.073,1.228,0,.324,0,Ff),b(r,o-.203,.031,.973,0,.361,0,p);let c=e*19+t,D=Math.floor(o/.47),d=e<0?"#f2a380":t<-100?"#e76672":"#a99be2";for(let U=0;U<D;U++){let _=o*((U+.5)/D-.5),l=.37+.19*te(U+c);a.bush(_,.364,.171,.334,l,ze?23:16,U+c,U%3?t3:void 0),a.bush(_,.364,-.22,.325,l+.18,ze?27:17,U+c+3),f.cluster(_,l+.32,.279,.23,.095,.139,ze?8:4,U%3?d:"#ffeac4")}a.finish(r,!1);let u=K(r);if(u.userData.near=ze?28:17,f.draw(u),s){let U=o*.231*(e<0?1:-1);ut(r,U,-.097,.89,s),n.world.wall(e+U,t-.097,.375,.375)}n.world.wall(e,t,o,1.21,!1),i&&(iP(n,r,0,1.026),rP(n,r,1.66,1.084)),Ue(r),n.blocks.push({q:r,x:e,z:t,range:ze?45:36})}function gE(n){let o=K(n.root,-36.26,0,-52.65),s=vo({color:"#7bafb1",opacity:.29,transparent:!0,depthWrite:!1,roughness:.29,metalness:.22});for(let r of[-1,1])b(o,.077,2.55,.084,1.195*r,1.261,0,f4),b(o,.084,.092,1.418,1.195*r,2.468,.56,f4),b(o,.065,.614,.078,1.195*r,2.238,.201,f4).rotation.x=.801,b(o,.069,.457,.349,r*.61,.233,.245,V3);b(o,2.32,2.117,.041,0,1.243,0,s).castShadow=!1;for(let r of[.19,1.262,2.306])b(o,2.39,.049,.047,0,r,0,U1);for(let r=0;r<4;r++)b(o,1.74,.056,.092,0,.473,.098+r*.108,Ll);b(o,2.71,.124,1.577,0,2.564,.585,f4).rotation.x=.069,b(o,2.658,.243,.088,0,2.461,1.344,U1),b(o,2.289,.036,.14,0,2.471,.693,Se("#ffecc3",1.7)),Ae(o,"27G    \xC7AMLI YOL   \u2022   GAR",2.613,.221,0,2.465,1.397,f4,Ff);let i=r0(224,284,r=>{r.fillStyle="#f9f1e4",r.fillRect(0,0,224,284),r.fillStyle="#133b3f",r.fillRect(0,0,224,65),r.fillStyle="#fbe4ad",r.font="bold 37px Arial",r.fillText("27G",15,45),r.font="bold 17px Arial",r.fillText("5 DAK\u0130KA",124,40),r.fillStyle="#bb5a41",r.fillRect(25,103,7,89);for(let[a,f]of["\xC7aml\u0131 Yol","Bebek Gar\u0131"].entries())r.fillStyle="#175858",r.beginPath(),r.arc(28,103+a*89,10,0,E*2),r.fill(),r.font="bold 24px Arial",r.fillText(f,52,113+a*89);r.font="bold 19px Arial",r.fillText("\xDCcretsiz aktarma",28,258)});h0(o,.627,.797,.638,1.74,.058,i),ke(o,3.04,1.114,0,-.004,.369,O("stone","#dfd5be"));for(let r=-8;r<=8;r++)b(o,.084,.018,.183,r*.166,.009,1.011-.041*r,"#e0ae65").rotation.y=.242;n.world.wall(-36.26,-52.65,2.46,.114),n.world.wall(-36.26,-52.65+.25,1.76,.437,!1),n.world.hotSpot(-36,-51.7,"bus","27G ile Bebek Gar\u0131\u2019na git \xB7 5 dk",1.474),Ue(o),n.blocks.push({q:o,x:-36.26,z:-52.65,range:50})}function aP(n){let e=At.west-At.side,t=-At.side-e/2;n.world.wall(t,-(At.north+117.5)/2,e,At.north-117.5),n.world.wall(t,(At.south+1)/2,e,At.south-1),P3(n,0,-56,0,-122,3.22),P3(n,-62,-54,-42,-54,1.93),P3(n,-62,-21.06,-46,-21.06,1.956),P3(n,46,-21.06,61,-21.06,1.956),P3(n,60.62,-53,60.62,-117.48,1.79),P3(n,-60.62,-54,-60.62,-117.48,1.794),P3(n,41,-52.92,61.6,-52.92,2.2),P3(n,23.44,-55.08,23.44,-69.988,1.991),P3(n,0,-69.98,61,-69.98,2.48,"#dac1a5"),P3(n,45.22,-71.19,45.22,-79.6,2.321),P3(n,26.39,-106.28,26.39,-118.99,2.536),P3(n,-34.302,-53.15,-34.302,-66.86,1.461),P3(n,-61.46,-66.86,-33.61,-66.86,2.33),P3(n,-61.58,-118.93,61.58,-118.93,4.584),rD(n,-1.938,-70.45,[["\u2191  BEBEK GARI","\u2191  \xC7AMLI YOL"],["DUTLU AVLU  \u203A","\u2039  DUTLU AVLU"]]),rD(n,46.815,-70.855,[["\u2039  SED\u0130R GE\xC7\u0130D\u0130","SED\u0130R GE\xC7\u0130D\u0130  \u203A"]]),rD(n,-54.806,-55.431,[["\u2039  KUL\xDCP TES\u0130SLER\u0130","KUL\xDCP TES\u0130SLER\u0130  \u203A"]]),rD(n,10.96,-116.91,[["\u2039  KAHVEC\u0130","KAHVEC\u0130  \u203A"],["AT\xD6LYE  \u203A","\u2039  AT\xD6LYE"]]);for(let[o,s,i,r,a]of[[-56.78,-63.28,4.18,"olive",!0],[56.69,-63.91,4.02,"lemon",!0],[-50.88,-51.61,3.29,null],[48.32,-51.25,3.51,null],[-44.568,-88.36,4.563,null],[-26.628,-88.35,3.793,null],[-6.97,-88.36,4.215,null],[10.313,-88.36,2.64,null],[29.66,-88.4,2.12,null],[52.14,-88.387,2.621,null],[8.19,-71.49,5.42,null],[33.88,-68.23,6.764,"olive"],[50.43,-67.743,4.82,"lemon"],[-44.39,-65.508,4.32,null],[7.55,-114.41,6.287,"olive",!0],[17.32,-115.461,6.06,"lemon"],[36.22,-115.19,7.92,"plane",!0],[48.45,-115.219,6.5,"olive"],[-13.74,-123.29,5.3,"cypress",!0],[13.74,-123.29,5.3,"cypress",!0],[-31.69,-122.62,6.4,"olive",!0],[31.69,-122.62,6.4,"lemon",!0],[-46.44,-122.6,10,"plane"],[46.44,-122.6,10,"olive"]])mE(n,o,s,i,r,a);BE(n),gE(n),n.railService=sP(n)}var i3="#f8ebd3",qt="#233437",p4="#83512d",zl="#b48d4f",Fl=["#305757","#a34d37","#4f6b89","#497274","#65512f","#39755b"],CE=["#f5d9aa","#eab78d","#e4c896","#c1d9cf","#dfbfac","#e5d9b5"];function TE(n,e){if(iy(e))return ay(n,e);let{u:t,v:o,b:s,w:i,d:r,angle:a,frontage:f,len:p,style:c,villa:D}=e,d=K(n.root,t,0,o);d.rotation.y=a;let u=K(d),U=K(u),_=K(u),l=(g,m,C,T,A=!0)=>n.world.wall(t+s*g,o+s*m,C,T,A),h=f*.5-.18,$=n.materials,w=O("stonework","#dbcbb6"),y=O("plaster",i3),x=O("timber","#925731"),B=D?1.87:1.29,P=p-.16;l(0,-r*.5,i,r);for(let g of[-1,1]){let m=h-1.17,C=g*(h-m*.5),T=D?.51:.34;b(U,m,T,.24,C,T*.5,P,w),b(U,m+.04,.08,.29,C,T+.035,P,y),l(C,P,m,.26,!1);let A=e.depth-.32;b(U,.18,.69,A,g*h,.34,P-A*.5,w),l(g*h,P-A*.5,.18,A,!1);for(let W of[1.18,h])b(U,.38,1.11,.41,g*W,.55,P,w),b(U,.45,.071,.48,g*W,1.13,P,i3),b(_,.203,.21,.214,g*W,1.27,P,Se("#ffda94",1.46)),b(_,.245,.043,.258,g*W,1.395,P,qt);if(D){for(let W=0;W<4;W++)b(U,m,.075,.084,C,T+.138+W*.119,P,x);for(let W=0;W<6;W++)$t(u,g*(1.94+W*1.244),.04,P-.48,.86,.81,58,W+c,W%2===0);for(let W=0;W<10;W++)$t(u,g*(h-.43),0,P-.79-W*1.72,.94,1.48,64,c+W)}else{for(let W=0;W<10;W++)b(_,.117,.64,.054,g*(1.436+W*(m-.38)/9),.67,P,Fl[c%6]);b(U,m,.089,.08,C,.84,P-.04,Fl[c%6]);for(let W=0;W<4;W++)$t(u,g*(1.475+.71*W),0,P-.46,.58,.74,54,c+W,!0)}for(let W=0;W<Math.floor(p/1.28);W++){let X=g*(B/2+.14),G=1+W*1.25;b(_,.097,.24,.099,X,.124,G,qt),b(_,.078,.038,.081,X,.246,G,Se("#ffdc89",1.57))}}b(U,B,.04,p,0,.003,p*.5,O("concrete","#aa9481"));for(let g=0;g<Math.ceil(p/.71);g++){let m=p/Math.ceil(p/.71);b(U,B-.054,.042,m-.046,0,.036,(g+.5)*m,O("concrete",g%2?"#efe7d8":"#e4d9c7"))}b(U,2.03,.129,1.04,0,.065,.52,w),b(U,1.86,.167,.78,0,.105,.375,i3),Ge(U,1.25,2.49,.167,0,1.347,.064,O("walnut","#f1cfb2"));for(let g of[-1,1])b(U,.104,2.56,.15,g*.676,1.39,.114,qt);b(U,1.456,.109,.158,0,2.644,.114,qt),b(_,.044,.524,.099,.471,1.245,.188,zl);for(let g=0;g<4;g++)b(_,.922,.032,.03,0,.506+g*.52,.162,p4);Ae(_,String(2+c*2+(s>0?1:0)),.35,.24,-1.18,.89,P+.212,qt,i3),D?OE({q:d,bank:u,shell:U,fine:_,wall:l,lot:e,m:$,wood:x,white:y,stone:w}):SE({bank:u,shell:U,fine:_,wall:l,lot:e,m:$,wood:x,stone:w}),uo(U),Ue(U),Ue(_),_.userData.near=ze?31:21,n.blocks.push({q:d,x:t,z:o+s*3,range:ze?62:52})}function l1(n,e,t,o,s,i,r,a,f,p=2){b(n,i+.18,r+.19,.163,t,o,s,a),e.windows(n,t,o,s+.108,i-.058,r-.04,f);for(let c=0;c<p;c++){let D=t-i*.5+i*(c+.5)/p;c&&b(n,.058,r,.06,D-i/(2*p),o,s+.113,a),b(n,i/p,.048,.097,D,o+.264*r,s+.111,a)}b(n,i+.33,.102,.314,t,o-.5*r-.123,s+.062,i3)}function OE({q:n,bank:e,shell:t,fine:o,wall:s,lot:i,m:r,wood:a,white:f}){let{w:p,d:c,h:D,style:d}=i,u=d%2?-1:1,U=O("brick",d%3?"#e2d3be":"#d7c4b4"),_=O("limewash",["#fff6df","#f7ead5","#f0dfce"][d%3]);Ge(t,p,3.21,c,0,1.59,-c*.5,_),Ge(t,p-.84,D-3.16,c-.66,u*.42,(D+3.16)*.5,-c*.5-.33,_),Ge(t,2.11,D+.19,c+.17,u*(p*.5-1.02),D*.5,-c*.5,U),Ge(t,1.968,D+.63,1.26,u*(p*.5-.955),D*.5+.15,-1.63,U),b(t,2.12,.14,1.436,u*(p*.5-.955),D+.514,-1.63,qt);let l=K(t,u*.42,0,-c*.5-.33);if(d%3!==2)e3(l,r,p-.78,c-.63,D,d%2?1:4,_,!1);else{b(l,p+.08,.26,c+.42,0,D+.04,0,f);for(let B of[-1,1])b(l,p,.31,.18,0,D+.29,B*(c*.5+.102),f),b(l,.18,.31,c,B*(p*.5-.102),D+.29,0,f)}let h=-u*.481;b(t,p-1.12,.226,2.59,h,3.17,.27,f),b(t,p-1.09,.085,2.547,h,3.015,.27,a);for(let B of[-1,1]){let P=B!==u,g=B*(P?3.16:2.26),m=P?3.96:2.45;l1(t,r,g,1.524,.086,m,2.431,qt,d===1&&P,P?3:2),l1(t,r,g,4.755,-.58,m-(P?.82:.05),2.391,qt,d===3&&!P,P?3:2);let C=K(t,B*(p*.5-.07),0,-c*.5);C.rotation.y=B*E/2;for(let T=0;T<2;T++)l1(C,r,.19,T*3.13+1.65,T&&!P?.085:T?-.75:.086,3.21,1.91,qt,!1,3);b(t,.261,3.18,.263,B*(P?5.195:3.512),1.55,1.26,a)}let $=K(t,0,0,-c);$.rotation.y=E;for(let B of[-2.48,2.48])for(let P=0;P<2;P++)l1($,r,B,1.62+3.17*P,.083,2.52,1.91,qt,!1);for(let B=-3;B<=3;B++)b(t,.088,5.85,.132,B*.112,3.29,-.52,a);let w=p-1.39;for(let B=0;B<26;B++)b(t,.045,1.014,.052,h+w*(B/25-.5),3.78,1.456,qt);for(let B of[3.346,4.314])b(t,w+.11,.078,.096,h,B,1.456,B>4?a:qt);for(let B of[-1,1]){let P=h+B*w*.5;b(t,.089,.093,2.139,P,4.314,.425,a);for(let g=0;g<6;g++)b(o,.044,1.017,.043,P,3.78,g*.35-.56,qt)}for(let B=0;B<10;B++)b(o,.131,2.78,.16,(-4.64+B*.161)*u,4.715,-.355,a);for(let B=0;B<31;B++)b(t,6.436,.096,.214,4.51,.018,1.213+B*.22,a);for(let B=0;B<4;B++)b(t,.112,2.941,.119,-4.48+(B%2?2.29:-2.29),1.46,B<2?1.54:5.49,p4);for(let B of[1.54,5.49])b(t,5.157,.192,.195,-4.48,2.866,B,a);for(let B=0;B<14;B++)b(t,.139,.146,4.45,-6.94+B*.38,3.002,3.52,a);b(t,2.76,.108,1.19,-4.43,.797,3.39,a);for(let B of[-1,1])for(let P of[-5.51,-3.35])b(t,.1,.76,.104,P,.38,3.39+B*.39,qt),b(o,.685,.39,.59,P,.214,3.39+B*.941,a),b(o,.719,.089,.633,P,.441,3.39+B*.941,O("canvas",i3)),b(o,.712,.63,.08,P,.63,3.39+B*1.211,a);s(-4.43,3.39,3.33,2.65,!1);for(let B of[-1,1])for(let P of[1.54,5.49])s(-4.48+B*2.29,P,.12,.12);let y=4.55,x=4.545;$f(!1,{parent:n,bank:e,x:y,z:x}),s(y,x,5.94,3.693,!1);for(let B of[-1,1]){b(t,6.02,.137,.211,y,.078,x+B*1.777,f),b(t,.211,.137,3.35,y+B*2.899,.078,x,f);let P=y-2.15+B*.237,g=O("polished","#d9e7e8");for(let m=0;m<8;m++){let C=T=>[P,.148+.53*Y(E*T),x+1.561+.235*Math.cos(E*T)];se(o,C(m/8),C((m+1)/8),.03,g)}}for(let B of[2.88,5.97])b(o,2.173,.194,.824,B,.186,7.144,a),b(o,1.49,.115,.756,B+.27,.328,7.144,O("canvas",i3),.042),b(o,.78,.126,.76,B-.762,.506,7.144,O("canvas","#e2deb6"),.044).rotation.z=-.46,s(B,7.144,2.18,.82,!1);for(let B of[-7.41,7.51])ut(e,B,-2.6,.97,"cypress"),s(B,-2.6,.29,.29);ut(e,-5.69,7.433,.914,d%2?"olive":"plane"),s(-5.69,7.433,.33,.33),ns(e,1.379,1.855,.93),ns(e,-1.422,1.117,1.12)}function SE({bank:n,shell:e,fine:t,wall:o,lot:s,m:i,wood:r,stone:a}){let{w:f,d:p,h:c,style:D}=s,d=D%6,u=Fl[d],U=O(d===3?"painted":"limewash",CE[d]);Ge(e,f,c,p,0,c/2,-p/2,U),b(e,f+.105,.443,p+.102,0,.207,-p/2,a);let _=K(e,0,0,-p/2);e3(_,i,f,p,c,d,U);let l=K(e,0,0,-p);l.rotation.y=E;for(let x of[-1,1]){let B=x*(f*.5-1.33);l1(e,i,B,1.708,.092,1.293,1.416,u,d===4&&x===1),l1(l,i,B,1.708,.092,1.25,1.416,u,!1);let P=K(e,x*f*.5,0,-p*.5);P.rotation.y=x*E/2;for(let g of[-1.64,1.64])l1(P,i,g,1.72,.084,1.35,1.42,u,!1);if(d!==3)for(let g of[-1,1]){let m=B+g*.942;b(e,.334,1.57,.079,m,1.711,.075,u);for(let C=0;C<9;C++)b(t,.31,.072,.057,m,1.066+C*.16,.131,u).rotation.x=-.396}b(t,1.43,.209,.266,B,.839,.336,r);for(let g=-1;g<=1;g++)$t(n,B+.434*g,.882,.334,.303,.365,36,D+g,!0);se(e,[x*.834,2.19,.133],[x*.834,2.69,1.19],.051,r)}b(e,2.194,.109,1.45,0,2.782,.647,d%2?u:p4).rotation.x=.14;let h=d%2?1:-1,$=2.59*h;for(let x of[-1,1])F(t,.034,.05,2.134,$+x*1.125,1.044,3.059,p4);for(let x=0;x<5;x++){let B=$+(x-2)*.435,P=1.91+.031*(x-2)**2;if(se(t,[B-.233,P+.024,3.059],[B+.233,P-.017,3.059],.018,qt),x===D%5)continue;let g=[i3,"#96b0bb","#c07b65","#e9be77","#a1b3a4"][x],m=.42+.374*te(x+D);b(t,.386,m,.029,B,P-m*.5,3.059,O("canvas",g)).rotation.z=.058*Y(x*1.7);for(let C of[-.126,.126])b(t,.029,.078,.052,B+C,P,3.074,p4)}let w=-h*2.92;b(e,1.59,.208,2.81,w,.091,2.594,r),b(t,1.415,.055,2.64,w,.204,2.594,O("stonework","#4b3727"));for(let x=-1;x<=1;x++)for(let B of[-1,1])$t(n,w+B*.339,.222,2.613+x*.795,.407,.59,42,x+B+D,!0);o(w,2.594,1.59,2.81,!1),o($,3.059,2.29,.14,!1);let y=h*3.24;ut(n,y,4.421,.648,d%3===0?"olive":"lemon"),o(y,4.421,.28,.28)}function HE(n,{x:e,z:t,b:o}){let s=K(n.root,e,0,t),i=O("timber","#975835"),r=O("lawn","#d6e4ad",3,5);ke(s,9,15.16,0,-.019,0,r),ke(s,5.87,11,0,.002,o*2.09,O("plaza","#efdabc",2,4));for(let D of[-3.31,3.31]){ut(s,D,1.69,1.02,o===1?"plane":"olive"),n.world.wall(e+D,t+1.69,.37,.36);for(let d=-4;d<=4;d++)$t(s,D*1.201,0,d*1.32,.783,1.13,49,d,d%3===0)}for(let D of[-1,1]){let d=D*1.77,u=-1.06;for(let U of[-1,1])b(s,.089,.485,.655,d+U*.73,.238,u,qt),b(s,.066,.543,.082,d+U*.73,.714,u-.261,qt);for(let U=-2;U<=2;U++)b(s,1.939,.066,.108,d,.472,u+.121*U,i);for(let U=0;U<3;U++)b(s,1.939,.113,.063,d,.634+.132*U,u-.248,i);n.world.wall(e+d,t+u,1.97,.59,!1),n.world.hotSpot(e+d,t+u,"parkseat","Avluda dinlen",1.54)}let a=o*2.606,f=O("stonework","#ddcdb4");F(s,.873,.973,.359,0,.176,a,f,20),F(s,.74,.74,.117,0,.32,a,O("enamel","#46808a"),24),F(s,.309,.427,1.715,0,.884,a,f,8),F(s,.485,.539,.135,0,1.801,a,i3,8),F(s,.064,.484,.324,0,2.017,a,O("bronze","#52857c"),8);for(let D of[-1,1]){let d=.575*D;se(s,[0,1.316,a],[d,1.306,a],.042,zl),F(s,.051,.06,.144,d,1.273,a,zl),F(s,.014,.023,.82,d,.79,a,Se("#aed6e4",.869),6)}n.world.wall(e,t+a,1.8,1.8,!1),n.world.hotSpot(e,t+a,"spring","Avlu \xE7e\u015Fmesinden su i\xE7",2.21);let p=-3.38,c=o*7.06;F(s,.049,.083,2.58,p,1.28,c,qt),Ae(s,o>0?"EMEK AVLUSU":"DUTLU AVLU",2.63,.474,p,2.343,c+o*.086,"#2c575b",i3,o>0?0:E),Ue(s),n.blocks.push({q:s,x:e,z:t,range:53})}function fP(n){let e=K(n.root,0,0,-92);n.upperLamps=[-58.1,-40.51,-21.61,-2.45,12.19,31.17,49.93],ke(e,124,5.82,0,-.015,0,O("plaza","#d3b998",37,2));for(let t of[-1,1]){for(let o=0;o<2;o++)b(e,120,.013,.088,0,.001,t*(2.61+o*.156),o?p4:i3);for(let o of n.upperLamps){let s=t*3.842;F(e,.061,.088,3.37,o,1.666,s,qt,9),F(e,.132,.248,.664,o,.331,s,qt,9),F(e,.194,.168,.39,o,3.481,s,Se("#ffcf7c",2.17),8),F(e,.032,.277,.231,o,3.771,s,qt,8),n.world.wall(o,-92+s,.27,.27),o===-2.45&&(Ae(e,t>0?"\u2039  SED\u0130R EVLER\u0130":"SED\u0130R EVLER\u0130  \u203A",2.29,.383,o,2.714,s+t*.099,"#315356",i3,t>0?0:E),Ae(e,t>0?"K\u0130REM\u0130T SOKAK  \u203A":"\u2039  K\u0130REM\u0130T SOKAK",2.29,.383,o,2.271,s+t*.099,"#9b4b36",i3,t>0?0:E))}}Ue(e),n.blocks.push({q:e,x:0,z:-92,range:82});for(let t of[-48,-24,0,24,48]){let o=K(n.root,t,0,-137.92),s=O("stonework","#c4b297");b(o,24,1.04,.411,0,.518,.97,s),b(o,24,.106,.482,0,1.065,.971,i3);for(let i=0;i<4;i++){let r=-11.94+6*i;b(o,.459,1.537,.482,r,.76,1.016,s),b(o,.57,.091,.585,r,1.579,1.016,i3),ut(o,r-1.215,-1.53,.659+.277*te(r+t),i%3?"cypress":"olive")}for(let i=0;i<33;i++)$t(o,-11.577+i*.728,1.063,.79,.657,.47+.91*te(i+t),43,i,i%7===0);Ue(o),n.blocks.push({q:o,x:t,z:-137,range:49})}for(let t of k2)HE(n,t);for(let t of Yn)TE(n,t);aP(n)}var r3="#fae8c8",Vl="#91613d",c4="#dfa45b",_1="#293335",AE=["#455d50","#b3352e","#dba55e","#21426b","#ede0bc","#205b5f","#7a2820"];function pP(n,e,t,o,s,i,r=e.sign){let a=r0(1024,176,(f,p,c)=>{f.clearRect(0,0,p,c),f.strokeStyle="#f5c589",f.lineWidth=3,f.strokeRect(9,9,p-18,c-18),f.fillStyle="#fff1d3",f.textAlign="center",f.textBaseline="middle",f.font="bold 97px Georgia, serif",f.fillText(r,p/2,96,853);for(let D of[52,p-52])f.save(),f.translate(D,c/2),f.rotate(Math.PI/4),f.fillStyle="#efbe79",f.fillRect(-10,-10,20,20),f.restore()},!1,!0);a.emissiveMap=a.map,a.emissive=new H.Color(.38,.27,.18),a.roughness=.65,Ge(n,t+.07,.716,.064,o,s,i+.012,O("clapboard",e.color));for(let f of[-1,1])b(n,t+.083,.042,.105,o,s+f*.36,i+.018,O("bronze",c4)),b(n,.033,.72,.091,o+f*(t/2+.024),s,i+.025,O("bronze",c4));h0(n,t,.672,o,s,i+.048,a)}function WE(n,e,t,o,s){let i=["#d58a40","#d29b59","#e3a252","#bf692d"][s%4],r=Ee(n,.164,.089,.12,e,t,o,i,8);r.rotation.y=.1*s;for(let a=-1;a<=1;a++)b(n,.017,.017,.12,e+a*.054,t+.076,o,"#fbe2a7").rotation.y=.26}function EE(n,e,t,o,s,i){for(let r=0;r<Math.floor(s/.087);r++){let a=e-s/2+.064+r*.087,f=.235+.119*te(r*5+i),p=b(n,.074,f,.174,a,t+f*.5,o,AE[(i*12+r)%7]);r%7===4&&(p.rotation.z=.091),r%2&&b(n,.066,.016,.009,a,t+f*.8,o+.089,c4)}}function cP(n,e,t,o,s,i,r){if(e==="roastery"){let a=Math.floor(i/.325);for(let f=0;f<a;f++){let p=t+(f-(a-1)/2)*.325;if(r%2){let c=.238+te(f)*.098;b(n,.27,c,.156,p,o+c/2,s,"#c89d73"),b(n,.279,.041,.178,p,o+c,s,"#966846"),b(n,.196,.11,.017,p,o+.136,s+.079,f%2?"#633e2d":"#265550"),Ee(n,.031,.042,.016,p,o+.136,s+.091,r3,6).rotation.z=-.44}else F(n,.109,.08,.173,p,o+.086,s,r3,10),F(n,.101,.101,.008,p,o+.174,s,_1,10),Ee(n,.062,.055,.024,p+.092,o+.105,s,r3,6)}}else if(e==="pottery"){let a=Math.floor(i/.4);for(let f=0;f<a;f++){let p=t+(f-(a-1)/2)*.4,c=O("enamel",["#b85332","#ecba61","#368c86",r3][(f+r)%4]);if(F(n,.141,.087,.189,p,o+.095,s,c,10),F(n,.151,.151,.034,p,o+.188,s,r3,10),(r+f)%3===0)F(n,.072,.141,.083,p,o+.244,s,c,10),F(n,.081,.072,.094,p,o+.331,s,c,10);else{F(n,.127,.127,.02,p,o+.201,s,"#4b362a",10);for(let D of[-1,0,1])Ee(n,.051,D?.071:.117,.056,p+.061*D,o+.268,s,"#51794a",7).rotation.z=-D*.65;Ee(n,.044,.026,.042,p,o+.39,s,r%2?"#f37768":"#f7c646",6)}}}else if(e==="bakery")for(let a=0;a<Math.floor(i/.365);a++)WE(n,t-i*.5+.21+.353*a,o+.102,s,r+a);else if(e==="books")EE(n,t,o,s,i,r);else if(e==="florist"){let a=new zi,f=Math.max(1,Math.round(i/.393));for(let p=0;p<f;p++){let c=t+(p-(f-1)/2)*.39;F(n,.138,.087,.239,c,o+.119,s,"#ae5941",9);for(let D=0;D<4;D++)Ee(n,.096,.143,.095,c+.081*Math.cos(D*2),o+.28,s+.084*Math.sin(D*2),"#496334",6);a.cluster(c,o+.381,s,.154,.109,.154,11,["#fee393","#ffede5","#f44668","#ea7735"][(r+p)%4])}a.draw(n)}else for(let a of[-1,1]){let f=t+a*i*.243;Ee(n,.133,.133,.133,f,o+.132,s,r3,10);for(let p=0;p<5;p++)F(n,.043,.05,.019,f+.105*Math.cos(p*1.26),o+.132+.105*Math.sin(p*1.26),s+.074,_1,5).rotation.x=E/2}}function GE(n,e,t,o,s){b(n,t,.601,.633,o,.3,s,e.color);for(let i of[.61,1.127])b(n,t,.055,.637,o,i,s,Vl),cP(n,e.id,o,i+.026,s+.071,t,i<1?1:4)}function LE(n,e){let t=e.width>5?4.26:e.width-1.034,o=O("clapboard","#f2d8b1");Ge(n,t,.959,.674,0,.475,-2.88,o),b(n,t+.096,.083,.784,0,.989,-2.88,O("walnut","#ecc598"));for(let i of[.115,.898])b(n,t,.065,.054,0,i,-2.531,e.color);if(b(n,.314,.066,.237,-t*.294,1.093,-2.853,_1),b(n,.34,.252,.05,-t*.294,1.238,-2.83,_1).rotation.x=.34,e.id==="roastery"){b(n,1.18,.55,.44,.764,1.316,-2.969,e.color,.05);for(let i of[1.063,1.479])b(n,1.176,.074,.346,.764,i,-2.691,O("bronze",c4));for(let i of[.444,.754,1.064])F(n,.069,.059,.103,i,1.407,-2.656,_1),F(n,.058,.046,.095,i,1.148,-2.643,r3);Ae(n,"ESPRESSO   \u2022   80 \u20BA",1.96,.38,0,.54,-2.498,e.color,r3)}let s=e.depth-.298;b(n,t,2.35,.267,0,1.212,-s,e.color);for(let i=0;i<4;i++){let r=.408+i*.5;b(n,t,.051,.382,0,r,-s+.114,Vl),!(e.id==="sports"&&i>=2)&&cP(n,e.id,0,r+.03,-s+.154,t-.233,i+1)}if(e.id==="sports")for(let i=-1;i<=1;i++){let r=i*.72,a=[r3,"#ae2535","#1a3d66"][i+1];b(n,.439,.598,.048,r,1.851,-s+.216,a);for(let f of[-1,1])b(n,.158,.242,.051,r+f*.244,2.017,-s+.221,a).rotation.z=f*.51;Ae(n,["7","10","27"][i+1],.294,.377,r,1.88,-s+.248,null,i===-1?e.color:r3)}for(let i of[-1,1]){let r=i*t*.31;F(n,.015,.015,.839,r,3.251,-2.71,_1),F(n,.071,.21,.173,r,2.761,-2.71,Vl,12),F(n,.192,.181,.041,r,2.667,-2.71,Se("#ffdeae",2.67),10)}if(e.id==="bakery"||e.id==="books"){let i=e.id==="books"?"G\xDCN\xDCN DERG\u0130S\u0130":"G\xDCNL\xDCK A\xC7MA";Ae(n,i,2.044,.414,0,.553,-2.489,"#292e28",r3)}}function DP(n,e,t){let o=n.materials,s=e.width,i=e.depth,r=3.95,a=K(n.root,e.x,0,e.z);a.rotation.y=e.angle;let f=O("clapboard",e.color),p=O("masonry","#ffe1b8"),c=t===0||t===3?O("brick","#ffe3c8"):O("painted",t===1?"#ede2c6":"#ffd3a7"),D=t===0||t===3?c:p,d=s<5,u=d?.773:1.086,U=s*.5-u,_=(A,W,X,G,L=!0)=>{let[j,R]=Cn(e,A,W);n.world.wall(j,R,e.angle?G:X,e.angle?X:G,L)},l=K(a,0,0,-i/2);e3(l,o,s,i,r,t%2?2:1,O("limewash",r3),!1),Ge(l,s,.132,i,0,r-.146,0,O("clapboard",r3)),Ge(l,s,r,.19,0,r/2,-i/2+.084,c),b(l,s,.047,i,0,-.012,0,t%2?O("floor","#eedac5",3,2):O("ceramic","#f3dfb5",1.18,.79)),_(0,-i+.08,s,.19);let h=K(a);h.userData.near=20,LE(h,e);let $=vo({color:"#73969a",roughness:.19,metalness:.42,transparent:!0,opacity:.19,depthWrite:!1});for(let A of[-1,1]){let W=A*(s*.5-.083),X=A*(u+U/2);Ge(l,.168,r,i,W,r*.5,0,c),Ge(l,.257,.71,i+.017,W,.345,0,p),_(W,-i*.5,.168,i);for(let G of[A*u,W]){Ge(a,.198,3.39,.301,G,1.69,0,f,!0);for(let L of[.34,2.72])b(a,.241,.05,.337,G,L,0,O("bronze",c4))}if(Ge(a,.248,3.86,.356,W,1.93,.011,c),Ge(a,U,.122,.322,X,.393,.024,f),Ge(a,U,.368,.216,X,.164,0,D),b(a,U,2.431,.043,X,1.534,0,$).castShadow=!1,b(a,U,.1,.31,X,2.456,0,f),!d)for(let G of[-1,1])b(a,.056,2.51,.093,X+U*.166*G,1.542,0,f);if(_(X,0,U,.25),GE(h,e,U-.165,X,-.465),_(X,-.436,U,.823,!1),!d){eD(h,X,.452,.201,U-.335,t);let G=K(a,W+A*.121,0,-i*.5);G.rotation.y=A*E/2,Ge(G,i-.861,1.967,.095,0,1.899,0,f);for(let L=-1;L<=1;L++){b(G,1.425,1.632,.064,L*1.535,1.911,.067,o.pane);for(let j of[1.397,2.225])b(G,1.487,.045,.055,L*1.535,j,.114,r3)}pP(G,e,4.14,0,3.325,.133),Ue(G)}}_(0,-2.898,d?s:4.32,.768,!1),d||(Ey(h,e,_),_(0,-5.3,4.29,.65,!1),_(0,-3.649,.46,.43,!1)),Ge(a,s,.995,.368,0,3.325,0,c);for(let A of[2.832,3.78])b(a,s+.073,.065,.398,0,A,0,c4);pP(a,e,d?s-.167:5.61,0,3.352,.192),s4(a,s-.11,2.948,.193,o.strips[e.style],d?.807:1.096),b(a,u*2,.224,.203,0,2.746,0,f);let w=O("canvas",e.color);b(a,u*1.64,.028,.864,0,.026,-.21,w);let y=K(a,0,0,-2.453),x=d?s-.317:4.25;b(y,x,1.672,.062,0,1.864,0,f);for(let A=0;A<13;A++)b(y,x+.048,.025,.06,0,1.091+A*.127,.036,e.color);Ae(y,Wa(e),1.753,.397,0,1.802,.079,_1,r3),Ue(y);let[B,P]=Cn(e,0,-3.649);n.world.npc(B,P,(t+1)%6,e.angle,!1,["chef","jacket","rose","track","chef","jacket"][t]);let g=n.world.walkers.at(-1);n.world.hotSpot(...Cn(e,0,-2.221),e.id,e.prompt,1.572);let m=n.world.hot.at(-1);m.merchant=e,e.id==="books"&&(n.world.hotSpot(...Cn(e,3.073,-4.351),e.id,e.prompt,.79),n.world.hot.at(-1).merchant=e,n.world.hot.at(-1).open=()=>Ea(e,n.world.c.date));let C=L0(a,0,2.589,-1.41,2.692,1.238,"#ffb459",.35);uo(l),Ue(l),Ue(h),Ue(a),n.blocks.push({q:a,x:e.x,z:e.z,range:70});let T;return A=>{let W=Ea(e,A);T!==W&&(T=W,g.closed=y.visible=!W,C.visible=W,m.name=W?e.prompt:e.name+" kapal\u0131 \xB7 "+Wa(e))}}function zE(n){let e=K(n.root,-5.64,0,-16.28);e.userData.moving=!0;let t="#d78642",o="#f7dfbd",s="#925027",i=K(e,0,.256,-.224);se(i,[0,0,0],[0,.259,-.086],.024,t),se(i,[0,.255,-.085],[.075,.331,-.096],.021,o),Ee(e,.097,.122,.252,0,.212,0,t),Ee(e,.085,.114,.108,0,.236,.14,o);for(let a=-2;a<=2;a++)Ee(e,.091,.091,.021,0,.252,a*.061,s,7);let r=K(e,0,.352,.197);Ee(r,.106,.095,.101,0,0,0,t),Ee(r,.065,.049,.043,0,-.026,.073,o),Ee(r,.015,.011,.013,0,-.004,.115,s);for(let a of[-1,1]){F(r,.003,.046,.106,.065*a,.082,-.017,t,4).rotation.z=-a*.245,Ee(r,.012,.015,.01,.042*a,.018,.092,"#142211");for(let f of[-1,1])F(e,.038,.028,.162,.051*a,.107,.142*f,t,7),Ee(e,.031,.028,.049,.051*a,.029,.149*f,o,7)}return G0(e,0,.015,0,.59,.928,.77),Ue(e,!0),n.world.hotSpot(-5.64,-16.28,"cat","Tar\xE7\u0131n\u2019\u0131 sev",1.83),(a,f)=>{let p=j0(f.x+5.64,f.z+16.28);e.visible=p<24;let c=a<n.greet;r.rotation.y=p<3?Math.atan2(f.x+5.64,f.z+16.28):Y(a*.82)*.5,r.rotation.x=c?-.35+.24*Y(7*a):p<3?-.29:.04,i.rotation.z=(c?.79:.44)*Y(a*(c?6:1.94))}}function FE(n,e){let t=K(n.root),o=["#857977","#565c60","#ede6d8","#6a7686"][e%4];t.userData.moving=!0,Ee(t,.081,.081,.148,0,.111,0,o,7),Ee(t,.051,.066,.063,0,.192,.102,"#474e51",7),Ee(t,.021,.013,.034,0,.196,.161,"#e6a157",6),b(t,.09,.021,.142,0,.111,-.139,o).rotation.x=-.24;let s=[-1,1].map(p=>{let c=K(t,p*.044,.133,-.043);return Ee(c,.133,.018,.079,.115*p,0,0,o,6),Ee(c,.103,.016,.051,.268*p,0,-.043,"#404b50",6),c});Ue(t,!0);let i=e*2.398,r=4.45*_e(i),a=-20.6+4.45*Y(i),f=0;return(p,c,D)=>{let d=r+.446*Y(p*.51+i),u=a+.502*_e(p*.74+e*13);j0(D.x-d,D.z-u)<1.8?f=1:f=Z0(0,f-c*.38);let U=Q0(1,f*3);t.position.x+=(d+_e(i)*4*U-t.position.x)*Q0(1,c*3.2),t.position.z+=(u+Y(i)*4*U-t.position.z)*Q0(1,c*3.2),t.position.y+=(U*2.226-t.position.y)*Q0(1,c*4.2),t.rotation.y=f>0?Math.atan2(r-t.position.x,a-t.position.z)+(f>.713?E:0):i+.52*Y(p*.7),t.rotation.x=f>0?-.097:.46*Z0(0,Y(p*3+e));for(let _=0;_<2;_++)s[_].rotation.z=(_?1:-1)*(f>0?.92*Y(p*22+e):0);for(let _ of s)_.scale.x=f>0?1:.117;t.visible=j0(D.x-d,D.z-u)<25,p===0&&t.position.set(d,0,u)}}var VE=[[[-4,-24],[-8,-24],[-10,-20],[-10,-15],[-13.49,-15.9,4],[-9.6,-15],[-8.9,-24],[-4,-25.89]],[[4,-18],[9,-16],[14.45,-15.85,4],[16,-14],[17,-20],[13,-22],[6,-23],[4,-22]],[[-14,-31],[-14,-29],[-10,-29],[-8,-26],[-8,-15],[-10,-10],[-11.4,1.54],[-9.36,1.42],[-9.73,-11],[-6,-15],[-6,-28]],[[10,-9.94],[10.05,2.71],[8.82,3.4],[9.34,-2],[9.68,-12],[7,-16],[6,-24],[5,-15],[8,-12]],[[-19,-22.31],[-13,-22.31],[-5,-22.5],[-4,-23.9],[4,-24],[6,-22.41],[20,-22.37],[26,-22.37,1.25],[21,-22.34],[4,-23.43],[-4,-23.62],[-7,-22.48]],[[-4,-15.62],[-2,-16.74,2],[3,-16.4],[4.77,-21],[3,-25],[-3,-25],[-4,-22]],[[15.91,-23],[18,-21.91],[23,-21.79],[29.43,-22.69],[29,-26.8],[28,-23],[20,-22.59],[17,-23.01]],[[-22,-21.84],[-6,-22],[-4,-18],[-8,-14],[-17,-15],[-19,-21.88]],[[.46,-43.2],[.45,-28.4],[-4.93,-29],[-4.93,-33.98,5],[-4.93,-29],[-.46,-29.61],[-.46,-44.87,2]],[[-12.8,-4.87],[-15.6,-4.87,4],[-11,-4.9],[-10,-10.25],[-6,-15],[-9,-10],[-10,-4.87]],[[13,-4.88],[15.73,-4.88,5],[10.71,-4.88],[10,-10.23],[6,-14.6],[6,-26],[4.92,-30],[4.92,-33.93,3],[4.92,-29],[7,-24],[6,-15],[10,-10],[11,-4.88]],[[6,-56.04],[10.2,-56.34],[12.8,-56.8],[16.72,-56.7],[22.2,-55.62,2],[17,-55.12],[10.03,-55.329],[2,-55.963],[.54,-56.21,1]],[[-15,-94.31],[-31,-94.35,2],[-50,-94.31],[-52,-90.29,1],[-13,-90.49],[-10,-94.16]],[[17,-94.19],[26.39,-94.29],[26.39,-99.21,4],[26.39,-94.21],[46,-94.19],[46,-90.1],[17,-90.2]],[[-.74,-119.29],[-.74,-130.41,4],[.68,-130.53],[.68,-118.78],[22,-118.78],[22,-123.54,3],[22,-119.34],[-22,-119.28],[-22,-123.58,3],[-22,-119.25]],[[23.44,-59.28],[23.44,-69.88],[45.13,-69.79],[45.23,-77.49,3],[45.22,-69.59],[.794,-69.72],[.723,-55.92,2],[.792,-70.24],[23.44,-70.24]]];function dP(n){let e=VE.map((s,i)=>{let[r,a]=s[0],f=n.world.npc(r,a,(i*5+1)%6,0,!1,i===4?"trainer":i===7?"track":null),p=n.world.walkers.at(-1);if(p.warmup=i===4,f.root.scale.multiplyScalar(.9+.145*te(i+61)),!f.actor&&i%3!==0){let c=K(f.head,0,.124,0),D=["#a74430","#ba8539","#fff4d7"][i%3];F(c,.111,.118,.093,0,.01,0,D,12),Ee(c,i%2?.166:.094,.011,.144,0,-.035,i%2?0:.054,D),Ue(c)}return{q:f,o:p,path:s,j:1,rest:i*.28,rate:i===4?3.76:i===7?3.09:.89+.36*te(i)}}),t=zE(n),o=Array.from({length:9},(s,i)=>FE(n,i));return(s,i,r)=>{t(i,r);for(let a of o)a(i,s,r);for(let[a,f]of e.entries()){let{q:p,o:c,path:D}=f,d=r.date/60%24;if(c.closed=(d<6||d>=22)&&a!==2&&a!==5,c.closed)continue;let[u,U,_=0]=D[f.j],l=u-c.x,h=U-c.z,$=j0(l,h);if(c.jump>0&&(c.jump=Z0(0,c.jump-s)),f.rest>0){c.pace=0,f.rest-=s;continue}if($<.097){c.warmup&&_>ga&&(c.jump=ga),f.j=(f.j+1)%D.length,f.rest=_,_&&(c.pace=0);continue}let w=n.world.snow?.depth(c.x,c.z)||0,y=j0(c.x-r.x,c.z-r.z)<.73?0:f.rate*(1-1.68*w),x=Q0($,y*s);c.pace=s>0?x/s:0,c.x+=l/$*x,c.z+=h/$*x,p.root.position.set(c.x,0,c.z),p.root.rotation.y+=So(p.root.rotation.y,Math.atan2(l,h))*Q0(1,s*6)}}}var cs="#284c43",h1="#e3d0a6",vl="#c6934c",aD="#b65e3f",D4=-22.34;function vE(n,e,t,o){let i=O("walnut","#efc592");for(let r of[-1,1])b(e,.099,.475,.482,o+.787*r,.227,-1.428,cs),b(e,.068,.56,.052,o+.787*r,.684,-1.428-.235,cs);for(let r=0;r<5;r++)b(e,2.023,.069,.089,o,.493,-1.428+(r-2)*.105,i);for(let r=0;r<3;r++)b(e,2.023,.095,.057,o,.661+r*.132,-1.428-.241,i);G0(e,o,.014,-1.428,3.21,1.56,.68),n.world.wall(t+o,D4+-1.428,2,.57,!1),n.world.hotSpot(t+o,D4+-1.428,"parkseat","G\xF6lgede dinlen",1.6)}function XE(n,e){let t=e?"#255749":"#95462c";ke(n,12.64,12.78,0,-.013,0,O("plaza",e?"#f5dcb8":"#dfc694",4,4));for(let o of[-1,1])b(n,.085,.009,12.78,o*1.17,-.006,0,t),b(n,12.64,.009,.085,0,-.005,o*1.59,t);for(let[o,s,i]of[[1.045,-.003,t],[.989,0,h1],[.945,.003,t],[.876,.006,h1]])F(n,o,o,.004,0,s,0,i,36);for(let o=0;o<12;o++){let s=o*E/6,i=b(n,.097,.006,o%3?.466:.747,.438*Y(s),.011,.438*_e(s),o%3?aD:t);i.rotation.y=s}F(n,.187,.187,.006,0,.016,0,t,18)}function kE(n,e,t,o,s,i,r,a){let f=i*3.822,p=r*4.077;ke(e,4.954,4.56,f,.027,p,O("lawn","#e7eab9",1.91,1.78));for(let U of[-1,1])b(e,5.12,.158,.15,f,.053,p+U*2.31,a?h1:aD),b(e,.15,.158,4.566,f+U*2.48,.053,p,a?h1:aD),b(e,5.146,.048,.18,f,.143,p+U*2.31,h1),b(e,.182,.048,4.556,f+U*2.48,.143,p,h1);n.world.wall(t+f,D4+p,4.91,4.57,!1);let c=f+.78*i,D=t+f,d=a?r===i?"plane":"cypress":r===i?"olive":"lemon";ut(e,c,p,d==="plane"?1.07:d==="cypress"?1.012:.738+te(D)*.145,d),n.world.wall(t+c,D4+p,.61,.61);let u=a?["#e03a66","#ffab47","#fff5cd","#fb678e"]:["#a98ada","#fff0e6","#9162c9","#83599c"];for(let U=0;U<16;U++){let _=U<8?f-1.738+U*.493:f-i*(1.68+.226*Y(U)),l=U<8?p-r*(1.52+.327*_e(U*.887)):p-1.74+(U-8)*.49,$=.524+.361*te(11*U+D*r);o.bush(_,.046,l,.414,$,ze?44:25,22*U+D,a?void 0:t3);for(let w=0;w<4;w++){let y=2.399*w+U,x=_+.209*Y(y),B=l+.233*_e(y),P=$*.817+.16*te(U+32*w),g=u[(Math.floor(U/3)+(r===i?0:2))%4];s.add(x,P,B,a?.103:.074,g,.56),a||s.add(x,P+.067,B,.043,g,.8)}}if(!a){let U=f-.525*i,_=p+.681*r;F(e,.42,.255,.57,U,.299,_,aD,16),F(e,.471,.46,.082,U,.604,_,"#d78652",16),F(e,.428,.428,.041,U,.654,_,"#382f21",16),o.bush(U,.647,_,.605,.744,71,r*13+D,t3),s.cluster(U,1.248,_,.434,.173,.425,21,"#eee1ff")}}function uP(n,e,t,o){F(n,.012,.017,.319,e,t-.134,o,cs,6),F(n,.054,.174,.138,e,t-.322,o,cs,6),F(n,.124,.113,.243,e,t-.492,o,Se("#ffce80",1.85),6),F(n,.125,.085,.065,e,t-.637,o,cs,6);for(let s=0;s<6;s++){let i=s*E/3;b(n,.012,.249,.012,e+.116*Y(i),t-.501,o+.116*_e(i),cs)}}function UP(n,e,t,o,s,i,r){b(n,i+.12,.527,.141,t,o,s,vl),b(n,i,.453,.154,t,o,s+.023,r),Ae(n,e,i-.08,.371,t,o,s+.105,null,"#ffe9b2")}function KE(n,e,t){let o=i=>3.952-.044*i*i;for(let i of[-1,1]){let r=i*1.943;for(let a of[-1,1]){let f=a*4.916;F(n,.074,.113,2.869,f,1.432,r,cs,12);for(let p of[.32,2.661,2.83])F(n,.141,.14,.079,f,p,r,vl,12);se(n,[f,2.181,r],[f*.795,3.176,r],.042,cs);for(let p=0;p<8;p++){let c=.406+.329*p;e.bush(f+.091*_e(p),c,r+.09*Y(p),.218,.457,10,p*17+a),p%2===0&&t.cluster(f,c+.25,r+.11,.19,.114,.127,5,"#e94a86")}}for(let a=-10;a<10;a++){let f=a*.49,p=f+.49;se(n,[f,o(f),r],[p,o(p),r],.088,cs),se(n,[f,o(f)-.173,r],[p,o(p)-.173,r],.025,vl,6)}}let s=O("walnut","#c58c62");for(let i=-10;i<=10;i++){let r=i*.49,a=o(r);b(n,.109,.138,4.366,r,a+.053,0,s);for(let f=-3;f<=3;f++){let p=f*.614,c=41*i+f;if(e.bush(r,a-.139,p,.478,.534,ze?26:17,c),f===3||f===-3||te(c)>.53){let D=.091+.137*te(c*29);t.cluster(r,a-.08,p,.286,D,.25,7,c%3?"#d23874":"#ff84aa")}}}for(let i of[-1,1])uP(n,i*2.451,o(2.451),1.943);UP(n,"\xC7\u0130\xC7EK  PARKI",0,3.482,2.003,2.461,cs)}function QE(n,e,t){let o=O("walnut","#e2a568"),s=new H.InstancedMesh(new H.IcosahedronGeometry(.045),O("leather","#ffffff",.16,.16),408),i=new H.Matrix4,r=new H.Color("#603363"),a=new H.Color("#923b76");s.count=0,s.receiveShadow=!0;for(let f of[-1,1]){let p=f*3.687;for(let c of[-1,1]){let D=p+c*1.922;for(let d of[-1,1]){let u=d*1.935;b(n,.17,2.84,.17,D,1.42,u,o),b(n,.247,.399,.249,D,.208,u,h1),se(n,[D,2.132,u],[D-.636*c,2.802,u],.059,o),se(n,[D,2.132,u],[D,2.802,u-.636*d],.059,o);for(let U=0;U<8;U++)t.bush(D+.121*Y(U),.33*U+.36,u+.135*_e(U),.218,.494,9,U+f)}b(n,4.41,.164,.181,p,2.842,c*1.935,o)}for(let c=-5;c<=5;c++){let D=p+c*.382;b(n,.122,.144,4.286,D,2.979,0,o);for(let d=-3;d<=3;d++){let u=d*.609,U=c*114+d;if(t.bush(D,2.829,u,.379,.466,ze?24:15,U),(d===3||d===-3)&&c%2===0){let _=2.819-.108*te(U);se(e,[D,3.016,u],[D+.046,_,u+.096],.011,"#5b5a24",4);for(let l=0;l<17;l++){let h=l*2.399,$=.108*(1-l/19);i.makeTranslation(D+.046+$*Y(h),_-.015*l,u+.096+$*_e(h)),s.setMatrixAt(s.count,i),s.setColorAt(s.count++,l%3?r:a)}}}}uP(n,p-1.541*f,2.842,1.935)}e.add(s),UP(n,"ASMA  PARKI",-3.687,2.611,2.021,1.98,"#653d32")}function lP(n){for(let e of[-1,1]){let t=e*28,o=e>0,s=K(n.root,t,0,D4),i=K(s),r=new os,a=new Ho,f=new Ho;i.userData.near=ze?32:23,XE(s,o);for(let p of[-1,1])for(let c of[-1,1])kE(n,s,t,f,r,p,c,o);for(let p of[-1,1])vE(n,s,t,p*3.74);o?KE(s,a,r):QE(s,i,a),a.finish(s),f.finish(i,!1),r.draw(i),Ue(i),Ue(s),n.blocks.push({q:s,x:t,z:D4,range:59})}}function _P(n){let e=r0(1024,1024,(t,o,s)=>{t.translate(o/2,s/2);for(let i=0;i<10;i++){let r=217+28*i,a=Math.round(2*E*r/48);for(let f=0;f<a;f++){let p=(f+i*.5)*2*E/a,c=p+2*E/a;t.beginPath(),t.arc(0,0,r,p,c),t.arc(0,0,r+28,c,p,!0),t.closePath();let D=128+te(a*f+67)*49+(i===1||i===8?-47:0);t.fillStyle="rgb("+D+","+D*.913+","+D*.817+")",t.fill(),t.strokeStyle="#645343",t.lineWidth=1.37,t.stroke(),t.beginPath(),t.arc(0,0,r+1.92,p,c),t.strokeStyle="#ffffff50",t.lineWidth=1.48,t.stroke()}}for(let i=0;i<59e3;i++){let r=219+276*te(i),a=E*2*te(7*i);t.fillStyle=i%2?"#69472e44":"#ffeac654",t.fillRect(r*Y(a),r*_e(a),2,2)}},!1,!0);e.transparent=!1,e.depthWrite=!0,e.alphaTest=.6,e.roughness=.964,e.bumpMap=e.map,e.bumpScale=.023,e.map.anisotropy=6,ke(n,10.32,10.32,0,-.004,-20.6,e)}var fD="#ebd9b4",d4="#334c46",Xl="#b98d52",RE="#354040";function hP(n,e,t){let i=new H.Shape;i.moveTo(-1.41,2.36),i.absarc(0,2.36,1.41,E,0,!0),i.lineTo(1.41,4.48),i.lineTo(-1.41,4.48),i.closePath();let r=new H.ExtrudeGeometry(i,{depth:4.29,bevelEnabled:!1,curveSegments:18});e0(e,r,t,0,0,-2.145);for(let a of[-1,1]){n.world.wall(a*2.027,-35,1.35,5.58),b(e,.735,4.5,4.29,a*1.7775,2.24,0,t);for(let[f,p,c]of[[.14,5.58,.28],[.39,5.18,.3],[.81,4.79,.58],[2.315,4.68,.146]]){let D=p/2-1.357;b(e,D,c,p,a*(1.357+D/2),f,0,fD)}for(let f=-8;f<=8;f++){let p=f*E/17,c=1.56;b(e,.287,f?.323:.445,.257,c*Y(p),2.36+c*_e(p),a*2.196,f?fD:Xl).rotation.z=-p}for(let f of[-1,1]){b(e,.289,1.145,.191,f*1.562,1.668,a*2.187,fD);let p=f*1.937,c=a*2.38;b(e,.238,.063,.498,p,2.86,c,d4),F(e,.098,.157,.435,p,2.62,c+.113*a,Se("#ffe6a0",1.83),6),F(e,.173,.069,.099,p,2.384,c+.113*a,d4,6),L0(e,p,2.531,c+.184*a,1.057,1.285,"#ffb75b",.54)}}ke(e,2.7,15.606,0,-.009,-4.29,O("plaza","#efd0a1",1,5));for(let a of[-1,1])for(let f of[1.25,1.15])b(e,.057,.008,15.6,f*a,-.003,-4.29,d4)}var IE=[[-44.76,-51.87,"olive"],[-32.28,-53.78,"plane"],[-23.39,-55.17,"olive"],[11.64,-55.37,"plane"],[23.43,-56.14,"olive"],[34.49,-54.24,"plane"],[44.84,-51.71,"lemon"],[-47.96,-48.56,"cypress"],[48,-49,"cypress"],[-49.06,-19.14,"olive"],[49.08,-19.14,"olive"],[-49.42,.312,"plane"],[49.82,-2.34,"plane"],[-38.44,1.84,"lemon"],[39.22,1.84,"lemon"],[-3.78,-41.507,"cypress"],[3.78,-41.507,"cypress"],[-3.78,-45.091,"plane"],[3.78,-45.091,"plane"],[-26.74,-12.386,"lemon"],[26.74,-12.386,"olive"],[-32.24,-12.386,"olive"],[32.24,-12.386,"plane"]];function ME(n,e,t,o,s){let i=K(n.root,e,0,t),r=o==="cypress"?.614:.832,a=ut(i,0,0,.86+.047*(s%5),o);a.rotation.y=s*2.39,F(i,r,r+.05,.282,0,.11,0,fD,16),F(i,r-.077,r-.077,.036,0,.26,0,"#63422c",16),F(i,r+.052,r+.026,.068,0,.245,0,s%3===2?"#ba7248":"#f5dfba",16);let f=K(i);f.userData.near=22;for(let p=0;p<6;p++){let c=p*E/3;$t(f,.67*r*Y(c),.28,.67*r*_e(c),.39,.39,ze?35:19,s*38+p,!0)}Ue(i),n.world.wall(e,t,.61,.61),n.world.wall(e,t,r*1.76,r*1.76,!1),n.blocks.push({q:i,x:e,z:t,range:ze?53:43})}function Vf(n,e,t,o,s){let i=K(n.root,e,0,t);i.rotation.y=s,F(i,.066,.094,3.346,0,1.67,0,d4,8),F(i,.116,.157,.416,0,.207,0,RE,8),F(i,.212,.128,.408,0,3.343,0,Se("#fff4ca",1.46),6),F(i,.038,.315,.218,0,3.65,0,d4,6);for(let r of[.42,2.28,3.15])F(i,.128,.132,.04,0,r,0,Xl,8);if(L0(i,0,3.315,0,1.96,2.43,"#ffbf77",.4),o){b(i,1.941,.377,.102,0,2.608,0,Xl);for(let r of[1,-1]){let a=Array.isArray(o)?o[r>0?0:1]:o;Ae(i,a,1.891,.333,0,2.61,.066*r,d4,"#fff7d5",r>0?0:E)}}Ue(i),n.world.wall(e,t,.22,.22),n.blocks.push({q:i,x:e,z:t,range:45})}function $P(n){let e=O("lawn","#e5ecbf",3,3);for(let{x:t,z:o,depth:s,frontage:i,angle:r}of Vs)ke(n.root,i-.23,s-.149,t,-.02,o,e).rotation.set(-E/2,r,0,"YXZ");for(let[t,[o,s,i]]of IE.entries())ME(n,o,s,i,t);for(let t of[-1,1])Vf(n,t*2.06,-43.24,t>0?["\u2191  \xC7AMLI YOL","\u2191  \xC7INAR MEYDANI"]:["\u2193  MEYDAN","\u2193  \xC7AMLI YOL"],0),Vf(n,t*47.92,-23.91,t>0?"YASEM\u0130N SOKAK":"DEFNE SOKAK",-t*E/2),Vf(n,t*36.48,-12.14,"",0),Vf(n,t*14.11,-56.57,"",0),Vf(n,t*37.68,-52.67,"",0)}var v3="#ebd9b4",kl="#407266",si="#233437",Kl="#83512d",yP=[["square","\xC7\u0131nar Meydan\u0131",0,-17.25],["fruit","Meyve pazar\u0131",-14,-16.14],["juice","Limonatac\u0131",14,-16.14],["clock","Saat kulesi",0,-29.7],["park","\xC7i\xE7ek Park\u0131",29,-22.5],...ww,["vineyard","Asma Park\u0131",-28,-22.34],["lane","\xC7aml\u0131 Yol",0,-56.41],["sedir","Sedir Evleri",-31,-94.15],["kiremit","Kiremit Sokak",12,-92],["avlu","Emek Avlusu",26.39,-99.21],["station","Bebek Gar\u0131",0,-125],["bus","\xC7aml\u0131 Yol dura\u011F\u0131",-36,-51.7]];function vf(n,e,t,o,s,i,r=1){let a=j0(e-o,t-s),f=Math.ceil(a/.6),p=K(n,e,i,t);p.rotation.y=Math.atan2(t-s,o-e);let c=["#efb539","#e5634c","#fae5b9","#429b9c","#386e95"],D=[],d=u=>-.074*a*Y(u*E);for(let u=0;u<f;u++){let U=u/f,_=(u+1)/f,l=(u+.5)/f;se(p,[U*a,d(U),0],[_*a,d(_),0],.012,si,5);let h=F(p,.216,0,.414,l*a,d(l)-.182,.034,c[(u+r)%5],3);h.scale.z=.067,h.rotation.x=-.23-.15*Y(u*3),u%2===0&&(Ee(p,.05,.066,.05,_*a,d(_)-.059,0,Se("#ffcb77",4),6),L0(p,_*a,d(_)-.084,.022,.73,.75,"#ffb05b",.41))}F9(p,D),Ue(p)}function jE(n){let e=K(n.root,0,0,-35),t=O("stone","#e6bb88",1,3);hP(n,e,t),b(e,4.29,6.4,4.29,0,7.58,0,t);for(let[i,r,a]of[[4.52,4.81,.39],[5,4.54,.13],[7.62,4.54,.23],[10.37,4.84,.24],[10.83,5.07,.225]])b(e,r,a,r,0,i,0,v3);let o=r0(512,512,i=>{i.translate(256,256),i.fillStyle="#fff1c8",i.beginPath(),i.arc(0,0,253,0,E*2),i.fill(),i.fillStyle="#28211e",i.font="bold 52px Georgia",i.textAlign="center",i.textBaseline="middle";for(let r=0;r<60;r++)i.fillRect(r%5?-2:-5,-237,r%5?4:10,r%5?15:27),r%5===0&&(i.save(),i.translate(0,-167),i.rotate(-E*r/30),i.fillText(r/5||12,0,0),i.restore()),i.rotate(E/30)},!0,!0),s=[];for(let i=0;i<4;i++){let r=K(e);r.rotation.y=i*E/2,b(r,.25,9.4,.25,2.05,5.72,2.05,v3);for(let a of[-1,0,1]){b(r,.67,1.48,.1,a,6.11,2.153,si),F(r,.34,.34,.1,a,6.86,2.153,si,18).rotation.x=E/2;for(let f of[-1,1])F(r,.086,.119,1.69,a+f*.38,6.11,2.211,v3)}F(r,1.282,1.282,.16,0,9.03,2.182,kl,40).rotation.x=E/2,h0(r,2.343,2.343,0,9.03,2.275,o),Ue(r);for(let a of[60,720]){let f=a===60?.89:.59,p=K(r,0,9.03,2.306);b(p,a===60?.052:.085,f,.027,0,f/2,0,si),p.userData.moving=!0,s.push({h:p,period:a})}}return F(e,.132,3.73,4.42,0,13.12,0,kl,4).rotation.y=E/4,F(e,.036,.095,1.522,0,15.31,0,v3),Ee(e,.154,.154,.154,0,16.09,0,"#ebb850"),b(e,1.335,.724,.024,.678,15.645,0,"#d62c36"),Ue(e),i=>{for(let{h:r,period:a}of s)r.rotation.z=-2*E*i/a}}function qE(n){let e=K(n.root,0,0,-20.6),t=O("stone","#e4c9a2",3,1);n.world.wall(0,-20.6,4.43,4.43,!1),n.world.hotSpot(0,-20.6,"spring","\xC7e\u015Fmeden su i\xE7",3.26);let o=O("ceramic","#68ccca",3,3).clone(),s={value:0};o.userData.surface="basin",ze&&(o.roughness=.26,o.metalness=.16,o.normalScale.setScalar(.24),o.onBeforeCompile=U=>{U.uniforms.flowTime=s,U.fragmentShader=`uniform float flowTime;
`+U.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 p=vMapUv*19.;
    vec2 ripple=sin(p+sin(p.yx*1.61+flowTime)-flowTime*2.);
    normal=normalize(normal+vec3(ripple.x,0.,ripple.y)*.061);
   `)});for(let[U,_,l,h]of[[2.55,.074,.146,t],[2.379,.267,.326,t],[2.441,.487,.142,v3],[2.18,.535,.085,o],[.621,.819,.549,t],[.459,1.32,.551,t],[1.021,1.66,.131,v3],[.944,1.721,.046,o],[.249,1.937,.435,t]])F(e,U,U,l,0,_,0,h,48);F(e,1.021,.39,.333,0,1.458,0,t,32),Ee(e,.214,.214,.214,0,2.273,0,kl);let i=new H.MeshBasicMaterial({color:13956846,transparent:!0,opacity:.57,depthWrite:!1}),r=U=>new H.Vector3(.98+.82*U,1.7+.41*U-1.53*U*U,0),a=new H.CatmullRomCurve3(Array.from({length:9},(U,_)=>r(_/8))),f=(U,_)=>{let l=new H.InstancedMesh(U,i,_);return l.boundingSphere=new H.Sphere(new H.Vector3(0,1.18,0),2.8),e.add(l),l},p=f(new H.TubeGeometry(a,10,.022,5,!1),12),c=f(new H.SphereGeometry(.029,5,4).scale(1,2,1),48),D=f(new H.RingGeometry(.137,.154,18).rotateX(-E/2),12),d=new H.Matrix4,u=Array.from({length:12},(U,_)=>{let l=_*E/6;return p.setMatrixAt(_,d.makeRotationY(-l)),[_e(l),Y(l),te(_)]});for(let U of[c,D])U.instanceMatrix.setUsage(H.DynamicDrawUsage);return Ue(e),G0(e,0,.015,0,7.6,7.6,.71),U=>{s.value=U;for(let _=0;_<12;_++){let[l,h,$]=u[_],w=U*1.618+$,y=w%1*1.8+.191;D.setMatrixAt(_,d.makeScale(y,1,y).setPosition(1.777*l,.581,1.777*h));for(let x=0;x<4;x++){let B=(w+x/4)%1,P=.98+.82*B;c.setMatrixAt(4*_+x,d.makeTranslation(l*P+.022*Y(B*14+$+x/4),1.7+.41*B-1.53*B*B,h*P))}}c.instanceMatrix.needsUpdate=D.instanceMatrix.needsUpdate=!0}}function wP(n,e){let t=e*14,o=-18.16,s=K(n.root,t,0,o),i=n.materials;n.world.wall(t,o,4.49,2.21,!1);let r=O("walnut","#dfba8b");for(let c of[-1,1])for(let D of[-1,1])b(s,.087,2.7,.085,c*2.14,1.359,D*.995,r);s4(s,4.732,2.921,-1.18,i.strips[e<0?0:3],2.45),b(s,4.44,.821,.83,0,.445,.62,r);for(let c=-10;c<=10;c++)b(s,.183,.762,.061,c*.207,.452,1.037,r);b(s,4.53,.094,1.07,0,.902,.65,r),Ae(s,e===-1?"DALINDAN   \u2022   MANAV":"TAZE   L\u0130MONATA",3.44,.38,0,2.214,1.11,"#244335",v3);for(let c of[-1,0,1]){let D=c*1.435;b(s,1.37,.19,.806,D,1,.667,Kl);for(let d=0;d<27;d++){let u=d%9,U=(e<0?["#d54c30","#ed9f2e","#8cb33c"]:["#eac12d","#f59819","#d3b227"])[c+1];Ee(s,.078,.09,.077,D+(u-4)*.141,1.108+te(d)*.088,.46+.195*Math.floor(d/9),U,7)}}if(e>0)for(let c of[-1,1])F(s,.156,.169,.414,c*1.946,1.352,.27,"#e0b938",14),F(s,.172,.179,.043,c*1.946,1.564,.27,v3,14);G0(s,0,.012,0,7.5,4,.67),Ue(s);let a=K(s);b(a,4.32,1.625,.049,0,1.687,1.23,"#335858");for(let c=0;c<15;c++)b(a,4.358,.022,.048,0,.95+c*.105,1.254,"#507273");Ae(a,"07.00   \u2014   20.00",2.26,.408,0,1.67,1.292,"#152b30",v3),Ue(a),n.world.npc(t,o-.15,e===-1?0:4,0,!1);let f=n.world.walkers.at(-1);n.world.hotSpot(t,o+1.317,e===-1?"fruit":"juice",e===-1?"Elma al \xB7 \u20BA35":"Limonata al \xB7 \u20BA65",1.96);let p=n.world.hot.at(-1);return p.open=()=>n.open,{o:f,shutter:a}}function NE(n){let e=n.root;_P(e);let t=O("plaza","#ead2b5",12,6);ke(e,41.8,22.13,0,-.015,-21,t);for(let o of[-1,1]){for(let i=0;i<2;i++)b(e,41.27,.012,.114,0,-.003,-21+o*(10.42-i*.259),"#9a7454"),b(e,.115,.012,20.84,o*(20.53-i*.26),-.003,-21,"#9a7454");ke(e,4.93,14,o*10.45,-.014,-4.4,O("plaza","#e3c7a9",2,5));for(let i of[-1,1])b(e,.079,.013,13.98,o*10.45+i*2.39,-.002,-4.4,Kl);for(let i of[-1.2,-6.96]){let r=o*14.59;F(e,.038,.047,1.583,r,4.552,i+.37,si),Ee(e,.088,.126,.088,r,5.318,i+.37,"#cd984a",8),vf(e,7*o,i,r,i+.37,5.145,i<-2?2:4)}F(e,.036,.036,2.37,6.96*o,5.016,-8.62,si),vf(e,6.96*o,-8.62,20*o,-14.4,6.037);for(let i=0;i<3;i++){let r=o*(8.03+i*2.369);F(e,.084,.114,.71,r,.353,.116,si),F(e,.092,.092,.055,r,.559,.116,v3),n.world.wall(r,.116,.18,.18,!1)}let s=K(e,7.442*o,0,1.586);F(s,.051,.067,2.94,0,1.47,0,si);for(let[i,r]of["\u2191  MEYDAN","\u2191  PAZAR",o===1?"\u2191  FORM EV":"\u2191  PULSE"].entries())Ae(s,r,1.57,.359,0,2.697-i*.396,.057,i===1?"#8c4934":"#235854","#ffedc9"),b(s,1.591,.376,.065,0,2.697-i*.396,0,Kl);n.world.wall(7.442*o,1.586,.149,.146),n.world.wall(o*8.81,-5.88,.753,.762,!1),ut(e,o*8.81,-5.88,.644);for(let i of[-12.97,-25.792]){let r=11.8*o;ut(e,r,i,1.16),F(e,1.372,1.427,.385,r,.18,i,v3,24),F(e,1.27,1.27,.033,r,.387,i,YE,24),n.world.wall(r,i,2.53,2.53,!1);for(let a=0;a<8;a++)$t(e,r+.95*_e(a*E/4),.376,i+.95*Y(a*E/4),.31,.55,26,a*4,!0)}}for(let o=0;o<80;o++){let s=o*E/40;b(e,.389,.015,.222,4.975*Y(s),-.002,-20.6+4.975*_e(s),o%2?v3:"#895841").rotation.y=s}for(let o of[-14.4,-26.74]){let s=o<-20?-25.792:-12.97;vf(e,-20,o,-10.24,s,6.037),vf(e,-10.24,s,10.24,s,6.037,4),vf(e,10.24,s,20,o,6.037);for(let i of[-20,-10.24,10.24,20]){let r=n0(i)<11?s:o;F(e,.057,.097,6.25,i,3.088,r,si),n.world.wall(i,r,.18,.18),F(e,.118,.273,.27,i,4.339,r,v3),F(e,.212,.147,.144,i,4.209,r,Se("#ffc470",2.75)),ke(e,9.68,9.68,i,.012,r,n.world.pools),L0(e,i,4.239,r,1.896,1.633,"#ffcd83",.32)}}}var YE="#697332",pD=class{constructor(e){this.root=K(),this.world=e,this.blocks=[],this.materials=Qb();let t=this.root;$P(this),fP(this);for(let o of KU)Rb(this,...o);for(let[o,s]of[-28,-14,0,14,28].entries())o&&Ib(t,s,o%2?-33:0,this,o);this.shops=Y3.map((o,s)=>DP(this,o,s)),NE(this),this.time=jE(this),this.splash=qE(this),this.sellers=[wP(this,-1),wP(this,1)],lP(this),this.residents=dP(this),this.lamp=new H.PointLight(16758893,0,13.5),this.clockLamp=new H.PointLight(16758884,0,11),this.clockLamp.position.set(0,5.3,-29.52),Qe.add(this.lamp,this.clockLamp),Ue(t),this.near=[],t.updateMatrixWorld(!0),t.traverse(o=>{if(o.userData.near){let{x:s,z:i}=o.getWorldPosition(new H.Vector3);this.near.push({q:o,x:s,z:i,range:o.userData.near})}})}area(e,t){return n0(e+36)<2.75&&n0(t+51.7)<1.72?"\xC7aml\u0131 Yol \xB7 27G":t<-116?n0(e)<12?"Bebek Gar\u0131":"\u0130stasyon \xC7ar\u015F\u0131s\u0131":t<-68?n0(e)<2.61?"Sedir Ge\xE7idi":n0(e-26.39)<4.8&&t<-96.1?"Emek Avlusu":n0(e-45.23)<4.8&&t>-87.9?"Dutlu Avlu":e<0?"Sedir Evleri":"Kiremit Sokak":t<-54.9||t<-53.7&&n0(e)>2?"\xC7aml\u0131 Yol":n0(e)<3&&t<-31.9&&t>-47.1?"Saat Ge\xE7idi":n0(e)>47.7?e>0?"Yasemin Sokak":"Defne Sokak":n0(e)>38||t<-44?"\xC7evre yolu":n0(e)>21&&t<-29.8?e>0?"Zeytin Yoku\u015Fu":"\u0130ncir Soka\u011F\u0131":t<-29&&n0(e)<6?"Saat kulesi":e>21&&t<-14?"\xC7i\xE7ek Park\u0131":e<-21?"Asma Park\u0131":t<-10?n0(e)>10&&t>-22?"Semt pazar\u0131":"\xC7\u0131nar Meydan\u0131":e>0?"Limonlu Sokak":"F\u0131r\u0131n Sokak"}update(e,t,o,s){for(let{q:a,x:f,z:p,range:c}of this.blocks)a.visible=j0(f-o.x,p-o.z)<c;for(let{q:a,x:f,z:p,range:c}of this.near)a.visible=(f-o.x)**2+(p-o.z)**2<c*c;for(let a of this.shops)a(o.date);this.time(o.date);let r=(this.world.onSwing&&this.world.pose==="sit"?.139:.009)*Y(t*Math.sqrt(9.81/1.776));this.swing.rotation.x+=(r-this.swing.rotation.x)*(1-Math.exp(-e*7)),this.open=o.date%1440>=420&&o.date%1440<1200;for(let{o:a,shutter:f}of this.sellers)a.closed=f.visible=!this.open;if(this.residents(e,t,o),this.clockLamp.intensity=(1-s)*39,o.z<-69){let a=this.upperLamps[0];for(let c of this.upperLamps)n0(c-o.x)<n0(a-o.x)&&(a=c);let f=o.z+92,p=n0(f);this.lamp.position.set(a,3.32,-92+Math.sign(f)*3.842),this.lamp.intensity=49*(1-s)*Z0(0,1-n0(a-o.x)/9)*Q0(1,p)*Q0(1,Z0(0,(15-p)*.2))}else o.z<5?(n0(o.x)<34&&o.z>-55&&this.splash(t),this.lamp.position.set(14*Math.tanh(o.x*.162),3.87,-18),this.lamp.intensity=34*(1-s)):this.lamp.intensity=0;this.railService(o,s)}};var Mi=[["home","Bah\xE7eli ev",-28,0],["gym","Spor salonu",-14,-33],["cafe","K\u0131y\u0131 Kafe",0,0],["store","Mobilya",14,-33],["stadium","Stadyum",28,0]],u4=(n,e)=>Mi.find(t=>n0(t[2]-n)<7&&e<t[3]&&e>t[3]-7.6),Xf=[[-4,20,.4],[4.15,23,E],[25,2,.37],[29.9,-3.8,0],[3,-2.55,-1.6],[-16.2,-36.5,0]],l4=[{name:"Sahil bank\u0131",x:4,z:21,spots:["bench"]},{name:"K\u0131y\u0131 Kafe \xB7 Kasa",x:.38,z:-4.04,spots:["cafe"]},null,{name:"Pulse \xB7 Kardiyo",x:-10.42,z:-34.52,spots:["lift","bike"]}];function JE(n){if(n.townVersion)return;let e=(t,o)=>Math.abs(Math.abs(t)-14)<7&&o<0&&o>-8?o-33:o;n.place!=="home"&&(n.z=e(n.x,n.z));for(let t of Object.values(n.positions||{}))t&&(t[1]=e(t[0],t[1]));for(let t of n.outing?.trail||[])t.z=e(t.x,t.z);n.townVersion=1}var $1="#19232a";var bP="#f4e5d1",ZE=()=>vo({color:"#40788a",transparent:!0,opacity:.25,metalness:.67,roughness:.088,envMapIntensity:2.5,depthWrite:!1}),U4=class{constructor(e,t=!1){JE(e),e.clubCard===void 0&&(e.clubCard=v2(e)),this.c=e,this.editing=t,this.home=e.place==="home",this.static=K(),e.positions??(e.positions={}),this.walls=[],this.hot=[],this.walkers=[],this.items=[],this.yaw=e.yaw||0,this.pitch=this.home?.142:.079,this.door=[],this.sun=cc(this.home),this.weather=new Ia(e,this.home),this.sky=new H.Color(11785440),Qe.background=this.sky,Qe.fog=new H.FogExp2(13162461,this.home?.004:.0088),this.home?this.apartment():this.block(),Ue(this.static),this.player=Is(Qe,{street:!0,skin:e.skin,hair:e.hair,shirt:"#16263d",trim:"#bcfb3d",name:e.name.split(" ").at(-1).toLocaleUpperCase("tr-TR"),num:e.num}),this.player.root.rotation.y=E-this.yaw,this.access&&(this.card=Zy(this.player.hand,e)),this.grasp=new sD(this.player),this.coffee=new Qc(this),this.jump=0,this.bar=K(this.player.body,0,.35,-.038),F(this.bar,.022,.022,1.27,0,0,0,"#bfc4c7").rotation.z=E/2;for(let o of[-1,1])for(let s=0;s<2;s++)F(this.bar,.16,.16,.042,o*(.51+s*.055),0,0,$1,20).rotation.z=E/2;Ue(this.bar),this.bar.visible=!1,this.clock=0,this.ready=!1,this.swimming=new _c(this),this.home||(this.trial=new ec),this.home||(this.bicycle=new wc(this)),this.home||(this.cycleTrial=new hc),(this.home||this.swimming.active)&&(e.riding=!1,e.driving=!1),e.outing&&!this.home&&this.follow(e.outing.i),this.home||(this.auto=new Zc(this),Qe.onBeforeRender=Hy(this,Mi,ze)),this.update(.001,{},0)}wall(e,t,o,s,i=!0){this.walls.push([e,t,o/2,s/2,i])}hotSpot(e,t,o,s,i=1.6){this.hot.push({x:e,z:t,id:o,name:s,r:i})}npc(e,t,o,s=0,i=!0,r=null){let a=this.walkers.length,f=Is(Qe,{serial:a,look:r||Y6(o,i,a),shirt:["#1f5062","#974937","#161a23","#242934","#cbbe9a","#573641"][o%6],hair:[0,3,2,1,0,2][o%6],skin:[1,0,3,1,0,1][o%6],street:!0,longHair:o===1||o===4,trim:o===4?"#946e53":"#c2c5cf"});f.root.position.set(e,0,t),f.root.rotation.y=s;let p={q:f,x:e,z:t,i:o,friend:i};return i&&(this.hotSpot(e,t,"friend:"+o,ao[o][0]+" ile konu\u015F",1.85),this.wall(e,t,.38,.38,!1),p.spot=this.hot.at(-1),p.wall=this.walls.at(-1)),this.walkers.push(p),f}follow(e){var o;let t=this.walkers.find(s=>s.friend&&s.i===e);t&&(this.companion=t,this.walls=this.walls.filter(s=>s!==t.wall),this.auto?.paths(),t.spot.r=-1,this.trail=(o=this.c.outing).trail??(o.trail=[{x:this.c.x,z:this.c.z}]))}goodbye(){let e=this.companion;e&&(e.spot.r=1.85,e.spot.x=e.wall[0]=e.x,e.spot.z=e.wall[1]=e.z,this.companion=null),this.c.outing=null}walkTogether(e){let t=this.c,o=this.companion,s=this.trail,i=s.at(-1);(!i||j0(t.x-i.x,t.z-i.z)>.32)&&s.push({x:t.x,z:t.z});let r=e*(s.length>9?6.1:3.45),a=0;for(;s.length&&r>0;){let p=s[0],c=p.x-o.x,D=p.z-o.z,d=j0(c,D);if(s.length<6&&j0(o.x-t.x,o.z-t.z)<1.21)break;if(d<.01){s.shift();continue}let u=Q0(d,r);o.x+=c*u/d,o.z+=D*u/d,r-=u,a+=u/e,u>=d&&s.shift()}let f=s[0]||t;return o.q.root.rotation.y+=So(o.q.root.rotation.y,Math.atan2(f.x-o.x,f.z-o.z))*Q0(1,e*10),o.q.root.position.set(o.x,0,o.z),t.positions[o.i]=[o.x,o.z,o.q.root.rotation.y],a}destination(e){let t=l4[this.c.outing?.k];return!!(t&&this.companion&&t.spots.includes(e?.id))}apartment(){let e=this.c,t=this.static;if(this.title="Evim",e.starter)fy(this);else{let s=e.floor===2?O("ceramic","#eef7ff",2.1,1.5):O("floor",e.floor===1?"#a78470":"#ffeedc",4.2,3);ke(t,14,10,0,0,0,s);let i=gn[e.wall],r=O("limewash",i,5,1.8),a=O("limewash",i,1.72,1.8);for(let f of[-1,1])b(t,.14,3.6,10,f*7,1.8,0,r),b(t,3.42,3.6,.14,f*5.29,1.8,-5.035,a);if(!this.editing){for(let f of[-1,1])b(t,6.18,3.6,.13,f*3.91,1.8,5,O("limewash",i,3.09,1.8));b(t,1.64,1.04,.13,0,3.08,5,O("limewash",i,.82,.52)),b(t,14,.15,10,0,3.6,0,O("clapboard",bP,7,5))}nP(t,e,this.editing),this.hotSpot(0,4.5,"exit","Soka\u011Fa \xE7\u0131k",2)}for(let[s,i]of e.home.entries()){let[r,a,f,p]=i,[,c,D,,d]=eo[r],u=Ec(Qe,i,e,this.editing);this.items.push(u),r!=="carpet"&&this.wall(...Ha(i),["kitchen","fridge","case","book"].includes(r)),d&&this.hotSpot(a,f,"item:"+s,eo[r][0],Math.max(c,D)/2+1.36)}e.guest>=0&&this.npc(1.52,2.7,e.guest,-1.86),this.indoor=new H.PointLight(16766114,e.lamps?9:0,9),this.indoor.position.set(...e.starter?[-.74,2.54,-.78]:[-4.95,2.35,-2.65]),Qe.add(this.indoor);let o=e.home.find(s=>s[0]==="light");if(o&&e.lamps){let s=new H.PointLight(16759161,5.5,5);s.position.set(o[1],1.45,o[2]),Qe.add(s),this.bulb=s}}previewMove(e){let[,t,o,s]=this.c.home[e],i=this.items[e];i.position.set(t,0,o),i.rotation.y=s*E*.5,i.updateMatrixWorld(!0),this.bulb&&e===this.c.home.findIndex(r=>r[0]==="light")&&this.bulb.position.set(t,1.45,o)}block(){let e=this.static;ke(e,128,48,0,-.028,-96.3,O("stone","#ede4d6",29,11)),ke(e,160,87.8,0,-.028,-28.4,O("stone","#ede4d6",36,20)),ke(e,107.5,10.2,26.25,-.028,20.6,O("stone","#ede4d6",24,2.36)),ke(e,22.5,10.2,-68.75,-.028,20.6,O("stone","#ede4d6",5,2.36)),Ty(this),this.snow=new Cc,this.streets=new Xc(this),this.shopInteriors=[],Vb(this),wb(this),this.harbour=new Wc,j9(this),this.court=new Vc(this),this.pools=r0(128,128,t=>{let o=t.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"#ffe5b6af"),o.addColorStop(.44,"#ffb96543"),o.addColorStop(1,"#fb914100"),t.fillStyle=o,t.fillRect(0,0,128,128)},!0,!0),this.pools.blending=H.AdditiveBlending,this.streetLight=new H.PointLight(16760436,0,10.8),this.doorLight=new H.PointLight(16757854,0,6.8),this.doorLight.position.set(0,2.5,1.51),Qe.add(this.streetLight,this.doorLight);for(let t=-7;t<=7;t++){let o=t*9+4;if(!It(o,18)){if(t%2===0&&n0(o)<36)for(let s of[5.55,16])F(e,.049,.09,4.83,o,2.4,s,$1),F(e,.43,.37,.12,o,4.797,s,$1),F(e,.35,.31,.046,o,4.71,s,Se("#fff0ce")),L0(e,o,4.68,s,2.27,1.32,"#ffbc6f",.3),ke(e,9.84,9.84,o,.009,s,this.pools),this.wall(o,s,.18,.18);if(n0(o)>2){ut(e,o,18.02,.85+te(t)*.39),this.wall(o,18,.56,.56),ke(e,5.5,3.55,o,.001,18,O("lawn","#d5e6ab",2,1));for(let s of[-1,1])b(e,5.6,.13,.14,o,.045,18+1.82*s,bP);for(let s=0;s<6;s++)$t(e,o-2+s*.8,.022,18.94,.47,.89,ze?97:48,t*123+s*17,!0);for(let s of[-1,1])b(e,.09,.77,.46,o+s*.76,.38,21,$1);for(let s=0;s<5;s++)b(e,2,.072,.1,o,.52,20.84+s*.116,O("walnut"));for(let s=0;s<4;s++)b(e,2,.094,.068,o,.67+s*.118,20.78,O("walnut"));this.wall(o,21,2,.54,!1),this.hotSpot(o,21,"bench","Bankta dinlen")}}}for(let t=-2;t<=2;t++){let o=this.walls.length,s=this.hot.length,i=Mi[t+2][3],r=K(e,0,0,i);this.shop(t,r),Ue(r);for(let a of this.walls.slice(o))a[1]+=i;for(let a of this.hot.slice(s))a.z+=i;t!==-2&&this.wall(t*14,i-8.22,14,1.65)}for(let{decor:t}of this.shopInteriors)Dc(t);this.town=new pD(this),jb(this),Yb(this),Xf.forEach((t,o)=>{let[s,i,r]=this.c.positions[o]||t;this.npc(s,i,o,r),this.c.positions[o]&&this.walls.pop()}),this.npc(.96,-5.82,3,-.22,!1,"tee");for(let t=0;t<8;t++)this.npc(t*8-28,t%2?15.12:3.39,t%6,0,!1),this.walkers.at(-1).dir=t%3?1:-1;Fb(this)}shop(e,t){let o=e*14,s=Mi[e+2]?.[0],i=["#243d41","#232728","#173c37","#644933","#122642"][e+2]||"#434442",r=["RIVA    \u2022    27","P U L S E    /    G Y M","K I Y I    K A H V E","F O R M    E V","B O \u011E A Z    A R E N A"][e+2]||"B O \u011E A Z    P A S A J I";if(s==="home"){this.c.starter||this.hotSpot(o,.4,"enter","Evine gir",1.91);return}let a=O("brick","#ffdfb9"),f=O("masonry","#ebceaa"),p=s==="gym"||s==="cafe"?a:O("painted",s==="store"?"#ffdcae":"#cfdbde"),c=O("clapboard",i),D=O("lining",i),d=O("bronze","#e4af62");Ge(t,14,.22,.55,o,4,.015,c),Ge(t,14,4,.19,o,2,-7.5,p),Ge(t,14,.14,7.5,o,3.94,-3.75,O("limewash","#f2dfbe"));for(let U of[3.021,3.903])b(t,13.983,.045,.074,o,U,.256,d);b(t,14.02,.092,.657,o,4.086,.04,O("walnut","#f4dab4")),Wy(t,o,s),ke(t,14,7.39,o,.008,-3.7,s==="gym"?O("gymFloor","#454951",11,6):s==="stadium"?O("ceramic","#718da1",3,2):O("floor","#ebd2b4",4,2)),Ge(t,13.96,.91,.48,o,3.45,.02,D),Ae(t,r,9.05,.77,o,3.46,.27,null,s==="gym"?"#c5ff4f":"#fff6da");for(let U of[-1,1]){Ge(t,.23,4,7.55,o+U*6.9,2,-3.7,p),Ge(t,.41,3.97,.52,o+U*6.736,1.985,.08,p),Ge(t,.49,.61,.611,o+U*6.736,.303,.073,f);for(let _ of[.617,2.864])b(t,.506,.076,.63,o+U*6.736,_,.08,d);Ge(t,.373,.86,7.32,o+U*6.9,.426,-3.721,f),Ge(t,5.67,.105,.34,o+U*3.853,.401,.071,c);for(let _ of[2.06,3.99,5.8])Ge(t,1.95,.057,.121,o+U*_,2.38,.031,c);Ge(t,5.9,.37,.224,o+U*4,.18,0,s==="store"?a:f),b(t,5.9,2.77,.086,o+U*4,1.66,0,ZE()).castShadow=!1;for(let _ of[1.11,3.01,4.95,6.86])Ge(t,.146,3.11,.24,o+U*_,1.55,0,c,!0);this.wall(o+U*4,0,5.92,.22),this.wall(o+U*6.9,-3.62,.25,7.62);for(let _=0;_<2;_++){let l=o+U*(1.65+_*3.15);F(t,.018,.018,.82,l,3.54,-3,$1),F(t,.084,.32,.27,l,3.05,-3,$1),F(t,.274,.292,.04,l,2.923,-3,Se("#fff0bd")),L0(t,l,2.87,-3,1.48,1.1,"#ffbb69")}s&&s!=="cafe"&&ns(t,o+U*1.7,.69,1.04)}if(this.wall(o,-7.5,14,.3),s==="cafe"){this.shopLights=[];for(let U of[-1,1]){let _=new H.PointLight(16760184,9.5,6.8);_.position.set(U*1.65,2.77,-3.2),Qe.add(_),this.shopLights.push(_)}this.shopLight=new H.PointLight(16765341,8,7.5),Qe.add(this.shopLight)}let u=K(t);if(this.shopInteriors.push({decor:u,x:o,z:Mi[e+2][3]}),Ay(this,u,o,s),s==="cafe"){oP(u),this.wall(0,-4.93,7.16,.94,!1),this.hotSpot(.38,-4.04,"cafe","Sipari\u015F ver",1.66),this.wall(2.74,1.8,.71,.51,!1);for(let U of[-1,1])for(let _ of[2.1,-2.19,-5.31])this.wall(U*5,_,2.06,1.03,!1)}else if(s==="gym"){this.hotSpot(o+5.23,-5.99,"locker","Bankta dinlen",1.04);for(let U=0;U<3;U++)this.hotSpot(o-5.74+1.71*U,-6,"stretch","Esneme yap \xB7 10 dk",.99);for(let U of[-1,1])for(let _=0;_<2;_++){let l=[U>0?"bike":"weights",o+U*(3.58+(_&&U>0?.84:0)),-1.52-_*2.06,0,3];Ec(u,l,this.c),this.wall(...Ha(l),!1),this.hotSpot(l[1],l[2],U>0?"bike":"lift",U>0?"Kardiyo yap":"A\u011F\u0131rl\u0131k \xE7al\u0131\u015F",1.97)}}else if(s==="store"){for(let U of[["sofa",o-3,-2.62,1,2],["bed",o+3.98,-5.79,0,3],["book",o,-7,0,2],["tv",o-4,-6,0,1],["light",o+5.8,-1,0,2]])Ec(u,U,this.c),this.wall(...Ha(U),!1);this.hotSpot(o,-2.9,"store","Mobilyalar\u0131 incele",3.28)}else{Ae(t,"S T R I K E R    27",8,1.1,o,2.32,-7.37,null,"#baff51");for(let U of[-4,-2,0,2,4])b(t,.56,1,.74,o+U,.5,-5.48,$1),b(t,.59,.06,.79,o+U,1.03,-5.48,Se("#c0fa3d"));this.wall(o,-5.48,9,.87,!1),this.hotSpot(o,-4.27,"stadium","Oyuncu giri\u015Fini kullan",2.18)}}location(){let e=this.c;if(this.home)return"Evim";if(Sf(e.x,e.z))return"K\u0131y\u0131 27 \xB7 Market";if(e.x>62)return e.z>13.4?"Do\u011Fu Kordonu":e.z<-20?"Yama\xE7 Caddesi":e.z<5&&e.x>117&&e.x<146?"\u0130\u011Fde Park\u0131":e.z<5&&e.x>=72&&e.x<114?e.x<94?"K\u0131y\u0131 27 \xB7 Benzinlik":"Sahil Oto \xB7 Servis":"Do\u011Fu Sahil Yolu";if(e.swim)return e.swim==="sea"?"Bo\u011Faz \xB7 Y\xFCzme":"Sedir \xB7 Havuz";if(It(e.x,e.z))return Ms(e.x,e.z)>.05?"Bebek Plaj\u0131 \xB7 S\u0131\u011F su":"Bebek Plaj\u0131";if(this.access?.near(e))return"Bebek SK \xB7 Kartl\u0131 giri\u015F";if(e.x<-62)return this.court.location(e.x,e.z);if(n0(e.x+28)<6.76&&e.z>=0&&e.z<2.91)return"Riva 27 \xB7 Bah\xE7e";let t=I2(e.x,e.z);if(t)return t.id==="books"&&e.x>17.78&&e.z>-2.72?"Limon \xB7 Okuma k\xF6\u015Fesi":t.id==="bakery"&&e.x<-17.78&&e.z>-2.72?"K\xF6\u015Fe \xB7 Ta\u015F f\u0131r\u0131n":t.name;let o=u4(e.x,e.z);if(o){let s=e.x-o[2],i=e.z-o[3];if(o[0]==="gym"&&i<-4.86){if(s>1.58)return"Pulse \xB7 Soyunma odas\u0131";if(s<-1.12)return"Pulse \xB7 Esneme alan\u0131"}return o[0]==="store"&&s>1.4&&i<-2.37?"Form \xB7 Yatak odas\u0131":o[0]==="cafe"&&n0(s)>3.71&&i<-4.07?"K\u0131y\u0131 \xB7 Loca":o[1]}return e.z<0||n0(e.x)>38&&e.z<10?this.town.area(e.x,e.z):e.z>=14?"Sahil yolu":"Bebek Caddesi"}spot(){if(this.pose==="sit"||this.auto?.busy)return null;if(this.c.driving||this.auto?.manual)return this.auto.spot();if(It(this.c.x,this.c.z)&&Ms(this.c.x,this.c.z)>.035&&!this.swimming.active&&!this.c.riding){if(this.companion)return{id:"wading",name:"Y\xFCzmek i\xE7in y\xFCr\xFCy\xFC\u015F\xFC tamamla"};if(this.c.hand!=null)return{id:"wading",name:"Y\xFCzmek i\xE7in \xF6nce elini bo\u015Falt"}}if(this.trial?.active||this.swimming.active)return this.trial?.spot(this.c)||this.swimming.spot();if(this.c.riding)return{id:"dismount",name:"Bisikletten in"};let e;if(!this.home&&this.c.x>74)for(let r of this.staff){let a=r.x-this.c.x,f=r.z-this.c.z;if(!(a*a+f*f>=r.r*r.r||r.id==="cashier"&&!Sf(this.c.x,this.c.z))){if(a*Y(this.yaw)-f*_e(this.yaw)>.48*j0(a,f))return r;e=r}}let t=this.auto?.spot()||e||this.coffee.spot();if(t)return t;let o=this.c;if(this.access?.near(o)&&!this.access.grant)return{id:"reader",name:"Bebek SK \xB7 Kart\u0131n\u0131 okut"};let s=null,i=1e3;for(let r of this.hot){if(!this.home&&u4(o.x,o.z)!==u4(r.x,r.z)||r.merchant&&I2(o.x,o.z)!==r.merchant)continue;let a=j0(r.x-o.x,r.z-o.z);if(a>r.r||r.open&&!r.open())continue;let f=a+.51*(_e(this.yaw)*(r.z-o.z)-Y(this.yaw)*(r.x-o.x))/(a+.01);if(this.destination(r))return r;f<i&&(i=f,s=r)}return s||this.trial?.spot(o)}can(e,t){return this.swimming?.active?this.swimming.contains(e,t):!this.home&&It(e,t)?t>25.53&&(e<-56.85||e>-28.15)||(this.c.hand!=null||this.c.riding||this.companion)&&Ms(e,t)>.17?!1:!this.paths.hits(e,t):(this.home?n0(e)>6.68||n0(t)>4.64:e<-At.west||e>At.east||t<-At.north||t>At.south||e<-62&&(t>1||t<-117.5))||this.access&&!this.access.can(this.c,e,t)||this.c.riding&&(u4(e,t)||I2(e,t)||Sf(e,t)||this.court?.inside(e,t)||this.paths.hits(e,t,.34))?!1:this.paths?!this.paths.hits(e,t):!this.walls.some(([o,s,i,r])=>n0(o-e)<i+.209&&n0(s-t)<r+.209)}leap(){!this.jump&&!this.pose&&!this.editing&&!this.c.riding&&!this.c.driving&&!this.swimming.active&&(this.jump=ga)}update(e,t,o){let s=this.c,i=this.player,r=i.root;this.clock=o,this.access&&(this.access.update(s,this.companion,e),s.x<-32&&this.access.render());let a=this.swimming.active,f=s.riding,p=this.court?.inside(s.x,s.z),c=p||u4(s.x,s.z)||I2(s.x,s.z)||Sf(s.x,s.z)||zb(s.x,s.z),D=this.weather.update(s,e,this.sun,!!c);this.snow?.start(s,this.weather.climate,D,e);let d=a||p||this.home?0:this.snow.depth(s.x,s.z),u=!a&&this.sand&&d<=.008&&Qa(s.x,s.z),U=u?this.sand:d>.008?this.snow:null,_=f?U?.grip(s.x+.74*Y(r.rotation.y),s.z+.74*_e(r.rotation.y)):U?.grip(s.x,s.z),l=_?.loose||0,h=D.daylight*(1-.58*D.cloud),$=1-h;if(this.auto?.update(e,t,$,D.rain),(s.driving||this.auto?.manual||this.auto?.busy)&&(t={}),this.editing){u0.position.set(0,16.8,3.6),u0.lookAt(0,0,0);let J=u0.aspect>1,we=J?Q0(318,innerWidth*.29):0,M=(innerWidth-we)/innerHeight;u0.fov=2*Math.atan((s.starter?Z0(4.95,4.55/M):Z0(6.75,8.6/M))/17)*180/E,u0.setViewOffset(innerWidth,innerHeight,we/2,J?0:innerHeight*.17,innerWidth,innerHeight),u0.updateProjectionMatrix()}let w=+!!t.ArrowRight-+!!t.ArrowLeft;this.yaw+=w*e*2.3;let y=+!!t.KeyD-+!!t.KeyA,x=+!!(t.KeyW||t.ArrowUp)-+!!(t.KeyS||t.ArrowDown),B=j0(y,x),P=(t.ShiftLeft||t.ShiftRight)&&s.energy>8,g=s.x,m=s.z,C=Ms(s.x,s.z),T=a?P?2.16:1.17:f?P?9.4:5.85:(P?5.16:1.68)/(1+C*1.87),A=_?f?_.bike:P?_.run:_.walk:1,W=f&&t.Space,X=B&&!W&&this.pose!=="sit"?T*A:0;this.pace=f?uy(this.pace||0,X,_,e,W):X||a?pc(this.pace||0,X,a?3.4:14-6*l,e):0;let G=this.pace;if((B||(a||f)&&G>.015)&&!this.editing&&this.pose!=="sit"){let J=B?this.yaw+Math.atan2(y,x):E-r.rotation.y,we=f?6-2.1*(_?.slick||0):a?8:13;r.rotation.y+=So(r.rotation.y,E-J)*Q0(1,e*we);let M=f||a?E-r.rotation.y:J;if(f&&_){let De=this.travelAngle??M,ae=So(De,M);M=De+ae*(1-Math.exp(-e*9*_.brake)),this.travelAngle=M}else this.travelAngle=null;let I=s.x+Y(M)*G*e,k=s.z-_e(M)*G*e;this.can(I,s.z)&&(s.x=I),this.can(s.x,k)&&(s.z=k)}let L=e>0?j0(s.x-g,s.z-m)/e:0;this.rideSpeed=f?L:0,f&&L<.015&&(this.pace=0),f||(this.travelAngle=null);let j=a?.23*L:L<.05?0:f?(L>3?.09:0)+.17*l:(L>3||P&&_?.26:0)+(P?.21:.086)*l;if(s.energy=Z0(0,s.energy-e*j),!s.driving&&!this.can(s.x,s.z)&&!this.editing&&this.pose!=="sit")for(let J=.25;J<14;J+=.25){let we=!1;for(let M=0;M<16;M++){let I=s.x+_e(M*E/8)*J,k=s.z+Y(M*E/8)*J;if(this.can(I,k)){s.x=I,s.z=k,we=!0;break}}if(we)break}this.swimming.shoreline(),a=this.swimming.active;let R=(!a&&It(s.x,s.z)?this.sand.height(s.x,s.z):0)+d*(f?.34:.23);s.yaw=this.yaw,this.jump=Math.max(0,this.jump-e);let q=iU(this.jump),re=q?.height||0;if(r.position.set(s.x,R+.025+re,s.z),i.shade.position.y=.018-re,this.bicycle?.update(L*e,X>0,W),this.swimming.update(e,L,r.rotation.y,q,D),this.cycleTrial?.active){let J=this.cycleTrial.step(s,e,g,m);J&&(this.trialMessage=J,A0(this.cycleTrial.active?"hit":"go")),this.showCourse??(this.showCourse=Oy()),this.cycleTrial.active||this.showCourse(null)}if(this.trial?.active){let J=this.trial.step(s,e);J&&(this.trialMessage=J,A0(this.trial.active?"hit":s.swim==="sea"?"go":"hover")),this.showMarkers??(this.showMarkers=Cy()),this.trial.active||this.showMarkers(null)}let ce=this.access?.scan&&!q&&!a&&!f&&!this.pose?this.access.scan:0;this.card&&(this.card.visible=ce>.065);let ye=this.auto?.manual;this.auto?.boarding?.step(this.auto,e)&&(this.auto.boarding=null,r.position.set(s.x,R+.025,s.z));let be=this.pov&&!s.driving&&!f&&!ce&&(this.pose==="drink"||this.pose==="eat"||!this.pose&&s.hand!=null),Z=!!(this.pov&&s.driving&&!this.auto?.busy);this.grasp.view(be||Z),be&&(r.rotation.y=E-this.yaw),this.grasp.approach(this,e);let fe=i.animate(e,ye?n0(this.auto.drive.speed):L,0,ye?"push":a?"swim":f?"ride":q?"jump":this.pose,a?this.swimming.stroke*E*2:f?this.bicycle.phase:o,q,u?l*.39:l,this.swimming.drive,ce);if(this.sand?.animate(e,this.weather.climate.age,D,r.rotation.y,fe,L,d,i.support),this.swimming.footprint(e,r.rotation.y,fe,i.support),this.snow?.player(s,r.rotation.y,fe,L,e),fe&&A0(d>.022?fe==="land"?"snowLand":"crunch":u?C>.055?"wade":fe==="walk"?"sand":"sandRun":fe),this.bar.visible=this.pose==="lift",this.grasp.update(this,e,L,ce),this.town?.update(e,o,s,h),this.onSwing&&this.pose==="sit"){let J=this.town.swing.rotation.x;r.position.z-=1.776*Y(J),r.position.y+=1.776*(1-_e(J))}for(let J of this.walkers){let we=this.snow?.active?this.snow.depth(J.x,J.z):0,M=1.14*(1-1.46*we);if(J.dir){J.x+=J.dir*e*M,J.lane??(J.lane=J.z);let me=this.auto.p,Oe=n0(J.x-me.x),Pe=J.lane-me.z,z=this.auto.stopped?Z0(0,2.76-n0(Pe)):0,S=J.lane+(Pe<0?-1:1)*z*Q0(1,Z0(0,(5.2-Oe)/2.65)),N=pe((S-J.z)*5,-.97,.97);this.paths.hits(J.x,J.z+N*e)||(J.z+=N*e),n0(J.x)>(J.z>10?31:35)&&(J.dir=-Math.sign(J.x)),J.q.root.position.x=J.x,J.q.root.position.z=J.z,J.q.root.rotation.y+=So(J.q.root.rotation.y,Math.atan2(J.dir*M,N))*Q0(1,e*9)}let I=(J.x-s.x)**2+(J.z-s.z)**2,k=J.closed||I>(J.friend?900:529);if(J.q.root.visible=!k,k&&this.companion!==J)continue;if(J.staff&&!J.serving){let me=I<6.25&&!s.driving&&!s.riding,Oe=me?Math.atan2(s.x-J.x,s.z-J.z):J.staff.angle;J.q.root.rotation.y+=So(J.q.root.rotation.y,Oe)*Q0(1,e*5),J.pose=me?"talk":""}if(J.elapsed=(J.elapsed||0)+e,this.companion!==J&&I>144&&J.elapsed<(I>324?1/18:1/28))continue;let De=this.companion===J?this.walkTogether(e):J.dir?M:J.pace||0,ae=iU(J.jump);J.jump!=null&&(J.q.root.position.y=(ae?.height||0)+we*.23,J.q.shade.position.y=.018-J.q.root.position.y),!J.serving&&J.jump==null&&(J.dir||J.pace!=null||J===this.companion)&&(J.q.root.position.y=we*.23),J.q.animate(J.elapsed,De,0,ae?"jump":J.pose||"",o+J.i,ae,we*4)&&we>.015&&I<125&&(J.support=-(J.support||1),this.snow.field.foot(J.x,J.z,J.q.root.rotation.y,J.support)),J.elapsed=0}if(this.streets?.update(s,e,$,this.snow),this.snow?.finish(e),this.harbour&&this.harbour.update(o,h,D,this.weather.climate.age),this.streetLight&&(this.pools.opacity=.235*$,this.streetLight.position.set(4+18*Math.round((s.x-4)/18),4.47,s.z<11?5.55:16),this.streetLight.intensity=s.z>0&&n0(s.x)<36?$*19:0,this.doorLight.intensity=2.5+$*12.5),this.shopLight){for(let{decor:we,x:M,z:I}of this.shopInteriors)we.visible=s.z>I-9&&(s.x-M)**2+(s.z-I)**2<1225;let J=u4(s.x,s.z);if(this.shopLight.position.set(J?.[2]??0,2.73,(J?.[3]??0)-4.95),this.shopLight.intensity=J&&J[0]!=="cafe"?12:4.5,s.x>70){let we=s.x>94,M=!we&&s.z<-9;this.shopLight.position.set(we?105:82,we?3.76:M?2.81:3.68,we?-10.2:M?-15.18:-1.55),this.shopLight.intensity=(we?37:M?18:21)*(1+.72*$)}}if(this.court?.view(s,h),this.sun.sun.target.position.copy(r.position),this.sun.sun.position.copy(r.position).add(this.sun.offset),this.auto?.boarding){this.auto.boarding.view(this.auto);return}if(this.auto?.station.active){r.visible=!s.driving,this.auto.station.view();return}if(s.driving){r.visible=Z&&this.grasp.steer(this.auto.model,s.car.yaw),this.auto.camera(),this.auto.settle(e);return}if(this.editing)return;if(this.station){let{x:J,z:we,angle:M}=this.station;this.pose==="pedal"?(r.position.set(J+.19*Y(M),.034,we+.19*_e(M)),r.rotation.y=E+M):r.rotation.y=E+M,r.visible=!0;let k=r.position.x,De=r.position.z,ae=k>0||k<-14?1:-1,Be=3.3,me=ae*.94*_e(M)-.3*Y(M),Oe=-ae*.94*Y(M)-.3*_e(M);for(let Pe=.7;Pe<Be;Pe+=.15){let z=k+Pe*me,S=De+Pe*Oe;if(this.home?s.starter?n0(z)>3||n0(S)>3.36:n0(z)>6.86||n0(S)>4.84:z>-7.3||z<-20.6||S<-40.21||S>-33.15){Be=Pe;break}}u0.position.set(k+me*Be,1.83,De+Oe*Be),u0.lookAt(k-Oe*.48,1,De+me*.48);return}let He=g0(s.x,a?this.swimming.eye:R+1.37+re*.32,s.z),ie=-Y(this.yaw),Ve=_e(this.yaw),We=ye?5.26:this.pov?.09:a?2.87:this.home||c?2.76:f?4.88:4.09;for(let J=.37;J<We;J+=.09){let we=s.x+ie*J,M=s.z+Ve*J;if(this.home?n0(we)>6.87||n0(M)>4.87||this.walls.some(([k,De,ae,Be,me])=>me&&n0(we-k)<ae+.13&&n0(M-De)<Be+.13):this.paths.hits(we,M,.435,!0)||this.access?.blocks(we,M,.23)){We=J-.09;break}}if(this.distance=this.ready?Q0(We,pc(this.distance,We,7,e)):We,this.ready=!0,r.visible=this.distance>1.31,!r.visible&&!a&&(He.y=R+1.595+re),be&&(r.visible=!0),u0.position.set(s.x+this.distance*ie,Z0(a?this.swimming.eye:-.15,He.y+this.distance*Math.tan(a?Z0(.12,this.pitch+.17):this.pitch)),s.z+this.distance*Ve),u0.lookAt(He),be&&this.grasp.lift){let J=this.grasp.lift;u0.position.x-=ie*.136*J,u0.position.z-=Ve*.136*J,u0.position.y+=.102*J}this.auto?.settle(e),this.trial?.active&&this.showMarkers(this.trial.target,this.weather.climate.age,D.wind),this.cycleTrial?.active&&this.showCourse(this.cycleTrial,this.snow,o)}};var eG=[...Mi.map(([n,e,t,o])=>[n,e,t,n==="home"?.65:o-3]),["court","Kul\xFCp \xB7 \u015Eut antrenman\u0131",-120,-16.5],["club","Kul\xFCp binas\u0131",-74,-60],...yP,...M9,df({}),F5({}),...N9,["igde","\u0130\u011Fde Park\u0131",130,-8]];function Ql(n){return eG.map(e=>e[0]==="home"?K2(n):e[0]==="cycle"?df(n):e[0]==="car"?F5(n):e)}function PP(n,e,t){let o=Ql(e),s=n.home?K2(e).slice(2):[e.x,e.z],i=(c,D)=>"left:"+(c+174)/348*100+"%;top:"+(D+141)/197*100+"%",r=xo("Bo\u011Faz k\u0131y\u0131s\u0131","Bebek")+'<div class="map">',a="M"+al.map(c=>c.join(" ")).join(" L")+" Z";r+='<svg viewBox="-174 -141 348 197" preserveAspectRatio="none" aria-hidden="true"><path fill="#1a5972" d="M-174 26H174V56H-174Z"/><path stroke="#97caba" stroke-width=".6" d="M-64 26H166"/><rect x="62" y="-37" width="104" height="62.8" fill="#345643"/><rect x="70" y="-20" width="46" height="25.3" fill="#727573"/><rect x="118" y="-19.5" width="28" height="24" fill="#497e50" rx="2"/><path d="M130-20V5M119-8H143M139-8V-14M124-8V-4M62 14.6H155M61-21H67" stroke="#b9ad90" stroke-width="1.6"/><circle cx="134.7" cy="-7.8" r="1.35" fill="#72cce9"/><rect x="136.65" y="-15.9" width="5.1" height="4" fill="#c68d56"/><g fill="none"><path stroke="#475b65" stroke-width="7.6" d="'+Pl+'"/><path stroke="#ddc988" stroke-dasharray="1.4 1" stroke-width=".42" d="'+Pl+'"/></g><rect x="74" y="-8" width="16" height="11" fill="#328b83"/><rect x="75" y="-18" width="14" height="5.5" fill="#609598"/><rect x="96" y="-17.7" width="16" height="10.4" fill="#cf7847"/><rect x="-168" y="-117.5" width="106" height="118.5" fill="#294f42"/><path d="M-65-92H-83V-17H-65M-60-54H-83M-65-21H-83" fill="none" stroke="#b9ad8f" stroke-width="2"/><g stroke="#b9e2bc" stroke-width=".55" fill="none"><rect x="-154" y="-110.5" width="68" height="105" fill="#3e8356"/><path d="M-154-58H-86M-140-110V-94H-100V-110M-140-6V-22H-100V-6"/><circle cx="-120" cy="-58" r="9.15"/></g><rect x="-80" y="-78" width="12" height="19" fill="#be7657"/><rect x="-165" y="-77" width="6" height="38" fill="#627d8e"/><path fill="#325144" d="M-58 15h116v9H-58ZM21-31h14v15H21ZM-36-30h14v15H-36Z"/><path d="'+a+'" fill="none" stroke="#435768" stroke-linejoin="round" stroke-width="7"/><path d="'+a+'" fill="none" stroke="#728794" stroke-width=".31" stroke-dasharray="1.2 1.5"/><rect x="-21" y="-32" width="42" height="22" rx="2" fill="#584f41"/><g fill="#7e8f99" stroke="#2e4252" stroke-width=".3">';for(let c of ml)for(let[D,d]of c)r+='<rect x="'+(D-d/2)+'" y="-35.15" width="'+d+'" height="5.5" rx=".5" fill="#ae7155"/>';for(let[c,,D,d]of Mi)c!=="home"&&(r+='<rect x="'+(D-7)+'" y="'+(d-9)+'" width="14" height="9" rx=".8"/>');for(let{x:c,z:D,width:d,depth:u,angle:U}of Y3)r+='<g transform="translate('+c+" "+D+") rotate("+-U*180/Math.PI+')"><rect x="'+-d/2+'" y="'+-u+'" width="'+d+'" height="'+u+'" rx=".4" fill="#d7a14b"/></g>';r+='<path d="M-60-92H60M0-57V-132M-60-119H60" stroke="#526371" stroke-width="3.7"/>';for(let{x:c,z:D}of k2)r+='<rect x="'+(c-4.36)+'" y="'+(D-7.5)+'" width="8.72" height="15" fill="#548457"/>';for(let{u:c,v:D,w:d,d:u,len:U,frontage:_,villa:l,angle:h}of Vs)r+='<g transform="translate('+c+" "+D+") rotate("+-h*180/Math.PI+')"><rect x="'+-_/2+'" width="'+_+'" height="'+U+'" fill="#467455"/>'+(l?'<rect x="1.75" y="2.87" width="5.6" height="3.35" fill="#4dd6ee"/>':"")+'<rect x="-.65" width="1.3" height="'+U+'" fill="#c0b794"/><rect x="'+-d/2+'" y="'+-u+'" width="'+d+'" height="'+u+'" rx=".44" fill="#ae7155"/></g>';if(r+='<rect x="-2.8" y="-37.8" width="5.6" height="5.6"/><path d="M0-32V-47" stroke="#efd0a1" stroke-width="2.7"/><circle cy="-20.6" r="2.42" fill="#75bcd3"/></g><path fill="#dcbe82" d="M-57.5 15.5H-27.5V31Q-36 28-43 31T-57.5 30Z"/><path d="M-62-134H62" stroke="#9d927e" stroke-width="2.6" stroke-dasharray=".7 .42"/><rect x="-9" y="-131" width="18" height="8" fill="#b5755a"/><path d="M-57 49H54" stroke="#efc164" stroke-dasharray="1.1 2"/>',n.cycleTrial?.active){let{next:c,target:D}=n.cycleTrial,d=c?[[e.x,e.z]]:n.paths.route(e.x,e.z,D);for(let u of tn.slice(c||1))d.push([u.x,u.z]);r+='<polyline points="'+d.map(u=>u.join(",")).join(" ")+'" fill="none" stroke="#bcfb3d" stroke-width=".95" stroke-dasharray="1.4 .7"/>';for(let u of tn.slice(c))r+='<circle cx="'+u.x+'" cy="'+u.z+'" r="1.65" fill="'+(u===D?"#bcfb3d":"#ffb046")+'"/>'}else if(n.trial?.active){let c=[e,...J2.slice(n.trial.next)];r+='<polyline points="'+c.map(D=>D.x+","+D.z).join(" ")+'" fill="none" stroke="#bcfb3d" stroke-width=".85" stroke-dasharray="1.4 .7"/>';for(let D of J2.slice(0,3))r+='<circle cx="'+D.x+'" cy="'+D.z+'" r="1.4" fill="'+(D===n.trial.target?"#bcfb3d":"#ff843b")+'"/>'}else if(!n.home&&(t||e.swim)){let c=e.swim&&n.swimming.ladder(),D=c?[[e.x,e.z],[c.x,c.z]]:n.paths.route(e.x,e.z,n.access.target(e,t));r+='<polyline points="'+D.map(([d,u])=>d+","+u).join(" ")+'" fill="none" stroke="#c1f940" stroke-dasharray="1.4 .7" stroke-width=".75" stroke-linecap="round"/>'}r+='<path stroke="#94aaac" stroke-width=".78" d="M-62-117V-57M-62-51V1"/><g transform="translate(-63 -54)"><circle r="3.5" fill="#143043"/><path d="M-2-1H2V1H-2ZM-1-.9V-1.6a1 1 0 1 1 2 0V-1" stroke="#ecbd65" stroke-width=".7" fill="none"/></g></svg>';let f=[s],p=(c,D)=>{let d=innerWidth<550?11.8:8.4;for(let u=0;u<55;u++){let U=Math.sqrt(u)*2.82,_=c+U*Math.sin(u*2.4),l=D+U*Math.cos(u*2.4);if(!(l<-135||_>166||f.some(([h,$])=>Math.abs(_-h)<d&&Math.abs(l-$)<d)))return f.push([_,l]),i(_,l)}return i(c,D)};o.forEach(([c,D,d,u],U)=>{let _=Y3.find(h=>h.id===c),l=_?Cn(_,0,-4):[d,U<5?c==="home"?u-5:u-3:c==="clock"?-27.7:u];r+='<button class="pin" style="'+p(...l)+'" data-act="target:'+c+'" aria-label="'+D+'" title="'+D+'">'+(U+1)+"</button>"}),Xf.forEach((c,D)=>{let[d,u]=e.positions[D]||c;r+='<button class="mapFriend" style="'+p(d,u+1.7)+'" title="'+ao[D][0]+'" data-act="find:'+D+'">'+ao[D][0][0]+"</button>"}),r+='<i class="me" style="'+i(...s)+'"></i></div><small>Ye\u015Fil nokta sensin. Harfler arkada\u015Flar\u0131n\u0131 g\xF6steriyor.</small><div class="routes">';for(let[c,[D,d,u,U]]of o.entries()){let _=Y3.find(h=>h.id===D),l=_&&!Ea(_,e.date)?"Kapal\u0131 \xB7 "+Wa(_):(D==="fruit"||D==="juice")&&(e.date%1440<420||e.date%1440>=1200)?"Kapal\u0131 \xB7 07.00\u201320.00":Math.round(Math.hypot(s[0]-u,s[1]-U))+" m \xB7 Y\xF6n\xFC g\xF6ster";r+=Qt("target:"+D,c+1+"\u3000"+d,l,K0("pin"))}return r+"</div>"+fo("phone")}var{abs:_4,sign:xP,sqrt:tG,sin:kf,cos:cD,hypot:$4,max:h4,min:w1,exp:DD}=Math,zn=.12,Rl=.069,z0=(n,e)=>$4(n.x-e.x,n.z-e.z);function y1(n,e,t){let o=t.x-e.x,s=t.z-e.z,i=o*o+s*s;if(i<.01)return 1;let r=tG(i)/19,a=0;for(let f of n){if(f.side===e.side||f.stun>0)continue;let p=pe(((f.x-e.x)*o+(f.z-e.z)*s)/i,0,1);if(p<.04)continue;let c=p*r,D=$4(f.x+f.vx*w1(.34,c)-e.x-p*o,f.z+f.vz*w1(.34,c)-e.z-p*s);a=h4(a,1-D/(1.25+2.4*c))}return a}function Kf(n,e,t,o){let s=null,i=-1/0,{x:r,z:a}=t.x||t.z?t:{x:0,z:e.dir};for(let f of n){if(f===e||e.side!==f.side||!f.j||f.stun>0)continue;let p=z0(f,e);if(p<.2)continue;let c=(f.z-e.z)*e.dir,d=((f.x-e.x)*r+(f.z-e.z)*a)/p*31-p*.55+c*.19;o==="through"&&(d+=c*.53+f.vz*e.dir*1.1+(f.j>=8?4:0)),o==="loft"?d+=w1(20,p)*.83-_4(f.x)*.21:d-=y1(n,e,f)*15,d>i&&(i=d,s=f)}return s}function mP(n,e,t,o,s,i=!1){let r=$4(e.vx,e.vz),a=w1(1,r/8),f=w1(1,r*1.9)*(1.61+a*.98+(i?.48:0)),p=e.stride;e.stride+=t*f;let c=Math.floor(p)!==Math.floor(e.stride),D=e.stride%1,d=Math.floor(e.stride)%2?-1:1,u=kf(e.face),U=cD(e.face),_=e.protect,l=_?pe((e.x-_.x)*U-(e.z-_.z)*u,-1,1):0,h=.098*d*cD(D*Math.PI)+s*.36+l*.21,$=(u*e.vx+U*e.vz)/h4(.2,r),w=pe(1-$,0,1)*a,y=a*(.31+.29*(1-o))*(1-w)*(i?.42:1),x=(i?.35:.405)+y*(.27+.73*kf(D*Math.PI))-.11*w,B=e.x+u*x+U*h-n.x,P=e.z+U*x-u*h-n.z,g=e.trap?pe(e.age/e.trap,.15,1):1,m=1-DD(-t*(10+o*7+w*10+(i?4:0))*g),C=10+3*o;return n.vx+=(e.vx+B*C-n.vx)*m,n.vz+=(e.vz+P*C-n.vz)*m,c&&(n.vx+=u*y*7.8,n.vz+=U*y*7.8),n.x+=n.vx*t,n.z+=n.vz*t,n.y>.26?(n.vy-=t*9.81,n.y=h4(zn,n.y+n.vy*t)):(n.vy=0,n.y+=(zn+.024*kf(D*Math.PI)*a-n.y)*(1-DD(-t*18))),c}function BP(n,e,t,o){let s=$4(e,t,o);if(s>=zn+Rl||s<1e-5)return!1;let i=(n.vx*e+n.vy*t+n.vz*o)/(s*s);if(i>=0)return!1;let r=(zn+Rl+.002)/s-1;return n.x+=e*r,n.y+=t*r,n.z+=o*r,n.vx-=1.73*i*e,n.vy-=1.73*i*t,n.vz-=1.73*i*o,n.spin*=.48,!0}function b1(n,e,t=!1){let o=n.pitch,s=h4(1,Math.ceil($4(n.vx,n.vy,n.vz)*e/.09)),i=e/s,r=!1;for(let a=0;a<s;a++){let f=n.y<=zn+.001&&_4(n.vy)<.3,p=$4(n.vx,n.vz),c=f?h4(0,1-i*(.16+1.85/h4(p,.001))*(o?.roll??1)):DD(-i*(.036+.004*p)),D=n.spin*i*(f?.24:1),d=n.vx,u=n.vz;if(n.vx=(d*cD(D)-u*kf(D))*c,n.vz=(d*kf(D)+u*cD(D))*c,n.spin*=DD(-i*(f?3:.68)),n.x+=n.vx*i,n.z+=n.vz*i,!f&&o){let h=i*w1(1,(n.y-zn)*1.4);n.vx+=o.windX*h,n.vz+=o.windZ*h}let U=9.81+(n.dip||0)*w1(1,p/24);if(n.y+=i*(n.vy-.5*U*i),n.vy-=i*U,n.y<zn){if(n.y=zn,n.vy<-.84){let h=o?.skid??.93;n.vy=-n.vy*.49*(o?.bounce??1),n.vx*=h,n.vz*=h,n.spin*=.64}else n.vy=0;n.dip=0}let _=n.z-xP(n.z)*52.5,l=n.x-xP(n.x)*3.66;if(_4(_)<zn+Rl&&(n.y<=2.44&&BP(n,l,0,_)&&(r=!0),_4(n.x)<=3.66&&BP(n,0,n.y-2.44,_)&&(r=!0)),!t&&(_4(n.z)>52.5+zn||_4(n.x)>34+zn))break}return r}var{abs:Il,min:w4,max:dD,sin:P1,cos:x1,hypot:ii,exp:oG}=Math;function CP(n,e,t,o,s,i,r){let a=ii(n.vx,n.vz),f=ii(e,t),p=f?o/f:0,c=e*p-n.vx,D=t*p-n.vz,d=a>.25?n.vx/a:P1(n.face),u=a>.25?n.vz/a:x1(n.face),U=c*d+D*u,_=c*u-D*d,l=pe((a-3)/5,0,1),h=U<0?21:r?15.3:13.8,$=(r?17:16)-4.2*l,w=ii(U/h,_/$),y=w4(1,s*i/dD(1e-6,w));n.vx+=c*y,n.vz+=D*y;let x=1-oG(-s*12),B=pe(_*y/(s*$),-1,1)*w4(1,a/4),P=pe(-U*y/(s*21),0,1)*w4(1,a/4);n.bank+=(B-n.bank)*x,n.brake+=(P-n.brake)*x,n.x=pe(n.x+s*n.vx,-33.74,33.74),n.z=pe(n.z+s*n.vz,-52.1,52.1)}function TP(n,e){if(e.action?.kind==="prepare")return null;let t=null,o=e===n.me?2.35:1.49,s=e===n.me?-.1:-.24;for(let i of n.players){if(i.side===e.side||i.stun||!i.j||(i.x-e.x)*P1(e.face)+(i.z-e.z)*x1(e.face)>s)continue;let a=ii(e.x-i.x,e.z-i.z);a<o&&(t=i,o=a)}return t}function gP(n,e,t,o){let s=1-w4(1,ii(n.vx,n.vz)/7),i=n.protect===e&&t*P1(n.face)+o*x1(n.face)>.1;return(1+.24*s+(i?.58:0))*(n.stun?.74:1)}function Ml(n,e){if(n.save||e.save||n.challenge?.slide||e.challenge?.slide)return;let t=n.x-e.x,o=n.z-e.z;if(Il(t)>=.7||Il(o)>=.7)return;let s=ii(t,o);if(s>=.7)return;let i=s>.001?t/s:1,r=s>.001?o/s:0,a=gP(n,e,i,r),f=gP(e,n,-i,-r),p=f/(a+f),c=.7-s;n.x+=i*c*p,n.z+=r*c*p,e.x-=i*c*(1-p),e.z-=r*c*(1-p);let D=(e.vx-n.vx)*i+(e.vz-n.vz)*r;if(D<=0)return;let d=D*(D>3?1.065:1);if(n.vx+=i*d*p,n.vz+=r*d*p,e.vx-=i*d*(1-p),e.vz-=r*d*(1-p),n.side===e.side||D<1.48)return;let u=w4(1,D/7);n.bump=u*p*(i*x1(n.face)-r*P1(n.face)),e.bump=-u*(1-p)*(i*x1(e.face)-r*P1(e.face))}function OP(n,e,t,o,s){let i=e.vx-n.vx,r=e.vz-n.vz,a=ii(i,r);if(a<12)return!1;let f=e.x-n.x,p=e.z-n.z,c=Il(f*r-p*i)/a,D=pe(-(P1(n.face)*i+x1(n.face)*r)/a,-1,1),d=14+t*11+(o?3:0)+(s?4:0)+D*3,u=a+dD(0,c-.31)*10+dD(0,e.y-.32)*3;if(u<=d)return!1;let U=pe(.18+(u-d)*.018,.18,.46);return e.vx=n.vx*.47+i*U+f*2.4,e.vz=n.vz*.47+r*U+p*2.4,e.vy=pe(-e.vy*.27+c*1.6,.42,2),e.dip=0,e.spin*=.42,!0}function SP(n,e,t){let o=e.vx-n.vx,s=e.vz-n.vz,i=ii(o,s),r=(P1(n.face)*o+x1(n.face)*s)/dD(.01,i),a=ii(n.vx,n.vz)>2&&r>.42,f=pe(.08+i*.005-t*.09+(a?.07:0),.06,.28);n.trap=pe(.06+i*.0035+(1-t)*.067+(e.y>.51?.052:0),.075,.24),e.vx=n.vx+o*f,e.vz=n.vz+s*f,e.vy=e.y>.28?w4(0,e.vy*.23):0}var{abs:B1,max:m1,min:uD,hypot:nG,sign:sG}=Math,Qf=(n,e)=>e.j&&e!==n.me&&!e.stun&&!e.challenge&&!e.kick;function jl(n,e,t){let o=e-n.x,s=t-n.z,i=nG(o,s),r=(o*n.vx+s*n.vz)/m1(.1,i);return m1(0,i-.48)/7.2+pe((6.9-r)/32,0,.44)*uD(1,i*.66)}function iG(n,e,t){let o=n.ball,s=t.dir,i=m1(0,t.vz*s),r=1/0,a=1/0,f,p,c=11*(1-t.side);for(let _=c+1;_<c+11;_++){let l=n.players[_];if(!Qf(n,l))continue;let h=z0(l,o),$=pe(h/13,.04,1.18),w=(l.z-o.z)*s,y=pe((.5-w)/3,0,1)*i*.21,x=pe(l.recover-n.clock,0,1),B=jl(l,o.x+t.vx*$,o.z+t.vz*$)+y+x-(l===e.press&&w>-.38?.22:0);B<r&&(r=B,f=l)}let D=o.z*s,d=pe(o.x+t.vx*.55-pe(o.x*.11,-1.65,1.65),-31,31),u=s*uD(49,D+pe(4.8+i*.37,3.4,7.8));for(let _=c+1;_<c+11;_++){let l=n.players[_];if(l===f||!Qf(n,l))continue;let h=pe((o.z-l.z)*s+.7,0,6),$=jl(l,d,u)+h*.49-(l===e.cover?.23:0);$<a&&(a=$,p=l)}e.press=f,e.cover=p;let U=e.runners;U.length=0;for(let _=1;_<11;_++){let l=n.players[11*t.side+_];l===t||l.stun||l.challenge||l.z*s<m1(-5,D-14)||(l.threat=l.z*s-B1(l.x)*.32+(_===10?4:0),U.push(l))}U.sort((_,l)=>l.threat-_.threat);for(let _=c+1;_<c+11;_++)n.players[_].mark=null;for(let _ of U){let l=17,h;for(let $=c+1;$<=c+7;$++){let w=n.players[$];if(w.mark||w===f||w===p||!Qf(n,w))continue;let y=B1(-w.ax*w.dir-_.x),x=z0(w,_)+y*.29+(w.j<=4&&_.z*s<D-4?7:0);x<l&&(l=x,h=w)}h&&(h.mark=_)}}function rG(n,e){let t={...n.ball},o=[1/0,1/0],s=e.chase;for(let i of s)i.player=null;for(let i=0;i<=12;i++){let r=i*.09;if(i&&b1(t,.09),B1(t.x)>34.12||B1(t.z)>52.62)break;if(!(t.y>2.18))for(let a of n.players){if(!Qf(n,a)||a===n.last&&n.block>-.23||a===n.rebound&&n.block>0||a.side===n.last?.side&&n.receiver&&a!==n.receiver&&n.flightTime<.85||a.side!==n.last?.side&&n.flightTime<.12&&z0(a,n.ball)>3.4)continue;let f=a.side,p=jl(a,t.x,t.z),c=r+m1(0,p-r)*1.72+(t.y>1.25?.09:0)-(a===n.receiver?.18:0);if(c>=o[f])continue;let D=s[f];D.player=a,D.x=t.x,D.z=t.z,o[f]=c}}}function HP(n){let e=n.tactics??(n.tactics={runners:[],chase:[{},{}],next:0}),t=n.owner;if(e.owner===t&&e.last===n.last&&e.rebound===n.rebound&&n.clock<e.next&&(!e.press||Qf(n,e.press)))return e;if(e.owner=t,e.last=n.last,e.rebound=n.rebound,e.next=n.clock+.091,t?.keeper==="hold"){e.press=e.cover=null;for(let o of n.players)o.mark=null}else t?iG(n,e,t):(e.press=e.cover=null,rG(n,e));return e}function AP(n,e,t,o){let s=n.ball,i=n.owner,r=-e.dir,a=s.z*r,f=z0(e,s),p=(e.z-s.z)*r;if(i&&t.press===e){let _=pe((f-.6)/12+B1(e.x-s.x)*.039,.035,1.04),l=pe((f-1.25)/3,0,1),h=s.x+i.vx*_-pe(s.x*.034,-.44,.44)*l,$=s.z+i.vz*_+r*l*.67;return{x:h,z:$,pace:o+1.73,watch:f<3.6&&p>-.25}}if(i&&t.cover===e){let _=m1(0,i.vz*r),l=t.press?(t.press.z-s.z)*r:-1,$=l<-.3||B1(t.press.x-s.x)>6.5?2.4:uD(10,m1(3.5+_*.31,l+3.4)),w=pe(s.x+i.vx*.49-pe(s.x*.12,-1.55,1.55),-31,31),y=r*uD(49,a+$);return{x:w,z:y,pace:o+1.34,watch:f<6&&p>1}}let c=-sG(e.ax)*e.dir,D=c*s.x>0,d=pe(18+a*.54,-8,40),u,U;if(e.j<=4){let _=B1(e.ax)>15;u=c*(_?D?19:14:5.9)+s.x*(_?.27:.24),U=d-(_?1.6:0)}else e.j<=7?(u=c*9.6+s.x*(e.j===7?.48:.34),U=d-(e.j===7?13:8.7)):(u=c*17+s.x*.29,U=d-(e.j===10?26:18));if(i&&e.mark){let _=e.mark,h=.5+.45*pe((_.z*r+4)/37,0,1),$=_.x*.92+_.vx*.22,w=_.z*r+pe(_.vz*r*.32,0,2.4)+1.36;u+=($-u)*h,U+=(w-U)*h}return{x:pe(u,-31,31),z:r*pe(U,-44,49),pace:o+(p<0?.91:0)}}var{abs:ql,max:Nl,min:WP,hypot:UD,sign:Yl,sin:aG,cos:fG,exp:pG}=Math;function EP(n){let{rain:e,snow:t,wind:o,day:s}=Fs(n),i=Nl(0,o-.3),r=s*1.91+.51;return{traction:1-.105*e-.23*t,roll:1-.18*e+.64*t,bounce:1-.17*e-.39*t,skid:.93+.043*e-.13*t,windX:fG(r)*i*1.58,windZ:aG(r)*i*1.58}}function GP(n,e,t){let o=n.x-e.x,s=n.z-e.z,i=e.dir,r=UD(n.vx,n.vz),a=n.vx-e.vx,f=n.vz-e.vz,p=o,c=s;t&&(p=.54*(e.save?.side||Yl(o)||Yl(n.x)||1),c=i);let D=UD(p,c);if(D<.01||p*a+c*f>=0){let $=Nl(.01,UD(a,f));p=-a/$,c=-f/$}else p/=D,c/=D;let d=WP(0,p*a+c*f),u=t?.53:.69,U=t?.4:.38,_=e.vx+u*a-(u+U)*d*p,l=e.vz+u*f-(u+U)*d*c;t&&l*i<r*.12&&(l=i*r*.12);let h=WP(1,r*(t?.63:.8)/Nl(.01,UD(_,l)));n.vx=_*h,n.vz=l*h,n.vy=pe(-n.vy*.26+ql(d)*(t?.093:.052),.4,4.6),n.spin=pe(n.spin*.35+(p*f-c*a)*.017,-.51,.51),n.dip=0}function LP(n,e){let t=n.ball,o=n.goalSide?1:-1,s=t.z*o-52.5;if(s<0)return;let i=1.91-t.y*.056,r=2.32-s*.108;function a(p,c){c<.65||(n.netImpact={panel:p,x:t.x,y:t.y,z:t.z,side:o,time:n.clock,force:pe(c/24,.13,1)})}s>i&&t.vz*o>0&&(a("back",t.vz*o),t.z=o*(52.5+i),t.vz*=-.135,t.vx*=.54,t.vy*=.36),ql(t.x)>3.54&&t.vx*t.x>0&&(a("side",ql(t.vx)),t.x=Yl(t.x)*3.54,t.vx*=-.19,t.vz*=.61,t.vy*=.54),t.y>r&&t.vy>0&&(a("roof",t.vy),t.y=r,t.vy*=-.18,t.vz*=.58);let f=pG(-e*1.12);t.vx*=f,t.vz*=f}var{min:zP,max:Jl,sign:FP,atan2:lD}=Math;function VP(){return[0,-1,1].map(n=>({edge:n,x:n?n*34.72:-7,z:n?n*32:4,face:0,vx:0,vz:0}))}function g1(n,e){let t=-53,o=-53;for(let s of n)if(s.dir!==e){let i=s.z*e;i>t?(o=t,t=i):i>o&&(o=i)}return o}function vP(n,e){if(["throw","corner","goalKick"].includes(n.restart))return null;let t=Jl(0,n.ball.z*e.dir,g1(n.players,e.dir))+.08;return n.players.filter(o=>o!==e&&o.side===e.side&&o.z*e.dir>t)}function _D(n,e,t,o,s){let i=t?1:-1,r=e==="throw"?FP(o):e==="offside"?-i:FP(s);for(let a of n.officials)a.signal=null,!(a.edge&&a.edge!==r)&&(a.edge&&["freeKick","penalty"].includes(e)||(a.signal={kind:e,dir:i,until:n.clock+1.72}));e!=="throw"&&n.notify("whistle")}function XP(n,e){let t=n.ball;for(let o of n.officials){o.signal&&n.clock>o.signal.until&&(o.signal=null);let s,i;if(o.edge){let D=o.edge;s=D*34.72,i=D*pe(Jl(t.z*D,g1(n.players,D)),0,52.5)}else{s=pe(t.x*.72+(t.x>2?-7:7),-26,26),i=pe(t.z*.83-4*(n.owner||n.last||n.me).dir,-39,39);for(let D of n.players)z0(o,D)<1.85&&(s+=(o.x-D.x)*2,i+=(o.z-D.z)*2)}let r=Math.hypot(s-o.x,i-o.z),a=zP(8.4,2.6*r),f=a/Jl(.01,r);o.vx+=(f*(s-o.x)-o.vx)*e*9,o.vz+=(f*(i-o.z)-o.vz)*e*9,o.x+=e*o.vx,o.z+=e*o.vz;let c=(o.signal?o.edge?-o.edge*Math.PI/2:lD(0,o.signal.dir):a>2?lD(o.vx,o.vz):lD(t.x-o.x,t.z-o.z))-o.face;o.face+=lD(Math.sin(c),Math.cos(c))*zP(1,e*13)}}var{sin:b4,cos:Rf,hypot:kP,sign:P4,abs:_j,min:cG,max:hj,atan2:y4}=Math,KP={corner:"Korner",goalKick:"Kale vuru\u015Fu",throw:"Ta\xE7",freeKick:"Serbest vuru\u015F",penalty:"Penalt\u0131",offside:"Ofsayt"};function ri(n,e,t,o){Object.assign(n,{x:e,z:t,vx:0,vz:0,face:o})}function If(n,e,t,o,s,i){let r=t?1:-1,a={x:o,z:s},f=e==="throw",p=e==="corner",c=r*52.5,D=e==="penalty";D&&(o=0,s=r*41.5);let d=n.players.filter(P=>P.side===t&&P.j).sort((P,g)=>z0(P,a)-z0(g,a)),u=n.players.filter(P=>P.side!==t&&P.j).sort((P,g)=>z0(P,a)-z0(g,a)),U=e==="goalKick"?n.players[t*11]:i||d[0],_=d.filter(P=>P!==U),l=kP(o,s-c),h=f?y4(-o,-s*.27):p?y4(-o,r*44-s):y4(-o,c-s);n.last=n.queued=n.passer=n.offside=null,n.take(U),n.restart=e,n.hold=0,n.skill=0;let $=[];for(let P of n.players)P.action=P.challenge=P.save=P.protect=null,P.trap=P.bump=P.bank=P.brake=0,P.vx=P.vz=P.stun=P.kick=0,P.j||(P.keeper="ready");let w=f?0:p?1.47:2.24,y=f?P4(o)*34.23:o-w*b4(h),x=s-w*Rf(h)-(p?r*.6:0);ri(U,y,x,h),Object.assign(n.ball,{x:f?y:o,z:s,y:f?1.94:.12,vx:0,vz:0,vy:0,spin:0});let B=n.players[11*(1-t)];if((D||p||l<33)&&ri(B,D?0:P4(o)*.73,r*(D?52.32:50.94),y4(o,s-c)),p){for(let[P,g]of[3.3,-2.5,.28,6.7,-7.4].entries()){let m=_[P],C=u[P],T=g*P4(o),A=r*(44.6-P*.9);ri(m,T,A,h+Math.PI),ri(C,T+.74*P4(o),A+r*1.24,h+Math.PI)}ri(_[5],o*.73,s*.91,h+Math.PI)}else if(D)for(let[P,g]of[..._,...u].entries())g.z*r>32&&ri(g,1.26*(P-9),r*(30+P%2),h);else if(e==="freeKick"&&l<33)for(let P=0;P<4;P++){let g=u[P],m=(P-1.5)*.65;ri(g,o+9.18*b4(h)+m*Rf(h),s+9.18*Rf(h)-m*b4(h),h+Math.PI),$.push(g)}else f&&ri(_[0],o*.74,pe(s+r*5.3,-49,49),h+Math.PI);for(let P of u){let g=kP(P.x-o,P.z-s),m=f?2.15:9.15;if(g<m&&!$.includes(P)){let C=y4(P.x-o,P.z-s);ri(P,pe(o+b4(C)*m,-33,33),pe(s+Rf(C)*m,-51,51),C+Math.PI)}}n.dead={kind:e,x:o,y:n.ball.y,z:s,taker:U,others:_,startX:y,startZ:x,wall:$,facing:h,age:0,range:l,choice:null},n.foul||_D(n,e,t,o,s)}function Mf(n,e,t=.6){let o=n.dead;!o||o.run!=null||(o.kind==="throw"&&(e="throw"),o.kind==="corner"&&(e==="shot"||e==="loft")&&(e="cross"),o.kind==="offside"&&e==="shot"&&(e="short"),o.kind==="penalty"&&(e="shot"),o.choice={mode:e,power:t,aim:n.input(),placed:n.keys.KeyQ,style:o.taker===n.me?n.shotStyle():"normal"},n.charge=0)}function DG(n,e){let t=e.taker,o=t.dir;e.choice||Mf(n,e.kind==="corner"||e.kind==="goalKick"?"loft":e.kind==="freeKick"&&e.range<30?"shot":"short");let{mode:s,aim:i}=e.choice,r=t===n.me;if(s!=="shot"){let a=e.others.filter(c=>z0(t,c)<(s==="throw"?22:55)),f=a.sort((c,D)=>z0(c,t)-z0(D,t))[0]||e.others[0],p;if(e.request&&n.me!==t&&(s!=="throw"||z0(t,n.me)<22))p=n.me;else if(s==="cross")p=e.others[i.x*P4(e.x)<0?1:0];else if(r&&(i.x||i.z))p=Kf([...a,...n.players.filter(c=>c.side!==t.side)],t,i,s);else{let c=-1/0;for(let D of a){let d=(D.z-t.z)*o*.29-z0(D,t)*.3-12*y1(n.players,t,D);d>c&&(c=d,p=D)}}e.target=p||f,e.facing=y4(e.target.x-t.x,e.target.z-t.z)}t.face=e.facing,e.run=0,e.duration=s==="throw"?.49:.58,n.act(t,s==="throw"?"throwIn":"runUp",e.duration)}function QP(n,e){let t=n.dead,o=t.taker;if(t.age+=e,n.charge&&(n.charge+=e*1.09,n.charge>=1&&Mf(n,"shot",1)),t.run==null&&t.age>=.59&&(t.choice||t.age>(o===n.me?4.7:1.37))&&DG(n,t),t.run==null)return;t.run+=e;let s=cG(1,t.run/t.duration),{mode:i,power:r,aim:a,placed:f}=t.choice;if(i!=="throw"?(o.x=t.startX+(t.x-.38*b4(t.facing)-t.startX)*s,o.z=t.startZ+(t.z-.38*Rf(t.facing)-t.startZ)*s):(n.ball.y=1.94+.14*b4(s*Math.PI)-.12*s,n.ball.x=t.startX-.41*P4(t.startX)*s**3),!(s<1)){if(n.dead=null,i==="shot"){if(n.shoot(o,r,a,f||t.kind==="freeKick",t.choice.style),t.kind==="freeKick"){n.act(o,"freeKick",.56);for(let p of t.wall)n.act(p,"wallJump",.66)}}else n.pass(o,t.target,i);t.kind==="corner"&&n.act(o,"corner",.59),t.kind==="goalKick"&&n.act(o,"goalKick",.53),n.block=.28}}var{abs:qi,min:dG,max:C1,hypot:ji,atan2:RP,cos:IP,sin:Zl,sign:uG}=Math;function MP(n,e,t){let o=n.ball,s=o.x-e.x,i=o.z-e.z,r=ji(s,i);if(r>2.31||r<.01||o.y>.45)return;let a=s/r,f=i/r,p=(t.x-e.x)*a+(t.z-e.z)*f,c=qi((t.x-e.x)*f-(t.z-e.z)*a);if(p<r-.12&&c<.4||Zl(e.face)*a+IP(e.face)*f<.48)return;let d=.086,u=s+o.vx*d,U=i+o.vz*d;if(r<1.69&&ji(u,U)<1.17&&u*a+U*f>.12){jf(n,e,!1,d);return}let _=e.vx*a+e.vz*f,l=_-o.vx*a-o.vz*f;if(t.z*t.dir>23&&r>1.64&&_>3.4&&l>2.2&&l<10.5&&c>.27&&p>r-.13){let h=pe(r/(l+8),.09,.155),$=s+o.vx*h,w=i+o.vz*h,y=ji($,w);y<2.62&&y>1.46&&jf(n,e,!0,h)}}function jf(n,e,t,o=0){let s=n.owner;if(!s||s.side===e.side||!s.j||e.stun||e.challenge||n.dead||n.foul||n.clock<e.recover)return;let i=e===n.me?n.input():{x:0,z:0},r=t&&(i.x||i.z)?RP(i.x,i.z):RP(n.ball.x+n.ball.vx*o-e.x,n.ball.z+n.ball.vz*o-e.z),a=ji(e.vx,e.vz);e.face=r,e.challenge={slide:t,start:n.clock,face:r,target:s,power:t?5.1+a*.36:1.94},e.recover=n.clock+(t?1.39:.64),e===n.me&&(n.stamina=C1(0,n.stamina-(t?4:1))),n.act(e,t?"slide":"standing",t?.91:.41)}function jP(n,e,t){let{slide:o,start:s,face:i,power:r,target:a}=e.challenge,f=n.clock-s,p=o?.91:.41,c=r*C1(0,1-f/(o?.67:.23)),D=Zl(i),d=IP(i);if(e.vx=D*c,e.vz=d*c,e.face=i,e.x=pe(e.x+e.vx*t,-33.72,33.72),e.z=pe(e.z+e.vz*t,-52.08,52.08),f>p){e.challenge=null;return}let u=n.owner;if(u!==a||e.challenge.hit){e.challenge.hit=!0;return}if(f<.042||f>(o?.42:.21))return;let U=pe((f-.035)/(o?.127:.095),0,1),_=.15+(o?.96:.64)*Zl(U*Math.PI*.5),l={x:e.x+D*_,z:e.z+d*_},h=u.x-e.x,$=u.z-e.z,w=h*D+$*d,y=(n.ball.x-e.x)*D+(n.ball.z-e.z)*d;if(!(w<y-.1&&qi(h*d-$*D)<.34)&&n.ball.y<.46&&z0(l,n.ball)<(o?.4:.38))n.result.teams[e.side].tackles++,e.challenge.hit=!0,u.stun=o?.28:.14,u.recover=n.clock+.69,o&&z0(l,u)<.54?n.act(u,"stumble",.34):n.act(u,"lostBalance",.26),o?(n.give(e,e.x+D*6,e.z+d*6,6.7,1.3,"slide"),e.stun=.56):(e.challenge=null,n.take(e),n.block=.58,n.act(e,"steal",.38)),e===n.me&&(n.result.note+=.24,n.notify("info","Topu kazand\u0131n")),u===n.me&&(n.result.note-=.09,n.notify("info","Top kayb\u0131"));else if(o&&w>.1&&z0(l,u)<.33){if(c-u.vx*D-u.vz*d<1.65)return;n.result.teams[e.side].fouls++,e===n.me&&(n.result.note-=.21);let m=qi(u.x)<=20.16&&u.z*u.dir>=36?"penalty":"freeKick";n.foul={kind:m,victim:u,x:u.x,z:u.z,until:n.clock+.76},n.charge=0,n.queued=null,n.act(u,"stumble",.69),_D(n,m,u.side,u.x,u.z)}}function qP(n,e){let{kind:t,victim:o,x:s,z:i,until:r}=n.foul;for(let f of n.players){let p=Math.exp(-e*(f.challenge?.slide?5:8));f.vx*=p,f.vz*=p,f.x+=f.vx*e,f.z+=f.vz*e}let a=n.ball;a.vx*=Math.exp(-e*4),a.vz*=Math.exp(-e*4),a.x+=a.vx*e,a.z+=a.vz*e,n.clock>=r&&(If(n,t,o.side,s,i,o),n.foul=null)}function hD(n,e){let t=C1(0,n.ball.z*e.dir,g1(n.players,e.dir))+.04,o,s=-1/0;for(let i of n.players){if(i===e||i.side!==e.side||!i.j||i.stun||i.z*e.dir>t)continue;let r=i.z*e.dir-qi(i.x)*.84+(i.j===10?3:0);r>s&&(s=r,o=i)}return o}function UG(n,e){let t=C1(0,n.ball.z*e.dir,g1(n.players,e.dir))+.04,o=null,s=-1/0;for(let i of n.players){if(i.side!==e.side||i===e||!i.j||i.stun||i.challenge||i.z*e.dir>t)continue;let r=z0(e,i);if(r<2||r>16)continue;let a=y1(n.players,e,i);if(a>.68)continue;let f=(qi(e.x)-qi(i.x))*.41+(i.z-e.z)*e.dir*.23-r*.27-a*9;f>s&&(o=i,s=f)}return o}function NP(n,e,t){let o=n.ball;if(!e.j||t>5.8||o.y<.53||o.vy>1.4||n.shot||e.challenge||n.rebound===e)return!1;let s=e===n.me,i=e.side===n.last?.side,r=s&&n.queued?.until>=n.clock?n.queued:null;if(s&&!r||i&&!s&&e!==n.receiver)return!1;let a=pe(t/C1(2,ji(o.vx,o.vz)),0,.245),f=o.y+o.vy*a-4.905*a*a;if(ji(o.x+(o.vx-e.vx)*a-e.x,o.z+(o.vz-e.vz)*a-e.z)<1.06&&f>1.38&&f<2.48&&!e.action){let h=pe(a,.08,.225);n.act(e,"riseHeader",h+.28,{height:f,peak:h})}let c=o.y>=1.38;if(t>(c?.53:.7)||o.y>2.43)return!1;let D=52.5-o.z*e.dir,d=qi(o.x)<3.2+D*1.08&&ji(D,o.x)<(c?17:22),u=s?r.mode==="shot":i&&d;if(!s&&!c&&!u)return!1;let U=!s&&i&&!u?UG(n,e):null;if(!s&&i&&!u&&!U)return!1;if(n.isOffside(e))return!0;let _=c?"header":"volley",l=o.y;if(n.take(e,!1),u){n.shoot(e,c?.41:.71,r?.aim,r?.placed,"normal"),c&&(o.vx*=.83,o.vz*=.83);let h=pe(D/C1(.3,qi(o.vz)),.18,1.3);o.vy=pe((1.02-l)/h+5.13*h,-4,5.6)}else if(U){n.pass(e,U,"short");let h=dG(1,13/ji(o.vx,o.vz));o.vx*=h,o.vz*=h,o.vy=pe((.38-l)/C1(.32,z0(e,U)/13),-3.6,0)}else i?n.passOrRedirect(e,r?.mode||"short",r?.aim):n.give(e,e.x+(uG(e.x)||1)*9,e.z+19*e.dir,16,4.5,_);return n.act(e,_,c?.47:.48,{height:l,foot:e.action?.foot}),e.kick=.32,s&&n.notify("info",c?"Kafa vuru\u015Fu":"Vole"),!0}var{abs:x3,min:lo,max:B3,hypot:Ds,sign:t_}=Math;function o_(n,e){let t=n.ball,o=n.target,s=e.x-t.x,i=e.z-t.z,r=t.vx*t.vx+t.vz*t.vz;if(r<1)return t;let a=pe((s*t.vx+i*t.vz)/r,0,.68);if(o.mode==="loft"||o.mode==="cross"||o.mode==="throw")return t.y>1.44||t.vy>2?o:t;let f=Math.sqrt(r);if(o.mode==="through"&&a>.11){let c=o.x-e.x,D=o.z-e.z,d=lo(1,2.1/B3(.1,Ds(c,D)));return{x:o.x+c*d,z:o.z+D*d}}if(a>.58)return o;let p=B3(0,a-.29/f);return{x:t.x+t.vx*p,z:t.z+t.vz*p}}function n_(n,e,t){let o=z0(n,e),s=lo(1.13,o/(10+o*.59)),i=e.vx*s*(t?.75:.8),r=s*pe(Ds(e.vx,e.vz)+s*3.9,4.4,6.6),a=t?n.dir*Math.sqrt(B3(0,r*r-i*i)):e.vz*s*.79,f=pe(e.x+i,-31.7,31.7),p=pe(e.z+a,-50,50),c=Ds(f-n.x,p-n.z);return{x:f,z:p,pace:pe(9.6+c*.6+(t?1.5:0),11,32),length:c}}function qf(n,e,t,o,s,i=!1){let r=t-n.ball.x,a=o-n.ball.z,f=B3(1,r*r+a*a),p=Math.sqrt(f)/s,c=0;for(let D of n.players){if(D.side===e.side||D.stun||i&&!D.j)continue;let d=D.x-n.ball.x,u=D.z-n.ball.z,U=pe((d*r+u*a)/f,0,1);if(U<.035)continue;let _=U*p,l=lo(_+.09,.32),h=d+D.vx*l,$=u+D.vz*l,w=pe((h*r+$*a)/f,0,1),y=Ds(h-w*r,$-w*a),x=i?.68+.82*_:1.3+B3(0,_-.22)*3.4;c=B3(c,pe(1-(y-.47)/x,0,1))}return c}function $D(n,e,t,o,s){let i=9;for(let r of n.players)r.side!==e.side&&!r.stun&&(i=lo(i,Ds(t-r.x-r.vx*s,o-r.z-r.vz*s)));return i}function lG(n,e){let t=e.dir,o=e.z*t,s=-1/0,i=e.x,r=e.z,a=0;for(let f of[0,-.75,.75,-1.9,1.9]){let p=pe(-e.x/B3(9,52-o),-.68,.68)+f,c=5.2/Ds(1,p),D=e.x+p*c,d=e.z+t*c;if(x3(D)>33||x3(d)>52)continue;let u=$D(n,e,D,d,.42),_=.47*(1-qf(n,e,D,d,9))+.28*lo(1,u/6)+.25*c/5.2-(x3(D)-x3(e.x))*.014+(e.runSide===t_(f)?.06:0);_>s&&(s=_,i=D,r=d,a=t_(f))}return e.runSide=a,{x:i,z:r,pace:s>.57?7.67:6.63,score:s}}function e_(n,e,t,o){let s=t==="shot",i=s?.19:t==="cross"?.17:.118;n.act(e,"prepare",i,{mode:t,target:o,power:s?.46+n.random()*.31:0})}function YP(n,e,t){if(!(n.owner!==e||n.foul||n.dead||e.stun))if(t.mode==="shot"){let o=n.players[11*(1-e.side)],s=52.5-e.dir*o.z,i=52.5-e.dir*e.z,r=s>4.7&&i>11&&i<22?"chip":i<11&&x3(e.x)>2?"driven":"normal";n.shoot(e,t.power,void 0,!1,r)}else n.pass(e,t.target,t.mode)}function _G(n,e,t){let o=e.dir,s=e.z*o,i=52.5-s,r=lG(n,e);if(e.age<.145)return r;let a=$D(n,e,e.x+e.vx*.23,e.z+e.vz*.23,.23),f=pe((5.3-a)/4,0,1),p=x3(e.x)/B3(3,i),c=Ds(i,e.x),D=-1;if(c<26&&p<1.8){let h=lo(qf(n,e,-2.6,o*52.5,27,!0),qf(n,e,2.6,o*52.5,27,!0));D=.94-.023*(c-10)-.24*lo(1,p)-.52*h+.12*f,c<11&&p<.83&&(D+=.23)}let d=x3(e.x)>12&&i<22,u=-1/0,U,_;for(let h of n.players){if(h.side!==e.side||h===e||!h.j||h.stun||h.challenge)continue;let $=z0(h,e);if($>36||$<3.6||h.z*o>B3(0,t,n.ball.z*o)+.04)continue;let w=h.z*o-s,y=h.j>=5&&h.vz*o>1.25&&w>B3(1,$*.28)&&h.z*o<42;for(let x=0;x<=(y?1:0);x++){let B=x===1,P=n_(e,h,B),{x:g,z:m,pace:C,length:T}=P,A=$D(n,e,g,m,.34),W=qf(n,e,g,m,C),X=pe((m*o-s)/14,-1,1),G=pe((29-Ds(52.5-m*o,g))/18,0,1),L=pe((A-a)/5,-1,1),j=pe((x3(e.x)-x3(g))/15,-1,1),R=w<-5&&s<30,q=.3+.37*X+.16*lo(1,A/7)+.29*G+.085*L+.08*f-.53*W-.13*B3(0,(T-19)/17)+j*.11+(h===n.me?.055+n.c.bonds[0]*.001:0)+(B?.062:0)+(h===n.passer&&w>2?.1:0)-(R?.12:0);q>u&&(u=q,U=h,_=B?"through":"short")}}let l=.29+.49*r.score-.17*f-.14*pe((e.age-1.2)/1.6,0,1);if(D>.44&&D>=u-.16&&D>=l-.13)e_(n,e,"shot");else if(d&&e.age>.36&&u<.76){let h=hD(n,e);h&&h.z*o>33&&x3(h.x)<12&&(i<15||f>.41)&&e_(n,e,"cross",h)}return e.action?.kind!=="prepare"&&U&&(u>l||f>.82&&u>.21||e.age>2.85&&u>.16)&&(f>.42||e.age>.32)&&e_(n,e,_,U),r}function JP(n,e,t){if(e.action?.kind!=="prepare"&&(!e.run||n.clock>=e.think)&&(e.run=_G(n,e,t),e.think=n.clock+.108),e.action?.kind==="prepare"){let o=e.action.target||{x:0,z:e.dir*52.5};return{x:o.x,z:o.z,pace:2.15}}return e.run}function hG(n,e,t,o,s){let i=-1/0,r=0,a=e.dir;for(let f of[0,-4.2,4.2,-7.4,7.4]){let p=t+f;if(x3(p)>30.5)continue;let c=a*lo(s,o),D=Ds(p-n.ball.x,c-n.ball.z),d=qf(n,n.owner,p,c,17),u=$D(n,e,p,c,.29),U=lo(6,D-3);for(let l of n.players)l===e||l.side!==e.side||(U=lo(U,Ds(l.x-p,l.z-c)));let _=u*.08+U*.09-d*.84-x3(f)*.064+(f===e.shift?.15:0);_>i&&(r=f,i=_)}return r}function ZP(n,e,t){let o=n.ball,s=e.dir,i=o.z*s,r=-t_(e.ax)*s,a=x3(o.x)>12,f=r*o.x>0,p=-e.ax*s+o.x*.21,c,D=!1;if(e.j>=8)e.j===10?(p=pe(o.x*.29,-6,6),c=lo(46,i+14),D=!0):a&&i>20?(p=f?o.x*.7:r*5.3,c=f?i-3.4:lo(45,i+12),D=!f):(p=r*pe(21-B3(0,i-6)*.48,9,21)+o.x*.09,c=lo(45,i+(f?8.5:13)),D=!f||i>12);else if(e.j===7)p=(o.x>0?-1:1)*6.1+o.x*.18,c=lo(37,i+(a?3.4:7.8));else if(e.j===5||e.j===6)p=r*11+o.x*.27,c=i+(f&&!a?1.8:f?-5:-8);else{let U=x3(e.ax)>15,_=U&&f&&a&&i>1&&n.owner?.j>=5;p=U?r*(_?28:21)+o.x*.1:p,c=_?lo(39,i+7):lo(21,i-(U?14:23)),D=_}let d=n.owner?B3(0,t-1.5,i-.64):47,u=e.j>=5&&e.runZ!=null&&(n.last===e&&!!n.receiver||n.passer===e&&n.owner?.age<1.22);return u?(p=pe(e.runX,-24,24),c=B3(c,lo(45,e.runZ+10)),D=!0):n.owner&&e.j>=5&&((e.scanOwner!==n.owner||n.clock>=e.scan)&&(e.shift=hG(n,e,p,c,d),e.scanOwner=n.owner,e.scan=n.clock+.32),p+=e.shift),c=lo(c,d),{x:pe(p,-30,30),z:s*pe(c,-46,47),burst:D&&(u||i>10||n.owner?.vz*s>1.2)}}var{abs:T1,max:Sj,min:ex,sign:$G,hypot:s_}=Math,Ni=n=>{let e=pe(n,0,1);return e*e*(3-2*e)},x4=(n,e,t)=>n+(e-n)*t;function wG(n,e,t){let o={...n.ball},s=e.dir,i=pe(t*1.022,.19,.36);b1(o,i);let r=o.x-e.x,a=T1(r),f=o.y;if(T1(o.x)>4.48||f>2.89||o.vz*s>=0)return;let p=a<.62&&f>1.91;if(!p&&a<(f<.67?.52:.74))return;let c=p?0:$G(r),D=pe((f-.23)/1.92,0,1),d=p?.83+pe(f-1.94,.08,.49):.31+.86*D,u=p?0:pe(Math.acos(pe((f-d)/1.19,-1,1)),.73,1.51),U=p?0:Math.sin(u)*1.03,_=i-.065,l=p?0:pe(a-U,.12,_*(4.64+pe(c*e.vx,-2,1)*.54)),h=i+(p?.31:.18+.24*D),$=h+(p?.23:.69);e.save={origin:e.x,line:e.z,start:n.clock,side:c,contact:i,land:h,duration:$,hip:d,angle:u,travel:l,target:p?r:c*pe(a-l,.51,U+.04),height:pe(f,.16,2.58)},e.keeper="saving",n.act(e,p?"leap":f<.97?"diveLow":"diveHigh",$)}function wD(n,e,t){let o=e.save,s=n.clock-o.start,{contact:i,land:r,duration:a,side:f}=o,p=Ni(s/.083)*(1-Ni((s-.083)/.11)),c=Ni((s-.044)/(i-.044)),D=pe((s-i)/(r-i),0,1),d=Ni((s-r)/.14),u=Ni((s-r-(f?.17:.04))/(a-r-(f?.17:.04))),U=Ni((s-i-.035)/(r-i+.1)),_=pe((s-.053)/(i-.053),0,1),l=pe((s-i)/(r+.13-i),0,1),h=o.travel*_*_*(1.72-.72*_)+ex(.56,o.travel*.46)*l*(2-l),$=o.origin+f*h,w=o.line+e.dir*(f?.16:.055)*c;e.vx=($-e.x)/t,e.vz=(w-e.z)/t,e.x=$,e.z=w,e.face=e.dir===1?0:Math.PI,o.load=p,o.extend=c,o.rise=u,o.tuck=U,o.roll=x4(o.angle,f?1.53:0,Ni(D))*c*(1-u);let y=x4(.83,o.hip,c)-.11*p;o.y=x4(x4(y,f?.176:.69,D*D),.83,u);let x=c*(1-U);o.handX=o.target*x+f*.35*U*(1-u),o.handY=x4(o.y+.32,o.height,x),f&&(o.handY-=.29*U*(1-u)),o.handZ=.37+.09*c-.13*d+.04*u,s>=a&&(e.save=null,e.vx=e.vz=0,n.owner===e?(e.age=0,e.catchHeight=1.15):e.keeper="ready")}function tx(n,e){let t=n.ball,o=e.dir,s=52.5+t.z*o,i=z0(e,t),r=pe((22-s)/16,0,1),a=Ni((T1(t.x)-6)/9)*r,f=pe(t.x*(.17+.21*r),-3.08,3.08),p=o*x4(-51.2+r*2.17,-51.71,a),c=4.45;if(n.owner===e){if(e.age>.48&&!e.action&&e.keeper==="hold"&&n.act(e,"distribute",.61),e.age>(e.keeper==="hold"?1.08:.67)){let l=null,h=-1/0;for(let $ of n.players){if($.side!==e.side||!$.j||z0($,e)>46)continue;let w=-y1(n.players,e,$)*24-z0(e,$)*.24+($.z-e.z)*o*.17;w>h&&(h=w,l=$)}n.pass(e,l||n.players[e.side*11+2],e.keeper==="hold"?"roll":"short")}return{x:e.x,z:e.z,pace:0}}let D=s<12&&T1(t.x)<ex(12,3.8+s*.81),d=!n.owner&&n.receiver&&n.target?.mode==="cross";e.keeper=s<27?"ready":"idle";let u=!n.owner&&n.last?.side!==e.side&&t.vz*o<-.5&&s<26,U=u?-s/(o*t.vz):1/0,_=U<.86&&T1(t.x+U*(t.vx-.5*t.spin*t.vz*U))<3.84;if(u&&(n.shot||_)){let l=(e.z+e.dir*.56-t.z)/t.vz,h=t.x+l*t.vx-.5*t.spin*t.vz*l*l;p=e.z,n.flightTime<.159?(f=e.x,c=0):e.z*o>-51.5&&(l<0||t.y+t.vy*l-4.905*l*l>2.52)?(f=pe(t.x+t.vx*U,-3.25,3.25),p=-51.95*o,c=4.8):(f=pe(h*.71,-2.72,2.72),c=2.34,l>.042&&l<.356&&!e.action&&wG(n,e,l))}else if(d&&s<9&&T1(t.x)<7&&t.vy<0)e.keeper="claim",f=pe(t.x+t.vx*.17,-5,5),p=pe(t.z,-51,51),c=5.9,i<2.7&&t.y>1.65&&!e.action&&n.act(e,"leap",.59);else if(D&&(!n.owner||n.owner.side!==e.side)){e.keeper="rush";let l=!n.owner&&n.rebound?pe(i/8,.12,.32):0,h=t.x+t.vx*l,$=52.5+(t.z+t.vz*l)*o;f=pe(h*(l?.94:.78),-5.8,5.8),p=o*(-52.5+pe($-.8,1,6.48)),c=6.38,i<2.26&&t.y<.8&&!e.action&&n.act(e,"smother",.56)}return{x:f,z:p,pace:c}}function i_(n,e){let t=n.ball.y;n.take(e),e.keeper="hold",e.catchHeight=pe(t,.33,1.95),e.face=e.dir<0?Math.PI:0,e.save||n.act(e,t>1.74?"highCatch":t<.71?"scoop":"catch",.46),n.notify("nearMiss")}function ox(n,e){let t=n.ball;if(e.save){let i=e.save;t.x=e.x+i.handX,t.y=i.handY,t.z=e.z+e.dir*i.handZ,t.vx=t.vz=t.vy=0;return}let o=pe(e.age/.44,0,1),s=pe((e.age-.63)/.45,0,1);t.x=e.x,t.z=e.z+e.dir*(.38+.17*s),t.y=e.catchHeight+(1.18-e.catchHeight)*o*o*(3-2*o)-.64*s,t.vx=t.vz=t.vy=0}function r_(n,e){let t=e.x-n.x,s=(e.z-n.z)*n.dir;if(e.z*n.dir>-36||T1(e.x)>20.16||s<-.17)return!1;if(n.save){let r=n.save;if(s_(t-r.handX,e.y-r.handY,s-r.handZ)<.285)return!0;let a=r.side*Math.sin(r.roll),f=Math.cos(r.roll),p=pe(a*t+f*(e.y-r.y),0,.61);return s_(t-a*p,e.y-r.y-f*p,s-.09)<.335}if(e.y>(n.action?.kind==="leap"?2.47:2.01))return!1;let i=n.keeper==="rush";return s_(t,s-.32)<(i?.79:e.y>1.7?.52:.61)}var{max:yD,min:B4,abs:rn,hypot:a3,sign:an}=Math,nx=()=>({possession:0,attempts:0,passes:0,shots:0,saves:0,tackles:0,fouls:0});function sx(n,e,t,o,s=14){let i=Math.atan2(e,t)-n.face;n.face+=Math.atan2(Math.sin(i),Math.cos(i))*(1-Math.exp(-o*s))}var yG=[[0,50],[-24,31],[-9,34],[9,34],[24,31],[-15,17],[14,17],[0,11],[-21,6],[21,6],[0,.4]],bD=class{constructor(e,t,o=125,s=!1,i=Math.random){this.random=i,this.c=e,this.notify=t,this.foe=N3(e),this.seconds=o,this.fitness=s?100:vs(e),this.start=s||Aa(e)?0:57,this.stamina=this.fitness,this.time=0,this.clock=0,this.minute=this.start,this.cam=0,this.officials=VP(),this.players=[],this.keys={},this.result={score:[0,0],teams:[nx(),nx()],goals:0,assists:0,passes:0,note:6},this.pitch=EP(e),this.ball={x:0,z:0,y:.125,vx:0,vz:0,vy:0,spin:0,dip:0,pitch:this.pitch},this.elapsed=0,this.contenders=[],this.block=0,this.charge=0,this.skill=0,this.last=null,this.celebrate=0,this.hold=.72;for(let r=0;r<2;r++)for(let a=0;a<11;a++){let[f,p]=yG[a],c=r?1:-1;this.players.push({side:r,j:a,dir:c,x:-f*c,z:-p*c,vx:0,vz:0,face:r?0:Math.PI,ax:f,az:p,age:0,kick:0,stun:0,save:null})}this.me=this.players[[10,8,7][e.role]],this.reset(0),this.awaiting=!0}act(e,t,o,s){e.action={kind:t,start:this.clock,duration:o,...s}}isOffside(e){return this.offside?.includes(e)?(If(this,"offside",1-e.side,e.x,e.z),!0):!1}reset(e){this.celebrate=0,this.netImpact=this.tactics=this.foul=this.dead=this.offside=null;for(let o of this.officials)o.signal=null;for(let o of this.players)o.action=o.challenge=o.save=o.mark=o.scanOwner=null,o.runZ=o.protect=null,o.bank=o.brake=o.bump=o.trap=0,o.fatigue??(o.fatigue=0),o.recover=0,o.keeper=o.j?null:"idle",o.x=-o.ax*o.dir,o.z=-o.az*o.dir,o.face=o.side?0:Math.PI,o.vx=o.vz=o.kick=o.stun=0;if(!e&&this.me.j!==10){let o=this.players[10];o.x=this.me.x,o.z=this.me.z,this.me.x=0,this.me.z=.4}let t=e?this.players[21]:this.me;for(let o of this.players)o!==t&&a3(o.x,o.z)<9.15&&(o.z=-o.dir*9.6);this.last=this.passer=this.queued=null,this.take(t),Object.assign(this.ball,{x:0,z:0,y:.12,vx:0,vz:0}),this.hold=.76,this.block=.5,this.charge=0,this.skill=0}key(e,t){if(this.over||this.foul||this.celebrate>0){t||(this.keys[e]=!1);return}if(t&&this.awaiting&&["KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyX","KeyU","KeyO","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&(this.awaiting=!1,this.hold=0),this.dead&&e!=="KeyC"){if(this.dead.run==null){let o=e==="KeyK"||e==="Space",s={KeyJ:"short",KeyX:"short",KeyO:"loft",KeyU:"through"}[e];this.owner===this.me?(t&&s&&Mf(this,s),t&&o&&!this.keys[e]&&(this.charge=.06),!t&&o&&this.charge&&Mf(this,"shot",this.charge)):t&&s&&this.owner.side===0&&(this.dead.request=!0)}this.keys[e]=t;return}t&&!this.keys[e]&&(e==="KeyF"&&jf(this,this.me,!0),(e==="KeyJ"||e==="KeyX")&&this.passOrCall(),e==="KeyU"&&this.passOrCall("through"),e==="KeyO"&&this.passOrCall("loft"),(e==="KeyK"||e==="Space")&&(this.owner===this.me?this.charge=.05:this.receiver===this.me||!this.owner&&this.ball.y>.47&&z0(this.me,this.ball)<13?this.queue("shot"):this.tackle()),e==="KeyL"&&this.skill<=0&&this.stamina>8&&(this.skill=1.44,this.stamina-=6,this.feint=an(this.input().x)||1,this.owner===this.me&&(this.block=.31)),e==="KeyC"&&(this.cam=1-this.cam)),!t&&(e==="Space"||e==="KeyK")&&this.charge&&(this.owner===this.me&&this.shoot(this.me,this.charge),this.charge=0),this.keys[e]=t}input(){let e=this.keys,t=+!!(e.KeyD||e.ArrowRight)-+!!(e.KeyA||e.ArrowLeft),o=+!!(e.KeyS||e.ArrowDown)-+!!(e.KeyW||e.ArrowUp),s=a3(t,o)||1;return this.cam?{x:o/s,z:-t/s}:{x:t/s,z:o/s}}queue(e){this.queued={mode:e,until:this.clock+.81,aim:this.input(),placed:!!this.keys.KeyQ,style:this.shotStyle()}}controlPose(e){let t=this.ball,o=(t.x-e.x)*Math.cos(e.face)-(t.z-e.z)*Math.sin(e.face)>0?1:-1;this.act(e,"control",.245,{foot:o,height:t.y}),e.stride=o===1?0:1}take(e,t=!0){this.offside=null;let o=t&&e.j&&this.last&&this.last!==e&&!this.shot,s=t&&e===this.me&&this.receiver===e&&this.queued;this.queued=null,(e.side!==this.last?.side||this.shot||this.rebound)&&(this.passer=null),this.charge=0,this.receiver&&this.last&&e!==this.last&&e.side===this.last.side&&!this.shot&&!this.rebound&&(this.passer=this.last,this.result.teams[e.side].passes++,this.last===this.me&&(this.result.passes++,this.result.note+=.16)),e.run=null,e.runSide=0,this.owner=e,e.age=0,e.stride=0,this.last=null,this.receiver=null,this.shot=!1,this.block=.34,this.lastTouch=e,this.rebound=null,this.restart=null;let i=this.ball,r=a3(i.vx,i.vz);if(e.trap=0,o&&r>3.2?(this.controlPose(e),SP(e,i,e===this.me?this.c.stats[3]/100:.67)):(i.vx*=.17,i.vz*=.17,i.vy=0),i.spin=i.dip=0,s&&s.until>=this.clock){let{mode:a,aim:f,placed:p}=s;a==="shot"?this.shoot(e,.61,f,p,s.style):this.pass(e,Kf(this.players,e,f,a),a)}}give(e,t,o,s,i=0,r="pass"){this.offside=vP(this,e),e.runX=e.x+(e.x>t?1:-1)*2.7,e.runZ=e.z*e.dir,e.j||(e.keeper="ready");let a=this.ball,f=t-a.x,p=o-a.z,c=a3(f,p)||1;if(r!=="slide"){let D=(a.x-e.x)*p-(a.z-e.z)*f>.055*c?1:-1;this.act(e,r,r==="shot"?.45:.34,{height:a.y,foot:D,x:a.x,z:a.z})}e.face=Math.atan2(f,p),e.kick=.38,Object.assign(a,{vx:s*f/c,vz:s*p/c,vy:i,spin:0,dip:0}),this.owner=null,this.receiver=null,this.shot=!1,this.last=this.lastTouch=e,this.block=.14,this.restart=null,this.charge=0,this.flightTime=0,r!=="throwRelease"&&r!=="roll"&&r!=="punch"&&this.notify("kick")}pass(e,t,o="short"){if(!t)return;if(this.result.teams[e.side].attempts++,o==="cross"||o==="throw"||o==="roll"){let u=o==="cross",U=o==="roll",_=u?pe(t.x*.58,-6.6,6.6):t.x,l=u?pe(t.z*e.dir+3.1,39.8,47.6)*e.dir:t.z,h=a3(_-this.ball.x,l-this.ball.z),$=u?pe(h/19,1.05,1.92):pe(h/14,.68,1.46),w=U?.48:u?.12:1.97;this.ball.y=w;let y=4.905*$+((u?1.67:.31)-w)/$;this.give(e,_,l,B4(31,h/$*1.09),y,u?"cross":U?"roll":"throwRelease"),this.receiver=t,this.target={x:_,z:l,mode:o};return}let s=o==="through",i=o==="loft",{x:r,z:a,length:f,pace:p}=n_(e,t,s),c=(e===this.me?(100-this.c.stats[2])*.018:.61)*B4(1,f/16),D=pe(r+c*(this.random()-.5),-32.9,32.9),d=pe(.65+f*.034,.94,2.16);this.give(e,D,a,i?f/d*1.12:p,i?4.905*d:.26,i?"loft":s?"through":"pass"),this.receiver=t,this.target={x:D,z:a,mode:o}}passOrRedirect(e,t,o){let s=t==="loft"&&e.z*e.dir>21&&rn(e.x)>12,i=s?hD(this,e):Kf(this.players,e,o||{x:0,z:e.dir},t);this.pass(e,i,s?"cross":t)}passOrCall(e="short"){let t=this.owner;if(this.receiver===this.me){this.queue(e);return}if(!t||t.side){this.tackle();return}if(t!==this.me){if(t.keeper==="hold")return;this.pass(t,this.me,e==="loft"&&t.z*t.dir>21&&rn(t.x)>12?"cross":e),this.notify("info","Pas istedin");return}this.passOrRedirect(t,e,this.input())}shotStyle(){return this.keys.KeyV?"chip":this.keys.KeyZ?"driven":"normal"}shoot(e,t,o=this.input(),s=this.keys.KeyQ,i=e===this.me?this.shotStyle():"normal"){this.result.teams[e.side].shots++;let r=rn(e.z-e.dir*52.5),a=e===this.me,f=a?(105-this.c.stats[1])*.021+(100-this.fitness)*.014:1.5,p=this.players[11*(1-e.side)],c=i==="chip",D=i==="driven",d=a&&s&&!D&&!c,u=a?o.x:0,U=rn(p.x)>.36?-an(p.x):-an(e.x),_=an(u)||U||(this.random()>.5?1:-1),l=_*(c?1.34:d?3.03:u?2.84:a?2.13:2.04+this.random()*.93),h=this.players.some(g=>g.side!==e.side&&z0(g,e)<1.65),$=(this.random()-.5)*f*(1+r*.029)*(h?1.42:1)*(d?.55:1),w=c?pe(a3(r,l-e.x)/1.39,8.5,22):D?20+t*13:(d?16:18)+t*(d?10:15),y=a3(r,l-e.x)/w,x=d?_*.47:0,B=x*B4(y,1.3)*r*.44,P=c?pe(y*5.25+.29+t*.91,4.1,9.3):D?.55+t*1.31:pe(y*4.94+(t-.33)*2.8+yD(0,t-.84)*7,.4,8.7);this.give(e,l+$+e.dir*B,e.dir*52.5,w,P,"shot"),r<29&&this.notify("attack"),this.ball.spin=x,this.ball.dip=D?2.9:c?-.42:d?.21:.81*t,e.action.style=i,this.shot=!0}tackle(){jf(this,this.me,!1)}move(e,t,o,s,i,r=null){let a=e===this.me,f=a?pe((25-this.stamina)/25,0,1):e.fatigue;CP(e,t,o,s*(1-f*.105),i,this.pitch.traction*(1-f*.11),a),!e.kick&&(r?sx(e,r.x-e.x,r.z-e.z,i,17):a3(e.vx,e.vz)>.43&&sx(e,e.vx,e.vz,i))}update(e){for(this.elapsed+=e;this.elapsed+1e-10>=1/120;)this.elapsed-=1/120,this.step(1/120)}goalStep(e){this.celebrate-=e;let t=this.ball,o=this.celebrant,s=this.clock-this.goalTime;b1(t,e,!0),LP(this,e);for(let i of this.players){if(i.save){wD(this,i,e);continue}i.kick=yD(0,i.kick-e),i.bump*=Math.exp(-e*8);let r=i.side===this.goalSide&&i.j&&s>.17+i.j*.009;if(r&&i===o){let a=24*this.goalFlank-i.x,f=i.dir*43-i.z;this.move(i,a,f,B4(4.35,a3(a,f)*1.6),e)}else if(r&&z0(i,o)<18){let a=o.x-i.x,f=o.z-i.z;this.move(i,a,f,pe((a3(a,f)-1.3)*2,0,5.8),e,o)}else this.move(i,0,0,0,e,s>.12?t:null)}for(let i=0;i<22;i++)for(let r=i+1;r<22;r++)Ml(this.players[i],this.players[r]);this.celebrate<=0&&this.reset(1-this.goalSide)}step(e){if(this.over||(this.clock+=e,this.awaiting))return;for(let l of this.players)if(l.action&&this.clock>=l.action.start+l.action.duration){let h=l.action;l.action=null,h.kind==="prepare"&&this.celebrate<=0&&YP(this,l,h)}if(XP(this,e),this.foul){qP(this,e);return}if(this.dead){QP(this,e);return}if(this.celebrate>0){this.goalStep(e);return}if(this.hold>0){this.hold-=e;return}if(this.time+=e,this.minute=this.start+this.time/this.seconds*90,this.minute>=90){this.over=!0,this.minute=90;let l=this.result;l.note=pe(l.note+(l.score[0]>l.score[1]?.52:-.17),3,10),this.notify("end",l);return}let t=this.ball,o=this.me,s=this.owner;s&&(this.result.teams[s.side].possession+=e);let i=(s||this.last)?.side;this.skill-=e,this.block-=e,this.charge&&(this.charge+=e*1.2,this.charge>=1&&(s===o&&this.shoot(o,1),this.charge=0,s=this.owner));let r=this.input(),a=(this.keys.ShiftLeft||this.keys.ShiftRight)&&this.stamina>1,f=this.keys.KeyE&&s===o,p=a&&!f&&(r.x||r.z);this.stamina=pe(this.stamina+e*(p?-(4.9+(100-this.fitness)*.049):2.3+this.c.stats[4]*.039),0,Math.max(24,this.fitness));let c=(3.4+this.c.stats[0]*.028)*(p?1.51:1)*(.84+this.fitness*.0019)*(this.skill>1.16?1.22:1)*(this.charge?.66:1)*(f?.56:1),D=i==null?0:g1(this.players,i?1:-1),d=HP(this);for(let l of this.players){if(l.kick=yD(0,l.kick-e),l.stun=yD(0,l.stun-e),l.age+=e,l.bump*=Math.exp(-e*8),l.protect=l===s&&l.j&&(l!==o||f)?TP(this,l):null,l!==o&&l.j){let m=pe((a3(l.vx,l.vz)-5.4)/2.3,0,1);l.fatigue=pe(l.fatigue+e*(m*.059-.019),0,1)}if(l.save){wD(this,l,e);continue}if(l.challenge){if(jP(this,l,e),this.foul)return;continue}if(l.stun>0){this.move(l,0,0,0,e);continue}if(l===o){if(!r.x&&!r.z&&this.receiver===l&&this.flightTime<1.65){let m=o_(this,l);this.move(l,m.x-l.x,m.z-l.z,B4(6,z0(l,m)*4),e,z0(l,m)<1.7?t:null)}else{let m=l.protect;this.move(o,r.x,r.z,c,e,m?{x:2*l.x-m.x,z:2*l.z-m.z}:null)}continue}let h=l.side===i,$=d.chase[l.side],w,y,x=!1,B=5.48+(l.side?(E0[this.foe][4]-70)*.035:this.c.bonds[2]*.006);if(l.j)if(l===this.owner){let m=JP(this,l,D);w=m.x,y=m.z,B=m.pace}else if(!s&&this.receiver===l&&this.flightTime<1.74){let m=o_(this,l);w=m.x,y=m.z,B+=1.92}else if(!s&&$.player===l)w=$.x,y=$.z,B+=1.78;else if(h){let m=ZP(this,l,D);w=m.x,y=m.z,m.burst&&(B+=1.15)}else{if(d.press===l&&s?.j&&this.block<=0&&l.recover<=this.clock&&this.owner===s&&(MP(this,l,s),l.challenge))continue;let m=AP(this,l,d,B);w=m.x,y=m.z,B=m.pace,x=m.watch}else{let m=tx(this,l);if(l.save){wD(this,l,e);continue}w=m.x,y=m.z,B=m.pace}let P=a3(w-l.x,y-l.z);x=x||l!==this.owner&&(!l.j||P<.83||this.receiver===l&&P<1.7),l.j&&x&&a3(l.vx,l.vz)>4&&(t.x-l.x)*l.vx+(t.z-l.z)*l.vz<0&&(x=!1);let g=l.action?.kind==="prepare"?{x:w,z:y}:x?t:null;this.move(l,w-l.x,y-l.z,B4(B,P*3),e,g)}for(let l=0;l<22;l++)for(let h=l+1;h<22;h++)Ml(this.players[l],this.players[h]);if(this.owner){let l=this.owner,h=l===o,$=h?this.c.stats[3]/100:.67;if(!l.j&&l.keeper==="hold"){ox(this,l);return}let w=h&&this.skill>.93?this.feint*Math.sin((1.44-this.skill)*12.32):0;if(mP(t,l,e,$,w,h&&f)&&h&&a3(l.vx,l.vz)>2&&this.notify("touch"),rn(t.z)>52.62||rn(t.x)>34.12){this.out();return}let x=this.players[11*(1-l.side)];l.j&&this.block<0&&r_(x,t)&&(i_(this,x),h&&this.notify("info","Kaleci topu ald\u0131"));return}if(this.flightTime+=e,b1(t,e)&&(this.notify("post"),this.notify("nearMiss")),rn(t.z)>52.62||rn(t.x)>34.12){this.out();return}let u=a3(t.vx,t.vz),U=this.contenders;U.length=0;let _=t.y>=.53;for(let l of this.players)l.stun||l.challenge||l===this.last&&this.block>-.23||l===this.rebound&&this.block>0||(l.ballGap=z0(l,t),_&&(l.ballClosing=l.ballGap>.001?((t.x-l.x)*(l.vx-t.vx)+(t.z-l.z)*(l.vz-t.vz))/l.ballGap:0),l.ballGap<=5.8&&U.push(l));U.length>1&&U.sort((l,h)=>{let $=l.ballGap-h.ballGap;if(!_||rn($)>.025)return $;let w=h.ballClosing-l.ballClosing;return rn(w)>.05?w:+(l.side===this.last?.side)-+(h.side===this.last?.side)});for(let l of U){let h=!l.j,$=l.ballGap;if(!h&&NP(this,l,$))return;let w=h&&r_(l,t)&&this.last?.side!==l.side,y=l.action?.kind==="wallJump";if(!w&&h&&(l.save||this.shot&&this.last?.side!==l.side))continue;let x=this.shot&&!h,B=y?.54:x?.44:l===this.receiver?.75:.61;if(!w&&($>B||t.y>(y?2.08:x?1.73:1.18)))continue;if(this.isOffside(l))return;if(w&&!this.shot&&t.y>1.63&&this.players.some(g=>g.side!==l.side&&z0(g,t)<1.63)){this.give(l,l.x+(an(t.x)||1)*9,l.z+17*l.dir,14,4.45,"punch"),this.notify("block"),this.notify("nearMiss");return}if(this.shot&&h&&w&&this.result.teams[l.side].saves++,this.shot&&u>17&&(!h||u>25||l.save&&u>19||$>1.23)){if(this.lastTouch=this.rebound=l,this.block=.29,this.receiver=null,this.shot=!1,GP(t,l,w),!l.save){let g=(t.x-l.x)*Math.cos(l.face)-(t.z-l.z)*Math.sin(l.face);this.act(l,h?"parry":"block",.43,{height:t.y,foot:g>0?1:-1,x:t.x,z:t.z})}this.notify("block"),this.notify("nearMiss"),this.notify("info",h?"Kaleci \xE7eldi":"Savunmadan d\xF6nd\xFC");return}let P=l===o&&this.receiver===l&&this.queued?.until>=this.clock;if(!h&&!this.shot&&!P&&OP(l,t,l===o?this.c.stats[3]/100:.67,this.receiver===l,l===o&&this.keys.KeyE)){this.controlPose(l),this.receiver=this.queued=this.passer=null,this.lastTouch=this.rebound=l,this.block=.145,this.notify("touch");return}h&&this.shot&&this.notify("info","Kaleci kurtard\u0131"),w?i_(this,l):this.take(l);return}}out(){let e=this.ball,t=rn(e.z)>52.62,o=e.z<0?0:1,s=this.lastTouch,i=this.last&&s===this.last&&this.receiver&&this.target?.mode==="throw";if(t&&!i&&rn(e.x)<3.66&&e.y<2.44){this.result.score[o]++,this.scorer=this.last||s,this.goalSide=o,this.celebrate=2.38,this.goalTime=this.clock,this.celebrant=this.scorer.side===o?this.scorer:this.players[11*o+10],this.goalFlank=an(this.celebrant.x)||an(e.x)||1,this.charge=0,this.queued=null;for(let D of this.players)D.challenge=D.protect=null;this.scorer===this.me&&o===0&&(this.result.goals++,this.result.note+=1.54),this.passer===this.me&&this.scorer!==this.me&&o===0&&(this.result.assists++,this.result.note+=1.14),this.notify("goal",o);return}let r=1-s.side,a=t&&r===o,f=a?"corner":t?"goalKick":"throw",p=a?(an(e.x)||1)*33.58:t?an(e.x)*5.5:an(e.x)*33.64,c=a?an(e.z)*52.04:t?an(e.z)*47:pe(e.z,-51,51);If(this,f,r,p,c)}};function ix(n){let e=Ei("turf",33,49,!1,13425590);if(ze&&(e.roughness=.78,e.bumpMap=e.map,e.bumpScale=.006),e.onBeforeCompile=p=>{p.vertexShader=`varying vec2 vField;
`+p.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vField=(modelMatrix*vec4(position,1.)).xz;
  `),p.fragmentShader=`varying vec2 vField;
`+p.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    vec2 pitchUV=vField/vec2(68.,105.);
    float cut=sin((vField.y+.003)*.5983986);
    float blade=smoothstep(-.09,.09,cut);
    vec3 growth=texture2D(map,vField.yx*.0221).rgb;
    float wear=exp(-abs(abs(vField.y)-48.)*.32-abs(vField.x)*.143);
    float scuff=sin(vField.y*2.4)*.012+sin(vField.x*.903)*.012;
    diffuseColor.rgb*=.79+.27*blade+scuff;
    diffuseColor.rgb*=.86+growth.g*.68;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.206,.157,.066),wear*clamp(.76-growth.g,0.,.53));
  `)},ke(n,96,140,0,-.01,0,e),!ze)return null;let t=ze===2?61e3:29e3,o=new Float32Array(t*9),s=new Float32Array(t*9),i=new Float32Array(t*6);for(let p=0;p<t;p++){let c=14*(te(p*3+11)-.5),D=14*(te(p*3+97)-.5),d=.015+te(p*5)*.023,u=.004+te(p+19)*.006,U=p*9;i.set([c,D,c,D,c,D],p*6),o.set([c-u,-.012,D,c+u,-.012,D+.005,c+u*.6,d,D+.014],U);let _=.51+.55*te(p*7);s.set([.024,.089,.018,.019,.104,.016,.087*_,.307*_,.039*_],U)}let r=new H.BufferGeometry;r.setAttribute("position",new H.BufferAttribute(o,3)),r.setAttribute("color",new H.BufferAttribute(s,3)),r.setAttribute("anchor",new H.BufferAttribute(i,2));let a=new H.ShaderMaterial({uniforms:{center:{value:new H.Vector2}},vertexColors:!0,side:H.DoubleSide,vertexShader:`
   uniform vec2 center;
   attribute vec2 anchor;
   varying vec3 green;
   void main(){
    vec3 w=position;
    vec2 offset=14.*floor((center-anchor+7.)/14.);
    w.xz+=offset;
    float blend=1.-smoothstep(.85,6.94,length(anchor+offset-center));
    w.y=mix(-.018,w.y,blend);
    green=color*(.95+.15*sign(sin(w.z*.5983986)));
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
   }`,fragmentShader:`
   varying vec3 green;
   void main(){
    gl_FragColor=vec4(green,1.);
    #include <colorspace_fragment>
   }`}),f=new H.Mesh(r,a);return f.frustumCulled=!1,Qe.add(f),f}function rx(n,e,t){let s=[],i=[];for(let f=0;f<470;f++){let p=te(f+16)*2.97,c=p%1*6.8+Math.floor(p)*7.46+3.44,D=-t-7.2-Math.floor(p)*6.3-(p%1-.5)*6.1+.24;s.push((te(f+5)-.5)*e,c,D),i.push(te(f+27))}let r=new H.BufferGeometry;r.setAttribute("position",new H.Float32BufferAttribute(s,3)),r.setAttribute("speed",new H.Float32BufferAttribute(i,1));let a=new H.ShaderMaterial({transparent:!0,depthWrite:!1,blending:H.AdditiveBlending,uniforms:{clock:{value:0}},vertexShader:`
   uniform float clock;
   attribute float speed;
   varying float luminosity;
   void main(){
    luminosity=.08+pow(max(0.,sin(speed*742.+clock*(.52+2.*speed))),78.);
    gl_PointSize=1.3+luminosity*4.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying float luminosity;
   void main(){
    gl_FragColor=vec4(1.3,1.73,2.,(1.-smoothstep(.0,.48,length(gl_PointCoord-.5)))*luminosity);
   }`});return n.add(new H.Points(r,a)),a.uniforms.clock}function ax(n,e,t,o){let s=[],i=[],r=[],a=["#e1d6c2","#626f80","#20304a","#295671","#983c42","#193d68","#a8a299","#223249","#e6ba64","#8d9da5"].map(u=>new H.Color(u));for(let u=0;u<3;u++){let U=e+14*u;for(let _=0;_<11;_++){let l=3.11+u*7.46+_*.639,h=-t-3.933-u*6.3-_*.622;b(n,U,.684,.729,0,l-.348,h,_%3?"#243447":"#182538");let $=Math.floor(U/.582);for(let w=0;w<$;w++){let y=o*82319+u*7601+_*331+w;if((w+4)%23<2||te(y+124)<.058)continue;let x=(w-($-1)*.5)*.582;s.push(x+.067*te(y+7),l+.486+.153*te(y+88),h+.036);let B=a[Math.floor(te(y*7)*a.length)],P=(.25+te(y*3)*.55)*(1-u*.17);i.push(B.r*P,B.g*P,B.b*P),r.push(te(2*y))}}}let f=new H.BufferGeometry;f.setAttribute("position",new H.Float32BufferAttribute(s,3)),f.setAttribute("color",new H.Float32BufferAttribute(i,3)),f.setAttribute("seed",new H.Float32BufferAttribute(r,1));let p={clock:{value:0},pixels:{value:675}},c=new H.ShaderMaterial({uniforms:p,vertexColors:!0,vertexShader:`
   attribute float seed;
   uniform float clock,pixels;
   varying vec3 shirt;
   varying float tone;
   void main(){
    vec3 p=position;
    p.y+=.081*sin(2.3*clock+seed*18.);
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp(pixels*projectionMatrix[1][1]*.574/max(.01,-v.z),1.,28.);
    shirt=color;
    tone=seed;
   }`,fragmentShader:`
   varying vec3 shirt;
   varying float tone;
   void main(){
    vec2 p=gl_PointCoord-vec2(.5,.22);
    float head=length(p);
    float shoulder=length((p-vec2(0.,.52))*vec2(2.92,2.05));
    if(head>.177&&shoulder>1.)discard;
    vec3 skin=vec3(.38,.216,.137)*(.35+.76*tone);
    vec3 c=head<.177?(p.y<-.063?skin*.23:skin):shirt*(1.-.58*shoulder);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),D=new H.Points(f,c),d=new H.Vector2;return D.onBeforeRender=u=>{p.pixels.value=u.getRenderTarget()?.height||u.getDrawingBufferSize(d).y},n.add(D),p.clock}var{min:O1,max:ds,sin:m3,cos:S1,abs:Nf,hypot:PD}=Math,fn=n=>m3(E*pe(n,0,1)),g3=new H.Vector3,ai=new H.Vector3,Yf=["L","R"];function a_(n,e,t,o,s,i){g3.set(t,o,s),n.root.worldToLocal(g3);let r=pe(g3.x+e*.035,-.44,.44),a=pe(g3.y,.104,.54);n.plantFoot(e,r,a,pe(g3.z-.205,-.28,.59),.09,i)}function bG(n,e,t,o){let{bones:s,aim:i,tilt:r,root:a}=n,f=e.save,p=e.dir*f.side,c=p*f.roll,D=m3(c),d=S1(c),u=f.extend*(1-f.rise),U=f.tuck*(1-f.rise),_=U*m3(f.rise*E);n.pivot||(n.pivot=K(a),n.pivot.add(n.actor));let l=n.pivot;s.LThigh.getWorldPosition(g3),s.RThigh.getWorldPosition(ai),a.worldToLocal(g3.lerp(ai,.5)),l.rotation.set(.19*u+.29*U,-.31*D*U,-c,"ZXY"),l.position.set(0,f.y,0).sub(g3.applyQuaternion(l.quaternion)),r(s.Spine1,.22*(1-u)+.13*U,.06*D,0),r(s.Head,-.09+.24*U,.29*D,.14*D);for(let $ of Yf){let w=$==="L"?1:-1,y=w===-p,x=s[$+"Thigh"],B=s[$+"Calf"],P=s[$+"Foot"],g=w*(.31*(1-u)+(y?.28:.04)*u),m=.43+.46*f.load+.83*_,C=f.side?(y?.33:-.14)*u+.38*U:(w===1?1.42:-.34)*u,T=D*(y?.54:.96);i(x,B,g*d-T,-d-g*D+.1*u+(!f.side&&w===1?.44*u:0),m*(1-u)+C+.5*_),i(B,P,.16*w*d-T,-d+(y?.35:.21)*u-.52*U,-m-(y?.74:.12)*u-.78*_),i(P,s[$+"Toe0"],w*.1*d-.46*D,-.59*d+.06*u,1)}let h=0;for(let $ of Yf)for(let w of["Foot","Toe0","Calf","UpperArm"])h=ds(h,(w==="Toe0"?.032:w==="UpperArm"?.083:.088)-s[$+w].getWorldPosition(ai).y);l.position.y+=h;for(let $ of Yf){let w=$==="L"?1:-1,y=s[$+"UpperArm"],x=s[$+"Forearm"],B=s[$+"Hand"],P=t?0:1-f.extend+f.rise,g=.114+P*.21,m=!t&&w===p?U:0;g3.set(f.handX*e.dir+w*g*d,ds(.07,f.handY-w*D*g-.21*m-.16*P),f.handZ+.12*m);let C=w===p;n.reach(y,x,B,C?-w:w,a.localToWorld(g3),1,.012,.64*u,.48,C?-.98+1.12*Nf(D):-1)}t&&(s.LHand.getWorldPosition(o.position),s.RHand.getWorldPosition(ai),o.position.lerp(ai,.5),o.position.z+=.06*e.dir,o.position.y=ds(.14,o.position.y))}function fx(n,e,t,o){if(!n.bones){if(!e.j){let we=n.body.parent,M=e.save;we.rotation.z=M?-e.dir*M.side*M.roll:0,M&&(we.position.y=ds(M.y,.96*S1(M.roll)))}return}let{bones:s,aim:i,actor:r,tilt:a}=n,f=e.action,p=f?.kind,c=f?pe((t.clock-f.start)/f.duration,0,1):0,D=O1(1,(1-c)*4.4),d=fn(c),u=t.dead?.taker===e&&t.restart==="throw",U=t.dead?.wall.includes(e),_=t.owner===e&&e.keeper==="hold"&&!t.dead;if(e.save){bG(n,e,_,o);return}if(t.celebrate>0&&!p){let we=pe((t.clock-t.goalTime-.16)/.38,0,1);if(e.side===t.goalSide){let M=e===t.celebrant;if(M||PD(e.x-t.celebrant.x,e.z-t.celebrant.z)<12){let I=fn((t.clock-t.goalTime-.91)/.78);a(s.Spine1,-.14*we,0,.09*we*m3(t.clock*7)),a(n.head,-.1*we,.29*we*m3(t.clock*4),0);for(let k of Yf){let De=k==="L"?1:-1,ae=M?.14+.81*I:.49;i(s[k+"UpperArm"],s[k+"Forearm"],De,ae,-.29,we),i(s[k+"Forearm"],s[k+"Hand"],De*.79,ae+I,.32,we)}}}else a(s.Spine1,.14*we,0,0),a(n.head,.35*we,0,0);return}let l=p==="riseHeader",h=p==="header"||l,$=p==="leap"||p==="wallJump",w=p==="prepare",y=p==="control",x=p==="shot",B=p==="lostBalance",P=p==="block",g=t.owner&&t.owner.side!==e.side,m=e===t.me&&e===t.owner&&t.skill>.93&&!t.dead?fn((1.44-t.skill)/.51):0,C=w?fn(c*.84):0,T=PD(e.vx,e.vz),A=e.j&&!p&&e!==t.owner&&!t.dead,W=e.j&&t.owner===e&&!t.dead&&!t.foul&&!t.celebrate,X=W&&e.protect&&!w,G=f?.foot||-1;if(e.j&&!U&&!t.dead&&!p){let we=e.brake*.084;r.position.y-=we,r.position.x+=e.bank*.042,a(s.Spine1,-e.brake*.16,0,-e.bank*.24-e.bump*.36),a(n.head,e.brake*.12,0,e.bank*.11)}if(X){let we=e.protect,M=Math.sign((we.x-e.x)*S1(e.face)-(we.z-e.z)*m3(e.face))||1;r.position.y-=.081,a(s.Spine1,.21,.4*M,-.12*M),a(n.head,-.14,.24*M,0)}let L=A&&g&&PD(e.x-t.ball.x,e.z-t.ball.z)<(t.tactics?.cover===e?6:3.7)&&T<4;if(A){let we=Math.atan2(t.ball.x-e.x,t.ball.z-e.z)-e.face;a(n.head,0,m3(we)*(T>4?.28:.52),0)}let j=!e.j&&e.keeper!=="idle"&&!_&&t.dead?.taker!==e,R=p==="slide",q=p==="standing"||p==="steal",re=p==="cross"||p==="corner",ce=re||p==="freeKick"||p==="goalKick",ye=p==="pass"||p==="through"||p==="loft",be=p==="parry"||p==="punch",Z=p==="scoop"||p==="smother",fe=Z?_?D:d:p==="distribute"?c:0,He=R?O1(1,c*6.7,(1-c)*3.3):0,ie=t.foul?.victim===e?d:0,Ve=e.vx*S1(e.face)-e.vz*m3(e.face),We=j&&Nf(Ve)>.4&&Nf(Ve)>T*.48,J=m3(t.clock*14)*O1(1,Nf(Ve)*.48);if(R)r.position.y-=.775*He,a(s.Spine1,-.63*He,.23*He,.29*He),a(n.head,.29*He,0,0);else if(q)r.position.y-=.13*d,a(s.Spine1,.26*d,0,.15*d);else if(p==="stumble"||B)r.position.y-=(B?.046:.16)*d+.29*ie,a(s.Spine1,(B?.24:.62)*d+.29*ie,-.13*d,.16*d),a(n.head,-.17*d,0,0);else if(P){let we=fn(c*1.44),M=f.height>.85;r.position.y-=.067*D,a(s.Spine1,(M?-.26:.24)*we,G*.29*D,-G*.12*d),a(n.head,.17*we,-G*.18*D,0)}else if(h){let we=pe((f.height??2.15)-1.71,0,.61),M=l?(t.clock-f.start)/f.peak:1,I=l?M<1?M*(2-M):ds(0,1-((t.clock-f.start-f.peak)/.28)**2):ds(0,1-(c/.63)**2);r.position.y+=we*I,a(s.Spine1,l?-.18*I:.39*fn(c*1.53),0,.09*d),a(n.head,l?-.13*I:.32*fn(c*2),0,0)}else if(w)r.position.y-=.065*C,a(s.Spine1,.19*C,-.36*C,.16*C),a(n.head,-.14*C,.26*C,0);else if(y)r.position.y-=.056*d,a(s.Spine1,f.height>.75?-.18*d:.18*D,.15*f.foot*d,0),a(n.head,.23*D,0,0);else if(m)r.position.y-=.11*m,a(s.Spine1,.24*m,0,-.42*m*t.feint);else if(L)r.position.y-=.077,a(s.Spine1,.24,-.13*Ve,-.055*Ve);else if(p==="volley")a(s.Spine1,-.29*D,0,-G*.42*D),r.position.y+=.09*d;else if(p==="runUp")a(s.Spine1,.22*c,-.34*c,.17*c);else if(ce||ye||x){let we=fn(c*1.56),M=f.style==="chip"?-.16:f.style==="driven"?.52:ye?.12:.37;a(s.Spine1,M*we,-G*((re?.51:.4)*we-.17*D),-G*.19*D),a(n.head,-.17*we,0,0)}else if(u||p==="throwRelease")a(s.Spine1,u?-.13+.23*c:.32*D,0,0);else if($){let we=fn((c-.12)/.75);r.position.y+=(p==="wallJump"?.37:.41)*we-.056*fn(c/.16),a(s.Spine1,.17*d,0,0)}else!e.j&&t.dead?.taker!==e&&(We&&a(s.Spine1,0,0,-.047*Ve),r.position.y-=(j?.085:0)+fe*.42,a(s.Spine1,(j?.23:.03)+fe*.41,0,0));for(let we of Yf){let M=we==="L",I=M?1:-1,k=s[we+"Thigh"],De=s[we+"Calf"],ae=s[we+"Foot"],Be=s[we+"UpperArm"],me=s[we+"Forearm"],Oe=s[we+"Hand"],Pe=(S,N,de,Ce,xe,Ye,Xe=D)=>{i(k,De,S,N,de,Xe),i(De,ae,Ce,xe,Ye,Xe)},z=(S,N,de,Ce,xe,Ye,Xe=D)=>{i(Be,me,S,N,de,Xe),i(me,Oe,Ce,xe,Ye,Xe)};if(u||p==="throwRelease"){if(u){let S=p==="throwIn"?c:0;g3.set(I*.108,1.93+.075*S,-.145+.56*S**3),n.reach(Be,me,Oe,I,n.root.localToWorld(g3),1,.015,.93,.65)}else z(I*.4,.38-.94*c,1,I*.11,-.12-.66*c,1);Pe(I*.21,-1,M?.28:-.12,I*.11,-1,M?-.13:-.33)}else if(R)M?Pe(.64,.42,1,.26,-.49,-.85,He):Pe(-.14,.054,1,-.086,-.13,1,He),i(ae,s[we+"Toe0"],I*.09,M?-.23:.82,.61,He),M?z(.76,.11,.51,.24,.19,.91,He):z(-.34,-.89,-.49,-.26,-.91,.11,He);else if(q)Pe(I*.18,-.65,M?.28:.94,I*.12,-1,M?-.68:.61,d),z(I*.78,-.39,M?-.57:.25,I*.37,-.55,.58,d);else if(p==="stumble"||B)ie&&Pe(I*.24,-1,M?1.32:-.11,.16*I,M?-.91:-.39,M?-.49:-1,ie),z(I*.72,-.19,1,I*.27,-.48,1,d*(B?.56:1));else if(w){let S=f.mode==="shot"||f.mode==="cross";M?Pe(.2,-1,.35,.13,-1,-.28,C):Pe(-.21,-1,S?-.45:-.11,-.23,S?-.23:-.65,-1,C),z(I*.91,-.42,-I*.58,I*.55,-.46,.42,C)}else if(y){let S=pe((f.height-.21)*1.48,0,1);I===f.foot&&Pe(I*.17,-.96+S*.9,.93,I*.28,-1,-.22+S*.38,D),z(I*.7,-.81,-.25,I*.33,-.41,.34,d*.7)}else if(m)I===t.feint&&Pe(I*.54,-.79,.87,I*.37,-.93,.34,m),z(I*.9,-.5,-.34,I*.34,-.42,.47,m);else if(L){let S=m3(t.clock*13+e.j)*O1(1,T*.55),N=ds(0,I*S);z(I*.77,-1,.15-I*S*.16,I*.17,-.76,.54,.76),(Nf(Ve)>T*.54||T<1.6)&&Pe(I*.37+S*.35,-1,(M?.52:.29)+N*.29,I*.16+S*.26,-1,-.44-.23*N)}else if(P)I===G&&f.height<.75?a_(n,I,f.x,f.height,f.z,D*(1-c)):Pe(I*.34,-1,I===G?.48:.23,I*.16,-1,-.42),z(I*.24,-.84,.32,-I*.55,-.71,.13);else if(p==="volley"){if(I===G){let S=pe((f.height-.76)*1.7,-.27,.85);Pe(I*.46,S+.31,1,I*.21,S-.12,1)}else Pe(I*.17,-1,.17,I*.12,-1,-.19);z(I,.23,-G*I*.57,I*.76,.08,.12)}else if(h||p==="wallJump"||U)U||p==="wallJump"?z(I*.27,-1,.27,-I*.72,-.88,.24):z(I*.92,-.27,.34,I*.35,-.6,.71),Pe(I*.22,-1,M?.35+(h?.44*d:0):.09,I*.13,-1,-.14-(U?0:.63*d));else if(p==="runUp")M||Pe(-.12,-1,-.34,-.14,-.15,-1,c*c),z(I*.74,-.61,-I*.45,I*.51,-.7,.42,c);else if(ce||ye||x){let S=x||ce;if(I===G){let N=f.style==="chip"?.6:f.style==="driven"?.49:.82,de=S?.51+fn(c*1.52)*N:.45+.42*fn(c*1.36);Pe(I*(re?.29:.11),-S1(de),m3(de),I*(ye?-.29:.18),-S1(de-.31),m3(de-.31)),i(ae,s[we+"Toe0"],I*(ye?.44:.08),-.45+.65*d,1,D),f.x!=null&&c<.24&&a_(n,I,f.x,f.height,f.z,1-c/.24)}else Pe(I*.22,-1,.26,I*.13,-1,-.2-.45*d),i(ae,s[we+"Toe0"],I*.16,-.55-.26*d,1,D);z(I*.86,S?-.31:-.57,-G*I*(.54-d),I*.37,-.34,.59)}else if(X)z(I*.82,-.46,-.54,I*.52,-.32,.38,.89),T<1.6&&Pe(I*.34,-1,M?.67:.24,I*.21,-1,-.54);else if(!e.j){if(_){let S=t.ball.y;g3.set(I*.115,S,.37+.15*fe),n.reach(Be,me,Oe,I,n.root.localToWorld(g3),1,.025,.24,.63)}else p==="leap"||be?z(I*(be?.69:.22),be?(f.height??2)-1.03:.96,.74,I*.08,be?.14:.97,.6):p==="roll"?z(I*.27,-.63,1,I*.15,-.35,1):j&&z(I*.59,-1,.22,I*.19,-.3,.88);if(We){let S=ds(0,J*I);Pe(I*.33+J*.27,-1,.43+.34*S,I*.21+J*.29,-1,-.39-.23*S)}else(j||fe)&&T<2.1&&Pe(I*.31,-.97,.42+fe*1.3,I*.18,-1,-.39-fe*.95)}}if(W&&!m&&!t.charge&&(!p||y)&&t.ball.y<.68){let we=e.stride%1,M=y?f.foot:Math.floor(e.stride+.5)%2?-1:1,I=y?D:ds(0,1-O1(we,1-we)*5)*O1(1,T);I>.01&&a_(n,M,t.ball.x,t.ball.y,t.ball.z,.88*I)}if(R||q||fe||ie||y||P||w||m||We||L||ce||x||ye||X||e.brake>.21){let we=O1(s.LFoot.getWorldPosition(ai).y,s.RFoot.getWorldPosition(ai).y),M=x||ye||ce||X||w;r.position.y+=M?pe(.099-we,-.09,.14):ds(0,.085-we)}(u||_)&&(s.LHand.getWorldPosition(o.position),s.RHand.getWorldPosition(ai),o.position.lerp(ai,.5),o.position.y+=u?.066:0,o.position.x+=m3(e.face)*.05,o.position.z+=S1(e.face)*.05)}function px(n,e){let t=Is(Qe,{official:!0,serial:e+22,skin:e%3,hair:1,shirt:"#48ecd5",trim:"#132327"});if(n.edge){let o=t.flag=K(t.root);b(o,.021,.66,.021,0,.28,0,"#1f2831");for(let s=0;s<2;s++)for(let i=0;i<2;i++)b(o,.164,.141,.009,.085+s*.163,.385+i*.14,0,Se(s===i?"#ff520d":"#ffff28"))}return t}function cx(n,e,t,o){let{root:s,flag:i,bones:r,aim:a}=n;s.position.set(e.x,.017,e.z),s.rotation.y=e.face;let f=PD(e.vx,e.vz);if(n.animate(o,f,0,"",t.clock),!r)return;let p=e.signal,c=p?.kind==="offside";if(i||p){let D=c?1:p?.kind==="corner"?-.51:p?.kind==="throw"?.53:p?0:-1,d=p?.kind==="throw"?e.edge*p.dir:-1,u=d===1?"L":"R",U=i?d:0;a(r[u+"UpperArm"],r[u+"Forearm"],p&&!c?U:-.19,D,i?.19:1),a(r[u+"Forearm"],r[u+"Hand"],p&&!c?U:-.12,D,i?.18:1),i?(r[u+"Hand"].getWorldPosition(i.position),s.worldToLocal(i.position),i.rotation.z=c?.08:p?-d*(E*.5-D):2.94,i.rotation.y=p?0:.23*m3(t.clock*10)):(a(r.LUpperArm,r.LForearm,.31,-.76,.53),a(r.LForearm,r.LHand,-.68,.92,.17))}}var Jf="#ffffff";function PG(){return r0(2048,3072,(n,e,t)=>{n.scale(e/68,t/105),n.strokeStyle="#fffff6",n.lineWidth=.145,n.fillStyle=Jf,n.strokeRect(.08,.08,67.84,104.84);function o(s,i,r,a=0,f=E*2){n.beginPath(),n.arc(s,i,r,a,f),n.stroke()}n.fillRect(0,52.4,68,.15),o(34,52.5,9.15),o(34,52.5,.12);for(let s=0;s<2;s++)n.strokeRect(13.84,0,40.32,16.5),n.strokeRect(24.84,0,18.32,5.5),o(34,11,.12),o(34,11,9.15,.65,2.49),o(0,0,1),o(68,0,1),n.translate(68,105),n.rotate(E)},!0,!0)}function xG(n,e){let t=new H.MeshBasicMaterial({color:"#f1f6fa",transparent:!0,depthWrite:!1,side:H.DoubleSide});return t.forceSinglePass=!0,t.onBeforeCompile=o=>{o.uniforms.knots={value:new H.Vector2(n,e)},o.vertexShader=`varying vec2 strand; uniform vec2 knots;
`+o.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   strand=uv*knots;
  `),o.fragmentShader=`varying vec2 strand;
`+o.fragmentShader.replace("#include <color_fragment>",`
   vec2 px=max(fwidth(strand),vec2(.001));
   vec2 edge=abs(fract(strand+.5)-.5);
   vec2 width=max(vec2(.039),px*.67);
   vec2 wire=(1.-smoothstep(vec2(.0),width,edge))*min(vec2(.84),.078/px);
   wire=mix(wire,vec2(.036),smoothstep(vec2(.26),vec2(.62),px));
   diffuseColor.a*=max(wire.x,wire.y);
  `)},t}function f_(n,e,t,o=0){let s=Math.sign(e),i=t==="side",r=t==="roof",a=new H.PlaneGeometry(1,1,i?12:36,r?10:14),{position:f,uv:p}=a.attributes,c=new H.Mesh(a,xG(i?12:43,r?12:14)),D=new Float32Array(f.count);for(let U=0;U<f.count;U++){let _=p.getX(U),l=p.getY(U),h=i?_:r?l:1,$=(2.44-.23*h)*(r?1:l),w=i?3.66*o:(_-.5)*7.32;f.setXYZ(U,w,$,e+s*h*(2.04-.13*$/2.21)),D[U]=Q0(1,_*6,(1-_)*6,l*6,(1-l)*6)}n.add(c);let d=f.array.slice(),u=null;return U=>{let _=U.netImpact;if(_&&_.side===s&&_.panel===t&&(!i||Math.sign(_.x)===o)&&U.clock-_.time<1.32&&(u=_),!u)return;let l=U.clock-u.time;if(l>1.32||!_)f.array.set(d),u=null;else for(let h=0;h<f.count;h++){let $=3*h,w=j0(d[$]-u.x,d[$+1]-u.y,d[$+2]-u.z),y=Z0(0,l-w*.055),x=D[h]*u.force*.85*Y(y*21)*Math.exp(-y*4.4-w*.67);f.setXYZ(h,d[$]+o*x,d[$+1]+(r?x:0),d[$+2]+(!i&&!r?s*x:0))}f.needsUpdate=!0}}function BG(n,e){let t=Math.sign(e),o=[f_(n,e,"back"),f_(n,e,"roof")];for(let s of[-1,1])F(n,.069,.069,2.5,s*3.66,1.25,e,Jf),se(n,[s*3.66,2.43,e],[s*3.66,2.21,e+t*1.91],.041,Jf),se(n,[s*3.66,0,e+t*2.04],[s*3.66,2.21,e+t*1.91],.041,Jf),o.push(f_(n,e,"side",s));return se(n,[-3.66,2.44,e],[3.66,2.44,e],.069,Jf),s=>{for(let i of o)i(s)}}function mG(){let n=K(),e="#101a27";Qe.fog=new H.FogExp2(6653085,.0056),Qe.background=new H.Color("#051429");let t=cc(!1,!0);t.sun.intensity=2.89,t.hemi.intensity=1.32,Qe.environmentIntensity=.18,Qe.userData.exposure=.94;let o=new H.DirectionalLight(15068671,1.45);o.position.set(42,31,25),Qe.add(o);let s=ix(n),i=[],r=[];ke(n,68,105,0,.014,0,PG());for(let f of[-1,1]){r.push(BG(n,f*52.5));for(let p of[-1,1])F(n,.023,.023,1.46,f*34,.73,p*52.5,"#fff27c"),b(n,.34,.23,.02,f*34+.17,1.34,p*52.5,"#ef3428")}let a=r0(2048,112,(f,p,c)=>{f.fillStyle="#0f1c34",f.fillRect(0,0,p,c),f.fillStyle="#bdff36",f.fillRect(0,0,p/2,c),f.font="italic 900 72px Arial",f.textAlign="center",f.fillStyle="#0c1826",f.fillText("S T R I K E R   27",512,82),f.fillStyle="white",f.fillText("B O \u011E A Z    A R E N A",1536,82)});for(let f=0;f<4;f++){let p=K(n);p.rotation.y=f*E*.5;let c=f%2?39.5:59,D=f%2?152:114;i.push(rx(p,D,c),ax(p,D,c,f));for(let u=0;u<3;u++){let U=6.8+u*7.46,_=-c-7.2-u*6.3;b(p,D+14*u,1.54,1,0,U-4.36,_+3.19,e),b(p,D+14*u,.116,1.09,0,U-4.16,_+3.24,Se(u===1?"#65d9ea":"#adc3fc",2.1));for(let l=-8;l<=8;l++){let h=l*D/17;b(p,1.96,1.54,.81,h,U-3.56,_+3.61,"#0c1723"),b(p,1.99,.127,.78,h,U-2.77,_+3.65,Se("#ffdc94",1.82)),b(p,.12,6.52,.125,h,U,_+.47,"#708293").rotation.x=-.73}for(let l=-6;l<=6;l++)b(p,.36,.7,.3,l*D/13,U-4.41,_+3.8,"#344358")}b(p,D+54,1.12,26,0,26,-c-13,e);for(let u=-10;u<=10;u++){let U=u*D/20;se(p,[U,25.61,-c-1],[U,23.66,-c-16],.1,"#657378"),b(p,5.28,.69,.66,U,24.88,-c-1,Se("#dff5ff",7.3)),se(p,[U,25.36,-c-.87],[U+2.62,23.63,-c-.87],.083,"#506175"),se(p,[U,25.36,-c-.87],[U-2.62,23.63,-c-.87],.083,"#506175");for(let _=0;_<7;_++)b(p,.036,.62,.681,U-2.49+_*.791,24.88,-c-1,e);L0(p,U,24.86,-c+.16,16,9,"#86ccff",.75),u%3||L0(p,U,24.7,-c+.19,31,31,"#b1ddff",.39)}let d=f%2?6:4;for(let u=0;u<d;u++)h0(p,19.56,.993,(u-(d-1)*.5)*19.56,.539,-c,a);Ue(p),p.traverse(u=>{u.castShadow=!1})}return Ue(n),{turf:s,sparkles:i,nets:r}}function Dx(n,e,t){let o=new H.Mesh(new H.RingGeometry(e,t,72),Se(n));return o.rotation.x=-E/2,Qe.add(o),o}var Zf=class{constructor(e){this.arena=mG(),this.weather=new Ia(e.c,!1,!0),this.m=e,this.marker=K();let t=new H.Mesh(new H.ConeGeometry(.178,.32,4),Se("#bdfe39"));t.rotation.x=E,this.marker.add(t),this.humans=e.players.map((o,s)=>{let i=e.c,r=E0[o.side?e.foe:i.club],a=o===e.me,f=o.j?r[2]:o.side?"#ffb617":"#ed4094",p=o.j?r[3]:gG();return Is(Qe,{onPitch:!0,gloves:!o.j,shirt:f,trim:p,serial:s,skin:a?i.skin:s*7%4,hair:a?i.hair:s%4,num:a?i.num:[1,2,4,5,3,6,8,18,11,7,9][o.j]===i.num?22:[1,2,4,5,3,6,8,18,11,7,9][o.j],name:a?i.name.split(" ").at(-1):"",boots:s%3===0?"#f96339":a?"#b3ff40":"#dddddf"})}),this.officials=e.officials.map(px),this.receiver=Dx("#86edff",.52,.567),this.power=Dx("#bdfb47",.64,.715),this.ball=s1(Qe,0,.135,0,.125),this.rollAxis=g0(),this.rotationStep=new H.Quaternion,this.shadow=G0(Qe,0,.027,0,.72,.62,.83),this.aim=g0(),this.move(0,!0)}move(e,t=!1){let o=this.m,s=o.me,i=o.ball;this.weather.update(o.c,e),this.arena.turf&&(this.arena.turf.visible=!o.cam,this.arena.turf.material.uniforms.center.value.set(s.x,s.z)),this.arena.sparkles.forEach((u,U)=>u.value=o.clock+U);for(let u of this.arena.nets)u(o);this.receiver.visible=!!o.receiver&&!o.receiver.side&&o.celebrate<=0,this.receiver.visible&&this.receiver.position.set(o.receiver.x,.045,o.receiver.z),this.power.visible=o.charge>0,this.power.visible&&(this.power.position.set(s.x,.048,s.z),this.power.geometry.setDrawRange(0,6*Math.ceil(o.charge*72))),this.marker.visible=o.celebrate<=0&&(!o.awaiting||!!o.cam),this.ball.position.set(i.x,i.y+.023,i.z),o.officials.forEach((u,U)=>cx(this.officials[U],u,o,e)),o.players.forEach((u,U)=>{let _=this.humans[U];_.root.position.set(u.x,.017,u.z);let l=u.face-_.root.rotation.y,h=t||u.save||o.dead||o.hold>0;_.root.rotation.y=h?u.face:_.root.rotation.y+Math.atan2(Y(l),_e(l))*(1-Math.exp(-e*(u.kick||u.challenge?32:24))),_.pivot&&(_.pivot.position.set(0,0,0),_.pivot.rotation.set(0,0,0)),_.motion&&(_.motion.windup=u===s?o.charge:0,_.motion.lean=_.motion.windup?.16*o.charge:u.kick?.14*Y(u.kick*E/.38):0,_.motion.control=u===o.owner&&j0(u.vx,u.vz)>1?u.stride:null);let $=u.save||u.challenge?0:u.action?.kind==="runUp"?3.8:j0(u.vx,u.vz);u.j||(_.shade.scale.x=1+Math.sin(u.save?.roll||0)*.66);let w=o.celebrate>0&&o.celebrant===u&&!_.bones?"cheer":!_.bones&&u.save?"dive":"";_.animate(e,$,u.action?0:u.kick/.38,w,o.clock),fx(_,u,o,this.ball)}),this.marker.position.set(s.x,2.21+.044*Y(o.clock*4),s.z);let r=j0(i.vx,i.vz),a=i.y<.17?8.1:i.dip<0?-1.4:i.dip>0?1.13+i.dip*.32:-.56;if(r>.08){let u=this.rollAxis.set(i.vz*a,i.spin*21,-i.vx*a),U=u.length()*e;this.ball.quaternion.premultiply(this.rotationStep.setFromAxisAngle(u.normalize(),U))}this.shadow.position.set(this.ball.position.x,.032,this.ball.position.z),this.shadow.material.opacity=.83/(1+.62*this.ball.position.y);let f=u0.aspect<1?8:0,p=j0(i.x-s.x,i.z-s.z),c,D;if(o.celebrate>1.82)c=g0(pe(i.x+5.2,-8,8),2.94,o.goalSide?44:-44),D=g0(i.x,1.23,i.z);else if(o.celebrate>0){let u=o.celebrant,U=u.face+o.goalFlank*(.74-o.celebrate*.68);c=g0(u.x+4.7*Y(U),1.54+f*.08,u.z+4.7*_e(U)),D=g0(u.x,1.09,u.z)}else if(o.dead&&!o.cam){let u=o.dead,U=u.taker.dir,_=Math.sign(u.x)||1;u.kind==="throw"?(c=g0(u.x+_*6,3.17+f*.4,u.z-U*3.7),D=g0(u.x-_*3,1.16,u.z+U*1.65)):u.kind==="corner"?(c=g0(u.x+_*6.8,4.93+f*.46,u.z+U*3.72),D=g0(u.x-_*6,1.15,u.z-U*2.31)):(c=g0(u.x+U*1.03,3.16+f*.38,u.z-U*7.4),D=g0(u.x*.73,1.25,u.z+U*5.1))}else if(o.cam){let u=pe(i.vz*.26,-5,5),U=pe(i.z+u,-44,44);c=g0(pe(i.x*.61,-14,12)+30+f,18+f+Q0(3,i.y*.6),U*.9),D=g0(i.x*.8,.57+i.y*.37,U)}else if(o.awaiting)c=g0(s.x+1.12+.22*_e(o.clock*.41),1.19+f*.27,s.z+3.93+f*.45),D=g0(s.x+.24,1.18,s.z-.76);else{let u=pe(p/27,0,1),U=s.x+(i.x-s.x)*(.32+.2*u),_=s.z+(i.z-s.z)*(.31+.22*u),l=Q0(24,p*.52),h=pe(i.vx*.18,-3,3);c=g0(U*.98,4.85+f+l*.8,_+7.65+l),D=g0(U*.96+h,.78+i.y*.35,_-3.42+pe(i.vz*.12,-2,2))}let d=t?1:1-Math.exp(-e*7);u0.position.lerp(c,d),this.aim.lerp(D,d),u0.lookAt(this.aim)}};function gG(){return"#07162b"}var Ie=n=>document.querySelector(n),Dn=Ie("#ui"),Ko=Ie("#overlay"),p_=Ie("#art"),ep=Ie("#view"),Yi=Ie("#rain"),{btn:_t,page:CG,box:_o,title:Qo,icon:__}=u5;function bx(n,e){try{return JSON.parse(localStorage.getItem("s27."+n))??e}catch{return e}}function D_(n,e){try{localStorage.setItem("s27."+n,JSON.stringify(e))}catch{Je("Kay\u0131t yap\u0131lamad\u0131. Taray\u0131c\u0131 depolamas\u0131n\u0131 kontrol et.")}}var oo={quality:1,seconds:150,sound:!0,music:52,...bx("options",{})},Q=bx("career",null),at="menu",$0="",C4=!1,fi={},ue,Ro,np,cn=!1,pn,BD=0,mD=!1,Us=!1,Ji=0,gD,d_,dx=0,ux=0,m4,us=0,no,Fn=0,Ux="",TG=-1,b0=()=>{Q&&D_("career",Q)};function Je(n){Ie("#toast").textContent=n,Ie("#toast").className="on",clearTimeout(gD),gD=setTimeout(()=>Ie("#toast").className="",2900)}function tr(){fi={},Ro&&(Ro.keys={},Ro.charge=0,Ro.queued=null)}function Wo(){Ko.hidden=!0,Ko.innerHTML="",Ko.className="",Ko.style.backgroundImage="",$0="",tr()}function et(n,e,t="close",o=""){tr(),$0=n,Ko.hidden=!1,Ko.className=o?"photo":"",Ko.style.backgroundImage=o?"linear-gradient(#02091169,#02091199),url(art/"+o+".png)":"",Ko.innerHTML=CG(e,t)}function OD(n,e=""){at=n,Wo(),Dn.innerHTML="",p_.hidden=!e,ep.hidden=!!e,Yi.hidden=n!=="menu",p_.className=n==="menu"?"main":"",p_.style.backgroundImage=e&&e!=="main"?"linear-gradient(90deg,#041120b0,transparent),url(art/"+e+".png)":""}function g4(){ue=null,Ro=null,np=null,no=null,cn=!1,C4=!1,OD("menu","main"),Dn.innerHTML=qU(!!Q,oo.sound&&mD),CD(0)}function CD(n,e=!1){let t=[...document.querySelectorAll(".menuItem")];t.length&&(n=(n+t.length)%t.length,e&&BD!==n&&A0("hover"),BD=n,t.forEach((o,s)=>{o.classList.toggle("active",s===n),o.tabIndex=s===n?0:-1}))}function lx(){OD("create","tunnel"),Dn.innerHTML=NU(),Ie("#role").onchange=()=>Ie("#bio").textContent=Nn[+Ie("#role").value][3],Ie("#make").onsubmit=n=>{n.preventDefault();let e=Ie("#name").value.replace(/[^\p{L} '\-]/gu,"").trim().replace(/ +/g," ");if(e.length<2)return Je("En az iki harfli bir ad gir.");Q=Dw(e,+Ie("#role").value,+Ie("#club").value,+Ie("#num").value,+Ie("#skin").value,Ie("#hair").selectedIndex),b0(),Vn(!0)}}function Px(n){Us||(tr(),Us=!0,Ie("#fade").hidden=!1,Ie("#fade").textContent="STRIKER 27",setTimeout(async()=>{try{await ew(),n()}catch(e){console.error(e),g4(),et("error",Qo("3D g\xF6r\xFCnt\xFC","Sahne a\xE7\u0131lamad\u0131")+"<p>Grafik h\u0131zland\u0131rmay\u0131 destekleyen bir taray\u0131c\u0131da tekrar dene.</p>"+_t("close","Tamam","primary"))}finally{Us=!1,Ie("#fade").hidden=!0}},75))}function Vn(n=!1){Px(()=>{Ro=null,np=null,cn=!1,C4=!1,Fn=0,OD("life"),sf(oo.quality),ue=new U4(Q),Dn.innerHTML=YU(Q),C0(),n&&(no=null,Je("Kiremit Sokak 3 \xB7 E ile kap\u0131dan \xE7\u0131k, B ile evini d\xFCzenle.")),Q.offers&&Sx()})}var _x=new WeakMap;function c_(n,e){_x.get(n)!==e&&(n.innerHTML=e,_x.set(n,e))}function C0(){if(!ue||at!=="life")return;Ie("#where").textContent=ue.location()+(Q.riding?" \xB7 "+Math.round(ue.rideSpeed*3.6)+" km/sa":"");let n=ue.auto;n?.message&&(Je(n.message),n.message=""),n?.saveNeeded&&(b0(),n.saveNeeded=!1);let e=n?.station;if(e?.question&&!$0&&!Us){clearTimeout(gD),Ie("#toast").className="";let m=e.question;e.question=null,m==="fuel"?$_("attendant"):Bx(m)}Dn.classList.toggle("serving",!!e?.active),Dn.classList.toggle("inCab",!!(ue.pov&&Q.driving)),e?.active?(Ie("#pumpStatus")||Dn.insertAdjacentHTML("beforeend",'<div id="pumpStatus" class="glass" role="status"></div>'),Ie("#pumpStatus").textContent="K\u0131y\u0131 27   \xB7   "+e.caption):Ie("#pumpStatus")?.remove();let t=Ie("#help"),o=n?.manual?"\u0130t / \xE7ek":Q.driving?"Araba":Q.swim?"Y\xFCz":Q.riding?"S\xFCr":"Y\xFCr\xFC";if(t.dataset.move!==o){t.dataset.move=o,Ie('#touch .actions [data-key="Space"]').hidden=!Q.riding&&!Q.driving,Ie('#touch .actions [data-key="KeyF"]').hidden=!!(Q.riding||Q.driving),Ie('#touch .actions [data-key="ShiftLeft"]').hidden=!!Q.driving;let m=Q.riding?"<kbd>Shift</kbd> H\u0131zlan\u3000<kbd>Bo\u015Fluk</kbd> Fren":Q.swim?"<kbd>Shift</kbd> H\u0131zlan":"<kbd>E</kbd> Kullan";t.innerHTML="<kbd>WASD</kbd> "+o+"\u3000<kbd>\u2190 \u2192</kbd> D\xF6n\u3000"+m+"\u3000<kbd>Tab</kbd> Telefon",Q.driving&&(t.innerHTML="<kbd>W S</kbd> Gaz / Geri\u3000<kbd>A D</kbd> D\xF6n\u3000<kbd>Bo\u015Fluk</kbd> Fren\u3000<kbd>V</kbd> Kamera"),n?.manual&&(t.innerHTML="<kbd>W</kbd> \u0130t\u3000<kbd>S</kbd> \xC7ek\u3000<kbd>A D</kbd> D\xF6n\u3000<kbd>E</kbd> B\u0131rak")}let s=ue.snow&&!Q.swim?Math.round(100*ue.snow.depth(Q.x,Q.z)):0;Ie("#conditions").textContent=Fs(Q).label+(s?" \xB7 "+s+" cm kar":"")+(Q.wetness>.04?" \xB7 Islak %"+Math.ceil(Q.wetness*100):""),Ie("#date").textContent="G\xFCn "+(w3(Q)+1)+"\u3000"+rw(Q.date),Ie("#cash").textContent=Dt(Q.cash),c_(Ie(".needs"),Z7(Q));let i=ue.spot();!ue.home&&no&&Math.hypot(Q.x-no.x,Q.z-no.z)<1.9&&(no=null),no?.id==="cycle"&&Q.riding&&(no=null),no?.id==="car"&&Q.driving&&(no=null),ue.trialMessage&&(Je(ue.trialMessage),ue.trialMessage="",!ue.trial.active&&!ue.cycleTrial.active&&b0());let r=ue.trial?.active?ue.trial:null,a=ue.cycleTrial?.active?ue.cycleTrial:null,f=r?.target||(ue.swimming.active?ue.swimming.ladder():null),p=f||a?.target||l4[Q.outing?.k]||no||{name:"Bo\u011Faz Arena",x:28,z:-4},c=ue.access?.target(Q,p)||p,D=ue.home?null:f||a?.next?[[Q.x,Q.z],[c.x,c.z]]:ue.paths.route(Q.x,Q.z,c),d=D?.reduce((m,[C,T],A)=>A?m+Math.hypot(C-D[A-1][0],T-D[A-1][1]):0,0),u=D?Math.atan2(D[1][0]-Q.x,Q.z-D[1][1])-ue.yaw:0,U=Q.place==="home"?no?no.name+" \xB7 Kap\u0131dan \xE7\u0131k":"D\xFCzenle [B]  \xB7  \xC7\u0131k\u0131\u015F kap\u0131s\u0131":(a?.label||r?.label||c.name)+"\u3000"+Math.round(d)+' m <b style="display:inline-block;transform:rotate('+u+'rad)">\u2191</b>',_=Ie(".mission"),l;if(Q.driving||n?.manual){let m=Q.car,C=m.fuel<=0?"Benzin bitti":m.fuel<=5?"Yedek yak\u0131t":"";l=(n.manual?"W \xB7 \u0130t\u3000S \xB7 \xC7ek":U)+(C?'<small class="warning">'+C+"</small>":"")+"<small>"+m.fuel.toFixed(1)+" / "+Do+' L</small><div class="meter"><i style="width:'+100*m.fuel/Do+"%;background:"+(m.fuel<=5?"#ff7644":"#bcfb3d")+'"></i></div>'}else if(a){let m=a.next?On(Math.round(a.elapsed*100)):"Sahilden kul\xFCbe",C=Q.cycleBest?"Rekor "+On(Q.cycleBest):"\u0130lk tur";l=U+"<small>"+m+" \xB7 "+C+"</small>"}else if(r){let m=r.next?On(Math.round(r.elapsed*100)):"1 \u2192 2 \u2192 3 \u2192 1",C=Q.seaBest?"Rekor "+On(Q.seaBest):"Bebek Plaj\u0131";l=U+"<small>"+m+" \xB7 "+C+"</small>"}else l=U+"<small>"+(Pt(Q)?E0[N3(Q)][0]+" \xB7 "+Xs(Pt(Q)):"Ma\xE7 vakti \xB7 Oyuncu giri\u015Fine git")+"</small>";c_(_,l);let h=ue.destination(i),$=(i?.id||"")+(h?"group":""),w=i?.name||"";(Ie("#prompt").dataset.id!==$||Ie("#prompt").dataset.name!==w)&&(Ie("#prompt").dataset.id=$,Ie("#prompt").dataset.name=w,Ie("#prompt").innerHTML=i?_t("interact","<kbd>E</kbd>"+(h?ao[Q.outing.i][0]+" \xB7 "+Wi[Q.outing.k][0]:i.name)):"");let y=Q.hand===Wt,x=i?.id==="trunk"&&Q.car.open,B=Q.hand==null?"":y&&!ei(Q).sips?_t("findBin","Bo\u015F bardak \xB7 \xC7\xF6p kutusunu bul"):_t("consume","<kbd>F</kbd>"+Xi(ei(Q))+(y?" \xB7 \u0130\xE7":"")),g=n?.nearby&&!n.busy&&!Q.riding&&!Q.swim&&Q.hand==null&&!x&&!n.manual?_t("vehicleMenu","<kbd>Y</kbd>"+(on(Q.car)?"Benzin al":Zr(Q.car)?"Servis":"Ara\xE7 durumu"))+(!Q.driving&&!Q.car.open?_t("push","<kbd>P</kbd>\u0130t / \xE7ek"):""):"";c_(Ie("#bag"),Q.riding?_t("cycleTrial","<kbd>T</kbd>"+(a?"Parkurdan ayr\u0131l":"Bisiklet parkuru")):g+B+(x?_t("cargo","<kbd>G</kbd>Bagaj \xB7 "+Q.car.cargo.length+"/"+qa):y?_t("putCup","<kbd>G</kbd>B\u0131rak"):"")),Q.driving?OG():Ie("#dash")?.remove()}var u_={KeyQ:"left",KeyR:"right",KeyX:"hazard",KeyJ:"wipers",KeyL:"lights",KeyC:"horn"};function OG(){let n=ue.auto.drive;if(!Ie("#dash")){let e=["\u2190 Sol","Sa\u011F \u2192","\u25B3 D\xF6rtl\xFC","Silecek","Far","Korna"],t=Object.entries(u_).map(([o,s],i)=>_t("vehicle:"+s,"<kbd>"+o.slice(3)+"</kbd><span>"+e[i]+"</span>")).join("");Dn.insertAdjacentHTML("beforeend",'<div id="dash" class="glass"><strong></strong>'+t+_t("pov","<kbd>V</kbd><span>Kamera</span>")+"</div>")}Ie("#dash strong").textContent=(n.speed<0?"R":n.speed>0?"D":"P")+"\u3000"+Math.round(Math.abs(n.speed)*3.6)+" km/sa";for(let e of document.querySelectorAll('#dash button[data-act^="vehicle:"]')){let t=e.dataset.act.split(":")[1],o=t==="lights"?n.lights??ue.auto.night:t==="wipers"?n.wipers>0:n.signal===t;e.classList.toggle("enabled",o),e.classList.toggle("flash",n.flash&&(t===n.signal||n.signal==="hazard"&&["left","right"].includes(t))),t==="wipers"&&(e.lastChild.textContent=["Silecek","Yava\u015F","H\u0131zl\u0131"][n.wipers])}}function h_(n){let e=G5(Q,n);return e?Xs(e):"Hemen"}function xx(n){let e=Math.ceil((Do-n.fuel)*Hn),t=Math.min(Q.cash,e),o='<div class="fuelAmount"><label for="fuelCash">Tutar (\u20BA)</label><input type="number" inputmode="numeric" id="fuelCash" min="1" step="1" max="'+t+'" placeholder="1 \u2013 '+t+'">'+_t("fuel:custom","Doldur","primary")+"</div>";o+='<div class="fuelSums">'+[100,250,500].filter(s=>s<=t).map(s=>_t("fuel:"+s,Dt(s),"sub")).join("")+"</div>";for(let[s,i]of[["five",5],["fill",Do-n.fuel]])s==="five"&&Do-n.fuel<=5||(o+=_o("maintenance:"+s,(s==="five"?"5 L al":"Depoyu doldur")+" \xB7 "+Dt(Math.ceil(i*Hn)),Hn+" \u20BA / L \xB7 "+h_(s)));return o}function Bx(n){let{fee:e,litres:t}=ue.auto.station.quote,o=Qo("Emre  \xB7  K\u0131y\u0131 27  \xB7  "+Dt(Q.cash),n==="wash"?"Cam\u0131 sileyim mi?":"\u0130yi yolculuklar!");if(n==="wash")et("wash",o+"<p>"+t.toFixed(2)+" litre benzin koydum. Toplam "+Dt(e)+". \xD6n cam\u0131 da \xFCcretsiz temizleyebilirim.</p>"+_o("wash:yes","Evet, l\xFCtfen","\xD6n cam\u0131 temizle")+_o("wash:no","Gerek yok, te\u015Fekk\xFCrler","Devam et"));else{let s=[20,50,100].filter(i=>i<=Q.cash).map(i=>_t("tip:"+i,Dt(i),"sub")).join("");et("tip",o+(s?'<p>Emre\u2019ye bah\u015Fi\u015F b\u0131rakmak ister misin?</p><div class="fuelSums">'+s+"</div>":"")+_t("close","Te\u015Fekk\xFCr et ve ayr\u0131l","primary"))}}function mx(n,e,t=!1){let o="";for(let[s,i]of Object.entries(Yr)){let r=Math.floor(n.health[s]),a=yc(n,s);t&&!a||(o+=e&&a?_o("maintenance:"+s,i+" \xB7 %"+r,"Onar \xB7 "+Dt(a)+" \xB7 "+h_(s)):'<div class="line"><span>'+i+"</span><strong>%"+r+"</strong></div>")}return o}var gx=n=>_o("maintenance:repair","Tam bak\u0131m \xB7 "+Dt(va(n)),"T\xFCm par\xE7alar\u0131 onar \xB7 "+h_("repair")),Cx=()=>_o("maintenance:rescue","Acil destek","Ge\xE7ici motor deste\u011Fi ve yedek yak\u0131t");function $_(n){let e=Q.car;if(n==="cashier"){let i=[4,8,10].map(r=>_o("buy:"+r,Vo[r][0]+" \xB7 "+Dt(Vo[r][1]),Ai(Vo[r][3]))).join("");return et(n,Qo("K\u0131y\u0131 Market \xB7 "+Dt(Q.cash),"Derya")+"<p>Ho\u015F geldin! A\xE7malar yeni geldi. Yan\u0131na so\u011Fuk bir \u015Fey ister misin?</p>"+i+fo())}let t=n==="attendant",o=ue.auto.stopped&&(t?on(e):Zr(e)),s=Qo((t?"K\u0131y\u0131 27":"Sahil Oto")+" \xB7 "+Dt(Q.cash),t?"Emre":"Cem Usta");t&&o&&e.fuel<Do&&(ue.auto.station.greeted=!0,s=Qo("Emre  \xB7  K\u0131y\u0131 27  \xB7  "+Dt(Q.cash),"Ne kadarl\u0131k olsun?")),o?(mo(e)&&Q.cash<1050&&(s+=Cx()),t?(s+="<p>"+(e.fuel>=Do?"Depo dolu, iyi yolculuklar!":"Depoda "+e.fuel.toFixed(1)+" litre var. Benzinin litresi "+Dt(Hn)+".")+"</p>",e.fuel<Do&&(s+=xx(e))):(s+="<p>"+(va(e)?"Arabay\u0131 kontrol ettim. \u0130stersen tek tek onaral\u0131m, istersen tam bak\u0131m yapal\u0131m.":"Her \u015Fey yolunda. G\xFCle g\xFCle kullan!")+"</p>",va(e)&&(s+=gx(e)+mx(e,!0,!0)))):(s+="<p>"+(t?"Araban\u0131 ye\u015Fil pompalar\u0131n yan\u0131na getir, depoyu doldural\u0131m.":"Arabay\u0131 sar\u0131 \xE7izgilerin aras\u0131na park et, bir bakal\u0131m. Yolda kald\u0131ysan \xE7ekici g\xF6nderebiliriz.")+"</p>",s+=_o("target:car","Arabam\u0131 bul","Rotay\u0131 g\xF6ster")+_o("tow","\xC7ekici \xE7a\u011F\u0131r","\xDCcretsiz")),et(n,s+fo())}function hx(){let n=ue.auto,e=Q.car;if(!n)return;let t=on(e),o=Zr(e),s=n.nearby&&n.stopped,i=mo(e),r=Qo("34 SK 027 \xB7 "+(e.mileage/1e3).toFixed(2)+" km \xB7 "+Dt(Q.cash),o?"Sahil Oto":t?"K\u0131y\u0131 27":"Arabam");r+="<p>"+(i?i+" \xB7 ":"")+e.fuel.toFixed(1)+" / "+Do+" L benzin \xB7 Hararet %"+Math.round(e.heat*100)+"</p>",n.stopped||(r+="<p>\u0130\u015Flem yapmak i\xE7in \xF6nce tamamen dur.</p>"),n.canChoose&&(r+=_o("garage","Ara\xE7 se\xE7",n.spec.name+" \xB7 "+n.spec.trim)),s&&t&&e.fuel<Do?r+=xx(e):t||(r+=_o("target:petrol","Benzinli\u011Fe git","Do\u011Fu Sahil Yolu \xB7 Rotay\u0131 g\xF6ster")),s&&o&&va(e)?r+=gx(e):o||(r+=_o("target:workshop","Servise git","Sahil Oto \xB7 Rotay\u0131 g\xF6ster")),s&&i&&(o||t)&&Q.cash<1050&&(r+=Cx()),n.stopped&&(r+=_o("tow","\xC7ekici \xE7a\u011F\u0131r","Benzinlik veya servis \xB7 \xDCcretsiz")),r+="<h3>Par\xE7a durumu</h3>"+mx(e,s&&o),et("vehicleMenu",r+fo())}function SG(){if(!Q.car?.open||ue.spot()?.id!=="trunk")return;let n=Q.car.cargo,e=Qo("34 SK 027 \xB7 "+n.length+" / "+qa,"Bagaj");Q.hand!=null&&(e+=_o("cargo:store",Xi(ei(Q)),"Elindekini bagaja koy")),n.length&&(e+="<h3>Bagajdaki e\u015Fyalar</h3>"+n.map((t,o)=>_o("cargo:take:"+o,Xi(t),t.goods?"Depoya geri al":"Eline al")).join("")),Q.bag.length&&(e+="<h3>Depodan y\xFCkle</h3>"+Q.bag.map((t,o)=>_o("cargo:pack:"+o,eo[t][0],"Bagaja koy")).join("")),!n.length&&!Q.bag.length&&Q.hand==null&&(e+="<p>Bagaj bo\u015F. Kafeden yiyecek alabilir veya depodaki e\u015Fyalar\u0131n\u0131 buraya y\xFCkleyebilirsin.</p>"),et("cargo",e+fo())}function $x(n){Object.assign(Q,Y7(Q,n)),n==="home"&&(no=null,Q.outing=null),b0(),Vn()}function Tx(){et("map",PP(ue,Q,l4[Q.outing?.k]||no))}function xD(n){TG=n;let e=ue.spot()?.id==="friend:"+n;et("friend",n5(Q,n,e))}function Ox(){et("phone",ZU(Q))}function wx(){let n=Tn(Q),[e,t,o]=j2[n],s=o!=null?"find:"+o:n===2?"court":n===3?"target:stadium":"target:home";et("story",Qo("Yamuk Kale\u3000/\u3000"+n+" \xB7 5",e)+es(20*n)+"<p>"+t+"</p>"+(Q.outing?"<p>Arkada\u015F\u0131nla plan\u0131n\u0131 tamamlay\u0131nca yeni bir hedef se\xE7ebilirsin.</p>":_t(s,"Yolu g\xF6ster "+__("pin"),"primary"))+fo("phone"))}function Sx(){et("offers",p5(Q),null,"locker")}function HG(){et("log",Qo("Hesap hareketleri","G\xFCnl\xFCk")+"<p>"+Dt(Q.cash)+" bakiye  \xB7  "+Dt(Q.salary)+" ma\xE7 ba\u015F\u0131</p>"+Q.news.map(n=>'<p class="chat">'+n+"</p>").join("")+Q.career.map(n=>"<p>"+n.season+". sezon \xB7 "+E0[n.club][0]+" \xB7 "+n.rank+". s\u0131rada \xB7 "+n.goals+" gol</p>").join("")+fo("phone"))}function Hx(){if(ue.pose==="sit")return;let n=ue.spot();if(!n)return Je(Q.swim?"\xC7\u0131kmak i\xE7in k\u0131y\u0131ya y\xFCz veya merdivene yakla\u015F.":"Bir ki\u015Fiye, tezg\xE2ha veya e\u015Fyaya yakla\u015F.");if(ue.destination(n)){let{i:o,k:s}=Q.outing,i=ue.companion;if(Math.hypot(i.x-Q.x,i.z-Q.z)>3.4)return Je(ao[o][0]+" yolda. Biraz bekle.");Je(J7(Q,o,s)),Jo(Q,"meet"+o)||(ue.goodbye(),s===1&&(ue.ate=3),ue.pose=s===1?"eat":s===3?"lift":"",Fn=2.4,A0("hit")),b0(),C0();return}if(n.merchant){let o=yw(Q,n.merchant);return b0(),C0(),Je(o)}let e=n.id.startsWith("pool:")?"pool":n.id;if(e.startsWith("friend:"))return xD(+e.split(":")[1]);switch(e.startsWith("item:")&&(e=eo[Q.home[+e.split(":")[1]][0]][4]),e){case"mechanic":case"attendant":case"cashier":return $_(e);case"releaseCar":case"push":return f3("push");case"driver":{let o=ue.auto.toggle();tr(),b0(),C0(),o&&Je(o);return}case"trunk":return Q.car.open=!Q.car.open,A0("latch"),b0(),C0(),Je(Q.car.open?"Bagaj a\xE7\u0131k \xB7 G ile e\u015Fya koy veya al.":"Bagaj kapand\u0131.");case"dispose":case"pickup":case"putCup":return Wx(n);case"trial":{let o=ue.trial.toggle(Q,ue.companion);return ue.trial.active?(Q.swim||(ue.yaw=Math.PI),A0("go")):ue.showMarkers?.(null),C0(),Je(o)}case"reader":{let o=ue.access.tap(Q,ue.companion);return A0(ue.access.grant?"hit":"denied"),C0(),Je(o)}case"wading":return Je(n.name);case"cycle":case"dismount":{ue.cycleTrial.active&&(ue.cycleTrial.stop(),ue.showCourse?.(null));let o=ue.bicycle.toggle();return b0(),C0(),Je(o)}case"sea":case"dry":case"pool":{let o=ue.swimming.change(n);return b0(),C0(),Je(o)}case"station":case"bus":{let o=gw(Q,e,ue);return b0(),C0(),Je(o)}case"fruit":case"juice":return f3(e==="fruit"?"buy:9":"buy:8");case"spring":{let o=Oo(Q,0,2);return o?Je(o):(Kt(Q,{water:28}),ue.ate=0,ue.pose="drink",Fn=1.74,b0(),C0(),Je((Q.x>118?"\u0130\u011Fde \xC7e\u015Fmesi":Q.z<-68?"Avlu \xE7e\u015Fmesi":"\xC7\u0131nar \xC7e\u015Fmesi")+" \xB7 Su +28"))}case"cat":{let o=w3(Q);return Q.catDay===o?Je("Tar\xE7\u0131n g\xFCne\u015Fli bir k\xF6\u015Feye k\u0131vr\u0131ld\u0131."):(Q.catDay=o,Kt(Q,{mood:6}),ue.town.greet=Ji+3.2,b0(),C0(),Je("Tar\xE7\u0131n kuyru\u011Funu kald\u0131r\u0131p m\u0131rlad\u0131. Moral +6"))}case"enter":return $x("home");case"exit":return $x("street");case"cafe":case"food":return et("food",s5(e==="food"));case"store":return et("store",i5());case"drill":return AG();case"stadium":return cn=!1,pn=Q,et("lineup",q2(Q,!1),"close","tunnel");case"stretch":{if(!Jo(Q,"stretch"))return Je("Bug\xFCnk\xFC esneme \xE7al\u0131\u015Fman tamamland\u0131.");let o=Oo(Q,0,10);return o?Je(o):(Q.dates.stretch=w3(Q),Kt(Q,{energy:5,mood:3}),ue.pose="stretch",Fn=3.1,b0(),C0(),Je("Esneme \xB7 Enerji +5 \xB7 Moral +3"))}case"locker":case"parkseat":case"bench":case"swing":return Pt(Q)?(Q.x=n.x,Q.z=n.z,ue.player.root.rotation.y=0,ue.onSwing=e==="swing",ue.yaw=ue.onSwing?-.24:Math.PI,ue.pose="sit",Fn=3.7,Rr(Q,35),Kt(Q,{mood:7,energy:14}),b0(),C0(),Je((e==="bench"?"Sahil":e==="swing"?"Bah\xE7e":e==="locker"?"Pulse":"Park")+" molas\u0131 \xB7 Enerji +14 \xB7 Moral +7")):Je("Ma\xE7 vakti.");case"rest":e="rest";break;case"lift":case"bike":return EG(e);case"trophy":return et("record",Qo("Ba\u015Far\u0131lar","Kupalar\u0131m")+"<p>"+Q.trophies+" \u015Fampiyonluk \xB7 "+Q.goals+" gol \xB7 "+Q.assists+" asist</p>"+fo());case"light":return Q.lamps=!Q.lamps,b0(),Vn()}({rest:"1 saat dinlen",sleep:"8 saat uyu",watch:"Ma\xE7 izle",study:"Taktik \xE7al\u0131\u015F",games:"Konsol oyna",brew:"Kahve yap",touch:"Top sektir"})[e]&&(Je(uw(Q,e)),b0(),C0(),ue.home&&Q.guest<0&&ue.walkers.length&&Vn())}function AG(){if(Q.hand!=null)return Je("Antrenman i\xE7in \xF6nce elini bo\u015Falt.");if(Math.min(Q.food,Q.water,Q.energy)<18)return Je("\u0130dman i\xE7in \xF6nce dinlen ve beslen.");if(Pt(Q)<70)return Je("Ma\xE7 yakla\u015Ft\u0131. Stadyuma git.");ue.court.start(),tr(),Dn.hidden=!0,$0="drill",Ko.hidden=!1,Ko.className="drill",Ko.innerHTML=_t("close",__("close"),"glass pause","\xC7\u0131k")+'<div class="training glass"><div class="cap">Kul\xFCp sahas\u0131 \xB7 Bitiricilik</div><strong id="tries"></strong><div class="meter"><i></i></div><small>A / D ile ni\u015Fan al. Bo\u015Fluk ile g\xFC\xE7 ver, b\u0131rak\u0131nca vur.</small></div><div id="matchInfo"></div><div class="shoot"><button data-key="KeyA">\u2190</button><button data-key="KeyD">\u2192</button><button data-key="Space">\u015Eut</button></div>'}function WG(n){let e=ue.court,t=e.game,o=e.update(n,+!!(fi.KeyD||fi.ArrowRight)-+!!(fi.KeyA||fi.ArrowLeft));o&&A0(o==="Gol!"?"goal":"hit"),Ie("#tries").textContent=t.tries+" / 5 vuru\u015F\u3000\xB7\u3000"+t.goals+" gol",Ie("#matchInfo").textContent=t.message;let s=Ie(".training .meter i");if(s.style.width=t.power*100+"%",s.style.background=t.power>.81?"#ff8253":"var(--lime)",t.done){let i=RU(Q,1,t.goals);Je(Pw(Q,t.goals)||i),op(),b0(),C0()}}function EG(n){if(Q.hand!=null)return Je("Antrenman i\xE7in \xF6nce elini bo\u015Falt.");if(Math.min(Q.water,Q.energy,Q.food)<18)return Je("\u0130dman i\xE7in en az 18 enerji, su ve tokluk gerekir.");if(Pt(Q)<70)return Je("Ma\xE7 vakti geldi. Stadyuma git.");let e=n==="bike"?0:4;m4={hits:0,n:0,k:e,t:0,pos:0},et("work",Qo("Antrenman \xB7 70 dk",e?"A\u011F\u0131rl\u0131k":"Kardiyo")+"<p>\xC7ubuk ye\u015Fil alandayken Bo\u015Fluk tu\u015Funa bas. 3 isabet ile "+Qr[e]+' +1 kazan.</p><div class="reps"><i></i><b></b></div><strong id="reps">0 / 5</strong>'+_t("rep","Tekrar yap","primary"));let t=ue.spot();ue.station={x:t.x,z:t.z,angle:ue.home?Q.home[+t.id.split(":")[1]][3]*E*.5:0},ue.pose=e?"lift":"pedal",Fn=0,ue.jump=0,Ko.className="exercise"}function Ax(){if($0!=="work")return;let n=m4;Math.abs(n.pos-.5)<.135&&(n.hits++,A0("hit")),n.n++,n.t=.03,n.n>=5?(Je(RU(Q,n.k,n.hits)),ue.pose="",ue.station=null,Wo(),b0(),C0()):Ie("#reps").textContent=n.n+" / 5  \xB7  "+n.hits+" isabet"}function Wx(n){if(ue.pose==="drink")return Je("\xD6nce yudumunu bitir.");let e=ue.coffee.use(n);e&&(A0("hit"),b0(),C0(),Je(e))}function Ex(){if(Q.driving||Q.riding)return;if(Q.hand==null)return Je("\xD6nce mutfaktan veya kafeden bir \u015Fey al.");if(Q.hand===Wt)return ue.pose==="drink"?void 0:hb(Q)?(ue.ate=Wt,ue.pose="drink",Fn=1.28,A0("sip"),b0(),C0(),Je(Q.sips?"Espresso \xB7 Bir yudum kald\u0131.":"Kahven bitti. Barda\u011F\u0131 bir \xE7\xF6p kutusuna atabilirsin.")):f3("findBin");ue.ate=Q.hand;let[n,,,e]=Vo[Q.hand];ue.pose=[0,4,7,8].includes(Q.hand)?"drink":"eat",Fn=1.52,Kt(Q,e),Q.hand=null,Je(n+" \xB7 "+Ai(e)),A0("hit"),b0(),C0()}function sp(n=!0){if(!ue.home)return Je("Dekorasyon i\xE7in evine gir.");n&&(sf(oo.quality),ue=new U4(Q,!0)),at="editor",$0="edit",Dn.innerHTML="",Ko.hidden=!1,Ko.className="editor",Ko.innerHTML=r5(Q,us),tr(),Ie("#item").onchange=e=>{us=+e.target.value,sp(!1)}}function TD(n,e){let t=Q.home[us];if(n==="done")return Vn();if(n==="place"){let o=Q.bag.indexOf(e);if(o<0)return;let s=null;for(let i=-4.5;i<4.8&&!s;i+=.42)for(let r=-6.5;r<6.76&&!s;r+=.42){let a=[e,r,i,0,2];MU(Q,a,-1)&&(s=a)}if(!s)return Je("Yeterli bo\u015F alan yok.");Q.bag.splice(o,1),Q.home.push(s),us=Q.home.length-1}else if(n==="wall")Q.wall=(Q.wall+1)%6;else if(n==="floor")Q.floor=(Q.floor+1)%3;else if(t)if(n==="remove")Q.bag.push(t[0]),Q.home.splice(us,1),us=0;else{let o=t.slice();if(n==="paint"&&(o[4]=+e),n==="turn"&&(o[3]=(o[3]+1)%4),n==="nudge"&&(o[1]+=[-.25,0,0,.25][+e],o[2]+=[0,-.25,.25,0][+e]),n==="move"&&(o[1]=e.x,o[2]=e.z),n!=="paint"&&!MU(Q,o,us))return Je("Buraya s\u0131\u011Fm\u0131yor.");if(Q.home[us]=o,n==="nudge"||n==="move"||n==="turn"){ue.previewMove(us),b0();return}}b0(),sp()}function GG(n){let e=new H.Raycaster;e.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},u0);let t=e.intersectObjects(ue.items,!0).find(s=>!s.object.material.transparent);if(t){let s=ue.items.findIndex(i=>{let r=t.object;for(;r&&r!==i;)r=r.parent;return!!r});if(s>=0&&Q.home[s][0]!=="carpet"){us=s,sp(!1);return}}let o=e.ray.intersectPlane(new H.Plane(new H.Vector3(0,1,0),0),new H.Vector3);o&&TD("move",{x:Math.round(o.x*4)/4,z:Math.round(o.z*4)/4})}function LG(){cn||(R2(Q),b0()),Px(()=>{ue=null,OD("match"),sf(oo.quality),Ro=new bD(pn,zG,oo.seconds,cn),np=new Zf(Ro),Dn.innerHTML=a5(),Gx(),A0("whistle")})}function zG(n,e){n==="end"?(A0("whistle"),U_(e)):n==="info"?Je(e):n==="goal"?(A0("goal"),Ie("#matchInfo").textContent=e?"Rakip gol":"GOOOL!",clearTimeout(d_),d_=setTimeout(()=>{Ie("#matchInfo")&&(Ie("#matchInfo").textContent="")},2300)):A0(n)}function U_(n){clearTimeout(gD),clearTimeout(d_),Ie("#toast").className="",cn||xw(Q,n);let e=cn?{...n,foe:N3(pn)}:hw(Q,n);cn||b0(),et("result",f5(pn,e,cn),null,"locker")}function Gx(){let n=Ro,e=n.result,t=n.ball,o=Ie("#radar").getContext("2d");Ie("#keys").hidden=o.canvas.hidden=Ie("#player").hidden=n.celebrate>0;let s=Ie("#kickoff");if(s.hidden=!n.awaiting&&!n.dead&&!n.foul,n.foul)Ie("#toast").className="",s.textContent="Faul \xB7 Ge\xE7 m\xFCdahale";else if(n.dead){Ie("#toast").className="";let a=n.restart==="throw"?"J \xB7 Ta\xE7 at":n.restart==="corner"?"O \xB7 Orta   J \xB7 K\u0131sa pas":n.restart==="penalty"?"A / D \xB7 K\xF6\u015Fe se\xE7   Bo\u015Fluk \xB7 \u015Eut":n.restart==="offside"?"J \xB7 Pas":"Bo\u015Fluk \xB7 \u015Eut   J \xB7 Pas",f=KP[n.restart]+" \xB7 "+(n.owner===n.me?a:n.owner.side?"Rakip kullan\u0131yor":"J \xB7 Pas iste");s.textContent!==f&&(s.textContent=f)}let i='<div class="scoreboard"><span>'+E0[pn.club][1]+"</span><b>"+e.score.join(" \u2013 ")+"</b><span>"+E0[n.foe][1]+"</span><small>"+Math.floor(n.minute).toString().padStart(2,0)+":"+String(Math.floor(n.minute%1*60)).padStart(2,"0")+"</small></div>";Ie("#score").innerHTML!==i&&(Ie("#score").innerHTML=i),Ie("#player").innerHTML="<strong>"+Math.min(10,e.note).toFixed(1)+"</strong>"+pn.num+" \xB7 "+pn.name.split(" ").at(-1)+es(n.stamina)+(n.charge?es(n.charge*100,"#fe912d"):""),o.setTransform(2,0,0,2,0,0),o.clearRect(0,0,200,140),o.strokeStyle="#ffffff85",o.lineWidth=1,o.strokeRect(3,6,194,128),o.beginPath(),o.moveTo(100,6),o.lineTo(100,134),o.stroke(),o.beginPath(),o.arc(100,70,17,0,7),o.stroke();for(let a of[3,197]){let f=a===3?1:-1;o.strokeRect(a,32,f*30,76),o.strokeRect(a,53,f*10,34)}for(let a of[...n.players,t]){let f=100-a.z*1.84,p=70+a.x*1.87;o.fillStyle=a===t?"#fff":a===n.me?"#bcff30":a.side?"#ff8462":"#61dfff",o.strokeStyle="#081321",o.beginPath(),o.arc(f,p,a===n.me?5:a===t?2.9:3.7,0,7),o.fill(),o.stroke(),(a===n.receiver||a===n.owner)&&(o.strokeStyle=a===n.receiver?"#80eaff":"#fff",o.beginPath(),o.arc(f,p,6.4,0,7),o.stroke())}o.fillStyle="#40f3cf";let r=n.officials[0];o.fillRect(98-r.z*1.84,68+r.x*1.87,4,4)}function tp(){$0||Us||!["life","match"].includes(at)||(at==="life"&&b0(),et("pause",Qo("Striker 27","Duraklat\u0131ld\u0131")+_t("close","Devam Et","primary")+_t("controls","Kontroller","sub")+_t("options","Ayarlar","sub")+(at==="match"&&!cn?_t("abandon","Ma\xE7tan \xC7ekil","sub"):_t("home","Ana Men\xFC","sub"))))}function op(){if(!($0==="result"||$0==="offers")){if(at==="editor")return Vn();if($0==="drill"&&(ue.court.end(),Dn.hidden=!1),!$0){at==="create"?g4():tp();return}ue&&(ue.pose="",ue.station=null),Wo(),C4&&(C4=!1,tp())}}function f3(n){if(!n||Us||at==="life"&&!$0&&ue?.auto?.busy)return;let[e,t,o]=n.split(":"),s=+t,i=mD;if(mD=!0,cf(oo),["rep","sound","vehicle"].includes(e)||A0("go"),at==="editor")return TD(e,t);switch(e){case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();return;case"vehicle":if(Q?.driving&&!$0){ue.auto.control(t),C0();return}break;case"vehicleMenu":return hx();case"garage":{if(!ue.auto?.canChoose)return;let r=Object.entries(nt).map(([a,f])=>_o("choose:"+a,f.name+(Q.car.model===a?" \xB7 Se\xE7ili":""),f.trim)).join("");return et("garage",Qo("34 SK 027","Ara\xE7 se\xE7")+"<p>Yak\u0131t, kilometre, hasar ve bagaj yeni araca aktar\u0131l\u0131r.</p>"+r+fo("vehicleMenu"))}case"choose":{if($0!=="garage"||!ue.auto)return;let r=ue.auto.choose(t);return r?Je(r):(Wo(),b0(),C0(),Je(ue.auto.spec.name+" \xB7 E ile bin, V ile kokpite ge\xE7."))}case"wash":{if($0!=="wash")return;t==="yes"?(ue.auto.station.start(!0),Wo(),C0()):Bx("tip");return}case"tip":{if($0!=="tip"||![20,50,100].includes(s))return;let r=Oo(Q,s,0);return r?Je(r):(Po(Q,"Emre \xB7 Bah\u015Fi\u015F \xB7 \u2212"+Dt(s)),Wo(),b0(),C0(),Je("Emre \xB7 Te\u015Fekk\xFCr ederim, yolun a\xE7\u0131k olsun!"))}case"fuel":case"maintenance":{let r=$0==="attendant"||$0==="mechanic";if(!ue.auto?.stopped||ue.auto.busy)return;if(r){if(!(Q.driving&&$0==="attendant")&&ue.spot()?.id!==$0||!($0==="attendant"?on(Q.car):Zr(Q.car)))return}else if(!ue.auto.nearby)return;if(e==="fuel"||t==="five"||t==="fill"){let f=e==="fuel"?t==="custom"?Ie("#fuelCash")?.valueAsNumber:s:t,p=ue.auto.station.order(f);if(p)return Je(p);Wo(),C0();return}let a=bc(Q,t);return b0(),C0(),r?$_($0):hx(),Je(a)}case"push":{if(!ue.auto)return;let r=ue.auto.moveByHand();return tr(),b0(),C0(),Je(r)}case"tow":return et("tow",Qo("Yol yard\u0131m\u0131","Araban nereye \xE7ekilsin?")+"<p>Bagajdaki e\u015Fyalar korunur. Onar\u0131m ve yak\u0131t ayr\u0131 i\u015Flemlerdir.</p>"+_o("recover","Sahil Oto","Servise \xE7ek")+_o("recover:pump","K\u0131y\u0131 27","Benzinli\u011Fe \xE7ek")+fo("vehicleMenu"));case"recover":{let r=ue.auto.tow(t==="pump");return no=null,Wo(),b0(),C0(),Je(r)}case"cargo":{if(ue.spot()?.id!=="trunk"||!Q.car.open)return;if(ue.pose==="drink")return Je("\xD6nce yudumunu bitir.");if(t){let r=$b(Q,t,+o);b0(),C0(),r&&Je(r)}return SG()}case"putCup":return Wx({id:"putCup"});case"findBin":{let[r,a]=ue.home?K2(Q).slice(2):[Q.x,Q.z],[f,p]=(ue.bins||Kc).reduce((c,D)=>Math.hypot(r-D[0],a-D[1])<Math.hypot(r-c[0],a-c[1])?D:c);return no={id:"bin",name:"\xC7\xF6p kutusu",x:f,z:p+.86},C0(),Je("En yak\u0131n \xE7\xF6p kutusuna yakla\u015F ve E tu\u015Funa bas.")}case"sound":oo.sound=i?!oo.sound:!0,cf(oo),D_("options",oo),Ie("[data-act=sound]").innerHTML=__(oo.sound?"sound":"mute");return;case"new":return Q?et("confirm",Qo("Yeni kariyer","Ba\u015Ftan ba\u015Fla")+"<p>Yeni futbolcunu kaydetti\u011Finde mevcut kariyerinin \xFCzerine yaz\u0131lacak.</p>"+_t("create","Yeni futbolcu olu\u015Ftur","primary")+_t("close","Vazge\xE7","sub")):lx();case"create":return lx();case"resume":return Vn();case"home":return g4();case"quick":return cn=!0,pn=QU(),et("lineup",q2(pn,!0),"close","tunnel");case"switch":return pn.round=(pn.round+1)%7,et("lineup",q2(pn,!0),"close","tunnel");case"controls":return C4=$0==="pause",et("controls",c5());case"options":return C4=$0==="pause",et("options",D5(oo));case"saveopts":{let r=oo.quality;Object.assign(oo,{quality:+Ie("#quality").value,adaptive:Ie("#adaptive").checked,seconds:+Ie("#seconds").value,music:+Ie("#music").value,rain:+Ie("#rainVolume").value,crowd:+Ie("#crowdVolume").value,sound:Ie("#sound").checked}),D_("options",oo),cf(oo),op(),at==="menu"?g4():r!==oo.quality&&(sf(oo.quality),Ro?np=new Zf(Ro):ue=new U4(Q));return}case"pause":return tp();case"close":return op();case"map":return Tx();case"court":return f3("target:court");case"phone":return Ox();case"story":return wx();case"chapter":{if(ue.spot()?.id!=="friend:"+s)return;let r=bw(Q,s,+o);return r?(Je(r),b0(),C0(),wx()):void 0}case"decorate":return Wo(),sp();case"cancelwalk":return ue.goodbye(),b0(),Wo(),C0(),Je("Plan iptal edildi.");case"cycleTrial":{if(!Q.riding||$0||at!=="life")return;let r=ue.cycleTrial.toggle(Q);return ue.cycleTrial.active||ue.showCourse?.(null),C0(),Je(r)}case"weather":return et("weather",d5(Q));case"forecast":{Q.climate={season:+Ie("#season").value,sky:+Ie("#sky").value,time:+Ie("#lighting").value},b0(),Wo(),C0();return}case"pov":Wo(),ue.pov=!ue.pov;return;case"log":return HG();case"profile":return et("profile",e5(Q));case"skill":return!Q.sp||Q.stats[s]>=99?Je("Geli\u015Fim puan\u0131 gerekli veya \xF6zellik en y\xFCksek seviyede."):(Q.sp--,Q.stats[s]++,b0(),f3("profile"));case"league":return et("league",t5(Q));case"target":{let[,r,a,f]=Ql(Q).find(p=>p[0]===t);no={id:t,name:r,x:a,z:f},Wo(),C0();return}case"find":{let r=Q.positions?.[s]||Xf[s];no={name:ao[s][0],x:r[0],z:r[1]},Wo(),C0();return}case"social":return et("social",o5(Q));case"friend":return xD(s);case"reply":return Je(Uw(Q,s,+o)),b0(),C0(),xD(s);case"invite":return ue.home?(Je(J7(Q,s,2)),b0(),Vn()):void 0;case"meet":return Q.riding||Q.driving||Q.swim?Je("Y\xFCr\xFCy\xFC\u015F i\xE7in \xF6nce karada ve yaya olmal\u0131s\u0131n."):ue.spot()?.id!=="friend:"+s?void 0:l4[+o]&&!ue.home?Q.outing?Je("\xD6nce mevcut plan\u0131 bitir veya telefondan iptal et."):Q.cash<Wi[+o][1]?Je("Bakiyen yetersiz."):Pt(Q)<Wi[+o][2]+1?Je("Ma\xE7 saati yakla\u015Ft\u0131. Ba\u015Fka zaman plan yap\u0131n."):(Q.outing={i:s,k:+o},ue.follow(s),no=null,Wo(),b0(),C0(),Je(ao[s][0]+" seninle geliyor. "+l4[+o].name+" hedefine y\xFCr\xFC ve E tu\u015Funa bas.")):(Je(J7(Q,s,+o)),b0(),C0(),xD(s));case"interact":return Hx();case"buy":{if(Q.hand!=null)return Je(Q.hand===Wt?"\xD6nce barda\u011F\u0131 masaya b\u0131rak veya \xE7\xF6pe at.":"\xD6nce elindekini t\xFCket.");let[r,a,f]=Vo[s],p=Oo(Q,a,f);if(p)return Je(p);vi(Q,{id:s}),b0(),Wo(),C0(),Je(r+" ald\u0131n. "+(s===Wt?"F ile yudumla, G ile b\u0131rak.":"F ile t\xFCket."));return}case"consume":return Ex();case"furn":{let r=Oo(Q,eo[t][3],0);if(r)return Je(r);Q.bag.push(t),Je(eo[t][0]+" evine teslim edildi. Evde B ile yerle\u015Ftir."),b0(),C0();return}case"rep":return Ax();case"startmatch":return LG();case"simulate":return R2(Q),U_(_w(Q));case"finish":return cn?g4():Q.offers?Sx():Vn();case"abandon":return et("leave",Qo("H\xFCkmen yenilgi","Ma\xE7tan \xE7ekil?")+"<p>Bu kar\u015F\u0131la\u015Fmay\u0131 0 \u2013 3 kaybedeceksin.</p>"+_t("forfeit","\xC7ekil","primary")+_t("close","Devam et","sub"));case"forfeit":return Ro.over=!0,U_({score:[0,3],note:3,goals:0,assists:0,passes:0,forfeit:!0});case"sign":return Je($w(Q,s)),b0(),Vn()}}document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");e?f3(e.dataset.act):n.target===Ko&&$0!=="edit"&&op()});document.addEventListener("pointerover",n=>{let e=n.target.closest(".menuItem");e&&!$0&&CD([...document.querySelectorAll(".menuItem")].indexOf(e),!0)});function T4(n,e){if($0==="drill"&&n!=="Escape"){fi[n]=e,(n==="Space"||n==="KeyK")&&ue.court.game.shoot(e)&&A0("kick");return}if(!e){fi[n]=!1,Ro&&!$0&&Ro.key(n,!1);return}if(!Us){if(n==="Escape")return op();if(at==="editor"){let t=["ArrowLeft","ArrowUp","ArrowDown","ArrowRight"].indexOf(n);t>=0&&TD("nudge",t),n==="KeyR"&&TD("turn");return}if($0){$0==="work"&&n==="Space"&&Ax(),($0==="phone"&&n==="Tab"||$0==="map"&&n==="KeyM"||$0==="weather"&&n==="KeyH")&&Wo();return}if(at==="menu"){(n==="ArrowDown"||n==="KeyS")&&CD(BD+1,!0),(n==="ArrowUp"||n==="KeyW")&&CD(BD-1,!0),(n==="Enter"||n==="Space")&&f3(Ie(".menuItem.active").dataset.act);return}if(at==="life"){if(ue.auto?.busy)return;if(n==="Tab")return Ox();if(n==="KeyM")return Tx();if(n==="KeyY"&&ue.auto)return f3("vehicleMenu");if(n==="KeyP"&&ue.auto&&!Q.driving)return f3("push");if(n==="KeyT"&&Q.riding)return f3("cycleTrial");if(n==="KeyE")return Hx();if(Q.driving&&u_[n])return f3("vehicle:"+u_[n]);if(n==="KeyG"){if(ue.spot()?.id==="trunk"&&Q.car.open)return f3("cargo");if(Q.hand===Wt)return f3("putCup")}if(n==="KeyF")return Ex();if(n==="KeyH")return f3("weather");if(n==="KeyV"){ue.pov=!ue.pov,C0();return}if(n==="Space"&&!Q.riding&&!Q.driving&&!ue.auto?.manual)return ue.leap();if(n==="KeyB")return sp();fi[n]=!0}at==="match"&&Ro.key(n,!0)}}document.addEventListener("keydown",n=>{if(!(n.ctrlKey||n.metaKey||n.altKey)){if(n.code==="F3"){n.preventDefault(),n.repeat||(Ie("#fps").hidden=!Ie("#fps").hidden);return}if(n.code==="Enter"&&n.target.id==="fuelCash"){n.preventDefault(),n.repeat||f3("fuel:custom");return}n.code!=="Escape"&&n.target.matches("input,select")||((n.code==="Tab"&&at==="life"||!$0&&at!=="create"&&["Space","Enter","ArrowDown","ArrowUp"].includes(n.code)||["work","drill"].includes($0)&&n.code==="Space")&&n.preventDefault(),n.repeat||T4(n.code,!0))}});document.addEventListener("keyup",n=>T4(n.code,!1));var Zi=null,er=null,l_=new Map;document.addEventListener("pointerdown",n=>{let e=n.target.closest("[data-key]");if(e){e.setPointerCapture(n.pointerId),l_.set(n.pointerId,e),e.classList.add("down"),T4(e.dataset.key,!0);return}if(n.target.closest(".stick")){let t=n.target.closest(".stick");t.setPointerCapture(n.pointerId);let o=t.getBoundingClientRect();er={id:n.pointerId,el:t,x:o.x+o.width/2,y:o.y+o.height/2};return}if(at==="editor"&&n.target===ep)return GG(n);n.target===ep&&at==="life"&&!$0&&(Zi={x:n.clientX,y:n.clientY,id:n.pointerId},ep.setPointerCapture(n.pointerId))});document.addEventListener("pointermove",n=>{if(er?.id===n.pointerId){let e=n.clientX-er.x,t=n.clientY-er.y;er.el.firstChild.style.transform="translate("+pe(e,-31,31)+"px,"+pe(t,-31,31)+"px)";for(let[o,s]of["KeyA","KeyD","KeyW","KeyS"].entries())T4(s,[-e,e,-t,t][o]>12)}Zi?.id===n.pointerId&&at==="life"&&!$0&&(ue.yaw+=(n.clientX-Zi.x)*.0068,ue.pitch=pe(ue.pitch+(n.clientY-Zi.y)*.004,-.88,.52),Zi.x=n.clientX,Zi.y=n.clientY)});function Lx(n){if(er?.id===n.pointerId){er.el.firstChild.style.transform="";for(let t of["KeyA","KeyD","KeyW","KeyS"])T4(t,!1);er=null}Zi?.id===n.pointerId&&(Zi=null);let e=l_.get(n.pointerId);e&&(T4(e.dataset.key,!1),l_.delete(n.pointerId),e.classList.remove("down"))}document.addEventListener("pointerup",Lx);document.addEventListener("pointercancel",Lx);window.addEventListener("blur",()=>{tr(),$0||tp()});window.addEventListener("pagehide",()=>{["life","editor"].includes(at)&&b0()});document.addEventListener("visibilitychange",()=>{mD&&cf(oo),document.hidden&&(b0(),tp())});function FG(){(Yi.width!==innerWidth||Yi.height!==innerHeight)&&(Yi.width=innerWidth,Yi.height=innerHeight);let n=Yi.getContext("2d"),e=Yi.width,t=Yi.height;n.clearRect(0,0,e,t);for(let o=0;o<125;o++){let s=te(o+2),i=(te(o)+Ji*(.21+s*.48))%1,r=(te(o+207)*1.14-i*.14)*e,a=i*(t+43)-21;n.strokeStyle="rgba(205,238,255,"+(.038+s*.13)+")",n.lineWidth=.42+s,n.beginPath(),n.moveTo(r,a),n.lineTo(r-3*s,a+22*s),n.stroke()}}var yx=0;function zx(n){let e=Math.min(.14,(n-yx)/1e3);if(yx=n,Ji+=e,R9(at==="life"&&Q.driving&&!$0&&!Us&&!ue.auto?.busy&&!mo(Q.car)?ue.auto.drive:null,ue?.pov),I9(at==="match"?$0?"break":"match":at==="life"?ue?.home?"home":ue?.location().startsWith("K\u0131y\u0131")?"cafe":ue?.location()==="Spor salonu"||ue?.location().startsWith("Pulse")?"gym":"street":"menu"),at==="menu"&&FG(),$0==="drill"&&WG(e),at==="life"&&!Us&&(!$0||$0==="work")){if($0==="work")m4.t+=e,m4.pos=(1-Math.cos(m4.t*4.21))*.5,Ie(".reps b").style.left=m4.pos*100+"%";else{let o=Q.guest;ue.auto?.station.active||Rr(Q,e*1.1),o!==Q.guest&&ue.home&&Vn(),Ji-ux>6&&(b0(),ux=Ji),Ji-dx>.116&&(C0(),dx=Ji),Fn>0&&(Fn-=e,Fn<=0&&(ue.pose==="sit"&&(Q.z+=ue.onSwing?1.033:.77),ue.onSwing=!1,ue.pose=""))}let t=Math.max(1,Math.ceil(e/.045));for(let o=0;o<t;o++)ue.update(e/t,fi,Ji)}at==="match"&&!Us&&!$0&&(Ro.update(e),np.move(e),Gx()),!ep.hidden&&Zo&&(!$0||$0==="work"||$0==="edit"||$0==="drill"||at!==Ux)&&z9(n,oo.adaptive!==!1),Ux=at,requestAnimationFrame(zx)}g4();requestAnimationFrame(zx);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
