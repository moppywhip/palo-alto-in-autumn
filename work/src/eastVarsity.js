// The Varsity's two attached ranges. The separate theatre landmark owns
// both towers, marquee, cloister, fountain and central passage.
import {M,TAU,abs,tint,max,rng,ceil,round} from './palette.js'
import {sign} from './atlas.js'
import {iron,silver,bronze,paper,pane,tiles,smallPrint,barnLamp,door} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet} from './display.js'
import {side,sides,openings,wall,balcony} from './eastMasonry.js'
import {teaCounter} from './mrSunCounter.js'
import {loft436} from './mrSunLoft.js'
import {somiCounter} from './somiKitchen.js'
import {iceRoom} from './somiRoom.js'
import {sunStreet} from './mrSunStreet.js'
import {somiStreet} from './somiStreet.js'
import {lunchRoom} from './valleyRoom.js'
import {twinStreet} from './varsityTwins.js'
import {momoKitchen} from './momoKitchen.js'
import {simmerBar} from './simmerBar.js'
import {diningRooms} from './varsityTwinRooms.js'
import {valleyStreet} from './valleyStreet.js'
import {westService} from './varsityLoading.js'
import {varsityEastRoof,end472} from './varsityEastRoof.js'
import {east460 as end460,end464} from './university460Plan.js'
import {moon464} from './moon464.js'
import {site460} from './site460.js'
import {pairRooms} from './varsityPairRooms.js'
import {pairStreet} from './varsityEastStreet.js'

const cream=0xeee1c8,terracotta=0xa86441,dark=0x403932

function halfTile(f,x,X,h,H,l){
 // The segment goes from (x,h) to (X,H) along the eave.
 const N=max(1,ceil(abs(X-x)/.193))
 const R=rng(x+X+H)
 for(let i=0;i<N;i++){
  let a=i/N,b=(i+1)/N
  const u=x+(X-x)*a,v=x+(X-x)*b,y=h+(H-h)*a,t=h+(H-h)*b
  const P=(x,y,d=0)=>f.p(x,y,-d)
  f.b.quad(P(u,y-.178),P(v,t-.178),P(v,t),P(u,y),tint(terracotta,R.b(.791,1.108)),M.TILE)
  f.b.quad(P(u,y),P(v,t),P(v,t,2.941),P(u,y,2.941),tint(terracotta,R.b(.781,1.188)),M.TILE)
  if(l)f.pipe([u,y,.041],[u,y,-2.991],.063,tint(terracotta,R.b(.803,1.164)),M.STUCCO,.062,7)
 }
}

function gable(f,w,base,peak,c,l){
 f.b.tri(f.p(0,base,0),f.p(w,base,0),f.p(w/2,peak,0),c,M.STUCCO)
 const q=f.sub(0,.24)
 halfTile(q,-.173,w/2,base+.09,peak+.175,l)
 halfTile(q,w/2,w+.173,peak+.175,base+.09,l)
 q.pipe([w/2,peak+.213,.022],[w/2,peak+.243,-3.092],.116,terracotta,M.TILE,.116,8)
}

function eaves(f,l,x,w,y,c=terracotta){
 tiles(f,x,y,-1.771,w+.096,2.273,1.018,c,l)
 f.box(x,y-.118,.176,w+.031,.117,.658,0x65462e,M.PLANK)
 if(l)for(let i=0,n=round(w/.362);i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  f.box(u,y-.267,.219,.102,.205,.464,0x61412b,M.PLANK)
  f.beam([u,y-.307,.002],[u,y-.206,.421],.104,.094,0x765338,M.PLANK)
 }
}

function casement(f,x,b,t,w,sash,l,open=false){
 const q=f.sub(x,0)
 q.front(0,(b+t)/2,.014,w+.093,t-b+.106,0x30251d)
 if(open){
  for(let s of sides){
   const vent=q.sub(s*w/2,.078,s*.183)
   pane(vent,-s*w/4,w/2,b,t,2,sash,23,l,.005,(b+t)/2+.031,.057,0x878783)
  }
 }else pane(q,0,w,b,t,w>1.04?3:2,sash,23,l,.034,(b+t)/2,.049,0xa19e93)
 q.box(0,t+.071,.082,w+.111,.091,.235,0xcab79b,M.STONE)
 q.box(0,b-.05,.083,w+.118,.096,.24,0xd2c1a9,M.STONE)
}

function ironJuliet(f,x,w,y,l){
 const c=0x3c3731
 balcony(f,l,x,y,w,.353,c,.833)
 if(l)for(let i=-2;i<=2;i++){
  let u=x+i*w*.193
  f.ring(u,y+.427,.375,.154,.203,.019,c,M.METAL,11,0,TAU)
  if(l===2)f.ring(u,y+.422,.379,.128,.092,.012,c,M.METAL,11,0,TAU)
 }
 for(let s of sides)f.ball(x+s*w/2,y+.884,.359,.056,c,M.METAL,.093,.057,5)
}

