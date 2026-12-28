// Raspberry glass: two tiers of swept arms carrying candle cups. Pear
// drops and hanging swags cast small scalloped shadows under the cornice.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {at473,roohPlan,columnXs,mangoX,mangoD,spots,glassDrops,bay} from './university473Plan.js'
const gold=0xbb8344,chain=0x72432c,scarlet=0xb90932,crystal=0xf33a4b,claret=0x870627
const light=0xffe2b5
function chandelier(q,l,y,k){
 const h=roohPlan.ceiling-roohPlan.y-y-.03
 q.pole(0,0,.171,h-.224,.012,chain,M.METAL,.011,5)
 q.pole(0,0,h-.058,.064,.051,scarlet,M.METAL,.083,8)
 q.pole(0,0,-.244,.693,.064,claret,M.GLAZE,.022,8)
 q.pole(0,0,-.254,.118,.08,crystal,M.GLAZE,.231,9)
 if(!l)return
 for(let [y,r]of [[-.249,.081],[-.141,.238],[-.088,.112],[.077,.067],[.164,.074],[.407,.117]]){
  q.pole(0,0,y,.052,r,scarlet,M.GLAZE,r*.738,9)
 }
 const N=l===2?10:7
 for(let i=0;i<N;i++){
  const f=q.sub(0,0,TAU*i/N+.258*k)
  for(let row=0;row<(l===2&&i%2?2:1);row++){
   const e=row?.289:.449,y=row?.246:.023
   f.pipe([.109,-.13+row*.27,0],[e*.845,y-.134,0],.021,scarlet,M.GLAZE,.012,5,false)
   f.pipe([e*.845,y-.134,0],[e,y-.096,0],.015,crystal,M.GLAZE,.013,5,false)
   f.pole(e,0,y-.103,.069,.012,scarlet,M.GLAZE,.022,6,false)
   f.pole(e,0,y-.046,.059,.018,scarlet,M.GLAZE,.071,7)
   f.pole(e,0,y+.014,.022,.067,claret,M.GLAZE,.031,7)
   f.pole(e,0,y+.03,.066,.015,0xffbb90,M.GLOW,.017,5)
   if(l<2)continue
   f.ball(e,y+.119,0,.019,light,M.GLOW,.043,.021,5)
   // Asymmetric faceted pendants, a prism on every alternate stem.
   for(let dx of [-.17,-.054,.026]){
    const drop=(dx===-.17?.359:dx>0?.192:.268)+.02*sin(k+i*2)
    const x=e+dx
    f.pipe([e+dx*.8,y-.031,0],[x,y-drop+.051,0],.006,crystal,M.METAL,.007,4,false)
    f.pole(x,0,y-drop-.043,.043,.007,claret,M.GLAZE,.039,5,false)
    f.pole(x,0,y-drop,.081,.039,dx<0?scarlet:crystal,M.GLAZE,.006,5,false)
   }
  }
  if(l<2)continue
  const a=TAU/N
  let P=[.413,-.026,0]
  for(let j=1;j<=5;j++){
   const v=j*.2,end=[.413*cos(v*a),-.026-.119*sin(v*pi),.413*sin(v*a)]
   f.pipe(P,end,.011,crystal,M.GLAZE,.011,4,false)
   f.pole(end[0],end[2],end[1]-.016,.032,.019,claret,M.GLAZE,.014,5)
   P=end
  }
 }
 if(l===2)for(let i=0;i<5;i++){
  const v=q.sub(0,0,i*1.257)
  v.pipe([.042,.464,0],[.303,.071,0],.009,scarlet,M.GLAZE,.014,4)
  for(let j=0;j<=7;j++)v.pole(.053+j*.035,0,.423-j*.052,.037,.021,crystal,M.GLAZE,.014,5)
  v.pole(.119,0,-.363,.219,.005,scarlet,M.GLAZE,.047,6)
 }
 q.pole(0,0,-.469,.199,.013,crystal,M.GLAZE,.075,6)
}

