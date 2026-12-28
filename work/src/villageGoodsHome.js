// The dining table, pantry, glass lamps, rugs and bedding keep their own
// clearances. These displays follow the assortment at the Palo Alto shop.
import {M,pi,TAU,sin,cos,rng,round,tint,min} from './palette.js'
import {printView} from './peninsulaPrints.js'
import {sign} from './atlas.js'
import {chair} from './props.js'
import {cushion} from './upholstery.js'
import {dark,oak,cream,green,brass,shade,crock,turnedTable,sprig} from './villageParlor.js'

const blue=0x405665,wicker=0xb49768,rose=0xa15247,tea=0x8d9945,honey=0xd69942
const tones=[0x2a6054,honey,cream,rose,0xb3c690,0xcfa19b,0x8e3a45,0x35557c,0x639087,0x965847]
function lamp(f,l,y,r,c,k){
 const b=y+r*1.67,n=l===2?13:7
 f.pole(0,0,y,.037,r*.61,brass,M.METAL,r*.704,n)
 if(l===2){
  f.ball(0,y+r*.737,0,r*.63,c,M.MATTE,r*.707,r*.63,9)
  f.pole(0,0,y+r*1.28,r*.394,.019,brass,M.METAL,.019,6)
 }else f.pole(0,0,y,.374,.092,c,M.MATTE,.063,6)
 f.pole(0,0,b,r*1.217,r,k,M.FABRIC,r*.754,n)
 f.pole(0,0,b-.009,.013,r*.81,0xffdaa7,M.GLOW,r*.81,n)
 f.pole(0,0,b+.01,.016,r*1.006,0x946339,M.PLANK,r*1.005,n,false)
 if(l===2)f.ball(0,b+r*1.3,0,.019,brass,M.METAL)
}
function plates(f,x,y,z,c,r,l,ct){
 f.pole(x,z,y,.018*ct,r*.88,c,M.MATTE,r,9)
 if(l===2){
  for(let a=0;a<ct;a+=2)f.pole(x,z,y+a*.018,.01,r*1.009,0xe3c697,M.MATTE,r*1.011,9,false)
  f.pole(x,z,y+.018*ct+.002,.003,r*.756,cream,M.MATTE,r*.754,11)
 }
}
function setting(f,l){
 f.pole(0,0,0,.109,.395,dark,M.PLANK,.361,10)
 f.pole(0,0,.101,.55,.102,oak,M.PLANK,.238,12)
 f.pole(0,0,.651,.096,.574,dark,M.PLANK,.672,16)
 f.pole(0,0,.747,.053,.764,oak,M.PLANK,.772,26)
 for(let j=0;j<4;j++){
  let a=pi*(.5*j+.091),q=f.sub(0,0,a)
  const t=q.sub(0,-.827)
  chair(t,l,dark,dark)
  cushion(t,1,0,.485,.01,.413,.078,.419,0xffedde,4)
  if(l===2)cushion(t,1,0,.702,-.131,.393,.398,.101,0xfcf8e4,4,-.081)
  plates(q,0,.8,-.565,green,.151,l,2)
  q.pole(.187,-.465,.802,.139,.033,cream,M.MATTE,.041,7)
 }
 crock(f,0,.8,0,.222,.361,0x27534d,l)
 shade(f,1.973,0,l,.351)
}

