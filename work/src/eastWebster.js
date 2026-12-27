// Tasso – Webster. The opposing real-estate offices have quite different
// glazing. Compass is screened by ivy. Coldwell Banker has a flush strip of
// copper-toned panels and a deep entrance off the corner.
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,round,ceil,min,max,cos,sin,tint,rng} from './palette.js'
import {iron,bronze,silver,paper,pane,door,shell,reveal} from './millwork.js'
import {glazing,entry,room,tracklights,tablet,counter} from './display.js'
import {bush,pots,tuft} from './garden.js'
import {chair} from './props.js'
import {sign,pic,textFit} from './atlas.js'
import {ivy} from './eastBank.js'
import {side,sides,openings,letters,wall} from './eastMasonry.js'

const olive=0x435430,ecru=0xead5b5,cement=0xceb79c,lead=0x363330,rust=0xa4593b
const asphalt=0x716f65,oak=0xa06d4b,spruce=0x215d58
const COMPASS=()=>{
 return pic('eastCompassWord',484,74,(g,w,h)=>{
  const mark='COMPASS'
  g.strokeStyle='#ffffff'
  g.fillStyle='#ffffff'
  g.lineWidth=4.8
  for(let [i,c] of Array.from(mark).entries()){
   let x=(i+.51)*w/7
   if(i===1){
    g.beginPath();g.arc(x,h*.5,26,0,TAU);g.stroke()
    g.beginPath();g.moveTo(x-15,h*.5+15);g.lineTo(x+15,h*.5-15);g.stroke()
   }else textFit(g,c,x,h*.478,58,57,'Sans',491,paperString)
  }
 })
}
const paperString='#fffdf7'

