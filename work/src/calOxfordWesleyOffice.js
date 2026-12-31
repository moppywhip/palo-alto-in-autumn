// The narrow pink wing runs along Sedro at an angle to the ridge of
// the hall. Two thin landings on the College side overlook the parking.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {span,perimeter,facet} from './willowApproachCraft.js'
import {pane,downpipe,service} from './calAshMasonry.js'
import {glazing} from './display.js'
import {outline} from './calAshPlan.js'

const pink=0xdbb6a4,plum=0x99564c,slate=0x625955,white=0xede2ce
const glass=0x49575e,grey=0x8a8a80,iron=0x605550
const porch=3.063
function rail(q,x,y,X,Y,z,l){
 const a=[x,y,z],b=[X,Y,z]
 q.pipe(a,b,.032,white,M.METAL,.032,6)
 q.pipe([x,y-.823,z],[X,Y-.823,z],.021,grey,M.METAL,.021,5)
 for(let i=0,n=Math.ceil(Math.abs(X-x)/(l===2?.13:.333));i<=n;i++){
  const u=x+(X-x)*i/n,h=y+(Y-y)*i/n
  q.box(u,h-.443,z,.021,.888,.029,white,M.METAL,15)
 }
}
function stair(q,l){
 // Two flights turn here onto a halfway landing. The flights
 // show their open risers, outer stringers and delicately spaced bars.
 const steel=0xb9aea2
 q.box(.354,porch-.082,1.782,.851,.164,1.282,pink,M.CONCRETE)
 q.box(3.201,1.551,1.166,1.089,.16,2.386,pink,M.CONCRETE)
 for(let x of [.107,.694,2.783,3.642]){
  q.box(x,x<1?1.51:.778,1.287,.094,x<1?2.996:1.564,.088,grey,M.METAL,15)
 }
 rail(q,.071,porch+.894,.761,porch+.894,2.404,l)
 for(let s of [1,-1]){
  const n=8,z=s>0?1.818:.634
  const a=s>0?.658:2.671,d=(s>0?2.013:-2.105)/n
  const h=s>0?porch:1.63,dh=(s>0?porch-1.63:1.63-.14)/n
  for(let i=0;i<n;i++)q.box(a+d*(i+.464),h-dh*(i+.654),z,Math.abs(d)-.018,.088,1.022,steel,M.CONCRETE)
  for(let side of [-.498,.498]){
   q.beam([a,h-.136,z+side],[a+n*d,h-dh*n-.175,z+side],.068,.168,iron,M.METAL)
   rail(q,a,h+.887,a+n*d,h-dh*n+.908,z+side,l)
  }
 }
 rail(q,2.724,2.533,3.719,2.533,2.331,l)
 rail(q.sub(3.721,0,pi/2),.119,2.541,2.32,2.541,0,l)
}
// The street elevation steps in as the site tapers. The dark face at
// Sedro is a blank fire wall with raised blocks by the lettering.
const office=[-115.31,-180.43,-122.899,-152.336,-117.094,-151.847,-111.207,-155.539,
 -111.226,-170.894,-108.927,-170.894,-108.927,-180.472]
