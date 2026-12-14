import nspell from 'nspell'
import aff from './node_modules/dictionary-en/index.aff'
import dic from './node_modules/dictionary-en/index.dic'
let spell
export function correction(text,missed,forms,palette){
 const candidates=new Set([...Object.keys(forms),...Object.keys(palette),...'kitten kitty puppy eyes eye legs arms wings tail ears horns wheels spikes antenna face body color make remove add jump spin fly blue green red smaller bigger'.split(' ')])
 let result=text
 for(const word of [...missed].slice(0,8)){
  if(!/^[a-z]{3,20}$/.test(word))continue
  spell??=nspell(aff,dic)
  if(spell.correct(word))continue
  const guess=spell.suggest(word).find(w=>candidates.has(w))
  if(guess)result=result.replace(new RegExp('\\b'+word+'\\b','gi'),guess)
 }
 return result===text?'':result
}
