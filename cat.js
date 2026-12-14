import {Vector3,Shape,ExtrudeGeometry} from 'three'
export function animalChassis({a,c,paint,box,disk,part,cone,model,shapeMesh}){
 const dragon=a.kind==="dragon"
 const steel=0x758499,black=0x080e19,carbon=0x1b2432,silver=0xc4ceda,led=paint('eye',0x4af7ff)
 function link(p,q,r,col){
  const d=q.clone().sub(p),m=p.clone().lerp(q,.5)
  const tube=disk(...m,r,d.length()+.015,col)
  tube.quaternion.setFromUnitVectors(new Vector3(0,1,0),d.normalize())
 }
 function servo(i,x,y,z,r){
  disk(x,y,z,r,.42,carbon,'x')
  disk(x+i*.21,y,z,r*.81,.06,steel,'x')
  disk(x+i*.25,y,z,r*.62,.035,black,'x')
  disk(x+i*.27,y,z,r*.34,.03,silver,'x')
 }
 const square=a.bodyShape==='square', angular=square||a.bodyShape==='rectangular'
 const start=model.children.length
 if(a.geometry){
  const {mesh}=shapeMesh(a,c,part,[1.86,1.5,3])
  mesh.position.set(0,1.74,-.19)
 }else if(angular){
  box(0,1.74,-.19,1.62,1.32,3.01,.059,c)
  box(0,1.76,-.19,1.645,.74,1.04,.04,carbon)
  for(let i of [-1,1]) for(let j=0;j<4;j++)box(i*.83,1.76,-.55+j*.24,.046,.54,.112,.014,steel)
 }else{
 // Spine and overlapping armor
 box(0,1.68,-.19,1.43,1.19,2.97,.38,carbon)
 for(const z of [-1.17,.78])box(0,1.79,z,1.62,1.28,1.05,.32,c)
 for(let n=-1;n<=1;n++)box(0,1.89,-.19+n*.31,1.5,1.04,.28,.115,n===0?steel:c)
 }
 const bodyEnd=model.children.length
 if(a.head!==false){
 const neck=dragon?1:Math.max(.48,a.headScale||1)
 disk(0,2.28,.88,.54*neck,.49,carbon)
 disk(0,2.34,.88,.57*neck,.11,led)
 }
 if(a.armor){
  box(0,1.81,1.29,.93,.79,.23,.107,steel)
  disk(0,1.82,1.415,.29,.079,black,'z')
  disk(0,1.82,1.462,.205,.027,led,'z').material.emissive.setHex(led)
  disk(0,1.82,1.48,.135,.03,carbon,'z')
 }
 // The headless variant has a recessed sensor strip on the torso.
 if(a.head===false&&a.face&&a.eyes){
  const z=a.armor?1.31:1.30
  const y=a.armor?2.2:1.8
  box(0,y,z,1.14,.32,.085,.042,black)
  for(let j=0;j<a.eyes;j++){
   const x=(j-(a.eyes-1)/2)*.96/a.eyes
   box(x,y,z+.045,Math.min(.087,.68/a.eyes),.169,.023,.011,led,true)
  }
 }
 const headStart=model.children.length
 if(a.head!==false){
 if(a.armor){
  box(0,3.835,1.39,.82,.233,.47,.06,carbon)
  for(let n=-1;n<=1;n++)disk(n*.21,3.846,1.633,.066,.04,led,'z')
 }
 if(dragon){
  // Stacked neck bearings and armored jaw
  for(let j=0;j<5;j++){
   const z=.88+j*.095
   disk(0,2.49+j*.193,z,.49,.233,carbon)
   disk(0,2.57+j*.193,z,.535,.106,j===2?steel:c)
  }
  box(0,3.72,1.38,1.84,1.14,1.52,.235,c)
  box(0,3.78,1.86,1.81,.62,.84,.175,black)
  box(0,3.27,2.12,1.27,.27,1.69,.124,steel)
  box(0,3.41,2.16,1.12,.16,1.44,.062,black)
  box(0,3.56,2.35,1.31,.39,1.38,.127,c)
  box(0,3.61,3.01,1.18,.274,.157,.059,carbon)
  if(a.face)for(let j=0;j<a.eyes;j++){
   const x=(j-(a.eyes-1)/2)*1.51/a.eyes,r=Math.min(.187,.67/a.eyes)
   disk(x,3.915,2.282,r,.045,steel,'z')
   disk(x,3.915,2.31,r*.78,.042,led,'z').material.emissive.setHex(led)
   box(x,3.915,2.341,r*.38,r*1.37,.027,.01,black)
  }
  for(const i of [-1,1]){
   servo(i,.86*i,3.7,1.35,.339)
   box(i*.48,4.147,2.028,.91,.19,.652,.07,c).rotation.z=i*.22
   disk(i*.368,3.61,3.097,.082,.026,black,'z')
   for(let n=0;n<3;n++)cone(i*.58,3.37,2.77-n*.29,.097,.26,silver).rotation.x=Math.PI
   if(a.horns){
    const horn=cone(i*.748,4.505,.94,.25,1.68,paint('horn',silver))
    horn.rotation.x=-.86;horn.rotation.z=-i*.285
    disk(i*.612,4.144,1.35,.265,.19,carbon).rotation.x=-.86
   }
   if(a.mechanical)for(let j=0;j<3;j++)box(i*.666,3.58,2.24+j*.154,.037,.19,.071,.016,black)
  }
  if(a.spikes!==false)for(let j=0;j<6;j++){
   const z=.45-j*.391
   cone(0,2.73-.047*j,z,.193,.92-.069*j,steel).rotation.x=-.48
  }
 }else{
 // Sensor housing
 box(0,3,1.07,2.32,1.77,1.69,a.headShape&&a.headShape!=='rounded'?.065:.48,c)
 box(0,2.99,1.54,2.21,1.39,1.01,.38,carbon)
 box(0,3,1.75,2.08,1.24,.68,.32,black)
 if(a.face){
  for(let j=0;j<a.eyes;j++){
   const x=(j-(a.eyes-1)/2)*1.76/a.eyes,r=Math.min(.31,.8/a.eyes)
   disk(x,3.09,2.088,r,.052,steel,'z')
   disk(x,3.09,2.122,r*.87,.036,black,'z')
   disk(x,3.09,2.15,r*.73,.026,led,'z').material.emissive.setHex(led)
   box(x,3.09,2.17,r*.42,r*1.32,.036,.018,black)
  }
  if(a.kind==='cat'){
   for(const side of [-1,1]){
    box(side*.178,2.603,2.096,.365,.277,.233,.112,0xf5eee2)
    box(side*.52,3.55,2.004,.38,.069,.056,.027,c).rotation.z=side*.17
   }
   box(0,2.718,2.218,.219,.124,.073,.035,0xff8190)
  }else box(0,2.676,2.104,.225,.12,.11,.054,silver)
 }
 for(const i of [-1,1]){
  servo(i,1*i,3.02,1.04,.38)
  if(a.ears&&a.kind==='dog'){
   box(i*1.15,2.98,1.045,.364,1.51,.87,.165,paint('ear')).rotation.z=i*.24
  }else if(a.ears&&a.kind==='rabbit'){
   box(i*.595,4.45,1.02,.54,2.12,.41,.184,paint('ear')).rotation.z=-i*.18
   box(i*.598,4.47,1.215,.27,1.68,.078,.036,carbon).rotation.z=-i*.18
  }else if(a.ears){
   for(let layer=0;layer<3;layer++){
    const s=new Shape()
    s.moveTo(-.46,0);s.lineTo(.46,0);s.lineTo(.35,1.09);s.closePath()
    const ear=part(new ExtrudeGeometry(s,{depth:layer?.04:.43,bevelThickness:.045,bevelSize:.04,bevelSegments:2}),[paint('ear'),carbon,led][layer],i*(.72+.048*layer),3.57+.122*layer,1.01+[0,.46,.53][layer])
    ear.scale.set(i*(1-layer*.285),1-layer*.285,1)
   }
  }
  if(a.face&&a.kind!=="dog")for(let n=0;n<3;n++)link(new Vector3(i*.65,2.72+n*.08,2.038),new Vector3(i*1.48,2.54+n*.21,2.02),.019,silver)
  if(a.mechanical){

   box(i*.85,3.51,1.98,.23,.046,.04,.019,led,true)
   for(let n=0;n<3;n++)disk(i*.66,2.43,1.67+n*.1,.035,.045,steel,'z')
  }
 }
 if(a.kind==='dog'){
  box(0,2.635,2.14,1.12,.57,.74,.19,c)
  box(0,2.74,2.49,.48,.265,.143,.073,black)
 }
 }
 }
 const headEnd=model.children.length
 if(a.mechanical&&!dragon&&!angular)for(let i of [-1,1])for(let n=0;n<4;n++)box(i*.762,1.74+n*.115,-.19,.065,.058,.69,.021,black)
 if(a.wheels)for(let i of [-1,1])for(let z of [-1.05,.93]){
  servo(i,i*.86,.644,z,.65);disk(i*1.15,.644,z,.345,.06,paint('wheel'),'x')
 }
 for(let n=0;n<a.legs;n++){
  const i=n%2?1:-1,x=a.legs===1?0:i*.781,z=a.legs<=2?-.12:.85-2.02*Math.floor(n/2)/(Math.ceil(a.legs/2)-1)
  const hip=new Vector3(x,1.74,z),knee=new Vector3(x,.92,z+(z<0?.29:-.16)),foot=new Vector3(x,.31,z+.06)
  const legStart=model.children.length
  servo(i,...hip,.354)
  link(hip,knee,.205,paint('leg'))
  link(knee,foot,.15,steel)
  link(knee.clone().lerp(foot,.23),foot,.197,paint('leg'))
  servo(i,...knee,.195)
  if(a.mechanical){
   const shift=new Vector3(i*.18,0,-.16)
   link(hip.clone().add(shift),knee.clone().add(shift),.058,silver)
   link(hip.clone().add(shift),hip.clone().lerp(knee,.52).add(shift),.084,carbon)
  }
  box(x,.123,z+.18,.551,.225,.779,.092,carbon)
  box(x,.266,z+.18,.534,.263,.736,.113,paint('leg'))
  for(let j=-1;j<=1;j++)box(x+j*.161,.165,z+.525,.136,.172,.182,.054,steel)
  for(const m of model.children.slice(legStart))m.userData.stride={hip:[x,1.74,square?(z+.19)*.55-.19:z],side:i*(Math.floor(n/2)%2?-1:1)}
 }
 if(a.tail&&a.kind==="rabbit"){disk(0,1.84,-1.68,.325,.44,paint("tail"),"z")}else if(a.tail){
  let prev=new Vector3(0,1.87,-1.53)
  for(let j=1;j<=15;j++){
   const t=j/15,next=dragon?new Vector3(1.78*t,1.87-1.37*Math.sin(t*2.54),-1.53-2.14*t):new Vector3(1.01*Math.sin(t*2.6),1.87+2.25*t,-1.53-1.23*Math.sin(t*2.21))
   const radius=dragon?.32-.216*t:.145
   link(prev,next,radius,j===15?led:paint('tail'))
   link(prev,prev.clone().lerp(next,.24),radius+.013,carbon);prev=next
  }
 }

 // Keep joints and face details attached to the same neck anchor during edits.
 for(let n=start;n<model.children.length;n++){
  const mesh=model.children[n]
  if(n>=headStart&&n<headEnd){
   const h=a.headScale||1
   const scale=new Vector3(h*(a.headShape==='square'?.79:a.headShape==='rectangular'?1.19:1),h,h)
   const pivot=new Vector3(0,dragon?2.42:2.33,1.07)
   mesh.position.sub(pivot).multiply(scale).add(pivot)
   mesh.scale.multiply(scale)
   if(square)mesh.position.z-=.567
   continue
  }
  if(square){
   if(n<bodyEnd)mesh.scale.z*=.55
   mesh.position.z=(mesh.position.z+.19)*.55-.19
  }
 }
}
