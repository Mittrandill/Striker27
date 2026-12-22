const {build}=require('esbuild')
const path=require('node:path')

// In restricted Windows profiles the resolver may not enumerate parent
// directories above the project. The game imports only local files and Three.
const local={
 name:'project-imports',
 setup(b){
  b.onResolve({filter:/.*/},({path:id,resolveDir,kind})=>{
   if(id==='three')return {path:path.join(path.dirname(require.resolve('three')),'three.module.js')}
   if(id.startsWith('three/'))return {path:require.resolve(id)}
   if(kind==='entry-point'||id.startsWith('.'))return {path:path.resolve(resolveDir||__dirname,id)}
  })
 }
}
exports.bundle=options=>build({...options,plugins:[...(options.plugins||[]),local]})
