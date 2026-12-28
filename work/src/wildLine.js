// Wildseed's open kitchen, seen from the arcade side of the marble bar.
// The serving pass screens a lower preparation table. Small equipment,
// tickets and orders occupying the line are a lunch service vignette.
import {M,rng,pi,cos,sin,tint} from './palette.js'
import {dish,panSet,plateStack,oil,spoonPot} from './cookware.js'
import {workHeight,reach} from './cooking.js'
import {openingShift} from './wildTables.js'
import {mixingGlass,swizzle} from './barWork.js'
import {lunchAt} from './wildLunch.js'
import {rocks} from './stemware.js'

const steel=0xbcbcb8,chrome=M.CHROME,metal=M.METAL,iron=0x343436
const white=0xfbf8f0,cream=0xece3ce,clay=M.GLAZE,brass=0xb77e32
const top=1.039
export function mixingStation(f,l){
 const [x,z]=openingShift.find(s=>s[3]===swizzle)
 const {x:d,z:v,y}=mixingGlass,q=f.sub(x,z,pi/2)
 const p=q.sub(d,v,0,y)
 rocks(p,l,.166,.047,.053,0xb86a23)
 if(l===2)for(let j=0;j<18;j++){
  const t=p.sub(0,0,j*pi/9)
  t.pipe([.048,.016,0],[.051,.085,0],.0017,0xd8c885,chrome,.0009,5)
 }
 // Cut peel, three dashes of bitters and a jigger for the next drink.
 p.box(.037,.006,.243,.221,.011,.198,0xbc8245,M.PLANK)
 for(let j=0;j<3;j++){
  const q=p.sub(-.041+.055*j,.219,.539*j,.013)
  for(let i=0;i<6;i++)q.beam([.003*i,.001*i*i,-.031+i*.011],
   [.003*i+.003,.001*(i+1)**2,-.02+i*.011],.0025,.019,0xffab16,clay)
  const b=p.sub(.228,.189+j*.064)
  b.pole(0,0,0,.089,.026,0x6c3d1f,clay,.027,9)
  b.pole(0,0,.089,.026,.027,0x81451d,clay,.011,9)
  b.pole(0,0,.115,.035,.011,brass,metal,.004,7)
  b.pole(0,0,.022,.045,.0276,[white,0xda6d42,0x283c3c][j],M.MATTE,.0276,9,false)
 }
 p.pole(.193,-.036,0,.051,.027,steel,chrome,.014,10)
 p.pole(.193,-.036,.051,.07,.014,steel,chrome,.031,10,false)
 p.pole(.193,-.036,.106,.003,.0315,brass,metal,.0315,10,false)
}

function prep(f,l,r){
 const z=openingShift[2][1]+.345,end=68.757
 const q=f.sub(186.522,(z+end)/2,0,workHeight)
 q.box(0,-.032,0,5.919,.064,end-z,steel,metal)
 q.box(0,-.471,0,5.881,.815,.344,0x525554,metal)
 if(!l)return
 for(const [x,z,act] of openingShift.slice(2)){
  const p=f.sub(x,z,pi/2,workHeight)
  if(act===13){
   dish(p,l,reach,0,.002,.274,steel)
   p.pole(reach,0,.052,.027,.086,0xd7c56c,M.MATTE,.114,18)
   if(l===2)for(let i=0;i<18;i++){
    const u=p.sub(reach,0,r.b(0,6.28),.08)
    u.box(r.b(.032,.101),0,0,.004,.003,.012,0x60802d,M.MATTE)
   }
   oil(p,l,.481,0,-.438,.28,0x77651e)
   oil(p,l,.493,0,-.531,.237,0x354023)
  }else{
   p.box(.523,.018,0,.313,.036,.328,0xc49867,M.PLANK)
   p.ball(.512,.035,0,.144,0xfbe4c0,M.MATTE,.008,.129,17)
   dish(p,l,.543,.407,.001,.211,white)
   p.pole(.543,.407,.057,.011,.086,0xe8dab5,M.MATTE,.084,15)
  }
 }
}

