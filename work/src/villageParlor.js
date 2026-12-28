import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {vessel} from './ceramic.js'
import {pic} from './atlas.js'
import {cushion,cloth} from './upholstery.js'

export const dark=0x563b2a,oak=0xb37c4b,brass=0xb99357,cream=0xf5e9d2,green=0x668465
const wine=0x86233d,stripe=0xd4a192

// The three distinct checks, glazed chintz and gold floral upholstery in
// the front room. The long part of the sofa is a right-hand chaise.
function sofa(f,l,n,w,ch){
 const base=ch?wine:0x765344,pattern=ch?0:2,L=n*w+.354
 const soft=(x,y,z,W,H,D,c,tilt=0,spin=0,p=pattern)=>cushion(f,l,x,y,z,W,H,D,l?c:base,p,tilt,spin)
 for(let i of [-1,1])for(let j of [-1,1])f.box(i*(L/2-.147),.061,j*.332,.098,.122,.102,dark,M.PLANK)
 soft(0,.215,0,L,.298,.977,0xf5eeee)
 soft(0,.576,-.387,L,.591,.211,0xf4eada,-.079)
 for(let s of [-1,1])soft((L-.173)*s/2,.504,0,.18,.413,.978,0xf7ece3)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)*.5)*w,q=ch&&j===n-1?.862:0
  if(q){
   soft(x+.089,.213,.829,w+.174,.305,.86,0xf6ece2)
   for(let a of [-1,1])f.box(x+.047+a*.378,.067,1.17,.107,.133,.098,dark,M.PLANK)
  }
  soft(x,.435,.071+q/2,w-.003,.19,.842+q,0xfffbf5)
  soft(x,.739,-.156,w-.01,.597,.262,0xf8f3eb,-.196,(j%2?1:-1)*.021)
  if(l===2)for(let k of [-1,1])f.pipe([x-w/2+.033,.433+.064*k,.481+q],[x+w/2-.033,.433+.064*k,.481+q],.005,ch?wine:green,M.FABRIC,.005,5)
 }
 if(!l)return
 for(let s of [-1,1]){
  const x=s*(L/2-.469),q=f.sub(x,.175,.308*s)
  cushion(q,l,0,.798,0,.515,.499,.207,0xfffcf5,ch?0:3,-.273,s*.192,.087,.017)
  if(l===2&&ch)cushion(q,l,-s*.299,.713,.117,.415,.392,.183,0xf9eee5,0,-.223,-s*.266,.079,.012)
 }
}

function checkedChair(f,l){
 for(let s of [-1,1])for(let t of [-1,1])f.pole(s*.283,t*.288,.012,.153,.027,oak,M.PLANK,.041,7)
 const soft=(x,y,z,w,h,d,a)=>cushion(f,l,x,y,z,w,h,d,l?0xfffbf7:0xae5274,1,a,0,.056)
 soft(0,.274,0,.818,.303,.799,0)
 soft(0,.433,.05,.697,.147,.702,0)
 soft(0,.644,-.36,.854,.674,.203,-.173)
 for(let s of [-1,1])soft(s*.377,.513,.002,.136,.315,.784,-.035)
 if(l===2)for(let x of [-.303,.303])f.pipe([x,.41,.416],[x,.436,.407],.009,stripe)
}
function spindle(f,x,z,y,h,w,l){
 f.pole(x,z,y,h,w*.58,oak,M.PLANK,w*.687,l?8:5)
 if(l===2)for(let j=0;j<5;j++)f.ball(x,y+h*(j+.5)/5,z,w,tint(oak,1+j*.029),M.PLANK,h*.103,w,7)
}
export function turnedTable(f,l,w,d,h){
 for(let i of [-1,1])for(let j of [-1,1])spindle(f,i*(w*.5-.093),j*(d*.5-.093),0,h-.04,.047,l)
 f.box(0,h-.027,0,w,.054,d,oak,M.PLANK)
 f.box(0,h-.081,0,w-.086,.086,d-.091,0x8b542f,M.PLANK)
 if(l===2)for(let z of [-d/2+.094,d/2-.094])f.pipe([-.5*w+.094,.133,z],[w/2-.094,.133,z],.024,dark,M.PLANK)
}
export function crock(f,x,y,z,r,h,c,l){
 const a=[[0,.64],[.104,.685],[.358,.982],[.66,1],[.818,.606],[.935,.397],[.973,.512],[1,.512]]
 const n=l===2?13:8
 if(l<2){f.pole(x,z,y,h*.843,r*.692,c,M.MATTE,r,n);f.pole(x,z,y+h*.814,h*.186,r*.502,c,M.MATTE,r*.544,n);return}
 for(let i=1;i<a.length;i++){
  const [Y,W]=a[i-1],[H,R]=a[i]
  f.pole(x,z,y+h*Y,h*(H-Y),r*W,c,M.MATTE,r*R,n,false)
 }
 f.pole(x,z,y+h*.986,.002,r*.498,tint(c,.319),M.MATTE,r*.498,n)
 f.pole(x,z,y+h,.003,r*.512,c,M.MATTE,r*.391,n,false)
}
// Cut foliage for the shop windows. The vase has a hollow neck and a
// foot ring. Each blade twists independently along a raised midrib.
const jar=[[.63,0,.62],[.647,.026,.76],[.636,.043,.79],[.801,.162,.89],
 [.956,.323],[1,.503],[.969,.629],[.849,.721],[.593,.807],
 [.432,.882],[.399,.938],[.421,.969],[.461,.987],[.447,1],[.361,.996],
 [.349,.953,.76],[.363,.85,.51],[.308,.828,.32],[.078,.825,.31]]
