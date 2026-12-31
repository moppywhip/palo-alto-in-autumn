// Ash corner at Hotel California, including the narrow single entrance
// below the sign, the clipped retail door and the open arc on Ash.
import {M,pi,cos,sin} from './palette.js'
import {bounds} from './mesh.js'
import {sign} from './atlas.js'
import {cal,hotelFront as street,hotelWest as x,hotelEast as X} from './calBirchPlan.js'
import {ring,pavement,span} from './willowApproachCraft.js'
import {hood} from './calBirchHoods.js'
import {site,panel,edge,sash,serviceDoor,ventilator,dark,ink,paper,metal} from './calBirchJoinery.js'

const back=39.699,width=X-x,depth=back-street
const buff=0xf0ddba,warm=0xe7cfa4,seal=0x432d26,green=0x22503e,red=0x833a30
const H=7.297,hi=7.832,corner=7.269,wing=6.746
const A=x+3.764,B=street+2.991
const outline=[x,B,A,street,X,street,X,back,x,back]
const porch=pavement(),empty=cal(null)
porch.put(empty,[x-.241,street-.27,A+.464,street-.27,A+.413,street+.397,
 x+.174,B+.357,x-.241,B+.326],.151,0xaa9674,M.AGGREGATE)
porch.put(empty,[x-.697,B+.368,x+.08,B+.368,x+.08,back+.041,x-.697,back+.041],.144,0xb2a386,M.CONCRETE)
function walls(g,f){
 g.poly(ring(f,outline))
 g.post(f,x+.337,street+.327,.325)
}
function pair(p,l,x,y,air,shade){
 for(let s of [-1,1]){
  const u=x+.739*s
  p.front(u,y,.003,1.209,1.366,0x786146,M.STONE)
  p.front(u,y,.008,1.158,1.267,seal,M.METAL)
  p.front(u,y+.013,.014,1.074,1.165,shade+(s===1?0x0a0807:0),M.WINDOW)
  p.box(u,y-.691,.048,1.329,.076,.183,0xd8bb8e,M.STONE,61)
  if(l){
   p.box(u,y,.037,.043,1.228,.054,seal,M.METAL,13)
   p.box(u,y+.229,.044,1.132,.043,.066,seal,M.METAL,51)
   if(s<0&&x>7)p.front(u-.039,y+.24,.023,.958,.569,0xa19a86,M.FABRIC)
  }
  if(s===1&&air||s===-1&&air===2){
   p.box(u,y-1.073,.061,.652,.442,.174,0xbbaa92,M.METAL,61)
   p.front(u,y-1.074,.152,.599,.384,0x695340,M.METAL)
   if(l)for(let i=0;i<6;i++)p.box(u,y-1.224+i*.062,.169,.57,.021,.038,0x9c8265,M.METAL,49)
  }
 }
 hood(p,l,x,5.678,1.913,.822,.854,3)
}
function parapet(p,l,w,high,reverse){
 const t=reverse?w-high:high
 for(let [a,b,h]of reverse?[[0,t,H],[t,w,hi]]:[[0,t,hi],[t,w,H]]){
  panel(p,a,b,3.215,h,0,buff)
  let k=h===hi?.384:.298
  p.box((a+b)/2,h-k+.023,.083,b-a,.147,.156,0xd4ba91,M.STUCCO,49)
  p.box((a+b)/2,h-k-.079,.092,b-a,.044,.156,0x967355,M.STUCCO,49)
  p.box((a+b)/2,h-.013,.061,b-a,.072,.112,warm,M.STUCCO,49)
  if(h!==hi)continue
  const u=(a+b)*.5
  sign(p,u,h-.951,.014,5.908,.468,'HOTEL CALIFORNIA',green,'Serif',700,1)
  for(let y of [h-.611,h-1.237])p.front(u,y,.016,6.206,.037,green,M.MATTE)
  if(!l)continue
  for(let s of [-1,1]){
   let x=u+s*1.814
   p.pole(x,-.048,h+.009,.246,.021,dark,M.METAL,.021,5)
   p.pole(x,-.048,h+.243,.147,.066,metal,M.METAL,.008,6)
  }
 }
}
function streetSide(p,l){
 const u=width-corner
 const base={fill:warm,sill:.241,head:3.228,transom:2.476,frame:0x39342e,blind:0x9b9a90,coating:.449}
 for(let [a,A]of [[0,.717],[6.948,8.185],[14.262,u+.235],[width-3.989,width-3.734]])
  panel(p,a,A,.047,3.215,0,buff)
 for(let [u,U,d]of [[.717,6.948,.127],[8.185,14.262,.135],[15.982,width-3.989,.049]]){
  edge(p,u,0,u,-d,.137,3.22,warm)
  edge(p,U,-d,U,0,.137,3.22,warm)
  p.box((u+U)/2,3.257,-d*.5,U-u,.098,d,warm,M.STUCCO,32)
 }
 sash(p.sub(0,-.126),l,[.739,1.929,3.199,4.206,5.559,6.937],{...base,doors:[2],num:381})
 sash(p.sub(0,-.132),l,[8.201,9.688,10.691,11.772,12.938,14.249],{...base,doors:[1,2],num:393})
 sash(p.sub(0,-.045),l,[u+.246,17.144,18.228,width-3.959],{...base,blind:0xb2a88d})
 // The application notice is deliberately a paper insert. The coffee
 // counter is announced but there is no confirmed as-built elevation.
 p.front(12.354,1.63,-.087,.771,1.101,0xf2e9d8,M.MATTE)
 sign(p,12.354,1.742,-.079,.671,.179,'AMBIA',0x743826,'Serif',680,3)
 sign(p,12.354,1.533,-.075,.553,.081,'COFFEE',0x743826,'Sans',570,4)
 if(l)for(let y of [1.358,1.291])p.front(12.354,y,-.081,.512,.018,0x635c52)
 parapet(p,l,width,corner,true)
 for(let [a,h]of [[4.214,2],[11.792,1],[19.586,1]])pair(p,l,a,5.331,h,a<8?0x4c4540:0x665f58)
 hood(p,l,8.071,2.696,13.181,1.298,.938,14)
 hood(p,l,(u+width)*.5+.966,2.646,corner-1.932,1.882,1.282,5,3)
}
// Sliding wood windows over a brick sill, a red crossbuck service door
// and coat of exposed steel where the green shade has been removed.
function grooming(p,l){
 for(let u of [8.965,12.061,17.974]){
  p.front(u,1.604,.014,2.082,1.957,seal,M.PLANK)
  p.front(u,1.633,.024,1.919,1.771,0xc5bdab,M.WINDOW)
  p.box(u,.582,.047,2.161,.081,.181,0x765540,M.STONE,61)
  p.box(u,.338,.011,2.19,.46,.191,0x904f3d,M.BRICK,61)
  if(l){
   for(let i=1;i<4;i++){
    p.front(u-.96+i*.48,1.633,.028,.031,1.783,seal)
    p.front(u,1.633+(i-2)*.448,.033,1.932,.031,seal)
   }
   p.front(u+.277,1.056,.045,.695,.501,0x817565)
   p.front(u+.277,1.057,.049,.562,.406,0xc2af94)
  }
 }
 serviceDoor(p,l,15.198,.156,.946,2.257,red,true)
 if(l){
  p.front(15.194,1.894,.118,.032,.601,seal)
  p.front(15.195,1.901,.124,.589,.022,seal)
  for(let s of [-1,1])p.beam([15.198+s*.379,.409,.122+.011*s],[15.198-s*.379,1.246,.122+.011*s],.087,.042,0xa75243,M.PLANK)
  p.front(15.235,.346,.129,.317,.058,ink,M.METAL)
 }
 sign(p,14.119,2.268,.023,.939,.142,'Alexander’s',0x603d2d,'Serif',620,0,false,true)
 sign(p,14.116,2.126,.024,.893,.078,'GROOMING',seal,'Sans',630,2)
 hood(p,l,13.679,2.823,11.069,1.055,.921,14,1)
}
function ashSide(p,l){
 panel(p,2.965,depth,.033,3.215,0,0xe9d4ae)
 // Glass returns along the clipped corner as far as the former cleaners.
 p.front(4.739,1.675,.011,3.514,2.991,dark,M.METAL)
 for(let u of [3.63,4.793,5.944])p.front(u,1.71,.019,1.094,2.802,0x989990,M.WINDOW)
 sign(p,6.924,2.241,.023,1.663,.131,'California CLEANERS',seal,'Serif',560)
 parapet(p,l,depth,wing,false)
 for(let [a,h]of [[3.067,0],[9.511,0],[15.941,0],[22.992,0]])pair(p,l,a,5.329,h,a>14?0x49433c:0x514d4a)
 hood(p,l,2.649,2.646,5.298,1.882,1.282,5)
 grooming(p,l)
 serviceDoor(p,l,19.804,.148,1.416,2.475,seal,true)
 const turn=p.sub(19.814,.014,0,2.659)
 for(let i=0;i<15;i++){
  const t=-pi*.5+i*pi/15,T=t+pi/15
  let a=turn.p(Math.sin(t)*.925,Math.cos(t)*.978,0)
  let b=turn.p(Math.sin(T)*.925,Math.cos(T)*.978,0)
  turn.b.tri(turn.p(0,0,0),b,a,i%2?0x655745:0x685b45,M.WINDOW)
  if(l)turn.pipe([sin(t)*.934,cos(t)*.992,.042],[sin(T)*.934,cos(T)*.992,.042],.033,seal,M.METAL,.033,6,false)
 }
 if(l)for(let i=-2;i<=2;i++)turn.front(i*.313,.312,.035,.037,.623,0xcebb9a)
 sign(p,19.812,2.864,.087,.653,.204,'2431',paper,'Serif',620,3)
 hood(p,l,19.862,2.737,1.132,.863,.957,2,1)
 serviceDoor(p,l,24.287,.152,.981,2.321,0x1d4636,true)
 p.front(22.694,1.614,.029,1.612,1.697,seal,M.METAL)
 p.front(22.695,1.621,.038,1.49,1.573,0x919581,M.WINDOW)
 p.front(22.697,1.611,.051,.042,1.554,dark)
 if(l){
  p.front(22.716,1.811,.062,1.271,.588,0x254937)
  sign(p,22.717,1.918,.066,.981,.164,'Simply',0xffeac8,'Serif',550,1,false,true)
  sign(p,22.716,1.715,.068,1.123,.132,'SANDWICHES',0xffefd5,'Sans',630,1)
 }
 hood(p,l,22.388,2.865,3.734,1.068,.896,5,2)
 p.pole(25.183,.099,.149,6.921,.063,0xc6af8a,M.METAL,.068,7)
}
function roof(f,l){
 // The second floor wraps around a rectangular light well. Four lower
 // roof pieces leave a real hole and the inner returns enclose a court.
 const a=17.165,b=23.978,A=23.662,B=31.874,y=6.524
 const tile=(x,z,X,Z,Y)=>f.flat((x+X)/2,Y,(z+Z)/2,X-x,Z-z,0xc8b8a2,M.TIN)
 tile(x,street,X,b,y)
 tile(x,b,a,B,y)
 tile(A,b,X,B,y)
 tile(x,B,X,back,y)
 tile(a,b,A,B,3.614)
 let pts=[[a,b],[A,b],[A,B],[a,B]]
 for(let i=0;i<4;i++){
  const q=edge(f,...pts[i],...pts[(i+1)%4],3.584,y+.162,buff)
  for(let x of [-1.381,1.381]){
   q.front(x,5.146,.016,1.354,1.416,seal)
   q.front(x,5.153,.024,1.233,1.237,0x636668,M.WINDOW)
   if(l)q.front(x,5.227,.048,.032,1.213,metal,M.METAL)
  }
 }
 for(let [u,v]of [[23.745,36.169],[29.837,34.444],[28.772,25.153],[17.619,18.683]])ventilator(f,l,u,y,v,1.119,1.092,.499)
}
function draw(b,r,l){
 const f=cal(b),front=f.sub(X,street,pi),side=f.sub(x,street,pi/2)
 porch.draw(b)
 const bevel=span(f,A,street,x,B)
 sash(bevel,l,[-bevel.len/2+.039,-1.166,-.181,.907,bevel.len/2-.061],{sill:.199,transom:2.531,head:3.223,frame:dark,doors:[1,2],num:395,blind:0xa5a193,fill:buff})
 f.pole(x+.337,street+.327,.155,3.078,.319,0xeacfa8,M.STUCCO,.321,16)
 f.pole(x+.337,street+.327,.149,.143,.339,0xb79268,M.STONE,.342,14)
 f.b.tri(f.p(x,3.218,street),f.p(A,3.218,street),f.p(x,3.218,B),0xdec098,M.STUCCO)
 streetSide(front,l)
 ashSide(side,l)
 edge(f,X,back,X,street,.012,H,0xdbc09d)
 edge(f,x,back,X,back,.016,H,0xd8b98f)
 roof(f,l)
}
export const hotel=site(44744,draw,walls,porch.grade,bounds(porch.slabs.flatMap(t=>t.points)))
