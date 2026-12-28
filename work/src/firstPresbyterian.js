// First Presbyterian at 1140 Cowper. The City's continuous roof trace
// covers open arcades as well as rooms. Keep their walls separate.
import {Frame,unit,edge} from './mesh.js'
import {M,pi,abs,max,tint,hypot} from './palette.js'
import {seatRow} from './benches.js'
import {steep,ribbon,naveWall,sanctuary} from './presbyterian.js'
import {cornerBench,gardenSite,gardenWalls} from './firstGarden.js'
import {sign} from './atlas.js'
const clay=0xad5539,rust=0x924736,brick=0xbc6845,black=0x312925,wood=0x594236,beam=0x463832
const grate=0x4e4941,brown=0x765e4a,cement=0xc7bda5,linen=0xe5dac7,lamp=0xffd4a7
const rect=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
const office=rect(489.314,885.071,496.108,909.611)
const hall=rect(448.478,894.18,461.412,929.239)
const rooms=rect(461.322,885.488,485.623,898.926)
const lounge=rect(474.202,914.191,483.616,926.185)
const south=rect(482.494,934.109,491.576,945.664)
const westWing=rect(469.112,926.216,480.004,934.659)
const gable=rect(478.839,926.748,494.918,933.614)
const doorWalk=[
 491.211,866.926,492.948,866.859,496.669,862.21,497.051,852.101,498.473,852.133,
 498.485,860.592,498.129,863.29,494.867,866.784,496.932,866.704,500.495,867.173,503.481,867.165,
 503.481,877.925,499.168,877.781,497.613,878.359,495.127,880.064,
 496.948,880.327,496.942,885.317,490.575,885.592,490.022,886.425,488.632,893.407,489.634,895.817,
 503.533,895.87,503.501,897.42,487.724,897.483,487.624,910.835,489.799,913.594,
 503.344,913.654,503.327,915.489,498.016,915.516,496.664,917.247,490.133,917.355,
 490.133,921.814,493.227,921.814,493.314,925.397,483.168,925.649,483.172,918.095,
 473.822,918.167,473.816,926.522,463.15,926.522,463.109,930.123,445.101,930.211,
 445.169,891.418,454.033,891.166,454.329,884.494,453.889,880.067,
 457.397,877.347,459.158,877.531,458.612,880.961,456.873,883.985,
 473.577,884.272,473.529,880.061,470.732,878.763,471.096,876.11,
 486.967,875.816,487.216,879.027,484.524,880.241,484.67,883.566,
 490.112,883.544,490.042,879.566,491.518,879.108
]
const linearWalk=rect(489.079,863.299,492.222,866.352)
const doors=[ // centres, facing yaw and number of panels
 [490.607,885.071,pi,2],[496.108,895.563,-pi/2,2],
 [489.314,897.079,pi/2,1],[494.061,909.611,0,1],
 [476.682,885.488,pi,2],[485.623,892.646,-pi/2,2],
 [478.534,898.926,0,2],[466.439,898.926,0,2],[461.322,889.971,pi/2,1],
 [457.791,894.18,pi,2],[448.478,900.055,pi/2,2],
 [448.478,922.94,pi/2,2],[461.412,913.509,-pi/2,2],
 [478.35,914.191,pi,2],[483.616,917.407,-pi/2,1],
 [474.202,921.146,pi/2,1],[471.361,934.659,0,1],
 [491.576,939.75,-pi/2,1],[482.494,938.391,pi/2,1],
 [494.918,927.273,-pi/2,1]
]
export function firstSite(data){
 const r=data.b.find(q=>q[0]===51065)
 if(!r||data.firstPresbyterian)return
 data.firstPresbyterian=true
 r[2]=3.181;r[3]=10.881
 gardenSite(data)
 data.s.push([3,doorWalk],[3,linearWalk],
  [3,[480.412,852.24,482.041,852.24,482.018,857.874,483.789,860.488,488.119,860.462,488.161,862.374,
    483.101,862.983,481.769,865.238,475.659,865.451,475.317,862.931,478.482,861.079,480.449,857.793]],
  [3,[445.065,860.919,455.916,860.921,458.096,863.43,461.278,864.003,461.202,865.593,
    457.705,864.952,455.591,862.733,445.06,862.73]],
  [3,[491.063,945.03,491.603,934.088,494.009,934.214,494.632,945.127,494.488,948.571,480.524,948.684,480.07,945.429]])
}
function ridgeRoof(q,l,w,d,drip,peak,c,cut1,cut2,vent){
 const r=w/2,k=d*.5,a=k-cut1,b=-k+cut2,h=hypot(r,peak-drip)
 const p=(x,y,z)=>q.p(x,y,z)
 // The office has a louvered triangle at the ridge, above the half hip.
 const gap=vent?.635:0,rake=r*gap/(peak-drip)
 if(b>a-.03)throw Error('Short ridge')
 for(let s of [-1,1]){
  const u=unit(q.u*(peak-drip)*s,r,q.v*(peak-drip)*s)
  const A=p(r*s,drip,k),B=p(r*s,drip,-k),C=p(0,peak,b),D=p(0,peak,a)
  if(vent){
   const E=p(s*rake,peak-gap,b)
   q.b.tri(A,B,E,c,M.ROOF,u,[0,0,d/2.833,0,(d-cut2)/2.833,(h-gap*h/(peak-drip))/3.083])
   q.b.tri(A,E,C,c,M.ROOF,u,[0,0,(d-cut2)/2.833,(h-gap*h/(peak-drip))/3.083,(d-cut2)/2.833,h/3.083])
  }else q.b.tri(A,B,C,c,M.ROOF,u,[0,0,d/2.833,0,(d-cut2)/2.833,h/3.083])
  q.b.tri(A,C,D,c,M.ROOF,u,[0,0,(d-cut2)/2.833,h/3.083,cut1/2.833,h/3.083])
  let end=s>0?cut1:cut2
  if(vent&&s<0){
   const low=peak-gap
   const n=unit(q.v*(low-drip),cut2,-q.u*(low-drip))
   const left=p(-rake,low,b),right=p(rake,low,b)
   const L=p(-r,drip,-k),R=p(r,drip,-k)
   let x=(r-rake)/2.833,y=hypot(cut2,low-drip)/3.083,W=w/2.833
   q.b.tri(L,R,right,c,M.ROOF,n,[0,0,W,0,W-x,y])
   q.b.tri(L,right,left,c,M.ROOF,n,[0,0,W-x,y,x,y])
   q.b.tri(left,right,C,0x312621,M.PLANK,[q.v,0,-q.u])
   for(let t of [-1,1]){
    q.beam([r*t,drip+.012,-k],[rake*t,low+.012,b],.099,.081,brown,M.ROOF)
    q.beam([0,peak-.011,b-.08],[t*rake,low,b-.08],.088,.201,wood,M.PLANK)
    if(l)q.beam([0,peak+.014,b-.18],[t*rake,low+.02,b-.18],.042,.044,grate,M.METAL)
   }
   if(l)for(let i=0;i<6;i++){
    q.box(0,low+.074+i*.078,b-.021,(gap-.112-i*.078)*2*r/(peak-drip),.028,.043,beam,M.PLANK)
   }
  }else if(end>0){
   q.b.tri(p(-r,drip,k*s),p(r,drip,k*s),s>0?D:C,tint(c,.941),M.ROOF,
    unit(-q.v*(peak-drip)*s,end,q.u*(peak-drip)*s),[0,0,w/2.833,0,r/2.833,hypot(end,peak-drip)/3.083])
   if(l)for(let t of [-1,1])q.beam([r*t,drip+.011,k*s],[0,peak+.011,s>0?a:b],.062,.089,brown,M.ROOF)
  }
  q.box(0,drip-.087,k*s,w+.061,.184,.114,beam,M.PLANK)
  q.box(r*s,drip-.097,0,.126,.196,d+.066,beam,M.PLANK)
  if(l)q.box((r+.067)*s,drip-.014,0,.071,.061,d+.071,grate,M.METAL)
 }
 q.box(0,peak+.008,(a+b)/2,.147,.088,a-b+.047,brown,M.ROOF)
 q.box(0,drip-.163,0,w-.061,.069,d-.065,0x5b493b,M.PLANK,32)
}


