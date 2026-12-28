import {M,pi,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass,tablet} from './display.js'
import {silver} from './millwork.js'
import {vessel} from './ceramic.js'
import {pinkCup} from './juiceWorks.js'
import {menu508,town508} from './juicePrint.js'
import {insideBar,overBar} from './university508Plan.js'

const iron=0x292826,ink=0x171717,black=0x393634,pearl=0xf8ecd8,brass=0x97633c
const stone=0xb9afa1,chalk=0xe1d7c6,steel=0x979491,lid=0xf3d2cc
const sides=[-1,1],top=1.031
function copper(p,l){
 p.pole(0,0,2.491,.561,.008,ink,M.METAL,.008,5)
 p.pole(0,0,2.466,.085,.041,iron,M.METAL,.041,8)
 vessel(p,0,2.144,0,.578,.341,.578,iron,M.METAL,
  [[1,0],[.954,.334],[.853,.571],[.644,.767],[.273,1]],l===2?21:10)
 p.pole(0,0,2.14,.013,.256,0xffdeb2,M.GLOW,.259,12)
 if(l===2)p.pole(0,0,2.146,.007,.289,brass,M.CHROME,.287,20)
}
function pineapple(p,l,R){
 const c=R.pick([0xb38735,0xc19239,0xa58342,0x938238])
 p.ball(0,.111,0,.093,c,M.FABRIC,.125,.099,l===2?9:6)
 if(l===2)for(let i=0;i<10;i++)for(let j=0;j<8;j++){
  const a=(i+.496*j)*pi/5,y=.011+j*.027,v=.096*Math.sqrt(1-((y-.111)/.125)**2)
  const q=p.sub(v*cos(a),v*sin(a),a-pi/2)
  q.disk(0,y,.001,.024,.023,tint(c,j===2?.692:.735),M.FABRIC,4)
  q.disk(0,y+.004,.003,.011,.012,0xdca54a,M.MATTE,4)
 }
 for(let i=0;i<(l===2?13:6);i++){
  const a=i*2.401,h=R.b(.302,.469),r=R.b(.091,.18)*(.486-h)*6+.018
  const q=p.sub(0,0,a)
  const A=q.p(-.015,.186,0),B=q.p(.017,.193,0),C=q.p(.001,h,r)
  const tone=R.pick([0x4b6032,0x4c6538,0x5c713f,0x6e7a51])
  q.b.tri(A,B,C,tone,M.FABRIC);q.b.tri(B,A,C,tint(tone,.818),M.FABRIC)
 }
}
function croissant(p,l,color){
 for(let i=-3;i<=3;i++){
  const k=Math.abs(i)/3,r=.036-.018*k
  p.ball(i*.021,r*.812,k*k*.042,r*.763,tint(color,1+.144*(i%2)),M.MAPLE,r,r*1.228,l===2?7:5)
 }
}
function cases(q,l){
 const v=q.sub(.621,-4.98,0,top)
 const w=7.637,h=.671,d=.488
 glass(v,0,w,.004,h,d*.5,.261)
 for(let s of sides){
  const r=v.sub(s*w/2,0,-s*pi/2)
  glass(r,0,d,.003,h,.002,.353)
  r.box(0,h/2,.006,.019,h,.014,steel,M.METAL)
 }
 v.box(0,h,.001,w+.008,.014,d+.016,silver,M.CHROME)
 v.box(0,h-.021,.156,w-.033,.016,.032,0xffdbb2,M.GLOW)
 v.box(-2.27,.272,0,3.068,.012,d-.023,silver,M.METAL)
 for(let j=1;j<6;j++)v.box(w*(j/6-.5),h*.5,.236,.012,h,.013,steel,M.METAL)
 if(!l)return
 const R=rng(5082),fruit=[0xd7932a,0xb13325,0xaaba4a,0xd79823,0xa8ac37,0xe0b04f]
 for(let i=0;i<12;i++){
  const u=(i-5.5)*.624,F=v.sub(u,0)
  if(i>=5){
   baskets(F,l,R,i)
   continue
  }
  for(let j=0;j<2;j++){
   const y=j?.278:.006,t=F.sub(0,.023,0,y)
   t.box(0,.018,0,.566,.036,.357,i%4===0?0x563a24:0x8e6136,M.MAPLE)
   t.box(0,.056,.118,.132,.058,.015,pearl,M.MATTE)
   if(l===2)t.front(.002,.058,.128,.097,.008,0x947f6a,M.MATTE)
   if(i<4){
    for(let m=0;m<(l===2?5:2);m++){
     const k=t.sub((m%3-1)*.181+R.b(-.014,.014),m>=3?-.117:.063,R.b(-.287,.27),.036)
     if(!j)croissant(k,l,R.pick([0xc98738,0xc07a28,0xd7983e]))
     else{
      k.pole(0,0,0,.047,.044,0xa7734a,M.FABRIC,.057,7)
      k.ball(0,.055,0,.061,R.pick([0x8f4f26,0xae6a31,0xca843a]),M.MATTE,.045,.06,6)
      if(l===2)k.ball(.014,.098,.01,.012,0x5b3321,M.MATTE,.009,.013,5)
     }
    }
   }else if(j){
    for(let m=0;m<(l===2?7:3);m++){
     const k=t.sub(((m%4)-1.57)*.127+R.b(-.022,.023),m>=4?-.094:.043),r=R.b(.053,.066)
     k.ball(0,.038+r,0,r,tint(fruit[i-4],R.b(.822,1.075)),M.GLAZE,r*R.b(.852,1.091),r,6)
     if(l===2)k.pole(0,0,.025+r*2,.037,.006,0x685131,M.MAPLE,.003,4)
    }
   }else for(let m=0;m<3;m++){
    const k=t.sub(.131*(m-1.5),.023,0,.032)
    const c=R.pick([0x65843d,0xca4b2a,0xdd862f,0xdfaa27])
    k.pole(0,0,0,.144,.044,c,M.GLAZE,.044,7)
    k.pole(0,0,.132,.031,.042,c,M.GLAZE,.019,7)
    k.pole(0,0,.159,.021,.021,ink,M.METAL,.022,7)
    k.pole(0,0,.028,.065,.045,lid,M.MATTE,.046,7,false)
   }
  }
 }
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  const x=5.867+i*.228+R.b(-.022,.022)+.029*(j%2)
  pineapple(q.sub(x,-5.143+j*.205,R.b(-1,1),top),l,R)
 }
 for(let i=0;i<3;i++){
  const x=3.804+i*.148
  q.pole(x,-5.119,1.717,.165,.053,lid,M.MATTE,.062,10)
  if(l===2)for(let j=0;j<4;j++)q.pole(x,-5.119,1.861+.013*j,.009,.065,lid,M.MATTE,.065,10)
 }
}
function espresso(p,l){
 p.box(0,.331,0,1.019,.358,.537,steel,M.METAL)
 p.box(0,.433,.024,1.044,.094,.551,0x9c795d,M.CHROME)
 p.box(0,.48,.094,1.068,.056,.621,silver,M.CHROME)
 for(let s of sides)p.box(s*.477,.132,.037,.061,.236,.502,iron,M.METAL)
 if(!l)return
 p.front(0,.313,.272,.878,.134,0x545657,M.CHROME)
 for(let i=-1;i<=1;i++){
  const q=p.sub(i*.301,0)
  q.pole(0,.192,.093,.091,.051,0xc2c6bf,M.CHROME,.076,9)
  q.pipe([0,.119,.193],[.053,.137,.359],.021,black,M.METAL,.024,7)
  q.box(0,.314,.274,.151,.072,.018,0xd7e3e4,M.GLOW)
  q.pole(0,.077,.508,.099,.057,pearl,M.GLAZE,.043,9)
 }
 for(let s of sides){
  const b=p.sub(s*.681,.038)
  b.pole(0,0,.008,.324,.1,steel,M.CHROME,.082,9)
  b.pole(0,0,.324,.147,.081,ink,M.METAL,.093,8)
  b.pole(0,0,.471,.224,.036,0x693921,M.GLAZE,.136,10)
  b.pole(0,0,.695,.021,.14,ink,M.METAL,.137,10)
 }
}
function blender(q,l,i){
 q.box(0,.116,0,.242,.233,.212,0x544f4a,M.METAL)
 q.box(0,.235,0,.256,.046,.222,0x282522,M.METAL)
 q.pole(0,0,.258,.266,.081,[0xce8134,0x7a873c,0xc47846][i],M.GLAZE,.111,8)
 q.pole(0,0,.524,.027,.116,ink,M.METAL,.119,8)
 if(l===2){
  q.ring(.094,.405,0,.069,.086,.016,silver,M.CHROME,9,-pi*.5,pi*.5)
  q.disk(0,.107,.111,.033,.033,silver,M.CHROME,8)
  q.disk(.066,.11,.114,.009,.009,0x92df71,M.GLOW,6)
 }
}
function preparation(f,l){
 const q=f.sub(-.308,-7.284)
 q.box(0,.517,0,13.807,1.031,.787,0x837668,M.METAL)
 q.box(0,1.037,.016,13.832,.059,.827,steel,M.CHROME)
 q.box(0,.108,.382,13.797,.149,.064,ink,M.METAL)
 q.box(0,1.212,.279,13.789,.327,.034,steel,M.METAL)
 for(let i=0;i<17;i++){
  let u=(i-8)*.81
  q.front(u,.536,.397,.791,.741,tint(0x94867b,.943+.091*cos(i)),M.METAL)
  if(l)q.box(u,.841,.427,.314,.022,.043,silver,M.CHROME)
 }
 q.box(0,1.935,-.292,13.873,3.347,.351,black,M.METAL)
 q.front(0,2.13,-.109,13.811,2.071,0xe8e1db,M.SIGN,town508())
 for(let i=0;i<3;i++){
  let u=(i-1)*1.699
  q.box(u,2.248,.008,1.687,1.213,.133,ink,M.METAL)
  q.front(u,2.248,.077,1.639,1.163,0xf9efea,M.LIT,menu508(i))
  if(l)for(let s of sides){
   q.pole(u+s*.581,.009,2.836,.237,.012,iron,M.METAL,.011,6)
   q.box(u+s*.581,1.587,.033,.047,.112,.067,silver,M.CHROME)
  }
 }
 for(let s of sides){
  const v=q.sub(4.86*s,.205)
  v.box(0,1.764,.014,3.721,.076,.491,iron,M.METAL)
  v.box(0,1.721,.152,3.652,.014,.053,0xffecb6,M.GLOW)
  if(l)for(let j=0;j<16;j++){
   if(j%5===0)continue
   let u=(j-7.5)*.231
   v.pole(u,0,1.802,.215,.066,j%2?0x897966:0x9f7754,M.GLAZE,.069,8)
   v.pole(u,0,2.017,.028,.071,silver,M.CHROME,.069,8)
  }
 }
 if(!l)return
 for(let i=0;i<3;i++)blender(q.sub(3.77+i*.413,.137,0,1.067),l,i)
 espresso(q.sub(-4.751,0,0,1.067),l)
 for(let i=0;i<12;i++){
  const v=q.sub(-2.68+i*.493,.144,0,1.066)
  v.box(0,.124,0,.472,.242,.403,i%3?0x615b56:0x797475,M.METAL)
  v.box(0,.247,0,.444,.016,.376,0xada297,M.CHROME)
  v.box(0,.268,0,.118,.034,.057,black,M.METAL)
 }
}
export function bar508(f,l){
 const [a,b,c,d]=insideBar,x=(a+c)*.5,w=c-a,h=d-b,z=-(b+d)*.5
 const q=f.sub(x,z)
 q.box(0,.101,0,w-.122,.198,h-.111,ink,M.METAL)
 q.box(0,.559,0,w,.852,h,black,M.METAL)
 q.box(0,top-.028,0,w+.05,.056,h+.057,stone,M.STONE)
 for(let i=0;i<43;i++){
  let u=w*((i+.5)/43-.5)
  q.front(u,.549,h*.5+.004,w/43-.013,.831,tint(0x423e38,.982+.076*sin(i)),M.METAL)
  if(l===2)q.front(u-w/86+.002,.549,h*.5+.005,.006,.819,0x171617)
 }
 sign(q,-5.184,.539,h*.5+.015,2.153,.239,'JOE & THE JUICE',0xffe5cc,'Sans',546,2,true)
 f.box(x,3.331,-5.792,w+.812,.56,3.501,chalk,M.METAL)
 for(let u of overBar)copper(f.sub(u,-4.809),l)
 cases(f,l)
 preparation(f,l)
 tablet(f,-5.922,-5.023,top,l)
 tablet(f,-5.329,-4.901,top,l,1)
 if(!l)return
 for(let u of [-6.671,-4.379,-3.978,4.951,5.346])pinkCup(f.sub(u,-5.045,.183,top),l,1)
 for(let i=0;i<11;i++){
  const u=-5.971+i*1.159
  f.pole(u,-6.202,2.856,.198,.016,silver,M.METAL,.016,5)
  f.ball(u,2.831,-6.202,.039,0xffd599,M.GLOW,.071,.039,8)
 }
 for(let z of [-5.629,-6.788])f.box(x,3.044,z,w+.419,.029,.052,silver,M.METAL)
}

