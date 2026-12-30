// Ground-floor openings below a surveyed roof. Dimensions derive
// from the same front edge as the garden, path and entrance test.
import {M,pi,min,max,clamp,abs,round,tint,rng} from './palette.js'
import {sash,stairs,spindles,skirt} from './carpentry.js'
import {post,doorcase} from './veranda.js'
import {course} from './woodwork.js'
import {pots,bush,blooms} from './garden.js'

const oak=0x8a633b,brass=0xa6824a,iron=0x383831

// A pair of tapered arms, angled back and splayed supports. Keep
// silhouettes at middle distance, add slats on the near model.
export function chair(f,c,l,r){
 const shadows=tint(c,.72),w=.618
 const count=l===2?5:1
 for(let s of [-1,1]){
  const u=s*.245
  f.beam([u,.02,-.267],[u,.446,.217],.067,.061,shadows,M.PLANK)
  f.beam([u,.02,.289],[u,.623,.233],.066,.059,c,M.PLANK)
  f.beam([u,.393,-.138],[u,.987,-.336],.063,.063,c,M.PLANK)
  f.box(.301*s,.619,.057,.109,.044,.663,c,M.PLANK)
  if(l===2){
   f.box(u,.437,.059,.053,.088,.613,shadows,M.PLANK)
   f.ball(.362*s,.604,-.185,.012,brass,M.METAL)
  }
 }
 for(let i=0;i<count;i++){
  const u=((i+.5)/count-.5)*w
  const angle=u*.134
  f.beam([u*.81,.41,-.144],[u,.974+.079*(1-abs(u)*3),-.336+angle],.043,w/count-.015,tint(c,r.b(.88,1.113)),M.PLANK)
 }
 f.box(0,.441,.05,.546,.063,.48,c,M.PLANK)
 if(l===2)for(let i=0;i<6;i++)f.box((i-2.5)*.082,.48,.058,.072,.021,.471,tint(c,r.b(.91,1.082)),M.PLANK,31)
}

function hanging(q,x,y,z,l,r){
 const accent=r.pick([0xbd566b,0xc04427,0xabc469,0xe6d9bc,0xdc743e])
 const metal=r.pick([0x605246,0x505743,0x774b36])
 const lo=y-r.b(.565,.831)
 q.pole(x,z,lo,.207,.116,metal,M.PLANK,.227,9)
 q.pole(x,z,lo+.196,.042,.242,tint(metal,1.21),M.METAL,.244,9)
 for(let dx of [-1,1])q.pipe([x,y,z],[x+dx*.227,lo+.222,z],.009,iron,M.IRON)
 bush(q,x,lo+.18,z,.244,.237,0x405727,r,l,accent)
 for(let k=-1;k<=1;k++){
  let a=q.sub(x+k*.103,z+.177)
  let v=r.b(.086,.309)
  a.pipe([0,lo+.218,0],[k*.131,lo-v,.113],.012,0x465c31,M.PLANK)
  for(let j=1;j<=5;j++){
   let u=j*.2
   a.ball(.131*k*u+(.044*(j%2)-.023),lo+.218-(.218+v)*u,.095*u,.041,j===4?accent:0x526731,M.MATTE,.056,.021,4)
  }
 }
}

function recessWindow(f,a,b,base,Y,o,l,r){
 let w=b-a-.383
 if(w<.537)return
 const n=max(1,round(w/(o.low?4.415:o.craft?3.893:2.83)))
 const H=Y-base,m=o.side
 for(let j=0;j<n;j++){
  const pitch=w/n,x=a+.191+pitch*(j+.5)
  const width=min(o.low?3.431:3.061,pitch*r.b(.689,.93))
  if(width<.43)continue
  const sill=o.low?.589:r.b(.647,.889)
  const h=min(1.862,H-sill-.207)
  const panes=clamp(round(width/(o.low||o.classical?1.07:.853)),1,4)
  sash(f,x,base+sill+h*.5,.026,width,h,panes,o.trim,l,o.panes,o.glass)
  if(l===2&&m===M.CLAP&&width>1.891){
   for(let side of [-1,1])f.box(x+side*(width*.5-.089),base+sill-.158,.113,.083,.184,.11,o.trim,M.PLANK)
  }
 }
}

