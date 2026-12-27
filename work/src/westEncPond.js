import {Frame} from './mesh.js'
import {M,pi,cos,sin,ceil,tint,rng} from './palette.js'
import {silver,iron} from './millwork.js'
import {bush,pots,tuft,gardenTree} from './garden.js'
import {visit,trace} from './westEncPlan.js'
import {white,ivory,basalt,bronzeS,ironSeat} from './westEncRooms.js'
import {smallTree} from './understory.js'
import {lounger} from './westEncHotelGardens.js'
import {parasol} from './laneTerraces.js'

// Water garden between the Stanford and Palo Alto buildings. The breaks
// in the shore are the two bridge crossings in the guest diagram.
const bank=0x6b5742,gravel=0x938372,poolBlue=0x70b4c3
const slate=0x59605a,darkOak=0x78503b,redwood=0x8e5e46,terrace=.192
const bridgeA=[13.821,-12.464,-.7025,11.133]
const bridgeB=[13.148,-29.258,0,10.064]
const bridges=[bridgeA,bridgeB]
const drawA=(x,z)=>{let [a,,b]=new Frame(null,...bridgeA.slice(0,3)).p(x,0,z);return [a,b]}
const gardenLobes=[
 [...drawA(-3.587,1.001),12.147,-6.316,12.544,-2.86,11.566,.147,
  9.881,1.401,8.798,3.892,9.471,5.408,11.646,6.314,15.881,7.366,
  19.065,6.896,20.333,5.895,20.048,4.892,21.312,3.419,23.065,3.763,
  23.705,1.324,22.741,-2.447,23.586,-5.172,22.782,-6.528,20.041,-6.643,
  18.235,-7.582,18.117,-10.742,...drawA(3.597,1.001)],
 [...drawA(3.489,-1.002),18.109,-18.414,17.446,-20.204,17.693,-23.488,
  16.49,-26.108,16.653,-28.303,10.21,-28.303,10.556,-26.095,
  11.747,-24.531,12.31,-22.711,11.842,-20.138,10.513,-20.472,
  10.141,-18.674,10.818,-16.884,10.206,-14.192,...drawA(-3.305,-1.002)],
 [16.533,-30.224,16.627,-33.821,15.065,-35.079,13.27,-34.621,
  11.834,-34.665,11.438,-35.627,8.408,-36.237,6.07,-35.661,4.134,-33.727,
  4.168,-31.672,6.478,-30.832,8.461,-31.638,10.695,-30.222]
]
const stands=[
 [8.257,9.318,7.91,3.721,0x537039],[10.979,10.592,4.857,2.651,0x94a13f],
 [18.349,9.024,6.13,3.165,0x497042],[17.887,3.438,3.844,1.584,0xc96a2a],
 [21.976,-9.474,8.58,3.274,0x496236],[22.102,-3.115,5.767,2.142,0x697c3a],
 [12.573,-7.433,4.775,2.211,0xb74d2f],[18.355,-20.562,6.021,2.61,0xd17729],
 [12.597,-22.037,4.875,2.687,0x4d6739],[7.895,-30.71,7.23,3.028,0xa84c26],
 [4.968,-35.327,8.801,3.263,0x527344],[16.715,-34.443,5.283,2.388,0x687d46],
 [20.594,-31.425,5.531,2.027,0x5b7136],[4.345,-34.724,4.518,1.943,0xc97227],
 [15.983,22.661,5.687,2.381,0x5b713a],[15.721,34.661,5.866,2.317,0xc06b2f],
 [13.921,44.231,5.147,2.17,0xb45031],[14.364,53.712,6.361,2.883,0x6e8639]
]
function gardenPlants(f,l){
 for(let [x,z,h,r,c]of stands){
  let k=347+x*199-z
  if(f.b.growth)smallTree(f,x,z,h,r,c,k,0,false)
  else gardenTree(f,x,z,h,r,c,k,l)
 }
}
const pool=[3.191,20.452,3.191,30.239,.515,30.239,.515,36.234,12.053,36.234,12.053,20.452]
const chairsP=[
 [1.879,38.601,pi,0x9a6b4c],[3.492,38.601,pi,0x966041],
 [13.967,22.478,pi*.5,0x9d6b47],[13.971,24.215,pi*.5,0x9d6b47],[13.97,25.944,pi*.5,0xad7751],
 [13.967,27.623,pi*.5,0x966649],[13.968,29.393,pi*.5,0x996241],[13.974,31.091,pi*.5,0xe1d7c8],[13.97,32.81,pi*.5,0xe8e0d1],[13.962,34.42,pi*.5,0xe8e0d1],
 [6.032,18.616,0,0xe6ddcd],[7.337,18.615,0,0xe6ddcd],[8.808,18.621,0,0xe6ddcd],[10.099,18.623,0,0xe6ddcd]
]
const tablesP=[
 [.126,24.447,.092,22,28],[.416,27.813,-.238,25],
 [-1.74,38.894,.226,0,27],[5.795,38.88,.163,21,33],[10.418,38.944,-.14,29,30],
 [6.521,40.959,.131,24],[10.453,41.047,.224,0,32]
]
const fireLounge=[[-.928,31.682,-pi*.5,27],[-.939,33.509,-pi*.5,23],[-3.041,31.712,pi*.5,0],[-3.039,33.479,pi*.5,29]]
const flag=[[-1.754,19.464],[-3.119,23.756],[11.129,37.342],[2.879,40.781],[13.978,49.677]]
const spectators=[[8.627,12.283,-.338,29],[7.522,-.473,-.709,30],[11.22,-10.148,-.933,28],[17.567,-29.248,-2.918,22],[2.303,26.783,1.163,27],[-2.602,22.082,-.189,32],[11.873,39.686,-2.344,34],[4.936,37.149,.088,21],[15.302,39.96,-1.849,22],[-5.717,55.489,.981,23]]
function poly(f,a){
 let p=[]
 for(let i=0;i<a.length;i+=2){let [x,,z]=f.p(a[i],0,a[i+1]);p.push(x,z)}
 return p
}
function eachChair(f,run){
 for(let [x,z,a,k,j]of tablesP){
  let q=f.sub(x,z,a,terrace)
  run(q.sub(-.664,0,-pi*.5),k)
  run(q.sub(.664,0,pi*.5),j)
 }
}
export function poolGuests(f,dine,stand){
 eachChair(f,(q,k)=>{if(k)dine(q,k)})
 for(let [x,z,a,k]of fireLounge)if(k)dine(f.sub(x,z,a,terrace),k)
 for(let [x,z,a,k]of spectators)stand(f.sub(x,z,a),k)
}
export function poolFoot(g,f){
 for(let a of gardenLobes)g.poly(poly(f,a),.111)
 for(let [x,z,a,w]of bridges)for(let t of [-1,1])g.rect(f.sub(x,z,a),0,t*.969,w,.081)
 for(let [x,z]of stands)g.post(f,x,z,.307)
 g.poly(poly(f,pool),.126)
 g.rect(f,2.965,29.937,.817,1.334)
 g.rect(f,9.705,36.451,1.116,.396)
 g.rect(f,-1.978,32.593,.954,2.502)
 eachChair(f,q=>g.rect(q,0,0,.571,.603))
 for(let [x,z]of tablesP)g.post(f,x,z,.447)
 for(let [x,z,a]of fireLounge)g.rect(f.sub(x,z,a),0,0,.748,.791)
 for(let [x,z,a]of chairsP)g.rect(f.sub(x,z,a),0,-.094,.79,1.853)
 for(let [x,z]of flag)g.post(f,x,z,.373)
}
function span(f,x,z,a,w,l){
 let q=f.sub(x,z,a)
 // The deck is almost level, supported on two dark timber stringers.
 q.box(0,.211,0,w+.084,.031,1.997,redwood,M.PLANK)
 for(let s of [-1,1]){
  q.box(0,.19,s*.91,w+.173,.177,.177,darkOak,M.PLANK)
  q.box(0,.345,s*.965,w+.128,.131,.122,0x694132,M.PLANK)
  for(let j=0;j<=5;j++){
   q.box(w*(j/5-.5),.247,s*.971,.117,.429,.115,darkOak,M.PLANK)
   if(l)q.box(w*(j/5-.5),.453,s*.971,.14,.041,.142,0x916440,M.PLANK)
  }
 }
 if(l)for(let j=0;j<ceil(w/.243);j++){
  let x=w*((j+.5)/ceil(w/.243)-.5)
  q.box(x,.235,0,w/ceil(w/.243)-.012,.027,1.82,tint(0xa47354,1+.077*sin(j*37)),M.PLANK)
  if(l>1&&j%2===1)for(let s of [-1,1])q.box(x,.249,s*.798,.022,.008,.022,0x4c3930,M.METAL)
 }
}
function jet(p,l,height){
 let n=l>1?16:l?9:3,R=rng(539823+height)
 p.pole(0,0,.172,.291,.114,basalt,M.METAL,.052)
 p.pole(0,0,.461,height*.417,.046,0xa9bbbd,M.GLASS,.061)
 p.pole(0,0,height*.417+.446,height*.512,.061,0xc3cfc9,M.GLASS,.108)
 for(let j=0;j<n;j++){
  let a=2.4*j,q=p.sub(0,0,a),h=height*R.b(.763,1.097),w=R.b(.224,.924)
  q.beam([0,.447,0],[w*.077,h*.793,0],.028,.036,0xaeccce,M.GLASS)
  q.beam([w*.077,h*.793,0],[w*.211,h,.007],.02,.023,0xb6ced0,M.GLASS)
  if(l)for(let i=0;i<14;i++){
   let t=R(),y=.216+(h-.212)*(1-t*t),x=w*(.228+t*.783),u=R.b(-.091,.091)
   q.beam([x,y,u],[x+.007,y-R.b(.018,.075),u+.011],.018,R.b(.01,.022),i%4===0?0xf1e9e0:0xb8c5c4,M.GLASS)
  }
  q.ball(w,.227,0,.184,0xb1bdba,M.GLASS,.015,.084,6)
 }
}
function koi(q,l,c){
 // Amber backs break the reflections at the shallow margin.
 let p=q.sub(0,0,0,.209)
 p.ball(0,0,0,.153,c,M.MATTE,.012,.052,6)
 p.ball(.063,.007,.006,.078,0xcdb47d,M.MATTE,.008,.041,6)
 p.b.tri(p.p(-.095,.005,.006),p.p(-.231,.007,-.067),p.p(-.209,.007,.058),0xae5f27,M.MATTE)
 if(l>1){
  p.ball(.105,.013,-.014,.013,iron,M.MATTE,.005,.008,5)
  p.ball(-.061,.011,-.009,.038,0x4f4c39,M.MATTE,.006,.031,6)
 }
}
function waterGarden(f,l){
 let R=rng(514750)
 for(let [j,loop]of gardenLobes.entries()){
  let p=poly(f,loop)
  f.b.poly([p],.205,j===0?0x64776c:j===1?0x606d67:0x7a7563,M.GLASS)
  visit(f,loop,(q,w,i)=>{
   if((j===0&&i===loop.length/2-1)||(j===1&&(i===5||i===loop.length/2-1))||(j===2&&i===loop.length/2-1))return
   let n=ceil(w/(l>.5?.468:.879))
   for(let k=0;k<n;k++){
    let x=(k+.5)*w/n-w*.5,r=R.b(.173,.323),h=R.b(.115,.277)
    q.sub(x,R.b(-.059,.037),R.b(-.28,.28)).ball(0,.228,0,r,R.pick([0xb09e87,0x948775,0xc4b5a4,0x827565]),M.STONE,h,r*.734,l>1?7:5)
    if(l&&k%2===0){
     tuft(q,x,.229,.101,r*1.77,R.b(.277,.682),R.pick([0x62853d,0x879840,0x9ba450]),R)
     if(l>1)for(let b=0;b<2;b++)q.ball(x+R.b(-.216,.218),.207,R.b(-.28,.29),.089,gravel,M.STONE,.064,.077,5)
    }
   }
  })
 }
 for(let args of bridges)span(f,...args,l)
 for(let [x,z,h]of [[13.829,4.987,2.387],[14.731,5.122,3.774],[15.694,4.894,2.59],[14.043,-20.945,1.135]])jet(f.sub(x,z),l,h)
 if(l)for(let [x,z,a,c]of [[11.848,3.273,-.543,0xb6752e],[10.725,4.128,.236,0xb44516],[14.128,-4.512,2.249,0xdc5729],[18.364,3.944,-2.357,0xca8d47],[18.575,3.71,-2.187,0xe1c594],[11.829,-14.662,.319,0xba5120],[12.373,-15.144,.767,0xe2a047],[8.078,-33.749,1.992,0xe6691a]])koi(f.sub(x,z,a),l,c)
 // Mulched islands at the two entrances to the pond walk.
 let islands=[[10.352,9.341,1.84],[19.193,9.779,1.354],[18.613,5.584,1.318],[20.883,-11.124,1.291],[11.783,-5.522,.684],[21.967,-23.685,1.012],[4.167,-33.946,.971],[13.718,-35.259,.799],[15.88,54.067,.937],[15.724,48.481,.769]]
 for(let [x,z,r]of islands){
  let p=f.sub(x,z)
  p.pole(0,0,.172,.023,r,bank,M.SOIL,r,11)
  for(let j=0;j<5;j++)bush(p,r*.643*cos(j*1.26),.192,r*.591*sin(j*1.26),.572,R.b(.371,.868),R.pick([0x67883c,0x5c743d,0x7e8e45]),R,l,j%4===0?0xc6937f:0)
 }
}
function vessel(f,l){
 f.b.poly([poly(f,pool)],.219,poolBlue,M.GLASS)
 visit(f,pool,(q,w)=>{
  q.box(0,.212,.019,w+.198,.132,.316,0xe7d6b7,M.TRAVERTINE)
  q.box(0,.227,-.163,w+.066,.049,.077,0xaabcb7,M.TILE)
  if(l>1)for(let i=1;i<w/.488;i++)q.box(i*.488-w*.5,.277,.021,.013,.007,.285,0x998f7c,M.METAL)
 })
 for(let s of [-1,1]){
  let q=f.sub(3.078,29.597,0)
  trace(q,[[s*.407,.173,.763],[s*.407,.689,.754],[s*.407,.99,.573],[s*.407,1.029,.339],[s*.407,.981,.162],[s*.407,.359,-.391],[s*.407,.195,-.74]],.034,silver,M.CHROME)
  let a=f.sub(9.704,36.122)
  trace(a,[[s*.352,.135,.413],[s*.352,.802,.408],[s*.352,.891,.277],[s*.352,.893,-.067],[s*.352,.764,-.215],[s*.352,.155,-.211]],.031,silver,M.CHROME)
 }
 if(l)for(let i=0;i<5;i++)f.box(3.474,.214,29.619-i*.229,.727,.021,.193,0x9cbbbc,M.TILE)
}
function poolFurniture(f,l){
 for(let [x,z,a,c]of chairsP){
  let q=f.sub(x,z,a,terrace)
  lounger(q,l,c)
  if(l&&c!==0xe6ddcd)for(let i=0;i<7;i++)q.box(0,.413,.747-i*.177,.723,.019,.086,tint(c,.864),M.PLANK)
 }
 for(let [x,z]of tablesP){
  let q=f.sub(x,z,0,terrace)
  q.pole(0,0,.034,.719,.074,basalt,M.METAL)
  q.pole(0,0,.714,.063,.454,0x9c7452,M.PLANK,.46,14)
  if(z<40)parasol(q,l,1.445,2.697,0xe8daca)
  if(l){
   for(let t of [-1,1]){
    q.pole(t*.241,.043,.775,.022,.113,white,M.MATTE,.119)
    q.pole(t*.218,.232,.778,.115,.04,ivory,M.MATTE,.039)
   }
  }
 }
 eachChair(f,p=>ironSeat(p,l,0xcab69b))
 let p=f.sub(-1.986,32.596)
 p.box(0,.462,0,.952,.55,2.542,0x796354,M.SPLITFACE)
 p.box(0,.76,0,.996,.105,2.561,0xd8ccbc,M.TRAVERTINE)
 p.box(0,.823,0,.578,.041,2.128,basalt,M.STONE)
 if(l)for(let j=0;j<17;j++)p.ball(sin(j*1.441)*.169,.859,(j-8)*.119,.074,j%2?basalt:slate,M.STONE,.05,.089,5)
 for(let [x,z,a]of fireLounge){
  let q=f.sub(x,z,a,terrace)
  q.box(0,.358,0,.637,.124,.711,0xaa7151,M.PLANK)
  for(let j of [-1,1]){
   q.box(.311*j,.321,-.337,.05,.677,.053,bronzeS,M.PLANK)
   q.box(.311*j,.287,.293,.05,.561,.054,bronzeS,M.PLANK)
  }
  if(l)for(let i=0;i<5;i++){
   q.box(0,.433+i*.079,-.314,.667,.036,.042,redwood,M.PLANK)
   if(i<3)for(let s of [-1,1])q.box(s*.327,.426+i*.081,0,.031,.047,.672,redwood,M.PLANK)
  }
  q.box(0,.443,.034,.602,.097,.641,ivory,M.FABRIC)
 }
 for(let [x,z]of flag)pots(f,x,z,rng(x+z),l,1.015,0xe1b78c,terrace)
}
export function poolGardens(f,l){
 vessel(f,l);gardenPlants(f,l);poolFurniture(f,l);waterGarden(f,l)
}
