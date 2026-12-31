// 320 Palo Alto Avenue. Each recessed loggia is part of the wall outline.
// The public GIS line follows the outer fascia instead.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,round} from './palette.js'
import {panes,officeDoors,perimeter,facet,skirt,square} from './willowApproachCraft.js'
import {pots} from './garden.js'

const plaster=0xd4c6ad,flank=0xcaba9e,sill=0x817866,trim=0x564d40,iron=0x514c44
const deck=[1.524,4.391,7.257]
const walls=[
 251.716,-692.066,249.822,-692.066,249.822,-693.486,
 248.965,-693.486,248.965,-691.419,241.907,-691.419,
 241.907,-694.547,241.286,-694.547,241.286,-695.077,239.168,-695.077,
 239.168,-695.35,234.058,-695.35,234.058,-693.695,
 228.119,-693.695,228.119,-695.899,226.514,-695.899,226.514,-695.231,
 223.793,-695.231,223.793,-681.717,225.784,-681.717,225.784,-676.407,
 223.793,-676.407,223.793,-674.727,225.799,-674.727,225.799,-669.847,
 223.793,-669.847,223.793,-667.789,224.573,-667.789,224.573,-665.51,
 226.522,-665.51,226.522,-664.932,236.969,-664.932,236.969,-666.827,
 242.553,-666.827,242.553,-670.701,243.977,-670.701,243.977,-673.354,
 248.002,-673.354,248.002,-674.293,251.072,-674.293,251.072,-675.639,
 251.716,-675.639,251.716,-676.232,249.71,-676.232,249.71,-681.846,
 251.716,-681.846
]
// Left and right extents of each balcony, in its own outward frame.
// The western front loggia sits over a garage, with a solid first parapet.
const loggias=new Map([
 [4,[2.422,0]],[12,[2.562,1]],[19,[2.301,0]],[23,[2.318,0]],[43,[2.295,0]]
])
const windows=new Map([
 [8,[[.158,.51,.803,1]]],
 [17,[[-6.104,.694,2.122,1],[-5.127,.722,2.124,1],[-.626,.677,2.065,1],
       [1.324,.676,2.064,1],[3.73,1.601,1.261,2]]],
 [30,[[-3.349,2.608,1.57,2],[.615,1.993,1.565,2],[3.477,.813,2.082,1]]],
 [32,[[-1.484,1.632,1.521,2],[.869,1.258,2.054,1]]],
 [33,[[.545,1.316,1.252,2]]],[36,[[.33,2.642,1.534,2]]],
 [38,[[-.02,1.688,1.38,2]]],
 [45,[[-3.551,2.354,1.442,2],[-.847,1.391,1.418,2],[1.419,.829,1.989,1],[3.427,1.306,1.399,2]]]
])
function rail(p,l,w,y){
 const metal=0x4f483e
 if(!l){
  p.front(0,y+.512,0,w,.991,metal,M.FENCE)
  return
 }
 p.box(0,y+.996,0,w+.019,.087,.111,metal,M.METAL,51)
 p.box(0,y+.119,0,w,.063,.066,iron,M.METAL,51)
 const n=round(w/1.357)
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w
  p.box(x,y+.492,0,.061,.991,.083,metal,M.METAL,15)
  if(j===n)continue
  if(l===1)p.front(x+w/(n*2),y+.527,-.012,w/n-.064,.853,iron,M.FENCE)
  else {
   const k=round(w/n/.123)
   for(let a=1;a<k;a++)p.box(x+a*w/(n*k),y+.545,0,.031,.823,.043,iron,M.METAL,15)
  }
 }
}
function balcony(f,l,d,solid){
 const w=f.len+.039,r=rng(f.x*11+f.z),left=solid?1:-1
 for(let i=0;i<3;i++){
  const y=deck[i],depth=d-.013
  f.box(0,y-.153,depth/2-.029,w,.306,depth+.067,0x76614d,M.PLANK,61)
  if(l){
   f.flat(0,y+.007,.5*d,w-.106,d-.036,0xba9270,M.TILE)
   f.box(0,y-.246,d+.003,w,.061,.036,trim,M.PLANK,49)
   f.box(0,y-.069,d+.012,w-.039,.063,.051,trim,M.PLANK,49)
  }
  if(!i&&solid){
   f.box(0,y+.432,d-.137,w-.066,.893,.205,flank,M.STUCCO,3)
   f.box(0,y+.899,d-.132,w-.037,.059,.258,sill,M.STONE,51)
  }else rail(f.sub(0,d-.076),l,w-.097,y)
  const wide=w*.51,slide=left*w*.139
  panes(f,slide,y+1.119,wide,2.135,3,l,trim,r.pick([0,.187,.328,.533]))
  panes(f,-left*w*.302,y+1.387,w*.228,1.56,2,l,trim,r.pick([0,.561,1]))
  if(l===2){
   f.box(left*w*.438,y+1.866,.077,.153,.302,.164,trim,M.METAL,61)
   f.front(left*w*.438,y+1.861,.168,.111,.218,0xebb974,M.GLOW)
   if(r()>.27)pots(f,left*w*.351,d-.531,r,1,.801,0xaf754e,y+.005)
   if(r()>.45){
    const a=f.sub(-left*w*.297,d-.899,.125)
    a.pole(0,0,y+.614,.046,.368,0x9b8863,M.METAL,.373,12)
    a.pole(0,0,y+.005,.616,.038,iron,M.METAL,.031,6,false)
    a.pole(0,0,y+.003,.051,.201,iron,M.METAL,.183,8)
   }
  }
 }
}
function ribbon(f,l){
 // Four tall lights above the entrance. Spandrels conceal the slabs
 // between stories, with narrow opening sashes below the fixed glass.
 const pitch=f.len*.235
 for(let j=0;j<4;j++){
  const x=(j-1.5)*pitch
  f.front(x,7.164,.017,pitch-.047,5.779,0x8c836a,M.VERTICAL_SIDING)
  for(let y of [4.467,7.323]){
   const p=f.sub(x,.029)
   panes(p,0,y+.353,pitch-.174,.662,1,l,trim,.231)
   panes(p,0,y+1.452,pitch-.177,1.492,1,l,trim,j===3?.441:0)
   if(l)p.front(0,y+2.383,.066,pitch-.149,.314,0x786e58,M.VERTICAL_SIDING)
  }
 }
 for(let i=-2;i<=2;i++){
  const x=i*pitch
  f.box(x,7.164,.171,.118,5.792,.364,sill,M.STUCCO,13)
  if(l)for(let s of [-1,1])f.box(x+s*.072,7.163,.157,.027,5.783,.389,0x5b4b39,M.PLANK,13)
 }
 officeDoors(f,l,trim,2.492,deck[0]-.002,4.024)
 for(let s of [-1,1])panes(f,s*1.729,2.887,.847,2.127,1,l,trim,.133)
}
function leftFace(f,l){
 f.front(-3.446,6.718,.019,.851,.314,0x524d46,M.METAL)
 if(l)for(let j=-2;j<=2;j++)f.front(-3.446,6.718+.048*j,.035,.754,.022,0x9d9583,M.METAL)
}
function shell(b,l){
 const world=new Frame(b)
 perimeter(world,walls,(f,i)=>{
  const balconyData=loggias.get(i),low=balconyData?0:1.212
  f.front(0,(low+10.211)/2,0,f.len,10.211-low,balconyData?0xab9479:plaster,M.STUCCO)
  if(balconyData){balcony(f,l,...balconyData);return}
  // The front basement gate and tiled entrance have their own walls.
  if(i!==10&&i!==11&&i!==13&&i!==5){
   f.front(0,.607,0,f.len,1.21,flank,M.STUCCO)
   if(l&&f.len>1.939){
    f.box(0,1.269,.019,f.len-.16,.158,.067,0xb4a490,M.STONE,61)
   }
  }
  if(i===10){ribbon(f,l);return}
  if(i===17)leftFace(f,l)
  if(!windows.has(i))return
  for(let [x,w,h,n]of windows.get(i)){
   const r=rng(14*i+17*x)
   for(let y of deck){
    const top=y+(i===8?1.818:2.324)
    panes(f,x,top-h*.5,w,h,n,l,trim,r.pick([.321,0,.086,1]))
    if(l)f.box(x,top-h-.045,.069,w+.053,.077,.156,sill,M.STONE,61)
   }
   if(l&&h>1.871)for(let s of [-1,1])f.box(x+s*(w*.5+.061),5.809,.073,.091,8.506,.167,sill,M.PLANK,13)
  }
 })
}
// Five areas of vaulted ceiling rise above the main roof. The two on
// the long west wall slope across the parcel, the other three along it.
const sheds=[
 [230.61,-694.17,0,6.024,7.214,.2166],
 [245.19,-692.236,0,5.734,6.962,.2252],
 [224.281,-679.064,-pi/2,5.553,8.356,.206],
 [224.334,-671.755,-pi/2,4.943,7.313,.2074],
 [244.982,-673.915,pi,6.213,6.98,.1869]
]
function roofTerrace(b,l,footprint){
 const o=new Frame(b),y=10.462,c=0xd9d6c7
 facet(o,footprint,()=>y,c,M.ROOF,.381,0x988466)
 skirt(o,footprint,()=>y,.382,sill)
 perimeter(o,footprint,p=>{
  if(l)for(let h of [10.118,10.274,10.431])p.box(0,h,.015,p.len-.089,.057,.042,trim,M.METAL,49)
 })
 for(let [x,z,a,w,d,s]of sheds){
  const q=o.sub(x,z,a),outline=square(0,d*.5,w,d),start=y+.021,height=(u,v)=>start+v*s
  facet(q,outline,height,c,M.ROOF)
  perimeter(q,outline,p=>{
   const Z=(p.z-z)*q.u-(p.x-x)*q.v,end=(p.v*q.u-p.u*q.v)*p.len*.5
   const a=-p.len*.5,e=-a
   b.quad(p.p(a,y,0),p.p(e,y,0),p.p(e,height(0,Z+end),0),p.p(a,height(0,Z-end),0),plaster,M.STUCCO)
  })
  const t=q.sub(0,d),high=height(0,d)
  t.box(0,high-.049,.015,w+.031,.113,.099,0xd5d2c2,M.METAL,61)
  if(l){
   panes(t,0,high-.521,w-.462,.559,5,l,trim,.123)
   for(let k of [-1,1])t.box(k*(w*.5-.167),.5*(high+y),.026,.113,high-y-.022,.067,sill,M.STUCCO,13)
  }
 }
 for(let [x,z,w,d,h]of [[239.677,-691.834,2.946,6.675,13.085],[227.307,-694.462,1.736,2.944,11.071],
  [250.41,-692.211,1.339,2.726,10.953],[250.581,-675.981,1.085,2.967,10.977],
  [224.979,-668.891,1.285,2.024,10.989]]){
  const t=o.sub(x,z),y0=10.041
  t.box(0,(h+y0)/2,0,w,h-y0,d,plaster,M.STUCCO,15)
  t.box(0,h-.038,0,w+.104,.103,d+.094,0x8a8375,M.METAL,31)
  if(l)t.flat(0,h+.021,0,w-.126,d-.108,c,M.ROOF)
 }
 if(!l)return
 const p=o.sub(237.087,-683.552)
 p.box(0,10.602,0,3.628,.297,5.635,0x918d84,M.METAL,31)
 for(let i of [-1,1])for(let j=-2;j<=2;j++){
  p.flat(i*.864,10.769,j*1.092,1.601,1.015,0x657576,M.GLASS)
  if(l===2)p.flat(i*.864,10.773,j*1.092,.047,1.006,0xbab49e,M.METAL)
 }
 for(let i of [-1,1])for(let j=-3;j<=3;j++){
  const q=p.sub(2.264*i,j*.864,.0011)
  q.box(0,10.793,0,.699,.679,.747,0xbbb9ab,M.METAL,31)
  q.pole(0,0,11.124,.046,.272,0x535654,M.METAL,.278,l===2?10:6)
  if(l===2){
   for(let k=-1;k<=1;k++)q.flat(k*.136,11.177,0,.018,.452,0xaaa699,M.METAL)
   q.box(0,10.919,.378,.504,.243,.041,0x8c887a,M.METAL,61)
  }
 }
 for(let [x,z]of [[233.775,-675.761],[236.885,-670.226],[239.521,-674.987],[240.061,-677.39],[235.71,-689.011]]){
  o.box(x,10.689,z,.686,.489,.721,0xbdbeac,M.METAL,31)
  o.flat(x,10.95,z,.583,.6,0x777e76,M.GLASS)
 }
}
export function terraces(b,r,l){
 shell(b,l)
 roofTerrace(b,l,r[4])
}
