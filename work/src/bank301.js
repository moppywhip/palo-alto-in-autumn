// 301 University at Bryant. Walls follow the vertical laser returns.
// Front canopy ends are 1.24 metres beyond the brickwork. Each elevation
// has its own width, pitch and number of half-round second-storey lights.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,tint} from './palette.js'
import {iron,silver,paper,bronze,pane,archBand,shade,reveal} from './millwork.js'
import {glazing,entry,counter} from './display.js'
import {sign} from './atlas.js'
const X=182.167,Z=-12.622,W=210.4-X,D=34.977+Z
const red=0x99594a,brown=0x834837,russet=0x965245,sill=0x774237,soldier=0x8a4d40
const mahogany=0x6c372d,ochre=0xccaa79,apron=0xdfbd88,cream=0xe6d8ba
const onyx=0x302829,amber=0x695142,gold=0xd9b16a,lamp=0xffe5b1,brass=0x91745b
const H=8.499,H3=12.262,H4=15.162,step=5.332
const start=2.146,end=start+4*step
const frame=(b,y=0)=>new Frame(b,X,Z,0,y)
function arch(f,x,l){
 // The semicircle sits a brick course behind the square reveal. The
 // sandstone-colored valance ends below the sill. Model the ring of
 // radial headers and the inclined inner face around the entire opening.
 const w=4.653,r=1.813,y=4.633,t=6.918
 let q=reveal(f,x,w,4.341,t,.163,red,M.BRICK)
 q.box(0,5.793,-.386,w,2.978,.109,red,M.BRICK)
 for(let s of [-1,1])q.box(s*(r+w*.5)*.5,(t+y)/2,-.062,w*.5-r,t-y,.124,red,M.BRICK)
 q.front(0,4.542,0,w,.349,soldier,M.BRICK)
 let n=l?28:10
 const arc=(j,d=0,sz=r)=>q.p(-sz*cos(j*pi/n),y+sz*sin(j*pi/n),d)
 for(let j=0;j<n;j++){
  let a=arc(j),b=arc(j+1)
  let u=arc(j,-.322),v=arc(j+1,-.322)
  let m=arc(j),k=arc(j+1)
  k[1]=m[1]=t
  f.b.quad(a,b,k,m,red,M.BRICK,[-q.v,0,q.u])
  f.b.quad(a,u,v,b,brown,M.BRICK)
  f.b.tri(q.p(0,y,-.302),arc(j+1,-.302),arc(j,-.302),0x4b4136,M.GLASS)
 }
 archBand(q,0,y,.017,r*2,r,.201,mahogany,M.BRICK,l,37,soldier)
 archBand(q,0,y,-.277,r*2-.155,r-.0775,.089,onyx,M.METAL,l,25)
 q.box(0,y-.046,-.217,3.931,.114,.285,onyx,M.METAL)
 for(let k of [0]){
  const x=k*1.019,h=Math.sqrt(r*r-x*x)
  q.box(x,y+h/2,-.252,.058,h,.126,bronze,M.METAL)
  if(l===2)q.box(x,y+h/2,-.176,.031,h,.041,onyx,M.METAL)
 }
 q.box(0,t-.027,.079,w+.033,.054,.291,sill,M.BRICK)
 if(l)for(let j=0;j<25;j++)q.front(-2.23+.185*j,t+.097,.182,.171,.186,tint(brown,.893+.143*cos(2*j)),M.STUCCO)
}
function canvas(f,x,l){
 // The awning is a separate wedge in each arch bay. Underside seams,
 // aluminum bows and the rain roll are visible from the pavement.
 const w=step-.161,d=1.269
 shade(f,x,4.55,w,-.015,d,apron,l,'','Sans',0,0.873,.319)
 if(!l)return
 let q=f.sub(x,0)
 const h=4.55-d*.873
 q.b.quad(q.p(w/2,h,d-.031),q.p(-w/2,h,d-.031),q.p(-w/2,4.512,-.019),q.p(w/2,4.512,-.019),ochre,M.FABRIC)
 q.box(0,h-.308,d-.023,w,.031,.046,bronze,M.METAL)
 for(let i=-2;i<=2;i++){
  let p=i*(w-.103)/4
  q.pipe([p,h-.203,.077],[p,h-.161,d-.023],.021,brass,M.METAL)
  q.pipe([p,h-.151,d-.032],[p,4.485,0],.026,brass,M.METAL)
  if(l===2)q.beam([p,h+.013,d-.012],[p,4.56,0],.013,.016,ochre,M.FABRIC)
 }
}


