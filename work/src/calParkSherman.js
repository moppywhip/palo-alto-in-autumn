// Palo Alto Central, wing A. The narrow Park return opens under a red
// canopy. Around the corner separate blue and green hoods span the deep
// bays. The lower Sherman wall is pulled back 37 cm at the narrow sidewalk.
import {M,pi,sin,cos,rng} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {bush} from './garden.js'
import {inside} from './mesh.js'
import {site,solid,prism,glass,plant,local,extent,west,east,south,floor,trimRun} from './calParkFrame.js'
import {stucco,white,shaded,lead,ink,stone,blue,wine,teal,awning,drain,darkWindow,chimney} from './calParkSpans.js'

const paper=0xffefd8,brick=0xad7153,level=.151
const parkWalk=[252.638,89.128,253.046,88.351,254.029,87.904,256.919,87.826,
 256.912,91.889,254.121,91.941,253.032,91.634,252.612,90.862]
const gateWalk=[254.184,82.628,258.493,82.637,258.499,87.807,254.154,87.813]
const shutterWalk=[261.486,101.232,264.587,101.208,264.431,101.826,264.016,102.248,
 263.319,102.579,262.771,102.554,262.136,102.313,261.629,101.817]
const doctorWalk=[269.928,99.461,278.013,99.473,278.019,101.351,277.684,101.976,276.806,102.419,
 275.297,102.463,274.277,102.258,273.337,102.467,271.025,102.519,270.369,102.115,269.932,101.615]
const walks=[gateWalk,parkWalk,shutterWalk,doctorWalk]

function roof(f,l){
 // Parapet steps on the long sides, with the southwest and southeast
 // corners clipped above the two short terraces.
 const edge=[[254.824,87.464],[254.826,97.271],[256.795,99.689],[277.151,99.717],
  [279.72,97.258],[284.399,97.255],[284.481,87.441]]
 const rim=trimRun(f,edge,true)
 rim(13.574,0,1.027,.214,stucco,M.STUCCO)
 rim(14.096,0,.065,.297,white,M.STUCCO)
 f.flat(269.566,13.096,93.617,29.521,12.321,0xc7bfab,M.GRAVEL)
 f.box(269.501,14.311,97.648,1.604,2.473,4.361,stucco,M.STUCCO,31)
 f.box(269.5,15.577,97.644,1.758,.144,4.513,white,M.STUCCO)
 f.box(269.506,16.035,95.846,1.676,.857,.47,stucco,M.STUCCO)
 f.box(269.503,16.447,95.843,1.782,.109,.591,white,M.STUCCO)
 for(let x of [259.015,279.333])chimney(f,x,95.932,13.118,1.954)
 for(let [x,z,h]of [[257.115,92.13,1.135],[260.294,92.638,1.419],[267.527,91.961,1.071],
  [269.944,92.745,1.172],[271.864,92.118,1.323],[277.871,92.683,1.209],[283.151,89.087,1.128]]){
  plant(f,l,x,z,13.104,.957,1.046,h)
 }
 for(let x of [265.27,275.045])f.box(x,13.269,93.655,.191,.361,12.173,shaded,M.STUCCO)
 if(l)for(let [x,z]of [[262.138,93.053],[264.951,94.58],[271.024,95.673],[275.14,93.343],[279.82,94.333]]){
  f.pole(x,z,13.103,.602,.24,lead,M.METAL,.242,8)
  f.pole(x,z,13.696,.12,.329,stone,M.METAL,.337,8)
 }
}

function light(f,x,y){
 f.box(x,y,.101,.146,.279,.197,stone,M.METAL)
 f.front(x,y,.208,.128,.233,0xffe7c8,M.GLOW)
}

