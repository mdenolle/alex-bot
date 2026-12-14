// Keep design instructions separate from preview actions and unsupported requests.
export function plan(text,palette,forms){
 const motions=[],missed=new Set(),parts=[]
 const colors=Object.keys(palette).join('|')
 const targets='eyes?|wings?|ears?|arms?|legs?|wheels?|horns?|tail|body'
 const known=new RegExp('^(?:'+Object.values(forms).map(r=>r.source).join('|')+')$')
 const vocabulary=new Set(('please realistic a an the it its my your me i want like please can could you would make build design create give put on to into this that look looks looking actual realistic metal metallic mechanical robotic cyber more even extra still very really new change turn paint color colour set are be is has have having add attach include plus with no without remove take off lose delete get rid of keep only instead at all also do not don’t don\'t and or then but now big small bigger larger smaller huge tiny taller shorter tall short long flat wide zero one two three four five six seven eight nine ten golden grey wingless body eyes eye arm arms leg legs feet ears ear wing wings horn horns tail face hat crown jetpack spike spikes wheel wheels tire tires antenna antennas armor pistons vents').split(' '))
 let negativeList=false
 for(let clause of text.toLowerCase().replace(/[-]/g,' ').replace(/\bget rid of\b/g,'remove').replace(/\bgrey\b/g,'gray').replace(/\bgolden\b/g,'gold').split(/[,;.!?\n]+|\b(?:and|then|but|also|or)\b/)){
  clause=clause.trim().replace(/\b(?:take a walk|march|stroll|go for a walk|walk in place)\b/g,'walk').replace(/\b(?:sprint|jog|run in place)\b/g,'run').replace(/\b(?:do a dance|boogie)\b/g,'dance')
  if(!clause)continue
  if(/\b(?:print|ship|deliver|email|send|delete (?:this |the )?(?:design|tab))\b/.test(clause)){missed.add(clause);continue}
  if(/\b(?:don't|don’t|do not|never)\s+(?:remove|delete|change|touch|alter|move|spin|jump|fly|rotate|bounce|hover|walk|run|dance)\b/.test(clause))continue
  if(/\b(?:keep|leave)\b.*\b(?:same|alone|unchanged|as is)\b/.test(clause))continue
  if(negativeList&&/^(?:the )?(?:wings?|horns?|ears?|tail|spikes?|legs?|arms?|antenna|wheels?|eyes?)$/.test(clause))clause='remove '+clause
  negativeList=/\b(?:no|without|remove|lose|delete|take off|don’t add|don't add|do not add)\b/.test(clause)
  clause=clause.replace(/\b(?:spin|jump|bounce|hover|rotate|fly|walk|run|dance) (?:twice|three times)\b/g,m=>Array(m.endsWith('twice')?2:3).fill(m.split(' ')[0]).join(' '))
  clause=clause.replace(/\b(spin|rotate|jump|bounce|fly|hover|walk|run|dance)\b/g,(action,index)=>{
   if(!/\b(no|not|without|stop|don’t|don't)\b/.test(clause.slice(0,index)))motions.push(/spin|rotate/.test(action)?'spin':/fly|hover/.test(action)?'fly':action==='bounce'?'jump':action)
   return ' '
  })
  clause=clause.replace(new RegExp('\\b(?:do not|don’t|don\'t|never|not) (?:make |paint |color )?(?:it |the body )?(?:'+colors+')\\b','g'),' ')
    .replace(/\b(?:don’t|don't|do not) (?:add|include|give it|put on|make it have)\b/g,'without')
    .replace(/\b(?:do not|don’t|don't|not|never)\b.*$/g,match=>{missed.add(match);return ''})
    .replace(/\b(?:bigger|larger|smaller|big|small|long|short|wide|tiny|huge) (?:eyes?|ears?|wings?|arms?|legs?|horns?|tail)\b/g,match=>{missed.add(match);return ''})
    .replace(/\b(?:1[1-9]|[2-9]\d|\d{3,}|eleven|twelve|twenty) (?:eyes?|legs?|arms?)\b/g,match=>{missed.add(match);return ''})
    .replace(/\b(?:one|1|three|four|[3-9]) wings?\b/g,match=>{missed.add(match);return ''})
    .replace(new RegExp('\\b('+targets+') (?:to |are |to be )?(?:bright |glowing |glow |light up )?('+colors+')\\b','g'),'$2 $1')
    .replace(/\b(taller|shorter|big|small)\b/g,w=>({taller:'tall',shorter:'short',big:'bigger',small:'smaller'})[w])
  for(const word of clause.match(/[a-z]+(?:['’]t)?/g)||[]){
   if(!vocabulary.has(word)&&!Object.hasOwn(palette,word)&&!known.test(word))missed.add(word)
  }
  if(clause.trim())parts.push(clause.trim())
 }
 return {design:parts.join(', '),motions,missed}
}

// Select a subject before editing anything. A generic "robot" describes
// the style when the user has also named a specific shape.
export function subject(design,forms,current,missed){
 const matches=Object.keys(forms).filter(k=>new RegExp('\\b(?:'+forms[k].source+')\\b').test(design))
 const named=matches.filter(k=>k!=='robot')
 if(named.length>1)return {choices:named}
 if(named.length===1)return {kind:named[0]}
 const style=current&&/\b(more|like a robot|robotic|mechanical|the robot|my robot|its)\b/.test(design)
 const generic=matches.includes('robot')||/\brobotic\b/.test(design)
 const unknown=[...missed].filter(w=>!['cute','friendly','little','cool','glowing','shiny','real','me','please'].includes(w))
 if(unknown.length&&(generic||!current||/\b(make|build|create|design|into|want|like|a|an)\b/.test(design)))return {unknown}
 if(style&&!/\b(new|humanoid|instead)\b/.test(design))return {kind:current}
 return {kind:generic?'robot':current}
}
