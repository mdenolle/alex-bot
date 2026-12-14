import {LatheGeometry,BoxGeometry,CapsuleGeometry,ConeGeometry,CylinderGeometry,DodecahedronGeometry,ExtrudeGeometry,IcosahedronGeometry,OctahedronGeometry,Shape,SphereGeometry,TetrahedronGeometry,TorusGeometry,TorusKnotGeometry,Vector2} from 'three'
const polygons={triangle:3,square:4,pentagon:5,hexagon:6,heptagon:7,octagon:8,nonagon:9,decagon:10,hendecagon:11,dodecagon:12,tridecagon:13,tetradecagon:14,pentadecagon:15,hexadecagon:16,heptadecagon:17,octadecagon:18,enneadecagon:19,icosagon:20}
const fixed={
 rectangle:[[-1,-.63],[1,-.63],[1,.63],[-1,.63]],
 diamond:[[0,1],[.73,0],[0,-1],[-.73,0]],
 kite:[[0,1],[.71,.27],[0,-1],[-.71,.27]],
 trapezoid:[[-1,-.7],[1,-.7],[.6,.7],[-.6,.7]],
 parallelogram:[[-1,-.66],[.55,-.66],[1,.66],[-.55,.66]],
 'right triangle':[[-1,-1],[1,-1],[-1,1]],
 'isosceles triangle':[[-.67,-1],[.67,-1],[0,1]],
 'scalene triangle':[[-1,-.72],[1,-.72],[.42,.94]],
 arrow:[[-1,.32],[0,.32],[0,.8],[1,0],[0,-.8],[0,-.32],[-1,-.32]],
 cross:[[-.31,1],[.31,1],[.31,.31],[1,.31],[1,-.31],[.31,-.31],[.31,-1],[-.31,-1],[-.31,-.31],[-1,-.31],[-1,.31],[-.31,.31]],
 lightning:[[.14,1],[-.74,-.09],[-.1,-.09],[-.37,-1],[.81,.21],[.12,.21],[.61,1]],
 chevron:[[-1,.8],[0,.19],[1,.8],[1,0],[0,-.74],[-1,0]]
}
const solids={
 cube:()=>new BoxGeometry(2,2,2),'rectangular prism':()=>new BoxGeometry(2.5,1.6,1.35),
 sphere:()=>new SphereGeometry(1,48,32),ellipsoid:()=>solids.sphere().scale(1.35,.77,1),
 hemisphere:()=>new LatheGeometry([new Vector2(0,0),...Array.from({length:25},(_,i)=>new Vector2(Math.cos(i*Math.PI/48),Math.sin(i*Math.PI/48)))],48),
 cylinder:()=>new CylinderGeometry(.85,.85,2,48),cone:()=>new ConeGeometry(1,2,48),
 capsule:()=>new CapsuleGeometry(.67,1.3,12,32),
 torus:()=>new TorusGeometry(.83,.29,24,64),
 'torus knot':()=>new TorusKnotGeometry(.78,.22,180,12),
 tetrahedron:()=>new TetrahedronGeometry(1),octahedron:()=>new OctahedronGeometry(1),
 dodecahedron:()=>new DodecahedronGeometry(1),icosahedron:()=>new IcosahedronGeometry(1),
 frustum:()=>new CylinderGeometry(.53,1,1.65,48),
 'double cone':()=>new LatheGeometry([new Vector2(0,-1.4),new Vector2(1,0),new Vector2(0,1.4)],48),
 'square pyramid':()=>new ConeGeometry(1.3,1.8,4).rotateY(Math.PI/4)
}
const adjectives=['triangular','square','pentagonal','hexagonal','heptagonal','octagonal','nonagonal','decagonal','hendecagonal','dodecagonal']
const options=new Map()
function add(name,type,n=0){options.set(name,{name,type,n})}
for(const name of ['circle','rectangle','triangle','square','oval','star','heart',...Object.keys(polygons),...Object.keys(fixed),'semicircle','quarter circle','crescent','teardrop','flower','gear','ring'])add(name,'outline',polygons[name])
for(const name of Object.keys(solids))add(name,'solid')
for(let n=3;n<=100;n++){
 if(n>20)add(n+' sided polygon','outline',n)
 for(const type of ['prism','pyramid','star']){
  const prefix=type==='star'?n+' point':adjectives[n-3]||n+' sided'
  add(prefix+' '+type,type,n)
 }
}
const aliases={ball:'sphere',orb:'sphere',box:'cube',cuboid:'rectangular prism',pyramid:'square pyramid',donut:'torus',doughnut:'torus',ellipse:'oval',rhombus:'diamond',trapezium:'trapezoid','half circle':'semicircle','half sphere':'hemisphere',moon:'crescent','crescent moon':'crescent','lightning bolt':'lightning','plus sign':'cross',triangular:'triangle',hexagonal:'hexagon',octagonal:'octagon',rectangular:'rectangle',circular:'circle',spherical:'sphere',cylindrical:'cylinder',conical:'cone','equilateral triangle':'triangle','star shape':'star',disk:'circle',disc:'circle','3d rectangle':'rectangular prism','3d square':'cube','3d triangle':'triangular prism'}
for(const [name,n] of Object.entries(polygons)){
 aliases[n+' sided polygon']=name
 for(const type of ['prism','pyramid'])aliases[name+' '+type]=(adjectives[n-3]||n+' sided')+' '+type
}
export const shapeNames=[...options.keys()]
const terms=[...shapeNames,...Object.keys(aliases)].sort((a,b)=>b.length-a.length)
const matcher=new RegExp('\\b('+terms.join('|')+')s?\\b(?! (?:eyes?|ears?|wheels?|heads?))')
export function parseShape(text){
 let s=text.replace(/[-‐‑]/g,' ').replace(/\b(three|four|five|six|seven|eight|nine|ten|eleven|twelve) (?=point|side)/g,w=>String('zero one two three four five six seven eight nine ten eleven twelve'.split(' ').indexOf(w.trim()))+' ').replace(/pointed star/g,'point star').replace(/(\d+) sides?\b/g,'$1 sided polygon').replace(/polygon with (\d+) sided polygon/g,'$1 sided polygon')
 s=s.replace(/\b(\d+) sided(?: shape)?(?! (?:polygon|pyramid|prism))\b/g,'$1 sided polygon')
 const m=s.match(matcher)
 if(!m)return null
 const name=aliases[m[1]]||m[1]
 return {name,rest:s.replace(m[0],' ').replace(/\b(?:shaped|shape|solid|flat|2d|3d|body|torso|like|geometry)\b/g,' ').replace(/\s+/g,' ').trim()}
}
const path=(count,fn)=>Array.from({length:count},(_,i)=>fn(i*2*Math.PI/count,i))
function outline(name,n,type){
 if(fixed[name])return fixed[name]
 if(type==='star'||name==='star')return path(2*(n||5),(t,i)=>[Math.sin(t)*(i%2?.48:1),Math.cos(t)*(i%2?.48:1)])
 if(name==='heart')return path(96,t=>[Math.sin(t)**3,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16])
 if(name==='semicircle'||name==='quarter circle'){
  const arc=Array.from({length:49},(_,i)=>[Math.cos(i*Math.PI/(name==='semicircle'?48:96)),Math.sin(i*Math.PI/(name==='semicircle'?48:96))])
  return name==='semicircle'?arc:[[0,0],...arc]
 }
 if(name==='crescent')return [...Array.from({length:65},(_,i)=>[Math.cos(Math.PI*(.32+1.36*i/64)),Math.sin(Math.PI*(.32+1.36*i/64))]),...Array.from({length:47},(_,j)=>[.536-.82*Math.sin(Math.PI*(j+1)/48),-.844*Math.cos(Math.PI*(j+1)/48)])]
 if(name==='teardrop')return path(72,t=>[Math.sin(t)*(.8-.39*Math.cos(t)),Math.cos(t)])
 if(name==='flower'||name==='gear')return path(name==='gear'?48:144,(t,i)=>{const r=name==='gear'?(i%4<2?.8:1):.8+.2*Math.cos(6*t);return [r*Math.cos(t),r*Math.sin(t)]})
 return path(n||80,t=>[Math.sin(t+(n===4?Math.PI/4:0)),Math.cos(t+(n===4?Math.PI/4:0))*(name==='oval'?.62:1)])
}
export function geometry(name,points){
 const def=options.get(name)
 if(name==='custom'&&points?.length>=3)return extrude(points)
 if(!def)throw Error('Unknown shape')
 const {type,n}=def
 if(type==='solid')return solids[name]()
 if(type==='prism'||type==='pyramid')return new CylinderGeometry(type==='prism'?1:0,1,1.7,n).rotateY(Math.PI/n)
 return extrude(outline(name,n,type),name==='ring')
}
function extrude(coords,hole=false){
 const shape=new Shape(coords.map(([x,y])=>new Vector2(x,y)))
 shape.closePath()
 if(hole){const cut=new Shape();cut.absarc(0,0,.57,0,Math.PI*2,true);shape.holes.push(cut)}
 return new ExtrudeGeometry(shape,{depth:.34,bevelEnabled:false,curveSegments:32})
}
export function shapeMesh(a,c,part,dimensions){
 const g=geometry(a.geometry,a.points)
 g.center();g.computeBoundingBox()
 const b=g.boundingBox,ext=['x','y','z'].map(k=>b.max[k]-b.min[k])
 
 const factor=3.8/Math.max(...ext)
 const [w,h,d]=dimensions||ext.map(x=>x*factor)
 g.scale(w/ext[0],h/ext[1],d/ext[2])
 g.computeVertexNormals()
 const mesh=part(g,c,0,dimensions?0:h/2,0)
 return {mesh,h,d}
}