function conference(q,w,l,wallColor=0xbda48f){
 room(q,w,3.581,4.911,wallColor,0x887968,0xe2d9cd)
 q.box(0,1.903,-4.885,w*.59,1.272,.076,lead,M.METAL)
 q.box(0,1.903,-4.837,w*.58,1.228,.026,0x3e4543,M.GLASS)
 q.box(0,.973,-2.625,w*.621,.093,1.31,oak,M.PLANK)
 for(let s of sides)q.box(s*w*.219,.559,-2.619,.102,.797,1.102,bronze,M.METAL)
 if(!l)return
 let n=round(w*.611/.771)
 for(let i=0;i<n;i++){
  const u=w*.612*((i+.5)/n-.5)
  for(let s of sides){
   chair(q.sub(u,-2.622-.91*s,s>0?0:pi,.154),l,0x625954,bronze)
   if(l===2)q.box(u,1.032,-2.622+s*.477,.273,.021,.182,paper,M.MATTE)
  }
 }
 tracklights(q,0,-1.606,3.282,w*.731,n,l,bronze)
 q.box(0,2.534,-2.449,w*.477,.096,.102,paper,M.GLOW)
 for(let s of sides)q.pole(w*.173*s,-2.449,2.583,.985,.013,iron,M.METAL)
 if(l===2)pots(q,w*.387,-3.095,rng(w),l,1.324)
}
function officeWindows(f,w,spans,l,seed){
 const cuts=spans.map(([x,X])=>[x,X,.299,3.437,.189])
 const windows=openings(f,w,0,4.495,olive,M.STUCCO,cuts)
 const R=rng(seed)
 for(let [j,q] of windows.entries()){
  const n=round(q.w/1.429)
  q.box(0,.254,.034,q.w+.019,.171,.375,0x938975,M.STONE)
  glazing(q,0,q.w,q.s,q.h,n,lead,l,.002,2.752,.059,.694)
  if(l&&q.w>4.622)conference(q.sub(0,-.123),q.w,l)
  else q.front(0,1.904,-.138,q.w+.237,3.563,0x786958,M.WINDOW,[0,0,1,1])
  for(let i=0;i<n;i++){
   let ww=q.w/n,u=q.w*((i+.5)/n-.5)
   let h=R.b(.341,1.315)+(j%2===1?.722:0)
   const c=R.pick([0xc9b9a2,0xc7bfb1,0xb7aea0])
   q.front(u,3.373-h/2,-.066,ww-.034,h,c,M.FABRIC)
   q.box(u,3.382-h,-.062,ww-.027,.053,.059,0x8c8778,M.METAL)
   if(l===2)for(let b=.021;b<h;b+=.072)q.front(u,3.382-b,-.049,ww-.053,.011,0x7d7d73)
  }
 }
 const lower=x=>spans.some(([a,b])=>x>=a-.038&&x<=b+.038)?3.624:.264
 ivy(f,l,w,4.091,lower,seed)
 f.box(w/2,4.291,-.295,w+.023,.477,1.032,ecru,M.STUCCO)
 f.box(w/2,4.521,-.276,w+.106,.076,1.144,asphalt,M.METAL)
 f.box(w/2,4.019,.087,w,.089,.327,0xae977b,M.METAL)
}
function planting(q,w,l,seed){
 q.box(0,.164,.314,w,.067,.674,0x957659,M.STONE)
 q.flat(0,.206,.311,w-.136,.559,0x5d4933,M.SOIL)
 if(!l)return
 const R=rng(seed)
 for(let j=0,n=round(w/.622);j<n;j++){
  let u=(j+.5)*w/n-w/2
  bush(q,u,.172,.274,R.b(.357,.561),R.b(.429,.821),R.pick([0x698041,0x60723c,0x46663a,0x728348]),R,l)
  tuft(q,u,.191,.551,.489,R.b(.299,.647),0x808345,R)
 }
}
function hip(f,w,d,t,r,l){
 const p=(x,y,z)=>f.p(x,y,z)
 f.box(0,t-.132,0,w,.297,d,ecru,M.STUCCO)
 for(let s of sides){
  const x=s*w/2,z=s*d/2
  const c=0x798376
  const a=p(-w/2,t,z),b=p(w/2,t,z),C=p(1.419,t+r,0),D=p(-1.419,t+r,0)
  f.b.quad(a,b,C,D,c,M.TIN,unit(-f.v*s*r,d/2,f.u*s*r))
  f.b.tri(p(x,t,d/2),p(x,t,-d/2),p(s*1.419,t+r,0),c,M.TIN,unit(f.u*s*r,w/2-1.419,f.v*s*r))
  if(l){
   for(let k of sides)f.beam([x,t+.036,k*d/2],[s*1.419,t+r+.036,0],.072,.086,0x68705f,M.METAL)
   for(let i=-6;i<=6;i++){
    let u=w*.5*i/7
    f.beam([u,t+.034,z],[max(-1.419,min(1.419,u)),t+r+.034,0],.036,.056,0x566457,M.METAL)
   }
  }
 }
}

