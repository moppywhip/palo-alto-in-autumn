// Mollie Stone's west façade and deli patio. Most of the building is
// aligned to Park, several degrees off the face along California Avenue.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {hoop} from './props.js'
import {site,solid,glass,plant,prism,west,east} from './calParkFrame.js'
import {parkingLot,lot} from './calParkLot.js'
import {marketTables,marketFrame,marketChairs,counterFare} from './calParkSeats.js'

const sand=0xdfbd93,cream=0xe6caa2,shade=0xb89673,stone=0xaf9e82
const green=0x496348,iron=0x3a463d,hunter=0x345846,glassTrim=0x89785d
const linen=0xf0eadd,ash=0xb9b2a3,rub=0x3e3933,paint=0xe5b940,red=0xe65332
const roof=0xbeb8ab,window=0x8d9a91

function paperBoxes(f,l,g){
 const t=f.sub(9.838,.438,.018)
 if(g){g.rect(t,.794,0,2.466,.631,.043);return}
 for(let i=0;i<4;i++){
  const p=t.sub(i*.611,0,(i-1)*.034)
  const c=[0xd1ad37,0xad3e39,0x2e5684,0x293e57][i]
  p.box(0,.413,0,.406,.561,.367,c,M.METAL)
  p.box(0,.184,.032,.466,.09,.491,tint(c,.846),M.METAL)
  p.box(0,.916,0,.544,.632,.542,c,M.METAL)
  p.box(0,1.234,0,.576,.051,.587,tint(c,1.084),M.METAL)
  p.front(0,.876,.277,.44,.365,rub,M.GLASS)
  if(!l)continue
  p.front(0,.87,.284,.371,.31,0xddd3bb,M.FABRIC)
  p.front(-.055,.92,.29,.196,.123,[hunter,iron,shade,0x866753][i])
  p.front(.116,.905,.29,.048,.117,0x8d8678)
  for(let j=0;j<3;j++)p.front(0,.796-.019*j,.289,.293,.01,0x8d8678)
  p.box(0,1.094,.313,.332,.031,.065,ash,M.METAL)
  p.front(0,1.149,.284,.397,.025,linen)
 }
}

// Two deep cut-outs and one narrow service door. No sign across Cal.
function avenue(f,l,g){
 paperBoxes(f,l,g)
 for(let [a,b]of[[0,.936],[6.958,17.503],[22.835,23.852],[25.154,27.572]]){
  solid(f,g,a,-1.719,b,0,3.223,sand)
 }
 for(let [a,b,h]of[[.936,6.958,.914],[17.503,22.835,.495]]){
  solid(f,g,a,-1.719,b,0,h,sand,M.STUCCO,.015,17)
  solid(f,g,a,-1.719,b,-.942,3.228,shade,M.STUCCO,h,19)
 }
 solid(f,g,23.852,-1.719,25.154,-.786,3.224,iron,M.STUCCO,.015,19)
 if(g)return
 f.box(13.785,4.236,-.768,27.593,2.075,1.548,sand,M.STUCCO)
 f.box(13.798,5.299,-.751,27.622,.061,1.578,ash,M.METAL)
 for(let [x,w] of [[.497,.999],[1.862,1.157],[14.849,24.343]])f.box(x,4.031,.028,w,.375,.058,green,M.TILE)
 glass(f,l,3.939,2.501,-.931,5.67,1.183,4,glassTrim,window,M.GLASS,.057)
 f.box(3.957,1.714,-.438,6.02,.178,.893,sand,M.STUCCO)
 f.box(3.954,1.816,-.447,6.053,.076,.956,stone,M.STONE)
 f.box(20.172,.604,-.406,5.324,.199,.958,cream,M.STUCCO)
 f.front(20.18,1.917,-.918,5.262,2.241,0xc5a07a,M.STUCCO)
 door(f,24.499,-.75,1.16,2.957,iron,l,'',false,M.GLASS,false,.327)
 f.flat(24.497,.157,-.323,1.284,.993,stone,M.CONCRETE)
 f.box(24.482,3.097,-.283,1.232,.067,.511,0x916e4f,M.METAL)
 if(l){
  for(const x of [3.94,20.175]){
   f.box(x,3.166,-.571,.552,.068,.157,ash,M.METAL)
   f.flat(x,3.124,-.571,.466,.075,0xf4dba8,M.GLOW)
  }
 }
}

