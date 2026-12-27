// 550 and the 1904 Thomas Forbes house. From University the office has a
// full-depth raised gable. The house has two square projecting upper bays
// and a recessed porch beneath the shallow hipped roof.
import {Frame,unit} from './mesh.js'
import {M,pi,sin,cos,ceil,round,tint,rng} from './palette.js'
import {silver,bronze,paper,iron,door,pane,reveal} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter} from './display.js'
import {bush,pots,tuft,fence} from './garden.js'
import {sign} from './atlas.js'
import {sides,openings,frameWindow} from './eastMasonry.js'

const plaster=0xdcc4a6,belt=0xc4a991,frame=0x5e4135,doorframe=0x543323
const clap=0xf1e6ba,trim=0xf9f6ed,shingle=0x625c51,slate=0x757268
const porch=0xd0bc9f,gutter=0xcdc6b5,green=0x71814a
const house=b=>new Frame(b,636.132,14.531,pi)
const dbloffice=b=>new Frame(b,621.113,11.521,pi)

function flanks(f,l,s){
 const q=f.sub(s*4.882,0)
 q.box(0,.621,-.119,4.181,1.092,.284,plaster,M.STUCCO)
 q.box(0,3.667,-.118,4.188,.976,.244,plaster,M.STUCCO)
 q.box(0,4.162,-.043,4.274,.123,.313,belt,M.STONE)
 for(let k of sides)q.box(k*1.881,1.756,-.156,.453,3.585,.383,plaster,M.STUCCO)
 let v=reveal(q,0,3.333,.553,3.258,.428,plaster)
 pane(v,0,3.326,.563,3.222,2,frame,23,l,0,2.569,.079,0x866455)
 v.box(0,2.908,.059,3.277,.617,.128,0xac937e,M.FABRIC)
 v.box(0,2.589,.107,3.295,.077,.057,frame,M.METAL)
 if(l){
  const R=rng(55+s)
  q.box(0,.494,.133,3.614,.578,.538,belt,M.STONE)
  q.flat(0,.796,.144,3.399,.401,0x493c2a,M.SOIL)
  for(let i=0;i<7;i++){
   const u=(i-3)*.455
   bush(q,u,.791,.127,.36,.521,0x566634,R,l)
   tuft(q,u,.795,.027,.311,R.b(.517,.893),0x74854a,R)
  }
 }
}
function atrium(f,l){
 const peak=6.376,base=4.208
 // The center opening has bronze-framed clerestories, two gabled rafters,
 // and a row of shaded glass panels running to the rear.
 const W=5.555,c=0x634438
 f.box(0,2.487,-.591,W,.14,.548,frame,M.METAL)
 f.box(0,3.653,-.418,W,.331,.639,0x694331,M.PLANK)
 f.box(0,4.213,-.617,W,.148,.192,c,M.METAL)
 for(let s of sides){
  f.box(s*2.527,2.198,-.142,.493,4.376,.469,plaster,M.STUCCO)
  f.beam([s*2.797,base,0],[0,peak,0],.536,.509,plaster,M.STUCCO)
  f.beam([s*2.962,base+.222,.065],[0,peak+.218,.065],.104,.647,0x776459,M.METAL)
  f.beam([s*2.415,base-.142,-.418],[0,peak-.551,-.418],.182,.183,doorframe,M.PLANK)
  f.box(s*2.217,2.121,-.539,.126,4.106,.137,doorframe,M.PLANK)
  f.box(s*1.886,2.218,-.543,.131,.518,.162,0xe8a15c,M.GLOW)
  for(let y of [1.944,2.493])f.box(s*1.886,y,-.54,.174,.073,.212,c,M.METAL)
 }
 f.b.tri(f.p(-2.436,4.077,-.559),f.p(2.436,4.077,-.559),f.p(0,6.077,-.559),0x7b6b5a,M.WINDOW)
 pane(f,0,4.461,2.55,4.127,4,c,23,l,-.699,3.432,.063,0x887c68)
 const d=30.273
 for(let s of sides){
  const x=s*2.888
  const a=f.p(x,base+.048,.061),B=f.p(0,peak+.048,.061),C=f.p(0,peak+.048,-d),D=f.p(x,base+.048,-d)
  f.b.quad(a,B,C,D,0x8b8071,M.ROOF,unit(.77*s*f.u,1,.77*s*f.v))
 }
 if(l){
  for(let i=0;i<8;i++){
   const u=(i-3.5)*.544
   const H=1.922-Math.abs(u)*.716
   f.box(u,4.033+H/2,-.54,.066,H,.107,doorframe,M.METAL)
  }
  for(let s of sides)for(let j=0;j<12;j++){
   let z=-1.166-j*2.564
   f.beam([s*2.88,base+.072,z],[0,peak+.089,z],.089,.109,c,M.METAL)
  }
 }
}
export function partners550(b,r,l){
 const f=dbloffice(b),D=30.425
 f.box(0,3.986,-D/2,13.921,.166,D,belt,M.GRAVEL)
 for(let s of sides){
  const q=f.sub(s*6.961,-D/2,-s*pi/2)
  q.front(0,2.041,0,D,4.071,plaster,M.STUCCO)
  q.box(0,4.096,.029,D,.168,.237,0x8b705f,M.METAL)
  if(l)for(let x of [-9.51,-3.721,2.391,8.471]){
   pane(q,x,3.416,.921,2.949,2,frame,23,l,.014,2.352,.059,0x756654)
  }
  flanks(f,l,s)
 }
 f.sub(0,-D,pi).front(0,2.069,0,13.919,4.141,plaster,M.STUCCO)
 atrium(f,l)
 const q=f.sub(0,-.781)
 room(q,4.554,3.084,6.359,0x9a7964,0xb89c85,paper)
 entry(q,0,0,2.142,2.894,doorframe,l,'550',true,2.332,.156,true)
 for(let s of sides){
  glazing(q,s*1.66,1.188,.151,2.771,1,frame,l,0,2.342,.073,.489)
  if(l)pots(f,s*2.132,.239,rng(79+s),l,1.124)
 }
 f.flat(0,.154,-.274,4.716,1.467,0xad9581,M.TRAVERTINE)
 f.box(2.648,1.641,.099,.357,.214,.027,0x735644,M.METAL)
 sign(f,2.645,1.645,.117,.299,.082,'550',paper,'Sans',500,3)
 sign(q,1.637,1.618,.069,.831,.145,'DBL Partners',paper,'Sans',643,2)
 if(l){
  counter(q.sub(0,-4.127),2.631,1.086,.784,0x835332,0xd7b789,M.PLANK)
  tracklights(q,0,-1.581,2.866,3.852,4,l,bronze)
  q.box(0,1.817,-6.112,3.146,2.5,.129,0x584d40,M.PLANK)
  sign(q,0,2.15,-6.024,2.29,.374,'DBL Partners',paper,'Sans',664,2)
 }
}
export function partnersWall(g){
 const f=dbloffice(null)
 for(let s of sides){
  g.rect(f,s*4.882,.152,3.579,.546,.092)
  g.post(f,s*2.131,.192,.339)
 }
}


