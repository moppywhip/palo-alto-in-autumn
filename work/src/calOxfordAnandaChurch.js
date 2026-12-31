// The broad gable and the arcade have different pitches. The rear
// sanctuary drops below the ridge near the first row of parked cars.
import {M,pi} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {arch,pane,downpipe,service} from './calAshMasonry.js'
import {tower,arcade,limestone,roofTile,white} from './calOxfordAnandaBells.js'
import {entrance} from './calOxfordAnandaPortal.js'

const dark=0x433d33,cream=0xe9dcc6,shadow=0x8c7866,bark=0x663a28
export function pitch(q,x,X,z,Z,h,H,c=roofTile,mat=M.FRENCH_TILE){
 const m=(x+X)*.5
 for(let i of [x,X]){
  const y=u=>h+(H-h)*(u-i)/(m-i)
  facet(q,[i,z,i,Z,m,Z,m,z],y,c,mat,.117,white)
  q.box(i,h-.051,(z+Z)*.5,.113,.171,Math.abs(z-Z),dark,M.PLANK)
  for(let v of [z,Z])q.beam([i,h-.062,v],[m,H-.062,v],.162,.117,dark,M.PLANK)
 }
 q.box(m,H+.027,(z+Z)*.5,.249,.117,Math.abs(z-Z)+.109,c,M.TILE,31)
}
function naveWindow(q,l,x){
 const bottom=1.669,H=3.236
 q.arch(x,bottom,.034,1.155,H,dark,M.STUCCO,l?14:8)
 q.arch(x,bottom+.065,.051,.934,H-.218,white,M.STUCCO,l?14:8)
 q.arch(x,bottom+.203,.065,.731,H-.515,0x445057,M.WINDOW,l?14:8)
 if(!l)return
 arch(q,x,4.187,.177,1.129,.634,.143,white,M.STUCCO,14,.121)
 q.box(x,1.641,.084,1.519,.107,.303,white,M.STUCCO)
 q.box(x,3.009,.094,.051,2.306,.06,dark,M.METAL,29)
 q.box(x,2.949,.094,.802,.053,.067,dark,M.METAL,29)
 for(let side of [-1,1])q.box(x+.624*side,2.916,.073,.103,2.549,.161,white,M.STUCCO,29)
}
// Close each gable to its actual rake, including the short return over
// the side door. A flat end wall would leave a slit below the eaves.
export function peak(q,x,X,h,H,c=limestone){
 q.b.tri(q.p(x,h,0),q.p(X,h,0),q.p((x+X)*.5,H,0),c,M.STUCCO)
}
function nave(q,l){
 const h=5.207,y=5.311
 q.box(-5.705,h/2,-13.44,14.176,h,26.636,limestone,M.STUCCO,14)
 q.box(.691,y/2,-.062,1.388,y,.124,limestone,M.STUCCO,5)
 q.front(-11.993,h/2,-.122,1.6,h,limestone,M.STUCCO)
 q.b.tri(q.p(-12.793,h,-.122),q.p(-11.194,h,-.122),q.p(-11.194,6.225,-.122),limestone,M.STUCCO)
 q.b.tri(q.p(-.002,y,0),q.p(1.385,y,0),q.p(-.002,6.286,0),limestone,M.STUCCO)
 q.sub(-11.194,0,pi/2).front(.151,3.134,0,.546,6.268,limestone,M.STUCCO)
 q.sub(-.002,0,-pi/2).front(-.212,3.134,0,.424,6.268,limestone,M.STUCCO)
 q.sub(1.383,0,-pi/2).front(13.44,5.262,0,26.636,.11,limestone,M.STUCCO)
 peak(q.sub(-5.705,-26.758,pi),-7.088,7.088,h,9.346)
 pitch(q,-13.148,1.964,.507,-27.091,5.082,9.438)
 const side=q.sub(-12.791,0,pi/2)
 for(let x of [-4.782,-9.835,-14.886,-19.943,-24.55]){
  naveWindow(side,l,x)
  side.box(x+2.274,2.536,.127,.631,5.069,.312,limestone,M.STUCCO,29)
  side.box(x+2.273,4.804,.165,.724,.14,.394,white,M.STUCCO)
 }
 for(let x of [-1.711,-12.731,-25.069])downpipe(side,l,x,5.161,.176,0x633e32)
 const garden=q.sub(1.361,0,-pi/2)
 for(let x of [12.887,17.971])naveWindow(garden,l,x)
 service(garden,l,21.137,.177,bark)
}
function sanctuary(q,l){
 const pale=0xded5c3
 const end=q.sub(-5.382,-32.652,pi)
 q.box(-5.382,2.402,-29.331,12.16,4.804,6.642,limestone,M.STUCCO,14)
 peak(end,-6.08,6.08,4.804,8.495)
 pitch(q,-11.803,1.039,-26.529,-33.017,4.741,8.585)
 for(let x of [-3.289,0,3.289])pane(end,l,x,3.654,.037,1.335,1.697,bark,0x43545a,2,3)
 for(let [a,b,z,h]of [[-14.226,-11.416,-25.855,4.107],[.588,5.089,-21.584,3.999]]){
  const k=a<0?.032:-.157
  q.box((a+b)/2,h*.5,(z-32.651)/2,b-a,h,32.651+z,pale,M.STUCCO,15)
  const y=x=>h+.186+(x-b)*k
  facet(q,[a-.172,z+.161,b+.173,z+.161,b+.173,-32.94,a-.172,-32.94],y,roofTile,M.FRENCH_TILE,.143,white)
  for(let v of [z,-32.651]){
   const ring=[q.p(a,h,v),q.p(b,h,v),q.p(b,y(b)-.06,v),q.p(a,y(a)-.06,v)]
   if(v<z)ring.reverse()
   q.b.quad(...ring,pale,M.STUCCO)
  }
  for(let u of [a-.172,b+.173])q.box(u,y(u)-.037,(z-32.78)*.5,.089,.181,z+33.11,dark,M.PLANK)
  const r=q.sub(a<0?a:b,0,a<0?pi/2:-pi/2)
  r.front(a<0?(z-32.651)*.5:(32.651-z)*.5,h+.05,0,32.651+z,.1,pale,M.STUCCO)
  service(r,l,a<0?-27.139:24.338,.028,0x845444)
  for(let x of (a<0?[-29.438,-31.342]:[27.028,29.238,31.314]))pane(r,l,x,2.485,.051,1.027,1.132,bark,0x677673,1,2)
  downpipe(r,l,a<0?-32.339:21.985,4.063,.089,dark)
 }
 q.box(-.962,5.445,-27.245,.725,6.783,.942,pale,M.STUCCO,15)
 q.box(-.962,8.872,-27.245,.919,.166,1.133,white,M.STUCCO)
}

