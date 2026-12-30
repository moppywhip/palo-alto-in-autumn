// The two 15 ft 8 in lights across the shop and the return on the
// skewed edge use the building grid from the city site drawings.
import {M} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {letters,canopy} from '../stanfordMall/shopfront.js'
import {lamps,pane,sides,shell,shopDoor} from './promenade.js'
import {install} from './structures.js'
import {cover} from './via.js'
import {edge} from './leases.js'
import {footwear} from './track.js'
import {balance as u} from './sandPlan.js'

const iron=0x343337,oxide=0xc31f36,ash=0x91887d,stone=0xc5b49c,white=0xfff9ea,plaster=0xece3d3
const bronze=0x6a5b4a,mica=0x504e47
const h=3.986,top=11.762
function concrete(q,a,b,l){
 pane(q,a,b,top,stone,.018,0,.539,M.STUCCO)
 q.box((a+b)/2,.329,-.191,b-a+.034,.656,.588,ash,M.TRAVERTINE)
 if(l){
  q.box((a+b)/2,.674,-.201,b-a+.044,.069,.64,stone,M.LIMESTONE)
  q.box((a+b)/2,3.939,-.152,b-a+.096,.124,.559,0xddd1be,M.LIMESTONE)
  q.box((a+b)/2,5.057,-.17,b-a-.08,1.983,.418,0xbbad92,M.STUCCO)
 }
}
function window(q,l,a,b,entry=false){
 const w=b-a,x=(a+b)/2,z=-.161
 pane(q,a,b,top,stone,.041,9.861,.384,M.STUCCO)
 pane(q,a,b,6.91,stone,.03,3.84,.398,M.STUCCO)
 q.box(x,8.208,-.542,w,3.472,.194,mica,M.METAL)
 glazing(q,x,w,6.571,9.868,3,bronze,l,z,8.671,.081,.45)
 q.box(x,6.657,-.076,w+.231,.237,.496,stone,M.TRAVERTINE)
 q.box(x,9.867,-.076,w+.119,.098,.399,plaster,M.TRAVERTINE)
 const paneAt=(A,B)=>{
  glazing(q,(A+B)/2,B-A,.126,h,entry?1:3,iron,l,z,3.165,.054,.327)
  q.box((A+B)/2,.139,z,B-A,.279,.221,iron,M.METAL)
 }
 if(entry){
  const r=u.width/2
  paneAt(a,x-r);paneAt(x+r,b)
  shopDoor(q,u,l,h,iron,z,0xc1b6ad,2.829)
  sign(q,x,3.461,z+.061,.736,.169,'840B',white,'Sans',605,3)
  q.flat(x,.008,-.982,2.277,1.762,0x4c4949,M.FABRIC)
 }else paneAt(a,b)
 canopy(q,a-.078,b+.078,1.727,3.697,iron,plaster,l,{h:.143,n:4})
 if(l)for(let s of sides){
  const u=x+(w*.5-.24)*s
  q.pipe([u,4.747,.061],[u,3.757,1.628],.026,bronze,M.METAL,.025,7)
  q.box(u,4.762,.041,.118,.228,.146,iron,M.METAL)
 }
}
function shop(q,_,l){
 for(let [x,X]of [[0,1.863],[6.716,8.579],[13.48,15.294]])concrete(q,x,X,l)
 window(q,l,1.863,6.716)
 window(q,l,8.579,13.48,true)
 q.box(u.w/2,top,-.159,u.w+.062,.112,.578,ash,M.METAL)
 letters(q,10.973,4.902,.086,4.252,.62,'new balance',oxide,'Sans',787,-1,false,.061)
 letters(q,4.268,4.896,.081,1.492,.973,'NB',oxide,'Sans',934,-7,false,.057)
 if(l)for(let j=0;j<6;j++)q.box(3.432+j*.031,4.687+.078*j,.115,.511-j*.029,.042,.068,oxide,M.METAL)
}
export function balanceStore(plan){
 shell(plan,u,{front:1,skip:[2,5,7],height:h,paving:M.TERRAZZO,finish:0xe6dcc7,wallColor:plaster})
 cover(plan,u,h,top,stone,M.STUCCO,[2,5,7])
 install(plan,u.q,shop,null,u.w+1.893)
 for(let i of [2,5,7]){
  const e=edge(u.q,u.p,i)
  install(plan,e,(q,_,l)=>{
   const w=e.len,d=i===5?.157:.538
   concrete(q,-.107,d,l);concrete(q,w-d,w+.107,l)
   window(q,l,d,w-d)
   q.box(w*.5,top,-.125,w+.061,.116,.586,ash,M.METAL)
   if(i===7)letters(q,w*.5,4.847,.092,w*.729,.429,'new balance',oxide,'Sans',732,0,false,.056)
  },null,e.len+2.053)
 }
 lamps(plan,u,[[1.311,-10.362,1.311,-1.234,5],[4.562,-10.264,4.562,-1.396,5],
  [7.628,-10.423,7.628,-1.225,5],[10.472,-10.621,10.472,-1.341,5],
  [13.502,-10.633,13.502,-1.679,5],[15.972,-15.074,15.972,-2.479,7],
  [18.554,-15.279,18.554,-2.493,7],[21.384,-15.311,21.384,-2.341,7]],h,.069)
 footwear(plan,u,h)
}
