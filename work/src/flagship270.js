// The two projecting frames at University and the passage to Centennial.
import {well270} from './flagshipWell.js'
import {Frame} from './mesh.js'
import {pi,ceil,M} from './palette.js'
import {sign} from './atlas.js'
import {glazing,glass,entry} from './display.js'
import {pane} from './millwork.js'
import {showroom270} from './showroom270.js'
import {opticsLogo} from './opticStudio.js'
import {glasses,return270} from './flagshipPlan.js'
const steel=0x93999c,chrome=0xa4a29f,iron=0x403f41,ink=0x252428,pearl=0xfff6e2
const putty=0xada79d,sand=0xb3ab9d,dark=0x82786a
const {y}=glasses
export function lenses(b,r,l){
 showroom270(b,l)
 address(b,l)
 lane(b,l)
 passage(b,l)
 const p=new Frame(b,135.655,26.49,0,y)
 p.box(0,9.247,0,14.821,.147,30.035,0x797b7a,M.GRAVEL)
 p.box(.409,9.993,.188,12.434,1.438,25.814,0x8a8178,M.METAL)
 p.box(.411,10.741,.192,12.634,.113,26.041,steel,M.GRAVEL)
}

// Two different curtain walls. A shallow cap with clips sits over each
// horizontal rail. Coated spandrel glass conceals the floor slab.
function curtain(p,w,n,l,side=false){
 const b=side?4.483:4.538,t=9.201,step=w/n
 for(let j=0;j<n;j++){
  const q=p.sub((j+.5-n/2)*step,0)
  pane(q,0,step-.028,b,t,1,steel,23,l,-.095,0,.042,j%2===1?0xa7b4c5:0xa6b4c4)
  q.front(0,b+.382,-.033,step-.047,.745,side?0x738183:0x7e8591,M.GLASS)
  for(let h of [b+.758,6.422,7.735,t-.12]){
   q.box(0,h,.014,step,.081,.167,steel,M.METAL)
   if(l)q.box(0,h+.037,.099,step-.039,.011,.019,chrome,M.METAL)
  }
 }
 for(let j=0;j<=n;j++){
  const u=(j-n/2)*step
  p.box(u,(t+b)*.5,.059,.091,t-b,.239,steel,M.METAL)
  if(l){
   p.box(u,(t+b)*.5,.179,.053,t-b,.02,chrome,M.METAL)
   if(l===2)for(let h of [b+.762,6.421,7.736,t-.113])
    p.box(u,h,.194,.067,.166,.015,steel,M.METAL)
  }
 }
 p.box(0,t,.021,w+.084,.146,.351,steel,M.METAL)
}
function balusters(p,w,z,y,l,n){
 for(let i=0;i<=n;i++)p.box(w*(i/n-.5),y+.578,z,.047,1.161,.087,iron,M.METAL)
 const h=l?7:3
 for(let i=0;i<=h;i++)
  p.box(0,y+.099+i*1.014/h,z+.031,w+.041,.024,.043,ink,M.METAL)
}
function officeDoor(b,l){
 // 270 and the independent upstairs access. The landing doubles back
 // around a masonry spine immediately inside the narrow lobby.
 const p=new Frame(b,140.985,11.47,pi,y)
 const wall=0x5d5b5c
 for(let s of [-1,1]){
  const q=p.sub(s*1.478,0),w=s<0?1.215:1.339
  q.box(0,4.453,-.63,w,9.214,1.187,wall,M.METAL)
  q.box(0,.305,-.519,w+.011,.831,1.072,iron,M.STONE)
  for(let k=1;l&&k<7;k++)q.box(0,.731+1.216*k,-.033,w+.008,.016,.028,ink,M.METAL)
 }
 p.box(0,6.66,-1.356,1.916,4.866,.214,wall,M.CONCRETE)
 p.box(0,4.436,-.672,1.782,.327,1.351,iron,M.METAL)
 p.box(0,9.097,-1.207,4.163,.195,2.509,iron,M.METAL)
 curtain(p.sub(-.032,-.106),1.618,1,l)
 p.flat(-.049,.002,-4.207,1.773,8.241,0xb3a59a,M.STONE)
 // Open out the ground floor below the transom. The stained
 // stair wall is visible from outside the full-height fixed pane.
 p.box(-.029,4.175,-4.169,3.938,.197,6.571,dark,M.STONE)
 p.box(.845,1.996,-4.177,.114,4.146,6.437,sand,M.EGGSHELL)
 p.box(-2.002,2.008,-4.073,.106,4.057,6.478,sand,M.EGGSHELL)
 entry(p,-.033,-1.053,1.705,4.211,iron,l,'',false,2.395,.014)
 if(l){
  p.box(-1.467,1.347,-.002,.833,.913,.081,0xddd6c6,M.STONE)
  for(let j=0;j<2;j++)for(let i=0;i<2;i++)
   sign(p,-1.648+i*.359,1.526-j*.354,.047,.336,.341,['2','7','0','U'][j*2+i],0x565458,'Sans',689)
  p.box(0,3.022,-.78,1.739,.118,1.416,iron,M.METAL)
  p.box(0,2.959,-.687,.927,.015,.237,pearl,M.GLOW)
 }
 if(!l)return
 const step=3.667/14
 for(let k=0;k<14;k++){
  const d=2.437+(k+.5)*step
  p.box(-1.359,.076+.154*k,-d,1.238,.151,step+.003,0x716960,M.TERRAZZO)
  p.box(-1.359,.132+.154*k,-d+.123,1.235,.031,.021,steel,M.METAL)
  if(!(k%3))p.pole(-.739,-d,.13+k*.154,1,.019,iron,M.METAL)
 }
 p.pipe([-.738,1.13,-2.428],[-.738,3.286,-6.095],.029,chrome,M.METAL)
 p.box(-.354,2.104,-6.94,3.078,.133,1.743,putty,M.TERRAZZO)
 p.box(0,2.328,-8.094,3.997,4.736,.147,putty,M.EGGSHELL)
}
function address(b,l){
 const q=new Frame(b,135.231,11.47,pi,y)
 curtain(q,7.169,4,l)
 q.box(0,4.201,.037,7.269,.716,.693,steel,M.METAL)
 q.box(0,3.845,.061,7.263,.032,.643,0x696464,M.METAL)
 const uv=opticsLogo()
 if(l)for(let j=0;j<4;j++)sign(q,0,4.223,.387+j*.017,4.622,.668,uv,0x444243)
 sign(q,0,4.226,.461,4.622,.668,uv,0xf9fcff,'Sans',500,0,true)
 if(l)for(let j=-5;j<=5;j++){
  q.pole(.635*j,.18,3.817,.019,.058,ink,M.METAL,.056,10)
  q.pole(.635*j,.18,3.813,.009,.047,pearl,M.GLOW,.048,10)
 }
 // Dark horizontal sunshade on the turn toward the covered passage.
 const p=q.sub(5.311,-.095)
 p.box(0,4.206,-1.774,3.446,.234,3.932,iron,M.METAL)
 p.box(0,6.935,-1.958,3.442,4.961,.432,putty,M.STUCCO)
 pane(p,0,2.738,4.421,8.877,2,iron,23,l,-1.672,6.443,.071)
 for(let j=0;j<10;j++)p.box(0,4.394+.143*j,.186,3.449,.052,.114,ink,M.METAL)
 for(let u of [-1.692,-.558,.576,1.688])
  p.box(u,4.973,.177,.056,1.511,.071,ink,M.METAL)
 if(l){
  for(let s of [-1,1]){
   p.pole(s*.513,-.638,3.584,.536,.009,ink,M.METAL)
   p.box(s*1.701,4.168,-1.76,.103,.223,3.906,iron,M.METAL)
  }
  p.box(0,3.574,-.639,1.424,.336,.077,ink,M.METAL)
  sign(p,0,3.574,-.595,1.207,.223,uv,pearl)
 }
 officeDoor(b,l)
}

