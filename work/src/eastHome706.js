// Two present-day suites share the 1949 single-story building at
// Webster and Forest. The lot is entered only from Forest.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {room,entry,glazing,counter,tablet} from './display.js'
import {skin,border,pair} from './eastHomeParts.js'
import {cooler,slider} from './eastHomeModern.js'
import {letters,grille} from './eastMasonry.js'
import {bush,pots,tuft} from './garden.js'
import {specs} from './motors.js'

const h=pi*.5,bronze=0x49443b,iron=0x373733,putty=0xc3b39a,light=0xe0d7c6
const blue=0x376987,teal=0x2a7168,cream=0xf6eede,grey=0xb1a598
const clerestory=0x879394,wood=0x986040,panel=0x846345,bark=0x795439
const granite=0xb3a897,canopy=0x706451,mat=0xb8b3a7
export const surgeryCars=[
 [650.718,313.503,.009,3,0xb6b6b0,.146],
 [650.864,319.083,pi-.016,2,0x28404f,.146]
]
export function install706(data){
 const r=data.b.find(row=>row[0]===55890)
 if(!r)return
 // Survey outline is the metal fascia. Inset the low walls and keep
 // the walk to each door clear along both sides of the overhang.
 r[4]=[649.957,310.463,657.922,310.463,657.922,305.843,661.209,305.843,661.209,312.119,654.073,312.119,654.073,320.626,671.351,320.626,671.351,294.639,649.957,294.639]
 r[5]=8
 r[6]=6.363
 if(r[11]?.[2]){
  r[11][2][0]=1.654
  r[11][2][3]=[14.359,1.325]
 }
}
function cabinet(q,l,w){
 q.box(0,1.201,0,w,1.898,.262,wood,M.MAPLE,31)
 q.front(0,1.261,.132,w-.085,1.669,light,M.STUCCO)
 for(let j=0;j<5;j++){
  const y=.478+j*.341
  q.box(0,y,.139,w-.041,.038,.234,cream,M.PLANK)
  if(l<2)continue
  // A shelf of small frames in varied tortoiseshell tones.
  for(let i=0;i<4;i++){
   const p=q.sub((i-1.5)*.324,.181,0,y)
   const color=[0x5b4335,0x3e4542,0x75483b,0x916640][(j+i*3)%4]
   for(let s of pair){
    p.ring(s*.04,.068,0,.029,.019,.008,color,M.METAL,9,0,pi*2)
    p.box(s*.068,.044,-.025,.01,.053,.01,color,M.METAL)
   }
   p.box(0,.073,0,.032,.009,.012,color,M.METAL)
  }
 }
}
function waiting(q,l,first){
 const name=first?'One Medical':'FishmanVision',mark=first?teal:blue
 const floor=.253,top=2.827
 room(q,5.811,top,4.933,0xe5ddca,0xbfb4a1,cream,floor)
 if(l){
  const a=q.sub(.212,-2.724,-.138)
  counter(a,2.073,1.252,.763,first?0xb99b79:0x8b7455,cream,M.MAPLE,floor)
  tablet(a,-.522,-.052,1.252,l,0)
  tablet(a,.61,.26,1.252,l,1)
  for(let i=0;i<15;i++)a.box(i*.132-.926,.717,.387,.017,.762,.045,0x917253,M.MAPLE,29)
  q.box(-.082,1.515,-4.794,3.187,2.641,.194,0xece6d7,M.STUCCO)
  sign(q,0,2.076,-4.686,1.865,.301,name,mark,first?'Sans':'Fraunces',526,2)
  q.box(1.77,1.414,-4.697,.795,2.405,.182,0x9b825e,M.MAPLE)
  q.box(-2.21,1.399,-4.657,1.104,2.34,.241,0x856345,M.MAPLE)
  if(!first)cabinet(q.sub(2.679,-2.131,h),l,1.448)
  else pots(q.sub(2.183,-3.155),0,.02,rng(590),l,1.32,0xf6ead6,floor)
  for(let i=0;i<3;i++){
   const p=q.sub(-2.323,-1.011-i*.844,-h)
   p.box(0,.516,0,.578,.543,.588,0x7b6551,M.MAPLE)
   p.box(0,.716,0,.669,.184,.671,first?0x979573:0x927a65,M.FABRIC)
   p.box(0,.952,-.259,.669,.59,.172,first?0x8d8b70:0x907964,M.FABRIC)
  }
  q.box(.178,2.7,-1.734,2.46,.087,.099,bronze,M.METAL)
  for(let i=-1;i<=1;i++){
   const a=q.sub(.178+i*.796,-1.734)
   a.pole(0,0,2.339,.449,.013,bronze,M.METAL)
   a.pole(0,0,2.168,.214,.159,0xcab581,M.METAL,.087,9)
   a.pole(0,0,2.147,.029,.143,0xffefd7,M.GLOW,.143,9)
  }
 }
 const p=q.sub(.309,.041)
 entry(p,0,0,1.441,2.706,bronze,l,first?590:706,true,2.369,floor,true)
 glazing(q,-1.671,2.504,floor+.04,2.679,2,bronze,l,.044,2.362,.061,.58)
 glazing(q,1.975,1.874,floor+.04,2.679,2,bronze,l,.043,2.362,.061,.551)
 q.box(.028,2.721,.103,5.789,.115,.214,light,M.METAL)
 q.box(0,.182,.273,5.888,.164,.662,granite,M.AGGREGATE,31)
 q.flat(.263,.251,.437,1.651,.438,0x594e40,M.FABRIC)
 q.box(-.896,1.427,.114,.348,.434,.041,cream,M.PLA)
 if(l===2){
  q.front(-.895,1.543,.141,.207,.026,mark)
  for(let j=0;j<4;j++)q.front(-.895,1.454-.041*j,.14,.257,.012,grey)
 }
}
function window(q,l,x,w,high=false,privacy=.888){
 const y=high?2.063:1.563,h=high?.617:1.664
 slider(q,l,x,y,0,w,h,w>2.174?3:2,bronze,privacy,clerestory)
 q.box(x,y-.511*h-.068,.076,w+.217,.113,.134,bronze,M.METAL)
 q.box(x,y+.5*h+.043,.092,w+.176,.079,.221,bronze,M.METAL)
 if(!high)q.box(x,y+.314,.077,w+.008,.066,.092,bronze,M.METAL,29)
}
function redwood(q,l,w,y=2.691){
 q.front(0,1.521,.021,w,2.319,panel,M.MAPLE)
 if(!l)return
 const n=Math.round(w/.173),R=rng(w*13)
 for(let i=0;i<n;i++){
  q.front(w*((i+.5)/n-.5),1.512,.026,w/n-.011,y-.431,tint(wood,R.b(.823,1.045)),M.PLANK)
 }
}
function wing(f,l,x,z,X,Z,t){
 const a=(x+X)*.5,b=(z+Z)*.5,w=X-x,d=Z-z
 f.box(a,t-.229,b,w-.081,.226,d-.081,panel,M.MAPLE)
 f.box(a,t-.079,b,w,.197,d,canopy,M.STUCCO,31)
 f.box(a,t+.011,b,w+.113,.094,d+.102,bronze,M.METAL,31)
 f.flat(a,t+.063,b,w-.212,d-.218,mat,M.ROOF)
 if(!l)return
 f.box(a,t-.188,b,w+.044,.052,d+.053,0x807460,M.METAL,15)
 for(let s of pair){
  f.box(a,t+.059,b+(d*.5-.023)*s,w+.068,.06,.154,0xa49c86,M.METAL,31)
  f.box(a+(w*.5-.022)*s,t+.059,b,.151,.062,d-.105,0x9a8d7c,M.METAL,31)
 }
}
function roof(f,l){
 wing(f,l,649.135,292.944,672.543,305.911,3.147)
 wing(f,l,649.138,305.902,658.043,310.779,3.116)
 wing(f,l,661.077,305.887,672.561,311.981,3.202)
 wing(f,l,653.591,311.731,672.713,321.128,3.193)
 // Two runs of rooftop ducting beside the small internal court.
 f.box(653.658,3.46,302.963,.641,.489,13.936,0xb9b3a6,M.METAL)
 f.box(663.218,3.499,298.394,6.645,.528,.772,0xb9b6ab,M.METAL)
 for(let [x,z,w,d,y] of [[655.188,297.269,1.079,1.421,.799],[653.527,302.441,1.014,1.613,.935],[653.592,307.146,1.234,1.634,.849],[664.755,299.838,1.391,1.473,.914],[662.428,311.511,1.298,1.262,.667]])cooler(f.sub(x,z,0,3.197),l,w,d,y)
 if(!l)return
 for(let j=0;j<8;j++)f.box(653.662,3.471,297.682+j*1.551,.743,.57,.073,putty,M.METAL,31)
 for(let z of [295.072,297.179,299.53])f.box(666.338,3.371,z,.245,.287,2.458,light,M.METAL)
}


