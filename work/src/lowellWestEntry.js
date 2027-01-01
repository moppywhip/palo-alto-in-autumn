// The shallow arched pediment has a flat cornice underneath, fluted
// columns at its outer corners and inset lights on either side of the door.
import {M,pi} from './palette.js'
import {front,axis,facade,home,board,brick,frontWalk,wood,trim,cream,shade} from './lowellWestPlan.js'

const place=f=>front(f,axis,facade)
const step=(u,w,z,h,k)=>{
 const q=place(home(null))
 frontWalk.put(q,[-u,z,-u+.079,z+.079,u-.079,z+.079,u,z,u,w,-u,w],h,k,M.BRICKWALK,.084)
}
step(1.128,.199,1.684,.267,0x955d45)
step(1.081,.17,1.399,.392,brick)
step(1.041,-.02,1.082,.517,0x995c45)
function column(q,l){
 const n=l===2?14:8
 q.box(0,.565,0,.194,.098,.203,board,M.PLANK)
 q.pole(0,0,.608,.076,.102,cream,M.PLANK,.084,n)
 q.pole(0,0,.68,1.932,.071,trim,M.PLANK,.059,n)
 if(l===2){
  for(let i=0;i<12;i++){
   const s=q.sub(0,0,pi*i/6)
   s.pipe([0,.704,.07],[0,2.596,.058],.0058,0xc5bda9,M.PLANK,.0051,4,false)
  }
 }
 q.pole(0,0,2.595,.084,.064,board,M.PLANK,.105,n)
 q.box(0,2.718,0,.205,.083,.198,trim,M.PLANK)
}
function lintel(q,l){
 const top=3.048,z=.994
 q.box(0,2.871,.467,2.056,.216,.992,cream,M.PLANK)
 q.box(0,2.793,.469,2.129,.051,1.049,trim,M.PLANK)
 q.box(0,3.017,.461,2.176,.072,1.083,board,M.PLANK)
 if(l)q.box(0,2.951,.46,2.105,.031,1.058,trim,M.PLANK)
 const n=l===2?18:10
 const h=x=>2.139+Math.sqrt(1.402**2-x*x)
 // Flat gable infill with a gently arched standing seam cap.
 for(let i=0;i<n;i++){
  const a=(2*i/n-1)*1.035,b=(2*(i+1)/n-1)*1.035,A=h(a),B=h(b)
  const p=q.p(a,top,z),r=q.p(b,top,z),s=q.p(b,B,z),t=q.p(a,A,z)
  q.b.quad(p,r,s,t,cream,M.PLANK)
  q.b.quad(t,s,q.p(b,B,-.003),q.p(a,A,-.003),0x6e675b,M.METAL)
  q.beam([a,A-.021,z],[b,B-.021,z],.078,.088,trim,M.PLANK)
  if(l)q.beam([a,A-.092,z+.008],[b,B-.092,z+.008],.026,.052,0xbfae93,M.PLANK)
 }
 for(let sign of [-1,1]){
  const x=sign*1.035
  q.box(x,3.066,.51,.041,.061,.981,0x796558,M.METAL)
 }
 q.box(0,3.277,1.005,.072,.314,.062,paleGold,M.PLANK)
 q.box(0,3.395,1.014,.134,.107,.073,board,M.PLANK)
}

const brass=0xa28149,paleGold=0xd7c7ab,shadow=0x2f211b
function knocker(q){
 q.box(0,1.974,.139,.093,.171,.027,brass,M.METAL,61)
 q.ball(0,1.99,.164,.028,brass,M.METAL,.031,.018,6)
 for(let i=0;i<10;i++){
  const pt=t=>[.054*Math.sin(t*.2*pi),1.921+.063*Math.cos(t*.2*pi),.172]
  q.pipe(pt(i),pt(i+1),.009,brass,M.METAL,.009,5,false)
 }
}
function door(q,l){
 q.box(0,1.637,.039,1.751,2.244,.092,shadow,M.PLANK,61)
 q.front(0,1.609,.091,.947,2.134,wood,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*.51,1.63,.112,.072,2.232,.138,trim,M.PLANK,13)
  q.box(s*.858,1.64,.109,.094,2.226,.111,trim,M.PLANK,61)
  for(let [y,h] of [[.906,.514],[1.698,.877],[2.389,.291]]){
   const x=s*.216
   q.front(x,y,.101,.368,h,shadow,M.PLANK)
   q.front(x,y,.109,.312,h-.054,0x674637,M.PLANK)
   if(l===2)q.box(x,y,.119,.283,h-.089,.016,wood,M.PLANK,61)
  }
  const x=s*.677
  q.front(x,1.598,.099,.26,2.113,board,M.PLANK)
  q.front(x,1.874,.106,.215,1.402,0x4c5853,M.WINDOW)
  if(l){
   for(let i=1;i<5;i++)q.box(x,1.173+1.402*i/5,.125,.222,.022,.021,trim,M.PLANK,61)
   q.front(x,.871,.106,.211,.458,trim,M.PLANK)
  }
 }
 q.box(0,2.702,.108,1.721,.091,.124,trim,M.PLANK)
 q.box(0,.531,.099,1.755,.027,.207,shade,M.PLANK)
 q.box(.393,1.476,.117,.065,.205,.033,brass,M.METAL,61)
 q.ball(.393,1.473,.173,.035,brass,M.METAL,.033,.052,7)
 if(l){
  knocker(q)
  q.box(-.068,1.237,.139,.28,.049,.041,brass,M.METAL)
  q.front(-.068,1.231,.161,.231,.021,shadow,M.MATTE)
  q.box(.865,1.668,.18,.041,.091,.029,brass,M.METAL)
 }
}
export function porch(f,l,g){
 const q=place(f)
 if(g){
  for(let s of [-1,1])g.rect(q,s*.913,.826,.199,.213,.032)
  return
 }
 for(let s of [-1,1])column(q.sub(s*.913,.826),l)
 door(q,l)
 lintel(q,l)
}
