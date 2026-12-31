// All chair centers are shared by the tables, the crowd and the walking
// map. The preferred side of a table is the aisle away from the glass.
import {M,pi} from './palette.js'
import {bench} from './props.js'
import {seatRow,diningSeat} from './benches.js'
import {seated} from './pose.js'
import {cal,west,east,deck} from './calParkFrame.js'

export const bistroFrame=f=>f.sub(118.47,-38.842,west,deck)
export const marketFrame=f=>f.sub(270.39,-40.46,.094)
export const farmFrame=f=>f.sub(234.195,44.069,east,.158)
export const marketTables=[
 [7.692,2.866,2.497],[11.836,1.601,2.697],[14.595,1.545,2.622],
 [17.421,1.547,2.491],[20.114,1.937,2.575],[23.197,1.987,2.545]
]
export const farmTables=[2.014,4.182],bistroTables=[-1.81,0,1.81]
const outfits=[
 [30,.964,0x436151],[49,1.027,0xa25142],[26,.985,0x294773],[25,.943,0xad7d4c],
 [23,1.008,0x773946],[28,.978,0x504b70],[48,.997,0x763a36],[31,.954,0x576549]
]
const market={site:'Mollie Stone’s',space:.638,level:.158,top:.468,guests:[[2,3],[],[],[4],[],[5]]}
const farm={site:'The Farm',space:.612,level:.156,top:.456,guests:[[],[6,7]],offset:.064,angle:.11}
const bistro={site:'Bistro Elan',space:.58,level:0,top:.465,guests:[[],[0,1],[]]}

function pair(q,g,at,p,j){
 if(g)g.rect(q,0,0,.747,.694,.029)
 for(let side of [-1,1]){
  const t=q.sub(side*p.space,p.offset??0,(west+(p.angle??0))*side,p.level)
  const guest=p.guests[j][side===1?1:0]
  if(g){
   g.rect(t,0,-.018,.449,.457,.031)
   if(guest!==undefined)continue
   diningSeat(g,t,p.site,p===bistro?side:-side,p.top)
   const s=g.seatRows.at(-1)
   s.packOffset=.537
  }else if(guest!==undefined){
   const [style,size,shirt]=outfits[guest]
   at(t,0,.019,west,seated,style,size,shirt,{bench:true,foot:0,raise:p.top/size-.465,lap:'both'})
  }
 }
}
export function bistroChairs(q,g,at){
 for(const [i,x] of bistroTables.entries())pair(q.sub(x,-.054),g,at,bistro,i)
}
export function marketChairs(q,g,at){
 for(const [i,[x,z]] of marketTables.entries())pair(q.sub(x,z,-.068),g,at,market,i)
}
export function farmChairs(q,g,at){
 for(const [i,x] of farmTables.entries())pair(q.sub(x,.692),g,at,farm,i)
}
// Silhouette at street distance. The near mesh uses the city's curved
// five-board back, iron armrests and feet.
export function seatBoards(q,w,l,wood,metal){
 if(l===2)return bench(q,w,l,wood,metal)
 q.box(0,.432,0,w,.073,.514,wood,M.PLANK)
 q.box(0,.702,-.236,w-.039,.446,.081,wood,M.PLANK)
 for(let s of [-1,1]){
  const u=s*(w/2-.174)
  q.box(u,.223,0,.084,.403,.466,metal,M.METAL,31)
  if(l)q.beam([u,.198,.125],[u,.897,-.267],.058,.068,metal,M.METAL)
 }
}
export function counterFare(q,l,i,coffee=false){
 if(!l)return
 const venue=coffee?farm:market
 // Placement follows the occupied stool, leaving the player's side free.
 for(let [j,guest] of venue.guests[i].entries()){
  const t=q.sub(0,0,j?0:pi,coffee?.883:.928)
  const paper=0xe9deca,bean=0x6b4537
  const c=t.sub(.136,.161)
  c.pole(0,0,.001,.126,.036,paper,M.FABRIC,.046,8)
  c.pole(0,0,.115,.021,.052,0x4a3b33,M.METAL,.049,8)
  if(l===2){
   c.pole(0,0,.037,.058,.043,coffee?bean:0x3a5840,M.FABRIC,.047,8)
   c.pole(0,0,.133,.011,.041,0x5f4e40,M.METAL,.041,8)
   c.box(.027,.145,-.019,.012,.006,.006,0x30262a)
  }
  if(coffee){
   t.pole(.166,-.029,.002,.013,.088,paper,M.GLAZE,.103,11)
   t.ball(.163,.047,-.033,.074,guest===6?0xc58448:0xac7544,M.MATTE,.04,.046,7)
   if(l===2)for(let k of [-1,0,1])t.ball(.167+.039*k,.055,-.039,.026,0xdba25f,M.MATTE,.037,.051,6)
  }else{
   const p=t.sub(.206,-.056,.078*guest)
   p.flat(0,.003,0,.216,.187,paper,M.FABRIC)
   p.box(0,.027,0,.142,.039,.127,0xdbad66,M.MATTE)
   p.box(-.003,.058,0,.144,.033,.121,0xae5935,M.MATTE)
   p.box(.004,.076,-.002,.159,.014,.147,0x74883b,M.MATTE)
   p.box(0,.094,0,.148,.025,.124,0xe6b373,M.MATTE)
   if(l===2)p.ball(.002,.103,.001,.076,0xc78c4a,M.MATTE,.027,.064,8)
  }
 }
}
export function publicBench(g,q,w,site){
 g.rect(q,0,0,w,.621,.049)
 seatRow(g,q,site,2,.823)
}
export function calParkGuests(at,data){
 if(!data?.oldPaloAlto)return
 const f=cal(null)
 bistroChairs(bistroFrame(f),null,at)
 farmChairs(farmFrame(f),null,at)
 marketChairs(marketFrame(f).sub(9.422,0,pi/2),null,at)
}
