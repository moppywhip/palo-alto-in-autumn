import {historic} from "./bryant.js"
import {T,Frame,Batch,edge,segment,unit,sub,normal,up,down} from './mesh.js'
import {M,pi,TAU,cos,sin,hypot,atan2,abs,max,min,clamp,floor,round,rng,mix,tint,blend,cream,coal,gold,rail,brick} from './palette.js'
import {sign,pic,textFit}from './atlas.js'
import {upperWindow}from './shop.js'
import {greens,blooms,bush,tuft,pots,bed,mailbox,fence} from './garden.js'
const paint=[0xb6ad96,0xd1d0b8,0x73837b,0x9dada5,0xe1cd9b,0xdcd5bf,0xb6c5be,0xdcd8cc,0xc0805e,0xe8dcc1,0xa0ac96,0x819792,0xc6b590,0x8c7b69,0x7a8384,0xaab4ad,0xddceb8]
const timber=[0x735347,0x885f43,0x62463c,0x806347,0x714c38,0x66493b,0x896149]
const roofs=[0x62504a,0x574b46,0x6e5545,0x6f6562,0x4a4c4d,0x524948,0x635244,0x845e4a,0x50514d,0x634e45,0x805344]
const terracotta=[0xab4f2f,0xb75c3d,0xb66344,0x98533d]
const doors=[0x853925,0x35504a,0x61402d,0x383f46,0x6a2924,0x46493c,0x304939,0x643d32]
const offwhite=0xf2ebd5
export function gable(f,w,d,y,h,c,side,trim,level=1,material=M.ROOF,hip=0,sideMat=M.CLAP,over=.4){
 const b=f.b,X=w/2,Z=d/2,l=X+over,g=Z+over
 const Y=y+h,Y1=y-.06
 const cut=min(g*.982,hip)
 const left=f.p(0,Y,g-cut),right=f.p(0,Y,-g+cut)
 for(let s of [-1,1]){
  let A=f.p(s*l,Y1,g),B=f.p(s*l,Y1,-g)
  let G1=material===M.TILE?2.27:2.771,G2=material===M.TILE?2.53:3.025
  let n=unit(s*f.u*h,l,s*f.v*h)
  // Front-to-back ridge, continuous tile coordinates even at hipped corners
  b.tri(A,B,right,c,material,n,[0,0,d/G1,0,(d-cut)/G1,hypot(h,l)/G2])
  b.tri(A,right,left,c,material,n,[0,0,(d-cut)/G1,hypot(h,l)/G2,cut/G1,hypot(h,l)/G2])
  if(hip>.04){
   let p0=f.p(-l,Y1,s*g),p1=f.p(l,Y1,s*g),p2=s===1?left:right
   b.tri(p0,p1,p2,tint(c,.95),material,unit(-s*f.v*h,cut,s*f.u*h),[0,0,2*l/G1,0,l/G1,hypot(h,cut)/G2])
   if(level>=1&&material===M.TILE){
    for(let q of [-1,1])f.pipe([0,Y,s*(g-cut)],[q*l,Y1,s*g],.085,tint(c,1.16),M.TILE,.093,6,false)
   }
  }else{
   const q=f.sub(0,s*Z,s<0?pi:0)
   const p=q.p(0,Y,0),v=q.p(-l,y-.08,0),u=q.p(l,y-.08,0)
   b.tri(v,u,p,side,sideMat,[-q.v,0,q.u],[0,0,w/2.3,0,w/4.6,h/2.3])
   if(level>=1){
    for(let k of [-1,1])q.beam([0,Y,over*.94],[k*l,Y1,over*.94],.157,.173,trim)
    q.box(0,y-.061,.073,w+.25,.122,.152,trim,M.PLANK,61)
    if(level===2&&w>4&&h>1.26){
     if(h>2.2&&w>6){
      q.front(0,y+h*.393,.063,w*.178,h*.42,trim)
      q.front(0,y+h*.393,.075,w*.15,h*.36,0xb5b9b5,M.WINDOW,[0,0,1,1])
      q.front(0,y+h*.393,.09,.064,h*.4,trim)
      q.front(0,y+h*.39,.094,w*.169,.056,trim)
     }else{
      q.front(0,y+h*.406,.031,.73,.414,trim)
      for(let i=0;i<4;i++)q.front(0,y+h*.406+i*.075-.11,.051,.59,.042,tint(side,.56))
     }
    }
   }
  }
  if(level>=1)f.box(s*l,y-.133,0,.152,.193,g*2,trim,M.PLANK,63)
 }
 f.flat(0,y-.141,0,l*2,g*2,tint(trim,.73),M.PLANK,null,.81)
 if(level>=1)f.box(0,Y-.015,0,.178,.134,(g-cut)*2+.116,tint(c,1.12),material)
}
export function hip(f,w,d,y,h,c,trim,lod,mat=M.TILE){
 if(w>d){f=f.sub(0,0,pi/2);[w,d]=[d,w]}
 gable(f,w,d,y,h,c,c,trim,lod,mat,w*.493,M.STUCCO,.398)
}
export function door(f,wood,trim,level,step=.71,span=1.12){
 f.box(0,step+1.111,.079,span+.256,2.245,.202,trim,M.PLANK,29)
 f.front(0,step+1.045,.196,span,2.096,wood,M.PLANK)
 const major=tint(wood,1.39)
 f.front(0,step+1.523,.21,span*.746,.791,major)
 f.front(0,step+1.524,.22,span*.695,.757,0x96a1ac,M.WINDOW,[0,0,1,1])
 if(level===2){
  for(let s of [-1,1]){
   f.front(s*span*.183,step+.586,.21,span*.326,.801,major)
   f.front(s*span*.183,step+.583,.214,span*.283,.76,wood,M.PLANK)
   f.front(s*span*.126,step+1.53,.235,.033,.789,wood)
   f.front(0,step+1.526+s*.135,.239,span*.742,.036,wood)
  }
  f.ball(span*.371,step+1.05,.257,.065,gold,M.METAL)
  f.box(span*.456+.374,step+1.876,.19,.188,.399,.185,coal,M.METAL)
  f.box(span*.456+.374,step+1.871,.23,.172,.272,.186,0xffd994,M.GLOW)
  f.pole(span*.456+.374,.21,step+2.039,.162,.179,coal,M.METAL,.019,5)
 }
}
function porch(f,width,y,d,s,k,c,trim,wood,roof,level,mat,r){
 let wide=width>4.4,split=width>=7.86
 let W=width*.5,A=d-.24
 const base=mat===M.TILE?0xb59871:r.pick([0x926042,0x935a48,0x9f805d,trim])
 f.box(0,(y+.13)*.5,d*.48,width,y-.111,d*.999,base,M.BRICK,29)
 f.box(0,y,d*.5,width+.236,.141,d+.151,tint(trim,.87),M.PLANK,31)
 const steps=max(2,round((y-.11)/.167))
 for(let j=0;j<steps;j++){
  let h=(j+1)/steps*(y-.114),depth=(steps-j)*.329
  f.box(0,.116+h*.5,d+depth/2,1.86,h,depth,0xa59c8d,M.CONCRETE,29)
  f.box(0,.129+h,d+depth-.151,1.971,.079,.403,tint(trim,.86),M.PLANK,29)
 }
 let cap=y+2.702
 if(wood===0x6a2924)cap+=.1
 f.box(0,cap-.031,d*.462,width+.132,.218,d+.224,trim,M.PLANK)
 if(k===1||k===2){
  gable(f.sub(0,d*.438),width+.193,d*1.142,cap+.107,(width*.155+.22),roof,c,trim,level,mat,0,M.SHAKE,.27)
 }else{
  let D=d+.315,B=cap+.114
  f.b.quad(f.p(-W-.27,B,D),f.p(W+.27,B,D),f.p(W+.27,B+.69,-.237),f.p(-W-.27,B+.69,-.237),roof,mat)
  for(let q of [-1,1])f.b.tri(f.p(q*(W+.27),B,D),f.p(q*(W+.27),B+.69,-.23),f.p(q*(W+.27),B,-.23),trim)
  f.box(0,B-.088,D,width+.608,.184,.141,trim)
 }
 let posts=split?[-W+.197,-1.255,1.255,W-.197]:[-W+.211,W-.211]
 for(let x of posts){
  let th=k===0?.193:.254
  f.box(x,y+.479,A,.353,.902,.332,base,M.BRICK)
  f.box(x,y+.964,A,.421,.089,.392,trim,M.STONE)
  if(k===0)f.pole(x,A,y+.946,1.683,.136,trim,M.STONE,.103,8)
  else f.box(x,y+1.79,A,th,1.682,th,trim,M.PLANK)
  f.box(x,cap-.195,A,.335,.157,.337,trim)
  if(level===2&&k!==0)for(let q of [-1,1]){
   if(abs(x)>.92*W-.15&&x*q>0)continue
   f.beam([x,cap-.62,A],[x+.443*q,cap-.148,A],.092,.103,trim)
  }
 }
 if(wide)for(let q of [-1,1]){
  const l=W-1.235
  f.box(q*(l/2+1.04),y+.841,A,l,.113,.112,trim,M.PLANK)
  f.box(q*(l/2+1.04),y+.17,A,l,.098,.102,trim,M.PLANK)
  f.box(q*1.056,y+.449,A,.154,.897,.176,trim)
  if(level===2){
   for(let j=0;j<l-.08;j+=.184)f.box(q*(1.14+j),y+.517,A,.05,.722,.051,trim)
   f.beam([q*1.03,y+.83,A],[q*1.03,.886,d+steps*.327],.071,.088,trim)
   f.box(q*1.03,.507,d+steps*.327,.126,.849,.13,trim)
  }
 }
 if(level===2&&width>3.87)pots(f,-W+.531,A-.51,r,2,.79,r.pick(blooms),y+.074)
}
function garage(f,w,h,style,side,trim,level){
 let W=min(5.2,w-.57)
 if(W<1)return
 f.front(0,1.243,.04,W+.252,2.227,trim)
 f.front(0,1.205,.058,W,2.13,style?0x72836b:tint(side,.887),M.PLANK)
 if(level===2){
  for(let i=-1;i<=1;i+=2){
   f.beam([i*W*.463,.212,.089],[i*.08,1.674,.089],.075,.058,trim)
   f.box(i*W*.251,1.936,.092,W*.36,.357,.048,0x526067,M.GLASS,29)
   f.box(i*W*.247,1.925,.135,.043,.371,.041,trim)
  }
  f.front(0,1.22,.118,.076,2.13,trim)
 }
}
export function house(b,record,level,nav=null){
 const [id,kind,h,rise,p,iz,ds,visible,tag,plan]=record
 if(historic[id])return historic[id](b,record,level,nav)
 if(tag==='addison')return landmarkHouse(b,level,nav)
 if(tag==='garage')return historicGarage(b,level)
 const r=rng(id*17.075+13),other=kind===5,apt=kind===1
 const spanish=!other&&r()<.131
 const shingle=!spanish&&!other&&r()<.347
 let style=spanish?3:shingle?1:r.pick([0,0,1,2])
 let color=tag==='addison'?0xd1ceb9:tag==='garage'?0xd1ceaa:spanish?r.pick([0xe8dabd,0xf7e4bc,0xe7b792]):shingle?r.pick(timber):r.pick(paint)
 let trim=tag?0xf8efde:spanish?0x784533:r.pick([0xe9e6d9,0xf3ecd6,0xd2c9b5,0xe6e4d8,0xdad9c5,0xe8dec7,0x594639])
 let roof=spanish?r.pick(terracotta):r.pick(roofs),wood=r.pick(doors)
 if(tag==='garage'){roof=0x635c54;trim=0xf2e6ca}
 const mat=spanish?M.STUCCO:shingle?M.SHAKE:M.CLAP
 const roofmat=spanish?M.TILE:M.ROOF
 const base=other?.19:spanish?.364:r.b(.45,.8)
 const steps=other?1:max(1,Math.round((h-base)/3.04))
 const story=(h-base)/steps,near=level===2,mid=level>0
 const front=edge(p,iz),frame=new Frame(b,front.cx,front.cz,front.a)
 const canPorch=!other&&!apt&&ds>4.2&&ds<25&&front.w>2.16
 const depth=min(r.b(1.7,2.47),max(1,ds-3.31))
 const porchW=tag==='addison'?6.1:min(front.w-.149,max(2.26,front.w*r.b(.42,.968)))
 if(nav){
  if(canPorch)nav.rect(frame,0,depth/2,porchW,depth,.112)
  if(ds>3.6&&ds<23){
   const f=frame,d=ds-1.47,r=rng(id*66.3)
   r()
   let fenced=r()<.22
   if(r()<.57&&d>6&&front.w>4.85)nav.post(f,1.276,d-1.81,.19)
   if(fenced&&d>5.97&&front.w>=4.51)for(let s of [-1,1]){
    let w=min(6,front.w*.5-1.098)
    nav.rect(f,s*(w*.5+1.115),d-2.448,w+.348,.12,.045)
   }
   if(tag==='addison')nav.rect(frame,-2.74,4.974,.79,.49)
  }
  return
 }
 const muted=r.pick([0xaab2ad,0xb0b5b4,0xc1c0b5,0xa4b7be])
 const hipRoof=spanish||r()<.279||apt
 const shutters=!shingle&&!spanish&&r()<.456
 const upper=shingle&&r()<.73?tint(color,.847):color
 const edger=r()<.6?trim:wood
 b.poly([p],h-.006,roof,roofmat)
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),W=e.w,active=i===iz
  if(W<.065)continue
  const f=new Frame(b,e.cx,e.cz,e.a)
  f.front(0,(h+base)/2,0,W,h-base,color,mat,null,[.845,.845,1,1])
  f.front(0,base*.5,0,W,base,0x87776a,M.STONE)
  if(other){
   if(mid&&active)garage(f,W,h,tag==='garage',color,trim,level)
   else if(mid&&W>4)upperWindow(f,0,1.5,1,.76,trim,0,1)
   continue
  }
  const street=active||visible.includes(i)
  if(W<.5||(!street&&!mid))continue
  let l=street?level:level<2?0:1
  f.box(0,h-.111,.088,W+.029,.213,.238,trim,M.PLANK,61)
  if(l>0){
   f.box(0,base+.011,.053,W+.047,.139,.161,tint(trim,.87),M.PLANK,29)
   for(let q of [-1,1])f.box(q*(W/2-.055),(h+base)/2,.064,.119,h-base,.138,trim,M.PLANK,29)
   if(steps>1)f.box(0,base+story,.067,W,.122,.185,tint(trim,.94),M.PLANK,29)
  }
  if(W<1.6)continue
  let cols=max(1,round((W-.16)/2.63)),dx=(W-.41)/cols
  for(let j=0;j<steps;j++){
   let y=base+story*(j+.49)
   let count=cols
   if(active&&j===0&&count%2===0)count++
   dx=(W-.344)/count
   let width=min(1.923,max(.57,dx*.596)),H=min(story*.547,1.847)
   for(let k=0;k<count;k++){
    let x=(k-(count-1)*.5)*dx
    if(j===0&&active&&abs(x)<.871)continue
    if(active&&j===1&&canPorch&&abs(x)<porchW*.45&&style>0&&style!==3)continue
    if(width<.572||!street&&W<2.6)continue
    upperWindow(f,x,y,width,H,trim,spanish&&j===0?2:style===1?0:1,l,muted)
    if(shutters&&l===2&&dx-width>.933)for(let s of [-1,1]){
     let xt=x+s*(width*.5+.306)
     f.box(xt,y,.049,.367,H+.125,.114,wood,M.PLANK,29)
     for(let a=-4;a<=4;a++)f.front(xt,y+.149*a,.109,.285,.025,tint(wood,1.32))
    }
    if(l===2&&style===0&&width>1.5&&j===1){
     f.box(x,y-H*.5,.245,width,.188,.343,wood,M.PLANK)
     for(let k=0;k<4;k++)f.b.spray(f.p(x+(k-1.5)*width*.239,y-H*.5+.205,.274),f.a,-.2,width*.391,.318,-.09,0xbb5c36,k%2===0?M.FLOWER:M.SHRUB,up,.916)
    }
   }
  }
 }
 if(plan){
  let [angle,...rects]=plan
  rects.forEach(([x,z,w,d],idx)=>{
   let f=new Frame(b,x,z,angle),useHip=hipRoof
   if((w>d*1.24&&idx===0)||idx>0&&w>d){f=f.sub(0,0,pi/2);[w,d]=[d,w]}
   const lift=(idx===0?1:.74),top=h+.05-.059*idx
   const H=clamp(max(rise*.84,min(3.42,w*.251))*lift,.514,min(w*.453,max(1.1,rise*1.22)))
   const hi=useHip?min(w*.479,d*.416):0
   gable(f,w,d,top,H,roof,upper,trim,mid?level:0,roofmat,hi,mat,spanish?.47:shingle?.626:.428)
   if(!idx&&near&&!other&&!apt&&w>6&&r()<.82){
    let X=w*.307,Z=-d*.249
    f.box(X,h+H*.578,Z,.71,H*1.385,.88,spanish?color:r.pick([0x935443,0x994f39,0x7b5041]),spanish?M.STUCCO:M.BRICK)
    f.box(X,h+H*1.262,Z,.822,.146,.98,0xc5ad91)
    f.box(X,h+H*1.34,Z,.437,.211,.569,0x864631)
   }
  })
 }
 if(other){
  if(tag==='garage'){
   frame.flat(0,.143,13.592,3.21,27.052,0xb3a592,M.GRAVEL)
   for(let x of [-1,1])frame.flat(x*.908,.162,13.612,.495,27.09,0xbeb7a8,M.CONCRETE)
  }
  return
 }
 if(front.w>1.74&&mid){
  door(frame,wood,trim,level,base)
  if(canPorch)porch(frame,porchW,base,depth,steps,style,color,trim,wood,roof,level,roofmat,r)
  else if(ds>2){
   frame.box(0,.196,.608,1.979,.284,1.301,0xa2947a,M.CONCRETE)
   frame.box(0,.37,.423,1.849,.19,.904,0xa99983,M.CONCRETE)
   if(base>.615)frame.box(0,.541,.24,1.807,.154,.539,0xa59778,M.CONCRETE)
  }
 }
 if(ds>3.6&&ds<23&&mid){
  const f=frame,d=ds-1.47,lw=apt?1.94:1.4,r=rng(id*66.3)
  let woodFence=r.pick([0x897055,0xc7b9a0,0xe5dbbe,0xc2bc9e,0xbbb6a6]),fenced=r()<.22
  f.flat(0,.126,d*.5,lw,d,0xc7bfb0,M.CONCRETE)
  if(near){
   if(r()<.57&&d>6&&front.w>4.85)mailbox(f,1.276,d-1.99,r.pick([0x775e45,trim,woodFence]))
   for(let s of [-1,1]){
    if(front.w>=4.51){
     let w=min(6,front.w*.5-1.098),x=s*(w*.5+1.115)
     let D=canPorch&&porchW>front.w*.53?depth+.735:1.012
     if(D<d-1.6)bed(f,x,.129,D,w,1.093,level,r,r.pick(blooms))
     if(d>6.92&&r()<.7)bed(f,x,.127,d-3.34,w,.794,level,r,r()<.42?r.pick(blooms):0)
     if(fenced&&d>5.97)fence(f.sub(x,d-2.448),w+.348,0,woodFence,r,level,.84)
    }
    if(d>8&&r()<.68)for(let j=0;j<3;j++)tuft(f,s*1.075,.123,d-3.234-j*.59,.68,r.b(.24,.62),r.pick(greens),r)
   }
  }
  if(tag==='addison')addison(f,level)
 }
}
function addison(f,level){
 const q=f.sub(-2.74,4.974)
 q.box(0,.715,0,.737,1.22,.415,0xa29880,M.STONE)
 q.box(0,1.334,0,.818,.141,.474,0xb5a784,M.STONE)
 q.front(0,.869,.211,.615,.746,0x6a4a2b)
 sign(q,0,1.047,.223,.552,.107,'BIRTHPLACE',cream,'Fraunces',560,4)
 sign(q,0,.943,.223,.541,.087,'OF SILICON VALLEY',cream,'Fraunces',510,2)
 sign(q,0,.762,.221,.426,.145,'1939',gold,'Fraunces',650,5)
 for(let k=0;k<4;k++)q.front(0,.646-k*.032,.224,.434,.006,0xe7c387)
 let r=rng(751);for(let j=0;j<4;j++)bush(f,5.38,.144,1.2+j*1.29,.878,1.15,0x50613f,r,level)
}

