// Four courtside rows at 275 Hawthorne. The narrow strips in the
// footprint are stairs and bridges between pairs of apartments.
// Work in metres from each roof centre, with +Z towards the lower eave.
import {Frame,unit} from './mesh.js'
import {pi,rng,M} from './palette.js'
import {pots} from './garden.js'

export const paint=0xd5d5bf, sage=0xb9c5b5, pine=0x475b4d, trim=0x394c40
export const siding=M.VERTICAL_SIDING, screen=M.BOARD_SCREEN
export const lobby=1.157, grade=.153,cedar=0x67503c,iron=0x42443a
const smoke=0x615e55,shadow=0x423f38,slate=0x675f56,frame=0xe4e2d5

// Start and end, then the widths of the two projecting rooms. The
// alternate roof heights are visible at opposite ends of Hawthorne.
export const wings={
 57439:{axis:-pi/2,c:96.922,d:8.357,h:[8.04,10.204,8.302,5.654],
  runs:[[438.584,462.121,4.15,4.288],[464.049,481.567,4.252,4.302],
   [485.244,500.059,3.514,4.178],[502.063,515.511,3.437,3.591],[517.348,532.538,3.427,4.292]]},
 57507:{axis:0,c:-445.454,d:8.434,h:[5.992,9.433,10.696,7.843],
  runs:[[114.986,132.141,3.63,3.777],[134.361,157.904,4.18,3.893]]},
 57441:{axis:0,c:-507.61,d:8.313,h:[5.758,9.123,9.123,5.78],
  runs:[[112.959,127.22,3.541,3.74],[129.369,141.529,3.388,2.651],[143.617,158.034,4.1,3.618]]},
 57505:{axis:pi/2,c:149.824,d:8.321,h:[5.714,8.873,8.873,5.556],
  runs:[[-494.531,-477.403,3.793,4.059],[-475.338,-462.01,3.341,3.678]]}
}
function anchor(b,{axis,c}){
 return new Frame(b,axis?c:0,axis?0:c,axis)
}

function roof(q,w,d,h,l){
 const half=w/2
 for(const t of [1,-1]){
  const e=t===1?h[0]:h[3],ridge=t===1?h[1]:h[2]
  const slope=(ridge-e)/d,face=q.sub(0,0,t===1?0:pi)
  const a=half+.311,z=d+.38,y=e-.38*slope
  function sheet(y0,mat,c,s){
   const norm=unit(-s*face.v*slope,s,s*face.u*slope)
   q.b.quad(face.p(-a,y+y0,z),face.p(a,y+y0,z),face.p(a,ridge+y0,0),
    face.p(-a,ridge+y0,0),c,mat,norm)
  }
  sheet(0,M.ROOF,t===1?0x75685c:slate,1)
  sheet(-.137,M.PLANK,smoke,-1)
  face.box(0,y-.089,z,w+.692,.193,.081,trim,M.PLANK)
  if(l)face.box(0,y-.028,z+.056,w+.756,.092,.107,pine,M.METAL,31)
  for(const s of [-1,1]){
   const u=s*half
   const normal=[s*face.u,0,s*face.v]
   q.b.tri(face.p(u,e-.136,d),face.p(u,ridge-.127,0),face.p(u,e-.136,0),
    paint,siding,normal)
   face.beam([s*a,y-.07,z],[s*a,ridge-.071,0],.209,.117,trim,M.PLANK)
   if(l)face.beam([s*(a+.047),y-.025,z],[s*(a+.047),ridge-.026,0],.062,.083,pine,M.METAL)
   if(l===2)face.pole(s*(half-.162),d+.082,.109,e-.292,.041,trim,M.METAL,.041,6)
  }
 }
 const high=Math.max(h[1],h[2]),delta=Math.abs(h[1]-h[2])
 if(delta>.11){
  const q1=q.sub(0,0,h[1]<h[2]?0:pi)
  q1.box(0,high-delta/2-.096,0,w+.581,delta+.161,.125,sage,siding)
  q1.front(0,high-.48,.078,w-.591,.564,0x657172,M.WINDOW)
  const k=Math.round(w/1.694)
  for(let j=0;j<k;j++)q1.box((j/k-.5)*w,high-.433,.101,.083,.828,.076,trim,M.METAL,13)
  for(const y of [high-.15,high-.793])q1.box(0,y,.088,w-.402,.081,.063,pine,M.METAL,31)
 }
 q.box(0,high-.02,0,w+.797,.114,.21,smoke,M.METAL)
 if(l){
  for(const s of [-1,1]){
   const v=s*1.527,x=w*.311*s
   const base=(s>0?h[1]:h[2])-.674
   q.pole(x,v,base,.925,.093,smoke,M.METAL,.098,7)
   q.pole(x,v,base+.807,.062,.151,slate,M.METAL,.113,7)
  }
 }
}

