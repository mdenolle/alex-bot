import {createServer} from 'node:http'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
const hook=process.env.COMPANY_WEBHOOK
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
if(path==='/status')return res.end(JSON.stringify({enabled:true,connected:!!hook}))
if(path==='/order'&&req.method==='POST'&&req.headers['content-type']==='application/json'){
try{
let data=''
req.setEncoding('utf8')
for await(const chunk of req){data+=chunk;if(data.length>8000000)throw Error()}
const {approved,email,city,state,notes,preview,stl}=JSON.parse(data)
if(approved!==true||(hook&&!email)||!state||!Array.isArray(notes))throw Error()
const mesh=Buffer.from(stl,'base64')
if(mesh.length!==84+50*mesh.readUInt32LE(80))throw Error()
const folder='inbox/'+Date.now()+'-'+crypto.randomUUID()
mkdirSync(folder,{recursive:true})
writeFileSync(folder+'/robot.stl',mesh)
writeFileSync(folder+'/preview.jpg',Buffer.from(preview.split(',')[1],'base64'))
writeFileSync(folder+'/request.json',JSON.stringify({email,city,state,notes,scaleMillimeters:25},null,2))
console.log('Design received in '+folder)
const receipt=forwarded=>res.end(JSON.stringify({id:folder.slice(6),forwarded}))
if(!hook)return receipt(false)
try{
const reply=await fetch(hook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'design_review',email,city,state,notes,preview,stl,scaleMillimeters:25}),signal:AbortSignal.timeout(15000)})
return receipt(reply.ok)
}catch{return receipt(false)}
}catch{res.writeHead(502);return res.end()}}
res.writeHead(404);res.end()
}).listen(process.env.PORT||3000)
