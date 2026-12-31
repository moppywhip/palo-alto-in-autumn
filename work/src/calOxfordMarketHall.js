// Interior lighting, aisle blockers and fixtures share the market
// frame and the angled wall against Oxford Avenue.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {ash,wall,bollard} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {looking,browsing} from './pose.js'
import {white,gray,black,nickel,bronze} from './calOxfordTerracePlan.js'
import {marketFrame,marketFloor,marketRoom,coldWall,counterWall,oxSide,strips} from './calOxfordMarketPlan.js'
import {harvest} from './calOxfordMarketProduce.js'
import {dryGoods} from './calOxfordMarketShelves.js'
import {service} from './calOxfordMarketCounters.js'
import {fascia} from './calOxfordMarketPrint.js'

const cream=0xd7cbb4,teal=0x5d783d,h=marketRoom.ceiling
function finish(q,l){
 const w=q.len
 q.box(0,h*.5,-.057,w+.036,h+.024,.117,cream,M.STUCCO,15)
 q.box(0,.211,.013,w+.071,.178,.037,bronze,M.METAL,15)
 if(l)q.box(0,3.724,.022,w-.011,.173,.184,nickel,M.METAL)
}
function cornice(q,l,k,n){
 const w=q.len
 q.box(0,3.039,.345,w,.663,.819,teal,M.METAL)
 q.box(0,3.392,.35,w+.021,.053,.842,nickel,M.METAL)
 q.box(0,2.667,.359,w+.037,.042,.853,black,M.METAL)
 if(!l)return
 for(let i=0;i<n;i++)sign(q,w*((i+.5)/n-.5),3.039,.761,w/n-.02,.623,fascia(k),0xffffff)
 q.box(0,2.606,.754,w-.059,.062,.096,0xfaf6cd,M.GLOW)
}
function lights(q,l){
 // Full-width grey ribs follow the undersides of the office slabs.
 q.box(-.496,h+.089,-12.137,28.982,.178,24.123,0xb0a590,M.FLUTED_METAL,32)
 if(!l)return
 for(let row=0;row<8;row++){
  const d=.476+row*3.333,b=oxSide(d)-.066,a=coldWall+.02
  const p=q.sub((a+b)*.5,-d)
  p.box(0,3.882,0,b-a,.216,.129,0x797269,M.METAL,15)
  p.box(0,3.756,0,b-a,.037,.288,nickel,M.METAL,47)
 }
 for(let [x,d]of strips){
  const r=q.sub(x,-d)
  r.box(0,3.628,0,.251,.092,3.144,white,M.METAL,47)
  r.box(0,3.553,0,.192,.068,3.041,0xfff5db,M.GLOW,47)
  if(l===2)for(let z of [-1.213,1.213])r.box(0,3.841,z,.014,.354,.014,gray,M.METAL,15)
 }
 if(l===2)for(let x of [-13.743,-6.661,-2.385,6.135]){
  q.pipe([x,3.673,-.436],[x,3.673,-23.624],.049,0x8f6b51,M.METAL,.049,6,false)
 }
}
function swinging(q,l){
 q.box(0,1.391,.013,2.239,2.451,.071,nickel,M.METAL)
 for(let x of [-.521,.521]){
  q.box(x,1.361,.065,1.023,2.385,.057,gray,M.METAL)
  if(!l)continue
  q.front(x,1.806,.099,.572,.71,black,M.METAL)
  q.front(x,1.804,.106,.514,.634,0x4e5150)
  q.box(x,.598,.124,1.041,.769,.062,nickel,M.METAL,31)
  q.box(x,1.171,.143,.844,.064,.083,black,M.METAL)
 }
 q.front(0,2.821,.047,1.836,.333,teal)
 if(l)sign(q,0,2.824,.056,1.625,.18,'EMPLOYEES ONLY',white,'Sans',629,3)
}
function frozen(q,l,g){
 if(g){g.rect(q,0,.437,4.568,.841,.033);return}
 q.box(0,1.273,.392,4.581,2.522,.732,white,M.METAL,31)
 q.box(0,2.368,.769,4.585,.374,.132,0x5b7673,M.METAL)
 if(!l)return
 sign(q,0,2.372,.846,2.617,.232,'FROZEN FOODS',white,'Sans',657)
 for(let i=0;i<5;i++){
  const p=q.sub((i-2)*.903,.761)
  p.front(0,1.232,.006,.852,1.804,black)
  for(let j=0;j<5;j++){
   const y=.394+j*.337
   p.box(0,y,.061,.843,.042,.127,nickel,M.METAL)
   for(let a=-1;a<2;a++)p.front(a*.27,y+.137,.037,.256,.219,
    [0xbb9258,0xb04737,0x68998d,0xb8bb74,0x3d6c41][(j+i+a+1)%5],M.MATTE)
  }
  p.front(0,1.223,.136,.835,1.779,0x3bff00,78)
  p.box(.329,1.149,.149,.047,.379,.048,nickel,M.METAL)
 }
}
function leads(q,l){
 for(let x of [0,9.661]){
  q.flat(x,marketFloor+.004,-.745,2.216,1.133,0x433f35,M.FABRIC)
  if(!l)continue
  for(let y of [-.241,-1.232])q.flat(x,marketFloor+.006,y,2.149,.036,0x706352,M.FABRIC)
  const exit=q.sub(x,-.294,pi)
  exit.box(0,2.753,0,.614,.256,.092,white,M.METAL)
  sign(exit,0,2.759,.057,.527,.197,'EXIT',0x467e49,'Sans',721,3,true)
 }
}
const shopper=[8.128,-10.844]
export function marketGuests(at){
 const q=marketFrame(ash(null)).sub(0,0,0,marketFloor)
 at(q,-2.468,-22.725,1.761,looking,46,.998,0xe5dfcd)
 at(q,-13.247,-7.738,.098,looking,47,1.021,0xecdfbf)
 at(q,-4.983,-2.283,.081,looking,98,.968,0x507141)
 at(q,...shopper,-.18,browsing,28,.959,0x994c3a)
}
export function marketHall(f,l,g){
 const q=marketFrame(f),r=q.sub(0,0,0,marketFloor)
 const a=coldWall,b=oxSide(counterWall),d=counterWall
 if(g){
  wall(g,q,a,.041,a,-d,.064)
  wall(g,q,a,-d,b,-d,.041)
  wall(g,q,b,-d,oxSide(0),0,.064)
  bollard(g,q,...shopper,.228)
 }else{
  finish(span(q,a,.034,a,-d),l)
  finish(span(q,a,-d,b,-d),l)
  finish(span(q,b,-d,oxSide(0),.011),l)
  cornice(span(q,oxSide(21.849),-21.849,oxSide(3.268),-3.268),l,1,3)
  cornice(span(q,1.861,-d,9.206,-d),l,4,1)
  swinging(q.sub(-11.937,-d),l)
  lights(q,l)
  leads(q,l)
 }
 frozen(r.sub(-14.632,-21.708,-pi/2),l,g)
 service(r,l,g)
 dryGoods(r,l,g)
 harvest(r,l,g)
}
