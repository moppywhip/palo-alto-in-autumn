// Sales rooms follow the five door axes, with crossover aisles on
// both sides of the escalators. The upper restaurant occupies the
// high part of the roof, so the two upper layouts are different.
import {M,pi,cos,sin} from '../palette.js'
import {seatRow} from '../benches.js'
import {letters} from '../stanfordMall/shopfront.js'
import {heights} from './nmPlan.js'
import {north,northRoom} from './northPlan.js'
import {install} from './structures.js'
import {rug,sofa,furnishing,lamps,visit,sides} from './promenade.js'
import {glassware,hutch,spread} from './homeDecor.js'
import {pillar,salon,heels,bags,beauty,service,fittingSuite,artBay} from './northDisplays.js'
const oak=0xb08661,dove=0xe4dad0,pale=0xeadbc5,ink=0x272424,bronze=0xbc9961
const velvet=0x51696b,linen=0xd7caba,rose=0xaa6e5e,port=0x703835
const P=pi/2
function floating(p,[h,w,label],l){
 for(let s of sides)p.pole(s*(w*.5-.44),0,3.173,h-3.167,.012,bronze,M.METAL,.014,6)
 p.box(0,3.041,0,w,.581,.114,ink,M.METAL)
 for(let t of [0,pi]){
  const q=p.sub(0,0,t)
  letters(q,0,3.039,.079,w-.451,.202,label,pale,'Sans',510,2,true,.017)
 }
}
function halo(p,[h,r],l){
 // A suspended opal and brass ring over each central table.
 for(let j=0;j<4;j++)p.pole(cos(P*j)*r,sin(P*j)*r,2.983,h-2.976,.012,bronze,M.METAL,.012,6)
 const n=l===2?36:18
 for(let i=0;i<n;i++){
  const end=(j,y)=>[cos(j*pi*2/n)*r,y,sin(j*pi*2/n)*r]
  for(let y of [2.814,3.036])p.beam(end(i,y),end(i+1,y),.053,.161,bronze,M.CHROME)
  p.beam(end(i,2.929),end(i+1,2.929),.191,.151,0xffeed1,M.GLOW)
 }
}
function sales(plan,k){
 const q=north(null,heights[k]),u={name:'Nordstrom',r:northRoom,q}
 const F=(...v)=>furnishing(plan,u,...v)
 const H=k===2?4.346:4.553
 const post=(x,z)=>F(x,z,0,.917,.925,pillar,k)
 const light=(x,z,r=1.221)=>install(plan,q.sub(x,z),halo,[H,r],r+.22)
 const sign=(x,z,a,label,w)=>install(plan,q.sub(x,z,a),floating,[H,w,label],w*.5+.147)
 const goods=(x,z,a,i,c,w=i===3?3.264:2.922)=>F(x,z,a,w,[.918,.867,1.246,1.623,.874,.863][i],salon,[i,c])
 const seat=(x,z,a,c,n=2)=>{
  const f=F(x,z,a,n*.931+.188,.901,sofa,[c,bronze])
  plan.nav.push(g=>seatRow(g,f.sub(0,.062),u.name,n,.777,.479))
 }
 const tile=(x,z,w,d,c)=>install(plan,q.sub(x,z,0,.013),f=>rug(f,w,d,c,0x897e70,1),0,Math.hypot(w,d)/2)
 const row=(x,z,n)=>lamps(plan,u,[[x,z,x+(n-1)*4.259,z,n]],H,.102)
 if(k<2){
  for(let z of [-29.051,-24.461,-19.988,-15.177,-10.524,-5.777,4.908,9.632,14.449,18.911])
   row(-49.227,z,z< -26?24:z>12?22:24)
  row(-35.616,25.866,17)
  row(-30.811,30.386,15)
  row(-48.412,-.481,12)
  row(18.791,-.481,9)
  row(18.389,-35.628,6)
  row(-26.394,37.051,6)
  row(-26.394,43.588,6)
  for(let z of [-24.891,-10.277,9.541,24.946])for(let x of [-35.832,-20.644,-4.384,23.461,38.416]){
   if(z>20&&x>32||z===9.541&&x>37||z< -20&&x===-4.384)continue
   post(x,z)
  }
  // Short fitting cores, with full mirrors on the return walls, break
  // the view into the long galleries from the Orchard entrance.
  F(-20.006,1.739,0,7.822,1.351,fittingSuite,k)
  F(-21.484,-16.546,P,8.224,1.353,fittingSuite,k)
  F(-39.392,5.408,pi,8.006,.713,artBay,[k,oak])
  F(27.641,-14.129,0,8.172,.809,artBay,[k,k?oak:ink])
  F(47.681,-14.186,pi,8.997,1.479,fittingSuite,k)
  F(37.415,-39.438,0,6.813,.796,artBay,[k,oak])
  // Service court at the end of the projecting wing.
  const name=k===0?'CUSTOMER SERVICE':'ALTERATIONS'
  sign(-13.859,32.498,0,name,4.453)
  F(-13.921,39.823,pi,8.745,1.229,service,[name,oak])
  seat(-24.165,36.761,-P,velvet,3)
  seat(-5.743,36.761,P,velvet,3)
  for(let i=-2;i<=2;i++)goods(-14.945+i*4.873,46.872,pi,4,0,4.608)
  plan.stand(q.sub(-13.036,40.876,-P),32,ink,true)
  for(let x of [-48.316,-43.183,-38.008,-32.861,-27.731,-22.594,-17.456,-12.321,-7.081,-1.911,3.254])
   goods(x,-30.469,0,k===0&&x> -30?5:4,k===0&&x> -30?1:k,4.691)
  for(let z of [-24.381,-18.491,-12.686,-6.819,-.943,4.931,10.787,16.604])goods(-51.113,z,-P,z<0?4:5,k?3:0,5.382)
  // Long menswear / collection galleries with dedicated window tables.
  for(let x of [-46.914,-40.919,-30.819,-25.573,-14.411,-9.233]){
   const color=k?x< -29?1:3:0
   const n=x< -32?4:3
   for(let j=0;j<n;j++){
    const z=-25.474+j*5.394
    goods(x,z,j===2?P:0,j===0||j===2?k:2,color)
   }
   if(n===3)goods(x,-9.874,0,3,color)
   goods(x,-3.424,P,1,color)
   goods(x,1.323,P,0,color)
  }
  for(let x of [-45.713,-40.629,-30.571,-25.498,-14.316,-9.354]){
   const c=k?x< -32?1:3:0
   goods(x,9.961,0,2,c)
   goods(x,15.056,0,1,c)
   if(x> -42)goods(x,20.834,0,x< -26?0:3,c)
  }
  tile(-41.011,-14.944,15.911,24.037,k?0xd1bdb1:0xac9d8e)
  tile(-19.031,-14.944,18.913,24.037,k?0xc4bcac:0xb9ada2)
  tile(-23.114,15.514,14.593,14.873,0xc2b6ab)
  sign(-34.794,-3.847,P,k?'WOMEN':'MEN',2.749)
  F(-35.411,-2.747,P,5.731,1.171,service,['NORDSTROM',pale])
  plan.stand(q.sub(-34.218,-2.258,pi),23,ink,true)
  seat(-34.963,-16.85,0,linen,3)
  seat(-19.771,13.643,-P,rose)
  for(let x of [-27.274,-21.913,-14.633,-8.953])goods(x,28.799,pi,1,k)
  for(let x of [23.834,29.667,35.493])goods(x,-42.602,0,4,k,5.377)
  for(let z of [-19.671,-13.935,-8.132,-2.331])goods(56.902,z,P,4,k,5.357)
  for(let x of [23.463,29.663,36.129]){
   goods(x,-37.352,0,1,k)
   goods(x,-31.814,0,2,k)
  }
  for(let x of [23.362,29.832,35.734,41.688,48.372]){
   if(x!==23.362)goods(x,-24.412,0,2,k)
   goods(x,-18.187,0,x<32?3:0,k)
  }
  for(let x of [26.958,32.929,39.319,47.125,52.198])
   for(let z of [-10.362,-4.531,1.298]){
    if(!k&&x===47.125&&z>0)continue
    goods(x,z,z>0?0:P,z< -8?0:2,k?1:4)
   }
  for(let x of [43.394,48.861])goods(x,-28.295,0,3,k)
  seat(36.541,-14.201,pi,linen)
  visit(plan,u,[[-40.687,-23.966,-P,21,velvet],[-31.143,-16.593,P,24,0x606263],[-44.671,-4.347,pi,26,0x742838],
   [-8.047,2.461,-2.395,31,linen],[-27.043,17.423,-.719,32,ink],[-30.574,19.325,P,24,velvet],
   [-47.133,11.145,-P,27,port],[40.731,-4.933,pi,35,oak],[48.614,-16.844,-P,34,port],
   [50.553,-16.414,pi,32,ink],[28.831,-33.033,P,29,dove],[32.776,2.503,-P,20,velvet]])
 }
 if(k===0){
  sign(15.284,-31.143,.291,'ORDER PICKUP',3.611)
  F(6.234,-26.458,pi,7.093,1.161,service,['ORDER PICKUP',dove])
  plan.stand(q.sub(6.462,-25.258,-P),29,ink,true)
  // Beauty court, backed by a number of narrower fragrance displays.
  tile(6.122,-16.797,19.232,15.919,0xbeb8ad)
  const makeup=['CHANEL','DIOR','CLINIQUE','LANCÔME','ESTÉE LAUDER','NARS','YSL','MAC','JO MALONE']
  let n=0
  for(let z of [-21.353,-15.421,-9.628])for(let x of [-.118,6.076,12.266]){
   const c=n===2||n===4?pale:ink
   F(x,z,0,4.336,1.048,beauty,[makeup[n++],c])
   if(n%2)light(x,z,1.382)
   if(n%3!==0)plan.stand(q.sub(x+.369,z-1.129,P),n%2?36:25,ink,true)
  }
  sign(16.374,-15.201,-P,'BEAUTY',2.829)
  F(38.091,24.148,-pi*.25+pi,9.026,.773,artBay,[0,0x653f2b])
  F(28.628,32.081,pi,4.921,.944,artBay,[0,oak])
  F(.325,32.075,pi,2.989,.798,artBay,[1,0x583626])
  // Handbags on the way in from the Orchard side.
  for(let x of [-.491,5.105,10.768])for(let j=0;j<4;j++){
   const z=10.724+5.674*j
   F(x,z,0,3.429,1.049,bags,(j+(x<0?1:2))%3)
   if(j%2===1)light(x,z)
  }
  // Shoe salon, open to the Ebar and to the escalator landing.
  tile(25.712,17.326,15.221,17.64,0xbfae9e)
  for(let x of [20.371,27.189,32.091]){
   for(let z of [9.525,15.064,22.026,27.924]){
    if(x>30&&z>21)continue
    F(x,z,0,2.991,1.071,heels,z>18?1:x<23?2:3)
   }
  }
  seat(23.276,15.128,-P,velvet,3)
  seat(25.068,21.947,P,linen,3)
  seat(32.674,18.624,pi,port)
  sign(27.447,6.729,0,'SHOES',2.439)
  visit(plan,u,[[5.165,-14.032,-P,26,port],[4.289,-14.206,-1.259,22,0xebe2d9],
   [12.156,-8.143,-P,30,rose],[9.287,17.847,-P,35,port],[.112,26.428,P,32,ink],
   [29.289,15.892,-2.613,32,velvet],[28.814,17.299,-1.768,34,dove],[20.847,26.653,P,36,ink]])
 }else if(k===1){
  sign(16.364,-15.313,-P,'DESIGNER',3.484)
  for(let x of [.384,6.246,12.276,17.841]){
   for(let i=0;i<4;i++)goods(x,-25.614+5.197*i,0,[1,2,1,3][i],i===2?3:1)
   if(x<14)light(x,-9.872)
  }
  tile(14.791,19.773,29.391,22.437,0xc3ada0)
  for(let x of [1.818,8.827,15.026,28.891,35.861,41.608]){
   for(let z of [10.073,15.832,21.069,27.881]){
    if(x>34&&z>19||x>41&&z>15)continue
    goods(x,z,0,z>27?3:z>14?1:2,x<24?1:3)
   }
  }
  seat(22.577,16.841,P,rose,3)
  seat(22.577,20.446,P,rose,3)
  F(7.413,31.556,pi,5.426,1.123,service,['STYLE HELP',pale])
  visit(plan,u,[[4.969,-18.773,-P,31,port],[1.949,-16.876,P,36,linen],[15.144,12.052,-P,27,rose],
   [40.452,14.469,P,35,port],[10.268,20.041,P,29,dove],[6.936,32.627,-P,29,ink,true]])
 }else{
  F(42.073,5.576,P,11.153,.796,artBay,[2,oak])
  F(-20.107,9.063,-P,12.281,.761,artBay,[2,0x985331])
  // Bedding, tabletop, and children's wear share the narrower floor.
  row(-36.672,-10.866,12)
  row(-36.672,-4.894,10)
  row(12.423,-18.669,2)
  row(-18.444,5.218,15)
  row(-18.444,11.445,14)
  row(-18.444,17.424,14)
  row(-18.444,.047,5)
  row(21.617,-2.776,5)
  post(-4.384,9.541)
  post(23.461,9.541)
  for(let x of [-36.112,-30.597,-25.075,-19.524,-13.982,-8.479,-2.944,2.558])
   F(x,-11.89,0,4.719,.759,hutch,[oak,1,2.554])
  for(let i=0;i<5;i++){
   const x=-34.893+i*6.808
   F(x,-6.892,0,4.229,2.984,spread,[oak,dove,linen])
   light(x,-6.892,.891)
  }
  for(let z of [1.87,7.532,13.349,19.29])for(let x of [-17.428,-11.653,-6.387]){
   if(x> -8&&z===7.532)continue
   F(x,z,0,3.971,1.274,glassware,z<9?0:1)
  }
  for(let x of [10.836,15.096])for(let z of [-20.938,-15.385,-9.776])goods(x,z,0,0,2)
  tile(18.936,14.219,28.637,13.19,0xd3c3aa)
  for(let x of [3.599,9.055,14.722,20.153,28.257,33.826]){
   for(let z of [10.477,15.981,20.463]){
    if(z>18&&x>30)continue
    if(x>19)F(x,z,0,3.313,1.043,heels,3)
    else goods(x,z,0,z<11?2:0,2)
   }
  }
  sign(24.556,4.694,0,'KIDS',1.878)
  seat(23.714,15.823,-P,velvet)
  seat(-1.067,16.416,-P,rose,3)
  visit(plan,u,[[-15.781,3.236,-P,32,ink],[-24.127,-9.269,-P,26,velvet],[-16.739,-4.587,-P,31,pale],
   [11.227,11.688,-2.14,32,rose],[28.054,17.382,-P,26,port],[11.863,-14.172,-1.928,24,velvet]])
 }
}
export function northSales(decks){decks.forEach(sales)}
