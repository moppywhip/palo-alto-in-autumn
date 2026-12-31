// MJ Sushi and Topi Cake. The two grey shopfronts share an ornamental
// cornice and frames. Their doors are recessed beyond the display glass.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {entry,glazing} from './display.js'
import {facet,ring,span} from './willowApproachCraft.js'
import {ash,apron,site} from './calAshPlan.js'
import {units,service,downpipe,shutter} from './calAshMasonry.js'
import {envelope,outlineFace,sidewalkPanel,kerb} from './calYaleEastDetail.js'
import {cakeDisplay,sushiDisplay} from './calYaleEastWindows.js'
import {parallelCars,parallelWalls} from './calYaleEastParking.js'
import {cambridgeWindows,fireSupply} from './calYaleEastMJSushi.js'

const p=[-175.791,-91,-177.393,-75.555,-151.098,-75.609,-150.855,-90.598]
const plate=apron(),f=ash(null),Q=outlineFace(f,p)
const W=Q.len,d=W/4,bay=5.917,portal=2.279,depth=.979
const gray=0x444448,concrete=0xaca9a5,light=0xdedcd6,pale=0xf4eee1,black=0x292728
const silver=0xbdbab0,green=0x1a5e50,yellow=0xf3ca58,brick=0xa95740
sidewalkPanel(plate,Q,-W/2,W/2,-.037,.817,.15,0xbab3a4,M.CONCRETE)
for(let x of [-d,d])sidewalkPanel(plate,Q,x-portal/2,x+portal/2,-depth,.057,.16,0x797466,M.TILE)
plate.slab(-178.696,-177.727,-85.947,-84.529,0x785c41,M.SOIL,.157)
plate.slab(-175.361,-150.671,-92.474,-90.568,0xb2a895,M.CONCRETE,.149)
plate.slab(-166.324,-164.931,-94.506,-93.566,0x755b43,M.SOIL,.151)
plate.slab(-150.415,-149.251,-92.241,-91.032,0x755b43,M.SOIL,.151)

