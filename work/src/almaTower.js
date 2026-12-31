// The Palo Alto, 101 Alma. With a nearly square footprint the uncorrected
// outline is misleading. The two curtain walls run along Alma. The faces
// above the motor court and above Palo Alto Avenue are nearly solid.
import {Frame} from './mesh.js'
import {pi,M,tint,rng} from './palette.js'
import {glazing,entry} from './display.js'
import {sign} from './atlas.js'

export const axis=b=>new Frame(b,-99.069,-534.766,-.00337)
const A=14.557,B=20.751,panel=B/14
const core=12.14
const chalk=0xece9de,linen=0xf1ebdf,stone=0xd6cfc6,clay=0x8c624c
const bronze=0x654d43,channel=0x473f3b,silver=0xa99c88,head=0x342f2e
const panes=[0x796f64,0x6b6258,0x6e6c61,0x626261,0x786f62,0x64594e,0x484442]
const gauze=[0xa3babc,0x929c9e,0xa7b7b7,0x727e84,0xabc2bc,0xb6c8c3]
const dark=[0x3c4049,0x554e52,0x3e3b42,0x524c4a,0x54545b]
const base=.176,first=3.058,rise=2.748,upper=first+rise*11,roof=36.349
const sill=1.057
const face=(f,d)=>f.sub(d*A,0,-d*pi/2)
const end=(f,d)=>f.sub(0,d*B,d===1?0:pi)

// Parts of the stacked balconies have been enclosed. A whole apartment
// shares its curtains and lower glass tint. The bright rails and corner
// sight lines must stay in the same place at all three detail levels.
function terrace(floor,q,side,l){
 const p=first+(floor-1)*rise
 const q0=q.sub(0,0,0,p)
 const f=q0.sub(0,-.019)
 // Vary the outer screen, never the structural columns.
 const layout=side<0?
  [0,1,8,5,13,0,4,9,2,10,0,4]:
  [0,4,3,12,1,13,5,2,8,0,6,2]
 const enclosed=layout[floor]
 const random=rng(728081+floor*103+side)
 const slab=0xded6c8
 f.box(0,-.113,-1.242,2*B-.012,.211,2.526,slab,M.STUCCO,61)
 f.front(0,-.083,.028,2*B-.005,.148,bronze,M.METAL)
 for(let j=0;j<4;j++){
  const x=(j-2)*7*panel,mirror=j%2===0?1:-1
  const open=!(enclosed&(1<<j)),shade=random.pick(dark)
  const wall=random.pick(panes),light=random.pick(gauze)
  const pale=random()<.368,sunblind=random()<.229
  const broken=random()
  // Variation is stable in elevation. Planting and tables use their own
  // generator so changing their detail cannot reshuffle the windows.
  for(let k=0;k<7;k++){
   const i=mirror>0?k:6-k
   const recessed=i>=3&&open
   const u=x+(k+.5)*panel,plane=recessed?-2.246:-.153
   const fabric=pale||sunblind||(!recessed&&enclosed&&i<3&&broken<.24)
   const c=broken>.69&&i<3?0x615a57:wall
   f.front(u,1.293,plane,panel,2.615,c,fabric?M.BLINDS:M.WINDOW)
   if(recessed||l>0){
    f.box(u-panel*.5,1.287,plane+.027,.047,2.618,.072,silver,M.METAL,13)
    if(l>0&&k===6&&j===3)f.front(u+panel*.5,1.277,plane+.068,.043,2.591,bronze,M.METAL)
   }
   if(fabric&&!recessed&&i<3&&l>0){
    f.front(u,1.936,plane+.012,panel-.044,1.29,light,M.BLINDS)
    if(l===2)f.front(u,1.312,plane+.026,panel-.025,.051,linen,M.METAL)
   }
   // Smoked parapet glass is continuous even outside the living room.
   // Real openings behind it give visible parallax on the open decks.
   const low=pale&&i<3||i>=3&&!open&&broken>.6
   f.front(u,.517,-.033,panel-.003,.997,low?light:shade,M.GLAZE)
   if(l===2&&recessed)f.front(u,.943,-.027,panel-.057,.042,tint(shade,1.26),M.GLAZE)
  }
  // Leave the two outer returns glazed. The end wall supplies
  // their panes and corner posts.
  if(j)f.box(x,1.311,-1.226,.196,2.662,2.262,stone,M.STUCCO,13)
  const wallX=x+(mirror>0?3:4)*panel
  f.box(wallX,1.284,-1.191,.186,2.632,2.248,linen,M.STUCCO,13)
  if(l&&open)balcony(f.sub(x+(mirror>0?5:2)*panel,-1.21,mirror<0?pi:0),floor*13+j+side,l)
  if(l&&sunblind&&open){
   const length=(broken<.25?3:2)*panel
   const z=x+(mirror>0?5:2)*panel,d=.721+broken*.593
   f.front(z,2.492-d/2,-.172,length,d,0xbcae99,M.FABRIC)
   f.box(z,2.492-d,-.163,length,.044,.057,silver,M.METAL)
  }
 }
 f.box(0,sill,-.003,B*2+.066,.087,.134,bronze,M.METAL)
 f.box(0,.032,.004,B*2+.072,.063,.117,channel,M.METAL)
 if(l){
  f.front(0,1.018,.071,2*B+.058,.029,silver,M.METAL)
  f.front(0,.042,.069,2*B+.073,.032,silver,M.METAL)
 }
 for(let i=0;i<=28;i++){
  const u=(i-14)*panel
  // Each rail is supported from the slab below, never from the sunblind.
  f.box(u,.509,.003,.057,.989,.084,silver,M.METAL,13)
  if(i%7===0||i%14===3||i%14===11)f.box(u,1.766,-.031,.071,1.593,.114,tint(chalk,.871),M.METAL,13)
  if(l===2&&floor<7)f.front(u,.127,.049,.072,.133,bronze,M.METAL)
 }
}

