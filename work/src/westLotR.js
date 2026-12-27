import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {paint,specs} from './motors.js'
// Lot R at 528 High. Deck outlines, the angle of the full-height
// northwest stair and the gap along 102 University follow the laser
// sections. The two vehicle doors do not line up across the structure.
const W=-161.349,E=-93.078,N=60.382,S=87.604
const L=-156.279,H=-97.821
const deck=[.155,3.422,6.704,10.016,13.337]
const rampX=-149.279,rampEnd=-123.473,rampZ=80.143
const sandstone=0xc09c83,face=0xd8bda5,russet=0x927059
const inset=0x766857,sill=0x8a7d6b,zinc=0x7f8684,mesh=0x767973,gun=0x434746
const dark=0x2e3131,block=0x898477,navy=0x2e638a,white=0xf6f3ea,ochre=0xf5b948
const road=0x927d6e,flora=0x69844b
const xA=-158.734,zA=62.946
const carList=[]
// Keep the ramp, door paths and lift lobby clear. Individual stalls are
// shared by the pavement markings and the active vehicle instances.
const rows=[
 // First bay midpoint, in-row spacing, count, angle, levels
 [-153.963,63.63,2.603,16,-pi/2,31],
 [-145.27,76.562,2.629,8,pi/2,31],
 [-114.441,76.562,2.629,4,pi/2,15],
 [-102.667,63.66,2.572,2,-pi/2,31],
 [-158.123,67.498,2.623,2,pi,14],
 [-158.117,81.386,2.61,2,pi,14],
 [-96.267,67.648,2.52,4,0,14]
]
function bays(visit){
 for(let [i,[x,z,d,n,a,m]] of rows.entries())for(let k=0;k<=4;k++)if(m&1<<k){
  for(let j=0;j<n;j++){
   let q=new Frame(null,x+(a%pi?j*d:0),z+(a%pi?0:j*d),a,deck[k])
   visit(q,i,j,k,d,n)
  }
 }
}
bays((q,i,j,k)=>{
 const R=rng(q.x*13.124+q.z*177.241+k*43.519)
 const visible=i>=4&&k<=2
 if(k>0&&i<4&&!carList.some(([x,z,,,,h])=>h<1&&hypot(q.x-x,q.z-z)<.3))return
 if(R()>(visible?.669:k===4?.331:k===0?.463:i===0?.221:.109))return
 const type=R.pick([0,0,1,1,2,2,3,4,6,8,8,10,11])
 const v=q.sub(R.b(-.079,.114),R.b(-.093,.089),(R()>.74?pi:0)+R.b(-.026,.025))
 carList.push([v.x,v.z,v.a,type,R.pick(paint),q.y+.004])
})
export const carsR=()=>carList
function markings(b,l,g){
 if(g){
  for(let [x,z,a,t,,h] of carList){
   if(h>1)continue
   const [w,d]=specs[t]
   g.rect(new Frame(null,x,z,a),0,0,w-.131,d-.049,.098)
  }
  return
 }
 if(!l)return
 bays((p,i,j,k,d,n)=>{
  if(l===1&&k>0)return
  p.b=b
  if(j===0)p.flat(0,.0055,-d/2,4.927,.076,white,M.WHITELINE)
  p.flat(0,.0057,d/2,4.927,.076,white,M.WHITELINE)
  if(k===0){
   p.box(1.541,.06,0,.149,.122,1.884,0xafa89a,M.CONCRETE)
   p.flat(1.54,.126,0,.145,1.861,ochre,M.WHITELINE)
  }
 })
}
const columns=[]
for(let x of [-155.362,-147.513,-139.652,-131.799,-123.862,-116.076,-108.205,-100.429]){
 columns.push([x,66.502])
 if(x>=-147.52&&x<=-105)columns.push([x,73.807])
}
function slabs(b,l,g){
 const q=new Frame(b)
 if(g){
  for(let [x,z]of columns)g.rect(q,x,z,.557,.557)
  g.rect(q,(E+W)/2,S-.184,E-W,.442)
  g.rect(q,(rampX+rampEnd)/2,(rampZ+S)/2,rampEnd-rampX+.236,S-rampZ+.061)
  // A painted end wall keeps the route away from the ascending ramp.
  g.rect(q,-101.268,86.392,4.073,2.143)
  return
 }
 for(let k=0;k<=4;k++){
  let y=deck[k],a=k===4?L:W,B=k===4?H:E
  const slab=(x,z,X,Z)=>{
   let w=X-x,d=Z-z
   q.box((x+X)/2,y-.156,(z+Z)/2,w,.312,d,k===4?0xadaca1:block,M.CONCRETE)
  }
  slab(L,N,H,65.531)
  slab(a,65.531,B,rampZ)
  slab(a,rampZ,rampX,S)
  slab(rampEnd,rampZ,B,S)
  if(k===0)slab(rampX,rampZ,rampEnd,S)
  if(k<4){
   const h=deck[k+1],e=rampEnd
   const p=(x,v,z)=>q.p(x,v,z)
   q.b.quad(p(rampX,h,S),p(e,y,S),p(e,y,rampZ),p(rampX,h,rampZ),block,M.CONCRETE)
   q.b.quad(p(rampX,h-.27,rampZ),p(e,y-.27,rampZ),p(e,y-.27,S),p(rampX,h-.27,S),inset,M.CONCRETE)
   q.beam([rampX,h-.034,rampZ],[e,y-.034,rampZ],.393,.221,block,M.CONCRETE)
   q.beam([rampX,h+.791,rampZ],[e,y+.791,rampZ],.103,.163,zinc,M.METAL)
   for(let i=0;i<=10;i++){
    const x=rampX+(e-rampX)*i/10,H=h+(y-h)*i/10
    q.box(x,H+.426,rampZ,.078,.817,.116,zinc,M.METAL)
   }
  }
  if(k>0){
   for(let z of [66.491,73.824,79.452])q.box((a+B)/2,y-.393,z,B-a,.35,.618,sill,M.CONCRETE)
   if(l)for(let x of [-153.341,-144.159,-134.984,-125.793,-116.614,-107.433,-99.394]){
    q.box(x,y-.409,70.126,.104,.146,4.291,zinc,M.METAL)
    q.box(x,y-.493,70.126,.098,.028,2.748,0xffedbf,M.GLOW)
   }
  }
 }
 for(let [x,z]of columns){
  q.box(x,6.687,z,.519,13.335,.524,0xaaa293,M.CONCRETE)
  if(l){
   q.box(x,.298,z,.548,.312,.552,0x695f51,M.CONCRETE)
   q.box(x,1.094,z,.533,.371,.531,ochre,M.METAL)
   q.box(x,1.233,z,.536,.051,.539,dark,M.METAL)
   q.box(x,.936,z,.536,.051,.539,dark,M.METAL)
  }
 }
 // The upper return projects over the High entry lane.
 q.box(-101.268,8.325,83.784,4.006,10.591,7.26,0x97826d,M.CONCRETE)
 q.box(-101.268,1.581,86.392,4.006,3.093,2.101,0x998e7f,M.CONCRETE)
 q.box((E+W)/2,5.039,S-.208,E-W,10.059,.396,russet,M.CONCRETE)
 q.box((H+L)/2,11.626,S-.173,H-L,3.437,.329,russet,M.CONCRETE)
 for(let x of [-149.171,-123.437])q.box(x,1.19,rampZ+.161,.168,2.281,.197,zinc,M.METAL)
 // Screening grille at the closed ramp threshold.
 for(let y of [.365,.683,1.011,1.368,1.74,2.08])q.box(-136.245,y,rampZ+.103,25.852,.052,.071,gun,M.METAL)
 if(l)for(let i=0;i<=13;i++)q.box(-149.156+i*1.986,1.259,rampZ+.165,.075,2.171,.066,gun,M.METAL)
 for(let x of [-147.796,-129.428,-111.326]){
  q.box(x,2.754,69.993,.187,.11,.167,0x62635f,M.METAL)
  q.pole(x,69.993,2.671,.095,.057,x===-129.428?0xb14537:0x58b248,M.GLOW)
 }
}


