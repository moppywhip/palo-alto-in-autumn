// Six shed dormers cut right through the paired pitches above the hall.
// Depth is measured down either side from the line joining the chimneys.
import {M,pi,abs,max,min,round,tint} from './palette.js'
import {post,cream,white,iron,brown,seam,sash,navy,hearth} from './macArthurMillwork.js'
import {front,landing,naves,wing,hall,tip,wall} from './macArthurPlan.js'
const slate=0x706962,ridge=6.921,axis=1.06,slope=.338
const crossRidge=5.697,span=5.206,valley=wing-span
const hip=(ridge-crossRidge)/slope
const knee=hip+span,eave=crossRidge-span*slope
const pitch=d=>ridge-d*slope
const ash=0x695b51
// Explicit world-unit UV coordinates on the cut panels keep the shingle
// courses and painted soffit boards continuous through dormer junctions.
function plate(q,pts,c=slate,m=M.ROOF,lining=post,t=.098){
 const [a,b,d,e]=pts
 const point=(p,y=0)=>q.p(p[0],p[1]+y,p[2])
 function tri(a,b,c,v,m,h){
  const k=m===M.ROOF?2.851:2.106
  q.b.tri(point(a,h),point(b,h),point(c,h),v,m,null,[a[0]/k,-a[2]/k,b[0]/k,-b[2]/k,c[0]/k,-c[2]/k])
 }
 if((b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2])<0)return plate(q,[...pts].reverse(),c,m,lining,t)
 tri(a,b,d,c,m,0);tri(d,b,a,lining,M.PLANK,-t)
 if(e){tri(a,d,e,c,m,0);tri(e,d,a,lining,M.PLANK,-t)}
}
function lid(f,x,l,top){
 const w=2.216,W=1.914,d=4.966,e=5.478,D=1.04
 const low=pitch(d)-.041,h=p=>pitch(D)+.014-(p-D)*.073
 const v=h(d)-.102,T=h(e),q=f.sub(x,0)
 const sashW=W*.5-.043
 for(let k=0;k<4;k++)sash(q.sub(0,d),W*(-.75+.5*k),sashW,low+.052,v-.017,l,2,1)
 q.box(0,low-.004,d-.052,2*W+.145,.132,.238,post)
 q.box(0,v,d-.052,2*W+.184,.112,.249,cream)
 for(let s of [-1,1]){
  let t=q.sub(s*(W+.075),d,-s*pi/2)
  const panel=(x,c,flip)=>{
   const a=q.p(x,h(d)-.041,d),b=q.p(x,low-.012,d),g=q.p(x,pitch(D)-.012,D)
   if(flip)q.b.tri(a,b,g,c,M.PLANK)
   else q.b.tri(g,b,a,c,M.PLANK)
  }
  panel(s*(W+.138),brown,s<0);panel(s*(W-.008),post,s>0)
  q.beam([s*(W+.049),low-.033,d+.059],[s*(W+.049),v+.038,d+.059],.126,.127,post)
  q.beam([s*(W+.136),pitch(D),D],[s*(W+.136),low,d+.067],.091,.118,post)
  q.beam([s*(w-.039),h(.99)-.052,.99],[s*(w-.039),T-.052,e],.129,.096,cream)
  if(l)for(let j=0;j<12;j++){
   let u=d-.122-j*.298
   let a=pitch(u),b=h(u)-.091
   if(b>a)q.box(s*(W+.154),(a+b)/2,u,.038,b-a,.033,cream)
  }
 }
 plate(q,[[-w,T,e],[w,T,e],[w,h(D),D],[-w,h(D),D]],0x776e67,M.ROOF,post,.081)
 q.box(0,T-.035,e,w*2+.031,.109,.083,cream)
 q.box(0,T+.018,e+.005,w*2+.045,.026,.089,ash,M.METAL)
 if(l)for(let j=-3;j<=3;j++)q.beam([j*.654,h(1.021)-.134,1.021],[j*.654,T-.13,e+.044],.141,.112,post)
}
function bar(q,l){
 for(let s of [-1,1]){
  const f=q.sub(0,axis,s===1?0:pi)
  const panel=(a,b,u,v)=>plate(f,[[a,pitch(v),v],[b,pitch(v),v],[b,pitch(u),u],[a,pitch(u),u]])
  let from=-valley
  for(let x of naves){
   panel(from,x-1.914,0,knee)
   panel(x-1.914,x+1.914,0,1.094)
   panel(x-1.914,x+1.914,4.964,knee)
   lid(f,x,l,s)
   from=x+1.914
  }
  panel(from,valley,0,knee)
  // The hips die into the two parallel wing ridges with no stacked
  // shingles or intersecting undersides over the dining room.
  for(let a of [-1,1]){
   const h=wing-hip
   plate(f,[[a*valley,eave,knee],[a*wing,crossRidge,hip],[a*h,ridge,0],[a*valley,ridge,0]])
   f.beam([a*wing,crossRidge+.018,hip],[a*h,ridge+.018,0],.044,.161,ash,M.ROOF)
   f.beam([a*valley,eave+.018,knee],[a*wing,crossRidge+.018,hip],.053,.139,ash,M.METAL)
  }
  // Shallow porch roofs split from the shingled gable.
  const end=s>0?11.303:12.723,h=s>0?3.654:3.717
  plate(f,[[-valley-.067,h,end],[valley+.067,h,end],[valley+.067,eave,knee],[-valley-.067,eave,knee]],0xc9bfad,M.TIN,cream,.103)
  f.box(0,h-.073,end,2*valley+.253,.151,.095,post)
  f.box(0,h+.01,end+.013,2*valley+.271,.037,.11,ash,M.METAL)
  if(l)for(let j=-20;j<=20;j++){
   const x=.541*j
   f.beam([x,eave-.106,knee],[x,h-.116,end],.117,.071,cream)
   if(j%2===0)f.beam([x,eave+.019,knee],[x,h+.027,end-.04],.025,.031,white,M.METAL)
  }
  for(let j=-9;j<=9;j++){
   const x=1.181*j
   f.beam([x,eave-.181,knee-.053],[x,h-.174,end+.103],.173,.129,post)
  }
 }
 for(let s of [-1,1]){
  const g=q.sub(0,axis,s>0?0:pi)
  plate(g,[[wing,crossRidge,hip],[wing,crossRidge,-hip],[wing-hip,ridge,0]],0x6b645e)
 }
 q.box(0,ridge+.017,axis,2*(wing-hip)+.12,.07,.165,ash,M.ROOF)
}
function stack(q,x,l){
 const f=q.sub(x,axis)
 f.box(0,6.589,0,.879,2.98,1.211,0xb88667,M.BRICK)
 f.box(0,7.926,0,1.024,.16,1.37,0xb79071,M.BRICK)
 f.box(0,8.091,0,1.106,.172,1.432,cream,M.STONE)
 f.box(0,8.229,0,.992,.121,1.287,0xb69980,M.BRICK)
 for(let z of [-.296,.296]){
  f.pole(0,z,8.243,.264,.213,ash,M.METAL,.215,l?12:7)
  f.pole(0,z,8.472,.111,.25,iron,M.METAL,.169,l?14:8)
 }
 if(l){
  for(let d of [-1,1])for(let y of [7.011,7.83])f.box(d*.445,y,0,.041,.046,1.229,ash,M.METAL)
  for(let s of [-1,1])f.box(0,7.055,s*.615,.9,.046,.038,ash,M.METAL)
 }
}
function wingRoof(q,d,l){
 const f=q.sub(d*wing,0),a=d>0?-14.074:-16.701,b=15.552
 // Rotate the two shingle planes so the courses run down the eaves.
 for(let n of [-1,1]){
  const g=f.sub(0,0,-n*pi/2)
  const r=(n===d)?[[a,b,0,0]]:[[a,axis-hip,0,-span],[axis+hip,b,span,0]]
  for(let [u,v,off,end]of r){
   plate(g,[[-n*u,crossRidge,0],[-n*v,crossRidge,0],[-n*(v+end),eave,span],[-n*(u+off),eave,span]],slate,M.ROOF,0x816458)
   const U=u+off,V=v+end,L=V-U
   g.box(-n*(U+V)/2,eave-.083,span-.132,L,.154,.154,brown,M.PLANK)
   g.box(-n*(U+V)/2,eave-.009,span,L,.059,.065,ash,M.METAL)
   const count=round(L/.789)
   for(let j=0;j<=count;j++){
    const x=-n*(U+L*j/count)
    g.beam([x,eave+.171,span-1.136],[x,eave-.192,span+.032],.142,.087,post)
   }
  }
  for(let z of [a,b]){
   g.beam([-n*z,crossRidge-.076,-.023],[-n*z,eave-.072,span+.063],.185,.151,post)
   g.beam([-n*z,crossRidge+.012,-.033],[-n*z,eave+.014,span+.094],.032,.187,ash,M.METAL)
  }
 }
 for(let [u,v]of [[a,axis-hip],[axis+hip,b]]){
  f.box(0,crossRidge+.013,(u+v)/2,.159,.065,v-u,ash,M.ROOF)
 }
}
function vent(q,x,z,y,r,h,l){
 const f=q.sub(x,z,0,y)
 f.box(0,.144,0,r*1.73,.308,r*1.728,0x716967,M.METAL)
 f.pole(0,0,.231,h-.25,r*.746,0x969185,M.METAL,r*.765,l?14:7)
 f.pole(0,0,h-.097,.179,r*.823,iron,M.METAL,r*.864,l?14:7)
 f.pole(0,0,h+.079,.15,r,0xc0beb4,M.METAL,r*.674,l?14:7)
 if(l)for(let a of [0,1,2,3])f.pole(0,0,h-.132+a*.066,.034,r*.893,0xadaca0,M.METAL,r*.891,14)
}
export function roofs(q,l){
 bar(q,l)
 for(let s of [-1,1]){
  wingRoof(q,s,l)
  stack(q,s*12.083,l)
 }
 for(let [x,z,y,r,h] of [[17.61,-4.384,5.07,.55,1.182],[17.61,-2.379,5.07,.493,1.357],[17.61,.023,5.07,.274,.71],[17.61,2.163,5.075,.254,.477],[-17.12,9.364,5.259,.165,.443],[-18.32,4.977,4.854,.148,.975],[-10.166,-10.173,3.809,.318,.811],[-8.66,-10.242,3.806,.391,1.012],[10.1,-10.47,3.792,.349,1.049],[12.521,-10.481,3.773,.269,.715]])vent(q,x,z,y,r,h,l)
}