function balcony(q,seed,l){
 const r=rng(seed+15241),h=r.b(.466,.717)
 const tone=r.pick([0x446341,0x576636,0x3e6436,0x69744a])
 if(seed%3){
  for(let j=0;j<(seed%4?1:2);j++){
   const x=-2.36+.566*j
   q.pole(x,.543,.011,h,.179,seed%2?clay:chalk,M.STONE,.263,l===2?9:6)
   for(let i=0;i<3;i++)q.ball(x,h+.195+i*.216,.534,.337,tint(tone,1.187-i*.106),M.MOSS,.437,.34,l===2?6:4)
  }
 }
 if(l<2||seed%3===1)return
 const frame=seed%2?0xb1a599:0x7b6956
 const fabric=[0xd0b89a,0x8596a0,0x405866,0x9c6841][seed%4]
 const at=q.sub(1.087,.028,.12)
 at.pole(0,0,.039,.684,.043,frame,M.METAL)
 at.pole(0,0,.704,.078,.472,linen,M.METAL,.462,11)
 at.pole(0,0,.028,.035,.268,frame,M.METAL)
 for(const s of [-1,1]){
  const c=at.sub(s*.823,-.282,-s*1.011)
  c.box(0,.469,0,.562,.11,.546,fabric,M.FABRIC)
  c.box(0,.758,-.217,.556,.563,.096,fabric,M.FABRIC)
  for(const i of [-1,1])for(const j of [-1,1])c.box(i*.228,.221,j*.215,.039,.442,.036,frame,M.METAL)
 }
}

