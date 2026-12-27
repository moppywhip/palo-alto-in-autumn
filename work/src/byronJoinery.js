// The Hamilton, 555 Byron. Casements have a short fixed light above
// plantation shutters. The little loggias have wood uprights at the
// roof, flat iron at the two lower decks and exposed wood brackets below.
import {M,pi,cos,sin,round,min,max,tint,rng} from './palette.js'
import {missionSlope} from './laneTiles.js'
import {pots} from './garden.js'
import {chair} from './props.js'
export const wash=0xf1e4ca,clay=0xa85539,cream=0xe8d2b1,wood=0x714530,beam=0x623f32
export const honey=0xb0997f,trim=0x456052,bronze=0x423a35,white=0xe9dfc7,grille=0x494039
const westGlass=0x658383,half=pi/2
const pair=[-1,1]

export function casement(q,l,x,y,w,h,count=2,open=false,seed=1){
 const f=q.sub(x,0,0,y),s=w/count,r=rng(x*21.43+y*83+seed)
 const lip=w*.5,high=h*.5
 const glare=tint(westGlass,r.b(.83,1.186))
 f.front(0,0,.008,w+.123,h+.104,0x483f37)
 f.front(0,0,.018,w,h,glare,M.WINDOW,[0,0,1,1])
 if(l){
  for(let j=0;j<count;j++){
   const m=s*(j+.5)-lip,t=h-.394
   const shade=r.b(.62,1.23),p=r()<(open?.184:.739)
   if(p){
    const start=open?r.b(.1,.75):.025
    f.front(m,-.154+t*start*.5,.028,s-.087,t*(1-start)-.087,0x6b8170,M.BLINDS,[0,0,.93,1-start])
    if(l===2){
     let a=r.b(.62,1.03)
     for(let i=-high+.149+start*t;i<high-.438;i+=.116){
      f.front(m,i,.037,s-.123,.016,tint(0x405649,shade),M.METAL)
      if(a>.73)f.front(m,i+.021,.038,s-.123,.009,0xa8b3a2)
     }
    }
   }
   if(l===2&&open){
    f.box(m,-.05,.078,.021,h-.642,.034,trim,M.METAL)
    for(let j=1;j<5;j++)f.front(m,j*t/5-high,.084,s-.066,.023,trim,M.METAL)
   }
  }
  for(let i=0;i<=count;i++){
   let u=i*s-lip
   f.box(u,0,.064,.063,h+.043,.085,trim,M.METAL,31)
   if(l===2)f.front(u-.018,0,.11,.014,h,0x778a72)
  }
  for(let v of [-high,high-.371,high])f.box(0,v,.077,w+.051,.055,.093,trim,M.METAL,31)
  for(let s of pair)f.box(s*(lip+.068),0,.036,.077,h+.184,.088,white,M.STUCCO,31)
 }
 f.box(0,-high-.069,.07,w+.286,.095,.24,white,M.STUCCO,31)
}
export function roundLight(q,l,x,y,w,R,b=.681){
 const f=q.sub(x,.047),m=0x566b5c
 const n=l?25:10
 f.front(0,(y+b)/2,0,w,y-b,westGlass,M.WINDOW,[0,0,1,1])
 for(let i=0;i<n;i++){
  const edge=j=>[cos(pi*j/n)*w*.5,y+sin(pi*j/n)*R,.006]
  const a=edge(i),v=edge(i+1)
  f.b.tri(f.p(0,y-.028,0),f.p(...a),f.p(...v),westGlass,M.GLASS,[-q.v,0,q.u])
  f.beam(a,v,.065,.083,m,M.METAL)
 }
 f.box(0,y,.035,w,.066,.074,trim,M.METAL)
 f.box(0,b,.055,w+.178,.091,.179,cream,M.STUCCO)
 for(let j=-2;j<=2;j++){
  const X=w*j*.25,H=y-b+Math.sqrt(1-j*j/4)*R
  f.box(X,H/2+b,.036,.044,H,.067,m,M.METAL)
 }
 if(l){
  for(let j=1;j<=3;j++)f.front(0,b+j*(y-b)/4,.06,w,.033,m,M.METAL)
  for(let s of pair)f.beam([0,y,.066],[s*w*.367,y+R*.677,.063],.028,.031,trim)
 }
}