// A low pair of square rails with woven infill reads as an open slot
// between each deck and the deep concrete beam above.
function guard(q,w,y,l,n=1,roof=false){
 let x=w/2,d=roof?.128:.069
 for(let j=0;j<=n;j++)q.box((j/n-.5)*w,y+.512,-.159,.118,1.081,.129,zinc,M.METAL)
 for(let h of [.137,.921])q.box(0,y+h,-.157,w+.05,d,.104,zinc,M.METAL)
 q.box(0,y+.376,-.176,w,.164,.122,gun,M.METAL)
 if(l){
  q.box(0,y+.524,-.094,w,.038,.069,0x95877a,M.METAL)
  q.front(0,y+.687,-.146,w,.39,mesh,M.FENCE,[0,0,w*.572,.35])
  if(l===2)for(let j=0;j<n;j++)q.front(w*((j+.5)/n-.5),y+.682,-.123,.024,.381,silver,M.CHROME)
 }
}
// Travertine courses terminate inside the stone piers, quite different
// from the brown, board-formed outer edge of the vehicle entrances.
function band(q,w,d,c,lo,hi,z=0,m=M.TRAVERTINE){
 q.box(0,(lo+hi)/2,z-d/2,w,hi-lo,d,c,m)
}
function vent(q,w,lo,hi,l,z=.027){
 const H=hi-lo
 q.box(0,(lo+hi)/2,z,w,H,.097,zinc,M.METAL)
 q.front(0,(lo+hi)/2,z+.052,w-.074,H-.064,0x383733,M.METAL)
 if(!l)return
 q.front(0,(lo+hi)/2,z+.063,w-.091,H-.09,0x90857e,M.FENCE,[0,0,w*1.48,H*1.219])
 if(l===2)for(let j=0;j<round(w/.287);j++){
  q.box((j/round(w/.287)-.5)*w+.048,(lo+hi)/2,z+.073,.021,H-.056,.014,0x9c9d9a,M.METAL,7)
 }
}
function wallPanel(q,w,h,l,color,grills){
 band(q,w,.359,color,0,h)
 band(q,w,.392,0x525553,0,.611,.019,M.TRAVERTINE)
 for(let k=1;k<=round(h/3.3);k++){
  let y=deck[k]
  band(q,w,.368,0x71756e,y-.384,y-.197,.011,M.TRAVERTINE)
  if(k*3.375<h)band(q,w,.368,0x737269,y+.223,y+.337,.012,M.TRAVERTINE)
 }
 if(l){
  q.front(-w/2+.011,h/2,.016,.023,h,inset,M.METAL)
  q.front(w/2-.013,h/2,.017,.026,h,inset,M.METAL)
 }
 for(let [x,d,j=0]of grills)vent(q.sub(x,0),d,j===0?.832:1.734,2.851,l)
}
function bay(q,w,k,n,l,stone=false,closed=false){
 const h=deck[k+1],y=deck[k],color=stone?face:russet
 for(let j=0;j<n;j++){
  let d=w/n,f=q.sub((j+.5)*d-w/2,0)
  band(f,d,.386,color,h-.493,h+.196,0,stone?M.TRAVERTINE:M.AGGREGATE)
  band(f,d,.404,stone?0x767776:inset,h-.21,h-.063,.016,M.TRAVERTINE)
  for(let s of [-1,1]){
   let p=f.sub(s*(d/2-.128),0)
   band(p,.261,.336,color,y+.173,h-.478,0,stone?M.TRAVERTINE:M.CONCRETE)
   if(l)p.front(-s*.123,(h+y)/2-.165,.011,.025,h-y-.647,silver,M.METAL)
  }
  if(closed){
   band(f,d-.491,.138,face,y+.021,h-.469,-.043)
   vent(f,d-.728,y+1.34,h-.563,l,-.032)
  }else{
   f.box(0,h-.643,-.098,d-.491,.302,.128,mesh,M.METAL)
   if(l){
    f.front(0,h-.638,-.025,d-.549,.266,0xb1a697,M.FENCE,[0,0,d*.629,.221])
    f.front(0,h-.812,-.022,d-.532,.033,silver,M.METAL)
   }
   f.box(0,y+.071,-.198,d-.469,.228,.326,stone?0x676b64:0x70564a,M.STONE)
   guard(f.sub(0,-.047),d-.59,y,l,d>3.967?2:1)
  }
 }
}
function purple(q,w,h,l,base,aim=0){
 q.box(0,base+h*.5,0,w,h,.21,0x302839,M.METAL)
 let icon=pic('west/R-arrow/'+aim,68,286,(c,W,H)=>{
  c.fillStyle='#392d46';c.fillRect(0,0,W,H)
  if(aim){
   c.fillStyle='#2d8082';c.fillRect(0,0,W,54)
   c.save();c.translate(34,27);c.scale(aim,1)
   c.fillStyle='#fff';c.beginPath();c.moveTo(-22,-7);c.lineTo(3,-7);c.lineTo(3,-19);c.lineTo(23,0)
   c.lineTo(3,19);c.lineTo(3,7);c.lineTo(-22,7);c.fill();c.restore()
  }
  let d=(H-aim*aim*54)/4
  for(let j=0;j<4;j++)textFit(c,'PARK'[j],34,H-(3.5-j)*d,41,d*.684,'Sans',900)
 })
 sign(q,0,base+h/2,.109,w-.018,h-.031,icon,white)
}
function publicSign(q,l){
 q.box(0,1.791,.058,.834,1.318,.064,0x225b84,M.METAL)
 const text=pic('west/R-conditions',102,175,(c,w,h)=>{
  c.fillStyle='#17598a';c.fillRect(0,0,w,h)
  const type=(t,x,y,W,H)=>textFit(c,t,x+W/2,y,W,H,'Sans',650)
  type('3 Hour',9,15,47,13)
  type('Free Public',8,33,84,13)
  type('Parking',9,51,59,14)
  c.fillStyle='#884a89';c.fillRect(5,64,w-10,16)
  type('Purple Zone',15,72,72,9)
  type('High / Alma South',8,94,85,9)
  type('Garage R',9,107,52,9)
  c.fillStyle='#bbd7e5';c.fillRect(8,119,83,1.5)
  type('528 High Street',8,131,70,8)
  type('City of Palo Alto',8,157,77,8)
 })
 sign(q,0,1.791,.097,.824,1.31,text,0xffffff)
 if(l===2)for(let s of [-1,1])q.disk(0,1.79+s*.601,.101,.012,.012,silver,M.CHROME,7)
}
function entering(q,w,l,high,g){
 const u=w/2
 if(g){
  g.rect(q,-u-.479,-.821,.938,2.381)
  g.rect(q,u+.477,-.836,.939,2.415)
  return
 }
 // Two offset portals. The slope exits at Alma to the north of the
 // High gate. The two-tone underside continues the blue to the side wall.
 for(let s of [-1,1]){
  let a=q.sub(s*(u+.492),0)
  a.box(0,1.588,-.95,.984,3.142,2.148,russet,M.AGGREGATE)
  a.box(0,.283,-.81,1.018,.546,2.216,road,M.CONCRETE)
  a.box(0,5.311,-.049,.986,9.966,.313,russet,M.AGGREGATE)
  a.front(s*.32,5.41,.117,.048,9.746,inset,M.METAL)
  if(l){
   a.box(-s*.493,1.517,-1.33,.066,1.939,.892,zinc,M.METAL)
   a.box(-s*.53,1.432,-1.31,.027,.817,.613,0xc2c3b5,M.METAL)
  }
 }
 q.box(0,3.039,-.194,w,.667,.641,gun,M.METAL)
 q.box(0,2.734,.086,w,.13,.146,0x9e412e,M.METAL)
 q.box(0,2.858,.129,w,.108,.108,0x1a4060,M.METAL)
 q.box(0,3.136,.136,w-.035,.442,.118,0x245e8a,M.METAL)
 sign(q,0,3.137,.204,3.353,.281,'HIGH / ALMA SOUTH',0xf7f3ec,'Sans',700,3)
 for(let i=-2;i<=2;i++){
  let x=w*i*.191
  q.box(x,3.58,.315,.084,.074,.721,zinc,M.METAL)
  q.box(x,3.531,.605,.323,.117,.329,0x939186,M.METAL)
  q.box(x,3.473,.601,.248,.029,.293,0xfff0d1,M.GLOW)
 }
 publicSign(q.sub(u+1.467,0),l)
 if(high){
  // projecting ladder sign at the High opening
  let a=q.sub(2.743,.762,pi/2)
  for(let y of [3.416,5.891])a.box(.018,y,0,1.49,.072,.092,gun,M.METAL)
  purple(a,.619,2.591,l,3.367)
  purple(a.sub(0,.001,pi),.607,2.592,l,3.369)
 }else{
  let p=q.sub(-4.772,3.171,pi/2)
  p.box(0,.346,0,.721,.673,.429,tint(face,1.127),M.CONCRETE)
  purple(p,.579,2.287,l,.646,-1)
  purple(p.sub(0,0,pi),.571,2.286,l,.647,1)
 }
 if(!l)return
 // Stop sign, clearance bar, lane marks and the two exit sensors.
 const s=q.sub(-u+.474,-.861)
 s.pole(0,0,.136,2.147,.042,zinc,M.METAL)
 s.disk(0,2.146,.057,.353,.353,cream,M.METAL,8)
 s.disk(0,2.146,.062,.325,.325,0xa82c27,M.METAL,8)
 sign(s,0,2.143,.067,.547,.188,'STOP',white,'Narrow',800,1)
 q.box(u/2,2.469,-.246,u-.262,.096,.093,white,M.METAL)
 for(let j=0;j<8;j++)q.front(u*(j+.5)/8,2.472,-.191,u/18,.094,0xaf5131,M.METAL)
 for(let x of [.423,u-.419]){
  q.pole(x,-.24,2.519,.255,.011,zinc,M.METAL,.011,5)
  q.box(x,2.998,-1.813,.176,.208,.321,dark,M.METAL)
  q.disk(x,2.952,-1.635,.069,.063,0x76a486,M.GLASS,8)
 }
 // White pavement edges are inboard of the sidewalk.
 for(let x of [-u+.342,.006,u-.349])q.flat(x,.163,-2.341,.104,4.598,white,M.WHITELINE)
 q.flat(-u/2,.163,-.91,u-.59,.274,white,M.WHITELINE)
 for(let i of [-1,1]){
  let v=q.sub(i*u/2,-2.719,i===1?pi:0,.166)
  v.flat(0,0,-.351,.171,1.93,white,M.WHITELINE)
  v.b.tri(v.p(-.568,.004,.469),v.p(0,.004,1.23),v.p(.568,.004,.469),white,M.WHITELINE)
 }
}


