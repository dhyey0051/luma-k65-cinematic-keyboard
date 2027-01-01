import http from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.mp4':'video/mp4','.glb':'model/gltf-binary','.json':'application/json'};
const port=Number(process.env.PORT||8765);
const server=http.createServer((req,res)=>{
  try{
    const u=new URL(req.url,'http://127.0.0.1');const pathname=decodeURIComponent(u.pathname);
    const f=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
    const stat=statSync(f);if(!stat.isFile()){res.writeHead(404);return res.end()}
    const headers={'Content-Type':types[path.extname(f).toLowerCase()]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'};
    const range=req.headers.range;let start=0,end=stat.size-1,status=200;
    if(range){const m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m||(!m[1]&&!m[2])){res.writeHead(416,{'Content-Range':'bytes */'+stat.size});return res.end()}
      if(!m[1]){start=Math.max(0,stat.size-Number(m[2]));}else{start=Number(m[1]);end=m[2]?Math.min(end,Number(m[2])):end}
      if(start<0||start>end||start>=stat.size){res.writeHead(416,{'Content-Range':'bytes */'+stat.size});return res.end()}
      status=206;headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size;
    }
    headers['Content-Length']=end-start+1;res.writeHead(status,headers);
    if(req.method==='HEAD')return res.end();
    createReadStream(f,{start,end}).pipe(res)
  }catch(err){res.writeHead(404);res.end('Not found')}
});
server.listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port));