function arch(q,l,s){
 const a=q.sub(s*d,0)
 for(let side of [-1,1]){
  const u=(bay+portal)*side/4,w=(bay-portal)/2
  a.box(side*(portal/2+.194),1.631,-.397,.451,3.227,.951,gray,M.STUCCO,45)
  const x=u+side*.208
  glazing(a,x,w-.368,.182,3.312,1,silver,l,.019,2.619,.056,s===1?.326:.438)
  if(s>0&&side<0){
   a.front(x+.169,1.753,-.154,w-.493,3.231,0xeeeade,M.BLINDS)
   a.box(x-.341,1.769,-.121,.059,3.162,.066,pale,M.METAL,29)
  }
  if(s>0&&side>0)a.front(x,2.419,-.063,w-.341,1.727,0xd6d8d2,M.BLINDS)
  if(s<0){
   a.front(x,1.732,-.139,w-.342,1.559,0x5f6570,M.BLINDS)
   if(l){
    a.disk(x,1.827,.068,.313,.313,0x952720,M.MATTE,21)
    sign(a,x,1.867,.079,.418,.21,'MJ',pale,'Serif',660,1)
    sign(a,x,1.697,.081,.441,.097,'SUSHI',pale,'Sans',570,2)
   }
  }
  if(!l||s===-1)continue
  const v=a.sub(side*(portal/2+.219),.11)
  v.box(0,2.957,0,.203,.516,.077,black,M.METAL)
  v.pole(0,.109,2.727,.448,.08,0xffe2be,M.GLOW)
  for(let y of [2.774,3.132])v.pole(0,.107,y,.031,.092,black,M.METAL)
 }
 a.box(0,3.332,-.486,portal+.144,.137,1.012,gray,M.STUCCO,45)
 entry(a,0,-depth,portal-.014,3.251,silver,l,s===1?'2305 B':'2305 A',true,2.537,.161,true)
 if(!l)return
 a.box(-.602,1.716,-depth+.047,.253,.317,.017,pale,M.MATTE)
 if(s===1)cakeDisplay(a,l)
 else sushiDisplay(a,l)
}
function canopy(q,l,s,x=s*d,w=d-.823){
 const a=q.sub(x,0)
 const c=s>0?yellow:green
 const slope=(x,z)=>4.274-.477*z
 facet(a,[-w,.109,-w,1.529,w,1.529,w,.109],slope,c,M.FABRIC,.022,tint(c,.814))
 a.box(0,3.407,1.519,w*2,.317,.041,c,M.FABRIC,47)
 if(!l)return
 a.pipe([-w,3.534,1.491],[w,3.534,1.491],.023,black,M.METAL,.023,6)
 for(let j=-3;j<=3;j++){
  const x=j*(w-.018)/3
  a.pipe([x,4.192,.081],[x,3.522,1.491],.018,black,M.METAL,.018,6,false)
  if(Math.abs(j)===3)a.pipe([x,3.416,.071],[x,3.527,1.501],.018,black,M.METAL,.018,6)
 }
 if(s===1){
  a.box(1.417,2.737,.413,.041,.067,.746,silver,M.METAL)
  for(let dir of [-1,1]){
   const v=a.sub(1.417,.569,dir*pi/2)
   v.disk(0,2.657,.034,.246,.246,0xf9dbde,M.METAL,19)
   sign(v,0,2.671,.041,.389,.127,'Topi',0xb45c52,'Trebuchet MS',680,2)
  }
 }
}
function cornice(q,l){
 q.box(0,4.834,-.437,W,3.103,1.067,gray,M.STUCCO,29)
 for(let [y,h,z,c]of [[3.363,.051,.118,silver],[4.239,.137,.116,concrete],[4.513,.041,.114,light],
   [5.596,.037,.125,light],[6.084,.312,.146,concrete],[6.198,.151,.186,pale],[6.303,.061,.202,silver],
   [6.374,.093,.262,pale]])
  q.box(0,y,.041,W+.167*z,h,2*(z-.041),c,M.STUCCO,61)
 for(let s of [-1,1]){
  const x=d*s
  q.box(x,5.046,.095,bay,1.092,.049,s===1?0xc0b8b2:0x676569,M.STUCCO,29)
  q.box(s*(W/2-.481),1.646,-.231,.961,3.351,.597,gray,M.STUCCO,13)
  arch(q,l,s)
  canopy(q,l,s)
  if(!l)continue
  if(s===1){
   for(let [u,v,w,h]of [[-.669,'topi',1.341,.568],[.827,'CAKE',1.318,.358]]){
    sign(q,x+u+.023,5.024,.136,w,h,v,0x897e75,'Trebuchet MS',860,6)
    sign(q,x+u,5.053,.181,w,h,v,0xfff5e4,'Trebuchet MS',860,6)
   }
  }else{
   q.disk(x-1.471,5.057,.154,.489,.489,0x92251f,M.MATTE,21)
   sign(q,x-1.474,5.039,.187,.651,.479,'MJ',pale,'Serif',710,2)
   sign(q,x+.539,5.03,.138,2.742,.604,'SUSHI',black,'Sans',770,6)
   sign(q,x+.51,5.063,.191,2.742,.604,'SUSHI',pale,'Sans',770,6)
  }
 }
 q.box(0,1.654,-.511,2*d-bay+.039,3.327,1.168,gray,M.STUCCO,13)
 q.box(0,1.702,.096,1.176,2.131,.123,concrete,M.STUCCO,61)
 q.disk(0,1.72,.168,.414,.867,0xc1b7b2,M.STUCCO,25)
 if(l)for(let sign of [-1,1])for(let half of [-1,1])
  q.pipe([0,5.061+half*.411,.133],[sign*.447,5.061,.133],.018,light,M.STUCCO,.018,6)
}
function pair(f,l){
 const q=envelope(f,p,4.921,brick,M.STUCCO,0x938e80,.022,6)
 cornice(q,l)
 const t=span(f,p[6],p[7],p[0],p[1])
 cambridgeWindows(t,l,canopy)
 const r=span(f,p[4],p[5],p[6],p[7])
 fireSupply(f,r,l)
 service(r,l,-4.793,.064,0x715439,1.247,2.317)
 service(r,l,3.683,.094,0x774d36,1.147,2.241)
 for(let x of [-6.994,.598,6.714])downpipe(r,l,x,4.891,.121)
 if(l){
  shutter(r,l,-2.531,3.128,.051,1.897,.917,0x655649)
  units(f,l,4.921,[[-164.027,-86.326,2.848,2.783,1.117],[-169.386,-86.67,2.193,2.327,.987],
   [-163.767,-80.717,2.831,2.193,1.279],[-154.118,-80.266,2.477,2.241,1.052]])
 }
 kerb(f,l,-178.837,-84.507,-179.775,-76.193)
}
function solid(f,g){
 const q=outlineFace(f,p)
 const a=[-W/2,.081]
 for(let s of [-1,1]){
  const x=s*d
  a.push(x-portal/2,.081,x-portal/2,-depth,x+portal/2,-depth,x+portal/2,.081)
 }
 a.push(W/2,.081)
 g.poly([...ring(q,a),...ring(f,p.slice(4))],.049)
 fireSupply(f,span(f,p[4],p[5],p[6],p[7]),0,g)
 parallelWalls(f,g)
}
export const pair2305={...site(59724,pair,solid,plate),extra:parallelCars}