// The low eyebrow of the porch, hipped dormer, window boxes and board-and-batten
// doors distinguish the cluster of shingled buildings at 367 Addison.
function landmarkHouse(b,level,nav){
 const f=new Frame(b,302.85,689.05),r=rng(367)
 const cedar=0x9c6341,green=0x315c4c,edge=0x48725f,putty=0xe9dec0,roof=0x5d4940
 if(nav){
  nav.rect(f,1.51,1.042,7.63,2.096)
  nav.rect(f,-4.26,4.78,.839,.474)
  return
 }
 f.box(0,2.126,-7.35,10.7,4.17,14.7,cedar,M.SHAKE,31,[.74,.74,1,1])
 f.box(0,.411,-7.35,10.82,.662,14.82,0x806255,M.BRICK,31)
 f.box(0,4.15,-7.35,11.42,.262,15.27,green,M.PLANK)
 f.box(0,4.268,-7.35,11.71,.119,15.56,edge,M.PLANK)
 hip(f.sub(0,-7.35),10.93,14.92,4.37,4.22,roof,green,level,M.ROOF)
 f.box(-3.635,6.21,-8.65,.798,3.124,1.123,0x91593e,M.BRICK)
 f.box(-3.635,7.76,-8.65,.89,.172,1.28,0xba7853,M.BRICK)
 const dorm=f.sub(.221,-2.62)
 dorm.box(0,5.476,0,4.529,2.324,3.876,cedar,M.SHAKE)
 dorm.box(0,6.644,0,5.155,.207,4.513,green,M.PLANK)
 hip(dorm,4.651,3.969,6.793,1.299,roof,green,level,M.ROOF)
 for(let q of [-1,1]){
  const side=f.sub(5.35*q,-7.35,-q*pi/2)
  for(let i of [-5,-2.1,1.2,4.87])upperWindow(side,i,2.351,1.425,1.993,green,0,level)
  const d=side.sub(0,-2.511)
  d.box(0,5.351,0,4.672,2.306,3.85,cedar,M.SHAKE)
  hip(d,4.737,4.084,6.551,1.289,roof,green,level,M.ROOF)
  for(let x of [-.92,.92])upperWindow(d.sub(0,1.928),x,5.466,1.37,1.226,green,0,level)
 }
 for(let i=-1;i<=1;i++)upperWindow(dorm.sub(0,1.944),i*1.157,5.621,.987,1.19,green,0,level,0xded1b2)
 for(let i of [-1,0,1])upperWindow(f,-3.599+i*.843,2.417,.739,1.745,green,0,level)
 for(let i of [-1,0,1])upperWindow(f,2.981+i*.957,2.42,.867,1.64,green,0,level)
 door(f.sub(-.734,0),0x543a26,green,level,.752,1.16)
 if(level<1)return
 dorm.box(0,4.841,2.091,3.994,.263,.453,green,M.PLANK)
 dorm.box(0,4.985,2.091,4.067,.076,.54,edge,M.PLANK)
 for(let j=-11;j<=11;j++)dorm.box(.168*j,4.84,2.32,.096,.201,.057,edge)
 f.box(-3.599,1.49,.188,2.883,.292,.455,green,M.PLANK)
 for(let j=0;j<8;j++)bush(f,-4.87+j*.363,1.596,.284,.285,.243,r.pick(greens),r,level,r.pick(blooms))
 f.box(1.491,.419,1.041,7.648,.648,2.087,cedar,M.SHAKE)
 f.box(1.491,.712,1.041,7.714,.1,2.172,green,M.PLANK)
 f.box(1.491,3.842,1.035,7.978,.231,2.526,green,M.PLANK)
 hip(f.sub(1.495,1.021),7.521,1.872,4.016,.775,roof,green,level,M.ROOF)
 for(let x of [-2.105,.645,4.971]){
  f.box(x,.988,1.821,.386,.503,.395,green,M.PLANK)
  f.pole(x,1.821,1.184,2.486,.154,putty,M.PLANK,.133,12)
  for(let y of [1.239,3.556])f.pole(x,1.821,y,.088,.19,putty,M.PLANK,.199,12)
  f.box(x,3.676,1.821,.43,.129,.413,putty,M.PLANK)
 }
 f.box(2.71,1.537,1.832,4.376,.086,.129,green,M.PLANK)
 for(let j=0;j<22;j++)f.box(.869+j*.185,1.132,1.823,.077,.809,.079,green,M.PLANK)
 for(let i=0;i<4;i++)f.box(-.739,.195+.15*i,2.819-.268*i,1.985,.153,.485,0xc2b6a1,M.CONCRETE)
 for(let i of [-1,1]){
  f.box(-.723+i*1.114,.789,2.447,.396,1.27,1.143,cedar,M.SHAKE)
  f.box(-.723+i*1.114,1.463,2.447,.464,.126,1.207,green,M.PLANK)
 }
 sign(f,-.746,3.848,2.32,.811,.184,'367',cream,'Fraunces',630,6)
 f.flat(-.726,.138,5.19,1.939,4.534,0xe0cdb2,M.CONCRETE)
 for(let x of [-3.863,2.811]){
  bed(f,x,.128,2.751,x<0?2.25:4.35,.887,level,r,0xeaca81)
  for(let i=0;i<5;i++)bush(f,x+r.b(-1,1),.119,3.524,.534,r.b(.556,.964),r.pick(greens),r,level,r.pick(blooms))
 }
 addison(f.sub(-1.52,-.194),level)
}
function historicGarage(b,l){
 const f=new Frame(b,295.9,669.8),trim=0x294c38,door=0x53744d,cedar=0x996240
 f.box(0,1.277,-3.3,4.6,2.449,6.6,cedar,M.SHAKE)
 gable(f.sub(0,-3.3),4.6,6.601,2.57,1.145,0x655143,cedar,trim,l,M.ROOF,0,M.SHAKE,.271)
 f.box(0,1.276,.098,3.952,2.31,.188,trim,M.PLANK)
 for(let d of [-1,1]){
  const t=f.sub(d*.924,.211)
  t.front(0,1.213,0,1.808,2.137,door,M.PLANK)
  for(let i of [-1,1])t.front(i*.84,1.215,.035,.135,2.117,trim)
  for(let y of [.211,1.446,2.216])t.front(0,y,.03,1.805,.128,trim)
  t.beam([-d*.789,.278,.042],[d*.777,1.37,.042],.131,.064,trim,M.PLANK)
  for(let j=-1;j<=1;j++)for(let k of [1.673,1.981])t.front(j*.496,k,.049,.452,.259,0x404937,M.GLASS)
  t.ball(-d*.685,1.156,.097,.043,0xc2aa65,M.METAL)
  f.box(d*2.247,1.322,.101,.146,2.592,.111,trim)
 }
 f.flat(0,.142,13.592,3.21,27.052,0xb8aa96,M.GRAVEL)
 for(let x of [-1,1])f.flat(x*.908,.164,13.612,.495,27.09,0xcbbca3,M.CONCRETE)
 if(l===2){
  let r=rng(174)
  for(let i=0;i<16;i++){
   bush(f,-1.897,.139,1.3+i*1.31,.51,r.b(.591,1.414),r.pick(greens),r,l)
   if(i<3)bush(f,1.81,.126,1.268+i*1.132,.619,1.019,r.pick(greens),r,l)
  }
 }
}
