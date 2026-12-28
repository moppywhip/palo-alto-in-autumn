// 425–429 University. Real sheet joints and setbacks matter here. A
// passerby can see the slab, hangers and services through the clear band
// above the temporary paper screens inside the ground-floor glazing.
import {M,ceil,round,rng,tint} from './palette.js'
import {glass} from './display.js'
import {silver,iron} from './millwork.js'

export const alloy=0x939e9d,smoke=0x606c6e
const clear=0xc9d0d1,black=0x2b3438
const pair=[-1,1]
const cover=2.207
function protection(q,l,L,R,b,tall){
 const w=R-L,n=ceil(w/1.247),step=w/n
 const rnd=rng(q.x+q.z+L)
 for(let i=0;i<n;i++){
  const x=L+step*(i+.5),h=tall?cover+.087:cover+rnd.b(-.028,.023)
  const A=1-rnd()*0.047
  q.front(x,b+h/2,-.066,step,h,tint(0xe6ceac,A),M.FABRIC,null,[.893,.906,.965,1])
  if(l<2)continue
  const u=x-step*.5
  q.front(u,b+h*.5,-.064,.006,h,0x635140,M.MATTE)
  q.front(u+.015,b+h*.5,-.062,.024,h,tint(0xdcc69d,A),M.FABRIC)
  if(!tall){
   q.front(x,b+h-.016,-.059,step,.02,0xd1b990)
   q.front(x+rnd.b(-.16,.16),b+h+.016,-.055,.146,.064,0xe0ceac)
  }
  for(let Y of [.32,h-.274]){
   q.front(u+.018,b+Y,-.056,.092,.031,0xe5cfac)
   if(rnd()>.435)q.front(u+.018,b+Y-.035,-.057,.068,.005,0xb8a07b)
  }
 }
}
function notice(q,l,x,y){
 if(!l)return
 q.front(x,y,-.038,.254,.36,0xe8e3d6)
 if(l<2)return
 for(let s of pair)q.front(x+s*.083,y+.166,-.034,.042,.071,0xdbc9a3)
 q.front(x,y+.107,-.033,.176,.054,0x96372c)
 for(let i=0;i<6;i++){
  let w=[.116,.188,.193,.137,.165,.098][i]
  q.front(x-.099+w/2,y+.046-i*.031,-.031,w,.006,iron)
 }
}
// A continuous sealed edge instead of a stop at the side of each glass
// sheet. Pairs of doors interrupt the edge and get a separate overpanel.
export function shopfront(q,l,door=false,tall=false,permit=false){
 const {w,s:b,h:t}=q
 const y=(b+t)*.5
 const swing=1.976,L=-w/2,R=w/2,a=door?-swing/2:R,c=swing/2
 const top=2.765
 function fixed(L,R){
  let W=R-L
  if(W<.011)return
  const n=round(W/1.767)||1
  const x=(L+R)*.5
  glass(q,x,W,b,t,0,.608)
  for(let i=1;i<n;i++){
   let x=L+W*i/n
   q.box(x,y,-.004,.013,t-b,.017,0x556462,M.GLASS,13)
   if(l===2)q.front(x-.004,y,.006,.005,t-b,clear,M.METAL)
  }
  protection(q,l,L,R,b,tall)
 }
 fixed(L,a)
 if(door){
  fixed(c,R)
  const v=q.sub(0,.014)
  glass(v,0,swing,top,t,-.014,.617)
  protection(v,l,-swing*.5,swing*.5,b,tall)
  v.box(0,top,.012,swing+.052,.112,.157,alloy,M.METAL)
  if(l===2){
   v.front(0,top+.013,.091,swing+.04,.062,clear,M.METAL)
   v.front(0,top-.041,.092,swing+.031,.012,black,M.METAL)
  }
  for(let s of pair){
   v.box(s*swing*.5,y,.002,.033,t-b,.069,smoke,M.METAL,13)
   v.box(s*.009,(b+top)/2,.014,.009,top-b,.021,black,M.METAL,13)
   const x=s*swing*.25,W=swing*.5-.024
   glass(v,x,W,b,top,.011,.649)
   v.box(x,b+.036,.017,W,.077,.079,alloy,M.METAL)
   if(!l||tall)continue
   const p=v.sub(s*.115,.023)
   p.pole(0,.095,.819,1.013,.015,clear,M.CHROME,.015,8)
   for(let h of [.896,1.757]){
    p.pipe([0,h,-.018],[0,h,.103],.016,alloy,M.CHROME,.016,6)
    p.disk(0,h,.012,.028,.028,smoke,M.CHROME,8)
   }
   if(l===2){
    v.box(s*(swing/2-.106),b+.089,.02,.142,.074,.086,smoke,M.METAL)
    v.disk(s*.133,b+.041,.059,.022,.022,black,M.METAL,9)
    v.disk(s*.133,b+.041,.061,.013,.013,silver,M.CHROME,9)
    v.box(s*(swing/2-.073),top-.096,.007,.097,.083,.053,alloy,M.METAL)
   }
  }
  v.box(0,b-.009,.042,swing+.047,.027,.234,alloy,M.METAL)
  if(w>3&&l){
   const lock=v.sub(a-L>1.125?-swing/2-.365:swing/2+.225,.026)
   lock.box(0,1.433,0,.144,.216,.027,black,M.METAL)
   lock.front(0,1.453,.016,.122,.141,0x42474a,M.METAL)
   lock.front(.026,1.538,.017,.036,.004,0x92ac6f)
  }
  if(permit)notice(q,l,1.696,1.546)
 }
 for(let Y of [b,t])q.box(0,Y,-.021,w,.042,.137,alloy,M.METAL)
}
export function brace(q,l,x,y,t){
 // Distributed pin supports for the glass canopy on the upper lintel.
 q.pipe([x,t,.036],[x,y,.96],.013,alloy,M.CHROME,.013,6,false)
 if(l!==2)return
 q.box(x,t,.024,.074,.109,.062,smoke,M.METAL)
 q.pipe([x,t-.027,.06],[x,t-.192,.199],.022,clear,M.CHROME,.022,6)
 q.pipe([x,y+.129,.854],[x,y-.014,.973],.026,clear,M.CHROME,.021,6)
 q.pole(x,.97,y-.062,.081,.055,smoke,M.CHROME,.052,7)
}
export function canopy(q,l,x,w,y=3.063){
 const f=q.sub(x,0)
 const n=ceil(w/2.124)
 f.box(0,y,.014,w,.089,.157,alloy,M.METAL)
 f.box(0,y,1.144,w+.034,.062,.078,clear,M.METAL)
 if(!l)return
 for(let i=0;i<n;i++){
  const X=w*((i+.5)/n-.5),d=w/n-.014
  // Thin laminated edges with a clear span between them.
  f.flat(X,y,.586,d,1.072,107<<16,78,[0,0,1,1])
  f.front(X,y-.023,1.186,d,.008,0x558b83,M.GLASS)
 }
 for(let i=0;i<=n;i++){
  const u=w*(i/n-.5)
  f.box(u,y-.011,.576,.034,.047,1.095,smoke,M.METAL)
  if(i%2===0||i===n)brace(f,l,u+(i===0?.193:i===n?-.193:0),y+.025,4.215)
 }
}
// The fan of thin horizontal blades over each second-storey opening
// casts real shadows. Their end straps are visible above the cornice.
export function sunshade(q,l){
 if(!l)return
 const {w,h}=q,n=ceil(w/2.092),f=q.sub(0,0,0,h-.043)
 for(let i=0;i<=n;i++){
  let x=(w-.104)*(i/n-.5)
  f.box(x,-.338,.368,.027,.731,.039,alloy,M.METAL,31)
  for(let y of [0,-.645])f.box(x,y,.193,.034,.021,.357,alloy,M.METAL,31)
 }
 for(let i=0;i<5;i++){
  const y=-.151*i
  f.box(0,y,.284,w,.026,.281,alloy,M.METAL)
  f.front(0,y+.002,.427,w,.024,clear,M.METAL)
 }
}
export function fins(q,l,n,screen=false,transom=0,col=0x537283){
 const {s,h,w}=q,Y=(s+h)*.5,H=h-s
 let R=rng(q.x+q.z)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.front(x,Y,0,w/n,H,tint(col,R.b(.929,1.05)),M.GLASS,null,[.711,.677,.89,.781])
  if(l&&transom)q.front(x,(transom+h)/2,.006,w/n-.061,h-transom,0x444e58,M.GLASS)
 }
 for(let i=0;i<=n;i++){
  let x=(w-.028)*(i/n-.5)
  q.box(x,Y,.021,.035,H,.069,alloy,M.METAL,13)
  if(l===2)q.front(x-.008,Y,.057,.01,H,clear,M.METAL)
 }
 for(let y of [s,h,transom])if(y)q.box(0,y,.019,w,.046,.092,alloy,M.METAL,51)
 if(screen)sunshade(q,l)
}
