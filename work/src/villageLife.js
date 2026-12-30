// Street-side furniture and foot traffic beneath the galleries.
// All placement is in gallery coordinates (distance along, distance out).
import {M,pi,TAU,cos,sin,rng,round,min,max,abs,tint,hypot} from './palette.js'
import {Frame} from './mesh.js'
import {village,arcadeGrade} from './villagePlan.js'
import {units} from './villageDirectory.js'
import {suiteByName} from './villageSuitePlan.js'
import {runs} from './villageRoofs.js'
import {sign,pic,textFit} from './atlas.js'
import {pots,tuft,greens} from './garden.js'
import {chair} from './props.js'
import {pastryWalk,pastryGuests} from './bakeryStreet.js'
import {bookCart} from './villageBooks.js'
import {patio75,patio77} from './villageCoastalWalk.js'
import {tables49} from './villageValleyWalk.js'

const iron=0x302d27,wheat=0xe1bd75,linen=0xf5edd9,wood=0x955834,teal=0x22483a
const tables=[],things=[],lookers=[]
const at=(n,u,v,a=0)=>{
 const [x,z,theta]=runs[n]
 return village(null,arcadeGrade).sub(x,z,theta).sub(u,v,a)
}
function chairAt(q,j,i){
 let k=j%2?-1:1
 return q.sub(k*(.532+.022*cos(i+j)),sin(i*5+j)*.043,k*pi/2+sin(2*i+j)*.152)
}
const cafes=[
 // House number, window side, post side. Leave room in front of doors.
 ['douce',9,[68.92,71.13,75.14],[67.84,70.91,74.28]],
 ['poke',0,[36.974],[36.623]],
 ['cookie',0,[],[72.636]],
 ['penny',13,[2.73,4.84],[2.109,6.179]],
 ['boba',13,[],[10.536,14.841]],
 ['tapas',14,[37.873,40.118,49.27,51.54,53.58],[38.291,42.337,46.363,50.472,54.111]],
 ['horse',16,[3.62,7.611,11.608,14.91,19.454,24.163],[2.255,6.833,11.371,15.921,20.481,25.035]],
 ['roast',17,[],[2.046,6.315,10.63,14.807]],
 ['oren',18,[],[2.338,7.149]]
]
// Avoid the second set of doors too, even if the map arrives at the first.
const entries=units.filter(v=>v.entry!==null).flatMap(v=>[
 [v.run,v.at+v.entry*v.w,v.w>6.82||v.scene==='boba'?.95:.55],
 ...(suiteByName.get(v.text)?.extraDoors||[]).map(d=>[v.run,v.at+d.offset,d.opening/2])
])
const occupiedAt=(k,t,d,pad=.66)=>d<1.13&&entries.some(([run,x,r])=>k===run&&abs(x-t)<pad+r)
// Retain the original 53.9 random sequence for each terrace and arcade.
// Their starting positions are independent so changing one shop leaves
// the seating, plants and characters on the other streets alone.
const terraces={douce:[0,0],poke:[109,26],cookie:[118,28],
 penny:[126,30],boba:[143,34],tapas:[150,36],horse:[194,46],roast:[245,58],oren:[259,62]}