function fenestration(f,l,num,s=0){
 const len=num*step,q=f.sub(s,0)
 q.box(len/2,4.161,-.159,len,.696,.37,red,M.BRICK)
 q.box(len/2,H-.791,-.198,len,1.59,.455,red,M.BRICK)
 q.box(len/2,H-.035,-.063,len+.024,.076,.311,brown,M.METAL)
 for(let j=0;j<num;j++){
  const x=(j+.5)*step
  arch(q,x,l)
  canvas(q,x,l)
  const w=(step-4.653)/2
  for(let d of [-1,1]){
   let p=x+d*(step-w)*.5
   q.box(p,5.687,-.198,w,2.479,.415,russ(d,j),M.BRICK)
   q.box(p,2.017,-.253,w,4.034,.566,red,M.BRICK)
  }
 }
}
function russ(d,j){return d<0&&j>0?russet:red}
function sash(f,x,w,y,t,n,l){
 let p=reveal(f,x,w,y,t,.438,red,M.BRICK)
 pane(p,0,w,y,t,n,onyx,M.GLASS,l,0,0,.095,0x645852)
 f.box(x,y-.051,-.138,w+.113,.113,.476,brown,M.METAL)
 if(!l)return
 for(let j=0;j<n;j++){
  let u=((j+.523)/n-.5)*w
  f.front(u,t-.041,-.309,w/n-.076,.051,brass,M.METAL)
 }
}
function beamLine(f,x,w,t,y,n,open,l){
 const start=x-w/2,step=w/n
 let h=t-y
 f.box(x,t-.413,-.137,w,.853,.399,red,M.BRICK)
 f.box(x,y+.291,-.192,w,.589,.49,red,M.BRICK)
 f.box(x,t+.013,-.091,w+.075,.071,.361,mahogany,M.METAL)
 for(let i=0;i<n;i++){
  let u=start+(i+.5)*step
  for(let d of [-1,1])f.box(u+(step-.39)*d*.5,(t+y)/2,-.213,.39,h,.426,red,M.BRICK)
  if(i===open){
   // Clear opening in the parapet around the planted roof terrace.
   f.box(u,y+.45,-.206,step-.779,.89,.451,russ(-1,i),M.BRICK)
   f.box(u,y+.917,-.182,step-.745,.069,.504,mahogany,M.METAL)
   f.box(u,y+1.066,-.112,step-.779,.044,.041,bronze,M.METAL)
   if(l)for(let d of [-1,0,1])f.pole(u+d*step*.349,-.11,y+.908,.158,.017,onyx,M.METAL)
   continue
  }
  sash(f,u,step-.776,y+.579,t-.831,4,l)
 }
}
function rooftop(f,l){
 // The lower Bryant bay has a stepped structure returning above the
 // garage. Fourth floor and elevator are both set back from the corner.
 const x=10.271,t=5.667,a=2.825
 f.box(W*.5,H-.263,-D*.5,W,.474,D,red,M.BRICK,48)
 f.box(W*.5,H+.013,-D*.5,W-.013,.052,D-.028,0x867568,M.ROOF,48)
 f.box(W*.5,H-.394,-D+.12,W,.793,.313,red,M.BRICK)
 f.box(W-.117,4.15,-D*.5,.238,H,D-.178,red,M.BRICK)
 f.box(W-.121,11.856,-D*.5,.24,6.653,D-.054,red,M.BRICK)
 f.box(W*.5,11.815,-D+.109,W,6.658,.221,red,M.BRICK)
 // Third floor screen. The first bay looks through to open roof.
 let q=f.sub(a,0)
 beamLine(q,(W-a)/2,W-a,H3,H,5,0,l)
 f.box(a+.119,H3-.319,-2.828,.244,.675,5.665,red,M.BRICK)
 f.box(a+.119,H+.311,-2.828,.243,.645,5.665,red,M.BRICK)
 for(let i=0;i<=12;i++)f.box(a+.166+i*.395,H3-.628,-2.874,.157,.228,5.567,bronze,M.METAL)
 f.box(a+.188,10.301,-5.539,.376,H3-H,.364,red,M.BRICK)
 // Colonnade recessed behind the top of the second-floor cornice.
 f.box(5.436,H+1.849,-t,5.313,3.697,.259,red,M.BRICK)
 let r=f.sub(0,-D,pi/2)
 beamLine(r,(D-t)*.5,D-t,H3,H,3,2,l)
 f.box((a+.256)/2,10.308,-t,(a+.256),H3-H,.256,red,M.BRICK)
 f.box(8.224,H+1.871,-2.689,.267,H3-H,5.492,red,M.BRICK)
 // Guarded terrace in front of the top office.
 f.box(6.743,10.141,-5.839,9.717,3.497,.25,red,M.BRICK)
 f.flat((x+W)*.5,H3-.029,-t/2,W-x,t,0x917c6d,M.ROOF)
 f.flat(W/2,H3-.029,-(t+D)/2,W,D-t,0x917c6d,M.ROOF)
 f.box(x/2,12.177,-t*.5,x,.144,t,red,M.BRICK,48)
 // Roof seen through the open slot. The top parapet runs flush over the
 // half of the plan facing Florence. Three returns at different heights.
 let v=f.sub(x,0)
 beamLine(v,(W-x)/2,W-x,H4,H3,3,-1,l)
 v.box(0,(H4+H3)/2,-t/2,.242,H4-H3,t,red,M.BRICK)
 beamLine(f.sub(0,-t),x/2,x,H4,H3,2,-1,l)
 beamLine(r,(D-t)*.5,D-t,H4,H3,3,-1,l)
 f.box((x+W)/2,H4-.104,-t/2,W-x,.231,t,0xb6afa2,M.ROOF,48)
 f.box(W/2,H4-.104,-(D+t)/2,W,.231,D-t,0xb6afa2,M.ROOF,48)
 f.box(21.331,16.344,-13.155,4.862,2.518,8.035,0x9b9282,M.STUCCO)
 f.box(21.33,17.639,-13.145,5.112,.207,8.272,0xada696,M.ROOF)
 if(l)for(let i=0;i<3;i++){
  f.box(24.363,15.745,-10.1-i*2.441,1.476,1.158,1.913,silver,M.METAL)
  for(let j=0;j<5;j++)f.front(24.365,15.544+j*.099,-9.103-i*2.441,1.164,.042,onyx,M.METAL)
 }
}


