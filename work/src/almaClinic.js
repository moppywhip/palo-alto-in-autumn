// 215 and 217 Alma share a barrel roof. The sweeping white fascia
// follows two arcs, while the actual panes below it are flat chords.
// Positive local x leads to the parking court. Depth runs away from Alma.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,rng,abs} from './palette.js'
import {labelUV,sign} from './atlas.js'
import {reception,dispensary} from './almaLobby.js'
export const almaFrame=b=>new Frame(b,-161.482,-381.643,pi/2-.00242,.139)
export const half=9.091,radius=5.369,depth=34.186,wing=20.749,wingStart=26.554
const center=half-radius,soffit=3.307,cap=6.105
const wash=0xf5f2e8,wall=0xe3dfd1,sill=0xc9c5b6,trim=0xc2c4bd,dove=0x9ea4a2
const coal=0x343337,charcoal=0x29292a,ink=0x232125,black=0x252229
const metal=M.METAL,stucco=M.STUCCO,pair=[-1,1]
const point=(d,a,r=radius)=>[d*(center+r*sin(a)),r*cos(a)-radius]
const ray=(q,d,a,delta=0)=>q.sub(...point(d,a,radius+delta),-a*d)
const court=q=>q.sub(half,-radius,-pi/2)
export const clinicDoor=7.257
export function clinicOutline(){
 const f=almaFrame(null),a=[[-half,-depth]]
 for(let d of pair)for(let j=0;j<=8;j++)a.push(point(d,(4+d*(j-4))*pi/16))
 a.push([half,-wingStart],[wing,-wingStart],[wing,-depth])
 return a.flatMap(([u,v])=>{
  const [x,,z]=f.p(u,0,v)
  return [x,z]
 })
}
function fascia(q,d,l){
 // Continuous mouldings stay concentric, with a shadow under each lip.
 const n=l===2?26:l?16:9
 function strip(y,h,r,c,m,t){
  const a=j=>point(d,j*(pi/2)/n,radius+r)
  const p=(j,y)=>q.p(a(j)[0],y,a(j)[1])
  const inboard=(j,y)=>{
   const [x,z]=point(d,j*pi/(2*n),radius+r-t)
   return q.p(x,y,z)
  }
  for(let i=0;i<n;i++){
   const j=d===1?i:i+1,k=d===1?i+1:i
   const j1=p(j,y),j2=p(j,y+h),k1=p(k,y),k2=p(k,y+h)
   const s=(radius+r)*pi*.5/n/2.4
   const uv=[s*j,0,s*k,h/2.4]
   q.b.quad(j1,k1,k2,j2,c,m,null,uv)
   q.b.quad(j2,k2,inboard(k,y+h),inboard(j,y+h),c,m)
   q.b.quad(k1,j1,inboard(j,y),inboard(k,y),c,m)
  }
 }
 strip(soffit,cap-soffit,0,wash,stucco,.178)
 strip(3.711,.325,.144,coal,metal,.179)
 strip(cap-.317,.325,.061,coal,metal,.093)
 strip(cap-.009,.041,.087,0x898780,metal,.256)
 // Fireproofed head just above the two chord windows.
 for(let k=0;k<2;k++){
  let p=[]
  for(let i=0;i<=8;i++){
   const [x,z]=point(d,pi*.25*(k+i/8)),a=q.p(x,0,z)
   p.push(a[0],a[2])
  }
  q.b.poly([p],q.y+soffit,wash,stucco)
 }
}
function face(q,l){
 q.box(0,(cap+soffit)/2,-.089,2*center,cap-soffit,.178,wash,stucco,15)
 for(let [y,h,z,D,c]of [[3.873,.325,.054,.18,coal],[cap-.154,.325,.015,.092,coal],
                         [cap+.012,.041,-.04,.254,0x898780]]){
  q.box(0,y,z,center*2,h,D,c,metal)
 }
 // Painted spine retained between the two curved signs.
 q.box(0,5.004,.089,.916,2.509,.328,charcoal,metal)
 q.box(0,6.248,.121,.984,.054,.373,coal,metal)
 for(let d of pair){
  fascia(q,d,l)
  const end=d>0?9.239:7.838,L=end-radius,t=ray(q,d,pi/2)
  t.box(d*L/2,3.873,.054,L,.325,.18,coal,metal)
  t.box(d*L/2,cap-.154,.014,L,.325,.094,coal,metal)
  if(l){
   t.box(d*L/2,cap+.012,-.046,L,.041,.266,0x898780,metal)
   for(let j=0;j<3;j++){
    const s=ray(q,d,.487+.512*j)
    s.box(0,3.473,.063,.116,.103,.131,trim,metal)
    s.pipe([0,3.487,.1],[0,3.445,.281],.054,wash,metal,.071,11)
    s.ball(0,3.449,.279,.046,0x343532,M.GLASS)
   }
  }
 }
 if(!l)return
 sign(court(q),clinicDoor-radius,4.927,.051,3.927,.603,'Modern Animal',ink,'Serif',816,0,false,true)
 // The well-facing sign curves with the wall, including at grazing angles.
 const [u,v,U,V]=labelUV('Modern Animal','Serif',816,0,6.546,'','#fff',true)
 const n=21
 const p=(i,y)=>{
  const [x,z]=point(-1,1.245-.728*i/n,radius+.056)
  return q.p(x,y,z)
 }
 for(let i=0;i<n;i++)q.b.quad(p(i,4.625),p(i+1,4.625),p(i+1,5.228),p(i,5.228),ink,M.SIGN,null,
  [u+(U-u)*i/n,v,u+(U-u)*(i+1)/n,V])
}
function glazing(f,W,n,l,id,door=false){
 const H=soffit,top=door?2.423:2.531
 const g=f.sub(0,-.113)
 if(!l){
  g.front(0,H/2,0,W,H,id%2?0x405b61:0x49696b,M.GLASS)
  return
 }
 g.front(0,H/2,0,W,H,door?0xb10004:id===4?0xe8000c:0xe40007,78)
 // Anodized aluminium, narrow kick glass below the belt rail.
 if(!door){
  g.box(0,.048,.051,W,.096,.117,sill,M.STONE)
  g.front(0,.273,-.022,W-.06,.328,0x849875,M.FABRIC)
  g.box(0,.446,.039,W,.048,.114,trim,metal)
 }
 g.box(0,H-.039,.039,W,.078,.126,trim,metal)
 g.box(0,top,.048,W,.061,.111,trim,metal)
 for(let i=0;i<=n;i++){
  const x=W*(i/n-.5),h=door&&i===n/2?top:H
  g.box(x,h/2,.043,.053,h,.103,trim,metal)
  if(l===2)g.box(x-.021,h/2,.101,.007,h-.056,.017,0x7f8786,metal)
 }
 if(door){
  for(let d of pair){
   const t=g.sub(d*.469,.099)
   for(let k of pair)t.box(k*.429,1.176,0,.07,2.312,.111,trim,metal)
   t.box(0,.098,.008,.818,.197,.096,dove,metal)
   t.box(0,2.312,.006,.877,.075,.107,trim,metal)
   t.pole(-d*.331,.164,.899,.499,.021,0xb3b3a9,M.CHROME,.021,12)
   for(let y of [.908,1.385])t.pipe([-d*.331,y,.036],[-d*.331,y,.168],.019,trim,M.CHROME)
  }
  sign(g,0,2.784,.093,.452,.189,'215',wash,'Sans',607,3)
 }else if(!id)sign(g,1.372,2.763,.032,.326,.171,'215',wash,'Sans',609,2)
 if(l===2){
  g.box(0,.046,.094,W+.094,.037,.122,0xcecaba,metal)
  for(let x of [-.417,.417])g.box(x*W,H-.013,.039,.117,.025,.185,dove,metal)
 }
}
function windows(q,l){
 glazing(q,center*2-.398,4,l,0)
 for(let d of pair){
  for(let j=0;j<=2;j++){
   // Narrow plaster piers sit just outside the chords.
   const t=ray(q,d,j*pi/4,-.156)
   t.box(0,1.656,0,.424,3.326,.367,wash,stucco)
   if(j===2)continue
   const a=(j+.5)*pi/4
   const p=ray(q,d,a,-radius*(1-cos(pi/8)))
   glazing(p,radius*2*sin(pi/8)-.333,2,l,1+j+(d>0?2:0))
  }
 }
 const e=court(q).sub(clinicDoor-radius,0)
 glazing(e,3.352,4,l,5,true)
 // The small steel grille over the public door is open to the sky.
 e.box(0,3.499,.735,3.626,.063,.063,black,metal)
 for(let d of pair)e.beam([d*1.781,3.724,.056],[d*1.781,3.499,.739],.061,.056,black,metal)
 if(!l)return
 for(let j=-10;j<=10;j++)e.beam([j*.165,3.708,.037],[j*.165,3.499,.723],.022,.023,0x484747,metal)
 e.flat(0,.013,.562,1.981,.974,0x3a3635,M.FABRIC)
}


