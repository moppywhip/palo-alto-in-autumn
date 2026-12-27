// The 2017 version of 251 Lincoln. The western bay is squared off
// beyond the hip. The round vent sits just beneath the front barge.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,atan2,rng,tint} from './palette.js'
import {sash} from './carpentry.js'
import {roof} from './roof.js'
import {transomDoor,sconce,stairRun,downspout} from './woodwork.js'
import {shell,barge,clipped,cedarFence} from './lincolnDetails.js'
import {strapLeaves} from './straps.js'
import {bush,tuft,pots,greens} from './garden.js'
const plaster=0xf0ece0,trim=0xf7f2e9,snow=0xe8e3d6,slate=0x414444,timber=0x925b34,russet=0x734128,ridge=0xb68156
const patina=0x967452,stone=0xc7b6ab,glass=0x728282
export const northRamona={50567:hodges,50568:alley}
export function lincoln251(d){
 // At the centre of the western garden the 2020 canopy reaches 15.5 m.
 // In the more recent aerial only the circular well is visible under it.
 d.t=d.t.filter(t=>!(t[0]===51.5&&t[1]===826))
 for(let t of d.t)if(t[1]===837.4){
  if(t[0]===50.8)t.splice(0,9,49.122,837.319,5,7.115,2.906,.234,1,0,[5,-65,21,-31,64,-97,12])
  if(t[0]===61.5)t.splice(2,7,2,10.046,3.699,.276,1,0,[18,-26,-88,18,-19,98,-12])
  if(t[0]===74.6)t.splice(2,7,5,7.891,3.845,.355,1,0,[5,-87,-43,148,11,105,28])
 }
 d.t.push([70.087,832.092,14,5.497,2.851,.179,0,0,[14,-38,-12,88,58,-4,-61]],
  [61.019,831.186,14,3.668,1.642,.118,0,0,[14,63,-28,-26,31,12,36]],
  [55.987,831.577,17,6.251,3.443,.235,0,0,[17,-37,1,68,82,-61,-16]],
  [75.478,820.615,6,5.621,2.157,.152,0,0,[6,1,-31,16,83,-46,-30]],
  [75.761,816.484,14,6.834,2.076,.182,0,0,[14,48,86,-84,-74,16,49]])
 if(!d.shrub)return
 const out=[]
 for(let j=0;j<d.shrub.length;j+=3){
  const x=d.shrub[j]/8,z=d.shrub[j+1]/8
  if(x>45.584&&x<77.721&&z>811.351&&z<838.097)continue
  out.push(d.shrub[j],d.shrub[j+1],d.shrub[j+2])
 }
 d.shrub=out
}
function casing(f,x,y,w,h,l,n=1,upper=false){
 let a=f.sub(x,.025,0,y)
 a.box(0,0,.021,w+.241,h+.208,.086,trim,M.PLANK)
 const q=a.sub(0,.059)
 sash(q,0,0,.019,w,h,n,l?slate:trim,l,upper?2:1,glass,false)
 if(!l)return
 q.box(0,h/2+.143,.043,w+.409,.064,.221,trim,M.PLANK)
 q.box(0,h/2+.176,.078,w+.456,.029,.293,patina,M.METAL)
 q.box(0,-h/2-.113,.045,w+.418,.083,.216,snow,M.PLANK)
 q.box(0,-h/2-.067,.088,w+.467,.066,.309,trim,M.PLANK)
 for(let s of [-1,1])q.box(s*(w*.5+.123),0,.037,.11,h+.247,.179,trim,M.PLANK)
}
function fascia(f,w,l,height){
 f.box(0,.485,0,w+.137,.141,.184,trim,M.PLANK)
 if(!l)return
 for(let s of [-1,1])f.box(s*(w*.5-.067),(height+.489)*.5,.033,.139,height-.459,.109,snow,M.PLANK)
 if(height<5)return
 f.box(0,4.083,.029,w+.124,.132,.12,trim,M.PLANK)
 f.box(0,4.178,.071,w+.24,.055,.201,snow,M.PLANK)
 f.box(0,4.214,.098,w+.287,.026,.216,tint(trim,.83),M.METAL)
 f.box(0,5.928,.062,w+.149,.149,.144,trim,M.PLANK)
 for(let y of [5.85,6.04])f.box(0,y,.113,w+.337,.064,.232,trim,M.PLANK)
}
function head(f,l){
 const w=2.078,d=2.324,h=.459,y=8.013,z=824.724
 const q=f.sub(68.224,z)
 q.box(0,7.324,-.961,w-.386,1.473,1.476,snow,M.SHAKE)
 q.b.tri(q.p(-w*.5+.17,y-.038,-.218),q.p(w*.5-.17,y-.038,-.218),q.p(0,y+h-.099,-.218),trim,M.PLANK)
 for(let s of [-1,1]){
  const edge=s*w*.5
  q.b.quad(q.p(0,y+h,.07),q.p(edge,y,.07),q.p(edge,y+.089,-d),q.p(0,y+h+.089,-d),ridge,M.ROOF,[0,0,.395,.847])
  q.beam([0,y+h-.057,.024],[edge,y-.057,.024],.142,.127,timber,M.PLANK)
  q.box(s*.961,y-.094,-d*.5,.108,.117,d+.089,timber,M.PLANK)
 }
 casing(q.sub(0,-.221),0,7.549,.973,.629,l,2)
 if(!l)return
 q.box(0,8.049,-.131,1.686,.117,.211,trim,M.PLANK)
 q.box(0,7.081,-.097,1.763,.085,.261,timber,M.PLANK)
 for(let i=-2;i<=2;i++)q.box(i*.267,7.551,-.012,.021,.625,.031,trim,M.PLANK)
}
function projection(f,l){
 const side=0xefe9de
 const [left,front,right]=shell(f.b,'251porch',l,side,timber,ridge,.467,M.SHAKE,M.ROOF,stone)
 fascia(front,6.439,l,3.212)
 fascia(left,2.274,l,3.212)
 fascia(right,2.274,l,3.212)
 const q=f.sub(69.856,828.868)
 // The deep eaves carry a row of shallow corbels and a dark drip lip.
 q.box(0,3.201,-.279,7.494,.183,.533,ridge,M.PLANK)
 q.box(0,3.108,-.58,6.937,.148,.223,timber,M.PLANK)
 q.box(0,3.369,-.241,7.621,.14,.519,timber,M.PLANK)
 for(let s of [-1,1]){
  q.beam([0,5.352,.047],[s*3.865,3.205,.047],.216,.171,timber,M.PLANK)
  q.beam([0,5.468,.106],[s*3.892,3.321,.106],.065,.134,ridge,M.PLANK)
  q.beam([0,5.153,-.371],[s*3.428,3.27,-.371],.16,.306,russet,M.PLANK)
  q.box(s*3.762,3.221,-1.638,.118,.144,3.272,ridge,M.METAL)
 }
 front.pipe([0,4.017,-.038],[0,4.017,.071],.259,slate,M.METAL,.26,16)
 front.ring(0,4.017,.096,.237,.237,.049,timber,M.PLANK,24,0,pi*2)
 if(l){
  front.ring(0,4.017,.084,.282,.282,.061,trim,M.PLANK,24,0,pi*2)
  for(let i=-3;i<=3;i++)front.box(0,4.021+i*.058,.101,Math.sqrt(.226**2-(i*.058)**2)*2,.021,.032,patina,M.PLANK)
  for(let i=-6;i<=6;i++){
   q.box(i*.491,3.216,-.371,.099,.156,.641,russet,M.PLANK)
   if(l===2)q.box(i*.491,3.113,-.494,.071,.085,.317,timber,M.PLANK)
  }
 }
 // Three sash groups, their outer lights set in narrower reveals.
 casing(front,0,1.941,1.675,1.711,l,2)
 for(let s of [-1,1]){
  casing(front,2.022*s,1.934,1.158,1.703,l)
  downspout(front,3.199*s,.099,3.222,timber,l,.443)
 }
 for(let a of [left,right])casing(a,0,1.938,1.176,1.63,l)
}