function lettering(f,l){
 // White faced channel lettering and the orange fruit at the end.
 const q=f.sub(20.089,.011)
 for(let [x,y,z,c] of [[.036,4.051,.111,0x4d473f],[0,4.11,.196,linen]]){
  sign(q,x,y,z,7.382,1.141,'MOLLIE STONE’S',c,'Sans',840,0,false,true)
 }
 for(let [x,y,z,r,c]of [[4.169,4.039,.124,.552,iron],[4.124,4.121,.211,.516,red]]){
  q.disk(x,y,z,r,r*.893,c,M.METAL,l?19:10)
 }
 q.beam([3.942,4.329,.222],[4.207,4.574,.222],.079,.031,iron,M.PLANK)
 q.beam([4.171,4.545,.223],[4.413,4.406,.223],.089,.031,iron,M.PLANK)
 for(let u of [-3.15,-.614,1.668,4.147]){
  q.box(u,4.939,.271,.042,.042,.579,ash,M.METAL)
  q.box(u,4.739,.528,.034,.399,.042,ash,M.METAL)
 }
 q.box(.483,4.94,.539,8.164,.048,.097,ash,M.METAL)
}

function westWall(f,l,g){
 for(let [a,b]of [[0,11.647],[15.694,18.835],[23.411,25.961]])solid(f,g,a,-1.229,b,0,3.198,sand)
 for(let [a,b]of [[11.647,15.694],[18.835,23.411]]){
  solid(f,g,a,-1.233,b,0,1.737,sand,M.STUCCO,.015,17)
  solid(f,g,a,-1.233,b,-.499,3.198,shade,M.STUCCO,1.737,19)
  if(!g)glass(f,l,(a+b)/2,2.439,-.492,b-a-.13,1.293,3,glassTrim,window,M.GLASS,.055)
 }
 if(g)return
 f.box(12.964,4.211,-.271,25.949,2.048,.557,sand,M.STUCCO)
 f.box(12.941,4.041,.024,25.988,.393,.052,green,M.TILE)
 f.box(12.983,5.272,-.279,26.094,.093,.663,ash,M.METAL)
 lettering(f,l)
 for(let x of [12.214,14.661]){
  f.box(x,3.613,.122,.219,.243,.302,ash,M.METAL)
  f.front(x,3.599,.278,.181,.148,0xffe2ab,M.GLOW)
 }
}

