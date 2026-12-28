// Furniture, wall gardens, fittings and lettering inside 271 University.
import {M,pi,TAU,cos,sin,rng,tint,abs,sqrt,mix} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,bronze,silver} from './millwork.js'
import {surface,lathe} from './tableware.js'

const brass=0xb48a55,copper=0xaf612f,saddle=0xab6b3d,oak=0x92623b,walnut=0x623d29
const ink=0x281f1b,butter=0xffebbe,bulb=0xffd890
// Signed packed material bytes 139, 140 and 141.
export const block=-117,painted=-116,hide=-115
export function chair(p,l,j){
 const skin=tint(saddle,[.89,.98,1,.93][j%4])
 // Mould the edges of both cushions around the tubular steel frame.
 for(let s of [-1,1]){
  for(let d of [-1,1]){
   p.pipe([s*.19,.012,d*.178],[s*.163,.397,d*.141],.0104,iron,M.METAL,.015,l===2?8:5)
   if(l===2)p.pole(s*.19,d*.178,0,.023,.012,ink,M.METAL)
  }
  p.pipe([s*.158,.363,-.154],[s*.167,.629,-.202],.014,iron,M.METAL)
  p.pipe([s*.165,.378,-.152],[s*.164,.378,.16],.013,iron,M.METAL)
 }
 p.box(0,.384,0,.357,.019,.336,ink,M.METAL)
 const cushion=[[.012,.391],[.191,.395],[.215,.407],[.22,.438],[.213,.453],[.191,.463],[.016,.464]]
 const rnd=a=>Math.sign(a)*Math.pow(abs(a),.448)
 lathe(p,cushion,skin,hide,l===2?24:12,(a,r,y,c)=>[rnd(cos(a))*r,y,rnd(sin(a))*r*.939,c])
 // A bent barrel back, rounded shoulders and darker stitched welt.
 const fold=[[.004,-.021],[0,-.013],[.004,.015],[.017,.028],[.24,.029],[.261,.021],[.266,.008],[.263,-.014],[.246,-.024],[.023,-.024],[.004,-.021]]
 surface(p,l===2?18:9,fold.length-1,(u,v,k)=>{
  const [y,w]=fold[k],e=2*u-1
  const a=e*1.04,rad=.257+w-.014*abs(e)**10
  return [sin(a)*rad,.558+y-.047*abs(e)**8,.046-cos(a)*rad-.181*y,k===7?tint(skin,.76):skin]
 },hide,false)
 for(let s of [-1,1]){
  const q=p.sub(.216*s,-.083,-1.04*s)
  q.pipe([0,.519,.003],[0,.77,-.031],.019,skin,hide,.018,9)
 }
}
export function slab(p,j,l){
 const R=rng(371+j)
 // Each pushed pair has its own bookmatched pieces and a narrow joint.
 for(let d of [-1,1]){
  const t=p.sub(0,d*.342)
  for(let k=-1;k<=1;k++){
   let h=k===0?.286:.276,x=k*.282
   const c=tint(j%2?0xb67b46:0xaa703f,R.b(.942,1.056))
   t.box(x,.75,0,h,.067,.68,c,block)
   t.box(x,.7847,0,h-.0021,.0036,.678,c,block)
   if(l===2){
    for(let s of [-1,1])t.box(x,.783,s*.339,h-.002,.004,.0024,tint(c,1.066),block)
   }
  }
  t.box(0,.717,.002,.729,.029,.532,walnut,M.PLANK)
 }
}
export function cruet(p,j,l){
 const f=p.sub(0,0,j%2?.037:-.021,.787)
 // A slim caddy at the joint, two small shakers and a rolled paper card.
 f.box(0,.0045,0,.148,.009,.091,walnut,M.PLANK)
 for(let d of [-1,1]){
  const q=f.sub(.043*d,.012)
  const c=d>0?0xf2e8cd:0x44322a
  lathe(q,[[.003,.01],[.021,.01],[.023,.018],[.021,.058],[.016,.069],[.015,.075]],c,M.MATTE,l===2?12:7)
  lathe(q,[[.017,.068],[.018,.071],[.017,.077],[.014,.082],[.002,.085]],silver,M.CHROME,l===2?12:7)
  if(l===2){
   const shell=0x164d00
   lathe(q,[[.022,.011],[.0246,.014],[.024,.026],[.022,.059],[.016,.068]],shell,78,10)
   for(let i=0;i<6;i++)q.pole(cos(i*pi/3)*.008,sin(i*pi/3)*.008,.083,.002,.0013,ink,M.MATTE,.001,4)
  }
 }
 let g=f.sub(0,-.035)
 g.pole(0,0,.009,.017,.024,brass,M.METAL,.021,10)
 g.pole(0,0,.024,.099,.003,brass,M.METAL)
 g.box(0,.158,0,.094,.083,.004,paper,M.MATTE)
 for(let s of [0,pi]){
  let a=g.sub(0,0,s)
  sign(a,0,.169,.0036,.051,.034,String(j+1),ink,'Serif',530)
  if(l===2)sign(a,0,.14,.0036,.079,.008,'LOCAL UNION 271',walnut,'Narrow',689)
 }
}
export function linenRoll(f,l){
 const g=f.sub(-.014,.006,-.097)
 g.pipe([-.101,.021,0],[.098,.021,0],.023,0xf5f2e7,M.FABRIC,.022,10)
 g.pipe([-.027,.021,0],[.019,.021,0],.024,0xb6a592,M.MATTE,.0235,12)
 if(l===2){
  g.pipe([-.023,.021,0],[-.021,.021,0],.0243,ink,M.MATTE,.0243,12)
  for(let j=0;j<4;j++)g.pipe([.071,.018,-.008+j*.004],[.128,.031,-.008+j*.004],.00186,silver,M.CHROME,.00061,5)
  g.pipe([-.125,.016,0],[-.081,.021,0],.006,silver,M.CHROME,.004,7)
 }
}
export function filaments(p,l,R){
 p.pole(0,0,5.758,.061,.108,iron,M.METAL,.116,10)
 for(let j=0;j<5;j++){
  const angle=TAU*j/5,dist=j===0?.031:.23
  const f=p.sub(cos(angle)*dist,sin(angle)*dist,angle)
  const y=2.327+.163*j+R.b(-.149,.107)
  f.pipe([0,y,0],[-.79*dist,5.77,0],.0055,0x342e26,M.MATTE,.005,7)
  f.pole(0,0,y-.039,.067,.03,bronze,M.METAL,.019,8)
  f.pole(0,0,y-.063,.033,.031,brass,M.METAL,.03,8)
  if(l===2){
   for(let h of [.028,.039,.061])f.pole(0,0,y-h,.004,.0317,ink,M.METAL,.032,8)
   let q=f.sub(0,0,0,y)
   lathe(q,[[.003,-.191],[.025,-.186],[.043,-.17],[.049,-.142],[.047,-.113],[.028,-.076],[.025,-.054]],0x0d4d00,78,12)
   for(let x of [-.016,.016]){
    q.pipe([x*.33,-.063,0],[x,-.149,0],.0031,butter,M.GLOW,.0031,5)
    q.pipe([x,-.149,0],[0,-.101,0],.0026,bulb,M.GLOW,.0026,4)
   }
   q.ball(0,-.126,0,.0197,0xffb243,M.GLOW,.036,.018,6)
   q.pipe([-.028,-.086,.016],[-.041,-.138,.02],.0025,0xfff5de,M.CHROME,.0016,5)
  }else f.ball(0,y-.127,0,.033,bulb,M.GLOW,.057,.033,6)
 }
}