function compassLobby(f,l){
 const w=f.len
 const q=f.sub(w/2,0)
 room(q,6.197,4.272,6.81,0xa49279,0xbeb49f,paper)
 q.flat(0,.158,1.717,w+.092,3.658,0xcfbea3,M.TRAVERTINE)
 q.box(0,4.209,1.593,w+.095,.369,3.339,ecru,M.STUCCO)
 hip(q.sub(0,1.237),6.442,4.876,4.51,.687,l)
 q.box(0,3.718,3.312,6.227,.752,.591,0x39352e,M.METAL)
 letters(q,0,3.712,3.629,4.046,.51,COMPASS(),paper,'Sans',713,3,true)
 for(let s of sides){
  q.box(s*2.851,1.893,2.831,.418,3.651,.459,olive,M.STUCCO)
  ivy(q.sub(s*2.851-.293,3.037),l,.592,4.033,()=>.191,578+s)
  q.box(s*1.977,1.883,0,2.013,3.663,.133,lead,M.METAL)
  pane(q,s*1.98,1.945,.192,3.448,2,lead,23,l,.076,2.531,.052,0x7f7562)
  ivy(q.sub(3.127*s,3.093*(s<0?1:0),pi/2*s),l,3.133,4.281,()=>.186,578.295+s)
 }
 entry(q,0,0,2.157,3.582,lead,l,'578',true,2.47,.158,true)
 q.front(0,3.95,-.012,6.218,.891,0xbcad96,M.STUCCO)
 counter(q.sub(0,-3.087),3.882,1.216,.938,0xc7b996,lead,M.LIMESTONE)
 q.box(0,2.066,-6.774,5.986,3.411,.204,0x3a3836,M.METAL)
 sign(q,0,2.259,-6.652,3.492,.532,COMPASS(),paper)
 if(l){
  for(let i of [-1,0,1]){
   q.pole(i*1.653,1.244,3.938,.123,.135,paper,M.GLOW,.145,9)
   q.pole(i*1.653,-3.241,2.693,1.597,.014,bronze,M.METAL)
   q.ball(i*1.653,2.644,-3.241,.173,paper,M.GLOW,.173,.173,7)
  }
  tablet(q,.659,-3.019,1.223,l)
  q.box(-2.946,1.526,1.145,.28,.478,.516,0x8b7d68,M.METAL)
  for(let s of sides){
   pots(q,s*2.311,2.401,rng(577+s),l,1.432)
   q.box(s*2.647,2.306,3.123,.118,.719,.093,0xffdfa4,M.GLOW)
   q.box(s*2.647,2.66,3.13,.134,.065,.135,iron,M.METAL)
  }
 }
}
const greenRows=[[2,2.984,5.977],[2,9.554,5.254],[2,15.414,2.834],[6,3.438,6.822],[1,6.175,4.453],[1,11.494,4.611],[1,17.432,4.746],[1,23.18,5.619]]
export function compass(b,r,l){
 const H=4.494
 b.poly([r[4]],H,0x908779,M.GRAVEL)
 for(let i of [0,7,8,9,10]){
  const f=side(b,r,i)
  f.front(f.len/2,H/2,-.001,f.len+.013,H,0xbaa587,M.STUCCO)
  f.box(f.len/2,H-.021,0,f.len,.163,.155,cement,M.STONE)
  if(i===8&&l)pane(f,f.len*.726,3.273,.978,3.197,3,lead,41,l,.017,2.716,.055,0xa59379)
 }
 const web=side(b,r,1),large=side(b,r,2),small=side(b,r,6)
 officeWindows(web,web.len,[[1.996,6.64],[8.42,12.894],[14.633,19.943],[21.285,26.792]],l,578.212)
 officeWindows(large,large.len,[[1.043,7.341],[9.35,15.576]],l,578.132)
 const trim=web.sub(web.len-1.976,.227)
 trim.box(0,3.673,0,3.729,.765,.193,0x39352e,M.METAL)
 sign(trim,0,3.695,.117,3.229,.459,COMPASS(),paper,'Sans',631,2,true)
 officeWindows(small,small.len,[[.689,6.135]],l,578.862)
 compassLobby(side(b,r,4),l)
 for(let i of [3,5]){
  const f=side(b,r,i)
  f.front(f.len/2,H/2,-.001,f.len+.026,H,olive,M.STUCCO)
 }
 for(let [i,u,w] of greenRows)planting(side(b,r,i).sub(u,0),w,l,u+17.539)
}
export function compassWall(g){
 const r=g.city.b.find(r=>r[0]===57874)
 for(let [i,u,w] of greenRows)g.rect(side(null,r,i),u,.281,w,.738,.075)
 const p=side(null,r,4),q=p.sub(p.len/2,0)
 for(let s of sides){
  g.post(q,s*2.311,2.401,.453)
  g.post(q,s*2.821,2.833,.281)
 }
}


