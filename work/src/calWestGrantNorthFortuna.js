// 430 Sherman Avenue. Four recessed shafts separate the broad, pale
// panels of the Fortuna Building. The central shaft opens to the lobby.
import {M,pi,tint} from './palette.js'
import {Frame} from './mesh.js'
import {cal} from './calBirchPlan.js'
import {sash,site,guard,blade} from './calBirchJoinery.js'
import {span,ring,facet} from './willowApproachCraft.js'
import {glass} from './display.js'
import {lotEight,lot} from './calWestGrantNorthLot.js'
import {parked} from './calWestGrantNorthStalls.js'
import {yard} from './calGrantSouthPaving.js'

const base=.147,first=.276,finish=.405
const ivory=0xe7ded0,gold=0xd9ba83,sand=0xd5c4a7,dark=0x513f33
const stone=0xc3b59f,bronze=0x937350,metal=0xbfb39e
const start=5.102,end=8.851,mid=(start+end)*.5
const address=f=>f.sub(-59.911,96.888,.007362)
const q0=address(new Frame(null))
const steps=[
 [start,-.821,end,.595,finish],[start,.595,end,.941,first]
]
const entrySteps=steps.map(([x,z,X,Z,y])=>[ring(q0,[x,z,X,z,X,Z,x,Z]),y,stone,M.STONE])
const paving=[
 [[-60.971,70.591,-59.133,70.441,-59.075,93.106,-46.15,93.127,-46.111,99.362,-60.955,99.313],base,0xbaab93,M.CONCRETE],
 ...entrySteps
]
function door(q,l,g){
 const at=mid
 if(g){
  g.poly(ring(q,[.152,.614,.155,-26.444,13.737,-26.799,13.73,.657,end,.774,end,-.639,start,-.639,start,.774]))
  for(let x of [start+.049,end-.049])guard(g,q,x,-.506,x,.67,.039)
  return
 }
 const p=q.sub(at,-.658),s=1.88
 p.flat(0,finish-.024,-2.044,3.799,3.968,0x796a57,M.STONE)
 p.box(0,3.276,-2.011,3.793,.131,4.023,0xe1d5b3,M.STUCCO,32)
 p.front(0,1.786,-4.002,3.861,2.879,0x9f8868,M.STUCCO)
 for(let side of [-1,1]){
  const wall=p.sub(side*1.897,-2.034,side*pi/2)
  wall.front(0,1.786,0,4.062,2.879,0xbba084,M.STUCCO)
  wall.front(0,.469,.007,4.058,.154,0x71583f,M.PLANK)
 }
 p.front(.392,1.594,-3.924,1.195,2.384,0x463629,M.PLANK)
 p.front(.405,1.619,-3.906,1.056,2.213,0x836247,M.PLANK)
 // The stair flight is visible beyond the left-hand lobby window.
 for(let i=0;i<14;i++){
  const x=-1.019,y=.578+i*.174,z=-.928-i*.209
  p.box(x,y-.059,z,1.287,.121,.217,0x544435,M.PLANK,31)
  if(l)p.front(x,y-.018,z+.111,1.31,.021,0xb9a586,M.METAL)
 }
 for(let s of [-1,1]){
  const x=-1.015+s*.584
  p.beam([x,.477,-.941],[x,2.716,-3.651],.086,.147,0x695039,M.PLANK)
  p.pipe([x,1.371,-.913],[x,3.185,-3.095],.021,bronze,M.METAL,.021,6)
  if(l)for(let i=0;i<=10;i+=2)p.pole(x,-.932-i*.209,.574+i*.174,.81,.016,bronze,M.METAL,.016,6)
 }
 p.front(.057,2.891,.011,.871,.322,0xd7caae,M.MATTE)
 blade(p,l,.057,2.883,.049,.573,.216,'430',0x48382a,'Sans',false,623)
 if(l){
  p.disk(.837,1.376,-3.887,.044,.044,bronze,M.METAL,9)
  for(let z of [-.755,-1.912,-3.056]){
   p.box(0,3.172,z,1.217,.092,.392,metal,M.METAL)
   p.box(0,3.122,z,1.163,.023,.336,0xffe8b2,M.GLOW)
  }
  const list=p.sub(1.839,-2.204,pi/2)
  list.box(0,1.746,0,1.207,1.006,.073,bronze,M.METAL)
  list.front(0,1.746,.041,1.158,.974,0x3c362e,M.METAL)
  for(let i=0;i<6;i++)list.front(0,2.084-.141*i,.049,1.068,.036,0xd2c7af,M.MATTE)
 }
 sash(p,l,[-s,-.957,0,.957,s],{base:finish,sill:finish,head:3.164,transom:2.612,doors:[1,2],coating:.423,width:.048,frame:metal,kick:.079,clear:true})
 for(let side of [-1,1]){
  const r=p.sub(side*(s-.016),.807,side*pi/2)
  r.front(0,1.748,.006,1.611,2.981,ivory,M.STUCCO)
  const h=side<0?1.387:1.391
  r.pipe([-.508,h,.136],[.674,h,.136],.023,bronze,M.METAL,.022,8)
  for(let i of [-.393,.564])r.pipe([i,h,0],[i,h,.133],.017,bronze,M.METAL,.018,6)
  p.box(.464*side,1.421,.027,.841,.039,.066,metal,M.METAL)
 }
 q.box(at,3.223,.108,end-start,.086,1.677,0xd2b079,M.STUCCO,32)
 q.pole(at,.135,3.162,.021,.107,metal,M.METAL,.113,9)
 q.pole(at,.135,3.148,.016,.078,0xffdf9d,M.GLOW,.084,9)
 p.front(.584,2.107,.026,.245,.322,0xebe4cb,M.MATTE)
 if(l)for(let j=0;j<5;j++)p.front(.584,2.211-.036*j,.029,j?.158:.173,j?.007:.011,0x979080,M.MATTE)
 for(let [z,y]of [[.941,first],[.595,finish]]){
  q.front(at,y-.073,z,end-start,.151,0x958973,M.STONE)
  q.flat(at,y+.003,z-.034,end-start-.012,.047,0x837461,M.STONE)
  if(l)for(let x of [-.957,0,.957])q.flat(at+x,y+.004,z-.193,.011,.294,0xb1a089,M.STONE)
 }
 q.flat(at,finish+.004,-.336,2.694,.483,0x574938,M.MATTE)
 if(l===2)for(let j=0;j<12;j++)q.flat(at,finish+.006,-.524+j*.034,2.629,.009,0x6d5b4f,M.MATTE)
}

