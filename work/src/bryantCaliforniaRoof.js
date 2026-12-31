// 310 North California. Four overlapping gables, the lower roof over
// the passage and two lean-to roofs. The cross-gable projects farther
// over the smaller east rooms on the California side.
import {M,pi,hypot,tint} from './palette.js'

const ash=0x797169,shingle=0x655c58,cream=0xd3c6ac,shadow=0x594b40
const grey=0xb39f85,metal=0x67645c

// Local u crosses the ridge. Carry both short rakes and the gutter
// below the roof planes so they also read from the adjacent walk.
function gable(f,l,w,H,E,a,b,wall,lo,hi,base,front=b){
 const h=H-E,y=H-h/w*wall-.119,run=hypot(w,h)
 for(let s of [-1,1]){
  const x=w*s,X=wall*s,z=s===1?front:b
  const A=f.p(0,H,a),B=f.p(x,E,a),C=f.p(x,E,z),D=f.p(0,H,z)
  const u=s===1?[A,D,C,B]:[B,C,D,A]
  f.b.quad(...u,shingle,M.ROOF,null,[0,0,(z-a)/2.73,run/2.73])
  const v=u.map(([x,y,z])=>[x,y-.128,z]).reverse()
  f.b.quad(...v,cream,M.PLANK,null,[0,0,(z-a)/2,run/2])
  f.box(x,E-.075,(a+z)*.5,.124,.156,z-a,cream,M.PLANK)
  for(let d of [z,a]){
   f.beam([0,H-.081,d],[x,E-.081,d],.157,.121,cream,M.PLANK)
   if(l)f.beam([0,H+.007,d],[x,E+.007,d],.049,.152,shadow,M.METAL)
  }
  const end=s===1?hi+front-b:hi
  f.box(X-s*.06,(base+y)*.5,(end+lo)/2,.12,y-base,end-lo,grey,M.STUCCO)
  if(!l)continue
  f.box(x+s*.067,E-.028,(a+z)/2,.123,.104,z-a+.073,metal,M.METAL)
  if(l===2&&w-wall>.393){
   const n=Math.max(2,Math.round((end-lo)/.596))
   for(let i=0;i<=n;i++){
    const u=lo+i*(end-lo)/n
    f.beam([x,E-.173,u],[X,y-.042,u],.116,.06,cream,M.PLANK)
   }
  }
 }
 f.box(0,H-.016,(a+b)*.5,.169,.083,b-a+.078,tint(ash,1.081),M.ROOF)
 // A clipped rear corner has its own short return beneath the ridge.
 if(front!==b){
  f.box(front>b?.057:-.057,(H+base)/2-.058,(hi+hi+front-b)/2,.114,H-base-.116,Math.abs(b-front),grey,M.STUCCO)
 }
 for(const [z,s] of [[hi,1],[lo,-1]]){
  for(let side of [-1,1]){
   const X=side*wall,Z=z+(side===1&&s===1?front-b:0)
   const q=f.sub(X*.5,Z,s===1?0:pi)
   q.front(0,(base+y)*.5,0,wall,y-base,grey,M.STUCCO)
   const r=f.p(X,y,Z),p=f.p(0,H-.113,Z),a=f.p(0,y,Z)
   f.b.tri(a,...(side*s===1?[r,p]:[p,r]),grey,M.STUCCO)
  }
 }
}

function shed(f,l,x,X,z,Z,y,Y){
 const p=(x,z,h)=>f.p(x,z===Z?Y+h:y+h,z)
 f.b.quad(p(x,z,0),p(x,Z,0),p(X,Z,0),p(X,z,0),shingle,M.ROOF,null,
  [0,0,hypot(Z-z,Y-y)/2.73,(X-x)/2.73])
 f.b.quad(p(x,z,-.12),p(X,z,-.12),p(X,Z,-.12),p(x,Z,-.12),cream,M.PLANK)
 for(let u of [x,X]){
  f.beam([u,y-.076,z],[u,Y-.076,Z],.152,.099,cream,M.PLANK)
  if(l)f.beam([u,y,z],[u,Y,Z],.044,.128,ash,M.METAL)
 }
 f.box((x+X)/2,y-.062,z,X-x,.134,.119,cream,M.PLANK)
 if(l)f.box((x+X)/2,y-.03,z-.079,X-x+.119,.101,.128,metal,M.METAL)
}

function stack(f,l){
 f.box(0,5.464,0,.812,1.936,.518,0x855345,M.BRICK)
 f.box(0,6.407,0,.915,.109,.602,0x704635,M.BRICK)
 if(!l)return
 for(let s of [-1,1]){
  f.box(s*.179,6.47,0,.23,.146,.281,0x956248,M.BRICK)
  f.flat(s*.179,6.546,0,.157,.171,0x2f2a26,M.MATTE)
 }
 f.box(0,5.587,0,.947,.119,.655,metal,M.METAL)
}

function dish(f,l){
 // Shallow bowl on a bent arm off the east rake. Narrow feed horn
 // parallel to the camera on the approach from the garage.
 f.pipe([201.073,4.686,2462.803],[201.319,4.972,2462.653],.029,metal,M.IRON)
 f.pipe([201.319,4.972,2462.653],[201.402,5.376,2462.405],.029,metal,M.IRON)
 const q=f.sub(201.439,2462.382,pi+.31)
 q.ball(0,5.388,0,.273,0x5b6361,M.METAL,.227,.053,l===2?13:8)
 if(l===2){
  q.pipe([0,5.184,0],[0,5.337,.233],.016,ash,M.IRON)
  q.pipe([0,5.337,.192],[0,5.331,.257],.039,metal,M.METAL)
 }
}

export function roof310(f,l){
 // Main gable runs toward the back fence. The change of direction in
 // the southern roof is visible in the aerial at the brick chimney.
 gable(f.sub(190.891,0),l,4.181,6.374,5.011,2458.141,2468.112,3.341,2459.435,2467.388,2.739)
 gable(f.sub(0,2465.913,-pi/2),l,3.344,6.171,5.078,190.796,199.834,2.547,191.244,199.146,3.041,201.118)
 // Roof over the entrance and garden window.
 shed(f,l,194.108,202.872,2458.223,2463.741,2.414,4.154)
 gable(f.sub(200.746,0),l,2.106,3.214,2.492,2458.061,2460.912,1.584,2459.435,2460.472,2.431)
 // Behind the front roof, a further pitch shelters the rear rooms.
 shed(f.sub(0,0,pi/2),l,2462.643,2468.735,-202.997,-199.017,2.374,3.695)
 gable(f.sub(207.297,0),l,3.461,3.325,2.245,2461.127,2469.418,2.992,2461.768,2468.478,2.081)
 gable(f.sub(0,2466.754,-pi/2),l,1.427,2.712,2.294,202.319,204.751,1.042,202.33,204.305,2.139)
 stack(f.sub(196.188,2464.031),l)
 if(l){
  dish(f,l)
  f.pole(194.102,2464.529,5.31,.814,.043,metal,M.METAL,.043,8)
  f.pole(194.102,2464.529,6.097,.04,.076,shadow,M.METAL,.083,8)
  f.box(189.477,5.88,2462.994,.773,.324,.941,ash,M.METAL)
  f.flat(189.477,6.054,2462.994,.661,.857,0x677c7b,M.GLASS)
 }
}
