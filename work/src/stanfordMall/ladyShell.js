import {M,pi,rng,tint} from '../palette.js'
import {local,point,range} from './axis.js'
import {lady,lp,W,D,H,H0,north,south,face,entry,deep} from './ladyPlan.js'
import {panel,doors,drain,plant,coping,sconce} from './fabric.js'
import {box} from './retail.js'
import {wall,slab,rail,brass,milk,glow,black} from './shopfront.js'

const cream=0xd4c3a9,stone=0xe4d8c7,wood=0xba7952,grey=0xb8ab93,ink=0x343636,iron=0x504b45
function shell(b,k,l){
 const q=lady(b),front=q.sub(W,0,pi),side=q.sub(0,0,pi/2),east=q.sub(W,D,-pi/2)
 slab(q,range(0,0,W,D),6.142,.741,0xa69686,M.AGGREGATE,grey,stone)
 panel(front,l,0,W,H0,H,cream,M.STUCCO,7.897)
 panel(q.sub(0,D),l,0,W,H0,H,stone,M.STUCCO,7.166)
 panel(side,l,0,D,H0,H,cream,M.STUCCO,6.251)
 panel(east,l,0,D,H0,H,cream,M.STUCCO,6.512)
 for(let [f,s]of [[front,W],[q.sub(0,D),W],[side,D],[east,D]])coping(f,s,H)
 for(let [x,z,w,d]of [[4.798,6.918,1.548,2.633],[10.639,6.732,1.616,2.859],[11.251,14.923,2.19,2.587],[5.018,22.317,1.651,3.743],[15.412,9.76,1.273,1.778],[25.335,6.686,1.866,2.951],[33.962,12.127,1.287,1.331],[40.347,6.497,1.765,2.184],[46.721,10.461,2.42,2.819],[53.019,6.462,1.951,1.218],[62.277,7.996,1.601,2.533],[64.666,19.577,2.213,1.526],[40.728,22.49,3.011,1.353],[27.052,26.777,2.617,1.644],[57.523,29.336,2.528,1.191],[60.873,28.316,2.855,2.116]])plant(q,l,x,z,6.885,w,d)
 if(!l)return
 // Changes of level in the roof between the two runs of small stores.
 for(let [x,z,w,d]of [[15.246,25.968,.214,17.619],[48.311,25.772,.209,17.921],[31.737,17.174,32.866,.218]])q.box(x,7.04,z,w,.343,d,stone,M.STUCCO)
}
function gallery(b,[x,X,end],l){
 let n=end<0,z=n?0:D,L=n?face:D-deep
 let q=lady(b).sub(n?X:x,z,n?pi:0),w=X-x
 rail(q,0,w,H0,.311,.147,iron,-.091)
 q.box(w*.5,H0+.049,-L*.5,w,.111,L+.092,n?wood:stone,n?M.PLANK:M.MAPLE)
 if(!l)return
 let count=Math.ceil(w/2.598)
 for(let i=0;i<count;i++){
  let u=w*(i+.5)/count
  q.box(u,H0-.033,-1.189,.327,.068,.327,iron,M.METAL)
  q.pole(u,-1.189,H0-.082,.037,.115,glow,M.GLOW)
 }
 if(l===2)for(let j=1;j<=11;j++)q.box(w*.5,H0-.019,-L*j/12,w,.021,.013,n?0x8b5a3e:grey,M.INSET,32)
 for(let u of [.092,w-.091])q.box(u,5.928,-L*.5,.113,.252,L+.027,iron,M.METAL)
}
function returns(b,data,l){
 let q=lady(b)
 // Setbacks are small but visible down the lane, especially between the
 // slim Janie & Jack windows and the Swiss chocolate shop.
 for(let [i,s]of [[3,1],[4,-1],[6,1]]){
  let f=q.sub(north[i],s===1?entry:face,s*pi*.5)
  panel(f,l,0,face-entry,0,H0,cream,M.LIMESTONE)
 }
 let west=q.sub(0,0,pi*.5),east=q.sub(W,D,-pi*.5)
 panel(west,l,0,face,0,H0,cream,M.CUT_STONE)
 panel(west,l,face,22.961,0,H0,0x968a7b,M.STUCCO)
 panel(west,l,22.961,deep,0,H0,stone,M.BRICK)
 panel(west,l,deep,D,0,H0,cream,M.CUT_STONE)
 for(let v of [2.373,8.259,14.946,22.319,30.155])sconce(west,l,v,3.149,.051,.721)
 for(let v of [3.116,19.443,29.736])drain(west,l,v,H0)
 // The gym's west wall and Pressed display window.
 for(let x of [5.897,10.912,15.836]){
  west.box(x,2.647,.131,3.766,4.592,.269,0x363638,M.METAL)
  west.box(x,2.589,.259,3.51,4.319,.101,0x4c4444,M.METAL)
  for(let j=0;j<7;j++)west.box(x,1.051+j*.506,.319,3.4,.042,.061,0x8d5743,M.PLANK)
 }
 doors(west,20.914,l,1,iron)
 panel(east,l,0,D-32.383,0,H0,cream,M.CUT_STONE)
 panel(east,l,D-32.381,D-24.956,0,H0,stone,M.CUT_STONE)
 panel(east,l,D-16.993,D-16.567,0,H0,cream,M.CUT_STONE)
 panel(east,l,D-entry,D,0,H0,cream,M.CUT_STONE)
 // Southern service vestibule between the juice bar and the salon.
 let t=q.sub(0,deep)
 panel(t,l,south[1],south[2],0,H0,stone,M.CUT_STONE,2.31)
 for(let x of [10.237,13.686,17.892])doors(t,x,l,x===13.686?2:1,0xaba598)
 for(let x of [9.019,15.87,19.239])drain(t,l,x,H0)
 panel(t,l,south[5],south[6],0,H0,cream,M.TRAVERTINE)
}
export function ladyShell(plan){
 let q=lady(null)
 plan.envelope(range(0,0,W,D).map(p=>lp(...p)),'#d6b79e')
 plan.add(...lp(W*.5,D*.5),38.592,shell)
 plan.add(...lp(W*.5,D*.5),38.114,returns)
 for(let k of [-1,1]){
  for(let [x,X]of [[0,north[1]],[north[1],north[3]],[north[3],north[5]],[north[5],W]])plan.add(...lp((x+X)*.5,k<0?1.184:D-1.173),(X-x)*.5+1.6,gallery,[x,X,k])
 }
 for(let i of [3,4,6])box(plan,q,north[i],(face+entry)*.5,.146,face-entry)
 box(plan,q,0,D*.5,.238,D)
 for(let [z,Z]of [[0,16.988],[24.965,D]])box(plan,q,W,(z+Z)*.5,.215,Z-z)
 for(let [i,j]of [[1,2],[5,6]])box(plan,q,(south[i]+south[j])*.5,deep,south[j]-south[i],.241)
}