// The chapel's fixed light is asymmetric, with tall irregular redwood
// mullions between masonry piers. The sanctuary has a different grille.
function chapel(f,l){
 const x=496.191,z=930.135,w=4.72,H=10.214,lo=2.771,depth=17.657
 const q=f.sub(x,z,-pi/2)
 steep(q,w,depth,lo,H,l,0x7e756a)
 const face=q.sub(0,-1.273)
 const top=a=>H-abs(a)*1.574-.197
 const glassWidth=1.856,h=top(glassWidth)-.203
 for(let s of [-1,1]){
  let p=(a,y)=>face.p(a,y,0)
  // Five-sided gable closure, split at the top of the fixed light.
  const a=3.594*s
  face.b.tri(p(0,top(0)),p(0,.142),p(a,top(a)),wood,M.PLANK,[-face.v,0,face.u])
  face.b.tri(p(0,.142),p(a,.142),p(a,top(a)),wood,M.PLANK,[-face.v,0,face.u])
  face.box(s*2.226,3.302,.077,.763,6.411,.482,clay,M.BRICK)
  face.box(s*2.955,1.534,-.005,.711,2.859,.069,brick,M.BRICK)
  face.beam([0,H-.285,.076],[s*4.473,top(4.473)-.095,.076],.133,.105,beam,M.PLANK)
  const side=q.sub(s*3.433,-9.269,-s*pi*.5)
  side.front(0,2.398,0,16.098,4.571,rust,M.BRICK)
  if(s<0)ribbon(side.sub(.728,.032),8.948,2.793,8,l)
  if(l)face.box(s*2.224,6.555,.034,.798,.098,.53,brown,M.METAL)
 }
 face.front(0,(h+.143)/2,.025,glassWidth*2,h-.143,0x53605b,M.GLASS)
 const splits=[-1.839,-1.162,-.913,-.483,-.236,.096,.544,.791,1.344,1.838]
 const stops=[[1,2,4.81],[1.782,3.008,5.101,5.886],[1.782,3.219,4.909],
  [.678,2.207,3.219,4.768,5.92],[1.973,3.219,3.419,5.697],[1.166,3.219,4.772,5.372],
  [.672,2.285,3.219,3.569,5.697],[1.187,2.673,3.648,4.82],[1.918,3.649,5.311]]
 for(let i=0;i<splits.length;i++){
  const a=splits[i],b=splits[i+1]
  face.box(a,(h+.136)/2,.09,.061,h-.119,.101,brown,M.PLANK)
  if(b==null)break
  for(let y of stops[i])face.box((a+b)/2,y,.082,b-a,.049,.084,wood,M.PLANK)
  if(l){
   const low=stops[i][1]+.037,hi=stops[i][2]-.037
   if(hi-low>.158)face.front((a+b)/2,(hi+low)/2,.034,b-a-.069,hi-low,i%2?0x6f7364:0x505660,M.GLASS)
  }
 }
 q.box(0,2.374,-depth+.828,6.814,4.62,.17,rust,M.BRICK)
 const t=q.sub(0,-depth+.723,pi)
 t.b.tri(t.p(-3.39,4.612,0),t.p(3.39,4.612,0),t.p(0,9.994,0),wood,M.PLANK)
}

