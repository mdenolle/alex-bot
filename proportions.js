// An animal's body shape and head size are independent of the overall model size.
export function proportions(text,current){
 const patch={}
 const named=text.match(/\b(cat|dog|dragon|rabbit|kitten|puppy|bunny|feline|puppies|cats|dogs)\b/)
 if(!named&&!['cat','dog','dragon','rabbit'].includes(current.kind))return {text,patch}
 text=text.replace(/[’]/g,"'")
 .replace(/\b(?:don't|do not) (?:remove|take off|delete) (?:its |the )?(head|tail)\b/g,'keep $1')
 .replace(/\b(?:neither|without|no|remove|delete|take off|don't want|doesn't have|don't give it) (?:the |its |a )?(head|tail)(?:,? (?:and|or|nor) |, )(?:the |its |a )?(head|tail)\b/g,'no $1 and no $2')
 .replace(/\b(?:(?:no|without|remove|take off|lose|delete|don't want|doesn't have|don't give it) (?:its |the |a |any |that |separate )*head|headless|head[- ]free|head removed|head gone)\b/g,()=>{patch.head=false;return ' '})
 .replace(/\b(?:add|restore|bring back|put back|give it) (?:its |the |a )?head(?: back)?\b/g,()=>{patch.head=true;return ' '})
 let s=text.replace(/^no[, ]+i (?:said|meant) /,'').replace(/\b(?:can you |could you )?make (?:its |the )?head (?:a little |a bit )?(smaller|bigger)\b/g,'$1 head').replace(/\b(?:little|smaller|small) (?:bit )?(?:smaller|small) head\b/g,'small head').replace(/\bno tail (?:at all|please)\b/g,'no tail').replace(/\b(?:no|without) (?:a |the )?tail (?:and |or )?(ears|horns|wings)\b/g,'no tail and no $1').replace(/\b(?:um|uh|just|actually|please|still|i said|i meant|i asked for)\b[,]?/g,' ')
 .replace(/\b(?:no|without|remove|take off|get rid of|lose|delete) (?:its |the |a |any |that )?tail\b|\b(?:tailless|tail[- ]free|no more tail|tail removed|tail gone|don't want (?:a |the )?tail|doesn't have a tail)\b/g,()=>{patch.tail=false;return ' '})
 .replace(/\b(?:add|restore|bring back|put back|give it) (?:its |the |a )?tail(?: back)?\b/g,()=>{patch.tail=true;return ' '})
 .replace(/\b(?:square|boxy)\s+or\s+(?:a )?rectangle\b/g,'rectangle')
 .replace(/\s+/g,' ')
 const size='smaller|small|little|tiny|mini|half|bigger|big|large|larger|huge|normal|original|regular'
 const shape='square|boxy|box|cube|cubic|rectangle|rectangular|rounded|round'
 const adjectives='(?:'+size+'|'+shape+'|even|very|extra|much|more|bit|a|really)'
 const head=new RegExp('\\b((?:'+adjectives+'[ -]+){1,6})head\\b|\\bhead (?:to be |is |should be |needs to be |look |shaped like )?((?:'+adjectives+' ){0,5}(?:'+size+'|'+shape+'))\\b','g')
 s=s.replace(head,(full,p,q)=>{
  const desc=p||q,word=desc.match(new RegExp('\\b('+size+')\\b'))?.[0]
  const prev=current.headScale||1
  if(word)patch.headScale=/normal|original|regular/.test(word)?1:/tiny|mini|half/.test(word)?.5:/big|large|huge/.test(word)?Math.min(1.55,+(prev*1.25).toFixed(2)):Math.max(.38,+(prev*.65).toFixed(2))
  const form=desc.match(new RegExp('\\b('+shape+')\\b'))?.[0]
  if(form)patch.headShape=/round/.test(form)?'rounded':/rect/.test(form)?'rectangular':'square'
  return word||form?' ':full
 })
 if(named||!/(?:turn|change|transform) .*into |^(?:make |build |create )?a (?:cube|box|square|sphere)$/.test(s)){
  s=s.replace(/\b(?:body |torso )?(?:shaped like |shape of |look like |like )?(?:a )?(square|boxy|box|cube|cubic|rectangle|rectangular|rounded|round)(?:[ -]shaped)?(?: body| torso)?\b(?! (?:eyes?|wheels?|ears?))/g,(_,shape)=>{
   patch.bodyShape=/round/.test(shape)?'rounded':/rect/.test(shape)?'rectangular':'square'
   return ' '
  })
 }
 if(Object.keys(patch).length)s=s.replace(/\b(?:body|torso|like|shape|shaped|even|much|again)\b/g,' ').replace(/\s+/g,' ').trim()
 return {text:s,patch}
}
