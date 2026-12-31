// Small public fittings belong to their nearest frontage. In particular,
// keep a real aisle between the two banks of racks and the window seats.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {roadBike,gravel,classic,cityBike} from './roadbike.js'
import {seatRow} from './benches.js'
import {parasol} from './laneTerraces.js'
import {cal,walk} from './calBirchPlan.js'
import {ink,dark,paper,metal} from './calBirchJoinery.js'
import {gardens} from './calBirchGardens.js'
import {passages} from './calBirchPassages.js'
import {heater} from './calBirchPergola.js'

const steel=0xbab7ae,slate=0x494946,bronze=0x645749
const seats={
 59421:[[20.257,-10.953,.081],[24.463,-11.033,-.096],[27.733,-10.947,.018]],
 59420:[[37.986,-10.882,.097],[41.598,-10.896,-.022],[43.961,-10.981,.105]]
}
function blocks(id,f,l,g){
 for(let [x,z,a]of seats[id]||[]){
  const q=f.sub(x,z,a,walk),c=0xb49580
  if(g){
   g.rect(q,0,0,.548,.511,.026)
   seatRow(g,q,'California Avenue',1)
   continue
  }
  q.box(0,.258,0,.552,.391,.521,c,M.AGGREGATE,15)
  q.box(0,.052,0,.516,.122,.487,0x746355,M.AGGREGATE,15)
  q.box(0,.458,0,.551,.016,.519,0xbba28c,M.AGGREGATE,31)
  if(!l)continue
  for(let s of [-1,1]){
   q.box(0,.263,s*.267,.471,.319,.015,0xa88c76,M.AGGREGATE,3)
   q.box(s*.279,.259,0,.012,.29,.431,tint(c,1.079),M.AGGREGATE,12)
  }
 }
}
const hoops={
 59420:[[32.031,-11.194,.038],[34.833,-11.157,-.041]],
 59423:[[66.261,-7.482,pi/2],[67.793,-7.497,pi/2],[69.439,-7.518,pi/2],
  [70.973,-7.541,pi/2],[72.652,-7.684,pi/2],[73.936,-7.819,pi/2]],
 59732:[[67.629,8.647,-pi/2],[68.703,8.612,-pi/2],[69.791,8.554,-pi/2],[70.836,8.548,-pi/2],[72.439,8.934,-pi/2]]
}
const bikes={
 59420:[[32.119,-10.878,-.114,classic,0xcb9149],[34.938,-10.821,pi-.044,cityBike,0x4f8383]],
 59423:[[66.611,-7.49,pi/2-.135,gravel,0xac6945],[69.137,-7.591,-pi/2-.119,classic,0x843848],
 [71.336,-7.469,pi/2+.119,cityBike,0x526477]],
 59732:[[72.194,8.967,-pi/2-.06,gravel,0x3c4036]]
}
function racks(id,f,l,g){
 for(let [x,z,a]of hoops[id]||[]){
  const q=f.sub(x,z,a,walk)
  if(g){g.rect(q,0,0,.732,.072,.038);continue}
  for(let side of [-1,1]){
   const t=.344*side
   q.box(t,.402,0,.064,.815,.067,steel,M.METAL,15)
   q.beam([t,.785,0],[side*.285,.86,0],.062,.061,steel,M.METAL)
   if(l){
    q.box(t,.017,0,.103,.039,.156,0x827e73,M.METAL,31)
    q.front(t,.639,.036,.048,.177,0x425144,M.METAL)
   }
  }
  q.box(0,.855,0,.581,.064,.064,steel,M.METAL,51)
 }
 for(let [i,[x,z,a,model,c]]of (bikes[id]||[]).entries()){
  const q=f.sub(x,z,a,walk)
  if(g){g.rect(q,0,0,1.768,.291,.027);continue}
  roadBike(q,l?1:0,model,i,c)
  if(l){
   const b=q.sub(0,0,.944)
   b.pipe([-.222,.63,0],[-.113,.794,-.084],.017,dark,M.MATTE,.017,5,false)
   b.pipe([-.223,.635,0],[-.213,.451,.161],.017,dark,M.MATTE,.017,5,false)
  }
 }
}
function bin(g,q,l,recycle=false){
 if(g){g.post(q,0,0,.334);return}
 const s=recycle?0x26658a:0x777669
 q.pole(0,0,-.008,.899,.279,s,M.METAL,.336,12)
 q.pole(0,0,.853,.14,.348,tint(s,.827),M.METAL,.346,12)
 q.pole(0,0,.976,.109,.352,s,M.METAL,.268,12)
 for(let i of [-1,1]){
  const p=q.sub(0,0,i<0?pi:0)
  p.front(0,.913,.352,.289,.136,ink,M.METAL)
  if(!l)continue
  p.front(0,.659,.361,.261,.118,paper)
  sign(p,0,.659,.366,.223,.052,recycle?'RECYCLE':'TRASH',dark,'Sans',720,1)
 }
 if(l)for(let k=0;k<14;k++){
  const p=q.sub(0,0,pi*k/7)
  p.beam([0,.024,.279],[0,.823,.334],.022,.033,tint(s,.766),M.METAL)
 }
}
function utilities(g,q,l,w,h,blue=false){
 if(g){g.rect(q,0,0,w,.528,.041);return}
 const c=blue?0x637275:0x949182
 q.box(0,.065,0,w+.113,.145,.646,0x888279,M.CONCRETE,31)
 q.box(0,h*.5+.076,0,w,h-.096,.502,c,M.METAL,31)
 q.box(0,h+.043,0,w+.067,.051,.554,tint(c,.902),M.METAL,31)
 if(l)for(let side of [-1,1]){
  const x=w*.247*side
  q.front(x,h*.494+.066,.258,w*.472,h*.821,tint(c,.806),M.METAL)
  q.box(x,h*.481+.087,.251,w*.45,h*.797,.041,c,M.METAL,61)
  q.box(.081*side,h*.474,.304,.028,.131,.056,dark,M.METAL,29)
  for(let j=0;j<5;j++)q.front(x,.241+j*.039,.277,w*.333,.014,tint(c,.583),M.METAL)
  q.front(x,h-.157,.284,.098,.081,side<0?paper:0xe5bc54,M.MATTE)
 }
}
function adverts(g,q,l,text,c){
 if(g){g.rect(q,0,0,.563,.458,.032);return}
 for(let a of [-1,1]){
  const p=q.sub(0,0,a<0?pi:0)
  for(let s of [-1,1])p.beam([s*.252,0,.253],[s*.252,1.01,.012],.037,.034,bronze,M.METAL)
  p.beam([0,.209,.199],[0,.982,.026],.044,.481,c,M.PLANK)
  sign(p,0,.771,.114,.377,.121,text,paper,'Serif',720,1)
  if(l){
   p.front(0,.674,.144,.401,.017,paper)
   for(let j=0;j<4;j++)p.front(0,.591-.066*j,.156+.016*j,.242+(j%2)*.091,.014,paper)
  }
 }
}
// The glass flame tube has a square tapered wire guard. It stands beside
// two folded umbrellas in front of Anatolian Kitchen, off the crosswalk.
function pyramid(q,l,g){
 if(g){g.rect(q,0,0,.472,.488,.051);return}
 const h=.853
 for(let i=0;i<4;i++){
  const p=q.sub(0,0,pi*i/2)
  p.b.quad(p.p(-.233,.031,.233),p.p(.233,.031,.233),p.p(.174,h,.174),p.p(-.174,h,.174),slate,M.METAL)
  p.beam([-.229,.014,.229],[-.077,2.026,.077],.02,.02,metal,M.METAL)
  if(l){
   for(let j=1;j<6;j++){
    const a=j/6-.5
    p.pipe([a*.337,h,.167],[a*.159,2.05,.08],.006,steel,M.METAL,.007,4,false)
   }
   p.disk(0,.507,.211,.051,.051,ink,M.METAL,8)
  }
 }
 q.box(0,.036,0,.471,.083,.468,dark,M.METAL,15)
 q.box(0,h-.041,0,.361,.083,.364,dark,M.METAL,31)
 q.pole(0,0,h-.01,1.172,.062,0xb39b76,M.GLASS,.063,7)
 q.box(0,2.082,0,.212,.146,.21,ink,M.METAL)
 q.box(0,2.169,0,.431,.049,.437,slate,M.METAL)
}
function fixtures(id,f,l,g){
 blocks(id,f,l,g)
 racks(id,f,l,g)
 switch(id){
  case 59420:
   adverts(g,f.sub(33.357,-11.541,.331,walk),l,'Nails',0x87594f)
   break
  case 59423:
   pyramid(f.sub(56.492,-4.141,-.123),l,g)
   for(let [u,v]of [[57.341,-4.317],[57.877,-4.355]]){
    if(g)g.post(f,u,v,.216)
    else parasol(f.sub(u,v,0,-.002),l,.721,2.415,0xfffaf1,false,true)
   }
   bin(g,f.sub(75.267,-7.744,.183,walk),l)
   bin(g,f.sub(75.971,-7.769,.011,walk),l,true)
   break
  case 59422:
   utilities(g,f.sub(78.362,-9.783,.08,walk),l,1.334,1.148)
   adverts(g,f.sub(88.263,-7.776,-.319,walk),l,'CAFE',0x823931)
   bin(g,f.sub(97.825,-9.342,.053,walk),l)
   break
  case 59732:
   utilities(g,f.sub(74.567,9.386,pi+.012,walk),l,2.081,1.221,true)
   for(let [u,v]of [[75.808,7.381],[76.651,7.298],[77.492,7.49]])heater(f,l,g,u,v,0)
   break
  case 59733:
   bin(g,f.sub(96.466,11.334,-pi-.381,walk),l)
 }
}
function furnish(id,f,l,g){
 if(!g)passages(id,f,l)
 gardens(id,f,l,g)
 fixtures(id,f,l,g)
}
export function withPromenade(site){
 const {id}=site
 if(id===59731)return site
 return {
  ...site,
  draw(b,r,l){
   site.draw(b,r,l)
   furnish(id,cal(b),l)
  },
  walls(g){
   site.walls(g)
   furnish(id,cal(null),0,g)
  }
 }
}
