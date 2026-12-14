// Inline public/app.js into public/index.html to make the one-file Botworks.html.
import {readFileSync,writeFileSync} from 'node:fs'
const page=readFileSync('public/index.html','utf8'),code=readFileSync('public/app.js','utf8')
const tag='<script src=app.js></script>'
if(!page.includes(tag))throw Error('script tag not found in public/index.html')
if(/<\/script/i.test(code))throw Error('bundle contains </script')
writeFileSync('Botworks.html',page.replace(tag,()=>'<script>'+code+'</script>'))
console.log('Botworks.html',(code.length/1e6).toFixed(2)+' MB bundle inlined')
