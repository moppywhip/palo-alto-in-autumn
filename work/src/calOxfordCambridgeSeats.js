// Mint folding chairs under the open rafters. The indoor counter
// faces the sidewalk, with a low brass footrest between the supports.
import {pi,M,sin} from './palette.js'
import {diningSeat} from './benches.js'
import {ash} from './calAshPlan.js'
import {seated,looking} from './pose.js'
import {teaFront,teaRoom,teaFloor} from './calOxfordCambridgePlan.js'

const pewter=0xb7c0b9,mint=0xa8cabb,blue=0x728d83,brown=0x45342c
const rear=.591,near=1.869,stool=.724
const bistro=[.041,1.186],seats=[-.168,.655,1.467]
const drinks=[
 [0x473126,0xad6b3f,0xefcb96,0xffe8c6],
 [0x635078,0x9673ae,0xc0a1d7,0xe7d1f1],
 [0xe68831,0xf3aa37,0xd45339,0xed9b72]
]
export function cup(q,l,i,open=true){
 const [a,b,c,d]=drinks[i],n=l===2?12:7
 q.pole(0,0,.001,.048,.039,a,M.GLAZE,.043,n,'start')
 q.pole(0,0,.049,.046,.043,b,M.GLAZE,.046,n,false)
 q.pole(0,0,.095,.079,.046,c,M.GLAZE,.052,n,false)
 q.pole(0,0,.174,.022,.052,d,M.GLAZE,.053,n,false)
 q.pole(0,0,.196,.005,.056,i===1?0xe6dde7:0xe7be8c,M.MATTE,.056,n,'end')
 if(open)q.pipe([.009,.2,.014],[.026,.297,.019],.007,brown,M.VINYL,.007,6)
 if(l!==2)return
 const p=q.sub(0,.002,0,.201)
 p.flat(.004,.001,.004,.049,.021,brown,M.MATTE)
 // Two rows of pearls follow the taper of the lower section.
 for(let j=0;j<n;j++){
  const t=q.sub(0,0,j*pi*2/n)
  if(i===2){
   if(j%3===2)t.disk(0,.117,.051,.014,.012,0xfeba62,M.VINYL,7)
   continue
  }
  t.disk(.003,.013,.041,.008,.008,0x291b1f,M.GLAZE,6)
  t.disk(-.007,.032+.007*sin(j*4),.043,.008,.009,0x281d22,M.GLAZE,6)
  if(i===0&&j%2===1)t.disk(.006,.098,.047,.005,.015,0x904122,M.GLAZE,5)
 }
}
function fold(q,l){
 q.box(0,.447,-.003,.408,.036,.413,mint,M.METAL)
 for(let s of [-1,1]){
  const x=s*.201
  q.pipe([x,0,.186],[x,.787,-.239],.021,pewter,M.METAL,.021,6)
  q.pipe([x,0,-.227],[x,.445,.143],.018,pewter,M.METAL,.018,6)
 }
 q.box(0,.791,-.244,.423,.078,.029,mint,M.METAL)
 if(l===2){
  for(let s of [-1,1])q.pipe([-.186*s,.526,-.116],[.197*s,.773,-.244],.013,pewter,M.METAL,.011,5)
  q.box(0,.129,.111,.426,.036,.033,pewter,M.METAL)
  q.box(0,.549,-.124,.408,.031,.037,mint,M.METAL)
  for(let j=-2;j<3;j++)q.flat(.003,.4656,j*.072,.388,.008,blue)
 }
}
function patio(q,l,i){
 q.pole(0,0,.707,.036,.367,mint,M.METAL,.367,l===2?16:9)
 q.pole(0,0,.023,.684,.044,blue,M.METAL,.037,7,false)
 for(let a of [0,pi/2]){
  const p=q.sub(0,0,a)
  p.box(0,.032+a*.004,0,.522,.044,.061,blue,M.METAL,31)
 }
 if(i===1)cup(q.sub(-.046,-.176,-.456,.743),l,1)
}
function bar(q,l){
 q.box(.539,1.019,-.313,2.582,.061,.409,0xc6976a,M.MAPLE)
 q.box(.539,.978,-.457,2.561,.064,.107,0x6a4c36,M.PLANK)
 q.pipe([-.579,.261,-.546],[1.672,.261,-.546],.027,pewter,M.METAL,.027,6)
 for(let x of [-.569,1.673]){
  q.box(x,.472,-.173,.097,.914,.074,brown,M.PLANK,15)
  q.pipe([x,.245,-.552],[x,.245,-.162],.029,brown,M.METAL,.029,6)
 }
 if(!l)return
 cup(q.sub(.699,-.363,.316,1.051),l,0)
 q.box(.858,1.059,-.367,.159,.016,.123,0xd2bd9b,M.MATTE)
 q.box(.838,1.079,-.356,.078,.018,.144,brown,M.PLANK)
 q.flat(.838,1.089,-.356,.07,.127,0x242227,M.WINDOW)
}
function high(q,l){
 const oak=0x926544
 q.pole(0,0,.655,.069,.209,brown,M.MATTE,.203,l===2?11:7)
 for(let s of [-1,1]){
  for(let t of [-1,1])q.pipe([s*.156,.004,t*.155],[s*.119,.657,t*.111],.026,oak,M.PLANK,.029,6,false)
  q.box(s*.127,.351,0,.027,.029,.293,oak,M.PLANK)
 }
 q.box(0,.236,.132,.296,.029,.035,pewter,M.METAL)
}
export function teaGuests(at){
 const floor=teaFront(ash(null)).sub(0,0,0,teaFloor)
 at(floor,-.196,-5.844,pi/2,looking,98,.971,0x603635)
 at(floor,seats[1],-.819,pi/2,seated,29,.956,0x667c70,
  {bench:true,raise:stool/.956-.465,foot:.239,lap:'both'})
}
function available(g,p,side,tall=false){
 diningSeat(g,p,teaRoom.name,side,tall?stool:.465,tall?.232:0)
 const s=g.seatRows.at(-1)
 s.approach=tall?.758:.694
 s.packOffset=.454
}
export function teaSeats(q,l,g){
 const outer=q.sub(0,0,0,.156),inner=q.sub(0,0,0,teaFloor)
 for(let [i,x]of bistro.entries()){
  const a=outer.sub(x,(rear+near)/2)
  if(g)g.rect(a,0,0,.679,.672,.024)
  else patio(a,l,i)
  for(let j of [0,1]){
   const p=outer.sub(x,j?near:rear,j?pi:0)
   if(g){
    g.rect(p,0,-.019,.414,.461,.024)
    if(j)available(g,p,i?1:-1)
   }else fold(p,l)
  }
 }
 if(g)g.rect(inner,.533,-.299,2.577,.423,.036)
 else bar(inner,l)
 for(let [i,x]of seats.entries()){
  const p=inner.sub(x,-.857)
  if(g){
   g.rect(p,0,0,.367,.366,.026)
   if(!i)available(g,p,1,true)
  }else high(p,l)
 }
}
