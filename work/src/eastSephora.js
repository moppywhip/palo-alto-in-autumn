// The two street openings share a single beveled entrance. The shop
// behind is a display interior, with the doors shut to pedestrians.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {Frame} from './mesh.js'
import {glass,entry,glazing,tracklights,room,counter,tablet} from './display.js'
import {paper,reveal} from './millwork.js'
import {zinc,satin,dark,buff,pale,gray,pair,h,blocks,wallLight,greenGlass} from './eastClock.js'
const black=0x211f21,red=0xe34342,pink=0xf7baa8,rose=0xbc766b,ruby=0x973536,champagne=0xd8bca6
const pavement=0xb5a898
const palette=[red,pink,rose,ruby,0x955941,0xdea66e,0xb26256,0xe9b7ab]
const rail=0x65625e
export const openings=[
 [16.732,19.734],[21.016,23.984],[25.131,28.099],
 [29.077,32.113],[33.192,36.127],[37.307,40.377]
]
export const sides=[[159.686,162.678],[163.889,166.881],[168.024,171.017],[172.025,173.404]]

// Surrounds vary with the width of the piers. The gray monolithic
// corner stands alone between the two open faces.
function towerBase(f,l){
 const X=12.261,Z=155.2385,N=152.188,L=9.21
 const p=f.sub((L+10.391)*.5,(N+153.331)*.5)
 const q=f.sub(X,N,pi),u=f.sub(L,Z,h)
 p.box(0,2.121,0,1.181,4.224,1.143,gray,M.LIMESTONE)
 for(let j=0;j<4;j++){
  const w=j%2?1.143:1.181,v=p.sub(0,0,h*j).sub(0,j%2?.5905:.5715)
  v.front(0,.588,.004,w,.872,0xa59d91,M.LIMESTONE)
  for(let Y of [.987,1.093,2.629,4.153])v.front(0,Y,.009,w,.021,0x6c6761)
  if(j>=1&&j<=2)wallLight(v,l,0,2.747)
 }
 // Stone floor laid across the corner. The diagonal glass joinery
 // follows x + z = 168.707 from jamb to jamb.
 f.flat(X,.151,Z,6.102,6.101,pavement,M.AGGREGATE)
 f.box(X,3.838,Z,6.101,.842,6.102,0x6e6963,M.METAL,48)
 f.box(X,3.372,Z,5.989,.144,5.999,0x33312d,M.METAL,45)
 // The large reveals face each other across the doorway.
 for(let [P,w,b] of [[f.sub(14.168,153.363,h),2.35,1.117],[f.sub(10.394,157.13,pi),2.368,1.169]]){
  blocks(P,l,-w/2,w/2,.107,3.491,gray,[.989,1.092,2.629])
  if(l)P.front(0,.546,.009,w,.879,0x988e7e,M.LIMESTONE)
  if(l===2){
   P.box(-.42,1.285,.027,.183,.347,.057,0x323333,M.METAL)
   P.front(-.42,1.348,.058,.134,.068,0x6da8b5,M.GLOW)
   P.front(-.42,1.196,.059,.079,.041,satin,M.METAL)
  }
 }
 for(let [v,W,a]of [[q,3.777,-.0185],[u,3.799,-.008]]){
  const t=v.sub(a,0)
  t.front(0,3.839,0,W,.849,0x74736f,M.METAL)
  t.box(0,3.913,.014,.046,.832,.064,dark,M.METAL,29)
  t.box(0,3.063,.011,W,.625,.125,black,M.METAL,49)
  for(let Y of [2.729,3.406,4.219])t.box(0,Y,.028,W,.041,.119,zinc,M.METAL)
  sign(t,0,3.076,.081,2.635,.378,'SEPHORA',paper,'Sans',500,18,true,true)
 }
 if(l){
  for(let k of [1,2,3,4]){
   p.flat(.646+k*.904,.155,2.02,.013,5.123,0x796e62,M.MATTE)
   p.flat(2.437,.156,k*1.003,5.532,.012,0x827566,M.MATTE)
  }
  for(let [x,z]of [[10.987,153.039],[10.231,154.776],[12.442,154.123],[11.488,156.141]]){
   f.pole(x,z,3.287,.021,.063,0xffefdb,M.GLOW,.065,9)
  }
 }
 const e=f.sub(12.8725,155.8345,pi*.75),W=3.664
 e.flat(0,.171,.592,2.159,1.067,0x292526,M.FABRIC)
 e.box(0,3.103,0,W,.559,.117,0x312d28,M.METAL,59)
 if(!l){
  e.front(0,1.498,0,W,2.86,0x433936,M.GLASS)
  return
 }
 entry(e,0,0,1.974,2.863,rail,l,200,true,2.384,.165,true)
 for(let s of pair){
  glass(e,s*1.413,.849,.182,2.854,-.008,.462)
  e.box(s*1.807,1.519,0,.053,2.669,.132,rail,M.METAL)
  e.box(s*1.394,2.369,.004,.772,.059,.104,rail,M.METAL)
  if(l){
   e.front(s*1.414,1.251,.003,.608,.045,paper,M.MATTE)
   e.box(s*1.201,.944,-.298,.109,1.602,.195,black,M.METAL)
   e.box(s*1.201,1.703,-.301,.133,.061,.204,dark,M.METAL)
   e.box(s*1.201,.297,-.317,.179,.253,.317,dark,M.METAL)
  }
 }
 if(l===2){
  const v=e.sub(-1.391,.005)
  v.front(0,1.652,0,.414,.471,0x3d3536,M.METAL)
  sign(v,0,1.742,.002,.353,.062,'SEPHORA',paper,'Sans',550,8)
  for(let j=0;j<4;j++)v.front(0,1.659-j*.044,.003,.293-j*.016,.012,paper)
  sign(e,.11,1.781,.05,.124,.034,'PULL',paper)
 }
 // Two faces of the inner spandrel meet above the portal.
 e.box(0,3.193,-.025,W+.207,.662,.191,black,M.METAL,14)
 return e
}

