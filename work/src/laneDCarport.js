// The 1085 Emerson outbuilding is still visible in two county orthos
// underneath the oak. A single garage and a roofed but unwalled bay
// share the hip. See references/laneDWest.md for the inferred divisions.
import {M,pi,rng,tint} from './palette.js'
import {gable} from './house.js'
import {sash} from './carpentry.js'
import {sconce,downspout,course} from './woodwork.js'
import {laneDoor} from './laneDGarages.js'
import {pots} from './garden.js'

const ochre=0x936543,navy=0x555f61,mist=0x9da49a,smoke=0x585349,cream=0xe6ddc8
const bronze=0x4a4239,zinc=0x8f8c79,lattice=0x76523c
function supports(q,l){
 for(const z of [-.117,-3.133,-6.173]){
  const f=q.sub(3.976,z)
  f.box(0,.277,0,.285,.318,.288,0x908577,M.CONCRETE)
  f.box(0,1.442,0,.186,2.11,.196,cream,M.PLANK)
  f.box(0,.454,0,.219,.105,.213,bronze,M.METAL)
  f.box(0,2.346,0,.232,.163,.257,mist,M.PLANK)
  f.beam([-.014,1.902,0],[-.593,2.493,0],.129,.146,cream,M.PLANK)
  if(z!==-6.173)f.beam([0,1.96,0],[0,2.482,-.573],.132,.146,cream,M.PLANK)
  if(z!==-.117)f.beam([0,1.96,0],[0,2.482,.573],.132,.146,cream,M.PLANK)
  if(l!==2)continue
  for(let y of [.461,2.035,2.267])
   f.pipe([0,y,.092],[0,y,.126],.023,zinc,M.METAL,.022,6)
 }
 q.box(3.975,2.534,-3.16,.195,.249,6.521,mist,M.PLANK)
 for(let z of [-.107,-3.133,-6.163])q.box(2.395,2.559,z,3.278,.19,.161,mist,M.PLANK)
 if(!l)return
 for(let j=0;j<11;j++)q.box(2.418,2.657,-.259-j*.584,3.307,.092,.089,tint(cream,.841),M.PLANK)
 // A wood screen at the back of the bay leaves a view into the garden.
 for(let i=0;i<19;i++){
  const x=1.012+i*.154
  q.box(x,1.173,-6.174,.132,2.087,.058,tint(lattice,.901+.034*(i%5)),M.PLANK)
 }
 for(let y of [.36,1.92,2.244])q.box(2.412,y,-6.127,3.137,.087,.075,lattice,M.PLANK)
 q.box(2.439,2.532,-1.436,1.173,.065,.221,bronze,M.METAL)
 q.box(2.439,2.484,-1.436,1.077,.044,.194,0xede5cc,M.MATTE)
}
function sideEntry(f,l){
 f.box(0,1.175,.041,1.044,2.092,.09,cream,M.PLANK)
 f.box(0,1.181,.099,.91,2.023,.056,0x7f5a42,M.PLANK)
 f.box(0,.213,.141,.915,.087,.025,bronze,M.METAL)
 if(!l)return
 for(let i=0;i<4;i++){
  const x=(i%2-.5)*.378,y=.461+.366*(i>>1)
  f.front(x,y,.129,.324,.298,0x4b3328,M.PLANK)
  f.box(x,y,.143,.275,.253,.019,ochre,M.PLANK)
 }
 sash(f,0,1.563,.129,.689,.774,1,ochre,l,3,0x5b6d6a,false)
 f.pipe([-.382,1.022,.125],[-.382,1.022,.179],.045,bronze,M.METAL,.053,9)
 f.box(-.339,1.022,.178,.128,.028,.029,bronze,M.METAL)
 f.box(0,2.257,.107,1.227,.074,.206,cream,M.PLANK)
 f.box(0,.15,.363,1.155,.064,.697,0xafa08b,M.STONE)
 f.flat(0,.186,.433,.713,.447,0x5b4739,M.FABRIC)
}
function tools(q,l){
 // Shelf, watering can, stacked clay pots and coiled garden hose.
 const f=q.sub(.914,-4.944,-pi*.5)
 for(const y of [.256,.916])f.box(0,y,.227,1.576,.047,.459,lattice,M.PLANK)
 for(let x of [-.725,.725])for(let z of [.046,.414])f.box(x,.521,z,.063,.802,.072,smoke,M.PLANK)
 f.pole(-.384,.237,.942,.223,.129,0x50615b,M.METAL,.117,10)
 f.pipe([-.295,.972,.242],[-.076,1.214,.243],.038,0x76827a,M.METAL,.021,8)
 f.ring(-.392,1.177,.237,.117,.097,.014,0x62716b,M.METAL,10,0,pi)
 for(let [x,z,y,n]of [[.285,.226,.94,3],[.579,.268,.94,1],[-.371,.252,.285,2]]){
  for(let j=0;j<n;j++){
   f.pole(x,z,y+j*.052,.151,.092,0x9d5535,M.STONE,.123,12)
   f.pole(x,z,y+.132+j*.052,.044,.132,0xae6340,M.STONE,.135,12)
  }
  f.pole(x,z,y+.126+n*.052,.005,.111,0x482c22,M.SOIL,.109,12)
 }
 const r=q.sub(.919,-2.174,-pi/2)
 r.box(0,1.347,.144,.172,.09,.263,0x75644d,M.PLANK)
 for(let j=0;j<(l===2?5:2);j++)
  r.ring(.016*(j%2),1.047,.101+j*.036,.289+j*.007,.309,.019,0x344f42,M.MATTE,20,0,pi*2)
 r.pipe([.29,1.038,.138],[.354,.359,.232],.019,0x294936,M.MATTE,.019,7)
 r.pipe([.354,.359,.232],[.341,.293,.283],.024,0xb3a46a,M.METAL,.021,7)
}
export function emersonCarport(f,l,nav){
 const q=f.sub(39.982,809.171,-pi*.5),roof=q.sub(0,-3.17,pi*.5)
 // Leave the lane side and the garden side of the carport open. The
 // interior of the enclosed bay and the screen are solid at every LOD.
 if(nav){
  nav.rect(q,-1.6,-3.17,4.975,6.34,.106)
  nav.rect(q,2.412,-6.171,3.137,.136,.063)
  nav.rect(q,1.122,-4.944,.489,1.576,.032)
  for(let z of [-.117,-3.133,-6.173])nav.rect(q,3.976,z,.232,.255,.063)
  return
 }
 // Nearly square charcoal hip, with the short ridge parallel to the lane.
 gable(roof,6.343,8.184,2.854,1.085,0x54504d,navy,cream,l,M.ROOF,3.237,M.SHAKE,.239)
 q.box(-1.6,1.494,-3.17,4.975,2.684,6.34,navy,M.SHAKE,15)
 q.box(-1.6,.206,-3.17,5.003,.146,6.354,0x9f927d,M.CONCRETE)
 for(let x of [-4.027,.833])for(let z of [-.055,-6.275])q.box(x,1.463,z,.187,2.594,.176,cream,M.PLANK)
 laneDoor(q,l,cream,-.973,2.879,2.176,0xc6c7bb,'square')
 sideEntry(q.sub(-3.234,.005),l)
 supports(q,l)
 q.box(0,2.714,.246,8.804,.114,.15,0x9b9788,M.METAL)
 q.box(0,2.714,-6.585,8.804,.114,.15,0x9b9788,M.METAL)
 // The slab meets the rubber sweep. A separate apron continues outside.
 q.flat(2.409,.144,-3.157,3.229,6.348,0xb3a793,M.CONCRETE)
 if(!l)return
 for(let z of [-2.094,-4.16])q.flat(2.403,.148,z,3.182,.018,0x746c5b,M.CONCRETE)
 course(q.sub(.889,-3.212,-pi*.5),0,.002,6.125,.292,2.535,navy,l,.212,.01)
 sconce(q,-2.572,1.979,.036,l)
 sconce(q,.646,1.831,.032,l)
 downspout(q,-3.941,.049,2.695,cream,l,.183)
 downspout(q,3.966,.046,2.694,mist,l,.192)
 const r=q.sub(-4.09,-3.171,pi/2)
 for(let x of [-1.732,.18])sash(r,x,1.671,.007,1.154,.702,2,cream,l,2)
 sash(q.sub(-1.554,-6.349,pi),0,1.729,.012,2.036,.819,3,cream,l,2)
 for(let j=0;j<5;j++)q.box(-.972,2.529-j*.023,.019,.703-j*.071,.017,.041,mist,M.PLANK)
 tools(q,l)
 pots(q,-3.984,.317,rng(1085),l,.677,0x844e30,.147)
}
