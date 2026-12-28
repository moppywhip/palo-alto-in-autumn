// The low frontage and taller room behind it reuse the earlier cafe's
// stair, soffits and steel-framed gallery. The stair stays screened off.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {pane} from './millwork.js'
import {teaAd,sunLogo} from './varsityDessertArt.js'
import {sunAt,sunInside,sunInset,teaRear,cones,stair,stairRise,snacks} from './university436Plan.js'

const width=sunInside*2,oak=0xb18753,sienna=0xb03532,umber=0x44281f
const offwhite=0xf3eada,peach=0xe6d6c2,metal=M.METAL,timber=M.PLANK
const dark=0x413935,light=0xffe3b7,sides=[-1,1]
const loft=6.819,high=5.044
function floor(f,l){
 const r=rng(436)
 const z=(sunInset+teaRear)/2
 f.flat(0,.006,-z,width,teaRear-sunInset,0x7c7163,M.STONE)
 if(l)for(let j=0;j<22;j++)for(let i=-4;i<5;i++){
  const h=(teaRear-sunInset)/22,w=width/9
  f.flat(i*w,.008,-sunInset-(j+.5)*h,w-.0033,h-.0035,tint(0xb4a795,r.b(.963,1.027)),M.TERRAZZO)
 }
 f.flat(0,.013,-sunInset-.587,1.313,.907,0x4c443c,M.FABRIC)
 if(l===2)for(let j=0;j<17;j++)f.flat(0,.014,-sunInset-.176-j*.048,1.283,.005,0x332c23,M.FABRIC)
 for(let s of sides){
  const v=f.sub(s*sunInside,-teaRear/2,s*pi/2)
  v.front(0,high/2,-.002,teaRear,high+.062,offwhite,M.STUCCO)
  v.box(0,.059,.016,teaRear,.129,.031,umber,timber)
  v.front(s*(teaRear*.5-sunInset*.5),1.533,.009,sunInset+.107,3.148,0xe8c690,timber)
  const q=f.sub(s*sunInside,-(loft+sunInset)/2,s*pi/2)
  const depth=loft-sunInset
  q.front(0,1.586,.014,depth,3.174,s<0?sienna:0xb59469,M.STUCCO)
  if(s<0){
   q.disk(.642,1.903,.032,.615,.615,umber,timber,33)
   q.disk(.642,1.903,.047,.572,.572,offwhite,M.GLAZE,33)
   sign(q,.642,1.992,.053,.778,.389,sunLogo(),umber)
   sign(q,.642,1.664,.053,.724,.207,'Mr. Sun',umber,'Sans',900,-3)
  }else{
   for(let i=0;i<4;i++){
    const x=(i-1.5)*1.075
    q.box(x,1.819,.037,.899,1.218,.041,umber,timber)
    sign(q,x,1.819,.062,.847,1.159,teaAd(i))
    q.box(x+.541,1.59,.036,.049,3.09,.061,oak,timber)
   }
   q.box(0,.447,.041,depth,.864,.069,0xb89163,timber)
   if(l)for(let i=0;i<42;i++)q.box(depth*((i+.5)/42-.5),.474,.079,.063,.754,.024,0xc09a74,timber)
   q.box(0,.894,.067,depth,.059,.109,oak,timber)
  }
 }
}
function stairway(f,l){
 const [left,d,right,D]=stair
 const w=right-left,x=left+w/2
 const n=19,h=stairRise/n,t=(D-d)/n
 const wall=f.sub(right,-(D+d)/2,-pi/2)
 wall.b.quad(wall.p(-(D-d)/2,0,0),wall.p((D-d)/2,0,0),wall.p((D-d)/2,.193,0),wall.p(-(D-d)/2,stairRise+.066,0),offwhite,M.STUCCO)
 f.beam([right,.174,-D],[right,stairRise,-d],.206,.114,offwhite,timber)
 for(let i=0;i<n&&l;i++){
  const u=D-t*(i+.5),y=h*(i+1)
  f.box(x-.014,y-.5*h,-u,w-.072,h+.071,t+.011,0x463834,M.FABRIC)
  f.box(x-.014,y+.033,-u-t*.491,w-.056,.02,.049,oak,timber)
  f.box(right,y+.389,-u,.042,.836,.043,offwhite,timber)
 }
 for(let side of [left+.072,right]){
  f.beam([side,.924,-D],[side,stairRise+.893,-d],.083,.078,0xedd9b0,timber)
  for(let u of [d,D])f.box(side,u===d?stairRise+.434:.492,-u,.102,.971,.115,offwhite,timber)
 }
 // A low gate closes the service stair. The loft rail turns behind it.
 f.box(x,.499,-D-.008,w-.132,.732,.032,0xb2966c,timber)
 f.box(x,.856,-D+.006,w-.092,.057,.064,umber,timber)
 f.box(x,.536,-D-.034,.354,.155,.022,dark,metal)
 sign(f.sub(x,-D-.048,pi),0,.535,.003,.281,.083,'STAFF',offwhite,'Sans',730,3)
 const [a,m,b,Mx]=snacks
 const depth=Mx-m,center=(a+b)/2,mid=(m+Mx)/2
 const q=f.sub(center,-mid,-pi/2)
 q.box(0,.294,0,depth,.55,b-a-.084,0xc7a372,timber)
 q.box(0,.611,0,depth+.03,.073,b-a,0xe7d4af,timber)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const x=i*.441
  q.box(x,.318,.185,.354,.41,.055,0x9a7049,timber)
  q.box(x,.366,.221,.041,.023,.017,0x866a4e,metal)
  if(i%2){
   q.pole(x,-.046,.647,.326,.104,0x64533b,M.GLAZE,.129,9)
   q.pole(x,-.046,.973,.059,.133,oak,timber,.116,9)
   q.front(x,.849,.088,.098,.121,0xe7ddd1)
  }else{
   q.box(x,.894,-.102,.146,.447,.046,umber,timber)
   q.box(x,.844,.009,.317,.044,.284,0xd1ad7f,timber)
   for(let s of sides)for(let y of [.653,.866]){
    q.box(x+s*.079,y+.081,.056,.138,.157,.154,s<0?0xba4d39:0xd2af61)
    sign(q,x+s*.079,y+.112,.139,.093,.041,sunLogo(),offwhite)
   }
  }
 }
}
function ceiling(f,l){
 const back=teaRear,bar=loft+.163
 f.box(0,stairRise-.126,-loft*.5-.123,width+.082,.232,loft+.012,offwhite,timber)
 // Fill the front mezzanine without reaching the casement panes.
 f.box(0,5.295,-2.176,width+.056,.06,3.73,offwhite,M.STUCCO)
 f.box(0,4.216,-.313,width+.101,1.926,.066,peach,M.STUCCO)
 for(let i=-5;i<=5;i++)f.box(i*.538,3.136,-3.421,.102,.151,6.702,offwhite,timber)
 f.box(0,3.011,-.121,width+.048,.16,.194,offwhite,timber)
 f.box(0,3.219,-bar,width,.37,.284,dark,metal)
 for(let t of [stairRise+.144,stairRise+.829])f.box(.546,t,-bar,4.793,.071,.073,peach,timber)
 for(let i=0;i<30&&l;i++)f.box(-1.768+.159*i,stairRise+.428,-bar,.031,.861,.041,offwhite,timber)
 f.box(0,high+.037,-(loft+back)/2,width+.069,.074,back-loft+.149,offwhite,M.STUCCO)
 for(let i=0;i<4;i++)f.box(0,high-.173,-loft-i*2.679,width+.017,.424,.221,0xe2d4bf,M.STUCCO)
 for(let x of [-2.367,2.326]){
  f.pipe([x,4.491,-loft],[x,4.491,-back],.153,peach,metal,.153,9)
  if(l)for(let i=0;i<5;i++){
   const d=loft+i*1.796
   f.pipe([x,4.491,-d],[x,4.491,-d-.094],.167,0xdbceb8,metal,.167,9)
   f.pole(x,-d,4.548,.431,.018,0xab9987,metal)
  }
 }
 for(let [x,d,h]of cones){
  const top=d<loft?3.137:high
  f.pole(x,-d,h+.137,top-h-.118,.007,0x847563,metal,.007,5)
  f.pole(x,-d,h,.158,.175,0xf5ebdb,M.GLAZE,.041,l?11:7)
  f.pole(x,-d,h-.016,.027,.171,light,M.GLOW,.171,l?11:7)
  if(l===2)f.ball(x,h-.02,-d,.042,0xfff4d9,M.GLOW)
 }
 f.front(0,high*.5,-back,width,high,peach,M.STUCCO)
 f.front(0,1.305,-back+.003,width,2.613,0xebe6cf,M.STUCCO)
 const p=f.sub(-.601,-back)
 p.box(0,1.128,.039,1.134,2.262,.075,dark,metal)
 p.box(0,1.101,.073,.997,2.117,.042,0x50453c,timber)
 pane(p,0,.724,1.157,1.993,1,0x362821,23,l,.116,1.62,.032,0x7d8d8e)
 p.box(0,.976,.117,.94,.059,.079,0xb1a99e,metal)
 p.box(0,2.381,.033,.391,.156,.067,offwhite,metal)
 sign(p,0,2.381,.071,.284,.119,'EXIT',0x59ba7e,'Sans',800,4,true)
 if(l){
  f.box(1.78,3.936,-back+.044,1.411,.729,.05,0xddccab,metal)
  for(let i=0;i<10;i++)f.box(1.78,3.653+i*.059,-back+.072,1.331,.033,.029,0x837465,metal)
 }
}
export function loft436(b,l){
 const f=sunAt(b)
 floor(f,l)
 stairway(f,l)
 ceiling(f,l)
}