function bottle(v,x,y,z,h,r,c,style=0){
 // At walking distance the caps, pump necks and tester sticks
 // catch the ceiling light at different heights.
 if(style===2){
  v.box(x,y+h*.389,z,r*1.952,h*.778,r*1.622,c,M.MATTE)
  v.box(x,y+h*.883,z,r*1.372,h*.218,r*1.412,0xb9a785,M.METAL)
  return
 }
 v.pole(x,z,y,h*.75,r,c,M.MATTE,style===1?r*.856:r,7,false)
 v.pole(x,z,y+h*.734,h*.268,r*.871,style?champagne:black,M.METAL,r*.855,7)
 if(style===1)v.pole(x,z,y+h*.968,h*.339,r*.599,c,M.MATTE,r*.361,7)
}
// Freestanding retail gondolas, interleaved sample cards and
// actual merchandise rows behind the Hamilton windows.
function island(q,l,w,seed,scheme=0){
 const R=rng(seed),ink=scheme?0x51343a:black
 q.box(0,.817,0,w,1.321,.674,ink,M.METAL)
 q.box(0,1.459,0,w+.014,.074,.72,paper,M.STONE)
 q.box(0,1.731,-.051,w,.473,.198,ink,M.METAL)
 q.front(0,1.739,.051,w-.037,.401,scheme?0xe2aea1:0x292629,M.FABRIC)
 sign(q,0,1.744,.057,w*.777,.146,scheme?'CHARLOTTE TILBURY':'SEPHORA COLLECTION',scheme?0x512e31:paper,'Sans',590,4,!scheme)
 if(!l)return
 for(let j=0;j<4;j++){
  const y=.446+.276*j
  q.box(0,y,.401,w+.029,.054,.221,tint(paper,.826),M.METAL,61)
  q.front(0,y-.008,.514,w,.027,0xffe4ce,M.GLOW)
  const n=Math.round(w/(scheme?.141:.191))
  for(let k=0;k<n;k++){
   const x=w*((k+.5)/n-.5),c=tint(palette[(k+j*2+seed)%palette.length],R.b(.8,1.198))
   const H=R.b(.119,.206)
   if(l>1&&j===3&&k%2===1)bottle(q,x,y+.035,.412,H,.049,c,1)
   else{
    const b=w/n*R.b(.61,.864),T=y+.026+H,key=scheme?champagne:black
    q.box(x,T-H*.5,.407,b,H,.113,c,M.MATTE,29)
    if(l===2&&j>=1){
     q.box(x,T-.01,.414,b+.004,.033,.114,key,M.METAL,17)
     q.front(x,T-H*.51,.468,b*.515,.044,paper)
    }
   }
  }
 }
 if(l>1)for(let j=0;j<9;j++){
  const x=(j-4)*w*.098
  bottle(q,x,1.501,.218,R.b(.137,.25),R.b(.038,.071),R.pick(palette),j%3)
 }
}
function shop(f,l){
 if(!l)return
 // Floors and walls are shared by the corner and the three windows.
 f.b.poly([[9.741,158.2895,15.312,158.2895,15.312,152.757,28.59,152.757,28.59,168.631,9.741,168.631]],.151,0xb8aa9d,M.TERRAZZO)
 f.box(19.218,3.658,160.634,18.677,.151,15.935,0x403d39,M.METAL,48)
 f.sub(19.327,168.514,pi).front(0,1.908,0,18.979,3.683,0x655148,M.STUCCO)
 f.sub(28.589,160.593,h).front(0,1.89,0,15.927,3.635,0x827265,M.STUCCO)
 f.sub(11.662,166.221,-h).front(0,1.89,0,4.677,3.653,0x39342f,M.PLANK)
 // Lined side walls close the opaque backs of the street piers.
 for(let [a,b] of [[14.145,16.831],[19.66,21.069],[23.894,25.189],[28.027,28.681]])f.front((a+b)*.5,1.893,152.831,b-a,3.56,0x4d453e,M.PLANK)
 for(let [a,b] of [[157.108,159.68],[162.688,163.877]])f.sub(9.851,(a+b)*.5,-h).front(0,1.951,0,b-a,3.639,0x433935,M.METAL)
 f.sub(11.575,157.182).front(-.94,1.813,0,1.876,3.35,0x3d3830,M.METAL)
 f.sub(14.214,153.577,-h).front(0,1.827,0,2.052,3.341,0x3d3830,M.METAL)
 for(let [x,z,a,w,i,k]of [[16.162,157.248,pi,1.955,67,0],[20.364,156.987,pi,2.144,73,1],[24.719,157.736,pi,2.405,43,0],[14.642,161.269,h,2.195,92,0]]){
  island(f.sub(x,z,a),l,w,i,k)
 }
 if(l===2){
  for(let [x,z,a]of [[20.692,162.342,pi],[17.898,163.083,pi*.768]])island(f.sub(x,z,a),1,1.872,x===20.692?21:57,0)
  const r=f.sub(25.471,164.193,pi)
  counter(r,3.478,1.185,1.006,black,paper)
  for(let x of [-.721,.832])tablet(r,x,-.096,1.218,2)
  r.front(0,1.019,.509,3.431,.054,paper)
  sign(r,0,.651,.509,2.074,.279,'SEPHORA',paper,'Sans',500,18,true)
 }
 for(let z of [155.22,158.078,161.097,165.086]){
  const q=f.sub(20.87,z,pi)
  tracklights(q,0,0,3.51,14.427,l===2?8:4,l)
  q.box(0,3.481,.479,13.763,.042,.056,0xffecd8,M.GLOW,61)
 }
 if(l===2){
  const v=f.sub(22.385,168.132,pi),R=rng(2291),colors=[...palette,champagne,paper,black,0xbf775c,0xcca387]
  v.box(0,1.935,0,11.201,3.419,.443,black,M.METAL)
  for(let i=-5;i<=5;i++){
   v.box(i*.966,1.793,.264,.767,2.887,.137,i%2?0xb58570:0xd7b3a0,M.MATTE)
   for(let r=0;r<6;r++){
    const y=.519+.371*r
    v.box(i*.966,y,.43,.864,.064,.24,paper,M.METAL,49)
    for(let j=0;j<4;j++){
     const H=R.b(.155,.325),C=R.pick(colors)
     v.box(i*.966+(j-1.5)*.199,y+.033+H/2,.426,.179,H,.163,C,M.MATTE,17)
    }
   }
   v.front(i*.966,2.915,.409,.772,.198,0xffddbb,M.GLOW)
  }
 }
}

