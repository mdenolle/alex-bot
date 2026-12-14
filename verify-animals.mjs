import {names,profile,wildlife,findAnimal} from './wildlife.js'
import {readFileSync} from 'node:fs'
const dict=JSON.parse(readFileSync('animals.json'))
const groups=new Set()
for(const name of names){
 const a=profile(name)
 if(!a.kind||!a.species)throw Error(name)

 const model={children:[]}
 function part(...params){
  if(!params.every(x=>x===true||Number.isFinite(x)))throw Error(name+params)
  const mesh={position:{y:params[1],x:params[0],z:params[2]},scale:{multiplyScalar(){}},rotation:{}}
  model.children.push(mesh);return mesh
 }
 const top=wildlife({a,c:123,paint:(key,d=123)=>d,box:part,disk:(...args)=>part(...args.slice(0,6)),cone:part,oval:part,model})
 if(!Number.isFinite(top)||!model.children.length)throw Error(name)
 groups.add(dict[name])
}
console.log(names.length,groups.size)
// Color + built-in kind is a colored robot, not a WordNet species (blue cat = catfish, red spider = mite)
const palette={blue:1,black:1,red:1,silver:1}
for(const text of ['make a blue cat','a black cat with wings','red spider','two blue cats'])
 if(findAnimal(text,palette))throw Error('color read as species: '+text)
for(const [text,want] of [['a blue whale','blue whale'],['make a red fox','red fox'],['silver elephant','elephant']])
 if(findAnimal(text,palette)?.name!==want)throw Error('species lost: '+text)
console.log('color + kind phrases verified')
