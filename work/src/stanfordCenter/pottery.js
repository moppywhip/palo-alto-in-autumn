// The limestone piers turn twice on the concave corner. The middle
// light of the three is the entrance. Canopies hang from the mullions.
import {M,pi} from '../palette.js'
import {glazing} from '../display.js'
import {site} from '../stanfordMall/axis.js'
import {openPair,letters} from '../stanfordMall/shopfront.js'
import {install} from './structures.js'
import {pane,lamps,shell,sides,furnishing} from './promenade.js'
import {edge} from './leases.js'
import {pottery,barnBase,atriumAt} from './sandPlan.js'
import {showroom} from './homeFloor.js'
import {barnGallery} from './sweptStair.js'

const honey=0xc2aa85,travertine=0xd9c6a6,trim=0xf0dcbb,pier=0xdbc298,cap=0xffe7bc
const shadow=0xa99370,white=0xf1edda,nickel=0xaeb7ad,gun=0x59554a
const iron=0x403d35,spandrel=0xc6c1b4,lip=0x9c956f
const over=11.653,P=pi/2
function canopy(q,l,w,d){
 const height=3.229
 for(let s of sides)q.box(0,height,s<0?.063:d,w,.139,.109,nickel,M.METAL)
 for(let i=-1;i<=1;i++){
  const x=i*(w/2-.055)
  q.box(x,height,d/2,.102,.149,d,nickel,M.METAL)
  if(!i||!l)continue
  q.pipe([x,5.227,-.119],[x,height,d-.134],.02,nickel,M.METAL,.02,8)
  q.box(x,5.221,-.067,.107,.182,.226,gun,M.METAL)
  q.pipe([x,height+.039,d-.184],[x,height+.287,d-.422],.038,gun,M.METAL,.036,8)
 }
 const tint=0x790000
 const y=height+.034
 q.b.quad(q.p(-w/2,y,d),q.p(w/2,y,d),q.p(w/2,y,-.16),q.p(-w/2,y,-.16),tint,78,null,[0,0,1,1])
 if(l)for(let i=1;i<=5;i++)
  q.box(0,height-.026,d*i/6,w,.035,.037,nickel,M.METAL)
}
function bay(q,w,l,door=false,corner=false){
 const d=corner?.724:1.297,b=w-d,x=-b/2,X=-x,H=9.322,z=-.15
 for(let s of sides){
  pane(q,s*(w/2-d*.25)-d*.25,s*(w/2-d*.25)+d*.25,over-1.557,pier,.025,0,.576)
  if(l){
   q.box(s*(w/2-d*.25),.356,-.241,d*.5-.004,.713,.651,honey,M.TRAVERTINE)
   q.box(s*(w/2-d*.25),.728,-.225,d*.5-.004,.051,.704,trim,M.TRAVERTINE)
   q.box(s*(w/2-d*.25),5.725,.034,d*.5-.072,9.467,.035,travertine,M.TRAVERTINE,1)
  }
 }
 if(door){
  openPair(q,0,z,2.036,4.491,gun,l,{split:2.719,silver:nickel})
  for(let s of sides)glazing(q,(b/2+1.019)/2*s,b*.5-1.019,.094,4.499,1,nickel,l,z,2.707,.054,.278)
  if(l){
   q.box(0,3.449,1.762,2.544,.046,.066,gun,M.METAL)
   letters(q,0,3.549,1.786,2.492,.218,'POTTERY BARN',0x5e594c,'Sans',640,8,false,.031)
  }
 }else{
  pane(q,x,X,.342,honey,.012,0,.492)
  q.box(0,.35,-.213,b+.058,.091,.573,trim,M.LIMESTONE)
  glazing(q,0,b,.374,4.495,2,nickel,l,z,3.077,.059,.318)
 }
 q.box(0,5.031,-.295,b+.065,1.108,.312,spandrel,M.METAL)
 glazing(q,0,b,5.536,H,2,nickel,l,z,H-.352,.069,.365)
 for(let j of sides)q.box(j*b*.5,5,-.178,.088,9.436,.211,nickel,M.METAL)
 if(l){
  q.box(0,4.534,z+.093,b,.069,.107,lip,M.METAL)
  q.box(0,5.47,z+.092,b,.071,.106,white,M.METAL)
  q.box(0,5.005,z+.086,.055,1.06,.086,lip,M.METAL)
  q.box(0,9.37,-.211,b,.173,.638,shadow,M.LIMESTONE)
 }
 pane(q,-w/2,w/2,over,travertine,.046,H,.527)
 canopy(q,l,b+.199,corner?1.794:1.565)
}
function windows(f,[L,which],l){
 const corner=which>=15
 if(corner)bay(f.sub(L*.5,0),L,l,which===16,true)
 else{
  const lead=which===14?L-19.404:0
  const w=(L-lead)/3
  if(lead>.1)pane(f,0,lead,over,honey,0,0,.548)
  for(let i=0;i<3;i++)bay(f.sub(lead+w*(i+.5),0),w,l)
  const mid=lead+w*1.5
  letters(f,mid,10.561,.075,9.593,.706,'POTTERY BARN',0x483732,'Sans',655,12,false,.09)
  f.box(mid,9.83,.041,w*3-.748,.089,.147,trim,M.LIMESTONE)
 }
 // Close the mitre between radial piers.
 if(corner||which===14){
  f.pole(L,-.146,0,over,.31,pier,M.LIMESTONE,.308,8)
  f.pole(L,-.146,0,.713,.365,honey,M.LIMESTONE,.365,8)
 }
 f.box(L*.5,over-.139,-.178,L+.068,.119,.715,trim,M.LIMESTONE)
 f.box(L*.5,over,-.216,L+.063,.122,.636,cap,M.TRAVERTINE)
}
function service(q,[w,k],l){
 pane(q,0,w,over,k===14?travertine:honey,0,0,.345,M.STUCCO)
 q.box(w*.5,over,-.177,w+.091,.082,.43,shadow,M.METAL)
 if(k===1&&l){
  for(let j=1;j<=3;j++){
   const x=4.307*j-1.457
   q.box(x,7.033,.01,2.411,3.033,.219,trim,M.LIMESTONE)
   q.box(x,7.033,.12,2.124,2.75,.032,0x756555,M.METAL)
   for(let i=0;i<26;i++)q.box(x,5.751+.101*i,.141,2.1,.048,.058,shadow,M.METAL,31)
  }
  q.box(0,5.737,-.054,.827,11.453,.487,honey,M.TRAVERTINE)
 }
 if(!l||w<3.9||k===1)return
 q.box(w/2,.117,-.343,w,.234,.083,shadow,M.MAPLE)
}
function column(q,l,w,d){
 q.box(0,2.298,0,w,4.597,d,white,M.STUCCO)
 q.box(0,4.52,0,w+.281,.648,d+.296,white,M.STUCCO)
 if(l){
  q.box(0,.087,0,w+.043,.173,d+.043,0xd6c397,M.MAPLE)
  q.box(0,4.217,0,w+.309,.058,d+.306,trim,M.MATTE)
 }
}
function ceiling(deck,k){
 const h=k?4.603:4.835,q=site(null,barnBase[k]).sub(...atriumAt)
 const u={q,r:pottery.r,name:pottery.name+' '+(k+1)}
 for(let x of [-7.363,6.723,14.647])for(let z of [-11.243,-4.591,3.848]){
  if(x<0&&z< -10)continue
  furnishing(deck,u,x,z,0,.685,.685,column)
 }
 const lines=[
  [-10.565,-5.739,-10.565,8.096,7],
  [-7.478,-10.394,-7.478,-8.09,2],[-4.927,-13.322,-4.927,8.234,10],
  [-1.928,-15.372,-1.928,-5.468,5],[1.706,-15.372,1.706,-6.005,5],
  [4.867,-14.707,4.867,8.32,10],[9.486,-15.428,9.486,8.384,11],
  [13.062,-15.317,13.062,8.374,11],[17.083,-15.42,17.083,8.272,11],
  [19.337,-3.659,19.337,7.11,6],[-8.416,6.331,2.066,6.331,6],[.105,8.482,5.094,8.482,3]
 ]
 lamps(deck,u,lines,h,.068)
 return u
}
export function potteryBarn(plan){
 const u=pottery
 plan.envelope(u.path,'#c1af91')
 shell(plan,u,{front:u.path.length,height:0,paving:M.STRIP_OAK,finish:0xdcc9a7})
 for(let k=0;k<u.p.length;k++){
  const q=edge(u.q,u.p,k)
  install(plan,q,k===0||k>=14?windows:service,[q.len,k],q.len+3.53)
 }
 const decks=barnGallery(plan)
 for(let [level,deck]of decks.entries())showroom(deck,ceiling(deck,level),level)
}