// Physical vitrines occupy only part of each aperture, leaving
// angled views into the room through the uncovered glass.
function stand(q,l,j){
 const v=q.sub(j===1?-.451:-.603,-.551)
 const w=j===1?.987:1.167,B=.367,H=2.348
 const c=[0xe4a77c,0xe4a8a4,0xc5435a,0xcb8a73][j]
 v.box(0,H/2+B,0,w+.063,H+.061,.126,black,M.METAL)
 v.front(0,H/2+B,.067,w,H,c,M.MATTE)
 v.box(0,B-.151,.119,w+.072,.319,.441,black,M.METAL)
 v.box(0,B+.008,.206,w+.078,.056,.335,paper,M.METAL)
 v.front(0,B+.044,.331,w+.032,.024,0xffe2bc,M.GLOW)
 if(l){
  v.front(0,2.622,.073,w,.029,0xffecd0,M.GLOW)
  if(j===0){
   v.disk(.043,1.665,.073,.529,.546,0xeecaab,M.MATTE,26)
   for(let [x,h,c]of [[-.249,.553,0xb97c5f],[.071,.913,ruby],[.396,.334,0xb25346]]){
    v.pole(x,.215,.405,h,.102,0x302323,M.METAL,.103,11)
    v.pole(x,.215,.391+h,.347,.099,0xd3995c,M.METAL,.094,12)
    v.pole(x,.215,.734+h,.396,.074,c,M.MATTE,.069,12)
   }
   sign(v,0,2.388,.081,w*.823,.108,'SEPHORA',0x572528,'Sans',536,15)
  }else if(j===1){
   for(let [x,y,r,c]of [[-.154,2.118,.26,rose],[.083,1.611,.298,0xe05763],[-.083,1.064,.262,0xb44b52]]){
    v.disk(x,y,.075,r,r,tint(c,1.189),M.MATTE,21)
    v.ring(x,y,.084,r,r,.013,0xaa7463,M.METAL,24,0,pi*2)
    v.disk(x,y,.096,r*.843,r*.843,c,M.MATTE,21)
   }
  }else{
   const R=rng(j+4494)
   for(let k=0;k<7;k++){
    const y=.601+.209*k,x=.113*cos(k)
    v.beam([x-.335,y,.083],[x+.312,y+.188,.081],.171,.04,R.pick(palette),M.FABRIC)
   }
   sign(v,0,2.384,.087,w*.906,.112,'SEPHORA',paper,'Sans',577,11,true)
  }
  if(l>1)for(let i=0;i<5;i++){
   bottle(v,(i-2)*.159,.392,.294,.166+.047*cos(i),.044,palette[(i+j*2)%7],j%3)
  }
 }
 // Black/white vertical fixture beside the display. Its counter is
 // backed by product strips rather than another full-window image.
 if(j!==0){
  const a=q.sub(.979,-.297)
  a.box(0,1.542,0,.567,2.777,.196,paper,M.MATTE)
  for(let i=0;i<6;i++)a.front(0,.401+.436*i,.101,.563,.223,black,M.METAL)
 }
}
function plinthPanel(q,l,w,b,y,top,c){
 blocks(q,l,-w/2,w/2,.027,.929,b)
 blocks(q,l,-w/2,w/2,.929,top,c,[.958,1.049,2.659,3.717])
 q.front(0,.935,.009,w,.023,0x796a59)
 q.front(0,1.047,.011,w,.031,0x997c65)
 if(y)wallLight(q,l,0,y)
}
function window(q,l,w,d,stage,office=false){
 const revealPlane=reveal(q,0,w,.162,3.651,d,buff,M.LIMESTONE)
 const v=revealPlane.sub(0,.066)
 if(!l){
  v.front(0,1.893,.012,w,3.556,office?0x524e45:0x634a3f,M.GLASS)
  v.front(0,2.905,.031,w,.084,zinc,M.METAL)
  return
 }
 const c=office?0x747a76:satin,door=stage===5
 greenGlass(q,l,w)
 // Independent trim jambs, fitted transom and shallow opaque strip.
 v.box(0,3.268,0,w,.716,.101,0x9faca1,M.GLASS,29)
 v.box(0,3.269,.078,.047,.722,.079,c,M.METAL,29)
 v.box(0,2.89,.022,w,.069,.137,c,M.METAL)
 v.box(0,3.641,.023,w,.061,.139,c,M.METAL)
 for(let s of pair)v.box(s*(w*.5-.044),1.912,.014,.083,3.421,.133,c,M.METAL,29)
 if(!office){
  glazing(v,0,w-.174,.217,2.827,2,c,l,-.029,0,.027,.241)
  if(l)stand(v,l,stage)
  v.box(0,.191,.052,w-.107,.095,.127,rail,M.METAL,29)
 }else{
  // The gallery at 220 moved to Waverley in 2026. Preserve its
  // high display windows and dark trim without the former lettering.
  if(stage===3||stage===5)v.box(0,3.311,.088,w-.184,.436,.067,0x4d4944,M.METAL,29)
  if(door){
   entry(v,0,.011,1.787,2.864,c,l,'220',true,2.383,.162)
   for(let s of pair)glass(v,s*(w+1.785)*.25,w*.5-.915,.181,2.849,.017,.695)
  }else{
   glass(v,0,w-.097,.157,2.89,.007,.635)
   for(let s of pair)v.box(s*(w*.5-.421),1.521,.028,.049,2.769,.093,c,M.METAL,29)
   v.box(0,.195,.011,w,.063,.133,c,M.METAL,29)
   if(l){
    v.box(0,.213,-.197,w-.033,.127,.483,0x40372f,M.PLANK,29)
    for(let k of [-1,1])v.pole(k*w*.366,-.741,.154,2.813,.016,rail,M.METAL)
    v.box(0,2.995,-.734,w*.765,.083,.112,0xafa79d,M.METAL)
   }
  }
 }
}
function gallery(f,l){
 const v=f.sub(34.791,152.748,pi)
 room(v,12.472,3.649,7.201,0x9d9a90,0x7e7567,0x6e675a,.147)
 if(!l)return
 for(let x of [-5.121,-1.39,2.747,5.571]){
  v.box(x,1.876,-6.101,.204,3.532,.517,0x998c7f,M.STUCCO)
  v.box(x,3.438,-3.166,.063,.087,6.164,0x413c36,M.METAL)
  for(let z of [-5.211,-3.712,-2.071,-1.289])v.pole(x,z,3.194,.246,.054,0x4f4a41,M.METAL,.055,7)
 }
 v.box(-3.894,1.398,-7.111,1.285,2.496,.231,0x574e41,M.PLANK)
 v.box(-3.894,1.358,-6.979,1.082,2.364,.052,0x796754,M.PLANK)
 v.box(-4.315,1.166,-6.922,.151,.035,.051,satin,M.METAL)
}
// The office entry is centered on its own taller, slightly proud pier
// rather than on the grid of storefronts to its west.
function lobby(f,l){
 const q=f.sub(44.238,151.717,pi)
 const v=reveal(q,0,3.609,.158,3.658,.964,gray,M.LIMESTONE)
 room(v,3.631,3.629,5.737,0xb8a48c,0x8a857e,0xb7ac97,.159)
 for(let [u,w,x]of [[-2.5135,1.417,true],[2.4335,1.259,false]]){
  const a=q.sub(u,0)
  plinthPanel(a,l,w,0x998c7f,0,4.538,gray)
  if(x)continue
  wallLight(a,l,0,2.637)
  if(l){
   a.box(0,1.831,.038,.346,.921,.061,0x696962,M.METAL)
   a.front(0,1.832,.074,.311,.884,0xb4ad9f,M.METAL)
   for(let j=0;j<7;j++)a.front(0,2.102-.093*j,.079,.242,.044,0x5c564e)
  }
 }
 // West wall of the projecting entry block.
 f.sub(41.175,151.953,h).front(0,2.264,0,.479,4.556,gray,M.LIMESTONE)
 entry(v,0,.032,1.996,2.836,rail,l,228,true,2.399,.162)
 for(let s of pair){
  glass(v,s*1.414,.806,.172,2.849,0,.412)
  v.box(s*1.771,1.892,.032,.064,3.536,.14,zinc,M.METAL,29)
  v.box(s*1.395,2.396,0,.741,.096,.129,zinc,M.METAL)
 }
 glazing(v,0,3.532,2.879,3.64,3,zinc,l,.009,0,.067,.471)
 q.box(0,4.068,-.341,3.637,.877,.611,0x767975,M.METAL)
 q.box(0,4.064,.004,.061,.866,.097,dark,M.METAL)
 for(let y of [3.64,4.459])q.box(0,y,-.061,3.632,.069,.204,dark,M.METAL)
 if(!l)return
 for(let s of pair){
  const p=v.sub(s*.754,-5.552)
  p.box(0,1.49,0,1.279,2.739,.393,0x4a4138,M.METAL)
  p.box(0,1.464,.201,1.099,2.591,.053,0x92846e,M.METAL)
  p.box(0,1.472,.233,.019,2.364,.022,dark,M.METAL)
  p.box(0,2.894,.148,.462,.236,.091,0x61574b,M.METAL)
  p.front(0,2.914,.197,.154,.053,0xffb66d,M.GLOW)
  for(let z of [-1.066,-2.166,-3.781,-4.744])v.pole(s*.96,z,3.59,.041,.099,0xffdb95,M.GLOW,.098,10)
 }
 v.flat(0,.167,-.852,2.071,1.63,0x37352f,M.FABRIC)
}

