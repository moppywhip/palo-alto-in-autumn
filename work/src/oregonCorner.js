// Near edge of Oregon Expressway. Bryant crosses the frontage road
// and the divided roadway in two stages. See references/bryantLines.md.
import {Frame,up} from './mesh.js'
import {bryantBars} from './caltrainOregonPlan.js'
import {oregonDividers,oregonEdges} from './caltrainThrough.js'
import {pi,M} from './palette.js'
import {blade,head,pedestrian,stopWord} from './junctions.js'
import {signalBase} from './palySignal.js'
import {turn} from './calAvenuePaint.js'
import {hydrant} from './furnish.js'
import {pic,textFit} from './atlas.js'

const stone=0xb4a895,alum=0xa8a9a2,grey=0x7f817b,dark=0x353636
const white=0xe4dfd1,gold=0xe0a72c,half=pi/2
export const cabinets=[
 // West corner between the walk and the curb, from the tree south.
 [164.033,2654.473,1.242,.667,1.654,.602],
 [164.257,2655.518,.403,.346,1.546,.095],
 [164.013,2657.066,.475,.425,1.381,.091]
]
function cabinet(b,[row,i],l){
 const [x,z,w,d,h,base]=row,q=new Frame(b,x,z,-half,.104)
 const body=[0xc7c9c7,0xaaa9a3,0x9a9a8e][i]
 q.box(0,base/2,0,w+.145,base,d+.146,i?stone:0x806a53,i?M.CONCRETE:M.STONE)
 q.box(0,(h+base)/2,0,w,h-base,d,body,M.METAL)
 q.box(0,h+.021,0,w+.023,.045,d+.032,alum,M.METAL)
 if(!l)return
 const a=(h-base)*.5,z0=d*.5
 for(let j=0;j<(i?1:2);j++){
  const u=i?0:(j?1:-1)*w*.247,width=i?w-.023:w*.49
  q.box(u,a+base,z0,width,h-base-.032,.009,dark,M.METAL)
  q.box(u,a+base,z0+.007,width-.015,h-base-.045,.012,body,M.METAL)
  q.box(u+width*.335,a+base-.089,z0+.023,.021,.073,.021,grey,M.METAL)
  if(j===0){
   q.box(u-width*.22,h-.166,z0+.018,width*.252,.103,.01,0x315489,M.PLA)
   if(l===2)for(let k=0;k<3;k++)
    q.box(u-width*.22,h-.143-k*.021,z0+.026,width*.20,.011,.007,white,M.PLA)
  }
  for(let k=0;k<5;k++)q.box(u,h-.067-.012*k,z0+.015,width*.45,.006,.007,grey,M.METAL)
 }
}
function streetLamp(q,l){
 q.pole(0,0,.094,7.45,.091,grey,M.METAL,.062,10)
 const stem=[[0,7.015,0],[0,7.38,.694],[0,7.59,1.492],[0,7.667,2.281],[0,7.562,3.094]]
 for(let i=1;i<stem.length;i++)q.pipe(stem[i-1],stem[i],.041,grey,M.METAL,.04,7)
 q.pipe([0,6.72,0],stem[1],.028,grey,M.METAL,.025,6)
 q.ball(0,7.536,3.336,.162,grey,M.METAL,.079,.365,10)
 q.box(0,7.478,3.424,.259,.027,.392,0xffe4b5,M.GLOW)
 if(l){
  const dir=pic('Oregon/cross',256,71,c=>{
   c.fillStyle='#255a40';c.fillRect(0,0,256,71)
   c.lineWidth=3;c.strokeStyle='#e6e5d2';c.strokeRect(1,1,254,69)
   textFit(c,'↑',22,36,31,43,'Sans',680,'white')
   textFit(c,'CAL AVE',141,23,196,25,'Narrow',650,'white')
   textFit(c,'BUSINESS DISTRICT',141,49,199,20,'Narrow',580,'white')
  })
  const f=q.sub(0,0,-half)
  f.box(0,2.664,.094,1.062,.309,.033,grey,M.METAL)
  f.front(0,2.664,.115,1.047,.302,white,M.SIGN,dir)
  q.box(0,6.959,0,.133,.044,.178,alum,M.METAL)
 }
}
function corner(b,_,l){
 streetLamp(new Frame(b,161.638,2659.717,.16),l)
 hydrant(new Frame(b,160.834,2660.06,-.529,.104),l,9)
 const pole=new Frame(b,164.336,2653.774,pi-.07,.105)
 pole.pole(0,0,0,3.509,.032,grey,M.METAL,.032,7)
 // Fluorescent pedestrian warning on the back of the cabinet bank.
 if(l){
  const uv=pic('Bryant crossing/diamond',156,156,c=>{
   c.fillStyle='#c3dc33';c.beginPath()
   c.moveTo(78,1);c.lineTo(155,78);c.lineTo(78,155);c.lineTo(1,78);c.closePath();c.fill()
   c.fillStyle='#21251f';c.beginPath();c.arc(83,43,7.824,0,2*pi);c.fill()
   c.strokeStyle='#23241d';c.lineWidth=9;c.lineJoin=c.lineCap='round'
   for(const [a,y,m,k,x,z]of [[79,55,72,83,56,106],[72,82,87,94,90,112],[52,77,66,66,79,57],[79,57,95,67,98,80]]){
    c.beginPath();c.moveTo(a,y);c.lineTo(m,k);c.lineTo(x,z);c.stroke()
   }
  })
  pole.front(0,3.065,.047,1.023,1.023,0xffffff,M.SIGN,uv)
  const back=pole.sub(0,0,pi)
  for(const d of [-1,1])back.beam([-.352,3.065+d*.352,0],[.352,3.065-d*.352,0],.027,.023,alum,M.METAL)
 }
}