// Narrow ends. Four pairs of small steel windows break an otherwise
// continuous pale face. The end bays beyond them turn back into glass.
function serviceWall(f,side,l){
 const q=end(f,side)
 const top=37.96
 q.box(0,(first+top)/2,-.319,core*2,top-first,.614,chalk,M.STUCCO)
 for(const s of [-1,1]){
  const w=A-core
  q.box(s*(A-.056),(first+upper)/2,-.043,.078,upper-first,.12,silver,M.METAL)
  q.box(s*(core+.016),(first+top)/2,-.08,.058,top-first,.213,linen,M.STUCCO)
  for(let i=0;i<11;i++){
   const t=q.sub(s*(core+w*.5),0,0,first+i*rise)
   t.front(0,1.272,-.376,w,2.621,panes[(i+6+s)%7],M.WINDOW)
   t.box(0,2.652,-.184,w-.012,.203,.379,stone,M.STUCCO)
   t.front(0,.509,-.037,w,.997,dark[(i+2+s)%5],M.GLAZE)
   t.box(0,.564,-.004,.062,1.103,.081,linen,M.METAL)
   t.box(0,sill,-.003,w,.071,.126,bronze,M.METAL)
   if(l)t.front(0,2.667,.016,w,.138,bronze,M.METAL)
  }
 }
 // The supporting wall dividers have a shallow reveal. Each end has
 // the same stack axes. Windows on the top level are set under the edge.
 for(let j=-3;j<=3;j++){
  if(j===0&&!l)continue
  q.front(j*3.918,19.706,-.009,.028,33.287,0xaaa599,M.METAL)
 }
 for(let i=0;i<12;i++){
  const y=first+i*rise
  for(let k=0;k<4;k++){
   const x=(k-1.5)*4.32
   let g=q.sub(x,0,0,y+1.08)
   const w=1.713,h=.891
   g.front(0,h/2,.001,w+.143,h+.115,stone,M.STUCCO)
   g.front(0,h/2,.009,w,h,head,M.METAL)
   for(const s of [-1,1]){
    const u=(i*2+k+s+10+side*5)%7
    g.front(s*.417,h/2,.021,.798,h-.093,panes[u],u<3?M.BLINDS:M.WINDOW)
   }
   if(l){
    g.box(0,-.032,.083,w+.16,.073,.234,linen,M.STONE)
    for(const s of [-1,1])g.box(s*.864,.433,.047,.062,.944,.132,linen,M.METAL,13)
    g.box(0,.448,.051,.035,.908,.089,stone,M.METAL,13)
    g.box(0,.906,.044,w+.188,.066,.178,chalk,M.STUCCO)
   }
  }
  if(l)q.front(0,y+.103,-.006,2*core,.021,tint(stone,1.018),M.STUCCO)
 }
 q.box(0,36.413,.233,2*core+.181,.121,.772,stone,M.METAL)
 q.box(0,37.977,-.229,2*core+.167,.17,.675,linen,M.METAL)
 if(l)for(let j=-19;j<=19;j++){
  const x=j*.612
  q.box(x,37.202,.022,.073,1.49,.097,linen,M.STUCCO,13)
 }
}