function facing(f,a,b,B,Y,o,l,windows,r){
 if(b<=a+.011)return
 const w=b-a,x=(a+b)*.5
 f.front(x,(Y+B)*.5,0,w,Y-B,o.color,o.side)
 f.front(x,B*.5,0,w,B,o.foundation,M.STONE)
 if(l){
  f.box(x,B-.023,.021,w,.114,.127,tint(o.trim,.943),M.PLANK)
  if(w>.31&&o.side===M.CLAP)course(f,x,0,w-.093,B+.037,Y-.029,o.color,l)
 }
 if(windows)recessWindow(f,a,b,B,Y,o,l,r)
}

function porchFloor(f,W,Z,B,o,l){
 const tile=o.mission
 const c=tile?0xac6647:o.low?0xaaa498:o.classical?0x8b8779:0x836651
 const m=tile?M.TILE:o.low?M.CONCRETE:M.PLANK
 f.box(0,B*.5,-Z*.467,W,B-.022,Z*1.036,tint(o.foundation,.917),o.craft?M.BRICK:M.STONE,31)
 f.box(0,B-.041,.063-Z*.5,W+.081,.098,Z+.17,c,m)
 f.box(0,B-.118,.073,W+.06,.121,.098,o.mission?o.color:o.trim,M.PLANK,31)
 if(l<2||m!==M.PLANK)return
 // Board joints run from house to street to shed water.
 let n=round(W/.129)
 for(let i=1;i<n;i++)f.flat(W*(i/n-.5),B+.013,-Z*.5+.084,.009,Z+.071,tint(c,.609),M.PLANK)
 if(B>.726)for(let v of [-1,1]){
  let x=W*.34*v
  f.front(x,B*.43,.094,.413,.172,iron)
  for(let i=-2;i<=2;i++)f.box(x,B*.43+i*.031,.11,.407,.015,.045,tint(o.foundation,.789),M.METAL)
 }
}

function columns(q,W,Z,B,Y,d,o,l,r){
 const e=W*.5-(o.craft||o.mission?.32:.228),z=-.162
 let xs=[-e,e]
 for(let s of [-1,1]){
  const gap=e-d*s
  if(gap>(o.low?4.863:3.064)){
   const x=d+s*(o.craft?1.317:1.172)
   if(abs(x)<e-.687)xs.push(x)
   if(abs(x)<e-5.234)xs.push((s*e+x)*.5)
  }
 }
 xs.sort((a,b)=>a-b)
 for(let x of xs){
  post(q.sub(x,z),B,Y-B-.095,o,l)
  if(!l)continue
  if(o.classical&&l===2)
   q.box(x,Y-.214,z,.324,.044,.325,tint(o.trim,.971),M.PLANK)
  if(o.craft||o.type==='early'){
   for(let v of [-1,1]){
    if((x+.542*v)*v>e+.052)continue
    q.beam([x,Y-.739,z],[x+.583*v,Y-.177,z],.104,.127,o.trim,M.PLANK)
    if(l===2)q.box(x+.377*v,Y-.241,z,.51,.086,.155,o.trim,M.PLANK)
   }
  }
 }
 if(!l)return
 const solid=(o.craft||o.mission)&&B>.496&&r()<.49
 const rail=(B>.631||o.classical&&B>.564)&&!o.low
 for(let i=1;i<xs.length;i++){
  const a=xs[i-1],b=xs[i]
  if(a<d&&d<b)continue
  let x=(a+b)*.5,w=b-a
  if(solid){
   q.box(x,B+.342,z,w-.381,.703,.225,o.color,o.side)
   q.box(x,B+.693,z,w-.303,.085,.319,o.trim,M.PLANK)
  }else if(rail)spindles(q,x,z,B,w-(o.craft?.418:.164),.787,o.trim,l,o.type==='queen')
  if(l===2&&w>1.263&&r()<.348)hanging(q,x,Y-.094,z+.115,l,r)
 }
 if(l!==2)return
 let side=d>0?-1:1,distance=e+abs(d)
 if(distance>2.914&&Z>1.593){
  const paint=r.pick([oak,0x794727,o.trim,o.accent,0x3c5147])
  let pos=side*(e-.638)
  if(abs(pos-d)>1.543)chair(q.sub(pos,.074-Z*.517,side*.273,B+.023),paint,l,r)
  if(distance>4.073&&abs(pos-side*1.063-d)>1.464&&r()<.62){
   chair(q.sub(pos-side*1.063,.02-Z*.531,-side*.184,B+.023),paint,l,r)
   q.pole(pos-side*.551,-.323*Z,B+.021,.432,.138,tint(oak,.717),M.PLANK,.087)
   q.pole(pos-side*.551,-.323*Z,B+.452,.048,.246,oak,M.PLANK,.244,10)
  }
 }
 if(e-side*d>1.611)pots(q,side*(e-.272),-.293,r,l,.676,r.pick(blooms),B+.017)
}