function stationWing(f,l,g){
 // The lower wings abut the vaulted main floor. The last few metres of
 // the service wing turn northeast towards the loading alley.
 const westPlinth=[6.632,-50.139,6.632,-15.419,12.667,-15.419,12.667,-50.139]
 const rear=[9.123,-53.241,9.123,-50.117,12.751,-50.117,12.751,-50.479,32.931,-50.479,32.931,-36.592,35.588,-38.661,36.972,-38.661,36.972,-55.257]
 prism(f,g,westPlinth,3.714,sand,M.STUCCO,.014,roof,M.GRAVEL)
 prism(f,g,rear,4.201,sand,M.STUCCO,.014,roof,M.GRAVEL)
 solid(f,g,12.671,-50.529,32.974,-10.842,6.683,sand)
 solid(f,g,12.674,-10.849,24.988,-4.936,6.681,sand)
 solid(f,g,24.976,-10.853,32.984,-6.089,4.186,sand)
 solid(f,g,32.997,-18.198,36.935,-6.112,4.375,sand)
 // California frontage has slotted display windows and substantial jambs.
 const low=[10.412,-.012,10.412,24.957,36.934,23.049,36.934,-6.104,12.74,-6.104,12.74,-.012]
 prism(f,g,low,4.321,sand,M.STUCCO,.016,roof,M.GRAVEL)
 const avenueFace=f.sub(9.422,26.019,-.07055)
 avenue(avenueFace,l,g)
 westWall(f.sub(9.421,.001,west),l,g)
 if(g){
  for(let x of [-14.729,-4.871,9.181,13.096]){
   for(let a of [-1,1])g.post(f,6.273,-31.692+x+a*1.661,.097)
  }
  return
 }
 f.box(7.332,5.095,-18,1.372,2.811,5.19,sand,M.STUCCO,31)
 f.box(7.334,6.498,-18.025,1.459,.088,5.247,ash,M.METAL)
 f.box(13.51,5.429,-2.514,1.932,2.241,5.039,sand,M.STUCCO)
 f.box(13.504,6.52,-2.517,2.005,.082,5.081,ash,M.METAL)
 vaultedRoofs(f,l)
 const side=f.sub(36.954,2.91,east)
 side.box(0,4.021,.016,42.129,.379,.058,green,M.TILE)
 side.box(0,4.508,-.132,42.157,.288,.357,sand,M.STUCCO)
 for(let u of [-15.094,-3.946,7.932,18.129]){
  side.pole(u,.039,.01,4.473,.068,0x9e886e,M.METAL,.068,7)
 }
 const rearWall=f.sub(23.048,-54.263,pi-.0721)
 for(let x of [-11.557,4.586,9.164])door(rearWall,x,.058,1.181,2.728,glassTrim,l,'',false,M.BLINDS)
 const dock=f.sub(6.625,-31.692,west)
 for(let x of [-14.729,-4.871,9.181,13.096]){
  const s=dock.sub(x,0)
  s.box(0,1.652,.067,3.102,3.133,.146,0x867d6a,M.METAL)
  if(l)for(let i=0;i<12;i++)s.front(0,.329+i*.246,.146,2.942,.205,ash,M.METAL)
  for(let a of [-1,1])s.pole(a*1.661,.356,.129,1.014,.087,paint,M.METAL,.087,7)
 }
 for(const [x,z,y,w,d,h]of [[16.865,-37.277,7.108,2.126,1.984,1.563],[16.897,-27.653,7.074,2.044,2.017,1.548],
  [24.637,-19.336,7.412,1.821,1.624,1.069],[21.616,-14.296,7.428,2.85,2.337,1.223],[18.522,17.606,4.789,2.437,1.427,1.514]]){
  plant(f,l,x,z,y,w,d,h)
 }
 // One continuous condenser bank backs the two rows of five fans.
 f.box(32.546,5.182,-.651,2.745,1.746,7.065,ash,M.METAL,31)
 if(l)for(let x of [31.157,33.935]){
  const q=f.sub(x,-.651,x<32?west:east)
  q.front(0,5.082,.003,6.761,1.247,iron,M.METAL)
  for(let i=-4;i<=4;i++)q.front(0,5.082+i*.134,.012,6.747,.043,ash,M.METAL)
 }
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)plant(f,l,31.839+1.414*j,-3.479+i*1.414,6.034,1.215,1.301,.081)
}

// The long bowstring roof has a step at the southeast corner over the
// condensers. A separate, shallower vault covers the California end.
function vaultedRoofs(f,l){
 function strip(a,b,c,d,floor,skip=null){
  f.b.quad(a,b,c,d,roof,M.GRAVEL)
  for(let [i,[A,B]] of [[a,b],[b,c],[c,d],[d,a]].entries()){
   if(i===skip)continue
   f.b.quad([A[0],floor,A[2]],[B[0],floor,B[2]],B,A,cream,M.STUCCO)
  }
 }
 function arc(x,X,z,Z,h,y,n){
  const point=(i,v)=>{
   const u=x+i*(X-x)/n
   return f.p(u,h(u),v)
  }
  const a=point(0,z),b=point(n,z),c=point(n,Z),d=point(0,Z)
  const close=(A,B)=>f.b.quad([A[0],y,A[2]],[B[0],y,B[2]],B,A,cream,M.STUCCO)
  for(let i=0;i<n;i++){
   const A=point(i,Z),B=point(i+1,Z),C=point(i+1,z),D=point(i,z)
   f.b.quad(A,B,C,D,roof,M.GRAVEL)
   close(A,B)
   close(C,D)
  }
  close(c,b)
  close(a,d)
 }
 const height=x=>{
  const u=(x-12.672)/20.303
  return 6.765+.247*u+.588*4*u*(1-u)
 }
 arc(12.668,24.986,-50.519,-4.944,height,6.671,l?8:4)
 arc(24.99,32.975,-50.523,-10.837,height,6.679,l?6:3)
 strip(f.p(24.994,5.647,-8.525),f.p(29.577,5.652,-8.525),
       f.p(29.579,7.213,-10.85),f.p(24.994,7.243,-10.85),4.179)
 arc(25.69,36.831,8.654,22.937,x=>4.907-.018*(x-31.263)**2,4.311,l?9:5)
 const x=9.723,X=24.446
 f.box(10.116,3.751,12.196,.774,1.133,24.478,sand,M.STUCCO)
 for(const [z,Z,left,right,L,R,skip]of[[-5.717,9.698,4.375,4.504,4.772,4.973,0],[9.698,24.331,4.772,4.973,4.561,4.718,2]]){
  strip(f.p(x,L,Z),f.p(X,R,Z),f.p(X,right,z),f.p(x,left,z),4.286,skip)
  f.beam([X,right+.07,z],[X,R+.07,Z],.166,.128,ash,M.METAL)
 }
}