function park(f,l){
 const q=f.sub(254.743,89.877,west)
 // The canopy has a longer skirt than those outside the bakery.
 awning(q,l,0,3.228,3.436,wine,2.302,1.268)
 const a=q.sub(0,-1.977)
 glass(a,l,0,1.63,.016,3.071,2.996,3,ink,0x676864,M.GLASS,.064,2.466)
 door(a,-.12,.139,1.839,2.982,ink,l,'2441',true,M.GLASS,false,.099)
 a.box(0,3.211,1.143,1.423,.059,.533,lead,M.METAL)
 a.box(0,3.167,1.148,1.377,.034,.501,0xf2e8d4,M.GLOW)
 sign(q,2.366,2.979,.036,.192,.238,'A',lead,'Sans',660)
 light(q,2.361,2.545)
 for(let [y,w,h,n] of [[1.879,2.489,2.121,1],[5.536,2.475,1.837,1],[8.9,2.443,1.275,2],[11.755,2.197,1.231,2]]){
  darkWindow(q,l,5.33,y,w,h,n)
 }
 drain(q,7.636,13.858)
}

function doorway(f,l){
 // Slim arched opening between the two shuttered windows.
 const q=f.sub(259.694,101.282),r=.549,h=2.078,n=l?14:8
 const xy=j=>[-r*cos(j*pi/n),h+r*sin(j*pi/n)]
 for(let j=0;j<n;j++){
  const [x,y]=xy(j),[u,t]=xy(j+1)
  q.b.quad(q.p(x,y,0),q.p(u,t,0),q.p(u,2.673,0),q.p(x,2.673,0),stucco,M.STUCCO)
  q.b.quad(q.p(u,t,0),q.p(x,y,0),q.p(x,y,-1.439),q.p(u,t,-1.439),shaded,M.STUCCO)
 }
 q.flat(0,level,-.8,1.112,1.63,0xb8a58e,M.CONCRETE)
 const t=q.sub(-.541,-.733,east)
 door(t,0,.011,1.078,2.181,lead,l,'',false,M.GLASS)
 if(l)for(let i=0;i<7;i++)t.front(0,.445+i*.242,.147,1.093,.027,lead,M.METAL)
 light(q,1.224,2.942)
}

function clinicSign(q){
 // Follow the cylindrical hem and the two quarter domes. The narrower
 // spaces keep the last two letters on the fabric at oblique angles.
 const letters='122 SHERMAN AVENUE',step=.227,d=1.232,r=.942
 for(let j=0;j<letters.length;j++){
  const label=letters[j]
  if(label===' ')continue
  const s=(j-(letters.length-1)/2)*step,a=Math.max(0,Math.abs(s)-r)/d
  const x=Math.sign(s)*(Math.min(r,Math.abs(s))+d*sin(a))
  const p=q.sub(x,d*cos(a),-Math.sign(s)*a)
  sign(p,0,3.642,.024,.213,.266,label,paper,'Serif',710,0)
 }
}

function flowerPot(f,x,z,r,l,k,flowers,y){
 f.pole(x,z,y-.006,.531*k,k*.19,0x785444,M.STUCCO,k*.297,9)
 f.pole(x,z,y+.469*k,.071*k,k*.316,0x956047,M.STONE,k*.323,9)
 f.pole(x,z,y+.534*k,.017*k,k*.268,0x534130,M.SOIL,k*.27,9)
 bush(f,x,y+.539*k,z,.356*k,r.b(.52,.834)*k,0x64723d,r,l,flowers)
}
function doctor(f,l){
 const q=f.sub(272.204,101.289)
 awning(q,l,0,4.348,3.451,teal,1.047,1.232)
 clinicSign(q)
 light(q,-2.536,2.901)
 sign(q,-2.528,3.237,.014,.158,.188,'A',lead,'Sans',610)
 const t=q.sub(-.068,-1.764)
 glass(t,l,0,1.624,.017,2.558,2.895,3,ink,0x716f67,M.GLASS,.052,2.554)
 door(t,.027,.143,.901,2.875,ink,l,'',false,M.GLASS,false,.091)
 sign(t,.399,2.694,.293,1.516,.172,'122 SHERMAN AVENUE',paper,'Serif',620,3)
 if(l){
  for(let [j,line]of ['PALO ALTO','INTEGRATIVE','MEDICINE','CENTER'].entries()){
   sign(t,-.866,1.951-j*.105,.157,.702,.088,line,paper,'Serif',580,1)
  }
  t.front(.236,1.455,.25,.205,.27,white)
  t.front(.237,1.453,.26,.182,.24,0x574b63)
 }
 const a=q.sub(4.02,-1.771)
 glass(a,l,0,1.616,.016,2.497,2.903,3,ink,0x727879,M.GLASS,.062,2.514)
 door(a,-.695,.134,1.011,2.879,ink,l,'',false,M.GLASS,false,.109)
 sign(a,-.659,2.621,.262,.487,.167,'A100',paper,'Sans',530,5)
 for(let x of [0,4.131]){
  q.pole(x,-.791,3.353,.043,.109,lead,M.METAL,.109,9)
  q.pole(x,-.791,3.344,.012,.086,paper,M.GLOW,.086,9)
 }
 const R=rng(122)
 flowerPot(q,1.693,-1.086,R,l,1.032,0,level)
 flowerPot(q,1.818,-.194,R,l,.762,0xedafc1,level)
 flowerPot(q,2.732,-1.417,R,l,.817,0,level)
}