function hodges(b,row,l,nav){
 const f=new Frame(b),door=f.sub(65.127,825.602)
 garden(f,l,nav)
 if(nav){
  for(let key of ['251porch','251west','251rear'])nav.poly(lincolnRoofs[key][0],.126)
  nav.rect(door,.083,1.311,2.866,2.689,.088)
  nav.rect(door,.258,3.114,1.967,1.061,.034)
  nav.rect(f,61.044,826.008,3.28,.893,.06)
  return
 }
 const [w,s,sw,p,r,n]=shell(b,50567,l,snow,timber,0xb48152,.449,M.SHAKE,M.ROOF,0xbbaea0)
 const annex=shell(b,'251west',l,0xe5e2d9,trim,0xb2aba0,.491,M.STUCCO,M.GRAVEL,stone)
 const rear=shell(b,'251rear',l,plaster,timber,ridge,.4,M.CLAP,M.ROOF,stone)
 for(let [a,W] of [[p,10.007],[r,9.524],[w,4.302],[n,11.978]]){
  fascia(a,W,l,6.048)
  if(l){
   // The almost horizontal trim beneath the shingle ends continues
   // around the corner. The gutter fractions differ on the short ends.
   a.box(0,6.138,.559,W+1.223,.139,.125,timber,M.PLANK)
   a.box(0,6.218,.582,W+1.261,.042,.141,patina,M.METAL)
   for(let x of [-W/2+.116,W/2-.147])downspout(a,x,.051,6.122,tint(trim,.91),l,.537)
  }
 }
 for(let x of [-3.225,.097,3.118])casing(p,x,4.988,1.211,1.278,l,1,true)
 for(let x of [-3.066,.311,3.212]){
  casing(r,x,5.013,1.161,1.337,l,1,true)
  if(x<2)casing(r,x,1.993,x>0?2.286:1.173,1.638,l,x>0?2:1)
 }
 for(let x of [-3.872,-.763,2.699,4.996])casing(n,x,5.029,1.116,1.289,l)
 for(let x of [-1.055,.847])casing(w,x,5.041,1.126,1.242,l)
 casing(rear[2],0,1.83,1.563,1.338,l,2)
 casing(rear[3],0,1.83,3.363,1.338,l,3)
 casing(rear[5],.08,1.846,2.796,1.282,l,3)
 // Flat-topped extension and the smaller bay facing Lincoln below it.
 const outline=lincolnRoofs['251west'][0]
 for(let i=0;i<annex.length;i++){
  if(i===5||i===3)continue
  const e=edge(outline,i),a=annex[i]
  a.box(0,7.008,0,e.w+.134,.356,.156,plaster,M.STUCCO)
  a.box(0,7.212,.018,e.w+.181,.077,.225,trim,M.PLANK)
  if(l)a.box(0,7.249,.022,e.w+.197,.021,.263,stone,M.METAL)
 }
 casing(annex[0],0,2.177,2.192,2.464,l,2)
 casing(annex[0],0,5.066,2.192,2.104,l,2)
 casing(annex[1],0,2.178,1.102,2.484,l)
 casing(annex[1],0,5.061,1.061,2.101,l)
 for(let x of [-.888,.806])casing(annex[2],x,5.059,1.139,1.965,l)
 const wide=f.sub(61.13,826.198)
 wide.box(0,1.88,-.383,3.287,3.642,.812,plaster,M.STUCCO)
 wide.box(0,3.729,-.392,3.576,.162,1.001,trim,M.PLANK)
 wide.box(0,3.79,-.386,3.771,.082,1.091,ridge,M.METAL)
 wide.box(0,.463,-.381,3.407,.2,.927,stone,M.STONE)
 casing(wide,0,2.084,2.559,2.031,l,3)
 projection(f,l)
 head(f,l)
 // Short canopy joins the main gable above the recessed entry.
 const walnut=0x743b24
 door.box(.158,.424,1.332,2.99,.671,2.705,0xc7ad96,M.STONE)
 door.box(.201,.729,1.392,3.038,.104,2.651,0xd1b99d,M.SLATE)
 door.box(.218,3.41,1.416,3.32,.134,2.814,0xb4855f,M.PLANK)
 door.box(.188,3.297,2.752,3.477,.179,.242,timber,M.PLANK)
 door.beam([.201,3.561,.107],[.201,3.485,2.817],.121,3.427,ridge,M.ROOF)
 stairRun(door.sub(.152,2.723),1.834,.78,4,.314,0xb58565,0xc0997b,l,true)
 transomDoor(door,.028,.781,walnut,trim,l,3)
 for(let side of [-1,1]){
  const x=.127+side*1.232
  door.box(x,1.969,2.54,.208,2.431,.217,trim,M.PLANK)
  door.box(x,.856,2.54,.324,.154,.329,plaster,M.PLANK)
  door.box(x,3.112,2.54,.327,.187,.353,snow,M.PLANK)
  door.box(x,3.25,2.54,.413,.115,.414,trim,M.PLANK)
  sconce(door,.941*side,2.458,.084,l)
 }
 if(!l)return
 pots(door,-.84,1.876,rng(251),l,1.062,0xe7c278,.798)
 pots(door,1.003,1.48,rng(332),l,1.173,0xf7e888,.789)
 for(let j=0;j<9;j++){
  const x=-1.266+.36*j
  door.box(x,3.291,1.418,.098,.166,2.921,patina,M.PLANK)
 }
 for(let k of [-1,1])for(let i=0;i<4;i++)door.box(.128+1.225*k,3.264+.042*i,2.53,.228+i*.039,.042,.235+i*.045,plaster,M.PLANK)
}
function alley(b,row,l,nav){
 if(nav)return
 const [w,s,e]=shell(b,50568,l,0xcdc5b8,trim,0x987354,.314,M.SHAKE,M.ROOF,stone)
 const q=new Frame(b,46.882,814.814,pi/2)
 barge(q,6.682,2.538,1.308,trim,l)
 w.box(0,1.321,.067,5.235,2.335,.135,slate,M.PLANK)
 w.box(0,2.489,.087,5.518,.133,.202,trim,M.PLANK)
 q.flat(0,.128,.614,5.627,2.112,0xcbb9a1,M.CONCRETE)
 if(!l)return
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){
  let x=(j-3.5)*.643,y=.44+.551*i
  w.box(x,y,.144,.635,.538,.04,tint(snow,.943),M.PLANK)
  w.box(x,y,.167,.566,.392,.016,i===3?glass:snow,i===3?M.WINDOW:M.PLANK)
  if(i===3)w.box(x,y,.197,.029,.398,.04,trim,M.PLANK)
 }
 for(let x of [-2.729,2.729])w.box(x,1.317,.097,.181,2.386,.245,trim,M.PLANK)
 casing(s,-1.007,1.69,1.213,.859,l,2)
 transomDoor(e,0,.228,timber,snow,l,2)
}


