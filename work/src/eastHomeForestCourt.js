import {unit,segment} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {pair,border} from './eastHomeParts.js'
import {boxDoor,rail} from './eastHomeModern.js'
import {parkKip} from './eastHomeKipling.js'
import {tuft,bush} from './garden.js'

const h=pi/2,metal=0x4e4134,stone=0x9f9585,dust=0xb5ae9e,coal=0x39342c
const ochre=0xc0ad94,patina=0x67765f,gate=0xa08b70
const dune=0xd9c9b2,linen=0xeee3d0,trim=0x7a5d45,olive=0x819157
const steel=0x766e60,brass=0xb69359,leaf=0x56713b,rust=0xa54531
const sage=0x97a282,fern=0x4e6125,lantern=0xffdea7
const red=0xb84742,brown=0x654331,birch=0xe4d7bd
const guestCar=[622.542,298.201,.026,3,0xb9bcbd,.238]
export const courtyardCars=[guestCar]

// The upper parking court and sharply lower garage aisle are both
// open to the sky. An outside stair between 550 and 564 leads up again
// to the shared pedestrian garden behind them. Heights in metres.
const W=614.073,MID=619.079,E=639.99,B=304.876,H=312.381
const L=625.061,R=628.576,T=319.293
const street=291.731,deck=296.982,oakTone=0xab987f,concreteTone=0xc8bcab
const base=-2.128,top=.149
function lerp(a,b,t){return a+(b-a)*t}
function ramp(z){return lerp(.144,base,(z-street)/(B-street))}
function guest(z){
 if(z<deck)return lerp(.145,.236,(z-street)/(deck-street))
 if(z<299.091)return .236
 return lerp(.236,.44,(z-299.091)/(B-299.091))
}
function steps(z){
 if(z<=H)return base
 if(z<314.317)return lerp(base,-1.055,(z-H)/(314.317-H))
 if(z<315.894)return -1.055
 return lerp(-1.055,top,(z-315.894)/(T-315.894))
}
export function eastHeight(x,z){
 if(x<W||x>E||z<street||z>T)return null
 if(z<B){
  if(x<MID)return ramp(z)
  if(z>=deck||(x>=625.106&&x<=634.293))return guest(z)
  return null
 }
 if(z<=H)return base
 if(x>L&&x<R)return steps(z)
 return null
}