function front(f,l){
 const q=f.sub(-112.152,-180.462,pi)
 for(let k of [-1,1]){
  for(let y of [1.498,4.618])shade(q,l,k*1.465,y,.061,2.509,2.451,k<0?0x837567:0xaa9c86,.16)
  q.box(k*1.461,3.125,.111,2.977,.667,.267,0x744e47,M.PLANK)
 }
 q.box(0,3.182,.129,.325,6.251,.298,0x754e47,M.PLANK)
 q.box(0,6.197,.225,6.579,.181,.69,white,M.PLANK)
 const s=span(f,-115.31,-180.43,-122.899,-152.336)
 s.box(0,6.52,.004,s.len,.811,.233,pink,M.STUCCO,29)
 s.box(0,6.95,.017,s.len+.042,.074,.299,grey,M.METAL,31)
 const a=s.sub(1.967-s.len/2,.014)
 for(let row=1;row<11;row++){
  if(row===5||row===6)continue
  for(let x of [-.49,.49])a.box(x,row*.624,.061,.429,.134,.101,0xd6aea1,M.STUCCO)
 }
 if(l){
  sign(a,0,3.429,.107,1.847,.19,'WESLEY UNITED',iron,'Sans',750)
  sign(a,0,3.161,.107,2.124,.21,'METHODIST CHURCH',iron,'Sans',745)
 }
 const end=f.sub(-108.922,-175.651,-pi/2)
 shade(end,l,-2.876,1.614,.016,2.648,2.289,0xcab69d,.17)
 shade(end,l,2.462,1.708,.037,3.417,2.092,0xcab69d,.17)
 end.box(0,4.615,.294,9.327,2.762,.535,pink,M.STUCCO)
 for(let x of [-2.453,2.379])shade(end,l,x,4.646,.593,3.494,1.841,0xcab69d,.17)
 end.box(0,6.163,.328,9.714,.278,.884,white,M.PLANK)
 downpipe(end,l,4.465,6.099,.692,plum)
}
// Public side of the private offices. The patterned vertical blinds
// sit in a shallow reveal, separate from the glass and the exterior sill.
function shade(f,l,x,y,z,w,h,cloth,t=.148){
 const q=f.sub(x,z)
 q.front(0,y,.009,w,h,0x4c4746,M.MATTE)
 for(let s of [-1,1]){
  q.box((w*.5-.038)*s,y,t*.53,.086,h,t,plum,M.METAL,29)
  q.box(0,y+s*(h*.5-.037),t*.5,w,.079,t,plum,M.METAL,15)
 }
 glazing(q,0,w-.096,y-h*.5+.076,y+h*.5-.075,3,white,l,t+.021,0,.045,.246)
 const n=l===2?12:5
 for(let i=0;i<n;i++){
  const j=i===2||i===n-3
  if(j)continue
  q.front(((i+.5)/n-.5)*w,y-.03,.028,w/n-.011,h-.142,i%3===0?0x958a78:cloth,M.FABRIC)
 }
}
function gable(f,l){
 const x=-115.958,X=-90.538,z=-155.552,Z=-140.45,V=-145.974,H=6.933
 const w=X-x,m=(x+X)*.5
 const q=f.sub(m,z,pi)
 q.box(0,2.902,(z-Z)/2,w,5.804,Z-z,pink,M.STUCCO,15)
 // The ridge of the long return is slightly off centre. Five
 // rooflights pierce its College slope, just below the ridge.
 for(let [v,E]of [[z-.259,5.763],[Z+.204,6.498]]){
  const h=(u,a)=>E+(H-E)*(a-v)/(V-v)
  facet(f,[x-.173,v,x-.173,V,X+.224,V,X+.224,v],h,slate,M.ROOF,.114,white)
  const a=v<V?z:Z,b=f.sub(m,a,a===z?pi:0)
  b.box(0,h(0,a)*.5,0,w-.009,h(0,a),.032,pink,M.STUCCO,1)
  b.box(0,h(0,v)-.068,Math.abs(v-a),w+.484,.177,.106,plum,M.PLANK)
  for(let g of [x-.172,X+.223]){
   f.beam([g,E-.071,v],[g,H-.07,V],.116,.122,plum,M.PLANK)
   const u=f.p(g,5.804,v),r=f.p(g,5.804,V),s=f.p(g,h(g,V)-.046,V),t=f.p(g,h(g,v)-.046,v)
   if((g<x)===(v<V))f.b.quad(u,r,s,t,pink,M.STUCCO)
   else f.b.quad(t,s,r,u,pink,M.STUCCO)
  }
 }
 for(let i=0;i<5;i++){
  const x=-112.531+i*5.038
  f.box(x,6.628,-146.896,1.081,.47,.855,white,M.METAL,31)
  f.box(x,6.931,-146.896,1.077,.134,.837,0xced5d5,M.GLAZE,31)
 }
 f.box(m,6.913,V,w+.482,.147,.254,slate,M.ROOF)
 for(let k=0;k<6;k++){
  const x=-10.871+3.417*k
  if(k===0||k===5){
   for(let y of [.068,2.996])service(q.sub(x,.024,0,y),l,0,.031,0x9a5448,1.678,2.284)
   q.box(x,2.975,.567,2.114,.145,1.176,0xb7957d,M.CONCRETE)
   rail(q,x-.919,3.912,x+.922,3.912,1.132,l)
   for(let s of [-1,1])q.box(x+s*.985,1.545,.988,.091,2.907,.094,white,M.PLANK,15)
  }else for(let y of [1.574,4.626]){
   pane(q,l,x,y,.054,2.609,1.765,white,glass,2,4)
   if(l)for(let i of [-1,1])q.box(x+i*.711,y,.147,.083,1.826,.118,white,M.METAL,29)
  }
 }
 const rear=f.sub(m,Z)
 for(let k=-3;k<=3;k++)for(let y of [1.647,4.915])
  pane(rear,l,k*3.498,y,.041,2.383,1.644,white,glass,1,3,true)
 for(let s of [-1,1]){
  const a=f.sub(s>0?X:x,(Z+z)*.5,-pi*s/2)
  for(let k=-1;k<=1;k++){
   if(s<0&&k<0)continue
   for(let y of [1.754,4.573])pane(a,l,k*3.584,y,.037,2.929,1.917,white,glass,1,2,true)
  }
 }
}
// Return toward the small cloister behind the sanctuary.
const stairs=f=>f.sub(-111.222,-169.823)
const link=[-122.891,-152.342,-120.347,-151.731,-120.316,-145.27,-115.61,-145.276,-115.522,-154.276]
export function officeWing(f,l,g){
 if(g){
  outline(g,f,office)
  outline(g,f,link)
  g.rect(stairs(f),1.874,1.121,3.747,2.443,.069)
  g.rect(f,-103.248,-148.011,25.421,15.187,.048)
  for(let x of [-92.37,-109.426])g.rect(f,x,-156.141,2.163,1.243,.046)
  return
 }
 perimeter(f,office,t=>t.front(0,3.093,0,t.len,6.186,pink,M.STUCCO))
 facet(f,office,()=>6.253,0x9e9586,M.ROOF,.092,white)
 perimeter(f,link,t=>t.front(0,3.101,0,t.len,6.202,pink,M.STUCCO))
 facet(f,link,()=>6.291,0xb0a18e,M.ROOF,.112,white)
 front(f,l)
 stair(stairs(f),l)
 gable(f,l)
 const tower=f.sub(-111.198,-161.617,-pi/2)
 for(let y of [1.617,4.648]){
  service(tower.sub(y<3?7.577:6.421,.021,0,y-1.591),l,0,.021,plum,1.041,2.094)
  for(let i of [1.267,4.019])pane(tower,l,i,y,.072,2.311,1.785,plum,glass,1,3)
 }
 const south=f.sub(-118.033,-145.135)
 pane(south,l,0,4.614,.073,3.909,1.631,plum,glass,1,2,true)
 service(south,l,-.991,.041,plum)
 const tail=f.sub(-120.333,-148.415,pi/2)
 pane(tail,l,.499,4.631,.035,3.883,1.695,white,glass,1,2,true)
 const edge=f.sub(-121.844,-152.062,-.051)
 pane(edge,l,.16,4.551,.084,1.848,1.728,white,glass,1,3,true)
 if(l){
  for(let k=0;k<3;k++)for(let j=0;j<11;j++)
   edge.box(-.692+.62*k+.044*j,4.594,.184,.013,1.619,.018,white,M.METAL,15)
  edge.box(.7,5.765,.114,.227,.411,.083,0xb0745c,M.METAL)
 }
}