export function westWing(b,r,l){
 westService(b,l)
 // LiDAR roof breaks and the corner of 428 University set these joins.
 valleyStreet(b,l,eaves)
 lunchRoom(b,l)
 twinStreet(b,l,eaves)
 diningRooms(b,l)
 simmerBar(b,l)
 momoKitchen(b,l)
 somiStreet(b,l,eaves)
 sunStreet(b,l,gable)
 iceRoom(b,l)
 somiCounter(b,l)
 loft436(b,l)
 teaCounter(b,l)
}

// 460–476. The little arched course crosses the middle range, flanked
// by the salmon gable and paired dark green balcony doors.
function cornice(q,w,l){
 if(!l)return
 for(let j=0;j<6;j++){
  let u=(j+.5)*w/6
  q.ring(u,3.172,.022,w/12-.06,.214,.051,0xd9c6a3,M.STONE,14)
 }
 q.box(w/2,3.472,.044,w,.078,.147,0xd4c49f,M.STONE)
 q.box(w/2,3.549,.042,w,.04,.099,0xe8d6b4,M.STONE)
}

function tech(q,l){
 const trim=0x514032
 if(!l){q.front(0,1.388,0,q.w,2.657,0x4b3e33,M.GLASS);return}
 room(q,q.w+.043,2.915,5.146,0xb2afa8,0x7b6e5b,0xccbdac)
 const w=q.w
 entry(q,1.014,.004,1.059,q.h,trim,l,476,false,2.226)
 glazing(q,-.58,2.126,.282,q.h,1,trim,l,0,2.207)
 q.box(-.609,.689,-.286,2.038,1.044,.396,0x373d45,M.METAL)
 q.front(-.609,1.013,-.068,1.892,.316,0x101821,M.METAL)
 sign(q,-.609,1.015,-.049,1.688,.212,'CaliPhonia',0xdce9f4,'Sans',748,3)
 sign(q,-.612,.688,-.058,1.693,.118,'COMPUTER  •  PHONE  •  REPAIR',0x79d7e0,'Narrow',562,4)
 const colors=[0x487c9f,0xc5835f,0xd4ccc3,0x625b6b,0x647487]
 for(let i=0;i<5;i++){
  const x=-1.157+.279*i
  q.box(x,1.24,-.294,.135,.043,.142,silver,M.CHROME)
  q.box(x,1.337,-.295,.093,.167,.021,iron,M.METAL)
  q.front(x,1.337,-.282,.082,.144,colors[i],M.GLOW)
  if(l===2)q.front(x,1.376,-.278,.063,.018,paper)
 }
 for(let row=0;row<4;row++){
  const y=.915+.364*row
  q.box(0,y,-4.948,w-.125,.04,.266,0x424449,M.METAL)
  for(let i=0;i<11;i++)q.box(-1.293+i*.25,y+.143,-4.937,.207,.231,.094,colors[(i+row*3)%5],M.STUCCO)
 }
 counter(q.sub(.126,-2.581),2.03,1.081,.722,0x3f464b,0xddd3c5,M.METAL)
 tablet(q,.561,-2.528,1.093,l)
 tracklights(q,0,-1.302,2.782,w-.5,3,l)
}

// Clothes hang from the rail by their shoulders. Give individual
// garments depth and a tapered hem, with separate sleeves and collar.
export function coat(q,x,y,z,h,col,l,dress=false,turn=0){
 const v=q.sub(x,z,turn,y)
 const a=dress?.324:.217,b=.179
 const pts=[[-a,-h],[a,-h],[b,-.17],[.049,-.048],[-.049,-.048],[-b,-.17]]
 function p(i,z){return v.p(pts[i][0],pts[i][1],z)}
 for(let j=0;j<6;j++){
  let k=(j+1)%6
  v.b.tri(p(j,.071),p(k,.071),v.p(0,-h*.498,.071),col,M.FABRIC)
  v.b.quad(p(j,-.049),p(k,-.049),p(k,.071),p(j,.071),tint(col,.857),M.FABRIC)
 }
 if(l<2)return
 for(let s of sides){
  v.beam([s*.16,-.16,.01],[s*(b+.069),-.513,.045],.081,.096,col,M.FABRIC)
  v.beam([s*.046,-.063,.084],[s*.089,-.164,.084],.039,.017,tint(col,1.132),M.FABRIC)
 }
 if(!dress)v.front(0,-h*.552,.074,.014,h*.852,tint(col,.734),M.FABRIC)
}