function sillRamp(q,l,w,down){
 // A raised strip along the front with a handrail set in steel feet.
 // q is centered on the high landing. down is the direction of descent.
 const L=w*.34,run=w*.66
 q.box(0,.248,.374,L,.262,1.034,0xc2b6a6,M.CONCRETE)
 const p=(t,z,y=0)=>q.p(down*(L/2+t*run),.38-.22*t+y,z)
 q.b.quad(p(0,-.149),p(1,-.149),p(1,.889),p(0,.889),0xc1b7a9,M.CONCRETE,[0,1,0])
 q.b.tri(p(0,.889),p(1,.889),p(0,.889,-.235),0xada699,M.CONCRETE,[-q.v,0,q.u])
 q.pipe([-down*L/2,1.223,.887],[down*L/2,1.223,.887],.027,silver,M.CHROME)
 q.pipe([down*L/2,1.223,.887],[down*(L/2+run),1.001,.887],.027,silver,M.CHROME)
 for(let i=0,n=ceil(w/.794);i<=n;i++){
  const x=w*(i/n-.17)
  const y=.38-.22*max(0,(x-L/2)/run)
  q.box(x*down,y+.405,.881,.056,.847,.041,silver,M.CHROME)
  if(l===2)q.box(x*down,y+.027,.887,.106,.052,.074,0x8b8477,M.METAL)
 }
}
function blockPanel(q,w,b,t,l,c=rust){
 q.box(0,(b+t)/2,0,w,t-b,.24,c,M.STUCCO)
 if(l){
  for(let i=0,n=ceil(w/.461);i<=n;i++)q.front(w*(i/n-.5),(b+t)/2,.126,.019,t-b,tint(c,.534))
  if(l===2)for(let y=b+.311;y<t;y+=.316)q.front(0,y,.127,w,.014,tint(c,.599))
 }
}
function screen(q,l,w){
 // The pale acoustic dividers and the timber of the event hall are visible
 // through the entrance from University.
 q.box(0,2.024,-4.995,w,3.325,.207,0xccc5b4,M.PLANK)
 q.box(-w*.212,2.024,-4.851,w*.542,3.326,.134,0x225651,M.MATTE)
 q.box(-w*.213,2.189,-4.736,1.153,1.136,.119,0x997958,M.PLANK)
 q.front(-w*.213,2.189,-4.67,1.071,1.036,0xa58d57,M.FABRIC)
 for(let i=0;i<8;i++)q.disk(-w*.213+cos(i*1.796)*.289,2.189+sin(i*1.796)*.289,-4.653,.097,.081,i%2===0?0xe6af42:0x8a6334,M.MATTE,8)
 q.box(w*.219,2.117,-4.739,1.547,.978,.119,lead,M.METAL)
 q.front(w*.219,2.118,-4.671,1.41,.894,0x212d37,M.GLASS)
 sign(q,w*.219,2.111,-4.643,1.199,.229,'venturedock',paper,'Fraunces',433,1,true)
 if(l)for(let i of [-1,1]){
  q.box(w*.147*i,2.873,-2.439,w*.242,.046,.123,paper,M.GLOW)
  for(let j of [-1,1])q.pole(w*.147*i+w*.091*j,-2.443,2.911,.662,.009,bronze,M.METAL)
 }
}
function elevatedDoor(q,l){
 room(q,5.447,3.411,5.3,0xa38066,0xbab0a2,paper,.383)
 screen(q,l,5.321)
 entry(q,0,0,1.791,2.904,0x9f4830,l,'',true,2.885,.38,true)
 q.box(0,3.115,.024,5.271,.507,.137,oak,M.PLANK)
 for(let s of sides){
  blockPanel(q.sub(s*1.177,.481),.543,.382,3.412,l,0xbb7653)
  q.box(s*1.163,1.823,.192,.556,2.941,.71,0xbc704c,M.BRICK)
  pane(q,s*2.047,1.223,.384,3.369,1,lead,23,l,-.015,2.535,.053,0x7f7872)
  q.box(s*.391,1.706,.012,.599,2.402,.039,0xd8ccb8,M.FABRIC)
  q.box(s*1.339,1.619,.607,.121,.274,.054,bronze,M.METAL)
  if(l){
   q.front(s*1.339,1.666,.639,.089,.063,0x164440)
   q.pole(s*.696,.043,1.286,1.038,.024,iron,M.METAL)
  }
 }
 q.flat(0,.386,.341,5.243,.748,0xb9aea0,M.CONCRETE)
}
function emptyBoard(q,l,w,h){
 // A partially opaque privacy film with a dark interior frame.
 q.front(0,h/2+.27,-.036,w,h,0x5e5952,M.GLASS)
 q.front(0,h/2-.074,.015,w-.079,h-.807,0xe5e3dd,M.FABRIC)
 for(let i=0;i<4;i++){
  let u=w*(i/3-.5)
  q.box(u,h/2+.239,.041,.053,h,.11,0x574235,M.METAL)
 }
 q.box(0,h-.543,.036,w,.064,.114,lead,M.METAL)
 if(l===2)q.box(0,.489,.031,w,.093,.106,lead,M.METAL)
}
function ventFace(f,l,n,entryIndex){
 let W=f.len,h=4.137,K=W/n
 const slots=[]
 for(let i=0;i<n;i++)slots.push([i*K+.248,(i+1)*K-.248,.216,3.221,i===entryIndex?.741:.389])
 const windows=openings(f,W,.066,h,ecru,M.STUCCO,slots)
 f.box(W/2,4.136,-.061,W+.021,.105,.237,asphalt,M.METAL)
 f.box(W/2,3.757,.027,W+.013,.218,.193,cement,M.STUCCO)
 for(let i=0;i<n;i++){
  const q=windows[i],w=q.w,mid=(i+.5)*K
  f.box(mid,3.516,-.057,w,.591,.189,tint(ecru,.955),M.STUCCO)
  f.box(mid,3.189,-.153,w,.079,.396,cement,M.STUCCO)
  for(let [y,H] of [[2.166,.011],[3.792,.018]])f.front(i*K,y,.021,.472,H,0xad9784)
  if(i===entryIndex){
   elevatedDoor(q,l)
   letters(f,mid,3.524,.067,3.628,.783,'venturedock',0x296a61,'Fraunces',547,-3)
   sign(f,mid+K/2,3.434,.123,.418,.168,'555',iron,'Sans',631,3)
   f.box(mid+K/2,3.438,.038,.488,.53,.115,ecru,M.STUCCO)
   sillRamp(f.sub(mid,0),l,7.162,1)
  }else if(i===0&&entryIndex>=0){
   blockPanel(q.sub(.417,.031),w-.845,.236,3.202,l,0xbc7655)
   pane(q,-w/2+.421,.844,.236,3.202,1,lead,23,l,.112,2.459,.063,0x73685e)
  }else if(i===n-1||i%3===1){
   let s=i%2===1?-1:1
   blockPanel(q.sub(s*w*.242,.026),w*.514,.209,3.202,l,0xb06c51)
   pane(q,-s*w*.259,w*.481,.216,3.199,2,lead,23,l,.118,2.405,.063,0x8b847c)
  }else{
   glazing(q,0,w,.231,3.22,4,lead,l,0,2.385,.064,.537)
   if(l)conference(q.sub(0,-.123),w,l)
   else q.front(0,1.716,-.39,w,3.133,0x8f877f,M.WINDOW)
  }
 }
}
const dockPlants=[[3.834,4.375],[7.04,1.088],[16.186,3.475],[21.379,3.976]]
export function venture(b,r,l){
 const h=4.157
 shell(b,[r[0],r[1],h,r[3],r[4]],l,cement,M.STUCCO,'NW')
 const f=side(b,r),t=side(b,r,1)
 ventFace(f,l,4,1)
 ventFace(t,l,5,-1)
 for(let [x,w] of dockPlants)planting(f.sub(x,0),w,l,555+x)
}
export function ventureWall(g){
 const f=side(null,g.city.b.find(r=>r[0]===59715))
 g.rect(f,f.len*.375+2.374,.443,7.231,.943,.078)
 for(let [x,w] of dockPlants)g.rect(f,x,.289,w,.654,.071)
}


