const {build}=require('esbuild')
const {gzipSync}=require('node:zlib')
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
// Embed a local worker in the web bundle. Blob URLs also work in the
// double-click launcher where file origins cannot import a module worker.
exports.bundle=async options=>{
 const plugins=[...(options.plugins||[]),local]
 const define={...options.define}
 if(options.platform!=='node'&&options.format==='iife'){
  const result=await build({entryPoints:[path.join(__dirname,'src/groom-worker.js')],
   format:'iife',bundle:true,minify:true,write:false,target:'es2020',plugins:[local]})
  define['globalThis.strikerGroomer']=JSON.stringify(gzipSync(result.outputFiles[0].contents).toString('base64'))
 }
 return build({...options,plugins,define})
}