function railing(f,l,x,y,z,w){
 const c=grille
 for(let h of [.158,.93,1.022])f.box(x,y+h,z,w,.04,.056,c,M.METAL)
 if(!l)return
 const n=Math.max(3,round(w/.139))
 for(let i=0;i<=n;i++){
  const u=x+w*(i/n-.5)
  const thick=i===0||i===n||i%8===0
  const d=thick?.048:.024
  f.box(u,y+.529,z,d,thick?1.052:.761,d,c,M.METAL,15)
  if(l===2&&i%4===2){
   f.box(u,y+.841,z,.057,.078,.056,bronze,M.METAL)
   f.box(u,y+.333,z,.041,.036,.047,bronze,M.METAL)
  }
 }
}
// Pierced concrete blocks under the two posts beside the central window.
function lattice(f,x,y,z,l){
 const m=f.sub(x,z,0,y)
 if(l<2)return m.box(0,.56,0,.502,1.109,.253,cream,M.STUCCO)
 for(let i=0;i<=5;i++)m.box(0,.061+i*.194,0,.524,.092,.22,white,M.STUCCO)
 for(let j=-1;j<=1;j++)m.box(j*.209,.533,0,.096,.938,.221,white,M.STUCCO)
}
export function balcony(q,l,x,y,w,d,level,style=0){
 const f=q.sub(x,0),r=rng(34*x+y)
 const front=d-.097,a=w/2
 f.box(0,y-.108,d/2,w,.212,d+.058,cream,M.STUCCO)
 f.box(0,y-.008,d/2,w-.037,.053,d+.03,0x967255,M.STONE)
 f.box(0,y-.152,d-.007,w+.034,.095,.103,white,M.STUCCO)
 if(l){
  for(let i of [-.348,.348]){
   let u=i*w
   f.box(u,y-.286,d*.465,.146,.176,d*.972,wood,M.PLANK)
   f.beam([u,y-.893,.036],[u,y-.324,d*.561],.116,.134,beam,M.PLANK)
  }
 }
 const cap=level===2,screen=cap&&style===1
 railing(f,l,0,y,front,w-(screen?1.184:.304))
 for(let s of pair){
  const col=(a-.248)*s
  railing(f.sub(s*(a-.138),d*.5,-s*half),l,0,y,0,d-.169)
  if(cap){
   if(screen)lattice(f,col,y,front,l)
   f.box(col,y+1.591,front,.149,3.18,.171,wood,M.STAINED)
   f.box(col,y+2.763,front,.215,.217,.239,beam,M.PLANK)
   if(l&&w>3.9)f.box(col*.422,y+1.549,front,.119,3.098,.127,wood,M.STAINED)
   f.beam([col,y+2.47,front],[col,y+2.923,front-.484],.123,.131,beam,M.PLANK)
  }
 }
 if(cap){
  f.box(0,y+2.964,d/2,w+.314,.174,d+.719,beam,M.PLANK)
  f.box(0,y+2.848,front,w+.482,.193,.172,wood,M.PLANK)
  missionSlope(f.sub(0,d+.391),l,w+.693,y+3.101,d+.512,.693,0,0,0xb86f53,0x844534)
  if(l)for(let i=-a+.037;i<a;i+=.384)f.box(i,y+2.942,d+.24,.079,.13,.592,wood,M.PLANK)
 }
 if(l&&r()>.255){
  const s=r()>.5?1:-1
  pots(f,s*(a-.514),front*.649,r,l,.71,r()>.38?0xd86871:0,y+.031)
  if(w>2.93)chair(f.sub(-s*(a-.861),d*.508,.43*s,y-.121),l,0x775039)
 }
}
