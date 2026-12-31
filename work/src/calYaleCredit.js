// 2390 West El Camino. A thin slab projects beyond the window wall at
// both levels. Rows of pale shades carry around the north and west sides.
import {M,pi,rng} from './palette.js'
import {apron,site,solids} from './calAshPlan.js'
import {sign} from './atlas.js'
import {room,entry,glazing} from './display.js'
import {aluminum,ink,sash,enamel,units,service} from './calAshMasonry.js'
import {station,panels,teller,planter,bench} from './calYaleDesk.js'
import {cobra} from './calYaleTransit.js'
import {tarmac,lot,row,access,stripedLot,arrow,hedge,bed,lip} from './calYaleLots.js'

const a=-232.821,b=-215.688,z=-56.836,end=-11.789
const left=a+.721,right=b-.772,north=z+.611,south=end-.783
const center=(left+right)/2,mid=(north+south)/2,w=right-left,d=south-north
const ivory=0xe5dfce,beige=0xb6b294,steel=0x858481,frame=0x797a79,wood=0x977355
const blue=0x263970,rust=0x944329
const stalls=lot(
 row(-236.381,-17.357,0,-3.24,-.582,[[8,17],[1,9],[2,1],0,[3,5],[10,12],[6,0],[3,14],0,[2,12],0,[0,5]]),
 row(-246.798,-15.786,0,-3.112,-pi+.597,[[3,4],0,[1,6],[6,3],0,[2,1],[9,10],[4,4],[8,15],0,[10,6],[3,1],[0,11]])
)
const pavement=apron()
pavement.slab(-250.643,a,-57.493,-10.745,0x696763,M.ROAD,tarmac)
pavement.slab(a-.815,b+.016,z,end+.223,0xc2b9ac,M.CONCRETE,.156)
pavement.slab(-250.616,-232.928,-10.745,-9.654,0xaca296,M.CONCRETE,.151)
bed(pavement,-251.714,-249.648,-56.767,-12.189)
bed(pavement,-231.617,-221.868,-12.407,-10.166)
bed(pavement,right+.149,b+.831,-25.174,-16.612)
bed(pavement,right+.151,b+.79,-48.441,-35.682)
function landscape(f,l,g){
 cobra(f,l,g,-213.792,-38.499)
 const strips=[
  [-250.394,-55.448,-250.36,-13.254,1.275,.816],
  [-231.176,-11.282,-222.244,-11.278,1.368,.805,0xe5bc8d],
  [-215.812,-24.708,-215.856,-17.128,.876,.576],
  [-215.731,-47.769,-215.766,-36.263,.909,.592,0xd8d4ab]
 ]
 for(let [x,v,X,V,W,H,c]of strips)hedge(f,g,l,x,v,X,V,W,H,undefined,c)
 for(let args of [[-249.669,-56.747,-249.662,-12.247],[-231.608,-10.166,-221.868,-10.166],
  [-214.857,-25.187,-214.857,-16.597],[-214.903,-48.429,-214.903,-35.668]])
  lip(f,g,l,...args)
 if(g){stalls.block(g);return}
 stalls.mark(f,l)
 if(!l)return
 for(let v of [-20.209,-37.18,-47.443])arrow(f.sub(-241.452,v,-pi/2))
 access(f.sub(-236.389,-53.729,-.031))
 stripedLot(f.sub(-236.498,-56.355,-.015),l,5.078,1.651)
 for(let v of [-18.89,-28.941,-38.992,-49.043]){
  f.flat(-233.174,.16,v,.852,.016,0x7b736d,M.MATTE)
 }
}
function slatted(q,l,width,n,b,t,seed,scheme,posts){
 const r=rng(seed),step=width/n
 for(let i=0;i<n;i++){
  const u=(i+.5)*step-width/2,h=t-b
  const color=r.pick(scheme)
  q.front(u,(t+b)/2,-.013,step+.002,h,color,M.WINDOW)
  if(l){
   const shade=r.b(.092,.949)*h
   q.front(u,t-shade*.5,0,step-.082,shade,r.pick([0xd0cfb9,0xe0ddca,0xa3a491]),M.BLINDS)
   if(l===2)q.box(u,t-shade,.024,step-.092,.03,.028,steel,M.METAL,13)
  }
 }
 for(let i=0;i<=n;i++){
  const x=i*step-width/2
  const deep=posts&&i%6===0,edge=deep?.158:.054
  q.box(x,(b+t)/2,.028,edge,t-b+.012,deep?.197:.084,deep?ivory:frame,M.METAL,13)
 }
}
function glassOffice(q,l,u,v,n,b,t){
 const Q=q.sub((u+v)/2,0),W=v-u
 if(l){
  glazing(Q,0,W,b,t,n*2,frame,l,0,t-.612,.049,.542)
  room(Q,W-.093,t-.012,6.121,0xb6b6a4,0x7f8075,0xe5dfcd,b)
  for(let i=0;i<n;i++){
   const x=W*((i+.5)/n-.5)
   if(i!==1)station(Q.sub(x,-2.611-i%3*.562,pi+(i%2?.112:-.174),b-.152),l,1.69,0x67665a)
   if(i%2===1){
    const shade=(i%3===0?.688:1.658)
    Q.front(x,t-shade/2,-.138,W/n-.052,shade,0xc7bfac,M.BLINDS)
   }
  }
  panels(Q,l,0,-1.527,W/n,n,t-.121)
  panels(Q,l,0,-4.831,W/n,n,t-.109)
 }else Q.front(0,(t+b)/2,-.064,W,t-b,0x6a7f83,M.WINDOW)
}
function nameplate(r,l,s=1){
 r.box(0,2.221,.131,4.087*s,.827*s,.153,blue,M.METAL,63)
 sign(r,.201*s,2.221+.127*s,.214,3.331*s,.357*s,'PROVIDENT',enamel,'Serif',720,4,false,true)
 sign(r,.191*s,2.221-.195*s,.215,2.784*s,.179*s,'CREDIT UNION',ivory,'Sans',620,11)
 if(!l)return
 for(let i=0;i<3;i++)r.front((-1.774-i*.032)*s,2.221+(-.181+i*.169)*s,.216,(.224+.064*i)*s,.102*s,enamel,M.MATTE)
 r.front(-1.811*s,2.221+.247*s,.217,.249*s,.122*s,rust,M.MATTE)
}
function branch(q,l,u,v){
 // An open lobby behind the centred doors. The white name sits on a
 // horizontal panels on either side. The lower shades stay raised.
 const W=v-u,r=q.sub((u+v)/2,0)
 if(!l){r.front(0,1.575,-.064,W,2.961,0x5e747c,M.WINDOW);return}
 const door=-2.536
 room(r,W-.101,2.955,7.364,0xe6decb,0xb4a589,ivory,.161)
 const glass=(a,b,n)=>glazing(r,(a+b)/2,b-a,.285,2.951,n,frame,l,0,2.496,.058,.536)
 glass(-W/2,door-1.077,2)
 entry(r,door,0,2.051,2.96,aluminum,l,'2390',true,2.453,.16,true)
 glass(door+1.081,W/2,5)
 r.box(0,.203,-.012,W,.152,.193,frame,M.METAL,29)
 r.box(0,2.972,.094,W,.097,.308,aluminum,M.METAL,45)
 nameplate(r.sub(.817,0),l)
 nameplate(r.sub(-5.521,.011),l,.833)
 for(let u of [-5.51,.825]){
  const w=u>0?4.337:3.616
  r.front(u,1.597,.037,w,2.758,ivory,M.STUCCO)
  r.box(u,.207,.057,w,.106,.188,beige,M.STONE,29)
 }
 for(let x of [3.417,5.922]){
  r.box(x,1.689,-.11,1.172,1.48,.104,0xebe3d5,M.METAL,29)
  r.front(x,1.918,-.052,1.148,.752,0x387ca4,M.MATTE)
  r.front(x,1.508,-.049,1.158,.153,blue,M.MATTE)
  if(l===2)for(let j=0;j<4;j++)r.front(x,1.287-j*.056,-.047,.887-.092*j,.022,sash,M.MATTE)
 }
 r.front(0,1.532,-7.343,6.126,2.56,blue,M.MATTE)
 sign(r,.147,2.172,-7.319,4.517,.358,'PROVIDENT',ivory,'Serif',620,3)
 teller(r.sub(.133,-5.468),l,6.732,wood)
 station(r.sub(5.589,-4.546,.154),l,2.073,blue)
 station(r.sub(-5.608,-4.462,-.269),l,2.223,blue)
 bench(r.sub(3.749,-1.468,pi),l,0x394961)
 for(let x of [-6.525,-.797,6.559])planter(r.sub(x,-1.136),l,0xac8866)
 for(let a of [-1.225,-3.848,-6.322])panels(r,l,0,a,2.774,5,2.865)
}
function northEnd(f,l){
 const q=f.sub(right,north,pi)
 const wall=5.472
 q.box((wall+w)*.5,3.113,-.088,w-wall,6.09,.198,ivory,M.STUCCO,13)
 const frame=q.sub(wall/2,0)
 slatted(frame,l,wall,4,.155,2.981,32,[0x4c6264,0x4b5959],true)
 slatted(frame,l,wall,4,3.185,6.172,36,[0x586966,0x566868],true)
 nameplate(q.sub(1.333,.369,0,.47),l,.596)
 const deck=7.489,step=9.836,foot=15.41
 q.box((deck+step)*.5,3.082,.746,step-deck,.204,1.499,steel,M.METAL,63)
 const tube=(u,h,z,x,H,Z,r=.024)=>q.pipe([u,h,z],[x,H,Z],r,aluminum,M.METAL,r,l===2?6:4,false)
 for(let z of [.084,1.434]){
  q.beam([step,3.084,z],[foot,.102,z],.085,.194,0x848782,M.METAL)
  tube(step,4.117,z,foot,1.141,z)
 }
 tube(deck,4.117,1.434,step,4.117,1.434)
 if(!l)return
 const entryLevel=q.sub(8.296,.072,0,3.019)
 service(entryLevel,l,0,0,0xb6b6a9,1.122,2.285)
 for(let p of [deck,step]){
  tube(p,3.132,1.435,p,4.117,1.435,.031)
  tube(p,.166,1.435,p,3.06,1.435,.041)
 }
 tube(deck,4.117,1.434,deck,4.117,.017)
 for(let i=0;i<17;i++){
  const x=step+(foot-step)*(i+.5)/17,h=3.179-3.029*(i+1)/17
  q.box(x,h-.049,.758,.354,.099,1.397,0x94918a,M.METAL,63)
  if(i%4===0)for(let z of [.084,1.434])tube(x,h-.078,z,x,h+1.045,z)
 }
 for(let drop of [.362,.728]){
  tube(deck,4.117-drop,1.434,step,4.117-drop,1.434,.014)
  tube(deck,4.117-drop,1.434,deck,4.117-drop,.017,.014)
  for(let z of [.084,1.434])tube(step,4.117-drop,z,foot,1.141-drop,z,.014)
 }
}
function office(f,l){
 const shell=f.sub(center,mid),edge=2.998,top=6.197
 shell.box(0,3.086,0,b-a,.199,end-z,ivory,M.CONCRETE,63)
 shell.box(0,6.219,0,b-a+.051,.188,end-z+.023,ivory,M.CONCRETE,63)
 shell.flat(0,6.317,0,b-a-.187,end-z-.196,0xaca9a0,M.ROOF)
 const front=f.sub(right,mid,-pi/2),rear=f.sub(left,mid,pi/2)
 const pale=[0x7f8b90,0x65747b,0x687978],green=[0x5b6f71,0x516772,0x475c68]
 const A=d/2
 const wrap=(q,w,n,key)=>{
  slatted(q,l,w,n,.163,edge,key,pale,true)
  slatted(q,l,w,n,3.192,top,key+1,green,true)
 }
 northEnd(f,l)
 wrap(f.sub(center,south),w,12,13)
 for(let s of [-1,1]){
  const u=s<0?-A:3.973,v=s<0?-3.973:A
  slatted(rear.sub((u+v)/2,0),l,v-u,14,.164,edge,s<0?911:112,pale,true)
  slatted(rear.sub((u+v)/2,0),l,v-u,14,3.188,top,s<0?511:447,pale,true)
 }
 rear.box(0,3.162,-.085,8.029,6.131,.272,ivory,M.STUCCO,13)
 if(l){
  service(rear,l,1.971,.067,0x838985,1.062)
  service(rear,l,.774,.069,0x838985,1.063)
  rear.front(-.966,1.431,.058,1.332,.763,beige,M.METAL)
  sign(rear,-.966,1.448,.067,1.028,.359,'2390',sash,'Sans',610,5)
 }
 slatted(front.sub(-A*.6667,0),l,A*2/3,12,3.196,top,669,green,true)
 slatted(front.sub(A*.6667,0),l,A*2/3,12,3.196,top,713,pale,true)
 glassOffice(front,l,-A/3,A/3,6,3.195,6.103)
 slatted(front.sub(-A*.698,0),l,A*.605,11,.164,edge,986,pale,true)
 slatted(front.sub(A*.646,0),l,A*.716,13,.164,edge,607,pale,true)
 branch(front,l,-A*.395,A*.288)
 nameplate(front.sub(A-1.317,.341,0,.473),l,.594)
 if(l){
  const vault=front.sub(15.186,0)
  vault.box(0,1.487,-.028,2.891,2.789,.176,ivory,M.STUCCO,13)
  vault.front(0,1.637,.073,2.217,2.553,0x555e62,M.WINDOW)
  entry(vault,0,.084,2.192,2.913,aluminum,l,'2390',true,2.429,.164)
  for(let x of [-A-.031,-A*.718,-A*.395,A*.288,A*.646,A+.031])
   front.box(x,1.578,.097,.171,2.873,.238,ivory,M.CONCRETE,13)
 }
 units(f,l,6.291,[[-225.121,-50.318,1.279,3.157,.738],[-226.084,-34.499,1.511,1.363,1.644],
  [-220.821,-32.853,4.284,3.717,.763],[-224.743,-28.771,1.913,2.208,1.138],[-227.461,-17.873,1.453,2.674,.67]])
}
function draw(f,l){office(f,l);landscape(f,l)}
function walls(f,g){
 solids(g,f,[[left,right,north,south],[-231.891,-223.933,north-1.482,north+.072]])
 landscape(f,0,g)
}
export const credit={...site(44644,draw,walls,pavement),extra:stalls.add}
