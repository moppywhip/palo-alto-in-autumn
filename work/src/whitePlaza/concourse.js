// Wall displays and low casework flanking the entry aisles. All items
// facing the arcade have backs as well as fronts.
import {pi,M} from '../palette.js'
import {sign} from '../atlas.js'
import {book,place,solid} from './bookPlan.js'
import {home,ivory,cardinal,cap,sweater,foldedKit} from './kit.js'
import {display,stackOf} from './jackets.js'
import {stock} from './firstFloor.js'

const brass=0xb49560,ash=0xb97d49,base=0x6e3e27,ink=0x28262b,steel=0x9c968e
function cases(q,k,l){
 const books=k>2
 q.box(0,.067,0,3.779,.139,.577,base,M.MAPLE)
 q.box(0,.511,0,3.682,.834,.137,base,M.MAPLE)
 for(let s of [-1,1]){
  const p=q.sub(0,0,s<0?pi:0)
  for(let i=0;i<3;i++){
   const h=.154+.397*i
   p.box(0,h,.221,3.739,.034,.393,ash,M.MAPLE)
   if(i===2)continue
   for(let j=0;j<9;j++){
    const f=p.sub((j-4)*.399,.252,0,h+.018)
    if(books){
     for(let t of [-1,1])display(f.sub(t*.095,0),k+2*j+7*i+(t<0?1:0),l)
    }else if(i)foldedKit(f,home[(j+k)%7],j+k,l,4)
    else cap(f,home[(j+k+1)%7],l)
   }
  }
 }
 for(let i of [-1,0,1])q.box(i*1.858,.529,0,.048,.849,.843,ash,M.MAPLE)
 q.box(0,.967,0,3.823,.039,.859,0xc7935d,M.MAPLE)
 if(books)for(let i=-6;i<=6;i++){
  const f=q.sub(.268*i,.068,0,.988)
  display(f,k+i+6,l)
  stackOf(f.sub(0,.174),k+i+6,l,2)
 }else for(let i=-2;i<=2;i++){
  const f=q.sub(.721*i,0,0,.987)
  f.box(0,.622,-.028,.013,.863,.018,brass,M.METAL)
  for(let s of [-1,1])f.beam([0,1.019,-.025],[s*.213,.849,-.036],.026,.028,brass,M.METAL)
  sweater(f.sub(0,0,0,.353),home[(k+i+2)%7],k+i+6,l)
  cap(f.sub(0,.267),i%2?ivory:cardinal,l)
 }
}
function apparel(q,k,l){
 const w=3.014
 q.box(0,.099,0,w,.164,.642,base,M.MAPLE)
 for(let s of [-1,1]){
  q.box(s*1.452,.822,0,.039,1.466,.042,ink,M.METAL)
  q.box(s*1.452,1.56,0,.068,.061,.08,brass,M.METAL)
 }
 q.box(0,1.529,0,w,.049,.057,ink,M.METAL)
 q.box(0,.26,0,w+.069,.048,.839,ash,M.MAPLE)
 for(let i=0;i<4;i++){
  const g=q.sub((i-1.5)*.701,0)
  g.box(0,1.419,0,.014,.211,.017,brass,M.METAL)
  sweater(g.sub(0,.011,0,.747),home[(k+i)%7],i+k,l)
  for(let s of [-1,1])foldedKit(g.sub(0,s*.193,s>0?0:pi,.286),home[(k+i+2)%7],i+k,l,3+i%2)
 }
}
function elevator(f,floor,l){
 const wood=0xad7240
 f.box(0,1.176,0,2.593,2.377,.214,wood,M.MAPLE)
 f.box(0,1.074,.108,1.772,2.173,.227,0x493d31,M.METAL)
 for(let side of [-1,1]){
  f.box(side*.391,1.016,.228,.777,2.017,.047,steel,M.METAL)
  f.box(side*.859,1.04,.209,.109,2.087,.124,0xb9b0a5,M.METAL)
 }
 f.box(0,.007,.268,1.823,.014,.254,brass,M.METAL)
 f.box(0,2.099,.208,1.831,.137,.123,brushed,M.METAL)
 if(!l)return
 f.box(0,2.235,.135,.472,.129,.073,ink,M.METAL)
 sign(f,0,2.237,.173,.083,.102,''+floor,0xffc073,'Sans',620,1,true)
 f.box(1.136,1.047,.143,.123,.326,.087,brushed,M.METAL)
 for(let h of [1.107,1.005])f.disk(1.136,h,.191,.024,.024,ink,M.METAL,8)
}
const brushed=0xccc3b1
export function concourse(plan,upper){
 const store=book(),loft=book(null,1)
 const put=stock(plan,store)
 for(let i=-1;i<=1;i++)put(i*4.376,-.877,0,3.831,.812,cases,i+1)
 put(13.114,-.872,0,3.831,.812,cases,5)
 for(let s of [-1,1])put(s*3.344,-11.193,0,3.113,.806,apparel,s<0?11:4)
 put(-16.369,-21.918,0,3.075,.819,apparel,1)
 put(-6.267,-24.065,0,3.074,.822,apparel,4)
 for(let [p,q,k]of [[plan,store,1],[upper,loft,2]]){
  const f=q.sub(17.447,-7.382,pi/2)
  place(p,f,2.164,elevator,k)
  solid(p,f,2.618,.453)
 }
 // The lift passes the eastern gallery spine. Enclose its shaft on
 // the two faces visible from the book aisles.
 place(plan,store.sub(17.608,-7.383,pi/2),3.884,(q,_,l)=>{
  q.box(0,1.563,-.593,2.724,3.128,1.398,0x995e39,M.MAPLE)
  for(let s of [-1,1])q.box(s*1.336,1.56,.048,.116,3.127,.592,0xc39164,M.MAPLE)
  sign(q,0,2.593,.12,1.192,.121,'ELEVATOR',ivory,'Serif',684,2.74)
 })
 solid(plan,store.sub(18.134,-7.382),1.531,2.762)
}
