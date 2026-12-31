// 392 California. The built fascia is terracotta, despite the two-color
// wall study submitted in 2017. It steps above the adjoining restaurant.
import {M,pi,sin} from './palette.js'
import {bounds} from './mesh.js'
import {ring,pavement} from './willowApproachCraft.js'
import {roadBike,race,gravel,mountain,classic} from './roadbike.js'
import {sign} from './atlas.js'
import {cal,summitWest as x,summitEast as X} from './calBirchPlan.js'
import {edge,panel,site,vault,parabola,blade,sash,serviceDoor,conduit,room,ink,paper,metal,ventilator} from './calBirchJoinery.js'

const z=-13.72,w=X-x,H=7.134,stucco=0xd39974,brick=0x9e5138,bronze=0x392f28
const stone=pavement()
stone.put(cal(null),[13.98,-13.657,15.543,-13.657,15.543,-47.942,14.331,-54.619,
 13.81,-54.619,13.81,-45.649,13.98,-45.649],.144,0xad9f88,M.CONCRETE)
const outline=[x,z,1.328,z,1.328,z-.293,6.379,z-.293,6.379,z-1.287,
 8.362,z-1.287,8.362,z-.293,12.724,z-.293,12.724,z,X,z,X,-45.524,
 8.721,-45.524,8.721,-44.579,x,-44.579]
