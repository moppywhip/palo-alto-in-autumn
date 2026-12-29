// Plaza Ramona, 250 University. The upper floor spans the public passage.
// In the project coordinate system University runs along +x and Ramona +z.
import {Frame,edge} from './mesh.js'
import {pi,cos,sin,min,max,abs,round,floor,tint,rng,M} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,paper,silver,course,reveal,pane,door,tiles,shade} from './millwork.js'
import {glazing} from './display.js'
import {sweetDoor,sweetWindow,sweetRoom} from './ramonaMarvel.js'
import {citiMark,letters,bankBay,bankRoom} from './ramonaCiti.js'
import {teaFront,teaRoom} from './ramonaTea.js'
import {shadeFront,shadeRoom} from './ramonaShade.js'
import {scoopFront,scoopRoom} from './ramonaScoop.js'
import {depSalon,depBay} from './ramonaDep.js'
import {galleryStair,stairWalls,archBelowStair} from './ramonaSteps.js'
import {deNovo,vestibule} from './ramonaGallery.js'
import {pots} from './garden.js'
const lime=0xf1d9ae,trim=0xf7e3c0,clay=0xad5537,stone=M.STUCCO
const sash=0x635c53,oxide=0x713e2a,teal=0x316158
const uni=(b,x,z=11.47)=>new Frame(b,x,z,pi)
const ram=(b,z,x=94.52)=>new Frame(b,x,z,pi/2)
const gap=(f,a,b,y,t,c=lime,m=stone)=>{if(b>a)f.front((a+b)/2,(t+y)/2,0,b-a,t-y,c,m)}
// A true cutout, with a curved intrados. The parametric arc works for
// flattened shop windows, half-circles and the bridge at the same time.
export function arcade(f,w,b,y,r,t,d,l,c=lime,back=false,sides=true){
 const a=w*.5,n=l===2?21:l?13:7
 if(sides)for(let s of [-1,1]){
  let u=f.sub(s*a,-d*.5,s*pi/2)
  u.front(0,(b+y)*.5,0,d,y-b,tint(c,.88),stone)
 }
 const p=(i,z=0)=>f.p(-a*cos(i*pi/n),y+r*sin(i*pi/n),z)
 for(let i=0;i<n;i++){
  let x=-a*cos(i*pi/n),X=-a*cos((i+1)*pi/n)
  f.b.quad(p(i),p(i+1),f.p(X,t,0),f.p(x,t,0),c,stone)
  if(l||d>.7)f.b.quad(p(i+1),p(i),p(i,-d),p(i+1,-d),tint(c,.865),stone,null,null,.83)
  if(back)f.b.quad(p(i+1,-d),p(i,-d),f.p(x,t,-d),f.p(X,t,-d),c,stone)
 }
 if(b>.15&&!back)f.flat(0,b,-d*.5,w,d,trim,M.CONCRETE)
 return f.sub(0,-d)
}
function balconette(f,w,b,l,curved=false){
 const half=w*.5,d=curved?.709:.239,N=curved?14:1
 const p=(s,y)=>[s*half,y,.02+d*(curved?Math.sqrt(max(0,1-s*s)):1)]
 if(curved){
  for(let i=0;i<N;i++){
   let u=cos(pi*i/N),v=cos(pi*(i+1)/N)
   f.b.tri(f.p(...p(v,b)),f.p(...p(u,b)),f.p(0,b,0),trim,stone)
   f.b.quad(f.p(...p(v,b-.198)),f.p(...p(u,b-.198)),f.p(...p(u,b)),f.p(...p(v,b)),trim,stone)
   f.b.tri(f.p(...p(u,b-.198)),f.p(...p(v,b-.198)),f.p(0,b-.31,-.011),lime,stone)
   if(l)f.pipe(p(u,b-.14),p(v,b-.14),.04,lime,stone,.04,5)
  }
 }else{
  f.box(0,b-.047,.08,w+.11,.104,.379,trim,M.STONE)
  for(let s of [-1,1])f.box(s*half,b+.45,.13,.036,.92,.251,iron,M.METAL)
 }
 for(let i=0;i<N;i++){
  let u=-cos(pi*i/N),v=-cos(pi*(i+1)/N)
  for(let h of [.12,.83,.948])if(l||h>.92)f.pipe(p(u,b+h),p(v,b+h),h>.92?.026:.017,iron,M.METAL,.022,5,false)
 }
 if(!l)return
 let n=round((w+(curved?.541:0))/.122)
 for(let j=0;j<=n;j++){
  let s=curved?-cos(pi*j/n):2*j/n-1
  let [x,,z]=p(s,b),r=j%4?.011:.019
  if(curved&&l===2){
   let v=[x*1.062,b+.27,z*1.114]
   f.pipe(p(s,b+.095),v,r,iron,M.METAL,r,4,false)
   f.pipe(v,p(s,b+.82),r,iron,M.METAL,r,4,false)
   f.pole(x,z,b+.817,.114,r,iron,M.METAL,r,4,false)
  }else f.pole(x,z,b+.079,.867,r,iron,M.METAL,r,4,false)
  if(j%4===0&&l===2)f.pole(x,z,b+.497,.122,.028,iron,M.METAL,.026,4)
 }
}
function office(f,x,w,b,t,l,rail=false){
 let q=f.sub(x,0)
 // Stone reveals around the recessed steel casements.
 let v=reveal(q,0,w,b,t,.188,trim)
 pane(v,0,w,b,t,w>1.221?2:1,sash,23,l,0,t-(t-b)*.287,.044,0xcbd0c7)
 q.box(0,b-.039,.027,w+.14,.081,.168,trim,M.STONE)
 if(l===2&&w>.96){
  q.box(0,b+(t-b)*.351,-.138,w,.023,.032,sash,M.METAL)
  for(let k of [-1,1])q.box(k*w*.246,(t+b)/2,-.136,.022,t-b,.024,sash,M.METAL)
 }
 if(rail)balconette(q,w+.264,b,l)
}
function story(f,w,y,Y,arr,b,t,l,c=lime){
 let u=-w/2
 for(let [x,a,rail]of arr){
  gap(f,u,x-a/2,y,Y,c)
  gap(f,x-a/2,x+a/2,y,b,c);gap(f,x-a/2,x+a/2,t,Y,c)
  office(f,x,a,b,t,l,rail)
  u=x+a/2
 }
 gap(f,u,w/2,y,Y,c)
}
function lunette(f,x,w,b,t,y,Y,l,c=lime){
 let v=f.sub(x,0)
 gap(v,-w/2,w/2,y,b,c)
 let q=arcade(v,w,b,t-w*.5,w*.5,Y,.185,l,c)
 pane(q,0,w,b,t,1,sash,23,l,0,t-w/2,.036,0xc7c8ba)
 if(l){
  v.box(0,b-.03,.018,w+.154,.063,.104,trim,M.CONCRETE)
  q.box(0,(b+t)/2,.047,.027,t-b,.035,sash,M.METAL)
 }
}
// In the leasing photo the top story sits behind a short parapet.
// The laser returns resolve its open ledge at 11.9 m and the narrow
// strip of tile above the twelve little round-headed windows.
function upper(f,w,front,l){
 const bays=front?[-5.643,-1.871,1.871,5.643]:[-5.433,-1.813,1.847,5.492]
 let a=bays.flatMap(x=>[[x-.658,.929],[x+.658,.929]])
 story(f,w,4.461,8.259,a,5.268,7.468,l)
 story(f,w,8.259,11.921,bays.map(x=>[x,1.727,!front&&x>5]),9.091,11.246,l)
 f.box(0,12.432,-.19,w,1.023,.381,lime,stone)
 f.flat(0,11.927,-.91,w,1.072,0xb5a38e,M.GRAVEL)
 let top=f.sub(0,-1.286),hi=15.431,n=12,a1=w/4
 gap(top,-w/2,w/2,11.904,13.157)
 for(let i=0;i<n;i++){
  // Three small arches over each pair of steel casements.
  let j=i%3,x=(floor(i/3)-1.5)*a1+(j-1)*1.008
  let q=top.sub(x,0),r=.357
  gap(q,j===0?1.008-a1/2:-.504,-r,13.157,hi)
  gap(q,r,j===2?a1/2-1.008:.504,13.157,hi)
  lunette(q,0,r*2,13.206,14.382,13.157,hi,l)
 }
 for(let [y,h,d]of [[4.182,.063,.079],[4.673,.14,.142],[5.182,.064,.086],[8.301,.071,.111],[11.914,.086,.071],[12.864,.093,.128]]){
  if(l||h>.081)f.box(0,y,d*.397,w+.05,h,d,trim,stone)
 }
 top.box(0,15.33,.042,w+.052,.159,.164,trim,stone)
 tiles(top,0,hi,-3.224,w+.284,3.511,1.431,clay,l)
 top.box(0,16.041,-3.204,w+.029,1.488,.102,0xc1a486,stone)
 if(!l)return
 for(let s of [-1,1]){
  let v=f.sub(s*(w/2-.386),.146)
  v.pole(0,0,12.867,1.771,.049,iron,M.METAL)
  v.pipe([0,14.425,-1.371],[0,14.643,.206],.044,iron,M.METAL)
  v.pipe([0,13.859,-1.269],[0,14.558,-.341],.038,iron,M.METAL)
  if(l===2)v.pole(0,.145,14.398,.211,.035,oxide,M.METAL,.046,6)
  v.pole(0,.026,13.061,.753,.086,0x503b35,M.METAL,.214,6)
  v.pole(0,.026,13.79,.18,.239,iron,M.METAL,.031,6)
 }
}
function hipRoof(q,w,h,r,l){
 for(let k=0;k<4;k++){
  let u=q.sub(0,0,k*pi/2)
  u.b.tri(u.p(-w/2,h,w/2),u.p(w/2,h,w/2),u.p(0,h+r,0),clay,M.TILE)
  u.pipe([-w/2,h+.022,w/2],[0,h+r+.013,0],.103,clay,stone,.089,6)
  if(!l)continue
  let n=round(w/.187)
  for(let i=0;i<n;i++){
   let x=(i/n+.5/n-.5)*w,zz=abs(x)
   u.pipe([x,h-.027,w/2+.049],[x,h+(1-2*zz/w)*r,zz],.069,clay,stone,.073,6)
  }
 }
}
function tower(b,l){
 let a=2.415,w=a*2,q=new Frame(b,94.52+a,11.47+a)
 q.box(0,15.16,0,w,.152,w,lime,stone)
 q.box(0,18.406,0,w+.383,.212,w+.383,trim,stone)
 hipRoof(q,w+.934,18.505,1.279,l)
 for(let k=0;k<4;k++){
  let f=q.sub(0,0,k*pi/2).sub(0,a)
  if(k===1||k===2){
   story(f,w,4.182,8.259,[[0,1.735]],5.399,7.655,l)
   story(f,w,8.259,11.99,[[0,1.739,true]],9.002,11.297,l)
   gap(f,-a,-.809,11.99,15.303);gap(f,.809,a,11.99,15.303)
   lunette(f,0,1.618,12.476,14.781,11.99,15.303,l)
   balconette(f,1.986,12.461,l,true)
  }else gap(f,-a,a,11.18,15.303)
  for(let s of [-1,1]){
   f.box(s*1.961,16.83+(k%2)*.006,-.203,.908,3.063,.406,lime,stone)
   f.box(s*2.203,16.834,-.447,.424,3.044,.088,lime,stone)
   f.pole(s*.497,-.21,15.311,1.44,.104,trim,stone,.104,10)
   f.box(s*.497,16.73,-.211,.354,.149,.433,trim,stone)
  }
  for(let j=-1;j<2;j++){
   let p=f.sub(j*1.009,0)
   arcade(p,1.012,16.755,16.769,.631,18.364,.417,l,lime,true)
  }
  if(l){
   let r=f.sub(2.194,.219)
   r.pipe([0,18.026,-.316],[0,18.109,.188],.043,iron,M.METAL)
   r.pipe([0,17.807,-.272],[0,18.078,.047],.028,iron,M.METAL)
   r.pole(0,.031,17.187,.932,.031,iron,M.METAL)
   r.pole(0,.031,17.264,.509,.071,0x5f472c,M.METAL,.181,6)
   r.pole(0,.031,17.739,.177,.22,iron,M.METAL,.022,6)
  }
  course(f,0,15.337,-.024,w+.112,trim,[[0,.095,.118],[2.523,.119,.097],[2.97,.092,.174],[3.049,.061,.25]])
 }
}