// A recessed thirteenth level under the projecting pale canopy. At the
// pool side the louvred roof edge is higher than the carport side.
function penthouse(f,l){
 f.box(0,upper-.099,0,2*A-.022,.184,2*B-.014,stone,M.STUCCO)
 f.box(-.286,roof+.693,0,2*core+.426,1.532,2*B-1.25,stone,M.GRAVEL)
 f.box(0,roof-.088,0,2*A-.047,.196,2*B-.163,linen,M.STUCCO)
 for(let s of [-1,1]){
  const q=face(f,s).sub(0,0,0,upper)
  q.box(0,.973,0,2*B,.091,.113,bronze,M.METAL)
  q.box(0,.035,0,2*B,.093,.13,bronze,M.METAL)
  for(let i=0;i<28;i++){
   const x=(i-13.5)*panel
   q.front(x,1.394,-2.515,panel,2.864,panes[(i+5+s)%7],i%9<4?M.WINDOW:M.BLINDS)
   q.front(x,.498,-.022,panel,.856,dark[1],M.GLAZE)
   q.box(x-panel*.5,.494,.011,.043,1,.067,silver,M.METAL,13)
   if(!l)continue
   q.box(x-panel*.5,1.426,-2.473,.055,2.864,.076,linen,M.METAL,13)
   if(i%3===0)q.box(x,1.426,-.781,.066,2.879,.069,linen,M.METAL,13)
  }
  q.box(0,roof-upper-.041,.096,B*2+.203,.187,.296,linen,M.STUCCO)
  const z=s<0?-.51:-2.987
  q.box(0,3.894,z-.328,B*2-8.37,1.569,.686,chalk,M.STUCCO)
  q.box(0,4.711,z-.109,B*2-7.912,.115,1.062,stone,M.METAL)
  for(let a of [-1,1])q.box(a*(B-4.127),3.901,z-1.715,.114,1.597,3.447,stone,M.STUCCO)
  if(l){
   for(let a=-22;a<=22;a++)q.box(a*.715,3.894,z+.041,.071,1.543,.088,linen,M.METAL,13)
   for(let a=-7;a<=7;a++)q.box(a*2.23,3.801,z-.508,.071,1.614,.167,stone,M.METAL)
  }
 }
 f.box(-.496,39.508,0,12.835,2.936,22.676,chalk,M.STUCCO)
 f.box(-.496,40.958,0,13.065,.175,22.932,stone,M.GRAVEL)
 f.box(-8.981,39.503,.365,4.917,2.87,6.326,stone,M.STUCCO)
 for(let [x,z] of [[.761,-12.312],[.782,12.457],[7.954,.188]]){
  const q=f.sub(x,z)
  q.box(0,38.959,0,2.979,2.039,3.213,stone,M.METAL)
  q.pole(0,0,39.923,.631,1.352,0x827d72,M.METAL,1.267,14)
  q.pole(0,0,40.552,.034,1.131,0x4c4640,M.METAL,1.131,14)
  if(l){
   for(let a=-3;a<=3;a++)q.box(0,40.594,.266*a,2.13,.032,.039,stone,M.METAL)
  }
 }
 if(!l)return
 for(let [x,z,w,d,h]of [[4,-4.41,2.894,2.813,.968],[-.432,6.841,1.726,3.222,1.108],[3.126,-9.013,3.822,2.617,.861],[-1.457,-3.811,2.463,2.389,1.084]]){
  f.box(x,41.029+h*.5,z,w,h,d,stone,M.METAL)
  f.box(x,41.082+h,z,w+.107,.107,d+.107,linen,M.METAL)
  for(let k=0;k<5;k++)f.front(x,41.16+.121*k,z+d/2+.024,w*.71,.058,channel,M.METAL)
 }
 for(let [x,z,h]of [[-4.42,-9.87,.712],[-5.121,-6.43,.991],[2.366,9.27,1.561],[1.232,.82,1.24]]){
  f.pole(x,z,41.021,h,.143,stone,M.METAL)
  f.pole(x,z,41.021+h,.201,.225,channel,M.METAL)
 }
}