function canopy(q,l){
 // The angled baffle filters catch alternately bright and dark strips of
 // light beneath a steel extractor. Spotlights sit inside the front fold.
 q.box(-.181,2.526,.898,5.939,.529,1.472,0x545858,metal)
 q.box(-.181,2.389,.755,5.982,.084,1.666,0x8d8a82,chrome)
 q.box(-.181,2.318,1.623,6.007,.191,.092,0xa6a397,metal)
 q.box(-.181,2.752,1.982,6.04,.145,.995,0xdcdad4,M.STUCCO)
 q.box(-.181,2.679,2.664,6.817,.261,.891,0xe8e6de,M.STUCCO)
 q.box(-.181,2.588,2.12,6.035,.085,.73,0x5a5654,metal)
 if(!l)return
 q.box(-.181,2.232,1.674,6.008,.017,.011,steel,chrome)
 for(let j=0;j<7;j++){
  const x=-2.698+.842*j
  q.beam([x,1.919,.192],[x,2.34,.648],.064,.832,0x484949,metal)
  if(l===2)for(let i=-8;i<=8;i++){
   const k=x+i*.046
   q.beam([k,1.925,.254],[k,2.338,.711],.043,.023,i%2?0x939392:0x9f9c93,chrome)
   q.beam([k+.007,1.925,.27],[k+.007,2.338,.727],.035,.007,0xdedcd3,metal)
  }
  q.box(x,1.919,.231,.832,.048,.121,steel,metal)
  const t=q.sub(x,1.301)
  t.pole(0,0,2.318,.041,.077,0x383633,metal,.077,10)
  t.pole(0,0,2.314,.006,.052,0xffedcc,M.GLOW,.056,12)
  if(l===2)for(let y of [2.264,2.382])q.disk(x, y,1.671,.006,.006,iron,metal,7)
 }
 for(let x of [-2.15,-.149,1.926]){
  const p=q.sub(x,2.081)
  p.pole(0,0,2.032,.515,.008,iron,metal,.008,7)
  p.pole(0,0,2.047,.074,.044,brass,chrome,.036,10)
  p.pole(0,0,1.932,.117,.143,0x98502f,chrome,.044,17)
  p.pole(0,0,1.929,.009,.138,0xffdf95,M.GLOW,.143,15)
  p.ball(0,1.919,0,.042,0xffe6b6,M.GLOW,.039,.042,9)
 }
}

function range(q,l){
 q.box(0,1.405,-.112,6.438,2.806,.159,0x373532,metal)
 q.box(-.221,.481,.389,5.715,.934,1.007,0x878279,metal)
 q.box(2.863,1.293,1.228,.406,2.591,2.539,0x686963,metal)
 q.box(-.233,1.414,.159,5.714,.977,.059,0x716e6a,metal)
 if(!l)return
 for(let i=0;i<5;i++){
  const x=-2.483+i*1.116
  q.box(x,1.449,.196,1.107,.944,.015,0x6f7474,metal)
  q.box(x,.837,.896,1.1,.181,.026,0x353433,metal)
  if(l===2)for(let h=-2;h<=2;h++){
   q.disk(x+.179*h,.841,.924,.055,.055,0x68635d,metal,10)
   q.disk(x+.179*h,.841,.928,.042,.042,0x352e28,metal,10)
  }
 }
 for(let [j,x]of [-2.569,-1.864,-1.129,-.54].entries()){
  q.box(x,.963,.534,.543,.028,.573,0x282829,metal)
  for(let i=-3;i<=3;i++)q.box(x+.079*i,.991,.534,.017,.032,.556,0x464745,metal)
  panSet(q,l,x,1.007,.548,j===2?.323:.346,j===1?0x373639:steel,[3,2,1,2][j])
 }
 q.pipe([.089,1.838,.329],[2.413,1.838,.329],.014,steel,chrome,.014,9)
 for(let i of [.123,2.372])q.box(i,1.838,.254,.024,.041,.187,steel,metal)
 for(let [i,x]of [.322,.649,1.717,2.113].entries()){
  const c=i%2?0x887a62:0xbdbdbb
  q.pipe([x,1.841,.333],[x,1.51,.371],.016,iron,metal,.028,8)
  q.disk(x,1.473,.402,.154,.154,c,metal,16)
  q.disk(x,1.473,.409,.141,.141,0x323233,metal,16)
  q.disk(x,1.473,.414,.106,.106,0x454544,metal,16)
 }
 spoonPot(q,l,1.098,.949,.51,cream,424)
 for(let [j,x]of [.409,.542,.766,1.572,1.696,1.82].entries())
  oil(q,l,x,.948,j%2?.684:.623,j%3?.289:.225,[0x5a642a,0x983e1c,0x5f491b][j%3])
 q.box(2.328,1.078,.498,.568,.24,.552,steel,metal)
 q.box(2.328,1.074,.781,.49,.173,.024,iron,metal)
 q.box(2.328,1.076,.797,.264,.091,.014,0x5f7878,M.GLAZE)
 for(let j=0;j<2;j++)q.disk(2.117+.408*j,1.079,.797,.029,.029,steel,chrome,10)
}


