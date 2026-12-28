import {rng,tint,M} from './palette.js'
import {diningRoom,partition,barrelWall} from './evviaPlan.js'
import {evviaFront,crossBeams} from './evviaFront.js'
import {evviaService} from './evviaTable.js'
import {evviaKitchen} from './evviaKitchen.js'
import {evviaBar} from './evviaBar.js'
import {diningDecks} from './emersonParklets.js'

const oak=0x78411e,walnut=0x633222,wall=0xd4a065
const plank=M.PLANK,stone=M.STONE,stucco=M.STUCCO
function diningCeiling(f,l){
 const c=partition.x
 for(let x of [c,4.647])f.box(x,3.318,-7.61,.228,.263,14.879,walnut,plank)
 for(let d of crossBeams)f.box(0,3.351,-d,14.742,.214,.157,oak,plank)
 for(let d of [3.462,7.11,10.836])f.box(c,1.642,-d,.171,3.287,.172,oak,plank)
 if(!l)return
 for(let [x,d]of [[6.442,.782],[5.284,1.677],[3.492,1.294],[.364,1.71],[-2.116,1.74],[-4.264,1.394],[-6.344,1.431],[2.538,3.894],[-1.846,4.741],[-4.887,3.972],[-5.272,6.584],[-5.697,8.751],[-5.952,10.187],[-2.281,8.126],[-.641,8.122],[1.492,8.152],[3.429,8.114],[-5.521,12.411],[-5.816,14.122],[-2.137,13.832],[-.982,13.933],[1.281,13.928],[3.876,13.83],[5.775,12.699],[5.782,10.133],[6.018,8.41],[5.92,6.328],[4.361,3.977]]){
  f.pole(x,-d,3.422,.026,.074,0x8c6744,M.METAL,.081,10)
  f.pole(x,-d,3.418,.006,.061,0xffdea6,M.GLOW,.061,10)
 }
 for(let [x,d,w]of [[3.672,1.239,.227],[-5.816,3.447,.193]]){
  f.pole(x,-d,2.178,1.267,.009,0x362c24,M.METAL)
  f.pole(x,-d,1.995,.221,w*.692,0x39322f,M.METAL,.02,11)
  f.pole(x,-d,1.98,.012,w*.681,0xffde9d,M.GLOW,w*.693,11)
 }
}
function oakFloor(f,l){
 const r=rng(1217),W=14.71,D=14.92,N=l===2?83:l?34:1
 f.box(0,-.058,-7.582,14.771,.109,15.141,0x784b35,plank)
 if(!l)return
 for(let i=0;i<N;i++){
  const a=(i+.5)/N-.5,x=W*a,y=r.b(-.00082,.00003)
  let d=.08+r()*.91,from=.08
  while(d<D+.004){
   const to=d>=D?D:d
   if(to>from+.012)f.flat(x,y,-(to+from)/2,W/N-.003,to-from-.005,tint(0xc59461,r.b(.814,1.107)),plank)
   if(d===D)break
   from=d;d=Math.min(D,d+r.b(1.433,2.823))
  }
 }
}
function lowWalls(f,l){
 const v=partition
 const low=(x,d,w,t)=>{
  f.box(x,.572,-d,w,1.144,t,wall,stucco)
  f.box(x,1.159,-d,w+.032,.079,t+.041,0xcfc2a5,stone)
 }
 low(v.x,7.146,.208,7.335)
 low(-.824,10.949,4.303,.227)
 low(1.352,11.486,.133,1.088)
 f.box(5.932,1.643,-barrelWall,2.891,3.286,.167,wall,stucco)
 f.box(4.583,1.533,-barrelWall,.205,3.067,.208,oak,plank)
}
export function estiatorio(b,r,l){
 const f=diningRoom(b)
 evviaFront(f,l,r)
 oakFloor(f,l)
 diningCeiling(f,l)
 lowWalls(f,l)
 evviaService(f,l)
 evviaBar(f,l)
 evviaKitchen(f,l)
 diningDecks(b,l)
}