const rise=x=>6.117-.0234*x*x
function roof(q,l){
 const n=l===2?32:l?21:15
 // Truncate the shallow vault against the inside of the curving cap.
 const p=(x,rear=false)=>{
  const reach=radius-.155,o=Math.max(0,abs(x)-center)
  const z=-radius+Math.sqrt(Math.max(0,reach*reach-o*o))
  return q.p(x,rise(x),rear?-depth+.095:z)
 }
 for(let i=0;i<n;i++){
  const x=(i*2/n-1)*(half-.109),X=((i+1)*2/n-1)*(half-.109)
  q.b.quad(p(x),p(X),p(X,true),p(x,true),0xd4d2c7,M.ROOF)
 }
 for(let d of pair){
  const a=ray(q,d,pi/2),length=depth-radius
  a.box(d*length*.5,cap-.012,-.125,length,.045,.259,0xafaea5,M.TIN)
  a.box(d*length*.5,(cap+soffit)*.5,-.128,length,cap-soffit,.256,wash,stucco)
  const start=d>0?clinicDoor+1.663:radius
  a.box(d*((start+depth)/2-radius),soffit*.5,-.132,depth-start,soffit,.264,wash,stucco)
 }
 const back=q.sub(0,-depth,pi)
 back.box(0,cap/2,-.115,half*2-.244,cap,.232,wall,stucco)
 back.box(0,cap,-.161,half*2,.068,.317,trim,metal)
 if(!l)return
 // Two fan housings interrupt the slope on the court side.
 for(let [x,d,w,h]of [[6.926,10.705,2.008,6.771],[6.992,17.309,1.774,6.592]]){
  const t=q.sub(x,-d)
  t.box(0,h-.996,0,w,1.961,2.651,0xc5c1b7,metal)
  t.box(0,h,0,w+.086,.086,2.747,dove,metal)
  for(let z of [-.603,.603]){
   t.pole(0,z,h+.042,.031,.479,0x495051,metal,.48,16)
   t.pole(0,z,h+.073,.066,.124,trim,metal)
   if(l===2)for(let j=0;j<4;j++)t.sub(0,z,j*pi/4).box(0,h+.105,0,.941,.02,.039,dove,metal)
  }
  if(l===2)for(let j=-6;j<=6;j++)t.box(w*.5,h-.721+j*.075,0,.024,.038,2.297,0x6d706d,metal)
 }
 for(let d of [7.371,13.357,19.113,24.551,30.244])for(let x of pair){
  const y=rise(x*3.899),t=q.sub(x*3.899,-d)
  t.box(0,y-.109,0,1.864,.711,2.269,0xbebcb4,metal)
  t.box(0,y+.276,0,1.682,.146,2.108,0xbdcdce,M.GLASS)
  t.box(0,y+.366,0,.079,.073,2.168,trim,metal)
 }
}
// Render the public approach. The rooms are visible through the panes
// but the building outline still keeps the walk outside both offices.
function pharmacy(q,l){
 const f=q.sub(half,-wingStart),w=wing-half,L=depth-wingStart,H=4.673
 const blue=0x30578f,ivory=0xeee9dc
 f.box(w/2,H-.078,-L/2,w,.154,L,0xb2aa9b,M.ROOF)
 f.box(w/2,H-.699,-.139,w,1.214,.273,wall,stucco)
 f.box(w/2,H-.019,-.043,w+.113,.081,.278,dove,metal)
 f.box(w/2,H/2,-L+.142,w,H,.282,wall,stucco)
 f.box(w-.141,H/2,-L/2,.279,H,L,wash,stucco)
 f.box((w+6.106)/2,1.714,-.133,w-6.106,3.409,.274,wash,stucco)
 const window=f.sub(2.132,0)
 glazing(window,3.956,3,l,7)
 for(let x of [.07,4.129,6.085])f.box(x,1.68,-.021,.173,3.361,.237,wall,stucco)
 const a=f.sub(5.092,0)
 glazing(a,1.901,2,l,8)
 a.box(0,1.819,.012,.097,3.522,.164,trim,metal)
 for(let d of pair){
  a.box(d*.878,1.24,.035,.065,2.427,.141,trim,metal)
  a.box(d*.154,1.205,.101,.041,.525,.093,0xbac1c0,M.CHROME)
  a.box(d*.447,.116,.023,.916,.176,.126,dove,metal)
 }
 f.box(6.946,4.007,.101,5.843,1.068,.174,ivory,metal)
 f.front(6.946,4.007,.201,5.634,.944,0xf5f3ec,M.MATTE)
 if(l){
  sign(f,6.914,4.146,.215,4.423,.618,'Community',blue,'Serif',543,0,false,true)
  sign(f,6.936,3.762,.215,2.415,.181,'A Walgreens Pharmacy',0x364673,'Sans',561,1,false,true)
  sign(a,.015,2.793,.121,.38,.173,'217',charcoal,'Sans',652,1)
  dispensary(f,l)
 }
 f.box(6.594,H+.297,-3.572,2.661,1.369,3.766,0xb6afa0,metal)
 f.box(6.594,H+1.028,-3.576,2.737,.102,3.884,trim,metal)
 if(!l)return
 for(let j=-9;j<=9;j++)f.box(6.594+j*.131,H+.49,-1.677,.042,.93,.119,dove,metal)
 for(let j=0;j<14;j++)f.beam([6.351+j*.389,3.356,.011],[6.351+j*.389,3.026,1.774],.112,.059,j%2?wall:ivory,metal)
 f.beam([9.001,3.363,.013],[9.001,3.033,1.779],.063,5.54,ivory,metal)
 for(let j=0;j<27;j++){
  const x=6.317+j*.2
  f.box(x,1.055,1.677,.185,2.079,.062,j%4?ivory:wall,metal)
 }
 f.box(8.91,2.145,1.676,5.378,.103,.138,wall,metal)
 f.box(8.91,.106,1.676,5.378,.123,.138,trim,metal)
 for(let x of [6.316,8.892,11.529])f.box(x,1.584,1.689,.101,3.116,.102,wash,metal)
 f.box(6.317,1.04,.861,.071,2.061,1.612,wall,metal)
 f.flat(4.159,.008,1.181,1.048,2.37,0xb5ac9b,M.CONCRETE)
}
export function almaClinic(b,r,l){
 const f=almaFrame(b)
 face(f,l)
 roof(f,l)
 windows(f,l)
 pharmacy(f,l)
 if(l)reception(f,l)
}