function shadeTable(q,l,h){
 // Twin fixed seats wrap around a central pedestal. The individual
 // triangular canvas gores dip at the seams and peak over the collar.
 q.pole(0,0,.147,.742,.068,hunter,M.METAL,.068,7)
 q.pole(0,0,.871,.057,.394,green,M.METAL,.397,12)
 q.pole(0,0,.903,h-.893,.029,0x735a3c,M.PLANK,.032,6)
 for(let s of [-1,1]){
  q.box(.442*s,.294,0,.867,.093,.076,hunter,M.METAL)
  q.box(.638*s,.593,0,.379,.053,.457,hunter,M.METAL)
  q.box(.646*s,.395,0,.079,.402,.092,hunter,M.METAL)
  if(!l)continue
  q.box(.865*s,.812,0,.043,.028,.456,hunter,M.METAL)
  q.box(.864*s,.98,0,.039,.037,.397,hunter,M.METAL)
  for(let i=-3;i<=3;i++){
   q.beam([s*.813,.588,.069*i],[s*.866,.974,.062*i],.018,.018,green,M.METAL)
   q.box(.646*s,.621,.062*i,.381,.013,.018,0x667457,M.METAL)
  }
 }
 const top=q.p(0,h+.041,0)
 const rim=i=>[1.154*cos(i*pi/4),h-.424,1.154*sin(i*pi/4)]
 const canvas=[0x456448,0x387055,0x416d54,0x456a54]
 for(let i=0;i<8;i++){
  const a=rim(i),b=rim(i+1)
  const m=q.p((a[0]+b[0])*.5,h-.371,(a[2]+b[2])*.5)
  q.b.tri(top,m,q.p(...a),canvas[i%4],M.FABRIC)
  q.b.tri(top,q.p(...b),m,tint(canvas[i%4],1.04),M.FABRIC)
  if(l===2){
   q.pipe([0,h-.176,0],[a[0]*.6,h-.26,a[2]*.6],.01,iron,M.METAL,.009,4)
   q.pipe([0,h+.023,0],a,.013,hunter,M.METAL,.008,4)
  }
 }
 q.pole(0,0,h-.027,.119,.056,0x825f41,M.PLANK,.038,7)
}