function lamp(f,x,l,y=2.91){
 if(!l)return
 let v=f.sub(x,.025),c=0x603b2c
 v.box(0,y+.031,0,.142,.341,.086,c,M.METAL)
 v.pipe([0,y+.134,.039],[0,y+.277,.276],.016,c,M.METAL)
 v.pole(0,.29,y+.186,.114,.204,c,M.METAL,.036,6)
 v.pole(0,.29,y-.184,.352,.083,0xffd79e,M.GLOW,.137,6)
 v.pole(0,.29,y-.266,.084,.037,c,M.METAL,.115,6)
 if(l===2){
  v.pipe([0,y-.116,.018],[0,y-.197,.287],.019,c,M.METAL)
  for(let j=0;j<6;j++){
   let a=j*pi/3
   v.pipe([.091*cos(a),y-.193,.29+.091*sin(a)],[.149*cos(a),y+.19,.29+.149*sin(a)],.012,c,M.METAL,.014,4)
  }
 }
}
function shopArc(f,w,rise,l,spring=2.756,d=.31,t=4.461,base=.139){
 const a=arcade(f,w,base,spring,rise,t,d,l)
 for(let s of [-1,1]){
  f.box(s*(w/2+.036),.242,-d*.5,.137,.218,d+.072,trim,stone)
  f.box(s*(w/2+.017),spring,-d*.5,.086,.053,d+.018,trim,stone)
 }
 return a
}
function piers(f,x,X,l,lit=true,top=4.461,b=.105,cap=0){
 let v=f.sub((x+X)/2,0)
 v.box(0,(b+top)/2,-.203,X-x,top-b,.406,lime,stone)
 if(l){
  v.box(0,.232,-.168,X-x+.072,.207+cap,.431,trim,stone)
  v.box(0,2.751,-.186,X-x+.032,.059+cap,.416,trim,stone)
  if(lit&&X-x>.411)lamp(v,0,l)
 }
}
function towerBase(b,l){
 // A covered corner with independent arched openings from each sidewalk.
 const v=new Frame(b,96.935,13.885)
 v.box(0,4.354,0,4.83,.22,4.83,lime,stone)
 v.box(0,.078,0,4.83,.151,4.83,0xd2b794,M.STONE)
 v.pole(0,0,4.191,.06,.184,0xffdfac,M.GLOW,.184,10)
 for(let k of [1,2]){
  let f=v.sub(0,0,k*pi/2).sub(0,2.415)
  for(let s of [-1,1])piers(f.sub(0,0,0,k*.004),s===1?1.417:-2.415,s===1?2.415:-1.417,l,true,4.188)
  arcade(f,2.834,.142,2.756,1.181,4.258,.873,l,lime,true)
  let p=f.sub(k===1?-1.918:1.918,.031)
  p.arch(0,1.12,0,.324,.616,0x495446,M.METAL)
  if(l){
   sign(p,0,1.454,.011,.311,.176,'250',0xe6d295,'Fraunces',710)
   sign(p,0,1.027,.012,.84,.132,'250 University',0x49362a,'Fraunces',680,2)
  }
 }
 teaFront(b,l)
}
function university(b,l){
 const w=15.32
 upper(uni(b,99.35+w*.5),w,true,l)
 const q=uni(b,0),pier=(a,e,sm=true)=>piers(q,-e,-a,l,sm)
 pier(99.35,100.1425,false)
 shopArc(uni(b,103.283),6.281,.972,l,2.756,.333)
 pier(106.4235,107.5035)
 shopArc(uni(b,110.687),6.367,.936,l,2.756,.407)
 pier(113.8705,114.67)
 teaRoom(b,l)
 shadeFront(b,l);shadeRoom(b,l)
 // The two-storey wing sits back behind the east corner. Carry the
 // tile roof over the paired arch with no extra shop in the passage.
 const p=uni(b,118.766,11.96),d=8.192
 story(p,d,4.461,7.864,[[-2.647,1.412],[0,1.494],[2.647,1.412]],5.438,7.457,l)
 creamGable(b,l,d)
 p.box(0,5.087,.041,d,.116,.203,trim,stone)
 p.box(0,4.589,.035,d,.058,.138,trim,stone)
 const r=uni(b,0,11.96)
 piers(r,-115.505,-114.67,l,false)
 for(let x of [116.935,120.481])shopArc(uni(b,x,11.96),2.86,.784,l,2.756,.295)
 piers(r,-119.051,-118.365,l,false)
 piers(r,-122.862,-121.911,l)
 scoopFront(b,l);scoopRoom(b,l)
}
function ramona(b,l){
 const q=ram(b,0)
 upper(ram(b,23.915),15.23,false,l)
 piers(q,16.3,16.837,l,false)
 for(let i=0;i<4;i++){
  let f=ram(b,18.336+i*3.596)
  let m=shopArc(f,2.997,.721,l)
  depBay(f,m,i,l)
  let u=19.835+i*3.596
  piers(q,u,i===3?31.53:u+.599,l,i!==3)
 }
 depSalon(q,l)
}
function corner(b,rec,l){
 tower(b,l);towerBase(b,l)
 university(b,l);ramona(b,l);gallery(b,l);galleryStair(b,l);archBelowStair(b,l);deNovo(b,l);archBridge(b,l);penthouses(b,l)
 const f=new Frame(b)
 // Lower roofs of the setback offices and retail annex.
 for(let i=12;i<21;i++){
  const p=rec[4]
  let e=edge(p,i+(p.length===46?2:0))
  let v=new Frame(b,e.cx,e.cz,e.a),h=4.883+(i%2)*.005
  if(i===20){
   // Eastern approach to Centennial Walk. The old roof polygon
   // projected the side wall into the alley and had an extra door.
   // The gable ends above this side light, before the directory.
   v.box(0,4.528,.052,e.w,.079,.147,trim,stone)
   gap(v,-e.w/2,-1.846,.104,4.461)
   gap(v,1.846,e.w/2,.104,4.461)
   gap(v,-1.846,1.846,.104,1.479)
   const glassSide=arcade(v,3.692,1.479,2.765,.818,4.461,.438,l,lime,true)
   glazing(glassSide,0,3.697,1.47,3.593,3,0xeee0c7,l,0,2.692,.052,.302)
   v.box(0,1.473,.042,3.849,.067,.161,trim,M.LIMESTONE)
   if(l)lamp(v,-2.264,l)
   continue
  }
  v.front(0,h/2,0,e.w,h,lime,stone)
  passageSide(v,e.w,i,h,l)
  v.box(0,h,-.038,e.w,.155,.223,trim,stone)
 }
 f.box(105.297,15.363,22.154,18.716,.162,18.787,0xb99e7e,M.GRAVEL)
 f.box(106.883,15.357,34.445,15.602,.163,5.833,0xac9879,M.GRAVEL)
 f.box(114.547,9.067,15.98,.246,7.684,9.021,lime,stone)
 f.box(114.543,14.161,16.575,.251,2.53,7.921,lime,stone)
 f.box(114.954,14.139,20.533,.815,2.539,.177,lime,stone)
 f.box(115.333,10.012,28.766,.374,10.273,16.399,lime,stone)
 f.box(114.975,11.936,20.497,.768,6.279,.204,lime,stone)
 f.box(114.555,2.491,11.825,.224,4.981,.709,lime,stone)
 f.box(114.929,7.791,12.38,.479,.287,.833,lime,stone)
 f.box(119.018,4.632,31.23,7.206,.376,14.41,0xbfad94,M.GRAVEL)
 f.box(121.384,4.719,25.572,5.148,.251,5.877,0xc9af96,M.GRAVEL)
 f.box(112.374,9.828,38.79,6.172,10.446,5.108,lime,stone)
 f.box(108.143,12.318,39.514,4.948,.64,3.012,lime,stone)
 f.box(111.848,13.232,37.932,7.361,3.703,2.822,lime,stone)
 for(let z of [21.791,25.892,30.031,34.171,38.59]){
  let q=new Frame(b,115.529,z,-pi/2)
  for(let y of [7.619,11.009]){
   pane(q,0,1.581,y-1.17,y+1.082,2,sash,23,l,.03,y+.47,.052)
   q.box(0,y-1.189,.071,1.768,.101,.186,trim,stone)
  }
 }
 tiles(new Frame(b,114.661,16.614,-pi/2),0,15.406,-3.071,8.208,3.333,1.407,clay,l)
 tiles(new Frame(b,115.518,30.879,-pi/2),0,15.152,-3.138,21.247,3.335,1.538,clay,l)
 const u=new Frame(b,114.102,41.392)
 for(let y of [5.386,8.473,11.371])pane(u,0,1.333,y,y+2.259,2,sash,23,l,.016,y+1.724,.06)
}
export function courtyardWalls(g){
 g.wall(94.52,11.47,94.52,12.464,.035)
 g.wall(94.52,11.47,95.517,11.47,.035)
 g.disc(95.003,11.951,.524)
 g.wall(94.52,15.302,94.52,16.44,.053)
 g.wall(98.356,11.47,99.456,11.47,.045)
 for(let z of [18.336,25.528,29.124])g.wall(94.231,z-1.288,94.231,z+1.288,.223)
 stairWalls(g)
 for(let z of [30.236,33.556,36.876])g.disc(122.982,z,.337)
 g.wall(102.27,41.541,112.71,41.541,.145)
 g.wall(102.264,42.379,102.208,41.548,.167)
 g.wall(101.3,46.538,112.71,46.538,.155)
 for(let [x,z] of [[98.381,47.917],[99.214,46.041],[94.917,50.891],[113.926,46.033],[116.83,46.019]])g.disc(x,z,.425)

}
export const plazaRamona={1012:corner,1013:bankWing}

