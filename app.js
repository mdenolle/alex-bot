import {picker,parseShape,shapeMesh} from './shapes.js'
import {findAnimal,profile,wildlife,names} from './wildlife.js'
import {proportions} from './proportions.js'
import {correction} from './spelling.js'
import {shortcut,normalize,extraColors,tr,lang,localWord,languageChanged} from './languages.js'
import {plan,subject} from './commands.js'
import {animalChassis} from './cat.js'
const quadruped=k=>['cat','dragon','rabbit','dog'].includes(k)
import {chassis} from './chassis.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {STLExporter} from 'three/addons/exporters/STLExporter.js'
import {createIcons,Bot,Calculator,Plus,MessagesSquare,ArrowUp,Box,Download,Maximize,Rotate3d,Minus,RotateCcw,Dog,Rocket,Heart,Check} from 'lucide'
const $=s=>document.querySelector(s), icons=()=>createIcons({icons:{Bot,Calculator,Plus,MessagesSquare,ArrowUp,Box,Download,Maximize,Rotate3d,Minus,RotateCcw,Dog,Rocket,Heart,Check}})
const area=$('article'),scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,100),renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
area.prepend(renderer.domElement)
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const model=new T.Group()
scene.add(model,new T.HemisphereLight(0xe5f4ff,0x889cc6,1.7))
function light(x,y,z,c,p){let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
light(-5,8,5,0xfffaff,2);light(4,3,-5,0x87eaff,3)
const palette={mint:0x44ebc4,blue:0x528aff,purple:0xb085ff,pink:0xff83b0,orange:0xff923d,yellow:0xffda52,red:0xff424c,green:0x57ea72,white:0xffffff,black:0x242936,gold:0xffb320,silver:0xacbdd3,gray:0x889199,brown:0x975532,teal:0x009d93,cyan:0x00ffff}
for(const [name,value] of Object.entries(extraColors))if(!Object.hasOwn(palette,name))palette[name]=value
let state,zoom,yaw,pitch
const dark=0x222e42,white=0xd6e2f3,glass=0x060d1b
function part(g,c,x,y,z,glow=false,parent=model){
let m=new T.Mesh(g,glow?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.31,metalness:(quadruped(state?.kind)||state?.kind==="robot")?.46:.13}))
m.position.set(x,y,z);parent.add(m);return m}
function box(x,y,z,w,h,d,r,c,lit){return part(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,lit)}
function disk(x,y,z,r,h,c,axis='y',parent=model){let m=part(new T.CylinderGeometry(r,r,h,28),c,x,y,z,false,parent);if(axis=='x')m.rotation.z=Math.PI/2;if(axis=='z')m.rotation.x=Math.PI/2;return m}
disk(0,-.13,0,2.38,.2,dark,'y',scene)
for(let r of [2.16,2.38])part(new T.TorusGeometry(r,.012,8,128),0x54dfcd,0,r>2.2?-.08:-.022,0,true,scene).rotation.x=Math.PI/2
const contact=new T.Mesh(new T.PlaneGeometry(4.76,4.76),new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{spread:{value:.4}},
 vertexShader:'varying vec2 v; void main(){v=(uv-.5)*4.76;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;uniform float spread;void main(){vec2 d=(vec2(abs(v.x),v.y)-vec2(spread,-.15))*vec2(2.5,1.6);gl_FragColor=vec4(.005,.008,.014,.91*exp(-dot(d,d)));}'
}))
contact.rotation.x=-Math.PI/2;contact.position.y=-.012;scene.add(contact)
function draw(){
const w=area.clientWidth||1,h=area.clientHeight||1,s=Math.max(3.85,3.1*h/w)/zoom
renderer.setSize(w,h,false);Object.assign(cam,{left:-s*w/h,right:s*w/h,top:s,bottom:-s})
cam.position.set(0,2.45+12*Math.sin(pitch),12*Math.cos(pitch));cam.lookAt(0,2.45,0);cam.updateProjectionMatrix();contact.visible=state?.kind==="robot";contact.rotation.order="YXZ";contact.rotation.y=yaw;contact.material.uniforms.spread.value=(state?.wheels?1.05:state?.legs===1?0:.452)*model.scale.x;model.rotation.y=yaw;renderer.render(scene,cam)}
const forms={dragon:/dragons?/,cat:/\b(cat|kitten|kitty|feline|robocat|catbot|kittycat|tabby|cats|kittens)\b/,dog:/dogs?|puppy|puppies|doggy|doggo/,spider:/spiders?/,rabbit:/rabbit|bunny/,bird:/birds?/,rocket:/rocket|spaceship/,car:/\b(cars?|rover|racecar)\b/,drone:/drones?/,star:/\bstar\b/,heart:/heart/,cone:/cones?/,cylinder:/cylinder|tube|canister/,cube:/cube|box|square|block/,sphere:/ball|sphere|round|circle|orb/,robot:/android|mech|droid|robots?|bot|humanoid|helper/}
function interpret(s,kind){
s=s.replace(/\bgolden\b/g,'gold').replace(/\bgrey\b/g,'gray')
.replace(new RegExp('\\b(eyes?|wings?|ears?|arms?|legs?|wheels?|horns?|tail|body) (?:to |are |to be )?('+Object.keys(palette).join('|')+')\\b','g'),'$2 $1')
.replace(/\bround (eyes|ears|wheels)\b/g,'$1')

let changed=!!kind
if(kind&&kind!==state.kind){
const animal=['dragon','dog','cat','rabbit'].includes(kind)
state={kind,color:kind==='cat'?'orange':(animal||kind==='robot')?'silver':'mint',eyes:2,legs:animal?4:kind==='spider'?8:kind==='robot'?2:0,arms:kind==='robot'?2:0,wheels:kind==='car',wings:kind==='bird',ears:animal&&kind!=='dragon',spikes:kind==='dragon',tail:animal,horns:kind==='dragon',antenna:kind==='robot',face:true}
}
if(!state.kind)return false
if(/wingless/.test(s))state.wings=false
if(quadruped(state.kind)&&/armor|pistons|vents/.test(s)){
 if(/armor/.test(s))state.armor=!/(remove|no|without) (the )?armor/.test(s)
 if(/pistons|vents/.test(s))state.mechanical=!/(remove|no|without) (the )?(pistons|vents)/.test(s)
}
if(!state.species&&quadruped(state.kind)&&/mech|robot|cyber|metal|android|droid/.test(s)){
 if(state.mechanical&&/more|extra|even/.test(s))state.armor=true
 state.mechanical=true
}
s=s.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten)\b/g,w=>'zero one two three four five six seven eight nine ten'.split(' ').indexOf(w))
for(let match of s.matchAll(new RegExp('\\b('+Object.keys(palette).join('|')+')(?: (eyes?|wings?|ears?|arms?|legs?|wheels?|horns?|tail|body))?\\b','g'))){
let [,color,target]=match
state[target&&target!='body'?target.replace(/s$/,'')+'Color':'color']=color;changed=true}
for(let m of s.matchAll(/\b(antenna[s]?|wheels?|tires?|ears?|wings?|horns?|tail|face|arms?|legs?|feet|eyes?|hat|crown|jetpack|spikes?)\b/g)){
let key=m[1].replace(/s$/,'')
key=({tire:'wheel',feet:'leg'})[key]||key
let before=s.slice(0,m.index).split(/,| and | with /).pop()
let remove=/\b(0|no|without|remove|lose|delete|take off|don’t|don't|do not)\b/.test(before)
if(['eye','arm','leg'].includes(key)){
state[key+'s']=remove?0:Math.min(10,Number(before.match(/\b\d+\b/g)?.at(-1)?? (m[1]===key?1:state[key+'s']||2)))
if(key==='eye'&&!remove)state.face=true
if(key==='leg'&&!remove)state.wheels=false
}else{
state[['wheel','ear','wing','horn','spike'].includes(key)?key+'s':key]=!remove
if(key==='wheel'&&!remove){if(state.legs)state.previousLegs=state.legs;state.legs=0}
if(key==='wheel'&&remove&&state.previousLegs&&!state.legs){state.legs=state.previousLegs;delete state.previousLegs}}
changed=true}
if(/\b(tall|long|wide|short|flat)\b/.test(s)){state.stretch=/tall|long/.test(s)?1.5:.65;changed=true}
if(/\b(bigger|larger|smaller|tiny|huge)\b/.test(s))state.size=Math.max(.4,Math.min(1.35,(state.size||1)*(/smaller|tiny/.test(s)?.8:1.2)))
return changed}
function sculpt(c){
const a=state,k=a.kind,paint=(key,fallback=c)=>palette[a[key+'Color']]??fallback
function oval(x,y,z,w,h,d,col){let p=part(new T.SphereGeometry(1,28,18),col,x,y,z);p.scale.set(w,h,d);return p}
function cone(x,y,z,r,h,col){return part(new T.ConeGeometry(r,h,32),col,x,y,z)}
let top=3.6,front=1,y=2.35
if(a.freeShape){
 const shape=shapeMesh(a,c,part)
 top=shape.h;y=top*.5;front=shape.d*.5
}else if(a.species){top=wildlife({a,c,paint,box,disk,cone,oval,model})}
else if(quadruped(k)){animalChassis({a,c,paint,box,disk,part,cone,model,shapeMesh});top=k==='dragon'?4.26:2.4+1.46*(a.headScale||1)}
else if(k==='robot'){
chassis({a,c,paint,box,disk,model,shapeMesh,part})
top=5.32
}else if(k==='car'){
box(0,1.19,0,2.9,1.1,3.9,.38,c);box(0,1.94,-.29,2.45,1.15,2.38,.45,dark)
box(0,2.46,-.29,2,.18,1.85,.09,c);top=2.52;y=1.24;front=1.94
}else if(k==='rocket'||k==='cylinder'||k==='cone'){
if(k==='cone'){cone(0,2,0,1.85,3.5,c);front=.94;y=1.97;top=3.75}
else{disk(0,2,0,1.08,3,c);front=1.07;top=3.5}
if(k==='rocket'){cone(0,4.09,0,1.1,1.28,white);top=4.73;disk(0,.48,0,.85,.43,dark)
for(let i of [-1,1])cone(i*1.12,.86,0,.59,1.72,c)}
}else if(k==='star'||k==='heart'){
let shape=new T.Shape()
for(let i=0;i<=100;i++){
let t=i*Math.PI/50,r=i%20===0?1.88:.93
if(k==='star'&&i%10)continue
let x=k==='star'?r*Math.sin(t):1.7*Math.sin(t)**3,h=k==='star'?r*Math.cos(t):.1*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))
shape[i?'lineTo':'moveTo'](x,h)}
part(new T.ExtrudeGeometry(shape,{depth:.78,bevelThickness:.12,bevelSize:.12,bevelSegments:4}),c,0,2.2,-.39);front=.5;y=2.2;top=3.53
}else if(k==='cube'){box(0,2.2,0,2.8,2.8,2.8,.18,c);front=1.39}
else if(k==='bird'||k==='spider'){
 const bird=k==='bird'
 y=bird?2.58:1.94;top=y+.85;front=1.12
 box(0,y,0,2.49,1.71,2.26,.44,c)
 box(0,y-.74,0,2.29,.42,2.03,.16,dark)
 if(bird)cone(0,y-.48,1.33,.27,.71,palette.gold).rotation.x=Math.PI/2
 for(const i of [-1,1]){
 disk(i*1.23,y,0,.41,.23,dark,'x')
 disk(i*1.37,y,0,.26,.09,white,'x')
 if(bird&&!a.wheels){disk(i*.58,1.14,0,.16,1.29,dark);box(i*.58,.51,.21,.67,.23,1,.09,c)}
 }
}
else{let h=k==='drone'?.7:1.5;oval(0,2.1,0,1.55,h,1.47,c);y=2.1;top=y+h;front=1.42}
if(!a.species&&k!=='robot'&&!quadruped(k)&&a.face&&a.eyes){
let w=Math.min(1.08, .35+a.eyes*.29)
box(0,y,front,w*2,.85,.42,.21,glass)
for(let j=0;j<a.eyes;j++)oval((j-(a.eyes-1)/2)*1.65*w/a.eyes,y,front+.21,Math.min(.13,.62/a.eyes),.2,.06,paint('eye',0x98ffff))}
if(a.head!==false&&k!=='robot'&&a.antenna){disk(0,top+.24,0,.055,.68,dark);oval(0,top+.6,0,.2,.2,.2,c)}
if(a.head!==false&&(a.hat||a.crown)){disk(0,top,.1,1.09,.12,dark);disk(0,top+.29,.1,.78,.61,a.crown?palette.yellow:dark)}
for(let i of [-1,1]){
if(!a.species&&!quadruped(k)&&a.ears){
let col=paint('ear')
if(k==='dog'||k==='rabbit')oval(i*1.04,top+(k==='dog'?-.74:.49),.68,.37,1,.34,col).rotation.z=i*.27
else cone(i*.81,top-.04,.62,.51,1.21,col).rotation.z=-i*.25}
if(!a.species&&a.head!==false&&a.horns&&k!=="dragon")cone(i*.53,top+.24,.37,.23,1,paint('horn',palette.yellow))
if(!a.species&&a.wings){
 disk(i*.82,2,-.36,.267,.42,dark,'x')
 for(let n=0;n<3;n++)box(i*(1.67-.14*n),2.34-.36*n,-.37,2.51-.31*n,.32,.41,.078,paint('wing',c)).rotation.z=i*(.57-.18*n)
}
if(k!=='robot'&&(!quadruped(k)||a.species)&&a.wheels)for(let z of [-1,1]){
let x=i*(k==='car'?1.44:1)
disk(x,.65,z,.65,.49,glass,'x');disk(x+i*.25,.65,z,.39,.08,paint('wheel'),'x')}
if(k==='drone')for(let z of [-1,1]){
box(i*1.48,2.14,z,1.32, .19,.19,.09,dark);disk(i*2,2.34,z,.2,.53,c);box(i*2,2.63,z,1.83,.08,.22,.04,white)}
}
for(let j=0;!a.species&&k!=='robot'&&!quadruped(k)&&j<a.legs;j++){
let i=j%2?1:-1,z=(Math.floor(j/2)-(Math.ceil(a.legs/2)-1)/2)*Math.min(1.47,3/Math.ceil(a.legs/2)),x=a.legs===1?0:i*(k==='spider'?1.72:.62)
box(x,.83,z,.42,1.67,.49,.2,paint('leg',dark)).rotation.z=k==='spider'?i*.87:0
box(k==='spider'?x*1.32:x,.23,z+.08,.71,.46,.81,.2,paint('leg'))}
for(let j=0;k!=='robot'&&j<a.arms;j++){let i=j%2?1:-1,h=1.76-Math.floor(j/2)*.53
oval(i*1.29,h,0,.79,.29,.35,paint('arm')).rotation.z=-i*.45;oval(i*1.99,h-.32,0,.35,.35,.35,dark)}
if(!a.species&&!quadruped(k)&&a.tail)for(let n=0;n<9;n++)oval(.18*n,1.38+.018*n*n,-1-.23*n,.39-.024*n,.38-.02*n,.39,paint('tail'))
if(a.spikes&&k!=='dragon')for(let j=-2;j<=2;j++)cone(j*.43,top+.09-.13*j*j,0,.24,.75,white)
if(a.jetpack)box(0,2,-1.1,1.6,1.8,1,.3,dark)
model.scale.set(1,a.stretch||1,1);model.position.set(0,0,0);model.rotation.y=0
let bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),f=Math.min(5/size.y,5.25/size.x,5/size.z)
f*=a.size||1;model.scale.multiplyScalar(f);model.position.y=-bounds.min.y*f
}

