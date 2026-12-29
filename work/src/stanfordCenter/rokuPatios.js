// The two dining terraces at the end of Azmoor Place are at right
// angles. Positions refer to A111, inside corner of the restaurant at
// (0,0). Keep guests and walls in the actual footprint at an open door.
import {M,pi,sin,cos,rng} from '../palette.js'
import {glass,glazing} from '../display.js'
import {letters,soffitLamp,openPair} from '../stanfordMall/shopfront.js'
import {patio} from '../stanfordMall/table.js'
import {leafPot} from '../stanfordMall/salon.js'
import {blades} from '../stanfordMall/flowers.js'
import {install,plinth} from './structures.js'
import {cover} from './via.js'
import {shopDoor,pane,bronze,shell} from './promenade.js'
import {roku as u} from './gPlan.js'
import {meals,tableBlock} from './dining.js'

const P=pi/2,iron=0x352c2b,terra=0x755448,slat=0xe2c397,clay=0xa07954,stone=0xb9ad9e,cream=0xe4d5bf
const Q=u.q,A=2.934,T=7.584
export const H=3.582
function screen(q,l,w,back=true){
 q.box(w/2,4.723,-.076,w,3.102,.189,clay,M.MAPLE)
 if(l&&back){
  const n=Math.round(w/.193)
  for(let i=0;i<n;i++){
   const x=w*(i+.5)/n
   q.box(x,4.764,.061,.079,3.135,.181,0xe4b57a,M.MAPLE)
   if(l===2&&i%4===2)q.box(x+.08,4.756,.018,.017,3.042,.042,0xffd285,M.GLOW)
  }
 }
 for(let j=0;j<=10;j++)q.box(w/2,3.199+j*.311,.156,w+.026,.042,.069,slat,M.MAPLE)
 q.box(w/2,3.046,.043,w+.024,.264,.278,terra,M.METAL)
 q.box(w/2,6.347,.078,w+.032,.062,.277,bronze,M.METAL)
}
function opening(q,l,w,h){
 const r=h*.403,y=h*.512,t=.108,half=w/2
 // Follow the hole continuously around both faces of a deep metal
 // screen. Reflections also see the inside of the circular opening.
 const n=l===2?40:l?24:12
 function at(i,k){
  const a=2*pi*i/n,x=cos(a),v=sin(a)
  const R=k?r:Math.min(half/(Math.abs(x)||.00001),(v>0?h-y:y)/(Math.abs(v)||.00001))
  return [R*x,y+R*v]
 }
 // Include exact corner directions. Otherwise the radial strips
 // trim the corners, leaving bright pinholes under the canopy.
 const dirs=Array.from({length:n},(_,i)=>i)
 for(let a of [-half,half])for(let b of [-y,h-y])dirs.push(((Math.atan2(b,a)/(pi*2)+1)%1)*n)
 dirs.sort((a,b)=>a-b)
 dirs.push(n)
 for(let i=0;i<dirs.length-1;i++){
  const a=at(dirs[i],0),b=at(dirs[i+1],0),c=at(dirs[i+1],1),d=at(dirs[i],1)
  const p=(x,z)=>q.p(x[0],x[1],z)
  q.b.quad(p(a,t),p(b,t),p(c,t),p(d,t),terra,M.METAL)
  q.b.quad(p(d,-t),p(c,-t),p(b,-t),p(a,-t),terra,M.METAL)
  q.b.quad(p(d,t),p(c,t),p(c,-t),p(d,-t),iron,M.METAL)
  q.b.quad(p(a,t),p(a,-t),p(b,-t),p(b,t),terra,M.METAL)
 }
}
function entry(q,l){
 const w=u.w,x=u.entry-u.width*.5,X=u.entry+u.width*.5
 pane(q,0,w,T,cream,.026,A,.362)
 for(let [a,b]of [[0,x],[X,5.918],[6.164,10.48]]){
  glazing(q,(a+b)*.5,b-a,.046,A,Math.ceil((b-a)/1.404),iron,l,-.108,0,.068,.262)
  q.box((a+b)*.5,.061,-.076,b-a,.099,.184,iron,M.METAL)
 }
 shopDoor(q,u,l,A,iron,-.137,bronze,2.722)
 q.box(6.045,A/2,-.006,.236,A,.366,stone,M.TRAVERTINE)
 pane(q,10.498,w,A,stone,.005,0,.267,M.TRAVERTINE)
 q.box(w/2,7.53,-.079,w,.204,.361,cream,M.STUCCO)
 const a=east(q)
 pane(a,0,13.054,T,stone,.053,A,.256,M.STUCCO)
 for(let [p,b]of [[0,.283],[1.769,1.863],[2.027,6.011],[6.334,11.745],[11.912,13.054]])
  glazing(a,(p+b)/2,b-p,.047,A,Math.ceil((b-p)/1.336),iron,l,-.112,0,.075,.258)
 openPair(a,1.018,-.103,1.486,A,iron,l,{silver:bronze,split:2.523,sliding:true})
 for(let x of [0,1.948,6.17,11.839,13.054])a.box(x,A/2,-.128,.201,A,.39,stone,M.TRAVERTINE)
 a.box(6.55,7.494,-.092,13.159,.191,.37,cream,M.LIMESTONE)
}
function east(q){
 return q.sub(0,-13.054,P)
}
function patioTop(q,l){
 const b=east(q)
 b.box(6.96,3.045,1.671,12.964,.201,4.029,iron,M.METAL)
 b.box(6.84,4.065,.127,11.764,1.843,.324,stone,M.TRAVERTINE)
 b.box(6.491,5.039,.186,11.905,.066,.25,0xffebbe,M.GLOW)
 letters(b,6.326,5.213,.257,6.969,.301,'S U S H I   R O K U',iron,'Sans',541,7,false,.025)
 b.box(6.63,3.036,3.786,12.472,.204,.166,terra,M.METAL)
 q.box(6.857,3.051,1.974,20.821,.236,4.088,iron,M.METAL)
 q.box(6.848,3.938,.198,20.787,1.636,.163,terra,M.METAL)
 q.box(6.846,3.042,4.043,20.962,.223,.165,terra,M.METAL)
 screen(q.sub(-3.627,4.012),l,19.347)
 screen(b.sub(12.163,3.649),l,4.912)
 screen(b.sub(12.163,0,P),l,3.662)
 screen(q.sub(15.716,4.016,-P),l,3.995)
 for(let [f,a,z]of [[b,3.152,1.482],[b,5.372,1.482],[b,7.588,1.482],[b,9.893,1.482],[q,6.46,1.472],[q,9.092,1.472],[q,11.616,1.472],[q,14.254,1.472]]){
  // Suspended patio heaters.
  f.box(a,2.527,z,1.416,.166,.324,iron,M.METAL)
  for(let x of [-.492,.492])f.box(x+a,2.753,z,.043,.337,.051,iron,M.METAL)
  if(l)for(let x of [-.077,0,.077])f.box(a,2.438,z+x,1.306,.023,.023,0xe5a868,M.METAL)
 }
 for(let [f,n,d,X,Z]of [[q,9,2,17.684,3.838],[b,6,2,11.239,3.568]]){
  for(let j=0;j<n;j++){
   const a=(j+.5)*X/n
   for(let k=0;k<d;k++)soffitLamp(f,a,2.936,(k+.5)*Z/d,l,bronze,.064)
   if(l)f.box(a,2.903,Z*.5,.042,.061,Z,bronze,M.METAL)
  }
 }
}
function rails(plan){
 function line(q,w){
  tableBlock(plan,u,q,w,.102)
  install(plan,q,(p,_,l)=>{
   p.box(0,.099,0,w,.181,.077,iron,M.METAL)
   p.box(0,1.094,0,w,.032,.064,bronze,M.METAL)
   glass(p,0,w,.159,1.094,0,.213)
   for(let j=0,n=Math.ceil(w/1.627);j<=n;j++)p.box((j/n-.5)*w,.556,0,.024,1.111,.064,iron,M.METAL)
  },0,w*.5+.157)
 }
 line(Q.sub(-3.676,-7.097,P),7.648)
 line(Q.sub(15.194,4.74),3.832)
 line(Q.sub(16.946,2.903,P),3.675)
 const arch=Q.sub(-3.651,-1.683,P)
 tableBlock(plan,u,arch,3.212,.229)
 install(plan,arch,(p,_,l)=>opening(p,l,3.258,2.967),0,1.929)
 for(let [x,z]of [[-3.649,-10.835],[-3.569,-8.252],[-3.665,-4.866],[-3.501,-.123],[11.407,4.164],[16.973,3.814],[4.964,3.729]]){
  const f=Q.sub(x,z)
  tableBlock(plan,u,f,.164,.164)
  install(plan,f,(p,_,l)=>{
   p.box(0,A*.5,0,.161,A,.167,iron,M.METAL)
   if(l)p.box(0,2.754,0,.298,.384,.261,terra,M.METAL)
  },0,.396)
 }
}
function planting(plan){
 for(let [x,z,w,d,n]of [[-3.324,1.721,2.677,2.473,5],[-1.49,3.441,2.986,.953,3],[3.618,4.233,2.321,2.59,0],[12.306,5.597,3.317,1.707,5],[7.711,6.293,5.349,1.302,4],[-3.536,-12.971,1.081,1.016,1]]){
  const q=Q.sub(x,z)
  tableBlock(plan,u,q,w,d)
  install(plan,q,(p,_,l)=>{
   p.box(0,.238,0,w,.492,d,stone,M.TRAVERTINE)
   p.box(0,.494,0,w+.041,.071,d+.042,cream,M.LIMESTONE)
   if(l)for(let i=1;i<6;i++)p.box(0,i*.081,0,w+.014,.015,d+.016,0x978d81,M.STONE)
   if(!n){
    p.box(0,.527,0,w-.227,.127,d-.227,0x685d4e,M.GRAVEL)
    p.ball(-.171,.733,.329,.772,0x4e433b,M.STONE,.657,.481,9)
    if(l)for(let i=0;i<35;i++){
     const a=rng(i+4),t=a.b(0,6.28),h=a.b(.591,1.125)
     p.ball(-.171+.662*cos(t),h,.329+.376*sin(t),a.b(.079,.174),a.pick([0x66594e,0x4e433c,0x7a6c58]),M.STONE,.215,.132,6)
    }
    p.ball(.286,.776,-.357,.471,0x514639,M.STONE,.946,.526,8)
   }else for(let j=0;j<n;j++){
    const a=w*.828*((j+.5)/n-.5),b=sin(j*5.045)*d*.264
    const v=p.sub(a,b,j*2.051,.531)
    leafPot(v,l,1.231+.339*sin(j+11),iron)
    if(l)for(let i=0;i<3;i++)blades(v,0,.53,0,.319,.894,0x536035,rng(j*4.883+1.11+i),6)
    if(l&&j%2===1){
     const r=rng(j*.127+x)
     for(let i=0;i<5;i++){
      const root=[0,.539,0],b=[r.b(-.371,.381),r.b(1.135,2.34),r.b(-.315,.399)]
      v.pipe(root,b,.021,0x65412f,M.BARK,.012,5)
      for(let k=0;k<(l===2?13:6);k++){
       const a=[b[0]+r.b(-.254,.242),b[1]+r.b(-.321,.218),b[2]+r.b(-.226,.22)]
       if(k<3)v.pipe(b,a,.007,0x65412f,M.BARK,.004,4)
       v.ball(...a,.083,r.pick([0x893e27,0xa74330,0x8f4b2b,0x5c5b2b]),M.SHRUB,.063,.107,5)
      }
     }
    }
   }
  },null,Math.hypot(w,d)*.5+.517)
 }
}
export function rokuExterior(plan,dish){
 cover(plan,u,H,T,stone,M.STUCCO,[10])
 shell(plan,u,{height:H,skip:[10],more:{10:[1.018,1.486]},ceiling:0x332927,paving:M.STRIP_OAK,finish:0x85573d,wallColor:0x96694a,wallMat:M.MAPLE})
 // Carry the same aggregate across the edge of the main walk.
 plinth(plan,-203.39,-74.405,-180,-68,.146,0xd8cdbb,M.AGGREGATE)
 install(plan,Q,(q,_,l)=>entry(q,l),0,18.628)
 install(plan,Q,(q,_,l)=>patioTop(q,l),0,18.665)
 rails(plan)
 planting(plan)
 const rows=[
  [-2.517,-1.024,P,1.273,[35,27]],[-2.519,-2.649,P,1.242,[33,35]],
  [-.848,-5.213,0,1.238,[23,36,24]],[-.851,-7.501,0,1.225,[]],[-.854,-9.727,0,1.235,[28,26,29]],
  [-2.942,-5.213,0,1.237,[]],[-2.94,-7.501,0,1.233,[21,34]],[-2.94,-9.727,0,1.23,[30,32,27]],
  [15.532,3.546,.781,.846,[33,25],0,true],[15.536,1.491,-.783,.816,[29,38],0,true],
  [12.919,.988,0,1.24,[23,27,32]],[10.615,.993,0,1.205,[]],
  [8.381,.986,0,1.225,[35,36,0,32]],[6.102,.988,0,1.232,[]],
  [12.815,3.627,P,1.211,[]],[10.198,3.629,P,1.235,[31,32]],[8.203,4.249,0,1.242,[25,22]],[6.076,3.917,P,1.279,[]]
 ]
 meals(plan,u,rows,{dish,style:patio,wood:0x695044})
}
