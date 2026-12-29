// Three-storey Cowper elevation of 499 University. Distances are north
// along Cowper from the end of the curved return (z = -17.171).
import {sign} from './atlas.js'
import {Frame,segment} from './mesh.js'
import {pi,cos,sin,M,tint,rng} from './palette.js'
import {bronze,course,archBand,pane,reveal} from './millwork.js'
import {glazing,room} from './display.js'
import {wall,vault,openings,sides,balcony} from './eastMasonry.js'
import {pots} from './garden.js'
const stone=0xdbc199,cream=0xf0dabc,lime=0xe3c599,copper=0x536354,wood=0x703d1f,
 door=0x774327,trim=0x222e2c,ash=0x4b4038,ochre=0xad8052
export const side499=b=>new Frame(b,502.996,-17.171,-pi/2)
export function cowperLimits(g){
 // The lidar-derived face stands proud of the parcel polygon. The
 // shorter wall at the rear keeps the public service lane open.
 const f=side499(null)
 g.rect(f,15.39,-.395,30.844,.882,.036)
 g.rect(f,31.937,-.376,2.557,.612,.023)
}

function plaque(q,l,side=0){
 if(side){
  q.box(0,1.734,.023,.481,.273,.071,0x966747,M.METAL)
  q.front(0,1.734,.068,.451,.249,0x514435,M.METAL)
  if(l){
   for(let s of sides)for(let a of sides)
    q.disk(s*.197,1.734+a*.098,.079,.009,.009,bronze,M.METAL,6)
   const c=0xd1b484
   sign(q,0,1.768,.076,.307,.083,'499',c,'Serif',510,6)
   sign(q,0,1.665,.076,.355,.048,'UNIVERSITY AVE',c,'Sans',510,4)
  }
 }
 // Warm inset terracotta tile below the horizontal course.
 q.box(0,.706,.003,.565,.283,.041,0x763d28,M.TILE)
 if(l)for(let x of [-.134,.134]){
  q.front(x,.706,.032,.261,.25,0x944931,M.TILE)
  q.ring(x,.706,.038,.076,.077,.019,0x793b2a,M.STONE,15,0,2*pi)
  for(let i=0;i<6;i++)q.disk(x+.042*cos(i*pi/3),.706+.042*sin(i*pi/3),.041,.023,.023,0xad5d3b,M.STONE,6)
 }
}
function transom(p,l){
 const z=.038
 // Deep rectangular opening with a separate transom and glazed
 // sidelights. The side door and the pilates studio are independent.
 const w=2.121
 for(let s of sides){
  const q=p.sub(s*.532,z)
  q.box(0,1.648,.019,1.055,2.962,.126,door,M.MAPLE)
  q.box(0,1.693,.085,.831,2.541,.069,0x66361f,M.MAPLE)
  for(let i of [-1,1]){
   q.box(i*.438,1.663,.116,.073,2.79,.052,0x855332,M.MAPLE)
   q.box(i*.386,1.656,.123,.028,2.698,.035,0x4e2e20,M.PLANK)
   q.box(0,1.666+i*1.308,.126,.837,.048,.039,0x875232,M.MAPLE)
  }
  q.box(0,.292,.109,.912,.134,.035,0x5a432e,M.METAL)
  if(!l)continue
  for(let j=0;j<6;j++){
   let x=(j-2.5)*.125
   q.box(x,1.665,.121,.119,2.526,.015,[0x85472a,0x8a4e29,0x794728][(j+2)%3],M.MAPLE)
  }
  q.pole(-s*.343,.277,1.081,1.223,.025,0xb99363,M.CHROME,.024,10)
  for(let h of [1.132,2.251])q.pipe([-s*.343,h,.135],[-s*.343,h,.282],.02,bronze,M.METAL)
  q.disk(-s*.332,1.003,.166,.041,.041,bronze,M.METAL,10)
 }
 p.box(0,3.172,.032,w,.128,.208,trim,M.METAL)
 glazing(p,0,w,3.246,4.432,2,trim,l,.042,0,.062,.447)
 for(let s of sides){
  glazing(p,s*1.539,.945,.171,4.438,1,trim,l,.052,3.211,.076,.436)
  p.box(s*1.536,.237,.061,.964,.146,.126,trim,M.METAL)
  if(!l)continue
  p.box(s*1.911,1.436,.171,.156,.318,.099,ash,M.METAL)
  p.box(s*1.911,1.536,.229,.085,.027,.016,0xaf9f80,M.METAL)
  for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++)
   p.disk(s*1.911+i*.031,1.396+k*.033,.231,.01,.01,0x8f8278,M.METAL,6)
 }
 p.box(0,.173,.416,2.349,.023,1.114,0x595046,M.FABRIC)
 p.box(0,.179,.053,2.148,.038,.216,bronze,M.METAL)
 // Suspended globe, dark oak lining and the lit passage. No shop graphics.
 room(p,4.081,4.533,6.083,0xd7c6ad,0xba9d75,0xe5c99d,.155)
 for(let s of sides){
  const t=p.sub(s*1.986,-2.857,s*pi/2)
  t.box(0,.692,0,5.659,1.064,.096,wood,M.MAPLE)
  t.box(0,1.253,.053,5.637,.073,.103,ochre,M.MAPLE)
  for(let h of [2.711,4.914]){
   const q=p.sub(s*1.891,-h,s*pi/2)
   q.box(0,1.428,0,1.398,2.513,.155,ash,M.PLANK)
   q.box(0,1.449,.084,1.247,2.372,.092,0x754527,M.MAPLE)
   q.box(.521,1.197,.181,.066,.267,.044,bronze,M.METAL)
   if(l)q.box(.413,1.291,.236,.178,.035,.057,bronze,M.CHROME)
  }
  if(l)pots(p,1.542*s,-1.082,rng(1977+s),l,1.326,0,.163)
 }
 p.box(0,2.149,-5.981,3.954,4.072,.177,0xb99f80,M.EGGSHELL)
 for(let j of [-1,1]){
  p.box(j*.447,1.403,-5.876,.877,2.467,.086,0x847d6f,M.METAL)
  p.box(j*.942,1.437,-5.781,.086,2.522,.108,0x554b3c,M.METAL)
 }
 p.box(0,2.676,-5.779,1.972,.121,.118,0x554b3c,M.METAL)
 if(l)for(let D of [1.368,3.146,4.88]){
  p.pole(0,-D,3.273,1.264,.015,bronze,M.METAL)
  p.pole(0,-D,3.301,.075,.174,bronze,M.METAL,.054,12)
  p.ball(0,3.176,-D,.183,0xffdfb1,M.GLOW,.187,.186,11)
 }
}
function entrance(f,l){
 const u=15.979,w=4.052
 const p=reveal(f,u,w,.163,4.514,.89,stone)
 transom(p,l)
 for(let s of sides){
  const q=f.sub(u+s*2.105,0)
  q.box(0,2.36,.049,.247,4.548,.35,stone,M.TRAVERTINE)
  course(q,0,.327,-.079,.41,stone,[[0,.302,.34],[.22,.108,.392],[.369,.201,.311]])
  course(q,0,4.353,-.088,.393,stone,[[0,.116,.311],[.094,.064,.361],[.176,.092,.42]])
  plaque(f.sub(s<0?13.502:18.594,.009),l,s)
 }
 // Continuous semicircular fanlight ring, including radial joints
 // and an inner semicircle of bronze mullions above the stone belt.
 const y=5.437,w2=4.382,r=w2*.5
 f.box(u,4.81,-.017,w2+.378,.566,.588,stone,M.TRAVERTINE)
 course(f,u,4.587,.08,w2+.623,cream,[[0,.076,.302],[.454,.116,.31],[.562,.079,.413]])
 const v=vault(f,l,u,w2,5.11,y,r,9.933,.376,lime,M.STUCCO,0xceb186,.267)
 v.arch(0,5.102,.004,w2,.335+r,0x778781,M.WINDOW,23)
 v.box(0,5.211,.023,w2,.087,.101,trim,M.METAL)
 v.box(0,y,.047,w2,.096,.133,trim,M.METAL)
 archBand(f,u,y,.168,w2+.384,r+.192,.098,stone,M.TRAVERTINE,l,26,stone)
 v.ring(0,y,.074,r-.062,r-.062,.068,trim,M.METAL,24)
 v.ring(0,y,.092,1.284,1.284,.047,trim,M.METAL,21)
 for(let j=1;j<6;j++){
  let a=pi*j/6
  v.beam([0,y,.076],[r*cos(a),y+r*sin(a),.076],.067,.043,trim,M.METAL)
 }
 if(l){
  const q=f.sub(u,.113)
  q.box(0,7.826,.071,.224,.537,.283,cream,M.TRAVERTINE)
  for(let j=0;j<19;j++){
   let a=pi*j/18
   q.beam([2.224*cos(a),y+2.224*sin(a),.019],[2.526*cos(a),y+2.526*sin(a),.019],.016,.02,ochre,M.STONE)
  }
 }
}