function window(q,l,x,X,z,y,Y,n,seed){
 const w=X-x,a=w/n,h=Y-y
 const p=q.sub((x+X)/2,z),k=(y+Y)/2
 p.front(0,k,-.077,w,h,0x494137,M.BLINDS)
 for(let j=0;j<n;j++){
  const t=(j+.5)*a-w/2
  if(l){
   const shade=h*(.358+((j*3+seed)%7)*.096)
   p.front(t,Y-.5*shade,-.045,a-.015,shade,0x89877b,M.BLINDS)
   if(l===2)p.front(t,Y-shade,-.042,a-.013,.021,0xa39b87,M.METAL)
  }
  glass(p,t,a,y,Y,0,.624)
 }
 for(let j=0;j<=n;j++)p.box(j*a-w/2,k,.024,.038,h+.012,.084,dark,M.METAL,15)
 for(let u of [y,Y])p.box(0,u,.028,w,.049,.099,dark,M.METAL,51)
}
function street(q,l){
 const top=11.942
 for(let [a,b]of [[.089,start],[end,13.636]])q.front((a+b)/2,5.804,-.288,b-a,11.533,sand,M.STUCCO)
 for(let [j,[a,b]] of [[.421,1.213],[4.402,5.103],[8.856,9.557],[12.721,13.412]].entries()){
  for(let i=0;i<3;i++){
   const y=.914+3.36*i,h=3.252+3.36*i
   window(q,l,a,b,.017,y,h,1,j)
   q.box((a+b)/2,y-.422,.043,b-a,.807,.434,0xac8966,M.STUCCO,51)
  }
  q.box((a+b)/2,10.918,.031,b-a,1.902,.461,0xc9aa79,M.STUCCO,51)
  for(let [s,x]of [[-1,a],[1,b]]){
   const inset=x+s*.071,t=top-j*.003+s*.004
   q.box(inset,(t+.045)/2,.273,.153,t-.045,1.206,ivory,M.STUCCO,31)
   q.front(inset,(t+.15)/2,.881,.083,t-.15,0xf3ebe0,M.STUCCO)
   if(l===2)for(let i=0;i<48;i++)q.front(inset,.347+i*.239,.883,.074,.006,0xc1af96,M.STONE)
  }
 }
 for(let [x,X]of [[1.351,4.268],[9.693,12.579]]){
  const w=X-x,c=(x+X)/2
  q.box(c,5.136,.113,w,10.162,.814,ivory,M.STUCCO,15)
  q.box(c,11.033,.237,w,1.648,1.071,gold,M.STUCCO,51)
  q.box(c,11.861,.237,w+.033,.061,1.136,sand,M.STONE,31)
  q.front(c,.242,.525,w,.194,0xcebaa4,M.STUCCO)
 }
 for(let i=0;i<3;i++){
  const low=3.177+i*3.34,high=i===2?11.887:4.724+i*3.34
  if(i)window(q,l,start,end,.121,low-1.851,low+.03,5,i+1)
  const z=i===0?.918:.836
  q.box(mid,(low+high)/2,(z-.295)/2,end-start+.076,high-low,z+.295,gold,M.STUCCO,51)
  q.box(mid,high+.013,(z-.282)/2,end-start+.112,.066,z+.319,sand,M.STONE,31)
  if(l)q.front(mid,low+.037,z+.003,end-start,.062,0xc3a36e,M.STUCCO)
 }
 blade(q,l,mid,4.256,.937,.874,.344,'430',0x8a6741,'Serif',false,633,3)
 blade(q,l,mid,3.756,.939,2.038,.147,'FORTUNA BUILDING',0x856640,'Serif',false,638,4)
}

