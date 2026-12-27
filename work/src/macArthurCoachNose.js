import {M,pi,TAU,abs,cos,sin,mix,clamp,max,min} from './palette.js'
import {normal,sub,mul} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {body,glass,ink,ivory,silver,deep,blue,red,cardinal,grey,display} from './macArthurCoachPaint.js'
const black=0x191e25,chrome=0xcad1d3,avert=0xa6261d,orange=0xee8629
function mirror(f,l,s,card){
 const x=s*1.178
 f.box(x,2.428,-.201,.202,.11,.146,black,M.METAL)
 f.pipe([x,2.436,-.202],[s*1.519,2.458,.019],.038,black,M.METAL,.037,l?7:4)
 f.pipe([s*1.519,2.457,.019],[s*1.531,2.324,.113],.037,black,M.METAL,.036,l?7:4)
 let q=f.sub(s*1.519,.111,-.189*s)
 q.box(0,2.163,0,.179,.416,.099,black,M.METAL)
 if(l){
  q.ball(0,2.366,.001,.09,black,M.METAL,.065,.052,8)
  q.ball(0,1.954,.001,.09,black,M.METAL,.053,.052,8)
  let m=q.sub(0,-.053,pi)
  m.front(0,2.213,0,.15,.273,0x95a2a3,M.CHROME)
  m.front(0,2.014,0,.145,.087,0x74818d,M.CHROME)
  if(!card)q.front(0,2.246,.051,.141,.03,orange,60)
 }
}
function rack(f,l){
 const r=0x69717b,t=0x3f4a52
 f.box(0,.497,.042,.44,.183,.106,black,M.METAL)
 for(let s of [-1,1]){
  f.pipe([s*.193,.394,.098],[s*.581,.797,.107],.023,r,M.METAL)
  f.pipe([s*.191,.388,.104],[s*.191,.822,.107],.017,t,M.METAL)
  f.pipe([s*.69,.751,.094],[s*.69,.837,.091],.021,r,M.METAL)
  if(l){
   f.beam([s*.691,.828,.097],[s*.617,.919,.129],.032,.033,r,M.METAL)
   f.pipe([s*.631,.919,.129],[s*.614,.653,.129],.014,t,M.METAL)
   f.pipe([s*.111,.64,.108],[s*.67,.633,.108],.015,r,M.METAL)
   f.box(s*.214,.463,.149,.035,.148,.053,0x384047,M.METAL)
   f.disk(s*.218,.471,.177,.012,.012,chrome,M.CHROME,8)
  }
 }
 f.pipe([-.722,.817,.105],[.722,.817,.105],.021,grey,M.METAL)
 f.pipe([-.697,.754,.105],[.697,.754,.105],.02,grey,M.METAL)
 f.pipe([-.476,.525,.13],[.476,.525,.13],.018,r,M.METAL)
 if(l){
  f.box(0,.835,.143,.178,.043,.042,0xe9b440,M.METAL)
  f.box(0,.866,.139,.036,.084,.037,r,M.METAL)
 }
}
function windshieldWipers(q,l,s){
 const x=.451*s
 const c=0x262d31,t=[x-.351,1.945,-.071-abs(x-.351)*.117]
 q.pipe([x,1.001,-.021],[x-.149,1.529,-.047],.014,c,M.METAL,.014,5)
 q.pipe([x+.104,1.015,-.024],[x-.104,1.529,-.061],.009,c,M.METAL,.009,5)
 q.beam([x+.047,1.156,-.027],t,.037,.023,c,M.METAL)
 if(l>1){
  q.ball(x,1.017,-.021,.039,c,M.METAL,.032,.029,7)
  q.pipe([x-.146,1.521,-.051],[x-.066,1.495,-.069],.019,0x434b4d,M.METAL,.018,6)
 }
}
function headlight(q,l,s,sam,card){
 let u=q.sub(s*1.011,-.128,-s*.216)
 if(card||sam){
  // Dark teardrop recess above the narrow body-colour bumper.
  u.ball(0,.633,-.023,.246,0x262b30,M.METAL,.139,.063,l?12:6)
  u.beam([s*.086,.697,.001],[s*.151,.762,.001],.063,.033,0x353e42,M.METAL)
  u.disk(.126*s,.655,.045,.032,.059,orange,60,7)
  u.disk(.02*s,.632,.049,.094,.082,grey,M.CHROME,11)
  u.disk(.018*s,.633,.053,.067,.063,0xd1d6d4,60,13)
  u.disk(-.094*s,.611,.049,.038,.046,0xe7ddc4,60,10)
  if(l)u.front(0,.538,.031,.281,.024,0xf1ddc3,60)
 }else{
  u.disk(.078*s,.724,.054,.066,.076,chrome,M.CHROME,9)
  u.disk(.078*s,.724,.059,.048,.052,0xe0e0d9,60,9)
  u.disk(-.071*s,.716,.054,.051,.053,0xe3decf,60,9)
  u.front(.121*s,.877,.043,.084,.054,orange,60)
 }
}
function curveRows(f,o,l){
 // y, centre depth, clear half-width, corner setback, material, colour.
 // Dense samples at the shoulder retain the curved sweep of the glazing.
 const {card,sam,rapid,low,top}=o
 const mask=rapid?.631:.995
 const rows=[
  [.211,-.119,1.136,.362,body,low],
  [.248,-.037,1.227,.409,body,low],
  [.377,-.019,1.253,.408,body,low],
  [.511,-.043,1.273,.407,body,card?ivory:sam?red:blue],
  [mask,-.067,1.278,.402,body,rapid?blue:ivory],
  [mask+.017,-.048,1.279,.419,M.METAL,ink],
  [1.105,-.065,1.28,.405,M.METAL,ink],
  [2.077,rapid?-.168:-.106,1.28,rapid?.324:.379,glass,0x37566d],
  [2.457,rapid?-.261:-.146,1.27,rapid?.258:.351,glass,0x344960],
  [2.742,rapid?-.354:-.185,1.253,rapid?.213:.322,glass,0x1c2737],
  [2.801,rapid?-.386:-.221,1.248,rapid?.209:.307,M.METAL,black],
  [2.989,rapid?-.487:-.312,1.204,rapid?.148:.234,body,top],
  [3.126,rapid?-.602:-.441,1.161,.128,body,top]
 ]
 const knots=l?[-1,-.989,-.96,-.906,-.804,-.65,-.407,-.194,0,.194,.407,.65,.804,.906,.96,.989,1]:
  [-1,-.971,-.861,-.55,0,.55,.861,.971,1]
 const lattice=rows.map(([y,z,w,t])=>knots.map(k=>f.p(k*w,y,z-t*(.27*k*k+.73*abs(k)**11))))
 const b=f.b
 const n=knots.length
 for(let i=1;i<rows.length;i++){
  const [,,,,m,c]=rows[i]
  const emit=(I,j)=>{
   const p=lattice[I][j]
   const s=normal(sub(lattice[I][min(j+1,n-1)],lattice[I][max(j-1,0)]),
    sub(lattice[min(rows.length-1,I+1)][j],lattice[max(0,I-1)][j]))
   return b.vert(p,s,c,m,j/n,I/rows.length,1)
  }
  b.space(n*2,(n-1)*6)
  for(let j=0;j<n;j++){
   const a=emit(i-1,j),b1=emit(i,j)
   if(j>0){b.idx(a-2,a,b1);b.idx(a-2,b1,b1-2)}
  }
  for(let s of [-1,1]){
   const j=s<0?0:knots.length-1
   const a=lattice[i-1][j],A=lattice[i][j],b1=f.p(s*1.283,rows[i-1][0],-.74),B=f.p(s*1.283,rows[i][0],-.74)
   if(s<0)b.quad(a,A,B,b1,c,m)
   else b.quad(b1,B,A,a,c,m)
  }
 }
}
export function coachNose(f,l,o){
 const {label,rapid,sam,card,top}=o
 const q=f.sub(0,o.len/2)
 const b=f.b,start=b.vi
 curveRows(q,o,l)
 if(o.cabin){
  for(let j=start;j<b.vi;j++)if(b.n[j*4+3]===glass){
   b.n[j*4+3]=78
   b.c[j*4]=101;b.c[j*4+1]=255;b.c[j*4+2]=0
   b.v[j*5+3]=-3
  }
  q.box(0,2.385,-.252,2.193,.099,.154,ink,M.METAL)
  for(let s of [-1,1]){
   q.box(s*1.245,1.777,-.594,.086,1.423,.198,ink,M.METAL)
   q.beam([s*1.119,1.06,-.199],[s*1.098,2.474,-.248],.069,.109,ink,M.METAL)
  }
 }
 const z=rapid?-.224:-.121
 // A recessed black compass box floats just forward of the crown curve.
 q.box(0,2.59,z-.091,2.02,.333,.178,black,M.METAL)
 display(q,0,2.594,z+.006,1.953,.306,label,l)
 const bumper=card?ivory:rapid?blue:ink
 q.box(0,.341,-.109,1.984,.178,.227,bumper,body)
 q.box(0,.249,-.086,2.186,.059,.145,ink,M.MATTE)
 if(l)q.box(0,.429,-.075,1.971,.027,.155,card?ivory:grey,M.METAL)
 for(let s of [-1,1]){
  q.beam([s*.974,.341,-.102],[s*1.175,.341,-.181],.179,.208,bumper,body)
  q.beam([s*1.163,.341,-.172],[s*1.232,.341,-.345],.174,.112,bumper,body)
  mirror(q,l,s,card)
  headlight(q,l,s,sam,card)
  if(l)windshieldWipers(q,l,s)
  q.disk(.176*s,2.925,rapid?-.44:-.257,.043,.025,orange,60,8)
  q.disk(1.056*s,2.849,rapid?-.435:-.291,.059,.034,orange,60,8)
  if(sam||card){
   const x=1.126*s
   q.beam([x,.734,-.146],[s*.492,.834,-.077],.057,.018,sam?red:grey,body)
  }
 }
 q.disk(0,2.925,rapid?-.44:-.256,.044,.026,orange,60,8)
 if(l){
  sign(q,0,card||sam?.921:.935,-.036,.969,.146,card?'Marguerite':rapid?'VTA':sam?'samTrans':'VTA',card?cardinal:sam?deep:ivory,'Sans',742,1)
  if(card)sign(q,0,.525,-.021,.873,.112,'FREE SHUTTLE',cardinal,'Sans',702,2)
  if(!card&&!sam)q.front(0,.596,-.032,1.224,.023,silver,body)
  q.front(.865,.368,.009,.322,.157,0xe1dcc9)
  sign(q,.865,.371,.013,.279,.087,card?'STANFORD':sam?'PENINSULA':'SANTA CLARA',deep,'Narrow',701,1)
 }
 rack(q,l)
}