// Entry pairs, bronze hardware, ribbed door lights and the canopy lamp.
function door(f,count,l){
 const w=count*.959,threshold=.153
 f.box(0,1.338,.223,w+.212,2.417,.156,black,M.METAL)
 for(let i=0;i<count;i++){
  const q=f.sub((i-(count-1)*.5)*.961,.313)
  q.front(0,1.432,.004,.858,2.084,0x5a6d71,M.GLASS)
  q.box(0,.317,.047,.878,.316,.128,brown,M.PLANK)
  for(let d of [-1,1])q.box(.447*d,1.312,.045,.089,2.259,.136,wood,M.PLANK)
  q.box(0,2.298,.061,.927,.084,.143,beam,M.PLANK)
  if(!l)continue
  q.box(0,.921,.051,.877,.09,.123,beam,M.PLANK)
  const x=i===0?.322:-.322
  q.pipe([x,1.084,.199],[x,1.441,.199],.019,grate,M.METAL)
  for(let y of [1.084,1.441])q.pipe([x,y,.203],[x,y,.094],.018,grate,M.METAL)
 }
 f.box(0,threshold,.326,w+.23,.055,.535,cement,M.CONCRETE)
 f.box(0,2.538,.294,w+.241,.093,.287,wood,M.PLANK)
 if(l){
  f.box(0,2.627,.342,.237,.081,.138,beam,M.METAL)
  f.box(0,2.61,.402,.202,.059,.061,lamp,M.GLOW)
 }
}