// Gables across the setbacks on either side of the gallery. Keep
// the roof ridge and tiled eaves legible from both Ramona directions.
function crossingRoof(b,l,x,X,z,Z,h,H){
 const u=(x+X)*.5,d=(Z-z)*.5,t=(z+Z)*.5
 const f=new Frame(b,u,t)
 for(let s of [0,pi])tiles(f.sub(0,0,s),0,h,0,X-x+.469,d+.214,H-h,clay,l)
 f.pipe([x-u-.262,H+.061,0],[X-u+.217,H+.061,0],.114,clay,M.STUCCO,.114,9)
 for(let [a,sign]of [[x,1],[X,-1]]){
  let v=new Frame(b,a,t,sign*pi/2)
  b.tri(v.p(-d,h-.077,0),v.p(d,h-.077,0),v.p(0,H,0),lime,stone)
  if(l){
   for(let s of [-1,1]){
    v.beam([s*(d+.23),h-.063,.089],[0,H-.073,.089],.113,.167,0x964934,M.PLANK)
    const p=v.sub(s*(d-.337),.13)
    p.box(0,h-.257,0,.132,.508,.186,0x80422f,M.PLANK)
    p.beam([0,h-.414,.037],[0,h-.108,.321],.09,.103,oxide,M.PLANK)
    p.box(0,h-.116,.067,.167,.174,.679,0x904938,M.PLANK)
   }
   if(d>2.2){
    for(let s of [-1,0,1])v.box(0,h+.41+s*.117,.021,.737,.059,.104,0xa15839,M.TILE)
    v.box(0,h+.407,.004,.781,.363,.033,0x553729,M.METAL)
   }
  }
 }
}
function gallery(b,l){
 // The first arch is a return by the planters. The frontage then moves
 // 2.2 m east twice more as the stair climbs around the jewellery shop.
 const f=new Frame(b,95.57,31.53)
 f.front(0,6.453,0,2.101,12.912,lime,stone)
 f.box(0,12.844,.035,2.148,.118,.116,trim,M.CONCRETE)
 f.box(0,4.662,.038,2.135,.126,.144,trim,M.LIMESTONE)
 f.front(1.932,10.52,0,1.823,5.077,lime,stone)
 f.front(1.834,14.134,0,3.196,2.591,lime,stone)
 b.tri([95.794,15.591,31.53],[99.032,15.591,31.53],[99.032,16.958,31.53],lime,stone)
 const v=ram(b,33.3525,96.62)
 for(let k of [-1,1])piers(v,k<0?-1.8225:1.267,k<0?-1.267:1.8225,l,false,4.697)
 const q=shopArc(v,2.534,.833,l,2.819,.24,4.699)
 vestibule(q,l,2.534,2.818,true)
 q.arch(0,2.77,.029,2.5,.887,0x805e3e,M.WINDOW,14)
 v.box(0,4.659,.044,3.663,.089,.144,trim,M.STONE)
 story(v,3.645,4.689,7.814,[[-.671,.958],[.624,.958]],5.183,7.38,l)
 tiles(v,0,7.814,-2.256,3.912,2.456,.546,clay,l)
 const r=new Frame(b,98.618,35.175)
 r.front(0,2.527,0,4.002,5.137,lime,stone)
 r.front(-.87,6.426,0,2.267,2.692,lime,stone)
 r.box(0,5.094,.042,4.011,.149,.147,trim,M.LIMESTONE)
 b.tri(r.p(-2,7.72,0),r.p(.283,7.72,0),r.p(.283,8.359,0),lime,stone)
 lamp(r,-.455,l,3.29)
 let p=ram(b,34.865,98.88)
 story(p,6.671,7.805,12.221,[[-1.972,1.238],[.033,1.238],[2.101,1.238]],8.963,11.168,l)
 story(p,6.671,12.221,15.402,[[-.826,1.192],[.826,1.192]],12.625,14.623,l)
 p.front(1.809,6.604,0,3.059,2.682,lime,stone)
 p.box(0,11.801,.044,6.739,.088,.147,trim,M.STONE)
 tiles(p,0,15.394,-2.456,7.129,2.703,.921,clay,l)
 const m=new Frame(b,99.751,38.201)
 m.front(0,10.39,0,1.747,10.158,lime,stone)
 m.box(0,5.326,-1.449,1.744,.182,3.01,trim,stone)
 m.box(0,11.809,.055,1.793,.107,.151,trim,M.LIMESTONE)
 b.tri([98.889,15.388,38.203],[101.371,15.388,38.203],[101.368,16.352,38.203],lime,stone)
 let w=ram(b,38.272,100.616)
 w.front(0,4.457,0,6.199,1.132,lime,stone)
 story(w,6.198,5.02,8.137,[[-2.269,.986],[1.641,1.388]],5.602,7.723,l)
 story(w,6.198,8.137,11.928,[[1.714,1.382]],8.977,11.359,l)
 story(w,6.198,11.928,15.337,[[1.703,1.391]],12.527,14.505,l)
 w.box(0,7.998,.061,6.211,.106,.187,trim,M.STONE)
 w.box(0,11.906,.053,6.211,.093,.154,trim,M.LIMESTONE)
 w.box(-2.347,2.871,-.094,1.491,2.648,.188,lime,stone)
 w.box(-1.228,3.518,-.094,.751,1.311,.188,lime,stone)
 w.box(-.022,3.474,-.089,2.012,1.005,.18,lime,stone)
 w.box(1.977,3.621,-.086,1.997,.723,.172,lime,stone)
 crossingRoof(b,l,100.614,115.437,34.749,41.438,15.389,17.079)
 const g=new Frame(b,108.062,41.37)
 g.front(0,13.665,0,14.893,3.514,lime,stone)
 g.front(-5.791,8.383,0,3.379,7.094,lime,stone)
 g.front(5.614,8.487,0,3.687,7.078,lime,stone)
 g.box(0,15.236,.061,14.913,.098,.183,trim,M.STONE)
 g.box(-5.854,4.294,-.049,3.263,1.307,.141,lime,stone)
 g.box(.881,3.939,-.12,10.326,1.449,.117,lime,stone)
 lamp(g,-7.045,l,6.779)
 // Balcony door at the head of the steps.
 let a=ram(b,41.88,102.222).sub(0,0,0,4.133)
 a.box(0,1.607,-.037,1.363,2.931,.074,trim,M.LIMESTONE)
 door(a,0,.034,1.061,2.723,0x544536,l,'',false,23,true,.49)
 if(l){
  a.box(-.602,1.355,.087,.096,.176,.039,0x6b4e3c,M.METAL)
  sign(a,0,2.56,.15,.411,.153,'250',paper)
 }
}
function archBridge(b,l){
 const f=new Frame(b,107.422,44.04)
 f.box(0,8.487,0,10.514,6.364,5.478,lime,stone,51)
 f.box(0,5.436,0,10.233,.239,5.411,trim,stone)
 for(let west of [true,false]){
  const p=west?ram(b,44.041,102.216):new Frame(b,112.678,44.04,-pi/2)
  const a=p.sub(west?.483:0,0),w=west?4.184:5.338
  arcade(a,w,3.046,3.063,2.044,5.61,.514,l,lime,true)
  if(west){
   gap(p,-2.671,-1.604,5.208,7.071)
   p.box(-2.221,4.626,-.208,1.291,2.977,.388,trim,stone)
  }
  for(let s of [-1,1]){
   let q=a.sub(s*(w+.344)*.5,0),h=6.103
   // On the landing side the arcade bears on the curved stair,
   // keeping the doorway to the gallery clear at pavement level.
   if(west&&s<0){
    q.box(0,3.591,-.22,.397,1.136,.483,lime,stone)
    q.box(0,3.154,-.21,.429,.144,.546,trim,M.STONE)
    continue
   }
   q.box(0,.142+h/2,-.204,.358,h,.445,lime,stone)
   q.box(0,.482,-.197,.503,.698,.579,trim,M.LIMESTONE)
   q.box(0,3.072,-.198,.444,.139,.515,trim,M.LIMESTONE)
   lamp(q,0,l,2.672)
  }
  story(p,5.461,5.607,8.319,west?[[.035,1.17],[1.728,1.17]]:[[-1.62,1.17],[0,1.17],[1.62,1.17]],5.916,7.955,l)
  const v=p.sub(0,.009)
  let last=-2.732
  for(let j=-1;j<=1;j++){
   let x=j*1.485,w=.997
   gap(v,last,x-w/2,8.319,11.478)
   lunette(v,x,w,8.95,10.989,8.319,11.478,l)
   last=x+w/2
  }
  gap(v,last,2.732,8.319,11.478)
  course(v,west?.826:.396,5.505,0,west?3.947:4.757,trim,[[0,.118,.147],[.169,.051,.103]],stone)
  course(v,0,8.241,0,5.744,trim,[[0,.099,.113],[3.127,.127,.181]],stone)
  tiles(v,0,11.431,-2.988,5.847,3.179,1.358,clay,l)
  v.box(0,12.137,-3.038,5.785,1.29,.12,0xbba481,stone)
 }
 // Lobby doors are north of the walk, in line with the gallery entrance.
 let q=new Frame(b,107.557,41.445)
 gap(q,-3.628,-2.152,.113,5.377)
 gap(q,.064,7.973,.111,5.373)
 gap(q,-2.152,.064,2.998,5.377)
 vestibule(q.sub(-1.044,.011),l,2.216,2.999)
 q.box(-1.044,3.119,.038,2.537,.161,.217,trim,M.STONE)
 q.box(3.992,.478,.019,7.814,.746,.111,0xd2b792,M.STONE)
 q.box(4.021,3.133,.023,7.879,.129,.124,trim,M.LIMESTONE)
 lamp(q,1.224,l,2.718);lamp(q,4.719,l,2.727)
 const blade=q.sub(-1.284,1.031,pi/2)
 for(let s of [1,-1])blade.pole(.483*s,0,2.831,2.516,.013,iron,M.METAL)
 blade.box(0,2.827,0,1.748,.384,.061,0x4e3a2c,M.METAL)
 for(let a of [0,pi]){
  let v=blade.sub(0,0,a)
  sign(v,.093,2.916,.034,1.329,.116,'250 University Avenue',0xf7e5bd,'Fraunces',620,1)
  sign(v,.093,2.762,.034,1.224,.099,'LOBBY ENTRANCE',0xf7e5bd,'Sans',570,9)
  sign(v,-.684,2.821,.037,.214,.127,a?'→':'←',paper)
 }
 let s=uni(b,107.534,46.693)
 s.front(0,2.736,0,10.445,5.371,lime,stone)
 s.box(0,.466,.038,10.336,.721,.136,0xd3b699,M.STONE)
 s.box(0,3.188,.044,10.471,.148,.138,trim,stone)
 for(let i of [-1,0,1]){
  const a=s.sub(i*3.296,.093)
  if(i===0){
   a.box(0,1.877,.037,1.95,1.668,.123,0x594132,M.METAL)
   sign(a,0,2.472,.112,1.671,.281,'PLAZA RAMONA',0xffe2bb,'Fraunces',590,4)
   for(let j=0;j<4;j++)sign(a,0,2.188-j*.273,.114,1.397,.145,['UNIVERSITY AVENUE','CENTENNIAL WALK','BRYANT STREET','RAMONA STREET'][j],0xffe2bb,'Sans',450,6)
  }else{
   lamp(a,0,l,2.744)
   a.arch(0,.778,.027,2.391,2.329,0xe7cc9e,stone)
   a.arch(0,.882,.054,2.228,2.179,0xcca879,M.LIMESTONE)
  }
  const u=f.sub(i*3.258,0)
  u.pole(0,0,4.743,.623,.021,iron,M.METAL)
  u.pole(0,0,4.621,.161,.231,oxide,M.METAL,.047,6)
  u.pole(0,0,4.205,.419,.111,0xffd099,M.GLOW,.157,6)
  u.pole(0,0,4.139,.074,.048,oxide,M.METAL,.132,6)
  if(l===2)for(let j=0;j<6;j++){
   let a=j*pi/3
   u.pipe([.113*cos(a),4.178,.113*sin(a)],[.169*cos(a),4.669,.169*sin(a)],.013,oxide,M.METAL,.013,5,false)
  }
 }
}