function diamonds(q,w,l){
 // Earthenware diamonds in a sand-coloured field, clipped at each edge.
 q.front(0,.724,.009,w,.612,0xe4c590,M.TILE)
 q.box(0,1.044,.052,w+.091,.087,.169,cream,M.TRAVERTINE)
 q.box(0,.397,.032,w+.039,.068,.143,stone,M.TRAVERTINE)
 if(!l)return
 const n=Math.round(w/.212),d=w/n,h=.191
 for(let j=0;j<3;j++){
  const y=.536+j*h
  for(let i=0;i<n-j%2;i++){
   let x=((i+.5+j%2/2)/n-.5)*w
   let r=j%2===1?.461:.418
   const diamond=(z,R,c)=>q.b.quad(q.p(x-R*d,y,z),q.p(x,y-h*R,z),q.p(x+d*R,y,z),q.p(x,y+h*R,z),c,M.TILE,[-q.v,0,q.u])
   diamond(.018,r,[0x853e2b,0x686856,0xa75631,0xae6d3e][(i+j*3)%4])
   if(l===2)diamond(.025,r*.51,0xf1d298)
  }
 }
}

function clerestory(q,l,w,h,r,n,z=.036){
 const H=x=>r*Math.sqrt(Math.max(0,1-4*x*x/(w*w)))
 for(let j=0;j<22;j++){
  let u=Math.cos(j*pi/22)*w*.5,v=Math.cos((j+1)*pi/22)*w*.5
  q.b.quad(q.p(v,h,z),q.p(u,h,z),q.p(u,h+H(u),z),q.p(v,h+H(v),z),0x737464,M.WINDOW,[-q.v,0,q.u])
 }
 q.ring(0,h,z+.068,w/2-.063,r-.049,.072,trim,M.METAL,22)
 for(let j=1;j<n;j++){
  const x=(j/n-.5)*w
  q.box(x,h+H(x)/2,z+.044,.067,H(x)+.019,.121,trim,M.METAL)
 }
 q.box(0,h,z+.069,w,.089,.14,trim,M.METAL)
}
function archWindow(f,l,a,b,low,wide){
 const u=(a+b)*.5,w=b-a,base=low?.145:1.081,h=3.622,r=wide?.755:.732
 wall(f,a,b,0,base,lime)
 const q=vault(f,l,u,w,base,h,r,4.513,low?.763:.451,lime,M.STUCCO,stone,.108)
 const n=wide?6:3
 clerestory(q,l,w,h,r,n)
 if(!low)diamonds(f.sub(u,0),w,l)
 if(a===2.093)glazing(q,0,w,base,h,n,trim,l,.012,2.533,.081,.48)
 else if(!l)pane(q,0,w,base,h,n,trim,23,0,0,2.567,.098,0x646354)
 else{
  // Fabric-backed glass in the garage doors and roller shades behind
  // the office windows. Dark clerestory remains visible over the screen.
  glazing(q,0,w,base,h,n,trim,l,.006,2.533,low?.138:.083,.608)
  room(q,w,3.92,4.566,0xb69c7b,0x807260,0x514637,base)
  for(let k=0;k<n;k++){
   let x=w*((k+.5)/n-.5),d=w/n,top=low?2.437:3.539
   const r=q.sub(x,-.058)
   r.box(0,top,-.187,d-.071,.098,.111,ash,M.METAL)
   const bottom=low?.317:1.128
   r.front(0,(bottom+top)/2,-.177,d-.056,top-bottom,low?0x978c72:0x827b68,M.FABRIC)
   r.box(0,bottom,-.19,d-.098,.039,.044,ash,M.METAL)
   if(low){
    r.box(0,.274,.088,d,.22,.095,trim,M.METAL)
    for(let s of sides)r.box(s*(d/2-.081),1.362,.084,.054,2.276,.112,trim,M.METAL)
    r.box(0,2.412,.093,d,.138,.096,trim,M.METAL)
    for(let y of [.48,1.375,2.188]){
     r.box(d/2-.044,y,.156,.072,.157,.022,bronze,M.METAL)
     r.pole(d/2,.177,y-.077,.155,.018,0x7d7958,M.METAL)
    }
   }
  }
  for(let i=0;i<3;i++){
   q.box(0,3.492,-1.063-i*1.321,w-.032,.112,.281,ash,M.METAL)
   q.box(0,3.428,-1.06-i*1.321,1.326,.044,.141,0xd3c4a7,M.GLOW)
  }
 }
 if(low)q.box(0,.164,.287,w,.038,.334,bronze,M.METAL)
}
function bowWindow(q,l){
 // Nine-sided projecting metal bay with a formed concave copper hood.
 const n=9,base=9.427,peak=12.219,w=4.861
 const p=(j,y,r=.573,d=0)=>q.p((j/n-.5)*w,y,r*Math.sin(pi*j/n)+d)
 for(let j=0;j<n;j++){
  const a=p(j,0),b=p(j+1,0)
  const f=segment(q.b,a[0],a[2],b[0],b[2]),u=f.len
  f.front(0,(base+peak)/2,0,u+.01,peak-base,0x7f8175,M.WINDOW)
  if(l&&j%3!==0)f.front(0,(peak+base)/2-.118,.013,u-.061,1.853,0x968d75,M.BLINDS)
  f.box(-u/2,(peak+base)/2,.034,j%3===0?.081:.048,peak-base,.094,trim,M.METAL)
  for(let y of [base,11.674,peak])f.box(0,y,.042,u+.019,.066,.101,trim,M.METAL)
  course(f,0,base,-.133,u+.014,stone,[[-.081,.145,.366],[-.186,.093,.31],[-.296,.119,.242],[-.437,.149,.157]])
  q.b.quad(p(j,base-.418),p(j+1,base-.418),p(j+1,base-.418,0,-.072),p(j,base-.418,0,-.072),stone,M.TRAVERTINE,[0,-1,0])
  let h=i=>.246+.841*sin(pi*i/n)
  const cap=(k,t)=>p(k,peak+h(k)*t,.733*(1-t)*(1-t),.132-.152*t)
  for(let t=0;t<4;t++){
   let a=t/4,b=(t+1)/4
   q.b.quad(cap(j,a),cap(j+1,a),cap(j+1,b),cap(j,b),tint(copper,1+j%3*.061),M.METAL)
   if(l)q.b.tube(cap(j,a),cap(j,b),.021,.024,trim,M.METAL,5)
  }
  q.b.tube(cap(j,1),cap(j+1,1),.044,.039,trim,M.METAL,6)
  q.b.tube(cap(j,0),cap(j+1,0),.082,.082,trim,M.METAL,7)
 }
 q.box(w/2,(peak+base)/2,.033,.082,peak-base,.093,trim,M.METAL)
}
function crest(q,l,y){
 const opening=0x64513b
 q.ring(0,y,.017,.394,.637,.102,ochre,M.TRAVERTINE,22,0,pi*2)
 q.disk(0,y,.012,.393,.637,stone,M.TRAVERTINE,22)
 q.disk(0,y+.063,.061,.178,.211,opening,M.METAL,18)
 q.ring(0,y+.063,.071,.177,.214,.069,cream,M.STONE,18,0,pi*2)
 for(let s of sides){
  q.box(s*.387,y,.048,.082,.913,.111,stone,M.TRAVERTINE)
  if(l)for(let k of sides){
   q.disk(s*.306,y+k*.421,.093,.125,.111,ochre,M.STONE,13)
   q.ring(s*.306,y+k*.421,.127,.063,.061,.041,cream,M.STONE,12,0,pi*2)
  }
 }
 q.box(0,y+.624,.113,.986,.078,.203,stone,M.STONE)
 q.box(0,y+.689,.125,.901,.062,.24,cream,M.STONE)
 if(l)for(let s of [-1,0,1])q.box(.111*s,y-.298,.076,.056,.153,.082,ochre,M.STONE)
}

