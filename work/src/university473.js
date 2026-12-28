// ROOH, 473 University. See references/university473.md for sources,
// the opening-day layout and the later changes to the dining room.
import {M,pi,TAU,sin,cos,tint,rng,ceil} from './palette.js'
import {painting} from './atlas.js'
import {bar473,grill473} from './university473Bar.js'
import {lamps473,indoorTrees,lantern} from './university473Lamps.js'
import {seating473} from './university473Tables.js'
import {blockPrint,portraits} from './university473Art.js'
import {at473,roohPlan,bay,muralX,muralDepth,muralW,clear,barCenter,barStart,barRear,rear,center,emeraldDivider,columnXs,alcoveMiddle} from './university473Plan.js'

const mint=0x9bb9ac,rail=0x788f83,teak=0x653c29,cream=0xf4edde,plaster=0xe8d8bc
const rose=0x991c31,brass=0xc49750,frame=0x42241c
const h=roohPlan.ceiling-roohPlan.y,p=pi/2,sides=[-1,1]

function column(q,l,w=.456){
 q.box(0,2.119,0,w,4.238,w,mint,M.MAPLE)
 for(let [y,H,W]of [[.336,.672,w+.027],[.692,.056,w+.073],[3.96,.076,w+.094],[4.076,.179,w+.163],[4.196,.092,w+.278]]){
  q.box(0,y,0,W,H,W,y===3.96?rail:mint,M.MAPLE)
 }
 if(!l)return
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,i*p)
  f.front(0,2.326,w*.5+.003,w-.16,3.006,0x94b3a6,M.MAPLE)
  for(let s of sides){
   f.box(s*(w*.5-.072),2.333,w*.5+.012,.031,3.038,.03,mint,M.MAPLE,13)
   f.box(0,2.333+s*1.517,w*.5+.013,w-.114,.029,.032,mint,M.MAPLE,49)
  }
 }
}
function wallpaper(q,y,w,h,emerald=false){
 const n=ceil(w/(h+.451)),r=ceil(h/(w+.451))
 for(let i=0;i<n;i++)for(let j=0;j<r;j++)q.front(w*((i+.5)/n-.5),y+h*((j+.5)/r-.5),.022,w/n,h/r,0xffffff,M.SIGN,blockPrint(emerald))
}
function walls(q,l){
 q.flat(0,.002,-12.692,11.11,25.389,0x8e4b2d,M.MAPLE)
 q.box(0,h+.051,-12.648,11.116,.103,25.116,cream,M.STUCCO)
 q.box(0,(h+3.731)*.5,-.314,11.026,h-3.731,.336,mint,M.MAPLE)
 if(l){
  const R=rng(187473)
  for(let i=0;i<48;i++){
   const x=(i-23.5)*.23
   for(let a=.34;a<25.139;){
    const d=Math.min(25.146-a,R.b(1.216,3.15))
    q.flat(x,.004,-a-d/2,.227,d-.005,tint(0x9c5938,R.b(.843,1.163)),M.MAPLE)
    a+=d
   }
  }
 }
 for(let s of sides){
  const f=q.sub(s*clear,-12.719,s*p)
  f.box(0,h/2,-.087,25.135,h,.174,plaster,M.STUCCO)
  f.box(0,.103,.021,25.105,.203,.059,rail,M.MAPLE)
  f.box(0,h-.138,.042,25.112,.178,.094,mint,M.MAPLE)
  f.box(0,h-.053,.084,25.114,.091,.159,rail,M.MAPLE)
  for(let x of [1.61,5.314])column(q.sub(x*s,-.376),l,x<2?.337:.426)
 }
 for(let x of columnXs)column(q.sub(x,-bay),l)
 for(let d of [bay,16.009]){
  q.box(0,h-.214,-d,11.056,.428,.448,mint,M.MAPLE)
  for(let s of sides)q.box(0,h-.086,-d+.247*s,11.028,.169,.123,rail,M.MAPLE)
 }
 q.box(center,h-.241,-10.82,.437,.462,10.023,mint,M.MAPLE)
 if(l)for(let [x,d,w,D]of [[0,2.988,9.732,3.915],[-2.544,10.846,4.092,8.899],[2.887,10.846,3.934,8.899],[0,19.384,9.543,5.431]]){
  for(let s of sides){
   q.box(x+s*w/2,h-.039,-d,.121,.084,D+.138,0xefe1ce,M.MAPLE)
   q.box(x,h-.043,-d+s*D/2,w-.096,.093,.121,0xecdcc6,M.MAPLE)
   q.box(x+s*(w/2-.471),h-.018,-d,.446,.046,.248,0x847973,M.METAL)
   if(l===2)for(let i=0;i<9;i++)q.box(x+s*(w/2-.471)+(i-4)*.047,h-.049,-d,.019,.016,.236,0xc0b8aa,M.METAL)
  }
 }
 q.box(0,1.567,-25.222,11.023,3.147,.153,plaster,M.BRICK)
 // Pilasters framing the bar mirror behind the pair of green trees.
 const west=q.sub(-clear,-barCenter,-p)
 if(l)wallpaper(west,2.579,barRear-barStart,3.573)
 column(q.sub(-5.29,-13.676),l,.364)
}

