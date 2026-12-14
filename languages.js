import colors from 'color-name'
import pluralize from 'pluralize'
export const extraColors=Object.fromEntries(Object.entries(colors).map(([name,[r,g,b]])=>[name,r*65536+g*256+b]))
const picker=document.querySelector('#language')
try{picker.value=localStorage.getItem('botworks.language')||'en'}catch{}
if(!picker.value)picker.value='en'
export const lang=()=>picker.selectedIndex
export const tr=(...options)=>options[lang()]??options[0]
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const rows=`cat kitty kitten puss pussycat feline tabby kittycat|gato gata gatito gatita felino|chat chatte chaton félin|gato gata gatinho gatinha
dog puppy pup canine pooch doggie doggy|perro perra perrito cachorro|chien chienne chiot|cachorro cão cadela
dragon drake wyvern|dragón dragones|dragon|dragão dragões
rabbit bunny hare|conejo coneja conejito|lapin lapine|coelho coelha
bird birdie|pájaro pájara ave|oiseau oiseaux|pássaro ave
spider arachnid|araña|araignée|aranha
rocket spaceship spacecraft|cohete nave|fusée vaisseau|foguete nave
car automobile auto racer|coche auto carro automóvil|voiture auto|carro automóvel
drone quadcopter|dron|drone|drone
robot android automaton droid bot|robot androide|robot androïde|robô androide
robotic mechanical cybernetic|robótico robótica mecánico mecánica|robotique mécanique|robótico robótica mecânico mecânica
cube block box|cubo caja|cube boîte|cubo caixa
sphere orb ball globe|esfera bola pelota|sphère boule balle|esfera bola
heart|corazón|coeur cœur|coração
star|estrella|étoile|estrela
cone|cono|cône|cone
cylinder tube|cilindro tubo|cylindre tube|cilindro tubo
eyes peepers optics lenses eyes|ojos ojo|yeux oeil œil|olhos olho
wings|alas ala|ailes aile|asas asa
legs limbs|patas piernas pata pierna|pattes jambes patte jambe|pernas patas perna pata
arms|brazos brazo|bras|braços braço
ears|orejas oreja|oreilles oreille|orelhas orelha
horns|cuernos cuerno|cornes corne|chifres chifre
spikes|púas pinchos|pointes pics|espinhos
antenna aerial|antena|antenne|antena
tail|cola rabo|queue|cauda rabo
wheels tyres tires|ruedas rueda|roues roue|rodas roda
face|cara rostro|visage|rosto cara
body shell torso chassis|cuerpo|corps|corpo
hat cap|sombrero gorra|chapeau|chapéu
crown tiara|corona|couronne|coroa
armor armour|armadura|armure|armadura
blue|azul azules|bleu bleue|azul azuis
red|rojo roja|rouge|vermelho vermelha
green|verde|vert verte|verde
orange|naranja anaranjado|orange|laranja
white|blanco blanca|blanc blanche|branco branca
black|negro negra|noir noire|preto preta
gray grey|gris grises|gris grise|cinza
yellow|amarillo amarilla|jaune|amarelo amarela
purple|morado morada púrpura|violet violette mauve|roxo roxa
pink|rosa rosado rosada|rose|rosa
silver|plateado plateada plata|argenté argentée argent|prata prateado prateada
gold golden|dorado dorada oro|doré dorée or|dourado dourada ouro
brown|marrón café|marron brun|marrom
cyan|cian|cyan|ciano
mint|menta|menthe|menta
turquoise|turquesa|turquoise|turquesa
make craft assemble construct generate sculpt draw produce render model|haz hazme hazlo crea crear construye diseña quiero hacer|fais crée créer fabrique dessine veux construis|faça faz fazer crie criar construa quero
add attach fit include install equip|añade agrega pon ponle coloca|ajoute mets ajouter|adicione coloque põe
remove detach strip eliminate discard|quita quítale elimina retira|enlève retire supprime|remova tire retire
without|sin|sans|sem
with|con|avec|com
and|y|et|e
then afterwards next|luego después|puis ensuite|depois então
spin twirl revolve rotate whirl|gira girar gire|tourne tourner|gire gira girar
jump hop leap bounce|salta saltar salte|saute sauter|pule salte pular
fly hover float levitate|vuela volar vuele|vole voler|voe voar
stop halt|detente|arrête|pare
bigger larger huge enormous giant gigantic enlarge|grande enorme|grand grande énorme|grande enorme maior
smaller tiny miniature little shrink|pequeño pequeña diminuto|petit petite minuscule|pequeno pequena menor
two|dos|deux|dois duas
three|tres|trois|três
four|cuatro|quatre|quatro
five|cinco|cinq|cinco
six|seis|six|seis
seven|siete|sept|sete
eight|ocho|huit|oito
nine|nueve|neuf|nove
ten|diez|dix|dez
yes|sí|oui|sim
no|no|non|não
help|ayuda|aide|ajuda
download|descargar descarga|télécharge télécharger|baixar baixe
_|el la los las un una unos unas de del que por favor me se le lo su sus mi para sea tenga quiero|le la les un une des du de en je moi mon ma il elle je voudrais veux qui qu lui ses sa son s te plait vous pouvez|o a os as um uma de do da por favor que ele ela meu minha tenha`.split('\n').map(r=>r.split('|').map(col=>col.split(' ')))
const maps=[0,1,2,3].map(i=>{
 const map=new Map()
 for(const row of rows)for(const word of row[i])map.set(fold(word),row[0][0])
 return map
})
export function localWord(word){
 const row=rows.find(r=>r[0][0]===word)
 return row?row[lang()][0]:word
}
export function normalize(text){
 let s=fold(text).replace(/[¿¡]/g,'').replace(/\b(please|could you|would you|can you|i'd like|i would like|i want|por favor|s'il vous plait)\b/g,' ')
 if(!lang())s=s.replace(/[’]/g,"'").replace(/\b(?:the (?:same )?(?:color|shade) (?:of|as) |as )?(?:a |an )?(ripe bananas?|freshly fallen snow|snow white|fresh grass|fire engine red|cherry red|midnight sky|cotton candy pink|jet black)\b/g,w=>/banana/.test(w)?'yellow':/snow/.test(w)?'white':/grass/.test(w)?'green':/midnight/.test(w)?'midnightblue':/pink/.test(w)?'pink':/black/.test(w)?'black':'red')
 .replace(/\b(?:a coat of paint|a coat of|a splash of|in the shade of)\b/g,' ')
 .replace(/\b(i'd love|i'd like|i would love|let's make|whip up|put together|build me|how about|can i get|give me|show me|turn it into)\b/g,'make')
 .replace(/\b(a pair of|a couple of|a duo of)\b/g,'two').replace(/\b(a trio of|a set of three)\b/g,'three')
 .replace(/\b(sporting|featuring|fitted with|equipped with|that has|that's got|having)\b/g,'with')
 .replace(/\b(ditch|take away|drop|scrap|do away with)\b/g,'remove')
 .replace(/\b(the color of the sky|sky colored)\b/g,'sky blue')
 .replace(/\b(emerald|ruby|sapphire|charcoal|scarlet|chocolatey|snowy|lemon|lilac|rose|peach)\b/g,w=>({emerald:'green',ruby:'red',sapphire:'blue',charcoal:'darkgray',scarlet:'red',chocolatey:'brown',snowy:'white',lemon:'yellow',lilac:'lavender',rose:'pink',peach:'peachpuff'})[w])
 .replace(/\b(companion|awesome|amazing|cute|cool|beautiful|friendly|adorable|shiny|looking|pretty|super|really|just|kindly|thanks)\b/g,' ')
 .replace(/\b(kitties|kitty cat|house cat|kitten cat)\b/g,'cat')
 .replace(/\b(puppy dog|doggie|hound)\b/g,'dog')
 .replace(/\b(doesn't have|does not have|lacking|free of)\b/g,'without')
 if(lang()===1)s=s.replace(/\b(no (?:pongas|agregues|anadas|quiero)|que no tenga)\b/g,'sin')
 if(lang()===2)s=s.replace(/\b(?:pas de|sans les)\b/g,'sans')
 if(lang()===3)s=s.replace(/\bnao (?:coloque|adicione|quero)\b/g,'sem')
 if(/\d/.test(s)&&!/[a-z]+.*\b(?:eyes|legs|arms)\b/.test(s)){
  const calc=s.replace(/\b(?:cuanto es|combien font|quanto e)\b/g,'').replace(/\b(mas|mais|plus)\b/g,'+').replace(/\b(menos|moins)\b/g,'-').replace(/\b(dividido por|dividido entre|divise par)\b/g,'/').replace(/\b(por|fois|vezes)\b/g,'*')
  if(/^[\d+*/.() ?-]+$/.test(calc))return calc.trim()
 }
 s=s.replace(/[a-zœ]+/g,w=>{
  const map=maps[lang()]
  const hit=map.get(w)||(lang()&&w.endsWith('s')?map.get(w.slice(0,-1)):null)
  if(hit)return hit==='_'?' ':hit
  if(Object.hasOwn(colors,w))return w
  return maps[0].get(w)||maps[0].get(pluralize.singular(w))||w
 })
 return s.replace(/\s+/g,' ').trim().replace(/\b(?:light|dark|deep|medium|sky|royal|hot|sea|forest|lime|navy|steel|pale|midnight|olive|slate|spring|powder|baby) (?:blue|green|red|pink|gray|purple|yellow|orange|cyan|violet|brown)\b/g,w=>Object.hasOwn(colors,w.replace(' ',''))?w.replace(' ',''):w)
}
export function languageChanged(fn){
 picker.onchange=()=>{try{localStorage.setItem('botworks.language',picker.value)}catch{};fn()}
}

// Only expand an entire message. Shortcuts cannot call the order or delete controls.
export function shortcut(text){
 const key='botworks.phrases.'+picker.value
 const rule=text.match(/^(.{1,48}?)\s+(?:means|significa|veut dire)\s+(.{1,500})$/i)
 const name=fold((rule?.[1]||text).trim())
 const reserved=/^(yes|no|si|sim|oui|non|nao|confirm design|save options|send request|keep editing|help|stop|download|save|export)$/
 if(reserved.test(name))return {}
 try{
  const rules=new Map(JSON.parse(localStorage.getItem(key)||'[]'))
  if(!rule)return {design:rules.get(name)}
  const value=rule[2].trim()
  if(!value||reserved.test(normalize(value))||/\b(send|print|ship|email|delete|export|download)\b/i.test(value))return {reply:tr('Use a design description.','Usa una descripción del diseño.','Utilisez une description.','Use uma descrição.')}
  rules.set(name,value)
  localStorage.setItem(key,JSON.stringify([...rules]))
  return {reply:tr('Saved in this browser','Guardado en este navegador','Enregistré dans ce navigateur','Salvo neste navegador')+' · '+rule[1]+' → '+value}
 }catch{return {reply:tr('Browser storage unavailable.','Sin almacenamiento.','Stockage indisponible.','Armazenamento indisponível.')}}
}