function baskets(p,l,R,n){
 const wood=0xa96c36
 if(n===6||n===9){
  const q=p.sub(0,.018)
  q.box(0,.104,0,.532,.142,.359,0x69523f,M.MAPLE)
  for(let i=0;i<3;i++)q.box(0,.047+i*.057,.174,.546,.037,.023,wood,M.MAPLE)
  for(let x of [-.134,.091])pineapple(q.sub(x,.034,R.b(-1,1),.141),l,R)
 }else if(n===7||n===10){
  const q=p.sub(.027,0)
  for(let [j,x]of [-.132,.118].entries()){
   const c=j?0x996539:0xaf8948,h=j?.296:.424
   q.pole(x,0,.007,h,.092,c,M.GLAZE,.102,10)
   q.pole(x,0,h+.007,.031,.108,silver,M.CHROME,.107,12)
   q.pole(x,0,h*.298,.078,.111,0xdfcfb2,M.MATTE,.107,10,false)
   if(l===2)for(let k=0;k<18;k++){
    const r=R.b(.045,.091),a=k*2.421
    q.ball(x+r*cos(a),h-.012+r*.433,r*sin(a),.028,tint(c,1.09+R()*.322),M.MAPLE,.026,.031,5)
   }
  }
 }else{
  const tone=n===5?0xd69129:n===11?0x92a041:0xbd4137
  const q=p.sub(0,0,R.b(-.138,.167))
  q.pole(0,0,.024,.118,.163,0xa77044,M.MAPLE,.238,14)
  q.pole(0,0,.133,.019,.24,0xd6ac79,M.MAPLE,.239,16)
  for(let j=0;j<(l===2?13:6);j++){
   const a=j*2.399,r=R.b(.145,.18)*(1-j/17),s=R.b(.047,.061)
   const t=q.sub(r*cos(a),r*sin(a))
   const y=.138+.044*Math.floor(j/4)+R.b(-.008,.009)
   t.ball(0,y,0,s,tint(tone,R.b(.861,1.131)),M.GLAZE,s*1.125,s,l===2?7:5)
   if(l===2)t.pole(0,0,y+s-.005,.029,.004,0x653d21,M.MATTE,.002,4)
  }
 }
}