// Continuous brass reveal, rounded only at the two upper corners.
function alcove(q,l,w,mirror){
 const H=3.247,r=Math.min(.79,w*.254),y=H-r
 if(!mirror)wallpaper(q,(H+.831)*.5,w,H-.831)
 else q.front(0,1.987,.06,w,H-1.006,0x898e83,M.CHROME)
 const c=0xc48845
 q.box(0,H,.146,w-2*r,.117,.252,c,M.METAL)
 for(let s of sides){
  q.box(s*w*.5,(y+.817)/2,.146,.116,y-.802,.252,c,M.METAL)
  const x=s*(w*.5-r)
  for(let i=0;i<12;i++){
   const a=p*i/12,b=p*(i+1)/12
   const vertex=(u,t,z)=>q.p(x+s*t*cos(u),y+t*sin(u),z)
   for(let z of [.022,.272]){
    let P=[vertex(a,r-.057,z),vertex(a,r+.057,z),vertex(b,r+.057,z),vertex(b,r-.057,z)]
    if(s<0)P.reverse()
    q.b.quad(...P,c,M.METAL)
   }
   for(let t of [r-.057,r+.057])q.b.quad(vertex(a,t,.022),vertex(b,t,.022),vertex(b,t,.272),vertex(a,t,.272),c,M.METAL)
   q.b.tri(q.p(s*w/2,H,.075),vertex(a,r,.075),vertex(b,r,.075),plaster,M.STUCCO)
  }
 }
 if(!mirror&&l)for(let j=-1;j<=1;j++){
  q.disk(.357*j,2.009,.102,.144,.144,brass,M.METAL)
  q.disk(.357*j,2.009,.109,.107,.107,j?teak:cream,M.GLAZE)
  q.ring(.357*j,2.009,.111,.081,.081,.012,brass,M.METAL,20,0,TAU)
 }
}

