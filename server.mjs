import {createServer} from 'node:http'
import {existsSync,readFileSync} from 'node:fs'
createServer(async(req,res)=>{
const path=req.url
if(path==='/'||path==='/app.js'){
res.setHeader('Content-Type',path==='/'?'text/html; charset=utf-8':'application/javascript')
return res.end(readFileSync('public/'+(path==='/'?'index.html':'app.js')))}
if(path==='/interpret'&&req.method==='POST'&&req.headers['content-type']==='application/json'){
 try{
  let body=''
  req.setEncoding('utf8')
  for await(const chunk of req){body+=chunk;if(body.length>3000)throw Error()}
  const {interpretEnglish}=await import('./english.mjs')
  return res.end(JSON.stringify({suggestion:await interpretEnglish(JSON.parse(body).text)}))
 }catch{res.writeHead(503);return res.end('{}')}
}
if(path==='/status')return res.end(JSON.stringify({interpreter:existsSync('models/qwen.gguf')}))
res.writeHead(404);res.end()
}).listen(process.env.PORT||3000,process.env.HOST||'127.0.0.1')