function service(f,l){
 // Ladder of high vents over the vehicle entry. Shorter north annex with
 // the parapet across Lane 20 and vertical bronze glazing on the stair.
 const g=f.sub(0,-D,pi/2),last=D-3*step-.523
 g.box(last/2,H*.5,-.282,last,H,.566,red,M.BRICK)
 for(let i=0;i<2;i++){
  let x=1.628+1.318*i
  g.box(x,5.813,-.023,.819,2.616,.097,mahogany,M.BRICK)
  g.front(x,5.803,.036,.618,2.426,0x5f5041,M.GLASS)
  g.box(x,5.843,.056,.038,2.47,.088,onyx,M.METAL)
  g.box(x,6.044,.052,.723,.033,.08,bronze,M.METAL)
 }
 g.box(.394,5.229,.012,.34,6.676,.247,brown,M.BRICK)
 if(l)g.pole(last-1.301,.078,.14,8.336,.079,bronze,M.METAL)
 let p=f.sub(W,-D,pi)
 const n=W-3.091,depth=6.603
 p.box(n/2,8.268,depth/2,n-.033,5.819,depth,red,M.BRICK)
 p.box(n/2,11.261,depth/2,n+.067,.188,depth+.163,mahogany,M.METAL)
 p.flat(n/2,11.371,depth/2,n-.251,depth-.281,0x9d9288,M.ROOF)
 p.box(n/2,2.724,-.175,n,5.456,.351,red,M.BRICK)
 let v=p.sub(0,depth)
 v.box(n/2,2.895,-.269,n,5.794,.538,red,M.BRICK)
 v.box(n/2,6.181,.033,n,.182,.108,mahogany,M.METAL)
 for(let x of [3.136,9.263,15.386,21.57]){
  let width=5.514
  v.box(x,8.163,.053,width+.273,2.417,.168,brown,M.BRICK)
  pane(v,x,width,7.058,9.259,4,onyx,M.GLASS,l,.147,0,.084,0x574e4d)
  if(x<9)continue
  v.box(x,1.784,.042,width,3.548,.084,bronze,M.METAL)
  if(l)for(let k=0;k<38;k++)v.box(x,.173+k*.081,.082,width-.24,.026,.061,0x958a78,M.METAL)
  if(l)v.box(x,3.635,.124,1.943,.101,.179,lamp,M.GLOW)
 }
 v.box(3.112,1.422,.046,2.403,2.671,.098,bronze,M.METAL)
 v.box(3.102,1.42,.106,2.117,2.643,.099,0x624840,M.METAL)
 if(l){
  v.box(3.118,1.158,.134,.044,2.103,.093,iron,M.METAL)
  for(let s of [1,-1])v.pole(3.105+s*.175,.193,.898,.431,.023,silver,M.CHROME)
  sign(v,3.093,1.885,.179,.717,.193,'301',gold,'Sans',641,6)
 }
 p.box(n-.181,2.831,depth/2,.374,5.701,depth,red,M.BRICK)
 p.box(.209,2.873,depth/2,.414,5.778,depth,red,M.BRICK)
}
function lobby(f,l){
 const area=22.981
 f.box(W/2,.091,-D/2,W-.046,.135,D-.08,0x867767,M.TRAVERTINE)
 f.box(W/2,4.008,-D/2,W-.359,.178,D-.318,0x9c896d,M.STUCCO)
 f.box(W/2,2.128,-D+.122,W,4.262,.249,0x9a876f,M.STUCCO)
 f.box(6.434,2.031,-16.083,10.924,4.062,.228,0x918173,M.STUCCO)
 f.box(14.825,2.029,-8.233,17.597,4.069,.216,cream,M.STUCCO)
 f.box(6.443,2.028,-11.975,.42,4.071,8.061,0xa27252,M.PLANK)
 f.box(area+1.066,2.099,-D*.5,.203,4.186,D-.661,0x8b6749,M.PLANK)
 // The counters, framed landscape, partitioned desks and waiting chairs
 // are a reconstruction of an office lobby, not a surveyed floor plan.
 const g=f.sub(12.5,-6.851)
 counter(g,9.793,1.255,1.233,0x77472d,cream)
 if(!l)return
 g.box(0,.743,.636,9.679,.076,.073,gold,M.METAL)
 g.box(0,2.828,-1.165,4.479,1.537,.11,0x87241c,M.PLANK)
 sign(g,0,2.839,-1.093,3.955,.407,'WELLS FARGO',cream,'Fraunces',718,3)
 for(let j=-2;j<=2;j++){
  let x=j*1.933
  g.box(x,1.474,.093,.051,.403,.11,onyx,M.METAL)
  g.box(x,1.779,.143,.681,.406,.061,onyx,M.METAL)
  g.box(x,1.493,.642,.416,.469,.027,brass,M.METAL)
  sign(g,x,1.492,.67,.239,.256,String(j+3),paper,'Sans',602)
 }
 for(let j=0;j<5;j++)for(let k=0;k<4;k++){
  let u=2.854+j*4.377,v=-1.896-k*3.882
  f.box(u,3.905,v,1.317,.087,.438,brass,M.METAL)
  f.box(u,3.851,v,1.272,.018,.378,lamp,M.GLOW)
 }
 for(let j=0;j<3;j++){
  let u=f.sub(3.888,-5.052-j*4.335,pi/2)
  counter(u,2.406,.972,1.096,amber,cream)
  u.box(-1.097,1.122,-.051,.121,1.82,3.728,0x705143,M.PLANK)
  u.box(.771,1.26,.014,.578,.452,.068,onyx,M.METAL)
  for(let s of [-1,1]){
   let v=u.sub(0,s*1.037,s<0?pi:0)
   v.box(0,.633,0,.719,.243,.698,0x704331,M.FABRIC)
   v.box(0,.968,.348,.723,.931,.177,0x704331,M.FABRIC)
   v.pole(0,0,.152,.424,.081,chrome,M.METAL)
  }
 }
}
const chrome=0x978d86