function shadeWall(f,l){
 const q=f.sub(0,101.292)
 for(let [x,w,h] of [[257.194,2.027,2.089],[263.182,2.434,2.327],[266.552,2.29,2.246]]){
  glass(q,l,x,1.926,.004,w,h,1,ink,x<260?0xb1a590:0x797572,x<264?M.BLINDS:M.GLASS,.061)
 }
 awning(q,l,263.182,2.91,3.389,0x365b8a,1.423,1.191)
 awning(q,l,266.552,2.916,3.444,teal,1.403,1.241)
 for(let [x,w,h] of [[257.247,1.964,1.723],[266.58,1.637,1.926],[272.19,1.534,1.793],
  [276.21,1.692,1.812],[281.727,1.896,1.701]])darkWindow(q,l,x,5.601,w,h,1)
 awning(q,l,274.286,6.488,6.881,blue,1.068,1.081)
 for(let x of [258.918,264.611,268.718,274.393,279.718,283.827])drain(q,x,x===264.611?4.364:7.597)
 const end=f.sub(281.117,101.281)
 end.box(0,1.365,.027,1.144,2.412,.034,lead,M.METAL)
 end.front(0,1.362,.05,1.078,2.339,stucco,M.METAL)
 if(l)for(let y of [.795,1.828])for(let j=0;j<8;j++){
  end.box(0,y-.034*j,.074,.604,.024,.038,lead,M.METAL,29)
 }
 light(end,-1.847,2.976)
}

function terraces(f,l){
 const t=f.sub(0,99.864)
 for(let x of [257.433,261.742,265.027,269.603,274.655,278.383,281.834]){
  darkWindow(t,l,x,11.732,2.12,1.313)
  darkWindow(t,l,x,8.901,2.184,1.518,3)
 }
 darkWindow(t,l,263.266,5.588,2.424,1.764,3)
 for(let [x,w]of [[257.31,2.878],[269.302,3.243],[280.44,2.988]])awning(t,l,x,w,9.862,blue,1.031,1.209)
 const r=rng(2441)
 if(l)for(let i=0;i<3;i++)flowerPot(t,268.723+i*.627,.478,r,l,.884,0xaf9bd4,7.698)
 for(let x of [259.375,267.146,270.936,274.619,278.781,282.261]){
  t.box(x,9.263,.755,.191,3.356,1.662,stucco,M.STUCCO)
  t.box(x,10.958,.762,.253,.121,1.722,white,M.STUCCO)
 }
 const e=f.sub(284.402,93.846,east)
 for(let x of [-4.076,2.432,4.338]){
  darkWindow(e,l,x,5.54,1.358,1.54)
  for(let y of [8.826,11.68])darkWindow(e,l,x,y,1.121,1.215,1)
 }
 drain(e,-5.466,12.972)
}

function radius(x,z,r,start,sweep){
 const path=[]
 for(let j=0;j<=8;j++){
  const a=start+sweep*j/8
  path.push(x+r*cos(a),z+r*sin(a))
 }
 return path
}