// The rail, printer and dockets fall below eye level when standing.
// They sit in the gap between the two cooks, clear of their faces.
function checks(q,l,r){
 q.box(0,0,0,1.023,.047,.052,0x575c5d,metal)
 q.box(0,.013,.026,1.031,.033,.011,steel,chrome)
 for(let j=0;j<6;j++){
  const p=q.sub(.112*(j-2.5),.021,r.b(-.082,.082),-.012)
  const n=[4,6,7,3,5,4][j],h=.078+.013*n
  p.box(0,-h/2,0,.086,h,.0024,tint(white,r.b(.905,1.024)),M.MATTE)
  if(l!==2)continue
  p.front(-.01,-.028,.0016,.046,.009,iron)
  for(let i=0;i<n;i++){
   p.front(-.03,-.048-.013*i,.0016,.008,.005,iron)
   p.front(-.003,-.048-.013*i,.0016,r.b(.014,.039),.004,i===3?0xb33b21:0x4c4843)
  }
 }
}
function pass(q,l,r){
 q.box(.016,1.012,2.544,6.216,.054,.844,0xaaa9a2,metal)
 q.box(-.316,1.886,2.588,5.551,.048,.437,steel,metal)
 q.box(-.316,1.855,2.519,5.499,.021,.056,0xffdfae,M.GLOW)
 if(!l)return
 for(let s of [-3.01,-1.334,.307,2.335]){
  q.pole(s,2.643,.983,.989,.017,steel,chrome,.017,8)
  for(let h of [1.039,1.839,1.91])q.pole(s,2.643,h,.025,.031,steel,metal,.031,9)
 }
 checks(q.sub(-.311,2.782,0,1.833),l,r)
 for(let [i,x]of [-2.779,-2.399,-2.024,-.946,-.588,-.211,.694,1.032,1.636,1.99].entries()){
  const n=[4,5,3,7,7,9,4,6,3,5][i]
  plateStack(q,l,x,2.614,1.911,i===9?.227:i%4?.297:.254,i<3?0x878780:white,n)
 }
 spoonPot(q,l,-2.63,top,2.527,0x45423b,70)
 const orders=q.sub(-.322,2.516,0,top)
 if(l===2){
  lunchAt(orders.sub(-.409,0,.393),0)
  lunchAt(orders.sub(.009,-.015,1.528),2)
 }else for(let x of [-.413,.009])dish(orders,l,x,0,0,.262,white)
 const printer=q.sub(1.69,2.533,-.15,top)
 printer.box(0,.082,0,.168,.162,.195,0x302f2c,metal)
 printer.box(0,.167,.026,.098,.014,.026,0x1a1a18,metal)
 printer.beam([0,.171,.021],[0,.248,-.003],.002,.086,white,M.MATTE)
 for(let [i,x]of [.762,.889,1.023,1.336].entries()){
  const p=q.sub(x,2.561+r.b(-.04,.062),0,top)
  p.pole(0,0,.001,.16,.044,[0xb1441b,0xf1c860,0x665b21,cream][i],clay,.045,10)
  p.pole(0,0,.161,.034,.045,white,clay,.026,10)
  p.pole(0,0,.195,.058,.012,white,clay,.002,8)
  p.pole(0,0,.087,.032,.0456,cream,M.MATTE,.046,10,false)
 }
 plateStack(q,l,2.708,2.631,top,.266,cream,4)
}

export function kitchen(f,l){
 const q=f.sub(186.637,66.635),r=rng(301101)
 range(q,l)
 canopy(q,l)
 prep(f,l,r)
 pass(q,l,r)
}