export function sconce473(v,l){
 v.disk(0,-.136,.012,.101,.116,gold,M.METAL,10)
 v.pipe([0,-.141,.014],[0,-.141,.201],.019,gold,M.METAL,.026,6)
 v.pole(0,.2,-.211,.237,.019,gold,M.METAL,.012,7)
 v.pole(0,.2,.017,.214,.131,light,M.GLOW,.091,10)
 if(l===2){
  v.pole(0,.2,.015,.009,.132,gold,M.METAL,.132,11,false)
  v.pole(0,.2,.227,.008,.094,gold,M.METAL,.094,11,false)
  v.ball(0,-.191,.201,.03,gold,M.GLAZE,.061,.032,6)
 }
}
export function lantern(v,l){
 v.pole(0,0,0,.038,.084,chain,M.METAL,.073,8)
 v.pole(0,0,.038,.206,.076,0xec9d43,M.GLOW,.083,8)
 v.pole(0,0,.239,.053,.096,chain,M.METAL,.047,9)
 v.pole(0,0,.292,.018,.05,gold,M.METAL,.057,9)
 if(l===2){
  v.ring(0,.311,0,.041,.041,.008,gold,M.METAL)
  for(let i=0;i<6;i++)v.pole(.079*cos(i*1.047),.079*sin(i*1.047),.034,.209,.007,chain,M.METAL,.007,4,false)
 }
}
export function lamps473(b,l){
 const q=at473(b)
 for(let [i,[x,d,h]]of glassDrops.entries())chandelier(q.sub(x,-d,i*1.765,h),l,h,i)
 for(let x of columnXs)for(let s of [-1,1])sconce473(q.sub(x,-bay+.247*s,s===-1?pi:0,2.066),l)
 for(let s of [-1,1])for(let x of [1.58,5.226])sconce473(q.sub(x*s,-.585,pi,2.247),l)
 if(!l)return
 for(let [x,d]of spots){
  q.pole(x,-d,4.427,.047,.096,0xc6b4a2,M.METAL,.09,9)
  q.pole(x,-d,4.419,.013,.059,light,M.GLOW,.064,9)
 }
}
export function indoorTrees(b,l){
 const q=at473(b)
 for(let s of [-1,1]){
  const v=q.sub(mangoX*s,-mangoD,s*1.31)
  const R=rng(22417+s*32)
  for(let j=0;j<3;j++){
   let t=v.sub(0,0,j*TAU/3)
   const trunk=0x755033
   t.pipe([.075,1.075,0],[.12,1.603,.064],.049,trunk,M.BARK,.043,6,false)
   t.pipe([.12,1.603,.064],[.074,2.223,-.041],.042,trunk,M.BARK,.038,6,false)
   for(let i=0;i<6;i++){
    const a=TAU*(i/17-.18),r=R.b(.314,.768),h=R.b(2.531,3.481)
    const x=r*cos(a),z=r*sin(a),Y=1.992+.038*i
    t.pipe([.094,Y,-.03],[.694*x,h-.242,z*.73],.028,trunk,M.BARK,.014,5,false)
    t.pipe([.694*x,h-.242,z*.73],[x,h,z],.015,trunk,M.BARK,.004,5,false)
    const green=R.pick([0x507333,0x244b26,0x5b762f,0x405e26,0x273e1c])
    // Slender mango leaves on arching stems, drooping below each tip.
    for(let k=0;k<(l===2?12:4);k++){
     const turn=k*2.39996
     const v=t.sub(x+cos(turn)*R.b(.021,.307),z+sin(turn)*R.b(.016,.316),turn,h+R.b(-.197,.163))
     if(!l){v.ball(0,0,0,.198,green,M.MATTE,.269,.183,5);break}
     const c=tint(green,R.b(.73,1.156))
     for(let j=0;j<(l===2?7:4);j++){
      const f=v.sub(0,0,j*2.386)
      const w=R.b(.029,.067),d=R.b(.087,.272),drop=R.b(.137,.346)
      const A=f.p(0,0,0),B=f.p(.725*d,-drop*.341,-w),C=f.p(.683*d,-drop*.269,0),D=f.p(.718*d,-drop*.311,w),E=f.p(d,-drop,.017)
      f.b.tri(A,C,B,c,M.MATTE)
      f.b.tri(A,D,C,tint(c,.744),M.MATTE)
      f.b.tri(C,E,B,tint(c,.886),M.MATTE)
      f.b.tri(C,D,E,tint(c,.637),M.MATTE)
     }
    }
   }
  }
 }
}
