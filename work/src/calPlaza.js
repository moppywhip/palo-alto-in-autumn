// California Avenue plaza, west of the tracks. Coordinates follow the
// storefront grid. The crown centres and the benches are independent.
import {M,TAU,cos,sin,tint} from './palette.js'
import {seatRow} from './benches.js'
import {ash} from './calAshPlan.js'
import {parkY} from './calUnderPlan.js'
import {plazaEntries} from './calUnderCuts.js'
import {confluence} from './calPlazaWater.js'

const nickel=0x969790,steel=0x61666a,dark=0x393e40
const seats=[[346.62,1.05],[349.8,.94],[353.25,.67],[356.98,.74],[361.61,1.14],[364.93,1.28]]
const lights=[[331.08,11.566],[335.34,11.46],[335.3,1.37],[344.67,1.94],
 [348.51,13.254],[366.8,2.10],[368.91,12.59],[358.53,12.31]]
export const plazaCenter=[335.68,6.28]

function chairs(f,l){
 // Three separate seats on the same beam, facing the small grove.
 f.box(0,.31,-.012,1.981,.092,.129,dark,M.METAL)
 for(let x of [-.709,.709]){
  f.box(x,.022,0,.212,.044,.461,steel,M.METAL)
  f.box(x,.156,0,.088,.264,.134,steel,M.METAL)
 }
 const profile=[[.272,.406],[.208,.459],[-.11,.438],[-.174,.451],[-.209,.5],[-.294,.821],[-.328,.851]]
 for(let x of [-.721,0,.721]){
  if(!l){
   f.box(x,.421,0,.604,.062,.492,steel,M.METAL)
   f.box(x,.63,-.217,.598,.403,.053,steel,M.METAL)
   continue
  }
  const at=(u,i)=>[x+u,profile[i][1],profile[i][0]]
  const count=l===2?10:4,w=.569/count
  f.box(x,.372,0,.083,.071,.323,nickel,M.METAL)
  for(let i=1;i<profile.length;i++){
   for(let s of [-.302,.302])f.pipe(at(s,i-1),at(s,i),.021,nickel,M.METAL,.021,l===2?8:5,false)
   for(let j=0;j<count;j++){
    const u=w*(j+.5-count/2),a=at(u,i-1),b=at(u,i)
    f.beam(a,b,.021,w-.006,tint(steel,.964+.024*cos(j*6+i)),M.METAL)
   }
  }
  for(let u of [-.302,.302]){
   f.pipe([x+u,.407,.099],[x+u,.629,.099],.018,steel,M.METAL,.019,6)
   f.pipe([x+u,.629,.099],[x+u,.652,-.247],.019,steel,M.METAL,.019,6)
  }
 }
}
export function plazaLamp(f,l){
 // Grey fork and shallow reflector, with a recessed diffuser.
 const n=l===2?12:8,aluminum=0x90928f
 f.pole(0,0,.046,3.49,.094,aluminum,M.METAL,.057,n)
 f.pole(0,0,0,.14,.151,steel,M.METAL,.126,n)
 f.pole(0,0,3.481,.137,.115,steel,M.METAL,.087,n)
 for(const s of [-1,1]){
  f.pipe([0,3.564,0],[s*.223,4.083,0],.027,aluminum,M.METAL,.031,6)
  if(l)f.pipe([0,3.564,0],[0,4.076,s*.212],.021,aluminum,M.METAL,.026,6)
 }
 f.pole(0,0,4.041,.123,.19,0xf4e6c4,M.GLOW,.365,n+4)
 f.pole(0,0,4.156,.064,.429,dark,M.METAL,.413,n+4)
 f.pole(0,0,4.219,.124,.406,aluminum,M.METAL,.117,n+4)
 if(l===2){
  f.box(0,.511,.081,.084,.167,.015,steel,M.METAL)
  f.pole(0,0,.755,.033,.092,steel,M.METAL,.091,n)
  for(let s of [-.053,.053])f.pole(s,.107,.012,.085,.019,nickel,M.METAL,.019,5)
 }
}
export function recycling(f,l){
 for(const [i,c] of [[-1,0x626460],[1,0x425d70]]){
  const q=f.sub(.336*i,0),n=l?16:9
  q.pole(0,0,.024,.821,.276,c,M.MATTE,.282,n)
  if(l===2)for(let j=0;j<23;j++){
   const a=q.sub(0,0,TAU*j/23)
   a.box(0,.465,.284,.052,.728,.019,tint(c,1.08),M.METAL)
  }
  q.pole(0,0,.025,.094,.305,steel,M.METAL,.304,n)
  q.pole(0,0,.821,.058,.318,steel,M.METAL,.317,n)
  q.pole(0,0,.878,.12,.306,nickel,M.METAL,.21,n)
  q.pole(0,0,.995,.02,.183,0x202426,M.MATTE,.18,n)
  if(l){
   q.box(0,.625,.296,.207,.136,.011,0xdbded8,M.MATTE)
   q.box(0,.651,.303,.142,.037,.006,c,M.MATTE)
  }
 }
}
function bubbler(f,l){
 f.pole(0,0,.02,.884,.114,steel,M.METAL,.104,12)
 f.pole(0,0,0,.064,.161,nickel,M.METAL,.153,12)
 for(const s of [-1,1]){
  const y=s<0?.694:.916
  f.box(.166*s,y-.129,0,.317,.134,.22,steel,M.METAL)
  f.pole(.281*s,0,y-.115,.118,.134,nickel,M.METAL,.196,16)
  f.pole(.281*s,0,y-.003,.008,.167,steel,M.CHROME,.166,16)
  f.pole(.281*s,0,y+.002,.005,.033,dark,M.MATTE,.033,8)
  if(!l)continue
  f.pipe([.253*s,y,-.132],[.261*s,y+.057,-.082],.022,nickel,M.CHROME,.017,7)
  f.box(.166*s,y-.117,.115,.064,.041,.011,nickel,M.METAL)
 }
}