function french(q,l,w){
 balcony(q,l,0,5.237,w,1.061,trim,.944)
 if(!l)return
 for(let i=0;i<7;i++){
  let p=q.sub(w*(i/7-.418),0)
  p.box(0,5.102,.555,.141,.175,1.141,wood,M.PLANK)
  p.beam([0,4.784,.049],[0,5.071,.809],.117,.102,wood,M.PLANK)
 }
 for(let i=0;i<23;i++){
  let x=w*((i+.5)/23-.5)
  q.box(x,5.226,.514,w/23-.012,.073,1.122,tint(ochre,.968+i%3*.038),M.MAPLE)
  if(l===2){
   q.ring(x,5.901,1.086,.069,.104,.016,trim,M.METAL,9,0,2*pi)
   q.disk(x,5.719,1.079,.031,.073,trim,M.METAL,6)
  }
 }
}
function upper(f,l,pediment,lintel){
 const cuts=[[1.679,4.551,5.301,8.442],[5.701,8.648,5.301,8.442],[10.791,12.64,5.908,8.171],
 [19.419,21.339,5.911,8.146],[23.719,26.412,5.301,8.411],[27.237,29.689,5.301,8.411]]
 function office(v,k){
  pane(v,0,v.w,v.s,v.h,v.w>2?3:2,trim,23,l,.023,v.h-.672,.069,k%3?0x7f857e:0x8d9184)
  v.box(0,v.s-.069,.237,v.w+.163,.114,.251,stone,M.TRAVERTINE)
 }
 for(let p of openings(f,13.788,4.513,9.143,lime,M.STUCCO,cuts.slice(0,3),.233))office(p,0)
 for(let p of openings(f.sub(18.17,0),12.691,4.513,9.143,lime,M.STUCCO,cuts.slice(3).map(([a,b,y,Y])=>[a-18.17,b-18.17,y,Y]),.233))office(p,1)
 french(f.sub(5.163,0),l,7.276)
 french(f.sub(26.716,0),l,6.369)
 for(let [x,w] of [[.889,8.539],[22.363,8.498]]){
  const q=f.sub(x,0)
  wall(q,0,w,9.143,13.692,lime)
  pediment(q,w,l)
  crest(q.sub(w*.5,0),l,14.539)
  if(x>10){
   bowWindow(q.sub(w*.5,.014),l)
  }else for(let u of [2.259,6.319]){
   // Two arched windows in the south gable.
   const v=q.sub(u,.068)
   v.arch(0,9.658,-.048,2.967,2.748,stone,M.STONE,16)
   v.arch(0,9.799,-.036,2.694,2.454,0x828178,M.WINDOW,18)
   v.ring(0,10.906,.014,1.341,1.341,.077,trim,M.METAL,20)
   for(let i of [-1,0,1])v.box(i*1.314,10.357,.019,.061,1.172,.084,trim,M.METAL)
   v.box(0,10.972,.027,2.677,.066,.081,trim,M.METAL)
   v.box(0,9.751,.039,2.991,.119,.184,cream,M.TRAVERTINE)
  }
 }
 // Inset loggia behind the parapet and the arched central roof.
 const w=12.935,q=f.sub(9.428,-2.153)
 for(let [a,b] of [[9.428,13.788],[18.17,22.363]])wall(f,a,b,9.143,9.933,lime)
 course(f,15.896,9.932,-.081,w+.031,stone,[[-.631,.109,.279],[.015,.079,.261],[.087,.051,.321]])
 f.box(15.896,9.393,-1.141,w,1.086,2.25,lime,M.STUCCO,16)
 if(l)for(let j=0;j<93;j++){
  let p=f.sub(9.496+j*.139,0)
  p.box(0,9.639,.044,.064,.451,.119,stone,M.TRAVERTINE)
  p.box(.037,9.686,.032,.021,.389,.094,ochre,M.STONE)
 }
 for(let [a,b] of [[0,1.147],[2.562,3.273],[9.662,10.373],[11.788,w]])wall(q,a,b,9.141,12.819,lime)
 for(let [a,b,h,r] of [[1.147,2.562,11.318,.21],[3.273,9.662,11.774,.989],[10.373,11.788,11.318,.21]]){
  wall(q,a,b,9.141,9.546,lime)
  let v=vault(q,l,(a+b)/2,b-a,9.546,h,r,12.819,.248,lime)
  lintel(v,b-a,9.546,h,r,l,false)
 }
 pediment(q,w,l,true)
 for(let s of sides){
  const v=f.sub(s<0?9.428:22.363,-1.11,-s*pi/2)
  v.front(0,11.397,.01,2.246,3.682,lime,M.STUCCO)
 }
}