function leaf(p,R,l,length,rise){
 const w=length*R.b(.163,.365),bend=R.b(.019,.107)
 const c=R.pick([0x587834,0x365d2c,0x74954f,0x274c2e,0x477036,0x728240,0x254932,0x365625])
 const b=p.b
 const a=p.p(0,0,0),m=p.p(.53*length,.56*rise+bend,0)
 const z=p.p(length,rise,0)
 for(let d of [-1,1]){
  const edge=p.p(.426*length,.46*rise+bend-.022,w*d)
  const tintLeaf=d===1?tint(c,1.101):c
  if(d>0){b.tri(a,edge,m,tintLeaf,M.MATTE);b.tri(m,edge,z,tintLeaf,M.MATTE)}
  else{b.tri(a,m,edge,c,M.MATTE);b.tri(m,z,edge,c,M.MATTE)}
 }
 if(l===2&&R()<.102)p.pipe([0,0,0],[.538*length,.563*rise+bend+.002,0],.0026,0x9baf68,M.MATTE,.001,4)
}
function trail(p,R,l,count){
 let a=R.b(0,6.28),x=0,z=0,y=0
 for(let i=0;i<count;i++){
  a+=.41
  const u=x+sin(a)*.024,v=z+.015*cos(a),h=y-.067
  p.pipe([x,y,z],[u,h,v],.0047,0x56662f,M.MATTE,.003,4,false)
  x=u;z=v;y=h
  for(let d of [-1,1]){
   const q=p.sub(x,z,pi/2+d*1.08+R.b(-.74,.71),y)
   leaf(q,R,l,R.b(.063,.157),R.b(-.106,-.025))
  }
 }
}
export function trough(f,w,l,R,drop){
 f.box(0,0,.103,w,.154,.216,walnut,M.PLANK)
 f.box(0,.079,.119,w+.022,.023,.231,oak,M.MAPLE)
 f.box(0,.095,.117,w-.041,.014,.196,ink,M.MATTE)
 for(let x of [-.368,.368])f.box(w*x,-.081,.052,.052,.228,.096,bronze,M.METAL)
 if(!l)return
 const k=Math.ceil(w*4.028)
 for(let j=0;j<k;j++){
  const x=w*((j+.5)/k-.5)
  for(let i=0;i<(l===2?24:10);i++){
   const q=f.sub(x+R.b(-.068,.071),R.b(.103,.199),R.b(-.048,3.136),.097)
   leaf(q,R,l,R.b(.147,.291),i%5?R.b(-.179,.24):R.b(.25,.467))
  }
  if(j%2===0||j===k-1)trail(f.sub(x,.22,0,.088),R,l,Math.ceil((l===2?1:.782)*drop*R.b(.466,1.13)))
 }
}
function neon(text){
 return pic('271 marquee '+text,404,138,(c,w,h)=>{
  const R=rng(1561)
  const rear=text==='DRINK'
  c.fillStyle=rear?'#b88551':'#955632';c.fillRect(0,0,w,h)
  for(let i=0;i<92;i++){
   c.fillStyle=i%3?'#70341d':'#aa6440'
   c.fillRect(R()*w-76,R()*h,R.b(16,167),R.b(.46,1.67))
  }
  for(let color of ['#542718','#ff9c3c',rear?'#b22f1a':'#ffdc8f']){
   const k=color==='#542718'?5:color==='#ff9c3c'?2:0
   textFit(c,text,w*.5+k,h*.5+k,w*.937,h*.794,'Narrow',893,color,13,rear)
  }
 })
}
export function marquee(p,word){
 const w=word==='EAT'?1.29:1.754,h=.585
 p.box(0,0,0,w+.091,h+.097,.14,0x683c29,M.MAPLE)
 p.front(0,0,.075,w,h,0xdebca1,M.LIT,neon(word))
 for(let s of [-1,1]){
  p.box(.5*w*s,0,.077,.026,h+.042,.038,brass,M.METAL)
  p.box(0,.5*h*s,.079,w+.028,.027,.039,brass,M.METAL)
  for(let j=0;j<=10;j++)p.ball((j-5)*w*.095,.487*h*s,.099,.0114,bulb,M.GLOW,.012,.009,5)
 }
}
export function wallGarden(f,l,R){
 f.box(0,2.145,-.018,2.332,2.087,.067,0xf2efe7,painted)
 trough(f.sub(-.227,0,0,2.273),1.427,l,R,12)
 trough(f.sub(.296,0,0,1.542),1.209,l,R,7)
 for(let d of [-1,1]){
  f.box(d*1.167,2.141,.028,.092,2.143,.136,paper,M.STUCCO)
  f.box(d*1.164,1.113,.044,.159,.103,.173,paper,M.STUCCO)
 }
}
export function sconce(f,l){
 f.box(0,0,0,.097,.186,.077,bronze,M.METAL)
 f.pipe([0,0,0],[0,.123,.147],.012,iron,M.METAL)
 f.pipe([0,.123,.147],[0,.081,.214],.013,iron,M.METAL)
 f.pole(0,.212,.039,.071,.039,bronze,M.METAL,.021,8)
 f.pole(0,.212,.016,.035,.089,brass,M.METAL,.037,10)
 f.ball(0,-.024,.212,.036,0xffc867,M.GLOW,.058,.041,8)
 if(l===2)for(let i=0;i<8;i++){
  let p=f.sub(0,.212,TAU*i/8)
  p.pipe([.074,.019,0],[.041,-.089,0],.003,bronze,M.METAL,.003,4)
 }
}


