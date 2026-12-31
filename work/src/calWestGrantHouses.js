// The paired storm doors of 444 Grant and its deeply shaded garden.
import {M,pi,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {cal} from './calBirchPlan.js'
import {site,guard} from './calBirchJoinery.js'
import {facet,skirt,square} from './willowApproachCraft.js'
import {flax} from './calBirchGardens.js'
import {yard} from './calGrantSouthPaving.js'

const pale=0xddd4c5,screen=0x484740,trim=0xe8e1d4,frame=0x9b8e7a,stone=0xaaa18c,shingle=0x4e4b46
const center=-84.037,z0=176.08,a=.00582
const base=.157,step=.232
export function hips(q,l,w,d,eave,peak,c,fascia,ridge=d-w,depth=.115){
 const dz=d-ridge
 const h=(x,z)=>peak-(peak-eave)*Math.max(Math.abs(x)/w,(Math.abs(z)-ridge)/dz)
 for(let s of [-1,1]){
  const side=[0,-ridge,0,ridge,w*s,d,w*s,-d],end=[0,ridge*s,-w,d*s,w,d*s]
  facet(q,side,(x,z)=>peak-(peak-eave)*s*x/w,c,M.SHAKE,depth,0xbab39f)
  facet(q,end,(x,z)=>peak-(peak-eave)*(s*z-ridge)/dz,c,M.SHAKE,depth,0xc7bbad)
  if(l){
   const seam=tint(c,1.135)
   for(let t of [-1,1])q.beam([0,peak+.017,ridge*s],[w*t,eave+.017,d*s],.087,.056,seam,M.SHAKE)
  }
 }
 skirt(q,square(0,0,2*w,2*d),()=>eave,depth+.065,fascia,M.PLANK)
 q.beam([0,peak+.021,-ridge],[0,peak+.021,ridge],.153,.073,tint(c,1.228),M.SHAKE)
 return h
}
export function slider(q,l,x,y,w,h,j,outer=trim){
 const bars=j%5===2?1:2,du=w/bars,Y=y+h
 q.front(x,y+h/2,.022,w+.139,h+.137,outer,M.PLANK)
 for(let i=0;i<bars;i++){
  const u=x+(i-(bars-1)/2)*du
  q.front(u,y+h/2,.037,du-.049,h,0x526264,M.WINDOW)
  if((j*3+i)%6){
   const drop=h*[.594,.824,.977,.391,.68][(j+i)%5]
   q.front(u,Y-drop/2,.043,du-.075,drop,0xb5a692,M.BLINDS)
  }
  if(l){
   q.box(u,y+h*.481,.078,du-.047,.041,.064,outer,M.METAL,61)
   q.box(u-du*.5,y+h*.5,.068,.044,h+.018,.067,outer,M.METAL,13)
  }
 }
 if(l){
  q.box(x+w/2,y+h*.5,.066,.048,h+.018,.074,outer,M.METAL,13)
  q.box(x,y-.056,.053,w+.224,.083,.184,tint(outer,.854),M.METAL,61)
  q.box(x,Y+.049,.054,w+.172,.069,.126,outer,M.PLANK,61)
 }
}
function door(q,l,s){
 q.front(0,1.345,.024,1.054,2.279,trim,M.PLANK)
 q.front(0,1.34,.04,.915,2.163,frame,M.METAL)
 q.front(0,1.575,.052,.833,1.631,screen,M.WINDOW)
 q.front(0,.492,.051,.864,.426,pale,M.FLUTED_METAL)
 q.box(0,1.398,.081,.876,.071,.051,trim,M.METAL,61)
 q.box(0,.762,.093,.873,.049,.063,pale,M.METAL,61)
 q.box(0,.244,.127,1.091,.033,.257,stone,M.CONCRETE,31)
 if(l){
  for(let j of [-1,1])q.box(j*.435,1.337,.078,.039,2.114,.068,trim,M.METAL,13)
  q.box(0,1.474,.072,.861,.023,.056,frame,M.METAL,61)
  q.ball(s*.367,1.192,.135,.051,0xd3bc79,M.CHROME,.054,.068,7)
  q.box(s*.377,1.216,.096,.069,.142,.033,0x8c7250,M.METAL,61)
  q.box(-s*.702,1.944,.084,.183,.259,.164,trim,M.STUCCO,29)
  q.box(-s*.702,1.929,.167,.126,.194,.11,0xffd785,M.GLOW,29)
  if(l===2)for(let j=0;j<19;j++)q.front((j-9)*.042,1.581,.057,.006,1.593,0x756e64,M.METAL)
 }
}
function drainage(q,l){
 const pipe=0xb6aa93
 for(let s of [-1,1]){
  const u=s*5.105
  q.pole(u,10.178,.135,2.311,.049,pipe,M.METAL,.048,8)
  q.pipe([u,2.443,10.179],[u,2.539,11.009],.049,pipe,M.METAL,.048,7)
  if(l)for(let z of [-1,1])q.box(u,1.373+z*.661,10.149,.121,.021,.145,trim,M.METAL)
  q.box(0,2.563,s*11.099,11.787,.087,.102,pale,M.METAL,63)
 }
}
function home(f,l){
 const q=f.sub(center,z0,a),w=5.089,d=10.184
 const tile=hips(q,l,5.923,11.076,2.719,4.174,shingle,trim,5.162,.141)
 q.box(0,1.347,0,w*2,2.613,d*2,pale,M.STUCCO,15)
 for(let s of [-1,1]){
  const p=q.sub(0,d*s,s<0?pi:0)
  p.front(0,.229,.014,2*w-.028,.184,0xa79079,M.STUCCO)
  for(let n of [-1,1]){
   door(p.sub(3.621*n,0),l,n)
   slider(p,l,n*1.146,1.235,.979,.737,n===-1?4:3)
  }
  const t=q.sub(w*s,0,-s*pi/2)
  for(let i=0;i<5;i++)slider(t,l,[-7.986,-4.453,-1.432,2.963,7.624][i],i===1?1.668:1.046,i===1?.476:1.357,i===1?.578:1.182,i+2,trim)
  for(let j=0;j<7;j++)t.front((j-3)*2.912,.349,.028,.465,.119,0x71675b,M.FLUTED_METAL)
  for(let j=0;j<3;j++){
   const x=s*(j===0?3.414:j===1?1.38:.552),z=[4.289,-2.436,1.924][j]*s,y=tile(x,z)
   q.pole(x,z,y-.08,.54,.068,0x8e8a80,M.METAL,.067,7)
   if(j)q.pole(x,z,y+.411,.062,.092,0x646157,M.METAL,.131,8)
   if(l)q.pole(x,z,y-.113,.189,.191,0x756c60,M.METAL,.093,8)
  }
 }
 drainage(q,l)
}
const path=[
 [[-91.394,164.739,-76.326,164.719,-76.333,193.62,-91.408,193.604],.143,0x776044,M.SOIL]
]
for(let s of [-1,1]){
 const c=3.621*s
 const z=17.48
 path.push([[center+c-.651,186.036,center+c+.519,186.036,center+c+.506,z0+z,center+c-.601,z0+z],base,0xc0af98,M.CONCRETE],
  [[center+c-.75,186.045,center+c+.62,186.052,center+c+.62,187.109,center+c-.749,187.102],step,0xb5a594,M.CONCRETE])
}
function features(f,l,g){
 const q=f.sub(center,z0,a)
 if(g){
  g.rect(q,0,0,10.183,20.382)
  g.rect(q,0,11.274,5.816,1.425)
  guard(g,q,-6.907,11.135,-5.047,11.133)
  guard(g,q,5.082,9.607,7.62,9.612)
  return
 }
 const r=rng(43207)
 q.box(-5.982,.971,11.151,1.824,1.688,.074,0x784c32,M.VERTICAL_SIDING,31)
 q.box(6.379,1.038,9.641,2.597,1.811,.072,0x5b5946,M.VERTICAL_SIDING,31)
 for(let i=-4;i<=4;i++){
  bush(q,i*.628,.172,11.204,.507,r.b(.416,.579),r.pick([0x3f5324,0x445227,0x4c5f28]),r,l?1:0)
 }
 for(let i=-3;i<=3;i++)q.box(i*.81,.228,r.b(12.591,12.715),.818,r.b(.181,.271),.357,0x937b59,M.STONE,31)
 for(let s of [-1,1]){
  for(let j=0;j<5;j++)bush(q,s*r.b(5.342,6.851),.163,12.273+j*.799,.451,r.b(.404,.713),0x696a24,r,l?1:0)
  if(l)for(let i=0;i<4;i++)q.flat(s*3.627,.162,12.627+i*1.231,.978,.014,0x6d655a,M.CONCRETE)
 }
 const flower=q.sub(0,0,0,.143)
 for(let j=0;j<7;j++)flax(flower,l,r,-2.612+j*.855,13.249+(j%2)*1.132,.676,j===3)
 for(let j=0;j<6;j++){
  bush(q,2.356-j*.958,.139,15.257+(j%2)*.934,.499,r.b(.292,.559),r.pick([0x4c5f31,0x5b6928,0x88803b]),r,l?1:0)
 }
 for(let i=0;i<(l?18:5);i++){
  const x=r.b(-2.537,2.482),z=r.b(12.983,16.354)
  tuft(q,x,.147,z,r.b(.119,.286),r.b(.186,.314),r.pick([0x60662a,0x8f9035,0x736e21]),r)
 }
}
const court=yard(path,features)
function draw(b,r,l){
 const f=cal(b)
 court.draw(f,l)
 home(f,l)
}
export const duplex=site(43207,draw,court.block,court.grade,court.extent)