// Curved steel arms over Oregon and the service lane are separate.
// The forward axis of each head follows the approach, not the pole.
export const oregonMasts=[
 [154.192,2668.916,-half,7.184,1,'Bryant Street'],
 [183.963,2669.194,-.043,11.983,0,'Oregon Expressway'],
 [182.886,2693.784,half,8.142,1,'Bryant Street'],
 [163.154,2694.965,pi,6.885,0,'Oregon Expressway']
]
function mast(b,[i,row,y],l){
 const [x,z,a,L,main,name]=row,q=new Frame(b,x,z,a,y)
 const H=i===1?6.24:9.267
 signalBase(q,l,H)
 const path=[[0,5.312,0],[.177,5.349,0],[.355,5.641,0],[.6,6.243,0],[.833,6.607,0],[1,6.767,0]]
 for(let k=0;k<path.length-1;k++){
  const [v,h]=path[k],[V,K]=path[k+1]
  q.pipe([-v*L,h,0],[-V*L,K,0],.134-.015*k,grey,M.METAL,.119-.015*k,10)
 }
 for(const k of i===3?[5]:i===1?[2,3,5]:[1,3,5]){
  const [u,h]=path[k]
  const f=q.sub(-u*L,.052,0,h)
  head(f,l,!!main)
  f.box(0,0,-.052,.496,1.179,.098,dark,M.METAL)
  for(const v of [-.414,.414])f.box(0,v,-.108,.425,.052,.034,grey,M.METAL)
 }
 if(i!==1){
  head(q.sub(0,.131,0,3.873),l,!!main)
  const top=[[0,8.895,0],[-1.805,9.016,0],[-2.537,8.966,0],[-3.158,8.714,0]]
  for(let j=1;j<top.length;j++)q.pipe(top[j-1],top[j],.05,grey,M.METAL,.045,7)
  q.ball(-3.363,8.642,0,.362,grey,M.METAL,.084,.174,11)
  q.box(-3.48,8.593,0,.382,.035,.267,0xffebc9,M.GLOW)
 }
 if(!l)return
 // Strap the street name blade to the post on the approach side.
 const top=i===0?6.262:4.821
 q.box(-.457,top,.123,1.112,.083,.052,grey,M.METAL)
 blade(q.sub(0,.184),name,top,-.682,true)
 if(i!==0)pedestrian(q.sub(0,0,half),l,!main)
 for(const height of [4.482,5.032,5.436])q.pole(0,0,height,.081,.146,alum,M.METAL,.14,9)
 if(i===0){
  q.box(.191,8.72,0,.391,.061,.141,alum,M.METAL)
  q.ball(.316,8.621,0,.095,dark,M.METAL,.09,.095,8)
 }
}