function patioRail(f,l,g,x,z,w,h,base){
 if(g){g.rect(f,x,z,w,.203,.045);return}
 const q=f.sub(x,z)
 q.box(0,.138+base/2,0,w,base,.239,sand,M.STUCCO)
 q.box(0,.138+base,0,w+.043,.066,.258,cream,M.STONE)
 for(let y of [.257+base,Math.max(.341+base,h+.037)])q.box(0,y,0,w,.042,.039,hunter,M.METAL)
 const n=l?Math.ceil(w/.161):2
 for(let j=0;j<=n;j++){
  const d=j===0||j===n?.047:.019
  q.box((j/n-.5)*(w-.06),(h+.259+base)*.5,0,d,Math.max(.205,h-.119-base),d,hunter,M.METAL)
 }
}
function patio(f,l,g){
 const q=f.sub(9.422,0,west)
 // Fence alternates rail panels with high and low stucco sections.
 for(const [x,w,h,b]of[[11.542,2.254,1.487,.633],[13.626,1.879,1.604,1.424],[15.517,1.867,1.607,.401],[17.443,1.941,1.609,1.056],[20.854,4.833,1.639,.403]]){
  patioRail(q,l,g,x,3.742,w,h,b)
 }
 patioRail(q.sub(25.337,1.94,west),l,g,0,0,3.587,2.712,.442)
 if(g)marketChairs(q,g)
 else for(const [i,[x,z,h]] of marketTables.entries()){
  const t=q.sub(x,z,-.068)
  shadeTable(t,l,h)
  counterFare(t,l,i)
 }
 for(const [x,z] of [[4.152,5.247],[8.572,4.994],[13.189,4.744],[18.286,4.38],[23.271,4.145]]){
  if(g)g.post(q,x,z,.09)
  else q.pole(x,z,.144,1.003,.077,hunter,M.METAL,.076,7)
 }
 if(g){
  g.post(q,24.417,3.836,.326)
  g.rect(q,3.262,1.594,.716,2.102,.055)
  return
 }
 hoop(q.sub(3.279,1.58,west,.154),l,0x598675)
 q.pole(24.426,3.852,.144,.844,.286,stone,M.AGGREGATE,.311,12)
 q.pole(24.426,3.852,.973,.113,.308,ash,M.METAL,.235,12)
 q.pole(24.426,3.852,1.073,.15,.233,rub,M.METAL,.098,11)
 q.box(24.426,1.204,3.852,.354,.055,.329,steelCap,M.METAL)
 // The translucent gable over the tables by the shopping carts.
 const p=q.sub(7.689,0),L=-3.132,R=3.172
 const high=(x,d)=>p.p(x,3.618,d)
 for(let side of [-1,1]){
  const x=side===-1?L:R
  const B=high(x,1.827),C=p.p(x,3.089,3.612),D=p.p(x,3.089,.034)
  p.b.tri(D,B,C,0xacb1a6,M.GLASS)
  p.pole(x,3.557,.12,2.997,.039,ash,M.METAL,.039,6)
  p.beam([x,3.091,.026],[x,3.091,3.641],.064,.079,linen,M.METAL)
  p.beam([x,3.091,.026],[x,3.618,1.827],.048,.066,linen,M.METAL)
  p.beam([x,3.618,1.827],[x,3.091,3.641],.048,.066,linen,M.METAL)
 }
 for(let z of [.018,3.641]){
  p.b.quad(p.p(L,3.09,z),p.p(R,3.09,z),high(R,1.827),high(L,1.827),0xa5aea0,M.GLASS)
  p.box(.019,3.086,z,6.441,.102,.095,linen,M.METAL)
 }
 for(let i=0;i<8;i++){
  const x=L+i*.9
  for(let z of [.022,3.616])p.beam([x,3.129,z],[x,3.665,1.827],.038,.042,linen,M.METAL)
 }
 p.box(.019,3.662,1.827,6.394,.069,.077,linen,M.METAL)
}
const steelCap=0xa8a191

function carts(f,l,g){
 const t=f.sub(4.981,-.677)
 if(g){g.rect(t,0,0,3.475,1.395,.048);return}
 for(const d of [-.354,.354]){
  const q=t.sub(0,d)
  q.box(0,.82,0,3.296,.33,.508,0x979a8a,M.METAL,31)
  q.box(0,1.001,0,3.221,.032,.418,0x58584c,M.METAL,31)
  for(let z of [-.247,.247]){
   q.box(0,1.067,z,3.348,.026,.024,ash,M.METAL)
   q.box(0,.691,z,3.332,.031,.033,steelCap,M.METAL)
   q.box(0,.297,z,3.311,.032,.029,ash,M.METAL)
  }
  if(!l)continue
  for(let i=0;i<9;i++){
   const u=-1.58+.348*i
   q.box(u,1.118,0,.045,.04,.554,i===1?hunter:0x7d4437,M.METAL)
   for(let side of [-1,1]){
    q.beam([u,.312,side*.246],[u-.027,1.109,side*.27],.019,.023,ash,M.METAL)
    q.box(u,.22,side*.238,.073,.139,.048,rub,M.METAL)
    if(l===2){
     for(let k=1;k<=2;k++)q.box(u+.109*k,.868,side*.266,.011,.362,.016,ash,M.METAL)
    }
   }
  }
 }
}

function produce(f,l,g,x,z,w,seed){
 const q=f.sub(x,z)
 if(g){g.rect(q,0,0,w+.063,.794,.039);return}
 const pine=0x9a7048,r=rng(seed)
 q.box(0,.482,0,w,.679,.721,pine,M.PLANK)
 q.flat(0,.832,0,w,.704,0x59432e,M.PLANK)
 for(let x of [-w*.473,0,w*.473])q.box(x,.551,.376,.071,.815,.04,0xb78e63,M.PLANK)
 q.box(0,.886,.354,w+.037,.137,.095,0xba875a,M.PLANK)
 if(!l)return
 for(let j=0;j<2;j++){
  const c=j?0xb4412d:0xe59437
  for(let i=0;i<6;i++){
   const x=(i-2.5)*w*.157,z=(j-.5)*.291
   q.b.ball(q.p(x,.921,z),.127,.149,.118,tint(c,r.b(.82,1.15)),M.MATTE,6,4)
   q.pole(x,z,1.05,.055,.016,0x675538,M.PLANK,.011,5)
  }
 }
 q.front(0,.832,.417,.473,.134,linen)
 q.front(0,.827,.424,.342,.018,rub)
}