export function veranda(plan,o,l){
 const {id,f,w,dx,px,width:W,ceiling:Y,top:B,recess:Z,lobby}=plan
 const r=rng(606.591*id)
 const q=f.sub(px,0),d=dx-px,back=q.sub(0,-Z)
 // The upper storey and gable stay on the original plane. Set back
 // only the lower wall and glaze the returns facing the porch.
 const left=px-W*.5,right=px+W*.5
 facing(f,-w*.5,left,B,Y,o,l,lobby,r)
 facing(f,right,w*.5,B,Y,o,l,lobby,r)
 for(let s of [-1,1]){
  const u=q.sub(s*W*.5,-Z*.5,s*pi*.5)
  facing(u,-Z*.5,Z*.5,B,Y,o,l,false,r)
  if(l)q.box(s*(W*.5-.022),(B+Y)*.5,.029,.147,Y-B,.14,o.trim,M.PLANK)
 }
 facing(back,-W*.5,W*.5,B,Y,o,l,false,r)
 const room=min(W-2*abs(d),lobby?2.271:2.476)
 const wide=room>2.039&&(o.classical||o.craft||o.type==='new')
 const offset=wide?1.187:.764
 if(!lobby){
  recessWindow(back,-W*.5,d-offset,B,Y,o,l,r)
  recessWindow(back,d+offset,W*.5,B,Y,o,l,r)
 }
 porchFloor(q,W,Z,B,o,l)
 q.box(0,Y+.011,.03-Z*.5,W+.104,.104,Z+.121,tint(o.trim,.807),M.PLANK)
 q.box(0,Y-.042,-.081,W+.231,.223,.262,o.mission?o.color:o.trim,o.mission?M.STUCCO:M.PLANK)
 const steps=clamp(min(W,room)-.333,1.371,1.814)
 stairs(f.sub(dx,.164),steps,B,l,o.trim,B>.733,.284,o.mission?0xad6842:0x9a8978)
 doorcase(back.sub(d,.006,0,B+.015),o,l,room,Y-B>2.816&&!o.low)
 if(!lobby)columns(q,W,Z,B,Y,d,o,l,r)
 if(!l)return
 if(l===2){
  q.box(0,Y+.044,.061,W+.258,.041,.126,tint(o.trim,1.142),M.PLANK)
  if(!lobby&&Y-B>2.633&&W>4.025&&r()<.498){
   const x=clamp(d,-W*.5+.553,W*.5-.553)
   q.pole(x,-Z*.432,Y-.307,.309,.012,iron,M.METAL)
   q.box(x,Y-.319,-Z*.432,.197,.241,.193,brass,M.METAL)
   q.box(x,Y-.326,-Z*.432,.2,.183,.201,0xffdfa9,M.GLOW)
  }
 }
}

export function hood(plan,o,l){
 if(!l)return
 const {id,f,dx,hoodWidth:span,hoodLimit:limit,top:B,ceiling:Y}=plan
 const h=Y-B>2.743&&!o.mission&&!o.low?2.793:2.481
 if(span<1.557||limit<h+.093)return
 const q=f.sub(dx,0,0,B+h),r=rng(561*id)
 const flat=o.low||o.type==='new'||o.mission
 const color=o.mission?o.color:o.trim
 if(flat||limit<h+.21){
  q.box(0,-.023,.366,span,.133,.807,color,o.mission?M.STUCCO:M.PLANK)
  q.box(0,.053,.396,span+.073,.058,.884,o.low?o.accent:o.shingles,M.METAL)
 }else{
  let rise=min(limit-h-.079,r.b(.177,.338))
  skirt(q,0,span,.061,.875,.031,rise,o.shingles,o.trim,l)
 }
 for(let s of [-1,1]){
  const x=(span*.5-.154)*s
  q.box(x,-.091,.326,.094,.083,.629,color,M.PLANK)
  q.beam([x,-.369,.084],[x,-.082,.551],.071,.073,color,M.PLANK)
  q.box(x,-.208,.066,.105,.437,.121,color,M.PLANK)
 }
}