function display(q,l){
 if(!l)return
 room(q,l,1.203,12.781,3.166,7.815,0x928370,0x78716a,M.CONCRETE)
 // Two raised plinths flank the central pair of doors.
 for(let [a,A,p,model,F,C]of [[1.34,6.319,2.695,race,.046,0xcca635],[8.408,12.808,10.893,mountain,pi-.061,0x4a927c]]){
  const mid=(a+A)/2
  q.box(mid,.308,-1.167,A-a,.302,1.583,0x675240,M.PLANK,15)
  q.box(mid,.482,-1.161,A-a+.044,.049,1.609,0x9a7553,M.STRIP_OAK,31)
  const bike=q.sub(p,-1.154,F,.5065)
  roadBike(bike,1,model,2,C)
  for(let side of [-1,1])bike.pipe([-.546,.31,.061*side],[-.651,.011,.142*side],.014,ink,M.METAL)
  if(l===2){
   bike.box(-.645,.017,0,.146,.034,.318,ink,M.METAL,31)
   const pos=p+(F>1?-1.205:1.324)
   const t=q.sub(pos,-.703,.113,.527)
   t.pole(0,0,0,.51,.014,metal,M.CHROME)
   t.box(0,.559,0,.283,.186,.022,paper,M.MATTE)
   t.front(0,.566,.014,.242,.018,0x583125)
   sign(t,0,.61,.014,.232,.048,F>1?'TRAIL':'ROAD',ink)
   t.front(0,.516,.014,.146,.009,metal)
  }
 }
 if(l===2){
  roadBike(q.sub(4.946,-1.313,-.182,.5065),1,gravel,3)
  roadBike(q.sub(8.962,-3.286,pi-.421,.157),1,classic,2)
 }
 // Hubs, tires and race helmets on the two long rack rails.
 for(let i=0;i<8;i++){
  const X=1.975+i*1.421,s=1.72+.12*sin(i)
  q.pole(X,-3.635,2.642,.511,.011,ink,M.METAL,.012,5)
  q.pole(X,-3.635,2.587,.096,.156,0xffd690,M.GLOW,.121,9)
  if(!i||i===7)continue
  q.pole(X,-6.4,.156,1.997,.038,ink,M.METAL,.037,6)
  const colors=[0xd3a245,0xaf472f,0x434748,0x80835a,paper]
  q.box(X,s,-6.437,1.367,.044,.509,0x70513b,M.PLANK)
  for(let j=-1;j<2;j++){
   const x=X+.365*j
   q.ball(x,s+.106,-6.339,.148,colors[(i+j+2)%5],M.MATTE,.106,.177,7)
   q.front(x,s+.061,-6.171,.214,.025,ink)
  }
 }
 q.box(3.645,.714,-4.417,3.495,1.044,.747,0x593d31,M.VERTICAL_SIDING)
 q.box(3.645,1.246,-4.417,3.605,.036,.819,0x996849,M.MAPLE)
 sign(q,3.643,.823,-4.03,2.371,.287,'SERVICE',paper,'Sans',700,5)
}
function draw(b,rec,l){
 const f=cal(b),q=f.sub(0,z),base=3.174
 stone.draw(b)
 const yard=f.sub(X,-45.524,pi)
 // Back wall jogs around a narrow utility connection.
 panel(q,x,X,base,H,0,stucco)
 edge(f,X,z,X,-45.524,.029,H,0xcb9475)
 edge(f,x,-44.579,x,z,5.41,H,stucco)
 edge(f,x,-44.579,x,z,.032,5.41,0xbd845f)
 edge(f,X,-45.524,8.721,-45.524,.025,H,0xb97955)
 edge(f,8.721,-45.524,8.721,-44.579,.025,H,0xb67957)
 edge(f,8.721,-44.579,x,-44.579,.025,H,0xbe8867)
 const roof=parabola(x,X,5.942,6.949)
 vault(f,roof,-44.579,z-.162,0xb2a696)
 vault(f,roof.slice(8),-45.524,-44.579,0xbfae9b)
 const join=roof[8]
 vault(f,[[8.721,6.729],join],-45.524,-44.579,0xb9a593)
 q.box((x+X)/2,H+.0285,-.186,w,.057,.476,0xc99979,M.TIN,31)
 for(let a of [x+.066,X-.066])f.box(a,H+.024,-29.159,.153,.049,30.172,0xb58e77,M.METAL,31)
 ventilator(f,l,4.249,6.719,-32.62,1.109,1.648,.652)
 for(let i=0;i<4;i++)f.pole(3.154+i*1.989,-37.452,6.442,.683,.126,metal,M.METAL,.163,8)
 // Clear passage to New Mayfield. Only a thin canopy crosses the gate.
 serviceDoor(yard,l,1.01,.154,1.239,2.286,0x715043)
 conduit(yard,l,3.567,.735,4.371)
 const rear=f.sub(8.721,-44.579,pi)
 rear.box(3.194,1.747,.029,4.488,3.211,.095,0x634539,M.METAL,29)
 rear.front(3.194,1.755,.089,4.255,3.045,0x986a50,M.FLUTED_METAL)
 if(l)for(let u of [1.102,5.286])rear.box(u,1.661,.121,.048,3.062,.088,bronze,M.METAL)
 serviceDoor(f.sub(X,-40.275,-pi/2),l,0,.145,.886,2.117,0x9b6343)
 // Recessed display bay. Brick knee walls turn into the vestibule.
 display(q,l)
 const sides=[[x,1.335],[12.714,X]]
 for(let [a,A]of sides){
  const y=base
  q.box((a+A)/2,(y+.033)/2,-.342,A-a,y-.033,.684,brick,M.BRICK,a===x?5:9)
  q.front((a+A)/2,y-.065,.006,A-a,.132,stucco)
 }
 const opt={head:3.167,sill:.531,frame:bronze,fill:brick,skirt:M.BRICK,transom:0,coating:.279}
 sash(q.sub(0,-.294),l,[1.329,3.747,6.383],opt)
 sash(q.sub(0,-.294),l,[8.362,10.564,12.717],opt)
 for(const a of [6.383,8.362]){
  const side=q.sub(a,-.785,a===6.383?-pi/2:pi/2)
  sash(side,l,[-.483,.483],{...opt,turn:true})
 }
 const door=q.sub(0,-1.29)
 sash(door,l,[6.381,7.376,8.363],{...opt,doors:[0,1],transom:2.453,num:392})
 q.box(7.373,.148,-.743,1.981,.014,1.093,0x817467,M.CONCRETE,17)
 q.box(7.374,.164,-.874,1.611,.014,.573,0x493933,M.FABRIC,31)
 q.box(7.586,3.252,.644,14.325,.187,2.641,stucco,M.STUCCO,61)
 q.box(7.588,3.329,1.969,14.341,.069,.067,0x9b6646,M.METAL,61)
 q.box(7.591,3.192,1.978,14.342,.049,.071,0xc88156,M.METAL,45)
 for(let a of [2.918,7.173,11.362]){
  q.pipe([a,3.363,1.719],[a,3.952,.03],.018,bronze,M.METAL,.019,6)
  if(l){
   q.box(a,3.962,.022,.129,.142,.083,bronze,M.METAL)
   q.pole(a,.648,3.111,.068,.114,0xffdfad,M.GLOW,.113,9)
   q.pipe([a,5.642,.014],[a,5.708,.664],.02,bronze,M.METAL,.023,6)
   q.pipe([a,5.629,.614],[a,5.662,.707],.076,bronze,M.METAL,.064,7)
  }
 }
 blade(q,l,7.053,4.909,.145,6.835,.76,'SUMMIT BICYCLES',0xfaf7f4,'Sans',true,900,0)
}
export const summit=site(59425,draw,(g,q)=>g.poly(ring(q,outline)),stone.grade,bounds(stone.slabs[0].points))