function portal(q,l,g){
 // A recessed, sheltered corner faces both parking aisles.
 solid(q,g,0,-15.413,12.756,-4.064,6.608,cream)
 solid(q,g,3.728,-4.066,12.738,-1.871,3.478,shade)
 solid(q,g,7.634,-1.886,12.756,0,3.438,shade)
 solid(q,g,.029,-.486,.401,-.008,3.372,sand)
 solid(q,g,.017,-3.995,.358,-3.635,3.372,sand)
 carts(q,l,g)
 produce(q,l,g,8.408,.532,1.628,186)
 produce(q.sub(.547,-7.729,west),l,g,-.499,.796,2.148,187)
 if(g)return
 q.box(6.376,4.945,-2.025,12.751,3.417,4.052,cream,M.STUCCO)
 q.box(6.371,3.083,-1.933,12.789,.591,4.001,green,M.STUCCO)
 q.box(.063,3.083,-7.711,.249,.592,15.424,green,M.STUCCO)
 q.box(6.39,6.611,-7.698,12.879,.079,15.526,ash,M.METAL)
 q.flat(6.397,6.655,-7.711,12.546,15.166,0xaaa293,M.GRAVEL)
 // Broad alternating stucco strips in warm taupe and pale biscuit.
 for(let [f,w,n] of [[q,9.439,10],[q.sub(.002,-15.427,west),15.428,16]]){
  for(let j=0;j<n;j++){
   const u=(j+.5)*w/n
   f.front(u,4.988,.018,w/n,3.196,j%2?0xd2af8e:cream,M.STUCCO)
  }
 }
 for(let [t,long] of [[q.sub(1.993,-4.047),true],[q.sub(3.711,-2.974,west),false]]){
  if(long){
   glass(t,l,0,1.514,.017,3.437,2.552,3,iron,0x7d8379,M.GLASS,.049)
   door(t,.286,.128,2.016,2.751,iron,l,'164',true,M.GLASS,false,.107)
  }else glass(t,l,0,1.551,.022,1.913,2.571,2,iron,0x757970,M.GLASS,.046)
 }
 const westEntry=q.sub(-.017,-8.271,west)
 glass(westEntry,l,.861,1.527,.021,7.262,2.621,6,iron,0x777975,M.GLASS,.055)
 door(westEntry,2.829,.151,2.126,2.749,iron,l,'164',true,M.GLASS,false,.164)
 q.flat(2.375,.17,-2.852,2.362,1.761,rub,M.FABRIC)
 q.front(.627,5.491,.029,1.084,1.641,hunter)
 sign(q,.628,6.095,.042,.994,.159,'HOLIDAY',linen,'Sans',680)
 sign(q,.628,5.889,.042,1.017,.151,'CATERING',linen,'Sans',700)
 q.front(.626,5.202,.046,.892,1.044,linen)
 q.disk(.627,5.069,.059,.365,.343,0x925135,M.FABRIC,12)
 if(l){
  for(let j=0;j<7;j++){
   const v=j*2*pi/7
   q.disk(.636+.258*cos(v),5.062+.251*sin(v),.064,.077,.077,[green,paint,red][j%3],M.FABRIC,7)
  }
  for(let [u,v] of [[1.387,-.893],[2.071,-2.841],[6.978,-.9]]){
   q.box(u,2.777,v,.37,.031,.234,0xffe1a4,M.GLOW)
  }
  for(let x of [8.41,9.054])q.front(x,1.81,.013,.541,.61,linen,M.FABRIC)
 }
 plant(q,l,11.873,-9.33,6.596,2.051,2.461,1.401)
 plant(q,l,7.133,-8.742,6.616,2.139,2.068,1.025)
 q.box(9.446,7.06,-9.377,3.018,.473,.528,ash,M.METAL)
}
function market(f,l,g){
 const q=marketFrame(f)
 parkingLot(f,l,g)
 stationWing(q,l,g)
 portal(q,l,g)
 patio(q,l,g)
}
export const marketSites=[site(43243,7.483,market,lot)]