function blankGlazing(q,l){
 const w=q.w
 room(q,w,4.359,5.364,0x7c756b,0x9a8e7d,0xd3cbba,.369)
 q.box(0,2.339,-4.456,w-.021,3.991,.099,0x594f47,M.FABRIC)
 const B=1.086,ww=w/2-B
 entry(q,0,0,B*2,4.262,lead,l,'',true,2.608,.379,true)
 for(let s of sides){
  let k=s*(w/2-ww/2)
  glazing(q,k,ww,.394,4.23,2,lead,l,.014,2.623,.068,.749)
  q.front(k,1.709,-.091,ww-.086,2.649,0xb5ab99,M.FABRIC)
  q.box(k,3.298,-.544,ww,1.904,.141,0x6b5e52,M.FABRIC)
  for(let i=-1;i<=1;i++){
   q.box(k+ww*i*.499,2.381,.029,.063,3.885,.092,lead,M.METAL)
   if(l===2)q.box(k+ww*i*.498,1.333,.049,.051,.975,.097,silver,M.CHROME)
  }
 }
 q.flat(0,.385,.446,w,.967,0xa89980,M.CONCRETE)
 q.box(0,.213,.893,w,.343,.16,0x9f9586,M.STONE)
}
export function formerBranch(b,r,l){
 const h=5.377
 shell(b,[r[0],r[1],h,r[3],r[4]],l,cement,M.STUCCO,'N')
 const f=side(b,r),w=f.len,L=4.41
 const [left,center,right]=openings(f,w,0,h,0xd5b899,M.STUCCO,[
  [.285,L,.174,4.259,.366],
  [L+.422,w-L-.422,.289,4.292,.906],
  [w-L,w-.288,.167,4.259,.366]])
 f.box(w/2,h+.027,-.121,w+.079,.082,.337,asphalt,M.METAL)
 f.box(w/2,4.996,-.013,w+.021,.489,.171,0xe1c8ad,M.STUCCO)
 for(let [j,q] of [left,right].entries()){
  q.box(0,3.945,.078,q.w,.736,.229,cement,M.STUCCO)
  const s=j?1:-1
  blockPanel(q.sub(s*.226,.048),q.w-.466,.176,3.528,l,0xbb7650)
  pane(q,-s*(q.w/2-.206),.388,.177,3.561,1,lead,23,l,.153,2.333,.038,0x747469)
  for(let v of sides)q.box(v*(q.w/2-.316),3.923,.233,.116,.279,.102,bronze,M.METAL)
 }
 blankGlazing(center,l)
 sign(f,L+.213,3.86,.028,.376,.183,'567',paper,'Sans',579,4)
 sillRamp(f.sub(w/2,0),l,7.013,-1)
 f.box(w/2,4.218,-.506,center.w,.148,.769,cement,M.STUCCO)
 for(let i=0;i<4;i++){
  let u=w*.5+center.w*((i+.5)/4-.5)
  f.box(u,4.132,-.498,center.w/4-.117,.047,.703,0xe7d7b8,M.FABRIC)
  if(l===2)f.pole(u,-.6,4.059,.049,.051,0xffdfa4,M.GLOW,.069,7)
 }
 for(let [x,k] of [[1.538,2.531],[14.563,3.206]])planting(f.sub(x,0),k,l,x+567)
}
export function branchWall(g){
 let f=side(null,g.city.b.find(r=>r[0]===59717))
 g.rect(f,f.len/2-2.29,.433,7.17,.949,.084)
 g.rect(f,1.536,.281,2.595,.711,.07)
 g.rect(f,14.553,.29,3.142,.716,.069)
}