function build(){
$('.top b').textContent=(state.species||(state.freeShape&&state.geometry)||localWord(state.kind)).replace(/^./,v=>v.toUpperCase())+' · 3D'
while(model.children.length){let m=model.children.pop();m.geometry.dispose();m.material.dispose()}
let {color}=state;sculpt(palette[color])
$('#colors').replaceChildren()
for(let key of [...new Set([...Object.keys(palette).slice(0,6),color])]){
let b=document.createElement('button');b.title=key;b.style.background='#'+palette[key].toString(16).padStart(6,'0');if(key==color)b.className='selected';b.onclick=()=>submit(key);$('#colors').append(b)}
draw()}
function shapeView(){return state.freeShape&&/prism|pyramid|cylinder|cone|cube|hedron|frustum/.test(state.geometry)}
function home(){yaw=state.kind==='dragon'?-.82:quadruped(state.kind)||state.species&&state.kind==='sphere'?-.69:-.32;pitch=shapeView()?.46:.12;zoom=1;draw()}
$('#home').onclick=home
$('#plus').onclick=()=>{zoom=Math.min(2,zoom+.15);draw()}
$('#minus').onclick=()=>{zoom=Math.max(.55,zoom-.15);draw()}
$('#full').onclick=()=>area.classList.toggle('big')
document.addEventListener('keydown',e=>{if(e.key=='Escape')area.classList.remove('big')})
let canvas=renderer.domElement
canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){yaw+=e.movementX*.012;pitch=T.MathUtils.clamp(pitch+e.movementY*.008,-.5,1.3);draw()}}
new ResizeObserver(draw).observe(area)
function save(data,file){let a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(new Blob([data]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function meshFile(){stopMotion();let copy=model.clone();copy.rotation.set(Math.PI/2,0,0);copy.scale.multiplyScalar(25);copy.position.z=copy.position.y*25;copy.position.y=0;copy.updateMatrixWorld();return new STLExporter().parse(copy,{binary:true})}
function stl(){save(meshFile(),'robot.stl')}
$('#download').onclick=stl
const chat=$('#chat'),input=$('textarea'),modal=$('dialog'),content=$('#content')
const label='<div class="row label"><div class=avatar><i data-lucide=bot></i></div>Bot assistant</div>'
let stage,notes
function signature(){
return JSON.stringify([model.scale,model.children.map(m=>[m.geometry.type,m.geometry.type==="ExtrudeGeometry"?null:m.geometry.parameters,m.material.color.getHex(),m.position,m.quaternion,m.scale])])}
let stopMotion=()=>{}
function animate([action,...rest]){
const start=performance.now(),base=model.position.y,angle=yaw
const legs=model.children.filter(m=>m.userData.stride).map(m=>({
 m,pivot:new T.Vector3(...m.userData.stride.hip),side:m.userData.stride.side,pos:m.position.clone(),q:m.quaternion.clone()
}))
const axis=new T.Vector3(1,0,0),turn=new T.Quaternion()
let id
stopMotion=()=>{cancelAnimationFrame(id)
for(const {m,pos,q} of legs){m.position.copy(pos);m.quaternion.copy(q)}
model.position.y=base;yaw=angle;draw();stopMotion=()=>{}}
function frame(now){
let t=Math.min(1,(now-start)/1800)
if(t>=1){stopMotion();if(rest.length)animate(rest);return}
const envelope=Math.sin(Math.PI*t),phase=2*Math.PI*t*(action==='run'?5:3)
if(action==='walk'||action==='run'){
 const swing=(action==='run'?.46:.27)*Math.sin(phase)*Math.min(1,envelope*5)
 for(const {m,pivot,side,pos,q} of legs){
  turn.setFromAxisAngle(axis,swing*side)
  m.position.copy(pos).sub(pivot).applyQuaternion(turn).add(pivot)
  m.position.y+=Math.max(0,side*Math.cos(phase))*.13*envelope
  m.quaternion.copy(q).premultiply(turn)
 }
 model.position.y=base-.45*swing*swing
}
else if(action==='dance'){
 yaw=angle+envelope*.67*Math.sin(phase)
 model.position.y=base+.25*envelope*Math.pow(Math.sin(phase),2)
}
else if(action==='spin')yaw=angle+Math.PI*(1-Math.cos(Math.PI*t))
else model.position.y=base+(action==='fly'?1.15*Math.sin(Math.PI*t):.88*Math.abs(Math.sin(3*Math.PI*t)))
draw();id=requestAnimationFrame(frame)}
id=requestAnimationFrame(frame)}
const shelf=$('#designs'),library=new Map(),prefix='botworks.design.'
let active=null
try{
 for(const key of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
  try{
   const item=JSON.parse(localStorage.getItem(key))
   if(item.id===key && Object.hasOwn(forms,item.state.kind)&&Array.isArray(item.notes))library.set(key,item)
  }catch{}
 }
}catch{}
function tabs(){
 document.body.classList.toggle('hasDesigns',library.size>0)
 shelf.replaceChildren()
 for(const item of [...library.values()].sort((a,b)=>b.created-a.created)){
  const btn=document.createElement('button'),img=document.createElement('img'),name=document.createElement('span')
  img.src=item.thumb;img.alt=''
  name.textContent=item.state.species||(item.state.freeShape&&item.state.geometry)|| (lang()?localWord(item.state.kind)+' · '+localWord(item.state.color):item.state.color+' '+item.state.kind)
  btn.title=item.notes.at(-1);btn.setAttribute('aria-pressed',String(active===item.id))
  btn.append(img,name);btn.onclick=()=>restore(item)
  const tab=document.createElement('div'),remove=document.createElement('button')
  tab.className='designTab'
  remove.className='removeTab'
  remove.textContent='×'
  remove.setAttribute('aria-label','Delete '+name.textContent)
  remove.onclick=()=>confirmDelete(item)
  tab.append(btn,remove)
  shelf.append(tab)
 }
}
function confirmDelete(item){
 open('Do you want to delete this tab?', '<div class="row deletion"><img alt="" width="80" height="80"><b></b></div><p>This removes the saved design from this browser. You can’t undo it.</p><div class="row"><button id="keepTab">No</button><button id="deleteTab">Yes</button></div>')
 $('.deletion img').src=item.thumb
 $('.deletion b').textContent=item.state.species||(item.state.freeShape&&item.state.geometry)||item.state.color+' '+item.state.kind
 $('#keepTab').onclick=()=>modal.close()
 $('#keepTab').focus()
 $('#deleteTab').onclick=()=>{
  try{localStorage.removeItem(item.id)}
  catch{content.querySelector('p').textContent='Unable to remove this design from browser storage.';return}
  library.delete(item.id)
  modal.close()
  if(active!==item.id)return tabs()
  const next=[...library.values()].sort((a,b)=>b.created-a.created)[0]
  if(next)restore(next)
  else start()
 }
}
function remember(){
 const previous=library.get(active)
 if(!previous)active=prefix+Date.now()+'-'+Math.random().toString(36).slice(2)
 const pic=document.createElement('canvas'),ctx=pic.getContext('2d')
 pic.width=pic.height=112
 const side=Math.min(canvas.width,canvas.height)
 ctx.drawImage(canvas,(canvas.width-side)/2,(canvas.height-side)/2,side,side,0,0,112,112)
 const item={id:active,created:library.get(active)?.created||Date.now(),state:{...state},notes:[...notes],thumb:pic.toDataURL('image/webp',.84)}
 library.set(active,item)
 try{localStorage.setItem(active,JSON.stringify(item))}
 catch{$('#storage').style.display='block';$('#storage').textContent='Storage unavailable. Latest changes only last until reload.'}
 tabs()
 shelf.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function restore(item){
 stopMotion();active=item.id;state={...item.state};notes=[...item.notes];stage='confirm'
 if(state.kind==='dragon'&&state.spikes===undefined){
 state.spikes=true;state.ears=false
 if(!notes.some(n=>/wings?/i.test(n)))state.wings=false
}
input.value='';input.placeholder=changeHint() 
 document.body.classList.remove('empty');chat.replaceChildren()
 tabs();home();build()
 for(const note of notes)say(note,true)
 say('Reopened your '+state.color+' '+(state.species||(state.freeShape&&state.geometry)||state.kind)+'. What would you like to change?',false,{'Confirm design':()=>submit('Confirm design'),'Keep editing':()=>submit('Keep editing')})
}

function start(){
active=null;tabs()
stopMotion()

state={};stage='edit';notes=[];input.value=''
document.body.classList.add('empty');input.placeholder='Describe what you want to make…'
chat.innerHTML='<h1>What do you want to build?</h1><p>Describe the shape, colors and parts. Send your idea to see it in 3D.</p>'
icons();home();localize();input.focus()}
function say(t,user=false,actions={}){
if(!user)chat.insertAdjacentHTML('beforeend',label)
let p=document.createElement('p');p.textContent=t;if(user)p.className='user';chat.append(p)
let row=document.createElement('div');row.className='row actions'
Object.entries(actions).forEach(([name,fn],i)=>{let b=document.createElement('button');b.textContent=actionName(name);b.onclick=fn;if(!i)b.className='primary';row.append(b)})
if(row.children.length)chat.append(row);icons();chat.scrollTop=chat.scrollHeight}
function math(t){
let s=t.toLowerCase().replace(/^(what is|what’s|calculate) /,'').replace(/\?$/,'').replace(/times|multiplied by|×|x/g,'*').replace(/divided by|÷/g,'/').replace(/plus/g,'+').replace(/minus/g,'-').replaceAll('−','-')
if(!/^\s*[+-]?\d*\.?\d+(?:\s*[+*/-]\s*[+-]?\d*\.?\d+)+\s*$/.test(s))return
let parts=s.replace(/\s/g,'').match(/[+-]?\d*\.?\d+|[*/]/g),sum=0,n=Number(parts.shift())
while(parts.length){let op=parts.shift();if(op=='*')n*=Number(parts.shift());else if(op=='/')n/=Number(parts.shift());else{sum+=n;n=Number(op)}}
return Number.isFinite(sum+n)?String(+(sum+n).toPrecision(12)):'Undefined result'}
function suggestCommand(text){
 if(location.protocol==='file:'||text.length>360)return
 const row=document.createElement('div');row.className='row actions'
 const button=document.createElement('button');button.textContent='Try another interpretation'
 row.append(button);chat.append(row);chat.scrollTop=chat.scrollHeight
 button.onclick=async()=>{
  button.disabled=true;button.textContent='Reading your request…'
  try{
   const r=await fetch('/interpret',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),signal:AbortSignal.timeout(32000)})
   if(!r.ok)throw Error()
   const {suggestion}=await r.json()
   if(!row.isConnected)return
   const parsed=plan(normalize(suggestion),palette,forms)
   if(!suggestion||parsed.missed.size||!parsed.design&&!parsed.motions.length){
    row.remove();return say('I couldn’t find a supported command. Try naming the shape, color and parts separately.')
   }
   row.remove()
   say('Did you mean “'+suggestion+'”?',false,{'Use this':()=>submit(suggestion),'Edit wording':()=>{input.value=suggestion;input.focus()}})
  }catch{if(row.isConnected)button.textContent='Interpreter unavailable. Try a shorter description.'}
 }
}
const shapeBody=a=>!a.species&&(quadruped(a.kind)||a.kind==='robot')
$('#shapes').onclick=()=>picker(open,(name,points,body)=>{
 modal.close()
 submit((body?'Change the body to ':'Make a ')+name,false,{name,points,body,rest:''})
},shapeBody(state))
function submit(t,exactAnimal=false,chosen=null){
t=t.trim();if(!t)return;stopMotion()
say(t,true)
const custom=shortcut(t)
if(custom.reply)return say(custom.reply)
const raw=(custom.design||t).toLowerCase()
const parsed=chosen||(!exactAnimal?parseShape(raw):null)
const bodyRequest=parsed&&(chosen?chosen.body:/\b(body|torso|shaped|shape of)\b/.test(raw)||/\b(cat|dog|rabbit|kitten|bunny|puppy|dragon|humanoid)\b/.test(raw))
const template=bodyRequest&&!state.species&&/\b(square|rectangular|rectangle|cube|box)\b/.test(raw)&&!chosen&&
 (quadruped(state.kind)||/\b(cat|dog|rabbit|kitten|bunny|puppy|dragon)\b/.test(raw))
const shape=template?null:parsed
const animal=chosen?null:exactAnimal?{name:raw,rest:''}:!lang()?findAnimal(raw,palette):null
let s=normalize(animal?animal.rest:shape?shape.rest:raw)
if(!shape&&!animal&&!exactAnimal&&!lang()&&/^(?:make (?:a )?)?(?:shapes|list shapes|show shapes)$/.test(s))return $('#shapes').click()
let result=math(s)
if(result!==undefined)return say(t+' = '+result)
if(state.kind&&/^(download|export|save)( the| my)?( model| design| stl| file| robot)*[.!]?$/.test(s)){stl();return say('Check your downloads for robot.stl.')}
if(/^(stop|stop moving|stop spinning)[.!]?$/.test(s))return say('Motion stopped.')
if(/^(help|commands|what can you do)[?!]?$/.test(s)&&lang())return say(tr('','Prueba “haz un gato azul”. Para guardar un atajo escribe “Luna significa gato azul” y después “Luna”.','Essayez « crée un chat bleu ». Pour enregistrer un raccourci, tapez « Luna veut dire chat bleu » puis « Luna ».','Experimente “faça um gato azul”. Para salvar um atalho, digite “Luna significa gato azul” e depois “Luna”.'))
if(/^(help|commands|what can you do)[?!]?$/.test(s))return say('To save a shortcut, type “Luna means a blue cat” and then “Luna”. Try “a silver dragon with three blue eyes”, “remove horns and add wheels”, or “walk then dance”. Cats, dogs, dragons, rabbits and humanoids with legs can walk or run in place. Try “stop” to end a preview. I can change colors, size and parts, solve arithmetic, and export STL. I can’t print or ship orders.')
s=s.replace(/\b(?:a |the )?robot (?:that )?(?:looks? like|shaped like) (?:a |an )?/g,'robot ').replace(/\b(?:instead of|rather than|not) (?:a |an |the )?(?:robot )?(?:cat|dog|robot|dragon|rabbit|bird|car|spider)\b/g,'').replace(/\bpet (?=cat|dog|kitten|puppy)/g,'')
const target=animal?profile(animal.name):state
const parts=proportions(s,target)
const {design,motions,missed}=plan(parts.text,palette,forms)
let motion=motions.length>0
if(!animal&&!lang()&&missed.size&&!custom.design){
 const guess=correction(t,missed,forms,palette)
 if(guess){
  chat.querySelectorAll('.actions').forEach(e=>e.remove())
  return say('Did you mean “'+guess+'”?',false,{'Use this':()=>submit(guess),'Edit wording':()=>{input.value=guess;input.focus()}})
 }
}
if(!animal&&!design&&!motion&&missed.size)return say('I couldn’t apply “'+[...missed].join(', ')+'”. Type help for available commands.')
chat.querySelectorAll('.actions,.suggest').forEach(e=>e.remove())
if(/^(no|keep editing|edit|no thanks)[.!]?$/.test(s)){stage='edit';say(changeHint());input.focus();return}
if(!custom.design&&/^(yes|confirm design|send request|yes please)[.!]?$/.test(s)&&stage!='edit'){
if(stage=='confirm'){stage='send';say(tr('Ready to review where this design can be saved or sent?','¿Quieres ver las opciones para guardar o enviar?','Voir les options de sauvegarde ou d’envoi ?','Ver opções para salvar ou enviar?'),false,{'Review options':()=>submit('Send request'),'Keep editing':()=>submit('Keep editing')});return}
return order()}
const old={...state},before=state.kind?signature():''
const selection=animal?{kind:target.kind}:shape&&!bodyRequest?{kind:'sphere'}:subject(design,forms,state.kind,missed)
if(shape&&bodyRequest&&!selection.kind&&!selection.choices)selection.kind='robot'


const retry=()=>{if(!lang()&&missed.size&&!selection.choices&&!custom.design&&!/\b(print|send|email|delete|ship|export|confirm)\b/.test(s))suggestCommand(t)}
if(selection.unknown||selection.choices){
 const choices=selection.choices||Object.keys(forms)
 const msg=selection.unknown?'I couldn’t identify a supported shape for “'+selection.unknown.join(' ')+'”.':'I found more than one shape.'
 say(tr(msg+' Which one should I use?','¿Qué forma quieres usar?','Quelle forme voulez-vous utiliser ?','Qual forma você quer usar?'),false,Object.fromEntries(choices.map(k=>[k[0].toUpperCase()+k.slice(1),()=>submit('Make a '+k)])));retry()
 return
}
if(!animal&&state.species&&/\b(cat|dog|rabbit|bird|spider|sphere|dragon|humanoid)\b/.test(design))state={}
if(animal&&animal.name!==state.species)state=target
if(shape&&!animal&&!bodyRequest){
 const robot=/\b(robot|bot|eyes|face)\b/.test(raw)
 state={kind:'sphere',color:state.color||'mint',freeShape:true,eyes:robot?2:0,face:robot,arms:0,legs:0}
}
if(!shape&&state.freeShape&&selection.kind!==state.kind)state={}
interpret(design,selection.kind)
if(shape){
 if(!bodyRequest&&!animal||shapeBody(state)){
  state.geometry=shape.name;state.points=shape.points
  delete state.bodyShape
 }else missed.add(shape.name+' body')
}
if(parts.patch.bodyShape){delete state.geometry;delete state.points}
if(quadruped(state.kind))Object.assign(state,parts.patch)
if(old.geometry!==state.geometry||old.kind!==state.kind)pitch=shapeView()?.46:.12
if(old.kind!==state.kind||old.species!==state.species)yaw=state.kind==='dragon'?-.82:quadruped(state.kind)||state.species&&state.kind==='sphere'?-.69:-.32
if(!state.kind){retry();say(tr('What shape should I start with? Try a sphere, cube, cylinder, cone, heart, star, animal, vehicle or robot.','¿Qué forma quieres? Prueba con un gato, un dragón o un robot.','Quelle forme ? Essayez un chat, un dragon ou un robot.','Qual forma? Experimente um gato, um dragão ou um robô.'));return}
if(document.body.classList.contains('empty')){chat.querySelector('h1')?.remove();chat.querySelector('p')?.remove()}document.body.classList.remove('empty');input.placeholder=changeHint()
if(state.head===false){
 for(const key of ['ears','hat','crown','horns','antenna','headScale','headShape']){
  if(state[key]&&state[key]!==old[key]&&(old.kind===state.kind||key!=='ears')){
   missed.add('head accessories need a head')
   state[key]=old.kind===state.kind?old[key]:false
  }
 }
 if(/\b(?:add|give|put|attach)\b.*\b(?:ears|horns|antenna|crown|hat)\b/.test(design))missed.add('head accessories need a head')
}
build();stage='confirm'
if(!model.children.some(m=>m.userData.stride)){
 for(let j=motions.length-1;j>=0;j--)if(['walk','run'].includes(motions[j])){
  missed.add(motions[j]+' needs jointed legs');motions.splice(j,1)
 }
 motion=motions.length>0
}
const changed=state.geometry!==old.geometry||JSON.stringify(state.points)!==JSON.stringify(old.points)||signature()!==before||old.species!==state.species
if(!changed)state=old
else {notes.push(t);remember()}
const details=Object.keys(state).filter(k=>!['points','freeShape'].includes(k)&&!((state.species||state.freeShape)&&k==='kind')&&!(state.head===false&&['ears','horns','hat','crown','antenna','headScale','headShape'].includes(k))&&k!=='previousLegs'&&(old.kind!==state.kind?state[k]:state[k]!==old[k])).map(k=>{
if(k==='species')return state.species
if(k==='geometry')return (state.geometry==='custom'?'custom shape':state.geometry)+(state.freeShape?'':' body')
if(k==='headScale')return 'head at '+Math.round(state.headScale*100)+'%'
if(k==='bodyShape')return state.bodyShape+' body'
if(k==='headShape')return state.headShape+' head'
let name=k.replace('mechanical','leg pistons and cooling vents').replace('armor','chest armor and sensor array').replace('Color',' color').replace('kind','shape').replace('stretch','height ratio').replace('size','scale')
return typeof state[k]==='boolean'?(state[k]?name:'removed '+name):name+' '+state[k]
}).join(', ')
if(motion)animate(motions)
const tailNote=old.kind!==state.kind?['head','tail'].filter(k=>parts.patch[k]===false).map(k=>' No '+k+'.').join(''):''
const response=changed?'3D model updated • '+(details||state.kind)+'.'+tailNote:motion?'The design stays the same.':Object.keys(parts.patch).length&&Object.entries(parts.patch).every(([key,value])=>state[key]===value)?'Those settings are already applied.':'The model hasn’t changed. That may already be set, or I can’t make that edit yet.'

if(lang()){
 const status=changed?tr('','Modelo actualizado','Modèle mis à jour','Modelo atualizado')+' · '+(state.species||(state.freeShape&&state.geometry)||localWord(state.kind))+' · '+localWord(state.color):tr('','Sin cambios','Modèle inchangé','Sem mudanças')
 const preview=motion?' · '+motions.map(localWord).join(' → '):''
 const warning=missed.size?' '+tr('','No pude aplicar','Je ne peux pas appliquer','Não consegui aplicar')+' “'+[...missed].join(', ')+'”.':''
 return say(status+preview+'.'+warning,false,{'Confirm design':()=>submit('Confirm design'),'Keep editing':()=>submit('Keep editing')})
}
say(response+(motion?' Previewing '+motions.join(' then ')+'.':'')+(missed.size?' I couldn’t apply “'+[...missed].join(', ')+'”.':'')+' Does it look right?',false,{'Confirm design':()=>submit('Confirm design'),'Keep editing':()=>submit('Keep editing')});retry()}
$('form').onsubmit=e=>{e.preventDefault();let t=input.value;input.value='';submit(t)}
input.onkeydown=e=>{if(e.key=='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}}
function animalPicker(){
 open('Animals','<p>Search '+names.length.toLocaleString('en-US')+' English names and aliases. Related animals share robot body designs.</p><input id="animalQuery" type="search" placeholder="Search animals…" aria-label="Search animals"><div id="animals"></div>')
 const query=$('#animalQuery'),list=$('#animals')
 const featured=['elephant','rhino','giraffe','shark','octopus','butterfly','penguin','panda','tiger','snake','cat','dog','rabbit','bird','spider','sea turtle','lion','dolphin']
 function show(){
  const q=query.value.trim().toLowerCase()
  const matches=q?[...names.filter(n=>n.startsWith(q)),...names.filter(n=>!n.startsWith(q)&&n.includes(q))]:[...featured,...names.filter(n=>!featured.includes(n))]
  list.replaceChildren()
  let pos=0
  function more(){
   for(const name of matches.slice(pos,pos+60)){
    const button=document.createElement('button');button.textContent=name
    button.onclick=()=>{modal.close();submit(name,!['cat','dog','rabbit','bird','spider','kitten','puppy','bunny'].includes(name))}
    list.append(button)
   }
   pos+=60
   if(pos<matches.length){const b=document.createElement('button');b.textContent='More animals';b.onclick=()=>{b.remove();more()};list.append(b)}
  }
  more();list.scrollTop=0
  if(!matches.length)list.textContent='No match. Try a shorter name.'
 }
 query.oninput=show;show();query.focus()
}
$('#browse').onclick=animalPicker
function open(title,html){$('h2').textContent=title;content.innerHTML=html;modal.showModal()}
$('#close').onclick=()=>modal.close()
$('#calc').onclick=()=>{
open('Calculator','<input aria-label="Math problem" placeholder="12 × 3"><div id=keys></div>')
let field=$('input'),run=()=>field.value=math(field.value)??'Check expression'
for(let key of '7 8 9 ÷ 4 5 6 × 1 2 3 − 0 . C + ⌫ ='.split(' ')){
let b=document.createElement('button');b.textContent=key;if(key=='=')b.className='primary';b.onclick=()=>{if(key=='=')return run();field.value=key=='C'?'':key=='⌫'?field.value.slice(0,-1):field.value+key};$('#keys').append(b)}
field.onkeydown=e=>{if(e.key=='Enter')run()};field.focus()}
function order(){
open('Design request','<p>Checking company connection…</p>')
let request={state:{...state},notes:[...notes],scaleMillimeters:25}
;(location.protocol==='file:'?Promise.reject():fetch('/status')).then(r=>r.json()).catch(()=>({})).then(({enabled,connected})=>{
if(!modal.open||$('h2').textContent!='Design request')return
content.innerHTML=enabled?'<p>Send your design notes and contact details for review. Printing and shipping require company approval.</p><input type=email required placeholder="Email"><input placeholder="Delivery city and country"><button class=primary>Send to company</button>':'<p>No company endpoint is connected. Nothing has been sent. Save your request and STL for review before printing.</p><div class=row><button class=primary>Save request</button><button>Save STL</button></div>'
if(enabled&&!connected)content.innerHTML='<p>Save the STL, preview and design notes in this server’s inbox. No company or printer is connected.</p><button class=primary>Save to inbox</button>'
if(!enabled){content.querySelector('button').onclick=()=>save(JSON.stringify(request,null,2),'design.json');content.querySelector('button:last-child').onclick=stl;return}
let b=content.querySelector('button');b.onclick=async()=>{
let [email,city]=content.querySelectorAll('input');if(email&&!email.reportValidity())return;b.disabled=true
try{
let bytes=new Uint8Array(meshFile().buffer),binary=''
for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
let r=await fetch('/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...request,stl:btoa(binary),email:email?.value||'',city:city?.value||'',approved:true,preview:canvas.toDataURL('image/jpeg',.8)})});if(!r.ok)throw Error()
const receipt=await r.json()
if(!receipt.id)throw Error()
content.textContent='Saved in the server inbox • '+receipt.id+'. '+(receipt.forwarded?'Company endpoint accepted the request.':connected?'Company delivery was not confirmed.':'No external delivery.')+' No print or shipment started.'}catch{content.querySelector('p').textContent='Could not verify the save. Check the inbox before retrying.';b.disabled=false}}
})}
function changeHint(){return tr('Describe a change…','Describe un cambio…','Décrivez une modification…','Descreva uma mudança…')}
function actionName(n){
 if(n==='Confirm design')return tr(n,'Confirmar diseño','Confirmer','Confirmar modelo')
 if(n==='Keep editing')return tr(n,'Seguir editando','Modifier','Continuar editando')
 if(n==='Review options')return tr(n,'Ver opciones','Voir les options','Ver opções')
 return lang()?localWord(n.toLowerCase()):n
}
function localize(){
 stopMotion()
 const empty=document.body.classList.contains('empty')
 input.placeholder=empty?tr('Describe what you want to make…','Describe lo que quieres crear…','Décrivez votre idée…','Descreva o que quer criar…'):changeHint()
 if(empty&&chat.querySelector('h1')){
  chat.querySelector('h1').textContent=tr('What do you want to build?','¿Qué quieres construir?','Que voulez-vous construire ?','O que você quer construir?')
  chat.querySelector('p').textContent=tr('Describe the shape, colors and parts. Send your idea to see it in 3D.','Describe la forma, los colores y las piezas para ver tu idea en 3D.','Décrivez la forme, les couleurs et les pièces pour voir votre idée en 3D.','Descreva a forma, as cores e as peças para ver sua ideia em 3D.')
 }
 $('#reset').lastChild.textContent=tr('New design','Nuevo diseño','Nouveau','Novo modelo')
 $('#calc span').textContent=tr('Calculator','Calculadora','Calculatrice','Calculadora')
 $('#library b').textContent=tr('My designs','Mis diseños','Mes modèles','Meus modelos')
 $('#shapes').textContent=tr('Shapes','Formas','Formes','Formas')
 $('#browse').textContent=tr('Animals','Animales','Animaux','Animais')
 $('section').lastChild.textContent=tr('Design assistant','Asistente de diseño','Assistant de conception','Assistente de design')
 tabs()
 if(!empty)build()
}
languageChanged(localize)
$("#reset").onclick=start
start()

if(location.hash==='#blue-cat'){
 const example='Make a blue rectangular cat with no head and no tail'
 state={kind:'cat',color:'blue',legs:4,head:false,tail:false,bodyShape:'rectangular',eyes:2,face:true,ears:true,arms:0}
 notes=[example];stage='confirm'
 document.body.classList.remove('empty')
 chat.replaceChildren()
 input.placeholder=changeHint()
 home();build()
 say(example,true)
 say('Try a movement or drag the robot to rotate it. Choose New design to start from scratch.',false,{'Walk':()=>{stopMotion();animate(['walk'])},'Dance':()=>{stopMotion();animate(['dance'])},'Spin':()=>{stopMotion();animate(['spin'])}})
}