function hutch(f,l,w,style,r){
 const n=round(w/1.583),len=(w-.088)/n,c=[dark,0x827553,0x9b6847,green][style]
 f.box(0,1.137,-.227,w-.038,2.264,.079,c,M.PLANK)
 f.box(0,2.278,0,w,.093,.584,c,M.PLANK)
 f.box(0,.363,.01,w-.08,.727,.563,tint(c,.89),M.PLANK)
 f.box(0,.759,0,w-.014,.071,.624,oak,M.PLANK)
 for(let i=0;i<=n;i++)f.box(len*(i-n*.5),1.48,.016,.067,1.523,.451,c,M.PLANK)
 for(let i=0;i<n;i++){
  let q=f.sub(len*(i-n*.5+.5),0)
  for(let s of [-1,1]){
   let x=s*(len*.25-.009)
   q.box(x,.389,.299,len*.5-.036,.623,.039,c,M.PLANK)
   q.front(x,.386,.321,len*.5-.149,.472,tint(c,1.178),M.PLANK)
   q.ball(s*.072,.586,.333,.021,brass,M.METAL)
  }
  if(style===1&&i===1){
   q.box(0,1.54,-.148,1.208,1.221,.122,oak,M.PLANK)
   q.front(0,1.54,-.081,1.153,1.162,cream,M.FABRIC)
   q.front(0,1.54,-.075,1.024,1.044,0xf4ede1,M.SIGN,printView(5,'tall'))
   lamp(q.sub(.578,.082),l,.795,.163,tea,cream)
   crock(q,-.534,.796,.079,.158,.272,cream,l)
  }
  if(style===0&&i===0){
   const x=-w/2+.39
   f.box(x,1.674,.109,.047,.363,.146,brass,M.METAL)
   for(let j=0;j<2;j++)f.disk(x,1.75,.19+j*.012,.171-j*.018,.171-j*.018,j?cream:brass,M.MATTE,18)
   f.ring(x,1.75,.207,.113,.113,.01,blue,M.MATTE,22,0,TAU)
   f.disk(x,1.75,.21,.033,.033,blue,M.MATTE,12)
  }
  for(let j=0;j<4;j++){
   let y=.795+j*.369
   if(j&&!(style===1&&i===1))q.box(0,y-.022,.017,len-.019,.044,.44,oak,M.PLANK)
   if(style===1&&i===1)continue
   for(let v=0;v<3;v++){
    if(style===0&&i===0&&v===0&&j===2)continue
    const x=len*(v-1)*.309,color=r.pick(tones),a=(i*3+j*2+v+style)%7
    if(style===2||a===2||a===4){
     const m=l===2?4:2,d=.208/m
     for(let k=0;k<m;k++)q.box(x,y+d*(.5+k),.02,min(len*.241,.364)*r.b(.937,1),d-.003,.317,tint(color,.911+.086*k),M.FABRIC)
     if(l===2)q.front(x,y+.172,.18,.064,.057,cream,M.FABRIC)
    }else if(a===3||a===6){
     plates(q,x,y,.037,color,min(len*.113,.147),l,7+j)
    }else{
     const s=r.b(.077,.126)
     if(l===2&&a===1)crock(q,x,y,.029,s,.303,color,l)
     else{
      q.pole(x,.021,y,.154,s*.723,color,M.MATTE,s,7)
      q.pole(x,.021,y+.154,.013,s*1.035,cream,M.MATTE,s*1.042,7)
     }
    }
   }
  }
 }
}

function bed(f,l){
 f.box(0,.283,0,1.928,.476,2.176,dark,M.PLANK)
 f.box(0,.684,-1.06,2.034,1.259,.166,green,M.PLANK)
 cushion(f,l,0,.544,0,1.935,.252,2.16,0xf2dbad,4,0,0,.077)
 cushion(f,l,0,.692,.262,2.012,.174,1.678,0xffefd0,2)
 cushion(f,l,0,.79,.815,2.113,.107,.553,0xf8eddb,3)
 for(let i of [-1,1]){
  cushion(f,l,i*.463,.954,-.685,.875,.645,.293,0xfff5e2,-1,-.374)
  cushion(f,l,i*.361,.998,-.402,.594,.467,.191,0xffecdb,4,-.236,i*.045)
  const q=f.sub(i*1.314,-.758)
  turnedTable(q,l,.466,.557,.578)
  lamp(q,l,.578,.187,blue,cream)
 }
}
function rolls(f,l,w,n,small=false){
 f.box(0,.097,0,w-.02,.193,small?.62:.733,dark,M.PLANK)
 f.box(0,.48,-.286,w-.054,.742,.062,oak,M.PLANK)
 for(let j=0;j<n;j++){
  const a=w*((j+.5)/n-.5),h=(small?1.417:1.06)+.182*cos(j*3.7),r=w/n*.421,c=tones[(j+4)%tones.length]
  f.pole(a,.012,.181,h,r,c,M.FABRIC,r,9)
  if(l===2){
   for(let y of [.241,.312,h+.052])f.pole(a,.012,y,.033,r+.004,sin(j)<0?cream:brass,M.FABRIC,r+.004,9,false)
   f.pole(a,.012,h+.181,.009,r*.639,0x634936,M.PLANK,r*.637,9)
  }
 }
 f.box(0,.72,.243,w-.023,.057,.039,brass,M.METAL)
 for(let s of [-1,1])f.box(s*(w*.5-.025),.421,.251,.033,.571,.022,brass,M.METAL)
}