function brassStrip(f,l,w,panels){
 const total=panels.reduce((a,v)=>a+Math.abs(v),0)
 let x=0,k=0
 f.box(w/2,3.678,-.14,w+.047,.953,.704,ecru,M.STUCCO)
 f.box(w/2,4.171,-.174,w+.077,.098,.817,asphalt,M.METAL)
 f.box(w/2,.186,-.291,w+.012,.247,.452,lead,M.STONE)
 for(let p of panels){
  const W=Math.abs(p)*w/total,q=f.sub(x+W/2,-.137)
  if(p>0){
   const n=ceil(W/1.734)
   pane(q,0,W-.043,.297,3.153,n,lead,23,l,.043,1.633,.055,0x797361)
   q.front(0,2.415,.067,W-.074,1.394,k%2?0xbebcb2:0xd3c4b1,M.BLINDS)
   if(l===2)q.box(0,.284,.083,W,.068,.219,0x777268,M.METAL)
  }else{
   const N=round(W/.843)
   const c=tint(0xac5f40,[.919,.971,1.02][k%3])
   q.box(0,1.729,-.04,W-.056,2.936,.157,c,M.STUCCO)
   if(l){
    for(let i=0;i<=N;i++){
     const X=W*(i/N-.5)
     if(i>0&&i<N)q.front(X,1.734,.042,.016,2.911,0x70402d)
     if(l===2)for(let j=0;j<4;j++)q.disk(X+(i===N?-.056:.058),.492+j*.817,.045,.016,.017,0x744839,M.METAL,6)
    }
    q.front(0,1.694,.043,W-.038,.018,0x6e4036)
   }
   k++
  }
  f.box(x,1.698,-.041,.061,3.041,.174,lead,M.METAL)
  x+=W
 }
 f.box(w,1.698,-.048,.076,3.049,.176,lead,M.METAL)
}
function cbMonogram(){
 return pic('eastcbmonogram',121,123,(g,w,h)=>{
  g.lineWidth=9;g.strokeStyle='#fefeff'
  g.beginPath();g.arc(53,55,39,.66,5.35);g.stroke()
  g.lineWidth=8
  g.beginPath();g.moveTo(52,52);g.lineTo(52,111);g.lineTo(79,111)
  g.bezierCurveTo(114,111,105,82,83,82)
  g.bezierCurveTo(106,82,106,52,79,52)
  g.lineTo(52,52);g.moveTo(67,82);g.lineTo(83,82);g.stroke()
  g.beginPath()
  for(let j=0;j<10;j++){
   const a=-pi/2+j*pi/5,r=j%2===0?19:8
   g.lineTo(97+r*cos(a),23+r*sin(a))
  }
  g.closePath();g.fillStyle='#ffffff';g.fill()
 })
}
function cbPanel(q,flat=false){
 const navy=0x1b3f83
 if(flat){
  q.box(0,3.307,.042,1.186,1.691,.115,navy,M.METAL)
  sign(q,0,3.609,.108,.667,.677,cbMonogram(),paper,'Sans',623,2,true)
  for(let [i,label] of ['COLDWELL','BANKER','REALTY'].entries())sign(q,0,3.079-.196*i,.111,1.071,.148,label,paper,'Sans',673,2,true)
 }else{
  q.box(0,3.591,.058,4.503,.868,.136,navy,M.METAL)
  sign(q,-1.778,3.604,.137,.602,.633,cbMonogram(),paper,'Sans',673,2,true)
  sign(q,.412,3.768,.134,3.252,.261,'COLDWELL BANKER',paper,'Sans',702,1,true)
  sign(q,.412,3.433,.139,1.274,.246,'REALTY',paper,'Sans',668,2,true)
 }
}
export function westOffice(b,r,l){
 shell(b,[r[0],r[1],4.173,r[3],r[4]],l,cement,M.STUCCO,'N')
 const f=side(b,r)
 brassStrip(f,l,f.len+.524,[.614,-3.818,1.293,-.817])
 f.box(.107,1.685,0,.248,3.11,.174,cement,M.STONE)
 planting(f.sub(f.len/2,0),f.len,l,579)
}
function cornerEntry(f,l){
 let W=f.len
 const q=f.sub(W/2,0)
 q.box(0,3.748,1.557,W,.943,3.359,ecru,M.STUCCO)
 q.box(0,4.224,1.508,W,.104,3.476,asphalt,M.METAL)
 q.box(0,3.245,1.553,W,.132,3.408,0xb39c7d,M.CONCRETE)
 cbPanel(q.sub(.005,3.222))
 for(let j=0;j<3;j++)q.pole(-1.507+1.451*j,1.837,3.13,.078,.121,paper,M.GLOW,.142,10)
 room(q,4.709,3.231,5.74,0x927e6e,0xad9582,paper)
 entry(q,-.827,.003,2.153,3.223,lead,l,'581',true,2.486,.158,true)
 glazing(q,-2.291,.752,.154,3.242,1,lead,l,.008,2.49,.061,.542)
 glazing(q,.596,.713,.154,3.24,1,lead,l,.006,2.49,.061,.542)
 q.box(1.821,1.699,0,1.723,3.081,.281,rust,M.STUCCO)
 q.box(1.95,1.715,1.541,1.452,3.1,3.166,rust,M.STUCCO)
 q.box(1.176,1.724,1.622,.063,3.162,3.196,lead,M.METAL)
 counter(q.sub(-.38,-3.347),3.466,1.179,.725,0xa5764f,0xe1cbaa,M.PLANK)
 tablet(q,-.35,-3.383,1.211,l)
 q.box(-.103,2.026,-5.519,4.495,2.657,.109,0x203973,M.MATTE)
 sign(q,-.106,2.022,-5.459,1.486,1.496,cbMonogram(),paper,'Sans',650,1,true)
 if(l)tracklights(q,0,-1.489,3.058,3.941,4,l)
 q.flat(-.491,.163,2.183,4.481,4.44,0xd5c3ab,M.TRAVERTINE)
 q.box(1.826,.212,3.754,1.833,.147,1.241,0x664831,M.SOIL)
 const R=rng(581)
 if(l)for(let i=0;i<4;i++)bush(q,1.282+i*.346,.225,3.589,.522,R.b(.773,1.542),0x617c43,R,l)
}
function webScreen(f,l){
 const w=f.len,c=0x514944
 f.box(w*.5,2.103,-.099,w,4.203,.205,c,M.STUCCO)
 f.box(w*.5,4.224,-.062,w,.087,.284,0x3a3836,M.METAL)
 cbPanel(f.sub(1.743,.018),true)
 if(l){
  for(let i=1;i<8;i++){
   let x=w*i/8
   f.front(x,2.062,.012,.016,4.095,0x312b27)
  }
  f.front(w/2,2.331,.013,w,.017,0x352f2b)
 }
 const R=rng(581.55)
 f.flat(w/2,.159,.412,w,.875,0x70553a,M.SOIL)
 if(l)for(let i=0;i<22;i++){
  let x=w*(i+.5)/22
  tuft(f,x,.197,.505,.54,.51,0x8b9759,R)
  bush(f,x,.18,.454,.522,i%6===0?1.831:.713,0x587147,R,l)
 }
}
export function realtor(b,r,l){
 b.poly([r[4]],4.183,asphalt,M.GRAVEL)
 const f=side(b,r)
 brassStrip(f,l,f.len,[2.321,-1.796,.954,-1.474,.945,-1.383,.901,-2.182,2.341])
 const z=side(b,r,5)
 pane(z,z.len/2,z.len,.187,3.283,3,lead,23,l,.014,1.712,.062,0x8c837e)
 z.box(z.len/2,3.71,-.054,z.len+.024,.956,.253,ecru,M.STUCCO)
 cornerEntry(side(b,r,0),l)
 webScreen(side(b,r,1),l)
 for(let i of [2,3]){
  let v=side(b,r,i)
  v.front(v.len/2,2.09,-.012,v.len+.019,4.206,0x897562,M.STUCCO)
  if(i===2)door(v,v.len*.293,0,1.073,2.533,0x514544,l,'',false,41)
 }
 let u=f.len*.486
 planting(f.sub(u,0),f.len-1.018,l,581.513)
 let R=rng(581.118)
 if(l)for(let i of [2.5,3.2,3.9,6.21,7.13,7.57,10.212,10.752,11.6,12.127,12.571])bush(f,i,.219,.28,.375,R.b(1.022,1.689),0x647b41,R,l)
}
export function realtorWall(g){
 const a=side(null,g.city.b.find(r=>r[0]===59716))
 const r=g.city.b.find(r=>r[0]===57884)
 const f=side(null,r),e=side(null,r,0),w=side(null,r,1)
 g.rect(a,a.len/2,.314,a.len,.674,.065)
 g.rect(f,f.len*.486,.314,f.len-1.018,.674,.065)
 g.rect(e,e.len/2+1.863,2.064,1.634,4.171,.078)
 g.rect(w,w.len/2,.354,w.len,.863,.064)
}

