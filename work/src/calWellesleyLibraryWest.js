// The taller day-care wing and the library share the original west
// wall. The projecting row of square white posts shades a single
// brick step on the parking-court side.
import {M,pi} from './palette.js'
import {seatRow} from './benches.js'
import {sign} from './atlas.js'
import {pane,downpipe} from './calAshMasonry.js'
import {wall} from './calAshPlan.js'
import {crossing,west,porchY} from './calWellesleyLibraryPlan.js'
import {white,plaster,wood,bronze,frame} from './calWellesleyLibraryCasements.js'
import {barrel,tilePlane} from './calWellesleyLibraryRoof.js'

export const right=-502.295,left=-522.928,front=-97.087,rear=-110.127
export const loggiaName='College Terrace Library loggia'
const ridge=-102.663,peak=5.639,run=.331
const line=-510.663,shade=0x81533b,red=0xb76038
const level=z=>peak-Math.abs(z-ridge)*run
export function littleDoor(r,l,x,y,w,h,arched=false){
 const q=r.sub(x,.024,0,y),c=0x56392a
 q.box(0,h/2,0,w+.119,h+.117,.142,c,M.STAINED,31)
 q.front(0,h*.5,.083,w,h,0x634635,M.VERTICAL_SIDING)
 if(arched){
  q.disk(0,h,.014,w*.5+.059,w*.5+.059,c,M.STAINED)
  q.disk(0,h,.092,w/2,w/2,0x584638,M.STAINED)
  q.disk(0,h,.098,w*.418,w*.418,0x575e5a,M.WINDOW)
 }
 const y1=h*.389,y2=h-.088
 pane(q,l,0,(y1+y2)*.5,.097,w-.135,y2-y1,c,0x535a58,3,2,false,.029)
 if(l){
  q.box(-w*.384,1,.127,.056,.224,.078,bronze,M.METAL,31)
  q.box(-w*.344,1.016,.159,.123,.036,.045,0xd3ac74,M.METAL,31)
  q.front(0,.119,.086,w-.038,.186,0x866a50,M.METAL)
 }
}
function awning(q,l){
 const face=[-.642,0,.642,0,.642,.537,-.642,.537]
 tilePlane(q,face,(x,z)=>2.913-z*.349,red,0x966446,.097)
 barrel(q.sub(0,.537),l,1.284,2.726,.349)
 for(let s of [-1,1])q.beam([s*.523,2.417,.037],[s*.523,2.636,.434],.064,.074,wood,M.PLANK)
}
function chimney(f,l){
 const q=f.sub(-509.174,-98.312),y=6.487
 q.box(0,4.573,0,1.184,3.768,.964,white,M.STUCCO,15)
 q.box(0,y-.151,0,1.292,.192,1.032,plaster,M.STUCCO)
 q.box(0,y-.056,0,1.385,.076,1.118,0xb19776,M.CUT_STONE,31)
 q.box(0,y+.019,0,1.476,.092,1.251,red,M.TILE,31)
 q.box(0,y+.088,0,.692,.127,.478,0x795a43,M.STUCCO,31)
 if(l)for(let i=-3;i<=3;i++){
  q.pipe([.202*i,y+.061,-.657],[.202*i,y+.061,.657],.089,red,M.TILE,.086,7)
  for(let s of [-1,1])q.box(.165*i,y-.233,.512*s,.069,.117,.093,0xe6d7b8,M.STUCCO,47)
 }
}
function portico(f,l,g){
 const r=f.sub((line+right)/2,front)
 for(let x of [-3.918,-1.369,1.267,3.911]){
  if(g)g.rect(r,x,1.207,.438,.403,.028)
  else{
   r.box(x,1.733,1.207,.433,2.978,.421,white,M.STUCCO,15)
   if(!l)continue
   r.box(x,3.145,1.207,.507,.136,.47,plaster,M.STUCCO,47)
   r.box(x,3.071,1.207,.462,.048,.449,0xd8b38c,M.STUCCO,51)
   // Alternating diamonds in the cast pier cap.
   r.front(x,3.035,1.426,.103,.103,0xf9efd7,M.STUCCO)
   for(let s of [-1,0,1]){
    const u=x+s*.142,t=(a,y)=>r.p(u+a,y,1.448)
    r.b.quad(t(-.052,3.143),t(0,3.089),t(.052,3.143),t(0,3.197),0xc69967,M.STUCCO)
   }
  }
 }
 if(g){
  g.rect(r,-2.662,.311,1.831,.511,.019)
  seatRow(g,r.sub(-2.662,.329,0,porchY),loggiaName,2,.836,.465)
  return
 }
 r.box(0,3.226,1.216,8.556,.209,.441,plaster,M.STUCCO,47)
 r.box(0,3.202,.692,8.357,.11,1.235,white,M.STUCCO,35)
 r.box(0,1.736,.056,8.066,2.892,.154,0x694933,M.VERTICAL_SIDING,31)
 for(let x of [-2.654,-.054,2.493]){
  pane(r,l,x,1.833,.199,1.961,1.173,0x503a29,0x615947,4,5,false,.033)
  if(l)r.box(x,1.199,.218,1.986,.059,.164,wood,M.PLANK)
 }
 const b=r.sub(-2.662,.329,0,porchY)
 b.box(0,.427,0,1.811,.081,.377,0xc7af90,M.PLANK)
 for(let s of [-1,1])b.box(.706*s,.205,0,.099,.431,.382,white,M.CONCRETE,15)
 if(l){
  for(let x of [-1.369,1.267,3.804]){
   r.pole(x,.776,2.922,.237,.028,frame,M.METAL,.024,7)
   r.pole(x,.776,2.707,.23,.157,0xffe6be,M.GLOW,.154,8)
  }
  const a=r.sub(3.664,.327)
  a.box(.051,1.766,-.114,.457,.352,.198,0x55382b,M.PLANK,13)
  a.box(0,1.766,0,.584,.544,.047,0x5f4937,M.PLANK)
  a.front(0,1.766,.03,.519,.48,0xeee0c1,M.MATTE)
  for(let [dy,s]of [[.111,'COLLEGE TERRACE'],[.004,"CHILDREN'S"],[-.098,'CENTER']])
   sign(a,0,1.766+dy,.036,.493,.065,s,0x28504a,'Narrow',725,4)
 }
}
function ridgeCap(f,l){
 const e=right+.206,w=left-.288
 const N=rear-.297,Z=front+.421,porch=-95.119
 const h=z=>level(z)
 tilePlane(f,[w,N,e,N,e,ridge,w,ridge],(x,z)=>h(z))
 tilePlane(f,[w,ridge,e,ridge,e,Z,w,Z],(x,z)=>h(z),0xaf5638)
 tilePlane(f,[line-.041,Z,e,Z,e,porch,line-.041,porch],(x,z)=>h(z),0xb65b3a)
 barrel(f.sub((e+w)*.5,N,pi),l,e-w,h(N),run)
 barrel(f.sub((line+w)*.5,Z),l,line-w,h(Z),run)
 barrel(f.sub((line+e)*.5,porch),l,e-line,h(porch),run)
 f.pipe([w,peak+.026,ridge],[e,peak+.026,ridge],.121,red,M.TILE,.122,9)
 for(let s of [-1,1]){
  const x=s===1?e:w
  for(let z of [N,s>0?porch:Z]){
   f.beam([x,peak-.076,ridge],[x,h(z)-.076,z],.136,.187,shade,M.PLANK)
   f.pipe([x,peak+.014,ridge],[x,h(z)+.014,z],.082,red,M.TILE,.083,7)
  }
 }
 // East gable closes the west end of the staff room and arcade.
 for(let [x,s]of [[right,1],[left,-1]]){
  const a=s>0?front:rear,b=s>0?rear:front
  const at=(y,z)=>f.p(x,y,z)
  for(let [u,v] of [[a,ridge],[ridge,b]])
   f.b.quad(at(.044,u),at(.044,v),at(h(v)-.064,v),at(h(u)-.064,u),white,M.STUCCO)
  if(x===right)f.b.quad(at(3.106,-95.37),at(3.106,front),at(h(front)-.047,front),at(h(-95.37)-.013,-95.37),plaster,M.STUCCO)
 }
}
function hall(f,l){
 const c=(left+right)/2
 const h=level(front)-.062,H=level(rear)-.064
 f.box(c,h/2,front-.083,right-left,h,.166,white,M.STUCCO,1)
 f.box(c,H/2,rear+.077,right-left,H,.154,white,M.STUCCO,2)
 const r=f.sub(0,front)
 for(let x of [-521.132,-517.941])pane(r,l,x,2.111,.046,1.047,1.901,frame,0x836850,5,3,false,.031)
 const entry=r.sub(-514.681,0)
 littleDoor(entry,l,0,.41,1.009,2.108)
 awning(entry,l)
 const side=r.sub(-511.786,0)
 pane(side,l,0,1.847,.071,.652,1.415,frame,0x515454,4,2,false,.031)
 side.disk(0,2.516,.122,.321,.348,frame,M.MATTE)
 side.disk(0,2.536,.127,.279,.296,0x565646,M.WINDOW)
 if(l)for(let s of [-1,1])r.box(-514.69+s*1.493,1.893,.201,.087,3.607,.49,plaster,M.STUCCO,61)
 downpipe(r,l,-511.177,3.673,.152,0x6b4931)
 downpipe(r,l,-522.812,3.677,.137,0x765e42)
 const n=f.sub(0,rear,pi)
 littleDoor(n,l,503.494,.209,.865,1.918,true)
 pane(n,l,504.934,1.89,.038,1.174,1.255,wood,0x645d4d,3,3,false,.037)
 for(let [x,w]of [[507.296,.666],[508.677,1.458],[510.161,.673],[512.087,1.134],[514.256,1.349]])
  pane(n,l,x,1.787,.044,w,1.737,frame,0x655847,4,w>1?3:2,false,.033)
 if(l){
  downpipe(n,l,502.517,3.038,.153,0x735139)
  const t=n.sub(506.431,.08)
  t.box(0,1.928,0,.595,.443,.079,0xefe5c8,M.STUCCO)
  for(let [i,name] of ['COLLEGE TERRACE',"CHILDREN'S",'CENTER'].entries())
   sign(t,0,2.049-i*.112,.046,.532,.069,name,0x614e41,'Narrow',691,4)
 }
}
export function westWing(f,l,g){
 if(g){
  g.rect(f,(left+right)*.5,(front+rear)*.5,right-left,front-rear,.035)
  wall(g,crossing(f),west,-3.15,west,3.129,.115)
 }else{
  ridgeCap(f,l)
  chimney(f,l)
  hall(f,l)
 }
 portico(f,l,g)
}
