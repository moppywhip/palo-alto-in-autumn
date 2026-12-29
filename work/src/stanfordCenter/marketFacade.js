// The Street Market corner turns through two equal 45 degree bends.
// Project the horizontal trim and seams to a common mitre rather than
// punching a square parapet through both curved roof ends.
import {M,pi,sin,cos,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {letters,soffitLamp,slab} from '../stanfordMall/shopfront.js'
import {blades} from '../stanfordMall/flowers.js'
import {crossing} from '../stanfordMall/parking.js'
import {site} from '../stanfordMall/axis.js'
import {streetItem} from '../stanfordMall/walk.js'
import {install,pavement,block} from './structures.js'
import {edge} from './leases.js'
import {halfRoof} from './melt.js'
import {cover} from './via.js'
import {shopDoor,shell,here,pane,paper,sides} from './promenade.js'
import {pacific as u} from './gPlan.js'

const P=pi/2,iron=0x2c363c,roof=0x777a7c,pale=0xeee6ce,ash=0xb7845c,slate=0x526b7b
const R=1.561,H=8.354,H0=5.641
const front=u.q
export const bend=edge(front,u.p,1),court=edge(front,u.p,2)

function eaves(f,l,i){
 const w=f.len,n=l===2?15:l?9:4
 const a=i===0?0:.4142,b=i===2?0:.4142
 function pt(k,t){
  const x=P*k/n,d=R*(1-cos(x))
  return [a*d+t*(w-(a+b)*d),H+R*sin(x),-d]
 }
 for(let k=0;k<n;k++){
  f.b.quad(...[[k,0],[k,1],[k+1,1],[k+1,0]].map(j=>f.p(...pt(...j))),roof,M.METAL)
  if(l)for(let j=0,m=Math.round(w/.361);j<=m;j++){
   const A=pt(k,j/m),B=pt(k+1,j/m)
   f.pipe(A,B,.017,iron,M.METAL,.016,4,false)
  }
 }
 f.b.quad(...[pt(n,0),pt(n,1),[w-2.017*b,H+R,-2.187],[2.017*a,H+R,-2.187]].map(j=>f.p(...j)),roof,M.METAL)
 for(let [y,h,c]of [[H,.161,iron],[H-.17,.199,0xa3a997],[H-.67,.866,0x9f9f93],[H-1.164,.068,iron]])
  f.box(w/2,y,-.119,w,h,.317,c,M.METAL)
}
function screen(f,l,w,pergola){
 const base=3.488,n=16
 f.box(w/2,5.826,-.124,w,4.618,.202,0xe0d7c6,M.STUCCO)
 if(pergola){
  glazing(f,w*.521,w*.576,3.916,5.499,5,iron,l,.015,0,.056,.231)
  f.box(w*.52,4.78,.049,w*.585,1.676,.071,0x4c4441,M.WINDOW)
 }
 for(let i=0;i<=n;i++){
  let y=base+(8.014-base)*i/n
  f.box(w*.5,y,.157,w,.082,.137,tint(ash,1-.067*(i%3)),M.PLANK)
 }
 for(let j=0,m=Math.ceil(w/1.552);j<=m;j++)
  f.box((w-.069)*j/m+.034,5.813,.089,.048,4.779,.092,iron,M.METAL)
 const x=pergola?3.476:w/2
 f.box(x,6.442,.258,4.771,1.269,.129,0x443a2b,M.METAL)
 letters(f,x-.383,6.644,.333,3.868,.641,'Pacific Catch',paper,'Snell Roundhand',694,0,true,.033)
 sign(f,x,6.053,.336,2.874,.183,'WESTCOAST FISH HOUSE',paper,'Sans',725,1,true,true)
 if(l){
  const s=f.sub(x+1.721,.339,0,6.597)
  const g=(a,b,y)=>s.b.tri(s.p(a,0,.011),s.p((a+b)*.5,y,.011),s.p(b,0,.011),paper,M.GLOW)
  for(let k of sides)g(-.473,.301,k*.191)
  s.b.tri(s.p(.459,.204,.017),s.p(.103,0,.017),s.p(.459,-.184,.017),paper,M.GLOW)
  s.disk(-.248,.021,.021,.022,.022,iron,M.METAL)
 }
}
function awning(f,l,x,w){
 const p=f.sub(x,0),a=w*.5,d=1.721,y=3.007,h=2.523
 p.b.quad(p.p(-a,y,d),p.p(a,y,d),p.p(a,y+h,.037),p.p(-a,y+h,.037),0xa6b0b4,M.FABRIC)
 p.box(0,y-.081,d-.022,w,.178,.083,0xa4aeb3,M.FABRIC)
 for(let s of sides){
  const x=a*s
  p.b.tri(p.p(x,y,d),p.p(x,y+h,.037),p.p(x,y,.037),0x7d858b,M.FABRIC)
  if(!l)continue
  for(let u of [.184,.256]){
   let t=a-u
   p.beam([t*s,y+.161,d-.104],[t*s,y+h-.161,.163],.024,.039,paper,M.FABRIC)
   if(s>0)p.box(0,y+u,d-.662*u+.014,w-u*2,.028,.036,paper,M.FABRIC)
  }
 }
 if(l)p.box(0,y+h-.137,.145,w-.385,.031,.033,paper,M.FABRIC)
}
function panel(f,l,a,b,n,sill=.161,h=2.919){
 const w=b-a
 if(sill>.006)pane(f,a,b,sill,pale,.027,0,.213,M.STUCCO)
 glazing(f,(a+b)*.5,w,sill,h,n,iron,l,-.082,1.899,.067,.463)
 if(l)for(let y of [1.256,2.415])if(y>sill)f.box((a+b)*.5,y,-.063,w,.044,.091,iron,M.METAL)
}
function pier(f,l,x,w=.469){
 f.box(x,1.788,-.052,w,3.573,.533,slate,M.TILE)
 f.box(x,.111,.032,w+.011,.217,.491,iron,M.METAL)
 if(!l)return
 for(let j=1;j<4;j++)f.box(x+w*(j/4-.5),1.861,.221,.009,3.155,.014,0xa9b3ac,M.METAL)
 f.box(x,2.51,.336,.177,.358,.235,iron,M.METAL)
 f.box(x,2.51,.382,.178,.267,.229,0xffca81,M.GLOW)
}
function north(f,l){
 eaves(f,l,0)
 const x=4.443
 screen(f,l,x,false)
 pane(f,x,u.w,7.335,pale,-.006,2.919,.255,M.STUCCO)
 pane(f,0,x,3.623,slate,-.008,0,.266,M.TILE)
 f.box(1.546,1.258,.019,1.395,2.522,.043,iron,M.METAL)
 sign(f,1.528,1.713,.046,.877,.079,'SERVICE',pale,'Sans',550,2)
 for(let [a,b]of [[4.71,10.668],[11.192,17.397],[20.034,23.823],[24.321,27.947]]){
  panel(f,l,a,b,Math.ceil((b-a)/1.257),.764)
  awning(f,l,.5*(a+b),b-a+.054)
 }
 shopDoor(f,{entry:18.721,width:1.952},l,2.922,ash,-.102,iron,2.484)
 for(let X of [4.451,10.935,17.638,19.829,24.072,28.045])pier(f,l,X)
 if(l)for(let [a,b]of [[5.224,10.466],[11.256,17.415],[20.097,23.837],[24.411,27.998]]){
  for(let y of [3.005,5.67])f.box((a+b)/2,y,.009,b-a,.069,.137,ash,M.MAPLE)
 }
}
function diagonal(f,l){
 eaves(f,l,1)
 screen(f,l,f.len,true)
 pane(f,0,f.len,3.558,slate,-.034,2.915,.221,M.TILE)
 panel(f,l,.145,5.673,5,.676)
 panel(f,l,6.219,9.18,3,.49)
 panel(f,l,11.621,12.202,1,.061)
 shopDoor(f,u,l,2.943,ash,-.117,iron,2.486)
 for(let X of [.177,5.918,9.196,11.546,12.174])pier(f,l,X,.382)
 for(let j=0;j<5;j++)f.box(5.827,2.993+j*.117,.134,11.432,.037,.286,ash,M.PLANK)
 if(!l)return
 for(let i=0;i<13;i++)soffitLamp(f,.444+i*.941,3.456,.173,l,iron,.062)
 f.box(9.186,3.105,.817,3.351,.119,1.726,0xc9c8bf,M.METAL)
 f.box(9.183,3.017,1.646,3.372,.073,.113,pale,M.METAL)
}
function west(f,l){
 eaves(f,l,2)
 pane(f,0,f.len,7.341,pale,-.007,3.171,.293,M.STUCCO)
 f.box(f.len/2,3.41,.035,f.len,.423,.28,iron,M.METAL)
 for(let x of [.203,3.852,7.559,11.46])pier(f,l,x)
 for(let [a,b]of [[.432,3.61],[4.089,7.335],[7.78,11.224]]){
  panel(f,l,a,b,3,.291,3.241)
  awning(f,l,(a+b)*.5,b-a+.176)
 }
}
function frontage(plan,a,b,c){
 // Recess the kerb into the walk and continue its slope onto the
 // crosswalk. The two landings opposite are different lengths.
 const z=-72.336,r=1.098,d=1.286
 pavement(plan,[[a,-68],[a,z],[c-r,z],[c-r,z+d],[c+r,z+d],[c+r,z],[b,z],[b,-68]],0xd8cdbb,.146,M.AGGREGATE)
 const f=site(null).sub(c,z+d*.5)
 plan.incline(f,2*r,d,.001,.146,0xcfbfaa,M.CONCRETE,2)
 install(plan,f,(p,_,l)=>{
  if(!l)return
  for(let j=0;j<4;j++)for(let i=-8;i<=8;i++){
   const v=.13+j*.097
   p.pole(i*.107,v-d/2,.002+v*.145/d,.009,.022,0xc2a157,M.METAL,.017,5)
  }
 },0,1.487)
}
// The service door, stair and janitor closet occupy the gap between
// the two kitchens. They remain closed to public circulation.
function service(plan){
 const t=front.sub(-6.03,0),w=6.03
 const outline=[[0,0],[w,0],[w,-13.654],[1.334,-13.654],[1.334,-19.912],[0,-19.912]]
 plan.envelope(outline.map(p=>here(t,...p)),'#bdb5a5')
 block(plan,t.sub(3.069,-6.762),5.874,13.456)
 install(plan,t,(p,_,l)=>{
  slab(p,outline,8.532,.265,0x958a7b,M.ROOF)
  p.box(w/2,4.248,-6.137,w-.068,8.496,12.26,0xdaced0,M.STUCCO)
  halfRoof(p,l,w,8.354,1.56)
  p.box(3.265,2.417,.006,4.136,4.811,.257,0xc5b89e,M.TRAVERTINE)
  p.box(3.265,1.609,.138,3.256,3.216,.14,0x78746a,M.METAL)
  p.box(3.265,6.154,.048,4.169,1.972,.149,0xb4a590,M.METAL)
  for(let i=0;i<18;i++)p.box(3.265,5.341+i*.094,.148,3.822,.048,.141,0xbab3a2,M.METAL)
  p.box(3.265,3.568,.176,1.487,.277,.132,iron,M.METAL)
  sign(p,3.265,3.567,.25,1.218,.094,'DELIVERIES',paper,'Sans',579,2)
  if(l)for(let i=0;i<25;i++)p.box(3.265,.097+i*.122,.218,3.235,.017,.022,0x545146,M.METAL)
  for(let x of [1.433,5.097])p.pole(x,.657,.003,1.064,.082,0xa29b89,M.METAL,.082,l?10:6)
 },null,21.143)
 for(let x of [1.433,5.097])block(plan,t.sub(x,.657),.181,.181)
 // Roof over the connection behind 705A. Stop short of the taller
 // roofs of the retail wing to avoid coplanar overlap.
 install(plan,t.sub(-4.749,-11.356),(p,_,l)=>{
  p.box(0,7.507,0,9.652,.221,7.061,0x86827b,M.ROOF)
  p.box(1.276,7.918,-.296,4.096,.77,2.271,0x938e82,M.METAL)
  if(l)for(let x of [.26,2.213])p.pole(x,-.367,8.28,.124,.713,iron,M.METAL,.713,12)
 },null,7.841)
}
export function streetMarket(plan){
 service(plan)
 frontage(plan,-221.135,-203.39,-219.404)
 frontage(plan,-203.39,-180,-195.981)
 crossing(plan,-219.404,-72.358,-219.366,-84.94,1.947,11)
 crossing(plan,-195.981,-72.358,-196.721,-86.378,2.183,12)
 pavement(plan,[[-289.273,-37.432],[-280.716,-46.548],[-275.142,-52.312],[-273.261,-55.421],[-272.439,-58.82],
  [-269.374,-62.103],[-267.098,-64.02],[-264.541,-65.761],[-262.005,-67.396],[-258.128,-69.221],[-253.858,-70.339],
  [-249.379,-71.42],[-244.902,-72.268],[-242.755,-72.192],[-240.462,-71.121],[-238.094,-69.712],[-235.943,-69.267],
  [-229.204,-69.135],[-226.971,-69.385],[-224.714,-69.723],[-222.411,-71.206],[-221.135,-72.336],[-221.135,-68],[-250.443,-68],[-250.443,-37.432]],0xcec4af,.146,M.AGGREGATE)
}
export function catchExterior(plan){
 cover(plan,u,H0,9.013,0xded1b8,M.STUCCO,[1,2])
 shell(plan,u,{height:H0,skip:[1,2],ceiling:pale,paving:M.STRIP_OAK,finish:0xe5ba89,wallColor:0xfff6dc,wallMat:M.STUCCO,more:{0:[18.721,1.952]}})
 for(let [i,body]of [north,diagonal,west].entries()){
  const e=edge(front,u.p,i)
  install(plan,e.sub(e.len/2,0),(p,_,l)=>{
   const f=p.sub(-e.len/2,0)
   f.len=e.len
   body(f,l)
  },0,e.len/2+2.109)
 }
}

function planter(f,l,w){
 f.box(0,.292,0,w,.583,.571,iron,M.METAL)
 f.box(0,.579,0,w-.038,.039,.482,0x554939,M.SOIL)
 const R=rng(f.x+f.z)
 for(let j=0,n=Math.ceil(w/.253);j<n;j++){
  const x=((j+.5)/n-.5)*w
  f.ball(x,.626,.026,.133,R.pick([0x586438,0x5a7936,0x394327]),M.SHRUB,.171,.211,6)
  if(l)blades(f,x,.591,.009,.178,R.b(.21,.477),0x748b41,R,8)
 }
}
function standingMenu(f,l){
 f.box(0,.029,0,.49,.049,.424,iron,M.METAL)
 f.box(0,.621,0,.044,1.232,.047,iron,M.METAL)
 f.box(0,1.188,0,.625,.537,.063,iron,M.METAL)
 f.box(0,1.194,.033,.571,.489,.017,paper,M.MATTE)
 if(!l)return
 sign(f,0,1.319,.049,.37,.077,'Pacific Catch',iron,'Snell Roundhand',642,0)
 for(let i=0;i<7;i++)for(let x of [-.129,.133])
  f.box(x,1.249-i*.039,.044,.166+(i%3)*.021,.009,.008,slate,M.MATTE)
}
function patioRail(plan,f,w){
 block(plan,f,w,.126)
 install(plan,f,(p,_,l)=>{
  p.box(0,.293,0,w,.563,.135,0x9e9c8c,M.CUT_STONE)
  p.box(0,.575,0,w+.016,.056,.154,0xc4bba9,M.STONE)
  p.box(0,1.133,0,w,.046,.062,iron,M.METAL)
  for(let j=0,n=Math.ceil(w/1.586);j<=n;j++)p.box((j/n-.5)*w,.839,0,.049,.593,.061,iron,M.METAL)
  p.front(0,.836,0,w,.544,0x460000,78,[0,0,1,1])
 },null,w*.5+.176)
}
export function catchWalk(plan){
 for(let [x,z,w]of [[5.581,.774,1.263],[7.515,.762,1.699],[9.763,.749,1.409],[12.357,.749,1.763],[15.935,.722,2.147],[25.776,.675,.729]]){
  const f=front.sub(x,z)
  block(plan,f,w,.582)
  install(plan,f,(p,_,l)=>planter(p,l,w),0,w*.5+.492)
 }
 const bench=front.sub(26.722,.689)
 block(plan,bench,1.158,.539)
 plan.bench(bench,1)
 install(plan,bench,(f,_,l)=>{
  for(let x of [-.495,.495])f.box(x,.214,0,.118,.417,.489,ash,M.PLANK)
  f.box(0,.417,0,1.159,.095,.531,ash,M.MAPLE)
 },0,.839)
 const menu=bend.sub(9.039,1.201,.131)
 block(plan,menu,.578,.383)
 install(plan,menu,standingMenu,0,.597)
 for(let [x,z,h]of [[.161,.312,.221],[.797,1.668,.331],[6.591,2.474,-.277],[11.923,.896,.249]]){
  const p=bend.sub(x,z,h)
  block(plan,p,.49,.49)
  install(plan,p,(f,_,l)=>planter(f,l,.518),0,.784)
 }
 for(let [x,z,a,n]of [[4.037,3.016,0,6.261],[.671,1.671,P,2.691],[7.643,2.686,-.583,1.218],[8.177,1.36,P,1.868]])patioRail(plan,bend.sub(x,z,a),n)
 for(let x of [4.27,6.92]){
  const p=bend.sub(x,2.951)
  block(plan,p,.11,.111)
  install(plan,p,(f,_,l)=>f.box(0,1.666,0,.126,3.33,.118,iron,M.METAL),null,.283)
 }
 install(plan,bend.sub(4.196,1.549),(f,_,l)=>{
  f.box(0,3.331,0,7.93,.147,3.181,iron,M.METAL)
  for(let z of [-1.177,.028,1.209])for(let i=0;i<9;i++){
   const x=(i-4)*.883
   const y=3.187-(1-(i-4)**2/16)*.144
   f.box(x,y,z,.049,.078,.048,iron,M.METAL)
   f.ball(x,y-.067,z,.041,0xffce97,M.GLOW,.057,.042,7)
   if(i===8)continue
   f.pipe([x,y,z],[x+.883,3.187-(1-(i-3)**2/16)*.144,z],.011,iron,M.METAL,.01,4,false)
  }
 },0,4.796)
 streetItem(plan,...here(bend,7.168,4.249),bend.a,'light',1)
 // Two ranks of brushed-steel hoops near the red curb.
 for(let [x,z]of [[21.118,4.183],[25.198,3.168]]){
  const p=front.sub(x,z,.185)
  block(plan,p,2.664,.749)
  install(plan,p,(f,_,l)=>{
   for(let i=0;i<4;i++){
    const t=f.sub((i-1.5)*.778,0,P)
    const v=a=>[.392*cos(a),.392+.392*sin(a),0]
    for(let k=0;k<15;k++)t.pipe(v(2*pi*k/15),v(2*pi*(k+1)/15),.027,0xc5bcae,M.CHROME,.027,6,false)
    t.box(0,.053,0,.145,.116,.049,iron,M.METAL)
   }
  },0,1.817)
 }
}
