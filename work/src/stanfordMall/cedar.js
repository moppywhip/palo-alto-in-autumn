// DD1301. This bistro was still listed as coming soon at the time of
// the survey, so the door is shut, the patio gated and the tables empty.
import {M,pi,cos,sin,hypot,rng,ceil,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glass,glazing} from '../display.js'
import {arc,range,site,point,along} from './axis.js'
import {wall,rail,barrier,letters,black,brass,glow,milk} from './shopfront.js'
import {dd,east,SE,center,cleave,L0,turn,r,southX} from './ddPlan.js'
import {sofa,pendant} from './ddHome.js'
import {drifts} from './flowers.js'
import {tables,terrace,bistro} from './table.js'
import {bottle} from './merch.js'
import {leafPot} from './salon.js'

const red=0x81161e,wine=0x690d16,bronze=0x905f3e,gold=0xe3bc75
const frame=0x322d2b,gate=0x61412b,stone=0xd9c8ae,maple=0x825535
const bar=0x4f604f,linen=0xe4d2b2,slate=0x9a927d,paper=0xfff3e2
function logo(q,x,y,z,k,ink,lower){
 letters(q,x,y,z,k*3.756,k*.482,'CEDAR & SAGE',ink,'Sans',556,0,false,k*.051)
 letters(q,x,y-k*.371,z,k*2.313,k*.214,'BISTRO & LOUNGE',lower,'Sans',708,1,false,k*.051)
}
function entrance(b,k,l){
 let f=east(b),q=f.sub(4.707,.018)
 wall(q,-1.965,1.954,3.215,1.457,red,M.METAL,.664,.663)
 wall(q,1.381,1.954,0,3.224,red,M.METAL,.658,.661)
 wall(q,-1.897,1.407,.059,3.182,0x32464f,M.WINDOW,.049,.081)
 if(l){
  rail(q,-1.965,1.966,4.655,.655,.049,wine,.329)
  for(let x of [-1.89,1.377])q.box(x,1.643,.091,.076,3.203,.087,frame,M.METAL)
  for(let [x,X]of [[-1.832,-.948],[-.948,.613],[.618,1.396]]){
   glazing(q,(x+X)*.5,X-x,.083,3.218,1,frame,l,.131,.151,.083,.419)
  }
  for(let x of [-.936,.597])q.box(x,1.612,.145,.101,3.204,.096,frame,M.METAL)
  q.box(.477,1.192,.239,.028,.677,.031,brass,M.METAL)
  for(let y of [.931,1.453])q.box(.477,y,.186,.021,.021,.124,brass,M.METAL)
  for(let x of [-.072,1.394])q.box(x,3.953,.667,.012,1.408,.021,wine,M.METAL,1)
  logo(q,-.187,1.593,.169,.223,gold,gold)
  // Removable notice on the sidelight, independent from permanent vinyl.
  q.box(-1.393,1.406,.16,.611,.743,.022,paper,M.MATTE,1)
  sign(q,-1.393,1.47,.174,.477,.081,'COMING SOON',wine,'Sans',646,2)
  sign(q,-1.393,1.354,.174,.491,.065,'CEDAR & SAGE',frame,'Serif',550,5)
 }
 // Illuminated blade. It projects over the pedestrian strip.
 q.box(1.667,3.571,1.011,.148,.434,.713,gate,M.METAL)
 for(let s of [-1,1]){
  let p=q.sub(1.667+s*.076,1.009,-s*pi/2)
  p.box(0,3.571,-.003,.661,.393,.019,0xe8dec8,M.GLOW)
  if(l)logo(p,0,3.592,.019,.153,gate,gate)
 }
 const a=.881
 let f2=dd(b).sub(center[0]+(r+.057)*cos(a),center[1]+(r+.057)*sin(a),a-pi/2)
 logo(f2,0,5.737,.034,1,bronze,frame)
 for(let i=-3;i<=3;i++){
  const x=i*.52
  let d=r-Math.sqrt(r*r-x*x)+.087
  f2.box(x,5.715,-d*.5,.037,.037,d+.023,frame,M.METAL)
 }
}
const patio=[[-12.521,115.49],[-12.536,118.981],[-2.516,118.927],[-.248,116.541],[-.187,110.721],[-2.251,110.742]]
const exterior=[
 [-10.593,117.348,-.017,.826,[],0,terrace,true],
 [-8.89,117.339,.021,.82,[],0,terrace,true],
 [-7.192,117.262,-.031,.817,[],0,terrace,true],
 [-4.841,117.038,-.424,1.143],
 [-2.734,115.572,-.738,1.222],
 [-1.738,113.621,-1.176,.818,[],0,terrace,true]
]
function balustrade(f,A,B,l,i){
 const q=along(f,A,B),w=q.len
 const n=ceil(w/1.512),C=0x876f51
 wall(q,-w*.5,w*.5,.014,.678,slate,M.LIMESTONE,.32,.153)
 rail(q,-w*.5-.017,w*.5+.017,.722,.366,.089,stone)
 glazing(q,0,w,.74,1.697,n,C,l,-.022,1.661,.022,.327)
 if(!l)return
 for(let x of [-.5*w,.5*w])q.box(x,.84,.005,.109,1.642,.118,frame,M.METAL)
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*w
  if(i===1&&j===1)continue
  const W=w/n-.12
  q.box(x,.736,.236,W,.253,.294,C,M.METAL)
  q.flat(x,.866,.236,W-.056,.226,0x653e28,M.SOIL)
  drifts(q,x,.872,.239,W-.072,.208,l,4,47+i*8+j,.292)
 }
}
function garden(b,k,l){
 const f=site(b,.161)
 for(let i=0;i+1<patio.length;i++)balustrade(f,patio[i],patio[i+1],l,i)
 tables(f,l,null,exterior,terrace)
 if(!l)return
 // Shallow, faceted sloping canopies. Each rib joins a mullion in the
 // curved storefront to the edge of the canvas above the dining deck.
 let start=[-12.484,115.547],last=SE.at(-1)
 let feet=[patio[1],[-8.656,118.942],[-4.172,118.939],patio[2],patio[3],[-.219,114.589],patio[4]]
 let heads=[start,last,SE[13],SE[10],SE[8],SE[6],SE[4]]
 for(let i=0;i<feet.length;i++){
  let A=feet[i],B=heads[i]
  f.beam([A[0],2.855,A[1]],[B[0],3.848,B[1]],.076,.102,stone,M.METAL)
  if(i!==1&&i!==5)f.box(A[0],1.736,A[1],.079,2.169,.076,frame,M.METAL)
  if(i===0)continue
  let C=feet[i-1],D=heads[i-1]
  const skin=[f.p(A[0],2.922,A[1]),f.p(B[0],3.923,B[1]),f.p(D[0],3.923,D[1]),f.p(C[0],2.922,C[1])]
  const canvas=i%2?linen:0xebdabd
  b.quad(...skin,canvas,M.FABRIC)
  b.quad(...skin.reverse(),tint(canvas,.783),M.FABRIC)
  f.beam([A[0],2.884,A[1]],[C[0],2.884,C[1]],.063,.108,stone,M.METAL)
  if(l===2)f.pole(A[0],A[1],2.683,.143,.052,glow,M.GLOW)
 }
}
function fit(b,k,l){
 if(!l)return
 let q=dd(b)
 // Closed-tenant kitchen and bar fitted against the lease line.
 q.box(-7.979,2.843,101.907,9.179,5.704,.219,bar,M.EGGSHELL)
 q.box(-12.426,2.839,108.482,.208,5.711,12.903,0x766350,M.STUCCO)
 q.box(-7.778,4.191,107.842,9.722,.201,11.902,0x8f7157,M.MAPLE)
 let row=arc(-11.143,105.902,3.519,-.126,pi*.5,11)
 for(let i=1;i<row.length;i++){
  const p=along(q,row[i],row[i-1]),w=p.len
  p.box(0,.519,0,w+.039,1.045,.616,0x45473e,M.MAPLE)
  p.box(0,1.131,0,w+.062,.159,.833,0xd5c1a6,M.TRAVERTINE)
  if(i%2===0)pendant(p,l,.521,2.448,4.177)
 }
 const banquette=arc(-9.68,105.475,5.368,.124,1.611,12)
 for(let i=1;i<banquette.length;i++){
  let f=along(q,banquette[i],banquette[i-1])
  f.box(0,.234,0,f.len+.029,.46,.572,0x6b5848,M.FABRIC)
  f.box(0,.665,-.276,f.len+.023,.533,.093,0x64543d,M.FABRIC)
  if(i%3===1){
   f.pole(0,.709,.011,.697,.039,frame,M.METAL)
   f.pole(0,.709,.708,.071,.392,stone,M.TRAVERTINE,.396,12)
  }
 }
 for(let a of [.236,.637,1.028,1.353])leafPot(q.sub(center[0]+(r-.603)*cos(a),center[1]+(r-.61)*sin(a),a),l,.866,bar)
 if(l===2){
  let p=q.sub(-7.872,102.083)
  for(let j=0;j<3;j++){
   let y=1.074+j*.543
   p.box(0,y,.051,7.333,.048,.339,bronze,M.METAL)
   for(let i=-9;i<=9;i++)bottle(p.sub(i*.343,.051,i, y+.024),[0x766330,0x793c2b,0x744739,0x495241][(i+j+9)%4],l,.781+(i%3)*.11)
  }
 }
}
export function cedar(plan){
 plan.surface([...patio,...SE.slice(4)],.16,M.TILE,0xc8b9a4)
 plan.add(-3.767,105.028,10.611,entrance)
 plan.add(-7.044,115.293,8.641,garden)
 plan.add(-7.117,108.607,9.208,fit)
 const q=site(null,.161)
 plan.nav.push(g=>{
  barrier(g,q,patio,.319)
  g.rect(east(null),6.353,.339,.61,.742)
 })
 tables(q,2,plan,exterior,terrace)
 plan.light(-2.366,103.829,3.821,.657)
}
