import http from "http"; import fs from "fs"; import path from "path";
const root = path.resolve(process.argv[2] || "."); const port = +process.argv[3] || 5500;
const types = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".json":"application/json"};
http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split("?")[0]); if(p.endsWith("/"))p+="index.html";
 const f=path.join(root,p); if(!f.startsWith(root)||!fs.existsSync(f)){res.writeHead(404,{"content-type":"text/html"});return res.end(fs.readFileSync(path.join(root,"404.html")));}
 res.writeHead(200,{"content-type":types[path.extname(f)]||"application/octet-stream"}); fs.createReadStream(f).pipe(res);}).listen(port,()=>console.log("serving",root,"on",port));