function concrete(q,w,h,l,c=putty){
 q.box(0,h*.5,-.1,w,h,.204,c,M.CONCRETE)
 if(l===2){
  // Formwork marks and the plugs where through ties held the faces.
  const n=ceil(w/1.32)
  for(let j=1;j<n;j++)q.box((j/n-.5)*w,h/2,.003,.008,h,.008,dark,M.MATTE)
  for(let j=0;j<n;j++)for(let x of [-.314,.314])for(let y=.562;y<h-.128;y+=1.122)
   q.disk(((j+.5+x)/n-.5)*w,y,.008,.014,.014,0x69635c,M.CONCRETE,7)
 }
}
function rearDoor(q,l,double){
 const n=double?2:1,w=1.036*n
 q.box(0,1.78,-.068,w+.103,3.702,.183,iron,M.METAL)
 q.box(0,1.286,.041,w,2.572,.014,0x8f9595,M.METAL)
 if(n===2)q.box(0,1.288,.06,.014,2.566,.027,0x4f5354,M.METAL)
 if(!l)return
 for(let j=0;j<n;j++){
  const p=q.sub(n===2?j?.095:-.095:-.42,.067)
  p.box(0,1.049,0,.086,.246,.026,steel,M.METAL)
  p.pipe([0,.875,.054],[0,1.263,.054],.018,chrome,M.CHROME)
  for(let h of [.892,1.245])p.box(0,h,.025,.028,.038,.061,chrome,M.CHROME)
  q.box((j+.5-n/2)*1.036,.162,.059,.992,.244,.017,steel,M.METAL)
 }
 for(let j=0;j<15;j++)q.box(0,2.697+.053*j,.044,w-.044,.029,.078,0x555758,M.METAL)
}
function lane(b,l){
 // The glazing at the back is divided into two deep openings by a
 // wide concrete pier. A separate egress recess is adjacent to 278.
 const p=new Frame(b,135.655,41.51,0,y)
 for(let [a,c] of [[128.24,131.787],[134.047,135.446],[137.729,139.745],[141.861,143.07]]){
  const q=p.sub((a+c)/2-135.655,0)
  concrete(q,c-a,4.555,l,a===128.24?0x958e81:putty)
  q.box(0,.309,.018,c-a,.686,.041,0x665e54,M.STONE)
 }
 for(let x of [132.917,136.587]){
  const q=p.sub(x-135.655,0)
  glazing(q,0,2.269,.13,3.921,1,chrome,l,-.159,3.058,.071,.459)
  q.box(0,.012,-.123,2.312,.194,.253,steel,M.STONE)
  q.box(0,4.172,-.126,2.324,.563,.252,dark,M.CONCRETE)
  // Recess the curtain inside the glazing. The fins reflect the opposite
  // patio, without reprinting the front-of-house merchandise on the alley.
  q.box(0,1.934,-.731,2.438,3.956,.106,0x405151,M.MATTE)
  q.box(0,3.716,-.313,2.313,.381,.428,0x595450,M.METAL)
  q.box(0,.159,-.316,2.312,.161,.461,0x9e9b96,M.STONE)
  if(!l)continue
  for(let k=-9;k<=9;k++){
   const v=q.sub(.121*k,-.417,-.491)
   v.box(0,1.944,0,.127,3.302,.009,0x9dafaf,M.FABRIC)
   if(l===2)v.box(-.058,1.944,.007,.007,3.298,.006,0xaec0bb,M.FABRIC)
  }
  for(let u of [-1.134,1.134])q.box(u,1.937,-.337,.066,3.917,.728,steel,M.METAL)
 }
 const r=p.sub(5.146,0)
 rearDoor(r.sub(0,-.733),l,true)
 r.flat(0,.006,-.376,2.193,.773,0xaca18e,M.CONCRETE)
 for(let s of [-1,1])r.box(s*1.081,1.977,-.467,.083,4.192,.902,sand,M.CONCRETE)
 r.box(0,3.937,-.452,2.178,.861,.894,putty,M.CONCRETE)
 r.pole(0,-.322,3.478,.034,.081,pearl,M.GLOW)
 sign(r,0,3.945,.003,.581,.221,'270',ink,'Sans',500,7)
 // Upper office floor and shade that project over the cross-passage.
 p.box(0,4.332,-.33,14.813,.426,1.302,0x727374,M.METAL)
 curtain(p,14.711,7,l,true)
 p.box(0,9.259,.417,14.871,.216,1.499,steel,M.METAL)
 if(l)for(let i=0;i<10;i++){
  const x=(i-4.5)*1.49
  p.box(x,9.136,.48,.079,.152,1.327,steel,M.METAL)
  p.pole(x,.137,4.106,.021,.061,pearl,M.GLOW)
 }
}
function passage(b,l){
 const z=11.47
 const wall=(x,a,c)=>new Frame(b,x,z+(a+c)/2,pi/2,y)
 // The front wing reaches the sidewalk, the rear is open to the stair.
 const q=wall(128.24,0,return270)
 concrete(q,return270,4.356,l,0xa19b8d)
 q.box(0,.272,.03,return270,.784,.065,0x918578,M.STONE)
 if(l)sign(q,return270/2-1.503,2.688,.054,1.991,.382,opticsLogo(),ink)
 const g=wall(131.649,return270,18.337),D=18.337-return270
 const split=glasses.depth-return270
 g.box(0,.047,0,D,.211,.189,steel,M.METAL)
 g.box(0,3.965,0,D,.505,.232,iron,M.METAL)
 g.box(split*.5,1.977,-.588,D-split,3.914,.169,dark,M.EGGSHELL)
 glazing(g,split*.5,D-split,.154,3.837,3,steel,l,0,2.99,.053)
 for(let i=0;i<5;i++)g.pole((i/4-.5)*D,.061,0,4.197,.081,chrome,M.METAL,.081,11)
 const a=18.337,c=26.821,x=131.649,X=129.474
 const ang=Math.atan2(c-a,X-x)
 const v=new Frame(b,(x+X)/2,z+(a+c)/2,ang,y)
 const extent=Math.hypot(c-a,X-x)
 concrete(v,extent,4.389,l,0x9c9b95)
 rearDoor(v.sub(extent/2-.753,.028),l,false)
 const exit=wall(129.471,c,30.027)
 concrete(exit,30.027-c,4.369,l)
 const end=wall(128.24,28.893,30.04)
 concrete(end,1.147,4.316,l)
 rearDoor(end.sub(0,.023),l,false)
 // Public guard at the actual break in the paving.
 well270(b,l)
 const side=wall(128.263,return270,28.905)
 side.box(0,.109,-.042,17.549,.211,.195,dark,M.CONCRETE)
 balusters(side,17.541,.015,.167,l,14)
 for(let s of [-1,1])side.box(s*8.735,.642,.007,.171,1.285,.197,iron,M.METAL)
 const floor=new Frame(b,129.916,22.833,0,y)
 concrete(floor,3.414,4.309,l,sand)
 if(l)for(let i=0;i<13;i++)
  side.pole(-7.973+i*1.249,.054,1.196,.075,.037,steel,M.METAL,.037,8)
 const upper=wall(128.24,2.102,30.04)
 curtain(upper,27.927,13,l,true)
 upper.box(0,4.419,-1.658,27.921,.458,3.817,0x878581,M.METAL)
 const balcony=wall(128.234,10.783,29.954)
 balcony.box(0,4.559,.681,19.211,.173,1.616,iron,M.METAL)
 balusters(balcony,19.164,1.421,4.608,l,14)
 for(let s of [-1,1])balusters(balcony.sub(9.577*s,.821,pi/2),1.271,0,4.616,l,1)
 if(l)for(let i=0;i<15;i++){
  const p=balcony.sub((i-7)*1.367,0)
  p.box(0,4.352,.693,.071,.309,1.594,ink,M.METAL)
  p.box(0,4.208,.683,.15,.031,1.604,iron,M.METAL)
  p.box(0,9.064,.46,.081,.133,.914,iron,M.METAL)
 }
 const s=wall(128.24,0,2.12)
 for(let i=0;i<9;i++)s.box(0,4.409+.144*i,.093,2.15,.049,.087,ink,M.METAL)
 s.box(.25,6.765,-.164,1.686,4.927,.318,0xa69c8a,M.CONCRETE)
 s.box(0,4.37,1.584,.142,.218,3.273,iron,M.METAL)
 const deck=wall(128.241,0,3.128)
 for(let j=0;j<10;j++)deck.box(0,4.423+.144*j,3.117,3.143,.05,.082,ink,M.METAL)
 for(let i of [-1.563,0,1.561]){
  deck.box(i,5.048,3.116,.062,1.351,.089,ink,M.METAL)
  deck.box(i,4.317,1.587,.111,.149,3.209,ink,M.METAL)
 }
 deck.box(0,4.382,1.642,3.217,.089,3.214,iron,M.METAL)
}
