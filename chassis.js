import {Vector3} from 'three'
// Coordinates in the upright pose. The y axis runs through the spine.
export function chassis({a,c,paint,box,disk,model,shapeMesh,part}){
const alloy=0xaeb8c2,carbon=0x161c23,steel=0x475061,black=0x050910,signal=paint('eye',0x47edff)
const plate=(x,y,z,w,h,d,col,r=.045)=>box(x,y,z,w,h,d,r,col)
function joint(x,y,z,r,w){
 disk(x,y,z,r,w,carbon,'x')
 for(const side of [-1,1]){
  disk(x+side*w*.5,y,z,r*.82,.045,alloy,'x')
  disk(x+side*(w*.5+.026),y,z,r*.56,.025,steel,'x')
  disk(x+side*(w*.5+.042),y,z,r*.27,.02,black,'x')
 }
}
function rod(x,y,z,X,Y,Z,r,col){
 const dir=new Vector3(X-x,Y-y,Z-z)
 const tube=disk((x+X)/2,(y+Y)/2,(z+Z)/2,r,dir.length(),col)
 tube.quaternion.setFromUnitVectors(new Vector3(0,1,0),dir.normalize())
}
// Neck, head shell and stereo depth cameras
disk(0,4.31,0,.23,.51,steel)
for(let n=0;n<4;n++)disk(0,4.2+n*.077,0,.278,.048,carbon)
plate(0,4.88,0,1.32,.91,.99,c,.19)
plate(0,4.72,.08,1.12,.65,.96,steel,.13)
plate(0,4.93,.363,1.31,.62,.53,carbon,.14)
plate(0,4.93,.548,1.21,.51,.22,black,.097)
if(a.face)for(let n=0;n<a.eyes;n++){
 const x=(n-(a.eyes-1)/2)*1.04/a.eyes,r=Math.min(.188,.46/a.eyes)
 disk(x,4.93,.658,r,.066,steel,'z')
 disk(x,4.93,.697,r*.82,.018,signal,'z').material.emissive.setHex(signal)
 disk(x,4.93,.715,r*.63,.022,black,'z')
 disk(x,4.93,.73,r*.37,.018,signal,'z').material.emissive.setHex(signal)
}
for(let n=-3;n<=3;n++)plate(n*.086,4.53,.561,.045,.113,.024,black,.01)
if(a.antenna){
 disk(-.48,5.29,-.22,.075,.18,steel)
 disk(-.48,5.56,-.22,.022,.47,carbon)
 disk(-.48,5.8,-.22,.032,.064,c)
}
// Breastplate, service panels, actuator stack
if(a.geometry){
 const {mesh}=shapeMesh(a,c,part,[1.96,1.38,1.13])
 mesh.position.y=3.65
}else{
plate(0,3.6,0,1.52,1.13,.94,carbon,.19)
plate(0,3.86,0,1.78,.62,1,c,.14)
plate(0,3.68,.442,1.49,.71,.24,c,.108)
plate(0,3.88,.567,.78,.165,.058,carbon)
box(0,3.88,.6,.57,.045,.018,.009,signal,true)
for(let n=0;n<3;n++)plate(0,3.65-n*.077,.569,.49-n*.062,.038,.035,steel,.012)
plate(0,3.66,-.52,1.14,.92,.31,steel,.098)
for(let n=0;n<6;n++)plate(0,3.93-n*.1,-.676,.82,.045,.026,black,.01)
}
disk(0,2.93,0,.42,.84,steel)
for(let n=0;n<5;n++)disk(0,2.72+n*.095,0,.48,.056,carbon)
plate(0,2.47,0,1.33,.52,.81,carbon,.12)
plate(0,2.49,.34,.89,.43,.28,c,.09)
for(const i of [-1,1]){
 joint(i*.65,4.86,-.035,.26,.114)
 rod(i*.38,2.55,.18,i*.63,3.38,.18,.088,alloy)
 rod(i*.49,2.94,.18,i*.63,3.38,.18,.124,steel)
 for(const y of [3.52,3.88])disk(i*.6,y,.566,.039,.023,steel,'z')
}
for(let j=0;j<a.arms;j++){
 const i=j%2?1:-1,h=3.83-Math.floor(j/2)*.52,x=i*(1.09+.27*Math.floor(j/2)),shell=paint('arm')
 joint(x,h,0,.343,.46)
 plate(x,h+.11,0,.52,.47,.76,shell,.126)
 const e=x+i*.25
 rod(x,h,0,e,h-.97,-.09,.165,steel)
 rod(x+i*.076,h-.26,0,e-i*.05,h-.73,-.068,.239,shell)
 joint(e,h-.97,-.09,.236,.41)
 rod(e,h-.99,-.07,e,h-1.88,.33,.135,alloy)
 plate(e,h-1.43,.12,.46,.69,.52,shell,.098).rotation.x=-.42
 plate(e,h-1.38,.372,.16,.41,.043,steel).rotation.x=-.42
 disk(e,h-1.87,.32,.186,.147,carbon)
 plate(e,h-2.052,.36,.334,.287,.37,steel)
 for(let f=-1;f<=1;f++){
  plate(e+f*.105,h-2.27,.397,.087,.216,.125,carbon,.022).rotation.x=-.19
  plate(e+f*.105,h-2.41,.466,.087,.147,.11,alloy,.024).rotation.x=-.73
 }
 plate(e-i*.19,h-2.18,.48,.116,.29,.137,carbon).rotation.x=.42
}
if(a.wheels){
 plate(0,1.94,0,1.45,.76,1.3,steel)
 plate(0,1.37,0,2.19,.55,2.38,c,.12)
 for(const i of [-1,1])for(const z of [-.79,.79]){
  joint(i*1.05,.78,z,.78,.56)
  disk(i*1.39,.78,z,.43,.073,paint('wheel'),'x')
 }
}
for(let j=0;j<a.legs;j++){
 const i=j%2?1:-1,x=a.legs===1?0:i*.452,z=(Math.floor(j/2)-(Math.ceil(a.legs/2)-1)/2)*.91,shell=paint('leg')
 const legStart=model.children.length
 joint(x,2.27,z,.27,.49)
 rod(x,2.27,z,x,1.35,z+.14,.195,steel)
 plate(x,1.87,z+.07,.54,.65,.65,shell,.105).rotation.x=-.14
 joint(x,1.32,z+.14,.267,.53)
 plate(x,1.32,z+.34,.412,.36,.21,steel,.078)
 rod(x,1.22,z+.12,x,.26,z,.195,alloy)
 plate(x,.86,z+.125,.488,.641,.54,shell,.089).rotation.x=.14
 plate(x,.85,z+.395,.188,.476,.049,steel).rotation.x=.14
 joint(x,.336,z,.198,.448)
 plate(x,.111,z+.17,.721,.191,1.13,carbon,.069)
 plate(x,.244,z+.275,.667,.24,.854,shell,.084)
 for(let n=0;n<3;n++)plate(x,.188,z+.47+n*.081,.672,.039,.031,steel,.009)
 for(const m of model.children.slice(legStart))m.userData.stride={hip:[x,2.27,z],side:i}
}
}