function low(f,l,p,kind,h){
 const [x,z,,Z,X]=p,w=X-x,d=Z-z
 f.box((X+x)/2,h*.5,(Z+z)/2,w,h,d,kind===2?rust:clay,M.BRICK,31)
 for(let i=0;i<4;i++){
  const e=edge(p,i),q=f.sub(e.cx,e.cz,e.a),W=e.w
  q.box(0,.232,.027,W+.024,.238,.098,0x806d5d,M.CONCRETE)
  q.box(0,h-.141,.037,W+.047,.212,.167,wood,M.PLANK)
  if(kind===1&&i===3){
   // Office and reception. The entrance side faces the sanctuary.
   ribbon(q.sub(1.572,.031),3.428,2.684,4,l,false,.16)
   if(l){
    for(let a of [-2.396,-2.261])q.box(a,2.011,.072,.078,.874,.153,rust,M.BRICK)
    for(let j=0;j<6;j++){
     const a=(j-2.5)*1.327
     q.box(a,2.377,1.485,.154,.118,.993,0x986d4c,M.PLANK)
     q.ball(a,2.331,1.939,.08,0xddb277,M.PLANK,.095,.091,6)
    }
   }
   continue
  }
  if(kind===1&&i===2){
   const a=-W*.5
   for(let [off,w,n] of [[2.622,4.697,5],[7.381,4.12,5],[15.189,6.988,8],[21.442,3.767,4]])
    ribbon(q.sub(a+off,.036),w,2.69,n,l,false,.491)
   continue
  }
  if(kind===2&&i===0){
   // Fellowship hall clerestory above the long red-brick wall.
   const n=7,u=W/n
   for(let j=0;j<n;j++){
    const t=q.sub(u*(j+.5)-W*.5,.027)
    ribbon(t,u-.376,4.286,4,l,false,2.999)
    t.box(u*.5,2.367,.089,.244,4.551,.241,brick,M.BRICK)
    if(l)t.box(0,2.912,.187,u-.31,.129,.398,beam,M.PLANK)
   }
   continue
  }
  if(kind===2&&i===1){
   ribbon(q.sub(-1.217,.046),w-3.17,4.378,7,l,false,2.461)
   q.box(.112,2.402,.335,w-.395,.126,.768,wood,M.PLANK)
   continue
  }
  if(kind===3&&(i===3||i===1)){
   // South-facing wing with high, shaded classroom windows.
   for(let k=-1;k<=1;k++)ribbon(q.sub(k*2.777,.033),2.387,2.811,3,l,false,1.254)
   continue
  }
  if(kind===4&&i===3)continue
  if(kind===6&&i===0)continue
  const u=W>17?4.694:3.135,n=Math.max(2,Math.floor(W/u))
  for(let j=0;j<n;j++){
   if(kind!==2&&(j===0&&!(i%2)||i===1&&j===n-1))continue
   const t=q.sub((j+.5)*W/n-W/2,.029)
   const y=kind===2?3.932:2.726
   ribbon(t,W/n-.407,y,W/n>3?4:3,l,false,kind===2?1.214:.664)
   if(l)t.box(0,y+.013,.174,W/n-.255,.079,.413,beam,M.PLANK)
  }
 }
}