export const porchOpenings=[6.294,9.441,12.588,15.735,18.882]
function courtyard(q,l){
 const end=q.sub(22.392,0,-pi/2)
 const roof=q.sub(0,0,-pi/2)
 // Flat plastered underside within the arcade and deep window reveals
 // shaded by the projecting hall. Only the first arch is gated.
 q.box(12.368,1.519,-6.533,20.048,3.038,8.902,limestone,M.STUCCO,15)
 q.box(19.665,1.488,-1.041,5.454,2.976,2.082,limestone,M.STUCCO,4)
 q.box(12.313,2.939,-1.039,20.118,.102,2.178,cream,M.STUCCO,32)
 q.box(11.191,3.016,-5.494,22.402,.117,10.97,limestone,M.STUCCO,12)
 peak(end,0,10.984,3.038,5.551)
 peak(roof.sub(5.501,1.347,pi),-5.491,5.491,3.039,5.551)
 pitch(roof,-.187,11.19,1.214,22.663,2.992,5.683)
 const cuts=porchOpenings.map(x=>[x,2.209,1.405,1.129])
 arcade(q,l,4.632,22.392,.015,3.017,.427,cuts)
 for(let i=0;i<porchOpenings.length;i++){
  const x=porchOpenings[i]
  if(i===0)service(q,l,x,-2.064,0x914434,1.394,2.38)
  else{
   pane(q,l,x-.077,1.621,-2.057,1.358,1.572,bark,0x433e34,1,2)
   q.box(x-.077,1.628,-1.966,1.212,1.43,.037,0x786b52,M.BLINDS,1)
   if(l){
    for(let k of [-1,0,1])q.box(x+k*.584-.076,1.628,-1.942,.05,1.451,.046,shadow,M.PLANK,13)
    q.box(x-.076,.797,-1.976,1.604,.083,.248,bark,M.PLANK)
   }
  }
  if(!l)continue
  for(let u of [x+1.5735]){
   q.box(u,1.416,-.213,.955,.072,.514,white,M.STUCCO)
   q.box(u,1.328,-.213,.947,.068,.48,limestone,M.STUCCO)
  }
  for(let v of [-1.74,-.598])q.box(x,2.814,v,.133,.165,1.136,bark,M.PLANK,15)
 }
 const gate=q.sub(6.294,-.248)
 for(let h of [.197,1.39,1.914])gate.box(0,h,0,2.224,.049,.061,dark,M.METAL)
 for(let i=-9;i<=9;i++)gate.box(i*.113,1.023,.035,.031,1.863,.032,dark,M.METAL)
 downpipe(q,l,22.079,2.941,.068,dark)
 for(let x of [2.063,4.292,6.557,8.938])pane(end,l,x,1.833,.021,1.502,1.341,cream,0x65675c,2,2)
 q.box(18.951,1.582,-11.854,6.063,3.164,2.768,limestone,M.STUCCO,14)
 q.box(18.941,3.177,-11.835,6.274,.166,2.963,cream,M.STUCCO,31)
 service(q.sub(19.131,-13.238,pi),l,0,.032,bark)
 const back=q.sub(0,-10.985,pi)
 for(let x of [-6.594,-9.376,-12.393,-14.415])pane(back,l,x,1.709,.041,1.576,1.433,bark,0x495954,2,2)
}
export function church(q,l){
 nave(q,l)
 sanctuary(q,l)
 courtyard(q,l)
 tower(q,l)
 entrance(q,l)
}
