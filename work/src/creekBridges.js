// Five decks with different bearings, profiles, barriers and underframes.
// Crossing coordinates run from Palo Alto towards the Menlo Park bank.
// The running rails, catenary and road markings continue on their own axes.
import {bridges,railroad} from './creekPlan.js'
import {Frame,up,down,unit} from './mesh.js'
import {M,min,max,hypot,sin,cos,TAU,pi,rng,tint,blend,round} from './palette.js'
const shell=0xb5afa0,iron=0x463932,brown=0x623e2b,rail=0x795036,oxide=0x8c5230,zinc=0x848681,dull=0x585849
const fenceLines=[
 [-168.21,-716.04,-168.38,-721.81],[-168.38,-721.81,-171.14,-730.61],
 [-164.88,-715.63,-164.22,-719.17],[-164.22,-719.17,-161.03,-723.38],
 [304.52,-723.83,300.44,-725.89],[300.44,-725.89,293.03,-728.27],
 [340.83,-731.71,346.07,-734.03],[346.07,-734.03,353.05,-735.61],
 [341.39,-728.17,347.48,-729.01],[347.48,-729.01,353.29,-730.37]
]
export function crossingWalls(g){
 for(let a of bridges){
  for(let s of [-1,1]){
   const t=(a.half-.061)*s
   g.wall(...a.point(.009,t),...a.point(a.length-.009,t),.093,1)
   g.barriers[g.barriers.length-1].creek=true
  }
 }
 for(let e of fenceLines){
  g.wall(...e,.051,1)
  g.barriers[g.barriers.length-1].creek=true
 }
}
function approachFence(b,a,l){
 for(let [x,z,X,Z] of fenceLines){
  if(hypot(x-a.cx,z-a.cz)>37)continue
  const f=new Frame(b,x,z,Math.atan2(Z-z,X-x)),w=hypot(X-x,Z-z),n=round(w/2.64)
  let c=a.kind==='alma'?0x486255:0x676858
  f.front(w/2,.935,0,w,1.578,c,M.FENCE,[0,0,w*.719,1.194])
  for(let i=0;i<=n;i++){
   const t=i*w/n
   f.pole(t,0,-.691,2.488,i?.039:.048,c,M.METAL)
   if(l){
    f.pole(t,0,1.786,.044,.051,c,M.METAL)
    f.pole(t,0,-.912,1.042,.137,shell,M.CONCRETE)
   }
  }
  f.pipe([0,1.739,0],[w,1.739,0],.029,c,M.METAL)
 }
}
function gusset(f,x,y,z,d,s,c,l){
 const a=f.p(x-d,y,z),b=f.p(x+d,y,z),q=f.p(x,y+.277*s,z)
 f.b.tri(a,b,q,c,M.METAL)
 if(l<2)return
 for(let u of [-.093,.093])f.pipe([x+u,y+.044*s,z-.009],[x+u,y+.044*s,z+.009],.017,zinc,M.METAL,.017,6)
}
function footbridge(b,a,l){
 const W=a.half,L=a.length,w=a.kind==='willow',panels=w?16:14
 const width=W-.151,f=a.frame(b),r=rng(w?736776:72612)
 const height=w?1.428:1.342,grade=t=>a.grade(t)
 approachFence(b,a,l)
 for(let i=0;i<panels;i++){
  const x=L*i/panels,X=L*(i+1)/panels,y=grade(x),Y=grade(X)
  const col=tint(w?0xbcaf98:0xa69d8d,r.b(.964,1.008))
  // A single edge per panel joins two adjoining crowns. Top and bottom
  // normals stay independent at the rolled lip under the tread.
  const A=(k,h=0)=>f.p(x,y+h,k),B=(k,h=0)=>f.p(X,Y+h,k)
  b.quad(A(W),B(W),B(-W),A(-W),col,M.CONCRETE,null,[x*.418,.05,X*.418,1.477])
  b.quad(A(-W,-.161),B(-W,-.161),B(W,-.161),A(W,-.161),0x787a6a,M.METAL)
  if(l){
   f.box(x,y-.274,0,.143,.245,W*2.055,iron,M.METAL)
   f.box(x,y-.397,0,.205,.046,W*2.077,rail,M.METAL)
   const v=i%2?-1:1
   f.beam([x,y-.368,-W*v],[X,Y-.368,W*v],.078,.082,brown,M.METAL)
   if(l===2){
    for(let k=0;k<15;k++){
     const t=x+(X-x)*(k+.5)/15,h=y+(Y-y)*(k+.5)/15
     f.box(t,h-.195,0,.065,.069,W*1.928,0x78786a,M.METAL,47)
    }
    f.box(x+.037,y+.001,0,.01,.006,2*width,0x6f6354)
   }
  }
  for(let sign of [-1,1]){
   const k=(W-.033)*sign,top=height-.062,h=r.b(.918,1.061)
   const beam=(z,u,p,d,color,v=u)=>f.beam([x,y+u,z],[X,Y+v,z],p,d,color,M.METAL)
   b.quad(A(k),B(k),B(k,-.189),A(k,-.189),iron,M.METAL)
   beam(k,-.194,.282,.215,tint(brown,h))
   beam(k,top,.178,.174,tint(rail,h))
   const u=i<panels/2
   beam(k,u?top:-.152,.123,.129,tint(brown,h),u?-.152:top)
   if(i===0)f.box(0,y+.524,k,.134,1.764,.183,brown,M.METAL)
   f.box(X,Y+height*.5-.167,k,.123,height+.364,.166,tint(brown,h),M.METAL)
   if(!l)continue
   // Welded inside rails stand clear of the truss webs. The rolling
   // handrail catches a narrow highlight at the height of a rider's hand.
   const a=width*sign,count=w?8:7
   for(let q=0;q<count;q++){
    const t=.118+q*(w?.132:.141)
    beam(a,t,w?.047:.044,.047,tint(q%3===1?0x573f32:0x6f4c39,h))
   }
   f.pipe([x,y+1.119,a],[X,Y+1.119,a],.036,tint(rail,h),M.METAL,.036,l===2?9:5,false)
   f.box(x,y+.586,a,.046,1.229,.051,brown,M.METAL)
   beam(a,.025,.058,.081,iron)
   if(l<2)continue
   const z=k+sign*.092
   gusset(f,X,Y-.026,z,.194,1,oxide,l)
   gusset(f,x,y+top-.071,z,.186,-1,oxide,l)
   beam(k,top+.091,.009,.159,tint(0x8c6649,h))
   for(let v of [.252,.811,1.119])f.box(x,y+v,(k+a)*.5,.063,.034,.167,zinc,M.METAL)
   if(i%2)f.box(x-.019,y+top,-sign*.089+k,.083,.043,.013,0xd9b973,M.MATTE)
  }
 }
 for(let s of [-1,1]){
  const K=s<0?0:L,H=grade(K)
  const q=f.sub(K,0,s<0?0:pi,H)
  q.box(.49,-2.159,0,1.31,3.779,W*2+.738,shell,M.CONCRETE)
  q.box(.448,-.32,0,1.391,.303,W*2+.784,0xccc7b9,M.CONCRETE)
  q.box(-.019,-.067,0,.075,.142,W*2+.131,0x685f52,M.METAL)
  for(let k of [-1,1]){
   const v=k*(W+.091)
   q.box(.217,-.094,v,.601,.456,.265,shell,M.CONCRETE)
   q.box(.242,.135,v,.467,.021,.225,iron,M.METAL)
   if(l)for(let e of [.125,.343])q.pole(e,v,.143,.048,.031,zinc,M.METAL,.031,6)
  }
 }
}