function returns(q,l){
 const west=q.sub(0,0,pi/2)
 west.front(-13.096,5.761,-.949,26.636,11.431,0xc6ae8e,M.STUCCO)
 // Long pilasters between the seven projecting cornices on Peral's side.
 for(let i=0;i<=7;i++){
  const x=-26.167+3.718*i
  if(i<7){
   const u=x+1.86,w=2.881
   west.box(u,5.136,-.819,w,10.194,.512,ivory,M.STUCCO,15)
   west.box(u,11.068,-.461,w+.009,1.719,1.304,tint(gold,.971+i*.007),M.STUCCO,51)
   west.box(u,11.938,-.461,w+.064,.07,1.353,0xe1ccaa,M.STONE,31)
   if(l)west.front(u,.245,-.559,w-.02,.204,0xcbb89d,M.STUCCO)
  }
  const h=11.956+i*.002
  for(let s of [-1,1]){
   west.box(x+s*.366,h/2,-.398,.157,h,.864,0xe1d4be,M.STUCCO,31)
   if(l)west.front(x+s*.366,(h+.23)/2,.037,.123,h-.23,0xf4ebdb,M.STUCCO)
  }
  // Return the glass well inside the vertical strips in the stucco.
  west.front(x,5.793,-.757,.628,11.523,0xbf9e79,M.STUCCO)
  for(let j=0;j<3;j++){
   const y=.938+3.355*j
   window(west,l,x-.307,x+.307,-.614,y,y+2.239,1,j+i)
   west.box(x,y-.412,-.561,.598,.821,.302,0xb1926d,M.STUCCO,51)
  }
 }
 west.front(.369,5.82,-.232,.566,11.626,ivory,M.STUCCO)
 const east=q.sub(13.733,0,-pi/2)
 east.front(13.286,5.798,0,27.042,11.562,0xcfb995,M.STUCCO)
 for(let i=0;i<5;i++){
  const x=.21+i*2.733
  east.box(x,5.78,.038,.161,11.529,.175,0xdacbb1,M.STUCCO,15)
 }
 const rear=span(q,13.735,-26.791,.04,-26.403)
 rear.front(0,7.851,0,rear.len,7.49,0xd7c1a8,M.STUCCO)
 rear.front(0,2.104,.003,rear.len,4.09,0xc8ad89,M.STUCCO)
 for(let x of [-6.398,-2.881,3.193,6.272]){
  rear.box(x,7.826,.088,.242,7.521,.191,ivory,M.STUCCO,31)
 }
 if(l){
  for(let y of [5.283,8.663])for(let x of [-4.61,4.791]){
   window(rear,l,x-.634,x+.634,.113,y,y+1.384,2,1)
   rear.box(x,y-.069,.099,1.419,.141,.284,0xcdbba3,M.STONE,31)
  }
  rear.pole(2.867,.117,4.089,7.334,.052,0x807867,M.METAL,.053,7)
 }
}