function mass(f,l,g){
 // Higher apartments run straight across the shops. The lower structure
 // steps around two entered recesses on Park and three more on Sherman.
 solid(f,g,254.767,87.41,284.379,99.861,13.09,stucco,M.STUCCO,7.381,63)
 solid(f,g,256.732,87.916,284.372,99.506,7.443,stucco)
 solid(f,g,254.751,91.478,256.741,99.544,7.464,stucco)
 solid(f,g,254.754,87.912,256.748,91.473,7.449,stucco,M.STUCCO,3.294,63)
 solid(f,g,254.798,85.625,262.74,87.938,10.42,stucco,M.STUCCO,3.374,63)
 solid(f,g,258.486,85.563,262.736,87.936,3.396,shaded)
 solid(f,g,254.772,87.866,258.492,88.18,3.422,shaded)
 solid(f,g,262.738,87.014,271.801,87.929,7.361,stucco)
 solid(f,g,284.119,87.928,284.399,99.857,7.588,stucco)
 const a=radius(255.809,100.228,1.062,pi,-pi/2)
 prism(f,g,[254.747,99.474,...a,259.144,101.29,259.144,99.482],7.645,stucco)
 solid(f,g,259.134,99.49,260.269,99.823,7.586,stucco)
 solid(f,g,259.137,99.804,260.254,101.284,7.62,stucco,M.STUCCO,2.669,63)
 const b=radius(261.664,100.645,.637,pi/2,-pi/2)
 prism(f,g,[260.243,99.486,260.243,101.282,...b,262.301,99.49],7.638,stucco)
 solid(f,g,261.812,99.517,264.824,101.277,4.899,stucco)
 solid(f,g,264.573,99.46,270.031,101.28,7.65,stucco)
 solid(f,g,274.16,99.516,274.374,101.266,3.509,stucco)
 solid(f,g,270.018,99.483,278.018,101.276,7.671,stucco,M.STUCCO,3.393,63)
 const c=radius(278.579,100.676,.593,pi,-pi/2)
 const d=radius(283.633,100.523,.75,pi/2,-pi/2)
 prism(f,g,[277.986,99.479,...c,...d,284.383,99.476],7.656,stucco)
 if(g){
  g.post(f,273.897,100.204,.334)
  g.post(f,274.022,101.096,.241)
  g.post(f,274.936,99.872,.268)
  return
 }
 f.box(274.266,1.813,101.232,.233,3.283,.193,white,M.STUCCO)
 f.box(274.266,3.35,101.252,.375,.137,.224,white,M.STUCCO)
 f.box(263.326,4.891,100.407,2.741,.095,1.902,white,M.STUCCO)
 for(let [x,X]of[[255.827,261.749],[265.178,282.678]]){
  f.box((x+X)/2,8.067,100.744,X-x,.961,.236,stucco,M.STUCCO)
  f.box((x+X)/2,8.577,100.741,X-x+.026,.072,.257,white,M.STUCCO)
 }
 // This shallow tunnel contains the mail cases under the return at Park.
 const m=f.sub(256.617,87.859,south)
 for(let [x,y,w,h]of [[-.584,1.633,.466,.642],[.163,1.162,.319,.441],[.891,1.668,.457,.523]]){
  m.box(x,y,.047,w,h,.102,lead,M.METAL)
  m.front(x,y,.105,w-.032,h-.042,stone,M.METAL)
  if(l){
   m.front(x,y+.083,.114,w-.092,.051,ink,M.METAL)
   m.front(x,y-.065,.118,.113,.059,paper,M.METAL)
  }
 }
 const q=f.sub(258.479,85.931,west)
 q.front(0,1.654,.026,1.872,2.996,lead,M.METAL)
 for(let j=-6;j<=6;j++)q.box(j*.142,1.641,.049,.035,2.827,.041,ink,M.METAL)
 for(let Y of [.251,1.27,2.992])q.box(0,Y,.078,1.856,.041,.045,lead,M.METAL)
}

function sherman(f,l,g){
 mass(f,l,g)
 if(g)return
 for(let ring of walks)floor(f,ring,level,brick,M.BRICKWALK)
 park(f,l)
 doorway(f,l)
 doctor(f,l)
 shadeWall(f,l)
 terraces(f,l)
 roof(f,l)
}

export const shermanSite=site(2200149,13.09,sherman,{
 extent:extent(252.58,82.58,278.05,102.63),
 grade(x,z){
  const [u,v]=local(x,z)
  if(v>99.64&&v<101.313&&Math.abs(u-259.694)<.554)return level
  return walks.some(ring=>inside(u,v,ring))?level:null
 }
})