export function showroom(f,l,kind,w,d){
 const r=rng(f.x-f.z)
 switch(kind){
 case 'china':hutch(f.sub(0,0,-pi/2),l,d,0,r);break
 case 'oak':setting(f,l);break
 case 'wall':hutch(f.sub(0,0,-pi/2),l,d,1,r);break
 case 'cabinet':hutch(f.sub(0,0,pi/2),l,d,3,r);break
 case 'pantry':hutch(f.sub(0,0,pi/2),l,d,2,r);break
 case 'lamps':
  turnedTable(f,l,w-.153,d-.228,.798)
  for(let i=-2;i<=2;i++){
   lamp(f.sub(i*.509,-.312),l,.798,r.b(.172,.236),r.pick(tones),r.pick([cream,wicker,tea]))
   crock(f,i*.466,.799,.286,.148,r.b(.196,.423),r.pick(tones),l)
  }
  break
 case 'daybed':{
  const q=f.sub(0,0,pi)
  q.box(0,.384,0,2.397,.104,.995,dark,M.PLANK)
  for(let s of [-1,1])for(let i of [-1,1])q.pole(s*1.125,i*.433,.009,.819,.031,oak,M.PLANK,.055,9)
  cushion(q,l,0,.489,0,2.206,.199,1.033,0xfffcf8,3)
  for(let s of [-1,1]){
   q.pipe([s*1.125,.786,-.434],[s*1.125,.786,.434],.039,dark,M.PLANK)
   cushion(q,l,s*.894,.742,-.011,.321,.529,.802,0xe8d29c,-1,0,.278*s,.103)
   cushion(q,l,s*.601,.762,-.188,.387,.432,.199,0xf4dee2,2,-.262,-s*.212)
  }
  break
 }
 case 'vine':case 'vase':{
  const a=kind==='vine',n=a?4:3
  turnedTable(f,l,w-.077,d-.133,.782)
  shade(f,1.945,0,l,.335)
  for(let i=-n;i<=n;i++){
   const k=(i+n)%4,x=i*(w-.527)/(n*2)
   if(k===0&&a)lamp(f.sub(x,.04),l,.783,.217,tint(blue,1+i*.036),cream)
   else if(!i||k===1)sprig(f,x,.783,.046,l,r.b(.748,1.067))
   else crock(f,x,.783,r.b(-.16,.146),r.b(.098,.157),r.b(.18,.403),r.pick(tones),l)
  }
  if(l===2)for(let i=-1;i<=1;i++)plates(f,i*.395,.783,.36,blue,.122,2,5)
  break
 }
 case 'desk':
  f.box(0,1.917,-.366,2.167,.886,.031,dark,M.PLANK)
  f.front(0,1.917,-.347,2.06,.81,0xdedbbb,M.FABRIC)
  f.front(0,1.906,-.339,1.952,.717,0xf8f5ec,M.SIGN,printView(1,'strip'))
  for(const s of [-1,1]){
   const q=f.sub(s*1.512,-.366)
   q.disk(0,1.839,0,.288,.38,brass,M.METAL,18)
   q.disk(0,1.839,.006,.266,.341,0xcccdba,M.GLASS,18)
   q.ring(0,1.839,.017,.303,.39,.008,oak,M.PLANK,23,0,TAU)
  }
  f.box(0,.493,0,w-.062,.984,d-.091,green,M.PLANK)
  f.box(0,1.011,0,w-.029,.073,d-.012,cream,M.STONE)
  sign(f,0,.548,d*.5-.037,1.401,.294,'GreenRow',cream,'Fraunces',640,-3)
  sprig(f,-1.757,1.048,.069,l,.914)
  for(let j of [-.655,.627]){
   f.box(j,1.073,0,.273,.047,.226,dark,M.METAL)
   f.box(j,1.201,0,.05,.21,.049,brass,M.METAL)
   f.box(j,1.281,0,.35,.273,.051,dark,M.METAL)
  }
  break
 case 'linens':bed(f,l);break
 case 'weave':rolls(f,l,w,19,true);break
 case 'mats':rolls(f.sub(0,0,pi/2),l,d,8,false);break
 }
}
