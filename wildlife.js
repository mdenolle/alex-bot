import animals from './animals.json'
import pluralize from 'pluralize'
export const names=Object.keys(animals)
const birds='bird duck penguin chicken hummingbird ostrich flamingo owl parrot eagle peacock'.split(' ')
const bugs='ant insect bee dragonfly butterfly moth mosquito beetle wasp ladybug arachnid scorpion centipede crab lobster shrimp crustacean'.split(' ')
const sea='fish shark eel ray dolphin whale cetacean seal walrus seahorse'.split(' ')
const soft='snake worm squid octopus jellyfish starfish snail mollusk invertebrate'.split(' ')
const defaults={bee:'gold',ladybug:'red',tiger:'orange',fox:'orange',lion:'gold',zebra:'white',penguin:'black',shark:'steelblue',dolphin:'skyblue',frog:'limegreen',turtle:'seagreen',giraffe:'gold',panda:'white',elephant:'gray',flamingo:'pink',pig:'pink',octopus:'purple',crab:'red',lobster:'red',butterfly:'purple',parrot:'green',snake:'green',crocodilian:'green',leopard:'gold',cheetah:'gold',bear:'brown',horse:'sienna',rabbit:'white'}
export function profile(name){
 const g=animals[name]
 const kind=birds.includes(g)?'bird':bugs.includes(g)?'spider':sea.includes(g)||soft.includes(g)?'sphere':'dog'
 return {kind,species:name,color:({'polar bear':'white','blue whale':'steelblue','killer whale':'black','red panda':'orangered','blue jay':'royalblue','orca':'black','red fox':'orangered'})[name]||defaults[g]||'silver',legs:kind==='dog'?4:kind==='spider'?(g==='arachnid'||g==='scorpion'||g==='crab'?8:6):kind==='bird'?2:0,eyes:2,face:true,arms:0,wings:kind==='bird'||['bee','wasp','butterfly','dragonfly','moth','mosquito','bat'].includes(g),tail:(kind==='dog'&&!['bear','panda','koala','ape','gorilla'].includes(g))||sea.includes(g),ears:kind==='dog'&&!['frog','lizard','turtle','crocodilian','salamander','dinosaur','amphibian','reptile'].includes(g),horns:['cow','goat','deer','giraffe','rhinoceros'].includes(g)||name==='unicorn',wheels:false}
}
const original=/^(cat|kitten|kitty|puss|pussycat|tabby|feline|dog|puppy|doggie|pup|pooch|canine|rabbit|bunny|hare|bird|spider|arachnid)$/
export function findAnimal(text,palette,exact){
 const tokens=[...text.matchAll(/[a-z]+/g)]
 for(let length=Math.min(8,tokens.length);length;length--){
  for(let i=0;i<=tokens.length-length;i++){
   const first=tokens[i],last=tokens[i+length-1],end=last.index+last[0].length
   const raw=text.slice(first.index,end)
   if(!/^[a-z -]+$/.test(raw))continue
   const clean=raw.replace(/-/g,' '),name=Object.hasOwn(animals,clean)?clean:pluralize.singular(clean)
   if(!Object.hasOwn(animals,name)||original.test(name))continue
   // "blue cat" means a blue robot cat, not the catfish; the picker passes exact to get the species
   if(!exact&&/ /.test(name)&&Object.hasOwn(palette,name.slice(0,name.indexOf(' ')))&&original.test(name.slice(name.indexOf(' ')+1)))continue
   if(!exact&&((Object.hasOwn(palette,name)||/^(fly|royal|grey|entire|drake|racer|charger|chat)$/.test(name))&&!new RegExp('(?:^| )(?:a|an|the|robot) '+name+'(?:$| with)').test(text)))continue
   if(!exact&&/\b(no|without|not|remove) (a |the )?$/.test(text.slice(0,first.index)))continue
   return {name,rest:text.slice(0,first.index)+' '+text.slice(end)}
  }
 }
}
export function wildlife({a,c,paint,box,disk,cone,oval,model}){
 const g=animals[a.species],is=(...types)=>types.includes(g)
 const black=0x101a26,steel=0x647788,white=0xdbe5ed,gold=0xffac31
 const pair=[-1,1],fin=paint('wing'),feet=paint('leg',steel)
 function joint(i,x,y,z,r){
  disk(i*x,y,z,r,.25,black,'x')
  disk(i*(x+.135),y,z,r*.73,.055,steel,'x')
  disk(i*(x+.17),y,z,r*.33,.03,white,'x')
 }
 function shell(x,y,z,w,h,d,col=c){return box(x,y,z,w,h,d,Math.min(.28,h*.24),col)}
 function face(y,z,w){
  if(!a.face||!a.eyes)return
  shell(0,y,z,w,.41,.24,black)
  for(let j=0;j<a.eyes;j++)box((j-(a.eyes-1)/2)*w*.8/a.eyes,y,z+.125,Math.min(.11,w*.47/a.eyes),.222,.037,.016,paint('eye',0x63ffff),true)
 }
 function strip(x,y,z,r,n){return disk(x,y,z,r,.075,n%2?steel:black,'z')}
 let top=3,hip=1.45,width=.83,front=1.35
 if(sea.includes(g)){
  const flat=is('ray'),long=is('eel')
  oval(0,2,0,flat?1.84:.94,flat?.39:long?.53:1.03,1.99,c)
  for(let n=-2;n<=2;n++)strip(0,2,n*.23,.91-n*n*.012,n).scale.y=flat?.41:long?.56:1.11
  for(const i of pair){
   joint(i,.84,2,.56,.23)
   shell(i*1.12,1.83,0,1.13,.15,.8,fin).rotation.z=i*.36
   if(is('walrus'))cone(i*.33,1.39,1.8,.12,1,white).rotation.z=Math.PI
  }
  if(!flat&&!long)cone(0,3,-.28,.43,1.15,c).rotation.x=-.45
  if(is('dolphin'))shell(0,1.83,2.05,.51,.31,.87)
  if(is('shark'))for(let i=-3;i<=3;i++)cone(i*.135,1.73,1.84,.075,.23,white).rotation.x=Math.PI
  if(a.tail)for(let i of pair){
   const vertical=is('shark','fish','eel')
   shell(vertical?0:i*.44,2+(vertical?i*.44:0),-2.04,vertical?.19:1.36,vertical?1.36:.19,.63,paint('tail')).rotation[vertical?'x':'y']=i*(vertical?-.53:.53)
  }
  face(2.11,1.87,1.14);top=3.5
 }else if(soft.includes(g)){
  if(is('snake','worm')){
   for(let n=0;n<37;n++){
    const t=n/36
    oval(Math.sin(t*8)*.77, .37+2.31*Math.pow(t,4),-2.05+3.55*t,.23+.12*t,.23+.12*t,.27+.13*t,n%3?c:steel)
   }
   shell(.76,2.79,1.56,1.05,.75,1.23)
   const mark=model.children.length;face(2.84,2.14,.89);for(const m of model.children.slice(mark))m.position.x+=.76
  }else if(is('snail','mollusk')){
   shell(0,.55,0,1.2,.68,3.22)
   disk(0,1.7,-.39,1.29,1.27,c,'x')
   for(const i of pair){joint(i,.63,1.7,-.39,.92);disk(i*.36,1.25,1.14,.08,1.05,steel)}
   face(1.77,1.2,1.07)
  }else{
   const n=is('starfish')?5:is('squid')?10:8
   oval(0,2.13,0,1.13,is('starfish')?.42:1.22,1.13,c)
   for(let j=0;j<n;j++)for(let h=0;h<8;h++){
    const t=j*Math.PI*2/n,r=.66+h*.204
    oval(Math.cos(t)*r,is('starfish')?2:1.79-h*.34+.022*h*h,Math.sin(t)*r,.23,.27,.23,h%2?c:steel)
   }
   face(2.21,1.08,1.42)
  }
 }else if(bugs.includes(g)){
  width=.91;hip=1.62
  oval(0,1.86,-.44,1.01,.83,1.51,c)
  for(let n=0;n<4;n++)strip(0,1.86,-1.48+n*.39,.78+.08*n,n).scale.y=.84
  shell(0,1.96,.99,1.36,1.03,1.16)
  face(2.04,1.53,1.23)
  for(const i of pair){
   if(a.antenna!==false)disk(i*.46,2.74,1.05,.047,.86,steel).rotation.z=-i*.37
   if(is('crab','lobster','scorpion')){shell(i*1.19,1.91,1.14,1.19,.3,.37,steel);for(let j of pair)shell(i*1.66+j*.22,2,1.62,.32,.56,.99).rotation.y=-j*.2}
  }
  top=2.49
 }else if(birds.includes(g)){
  hip=1.55;width=.46
  oval(0,2.05,0,1.02,1.34,.97,c);oval(0,1.92,.53,.79,1,.53,white)
  const high=is('flamingo','ostrich')?1.05:0
  disk(0,3.2,.18,.28,1.02+high,steel)
  shell(0,3.49+high,.29,1.57,1.14,1.38)
  face(3.59+high,.93,1.38)
  cone(0,3.26+high,1.21,.246,is('hummingbird')?1.42:.75,gold).rotation.x=Math.PI/2
  top=4.06+high
 }else{
  const high=is('giraffe')?1.64:is('horse','camel','deer','zebra')?.52:0
  const shellBack=is('turtle'),bulk=is('elephant','hippopotamus','rhinoceros','bear')
  const rect=a.bodyShape==='rectangular',depth=a.bodyShape==='square'?1.85:2.93
  hip=1.67;width=.89
  box(0,1.89,-.18,1.86,1.32,depth,rect?.045:.3,c)
  if(shellBack)oval(0,2.28,-.18,1.24,.81,1.62,steel)
  for(let n=-2;n<=2;n++){
   const col=is('zebra','tiger','panda','skunk')?black:steel
   shell(0,1.94,n*.29-.2,1.896,1.12,.107,col)
   if(is('hedgehog','porcupine','dinosaur','crocodilian'))cone(0,2.73,n*.36-.16,.21,.63,steel)
   if(shellBack)disk(0,3-Math.abs(n)*.09,n*.5-.18,.38,.15,c)
  }
  if(is('camel'))oval(0,2.53,-.61,.57,.63,.55,c)
  if(a.head!==false){
   const start=model.children.length
   disk(0,2.62+high/2,.83,.41,1+high,steel)
   if(high)for(let n=0;n<6;n++)disk(0,2.51+high*n/6,.83,.46,.12,c)
   const y=3.02+high,wide=bulk?2.04:1.68
   if(is('lion'))disk(0,y,.89,1.34,.55,0xa95724,'z')
   shell(0,y,1.19,wide,1.25,1.39)
   if(is('panda','raccoon'))for(const i of pair)disk(i*.49,y+.105,1.884,.358,.055,black,'z')
   if(is('tiger','zebra'))for(const i of pair)for(let n=0;n<3;n++)shell(i*.835,y-.27+n*.237,1.4,.069,.112,.61,black)
   if(is('cheetah','leopard','giraffe'))for(const i of pair)for(let n=0;n<6;n++)disk(i*.961,1.75+n%2*.41,n*.37-1.19,.109,.039,black,'x')
   if(a.species==='axolotl')for(const i of pair)for(let n=-1;n<=1;n++)shell(i*1.09,y+n*.287,1.23,.64,.098,.134,0xff7299).rotation.z=i*n*.35
   face(y+.105,1.86,wide*.88)
   const snout=is('horse','zebra','crocodilian','wolf','fox','rhinoceros','dinosaur')?1.12:.5
   shell(0,y-.39,1.89+snout*.34,wide*.61,.48,snout,is('panda','pig','bear')?white:c)
   for(const i of pair){
    if(a.ears){
     if(is('elephant'))oval(1.12*i,y,.95,.65,.94,.24,steel)
     else if(is('fox','wolf','feline','tiger','canine','horse','zebra'))cone(.59*i,y+.73,1.2,.304,.74,paint('ear'))
     else disk(.7*i,y+.51,1.16,.32,.24,paint('ear',steel),'z')
    }
    if(is('elephant'))cone(i*.42,y-.73,2.23,.12,.88,white).rotation.x=2.61
    if(a.horns&&!is('rhinoceros')&&a.species!=='unicorn')cone(i*.57,y+.88,1.29,.16,.89,paint('horn',gold)).rotation.z=-i*.29
    if(is('pig','hippopotamus'))disk(i*.21,y-.37,2.323,.068,.061,black,'z')
   }
   if(is('elephant'))for(let n=0;n<12;n++)disk(0,y-.47-.132*n,2.29+.006*n*n,.217-.005*n,.16,n%2?steel:c)
   if(a.horns&&(is('rhinoceros')||a.species==='unicorn'))cone(0,y+.22,is('rhinoceros')?2.58:1.65,.23,1.05,paint('horn',white))
   top=y+.625
   const scale=a.headScale||1
   for(const m of model.children.slice(start+1)){m.position.y=2.51+high+(m.position.y-2.51-high)*scale;m.position.z=.89+(m.position.z-.89)*scale;m.position.x*=scale;m.scale.multiplyScalar(scale)}
  }else{top=2.55;face(1.97,depth/2-.18,1.32)}
  if(a.tail)for(let n=0;n<10;n++){
   const r=is('fox','squirrel','skunk')?.26:.115
   oval(n*.087,1.99+.118*n,-depth/2-.12-.107*n,r,r,r,n%3?paint('tail'):steel)
  }
 }
 if(a.wings)for(const i of pair){
  joint(i,.89,2.16,.02,.29)
  for(const j of [-1,1])oval(i*1.5,2.44+j*.42,-.26,.97,is('butterfly','moth')?.72:.36,.23,j===1?fin:steel).rotation.z=i*j*.52
 }
 for(let n=0;n<a.legs;n++){
  const i=n%2?1:-1,z=(Math.floor(n/2)-(Math.ceil(a.legs/2)-1)/2)*Math.min(1.64,2.43/Math.max(1,Math.ceil(a.legs/2)-1))
  const thin=bugs.includes(g)
  const x=width+(thin?.65:0)
  joint(i,width,hip,z,.29)
  shell(i*(width+x)/2,hip*.59,z,thin?.18:.38,hip*.94,.41,feet).rotation.z=i*(thin?.51:.02)
  joint(i,x,.57,z,.216)
  shell(i*x,.32,z+.09,thin?.29:.56,.54,.73,paint('leg'))
 }
 return top
}