function lobbyGlass(f,x,l,t){
 const w=step-.667
 let q=reveal(f,x,w,.141,3.919,.442,red,M.BRICK)
 if(t){
  entry(q,0,0,2.435,3.91,bronze,l,'301',true,2.489,.152,true)
  for(let d of [-1,1])glazing(q,d*(1.212+w/2)/2,w/2-1.212,.184,3.91,1,bronze,l,0,2.49,.063,.628)
  q.box(0,.155,.049,2.361,.041,.921,onyx,M.FABRIC)
  if(l){
   q.box(1.583,1.864,.116,.437,.616,.031,brass,M.METAL)
   q.box(1.583,1.864,.142,.391,.561,.026,onyx,M.METAL)
   sign(q,1.583,2.057,.162,.315,.049,'HOURS',cream,'Sans',591,5)
   for(let j=0;j<6;j++)q.front(1.583,1.962-j*.047,.16,.296-.04*(j%2),.009,paper)
  }
 }else{
  glazing(q,0,w,.391,3.922,4,bronze,l,0,2.406,.057,.78)
  q.box(0,.229,.166,w,.459,.611,brown,M.BRICK)
  q.box(0,.455,.2,w+.055,.089,.537,sill,M.STONE)
 }
 if(l){
  q.box(0,3.796,-.283,w,.171,.138,bronze,M.METAL)
  if(t)return
  for(let j=0;j<4;j++){
   let u=(j-1.5)*w/4
   q.box(u,3.228,-.298,w*.248,1.062,.061,0x90745e,M.FABRIC)
   if(l===2)for(let k=0;k<9;k++)q.front(u,3.702-k*.111,-.258,w*.246,.021,amber,M.STUCCO)
  }
 }
}


