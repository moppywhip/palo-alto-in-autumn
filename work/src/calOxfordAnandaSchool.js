// Living Wisdom School, the College gate and the temple courtyard.
// The public path joins the temple lot behind the sanctuary. Branches
// lead to the teaching centre, the bench and the yoga hall door.
import {M,pi,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {site,solids,ash,wall,bollard,apron} from './calAshPlan.js'
import {span,square} from './willowApproachCraft.js'
import {limestone,white} from './calOxfordAnandaBells.js'
import {floweringTree} from './calOxfordAnandaGarden.js'
import {classes,classrooms} from './calOxfordAnandaClasses.js'
import {benchPaving,courtyardSeat} from './calOxfordAnandaCedar.js'
import {onCollege,street} from './calOxfordAnandaCollege.js'

const f=ash(null),q=classrooms(f),p=apron()
const straw=0xcdbca0,earth=0x735239
const wood=0x75573c,iron=0x5b5347
function path(x,z,X,Z,width,y=.157,c=straw,m=M.AGGREGATE){
 const a=span(f,x,z,X,Z)
 p.put(a,square(0,0,a.len,width),y,c,m)
}
// Native turf continues from the street right up to the paths.
p.put(f,[-130.837,-202.823,-129.922,-207.436,-127.928,-210.521,-121.975,-208.18,
 -121.004,-204.922,-121.456,-202.406],.173,earth,M.SOIL)
p.put(f,[-141.834,-206.503,-138.633,-209.937,-130.039,-207.335,-130.777,-202.934,
 -139.738,-203.293,-141.803,-203.899],.17,earth,M.SOIL)
p.put(f,[-143.841,-202.937,-139.262,-201.325,-135.437,-201.327,-135.459,-203.503,-140.186,-203.72],
 .178,0x8c714a,M.SOIL)
p.put(f,[-133.573,-201.416,-132.341,-202.726,-121.113,-202.676,-121.014,-201.462],
 .181,earth,M.SOIL)
p.put(f,[-118.68,-202.746,-115.257,-208.461,-111.247,-207.008,-107.663,-205.694,
 -107.743,-201.508,-118.699,-201.534],.179,earth,M.SOIL)
p.put(f,[-105.431,-201.54,-105.377,-204.035,-102.842,-205.692,-102.406,-204.319,
 -84.29,-204.284,-84.314,-201.325],.182,earth,M.SOIL)
p.put(f,[-81.596,-201.346,-81.584,-204.285,-78.181,-204.542,-78.287,-201.42],.171,earth,M.SOIL)
for(let [x,z]of [[-132.453,-199.676],[-116.498,-199.891],[-108.136,-199.818],
 [-98.893,-199.577],[-91.182,-199.691],[-83.892,-199.497]]){
 p.put(f,square(x,z,.867,.771),.145,earth,M.SOIL)
}
// The shallow risers carry through to the rebated doorframe.
function steps(a){
 for(let i=0;i<3;i++){
  const d=.697+.367*i
  p.put(a,square(0,(d-.09)/2,2.113+.079*i,d+.09),.597-.145*i,0xc5b699,M.CONCRETE)
 }
}
steps(q.sub(19.751,.017))
steps(q.sub(0,-5.778,pi/2))
steps(q.sub(10.354,-22.69,pi/2))
path(-83.029,-204.419,-82.889,-200.665,2.339,.16)
path(-106.626,-200.72,-106.126,-207.529,1.775,.161)
path(-119.799,-200.617,-119.792,-206.735,1.987,.162)
path(-120.511,-206.229,-116.643,-214.239,1.562,.16)
path(-118.571,-206.799,-105.611,-207.587,1.527,.163)
path(-105.821,-207.196,-105.908,-211.818,1.624,.151)
path(-109.401,-210.105,-102.443,-209.992,1.996,.153)
path(-108.168,-207.068,-108.222,-218.141,1.582,.166)
path(-117.106,-213.351,-115.072,-219.499,1.479,.167)
path(-119.047,-209.821,-126.431,-209.975,1.509,.154)
path(-115.715,-218.851,-101.484,-217.263,1.798,.156)
path(-101.058,-219.118,-101.812,-216.148,1.866,.168)
path(-101.961,-217.192,-94.456,-222.378,1.753,.169)
path(-95.352,-222.302,-92.013,-227.278,1.73,.17)
path(-95.618,-227.123,-92.243,-226.981,1.88,.178)
benchPaving(p,f)
const gardenWalls=[
 [-130.331,-207.121,-130.827,-202.58,1.77],[-130.827,-202.58,-120.735,-202.59,1.76],
 [-118.867,-202.577,-107.411,-202.54,1.633],[-105.817,-202.526,-84.28,-202.378,1.421],
 [-81.723,-202.373,-78.835,-202.368,1.406],[-78.835,-202.368,-78.87,-205.172,1.391]
]
function gateway(f,l,g){
 for(let [x,z,X,Z,h]of gardenWalls){
  if(g){wall(g,f,x,z,X,Z,.17);continue}
  const q=span(f,x,z,X,Z)
  q.box(0,h/2+.03,0,q.len,h-.017,.232,limestone,M.STUCCO,31)
  q.box(0,h+.025,0,q.len+.019,.113,.296,white,M.STUCCO,61)
  for(let s of [-1,1])q.box(s*(q.len/2-.122),h*.5+.085,0,.363,h+.064,.327,limestone,M.STUCCO,31)
 }
 for(let [x,z]of [[-119.789,-202.576],[-106.626,-202.538]]){
  const q=f.sub(x,z),d=x<-111?.861:.727
  for(let s of [-1,1]){
   const side=q.sub(d*s,0,-pi/2)
   if(g){g.rect(side,.789,0,1.537,.094,.021);continue}
   side.box(.76,1.026,0,1.401,1.596,.072,wood,M.VERTICAL_SIDING,63)
   for(let h of [.41,1.531,1.741])side.box(.769,h,.054,1.451,.102,.066,iron,M.METAL)
   if(l){
    side.beam([.069,.586,.061],[1.458,1.456,.061],.097,.058,iron,M.PLANK)
    side.box(1.442,1.143,.068,.141,.091,.081,0xb19063,M.METAL)
   }
  }
 }
 if(g)return
 const q=f.sub(-118.103,-202.575)
 q.box(0,1.271,.164,1.114,.58,.081,wood,M.PLANK)
 if(l){
  q.front(0,1.271,.211,1.021,.511,0xf2deb4,M.MATTE)
  sign(q,0,1.384,.218,.911,.142,'ANANDA',0x663d30,'Serif',683)
  sign(q,0,1.161,.218,.943,.091,'TEACHING CENTER',0x663d30,'Serif',659)
 }
}
// The cedar, flowering plums, low drought beds and little gates
// divide the courtyard into an open lawn and the shaded path to parking.
function grounds(f,l,g){
 const r=rng(817231)
 const maples=[[-126.557,-203.507,0xaa5961,1.693],[-117.561,-204.843,0x8b5142,1.187],
  [-110.829,-203.256,0x788a47,1.432],[-104.148,-202.843,0xa25258,1.119],
  [-96.736,-202.037,0xae5e76,1.561],[-89.742,-202.644,0x586938,1.227],
  [-102.847,-202.117,0x9f5961,1.28],[-111.923,-202.061,0x768548,1.142],[-136.282,-205.799,0x925051,1.701],
  [-113.495,-215.624,0x798044,1.316],[-98.287,-232.139,0x998343,1.303]]
 for(let [x,z,c,k]of maples){
  if(g)bollard(g,f,x,z,k*.15)
  else floweringTree(f.sub(x,z),l,r,c,k)
 }
 const stands=[[-111.711,-220.091,-115.754,-220.934,1.131,.461],
   [-97.631,-218.461,-94.583,-218.913,1.37,.595],
   [-104.123,-215.444,-105.812,-215.894,1.031,.352],
   [-128.37,-204.719,-123.047,-204.654,.931,.414],
   [-133.077,-206.525,-140.131,-207.936,1.198,.547],
   [-142.163,-204.214,-137.469,-202.898,.846,.391],
   [-116.823,-201.847,-110.463,-201.845,.737,.356],
   [-104.164,-201.862,-99.632,-201.904,1.231,.432],
   [-98.378,-201.968,-94.658,-202.021,.873,.399],
   [-89.852,-202.017,-86.337,-201.903,1.089,.399],
   [-81.056,-201.968,-78.719,-201.921,1.238,.487]]
 for(let [x,z,X,Z,h,w]of stands){
  if(g){wall(g,f,x,z,X,Z,w*.813);continue}
  const q=span(f,x,z,X,Z),n=Math.ceil(q.len/(w*1.63))
  for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*q.len
   bush(q,x,.135,r.b(-.156,.118),w*r.b(1.12,1.55),h*r.b(.77,1.167),r.pick([0x768342,0x5a6b32,0x6b7b32,0x989638]),r,1,i%4?0:0xd09262)
   if(l===2&&r()>.413)tuft(q,x+r.b(-.18,.286),.156,w*.942,w*r.b(.427,.873),h*r.b(.365,.574),0x788643,r)
  }
 }
 if(g)return
 for(let [x,z,h]of [[-102.149,-203.396,3.042],[-100.699,-203.43,2.648],
  [-89.574,-203.268,3.37],[-87.728,-203.426,2.758],[-114.592,-203.418,2.324]]){
  bush(f,x,.164,z,.923,h,0x536937,r,l,0xc17698)
  if(l)bush(f,x-.117,.183,z+.504,.639,h*.417,0x607837,r,l)
 }
 for(let [x,z]of [[-105.513,-202.768],[-112.574,-202.672],[-134.466,-203.99],
    [-123.967,-205.127],[-123.885,-212.848],[-115.158,-207.958],[-104.117,-213.684]]){
  bush(f,x,.154,z,.767,1.067,0x708236,r,l,0xc39950)
 }
}
export const school={...site(44621,(f,l)=>{
 classes(classrooms(f),l)
 gateway(f,l)
 grounds(f,l)
 courtyardSeat(f,l)
 street(f,l)
},(f,g)=>{
 solids(g,classrooms(f),[[0,23.762,-11.556,0],[16.023,20.276,-15.083,-11.551],
  [10.354,22.584,-30.703,-15.077]])
 gateway(f,0,g)
 grounds(f,0,g)
 courtyardSeat(f,0,g)
 street(f,0,g)
},p),extra:onCollege}