// Dark bronze sliders behind the timber screens, small paired white
// sashes on the projecting bedrooms. Keep the blind pattern at a distance.
const glass=[0x74786d,0x666556,0x554d3f,0x5e6669],cloth=[0xc7b8a5,0xa6a69d,0xcacabb,0xc8bca4]
export function pane(q,w,h,l,r,patio=false){
 const c=patio?trim:frame
 q.front(0,h/2,.013,w+.113,h+.126,shadow,M.MATTE)
 q.front(0,h/2,.024,w+.038,h+.056,c,M.METAL)
 const a=r.pick(glass),b=r.pick(cloth),k=r.b(-.16,1.124)
 const n=w>2.7?3:2
 for(let i=0;i<n;i++){
  const closed=k>.892||i===0&&r.b(0,1)>(patio?.627:.831)
  const u=(i-(n-1)*.5)*w/n
  q.front(u,h/2,.035,w/n-.051,h-.032,closed?b:a,closed?M.BLINDS:M.WINDOW)
  if(!closed&&k>.181)q.front(u,h*(1-k*.5)-.012,.044,w/n-.063,h*k,b,M.BLINDS)
  if(l===2&&i)q.box(u-w/n*.5,h/2,.059,.032,h,.046,c,M.METAL,13)
 }
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*(w+.044)*.5,h/2,.057,.047,h+.085,.081,c,M.METAL,13)
  q.box(0,s>0?h+.021:-.023,.059,w+.144,.056,.119,c,M.METAL,31)
 }
 if(l===2&&patio)q.box(w/n*.5-.036,.983,.096,.028,.223,.061,0x93866b,M.METAL)
}

function terrace(f,w,l,r,decor){
 f.box(0,-.099,.608,w,.193,1.262,shadow,M.PLANK)
 f.box(0,-.104,1.273,w+.046,.227,.09,pine,M.METAL)
 f.box(0,.496,1.263,w,1.079,.099,paint,screen)
 f.box(0,1.038,1.264,w+.044,.061,.151,trim,M.PLANK)
 const n=Math.max(1,Math.round(w/4.04))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  pane(f.sub(x,0),Math.min(w/n-.379,3.416),2.092,l,r,true)
  if(i)f.box(x-w/(2*n),1.032,.662,.11,2.062,1.29,sage,screen)
  if(!decor)continue
  const u=x+(i%2===0?1:-1)*(w/n*.5-.644)
  if(decor<.698||i===1)pots(f,u,.871,rng(u*17+f.x*32),l,.969,r.pick([0,0xb23530,0xe8b780]),.035)
  else if(l===2){
   f.box(u,.437,.576,.589,.068,.529,cedar,M.PLANK)
   f.box(u,.722,.34,.586,.532,.058,cedar,screen)
   for(const a of [-.213,.213])f.box(u+a,.196,.621,.061,.429,.42,cedar,M.PLANK,13)
  }
 }
}
function side(q,w,d,l,r,base,height,overGarage,street){
 const [A,B]=w,h=height-.131,ends=[-d/2+A*.5,d/2-B*.5]
 q.front((A-B)*.5,(base+h)*.5,0,d-A-B+.044,h-base,paint,siding)
 for(let j=0;j<2;j++){
  const u=ends[j],span=w[j]
  q.box(u,(base+h)/2,.576,span,h-base,1.19,paint,siding,j?11:7)
  const win=Math.min(1.739,span-.816)
  for(const level of [0,1]){
   pane(q.sub(u,1.171,0,base+level*2.665+.718),win,1.372,l,r)
  }
  if(l)for(let i of [-1,1])q.box(u+i*(span-.055)*.5,(base+h)*.5,1.187,.081,h-base,.056,sage,M.PLANK,13)
 }
 const a=(A-B)*.5,k=d-A-B
 const decor=r.b(.11,.92)
 terrace(q.sub(a,0,0,base+2.665),k,l,rng(r()*82431),decor)
 terrace(q.sub(a,0,0,base),k,l,rng(r()*18497),street?0:decor)
 if(overGarage){
  const deckY=base-.143
  q.box(0,deckY,.324,d+.061,.27,2.002,smoke,M.AGGREGATE)
  for(const x of [-d/2+.137,0,d/2-.137])q.box(x,deckY*.497,.721,.375,deckY,.377,smoke,M.CONCRETE,15)
  q.front(0,(base-.188)/2,-1.798,d-.264,base-.258,0x292724,M.MATTE)
 }else if(base>.277){
  q.box(0,base/2,-.114,d,base,.461,shadow,M.STONE,3)
  for(let s of [-1,1])q.box(s*(d*.5-.168),base/2,.633,.334,base,1.183,smoke,M.AGGREGATE,15)
 }
}

