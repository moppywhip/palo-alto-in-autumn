// Parklets in the block between Ramona and Bryant. The Local Union
// post spacing and pale edge beam follow the City HRB photo (fig. 14).
// Both installations are temporary. The cloth panels here are partly up.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {silver,iron,bronze} from './millwork.js'
import {diningTable,heater} from './terrace.js'
import {bush,greens} from './garden.js'

export const canopies=[[114.571,125.827],[128.811,145.129]]
const axis=-6.372,top=.152,d=2.423
const red=0xb43025,blue=0x2c7486,linen=0xcbbda6,coal=0x303130,ash=0x544c46,chalk=0xe6ded0
const walnut=0x705035,teak=0x955a36,copper=0xb6894b,glow=0xffc065,honey=0xffdba5
const patio=(b,j)=>new Frame(b,(canopies[j][0]+canopies[j][1])/2,axis,0,top)
export function patioWalls(g){
 canopies.forEach(([a,b],i)=>g.rect(patio(null,i),0,0,b-a,d,.042))
}
export function curbSeats(b,table,person){
 for(let n of [0,1]){
  const [L,R]=canopies[n],width=R-L
  for(let j=0;j<(n?7:5);j++){
   const id=n*5+j,B=(width-.207)/(n?7:5),v=patio(b,n).sub(B*(j-(n?3:2)),.167)
   table?.(v,id)
   for(let s of [-1,1])for(let k of [-1,1]){
    const p=v.sub(s*.611,k*.321,s*pi/2+.059*sin(1.37*id+k))
    person?.(p,id,s,k)
   }
  }
 }
}
function painted(q,l,id,s,k){
 let c=id<5?0x9e6944:(id%3===0?k>0:s>0)?red:blue
 const mat=id<5?M.PLANK:M.METAL
 q.box(0,.423,0,.412,.042,.394,c,mat)
 if(id<5){
  for(let i=0;i<3;i++)q.box(0,.697+i*.099,-.184,.417,.066,.044,c,mat)
 }else{
  q.box(0,.727,-.184,.094,.317,.031,c,M.METAL)
  q.box(0,.824,-.187,.398,.062,.038,c,M.METAL)
 }
 if(!l)return
 for(let j of [-1,1]){
  for(let h of [-1,1])q.beam([.206*h,.028,j*.207],[.14*h,.416,j*.139],.039,.039,c,mat)
  q.beam([.18*j,.419,-.16],[.169*j,id<5?.893:.819,-.192],.033,.038,c,mat)
  if(id>=5)q.beam([.178*j,.421,.077],[.168*j,.677,-.184],.028,.042,c,M.METAL)
  if(id>=5)q.box(.094*j,.446,0,.017,.0031,.225,tint(c,.43),M.MATTE)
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
 f.box(0,-.085,0,L,.162,d,ash,M.PLANK)
 if(l){
  let n=Math.floor(L/.213)
  for(let i=0;i<n;i++)f.box(((i+.5)/n-.5)*L,-.007,0,L/n-.006,.024,d,tint(walnut,r.b(.8,1.04)),M.MAPLE)
 }
 f.box(0,T,0,L+.179,.122,d+.127,j?chalk:ash,M.METAL)
 f.box(0,T-.081,0,L+.069,.062,d+.09,j?0x937253:0x79664b,M.PLANK)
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
    if(s<0||i===0||i===N-1){
     for(let h of [.227,.861])k.box(0,h,0,span,.043,.046,iron,M.METAL)
     if(l)for(let n=1;n<19;n++)k.box(span*(n/19-.5),.549,0,.014,.626,.019,iron,M.METAL)
    }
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
  if(i&&i<N&&j&&(i%2===1||i===4))heater(p.sub(0,-.709),l)
  if(j&&i<N){
   let mid=p.sub(span*.5,0)
   mid.pole(0,0,T-.595,.474,.006,coal,M.METAL)
   mid.pole(0,0,T-.638,.097,.036,copper,M.METAL)
   mid.ball(0,T-.699,0,.039,glow,M.GLOW,.083,.039)
   if(l)for(let k=0;k<5;k++){
    let t=TAU*k/5
    mid.pipe([.051*cos(t),T-.602,.051*sin(t)],[.124*cos(t),T-.753,.124*sin(t)],.01,copper,M.METAL,.009,4)
    mid.pipe([.124*cos(t),T-.753,.124*sin(t)],[0,T-.828,0],.008,copper,M.METAL,.008,4)
   }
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
function brunch(q,l,id){
 let r=rng(id*2372+47)
 q.box(0,.769,0,.231,.026,.612,0xf4ecdf,M.STONE)
 for(let d of [-1,1]){
  let f=q.sub(0,d*.069)
  for(let i=0;i<3;i++)f.box((i-1)*.048,.812,0,.055,.056,.119,i%2?oak:0xe3af48,M.MATTE)
  f.box(0,.855,0,.121,.024,.11,0x5c8232,M.MATTE)
  f.ball(.011,.88,0,.077,chalk,M.MATTE,.024,.064,8)
  f.ball(-.007,.901,0,.038,0xf3ab20,M.MATTE,.017,.036,8)
  for(let j=0;j<2;j++)f.box(-.08,.819,(.13+j*.061)*d,.09,.057,.023,r.pick([0x9d411c,0xb94f21,0x79712a]),M.MATTE)
 }
}
const oak=0xc89443
export function patios271(b,_,l){
 if(l)curbSeats(b,(q,id)=>diningTable(q,l,id,false,false,id<5?hummus:brunch), (p,id,s,k)=>painted(p,l,id,s,k))
 for(let i of [0,1])pavilion(b,l,i)
}