// Keep the sidewalk continuous. The ramp between the trees turns
// left into a second, lower court. Fifteen steps in two flights
// return to the level of the private garden. There is no hole
// through the public walk or the area under either stair wall.
export function installForestCourt(d){
 const duplex=d.b.find(r=>r[0]===55865)
 if(!duplex)return
 let A=-1,C=-1
 d.s?.forEach(([k,p,...holes],i)=>{
  if(k!==0||holes.length||p[0]!==608||d.cutwalk?.[i])return
  if(p[3]===304&&p[5]===304&&p[4]>E)A=i
  if(p[1]===304&&p.at(-1)===304&&p.at(-2)>E)C=i
 })
 if(A<0||C<0)throw Error('Forest court pavement does not match the surveyed grass cells')
 const a=d.s[A][1].slice(),b=d.s[C][1].slice()
 a.splice(4,0,W,304,W,street,MID,street,MID,304)
 b.push(MID,304,MID,B,E,B,E,H,R,H,R,T,L,T,L,H,W,H,W,304)
 d.cutwalk??={}
 d.cutwalk[A]=[[0,a]]
 d.cutwalk[C]=[[0,b]]
 // One extracted crown spans the entrance and the palm. The
 // curbside photo and orthophoto distinguish both crowns.
 let t=d.t.find(t=>t[0]===615.88&&t[1]===293.04)
 if(t){
  t[0]=613.542
  t[1]=293.022
  t[8][2]=-71
  t[8][3]=3
 }
 d.t.push([620.717,294.173,7,10.821,4.024,.681,3,0,[7,16,-5,3,4,11,-2],'Phoenix canariensis'])
 // The gap at the top of the cut is clear. The two small trees
 // sit outboard, beside the steps and on the western patio.
 t=d.t.find(t=>t[0]===625.22&&t[1]===320.36)
 if(t){t[0]=624.833;t[1]=320.622}
 t=d.t.find(t=>t[0]===626.25&&t[1]===330.25)
 if(t){t[0]=624.419;t[1]=330.686}
}
function plane(q,x,z,X,Z,y,Y,c,m=M.CONCRETE){
 q.b.quad(q.p(x,y,z),q.p(x,Y,Z),q.p(X,Y,Z),q.p(X,y,z),c,m,unit(0,Z-z,y-Y),[0,0,(Z-z)*.43,(X-x)*.43])
}
function wall(q,l,x,z,X,Z,lo,hi,c=gate,guard=true){
 const f=segment(q.b,x,z,X,Z),w=f.len
 f.box(0,(lo+hi)/2,0,w+.198,hi-lo,.181,c,M.STUCCO,31)
 f.box(0,hi-.039,0,w+.247,.089,.234,tint(c,1.143),M.CONCRETE,31)
 if(guard)rail(f,l,w+.117,hi,.772,metal,6)
 if(!l)return
 const n=Math.ceil(w/2.839)
 for(let i=1;i<n;i++){
  let u=w*(i/n-.5)
  f.box(u,(lo+hi)/2,0,.023,hi-lo,.19,tint(c,.781),M.CONCRETE)
 }
}
function sectional(q,l,w,shade){
 // Recessed paired leaves with the soft band of light coming
 // off the overhang. The storage doors use a battened front.
 q.box(0,1.17,.106,w+.061,2.296,.251,coal,M.METAL,31)
 for(let k of pair){
  q.box(k*w/2,1.183,.257,.116,2.366,.281,trim,M.PLANK,31)
  q.box(k*w/2,.208,.311,.157,.416,.256,dust,M.CONCRETE,31)
 }
 q.box(0,2.303,.234,w+.263,.182,.361,trim,M.PLANK,31)
 q.box(0,1.076,.228,w-.041,2.149,.187,shade,M.PLANK,31)
 if(!l)return
 for(let j=0;j<5;j++){
  let y=.243+j*.419
  q.box(0,y,.331,w-.141,.406,.031,tint(shade,.911+j*.016),M.PLANK,29)
  if(l===2)for(let k of pair)q.box(k*w*.237,y,.351,w*.437,.304,.012,tint(shade,1.035+j*.016),M.PLANK,29)
 }
 q.box(0,.901,.379,.339,.043,.049,steel,M.METAL)
 q.box(0,2.327,.465,.452,.074,.194,coal,M.METAL)
 q.box(0,2.301,.489,.327,.054,.176,lantern,M.GLOW,31)
}
function stairFlight(q,l,x,X,z,Z,y,Y,n){
 const r=(Y-y)/n,d=(Z-z)/n
 for(let i=0;i<n;i++){
  let u=y+r*i
  q.box((x+X)*.5,u-.057+r*.54,z+d*(i+.5),X-x,.153,d+.004,stone,M.CONCRETE)
  q.box((x+X)*.5,u-.038+r*.542,z+d*i,X-x+.015,.029,.076,linen,M.CONCRETE,31)
  q.box((x+X)*.5,u-r*.094,z+d*i,X-x,r+.058,.019,stone,M.CONCRETE,31)
 }
 for(let s of [x+.195,X-.195]){
  q.beam([s,y+.949,z],[s,Y+.949,Z],.056,.058,brass,M.METAL)
  if(l)for(let j of [.015,.527,.984])q.pole(s,lerp(z,Z,j),lerp(y,Y,j)-.061,1.028,.031,brass,M.METAL,.029,7)
 }
}
function lowerCourt(q,l){
 const z=H
 q.flat((W+E)/2,base,(B+H)/2,E-W+.162,H-B+.191,stone,M.CONCRETE)
 plane(q,W-.033,street,MID+.041,B,.144,base,dust)
 const Rng=rng(5508)
 for(let s of [W,MID]){
  wall(q,l,s,street+.022,s,B,base-.341,.572,dust)
  let x=s+(s===W?.103:-.103)
  if(l)for(let j of [293.073,296.374,299.768,303.139]){
   let h=ramp(j)+.447
   q.box(x,h,j,.098,.147,.319,steel,M.METAL)
   q.box(x+(s===W?.034:-.034),h,j,.058,.069,.25,lantern,M.GLOW)
  }
 }
 wall(q,l,W,B,W,H,base-.287,.938,dune)
 wall(q,l,E,B,E,H,base-.285,.719,dune)
 wall(q,l,W,H,L,H,base-.244,.541,ochre,false)
 wall(q,l,R,H,E,H,base-.251,.648,ochre,false)
 wall(q,l,MID,B,E,B,base-.225,.692,ochre)
 // Six garage doors under the raised guest parking, and one
 // attached garage beneath each front home.
 for(let j=0;j<6;j++){
  let x=MID+1.731+j*3.475
  sectional(q.sub(x,B+.101,0,base),l,3.062,j%3===0?oakTone:gate)
 }
 const west=q.sub(619.937,311.187,pi,base)
 q.box(619.823,-.716,311.781,10.477,2.863,1.296,ochre,M.STUCCO)
 q.box(619.822,.419,310.914,10.556,.411,.553,birch,M.STUCCO)
 sectional(west.sub(.364,.042),l,3.396,brown)
 boxDoor(west.sub(-3.161,.087),l,patina)
 let east=q.sub(635.2,311.837,pi,base)
 q.box(634.353,-.744,312.152,11.785,2.883,.775,dune,M.STUCCO)
 sectional(east.sub(-.543,.132),l,3.361,gate)
 boxDoor(east.sub(2.135,.132),l,patina)
 q.box(634.275,.619,311.715,11.677,.318,.586,birch,M.STUCCO)
 for(let x of [L,R]){
  wall(q,l,x,H,x,T-.19,base-.12,.408,dune)
  wall(q,l,x,311.202,x,H,base-.174,.532,ochre,false)
  q.box(x,.34,311.197,.394,.499,.356,gate,M.STUCCO)
  q.box(x,.67,311.197,.249,.287,.249,lantern,M.GLOW)
  q.box(x,.869,311.197,.364,.092,.364,metal,M.METAL)
 }
 stairFlight(q,l,L,R,z,314.317,base,-1.055,7)
 q.flat((L+R)*.5,-1.055,315.108,R-L+.043,1.618,dust,M.CONCRETE)
 stairFlight(q,l,L,R,315.894,T,-1.055,top,8)
 for(let x of [L+.195,R-.195])q.box(x,-.106,315.106,.053,.054,1.608,brass,M.METAL)
 if(!l)return
 // Drain grates across the two breaks in grade, seams and the
 // reflector stripes on the retaining wall at the outside turn.
 for(let z of [292.117,304.543]){
  const y=ramp(z)
  q.box((W+MID)/2,y+.001,z,MID-W-.112,.027,.183,coal,M.METAL)
  let n=l===2?53:24
  for(let i=0;i<n;i++)q.box(W+.143+(MID-W-.274)*i/(n-1),y+.021,z,.037,.023,.176,steel,M.METAL,31)
 }
 for(let j=0;j<11;j++){
  let z=293.094+j*1.023
  q.box((W+MID)/2,ramp(z)+.004,z,MID-W-.209,.013,.021,steel,M.CONCRETE)
 }
 for(let j=0;j<7;j++)q.flat(W+3.134+3.554*j,base+.006,(B+H)/2,.019,H-B,steel,M.CONCRETE)
 // Two rows of locks tucked into the lower stair's retaining wall.
 const letters=q.sub(625.219,311.876,-h,base)
 letters.box(0,1.428,-.123,1.373,.821,.187,metal,M.METAL)
 for(let j=0;j<8;j++){
  let u=(j%4-1.5)*.326,y=1.244+Math.floor(j/4)*.368
  letters.box(u,y,.012,.307,.345,.083,gate,M.METAL)
  letters.front(u,y+.061,.056,.229,.024,coal)
  letters.disk(u-.087,y-.075,.063,.021,.021,brass,M.METAL,7)
  letters.front(u+.034,y-.071,.059,.11,.036,dune)
 }
 for(let j=0;j<18;j++)q.box(614.407+j*.219,-1.463,H-.123,.168,.113,.073,j%2?linen:rust,M.METAL,31)
 for(let x of [618.22,624.977,631.933,639.214]){
  let z=Rng.b(306.415,309.541)
  q.flat(x,base+.009,z,.473,.489,steel,M.METAL)
  for(let j=0;j<6;j++)q.flat(x+(j-2.5)*.068,base+.015,z,.029,.446,coal,M.METAL)
 }
}
function invite(q,l,x,z,heading){
 let f=q.sub(x,z,heading)
 for(let s of pair){
  f.box(s*.736,.889,0,.087,1.542,.087,metal,M.METAL,31)
  f.box(s*.738,.243,0,.168,.253,.165,stone,M.CONCRETE,31)
 }
 f.box(0,1.299,.024,1.719,.729,.158,gate,M.PLANK)
 f.box(0,1.311,.102,1.628,.631,.079,coal,M.PLANK,29)
 f.box(0,1.689,0,1.831,.091,.266,trim,M.PLANK)
 if(!l)return
 sign(f,0,1.394,.156,1.428,.208,'550 – 564',linen,'Serif',703,5)
 sign(f,0,1.146,.156,1.237,.129,'FOREST AVENUE',linen,'Sans',562,4)
}
function upperCourt(q,l){
 const x=625.106,X=634.293
 plane(q,x-.124,street-.137,X+.104,deck+.113,.142,.236,dust)
 q.flat((MID+E)*.5,.236,(deck+299.091)*.5,E-MID,299.091-deck+.027,dust,M.CONCRETE)
 plane(q,MID,299.08,E,B,.236,.44,dust)
 for(let s of [MID,E]){
  let u=s===MID?1:-1
  if(s===E)wall(q,l,s,deck,s,B,.043,.65,dune)
  // Low masonry parallel to the dark strips at the deck entrance.
  q.box(s+u*3.065,.392,deck,6.183,.459,.146,dune,M.STUCCO,31)
  q.box(s+u*3.063,.658,deck,6.232,.086,.231,birch,M.CONCRETE)
  q.box(s+u*6.111,.644,deck,.286,1.148,.295,gate,M.STUCCO)
  q.box(s+u*6.111,1.234,deck,.352,.101,.352,linen,M.CONCRETE,31)
  for(let z of [299.456,302.118]){
   let y=guest(z)
   q.box(s+u*.653,y+.086,z,.213,.134,1.793,concreteTone,M.CONCRETE,31)
  }
 }
 const a=625.113,b=633.976
 for(let [x,X] of [[619.223,a],[b,639.846]]){
  q.flat((x+X)/2,.245,298.991,X-x,.071,linen,M.CONCRETE)
  for(let z of [299.57,302.123,304.563])q.beam([x,guest(z)+.009,z],[X,guest(z)+.009,z],.016,.078,linen,M.CONCRETE)
 }
 q.flat((MID+x)/2,.117,(street+deck)/2,x-MID,deck-street,0x796047,M.SOIL)
 q.flat((X+E)/2,.118,(street+deck)/2,E-X,deck-street,0x7b6843,M.SOIL)
 border(q.sub(621.797,296.398),l,5.399,1.008,1.241,leaf,0,5501,true)
 border(q.sub(636.982,296.431),l,5.188,.913,1.331,fern,0,5502,true)
 border(q.sub(640.651,301.372,h),l,6.775,.979,1.408,leaf,0,5503,true)
 invite(q,l,623.632,293.234,pi+.027)
 if(!l)return
 const r=rng(55052)
 for(let x of [625.143,634.131])q.box(x,.203,294.211,.151,.146,5.313,dune,M.CONCRETE,31)
 for(let j=0;j<17;j++){
  let x=j<9?r.b(619.993,624.283):r.b(634.818,638.871)
  let z=r.b(292.023,295.856)
  bush(q,x,.135,z,r.b(.311,.634),r.b(.337,.883),r.pick([olive,leaf,fern]),r,l,r()>.67?red:0)
 }
 for(let j=0;j<36;j++){
  let x=j<18?r.b(619.224,624.867):r.b(634.532,639.551)
  tuft(q,x,.127,r.b(292.147,295.736),r.b(.201,.483),r.b(.364,.725),r.pick([sage,olive,leaf]),r)
 }
 for(let j=0;j<3;j++){
  let z=292.42+j*1.528
  q.box((x+X)/2,guest(z)+.008,z,X-x,.014,.022,stone,M.CONCRETE)
 }
}
export function forestParking(q,l,nav){
 if(nav){
  let wall=(x,z,X,Z)=>nav.wall(x,z,X,Z,.148)
  wall(W,street,W,H)
  wall(MID,street,MID,B)
  wall(MID,B,E,B)
  wall(E,deck,E,H)
  wall(MID,deck,625.22,deck)
  wall(633.855,deck,E,deck)
  wall(W,310.548,L,310.548)
  wall(R,311.364,E,311.364)
  wall(L,310.61,L,T-.061)
  wall(R,311.401,R,T-.061)
  nav.rect(q,623.605,293.208,1.817,.214,.068)
  nav.rect(q,640.702,301.197,.979,6.685,.066)
  parkKip(nav,guestCar)
  return
 }
 upperCourt(q,l)
 lowerCourt(q,l)
 q.flat(642.015,.143,305.301,1.368,26.951,stone,M.CONCRETE)
}

