// Ten small tables, four of them along the wave wall. Keep both aisle
// seats facing the windows clear of diners and of the lattice end caps.
import {M,pi} from './palette.js'
import {diningSeat} from './benches.js'
import {ash} from './calAshPlan.js'
import {looking,seated} from './pose.js'
import {chair} from './calAshPatios.js'
import {shopRow,odoriFloor,odoriRoom,booths,boothInset,boothX,tableHeight,
 barSeat,barDepths,barHeight,stoolHeight,odoriTables} from './calOxfordOdoriPlan.js'

export const walnut=0x643b28,oak=0xc38a51,lacquer=0x3e2823,plum=0x795363
const paper=0xeddfc9,silver=0x9f9785
function meal(q,l){
 if(!l)return
 const r=q.sub(.024,.002,-.113)
 r.box(0,.011,0,.283,.021,.159,0x9e522f,M.GLAZE,31)
 r.box(0,.021,0,.261,.007,.138,0xede3c7,M.GLAZE,31)
 for(let [j,c] of [0xf49b53,0xc35241,0xf6b462].entries()){
  const x=(j-1)*.069
  r.box(x,.039,0,.043,.028,.074,0xebddc5,M.MATTE,31)
  r.ball(x,.057,0,.027,c,M.MATTE,.011,.051,6)
 }
 const a=q.sub(-.199,.059)
 a.pole(0,0,0,.081,.033,0x56797d,M.GLAZE,.039,7,'end')
 a.pole(0,0,.081,.006,.031,0x897143,M.MATTE,.034,7,'end')
 if(l===2){
  q.box(0,.003,-.121,.247,.006,.034,paper,M.MATTE)
  for(let k of [-1,1])q.box(.011,.011,-.121+k*.008,.234,.006,.006,oak,M.MATTE,31)
 }
}
function table(q,l,w){
 q.box(0,tableHeight-.022,0,w,.044,.711,oak,M.MAPLE)
 q.box(0,tableHeight-.062,0,w-.051,.047,.643,walnut,M.PLANK)
 for(let x of w>1?[w*.271,-w*.271]:[0]){
  q.box(x,.357,0,.082,.694,.081,lacquer,M.METAL,15)
  q.box(x,.024,0,.408,.041,.359,lacquer,M.METAL,31)
 }
 if(!l)return
 const jar=q.sub(-w*.394,0,0,tableHeight)
 jar.pole(0,0,.001,.09,.047,0x493131,M.GLAZE,.036,7,'end')
 jar.pole(0,0,.091,.023,.038,0x9f3026,M.MATTE,.035,7,'end')
 if(l===2)jar.box(.083,.046,-.038,.061,.095,.077,paper,M.MATTE)
}
function bench(q,l){
 q.box(0,.192,-.029,1.353,.381,.483,lacquer,M.PLANK,31)
 q.box(0,.421,-.009,1.397,.087,.519,plum,M.FABRIC)
 q.box(0,.737,-.244,1.409,.739,.092,walnut,M.PLANK)
 q.box(0,.753,-.186,1.353,.574,.098,plum,M.FABRIC)
 q.box(0,1.11,-.232,1.418,.048,.149,oak,M.PLANK)
 if(l===2)for(let k=-4;k<5;k++)q.front(k*.14,.753,-.135,.008,.524,0x643d52,M.FABRIC)
}
function stool(q,l){
 const h=stoolHeight
 q.box(0,h-.049,0,.408,.099,.402,0x372528,M.FABRIC)
 for(let s of [-1,1])for(let t of [-1,1])
  q.box(.151*s,.318,.145*t,.039,.628,.046,walnut,M.PLANK,15)
 q.box(0,.267,.181,.369,.032,.033,silver,M.METAL)
 q.box(0,.897,-.191,.393,.317,.057,walnut,M.PLANK)
 for(let s of [-1,1])q.box(s*.162,.799,-.196,.054,.56,.074,walnut,M.PLANK)
 if(l)q.box(0,.916,-.157,.277,.169,.022,0x372528,M.FABRIC)
}
const pairs=[[8.313,3.898],[8.313,6.097],[8.313,8.346],[10.199,8.994],[11.571,8.994],[12.917,8.994]]
function occupied(q,add){
 for(let s of [0,pi]){
  add(q.sub(boothX+.344,-booths[1]-(s?-1:1)*boothInset,s),s?26:45,s?0x8a543c:0x3b5357)
  add(q.sub(11.571,-8.994-(s?-1:1)*.594,s),s?29:38,s?0x633c36:0x996d32)
 }
 add(q.sub(barSeat,-barDepths[2],-pi/2),51,0x53677b,true)
}
export function odoriGuests(at){
 const q=shopRow(ash(null)).sub(0,0,0,odoriFloor)
 for(let z of [-3.23,-5.636])at(q,12.394,z,pi,looking,98,.976,0xe3d5bd)
 occupied(q,(p,k,c,high)=>{
  const h=high?stoolHeight:.465
  at(p,0,.038,pi/2,seated,k,.971,c,{bench:true,foot:high?.226:0,raise:h/.971-.465,lap:'both'})
 })
}
export function seating(f,l,g){
 const q=f.sub(0,0,0,odoriFloor)
 for(let d of booths){
  const p=q.sub(boothX,-d)
  if(g)g.rect(p,0,0,1.302,.715,.017)
  else table(p,l,1.297)
  for(let s of [-1,1]){
   const a=p.sub(0,s*boothInset,s<0?0:pi)
   if(g)g.rect(a,0,-.012,1.409,.547,.026)
   else bench(a,l)
  }
 }
 for(let [x,d]of pairs){
  const p=q.sub(x,-d)
  if(g)g.rect(p,0,0,.739,.707,.022)
  else table(p,l,.741)
  for(let s of [-1,1]){
   const b=p.sub(0,s*.594,s<0?0:pi)
   if(g)g.rect(b,0,-.021,.439,.461,.023)
   else chair(b,l,lacquer,'rail',walnut)
  }
 }
 for(let d of barDepths){
  const p=q.sub(barSeat,-d,-pi/2)
  if(g)g.rect(p,0,0,.404,.476,.018)
  else stool(p,l)
 }
 if(g)for(let {id,chair,top,side,high,foot,packOffset} of odoriTables(null)){
  diningSeat(g,chair,odoriRoom.name,side,top,foot)
  const t=g.seatRows.at(-1)
  t.approach=high?.943:.819
  t.packOffset=packOffset
  t.odori=id
 }
 else occupied(q,(p,k,c,high)=>meal(p.sub(0,high?.481:.469,0,high?barHeight:tableHeight),l))
}