export function picker(open,select,bodyAllowed){
 open('Shapes',`<div id="shapeMode"><button id="solids">Browse</button><button id="sketch">Draw</button></div>
 <label id="bodyMode" ${bodyAllowed?'':'hidden'}><input type="checkbox" id="onBody"> Use as the current robot’s body</label>
 <div id="shapePanel"></div>`)
 const $=s=>document.querySelector(s),panel=$('#shapePanel')
 const choose=(name,pts)=>select(name,pts,$('#onBody').checked)
 function browse(){
  panel.innerHTML='<input type="search" aria-label="Find shape" placeholder="Try hexagon, prism, 17 sided…"><div id="shapeList"></div>'
  const list=$('#shapeList'),field=panel.querySelector('input')
  function update(){
   list.replaceChildren()
   const q=field.value.toLowerCase().trim().replace(/-/g,' ')
   const names=shapeNames.filter(n=>n.includes(q)||n===aliases[q])
   names.sort((a,b)=>Number(b===q)-Number(a===q))
   if(!names.length)list.textContent='Try another name or draw your own shape.'
   let cursor=0
   function more(){
    for(const name of names.slice(cursor,cursor+48)){
     const b=document.createElement('button');b.textContent=name
     b.onclick=()=>choose(name)
     list.append(b)
    }
    cursor+=48
    if(cursor<names.length){
     const b=document.createElement('button');b.textContent='More shapes';b.onclick=()=>{b.remove();more()};list.append(b)
    }
   }
   more();list.scrollTop=0
  }
  field.oninput=update;update()
 }
 function draw(){
  panel.innerHTML='<p>Tap corners or trace one outline. The last point connects to the first.</p><canvas id="pad" width="600" height="480"></canvas><small id="warning" role="status"></small><div class="row"><button id="undo">Undo</button><button id="clearPad">Clear</button><button id="useShape" class="primary">Make 3D</button></div>'
  const pad=$('#pad'),ctx=pad.getContext('2d'),points=[]
  function repaint(){
   ctx.clearRect(0,0,600,480);ctx.beginPath()
   for(const p of points)ctx.lineTo(...p)
   ctx.closePath();ctx.fillStyle='#64f2cb33';ctx.fill();ctx.strokeStyle='#64f2cb';ctx.lineWidth=3;ctx.stroke()
   for(const [x,y] of points){ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle='#64f2cb';ctx.fill()}
   $('#warning').textContent=''
  }
  function sample(e){
   const b=pad.getBoundingClientRect(),x=(e.clientX-b.left)*600/b.width,y=(e.clientY-b.top)*480/b.height
   const p=points.at(-1)
   if(x>=0&&x<=600&&y>=0&&y<=480&&points.length<256&&(!p||Math.hypot(p[0]-x,p[1]-y)>12)){points.push([x,y]);repaint()}
  }
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);sample(e)}
  pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))sample(e)}
  $('#undo').onclick=()=>{points.pop();repaint()}
  $('#clearPad').onclick=()=>{points.length=0;repaint()}
  $('#useShape').onclick=()=>{
   const pts=points.slice()
   if(pts.length>3&&Math.hypot(pts[0][0]-pts.at(-1)[0],pts[0][1]-pts.at(-1)[1])<20)pts.pop()
   const n=pts.length,turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
   let area=0
   for(let i=0;i<n;i++){
    let a=pts[i],b=pts[(i+1)%n];area+=turn([0,0],a,b)
    for(let j=i+2;j<n;j++){
     if(i===0&&j===n-1)continue
     const c=pts[j],d=pts[(j+1)%n]
     if(turn(a,b,c)*turn(a,b,d)<=0&&turn(c,d,a)*turn(c,d,b)<=0&&
       [0,1].every(k=>Math.max(a[k],b[k])>=Math.min(c[k],d[k])&&Math.max(c[k],d[k])>=Math.min(a[k],b[k]))){
      $('#warning').textContent='The outline crosses itself. Undo a point or clear and redraw.';return
     }
    }
   }
   if(n<3||Math.abs(area)<500){$('#warning').textContent='Draw a larger shape with at least three corners.';return}
   choose('custom',pts.map(([x,y])=>[x/300-1,(240-y)/300]))
  }
 }
 $('#solids').onclick=browse;$('#sketch').onclick=draw;browse()
}
