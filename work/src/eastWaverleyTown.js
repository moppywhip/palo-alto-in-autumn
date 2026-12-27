// The townhouses are half the height of the adjoining penthouse block.
// Two separate garage doors sit between the side entries on Forest.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {pair} from './eastHomeParts.js'
import {sconce,downspout} from './woodwork.js'
import {boxDoor} from './eastHomeModern.js'
import {sand,soap,bronze,zinc,side,soldier,stack,dormer,metalHip} from './eastWaverleyBay.js'

const h=pi/2,a=357.929,c=367.811,d=372.257
const n=259.49,u=262.525,s=269.031,front=s-.592
const entryLeft=359.847,entryRight=368.442
const y=2.793,t=5.524,e=6.924

export const townFoot=[a,n,c,n,c,u,d,u,d,s,entryRight,s,entryRight,front,
 entryLeft,front,entryLeft,s,a,s]
function garage(q,l,label){
 const face=0xe6dfce,trim=0xcfc6b6
 q.front(0,1.378,0,2.753,2.468,0x4c463f)
 q.box(0,1.341,.063,2.611,2.389,.054,face,M.PLANK,29)
 if(l){
  const R=rng(label)
  for(let j=0;j<4;j++){
   for(let k=0;k<4;k++){
    const x=(k-1.5)*.628,b=.485+j*.57
    q.front(x,b,.094,.55,.425,trim,M.STUCCO)
    q.box(x,b,.116,.507,.357,.039,tint(face,R.b(.981,1.01)),M.PLANK,29)
   }
   q.box(0,.194+j*.57,.102,2.6,.02,.052,trim,M.METAL,29)
  }
  q.box(0,.88,.131,.174,.029,.04,bronze,M.METAL)
  q.box(0,.163,.123,2.618,.061,.089,trim,M.METAL,29)
 }
 q.box(0,2.592,.189,2.824,.093,.383,soap,M.STUCCO,33)
}
function garageWall(f,l){
 const center=(entryLeft+entryRight)/2,w=entryRight-entryLeft
 const q=f.sub(center,front),H=y-.146
 q.front(0,(H+.083)/2,-.017,w,H-.083,sand,M.STUCCO)
 q.box(0,H+.06,(s-front)*.5,w,.137,s-front,sand,M.STUCCO,33)
 for(let sign of pair){
  const id=sign<0?685:683
  garage(q.sub(sign*1.431,0),l,id)
  sconce(q,3.003*sign,2.29,.016,l)
  boxDoor(q.sub(3.602*sign,.024,0,.149),l,0x594b43,true,id)
  q.sub(sign*w*.5,(s-front)/2,sign*h).front(0,1.391,0,s-front,2.611,sand,M.STUCCO)
 }
 q.box(0,1.367,.085,.094,2.593,.245,0xb4a28e,M.STUCCO,13)
 if(l){
  q.disk(0,2.431,.221,.112,.097,0x725749,M.METAL,12)
  q.disk(0,2.434,.226,.076,.067,0xece5ca,M.GLOW,13)
 }
}
function west(f,l){
 const w=s-n,q=f.sub(a,(s+n)/2,h)
 side(q,l,w,.076,y,[[-1.77,.847,.562,2.351,1,0,true],[1.395,1.902,.601,2.351,2,0,true]])
 side(q,l,w,y,t,[[-3.847,.811,3.394,5.091,1,0,true],[-.99,1.512,3.351,5.102,2,0,true],[.937,1.593,3.351,5.102,2,0,true],[3.813,.858,3.418,5.113,1]])
 side(q,l,w,t,e,[])
 const width=3.974
 q.box(-.024,(y+t)*.5,.017,width,t-y,.304,sand,M.STUCCO,12)
 soldier(q,l,w,y)
 q.box(-.024,y+.005,.139,width+.074,.169,.161,0x9e765e,M.PLANK)
 if(l)for(let j=0;j<19;j++)q.box(-1.93+j*.212,y-.124,.215,.061,.17,.404,0xb79170,M.PLANK)
 dormer(q.sub(-.024,.279),l,width,t-.059,7.557,9.534,3.465,true)
 if(l){
  for(let i of pair)q.box(i*1.998-.024,4.175,.077,.067,2.609,.164,soap,M.STUCCO,13)
  downspout(q,-4.581,.094,6.791,0x9f9482,l,.184)
 }
}
function forest(f,l){
 const q=f.sub((a+d)/2,s),w=d-a
 garageWall(f,l)
 side(f.sub((a+entryLeft)/2,s),l,entryLeft-a,.082,y,[[.014,1.177,.555,2.312,2,0,true]])
 side(f.sub((entryRight+d)/2,s),l,d-entryRight,.082,y,[[-.316,1.972,.636,2.336,2,0,true]])
 side(q,l,w,y,t,[[-5.551,1.079,3.366,5.005,1],[-2.951,2.334,3.275,5.046,3,0,true],
  [1.607,.711,3.598,5.057,1],[4.561,2.44,3.146,5.011,3,0,true]])
 side(q,l,w,t,e,[])
 soldier(q,l,w,y)
 dormer(q.sub(4.587,.207),l,3.717,t-.037,7.344,9.171,3.107,true)
 if(!l)return
 for(let x of [-6.803,6.872])downspout(q,x,.106,6.743,0xa39c87,l,.158)
}
function inner(f,l){
 function bay(q,w,x){
  side(q,l,w,.091,y,[[-.243,1.627,.739,2.266,2,0,true]])
  side(q,l,w,y,t,[[x,1.789,3.441,5.041,2]])
  side(q,l,w,t,e,[])
  soldier(q,l,w,y)
 }
 let q=f.sub((a+c)/2,n,pi)
 side(q,l,c-a,.089,y,[[-3.199,1.922,.587,2.238,2,0,true],[.014,.847,.751,2.283,1,0,true],[2.771,1.804,.633,2.313,2]])
 side(q,l,c-a,y,t,[[-3.195,1.92,3.546,5.063,2],[.114,.843,3.553,5.094,1], [3.021,1.812,3.544,5.089,2,0,true]])
 side(q,l,c-a,t,e,[])
 soldier(q,l,c-a,y)
 q.sub(-(c-a)/2,(n-u)*.5,h).front(0,(e+.084)/2,0,u-n,e-.084,sand,M.STUCCO)
 soldier(f.sub(c,(n+u)/2,-h),l,u-n,y)
 bay(f.sub((d+c)/2,u,pi),d-c,-.386)
 bay(f.sub(d,(u+s)/2,-h),s-u,.809)
}
function roof(f,l){
 const zinc2=0x6e7976
 metalHip(f.sub((a+c)/2,(n+s)/2),l,c-a+.343,s-n+.327,e,8.709,2.257,685)
 metalHip(f.sub((c+d)/2-.218,(u+s)/2),l,d-c+.807,s-u+.407,e+.013,8.41,1.842,683)
 stack(f.sub(364.229,261.404),l,.661,.982,6.067,9.626)
 stack(f.sub(368.731,264.321),l,.734,.705,6.099,9.147)
 if(l)for(let [x,z]of [[361.956,263.538],[363.159,263.538],[370.287,265.454]]){
  const t=x>368?8.431:8.724
  f.box(x,t+.044,z,.816,.112,1.088,zinc2,M.METAL,31)
  f.flat(x,t+.102,z,.719,.999,0x6e817e,M.GLASS)
  f.box(x,t+.121,z,.036,.038,1.057,zinc,M.METAL)
 }
}
export function waverleyTown(b,r,l,g){
 if(g)return
 const f=new Frame(b)
 west(f,l)
 forest(f,l)
 inner(f,l)
 roof(f,l)
}