export function clockWalls(g){
 // Keep the outside corner column separate. It is possible to enter
 // beneath the clock on Hamilton and continue south on Emerson.
 const p=[14.168,152.188]
 for(let [a,b]of openings)p.push(a,152.188,a,152.711,b,152.711,b,152.188)
 p.push(41.175,152.188,41.175,151.717,42.434,151.717,42.434,152.641,46.043,152.641,46.043,151.717,47.46,151.717,47.493,174.465,9.21,174.465)
 for(let j=sides.length-1;j>=0;j--){
  const [a,b]=sides[j]
  p.push(9.21,b,9.711,b,9.711,a,9.21,a)
 }
 p.push(9.21,157.13,11.577,157.13,14.168,154.539)
 g.poly(p,.177)
 g.disc(6.393,153.596,.213)
 g.rect(new Frame(null,6.46,157.539,h),0,0,.908,.524,.062)
 g.poly([9.21,152.188,10.391,152.188,10.391,153.331,9.21,153.331],.154)
}
export function sephoraBase(f,l){
 cabinet(f,l)
 towerBase(f,l)
 shop(f,l)
 gallery(f,l)
 lobby(f,l)
 const north=(a,b)=>f.sub((a+b)/2,152.188,pi),west=(a,b)=>f.sub(9.21,(a+b)/2,h)
 for(let i=0;i<openings.length;i++){
  const [a,b]=openings[i]
  window(north(a,b),l,b-a,.584,i,i>=3)
 }
 for(let i=0;i<=openings.length;i++){
  const a=i?openings[i-1][1]:15.312,b=i===openings.length?41.175:openings[i][0]
  plinthPanel(north(a,b),l,b-a,0x9f8d77,i===openings.length?0:2.747,3.651,buff)
 }
 plinthPanel(north(14.168,15.312),l,1.144,0x998f80,0,4.226,gray)
 plinthPanel(west(157.13,158.29),l,1.16,0x998f80,0,4.226,gray)
 for(let i=0;i<=sides.length;i++){
  const a=i?sides[i-1][1]:158.29,b=i===sides.length?174.481:sides[i][0]
  plinthPanel(west(a,b),l,b-a,0xa39384,i<3?2.747:0,3.651,buff)
 }
 for(let i=0;i<sides.length;i++){
  const [a,b]=sides[i],q=west(a,b),w=b-a
  if(!i){
   window(q,l,w,.568,3,false)
  }else{
   const v=reveal(q,0,w,.161,3.651,.564,buff,M.LIMESTONE)
   greenGlass(q,l,w)
   if(i===3){
    v.box(0,.636,.291,w,1.002,.569,buff,M.LIMESTONE)
    v.box(0,1.172,.336,w,.074,.529,pale,M.LIMESTONE,49)
    v.box(0,2.406,-.13,w,2.448,.206,paper,M.MATTE,31)
    glass(v,0,w-.041,1.171,3.643,.029,.41)
    for(let k=0;k<5;k++)v.front(0,1.317+.512*k,-.022,w,.231,black,M.METAL)
   }else{
    room(v,w,3.698,1.526,0x6f665e,0x655850,0x826f60,.168)
    glazing(v,0,w-.085,.211,3.623,2,zinc,l,.013,2.822,.073,.374)
    if(l){
     if(i===1)stand(v,l,1)
     else{
      v.box(0,1.906,-.233,w,3.538,.193,paper,M.MATTE,31)
      for(let k=0;k<7;k++)v.front(0,.331+.502*k,-.124,w,.25,black,M.METAL)
     }
    }
   }
  }
 }
}