function privateBank(f,l){
 const center=(W+end)*.5,w=W-end,stone=0xb87956
 f.box(center,4.24,-.25,w,8.48,.416,red,M.BRICK)
 f.box(center,7.717,-.187,w,1.579,.428,red,M.BRICK)
 f.box(center,H-.035,-.053,w,.076,.344,brown,M.METAL)
 for(let s of [-1,1])f.box(center+s*(w/2-.094),3.472,-.149,.199,6.962,.345,red,M.BRICK)
 const g=f.sub(end+.845,.006),y=4.277
 g.box(0,y,.023,.887,1.036,.159,0x765335,M.METAL)
 g.box(0,y,.095,.856,1.006,.073,stone,M.METAL)
 g.box(0,y,.141,.818,.97,.033,gold,M.METAL)
 sign(g,0,y+.091,.167,.717,.155,'WELLS',paper,'Fraunces',727,1)
 sign(g,0,y-.089,.167,.757,.155,'FARGO',paper,'Fraunces',727,1)
 g.box(1.844,y-.127,.041,2.619,.045,.119,bronze,M.METAL)
 for(let j=l?3:0;j>=0;j--)sign(g,1.872+j*.003,y+.067-j*.009,.148-j*.036,2.678,.368,'The Private Bank',j?brass:0xffda8b,'Sans',660,0,false,true)
 if(!l)return
 for(let x of [.192,3.349]){
  g.box(x,5.204,.021,.159,.211,.095,brass,M.METAL)
  g.pipe([x,5.206,.024],[x,5.404,.538],.029,bronze,M.METAL)
  g.box(x,5.381,.493,.246,.084,.165,bronze,M.METAL)
  g.box(x,5.337,.473,.212,.021,.133,lamp,M.GLOW)
 }
}
export function bank301(b,record,l){
 const f=frame(b),g=f.sub(0,-D,pi/2)
 const s=D-3*step-.523
 lobby(f,l)
 service(f,l)
 rooftop(f,l)
 f.box(start/2,4.25,-.326,start,H,.652,red,M.BRICK)
 f.box(start/2,H-.036,-.184,start,.075,.591,brown,M.METAL)
 fenestration(f,l,4,start)
 fenestration(g,l,3,s)
 for(let i=0;i<4;i++)lobbyGlass(f,start+(i+.5)*step,l,i===3)
 for(let i=0;i<3;i++)lobbyGlass(g,s+(i+.5)*step,l,false)
 privateBank(f,l)
}