// Ground-floor utility rooms flank the through lanes. All upper cars
// have a parked car or a service room below, keeping the overhead views
// out of the player's camera and the tree and pedestrian placements.
const rooms=[
 [W,65.531,-155.653,73.473],
 [W,80.888,-155.625,S],
 [-99.109,65.531,E,77.279],
 [-98.994,84.825,E,S]
]
const Awidth=7.415,Hwidth=7.546
const highGate=81.052,almaGate=77.18
function endWalls(b,l,g){
 const u=new Frame(b)
 for(let [x,z,X,Z]of rooms){
  if(g){g.rect(u,(X+x)/2,(Z+z)/2,X-x,Z-z);continue}
  u.box((x+X)/2,1.628,(z+Z)/2,X-x-.323,3.021,Z-z-.312,0xaaa08e,M.CONCRETE)
  let v=new Frame(b,x===W?X-.157:x+.157,(z+Z)/2,x===W?-pi/2:pi/2)
  v.box(0,.367,0,Z-z-.311,.572,.038,0x6d6d67,M.CONCRETE)
  if(l){
   v.box(0,1.258,.032,1.059,2.212,.073,0x454942,M.METAL)
   v.box(0,1.232,.078,.937,2.145,.023,0x687074,M.METAL)
   v.box(-.297,1.165,.115,.174,.046,.068,silver,M.CHROME)
   v.box(0,1.782,.099,.341,.24,.011,cream,M.METAL)
   v.front(0,1.858,.105,.293,.027,0x93422d,M.METAL)
   for(let dy of [-.008,-.047])v.front(0,1.782+dy,.106,.207,.017,gun,M.METAL)
  }
 }
 const high=new Frame(b,E,highGate,-pi/2),alma=new Frame(b,W,almaGate,pi/2)
 entering(high,Hwidth,l,true,g)
 entering(alma,Awidth,l,false,g)
 if(g){
  g.rect(alma,-4.772,3.171,.451,.727)
  return
 }
 // South ends are single wide piers. A field of rectangular stone
 // between the entrance and stair contains narrow vertical air slots.
 for(let [q,w,e]of [[alma,Awidth,false],[high,Hwidth,true]]){
  const x=e?highGate:almaGate,n=e?1:-1,z=65.531
  let y=q.sub((x-z+w/2)*n/2,0),width=x-z-w/2
  let flank=S-x-w/2,p=q.sub(-(S-x+w/2)*n/2,0)
  if(e){
   wallPanel(p,flank,10.269,l,0xd0ac92,[])
   wallPanel(y.sub((width/2+1.834)/2,0),width/2-1.834,10.259,l,face,[[.423,.519]])
   bay(y.sub(-.482,0),4.632,0,2,l,true,true)
   for(let j=1;j<=2;j++)bay(y.sub(-.482,0),4.632,j,2,l,true)
   const t=y.sub(-(width/2+2.798)/2,0)
   wallPanel(t,width/2-2.798,10.259,l,face,[[.868,.326,1]])
   for(let j=1;j<3;j++)vent(t.sub(.866,0),.349,deck[j]+.324,deck[j+1]-.562,l)
   let ventLine=y.sub(4.318,0)
   for(let j=1;j<3;j++){
    let xw=2.491,lo=deck[j]+.437,hi=deck[j+1]-.594
    vent(ventLine,xw,lo,hi,l,.035)
    if(l)for(let s of [-1,1])ventLine.box(s*.436,(lo+hi)/2,.142,.088,hi-lo,.107,face,M.STONE)
   }
   band(y.sub(-.482,0),4.709,.296,0x535756,0,.604,.01)
   let letters=y.sub(5.864,0)
   sign(letters,0,2.607,.043,.915,.419,'528',silver,'Sans',600,10)
  }else{
   wallPanel(y,width,10.269,l,face,[[-1.904,.783],[1.164,.551]])
   for(let j=1;j<=2;j++){
    let lo=deck[j]+.319,hi=deck[j+1]-.494
    for(let x of [-1.905,1.164,2.01])vent(y.sub(x,0),.588,lo,hi,l)
   }
   wallPanel(p.sub(-flank/2+.896,0),1.792,10.269,l,0xd0ac92,[])
   wallPanel(p.sub(.896,0),flank-1.792,3.519,l,face,[[-1.204,.536]])
   for(let j=1;j<=2;j++)bay(p.sub(.896,0),flank-1.792,j,1,l,false)
  }
  for(let j=1;j<=2;j++)bay(q,w,j,j===1?3:2,l)
  const g=q.sub(n*(x-(S+z)/2),0)
  const d=S-z
  g.box(0,10.294,-.179,d,.138,.445,0x8d735f,M.STONE)
  guard(g.sub(0,.035),d-.101,10.347,l,round(d/1.596),true)
 }
 // The fifth slab steps back from the side elevations. Its end screens
 // face the open fourth-floor stalls.
 for(let e of [true,false]){
  const a=e?H:L
  const f=new Frame(b,a,(S+N)/2,e?-pi/2:pi/2)
  for(let j=0;j<4;j++)bay(f.sub((j-1.5)*(S-N)/4,j===0?-1.014:-1.458),(S-N)/4,3,2,l)
  const w=S-N
  f.box(0,13.21,-.743,w,.411,1.553,russet,M.AGGREGATE)
  guard(f,w,13.43,l,17,true)
  const back=new Frame(b,a,(e?86.032:62.988),e?-pi/2:pi/2)
  if(e){
   band(back,3.163,.346,russet,10.031,13.451,.089,M.AGGREGATE)
  }else{
   band(back,4.767,.388,russet,10.046,13.43,.056,M.AGGREGATE)
  }
  const side=new Frame(b,(e?(E+H):(W+L))/2,65.531,pi)
  const n=e?E-H:L-W
  for(let j=1;j<=2;j++)bay(side,n,j,1,l)
  band(side,n,.386,russet,.008,3.535,-.018,M.AGGREGATE)
  guard(side,n,10.344,l,3,true)
 }
 guard(new Frame(b,(H+L)/2,S,0),H-L,13.412,l,30,true)
}