function tailor(q,l){
 const trim=0x60452e
 if(!l){q.front(0,1.388,0,q.w,2.657,0x434545,M.GLASS);return}
 room(q,q.w+.063,2.92,5.12,0xd2bd98,0x867568,0xcfc6b8)
 entry(q,.913,.021,1.017,2.629,trim,l,468,false,2.274)
 glazing(q,-.598,2.061,.35,2.63,1,trim,l,0,2.231)
 q.box(-.594,.294,-.002,2.069,.327,.091,0x7b6549,M.PLANK)
 q.box(-.594,2.389,.055,1.936,.327,.121,paper,M.STONE)
 sign(q,-.593,2.417,.123,1.85,.158,'ELITE CLEANERS',0x334343,'Fraunces',638,5)
 sign(q,-.593,2.302,.122,1.366,.073,'A N D   T A I L O R S',0x683336,'Sans',679,3)
 counter(q.sub(-.267,-1.876),2.194,1.087,.683,0x7c674e,0xe3ded5,M.PLANK)
 tablet(q,.407,-1.898,1.091,l)
 for(let s of sides){
  const x=s*1.126
  q.pipe([x,2.2,-4.73],[x,2.2,-.483],.019,silver,M.CHROME,.018,6)
  for(let i=0;i<10;i++){
   const z=i*-.344-.633
   coat(q,x,2.157,z,.903,[0xbfc9bf,0x8a9bad,0xddd4c6,0x644539,0x343c47][i%5],l,false,.293*s)
   if(l===2)q.ring(x,2.171,z,.034,.029,.007,silver,M.CHROME,7)
  }
 }
 q.box(-.305,1.337,-1.892,.511,.477,.289,paper,M.METAL)
 q.front(-.305,1.419,-1.735,.456,.173,0x385264,M.GLOW)
 q.box(0,2.886,-2.179,.089,.043,3.43,0xfff3d4,M.GLOW)
 smallPrint(q,-1.109,.028,.462,.541,1.254,'ALTERATIONS',trim,[0xf0e5df,0x814537],l)
}

function boutique(q,l){
 if(!l){q.front(0,1.531,0,q.w,2.781,0x524a42,M.GLASS);return}
 const w=q.w
 room(q,w+.075,2.957,5.187,0xeee0c4,0x956d4e,0xcdc1b4)
 entry(q,.219,-.179,1.048,2.701,dark,l,472,false,2.335)
 glazing(q,-1.024,1.456,.364,2.711,1,dark,l)
 glazing(q,1.263,.99,.374,2.728,1,dark,l)
 for(let s of sides)q.box(s*1.187,.265,-.293,1.012,.193,.682,0x976f4a,M.PLANK)
 for(let [x,c,h] of [[-1.273,0xdab776,1.305],[-.746,0x813636,1.086],[1.16,0x485452,1.341]]){
  q.pole(x,-.641,.369,1.456,.026,silver,M.CHROME)
  q.ball(x,1.512,-.622,.155,0xdab892,M.FABRIC,.206,.124,6)
  coat(q,x,1.773,-.569,h,c,l,true,.151*x)
 }
 q.pipe([-1.573,2.258,-4.386],[1.54,2.258,-4.386],.018,silver,M.CHROME)
 for(let i=0;i<9;i++)coat(q,-1.262+i*.313,2.221,-4.337,.922,[0x292d39,0x84674b,0xf3e3d2,0x7f3732][i%4],l,false,-.79)
 sign(q,-1.074,2.126,.05,.802,.273,'G V',paper,'Fraunces',612,6)
 tracklights(q,0,-1.824,2.809,w-.514,3,l)
}

export function eastWing(b,r,l){
 varsityEastRoof(b,l)
 pairStreet(b,l)
 pairRooms(b,l)
 site460(b,l)
 moon464(b,l)
 const f=side(b,r)
 const col=0xe6dbba,salmon=0x9b553b
 const g=end460-end472,w=end460-end464
 const [a,t,stair,u]=openings(f,w,0,3.021,cream,M.STUCCO,[
  [.538,3.817,.159,2.648,.268],
  [4.486,7.817,.159,2.706,.316],
  [7.983,9.058,.159,2.704,.429],
  [9.262,12.514,.161,2.641,.276]
 ])
 tech(a,l)
 boutique(t,l)
 door(stair,0,0,1.04,2.711,bronze,l,'',false,23,true,.473)
 sign(stair,0,2.54,.114,.608,.185,'470',paper,'Sans',540,13)
 tailor(u,l)
 wall(f,0,g,3.021,7.272,0xebdfd0)
 wall(f,g,w,3.021,6.247,col)
 f.b.tri(f.p(0,7.272,0),f.p(g,7.272,0),f.p(g*.5,8.121,0),0xebdfd0,M.STUCCO)
 for(let u of [1.411,2.891])casement(f,u,3.639,6.484,1.024,salmon,l,true)
 ironJuliet(f,2.164,3.222,3.567,l)
 f.box(2.157,3.39,.179,3.063,.302,.431,0xd3bda2,M.STONE,29)
 sign(f,2.15,2.895,.08,1.841,.216,'CaliPhonia',0x403838,'Sans',664,2)
 cornice(f.sub(g,0),w-g,l)
 for(let i=0;i<6;i++)casement(f,g+(i+.5)*(w-g)/6,4.046,5.566,.857,0x7b5138,l)
 if(l)for(let x of [g,8.79,w-.081])barnLamp(f,x,3.281,.043,l)
}