function hip(q,w,d,y,t,apron,l){
 const x=w/2,z=d/2,r=Math.min(x,z)-apron
 const topX=x-r,topZ=z-r
 const p=(u,v)=>q.p(u,y,v),h=(u,v)=>q.p(u,t,v)
 const color=shingle
 for(let s of sides){
  let n=unit(q.v*-s*(t-y),r,q.u*s*(t-y))
  q.b.quad(p(-x,s*z),p(x,s*z),h(topX,s*topZ),h(-topX,s*topZ),color,M.ROOF,n,[0,0,w/2.931,r/2.683])
  n=unit(q.u*s*(t-y),r,q.v*s*(t-y))
  q.b.quad(p(s*x,z),p(s*x,-z),h(s*topX,-topZ),h(s*topX,topZ),color,M.ROOF,n,[0,0,d/2.931,r/2.683])
  for(let k of sides)q.beam([s*x,y+.023,k*z],[s*topX,t+.021,k*topZ],.056,.134,slate,M.ROOF)
  for(let a of [0,1]){
   const v=q.sub(a?s*x:0,a?0:s*z,a?-s*pi/2:s<0?pi:0)
   const length=a?d:w
   v.box(0,y-.049,-.058,length,.114,.119,gutter,M.PLANK)
   v.box(0,y+.008,-.013,length+.022,.058,.047,slate,M.METAL)
   if(l){
    v.box(0,y-.122,-.337,length,.076,.642,trim,M.PLANK)
    v.box(0,y-.195,-.559,length-.385,.141,.119,gutter,M.PLANK)
    const m=round(length/.513)
    for(let j=1;j<m;j++)v.box(length*(j/m-.5),y-.162,-.342,.062,.113,.459,trim,M.PLANK)
   }
  }
 }
 q.flat(0,t,0,topX*2,topZ*2,slate,M.ROOF)
}
function sash(q,w,y,t,l,shade=0,split=1){
 const h=t-y
 pane(q,0,w,y,t,split,trim,23,l,.027,y+h*.47,.075,0x948676)
 if(shade){
  q.front(0,t-h*shade*.5,.061,w-.055,h*shade,tint(trim,.774),M.FABRIC,[0,0,1,1])
  if(l===2)for(let j=0;j<h*shade-.013;j+=.08)q.front(0,t-j-.024,.066,w-.061,.009,0x9b9683)
 }
 q.box(0,y-.068,.094,w+.264,.115,.228,trim,M.PLANK)
 q.box(0,t+.082,.063,w+.231,.163,.147,trim,M.PLANK)
 if(!l)return
 q.box(0,t+.178,.086,w+.308,.039,.178,trim,M.PLANK)
 q.box(0,y-.159,.055,w+.049,.106,.098,gutter,M.PLANK)
 for(let s of sides){
  q.box(s*(w*.5+.079),(y+t)/2,.061,.11,h+.042,.136,trim,M.PLANK)
  for(let j=0;j<split;j++){
   const u=w*((.5+j)/split-.5)
   q.box(u+s*w/split*.166,y+h*.743,.089,.021,h*.526,.035,trim,M.PLANK)
  }
 }
 q.box(0,t-h*.269,.087,w,.031,.038,trim,M.PLANK)
}
function dormer(f,l){
 let q=f.sub(0,-1.429)
 q.box(0,7.181,-1.417,2.966,1.069,2.831,trim,M.CLAP)
 for(let s of sides){
  sash(q.sub(s*.621,0),.965,6.977,7.56,l,.121)
  q.box(s*1.401,7.217,.024,.147,.82,.075,trim,M.PLANK)
 }
 q.box(0,6.842,.012,3.098,.119,.145,trim,M.PLANK)
 hip(q.sub(0,-1.269),3.415,3.018,7.839,8.336,.113,l)
}
function column(q,l){
 const ivory=0xfaf7ed
 q.box(0,2.066,0,.229,2.693,.23,ivory,M.PLANK)
 q.box(0,.995,0,.309,.436,.305,trim,M.PLANK)
 for(let [y,w,h] of [[1.24,.336,.093],[3.235,.28,.075],[3.331,.318,.145],[3.434,.377,.077],[.771,.405,.123]]){
  q.box(0,y,0,w,h,w,trim,M.PLANK)
  if(l===2)q.box(0,y+h*.47,0,w+.03,.038,w+.03,ivory,M.PLANK)
 }
}
function railing(q,w,l){
 q.box(0,1.583,0,w,.088,.114,trim,M.PLANK)
 q.box(0,.891,0,w,.074,.083,gutter,M.PLANK)
 const N=ceil(w/.146)
 if(l)for(let i=1;i<N;i++)q.box(w*(i/N-.5),1.249,0,.043,.681,.041,trim,M.PLANK)
}
function verandah(f,l){
 const q=f.sub(0,-2.343)
 q.box(0,1.839,-.211,11.32,3.33,.422,clap,M.CLAP)
 f.box(0,.415,-1.288,11.781,.723,2.812,0xbbb19b,M.STONE)
 f.box(0,.755,-1.232,11.903,.125,2.77,trim,M.PLANK)
 f.box(0,3.593,-1.113,12.246,.251,2.689,trim,M.PLANK)
 f.box(0,3.413,-1.061,11.923,.116,2.429,porch,M.PLANK)
 f.box(0,3.408,-.015,11.935,.096,.183,trim,M.PLANK)
 for(let s of sides){
  for(let x of [1.678,5.711])column(f.sub(s*x,-.063),l)
  railing(f.sub(s*3.695,-.056),3.831,l)
  railing(f.sub(s*5.72,-1.257,-s*pi/2),2.205,l)
  sash(q.sub(3.852*s,0),1.057,1.512,2.893,l,s===-1?.21:0)
  sash(q.sub(2.226*s,0),.622,1.422,2.93,l,.219)
  q.box(s*5.586,2.165,.041,.173,2.733,.116,trim,M.PLANK)
  if(l)for(let x of [2.058,4.698]){
   f.box(s*x,.429,.127,.916,.342,.091,0x706757,M.METAL)
   for(let i=0;i<5;i++)f.box(s*x,.27+.079*i,.181,.985,.034,.025,trim,M.PLANK)
  }
  f.pole(s*4.246,-1.756,3.214,.231,.023,iron,M.METAL)
  f.pole(s*4.246,-1.756,3.047,.169,.126,0xffd795,M.GLOW,.14,7)
  f.pole(s*4.246,-1.756,3.187,.067,.182,iron,M.METAL,.096,8)
 }
 // One solid raised-panel entrance with sidelights. Set it deep in the porch.
 q.box(0,1.962,.027,2.188,2.361,.188,trim,M.PLANK)
 q.box(0,1.945,.134,1.133,2.249,.107,0xa48f75,M.PLANK)
 for(let s of sides){
  pane(q,s*.791,.319,1.35,2.763,1,trim,23,l,.133,2.029,.052)
  q.box(s*.234,1.245,.199,.391,.655,.044,0xb69f84,M.PLANK)
  q.box(s*.234,1.245,.23,.307,.572,.032,0x9a896e,M.PLANK)
 }
 pane(q,0,.918,1.688,2.777,2,trim,23,l,.2,2.296,.044,0x76685e)
 q.ball(.459,1.736,.256,.062,bronze,M.CHROME)
 q.box(0,3.168,.081,2.357,.149,.269,trim,M.PLANK)
 sign(q,0,2.939,.199,.407,.122,'564',iron,'Fraunces',751,5)
 // White handrail sweeps down to the picket gate. Keep the stair climb off
 // the sidewalk and behind the property boundary.
 for(let i=0;i<4;i++){
  const t=.285+.137*i
  let u=1.302-.309*i
  f.box(0,(t+.124)/2,u,2.806,t-.124,.342,0xb8af9d,M.STONE)
  f.box(0,t,u+.02,2.835,.062,.35,trim,M.PLANK)
 }
 for(let s of sides){
  const u=1.307*s
  f.beam([u,1.703,0],[u,1.039,1.547],.074,.115,trim,M.PLANK)
  f.box(u,.593,1.522,.114,.934,.121,trim,M.PLANK)
  f.box(u,1.071,1.517,.158,.062,.155,trim,M.PLANK)
  if(l)for(let i=0;i<10;i++)f.box(u,1.228-.061*i,.121+.142*i,.047,.884,.049,trim,M.PLANK)
 }
}
function garden(f,l){
 const R=rng(564)
 f.flat(0,.156,2.186,3.094,2.714,0xc3b9a5,M.TRAVERTINE)
 for(let s of sides){
  const q=f.sub(3.937*s,2.681)
  fence(q,4.667,0,trim,R,l,.701)
  fence(f.sub(s*6.268,.393,pi/2),4.521,0,trim,R,l,.699)
  f.flat(3.879*s,.15,1.405,4.872,2.748,0x694c31,M.SOIL)
  if(l)for(let j=0;j<7;j++){
   let x=(1.906+.639*j)*s
   bush(f,x,.17,.897,.645,R.b(.778,1.159),R.pick([green,0x64753f,0x55683c,0x788634]),R,l,j%2===0?0xdbc4ae:0)
   bush(f,x+.113,.156,1.988,.363,R.b(.316,.521),0x657749,R,l,0xe8b57a)
   tuft(f,x,.18,1.619,.433,.411,0xbfa775,R)
  }
  f.box(s*1.59,.672,2.681,.173,1.014,.173,trim,M.PLANK)
  f.box(s*1.59,1.166,2.681,.217,.061,.219,trim,M.PLANK)
 }
 const post=f.sub(-1.883,1.987)
 post.box(0,.589,0,.08,.804,.08,bronze,M.METAL)
 post.box(0,1.028,0,.419,.32,.055,0x8b6740,M.METAL)
 sign(post,0,1.073,.032,.33,.056,'1904',0xf5e2b8,'Fraunces',630,4)
 sign(post,0,.969,.032,.339,.047,'FORBES HOUSE',0xf5e2b8,'Sans',630,2)
}
export function forbes(b,r,l){
 const f=house(b)
 const k=f.sub(0,-.633)
 f.box(0,3.065,-14.474,11.213,6.107,24.383,clap,M.CLAP)
 f.box(.619,2.951,-22.734,12.837,5.855,8.118,clap,M.CLAP)
 k.box(0,4.883,-.894,11.389,2.598,1.893,clap,M.CLAP)
 k.box(0,6.103,-.045,11.568,.182,.179,trim,M.PLANK)
 for(let s of sides){
  const bay=f.sub(s*4.49,0)
  bay.box(0,4.918,-1.712,3.263,2.58,3.393,clap,M.CLAP)
  bay.box(0,6.108,.005,3.327,.138,.243,trim,M.PLANK)
  for(let j of sides)bay.box(j*1.55,4.903,.018,.146,2.512,.105,trim,M.PLANK)
  sash(bay,1.889,4.193,5.676,l,s===-1?.949:.87,2)
  sash(k.sub(s*.962,.061),.803,4.218,5.743,l,s===-1?.33:.143)
  const side=f.sub(s*5.619,-9.597,-s*pi/2)
  const rear=f.sub(.619+s*6.422,-22.683,-s*pi/2)
  for(let j=0;j<5;j++){
   let u=s*(5.725-j*2.795)
   for(let Y of [1.031,4.156])sash(side.sub(u,0),.872,Y,Y+1.439,l,j===1?.424:0)
  }
  for(let j=0;j<2;j++)for(let Y of [1.117,4.067])sash(rear.sub(-1.789+3.571*j,0),1.312,Y,Y+1.233,l,.391,2)
  f.pole(s*5.603,-3.568,.182,5.867,.056,gutter,M.METAL)
  f.pipe([s*5.603,6.037,-3.568],[s*6.17,6.181,-3.568],.061,gutter,M.METAL)
 }
 const back=f.sub(.619,-26.801,pi)
 for(let i=0;i<5;i++)for(let Y of [1.193,4.159])sash(back.sub(-4.832+i*2.423,0),1.064,Y,Y+1.187,l,0)
 hip(f.sub(0,-13.451),13.593,27.937,6.337,8.653,.148,l)
 hip(f.sub(.684,-22.709),13.806,9.148,6.043,7.748,.128,l)
 dormer(f,l)
 verandah(f,l)
 garden(f,l)
}
export function forbesWall(g){
 const f=house(null)
 for(let s of sides){
  g.rect(f,s*3.902,1.318,4.841,2.806,.141)
  g.rect(f,s*6.22,.399,.112,4.512,.123)
 }
 g.rect(f,0,.761,2.981,1.677,.141)
}

