// The backlit bottle alcoves and the diagonal rack over the wine bar
// are visible from the doorway. The same pair of frames spans the booth.
import {M,pi,abs,min,max,rng,tint} from './palette.js'
import {tablet} from './display.js'
import {bar,backBanquette} from './evviaPlan.js'
import {bouquet,carafe} from './evviaTable.js'
const wood=M.PLANK,steel=M.METAL,chrome=M.CHROME,stone=M.STONE
const bronze=0x875226,brass=0xdea757,oak=0x794629,cedar=0xa4653c,dark=0x412516
const china=0xf1e2c4
const jewels=[0x135ea6,0x113280,0x395e21,0x699836,0x553328,0xc88336,0xd52d14,0x136040,0x6ca7ae,0x949047]
const labels=[0xe5b47e,0xebe1c8,0xfde8b1,0x721c23,0xb18649]
function bottle(f,h,r,c,l,kind=0){
 // Profiles differ in shoulder height, taper and the neck's flare.
 const v=l===2?7:5,y=h*((kind%3===0)?.548:.694),w=r*.382
 f.pole(0,0,.001,y,r,c,chrome,r,v,false)
 if(l===2&&kind%3!==1){
  const a=tint(c,1.213)
  f.pole(0,0,.02,y*.851,r+.001,a,M.GLOW,r+.001,7,false)
 }
 f.pole(0,0,y,.137*h,r,c,chrome,w,v,false)
 f.pole(0,0,y+.137*h,h*.861-y,w,c,chrome,w*.888,v,false)
 if(l===2){
  f.pole(0,0,h-.022,.022,w*1.15,kind%2?dark:bronze,steel,w*1.086,6)
  f.pole(-r*.491,r*.871,.013,y*.838,.003,tint(c,1.471),M.GLOW,.003,4,false)
  if(kind%3===1){
   f.pole(0,0,y*.427,y*.384,r+.001,labels[kind%labels.length],stone,r+.001,7,false)
   f.front(0,y*.607,r+.003,r*.974,.012,dark)
  }
 }
}
function bottles(f,l,r){
 const W=1.356,d=.151,y0=1.124,Y=2.04
 f.box(0,y0+Y/2,-.016,W+.091,Y+.116,.047,0x4b2818,wood)
 f.box(0,y0+Y/2,.026,W,Y,.031,0xe7a344,M.GLOW)
 for(let i=-1;i<=1;i++)f.box(W/2*i,y0+Y/2,d*.765,.058,Y+.104,d+.051,oak,wood)
 for(let j=0;j<=6;j++){
  const y=y0+j*Y/6
  f.box(0,y,d*.761,W,.027,d+.034,cedar,wood)
  if(j===6||!l)continue
  for(let k=-1;k<=1;k+=2){
   const n=r.pick([4,4,5]),fade=j===0?.98:1.02
   const center=W*.25*k
   for(let i=0;i<n;i++){
    if(r()<.042)continue
    const p=f.sub(center+(i-(n-1)/2)*.582/n+r.b(-.011,.012),d+r.b(-.027,.015),0,y+.014)
    const h=r.pick([.161,.193,.219,.245,.263,.258,.267])+r.b(-.011,.021)
    const a=min(h*.244,r.b(.039,.057)),c=tint(r.pick(jewels),fade*r.b(.831,1.13)),style=Math.floor(r.b(1,32))
    bottle(p,h,a,c,l,style)
   }
  }
 }
}
function bottleWall(f,l,r){
 const p=backBanquette
 for(let j of [-1,1])bottles(f.sub(p.x+j*.986,-14.896),l,r)
 f.box(-3.17,1.811,-13.58,.139,3.466,2.756,0xc48d52,M.STUCCO)
 const t=f.sub(-3.087,-13.227,-pi/2)
 t.box(0,2.037,0,1.32,1.249,.058,0x61422d,wood)
 t.box(0,2.037,.034,1.249,1.177,.034,0x8d3a21,M.FABRIC)
 if(l===2)for(let j=-7;j<=7;j++)for(let i=-6;i<=6;i++){
  const c=(i+j)%2?0xb46938:0x78301f
  t.front(.082*j,2.037+.081*i,.056,.044,.041,c,M.FABRIC)
 }
 const p2=f.sub(3.347,-14.886)
 p2.box(0,1.096,0,1.311,2.182,.206,dark,wood)
 p2.box(-.046,1.096,.119,1.167,2.094,.066,0x412825,wood)
 p2.box(0,1.536,.165,.52,.544,.04,0x232627,steel)
 if(l)for(let j=-2;j<=2;j++)p2.box(.117*j,1.535,.199,.047,.496,.06,0x916b3d,wood)
 p2.box(.392,.973,.207,.287,.036,.072,brass,chrome)
 const box=f.sub(2.426,-14.794)
 box.box(0,.598,0,.129,.152,.237,0x4c3a2b,steel)
 box.pole(0,.108,.094,.431,.092,0xac3023,steel,.087,8)
 box.pole(0,.108,.527,.077,.081,iron,steel,.021,7)
 box.pipe([-.069,.606,.109],[.121,.59,.109],.013,iron,steel)
 f.box(2.109,.871,-14.612,.171,1.742,.618,0xdab57f,M.STUCCO)
 f.box(2.107,1.769,-14.618,.226,.074,.66,0xd8bf91,stone)
 bouquet(f.sub(2.124,-14.594,.071,1.818),l,.831,23)
}
const iron=0x44403d
function diamond(f,w,l,r){
 // Fit the opposing diagonal laths exactly inside the shelf.
 const H=.938,S=.649
 f.box(0,H/2,.031,w,H,.092,0x2c2219,wood)
 for(let x of [-1,1])f.box(x*(w-.087)/2,H/2,.231,.095,H+.043,.443,oak,wood)
 for(let y of [0,H])f.box(0,y,.251,w,.086,.437,cedar,wood)
 for(let s of [-1,1])for(let i=-3;i<=3;i++){
  const x=i*S-H/2,L=max(-w/2,x),R=min(x+H,w/2)
  f.beam([L,s*(L-x-H/2)+H/2,.322],[R,s*(R-x-H/2)+H/2,.322],.049,.363,oak,wood)
 }
 if(!l)return
 for(let i=-6;i<=6;i++){
  const odd=i%2!==0
  const X=i*S/2,Y=odd?H*.5:H*.198
  const N=odd?4:r.pick([2,3]),d=.081
  for(let j=-1;j<N;j++){
   const n=j<0?1:odd?Math.floor((N-j)*1.28):Math.floor(Math.sqrt(N-j)*2)
   for(let k=0;k<n;k++){
    if(r()<.182)continue
    const x=X+d*(k-(n-1)*.5),y=Y+d*(j-.247)
    if(abs(x)>w/2-.107||y<.07||y>H-.069)continue
    const c=r.pick([0x312420,0x243022,0x31372a])
    f.pipe([x,y,.086],[x,y,.334],.038,c,chrome,.041,6,l===2)
    if(l===2){
     f.pipe([x,y,.324],[x,y,.423],.032,c,chrome,.014,6,false)
     f.pipe([x,y,.417],[x,y,.457],.014,r.pick([brass,china,0x962c23]),steel,.015,5)
    }
   }
  }
 }
}
function service(f,l,r){
 const a=bar,x0=7.302,c=(a.to+a.from)*.5,w=a.to-a.from
 const t=f.sub(x0,-c,pi/2)
 t.box(0,.497,.201,w,.993,.419,0x795338,wood)
 t.box(0,.989,.266,w,.081,.611,0xd6be97,stone)
 t.front(0,1.613,.028,w,1.211,0x403226,M.GLASS)
 for(let j of [-1,1])t.box(j*(w-.076)/2,1.689,.136,.121,1.323,.313,oak,wood)
 for(let y of [1.429,1.827,2.247]){
  t.box(0,y,.193,w,.059,.343,oak,wood)
  t.box(0,y-.041,.309,w-.16,.026,.034,0xe9ad61,M.GLOW)
  if(y<2.2&&l)for(let j=-13;j<=13;j++){
   const v=t.sub(.138*j+r.b(-.015,.018),.215+r.b(-.048,.038),0,y+.03)
   bottle(v,r.b(.224,.307),r.b(.035,.051),r.pick([0x323827,0x692e19,0x7e451d,0x8e7427]),l,1+3*Math.floor(r()*5))
  }
 }
 t.box(0,2.303,.641,w,.238,1.389,oak,wood)
 diamond(t.sub(0,.829,0,2.47),w,l,r)
 const Q=t.sub(0,x0-a.x-.327)
 Q.box(0,.48,0,w,.969,.634,0xd0a46c,M.STUCCO)
 Q.box(0,1.015,0,w+.062,.106,.823,0xdfcba2,stone)
 Q.box(0,.912,.281,w-.01,.059,.128,0xf4b048,M.GLOW)
 Q.box(0,.168,.368,w,.041,.046,brass,chrome)
 for(let s of [-1,1])Q.box(s*(w/2-.05),.49,.035,.068,.982,.633,walnut,wood)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const v=Q.sub(i*.708,.157,r.b(-.034,.079),a.h)
  v.flat(0,.001,0,.44,.247,0xe8dbc4,M.FABRIC)
  if(i%2!==0)for(let j=0;j<2;j++){
   const p=v.sub(.169-.19*j,-.159)
   p.pole(0,0,0,.113,r.b(.021,.039),j?0x97744c:0xe7d799,stone,.021,8)
   p.pole(0,0,.11,.026,.021,pewter,steel,.016,8)
  }
 }
 tablet(Q,-1.704,-.223,a.h,l)
 for(let i=0;i<9;i++)carafe(t.sub(-.832+i*.213,.344,0,1.038),l,i%2)
}
const walnut=0x673d28,pewter=0x867961
export function evviaBar(f,l){
 const r=rng(2619775)
 bottleWall(f,l,r)
 service(f,l,r)
}
