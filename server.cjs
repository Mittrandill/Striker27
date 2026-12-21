const http=require('node:http'), fs=require('node:fs')
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',woff2:'font/woff2',svg:'image/svg+xml'}
const port=Number(process.env.PORT || 5277)
http.createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
  if(!/^(?:index\.html|striker\.js|style\.css|(?:art|fonts)\/[\w-]+\.(?:png|woff2|svg))$/.test(path))return res.writeHead(404).end()
  fs.readFile(__dirname+'/'+path,(err,body)=>err?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.split('.').pop()]}).end(body))
}).listen(port,'127.0.0.1',()=>console.log('STRIKER 27   http://127.0.0.1:'+port))
