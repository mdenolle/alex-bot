"""Build animals.json from the data.noun file in Princeton WordNet 3.0."""
import re,json,sys
from collections import Counter
nodes={}
for line in open(sys.argv[1]):
 if not line[0].isdigit():continue
 data,gloss=line.split('|',1)
 row=data.split()
 n=int(row[3],16)
 names=[x.replace('_',' ').replace('-',' ').lower() for x in row[4:4+n*2:2]]
 parents=re.findall(r' @i? (\d+) n ',data)
 nodes[row[0]]=names,parents,row[1]
groups="""elephant rhinoceros giraffe zebra tiger lion leopard cheetah panda polar_bear bear wolf fox horse donkey camel cow sheep goat pig hippopotamus deer kangaroo koala squirrel mouse beaver hedgehog porcupine skunk raccoon monkey ape gorilla bat seal walrus dolphin whale shark ray eel seahorse penguin flamingo ostrich duck owl eagle parrot peacock chicken hummingbird butterfly moth bee wasp dragonfly beetle ant mosquito ladybug jellyfish starfish octopus squid snail lobster shrimp crab scorpion centipede crocodilian dinosaur snake turtle frog salamander lizard primate rodent feline canine rabbit dog cat bird arachnid insect fish reptile amphibian cetacean mammal crustacean mollusk worm invertebrate""".replace('polar_bear','bear').split()
def ancestors(key,seen):
 if key in seen:return
 seen.add(key)
 for p in nodes[key][1]:ancestors(p,seen)
out={}
for key,(names,parents,lex) in nodes.items():
 if lex!='05':continue
 keys=set();ancestors(key,keys)
 allnames={v for k in keys for v in nodes[k][0]}
 if 'animal' not in allnames:continue
 g=next((a for a in groups if a in allnames),'animal')
 for name in names:
  if len(name)<3 or not re.fullmatch('[a-z ]+',name):continue
  out.setdefault(name,g)
for k,v in {'rhino':'rhinoceros','orca':'whale','killer whale':'whale','ocean sunfish':'fish','dino':'dinosaur','t rex':'dinosaur','trex':'dinosaur','t-rex':'dinosaur','t. rex':'dinosaur','triceratops':'dinosaur','stegosaurus':'dinosaur','axolotl':'salamander','red panda':'panda','panda':'panda','giant panda':'panda','blue jay':'bird','stingray':'ray','manta ray':'ray','capybara':'rodent','tardigrade':'invertebrate','octopus':'octopus','orca whale':'whale','ladybug':'ladybug','clownfish':'fish','goldfish':'fish','bull':'cow','bison':'cow','moose':'deer','sea turtle':'turtle','crocodile':'crocodilian','alligator':'crocodilian','great white shark':'shark','hammerhead shark':'shark','hippo':'hippopotamus','unicorn':'horse','ant':'ant','bunny':'rabbit','kitty':'cat','puppy':'dog','kitten':'cat','pup':'dog','pug':'dog','spider':'arachnid','pony':'horse','platypus':'mammal','jaguar':'leopard','panther':'leopard','fly':'insect','sea horse':'seahorse','tortoise':'turtle','komodo dragon':'lizard'}.items():out[k]=v
for n in 'animal creature person human male female adult young baby offspring domestic animal beast wild world life pet head tail face eye big little giant leg arm foot mouth neck body hair back ear nose wing feet horn spike robot dragon star cube car drone rocket heart cone sphere cylinder orange red blue gray pink brown black white green yellow gold silver purple teal violet salmon_color coral_color chocolate olive lime tan plum turquoise lead jet spin jump walk run dance hover turn stop help change make draw move look build model catbot bot bearcat wheel train horse_power hat crown armor computer like no yes small long short large normal new same that one two three four five six seven eight nine ten light dark top side front home design block ball box round square circle bugle fast down up left right common type kind doggy cool aerial size color giant remove add tall small medium'.split():out.pop(n,None)
print(len(out),Counter(out.values()).most_common(18))
for k in 'elephant rhino giraffe lion bear fox zebra tiger monkey eagle whale shark dolphin snake dragonfly bee butterfly dog cat turtle frog penguin horse wolf'.split():print(k,out.get(k))
json.dump(dict(sorted(out.items())),open('animals.json','w'),separators=(',',':'))