// The lobby can be seen from the covered approach. The two shallow
// steps, red desk surround and white lounge chairs are visible through
// the entrance. Private rooms are outside the walking area.
function reception(q,l){
 const red=0xb64332,oat=0xcac1a8,paper=0xf5f1e8,rose=0xbb6a59
 const r=rng(131559)
 q.flat(0,base+.009,-4.697,14.072,9.464,0xe9deca,M.TERRAZZO)
 q.box(0,1.432,-8.977,14.09,2.969,.188,oat,M.TRAVERTINE)
 q.box(0,2.569,-8.792,13.991,.454,.394,red,M.STUCCO)
 for(const x of [-6.92,6.92])q.box(x,1.522,-4.388,.177,2.986,9,chalk,M.STUCCO)
 q.box(-4.153,.267,-3.897,5.329,.156,4.065,stone,M.TRAVERTINE)
 q.box(-4.203,.403,-4.036,5.201,.125,3.263,stone,M.TRAVERTINE)
 q.box(-4.239,1.522,-2.836,5.028,2.481,.597,red,M.STUCCO)
 q.box(-4.179,1.403,-2.443,4.296,1.987,.276,linen,M.TRAVERTINE)
 q.box(-4.176,1.557,-2.153,3.949,1.642,.302,0xac9986,M.STUCCO)
 q.box(-4.17,.964,-1.921,4.394,.933,.584,red,M.PLANK)
 q.box(-4.21,1.371,-1.778,4.689,.097,.937,0x605247,M.PLANK)
 q.box(-4.673,1.223,-1.218,4.044,.087,.427,chalk,M.CUT_STONE)
 if(!l)return
 for(let s of [-1,1]){
  const x=-4.21+s*1.717
  q.box(x,.571,-.897,.873,.765,.492,oat,M.TRAVERTINE)
  for(let i=0;i<5;i++){
   const u=x+r.b(-.254,.254),top=r.b(1.402,1.877)
   q.pole(u,-.893,.918,top-.919,.027,0x586138,M.BARK)
   q.ball(u,top,-.893,.122,0x46653b,M.MOSS,.433,.093,6)
  }
 }
 q.box(-4.121,1.573,-1.712,.524,.295,.037,head,M.METAL)
 q.box(-4.121,1.459,-1.742,.052,.226,.041,channel,M.METAL)
 q.box(-1.714,1.47,-5.864,.482,2.671,3.414,0xb29476,M.TRAVERTINE)
 q.box(-.216,.466,-7.461,3.342,.431,.871,red,M.FABRIC)
 q.box(-.216,.918,-7.827,3.342,.893,.198,red,M.FABRIC)
 for(let i=0;i<3;i++){
  q.box(-1.304+i*.773,1.924-i*.241,-8.821,1.537,.199,.058,tint(rose,1+i*.114),M.PLANK)
  q.box(-1.304+i*.773,1.915-i*.241,-8.789,1.42,.117,.017,0xac5445,M.PLANK)
 }
 for(let [x,z,a]of [[2.885,-2.433,2.814],[4.965,-4.341,-1.572],[2.199,-5.757,.278],[1.027,-3.324,1.322]]){
  const f=q.sub(x,z,a)
  f.box(0,.372,0,.879,.312,.923,channel,M.PLANK)
  f.box(0,.544,0,.951,.267,.95,paper,M.FABRIC)
  f.box(0,.782,-.369,.935,.644,.188,linen,M.FABRIC)
  for(const s of [-1,1])f.box(s*.419,.761,.011,.126,.409,.926,linen,M.FABRIC)
 }
 q.flat(2.966,base+.021,-4.089,4.885,4.49,0xb4967d,M.FABRIC)
 q.pole(3.054,-4.069,.21,.331,.744,head,M.PLANK,.741,12)
 q.pole(3.054,-4.069,.542,.055,.872,channel,M.GLAZE,.855,16)
 q.box(5.804,1.58,-1.84,.482,2.836,.481,oat,M.TRAVERTINE)
 for(let x of [-4.222,-.891,2.453,5.768])for(let z of [-1.21,-4.422,-7.141])
  q.box(x,2.811,z,.482,.04,.464,paper,M.GLOW)
}