// The long elevation is close to the path. The vertical and horizontal
// joints step between natural stone and warm aggregate piers.
const liftX=-107.123
function cliff(b,l,g){
 const f=new Frame(b,(L+H)/2,N,pi)
 const wall=(x,X,t=0)=>{
  let w=X-x,q=new Frame(b,(X+x)/2,N,pi)
  if(g){g.rect(q,0,-.209,w,.421);return}
  if(t){
   wallPanel(q,w,13.452,l,0xcaa690,[])
   for(let k=0;k<=3;k++){
    let a=deck[k]+.376,d=deck[k+1]-.567
    for(let j of [-1,1]){
     const u=q.sub(j*(w/2-.793),0)
     vent(u,.787,a+.166,d,l)
     if(l)u.box(0,(a+d)/2,.097,.034,d-a,.097,face,M.STONE)
    }
    if(k===0)q.box(0,1.64,.047,1.027,1.027,.093,0xb6a492,M.TRAVERTINE)
   }
  }else{
   const n=round(w/4.273)
   for(let j=0;j<=3;j++)bay(q,w,j,n,l)
   q.box(0,.254,-.144,w,.508,.318,russet,M.AGGREGATE)
  }
  q.box(0,13.393,-.174,w,.216,.487,zinc,M.STONE)
  if(l)for(let y of [3.594,6.881,10.195])q.front(0,y,.032,w,.022,gun,M.METAL)
 }
 wall(L,-148.577)
 wall(-148.577,-138.805,1)
 wall(-138.805,-123.353)
 wall(-123.353,-117.26,1)
 wall(-117.26,-108.877)
 wall(-105.361,H)
 if(g){
  g.rect(f,f.x-liftX,-1.847,3.594,4.491)
  return
 }
 guard(f,H-L,13.505,l,37,true)
 // The illuminated lift backing visible from the paseo. Conductors
 // run on the far wall behind the silvered vertical guard screen.
 const u=new Frame(b,liftX,59.943,pi)
 u.box(0,8.335,-4.106,3.492,16.67,.528,0xab8263,M.AGGREGATE)
 for(let x of [-1.644,1.644]){
  u.box(x,8.329,-2.165,.238,16.658,4.294,russet,M.AGGREGATE)
  u.box(x,8.2,-.057,.207,16.373,.214,zinc,M.METAL)
  u.box(x*.667,8.293,-3.797,.069,16.5,.106,silver,M.CHROME)
 }
 for(let x of [-.72,.72,0]){
  u.box(x,8.23,-.052,.058,16.43,.121,silver,M.METAL)
  if(x)u.front(x,8.176,-.117,1.458,16.124,0x8eaaa6,M.FENCE,[0,0,1.011,13.22])
 }
 u.box(0,2.057,-1.847,3.024,2.792,2.533,0x696c67,M.METAL)
 for(let j=0;j<5;j++){
  const y=deck[j]
  u.box(0,y+.138,-.083,3.481,.182,.183,zinc,M.METAL)
  u.box(0,y+1.432,-.084,3.41,.074,.114,zinc,M.METAL)
  u.box(0,y+2.852,-.071,3.419,.083,.118,zinc,M.METAL)
  let v=u.sub(0,-4.382,pi,y)
  v.box(0,1.179,.042,1.639,2.386,.144,dark,M.METAL)
  for(let x of [-.376,.376])v.box(x,1.118,.121,.737,2.208,.048,0x989999,M.METAL)
  if(l){
   v.box(.97,1.127,.086,.164,.379,.153,zinc,M.METAL)
   v.disk(.97,1.159,.177,.042,.042,cream,M.GLOW,9)
   v.disk(.97,1.069,.177,.042,.042,gun,M.METAL,9)
   v.box(0,2.292,.116,.336,.081,.032,0xdfbd7c,M.GLOW)
  }
 }
 if(l)for(let j=0;j<10;j++)u.front((j-4.5)*.309,8.313,-.091,.023,16.149,0x8d9995,M.METAL)
 u.box(0,16.619,-2.153,3.571,.356,4.493,0xcaa184,M.CONCRETE)
 u.box(0,16.805,-2.178,3.742,.128,4.626,zinc,M.METAL)
 for(let x of [-139.429,-113.216,-151.566]){
  const a=new Frame(b,x,67.517,-pi/2)
  a.pole(0,0,13.355,4.386,.074,gun,M.METAL,.046,7)
  a.box(0,17.745,0,.749,.081,.259,gun,M.METAL)
  a.box(0,17.698,0,.617,.024,.229,0xf0e9d1,M.GLOW)
 }
}