// The tiled gable at the pastry shop projects west of the banking
// offices. On the return toward the arcade the soffit steps twice.
function branchCourt(b,l){
 const p=ram(b,51.689,99.288),u=0x375058
 p.front(0,1.996,0,3.772,3.917,lime,stone)
 p.box(0,3.772,.227,3.786,.243,.511,u,M.PLANK)
 p.box(0,3.618,.223,3.746,.071,.516,0x344545,M.PLANK)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.638
  p.box(x,3.565,.292,.131,.174,.624,u,M.PLANK)
  p.beam([x,3.261,.017],[x,3.507,.413],.111,.167,u,M.PLANK)
 }
 story(p,3.772,3.893,7.886,[[.026,1.352]],5.278,7.067,l)
 story(p,3.772,7.886,11.581,[[.068,1.343]],8.963,10.663,l)
 tiles(p,0,11.534,-1.873,4.12,2.122,.886,clay,l)
 const n=uni(b,99.9565,49.803)
 n.front(0,5.808,0,1.337,11.497,lime,stone)
 b.tri(n.p(.669,11.545,0),n.p(-.673,11.545,0),n.p(-.673,12.209,0),lime,stone)
 n.box(0,3.779,.022,1.378,.224,.241,u,M.PLANK)
 lamp(n,-.162,l,3.014)
 const q=ram(b,48.2565,100.625)
 for(let k of [-1,1])piers(q,k<0?-1.546:1.257,k<0?-1.257:1.546,l,false,4.769)
 let m=shopArc(q,2.514,1.152,l,2.656,.255,4.769)
 vestibule(m,l,2.518,2.672,true)
 m.arch(0,2.635,.036,2.443,1.163,0x63574c,M.WINDOW)
 if(l){
  sign(m,0,3.023,.052,1.844,.539,citiMark())
  m.box(0,2.66,.049,2.47,.093,.14,silver,M.METAL)
 }
 story(q,3.093,4.769,8.097,[[.031,1.011]],5.223,7.036,l)
 story(q,3.093,8.097,12.923,[[.033,1.036]],8.818,10.771,l)
 q.box(0,4.713,.036,3.117,.124,.208,trim,M.LIMESTONE)
 // The tiled ridge straddles the passage roof. A short return to the
 // arch closes the otherwise visible half-metre at the lamp bracket.
 let a=uni(b,101.468,46.71)
 a.front(0,2.792,0,1.686,5.392,lime,stone)
 story(a,1.686,5.488,8.176,[[.098,.769]],5.989,7.568,l)
 story(a,1.686,8.176,12.957,[[.091,.771]],9.022,10.642,l)
 a.box(0,.443,.042,1.708,.687,.134,trim,M.STONE)
 a.box(0,3.189,.042,1.717,.137,.214,trim,stone)
 lamp(a,.332,l,2.697)
 const rear=uni(b,115.1525,46.71)
 for(let s of [-1,1])piers(rear,s<0?-2.397:1.076,s<0?-1.076:2.397,l,true,4.296)
 const entry=shopArc(rear,2.152,.738,l,2.716,.241,4.296)
 vestibule(entry,l,2.15,2.727)
 entry.arch(0,2.717,.009,2.13,.746,0x674937,M.WINDOW)
 rear.front(0,4.504,0,4.82,.423,lime,stone)
 story(uni(b,113.886,46.71),2.269,4.713,8.193,[[.171,1.159]],5.544,7.517,l)
 story(uni(b,113.886,46.71),2.269,8.193,12.964,[[.178,1.194]],8.921,10.727,l)
 uni(b,116.296,46.71).front(0,6.288,0,2.533,3.169,lime,stone)
 const f=new Frame(b,112.751,46.726)
 f.box(.055,10.487,.656,.192,4.973,1.473,lime,stone)
 f.box(-5.036,12.277,.606,10.369,1.433,1.285,lime,stone)
 f.box(-4.842,12.949,.598,14.742,.108,1.631,0xb36546,M.GRAVEL)
 f.box(3.604,7.911,3.131,2.688,.119,6.273,0xa38062,M.GRAVEL)
 f.box(2.236,10.415,.787,.103,5.114,1.61,lime,stone)
 f.box(4.757,6.332,2.186,.062,3.317,4.385,lime,stone)
 crossingRoof(b,l,100.625,115.047,48.069,55.247,12.979,14.73)
}
function gableOpenings(p,w,y,h,n,step,b,t,l){
 let gapStart=-w/2,r=.424
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*step
  gap(p,gapStart,x-r,y,h)
  lunette(p,x,r*2,b,t,y,h,l)
  gapStart=x+r
 }
 gap(p,gapStart,w/2,y,h)
}
function eaves(f,w){
 course(f,0,3.958,0,w,trim,[[0,.041,.072],[.038,.029,.099],[.858,.096,.143],[.949,.065,.206]],M.LIMESTONE)
}
function patisserieWing(b,l){
 const p=uni(b,96.904,53.575),w=3.929
 for(let s of [-1,1])piers(p,s<0?-2.384:w/2,s<0?-w/2:2.384,l,false,4.912,.105,.007)
 sweetDoor(p,shopArc(p,w,.706,l,2.756,.245,4.912,.119),l,w)
 eaves(p,4.769)
 letters(p,-.286,4.448,2.191,l)
 story(p,4.768,4.912,8.142,[[-.559,.983],[.559,.983]],5.093,7.297,l)
 gableOpenings(p,4.768,8.142,11.547,2,1.096,9.238,10.94,l)
 p.box(0,9.179,.018,2.198,.116,.127,trim,M.LIMESTONE)
 const a=ram(b,0),d=6.732
 let last=53.575
 for(let i=0;i<2;i++){
  const z=55.348+i*3.206,w=2.694,v=ram(b,z)
  piers(a,last,z-w/2,l,false,4.881)
  sweetWindow(v,shopArc(v,w,.674,l,2.756,.251,4.881),l,w)
  last=z+w/2
 }
 piers(a,last,60.307,l,false,4.881)
 sweetRoom(b,l)
 const g=ram(b,56.941)
 story(g,d,4.881,8.142,[[-1.551,1.734],[1.551,1.734]],5.121,7.302,l)
 gableOpenings(g,d,8.142,11.548,4,1.214,9.079,10.918,l)
 eaves(g,d)
 crossingRoof(b,l,94.52,102.095,53.575,60.307,11.538,13.174)
 const j=new Frame(b,98.739,53.575,pi)
 j.box(-.551,7.657,0,1.069,7.538,.212,lime,stone)
 const rear=new Frame(b,95.518,60.307)
 rear.front(0,9.663,0,1.999,3.813,lime,stone)
 rear.box(.931,9.568,-.729,.184,3.702,1.477,lime,stone)
 const x=new Frame(b,100.682,60.228)
 x.box(0,11.231,-1.927,3.077,.602,3.869,lime,stone)
 // Close the wall above the two street lights and behind each reveal.
 new Frame(b).box(97.101,4.069,56.896,4.605,.477,6.126,0xebceac,stone)
}
function bankOffices(b,l){
 const a=ram(b,0),f=ram(b,65.9485)
 let last=60.307
 for(let [i,z,w]of [[0,62.064,2.974],[1,65.391,3.184],[2,69.217,3.441]]){
  let k=z-w/2
  piers(a,last,k,l,i===2,4.884,.105,i===0?-.006:0)
  const u=ram(b,z),p=shopArc(u,w,.699,l,2.756,i===1?.952:.399,4.884)
  bankBay(u,p,l,i,w)
  last=z+w/2
 }
 piers(a,last,71.59,l,true,4.884)
 bankRoom(a,l)
 // A continuous row of high square-headed lights under a narrow tile
 // visor. The top floor is recessed almost two metres above these.
 story(f,11.283,4.884,7.745,Array.from({length:6},(_,i)=>[(i-2.5)*1.732,.978]),5.206,7.019,l)
 course(f,0,4.811,0,11.291,trim,[[0,.086,.114],[.104,.046,.161]],stone)
 tiles(f,0,7.749,-2.206,11.468,2.403,.934,clay,l)
 let h=ram(b,64.819,96.658)
 story(h,9.024,8.481,11.424,[[-3.101,1.209],[-1.055,1.277],[1.042,1.277],[3.122,1.211]],8.893,10.926,l)
 tiles(h,0,11.369,-2.373,9.264,2.641,1.162,clay,l)
 const p=new Frame(b)
 p.box(97.892,7.743,65.976,6.456,.281,11.247,0xc9ac88,M.GRAVEL)
 p.box(100.492,8.012,64.863,7.741,.753,9.032,lime,stone)
 p.box(98.726,9.688,64.827,3.733,2.812,9.012,lime,stone,51)
 p.box(98.659,11.789,69.219,4.042,.737,.212,lime,stone)
 p.box(102.802,11.227,62.781,8.819,.306,13.027,0xb7a486,M.GRAVEL)
 // Rear roof and returns above the low arcade on the parking side.
 const q=new Frame(b,115.047,62.391,-pi/2)
 story(q,14.293,4.228,7.813,[[-5.87,1.223],[-3.468,1.409],[-1.16,1.219],[1.216,1.224],[3.502,1.4],[5.798,1.221]],5.218,7.282,l)
 story(q,14.293,7.813,11.624,[[-5.89,1.227],[-3.411,1.29],[-1.227,1.221],[1.273,1.163],[3.576,1.326],[5.786,1.221]],8.917,10.967,l)
 tiles(q,0,11.603,-2.766,14.368,2.96,1.206,clay,l)
 const east=new Frame(b,115.047,51.651,-pi/2)
 story(east,7.197,4.229,8.106,[[-2.195,1.078],[.068,1.266],[2.199,1.171]],5.423,7.421,l)
 story(east,7.197,8.106,12.983,[[-2.218,1.189],[.038,1.231],[2.268,1.19]],9.021,10.986,l)
 p.box(106.482,10.952,57.657,12.917,.805,16.041,lime,stone)
 p.box(108.533,12.312,57.14,3.405,3.233,9.313,lime,stone)
 p.box(108.566,13.926,57.141,3.473,.125,9.384,0xb99d80,M.GRAVEL)
 p.box(110.693,10.257,69.276,8.462,4.377,4.627,lime,stone)
 p.box(110.722,12.443,69.307,8.524,.146,4.607,0xbfa282,M.GRAVEL)
 p.box(101.503,9.535,69.137,10.213,3.806,.268,lime,stone)
 p.box(101.528,7.712,70.348,10.407,.291,2.479,0xbfa689,M.GRAVEL)
 p.box(103.476,6.09,71.489,17.872,3.423,.094,lime,stone)
 p.box(110.703,4.429,65.612,8.336,.808,11.841,lime,stone)
 p.box(110.608,6.063,71.391,8.626,4.429,.224,lime,stone)
 crossingRoof(b,l,106.789,115.012,65.686,71.599,12.421,13.798)
}
function bankWing(b,r,l){
 const R=rng(1179),v=new Frame(b)
 branchCourt(b,l)
 patisserieWing(b,l)
 bankOffices(b,l)
 for(let i of [6,7,8,9]){
  const e=edge(r[4],i),q=new Frame(b,e.cx,e.cz,e.a)
  const h=i===6?5.51:4.399
  q.front(0,h/2,0,e.w,h,lime,stone)
  if(i===6)continue
  tiles(q,0,h,-1.078,e.w+.076,1.327,.409,clay,l)
  const count=max(1,round(e.w/4.271))
  for(let j=0;j<count;j++){
   let v=q.sub(e.w*((j+.5)/count-.5),.035)
   if(j===1&&i===7){
    door(v,0,.019,1.879,3.105,0x49514f,l,'250',true,23)
    v.box(0,3.166,.254,2.178,.083,.474,0x553e32,M.PLANK)
    for(let a of [-1,1])lamp(v,a*1.42,l)
   }else{
    const w=min(2.244,e.w/count-.374)
    v.arch(0,.531,.024,w,2.908,0x866b53,23)
    v.box(0,.514,.076,w+.109,.081,.197,trim,stone)
    if(l)for(let j=-1;j<=1;j++)v.box(j*w*.251,1.929,.081,.041,2.717,.048,sash,M.METAL)
   }
  }
 }
 v.box(119.615,4.221,61.498,10.934,.227,20.144,0xad9476,M.GRAVEL)
 v.box(116.368,4.199,49.241,2.539,.228,4.82,0xc39764,M.GRAVEL)
 if(l)for(let [x,z] of [[98.381,47.917],[99.214,46.041],[94.917,50.891],[113.926,46.033],[116.83,46.019]]){
  pots(v,x,z,R,l,1.344,R.pick([0xe69678,0xefc794,0]))
 }
}