const arcadeStarts={0:267,3:342,4:382,5:391,6:408,8:447,9:456,12:513,13:537,14:555,15:567,16:567,17:575,18:575}
function sequence(start){
 const r=rng(124011)
 for(let j=0;j<start;j++)r()
 return r
}
const diners=[20,22,23,24,25,26,27,28,29,31,32,33,35]
function available(q,pad){
 return !tables.some(t=>hypot(q.x-t.q.x,q.z-t.q.z)<pad+.877)&&!things.some(t=>hypot(q.x-t.q.x,q.z-t.q.z)<pad+t.r)
}
for(let [style,k,A,B] of cafes){
 let [start,index]=terraces[style],guest=sequence(start)
 let [,,,L,d,,,,,N]=runs[k]
 for(let [j,row] of [A,B].entries())for(let u of row){
  const z=j===0?.563:d-(k===18?.291:.598)
  if(occupiedAt(k,u,z,.867)||u<.961||u>L-.981)continue
  // Keep clear of the downpipes at the edge of the walk.
  let q=at(k,u,z,guest.b(-.063,.063))
  if(!available(q,.887))continue
  let i=index++,seats=[]
  for(let a of [0,1]){
   let seat=chairAt(q,a,i),person=guest()<(style==='douce'?.765:.492)
   seats.push({seat,model:person?guest.pick(diners):0})
  }
  tables.push({q,style,i,seats,k})
 }
}
function accessory(k,u,z,kind,a=0,r=.329){
 let q=at(k,u,z,a)
 if(available(q,r)&&!occupiedAt(k,u,z,r))things.push({q,k,kind,r,u})
}
const bookCarts=[37.951,40.002,42.031,46.69,48.347]
for(let u of bookCarts)accessory(6,u,.28,'books',0,.716)
for(let [k,u,label,a] of [
 [9,67.426,'Pâtisserie',.579],
 [13,12.174,'Boba',.812],[6,36.412,'Books',-.393],
 [0,13.929,'Barber',.497],[0,38.336,'Poké',.634],
 [14,43.357,'Tapas',.848],[17,12.623,'Sushi',-.736]
])accessory(k,u,.529,'menu:'+label,a,.392)
const arcadeGuests=new Map()
for(let v of units){
 if(!v.text||v.d<2.94||['gotts','wild','bagel','bread','huhu','peet','eyes','howie','cake','taco'].includes(v.scene))continue
 if(!arcadeGuests.has(v.run))arcadeGuests.set(v.run,sequence(arcadeStarts[v.run]??v.run))
 const guest=arcadeGuests.get(v.run)
 for(let j of [-1,1]){
  let t=v.at+j*(v.w/2-guest.b(.387,.824))
  if(t<.57||t>runs[v.run][3]-.55)continue
  if(guest()<.56)accessory(v.run,t,.483,'pot',0,.383)
  else if(!occupiedAt(v.run,t,.776,.417)){
   let q=at(v.run,t,.676,-pi+guest.b(-.476,.476))
   if(available(q,.491))lookers.push({q,k:guest.pick([21,22,23,26,29,31,34])})
  }
 }
}
for(let j of [0,3,5,6,7,8,9,12,13,14,17]){
 let [,,,L,d,,,,,N]=runs[j]
 for(let i=2;i<N;i+=6){
  const t=L*i/N+.794
  if(j===6&&t<27.25||j===13&&t>47.11||j===14&&t<18.44)continue
  accessory(j,t,d-.409,'bin',0,.361)
 }
}
function medallion(q,l){
 // Rattan café chairs, splayed front legs and curved back with woven inset.
 const cane=0xae6233
 q.pole(0,0,.418,.043,.219,cane,M.PLANK,.221,12)
 q.pole(0,0,.461,.018,.206,teal,M.FABRIC,.208,12)
 if(l<2){
  q.disk(0,.763,-.19,.21,.199,teal,M.FABRIC,10)
  q.pole(0,0,0,.426,.038,cane,M.PLANK)
  return
 }
 for(let s of [-1,1]){
  q.pipe([s*.175,.014,.173],[s*.129,.422,.135],.023,cane,M.PLANK,.019,6)
  q.pipe([s*.185,.01,-.173],[s*.138,.422,-.114],.021,cane,M.PLANK,.019,6)
  q.pipe([s*.138,.422,-.114],[s*.209,.736,-.191],.019,cane,M.PLANK,.019,6)
  q.pipe([s*.16,.19,.153],[s*.158,.193,-.139],.014,cane,M.PLANK,.015,5)
 }
 let p=null
 for(let i=0;i<=13;i++){
  let a=pi*i/13,t=[.209*cos(a),.736+.218*sin(a),-.191]
  if(p)q.pipe(p,t,.019,cane,M.PLANK,.019,5)
  p=t
 }
 q.disk(0,.724,-.19,.197,.211,cane,M.PLANK,15)
 for(let s of [-1,1]){
  let p=q.sub(0,-.191,s<0?pi:0)
  p.disk(0,.724,.004,.183,.192,teal,M.FABRIC,15)
  for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
   if((i+j)&1||i*i+j*j>40)continue
   p.front(i*.027,.724+j*.0285,.006,.026,.026,wheat,M.FABRIC)
  }
 }
}
function cup(q,x,z,c,l){
 q.pole(x,z,.769,.018,.086,linen,M.STONE,.092,10)
 q.pole(x,z,.784,.091,.039,c,M.STONE,.058,10)
 q.pole(x,z,.875,.003,.049,0x6e3922,M.MATTE,.048,9)
 if(l===2){
  q.ring(x+.054,.832,z,.026,.022,.007,c,M.STONE,10,-pi*.5,pi*.5)
  q.pole(x,z,.878,.001,.037,0xbe834e,M.MATTE,.037,9)
 }
}
function terrace(b,t,l){
 const {q,style,i,seats}=t,f=new Frame(b,q.x,q.z,q.a,q.y)
 const french=style==='douce'
 const c=french?linen:style==='wild'?0xaf915e:0x8d7b6c
 f.pole(0,0,.006,.046,.285,iron,M.METAL,.18,9)
 f.pole(0,0,.052,.657,.041,iron,M.METAL,.044,8)
 if(french){
  f.pole(0,0,.709,.046,.366,c,M.STONE,.366,16)
  f.pole(0,0,.755,.014,.36,c,M.TRAVERTINE,.36,16)
 }else{
  f.box(0,.727,0,.711,.051,.707,iron,M.METAL)
  for(let j=-3;j<=3;j++)f.box(0,.759,.099*j,.707,.022,.09,tint(c,1+.027*j),M.PLANK)
 }
 for(let [j,{seat,model}]of seats.entries()){
  let point=new Frame(b,seat.x,seat.z,seat.a,seat.y)
  if(french)medallion(point,l)
  else chair(point,l,0xa1794d,iron)
  if(!model||!l)continue
  let x=j?-.219:.219
  if(french)cup(f,x,.018,paperColor,l)
  else{
   f.pole(x,.014,.769,.016,.114,linen,M.STONE,.131,11)
   f.ball(x,.801,.013,.089,i%3?0xb7822a:0x76823d,M.MATTE,.036,.091,7)
   f.pole(x*.466,-.207,.769,.162,.045,linen,M.MATTE,.057,8)
  }
 }
 if(l===2&&french){
  f.pole(0,-.187,.77,.019,.099,paperColor,M.STONE,.112,9)
  for(let j of [-1,0,1])f.ball(j*.056,.811+.011*(j===0),-.187+.018*(j===0),.046,0xd49848,M.PLANK,.036,.064,7)
 }
}
const paperColor=0xf2ebd6