function warnings(b,strip,l){
 if(l!==2)return
 for(let i=2;i<strip.length-1;i++){
  const a=strip[i-1],c=strip[i],d=Math.hypot(...a.lip.map((x,k)=>x-c.lip[k]))
  const n=Math.max(3,Math.round(d/.067))
  for(let j=0;j<n;j++)for(let k=0;k<9;k++){
   const s=(j+.5)/n,t=.103+k*.042
   const [x,z]=a.lip.map((q,j)=>(1-s)*q+s*c.lip[j]+t*(a.top[j]-q))
   const y=.026+(parkY-.026)*t
   b.tube([x,y-.002,z],[x,y+.008,z],.015,.009,0x887f74,M.MATTE,5)
  }
 }
}

export function stationPlaza(w,insert){
 const p=ash(null),g=w.nav
 function add(pos,draw,r,angle=0){
  const [u,v]=pos,q=p.sub(u,v,angle,parkY)
  insert(q.x,q.z,(b,_,l)=>draw(ash(b).sub(u,v,angle,parkY),l),null,r)
  return q
 }
 const spring=add(plazaCenter,confluence,4.33)
 g.disc(spring.x,spring.z,2.438)
 for(const pos of seats){
  const q=add(pos,chairs,1.32)
  g.rect(q,0,-.021,2.075,.581,.053)
  seatRow(g,q,'California Avenue Plaza',3,.721,.457)
 }
 for(const pos of lights){
  const q=add(pos,plazaLamp,4.4)
  g.disc(q.x,q.z,.144,0,true)
  w.light.add(q.x,q.z,6.027,.781)
 }
 for(const pos of [[327.63,2.24],[343.53,.23]]){
  const q=add(pos,recycling,1.2)
  g.rect(q,0,0,1.253,.617,.075)
 }
 const tap=add([330.75,9.6],bubbler,1)
 g.rect(tap,0,0,.86,.348,.065)
 for(const strip of plazaEntries){
  const [x,z]=strip[2].lip
  insert(x,z,warnings,strip,5)
 }
}