function passageSide(f,w,i,h,l){
 if(i===11||w<1.78)return
 let n=max(1,round(w/3.982))
 for(let j=0;j<n;j++){
  let a=(j+.5-n/2)*w/n,q=f.sub(a,.017),u=w/n
  if((i===16||i===13)&&j===0){
   door(q,0,.013,min(2.063,u-.37),3.096,sash,l,'250',true,23,true)
   if(l)shade(q,0,3.416,min(u-.073,2.773),0,.696,0x31524c,l)
  }else if(i===18){
   q.box(0,2.19,.019,2.119,2.21,.12,0x604435,M.PLANK)
   q.front(0,2.19,.088,1.96,2.082,0x3e372f)
   sign(q,0,2.913,.101,1.683,.324,'250 UNIVERSITY',0xf7d395,'Fraunces',640,8)
   if(l)sign(q,0,1.985,.102,1.807,1.436,directory())
   lamp(q,0,l,3.64)
  }else{
   let v=min(u-.67,2.462)
   q.arch(0,.55,.018,v,2.882,0xb29b75,stone)
   q.arch(0,.556,.038,v-.115,2.805,0x847a63,23)
   if(l)for(let k of [-1,0,1])q.box(k*v*.287,1.808,.076,.034,2.485,.051,0x4e5d4e,M.METAL)
   q.box(0,2.302,.082,v,.074,.088,0x53605a,M.METAL)
   q.box(0,.542,.078,v+.172,.113,.211,trim,M.STONE)
   if(l&&u>2.9)lamp(q,u*.44,l,2.872)
  }
 }
 if(i!==18)tiles(f,0,h-.172,-1.255,w+(i===19?-.194:.061),1.623,.438,clay,l)
 if(i===14&&l){
  for(let j=0;j<3;j++)pots(f,w*(j/3-.34),.38,rng(488+j),l,.932,0xd08861)
 }
}
// Two intersecting pitched roofs. A lower gable ends over the return
// window, followed by a flat parapet about 0.9 m deep at the recess.
function creamGable(b,l,w){
 const ridge=15.364,eave=7.814,h=1.714,dt=3.404
 const f=new Frame(b,118.766,ridge),rear=ridge+dt
 for(let a of [0,pi])tiles(f.sub(0,0,a),0,eave,0,w+.376,dt+.247,h,clay,l)
 f.pipe([-w/2,eave+h+.059,0],[w/2+.156,eave+h+.059,0],.107,clay,M.STUCCO,.107,10)
 const q=new Frame(b,122.862,ridge,-pi/2)
 story(q,dt*2,4.461,7.873,[[-2.282,.825],[.071,1.295],[2.295,.818]],5.377,7.484,l)
 b.tri(q.p(-dt,7.873,0),q.p(dt,7.873,0),q.p(0,eave+h,0),lime,stone)
 q.box(0,7.753,.049,dt*2+.058,.101,.146,trim,M.LIMESTONE)
 if(l){
  q.box(0,8.595,.042,1.306,.393,.13,0x624735,M.PLANK)
  for(let j=-1;j<=1;j++)q.box(0,8.601+j*.096,.123,1.272,.039,.094,0xa45e40,M.PLANK)
  for(let s of [-1,1]){
   q.beam([s*(dt+.239),eave-.037,.088],[0,eave+h-.026,.088],.164,.178,tint(clay,.739),M.PLANK)
   q.box(s*2.883,7.731,.068,.188,.621,.216,0xa6754f,M.PLANK)
   q.pipe([s*2.884,7.516,.182],[s*2.884,7.859,.396],.071,oxide,M.PLANK,.079,5)
   q.box(s*2.884,7.894,.098,.216,.162,.713,0x904929,M.PLANK)
  }
 }
 const t=new Frame(b,118.766,rear)
 story(t,w,4.462,7.864,[[-1.616,1.104],[.792,1.021],[2.989,.866]],5.329,7.253,l)
 t.box(0,7.793,.041,w+.056,.115,.226,trim,stone)
 q.box(-dt-.431,4.794,-1.659,.862,.665,3.318,lime,stone)
 q.box(-dt-.445,5.151,-1.682,.898,.076,3.407,trim,M.LIMESTONE)
 f.box(-1.252,4.817,3.963,5.779,.674,1.198,lime,stone)
 // Joining roof over the narrow rear hall. Its eave falls from
 // about 9.35 m beside the tower to just below 8 m at x 118.
 const right=new Frame(b,117.936,22.528,-pi/2)
 gap(right,-3.769,3.769,4.465,7.866)
 tiles(right,0,7.821,-3.317,7.996,3.596,1.597,clay,l)
 const r=new Frame(b,116.3,26.297)
 r.front(0,6.146,0,3.272,3.426,lime,stone)
 b.tri(r.p(1.636,7.857,0),r.p(-1.636,9.367,0),r.p(-1.636,7.857,0),lime,stone)
}