const entrance=2.517
function podium(f,l){
 const turn=end(f,1),rear=end(f,-1)
 f.box(0,1.503,-5.403,2*core,3.004,26.071,stone,M.STUCCO)
 f.box(0,2.918,0,2*A-.125,.207,2*B-.018,linen,M.STUCCO)
 f.box(0,.079,0,2*A,.154,2*B,stone,M.CONCRETE)
 for(const s of [-1,1]){
  const q=face(f,s)
  const w=B/5
  for(let j=0;j<10;j++){
   const x=w*(j-4.5)
   q.front(x,1.46,-1.325,w,2.771,panes[(j+3+s)%7],j%2?M.BLINDS:M.WINDOW)
   for(let k of [-.5,0])q.box(x+w*k,1.423,-1.267,.078,2.801,.085,channel,M.METAL,13)
   q.box(x,.319,-1.17,w,.347,.276,stone,M.LIMESTONE)
   q.box(x,2.586,-1.231,w,.048,.068,silver,M.METAL)
   if(!j||j===9)continue
   if(j&1)q.box(x,1.451,-.481,.429,2.847,.528,linen,M.STUCCO)
   if(l)q.box(x,2.778,-.491,.707,.042,.173,0xffecd2,M.GLOW)
  }
  rear.box(s*(A+core)/2,1.376,-.22,A-core,2.842,.428,linen,M.STUCCO)
  rear.box(s*7.932,1.381,-.825,8.031,2.817,.263,stone,M.STUCCO)
  turn.box(s*(A+core)/2,1.459,-1.641,A-core,2.814,3.221,linen,M.STUCCO)
  for(let x of [4.937,11.851])turn.box(s*x,1.427,-.453,.522,2.838,.582,stone,M.TRAVERTINE)
 }
 for(let j=0;j<8;j++){
  const x=1.019*(j-3.5)
  rear.front(x,1.463,-1.048,1.019,2.77,panes[(j+2)%7],M.BLINDS)
  rear.box(x-.497,1.427,-.993,.063,2.862,.087,channel,M.METAL)
 }
 const q=turn.sub(entrance,-1.687)
 for(const [u,w]of [[-10.815,7.849],[8.203,2.948]]){
  q.box(u,1.401,.097,w,2.866,.599,stone,M.TRAVERTINE)
  if(l)for(let i=1;i<w;i++)q.front(u-w/2+i,1.412,.404,.012,2.75,0x95836c,M.STONE)
 }
 if(l)reception(q,l)
 else q.front(0,1.506,-.61,14.031,2.912,0x776c64,M.WINDOW)
 const frame=0x847465
 entry(q,0,.104,2.096,2.846,frame,l,null,true,2.438,base)
 for(const s of [-1,1]){
  glazing(q,s*3.977,5.799,base,2.843,4,frame,l,.095,2.438,.069,.377)
  q.box(s*3.98,.247,.129,5.783,.185,.206,stone,M.STONE)
 }
 q.box(0,2.963,4.715,3.217,.251,9.206,linen,M.STUCCO)
 q.box(0,3.077,4.719,3.363,.096,9.278,silver,M.METAL)
 q.box(0,2.954,9.326,3.251,.209,.107,channel,M.METAL)
 for(let s of [-1,1]){
  for(let z of [4.782,8.519])q.box(s*1.404,1.512,z,.126,2.696,.119,frame,M.METAL)
  q.box(s*1.561,2.937,4.971,.168,.18,8.881,bronze,M.METAL)
 }
 if(l){
  for(let z of [1.331,3.841,6.338,8.585]){
   q.box(0,2.827,z,.662,.037,.321,silver,M.METAL)
   q.box(0,2.806,z,.593,.021,.243,0xffedd2,M.GLOW)
  }
  q.box(1.246,1.467,.26,.188,.354,.181,channel,M.METAL)
  q.front(1.246,1.538,.355,.146,.106,0x819089,M.GLAZE)
  sign(q,0,2.632,.246,.624,.181,'101',0xece3cf,'Sans',530,9)
 }
}

export function tower(b,_,l){
 const f=axis(b)
 podium(f,l)
 for(let s of [-1,1]){
  serviceWall(f,s,l)
  for(let k=1;k<12;k++)terrace(k,face(f,s),s,l)
 }
 penthouse(f,l)
}

export function towerWalls(g){
 const f=axis(null)
 g.rect(f,0,-.151,2*(A-1.272),2*B-2.771,.087)
 for(let s of [-1,1]){
  const q=face(f,s)
  for(let i=1;i<=7;i+=2)g.rect(q,B/5*(i-4.5),-.481,.429,.528,.043)
  for(let j of [-1,1])g.rect(q,j*(B-1.623),-1.193,3.24,2.412,.052)
 }
 const front=end(f,1)
 for(let s of [-1,1]){
  for(let x of [4.937,11.851])g.rect(front,s*x,-.453,.522,.582,.045)
  for(let z of [4.782,8.519])g.rect(front,entrance+s*1.404,z-1.687,.126,.119,.063)
 }
}
