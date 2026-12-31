// Unit E is inside the courtyard, facing the bakery's rear gallery.
// Sawtooth glazing is visible both in the aerial and in the low scan
// returns, distinct from the high straight parapet behind the glass.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {inside} from './mesh.js'
import {door} from './millwork.js'
import {seatBoards,publicBench} from './calParkSeats.js'
import {bush,gardenTree,pots,tuft} from './garden.js'
import {site,local,extent,floor,prism,solid,west,east,plant,glass,trimRun} from './calParkFrame.js'
import {stucco,white,shaded,stone,ink,lead,tile,eaves,darkWindow,drain} from './calParkSpans.js'

const green=0x49544e,bronze=0x625349,jade=0x63726c,wine=0x802c1f,clay=0xc28a64
const ridge=z=>289.873-.30219*(z-31.47)
const glazing=[
 [287.492,38.687],[282.607,44.514],[283.909,46.006],
 [281.089,49.218],[282.704,51.123],[280.279,53.816],
 [281.252,54.963],[278.839,57.596],[280.819,60.151],
 [278.044,63.534],[279.484,65.488]
]
const core=[
 ridge(31.241),31.241,ridge(70.99),70.99,277.563,78.392,288.921,78.392,
 288.954,64.229,289.99,63.509,288.887,62.554,288.864,43.853,290.149,42.599,
 289.072,41.387,289.038,39.998,291.421,31.276
]
const terrace=[
 256.822,59.562,256.821,63.275,264.901,63.414,267.579,78.011,267.477,84.621,281.295,84.631,
 282.154,66.034,288.417,40.634,292.136,27.578,280.506,25.789,276.413,35.379,272.406,38.836,
 265.198,41.556,265.699,59.677
]
function grade(x,z){
 const [u,v]=local(x,z)
 return inside(u,v,terrace)?.151:null
}

function rim(f,x,z,X,Z,y,c=stucco){
 const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)),w=Math.hypot(x-X,z-Z)
 q.box(0,y-.438,0,w+.123,.918,.237,c,M.STUCCO)
 q.box(0,y+.044,0,w+.103,.089,.327,white,M.CONCRETE)
}
function soffit(f,l,A,B,i){
 const [x,z]=A,[X,Z]=B
 const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)),w=Math.hypot(X-x,Z-z)
 const frame=tint(bronze,i%2?.931:1.064)
 if(i===0){
  // The northern facet is the broadest. A deep red transom marks
  // the main entrance from the diagonal passage through 101.
  glass(q,l,0,1.762,.044,w-.416,2.313,6,green,0x676860,M.GLASS,.073)
  door(q,-.702,.183,2.178,2.872,bronze,l,'151',true,M.GLASS,true,.204)
  q.box(0,3.365,.114,w-.067,.876,.303,wine,M.PLANK)
  sign(q,-.184,3.525,.277,3.514,.401,'宝藏',0xe3bf79,'Serif',650,9)
  sign(q,-.145,3.129,.28,4.865,.367,'IMPERIAL TREASURE',0xf3d492,'Serif',620,3,false,true)
  for(let s of [-1,1]){
   q.box(2.94*s,2.278,.129,.487,.988,.149,green,M.IRON)
   q.front(2.94*s,2.266,.217,.389,.867,0xffedce,M.FABRIC)
   if(l)for(let j=0;j<9;j++)q.front(2.94*s,2.55-.069*j,.229,.254,.01,ink)
  }
  q.flat(-.693,.165,.669,2.467,1.242,0x594135,M.FABRIC)
 }else{
  glass(q,l,0,2.217,.011,w-.412,3.178,Math.ceil(w/1.197),frame,jade,M.GLASS,.069,3.013)
  if(l){
   for(let s of [-1,1])q.front(s*(w/2-.229),1.874,.049,.187,2.353,wine,M.FABRIC)
  }
 }
 q.box(-w/2,2.203,.012,.233,3.819,.225,white,M.METAL)
 if(i===glazing.length-2)q.box(w/2,2.203,.012,.233,3.819,.225,white,M.METAL)
 const h=(u,v)=>5.664-.467*(ridge(v)-u)
 const a=f.p(x,h(x,z),z),b=f.p(X,h(X,Z),Z)
 f.b.quad(f.p(x,3.973,z),f.p(X,3.973,Z),b,a,0x758278,M.GLASS)
 f.b.tube(a,b,.079,.079,white,M.METAL,5,false)
 if(l)for(let j=0;j<3;j++){
  const k=j/3,u=x+k*(X-x),v=z+k*(Z-z)
  f.pole(u,v,3.955,h(u,v)-3.883,.034,frame,M.METAL,.034,5)
 }
 // A straight high edge and a serrated low edge. Shorter back panes
 // correspond to each triangular return of the dining-room wall.
 const P=(s,t)=>{
  const v=z+s*(Z-z),u=x+s*(X-x)
  return f.p(u+(ridge(v)-u)*t,h(u,v)+(5.728-h(u,v))*t,v)
 }
 f.b.quad(P(0,0),P(1,0),P(1,1),P(0,1),0x727a70,M.GLASS)
 const n=l?Math.ceil(w/1.256):1
 for(let j=0;j<n;j++){
  f.b.tube(P(j/n,0),P(j/n,1),.039,.039,white,M.METAL,5,false)
 }
 if(l)for(let t of [.373,.756])f.b.tube(P(0,t),P(1,t),.035,.035,white,M.METAL,5,false)
}
function conservatory(f,l,g){
 prism(f,g,core,5.768,stucco,M.STUCCO,.014,0xbeb5a3,M.GRAVEL)
 prism(f,g,[290.564,29.099,ridge(31.253),31.253,291.423,31.281,292.059,29.345],4.596,stucco)
 const face=glazing.flat().concat([ridge(65.488)+.082,65.488,ridge(38.687)+.082,38.687])
 prism(f,g,face,3.952,0x655c50)
 if(g)return
 for(let i=1;i<glazing.length;i++)soffit(f,l,glazing[i-1],glazing[i],i-1)
 const edge=trimRun(f,Array.from({length:core.length/2},(_,i)=>core.slice(i*2,i*2+2)),true)
 edge(6.112,0,.918,.237,stucco,M.STUCCO)
 edge(6.594,0,.089,.327,white,M.CONCRETE)
 prism(f,null,[ridge(31.402)+.09,31.402,ridge(38.604)+.094,38.604,289.302,38.605,
  291.274,31.412],6.532,stone,M.STUCCO,5.76)
 const sill=trimRun(f,glazing)
 sill(.361,.015,.497,.12,shaded,M.STUCCO)
 sill(.592,.019,.107,.221,stone,M.STONE,.027)
 sill(3.941,.043,.159,.234,white,M.PLANK,.018)
 if(l){
  const rails=trimRun(f,glazing.slice(1))
  rails(.902,.074,.109,.127,bronze,M.PLANK)
  rails(2.959,.056,.064,.101,bronze,M.METAL)
 }
 plant(f,l,285.326,58.706,5.768,2.096,2.474,1.063)
 plant(f,l,284.916,67.642,5.768,1.582,1.866,.988)
 plant(f,l,284.366,71.563,5.768,2.652,1.078,1.295)
 plant(f,l,279.665,70.765,5.768,1.263,.758,.659)
 for(let [u,v] of [[282.766,62.737],[281.819,65.441],[287.215,69.512],[282.953,72.678]]){
  f.pole(u,v,5.766,.842,.238,0x838483,M.METAL,.239,8)
  f.pole(u,v,6.6,.206,.318,lead,M.METAL,.242,8)
 }
 const rear=f.sub(288.945,59.672,east)
 for(let x of [-15.769,-7.134,4.538,14.78])door(rear,x,.117,1.093,2.662,stone,l,'',false,M.METAL)
 if(l)for(let x of [-11.012,-.127,6.738,12.91]){
  rear.front(x,3.359,.048,1.094,.987,lead,M.METAL)
  for(let j=0;j<9;j++)rear.box(x,2.964+j*.112,.071,1.081,.041,.086,stone,M.METAL)
 }
 const side=f.sub(277.569,74.778,west)
 for(let x of [-1.938,1.842])darkWindow(side,l,x,2.398,2.621,1.991,3)
 drain(side,-3.299,6.314)
}