const branches=[
 [0x526e4d,0x718962,0x517663,0x415b40,0x3e5748],
 [0x8e4046,0x5f2431,0x613337,0x934438,0x9d6237],
 [0x718174,0x8c9b81,0x768b7b,0x466a70,0x799485]
]
function blade(q,h,m,L,W,tilt,phi,l,col){
 const b=q.b,n=l===2?7:3,k=b.vi
 b.space((n+1)*3,n*12)
 let last
 for(let i=0;i<=n;i++){
  const s=i/n,A=s*pi,R=.016+.984*Math.pow(Math.max(0,sin(A)),m===2?.496:.7)
  const X=s*L,Y=h+L*(tilt*s+.174*sin(A)-.143*s*s)
  const angle=phi+.504*s,dy=tilt+.547*cos(A)-.286*s
  for(let j=-1;j<=1;j++){
   const a=angle-j*.271,side=sin(a)*W*R*j,S=sin(a),C=cos(a),N=1/Math.hypot(dy*C,S,C)
   const normal=[(-dy*C*q.u+q.v*S)*N,C*N,(-dy*C*q.v-q.u*S)*N]
   b.vert(q.p(X,Y+side,cos(a)*W*R*j),normal,tint(col,j?.887+.152*s:1.097),M.MATTE,s,.5+j*.5,.791+.216*s)
   if(i&&j<1){
    const p=k+3*i+j+1
    b.idx(p-3,p-2,p);b.idx(p,p-2,p+1)
   }
  }
  if(l===2&&L>.079){
   const next=[X,Y+.0006,0]
   if(last&&s<.841)q.pipe(last,next,.00063,tint(col,1.38),M.MATTE,.00052,3,false)
   last=next
  }
 }
}
export function sprig(f,x,y,z,l,t=1){
 const q=f.sub(x,z,0,y),r=rng(q.x*3607+q.z*719),m=Math.floor(3*r())
 const color=r.pick([0x976c52,0x486366,0x9d755f,0xe3dac8,0x9c907c,0x7a8159,0x51433c])
 if(!l){crock(f,x,y,z,.154*t,.292*t,color,l);return}
 vessel(q,0,.002,0,.308*t,.292*t,.308*t,color,M.GLAZE,jar,l===2?26:12)
 const st=branches[m],n=l===2?11:6
 for(let i=0;i<n;i++){
  const a=i*2.395+r.b(-.08,.08),R=r.b(.078,.261)*t,H=r.b(.457,.924)*t-.493*R
  const lane=q.sub(0,0,a),bend=r.b(-.047,.048)*t
  const twig=s=>[R*(.092+.911*s*s),.255*t+(H-.255*t)*s,bend*sin(s*pi)]
  const bark=r.pick([0x775f34,0x514127,0x6f6840])
  let A=twig(0)
  for(let j=1;j<=4;j++){
   const B=twig(j/4)
   lane.pipe(A,B,(.0047-.0005*j)*t,bark,M.PLANK,(.0042-.0005*j)*t,5,false)
   A=B
  }
  const N=l===2?8:4
  for(let j=0;j<N;j++){
   const s=1-j*.693/N,[u,h,v]=twig(s)
   const L=t*r.b(.074,.136)*(.7+.51*(1-s))
   const p=lane.sub(u,v,(j%2?1:-1)*(j?r.b(.638,1.879):.179))
   blade(p,h,m,L,L*(m===2?.419:m?.318:.258),r.b(-.393,.866),r.b(-.734,.339),l,r.pick(st))
   if(l===2&&m===1&&j<2)for(let k=0;k<3;k++){
    p.ball(.009*(k-1)*t,h+.013*t*(k%2),-.012*t,.008*t,0xbb5032,M.GLAZE)
   }
  }
 }
}