function surface(b,_,l){
 const f=new Frame(b)
 const rect=(x,z,w,d,c=white,y=.015)=>f.flat(x,y,z,w,d,c,M.WHITELINE)
 // Fresh patch across both approaches. The near bar only covers
 // southbound travel. The double yellow meets its eastern end.
 rect(170.456,2650.577,11.104,13.834,0x4a4948,.008)
 for(const dx of [-.144,.144])rect(170.436+dx,2650.544,.128,13.671,gold)
 rect(167.73,2657.405,5.554,.308)
 rect(170.415,2660.608,13.83,.272)
 rect(170.014,2666.065,5.267,.272)
 rect(159.153,2664.557,.296,2.93)
 rect(171.713,2668.269,.137,4.11)
 for(const t of [-1,1]){
  rect(148.69,2664.018+t*.124,20.36,.124,gold)
  rect(194.114,2664.718+t*.117,20.44,.121,gold)
 }
 for(const u of [179.118,182.537]){
  rect(u,2664.71,.307,7.461)
  if(u<181)rect(u,2681.364,.307,22.488)
  else{
   // The kerbed refuge reaches the outside stripe.
   rect(u,2676.447,.307,12.64)
   rect(u,2688.555,.307,8.103)
  }
 }
 // Approach bars are transverse to Oregon. Keep the short left
 // turn pockets separate from the two through lanes on each side.
 rect(bryantBars[0],2687.72,.298,10.446)
 rect(bryantBars[1],2676.463,.326,11.743)
 rect(147.87,2685.04,19.97,.116)
 rect(194.498,2679.917,19.155,.117)
 if(!l)return
 const q=f.sub(167.728,2662.857,pi)
 for(const [u,s] of [[-1.433,'KEEP'],[1.433,'CLEAR']]){
  const sign=pic('Oregon '+s,146,225,c=>textFit(c,s,73,112,133,214,'Helvetica Neue',700,'#f2ede1',2))
  q.flat(u,.018,0,2.308,2.349,white,M.SIGN,sign)
 }
 q.flat(-1.825,.025,-5.779,2.331,3.564,white,M.SIGN,turn('split'))
 q.flat(5.141,.025,-6.627,2.186,2.889,white,M.SIGN,turn('right'))
 f.sub(156.573,2665.773,half).flat(0,.019,0,2.142,2.365,white,M.SIGN,stopWord())
 const triangle=[162.268,2669.217,164.343,2666.942,164.277,2670.22]
 f.b.poly([triangle],.134,stone,M.CONCRETE)
 for(let j=0;j<6;j+=2){
  let k=(j+2)%6
  const x=triangle[j],z=triangle[j+1],X=triangle[k],Z=triangle[k+1]
  f.beam([x,.071,z],[X,.071,Z],.127,.138,stone,M.CONCRETE)
 }
 // Reflectors, loop detector lid, curb inlet, red curb.
 for(let k=0;k<=3;k++)for(const d of [-.34,.34])rect(170.436+d,2656.862-k*3.58,.089,.118,gold,.021)
 rect(167.921,2659.073,.693,.686,0xc5beb5,.023)
 f.pole(167.921,2659.073,.023,.007,.102,grey,M.METAL,.097,11)
 rect(164.996,2657.175,.357,.894,0x353635,.028)
 for(let j=0;j<10;j++)rect(164.996,2656.795+j*.086,.343,.021,grey,.043)
 rect(164.843,2653.126,.139,6.97,0x963737,.129)
 f.box(164.898,.069,2653.126,.033,.103,6.97,0x953738,M.CONCRETE)
}
function divider(b,[line,c]){
 const [x,z,X,Z]=line
 const h=(c===white?.053:.0505)*Math.hypot(1,(Z-z)/(X-x))
 b.quad([x,.014,z+h],[X,.014,Z+h],[X,.014,Z-h],[x,.014,z-h],c,M.WHITELINE,up)
}
export function oregonCorner(world,insert){
 const g=world.nav
 for(const [rows,c] of [[oregonDividers(),white],[oregonEdges(),0xe5ae39]])for(const line of rows){
  const [x,z,X,Z]=line
  insert((x+X)/2,(z+Z)/2,divider,[line,c],Math.hypot(X-x,Z-z)*.5+.1)
 }
 insert(167.2,2667.225,surface,null,65.14)
 insert(163,2657.02,corner,null,9.276)
 for(const [j,r]of cabinets.entries()){
  const [x,z,w,d]=r
  g.rect(new Frame(null,x,z,-half),0,0,w+.133,d+.131,.021)
  insert(x,z,cabinet,[r,j],2.501)
 }
 g.disc(161.638,2659.717,.108)
 g.disc(160.834,2660.06,.228)
 g.disc(164.336,2653.774,.058)
 world.light.add(161.121,2662.874,8.36,.656)
 for(const [j,r]of oregonMasts.entries()){
  const [x,z,a,len]=r,f=new Frame(null,x,z,a)
  g.disc(x,z,.243)
  insert(x,z,mast,[j,r,g.height(x,z)],len+4.575)
  if(j!==1){
   const p=f.sub(-3.36,0)
   world.light.add(p.x,p.z,9.86,.626)
  }
 }
}
