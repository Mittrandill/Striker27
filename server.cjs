const http=require('node:http'), fs=require('node:fs')
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',svg:'image/svg+xml'}
const port=Number(process.env.PORT || 5277)
http.createServer((req,res)=>{
  let path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
  if(!/^(?:index\.html|metahuman\.html|striker\.metahuman\.js|comparison\.html|striker\.js|style\.css|(?:art|fonts)\/[\w-]+\.(?:png|woff2|svg)|maps\/(?:pbr\/)?[\w-]+\.jpg)$/.test(path))return res.writeHead(404).end()
  if(path==='striker.js'&&fs.existsSync(__dirname+'/striker.web.js'))path='striker.web.js'
  const file=__dirname+'/'+path
  fs.stat(file,(err,stat)=>{
   if(err||!stat.isFile())return res.writeHead(404).end()
   const etag='"'+stat.size+'-'+Math.floor(stat.mtimeMs)+'"'
   if(req.headers['if-none-match']===etag)return res.writeHead(304,{ETag:etag}).end()
   res.writeHead(200,{'Content-Type':mime[path.split('.').pop()],'Content-Length':stat.size,ETag:etag,'Cache-Control':'no-cache'})
   if(req.method==='HEAD')return res.end()
   fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
  })
}).listen(port,'127.0.0.1',()=>console.log('STRIKER 27   http://127.0.0.1:'+port))
