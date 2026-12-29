// The NextGen fit-out on the south side of AA, after GreenbergFarrow's
// views of the Stanford store. Backlit indigo reveal in a wall of battens.
import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass} from '../display.js'
import {desk,rack,display,runway,box,casework} from './retail.js'
import {form,stack,jacket,shoe} from './merch.js'
import {fitOut,roomShell,casement,address} from './lease.js'
import {wall,rail,glow,letters,milk,chrome,black} from './shopfront.js'
import {fitting,mirror,spots,boxRug} from './fittings.js'
import {high} from './aaShell.js'
import {levis as u} from './aaPlan.js'

const {w,d,entry:E,width:a}=u
const H=4.761,railHeight=2.891,P=pi/2
const bone=0xd5cabe,navy=0x182841,night=0x202128,oak=0xc09466,dusk=0x544842
const rice=0xecdcc3,red=0xc6282c,canvas=0xd0a97c,azure=0x2283c5
const jeans=[0x182235,0x24334a,0x2d4668,0x3b5a81,0x537093,0x7693ae,0xbac2c6]
const fall=[0x742e2e,0xc09a59,0xf3e9d4,0xb49573,0x474234,0x25354f]
function mark(q,W,l){
 let c=0xae1b21
 let p=[[0,0,W*.067],[-W*.23,0,W*.164],[-W*.431,0,W*.176],[-W*.507,0,-W*.224],[W*.507,0,-W*.224],[W*.431,0,W*.176],[W*.23,0,W*.164]]
 let U=p.map(([x,,z])=>[x,-z,.022])
 for(let i=1;i<U.length-1;i++){
  // both face directions to allow the projecting blade sign
  let A=q.p(...U[0]),B=q.p(...U[i]),C=q.p(...U[i+1])
  q.b.tri(A,B,C,c,M.MATTE)
  q.b.tri(A,C,B,c,M.MATTE)
 }
 if(l)for(let i=0;i<p.length;i++){
  let A=U[i],B=U[(i+1)%U.length]
  q.beam(A,B,.012,.078,c,M.METAL)
 }
 sign(q,0,W*.038,.094,W*.853,W*.183,'Levi’s',milk,'Sans',933,-4,true,true)
}
function wash(){
 return pic('ssc-denim-portal',231,641,(g,w,h)=>{
  let B=g.createLinearGradient(0,0,w,h)
  for(let [i,c]of [[0,'#183454'],[.41,'#206eb9'],[.86,'#77cdf4'],[1,'#eeeff1']])B.addColorStop?.(i,c)
  g.fillStyle=B;g.fillRect(0,0,w,h)
  let R=rng(743)
  for(let j=0;j<297;j++){
   let r=R.b(.5,5),v=R.b(-18,h),x=R.b(-14,w)
   g.beginPath();g.ellipse(x,v,r,r*1.512,.551,0,TAU)
   g.fillStyle=R.pick(['#266695','#2588ab','#133356','#82c0d4','#aad1e3']);g.fill()
  }
 })
}
function front(q,l){
 const left=.916,right=w-.874,h=3.173
 for(let [x,X]of [[0,left],[right,w]]){
  wall(q,x,X,0,h,night,M.METAL,1.225,.025)
  rail(q,x,X,.128,.31,.247,0x18191c,.063)
 }
 wall(q,0,w,h,high-h,night,M.METAL,.282,.012)
 const n=l===1?23:45
 for(let i=0;i<n;i++){
  let x=(i+.5)*w/n,b=x<left||x>right?.237:h,c=i%2?bone:0xd5b691
  q.box(x,(b+high)*.5,.134,l===1?.148:.089,high-b,.251,c,M.METAL,15)
  if(l===2&&i%3===1)q.box(x+.069,(b+high)*.5,.075,.012,high-b,.033,0xffdda0,M.GLOW,1)
 }
 const z=-1.272,A=E-a*.5,B=E+a*.5
 for(let [x,X]of [[left,A],[B,right]]){
  casement(q,l,x,X,.114,h,1,night,z,.197,0,.294,.079)
  wall(q,x,X,0,.12,night,M.METAL,.31,z+.122)
 }
 // The sliding leaves are parked on top of the sidelights.
 for(let s of [-1,1]){
  let x=s===1?right:left,t=q.sub(x,0,s*P)
  t.box(-s*.601,h*.5,.009,1.434,h,.146,navy,M.METAL)
  if(l)t.front(-s*.601,h*.5,.092,1.383,h-.091,milk,M.LIT,wash())
  for(let X of [E+s*a*.5,E+s*3.213])q.box(X,h*.5,z-.136,.083,h,.109,night,M.METAL)
 }
 rail(q,left,right,h,1.512,.169,navy,-.544)
 if(l)rail(q,left,right,h-.086,1.431,.043,azure,-.54,M.GLOW)
 wall(q,left,right,h,1.9,0x6e675e,M.STUCCO,.115,z)
 rail(q,0,w,high-.119,.297,.189,night,.101)
 mark(q.sub(w-1.993,.33,0,4.31),2.268,l)
 if(l){
  q.box(.218,3.054,.526,.086,.054,1.143,night,M.METAL)
  for(let s of [-1,1])mark(q.sub(.218+s*.058,1.077,-s*P,2.861),.803,l)
  address(q,l,E,3.326,-.138,.468,1060,milk)
 }
}
function jeansWall(q,l,w,c){
 let D=.582
 q.box(0,.061,0,w,.121,D,oak,M.MAPLE,31)
 for(let k of [-1,1])q.box((w*.5-.031)*k,1.141,0,.048,2.267,D,night,M.METAL)
 q.box(0,2.233,0,w,.097,D+.073,oak,M.MAPLE)
 let x=w*.135
 for(let j=0;j<5;j++){
  let f=q.sub(x+w*.176,0,0,.176+.387*j)
  f.box(0,-.038,0,w*.319,.051,D,night,M.METAL)
  const R=rng(q.x+j)
  let n=w>3.1?2:1
  for(let i=0;i<n;i++)stack(f.sub((i-(n-1)*.5)*.458,0),c[(j+i)%c.length],l,R,3)
 }
 rail(q,-w*.476,x,2.015,.043,.031,night,.181)
 let n=Math.max(1,Math.floor(w*.618/.701))
 for(let i=0;i<n;i++){
  let p=q.sub(-w*.469+(i+.5)*w*.598/n,.151,0,1.087)
  jacket(p,c[i+1],l,1.12)
  p.pole(0,0,.693,.234,.017,chrome,M.METAL)
  stack(p.sub(0,-.115,0,-.955),c[c.length-i-1],l,rng(i+51),2)
 }
}
function label(q,l){
 // The personalization counter has a backlit ring high on its welded
 // frame, over sample denim washes and colorful pocket swatches.
 desk(q,l,3.817,1.129,oak,M.MAPLE,rice)
 for(let i=0;i<7;i++){
  let f=q.sub((i-3)*.381,.591)
  f.box(0,.501,0,.373,.812,.036,jeans[i],M.FABRIC)
  if(l===2){
   f.box(0,.662,.022,.169,.203,.012,jeans[(i+1)%7],M.FABRIC)
   f.box(.101,.735,.029,.028,.043,.013,red,M.MATTE)
   f.front(0,.357,.021,.194,.076,rice,M.MATTE)
  }
 }
 for(let s of [-1,1])q.box(1.791*s,2.132,-.371,.071,2.448,.073,night,M.METAL)
 q.box(0,3.331,-.374,3.65,.081,.098,night,M.METAL)
 let f=q.sub(0,-.389,0,2.427)
 f.disk(0,0,0,.826,.826,0x51473e,M.CHARCOAL,32)
 for(let k=0;k<24;k++){
  let i=k*TAU/24,j=i+TAU/24
  f.pipe([cos(i)*.794,sin(i)*.794,.051],[cos(j)*.794,sin(j)*.794,.051],.013,glow,M.GLOW,.013,5)
 }
 sign(f,0,.176,.016,1.161,.346,'Levi’s',milk,'Sans',938,-2,true)
 sign(f,0,-.149,.019,1.221,.152,'TAILOR SHOP',milk,'Sans',667,4,true)
}
function poster(){
 return pic('ssc-denim-arches',441,524,(g,w,h)=>{
  g.fillStyle='#d4ddec';g.fillRect(0,0,w,h)
  let colours=['#6988b2','#bbcddd','#13325d','#faf2dd']
  for(let i=0;i<6;i++){
   g.save();g.translate(226,34+i*95)
   g.rotate((i%2?-.15:.15))
   g.fillStyle=colours[i%4];g.fillRect(-253,-51,513,97)
   textFit(g,i%2?'501   501   501':'  SAN FRANCISCO  ',0,0,493,58,'Serif',846,colours[(i+2)%4],2)
   g.restore()
  }
 })
}
let rows=[
 [2.641,-4.453,3.318,1.364,-P,'edit',0],
 [6.547,-4.414,3.388,1.309,P,'edit',1],
 [2.469,-8.96,3.499,1.049,P,'rail',1],
 [6.274,-8.648,3.267,1.011,-P,'rail',0],
 [2.569,-12.493,2.091,1.211,.09,'stock',1],
 [6.571,-12.499,2.189,1.119,-.09,'stock',0],
 [4.461,-16.648,3.839,1.142,0,'counter'],
 [1.641,-23.753,2.431,.512,0,'back'],[4.58,-23.753,2.311,.49,0,'back'],[7.444,-23.753,2.215,.471,0,'back']
]
for(let i=0;i<5;i++)for(let k of [0,1])rows.push([k?w-.485:.476,-3.891-i*3.978,3.658,.67,k?P:-P,'wall',(i+k)%2])
function draw(q,l){
 front(q,l);roomShell(q,u,H,0xa7a399,M.AGGREGATE)
 if(!l)return
 let signArt=poster()
 q.box(E,H-.251,-d*.5,3.392,.229,d-1.118,0xf7eeeb,M.EGGSHELL)
 for(let x of [1.241,2.672,w-2.731,w-1.243])runway(q,l,x,-2.041,x,-d+1.06,H-.542,14,milk)
 for(let x of [1.798,w-1.791]){
  for(let z of [-2.091,-8.817,-12.916,-17.18,-22.482])q.pole(x,z,H-.278,.247,.11,milk,M.MATTE,.109,8)
 }
 spots(q,l,rows,(f,W,D,key,j)=>{
  let t=j?fall:jeans
  if(key==='wall'){
   jeansWall(f,l,W,t)
   if(j===0){
    f.box(0,3.19,-.234,2.151,1.904,.084,night,M.METAL)
    f.front(0,3.186,-.173,2.025,1.779,milk,M.SIGN,signArt)
   }else{
    f.box(-.488,2.389,.026,1.417,.264,.095,navy,M.METAL)
    sign(f,-.488,2.391,.081,1.102,.147,'DENIM',milk,'Sans',721,3)
   }
  }
  if(key==='rail'){
   rack(f,W-.143,l,t,0,night,1.73)
   for(let s of [-1,1])f.box(W*.488*s,1.021,0,.046,2.041,.063,night,M.METAL)
   f.box(0,2.032,0,W,.087,.062,night,M.METAL)
   f.box(0,.071,0,W,.144,D,oak,M.MAPLE)
  }
  if(key==='edit'){
   casework(f,W,.369,D,night,M.METAL,milk)
   let u=f.sub(0,0,j?-P:P,.371)
   form(u.sub(-.14,.585,.218),l,j?0xd8ad52:0xe1dccb,false,.957,false)
   u.box(.134,.159,-.639,.751,.316,.911,oak,M.MAPLE)
   form(u.sub(.146,-.636,-.198,.321),l,j?0x752830:0x466594,false,1.061,false)
   stack(u.sub(.121,1.281),t[2],l,rng(23),3)
   if(j)for(let s of [-1,1])u.box(.155+s*.207,1.949,-.654,.021,.743,.219,red,M.FABRIC)
  }
  if(key==='stock'){
   display(f,W,D,.764,night,l,t,0,true)
   for(let i=-1;i<=1;i++)stack(f.sub(.569*i,.541,0,.119),jeans[3+i],l,rng(i),4)
  }
  if(key==='counter')label(f,l)
  if(key==='back')fitting(f,l,W,3.024,oak,night,navy,'')
 })
}
export function denim(plan){
 fitOut(plan,u,draw,rows,[[1.377,-5.69,.233,21,jeans[2]],[5.473,-3.843,-.15,29,red],[7.681,-7.994,.112,22,0x65758b],[1.332,-10.656,2.347,34,canvas],[6.008,-14.065,1.477,24,night],[5.961,-17.777,1.711,32,red],[3.526,-17.796,1.511,25,navy],[4.521,-15.576,-1.339,20,oak],[2.577,-20.736,2.956,27,rice]],
 [[4.362,-2.69,4.156,1.252],[4.361,-6.888,4.194,1.249],[4.346,-11.329,4.161,1.257],[4.419,-15.596,4.171,1.161],[4.296,-19.891,4.154,1.217],[4.269,-22.364,3.623,.875]],M.AGGREGATE,0xbcbbb3)
 for(let t of [0,1])box(plan,u.q,t?w-1.28:1.268,-1.225,2.532,.238)
}