function gallery(q,l){
 const f=q.sub(clear,-10.594,p)
 wallpaper(f,2.879,9.582,3.052)
 f.box(0,.748,.057,9.534,1.496,.115,mint,M.MAPLE)
 f.box(0,1.434,.118,9.584,.068,.237,rail,M.MAPLE)
 f.box(0,1.493,.159,9.586,.069,.342,mint,M.MAPLE)
 if(!l)return
 for(let x of [-3.834,-2.263,1.024,2.551,4.136])lantern(f.sub(x,.206,0,1.528),l)
 // An oval looking-glass surrounded by portraits and small metal plates.
 f.disk(0,2.757,.078,.396,.505,0x585344,M.CHROME,27)
 for(let j=0;j<3;j++)f.ring(0,2.757,.096+.01*j,.38+j*.038,.49+j*.038,.044,j===1?brass:frame,M.MAPLE,31,0,TAU)
 for(let i=0;i<26;i++){
  let a=i*TAU/26
  f.disk(.479*cos(a),2.757+.591*sin(a),.128,.05,.048,i%2?frame:teak,M.MAPLE,7)
 }
 const R=rng(1929473)
 let n=0
 for(let i=-4;i<=4;i++){
  const j=Math.abs(i)
  for(let [k,y]of (j===0?[1.849,3.654]:j===1?[2.077,2.757,3.439]:
   j===2?[1.893,2.499,3.079,3.671]:j===3?[2.17,2.806,3.434]:[2.479,3.145]).entries()){
   const a=i*.781,x=a+R.b(-.038,.038)
   if((j===3&&k===1)||(j===1&&k!==1)||j===4&&k===1){
    const r=R.b(.157,.236)
    f.disk(x,y,.088,r,r,brass,M.METAL)
    f.disk(x,y,.102,r*.721,r*.721,teak,M.GLAZE)
    f.ring(x,y,.113,r*.561,r*.561,.016,brass,M.METAL,21,0,TAU)
    if(l===2)for(let s=0;s<9;s++)f.disk(x+.364*r*cos(s*.699),y+.364*r*sin(s*.699),.119,.023,.022,brass,M.METAL,6)
    continue
   }
   let w=R.b(.488,.667),h=w*.729
   f.box(x,y,.054,w,h,.062,frame,M.MAPLE)
   f.front(x,y,.089,w-.061,h-.067,n%4?0xf3dec5:0x7c5131,M.MATTE)
   f.front(x,y,.094,w-.165,h-.149,0xfff7e6,M.SIGN,portraits(n++%9))
   if(l===2)for(let s of sides)f.box(x+s*(w/2-.036),y,.092,.011,h-.057,.012,brass,M.METAL)
  }
 }
}
function drape(q,w,H,l,c){
 const n=l===2?ceil(w/.065):ceil(w/.139)
 q.box(0,H*.5,0,w,H,.069,tint(c,.8),M.FABRIC)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.pole(x,.021*cos(i*2.8),.016+.015*sin(i),H-.026,w/n*.814,tint(c,.92+.18*sin(i*2.283)),M.FABRIC,w/n*.649,6,false)
 }
 q.box(0,H,.014,w+.057,.055,.147,brass,M.METAL)
}
function curtainRoom(q,l){
 q.box(muralX,2.096,-muralDepth,muralW,4.197,.243,teak,M.MAPLE)
 q.front(muralX,2.112,-muralDepth+.128,muralW,4.213,0xffffff,M.SIGN,painting('Orchids',796,995))
 q.box(-2.701,2.277,-rear,5.58,4.554,.069,mint,M.MAPLE)
 wallpaper(q.sub(-2.697,-rear+.042),2.213,5.526,4.354,true)
 q.box(emeraldDivider,h*.5,-20.39,.141,h,5.089,mint,M.MAPLE)
 wallpaper(q.sub(emeraldDivider-.073,-20.365,p),2.384,5.009,4.135,true)
 wallpaper(q.sub(-clear,-20.36,-p),2.384,5.006,4.135,true)
 drape(q.sub(-3.292,-17.584),4.466,4.313,l,rose)
 drape(q.sub(5.129,-17.616),.717,4.379,l,rose)
 q.box(5.311,1.23,-20.303,.358,2.472,5.114,mint,M.MAPLE)
 q.box(5.248,2.464,-20.302,.512,.093,5.153,rail,M.MAPLE)
 const screen=q.sub(emeraldDivider+.078,-20.41,-p)
 wallpaper(screen,2.934,4.931,2.83,true)
 screen.box(0,1.542,.067,4.931,.058,.127,brass,M.METAL)
 for(let i=0;i<8;i++){
  let x=(i-3.5)*.59
  screen.box(x,.802,.014,.501,1.261,.037,rail,M.MAPLE)
  screen.box(x,.802,.039,.432,1.192,.038,mint,M.MAPLE)
 }
 for(let i=-1;i<=1;i++){
  let x=i*1.233
  screen.disk(x,2.852,.069,.305,.305,teak,M.MAPLE,22)
  screen.ring(x,2.852,.081,.212,.212,.069,brass,M.METAL,21,0,TAU)
  screen.disk(x,2.852,.096,.171,.171,0x576c5b,M.CHROME,21)
 }
 for(let i=0;i<6;i++){
  const f=q.sub(5.119,-18.22-.832*i,p)
  f.box(0,1.531,.02,.589,.812,.046,brass,M.METAL)
  f.front(0,1.531,.053,.553,.777,teak,M.MAPLE)
  f.front(0,1.531,.061,.489,.475,0xffffff,M.SIGN,portraits(i))
 }
 if(!l)return
 for(let i=0;i<3;i++){
  const t=q.sub(-2.681+(i-1)*1.571,-rear+.064)
  t.arch(0,1.089,.04,1.245,2.477,0x543a2d,M.MAPLE)
  t.arch(0,1.151,.051,1.136,2.36,0x7a8b70,M.CHROME)
  t.ring(0,2.946,.068,.558,.558,.042,brass,M.METAL,23)
  t.box(0,1.125,.072,1.326,.057,.112,teak,M.MAPLE)
 }
}
export function dining473(b,l){
 const q=at473(b)
 walls(q,l)
 for(let s of sides)alcove(q.sub(s*clear,-alcoveMiddle,s*p),l,3.922,true)
 alcove(q.sub(-clear,-15.104,-p),l,2.176,false)
 gallery(q,l)
 curtainRoom(q,l)
 seating473(b,l)
 bar473(b,l)
 grill473(b,l)
 indoorTrees(b,l)
 lamps473(b,l)
}