export function corbel(f,l){
 // Quarter-cut plaster scroll beneath each spring point. Recesses
 // narrow into the lower roll and the moulding has a dentil return.
 const arr=[[0,.063],[.072,.079],[.152,.119],[.229,.192],[.359,.328],[.502,.407],[.754,.481],[.916,.515]]
 const q=f.sub(0,0,0,3.794)
 for(let j=1;j<arr.length;j++){
  const [y,d]=arr[j-1],[h,e]=arr[j]
  const A=q.p(-.187,y,d),B=q.p(.187,y,d),C=q.p(.187,h,e),D=q.p(-.187,h,e)
  q.b.quad(A,B,C,D,paper,M.STUCCO)
  q.b.quad(q.p(-.187,y,0),A,D,q.p(-.187,h,0),paper,M.STUCCO)
  q.b.quad(B,q.p(.187,y,0),q.p(.187,h,0),C,paper,M.STUCCO)
  if(l===2)for(let x of [-.147,-.109,0,.109,.147])
   q.pipe([x,y,d],[x,h,e],.014,paper,M.STUCCO,.015,6,false)
 }
 q.box(0,-.002,.045,.412,.061,.128,paper,M.STUCCO)
 q.box(0,.077,.045,.374,.024,.119,boneColor,M.STUCCO)
 if(l===2){
  for(let k=-3;k<=3;k++)q.box(k*.052,-.063,.049,.034,.063,.089,paper,M.STUCCO)
  for(let h of [.659,.774,.879])q.ball(0,h,.489,.053,boneColor,M.STUCCO,.061,.045,7)
 }
}
const boneColor=0xede9df

export function track(f,l){
 for(let s of [-1,1]){
  const q=f.sub(s*2.299,0)
  q.box(0,5.912,0,.064,.051,2.703,paper,M.METAL)
  if(l===2){
   for(let j of [-1,0,1]){
    let p=q.sub(0,j*1.159)
    p.pole(0,0,5.83,.072,.011,silver,M.METAL,.013,6)
    p.pipe([0,5.849,0],[s*.076,5.716,0],.057,paper,M.METAL,.059,9)
    p.pipe([s*.079,5.709,0],[s*.081,5.7,0],.041,0xffe8c8,M.GLOW,.042,9)
   }
  }
 }
}