const wings=[ // wall ring, detail family, plate, hip centre, yaw, roof extent, drip and crest
 [hall,2,4.876,454.911,911.729,0,15.404,39.748,4.722,7.313,5.049,.12,0x7a6b5d],
 [rooms,4,3.196,471.584,892.273,pi/2,16.241,30.004,2.86,5.526,5.619,.341,0x7f7769],
 [office,1,2.841,492.497,897.035,0,10.585,27.928,2.61,4.376,3.263,3.318,0x756e5a],
 [south,3,3.294,487.067,940.494,0,11.759,12.953,3.023,4.973,3.906,.133,0x82715d],
 [lounge,5,3.25,478.569,919.848,0,11.671,13.829,3.017,4.882,.671,3.909,0x766e5b],
 [westWing,6,3.113,475.074,930.212,pi/2,11.369,14.769,2.953,4.872,3.157,1.898,0x6f675d]
]
const galleries=[
 // A flat canopy connects the chapel to the left end of the offices.
 [485.338,909.333,489.601,926.319,2.819],
 [484.037,915.11,498.462,918.217,2.782],
 [460.309,912.711,475.46,915.953,2.958],
 [461.872,899.033,464.158,929.186,2.813],
 [485.702,880.051,490.371,886.436,2.831]
]
const posts=[
 [486.018,911.52],[488.978,913.173],[488.978,920.076],[486.018,924.442],
 [493.862,917.837],[497.849,917.87],[497.849,915.509],
 [465.242,913.257],[470.647,913.257],[473.12,915.42],
 [463.781,900.884],[463.777,905.813],[463.783,910.972],[463.775,917.132],
 [463.772,921.404],[463.763,926.429],[486.062,881.794],[489.536,881.803]
]
function gallery(f,l){
 for(let [x,z,X,Z,h]of galleries){
  const u=(x+X)/2,v=(z+Z)/2,w=X-x,d=Z-z
  f.box(u,h-.119,v,w,.23,d,beam,M.PLANK)
  f.box(u,h+.005,v,w+.108,.067,d+.108,0x675f52,M.METAL)
  if(!l)continue
  const n=Math.floor(max(d,w)/2.873)
  for(let j=0;j<n;j++){
   const a=(j+.5)/n
   let A=w>d?x+w*a:u,B=w>d?v:z+d*a
   f.box(A,h-.267,B,.284,.083,.279,black,M.METAL)
   f.box(A,h-.304,B,.203,.032,.204,lamp,M.GLOW)
  }
 }
 for(let [x,z] of posts){
  f.box(x,1.397,z,.166,2.551,.174,beam,M.PLANK)
  if(l){
   f.box(x,.324,z,.221,.439,.22,0x958c78,M.CONCRETE)
   for(let y of [2.449,2.503])f.box(x,y,z,.184,.032,.194,0x453e35,M.METAL)
  }
 }
}
const officeBench=b=>new Frame(b,494.485,884.254,pi,.119)
const stoneSign=b=>new Frame(b,499.682,856.819,-pi*.368,.119)
function furniture(f,l){
 const q=officeBench(f.b)
 cornerBench(q,l,2.696)
 const g=stoneSign(f.b)
 g.box(0,.162,0,4.207,.332,.453,clay,M.BRICK)
 g.box(0,.676,.014,4.062,.838,.334,0xe4d7bc,M.STONE)
 g.box(0,1.124,.009,4.243,.101,.426,0xd6b990,M.STONE)
 for(let s of [-1,1])g.box(s*1.577,.666,.187,.756,.714,.064,0x93513a,M.METAL)
 if(!l)return
 for(let [i,label] of ['FIRST','PRESBYTERIAN CHURCH','OF PALO ALTO'].entries()){
  sign(g,0,.893-.197*i,.202,[.592,2.211,1.514][i],.166,label,0x7c402d,'Serif',680,1)
 }
 const a=g.sub(-1.596,.237)
 a.box(0,.712,.027,.054,.451,.038,linen,M.PLANK)
 a.box(0,.862,.034,.321,.06,.048,linen,M.PLANK)
 for(let s of [-1,1]){
  a.beam([0,.784,.062],[s*.168,.621,.062],.038,.028,linen,M.PLANK)
  a.beam([s*.166,.629,.026],[s*.183,.441,.026],.052,.029,linen,M.PLANK)
  const t=g.sub(1.611,.226)
  for(let i=0;i<4;i++)t.beam([0,.691,.023],[s*(i*.056+.047),.942-i*.102,.023],.037,.049,0xe6cfa2,M.METAL)
 }
}

export function firstWalls(nav){
 for(let p of [naveWall,gable,...wings.map(v=>v[0])])nav.poly(p,.178)
 for(let [x,z,a,n]of doors)nav.rect(new Frame(null,x,z,a),0,.247,n*.959+.252,.407,.047)
 for(let [x,z] of posts)nav.disc(x,z,.137)
 nav.rect(stoneSign(null),0,0,4.197,.487,.059)
 const q=officeBench(null)
 nav.rect(q,0,0,2.68,.471,.096)
 seatRow(nav,q,'cowper1140',3,.858,.478)
 gardenWalls(nav)
}
export function firstPresbyterian(b,row,l){
 const f=new Frame(b)
 sanctuary(f,l)
 chapel(f,l)
 for(let [p,family,h,x,z,a,w,d,lo,hi,front,back,c]of wings){
  low(f,l,p,family,h)
  ridgeRoof(f.sub(x,z,a),l,w,d,lo,hi,c,front,back,family===1)
 }
 for(let [x,z,a,n] of doors)door(f.sub(x,z,a),n,l)
 gallery(f,l)
 furniture(f,l)
}