// Between two levels, two straight flights, exposed stringers, painted
// tread noses and landings. At High the small plates show the lineation
// of the 16 haiku. No poems from the installation are reproduced.
function stairRuns(a,l,high){
 const R=rng(1598.031),d=high?1.137:1.016
 for(let k=0;k<4;k++){
  const dh=(deck[k+1]-deck[k])*.5
  for(let side=0;side<2;side++){
   let q=a.sub(0,(side?-1:1)*(d*.5+.053),side?pi:0,deck[k]+side*dh)
   let w=high?2.412:2.552
   q.beam([-w/2,-.083,0],[w/2,dh-.083,0],.142,d,0x817c73,M.STONE)
   q.box(w/2+.501,dh-.063,-d*.5,1.099,.138,2*d+.107,sill,M.CONCRETE)
   q.beam([-w/2,.916,d*.478],[w/2,dh+.916,d*.478],.044,.044,zinc,M.CHROME)
   if(l){
    for(let j=0;j<10;j++){
     let x=w*((j+.5)/10-.5)
     q.box(x,dh*(j+1)/10-.026,0,w/10+.006,.054,d,0x9c9283,M.CONCRETE)
     if(l===2){
      q.box(x-w/20,dh*(j+1)/10-.018,0,.024,.052,d,0xc3bfac,M.METAL)
      q.box(x,dh*j/10+.469,d*.479,.026,.943,.031,zinc,M.METAL)
     }
    }
    if(high)for(let s of [-1,1]){
     let p=q.sub(s*.584,d*.501,0,dh*(.5+s*.24)+.483)
     p.box(0,0,0,.473,.278,.037,0x676355,M.METAL)
     p.front(0,0,.026,.44,.246,0xb4a484,M.METAL)
     for(let j=0;j<3;j++)p.front(0,(1-j)*.061,.032,R.b(.189,.318),.014,0x746353,M.METAL)
    }
   }
  }
 }
}
function westStair(b,l,g){
 const a=new Frame(b,xA,zA,.73),n=24
 const at=(j,h=0)=>a.p(3.076*cos(j*pi*2/n),h,2.08*sin(j*pi*2/n))
 const rim=j=>15.36-.578*cos(j*pi*2/n)
 if(g){
  let p=[]
  for(let j=0;j<n;j++){
   const [x,,z]=at(j);p.push(x,z)
  }
  g.poly(p,.09)
  return
 }
 stairRuns(a,l,false)
 for(let h of deck){
  // Connection to the west end of the upper lot.
  let t=new Frame(b,-156.801,64.638)
  t.box(0,h-.112,0,2.333,.224,1.484,0xa49988,M.CONCRETE)
  t.box(0,h+.893,-.718,1.984,.051,.056,silver,M.METAL)
 }
 for(let j=0;j<n;j++){
  let [x,,z]=at(j),[X,,Z]=at(j+1),q=segment(b,x,z,X,Z)
  let hi=rim(j),H=rim(j+1)
  const width=q.len
  // The ellipse is swept clockwise in the game's ground plane.
  b.quad(at(j+1,.294),at(j,.294),at(j,hi-.092),at(j+1,H-.092),0xada795,M.FENCE,null,[0,0,width*1.418,(hi-.3)*1.169])
  q.beam([-width/2,hi-.101,0],[width/2,H-.101,0],.184,.145,zinc,M.METAL)
  q.box(0,.277,0,width+.022,.371,.186,0x8a674e,M.STONE)
  q.box(-width/2,hi*.5,0,.043,hi,.083,j%3?zinc:silver,M.CHROME)
  b.tri(a.p(0,15.367,0),at(j+1,H),at(j,hi),zinc,M.METAL)
  b.tri(a.p(0,15.246,0),at(j,hi-.124),at(j+1,H-.124),0x777771,M.METAL)
  if(l){
   for(let y of [3.45,6.692,10.006,13.398])q.box(0,y,0,width,.027,.063,gun,M.METAL)
   if(l===2)q.front(0,(hi+H)*.25,-.025,.014,(H+hi)*.5-.388,0xc0c1b6,M.METAL)
  }
 }
}
function eastStair(b,l,g){
 let arc=[]
 for(let j=0;j<=12;j++){
  const t=j*pi/24
  arc.push([-93.359-3.087*cos(t),60.517+3.966*sin(t),11.19-.315*sin(t)])
 }
 if(g){
  g.poly([H-.412,60.461,...arc.flatMap(([x,z])=>[x,z]),-93.327,65.811,H-.474,65.811],.073)
  return
 }
 const a=new Frame(b,-97.289,63.084,pi/2)
 stairRuns(a,l,true)
 for(let y of deck.slice(0,4)){
  let c=a.sub(0,0,0,y)
  c.box(0,-.129,-.114,5.088,.251,2.293,0xb59b84,M.CONCRETE)
  b.tri([H,y-.011,65.531],[E-.232,y-.011,65.531],[H,y-.011,61.137],0x908a7a,M.STONE)
 }
 // A quarter-circle of slender silver rails follows the concrete return.
 for(let j=0;j<12;j++){
  let [x,z,h]=arc[j],[X,Z,d]=arc[j+1],p=segment(b,x,z,X,Z),w=p.len
  p.box(-w/2,h/2,0,.033,h,.054,silver,M.CHROME)
  p.beam([-w/2,h,0],[w/2,d,0],.067,.081,zinc,M.METAL)
  p.front(0,h/2,0,w+.004,h-.269,0x928e81,M.FENCE,[0,0,w*1.011,h*.791])
  for(let y of [.184,3.429,6.783,10.074])p.box(0,y,0,w+.011,.087,.122,0x8a7e72,M.METAL)
  if(l)for(let s of [-1,1])p.front(s*w*.164,h/2,-.016,.013,h-.044,silver,M.METAL)
 }
 // The upper flight sweeps inward from the High side toward the roof.
 let v=new Frame(b,-98.011,62.781,pi/2)
 v.beam([-2.152,15.052,0],[2.278,11.882,0],.104,.174,zinc,M.METAL)
 v.beam([-2.152,13.143,0],[2.278,10.02,0],.183,1.221,0xb3a08e,M.CONCRETE)
 for(let j=0;j<13;j++)v.box(-2.15+j*.367,14.041-j*.261,0,.043,1.933,.062,0x939188,M.METAL)
 let p=new Frame(b,-97.315,60.581,pi)
 p.front(0,5.577,.022,1.779,10.911,0x888d88,M.FENCE,[0,0,1.214,10.221])
 for(let x of [-.813,.812])p.box(x,5.601,.067,.077,11.087,.082,silver,M.METAL)
}


