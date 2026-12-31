// View south from California Avenue. The service court occupies the
// inside of the Sheridan, Page Mill and Park Boulevard loop. Keep all
// scenery on the same side of the bridge as its surveyed footprint.
import {Frame,segment} from './mesh.js'
import {M,pi,ceil,hypot,rng,tint} from './palette.js'
import {paint,specs} from './motors.js'
import {bush} from './garden.js'
import {gable} from './house.js'
import {hasParkPlaza,parkDistrict} from './caltrainPark.js'
import {almaApproach} from './caltrainAlma.js'
import {southHorizon} from './southHorizon.js'

const cream=0xe0dacc,trim=0xc3beaf,edge=0xada89c
const hasPark=w=>w.data?.oregon?.median?.[0]?.[0]<=-330

// Rows follow the individual stall orientations in the 2025 aerial.
// Leave the two access points, the retained islands and the triangle
// beside the entry walk free. The office's car colours are illustrative.
const rows=[
 [-219.82,2805.5,0,.007,2.66,12,[[0,1,1],[4,11,8],[9,2,11],[11,6,4,1]]],
 [-219.71,2843.78,0,-.014,2.66,10,[[0,10,12],[5,0,1,1],[8,5,5]]],
 [-231.29,2818.95,pi,.006,2.677,19,[[0,0,1],[1,8,9],[4,1,4,1],[5,2,2],
  [6,0,6],[10,2,5],[12,6,12,1],[13,11,5,1],[16,0,4],[18,10,11]]],
 [-236.96,2845.1,0,-.016,2.677,9,[[0,0,0],[3,6,4,1],[4,1,13],[7,10,17],[8,8,3]]],
 [-248.89,2851.14,pi-.088,.228,2.627,7,[[4,11,3,1],[6,1,8]]],
 [-248.17,2880.76,-pi/2-.081,2.696,-.221,8,[[0,1,11],[1,6,5],[4,10,1],[6,1,6,1]]],
 [-257.62,2818.92,.956,2.164,-1.564,7,[[0,11,2],[4,5,4],[5,0,10,1]]],
 [-229.17,2801.02,-pi/2,2.71,0,4,[[0,1,17],[2,8,4]]]
]
export const oregonCars=rows.flatMap(([x,z,a,u,v,,places])=>places.map(([i,model,c,back])=>
 [x+u*i,z+v*i,a+(back?pi:0)+.012*((i+model)%3-1),model,paint[c],.124]))
export function addOregonCars(w){
 if(!hasPark(w))return
 for(const [x,z,a,k] of oregonCars){
  const [length,width]=specs[k]
  w.nav.rect(new Frame(null,x,z,a),0,0,length-.121,width-.049,.089)
 }
 w.lotCars.push(...oregonCars)
}

function stalls(b,[x,z,a,u,v,n],l){
 for(let j=0;j<=n;j++){
  const q=new Frame(b,x+(j-.5)*u,z+(j-.5)*v,a)
  q.flat(0,.135,0,5.03,.081,0xece5d4,M.WHITELINE)
  if(l)q.flat(2.478,.139,0,.081,.312,0xece5d4,M.WHITELINE)
 }
}
function islands(b,_,l){
 const f=new Frame(b),r=rng(65717)
 for(const loop of [
  [[-237.85,2814.07],[-241.09,2816.88],[-244.67,2819.91],[-249.31,2823.18],
   [-252.92,2825.97],[-251.75,2829.38],[-248.14,2832.05],[-243.42,2831.68],
   [-238.74,2827.48],[-236.19,2822.09],[-236.07,2818.73]],
  [[-235.32,2810.23],[-232.79,2815.15],[-229.66,2816.05],[-228.79,2815.69],
   [-228.73,2811.03],[-230.36,2809.13],[-232.86,2808.69]],
  [[-240.01,2834.34],[-240.39,2838.91],[-236.53,2842.28],[-234.97,2841.86],
   [-234.79,2833.44],[-236.71,2832.11]],
  [[-240.07,2868.64],[-240.02,2870.44],[-238.62,2871.63],[-230.01,2871.27],
   [-228.71,2870.33],[-228.71,2869.04],[-231.83,2868.42]]
 ]){
  b.poly([loop.flat()],.213,0x917356,M.SOIL)
  for(let j=0;j<loop.length;j++){
   const q=segment(b,...loop[j],...loop[(j+1)%loop.length])
   q.box(0,.187,0,q.len+.049,.151,.154,edge,M.CONCRETE,31)
  }
 }
 for(const [x,z,w,h] of [[-249.33,2827.1,1.721,1.886],[-245.86,2829.04,1.59,1.276],
  [-242.53,2824.95,1.33,1.042],[-239.48,2820.46,1.627,1.849],
  [-231.17,2812.44,1.605,2.347],[-237.09,2836.71,1.724,1.98],
  [-237.94,2869.91,1.1,1.26],[-235.18,2869.81,1.083,1.09],[-232.21,2869.85,1.31,1.095]])
  bush(f,x,.212,z,w,h,r.pick([0x556239,0x707339,0x727e42,0x557142]),r,l)
}


