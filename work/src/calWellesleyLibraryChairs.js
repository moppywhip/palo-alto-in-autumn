// Adjustable aisle side and pack position are in chair coordinates.
// These are the slat-back oak seats, armchairs by the north window
// and a pair of computer chairs, all separate from the bookcases.
import {M,pi} from './palette.js'
import {diningSeat} from './benches.js'
import {looking,seated} from './pose.js'
import {ash} from './calAshPlan.js'
import {pile} from './bellsBindings.js'
import {crossing,east,floor,terraceRoom,seatTop} from './calWellesleyLibraryPlan.js'

const oak=0x85512e,dark=0x542e1b,top=0x9c693c,cloth=0x91755a
const round=[[-1.851,-6.264],[1.851,-6.264],[0,-4.238]]
const communityX=3.284
const chairFrame=(q,i,j)=>{
 const [x,z]=round[i],angle=(j*.5+(i===2?0:.25))*pi
 return q.sub(x,z,angle).sub(0,-.848)
}
function register(g,q,side,corner=false,approach=.683,offset=.478,y=seatTop){
 diningSeat(g,q,terraceRoom.name,side,y)
 Object.assign(g.seatRows.at(-1),{corner,approach,packOffset:offset})
}
export function chair(r,l,g,kid=false){
 const k=kid?.767:1,h=seatTop*k
 if(g){
  g.rect(r,0,-.008,.411*k,.479*k,.016)
  return
 }
 r.box(0,h-.046*k,0,.439*k,.087*k,.418*k,oak,M.STAINED,31)
 if(!l){
  r.box(0,.649*k,-.214*k,.441*k,.491*k,.056*k,dark,M.STAINED,31)
  return
 }
 for(let s of [-1,1]){
  const x=.174*k*s
  r.box(x,h*.421,.169*k,.043*k,h*.846,.046*k,oak,M.STAINED,15)
  r.beam([x,0,-.164*k],[x,h*1.99,-.246*k],.052*k,.041*k,oak,M.STAINED)
  if(l===2)r.box(x,.229*k,-.009*k,.029*k,.029*k,.371*k,dark,M.STAINED,51)
 }
 r.beam([0,h*1.753,-.222*k],[0,h*2.035,-.231*k],.074*k,.437*k,oak,M.STAINED)
 for(let i of [-1,0,1])
  r.beam([i*.089*k,h-.011,-.189*k],[i*.089*k,h*1.794,-.221*k],.022*k,.051*k,top,M.STAINED)
}
function openBook(q,l,width=.33){
 if(!l)return
 for(let s of [-1,1]){
  const x=(width+.016)*.25*s
  q.box(x,.004,0,width/2,.008,width*.727,0x495563,M.FABRIC,31)
  q.box(x,.018,0,width*.48,.025,width*.698,0xe6dbbf,M.MATTE,31)
  if(l===2){
   q.flat(x,.033,-.021,width*.362,width*.282,s>0?0x648476:0xb16d4c,M.MATTE)
   for(let i=0;i<5;i++)q.flat(x,.035,width*(.108+i*.036),width*(i===4?.179:.331),.004,0x564637,M.MATTE)
  }
 }
 q.flat(0,.036,.065,.011,.154,0x9c3922,M.FABRIC)
}
function readerDesk(q,l,g,i){
 const a=q.sub(...round[i]),r=.634
 if(g){
  g.disc(a.x,a.z,r+.012)
 }else{
  const n=l===2?20:12
  a.pole(0,0,.689,.059,r,oak,M.STAINED,r,n,'start')
  a.pole(0,0,.747,.022,r+.009,top,M.MAPLE,r+.003,n,'end')
  if(l){
   a.pole(0,0,.052,.641,.103,dark,M.STAINED,.094,8)
   for(let i of [0,1])a.sub(0,0,pi/2*i).box(0,.04+(.005*i),0,.721,.084,.086,oak,M.STAINED,31)
   if(i===0)openBook(a.sub(-.225,.221,-.791,.771),l)
   if(i===1)pile(a.sub(.237,-.017,.196,.778),11,.182,2,l)
   if(i===2)openBook(a.sub(.195,.187,.031,.775),l)
  }
 }
 for(let j=0;j<4;j++){
  const s=chairFrame(q,i,j)
  chair(s,l,g)
  if(g&&((i===0&&j===1)||(i===1&&j===2)))register(g,s,i?-1:1,true)
 }
}
function community(q,l,g){
 const r=q.sub(communityX,0)
 if(g)g.rect(r,0,0,1.764,1.252,.027)
 else{
  r.box(0,.726,0,1.823,.079,1.295,oak,M.MAPLE,63)
  if(l)for(let x of [-.786,.786])for(let z of [-.527,.527])
   r.box(x,.351,z,.087,.699,.084,oak,M.STAINED,15)
  openBook(r.sub(-.447,-.359,pi,.771),l)
  if(l)pile(r.sub(.224,.128,-.338,.772),7,.221,3,l)
 }
 for(let i of [-1,1])for(let s of [-1,1]){
  const p=r.sub(i*.445,s*.922,s>0?pi:0)
  chair(p,l,g)
  if(g&&i===1)register(g,p,s)
 }
}
function rolling(q,l,g){
 for(let s of [-1,1]){
  const p=q.sub(east-.406,s*1.073,s>0?pi:0)
  if(g){
   g.rect(p,0,.014,.457,.463,.019)
   if(s>0)register(g,p,-1,false,.696)
  }else{
   const c=0x314350
   p.box(0,.434,0,.457,.079,.443,c,M.FABRIC)
   p.beam([0,.493,-.208],[0,.927,-.245],.091,.419,c,M.FABRIC)
   if(l){
    p.pole(0,0,.063,.372,.034,0x342926,M.METAL)
    for(let i=0;i<4;i++)p.sub(0,0,i*pi/2+.456).box(.128,.066+.004*i,0,.22,.056,.042,0x494340,M.METAL)
   }
  }
 }
}
const armchair=(q,s)=>q.sub(s*1.108,s===0?-8.47:-8.365,s*.203)
function readingNook(q,l,g){
 for(let s of [-1,0,1]){
  const a=armchair(q,s)
  if(g){
   g.rect(a,0,-.044,.811,.781,.016)
   if(s)register(g,a,-s,false,.793,.589)
  }else{
   a.box(0,.181,-.054,.821,.286,.718,dark,M.STAINED,31)
   a.box(0,.382,.031,.659,.153,.622,cloth,M.FABRIC)
   a.beam([0,.344,-.273],[0,.98,-.364],.177,.802,cloth,M.FABRIC)
   for(let k of [-1,1]){
    a.box(.353*k,.45,-.014,.097,.477,.602,0x795336,M.FABRIC)
    a.box(.353*k,.663,-.029,.122,.062,.657,oak,M.STAINED)
   }
  }
 }
 const a=q.sub(0,-7.618)
 if(g)g.rect(a,0,0,.812,.472,.026)
 else{
  a.box(0,.433,0,.847,.059,.491,top,M.MAPLE)
  if(l){
   for(let s of [-1,1])a.box(.29*s,.221,0,.065,.415,.437,oak,M.STAINED,15)
   pile(a.sub(-.226,.033,-.129,.469),6,.16,3,l)
   openBook(a.sub(.205,0,.094,.465),l)
  }
 }
}
export function readingChairs(p,l,g){
 const q=p.sub(0,0,0,floor)
 for(let i=0;i<round.length;i++)readerDesk(q,l,g,i)
 readingNook(q,l,g)
 community(q,l,g)
 rolling(q,l,g)
}
export function terraceGuests(at,data){
 if(!data?.oldPaloAlto||!data.b.some(b=>b[0]===44397))return
 const q=crossing(ash(null)).sub(0,0,0,floor)
 const read=(p,k,scale,shirt)=>at(p,0,.033,pi/2,seated,k,scale,shirt,
    {bench:true,lap:'both',foot:0,raise:seatTop/scale-.465})
 read(chairFrame(q,0,2),47,.968,0x527270)
 read(armchair(q,0),36,.971,0x815239)
 read(q.sub(communityX-.445,-.922),29,.977,0x7b4948)
 at(q,-4.921,-.938,.177,looking,98,.973,0x35534d)
}