export function rug(f,x,z,w,d,l,plum=false){
 if(!l)return
 const pattern=pic('woven-fret',241,281,(c,W,H)=>{
  c.fillStyle='#a4825c';c.fillRect(0,0,W,H)
  for(let k=0;k<4;k++){
   c.strokeStyle=['#453224','#b19770','#453323','#7c593d'][k];c.lineWidth=[6,3,1.5,3][k]
   c.strokeRect(4+k*5,4+k*5,W-8-k*10,H-8-k*10)
  }
  for(let i=0;i<9;i++)for(let j=0;j<11;j++){
   c.save();c.translate(32.5+22*i,30.5+22*j);c.rotate(pi*.25)
   c.fillStyle='#5b3f28';c.fillRect(-7.3,-7.3,14.6,14.6)
   c.fillStyle='#d1b484';c.fillRect(-4.2,-4.2,8.4,8.4);c.fillStyle='#392c20';c.fillRect(-2,-2,4,4)
   c.restore()
  }
  for(let i=0;i<H;i+=2){c.fillStyle=i%4?'#2e281936':'#dac9a44e';c.fillRect(0,i,W,1)}
 })
 f.flat(x,.009,z,w,d,plum?0xdb9b91:0xfffafa,M.SIGN,pattern)
 if(l===2)for(let s of [-1,1])for(let i=0;i<45;i++)f.flat(x+w*((i+.5)/45-.5),.007,z+s*(d/2+.031),w/45-.011,.081,0xcea777,M.FABRIC)
}
export function shade(f,y,z,l,size=.426){
 const pole=0x563a26
 f.pole(0,z,y+size*.785,2.747-y-size*.785,.009,pole,M.METAL,.009,6)
 const curve=[[0,1],[.117,.965],[.39,.585],[.646,.29],[.924,.083]]
 for(let i=1;i<curve.length;i++){
  const [Y,w]=curve[i-1],[H,W]=curve[i]
  f.pole(0,z,y+Y*size,size*(H-Y),w*size,0x7a4c29,M.FABRIC,W*size,l?23:10,false)
  if(l===2)for(let j=0;j<28;j++){
   const a=TAU*(j+.5)/28,b=a+.064
   f.pipe([cos(a)*(w*size+.003),y+Y*size,z+sin(a)*(w*size+.003)],[cos(b)*(W*size+.003),y+H*size,z+sin(b)*(W*size+.003)],.005,0xb17e4b,M.PLANK,.004,4,false)
  }
 }
 f.pole(0,z,y,.017,size*1.009,0x805433,M.PLANK,size,18,false)
 f.ball(0,y+.027,z,.042,0xffc787,M.GLOW,.077,.042,9)
 if(l)f.pole(0,z,y+.018,.007,size*.621,0xffd69f,M.GLOW,size*.911,22)
}