function treeBed(f,l,g){
 // The curved wall and mature tree on the north side turn visitors
 // from the diagonal walk toward the doors immediately to the right.
 const q=f.sub(281.91,38.464,.731)
 if(g){g.post(q,0,0,1.837);return}
 const r=rng(151),n=l?23:12
 q.pole(0,0,.134,.493,1.817,clay,M.STUCCO,1.821,n)
 q.pole(0,0,.609,.131,1.886,stone,M.STONE,1.885,n)
 q.pole(0,0,.731,.017,1.563,0x51382e,M.SOIL,1.567,n)
 for(let j=0;j<11;j++){
  const p=q.sub(0,0,j*2*pi/11)
  bush(p,1.126,.724,0,.489,r.b(.431,.746),r.pick([0x62804a,0x616d39,0x5c6539]),r,l,j%4?0:0xd56d48)
 }
 gardenTree(q.sub(0,0,0,.619),-.109,-.05,4.416,2.263,0x708042,216,l)
 if(!l)q.pole(0,0,.677,2.186,.109,0x5c4533,M.BARK,.073,6)
}
function planting(f,l,g){
 treeBed(f,l,g)
 const r=rng(157)
 for(let [x,z,a,n] of [
  [283.58,34.28,-.718,6],[279.512,36.349,-.819,3],[272.667,48.513,pi/2,11],
  [272.71,57.196,pi/2,5],[272.761,68.374,pi/2,7],[272.693,77.703,pi/2,6],
  [279.517,51.867,1.71,4],[277.884,58.816,1.859,5],[276.987,65.804,1.832,4]
 ]){
  const t=f.sub(x,z,a)
  const w=n*.826
  if(g){g.rect(t,0,0,w,.898,.031);continue}
  t.box(0,.219,0,w,.194,.891,stone,M.STONE,31)
  t.flat(0,.327,0,w-.151,.747,0x67513b,M.SOIL)
  for(let j=0;j<n;j++){
   const u=(j+.5-n/2)*.826
   bush(t,u,.313,.025,.592,r.b(.604,1.074),r.pick([0x586c39,0x65854e,0x4b5b37]),r,l,r()>.68?0xd88455:0)
   if(l)tuft(t,u-.169,.323,.241,.359,.473,0x91a259,r)
  }
 }
 for(let [x,z,a] of [[277.675,45.432,-.834],[276.116,53.754,-.714],[276.276,79.845,.481]]){
  const q=f.sub(x,z,a)
  if(g)publicBench(g,q.sub(0,0,0,.151),1.926,'Palo Alto Central garden')
  else seatBoards(q.sub(0,0,0,.154),1.926,l,0x88533c,lead)
 }
 for(let [x,z] of [[278.683,42.749],[273.167,65.159],[283.784,43.653],[279.371,48.907]]){
  if(g)g.post(f,x,z,.356)
  else pots(f,x,z,r,l,1.197,0xecba54)
 }
}
function southReturn(f,l,g){
 solid(f,g,271.841,84.366,285.661,87.776,7.366,stucco)
 solid(f,g,277.589,78.364,279.919,83.644,3.739,stucco)
 solid(f,g,279.874,78.389,285.648,84.367,8.073,stucco)
 solid(f,g,280.927,26.918,283.189,33.384,12.676,stucco)
 solid(f,g,283.186,26.896,290.581,29.113,3.761,stucco)
 if(g)return
 rim(f,283.208,29.069,290.512,29.069,4.548)
 // A short tile hip rises to a narrow flat-roofed return at the
 // back of the conservatory. The upper cap is visible across the court.
 f.box(282.746,7.145,77.981,5.736,1.884,.963,stucco,M.STUCCO,63)
 f.box(282.566,9.534,83.805,5.627,2.974,2.219,stucco,M.STUCCO)
 for(let s of [-1,1]){
  f.box(282.557,11.087,83.796+s*1.057,5.758,.328,.211,white,M.STUCCO)
  f.box(282.552+s*2.771,11.094,83.803,.224,.343,1.903,white,M.STUCCO)
 }
 const a=f.sub(282.514,80.191)
 const r=a.p(0,10.726,0),R=a.p(0,10.726,2.671)
 const x=a.p(-2.773,8.061,-2.792),X=a.p(2.89,8.061,-2.792)
 const z=a.p(-2.773,8.061,2.698),Z=a.p(2.89,8.061,2.698)
 a.b.tri(X,x,r,tile,M.FRENCH_TILE)
 a.b.quad(x,z,R,r,tile,M.FRENCH_TILE)
 a.b.quad(Z,X,r,R,tile,M.FRENCH_TILE)
 for(let p of [x,X,R])a.b.tube(p,r,.088,.088,tile,M.FRENCH_TILE,7,false)
 for(let [p,q]of [[z,x],[x,X],[X,Z]])a.b.tube(p,q,.083,.083,eaves,M.PLANK,7,false)
 rim(f,271.885,84.42,279.721,84.42,8.22)
 const westFace=f.sub(277.583,81.023,west)
 door(westFace,0,.051,1.892,2.677,lead,l,'',true,M.GLASS)
 rim(f,277.554,78.401,277.557,83.641,4.507)
 const north=f.sub(275.51,84.354,pi)
 for(let x of [-1.527,1.673]){
  darkWindow(north,l,x,1.766,2.134,1.634)
  darkWindow(north,l,x,5.577,2.188,1.277)
 }
 const end=f.sub(286.865,29.122)
 for(let s of [-1,1])darkWindow(end,l,1.853*s,1.993,2.983,2.284,3)
 door(end,1.872,.178,1.178,2.76,bronze,l,'',false,M.GLASS)
 const tower=f.sub(282.029,33.39)
 for(let y of [1.898,5.134,8.245,11.311])darkWindow(tower,l,0,y,1.428,1.315)
 drain(tower,-.892,12.174)
 const side=f.sub(283.199,30.974,east)
 darkWindow(side,l,0,7.493,1.391,1.797,1)
 darkWindow(side,l,0,10.681,1.391,1.797,1)
}
function treasure(f,l,g){
 conservatory(f,l,g)
 southReturn(f,l,g)
 planting(f,l,g)
 if(g)return
 floor(f,terrace,.15,0xc3ae96,M.CONCRETE)
 // Warm cut brick follows the entrance passage across the court.
 const entry=f.sub(279.387,40.337,.766)
 entry.flat(0,.151,0,10.147,3.154,0xb8775b,M.BRICKWALK)
 const walk=f.sub(276.731,57.236,1.643)
 walk.flat(0,.152,0,34.241,1.933,0xb67659,M.BRICKWALK)
 for(let s of [-1,1])walk.flat(0,.154,1.005*s,34.24,.083,0x8a5b41,M.TILE)
 if(l){
  for(let j=-5;j<=5;j++)walk.flat(j*3.187,.153,0,.091,1.957,0x8a5b41,M.TILE)
 }
}

export const restaurantSites=[site(65545,6.55,treasure,{grade,extent:extent(256,25,293,85)})]