function service(f,l){
 // The cross gable stops before the last arch. Its end wall returns
 // three metres to a second run of offices along the service driveway.
 const p=f.sub(30.861,0,-pi/2)
 const a=openings(p,3.098,.145,13.652,lime,M.STUCCO,[[.867,2.697,5.938,8.162]],.173)
 // Only the broad window on the return. Continue the edge at the west step.
 for(let q of a)pane(q,0,q.w,q.s,q.h,q.w>1?2:1,trim,23,l,.027,q.h-.577,.063,0x788481)
 p.front(1.767,10.995,.023,1.873,2.313,0x798682,M.WINDOW)
 for(let x of [.831,1.762,2.697])p.box(x,11.012,.064,.062,2.41,.096,trim,M.METAL)
 for(let y of [9.819,11.576,12.172])p.box(1.764,y,.069,1.943,.07,.119,trim,M.METAL)
 const s=f.sub(30.862,-3.098)
 for(let [a,b,y,Y] of [[0,1.824,.14,5.143],[.136,1.824,5.143,9.431],[.136,1.824,9.431,13.987]]){
  const [v]=openings(s.sub(a,0),b-a,y,Y,lime,M.STUCCO,[[.317,b-a-.299,y+.668,Y-1.024,.144]])
  pane(v,0,v.w,v.s,v.h,v.w>2?3:1,trim,M.WINDOW,l,0,v.h-.411,.056,0x6c7567)
 }
 s.box(.968,7.14,-.183,2.079,13.915,.357,lime,M.STUCCO,30)
 const b=s.sub(1.874,0,-pi/2)
 for(let [y,Y] of [[.006,5.167],[5.167,9.313],[9.313,14.103]]){
  const a=openings(b,4.961,y,Y,lime,M.STUCCO,[[.553,4.603,y+.687,Y-1.037,.197]])
  for(let v of a)pane(v,0,v.w,v.s,v.h,4,trim,M.WINDOW,l,.002,v.h-.771,.059,0x887761)
  b.box(2.451,Y-.338,.03,4.982,.104,.154,cream,M.TRAVERTINE)
 }
 b.flat(2.441,14.11,-.962,4.989,2.129,0xafa187,M.GRAVEL)
 // Sloped parapet with the lower soffit recessed into the retaining wall.
 const Y=t=>3.612+1.326*(1-Math.sqrt(1-(t-1)*(t-1)))
 const H=t=>2.903+.131*sin(pi*t)
 const w=2.322
 f.box(33.001,1.841,-.865,.487,3.68,1.58,stone,M.TRAVERTINE)
 f.box(30.812,2.213,-.824,.261,4.416,1.626,stone,M.TRAVERTINE)
 for(let j=0;j<12;j++){
  let a=j/12,b=(j+1)/12
  const v=(t,h,d=-.089)=>f.p(30.865+t*w,h,d)
  f.b.quad(v(a,H(a)),v(b,H(b)),v(b,Y(b)),v(a,Y(a)),stone,M.TRAVERTINE,[-f.v,0,f.u])
  f.b.quad(v(a,H(a)),v(a,H(a),-1.618),v(b,H(b),-1.618),v(b,H(b)),ochre,M.STONE,[0,-1,0])
  f.b.quad(v(a,Y(a)),v(b,Y(b)),v(b,Y(b),-1.618),v(a,Y(a),-1.618),cream,M.TRAVERTINE)
  f.beam([30.865+a*w,Y(a),-.137],[30.865+b*w,Y(b),-.137],.071,.169,cream,M.STONE)
 }
 f.box(31.892,1.616,-2.994,2.033,3.282,.145,0x8a7053,M.STONE)
 f.flat(31.837,.16,-1.489,2.267,3.247,0x9f9479,M.CONCRETE)
}
export function cowper(b,l,pediment,lintel,lantern){
 const f=side499(b)
 // Only the rear and the two edges of the block are closed. Keep the
 // wood door, the elevator lobby and the light wells free of backing faces.
 f.box(15.393,8.941,-4.149,30.84,8.133,8.104,lime,M.STUCCO,2)
 f.box(21.983,2.432,-4.15,17.788,4.878,8.104,lime,M.STUCCO,2)
 f.flat(15.463,12.826,-5.443,30.893,5.311,0x988776,M.ROOF)
 f.box(16.841,13.516,-7.436,3.046,1.725,2.848,0xa99c86,M.METAL)
 f.sub(.012,-.002,pi/2).front(.041,2.18,0,1.366,4.431,lime,M.STUCCO)
 f.sub(0,0,pi/2).front(-4.104,8.977,0,8.241,9.42,lime,M.STUCCO)
 const openings=[[2.093,8.014],[9.613,13.193],[13.953,18.005],[19.024,22.568],[23.881,29.673]]
 let x=0
 for(let [j,[a,b]] of openings.entries()){
  wall(f,x,a,0,4.513,lime)
  course(f,(x+a)/2,1.081,-.012,a-x,stone,[[0,.095,.147],[1.353,.088,.113]])
  if(j===2)entrance(f,l)
  else archWindow(f,l,a,b,j===4,j===0||j===4)
  x=b
 }
 wall(f,x,30.861,0,4.513,lime)
 for(let v of [8.812,13.305,18.713,23.209,30.174]){
  if(Math.abs(v-15.98)>3.3)plaque(f.sub(v,.009),l)
  else lantern(f,v<15?13.523:18.617,3.211,l)
 }
 // The first and last first-floor end piers return to the corner/drive.
 wall(f,0,.89,9.143,13.691,lime)
 wall(f,13.788,13.953,4.513,5.11,lime)
 wall(f,18.005,18.17,4.513,5.11,lime)
 wall(f,13.953,18.005,0,.163,stone)
 upper(f,l,pediment,lintel)
 service(f,l)
}
