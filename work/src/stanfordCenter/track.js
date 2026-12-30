// The shoe wall is graded by last and colour. Each runner has a
// stepped foam sole, inset heel counter, lacing, mesh toe and side N.
import {M,pi,TAU,cos,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {form,folded} from '../stanfordMall/merch.js'
import {desk,rounded,rack} from '../stanfordMall/retail.js'
import {cushion} from './upholstery.js'
import {furnishing,sides,visit} from './promenade.js'
import {mirror} from '../stanfordMall/fittings.js'
import {install} from './structures.js'
import {seatRow} from '../benches.js'

const red=0xc72a35,white=0xf6f0e7,steel=0x88888b,ink=0x282933,chalk=0xe8dfcf,black=0x252326,beech=0xd9ac74
const ash=0x858284,snow=0xe6e4dd,camel=0xb39267,lime=0xd6d54d,teal=0x305662,blue=0x285d91
const shoes=[
 [0xa19e94,0x63605b,white],[ink,0x4d4e56,white],[snow,0x797981,0xcb2434],
 [chalk,camel,ink],[red,0x692331,snow],[blue,0xe6e1de,0x627284],
 [lime,0x625445,ink],[teal,0x293043,snow],[0xc8acac,0x977983,white],[0xb1bece,0x717589,0xf7f6ef]
]
const shirts=[ink,white,steel,red,ink,snow,teal,white,blue,steel],P=pi/2
function trainer(q,l,k){
 const [body,overlay,trim]=shoes[k%shoes.length]
 const mid=k%5===0?0xcabb9c:white
 q.box(0,.009,.011,.112,.017,.26,black,M.MATTE)
 q.box(0,.029,-.011,.113,.036,.235,mid,M.MATTE)
 if(!l){q.box(0,.066,0,.107,.077,.236,body,M.FABRIC);return}
 q.beam([0,.025,.083],[0,.043,.169],.027,.105,mid,M.MATTE)
 q.pole(0,-.104,.028,.031,.053,mid,M.MATTE,.057,8)
 q.ball(0,.062,.089,.059,body,M.FABRIC,.037,.084,7)
 q.ball(0,.081,-.044,.054,body,M.FABRIC,.063,.107,8)
 q.ball(0,.087,-.104,.051,overlay,M.FABRIC,.056,.056,7)
 q.pole(0,-.073,.122,.021,.041,overlay,M.FABRIC,.049,9)
 q.pole(0,-.074,.14,.006,.028,black,M.MATTE,.035,8)
 if(l===2)for(let i=0;i<5;i++){
  const z=.069-i*.021
  q.beam([-.035,.098+.011*i,z+.006],[.036,.098+.011*i,z-.011],.006,.006,white,M.FABRIC)
 }
 for(let s of sides){
  const x=s*.055
  q.beam([x,.059,-.131],[x,.084,-.026],.019,.009,overlay,M.FABRIC)
  q.beam([x,.052,.074],[x,.071,.128],.012,.008,overlay,M.FABRIC)
  if(l===2)q.box(x,.034,-.095,.011,.019,.061,overlay,M.METAL)
  const n=(z,y,b,h)=>q.beam([s*.061,y,z],[s*.061,h,b],.012,.007,trim,M.MATTE)
  n(-.048,.062,-.036,.114);n(-.036,.114,.011,.062);n(.011,.062,.023,.114)
 }
}
function runners(f,l,w,d,k){
 const n=Math.round((w-.261)/.519)
 f.box(0,1.52,-.154,w,3.039,.119,beech,M.MAPLE)
 f.box(0,.19,0,w,.374,.485,white,M.METAL)
 f.box(0,.388,.01,w,.022,.451,0xffedc6,M.GLOW)
 sign(f,0,2.772,-.085,Math.min(2.123,w*.714),.151,['Running','Lifestyle','Training','Kids'][k],ink,'Sans',661,4)
 if(l)for(let i=1;i<=3;i++)f.box(-w/2+w*i*.25,1.509,-.097,.009,2.977,.021,camel,M.MAPLE)
 for(let i=0;i<n;i++)for(let j=0;j<5;j++){
  const x=(i+.5-n/2)*(w-.14)/n,y=.617+j*.405
  f.box(x,y,.003,.348,.026,.185,snow,M.METAL)
  if(!l&&j%2)continue
  trainer(f.sub(x,.049,P+.087,y+.015),l,k*5+j+n-i)
  if(l===2){
   f.box(x,y-.036,-.036,.039,.068,.124,steel,M.METAL)
   f.box(x+.089,y-.013,.104,.093,.054,.014,white,M.MATTE)
   f.box(x+.089,y-.011,.114,.055,.009,.011,ink,M.MATTE)
  }
 }
}
function changing(q,l,w,d,k){
 q.box(0,1.489,0,w,2.978,d,white,M.STUCCO)
 if(k)mirror(q,l,w-.177,2.114,ink,.104)
 else for(let s of sides){
  const f=q.sub(0,0,s===1?0:pi)
  f.box(0,1.261,.089,w-.241,2.522,.045,beech,M.MAPLE)
  if(l){
   f.box(-w*.289,1.067,.142,.056,.247,.081,ink,M.METAL)
   sign(f,0,2.717,.109,w*.783,.117,'Fitting Room',ink,'Sans',604,1)
  }
 }
}
function pad(f,l,w,d){
 rounded(f,.013,.243,w,d,.137,beech,M.MAPLE)
 cushion(f.sub(0,0,0,.356),l,w,.236,d,0x585961,0,.032,ash)
 if(l)for(let s of sides)for(let j=0;j<3;j++)f.box(0,.328+j*.044,d*.496*s,w-.241,.008,.037,0x45434a,M.FABRIC)
}
function fit(q,l,w,d){
 const blue=0x6cabc7
 q.box(0,1.527,-.48,w,3.054,.089,white,M.STUCCO)
 sign(q,0,2.422,-.428,w*.683,.13,'Fit analysis',ink,'Sans',626,3)
 q.box(0,1.63,-.409,1.14,.69,.063,ink,M.MATTE)
 q.box(0,1.632,-.37,1.099,.633,.024,0x294963,M.METAL)
 q.box(0,.058,.164,.894,.116,.671,ink,M.METAL)
 q.box(0,.122,.164,.681,.027,.573,black,M.MATTE)
 for(let s of sides){
  q.box(s*.418,.119,.164,.05,.129,.639,steel,M.METAL)
  q.box(s*.412,.19,.164,.051,.014,.579,blue,M.GLOW)
  for(let i=0;i<17;i++){
   const a=i*.026
   q.box(s*.139,1.429+a,-.349,.121+.038*sin(a*18+1.38),.017,.006,blue,M.GLOW)
   q.box(s*.147,.138,.392-a,.094,.003,.014,steel,M.METAL)
  }
 }
}
function runnersRack(p,l,w,d,k){
 rack(p,w,l,k?[ink,red,white,blue,snow]:shirts,k?1:0,steel,1.744,false)
}
function plinth(f,l,w,d,k){
 f.pole(0,0,.012,.384,w*.486,beech,M.MAPLE,w*.486,26)
 f.pole(0,0,.38,.051,w*.49,snow,M.MATTE,w*.49,26)
 if(k>1){
  for(let j=-1;j<=1;j++)trainer(f.sub(j*.301,0,j*.471,.434),l,2+j+k)
  return
 }
 form(f.sub(0,0,0,.438),l,k?red:ink,false,1.027)
 for(let s of sides)trainer(f.sub(s*.21,.277,.19*s,.433),l,k+2)
}
function counter(p,l,w,d){
 desk(p,l,w,d,beech,M.MAPLE,white,'new balance',red)
}
function fold(q,l,w,d){
 rounded(q,.002,.679,w,d,.079,beech,M.MAPLE)
 rounded(q,.681,.053,w+.019,d+.021,.081,snow,M.MATTE)
 for(let j of sides)for(let i=-1;i<=1;i++)
  for(let k=0;k<4;k++)folded(q.sub(0,0,0,.736+.081*k),.494*i,j*.21,shirts[(i+4+j*2)%shirts.length],l,.41,.081,.347)
}
function loop(f,[r,y],l){
 const n=46
 for(let j=0;j<n;j++){
  const a=j*TAU/n,b=a+TAU/n
  const p=[r*cos(a),y,r*sin(a)],q=[r*cos(b),y,r*sin(b)]
  f.beam(p,q,.056,.099,steel,M.METAL)
  if(l)f.beam([p[0],y-.029,p[2]],[q[0],y-.029,q[2]],.022,.066,0xfff2d4,M.GLOW)
 }
}
export function footwear(plan,u,h){
 const place=(...args)=>furnishing(plan,u,...args)
 const bench=(x,z,a,w,n)=>{
  const f=place(x,z,a,w,.741,pad)
  plan.nav.push(g=>seatRow(g,f.sub(0,.126),'New Balance',n,.719,.465))
 }
 for(let [x,z,w]of [[10.977,-3.976,2.468],[4.087,-6.419,2.102],[19.286,-7.832,1.783]])
  install(plan,u.q.sub(x,z),loop,[w,h-.142],w+.161)
 place(.584,-5.123,-P,8.34,.428,runners,0)
 place(7.306,-11.232,0,5.105,.471,runners,1)
 place(13.036,-11.204,0,2.817,.504,runners,2)
 place(23.014,-12.124,P+.084,5.761,.51,runners,3)
 place(1.982,-10.561,0,2.165,1.042,fit)
 place(3.94,-11.037,0,1.019,.162,changing,1)
 place(8.306,-5.171,0,1.241,1.241,plinth,0)
 place(6.934,-4.524,-.16,1.017,1.017,plinth,2)
 place(4.766,-1.316,.14,1.216,1.216,plinth,1)
 place(2.974,-1.491,0,1.24,1.24,plinth,3)
 bench(4.168,-4.044,P,2.225,2)
 bench(4.219,-7.895,-P,2.171,2)
 bench(8.877,-8.261,pi,1.946,2)
 place(13.209,-2.483,-P,2.873,.654,runnersRack,0)
 place(13.844,-6.886,0,2.851,.871,fold)
 place(16.673,-2.767,-.08,1.713,.657,runnersRack,1)
 place(18.413,-5.838,0,2.411,.638,runnersRack,0)
 place(19.255,-8.804,-.165,1.722,.887,fold)
 place(21.127,-3.061,P+.116,2.464,.617,runnersRack,1)
 place(21.489,-7.19,P+.092,2.167,.683,runnersRack,0)
 place(17.65,-13.639,0,3.147,.866,counter)
 for(let j=0;j<3;j++)place(16.205+1.938*j,-16.172,0,1.888,.157,changing,0)
 visit(plan,u,[[2.225,-6.91,pi,28],[5.426,-2.891,-1.581,35],[6.183,-9.791,-1.596,31],
  [13.068,-7.921,1.41,24],[16.872,-14.691,1.384,21],[17.886,-12.419,-1.536,36],
  [21.304,-11.863,-.132,27],[18.617,-4.617,-1.657,29]])
}