function rails(q,w,l,nav){
 if(nav){nav.rect(q,0,0,w,.163,.064);return}
 const n=max(1,round(w/2.067)),t=w/n
 q.box(0,.19,.002,w,.199,.212,0xac8a73,M.CONCRETE)
 q.box(0,.337,0,w,.101,.148,snow,M.PLANK)
 q.box(0,1.157,0,w,.077,.117,plaster,M.PLANK)
 q.box(0,1.205,0,w+.064,.031,.151,trim,M.PLANK)
 for(let i=0;i<=n;i++){
  const x=i*t-w/2
  q.box(x,.76,0,.134,.984,.144,snow,M.PLANK)
  if(l){
   q.box(x,1.244,0,.151,.083,.154,plaster,M.PLANK)
   q.box(x,1.284,0,.186,.033,.182,trim,M.PLANK)
  }
  if(i>=n)break
  let count=round(t/.187)
  for(let j=1;j<count;j++)q.box(x+j*t/count,.761,0,.047,.771,l?.048:.011,snow,M.PLANK)
 }
}
function garden(f,l,nav){
 // Return the pickets at the entry instead of running a bar through it.
 for(let [x,z,u,v] of [
  [45.749,833.855,65.032,833.855],[65.032,833.855,65.032,832.971],
  [66.976,832.971,66.976,833.856],[66.976,833.856,77.425,833.856],
  [77.425,833.856,77.43,811.927],[45.754,833.855,45.754,824.107]
 ])rails(f.sub((x+u)/2,(z+v)/2,atan2(v-z,u-x)),hypot(u-x,v-z),l,nav)
 cedarFence(f.sub(45.997,820.786,-pi*.5),6.796,1.744,l,nav,0x97724f,.159)
 const leaf=f.sub(65.009,832.979,-pi*.451)
 if(nav){nav.rect(leaf,.838,0,1.717,.083,.066)}
 else{
  for(let y of [.345,1.168])leaf.box(.849,y,0,1.716,.106,.103,plaster,M.PLANK)
  for(let i=0;i<13;i++)leaf.box(i*.138,.792,0,.072,.978,.065,snow,M.PLANK)
  leaf.beam([0,.349,.068],[1.719,1.158,.068],.062,.056,trim,M.PLANK)
  leaf.box(1.623,1.042,-.052,.121,.111,.071,slate,M.METAL)
 }
 clipped(f,l,nav,[
  [46.358,832.88,56.644,832.901,3.119,1.28,0x476138],
  [46.619,832.926,46.62,825.126,2.732,1.307,0x3d552f],
  [76.622,811.842,76.649,825.478,2.373,1.134,0x475739]
 ])
 if(nav){
  nav.rect(f,59.354,832.142,4.771,1.067,.081)
  nav.rect(f,70.422,832.231,5.262,1.938,.042)
  return
 }
 // Paving joints and the diagonal approach where the walkway follows
 // the steps a little to the west of the opening.
 const walk=f.sub(65.636,831.722,-.123)
 walk.flat(0,.118,0,1.736,5.741,0xc3b19b,M.CONCRETE)
 for(let k=0;k<6;k++)walk.flat(0,.127,(k-2.5)*.924,1.648,.90,k%2?0xd1bfa7:0xcdbda8,M.STONE)
 f.flat(66.027,.13,837.352,1.552,1.522,0xc4b8a5,M.CONCRETE)
 f.flat(52.221,.116,823.42,11.59,10.661,0xbaa78f,M.GRAVEL)
 f.pole(51.837,824.238,.117,.017,1.865,0x735137,M.SOIL,1.829,24)
 if(l===0)return
 let r=rng(2513)
 for(let x=46.9;x<61.15;x+=r.b(.554,1.129)){
  const h=x>56?2.141:3.514
  bush(f,x,.108,832.289+r.b(-.271,.223),r.b(1.023,1.285),r.b(.751,1.208)*h,r.pick([0x344d29,0x4b6d39,0x5c6b2b]),r,l)
 }
 for(let [x,z,u,v,n,h]of [
  [60.662,832.925,63.776,833.124,6,.75],
  [67.937,832.74,75.976,832.733,10,1.49],
  [68.512,830.461,73.962,831.319,7,.92],
  [75.995,825.238,76.299,832.668,9,1.571],
  [57.661,828.079,63.27,827.513,9,.681]
 ]){
  for(let i=0;i<n;i++){
   let t=i/(n-1)
   bush(f,x+(u-x)*t+r.b(-.147,.15),.107,z+(v-z)*t+r.b(-.33,.252),r.b(.448,.791),r.b(.636,1.456)*h,r.pick(greens),r,l,i%5?0:0xe2b297)
  }
 }
 if(l===2){
  for(let x=46.16;x<76.707;x+=r.b(.284,.413)){
   let z=837.317+r.b(-.312,.329)
   if(abs(x-66.05)<1.136||abs(x-61.5)<.329||abs(x-74.6)<.709)continue
   let size=r.b(.383,.776)
   strapLeaves(f,x,.119,z,size,r.b(.183,.398),r.pick([0x5c702c,0x527128,0x727f2a,0x708230]),r)
   if(r()<.19)tuft(f,x+.023,.132,z+.132,size*.74,.163,0xa1a244,r)
  }
 }
}