function link(f,w,d,l){
 f.box(0,4.59,0,w+.061,4.24,d,paint,siding)
 f.box(0,6.711,0,w+.126,.111,d+.174,trim,M.METAL)
 for(let s of [-1,1]){
  const face=f.sub(0,d*s/2,s<0?pi:0)
  face.front(0,4.393,.017,w-.166,3.574,0x4a524f,M.WINDOW)
  for(const y of [2.669,3.694,5.047,5.982])face.box(0,y,.073,w,.062,.111,pine,M.METAL,31)
  if(l)for(let i=0;i<4;i++)face.box((i/4-.375)*w,4.438,.074,.053,3.695,.131,sage,M.PLANK,13)
 }
}

function end(f,d,h,l,door,alley,base){
 for(const s of [1,-1]){
  const e=h[s>0?0:3]-.134
  f.front(-s*d*.5,(e+base)*.5,0,d+.004,e-base,paint,siding)
  if(base>.271){
   f.front(-s*(d/2),base*.5,-.358,d-.018,base,shadow,M.AGGREGATE)
   f.box(-s*(d/2),base-.102,-.521,d,.201,1.074,sage,M.AGGREGATE)
  }
 }
 if(door){
  const [u,y]=door
  f.box(u,y+1.031,.051,1.156,2.094,.119,pine,M.PLANK)
  f.front(u,y+1.022,.121,.938,1.976,cedar,M.PLANK)
  f.front(u,y+1.512,.136,.679,.659,0x494942,M.WINDOW)
  f.box(u,y+2.211,.414,1.565,.127,.99,trim,M.PLANK)
  if(l)f.box(u+.39,y+1.007,.183,.052,.194,.083,0xb2a68b,M.METAL)
 }
 if(!l||alley)return
 for(const u of [-d+.41,d-.41])f.box(u,1.861,.032,.067,3.431,.082,sage,M.METAL,13)
 f.box(0,4.05,.047,.131,6.075,.099,sage,M.PLANK,13)
}

export function wing(b,[id],l){
 const row=wings[id],r=rng(1779+id),wall=anchor(b,row)
 const h=row.h,d=row.d
 let previous
 for(const [a,t,A,B]of row.runs){
  const f=wall.sub((a+t)/2,0),w=t-a
  const south=id===57507,west=id===57439
  const arcade=west&&a>=517
  const base=south?lobby:west&&a<450?lobby:grade
  const x=arcade?2.497:west?base+.98:base
  const y=west?grade:base
  side(f.sub(0,d-1.171),[A,B],w,l,r,x,h[0],arcade,south)
  side(f.sub(0,1.171-d,pi),[B,A],w,l,r,y,h[3],false,false)
  if(west&&!arcade){
   f.box(0,x*.5,d-.986,w,x,1.73,smoke,M.AGGREGATE,15)
   f.box(0,x-.153,d-.585,w+.021,.207,1.559,sage,M.CONCRETE)
  }
  for(const s of [-1,1]){
   const low=s>0?t:a
   const doors=south&&s<0&&a<120?[-.54,lobby]:
    id===57441&&low===158.034?[-.265,2.818]:
    south&&s>0&&a>132?[-.945,lobby]:
    west&&s<0&&a>=460?[3.426,grade]:null
   end(f.sub(s*w/2,0,-s*pi/2),d,s>0?h:[...h].reverse(),l,doors,
    s>0&&t!==row.runs.at(-1)[1]||s<0&&a!==row.runs[0][0],base)
  }
  roof(f,w,d,h,l)
  if(previous){
   link(wall.sub((previous+a)*.5,0),a-previous,4.294,l)
  }
  previous=t
 }
}

export function wingWalls(g,[id]){
 const row=wings[id],q=anchor(null,row)
 for(let [a,t]of row.runs){
  const parking=id===57439&&a>=517
  // Leave the gaps open below the bridges. The last bay looks onto
  // Bryant through a small carport rather than a continuous plinth.
  const recess=parking?2.509:0
  g.rect(q,(a+t)*.5,.039-recess*.5,t-a,2*row.d+.118-recess,.038)
  if(parking)for(const u of [a+.137,(a+t)/2,t-.137])g.rect(q,u,row.d-.45,.385,.393,.054)
 }
}