function roof(q,l){
 // These beams turn along the parapet. The lower roof membrane slopes
 // toward the ends. Leave the air screens open around the pipework.
 const section=(lo,hi)=>[.443,lo,13.755,lo,13.755,hi,.443,hi]
 facet(q,section(-26.691,-12.883),(x,z)=>10.988+.0091*(z+12.883),0xc4bfb0,M.ROOF)
 facet(q,section(-12.883,.19),(x,z)=>10.988-.0089*(z+12.883),0xc4bfb0,M.ROOF)
 q.box(6.995,11.274,.183,13.448,.686,.38,ivory,M.STUCCO,31)
 q.box(13.583,11.235,-13.309,.312,.728,26.892,0xd2c9b3,M.STUCCO,31)
 q.box(.653,11.382,-13.171,.487,1.026,26.137,0xcab99f,M.STUCCO,31)
 const rear=span(q,13.73,-26.733,.116,-26.355)
 rear.box(0,11.261,0,rear.len,.753,.196,0xd9cbb3,M.STUCCO,31)
 rear.box(0,11.631,0,rear.len+.039,.044,.238,0xe1d6bd,M.METAL,31)
 for(let [x,z,w,d,h,c]of [[5.963,-20.634,3.812,2.841,.799,0xc3b9a6],[6.81,-6.723,1.663,3.22,.359,0xc9c4af],[7.417,-17.51,1.179,1.488,1.264,0xb0aa9f]]){
  q.box(x,10.894+h/2,z,w,h+.164,d,c,M.METAL,31)
  q.box(x,10.967+h,z,w+.087,.068,d+.074,0xd1cabe,M.METAL,31)
 }
 const intake=q.sub(8.554,-10.81)
 intake.box(0,11.713,0,1.823,1.769,4.317,metal,M.METAL,31)
 intake.box(0,12.61,0,1.889,.094,4.402,0x868174,M.METAL,31)
 for(let j=-1;j<=1;j++){
  const z=1.368*j
  intake.pole(0,z,12.645,.138,.573,0x89816b,M.METAL,.579,12)
  intake.pole(0,z,12.772,.022,.506,0x45433e,M.METAL,.51,13)
  if(l)for(let i=-3;i<=3;i++)intake.flat(i*.118,12.796,z,.027,.982-.041*i*i,metal,M.METAL)
  if(l)for(let i=0;i<9;i++)intake.sub(-.917,z,pi/2).front(0,11.133+i*.144,0,1.195,.061,0x635f57,M.METAL)
 }
 const ducts=[[9.948,-15.673,1.253,5.294],[12.224,-15.694,1.384,5.322],[11.053,-17.774,1.104,1.066],
  [11.042,-13.521,1.086,1.047],[10.986,-14.591,1.052,.861]]
 for(let [j,[x,z,w,d]]of ducts.entries()){
  const y=11.765+j*.0036
  q.box(x,y,z,w,1.142,d,tint(0xb09075,1.064-j*.028),M.TIN,31)
  for(let a of [-1,1])q.box(x,11.034,z+a*d*.271,.576,.392,.168,0x797264,M.METAL,15)
  if(l){
   for(let i=0;i<Math.ceil(d/1.28);i++)q.flat(x,y+.596,z-d/2+.03+i*1.253,w-.017,.075,0xc4b39c,M.METAL)
   q.flat(x-w/2+.082,y+.601,z,.082,d-.021,0xd5c4b1,M.METAL)
  }
 }
}

function features(f,l,g){
 const q=address(f)
 door(q,l,g)
 if(g)return
 street(q,l)
 returns(q,l)
 roof(q,l)
 for(let j=0;j<=9;j++){
  f.flat(-60.476,.151,72.18+j*2.637,.947,.019,0x8e806c,M.MATTE)
 }
 for(let x of [-59.753,-58.673,-57.034,-55.632,-50.194,-48.783,-47.367]){
  q.flat(59.91+x,.15,1.706,.013,1.46,0x978778,M.MATTE)
 }
}

const grounds=yard(paving,features),parking=yard(lotEight,lot)
const extent=grounds.extent.map((a,i)=>(i<2?Math.min:Math.max)(a,parking.extent[i]))
const grade=(x,z)=>grounds.grade(x,z)??parking.grade(x,z)
const drawLot=(b,r,l)=>parking.draw(cal(b),l)
const center=cal(null).sub(-104.71,74.459)
export const fortuna=site(67556,(b,r,l)=>grounds.draw(cal(b),l),(g,f)=>{
 grounds.block(g,f)
 parking.block(g,f)
},grade,extent)
fortuna.extra=(w,insert)=>{
 parked.park(w)
 insert?.(center.x,center.z,drawLot,null,53.4)
}
