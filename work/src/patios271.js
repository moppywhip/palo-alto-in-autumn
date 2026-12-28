// Parklets in the block between Ramona and Bryant. The Local Union
// post spacing and pale edge beam follow the City HRB photo (fig. 14).
// Both installations are temporary. The cloth panels here are partly up.
import {canopies,patio,curbSeats,patioDepth as d} from './unionOutside.js'
export {canopies,curbSeats} from './unionOutside.js'
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {silver,iron,bronze} from './millwork.js'
import {curbChair,curbTable,roller,burner,strings,garland} from './unionPavilion.js'
import {diningTable} from './terrace.js'
import {bush,greens} from './garden.js'

const red=0xb43025,linen=0xcbbda6,coal=0x303130,ash=0x544c46,chalk=0xe6ded0
const walnut=0x705035,teak=0x955a36,glow=0xffc065,honey=0xffdba5
export function patioWalls(g){
 canopies.forEach(([a,b],i)=>g.rect(patio(null,i),0,0,b-a,d,.042))
}
function timber(q,l){
 const c=0x9e6944
 q.box(0,.423,0,.412,.042,.394,c,M.PLANK)
 for(let i=0;i<3;i++)q.box(0,.697+i*.099,-.184,.417,.066,.044,c,M.PLANK)
 if(!l)return
 for(let j of [-1,1]){
  for(let h of [-1,1])q.beam([.206*h,.028,j*.207],[.14*h,.416,j*.139],.039,.04,c,M.PLANK)
  q.beam([.18*j,.419,-.16],[.169*j,.893,-.192],.033,.038,c,M.PLANK)
 }
}
function festoon(q,w,h,z,n,l,deep=.17){
 const point=i=>{
  let t=i/n
  return [(t-.5)*w,h-deep*4*t*(1-t),z]
 }
 for(let i=0;i<n;i++){
  let [x,y,Z]=point(i)
  if(l)q.pipe([x,y,Z],point(i+1),.009,iron,M.METAL,.009,5,false)
  q.pole(x,Z,y-.063,.068,.019,iron,M.METAL)
  q.ball(x,y-.091,Z,.033,i%2?honey:glow,M.GLOW,.054,.033,6)
 }
}
function pavilion(b,l,j){
 let [a,x]=canopies[j]
 const f=patio(b,j),L=x-a,N=j?7:4,T=j?2.704:2.942
 let r=rng(1776+11*j)
 f.box(0,-.083,0,L,.162,d,ash,M.PLANK)
 if(l){
  let n=Math.floor(L/.213)
  for(let i=0;i<n;i++)f.box(((i+.5)/n-.5)*L,-.007,0,L/n-.006,.024,d,tint(walnut,r.b(.8,1.04)),M.MAPLE)
 }
 f.box(0,T,0,L+.179,.122,d+.127,j?chalk:ash,M.METAL)
 f.box(0,T-.081,0,L+.069,.062,d+.09,j?0xb9bab4:0x79664b,j?M.METAL:M.PLANK)
 f.box(0,T+.059,0,L+.249,.036,d+.191,j?silver:bronze,M.METAL)
 let span=(L-.154)/N
 for(let i=0;i<=N;i++){
  let pos=(i-N*.5)*span,p=f.sub(pos,0)
  p.box(0,T-.177,0,.134,.168,d+.101,j?teak:coffee,M.PLANK)
  for(let s of [-1,1]){
   const y=(d/2-.101)*s,c=j?teak:coffee
   p.box(0,T*.5,y,.126,T,.127,c,M.PLANK)
   p.box(0,.161,y,.153,.281,.149,coal,M.METAL)
   if(l)for(let u of [-1,1]){
    if(i===0&&u===-1||i===N&&u===1)continue
    p.beam([0,T-.807,y],[u*.646,T-.193,y],.107,.109,c,M.PLANK)
    p.front(u*.064,T-.726,y+.072,.024,.025,silver,M.CHROME)
   }
   if(i===N)continue
   let k=p.sub(span*.5,y)
   k.box(0,T-.139,0,span,.177,.134,c,M.PLANK)
   if(j){
    if(s>0||i===0||i===N-1){
     for(let h of [.227,.861])k.box(0,h,0,span,.043,.046,iron,M.METAL)
     if(l)for(let n=1;n<19;n++)k.box(span*(n/19-.5),.549,0,.014,.626,.019,iron,M.METAL)
    }
    if(s>0)roller(k,span,T,i,l)
    if(l)festoon(k,span,T-.232,s*.122,6,l,.171)
   }else{
    let drop=s===1?.257:i===0?1.838:i===2?1.183:.637
    k.box(0,T-.267-drop/2,0,span-.131,drop,.028,linen,M.FABRIC)
    k.pipe([-.5*span+.066,T-.268-drop,0],[.5*span-.066,T-.268-drop,0],.043,walnut,M.METAL)
    if(s===-1||i%3===0){
     k.box(0,.461,0,span,.882,.071,coal,M.METAL)
     if(l)for(let n=0;n<9;n++)k.box(0,.096+.092*n,0,span,.028,.102,0x655f5d,M.METAL)
     k.box(0,.932,0,span,.071,.117,teak,M.PLANK)
    }
   }
  }
  if(i&&i<N&&j){
   burner(p.sub(0,-.688),l)
   if(l&&i%2)garland(p,1.117,T,l,i)
  }
  if(j&&i<N){
   const mid=p.sub(span*.5,0)
   strings(mid,span,T,l,i)
  }
 }
 for(let s of [-1,1]){
  let g=f.sub((L*.5-.099)*s,0,pi*.5)
  g.box(0,.383,0,d-.171,.648,.106,j?teak:ash,M.PLANK)
  g.box(0,.722,0,d-.149,.094,.152,walnut,M.PLANK)
  if(!j){
   for(let n=0;n<7;n++)g.box(0,.122+n*.083,.016,d-.167,.035,.119,ash,M.METAL)
   g.box(0,2.229,0,d-.174,.854,.038,linen,M.FABRIC)
  }
  if(l){
   g.box(0,.817,0,1.789,.192,.186,coffee,M.PLANK)
   for(let i=-3;i<=3;i++)bush(g,i*.244,.954,0,.172,.139,r.pick(greens),r,1)
  }
 }
 if(!j&&l)festoon(f,L-.127,T-.223,0,24,l,.313)
}
const coffee=0x593824
function hummus(q,l,id){
 let r=rng(id+536)
 q.pole(0,0,.755,.029,.124,chalk,M.STONE,.153,12)
 q.pole(0,0,.784,.033,.153,0xfff7e9,M.STONE,.164,12)
 q.pole(0,0,.814,.007,.149,0xe0b881,M.MATTE,.148,13)
 q.pole(0,0,.821,.008,.086,0xe3a331,M.MATTE,.091,12)
 for(let i=0;i<17;i++){
  let v=i*TAU/17,r1=r.b(.073,.122)
  q.ball(cos(v)*r1,.831,sin(v)*r1,.011,i%4===0?red:i%3?0xf8d074:0x65712e,M.MATTE,.007,.014,5)
 }
 q.pole(0,.328,.758,.063,.096,teak,M.MAPLE,.137,10)
 for(let j=0;j<4;j++){
  let f=q.sub(0,.328,j*1.601)
  f.b.tri(f.p(-.085,.863,-.014),f.p(.081,.861,-.026),f.p(.013,.923,-.141),j%2?0xe8b25c:0xebb977,M.MATTE)
  f.pipe([-.082,.863,-.014],[.081,.861,-.026],.012,0xc49454,M.FABRIC,.012,6)
 }
 q.pole(0,-.328,.782,.027,.088,chalk,M.STONE,.122)
 for(let i=0;i<4;i++)q.ball(.054*cos(i*1.57),.831,-.325+.059*sin(i*1.57),.04,id%2?0x8f6531:0x65913a,M.MATTE,.034,.04,6)
}
export function patios271(b,_,l){
 if(l)curbSeats(b,
  (q,id)=>id<5?diningTable(q,l,id,false,false,hummus):curbTable(q,id,l),
  (p,id,s,k)=>id<5?timber(p,l):curbChair(p,l,id,s,k))
 for(let i of [0,1])pavilion(b,l,i)
}