// BuildingRoof 65717 has a rounded return where the road turns beneath
// Park Boulevard. The plant on its roof is another 3.2 m above the deck.
const curved=[
 [-273.98,2856.38],[-271.52,2883.10],[-293.22,2885.42],[-296.06,2854.40],
 [-294.91,2846.99],[-291.37,2840.38],[-288.81,2837.61],[-279.93,2831.42],
 [-269.31,2845.71],[-271.81,2847.6],[-273.54,2850.22],[-274.29,2853.26]
]
function sheridanOffice(b,_,l){
 b.poly([curved.flat()],13.73,0xcfcac0,M.CONCRETE)
 for(let i=0;i<curved.length;i++){
  const f=segment(b,...curved[(i+1)%curved.length],...curved[i]),w=f.len
  f.front(0,6.867,0,w,13.734,0xbab7aa,M.CONCRETE)
  f.box(0,13.917,0,w+.203,.413,.757,cream,M.CONCRETE,31)
  // Three tall levels of curtain wall under a continuous rounded brow.
  for(let j=0;j<3;j++){
   const h=2.296+j*4.458
   f.front(0,h,.027,w-.131,3.436,0x58757a,M.GLASS)
   f.front(0,h+1.067,.047,w-.109,.062,0x39494c,M.METAL)
   if(l)f.box(0,h-1.778,.04,w+.09,.188,.384,trim,M.CONCRETE,31)
  }
  for(let j=1,n=ceil(w/(l?1.713:3.426));j<n;j++){
   const x=(j/n-.5)*w
   if(j%5===0)f.front(x,6.867,.063,.294,13.734,trim,M.CONCRETE)
   else f.front(x,6.867,.063,.072,13.734,0x414e50,M.METAL)
  }
 }
 const q=new Frame(b,-283.98,2861.23,-.088)
 for(const u of [-3.04,4.26]){
  q.box(u,15.191,0,4.77,3.127,21.58,0xb2aca3,M.METAL,31)
  q.box(u,16.774,0,5.18,.278,22.03,cream,M.METAL,31)
  if(l)for(let i=0;i<5;i++)q.box(u+2.408,15.218,i*3.8-7.8,.067,1.906,3.26,0x777875,M.METAL,4)
 }
}
// At 200 Page Mill the survey line includes the outer apron on the
// side facing Oregon. High returns trace a much smaller L above it.
// The balcony wraps the Park Boulevard corner at the two lower slabs.
const page=[
 [-325.12,2888.127],[-360.84,2890.93],[-362.34,2890.15],[-363.23,2887.02],
 [-363.04,2884.69],[-362.17,2881.98],[-360.71,2879.77],[-358.55,2877.98],
 [-356.01,2877.05],[-334.06,2875.24],[-334.05,2862.15],[-334,2860.49],
 [-333.66,2858.86],[-333.07,2857.31],[-332.23,2855.87],[-331.17,2854.58],
 [-329.92,2853.49],[-328.51,2852.61],[-326.97,2851.97],[-325.35,2851.59],
 [-321.12,2851.25],[-318.65,2880.03],[-318.83,2882.16],[-319.68,2884.43],
 [-321.13,2886.22],[-322.97,2887.48]
]
function pageMill(b,_,l){
 const steel=0x666863,panels=0xb4a994
 b.poly([page.flat()],12.151,0xb9b2a7,M.CONCRETE)
 for(let i=0;i<page.length;i++){
  const f=segment(b,...page[(i+1)%page.length],...page[i]),w=f.len
  const corner=i>=20||i===0,width=corner?1.814:.219
  f.front(0,6.051,0,w,12.102,panels,M.CONCRETE)
  f.box(0,12.146,0,w+.091,.294,.385,cream,M.CONCRETE,31)
  const cols=ceil(w/(l?1.746:3.49))
  for(let j=0;j<3;j++){
   const h=.297+3.929*j
   f.front(0,h+1.851,.038,w-.079,2.957,0x535f61,M.GLASS)
   f.front(0,h+3.34,.051,w,.189,steel,M.METAL)
   if(j&&corner){
    // Extra overlap closes wedge gaps between successive return bays.
    const v=w+(i>20?.69:.17)
    f.box(0,h-.204,width*.49,v,.278,width,trim,M.CONCRETE)
    f.front(0,h+.917,width-.04,v,.083,steel,M.METAL)
    if(l){
     f.front(0,h+.349,width-.04,v,.051,steel,M.METAL)
     for(let k=0;k<cols;k++)f.front(w*(k/cols-.5),h+.43,width-.04,.058,1.012,steel,M.METAL)
    }
   }else if(l&&j)f.box(0,h-.138,.086,w+.05,.196,width,cream,M.CONCRETE,31)
  }
  for(let k=1;k<cols;k++){
   const u=w*(k/cols-.5)
   f.front(u,6.028,.063,.079,11.983,edge,M.METAL)
   if(k%3===0&&l)f.box(u,2.01,.169,.295,4.02,.384,trim,M.CONCRETE,31)
  }
 }
 for(const [x,z,a,w,d,h] of [[-330.43,2883.37,-.079,7.183,3.394,2.56],
  [-324.43,2866.73,-.083,3.594,5.22,2.663]]){
  const q=new Frame(b,x,z,a)
  q.box(0,12.12+h/2,0,w,h,d,edge,M.METAL,31)
  q.box(0,12.16+h,0,w+.237,.187,d+.18,cream,M.METAL,31)
  if(l)q.sub(0,-d*.5,pi).front(0,12.53+h*.41,.018,w-.478,h*.61,steel,M.METAL)
 }
}
function casements(f,n,w,base,l,color){
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5),span=w/n*.602
  if(l)f.front(u,base,.037,span+.166,1.69,color,M.PLANK)
  f.front(u,base,.052,span,1.51,0x899396,M.WINDOW)
  if(l===2)f.front(u,base,.073,.063,1.51,color,M.METAL)
 }
}
// The terracotta parapets and two distinct roof heights at 65570
// face the south station gate, in front of the larger terraced range.
function terrace(b,_,l){
 const a=0xd1bda5,c=0xb68a66
 for(const [x,z,w,d,h] of [[-250.61,2714.09,12.09,7.43,9.91],
  [-249.17,2721.67,13.17,7.87,6.953],[-248.45,2733.681,10.615,16.07,6.808]]){
  const f=new Frame(b,x,z)
  f.box(0,h/2,0,w,h,d,a,M.STUCCO,31)
  f.box(0,h+.107,0,w+.242,.254,d+.347,cream,M.CONCRETE,31)
  for(const k of [-1,1]){
   const q=f.sub(k*w/2,0,-k*pi/2)
   q.box(0,h+.289,0,d+.377,.373,.369,c,M.TILE,31)
   for(let j=0;j<2;j++)casements(q,ceil(d/3.227),d-.41,1.88+j*3.04,l,cream)
  }
  if(z!==2721.67){
   const q=f.sub(0,z<2720?-d/2:d/2,z<2720?pi:0)
   for(let j=0;j<(z<2720?3:2);j++)casements(q,4,w-.58,1.83+j*3.016,l,cream)
   q.box(0,h+.282,0,w,.37,.451,c,M.TILE,31)
  }
  if(z>2727){
   f.box(0,h+.206,0,7.25,.173,13.101,0xe2dacf,M.CONCRETE,31)
   f.box(.21,h+.967,-3.654,3.1,1.37,2.8,0xbeafa1,M.METAL,31)
   f.box(1.64,h+.925,4.73,1.81,1.34,2.461,trim,M.METAL,31)
  }
 }
}
// The rotated pair on Alma fronts the diagonal spur. Beyond them the
// one-storey roofs square up with the street again. Each house follows
// its own survey envelope and height group. Details are illustrative.
const east=[
 [-129.18,2782.17,.302,5.37,10.02,2.505,1.013,0xa69678,0x776858,1.931],
 [-105.44,2774.35,.296,10.748,12.199,5.95,2.477,0xc8ae85,0x80634c,4.426],
 [-114.46,2794.87,-1.273,8.391,27.17,5.48,1.314,0xd2be9d,0x9b7d5b,.31],
 [-118.98,2808.05,-1.276,8.701,30.81,5.37,1.386,0xc1b090,0x907455,.278],
 [-139.06,2853.37,.308,10.172,22.83,2.821,1.836,0xb9b29b,0x625f55,2.346],
 [-140.11,2882.95,0,12.683,14.94,2.781,1.808,0xc9beb1,0x856d58,5.032],
 [-135.66,2901.46,-1.566,12.5,18.197,2.849,1.711,0xc6b8a3,0x7c6252,4.57]
]
function almaHouse(b,[x,z,a,w,d,h,rise,color,roof,hip],l){
 const f=new Frame(b,x,z,a),rows=h>4?2:1
 f.box(0,h/2,0,w,h,d,color,rows===2?M.STUCCO:M.CLAP,15)
 gable(f,w,d,h+.05,rise,roof,color,cream,l,M.ROOF,hip,M.CLAP,.317)
 for(let j=0;j<rows;j++){
  casements(f.sub(-w/2,0,pi/2),ceil(d/3.49),d-.584,1.62+j*2.62,l,cream)
  casements(f.sub(0,-d/2,pi),ceil(w/3.61),w-.69,1.649+j*2.64,l,cream)
 }
 if(w>9){
  const u=.337*w
  f.box(u,(h+rise)*.5,1.378,.779,h+rise,1.081,0x936453,M.BRICK,31)
  f.box(u,h+rise+.109,1.378,.882,.194,1.22,trim,M.CONCRETE,31)
 }
 if(rows===2&&d>20){
  for(const j of [-1,0,1]){
   const q=f.sub(-w/2,d*.282*j,pi/2)
   q.box(0,2.893,.616,3.939,.133,1.391,cream,M.CONCRETE,31)
   q.box(0,3.445,1.267,3.94,.939,.117,tint(color,.817),M.PLANK,31)
   for(const s of [-1,1])q.box(1.912*s,1.487,1.253,.144,2.928,.144,trim,M.PLANK,15)
  }
 }
}

export function oregonHorizon(insert,world){
 if(!hasPark(world))return
 insert(-283.03,2858.13,sheridanOffice,null,32)
 if(world.data.oregon.median[0][0]<=-422&&!world.data.b?.some(row=>row[0]===43351))
  insert(-340.91,2871.07,pageMill,null,33)
 if(!world.data.b?.some(row=>row[0]===65570))insert(-249.79,2726.09,terrace,null,21)
 insert(-240.28,2838.84,islands,null,35)
 for(const p of rows){
  const [x,z,a,u,v,n]=p
  insert(x+u*(n-1)/2,z+v*(n-1)/2,stalls,p,hypot(u,v)*n/2+4)
 }
 for(const p of east)insert(p[0],p[1],almaHouse,p,hypot(p[3],p[4])/2+3)
 parkDistrict(insert,world,almaHouse)
 if(hasParkPlaza(world.data)){
  almaApproach(insert)
  southHorizon(insert,world.data)
 }
}