const walkX=-163.714,walkZ=57.202
function paseo(b,l,g){
 const q=new Frame(b),R=rng(1500.49)
 if(!g){
  q.box((walkX+E)/2,.094,(walkZ+N)/2,E-walkX,.122,N-walkZ,0xbeb8a9,M.CONCRETE)
  q.box((walkX+W)/2,.094,(S+N)/2,W-walkX,.122,S-N,0xb7a897,M.CONCRETE)
  q.box((W+L)/2,.094,(N+65.531)/2,L-W,.122,65.531-N,0xb5a591,M.CONCRETE)
  q.box((H+E)/2,.094,(N+65.531)/2,E-H,.122,65.531-N,0xc7b49f,M.CONCRETE)
  let w=E+125.277
  q.box(E-w/2,.083,(walkZ+49.79)/2,w,.121,walkZ-49.79,0xaea699,M.CONCRETE)
  q.flat((E+W)/2,.162,59.793,E-W,.263,0x806e60,M.BRICKWALK)
  if(l){
   for(let i=0;i<36;i++)q.flat(W+1.89*i,.159,58.896,.013,3.053,0x8c7867,M.MATTE)
   for(let i=0;i<16;i++)q.flat(-162.513,.159,60.43+1.774*i,2.238,.013,0x877b6c,M.MATTE)
  }
 }
 for(let [x,z,h,w,t]of [[-118.723,54.233,0,2.856],[-111.48,54.11,0,2.514],[-104.268,54.311,7.219,2.771,0xbd893a],[-99.213,55.119,6.65,2.334,0x9aa34c]]){
  if(g){g.rect(q,x,z,w,2.061);continue}
  q.box(x,.223,z,w,.182,2.04,0xad8e78,M.CONCRETE)
  q.flat(x,.321,z,w-.239,1.824,0x72573d,M.SOIL)
  for(let j=0;j<4;j++){
   let a=(j-1.5)*.633
   bush(q,x+a,.324,z+R.b(.222,.637),.377,.517,R.pick([flora,0x657235,0x5e703b]),R,l)
   if(l)tuft(q,x+a+.116,.324,z+R.b(-.767,-.546),.493,.363,0x829145,R)
  }
  if(h)gardenTree(q,x,z,h,3.178,t,round(h*329),l)
 }
 for(let x of [-150.584,-142.34,-120.051,-111.848]){
  let w=x<-130?1.564:2.712
  if(g){g.rect(q,x,59.938,w,.599);continue}
  q.box(x,.349,59.933,w,.48,.606,sandstone,M.TRAVERTINE)
  q.flat(x,.593,59.933,w-.105,.493,0x463321,M.SOIL)
  for(let j=0;j<round(w/.521);j++){
   const v=(j+.5)*w/round(w/.521)-w*.5
   bush(q,x+v,.575,59.891,.346,R.b(.353,.615),R.pick([flora,0x627046,0x536e48]),R,l)
  }
 }
}
function lotR(b,r,l){
 slabs(b,l)
 markings(b,l)
 endWalls(b,l)
 cliff(b,l)
 westStair(b,l)
 eastStair(b,l)
 paseo(b,l)
 guestEquipment(b,l)
}
export const garageR={59595:lotR}
export function Rwalls(g,r){
 if(r[0]!==59595)return false
 for(let fn of [slabs,markings,endWalls,cliff,westStair,eastStair,paseo,guestEquipment])fn(null,0,g)
 return true
}
export function Rgrade(x,z){
 if(x<walkX||x>E||z>S||z<49.79)return null
 if(z>=walkZ)return deck[0]
 if(x>=-125.277)return .1435
 return null
}