function fabricWall(f,l){
 const w=2.598,ink=0x597457,m=0xb3c5a0
 f.box(0,1.295,-.24,w,2.586,.095,0x374e36,M.PLANK)
 for(let s of [-1,1]){
  f.box(1.251*s,1.29,-.039,.104,2.58,.529,green,M.PLANK)
  f.box(s*1.255,1.275,.243,.162,2.549,.052,0x76936f,M.PLANK)
 }
 f.box(0,2.308,.192,w,.515,.075,ink,M.PLANK)
 f.box(0,2.613,.015,w+.142,.119,.644,green,M.PLANK)
 f.box(0,2.675,.018,w+.203,.043,.709,m,M.PLANK)
 f.box(0,.075,.032,w,.149,.55,green,M.PLANK)
 if(!l)return
 for(let y of [2.081,2.54])f.box(0,y,.246,w,.037,.052,m,M.PLANK)
 for(let s of [-1,1]){
  f.ring(.824*s,2.116,.262,.377,.377,.021,m,M.PLANK,14,s>0?0:pi/2,s>0?pi/2:pi)
  f.disk(.836*s,2.124,.269,.067,.067,0xa6b696)
  f.disk(.836*s,2.124,.27,.041,.041,green)
  for(let j=0;j<=7;j++){
   const a=j*pi/14
   f.pipe([.834*s,2.115,.251],[s*(.834+.374*cos(a)),2.115+.374*sin(a),.251],.007,m,M.PLANK,.007,4)
  }
  f.box(1.972*s,.487,-.005,.942,.978,.573,dark,M.PLANK)
  f.box(1.972*s,.997,-.003,.998,.064,.604,oak,M.PLANK)
  f.disk(s*1.945,1.543,-.256,.309,.348,brass,0,22)
  f.disk(s*1.945,1.543,-.247,.273,.304,0xaab0a3,M.GLASS,22)
  if(l===2){
   for(let j of [-1,1]){
    const x=s*1.972+.22*j
    f.box(x,.492,.294,.409,.824,.043,0x93613c,M.PLANK)
    f.front(x,.493,.321,.328,.735,dark,M.PLANK)
    f.ball(s*1.972+.071*j,.802,.349,.023,brass,M.METAL)
   }
   crock(f,2.201*s,1.029,.017,.122,.225,cream,l)
   sprig(f,1.691*s,1.03,.017,l,.535)
  }
 }
 for(let i=0;i<26;i++)f.box((i-12.5)*.064,2.314,.248,.011,.411,.014,m,M.PLANK)
 f.pipe([-1.19,2.012,.086],[1.19,2.012,.086],.013,brass,M.METAL)
 const r=rng(7)
 const tones=[0xe2cf9b,0x824936,0xcc9762,0x8e4c57,0xffdfc8,0xac7c74,0x93a284,0xaf1e39,0x7d3040,0x515b4b,0x87754b,0x784b34,0x7c3e34,0x5a4860,0xe3d4b7,0x263f5a]
 for(let i=0;i<34;i++){
  const x=(i-16.5)*.069,c=r.pick(tones),a=r.b(.137,.373)
  const q=f.sub(x,.064)
  // The bolt is gathered at the clip, then flares and folds at the hem.
  const uv=i%4!==1&&l===2?cloth(i%5):null
  const p=(k,h)=>{
   const t=(k-2)/2,Z=k%2?.137:.08
   return q.p(t*(.052-h*.022)+(1-h)*.018*sin(i),a+h*(1.978-a),Z-.041*h+.013*cos(i*3+k))
  }
  for(let k=0;k<4;k++){
   const start=.076*i%.7+k*.028
   const v=uv?[uv[0]+(uv[2]-uv[0])*start,uv[1],uv[0]+(uv[2]-uv[0])*(start+.028),uv[3]]:null
   q.b.quad(p(k,0),p(k+1,0),p(k+1,1),p(k,1),uv?0xfff5e6:c,uv?M.SIGN:M.FABRIC,null,v,[.61,.734,1,1])
  }
  if(l===2){
   q.ring(0,1.978,.088,.029,.041,.011,brass,M.METAL,9)
   q.ball(0,1.961,.108,.017,brass,M.METAL,.021,.018,6)
  }
 }
}

export function parlor(f,l,kind,w,d){
 switch(kind){
 case 'berry':sofa(f.sub(-.418,0,-pi/2),l,3,.868,true);break
 case 'floral':sofa(f.sub(0,0,pi),l,2,.735,false);break
 case 'slipper':checkedChair(f.sub(0,0,-.24),l);break
 case 'swatches':fabricWall(f.sub(0,0,-pi/2),l);break
 case 'corner':f.pole(0,0,.013,.549,.118,dark,M.PLANK,.262,11);sprig(f,0,.562,0,l,1.531);break
 case 'coffee':{
  const q=f.sub(0,0,-pi/2);turnedTable(q,l,d-.04,w-.018,.406)
  q.box(.078,.426,.035,.31,.04,.256,0x4f3532,M.FABRIC)
  q.box(.054,.461,.026,.289,.033,.238,cream,M.MATTE)
  sprig(q,.035,.477,.026,l,.94)
  shade(f,1.976,0,l,.437)
  break
 }
 case 'side':
  f.pole(0,0,.443,.029,.212,oak,M.PLANK,.21,11)
  for(let i=0;i<8;i++){
   const a=pi*i/4
   f.pipe([.172*cos(a),.01,.172*sin(a)],[.137*cos(a),.449,.137*sin(a)],.014,oak,M.PLANK)
  }
  crock(f,0,.477,0,.113,.141,cream,l);break
 }
}
