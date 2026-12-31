// The entrance opens straight onto a short counter. The staff aisle
// stays clear behind the POS terminals. The second lane behind it
// holds the cabinets and hot line visible through the pass.
import {pi,M} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {jackFloor,pendants} from './calOxfordJackPlan.js'
import {offer} from './calOxfordJackPrint.js'

const iron=0x37353a,red=0xae302f,al=0xb5b4ad,paper=0xf4f0de
const maple=0xd3ac7f,walnut=0x68422d,cream=0xd9c5ac
const menu=[
 ['BURGERS','Jumbo Jack','Sourdough Jack','Double Jack','Ultimate Cheeseburger','Bacon Ultimate'],
 ['CHICKEN','Crispy chicken','Chicken fajita pita','Chicken nuggets','Chicken strips','Spicy chicken'],
 ['SIDES','Curly fries','Onion rings','Tiny tacos','Egg rolls','Two tacos'],
 ['DRINKS','Iced coffee','Soft drinks','Boba tea','Chocolate shake','Vanilla shake']
]
function list(k){
 return pic('2280 service board '+k,210,214,(g,w,h)=>{
  g.fillStyle='#28272d'
  g.fillRect(0,0,w,h)
  g.fillStyle='#ad2b32'
  g.fillRect(0,0,w,52)
  for(let [i,s]of menu[k].entries()){
   const y=i?46+i*29:27
   textFit(g,s,w/2,y,187,i?15:23,'Narrow',i?630:850,i===1?'#ffd068':'#fff6ec',1)
   if(i&&i<5){
    g.fillStyle='#595652';g.fillRect(11,y+14,w-22,1)
   }
  }
 })
}
function register(q,l){
 q.box(0,.033,0,.239,.059,.181,iron,M.METAL)
 q.box(0,.133,0,.064,.2,.068,iron,M.METAL)
 q.box(0,.263,-.093,.393,.238,.071,iron,M.MATTE)
 q.box(0,.194,.078,.243,.137,.055,0x4d4d4a,M.MATTE)
 q.front(0,.193,.11,.211,.114,0xc2d8ce,M.MATTE)
 if(l!==2)return
 q.box(.232,.061,.067,.143,.039,.187,iron,M.MATTE)
 q.flat(.232,.082,.034,.116,.099,0x86b1b7,M.MATTE)
 for(let y=0;y<3;y++)for(let x=-1;x<=1;x++)
  q.flat(.232+x*.024,.082,.125+y*.012,.017,.009,paper,M.MATTE)
 sign(q,0,.194,.114,.172,.062,'Welcome',0x265056,'Sans',615)
}
function pointOfSale(q,l){
 const v=q.sub(-1.32,-2.927)
 v.box(0,.475,0,3.718,.932,.738,walnut,M.PLANK)
 v.box(0,.962,0,3.798,.089,.807,0xd8ccbb,M.TERRAZZO)
 v.box(0,.216,.361,3.744,.152,.064,iron,M.METAL,51)
 v.box(0,.67,.374,3.708,.372,.036,red,M.MATTE,51)
 if(!l)return
 for(let x of [-1.119,.927])register(v.sub(x,.054,0,1.011),l)
 for(let i=0;i<4;i++){
  v.box(-.411,.993+i*.029,-.021,.598,.028,.338,red,M.MATTE)
 }
 v.box(.356,1.198,.072,.251,.402,.032,paper,M.MATTE)
 v.front(.356,1.2,.097,.227,.294,0xffffff,M.SIGN,offer(2))
 sign(v,-1.084,.66,.398,.935,.146,'ORDER',paper,'Narrow',787,3)
 sign(v,.933,.661,.399,.948,.146,'PICK UP',paper,'Narrow',787,3)
 const a=v.sub(-.893,-.617)
 a.box(0,2.344,0,4.677,.818,.16,iron,M.METAL)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.767
  a.front(x,2.344,.096,.734,.746,0xfff7e1,M.LIT,i===1?offer(0):i===4?offer(3):list(i===0?0:i===5?3:i-1))
 }
}
function soda(q,l){
 const a=q.sub(-4.704,-1.648,-pi/2)
 a.box(0,.429,0,2.056,.843,.978,walnut,M.PLANK,31)
 a.box(0,.859,0,2.102,.079,1.024,0xc2b7a2,M.TERRAZZO)
 a.box(0,1.416,-.176,1.551,1.134,.541,iron,M.METAL)
 a.box(0,1.774,.211,1.601,.446,.468,red,M.METAL)
 a.box(0,.949,.167,1.518,.089,.546,al,M.METAL)
 if(!l)return
 sign(a,0,1.841,.453,1.072,.199,'FOUNTAIN',paper,'Narrow',732,6)
 for(let i=0;i<8;i++){
  const x=(i-3.5)*.177
  const c=[red,0xd68128,0x395f90,0x72716c,0x749332,0x20949b,0x9d3d2b,0x3a485e][i]
  a.box(x,1.578,.288,.151,.168,.332,iron,M.MATTE)
  a.front(x,1.583,.458,.131,.142,c,M.MATTE)
  a.disk(x,1.584,.464,.031,.034,paper,M.MATTE,9)
  a.pole(x,.316,1.413,.132,.031,al,M.CHROME,.051,8)
  a.box(x,1.282,.189,.076,.356,.041,al,M.METAL)
 }
 for(let s of [-1,1])for(let j=0;j<2;j++){
  const x=(.883+.132*j)*s
  for(let i=0;i<4;i++)a.pole(x,.293,.901+i*.044,.153,.037,paper,M.MATTE,.053,8,'end')
 }
}
function lamps(q,l){
 // Square lay-in acoustic panels read as a single surface outside.
 q.box(-.009,2.829,-3.072,10.92,.105,6.177,0xe6e0cf,M.MATTE,32)
 if(!l)return
 if(l===2){
  for(let i=-8;i<=8;i++)q.box(.61*i,2.771,-3.011,.012,.014,6.142,0xc3b9a8,M.METAL,44)
  for(let i=1;i<=10;i++)q.box(0,2.765,-.61*i,10.796,.012,.013,0xc8c1b2,M.METAL,35)
 }
 for(let [x,z]of pendants){
  q.box(x,2.731,-z,.648,.084,.613,al,M.METAL,47)
  q.box(x,2.699,-z,.563,.042,.524,0xffefd5,M.GLOW,47)
 }
}
function ready(p,l){
 p.box(0,.137,0,.198,.274,.151,0xd5b68a,M.MATTE)
 p.box(0,.271,.011,.199,.049,.117,0xe0c393,M.MATTE)
 p.box(0,.305,.024,.202,.028,.083,0xcda87f,M.MATTE)
 p.box(.046,.287,.069,.058,.087,.021,paper,M.MATTE)
 p.box(-.019,.133,.077,.122,.094,.009,red,M.MATTE,29)
 sign(p,-.021,.138,.085,.109,.054,'Jack',paper,'Serif',625)
 if(l===2)for(let i=0;i<3;i++)p.front(.046,.289+i*.009,.082,.039,.004,iron,M.MATTE)
}
function kitchen(q,l){
 q.box(-2.363,1.414,-6.063,5.865,2.827,.241,cream,M.CHECKS,1)
 q.box(.424,1.426,-4.576,.238,2.837,4.072,cream,M.STUCCO,15)
 q.box(2.891,1.411,-4.986,5.116,2.866,.133,cream,M.STUCCO,1)
 q.box(1.677,1.039,-4.873,.956,2.071,.112,walnut,M.PLANK,31)
 q.box(1.651,1.041,-4.816,.812,1.983,.046,0x845a43,M.MAPLE,15)
 q.box(1.915,1.007,-4.714,.14,.05,.128,al,M.CHROME)
 q.box(-2.311,.439,-5.469,5.986,.866,.86,al,M.METAL,31)
 q.box(-2.314,1.982,-5.484,5.931,.586,.833,0x858688,M.METAL,47)
 q.box(1.012,.531,-.4,1.391,1.046,.581,walnut,M.PLANK,31)
 q.box(1.013,1.076,-.409,1.442,.084,.641,al,M.METAL)
 q.box(1.118,1.28,-.259,.803,.364,.327,walnut,M.PLANK)
 q.box(.554,.699,-.711,.338,.238,.058,iron,M.MATTE,47)
 if(!l)return
 const head=1.146
 for(let i=0;i<4;i++){
  let x=.804+.187*i
  q.box(x,head,-.407,.132,.297,.121,iron,M.METAL)
  q.box(x,head,-.456,.095,.239,.086,paper,M.MATTE)
 }
 for(let x of [-4.605,-3.455,-2.294,-1.102,.064]){
  q.box(x,.876,-5.378,1.128,.193,.741,0x7e7471,M.METAL,31)
  q.box(x,1.064,-5.612,.294,.173,.361,iron,M.METAL)
  q.box(x,1.01,-5.215,.697,.087,.316,x< -2?iron:al,M.METAL)
  q.box(x,1.691,-5.141,.844,.057,.113,0xffd087,M.GLOW,47)
 }
 for(let i=0;i<4;i++)ready(q.sub(-4.207+.251*i,-5.246,.037*i,1.068),l)
 for(let i=0;i<3;i++)for(let j=0;j<=i;j++){
  let d=q.sub(-2.844+.228*i,-5.182,-.027*i,1.067+.078*j)
  d.box(0,.031,0,.193,.061,.181,i===1?paper:red,M.MATTE)
  d.box(0,.059,-.002,.212,.025,.194,paper,M.MATTE)
 }
 for(let i=0;i<13;i++)
  q.box(-5.051+i*.453,1.972,-5.061,.37,.377,.037,0x78777a,M.METAL)
 q.box(1.645,1.622,-4.764,.347,.158,.031,iron,M.MATTE)
 sign(q,1.645,1.627,-4.741,.293,.067,'RESTROOM',paper,'Narrow',621,4)
 for(let i=0;i<2;i++){
  const v=q.sub(3.253+i*1.23,-4.862)
  v.box(0,1.739,0,.874,1.1,.079,walnut,M.PLANK)
  v.front(0,1.739,.047,.803,.997,0xffffff,M.SIGN,offer(i+1))
 }
}
export function service(r,l,g){
 const q=r.sub(0,0,0,jackFloor)
 if(g){
  g.rect(q,-1.322,-8.02,3.808,10.961,.033)
  g.rect(q,-4.313,-7.928,2.361,11.426,.028)
  g.rect(q,3.007,-9.253,4.948,8.838,.021)
  g.rect(q,-4.713,-1.63,1.036,2.072,.032)
  g.rect(q,1.014,-.431,1.419,.681,.024)
  return
 }
 pointOfSale(q,l)
 soda(q,l)
 kitchen(q,l)
 lamps(q,l)
}