// Signs face incoming drivers on the level span. The payment kiosk,
// EV equipment, guide lamps and cables are kept to the stall side of
// the lane. Their positions are estimated.
function direction(q,l,s){
 q.box(0,2.627,0,2.098,.459,.093,0x2d4664,M.METAL)
 for(let x of [-.696,.696])q.pole(x,0,2.811,.359,.014,zinc,M.METAL,.014,5)
 for(let a of [0,pi]){
  const f=q.sub(0,0,a)
  const facing=a===0?s:-s
  sign(f,-facing*.216,2.631,.055,1.433,.259,'EXIT',white,'Narrow',650,7)
  let x=facing*.701
  f.front(x,2.629,.056,.521,.065,white,M.METAL)
  for(let d of [-1,1]){
   f.beam([x+facing*.219,2.629,.066],[x+facing*.046,2.629+d*.114,.066],.061,.023,white,M.METAL)
  }
 }
}
function visitor(q,l){
 q.box(0,.282,0,1.113,.314,.734,0x6b6661,M.CONCRETE)
 q.box(0,1.132,0,.754,1.731,.498,0x334146,M.METAL)
 q.box(0,1.563,.192,.702,.741,.238,0x837e73,M.METAL)
 q.box(0,2.014,.025,.812,.121,.647,0x202326,M.METAL)
 q.box(0,1.691,.334,.559,.366,.052,0x252725,M.METAL)
 q.front(0,1.681,.367,.481,.292,0x759ca4,M.GLOW)
 q.front(0,1.773,.369,.449,.043,0xc0e1e2,M.GLOW)
 q.front(0,.872,.261,.642,.451,0x295271,M.METAL)
 sign(q,0,.862,.27,.576,.165,'PERMITS',white,'Narrow',700)
 if(!l)return
 for(let j=0;j<5;j++)for(let k=0;k<3;k++){
  q.box(-.236+k*.078,1.252+j*.044,.334,.063,.033,.038,j?0xccbfb1:0x6f8c61,M.METAL)
 }
 q.box(.171,1.352,.349,.143,.158,.127,0x313736,M.METAL)
 q.box(.171,1.357,.415,.104,.029,.018,0x141a1d,M.METAL)
 q.box(.001,1.089,.271,.288,.046,.063,0x1e2526,M.METAL)
 for(let y of [.754,.971])q.disk(0,y,.279,.012,.012,silver,M.CHROME,6)
}
function charger(q,l){
 q.box(0,.18,0,.714,.128,.544,sill,M.CONCRETE)
 q.box(0,.989,0,.219,1.572,.217,0x7d817f,M.METAL)
 q.box(0,1.522,0,.351,.511,.309,0x363637,M.METAL)
 q.box(0,1.775,0,.33,.067,.314,0xdf823a,M.METAL)
 q.front(0,1.626,.16,.204,.118,0x679da5,M.GLOW)
 for(let side of [-1,1]){
  q.box(side*.16,1.381,.109,.069,.165,.083,0xdf8543,M.METAL)
  q.box(side*.24,1.393,0,.146,.067,.082,gun,M.METAL)
  if(l){
   let prev=[side*.296,1.377,.006]
   for(let j=1;j<=12;j++){
    const t=j/12
    let next=[side*(.222+.141*cos(t*pi)),1.387-.918*sin(t*pi),.014+.243*t]
    q.pipe(prev,next,.021,dark,M.METAL,.021,5,false)
    prev=next
   }
   q.box(side*.086,1.371,.197,.059,.171,.12,dark,M.METAL)
  }
 }
}
function guestEquipment(b,l,g){
 let q=new Frame(b),x=-144.849
 if(g){
  g.rect(q,-109.864,64.04,1.122,.748)
  g.rect(q,x,61.214,.734,.636)
  return
 }
 visitor(q.sub(-109.864,64.04),l)
 charger(q.sub(x,61.214),l)
 if(!l)return
 for(let side of [-1,1]){
  let a=q.sub(x+side*1.304,65.365)
  a.flat(0,.168,0,.862,.961,0x3d8463,M.WHITELINE)
  a.b.tri(a.p(-.31,.174,-.331),a.p(.207,.174,-.072),a.p(-.018,.174,.13),white,M.WHITELINE)
  a.b.tri(a.p(.321,.174,.329),a.p(-.171,.174,.042),a.p(.045,.174,-.116),white,M.WHITELINE)
 }
 // The lane bends inward at High, then opens on the long view to Alma.
 direction(q.sub(-149.59,70.129,pi/2),l,1)
 direction(q.sub(-104.8,70.163,-pi/2),l,-1)
 direction(q.sub(-101.173,82.109,pi/2),l,-1)
 for(let x of [-151.89,-143.441,-135.446,-127.869,-120.282,-112.056]){
  q.flat(x,.161,70.212,2.267,.059,0xe0aa45,M.WHITELINE)
  for(let s of [-1,1]){
   let p=q.sub(x,70.078+s*2.348,pi/2*s)
   p.box(0,2.978,.107,.061,.248,.043,0x434743,M.METAL)
   p.box(0,2.832,.107,.165,.065,.212,gun,M.METAL)
   p.pole(0,.107,2.767,.056,.063,s*(x+134)>0?0xb73d27:0x5aac3c,M.GLOW,.058,7)
  }
 }
 for(let x of [-145.392,-130.041,-114.245]){
  let p=q.sub(x,73.664,pi)
  p.box(0,2.667,0,2.262,.394,.078,0x564061,M.METAL)
  for(let d of [-1,1])p.box(d*.857,2.928,0,.027,.351,.038,zinc,M.METAL)
  sign(p,0,2.667,.043,2.049,.249,'3 HOUR PARKING',white,'Narrow',700,3)
 }
}
export function guestsR(dine,stand){
 stand(new Frame(null,-109.566,65.049,pi),22)
 stand(new Frame(null,-103.563,52.154,.211),32)
}

