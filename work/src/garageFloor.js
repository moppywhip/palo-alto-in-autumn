// The KEEN fitting floor, University end first. Catalogue samples have
// side profiles on alternating pegs. The boxes above are pairs in stock.
import {M,pi,rng,tint,round} from './palette.js'
import {sign} from './atlas.js'
import {glazing,tablet} from './display.js'
import {garage,displayWindow,shoeGrids,pods} from './garagePlan.js'
import {shoe,displayShoe,keenMark} from './keenFootwear.js'
import {ceiling278,recycled278} from './garageSalvage.js'
const metal=0x3a3633,honey=0xb27e49,paper=0xf1e6cc,chalk=0xe9dfca,tag=0xe8ae33
const colors=[0x87704c,0x395250,0x344538,0x782d21,0xe39925,0x404e5b]
function stock(q,l,k){
 q.box(0,.069,0,.303,.138,.213,0x977248,M.MATTE)
 q.box(0,.135,0,.316,.034,.226,k%3===1?0x513c27:0x38453a,M.MATTE)
 if(l===2){
  q.front(.085,.069,.107,.111,.061,paper)
  q.front(.076,.061,.108,.07,.021,0x625647)
  sign(q,-.063,.064,.108,.123,.041,keenMark())
 }
}
function wallShoes(q,l,w,k){
 const R=rng(148*k+57)
 const n=round((w-.18)/.485),a=(w-.164)/n
 if(k===2)q.front(0,1.451,.019,w,2.883,0xe8d8be,M.EGGSHELL)
 for(let i=0;i<=n;i++){
  let u=a*(i-n*.5)
  q.box(u,1.443,.107,.031,2.916,.126,metal,M.METAL)
  if(l===2){
   q.box(u+.042,1.37,.044,.075,2.262,.009,0x625a4e,M.METAL)
   for(let j=0;j<14;j++)q.front(u+.053,.36+j*.159,.051,.024,.078,0xb6a280,M.METAL)
  }
  if(i===n||!l)continue
  for(let j=0;j<5;j++){
   let x=u+.5*a,y=.368+j*.443+.123*(i%2)
   q.box(x,y,.231,a-.016,.037,.303,tint(honey,1.14-R()*.315),M.PLANK)
   q.box(x-.16,y-.04,.203,.036,.057,.194,metal,M.METAL)
   if(j>1&&i%4===3&&l===2){
    q.front(x,y-.012,.385,.108,.043,paper,M.MATTE)
    q.front(x,y-.004,.387,.072,.006,0x524838,M.MATTE)
   }
   shoe(q.sub(x,.237,R.b(-.175,.281),y+.018),k,(2*i+j+2)%7,l)
  }
 }
 q.box(0,2.803,.202,w,.097,.44,metal,M.METAL)
 q.box(0,2.743,.387,w,.025,.023,0xffe2ab,M.GLOW)
 for(let j=0;j<Math.floor(w/.33);j++){
  const m=1+Math.floor(4*R())
  for(let a=0;a<m;a++)stock(q.sub(j*.33-w/2+.19,.254,R.b(-.105,.05),2.858+a*.154),l,j)
 }
}
// Recycled shipping crates, bound with blackened metal, on a dolly.
function crate(q,w,h,d,l){
 const n=Math.max(round(w/.152),3)
 q.box(0,h*.511,0,w-.041,h-.045,d-.047,0x59432e,M.MATTE)
 q.box(0,h-.029,0,w,.056,d,0xb98858,M.PLANK)
 for(let s of [-1,1]){
  for(let j=0;j<n;j++)q.box((j+.5-n/2)*w/n,h*.49,s*(d/2-.017),w/n-.008,h-.088,.036,tint(honey,.697+((j*3)%8)*.043),M.PLANK)
  for(let t of [-1,1]){
   let x=s*(w*.5-.069),z=t*(d*.5-.015)
   q.box(x,h*.5,z,.047,h+.008,.057,metal,M.METAL)
   if(l===2)for(let y of [.079,h-.082])q.disk(x,y,z+t*.032,.012,.012,0xa59377,M.CHROME,6)
  }
  q.box(0,.037,s*(d/2-.007),w,.067,.047,metal,M.METAL)
  q.box(s*(w/2-.017),h*.5,0,.033,h-.077,d-.053,0x926640,M.PLANK)
 }
}
function street(q,w,d,k,l){
 const h=[.513,.758,.516][k]
 crate(q,w,h,d,l)
 const m=.139
 q.box(0,h+.067,-.138,w*.798,m,d*.372,0x754f35,M.PLANK)
 for(let i=-1;i<=1;i++){
  displayShoe(q.sub(i*.454,.181,i*.174,h),l,k,k+i+3)
  shoe(q.sub(i*.401,-.143,.291,m+h),k,k+i+1,l,true)
 }
 let f=q.sub(0,-.206,0,h+m)
 f.pole(0,0,0,.517,.013,metal,M.METAL)
 f.box(0,.505,0,.565,.246,.019,0x292925)
 sign(f,0,.506,.011,.412,.138,keenMark())
}
function checkOut(f,l){
 const q=f.sub(-.371,-4.734,pi/2)
 // Store-facing worktop, till, wire basket and folded totes.
 crate(q,3.146,1.042,.675,l)
 q.box(0,1.062,0,3.213,.045,.728,0x704827,M.PLANK)
 sign(q,0,.614,.387,1.041,.334,keenMark())
 tablet(q,.517,-.031,1.087,l)
 const card=q.sub(.397,.238,pi,1.087)
 tablet(card,0,0,0,l,1)
 q.box(-.773,1.172,-.112,.311,.174,.325,0x45382e,M.METAL)
 q.box(-.774,1.265,-.045,.184,.025,.103,paper,M.MATTE)
 for(let j=0;j<4;j++)q.box(-1.194,1.111+j*.045,.113,.296,.043,.331,colors[(j+2)%6],M.FABRIC)
 let end=f.sub(.523,-3.128)
 crate(end,.927,.978,.934,l)
 for(let j=0;j<2;j++){
  let a=end.sub(-.178+j*.412,.021,.231*j,.981)
  stock(a,l,j)
  displayShoe(a.sub(0,0,0,.154),l,1,j+1)
 }
 let v=f.sub(.698,-4.886,0)
 v.box(0,.636,0,.619,1.272,2.369,0x6f4d32,M.PLANK)
 for(let j=0;j<7;j++){
  const r=v.sub(-.081+(j%2)*.154,.791-.259*j,pi*.5,1.272)
  r.box(0,.21,0,.189,.42,.34,0xae8a5b,M.MATTE)
  r.pipe([0,.413,-.121],[0,.539,-.079],.008,0x684935,M.MATTE)
  r.pipe([0,.539,-.079],[0,.539,.079],.008,0x684935,M.MATTE)
  r.pipe([0,.539,.079],[0,.413,.121],.008,0x684935,M.MATTE)
  sign(r,0,.213,.172,.128,.052,keenMark())
 }
 for(let [x,d] of pods)f.pole(x,-d,.006,3.917,.128,tag,M.METAL,.126,14)
}
// Rows of carded socks, two folded socks to a clip. The try-on
// samples fit over the row of wood feet above the hooks.
function hosiery(q,l){
 crate(q,1.927,.619,.827,l)
 for(let s of [-1,1])q.pole(.838*s,-.163,.609,1.67,.037,metal,M.METAL)
 q.box(0,1.291,-.214,1.738,1.452,.106,0x735439,M.PLANK)
 q.box(0,2.165,-.158,1.943,.051,.346,metal,M.METAL)
 for(let j=0;j<3;j++){
  let h=1.996-.463*j
  q.box(0,h,-.087,1.799,.034,.046,metal,M.METAL)
  for(let i=0;i<9;i++){
   let p=q.sub((i-4)*.187,.151,.061*(i%3),h)
   p.pipe([0,0,-.229],[0,0,.067],.009,metal,M.METAL)
   p.box(0,-.207,0,.137,.316,.116,colors[(i+2*j)%6],M.FABRIC)
   p.box(0,-.073,0,.148,.116,.13,i<4?paper:0xb39068,M.MATTE)
   if(l===2){
    sign(p,0,-.077,.068,.107,.035,keenMark(),0x372f26)
    p.box(0,-.299,.059,.139,.031,.007,paper,M.FABRIC)
   }
  }
 }
 for(let j=0;j<4;j++){
  const f=q.sub((j-1.5)*.417,-.191,.357,2.196)
  f.pole(0,0,.04,.33,.071,colors[j+1],M.FABRIC,.069,11)
  f.pole(0,0,.354,.142,.071,0xc09968,M.PLANK,.063,10)
  f.ball(.066,.058,0,.151,colors[j+1],M.FABRIC,.059,.067)
 }
}
function desk278(q,l){
 crate(q,2.142,.76,.842,l)
 q.box(0,.819,0,2.181,.065,.861,0x705039,M.PLANK)
 for(let k=0;k<3;k++){
  const f=q.sub((k-1)*.648,-.047,.287*k,.851)
  stock(f,l,k)
  shoe(f.sub(0,-.002,0,.154),k,k+1,l,true)
 }
}
function backWall(f,l){
 let q=f.sub(0,-16.806)
 q.front(0,2.023,0,12.069,4.02,0x94735c,M.PLANK)
 if(!l)return
 for(let j=0;j<7;j++){
  let x=(j-3)*1.537
  const a=q.sub(x,.101)
  for(let s of [-1,1])a.pole(s*.734,.233,.023,2.526,.033,metal,M.METAL)
  for(let k=0;k<4&&j!==3;k++){
   const y=.124+k*.47
   a.box(0,y,.283,1.428,.061,.482,0xb89a71,M.PLANK)
   for(let b=-1;b<=1;b++){
    let u=a.sub(b*.405,.308,-.222*b,y+.031)
    if(j===0||j===6)shoe(u,k%3,3+b,l)
    else{
     stock(u,l,k);stock(u.sub(0,0,.024,.156),l,k+1)
    }
   }
  }
  a.box(0,2.073,.243,1.447,.034,.429,0x57412c,M.PLANK)
  a.front(0,2.05,.288,1.367,.05,0xffcb89,M.GLOW)
  if(j===3){
   a.box(0,1.115,.24,1.507,2.23,.543,0x744e2c,M.PLANK)
   a.front(0,1.224,.516,1.346,1.655,0xc29354,M.PLANK)
   a.box(-.48,1.146,.573,.042,.378,.096,chrome278,M.METAL)
  }
 }
 q.box(0,2.661,.201,5.825,.891,.314,0x45392e,M.PLANK)
 sign(q,-1.201,2.647,.364,2.279,.683,keenMark())
 sign(q,1.264,2.66,.365,2.079,.275,'PALO ALTO',chalk,'Sans',767,6)
}
const chrome278=0xa89174
function perimeter(f,l){
 for(let [i,[z,w]] of shoeGrids.entries()){
  const rail=i===2?f.sub(6.013,-z,pi/2):f.sub(-5.845,-z,-pi/2)
  wallShoes(rail,l,w,i)
 }
 // Western wall of the shop faces the two window racks.
 for(let [j,z] of [3.316,6.645].entries()){
  const q=f.sub(5.619,-z,pi/2)
  if(j===0){
   for(let i=-2;i<=2;i++){
    const p=q.sub(i*.604,.113,0),h=.316+(2-Math.abs(i))*.151
    crate(p,.596,h,.566,l)
    displayShoe(p.sub(0,0,pi+.284*i,h),l,i===0?0:1,i+3)
   }
  }else{
   const v=q.sub(-2.47,.376)
   for(let j=0;j<3;j++){
    const a=v.sub((j-1)*.61,0)
    a.box(0,.208,0,.588,.416,.971,tint(honey,.684+j*.167),M.PLANK)
    for(let i=-1;i<=1;i++){
     const h=.099+(j===1?.237:0)+.067*(i+1)
     a.box(0,.416+h/2,i*.311,.551,h,.306,honey,M.PLANK)
     displayShoe(a.sub(0,i*.311,pi-.452,.416+h),l,j,i+2)
    }
   }
   const u=q.sub(.339,.134)
   // Open bench and lockers between the window and the fitting seats.
   u.box(.351,.083,.004,2.999,.108,.489,metal,M.METAL)
   u.box(0,.409,.004,2.28,.076,.471,0x574534,M.PLANK)
   crate(u.sub(1.489,0),.669,.313,.455,l)
   shoe(u.sub(1.497,0,-.114,.314),1,5,l,true)
   for(let j=-2;j<=2;j++){
    const x=j*.431
    u.box(x,.187,0,.397,.372,.445,j===0?0x42423b:metal,M.METAL)
    u.box(x,.209,.227,.334,.281,.02,0x646360,M.METAL)
    u.box(x,.213,.251,.129,.056,.028,paper,M.METAL)
   }
  }
 }
 const v=f.sub(-5.521,-14.592,-pi/2)
 v.box(0,1.318,0,4.219,2.628,.26,0x715138,M.PLANK)
 for(let u of [-1.248,0,1.248]){
  crate(v.sub(u,.142),1.112,.655,.445,l)
  for(let k=0;k<3;k++){
   v.box(u,1.183+k*.472,.224,1.114,.043,.274,honey,M.PLANK)
   for(let j=0;j<2;j++)displayShoe(v.sub(u-.229+j*.462,.202,0,1.206+k*.472),l,k,2+j)
  }
 }
 hosiery(f.sub(4.246,-10.562,pi/2),l)
 const wall=f.sub(5.998,-3.426,pi/2)
 wall.box(0,1.842,0,3.152,3.52,.086,0x6b432c,M.PLANK)
 for(let i=0;i<3;i++){
  const t=wall.sub(i*.978-.978,.127)
  t.box(0,1.678,0,.907,1.388,.048,[0x44665f,0x995b31,0xbe9b65][i],M.METAL)
  for(let k=0;k<3;k++){
   t.box(0,1.126+k*.416,.156,.821,.036,.289,0xf1d3a5,M.PLANK)
   for(let j of [-1,1])shoe(t.sub(j*.201,.163,.18,1.147+k*.416),i,k+(j+1),l)
  }
 }
 sign(wall,0,2.832,.054,1.827,.54,keenMark())
 const display=f.sub(5.966,-6.832,pi/2)
 // Hanging pairs and their tags over the locker bench.
 display.box(0,1.963,0,3.13,2.214,.101,0x775238,M.PLANK)
 for(let i=-3;i<=3;i++)display.box(0,1.939+i*.279,.061,3.119,.255,.043,i%2?0xb1885a:0xa97442,M.PLANK)
 for(let x of [-1.041,-.342,.342,1.041])for(let y of [1.645,2.406]){
  const index=round(x*12+y*7+26)
  const v=display.sub(x,.144,0,y)
  v.box(0,0,0,.631,.039,.082,metal,M.METAL)
  const tag=colors[index%6]
  for(let d of [-1,1]){
   const t=v.sub(d*.116,.115,d*.024,-.191)
   t.pipe([0,.188,0],[0,.188,-.106],.013,metal,M.METAL)
   // The insole and tabs are visible inside the hanging sandals.
   t.ball(0,0,0,.071,metal,M.MATTE,.193,.036,10)
   t.ball(0,-.002,.029,.068,0xb99a70,M.MATTE,.184,.014,9)
   t.box(0,-.051,.062,.133,.084,.059,tag,M.FABRIC)
   t.beam([-.056,.123,.05],[.061,.064,.082],.041,.024,tag,M.FABRIC)
   t.beam([.051,.116,.042],[-.042,.062,.091],.027,.018,tint(tag,.72),M.FABRIC)
   if(l===2)t.front(0,-.052,.096,.047,.018,0xe4b144,M.FABRIC)
  }
  v.box(.242,-.104,.067,.088,.122,.01,paper,M.MATTE)
  if(l===2)sign(v,.242,-.087,.075,.081,.026,keenMark())
 }
 const mirror=f.sub(5.656,-10.611,pi/2)
 mirror.box(0,1.247,0,1.063,2.494,.131,0x724220,M.PLANK)
 mirror.front(0,1.289,.073,.966,2.259,0xf8f8f8,M.MIRROR)
}
export function garageRoom(b,l){
 const f=garage.frame(b)
 const w=garage.width,d=garage.depth,h=garage.ceiling
 f.flat(0,0,-d/2,w,d,0xac6a3e,M.STRIP_OAK)
 f.box(0,h,-d/2,w,.137,d,0x423833,M.MATTE)
 f.sub(w/2,-d*.5,pi/2).front(0,h/2,0,d,h,0xe1dacd,M.EGGSHELL)
 // Street wall, left-to-right from the lobby. Hinge positions match
 // the open space between these two copper-coloured sidelights.
 const x=garage.door
 garage.entrance(b,l)
 glazing(f,x,3.524,2.51,3.505,1,metal,l,-.176,0,.048)
 for(let s of [-1,1])glazing(f,x+s*1.395,.739,.045,2.498,1,metal,l,-.179,0,.054)
 sign(f,x,2.856,-.142,.496,.197,'278',chalk,'Sans',600,9)
 glazing(f,2.567,4.977,.083,3.491,1,metal,l,-.152,0,.066,.383)
 f.box(2.569,.041,-.166,4.978,.082,.302,metal,M.METAL)
 for(let [x,w] of [[-5.418,1.298],[-.586,1.318],[5.562,1.1]]){
  f.box(x,1.932,-.411,w,3.868,.089,0x563e2e,M.PLANK)
 }
 const west=f.sub(-w/2,-d/2,-pi/2)
 west.box(0,3.781,0,d,.559,.479,0x524135,M.PLANK)
 f.box(0,3.781,-.138,w,.539,.412,0x5d4934,M.PLANK)
 backWall(f,l)
 ceiling278(f,l)
 recycled278(f,l)
 if(!l)return
 for(let [x,d,w,z,k] of displayWindow)street(f.sub(x,-d),w,z,k,l)
 const end=f.sub(5.345,-1.037,pi/2)
 crate(end,1.159,.944,1.127,l)
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  const pair=end.sub((i-1)*.329,.163-.304*j,0,.946)
  stock(pair,l,i+j)
  if(!j)stock(pair.sub(0,0,.077,.156),l,i+j+1)
 }
 checkOut(f,l)
 perimeter(f,l)
 desk278(f.sub(.842,-7.171),l)
 const column=f.sub(-5.768,-6.366,-pi/2)
 column.box(0,1.556,0,1.103,3.128,.336,0xcdb292,M.PLANK)
 column.box(0,2.023,.202,.922,.662,.09,metal,M.METAL)
 column.front(0,2.02,.248,.84,.579,0x91b1b1,M.GLAZE)
 sign(column,0,2.04,.257,.491,.15,keenMark())
 for(let k=0;k<3;k++){
  column.box(0,.489+k*.377,.311,.938,.046,.331,honey,M.PLANK)
  for(let j of [-1,1])shoe(column.sub(j*.223,.368,-.18,.515+k*.377),k,k+j+1,l)
 }
 const bench=f.sub(-3.818,-5.937,pi/2)
 for(let j=0;j<3;j++){
  const x=(j-1)*.679
  bench.pipe([x-.331,.311,0],[x+.331,.311,0],.297,metal,M.METAL,.298,16)
  for(let i of [-1,1])bench.pipe([x+i*.268,.311,0],[x+i*.291,.311,0],.306,0x958775,M.METAL,.306,16)
  bench.box(x,.617,.039,.633,.061,.461,0x724326,M.PLANK)
 }
 desk278(f.sub(-2.813,-13.691,pi),l)
}