// Riveted through truss. Lattice between the built-up chords, paired
// angles around each vertical, portal struts above the energized wire.
function trainBridge(b,a,l){
 const f=a.frame(b),n=7,w=4.53,h=7.861,L=a.length,d=L/n
 const paint=0x898277,mill=0x5c574f,red=0x84573c,primer=0x706459
 const R=rng(199925)
 f.box(L*.5,-.293,0,L,.754,9.716,0x605b50,M.METAL)
 for(let k=-4;k<=4;k++)f.box(L*.5,-.853,k*1.062,L,.684,.316,0x51483d,M.METAL)
 for(let j=0;j<=n;j++){
  const x=j*d,Y=j===0||j===n?.516:h
  f.box(x,-.84,0,.413,.827,9.357,primer,M.METAL)
  if(j>0&&j<n){
   f.box(x,h,0,.239,.258,w*2,paint,M.METAL)
   if(j>1&&l)for(let s of [-1,1])f.beam([x-d,h-.143,-w*s],[x,h-.143,w*s],.079,.134,mill,M.METAL)
  }
  for(let s of [-1,1]){
   const z=s*w
   if(j<n){
    const X=x+d,H=j+1===n?.516:h
    const panel=(u,v,k,t,c,r=z)=>f.beam([x,u,r],[X,v,r],k,t,c,M.METAL)
    panel(Y,H,.259,.363,paint)
    panel(-.156,-.156,.478,.407,mill)
    panel(.061,.061,.073,.459,paint)
    if(j>0&&j<n-1){
     const u=j===2||j===4
     panel(u?h:.142,u?.142:h,.314,.271,mill)
     if(j===3)panel(h,.142,.185,.268,paint)
    }
    if(l){
     panel(Y+.174,H+.174,.094,.387,paint)
     panel(Y-.184,H-.184,.079,.378,primer)
     for(let i=0;i<10;i++){
      const k=i/10,r=(i+1)/10,v=(i%2?1:-1)*.169
      f.beam([x+k*d,Y+(H-Y)*k+v,z+s*.193],[x+r*d,Y+(H-Y)*r-v,z+s*.193],.048,.051,i%4?primer:red,M.METAL)
     }
    }
   }
   if(j>0&&j<n){
    for(let q of [-1,1])f.box(x+q*.147,h*.5,z,.071,h,.329,paint,M.METAL)
    f.box(x,h*.5,z,.288,h,.077,mill,M.METAL)
    f.beam([x,6.292,z],[x,h,z-1.567*s],.144,.185,paint,M.METAL)
    if(l===2)for(let k=0;k<=26;k++){
     const r=k%2===0?-1:1
     f.beam([x+.148*r,k*.293,z+s*.149],[x-.148*r,k*.293+.293,z+s*.149],.05,.041,R()<.38?red:mill,M.METAL)
    }
   }
   for(let y of j>0&&j<n?[.123,h-.168]:[.123]){
    const r=y<1?1:-1
    f.box(x,y,z,.869,.694,.494,paint,M.METAL)
    gusset(f,x,y+r*.23,z+.251*s,.406,r,primer,l)
    if(l!==2)continue
    for(let k of [-.347,-.224,.224,.347])for(let h of [-.229,-.087,.061,.222]){
     f.pipe([x+k,y+h,z+s*.24],[x+k,y+h,z+s*.269],.031,R()<.7?mill:red,M.METAL,.024,6)
    }
   }
  }
 }
 for(let u of [0,L]){
  const q=f.sub(u,0,u===0?0:pi)
  q.box(-.426,-2.12,0,2.064,3.812,10.64,0x8c8272,M.CONCRETE)
  q.box(.074,-.334,0,1.36,.519,10.84,shell,M.CONCRETE)
  for(let k of [-1,1])q.box(.205,-.035,k*4.51,.592,.094,.657,mill,M.METAL)
 }
}
function roadBridge(b,a,l){
 const f=a.frame(b),L=a.length,W=a.half,x=L/2,large=a.kind==='real'
 f.box(x,-.362,0,L,.689,2*W+.09,0xafa597,M.CONCRETE)
 const count=large?16:7
 for(let i=0;i<count;i++){
  let k=-W+(i+.5)*(2*W/count)
  f.box(x,-.861,k,L,.518,.481,0x928878,M.CONCRETE)
  f.box(x,-1.151,k,L,.132,.824,0x9d9183,M.CONCRETE)
 }
 for(let k of [-1,1]){
  const z=k*(W-.05)
  // Cast curb, continuous cap and closely spaced concrete mullions.
  f.box(x,.186,z,L,.481,.489,0xb5ab97,M.CONCRETE)
  f.box(x,1.151,z,L+.05,.213,.379,0xc7bfab,M.CONCRETE)
  f.box(x,-.712,z,L,.412,.462,0x9a9183,M.CONCRETE)
  const bays=large?8:10
  for(let i=0;i<=bays;i++){
   const u=L*i/bays
   f.box(u,.736,z,.362,1.096,.451,shell,M.CONCRETE)
   if(l)f.box(u,1.283,z,.396,.078,.462,0xcec7b5,M.CONCRETE)
   if(i===bays||!l)continue
   if(large)for(let j=1;j<=12;j++){
    f.box(u+L/bays*(j/13),.713,z,.146,.732,.217,0xbab19f,M.CONCRETE)
   }else for(let j=0;j<3;j++)f.box(u+L/bays*.5,.529+j*.203,z,L/bays,.096,.089,0x6c7874,M.METAL)
  }
  if(k<0)for(let h of [0,L])f.box(h,-2.551,0,1.09,4.8,W*2,0x857b6b,M.CONCRETE)
  if(l){
   f.pipe([.09,-.726,z+k*.291],[L-.09,-.726,z+k*.291],.079,0x6c675c,M.METAL)
   for(let i=1;i<L;i+=2.33)f.box(i,-.717,z+.254*k,.065,.203,.331,0x8c8173,M.METAL)
  }
 }
}
export function buildCrossing(b,a,l){
 if(a.road)roadBridge(b,a,l)
 else if(a===railroad)trainBridge(b,a,l)
 else footbridge(b,a,l)
}