function detail(b,{q,kind,u},l){
 const f=new Frame(b,q.x,q.z,q.a,q.y)
 if(kind==='pot'){
  let r=rng(f.z)
  pots(f,0,0,r,l,r.b(.797,1.097),r.pick([0xd2502d,0xcca358,0xdcc5b1,0,0]),0)
  if(l===2)for(let j=0;j<8;j++)tuft(f,.164*cos(j),.533,.164*sin(j),r.b(.11,.22),r.b(.19,.527),r.pick(greens),r)
 }else if(kind==='books'){
  bookCart(f,bookCarts.indexOf(u),l)
 }else if(kind==='bin'){
  f.pole(0,0,0,.774,.236,iron,M.METAL,.247,10)
  f.pole(0,0,.775,.069,.269,0x564b37,M.METAL,.251,12)
  f.pole(0,0,.844,.018,.17,0x231e19,M.MATTE,.171,12)
  if(l===2)for(let j=0;j<19;j++)f.sub(0,0,j*TAU/19).box(0,.397,.245,.058,.696,.041,tint(wood,1+j%4*.038),M.PLANK,31)
 }else if(kind.startsWith('menu:')){
  let name=kind.slice(5)
  for(let s of [-1,1]){
   let m=f.sub(0,0,s<0?pi:0)
   for(let side of [-.244,.244])m.beam([side,.01,.297],[side,.997,.02],.049,.038,0xab7f51,M.PLANK)
   m.b.quad(m.p(-.239,.202,.24),m.p(.239,.202,.24),m.p(.239,.959,.04),m.p(-.239,.959,.04),0x373934,M.PLANK)
   m.b.quad(m.p(-.222,.214,.246),m.p(.222,.214,.246),m.p(.222,.95,.049),m.p(-.222,.95,.049),linen,M.SIGN,null,
    pic('tcmenu'+name,108,154,(g,w,h)=>{
     textFit(g,name,54,32,102,38,'Script',400,'#f6f1e4')
     g.fillStyle='#d6905f';g.fillRect(10,54,88,2)
     for(let i=0;i<6;i++){
      g.fillStyle=i===4?'#f6c38a':'#fff8e0'
      g.fillRect(14,68+12*i,42+14*sin(i),1.5)
      g.fillRect(85,68+12*i,9,2)
     }
    }))
  }
 }
}
const front49=at(4,units.find(v=>v.scene==='taco').at,0)
// The flower beds and café tables span two shopfronts. Give them
// their own sight radius between the palms, out on the paving.
const terrace49=at(4,10.579,2.577)
function taqueriaTerrace(b,q,l){
 tables49(new Frame(b,q.x,q.z,q.a,q.y),l)
}
const front75=at(6,units.find(v=>v.scene==='huhu').at,0)
const front77=at(7,units.find(v=>v.scene==='peet'&&v.run===7).at,0)
export function marketLife(world,insert){
 const g=world.nav
 insert(terrace49.x,terrace49.z,taqueriaTerrace,front49,6.096)
 tables49(front49,0,g)
 patio75(front75,0,g)
 patio77(front77,0,g)
 pastryWalk(g,insert)
 for(let t of tables){
  let q=t.q
  insert(q.x,q.z,terrace,t,1.24)
  g.rect(q,0,0,1.416,.638,.061)
 }
 for(let t of things){
  let q=t.q
  insert(q.x,q.z,detail,t,1.7)
  if(t.kind==='books')g.rect(q,0,.159,.936,.436,.051)
  else g.disc(q.x,q.z,t.r-.046)
 }
}
export function marketPatrons(dine,visit){
 tables49(front49,0,null,dine)
 patio75(front75,0,null,dine)
 patio77(front77,0,null,dine)
 pastryGuests(dine)
 for(let t of tables)for(let {seat,model} of t.seats)if(model)dine(seat,model)
 for(let {q,k}of lookers)visit(q,k)
}
export function marketStrolls(add){
 for(let k of [0,3,4,5,6,7,8,9,12,13,14,16,17,18]){
  const [,,,w,d]=runs[k],z=d*.5-.064
  let a=at(k,.739,z),b=at(k,w-.712,z)
  add(a.x,a.z,b.x,b.z,.53,k===6||k===9?9.217:13.481,'gallery',arcadeGrade)
 }
}