// The two small tiled penthouses have perpendicular ridges. The
// northern one appears behind the tower from the University crossing.
function penthouses(b,l){
 for(let [x,z,a,w,Y,A,B,ha,hb]of [
  [113.166,21.689,pi/2,6.418,18.763,2.11,2.11,.892,.873],
  [108.787,36.222,0,5.883,19.483,3.089,2.516,1.481,1.103]
 ]){
  const q=new Frame(b,x,z,a)
  const h=Y-ha,H=Y-hb
  q.box(0,(h+15.239)/2,(B-A)*.5,w-.129,h-15.239,A+B-.142,trim,stone)
  q.box(0,h-.111,(B-A)*.5,w+.013,.151,A+B-.108,lime,stone)
  if(H-h>.043)q.front(0,(H+h)/2,B-.071,w-.123,H-h,trim,stone)
  for(let k of [-1,1]){
   const f=q.sub(0,0,k<0?pi:0),e=k<0?h:H,d=k<0?A:B
   tiles(f,0,e,0,w,d,Y-e,clay,l)
   let X=k*(w/2-.068)
   b.tri(q.p(X,h,-A),q.p(X,Y,0),q.p(X,H,B),trim,stone)
   if(H>h)b.tri(q.p(X,h,-A),q.p(X,H,B),q.p(X,h,B),trim,stone)
   if(!l)continue
   const v=q.sub(X,0,-k*pi/2)
   v.box(0,17.082,.031,1.692,.788,.123,0x51423b,M.METAL)
   for(let i=-3;i<=3;i++)v.box(0,17.086+i*.096,.104,1.627,.039,.087,0xa58970,M.METAL)
  }
  q.pipe([-w/2,Y+.046,0],[w/2,Y+.046,0],.089,clay,stone,.089,9)
 }
 const f=new Frame(b,104.139,22.384)
 f.box(0,16.456,0,3.167,2.531,9.757,0xb8aa95,M.STUCCO)
 f.box(0,17.729,0,3.296,.081,9.895,0xb4a999,M.GRAVEL)
}

function directory(){
 return pic('Ramona courtyard directory',367,290,(g,w,h)=>{
  const rows=['Maruwu Seicha','Đẹp Beauty Lounge','De Novo','Citibank','Marvel Cake','The Shade Store','Salt & Straw']
  for(let i=0;i<rows.length;i++){
   const y=15+i*42.5
   g.fillStyle='#6d563f';g.fillRect(2,y-14,w-4,29)
   g.fillStyle='#3c3731';g.fillRect(5,y-13,w-10,27)
   textFit(g,rows[i],w/2,y,w-45,18,'Sans',470,'#f8e4ca',5)
  }
 })
}