function doors(q,l,first){
 waiting(q,l,first)
 const panel=first?teal:blue
 const mark=first?'One Medical':'FishmanVision'
 const x=first?4.746:-4.764
 redwood(q.sub(x,0),l,3.526)
 q.box(x,1.964,.087,2.595,.664,.121,0xf4efe5,M.STUCCO)
 q.box(x,1.717,.158,2.384,.033,.032,panel,M.METAL)
 letters(q,x,1.992,.158,2.211,.311,mark,panel,first?'Sans':'Fraunces',623,1)
 q.box(x,2.416,.131,1.361,.054,.096,bronze,M.METAL)
 q.box(x,2.391,.163,1.289,.019,.059,0xfff2df,M.GLOW)
 for(let s of pair)q.pole(2.964*s,.946,.129,2.739,.062,bronze,M.METAL,.062,8)
 const q0=q.sub(.314,.462)
 const end=first?2.719:2.763
 q0.b.quad(q0.p(-1.037,.142,end),q0.p(1.037,.142,end),q0.p(1.037,.259,0),q0.p(-1.037,.259,0),granite,M.AGGREGATE)
 for(let s of pair){
  const x=s*.952,R=0x766e60
  q0.beam([x,.234,.063],[x,.127,end-.026],.095,.124,light,M.CONCRETE)
  q0.pipe([x,1.155,.078],[x,1.033,end-.083],.034,R,M.METAL)
  q0.pipe([x,.786,.125],[x,.663,end-.143],.024,R,M.METAL)
  for(let p of [.106,end-.107])q0.pole(x,p,p>1?.158:.259,.902,.034,R,M.METAL)
  if(l){
   for(let k of [0,1])q0.pipe([x,1.155-k*.122,k*(end-.165)+.078],[x,1.065-k*.122,k*(end+.122)-.071],.034,R,M.METAL)
   q0.pole(x,.059,.25,.079,.073,R,M.METAL)
  }
 }
 if(l)pots(q.sub(-1.741,.982),0,0,rng(first?590:706),l,.927,0xf1d6ac)
}
function parking(f,l,nav){
 if(nav){
  for(let [x,z,a,k] of surgeryCars){
   const [L,W]=specs[k]
   nav.rect(f.sub(x,z,a),0,0,L-.127,W-.048,.096)
  }
  return
 }
 f.flat(646.524,.145,306.549,6.193,29.76,0x756f6a,M.ROAD)
 f.flat(651.78,.146,316.171,4.507,10.729,0x716b67,M.ROAD)
 f.flat(646.536,.149,292.264,5.658,1.475,grey,M.CONCRETE)
 for(let i=0;i<=3;i++){
  let z=312.102+i*2.808
  f.flat(650.871,.166,z,5.21,.078,0xdfdccb)
  if(i===3)continue
  f.box(653.128,.222,z+1.412,.149,.137,1.624,grey,M.CONCRETE,31)
  if(l===2)for(let s of pair)f.pole(653.135,z+1.409+.683*s,.289,.014,.021,bronze,M.METAL)
 }
 if(l)for(let j=0;j<7;j++)f.flat(649.037,.161,311.683-j*.053,.17,.044,grey)
}
function entryPlanting(f,l){
 const R=rng(590)
 for(let [x,z,w,d,m,c,a=0] of [
  [654.856,293.124,8.516,1.654,.553,0x486438],
  [665.947,293.246,8.245,1.596,.653,0x4d632f],
  [672.971,298.746,9.681,1.614,.576,0x496537,-h],
  [673.14,309.521,4.148,1.863,.741,0x566334,-h],
  [673.012,315.766,7.065,1.824,1.023,0x546532,-h],
  [643.904,313.043,5.413,1.321,1.191,0x526134,h]
 ])border(f.sub(x,z,a),l,w,d,m,c,0,x)
 border(f.sub(659.374,308.413),l,2.118,3.746,1.616,0x4c6434,0,706)
 if(!l)return
 for(let i=0;i<10;i++){
  bush(f,664.721+R()*5.447,.133,292.411+R()*.512,.447,.437+R()*.271,0x657930,R,l,i%2?0:0xcb8963)
  tuft(f,673.967,.118,312.041+R()*6.544,.543,.433+R()*.125,0x6c7e45,R)
 }
 for(let i=0;i<4;i++)bush(f,651.484+i*1.702,.117,293.157,.618,.716+R()*.431,0x496636,R,l)
 for(let j=0;j<5;j++)bush(f,671.933+R()*.811,.12,313.835+j*1.534,.812,1.334+R()*.301,0x425c33,R,l,0xf7dbbc)
}
export function forest590(b,r,l,nav){
 const f=new Frame(b)
 const forest=f.sub(660.492,294.601,pi),webster=f.sub(671.381,305.455,-h)
 parking(f,l,nav)
 if(nav){
  for(let q of [forest,webster]){
   for(let s of pair){
    nav.rect(q,.314+s*.953,1.828,.067,2.784,.059)
    nav.rect(q,s*2.963,.954,.133,.131,.053)
   }
  }
  nav.rect(f,673.144,315.211,1.254,7.131,.047)
  return
 }
 const V=(x,z,X,Z,t=2.907)=>skin(f,(x+X)/2,(z+Z)/2,X-x,Z-z,.097,t,putty,M.STUCCO)
 // Leave hollow rooms behind the two glass bays, with separate
 // waiting areas and a private courtyard between the rear wings.
 V(649.952,294.641,657.607,310.462)
 V(663.395,294.633,671.355,302.576)
 V(657.539,299.491,663.421,305.841)
 V(661.204,305.822,666.466,312.241)
 V(666.432,302.312,666.549,305.994)
 V(666.442,308.344,671.348,312.273)
 V(654.071,312.117,671.357,320.761)
 V(657.534,305.782,657.949,310.452)
 V(663.322,301.909,666.433,305.999)
 roof(f,l)
 doors(forest,l,true)
 doors(webster,l,false)
 window(forest,l,8.508,2.152,true,.519)
 window(forest,l,-5.881,3.831,false,.544)
 window(forest,l,-9.202,1.472,true,.285)
 window(webster,l,5.483,3.223,false,.444)
 window(webster,l,9.291,1.673,true,.61)
 window(webster,l,-8.441,2.737,false,.941)
 window(webster,l,-12.474,2.713,true,.77)
 const rear=f.sub(662.628,320.784)
 const west=f.sub(649.919,302.392,h)
 for(let i=-2;i<=2;i++){
  window(rear,l,i*3.355,2.228,i%2===0,.937)
  window(west,l,i*3.119,1.677,i%2!==0,.587)
 }
 const work=f.sub(654.022,316.426,h)
 work.box(-.448,1.387,.016,1.202,2.362,.108,bronze,M.METAL)
 work.box(-.448,1.362,.08,1.087,2.283,.116,bark,M.PLANK)
 work.box(-.916,1.183,.152,.073,.191,.067,light,M.METAL)
 grille(work,1.514,2.037,.037,.886,.526,bronze,l)
 for(let x of [650.491,653.254,657.23])window(f.sub(x,310.493),l,0,1.051,true)
 for(let z of [295.333,302.002,309.173,319.437]){
  const a=f.sub(671.357,z,-h)
  a.pole(0,.143,.169,2.774,.047,bronze,M.METAL)
  if(l)for(let k of [.397,2.483])a.pole(0,.143,k,.049,.061,grey,M.METAL)
 }
 f.flat(660.212,.142,293.054,4.708,2.867,0x978875,M.AGGREGATE)
 f.flat(672.836,.143,305.138,2.946,4.078,0x968a7f,M.AGGREGATE)
 entryPlanting(f,l)
}