// Emerson Street. Cream hydrant and painted control cabinet at the
// red curb. Use small inlaid shapes for the flowers and moving pieces.
function cabinet(f,l){
 if(!l)return
 const q=f.sub(6.46,157.539,h)
 q.box(0,.19,0,1.093,.142,.737,0xb5b0a4,M.AGGREGATE)
 q.box(0,1.021,0,.919,1.526,.52,0x4e694f,M.METAL)
 q.box(0,1.779,0,.946,.045,.548,0x485846,M.METAL,61)
 for(let s of pair){
  const p=q.sub(0,s*.264,s<0?pi:0)
  p.front(0,.989,0,.898,1.443,0xf0d5a5,M.METAL)
  p.front(0,1.578,.005,.898,.369,0x249b8c,M.METAL)
  if(!l)continue
  // A large daisy, above a band of geometric marks.
  for(let i=0;i<10;i++){
   const a=.6283*i
   p.disk(-.17+.168*cos(a),1.437+.163*sin(a),.008,.073,.096,0xf7e9cc,M.MATTE,8)
  }
  p.disk(-.167,1.437,.016,.138,.143,0xf59c33,M.MATTE,13)
  p.front(.135,.731,.006,.471,.308,0xdf5649,M.MATTE)
  p.front(.084,1.203,.005,.149,.125,0xd33b43,M.MATTE)
  for(let j=0;j<4;j++){
   p.disk(-.349+j*.085,1.054,.006,.049,.059,0x75426d,M.MATTE,7)
   p.disk(.112+j*.071,1.046,.007,.025,.033,0x339462,M.MATTE,5)
   p.front(-.313+j*.198,.403,.006,.045,.135,[0xdb8e90,0x826238,0x468365,0xd05f62][j],M.MATTE)
   p.front(.114,1.494+.058*j,.012,.191+.101*sin(j),.015,0xe7e0ac)
  }
 }
 const a=f.sub(6.393,153.596,h)
 const ivory=0xf4df9d,yellow=0xe6c56f,steel=0xb69c63
 a.pole(0,0,.11,.608,.122,ivory,M.METAL,.115,10)
 a.ball(0,.729,0,.138,yellow,M.METAL,.126,.139,9)
 for(let [y,w,c]of [[.165,.16,ivory],[.236,.135,steel],[.681,.157,yellow],[.726,.148,ivory],[.866,.049,steel]])a.pole(0,0,y,.038,w,c,M.METAL,w,10)
 for(let j of [-1,0,1]){
  const p=a.sub(0,0,h*j),z=j?.549:.412,r=j?.064:.097
  p.pipe([0,z,.056],[0,z,.189],r,ivory,M.METAL,r,8)
  p.pipe([0,z,.175],[0,z,.234],r+.015,steel,M.METAL,r+.009,8)
  p.pipe([0,z,.234],[0,z,.264],r,yellow,M.METAL,r*.652,9)
  if(l)p.pipe([0,z,.248],[0,z,.294],.032,steel,M.METAL,.03,5)
 }
 if(l>1)for(let k=0;k<8;k++)a.pole(.129*cos(k*pi/4),.129*sin(k*pi/4),.762,.027,.011,steel,M.METAL,.012,6)
 const curb=f.sub(5.669,155.711,h+.00273)
 curb.box(0,.087,0,7.895,.138,.202,0xb84335,M.STUCCO,19)
 if(l>1){
  const r=rng(7658)
  for(let i=0;i<58;i++)curb.flat(r.b(-3.94,3.936),.159,r.b(-.1,.1),r.b(.011,.086),r.b(.014,.041),0xb69b84,M.AGGREGATE)
 }
}
