// Whole Foods Market sales floor. World x,z, span in front, front-to-back
// depth, orientation and variant. Positive local Z faces the shopper.
// The store and walking constraints consume the exact same list.
import {pi} from './palette.js'
export const fixtures=[]
const bay=(kind,x,z,w,d,a=0,v=0)=>fixtures.push({kind,x,z,w,d,a,v})
// The stock room and service cabinets back the preparation counters.
for(let [X,Z,w,d]of [
 [-25.121,354.927,31.427,3.758],
 [-40.371,384.893,.914,56.116]
])bay('stockRoom',X,Z,w,d)
const west=-pi*.5
for(let [k,x,z,w,d,a,v]of [
 ['case',-15.991,358.837,8.091,1.197,0,'cheese'],
 ['case',-25.694,358.832,11.275,1.194,0,'meat'],
 ['case',-34.924,358.826,7.062,1.194,0,'seafood'],
 ['mochi',-10.691,358.498,2.269,1.477,0,0],
 ['chiller',-39.183,366.809,13.864,1.306,west,'dairy'],
 ['chiller',-39.179,380.253,12.977,1.318,west,'greens'],
 ['chiller',-10.037,366.592,13.988,1.273,pi*.5,'frozen'],
 ['chiller',-10.044,379.764,12.273,1.263,pi*.5,'ice'],
 ['chiller',-35.612,366.761,10.032,1.126,pi*.5,'beer'],
 ['wine',-34.646,366.761,10.032,.769,west,0],
 ['wine',-31.291,366.761,10.032,1.163,pi*.5,1]
])bay(k,x,z,w,d,a,v)
// At each end of the staffed service lanes, close off the narrow gap
// behind the display and the blind end of the back counter.
bay('return',-39.185,358.127,1.417,2.551,0,'fish')
bay('return',-10.718,357.268,2.382,.826,0,'mochi')
bay('return',-38.791,387.071,2.069,.174,pi,'deli')
// High center gondolas, bookended by two cross aisles. The wide produce
// walk runs along the western edge, directly in line with the Homer door.
export const aisleXs=[-26.301,-23.644,-20.991,-18.336,-15.683,-13.018]
for(let i=0;i<6;i++){
 const x=aisleXs[i]
 for(let j=0;j<2;j++){
  const z=j?380.498:366.761,w=j?9.595:9.497
  const d=i===0&&j===0?1.266:1.102
  const v=i+j*6
  bay(!v?'bulk':'aisle',x,z,w,d,pi*.5,v)
  for(let s of [-1,1]){
   const k=v*2+(s>0?1:0),depth=[.471,.526,.408,.566,.631][k%5]
   bay('end',x,z+s*(w/2+.009+depth/2),d+.036,depth,s===1?0:pi,k)
  }
 }
}
// Orchard islands and one set of tables opposite the long cooler.
for(let i=0;i<3;i++)for(let j=0;j<2;j++){
 bay('farm',[-35.677,-31.988][j],375.791+3.803*i,3.371,j?1.681:1.809,pi*.5,i*2+j)
}
bay('farm',-31.451,391.772,2.384,1.539,0,6)
bay('farm',-35.158,391.816,2.529,1.659,0,7)
bay('scale',-30.64,375.338,.582,.578)
bay('barrel',-33.297,373.03,1.061,1.061,0,'honey')
// Cut flowers, bakery and cafe at Homer, then prepared meals. Staff face
// into the hall backed by a tiled wall, menus and the hearth.
const serviceX=-38.066
for(let [v,z,w]of [
 ['coffee',410.939,4.664],['pastry',406.173,4.812],['sandwich',401.672,4.086],
 ['cocina',397.662,3.873],['pizza',393.499,4.431],['deli',389.241,3.962]
])bay('counter',serviceX,z,w,1.144,west,v)
bay('bread',-34.163,412.758,5.277,.911,pi)
bay('pie',-34.396,406.844,1.738,1.738,0,1)
bay('floral',-31.635,409.964,2.052,1.554,0,0)
bay('floral',-25.645,410.897,2.447,1.619,0,1)
bay('sushi',-31.503,405.125,3.841,1.346,pi*.5)
bay('steam',-34.724,398.61,7.893,1.668,pi*.5,0)
bay('steam',-31.527,397.636,6.106,1.634,pi*.5,1)
bay('soup',-34.686,403.41,1.197,1.292,0,0)
// Whole Body, vitamins, soap and seasonal tables near the Emerson side.
// The Harvest spread is visible as soon as you walk in from Homer.
for(let i=0;i<3;i++){
 const x=[-25.119,-21.752,-18.567][i]
 bay('health',x,395.598,7.284,1.197,pi*.5,i+12)
 for(let s of [-1,1])bay('end',x,395.598+s*3.918,1.21,.548,s===1?0:pi,24+i*2+(s>0?1:0))
}
bay('soap',-14.752,392.617,2.672,1.207,0,0)
bay('chiller',-15.312,397.77,5.033,1.453,pi*.5,'prepared')
bay('barrel',-15.484,401.312,1.094,1.094,0,'granola')
bay('pumpkins',-26.531,401.198,1.827,1.345,0,0)
bay('basket',-12.121,385.118,1.314,.643,west,1)
bay('basket',-30.552,412.728,1.088,.648,0,0)
// Traditional belt lanes and a paired row of self check kiosks. Customer
// service sits behind the bagging wells beside the pickup/returns window.
for(let j=0;j<5;j++)bay('till',-25.341+j*2.279,405.419,3.342,.968,pi*.5,j)
for(let j=0;j<2;j++)for(let k=0;k<2;k++){
 bay('self',-14.297+2.914*j,403.044+2.344*k,1.599,.888,j===1?pi*.5:west,2*j+k)
}
bay('desk',-20.865,410.923,6.233,1.064,pi,0)
bay('desk',-15.899,410.947,3.512,1.163,pi,1)
bay('locker',-18.128,412.99,9.691,.924,pi,1)
// Two small eating areas use the windows round the corner of Emerson.
bay('window',-9.817,396.716,9.705,.741,pi*.5)
for(let j=0;j<7;j++)bay('stool',-10.521,392.953+j*1.211,.446,.446,-pi*.5,j)
bay('water',-9.831,409.613,2.565,.757,pi*.5)
bay('table',-11.609,409.245,1.149,.818,0,0)
bay('chair',-11.622,408.451,.519,.561,0,0)
bay('chair',-11.622,410.053,.519,.561,pi,1)
bay('window',-11.421,412.979,3.584,.721,pi)
for(let j=0;j<3;j++)bay('stool',-12.563+j*1.173,412.257,.44,.44,0,j+7)
// Active shopping carts and hand baskets parked at one side of an aisle.
// Their handles are oriented toward their shopper.
for(let [x,z,a,v]of [
 [-29.977,382.097,-1.556,3],[-36.939,368.459,1.544,1],
 [-22.731,363.531,-1.59,1],[-16.623,377.567,1.56,0],
 [-23.08,402.628,1.616,2],[-12.193,395.073,1.442,2],
 [-36.817,403.276,1.499,0],[-20.745,360.375,3.039,3]
])bay('cart',x,z,.923,.606,a,v)
