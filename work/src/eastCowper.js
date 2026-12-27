// 499 University at Cowper. The taller front mass, quarter-round corner,
// two cross gables and lower arched bay step independently in the lidar.
import {M,pi,TAU,sin,cos,abs,min,max,hypot,round,tint,rng} from './palette.js'
import {Frame,segment} from './mesh.js'
import {sign} from './atlas.js'
import {iron,paper,bronze,silver,pane,tiles,door} from './millwork.js'
import {room,entry,glazing,glass,counter,tracklights} from './display.js'
import {sides,side,wall,openings,vault,balcony,letters,grille} from './eastMasonry.js'
const sand=0xe9c99d,shadow=0xb59972,cap=0xdab68a,plaster=0xe4bd8f
const sash=0x343a32,wood=0x68422c,clay=0x984729,steel=0x25262b,blue=0x2e51fd
const x0=486.68,x1=494.805,x2=496.823,y0=-11.65,R=5.521,z0=y0-R

// Reformer platforms on twin rails, with a movable center carriage, high
// steel grips and low heel blocks at both ends.
function machine(f,l){
 const gray=0x57525b
 f.box(0,.349,0,.643,.088,2.717,steel,M.METAL)
 f.box(0,.43,0,.514,.094,1.394,0x484044,M.FABRIC)
 for(let s of sides){
  f.box(s*.265,.417,0,.036,.049,2.418,0x8a8282,M.METAL)
  f.box(0,.233,s*1.073,.552,.149,.067,steel,M.METAL)
  f.box(0,.424,s*1.138,.634,.122,.426,gray,M.FABRIC)
  for(let i of sides){
   f.box(s*.255,.484,i*.349,.07,.066,.139,steel,M.METAL)
   f.beam([s*.211,.356,i*1.093],[s*.296,.939,i*1.149],.046,.044,steel,M.METAL)
   if(l===2)f.box(s*.297,.951,i*1.143,.071,.061,.383,0x3f3f41,M.FABRIC)
  }
 }
}

function studio(q,l){
 const w=q.w
 if(!l){pane(q,0,w,.348,3.679,4,sash,23,l);return}
 room(q,w,4.357,7.625,0x34363e,0x8e8179,steel)
 for(let i=0;i<5;i++){
  q.box(0,4.347,-.669-i*1.451,w-.149,.061,.082,steel,M.METAL)
  q.box(0,4.299,-.667-i*1.451,(i%2?.326:.61)*w,.041,.054,0x859afa,M.GLOW)
 }
 for(let s of sides){
  const v=q.sub(s*(w/2-.042),-3.711,s*pi/2)
  v.front(0,1.973,.018,6.731,2.523,0x242434,M.GLASS)
  for(let y of [.375,3.346])v.box(0,y,.044,6.938,.043,.093,blue,M.GLOW)
  v.box(0,3.943,.056,6.967,.161,.113,0x424252,M.METAL)
 }
 for(let x of [-1.98,-.673,.686,1.999])for(let z of [-2.627,-5.734])machine(q.sub(x,z),l)
 q.front(0,2.215,-7.485,w-.094,3.939,0x2b2a39,M.STUCCO)
 q.front(0,2.948,-7.461,w-.162,.035,blue,M.GLOW)
 q.front(0,2.809,-7.461,w-.162,.031,0x3348a6,M.GLOW)
 for(let i=0;i<5;i++)q.front(0,.471+i*.303,-7.458,w-.126,.059,0x393744,M.METAL)
}

function lintel(q,w,b,h,r,l,inside=true){
 q.w=w
 if(inside)studio(q,l)

 const a=w/2,n=w>4.2?6:4
 for(let u of [-1,1])q.box(a*u,(h+b)/2,.033,.084,h-b,.13,sash,M.METAL)
 if(l&&inside)glass(q,0,w,b,h,.004,.383)
 else if(!inside)q.front(0,(h+b)/2,.01,w,h-b,0x94a0a0,M.WINDOW,[0,0,1,1])
 for(let i=0;i<12;i++){
  const a1=i*pi/12,a2=(i+1)*pi/12
  const x=a*cos(a1),u=a*cos(a2),y=h+r*sin(a1),v=h+r*sin(a2)
  q.b.quad(q.p(x,h,.011),q.p(u,h,.011),q.p(u,v,.011),q.p(x,y,.011),inside?0x624737:0x92978d,M.WINDOW)
 }
 q.ring(0,h,.058,a-.041,r-.043,.066,sash,M.METAL,l===2?23:13)
 for(let i=1;i<n;i++){
  let x=w*(i/n-.5)
  let t=h+r*Math.sqrt(max(0,1-x*x/(a*a)))
  q.box(x,(b+t)/2,.031,.063,t-b,.093,sash,M.METAL,29)
 }
 for(let y of [b,h-.43,h])q.box(0,y,.045,w,.079,.138,sash,M.METAL)
}

function band(f,x,w){
 for(let y of [1.126,4.681])f.box(x,y,.016,w,.074,.146,cap,M.STONE)
}

function lantern(f,x,y,l){
 f.box(x,y,.109,.138,.427,.139,wood,M.METAL)
 if(!l)return
 f.beam([x,y-.121,.071],[x,y+.024,.311],.035,.049,wood,M.METAL)
 f.pole(x,.295,y+.014,.281,.081,0xf9d893,M.GLOW,.118,6)
 f.pole(x,.295,y+.29,.207,.151,wood,M.METAL,.033,6)
 for(let i=0;i<5;i++)f.pole(x+.098*cos(i*TAU*.2),.295+.098*sin(i*TAU*.2),y,.306,.012,bronze,M.METAL,.017,5)
}

function upperBalconies(f,w,l,b=5.638,t=8.076){
 let C=w*.5
 const bays=openings(f,w,4.793,9.012,sand,M.STUCCO,[[1.163,C-.296,b,t,.207],[C+.296,w-1.163,b,t,.207]])
 for(let [i,a] of bays.entries()){
  pane(a,0,a.w,b,t,3,sash,23,l,.019,t-.619,.062,i?0x9e998e:0x9b9c95)
  const x=(i?C+w:C)/2+(i?-.427:.427)
  balcony(f,l,x,b-.046,a.w+.167,.706,steel,.962)
  if(l)for(let j=0;j<4;j++){
   const u=x+(j-1.5)*.721
   f.box(u,b-.232,.306,.135,.189,.84,wood,M.PLANK)
   f.beam([u,b-.437,.067],[u,b-.241,.599],.128,.118,wood,M.PLANK)
  }
 }
}


function tileLine(f,x,w,y,extent,l){
 const q=f.sub(x,0),n=round(w/.406)
 tiles(q,0,y,-1.369,w+.143,extent+1.369,.973,clay,l)
 q.box(0,y-.108,extent/2-.083,w+.107,.129,extent+.29,wood,M.PLANK)
 if(l)for(let j=0;j<n;j++){
  const a=w*((j+.5)/n-.5)
  q.box(a,y-.245,extent*.5,.137,.201,extent,0x634332,M.PLANK)
  q.beam([a,y-.565,-.013],[a,y-.234,extent*.697],.084,.113,wood,M.PLANK)
 }
}

function frontage(b,l){
 const w=x1-x0,x=w/2,q=new Frame(b,x0,y0)
 wall(q,0,1.036,0,4.793,sand)
 wall(q,w-1.036,w,0,4.793,sand)
 wall(q,1.036,w-1.036,0,.269,cap)
 const a=vault(q,l,x,w-2.072,.269,3.434,.688,4.793,.487,sand,M.STUCCO,0xdeb784,.129)
 lintel(a,w-2.072,.269,3.434,.688,l,true)
 letters(a,0,2.402,.179,3.226,.572,'[solidcore]',paper,'Sans',736,1,true)
 for(let u of [.584,w-.557])lantern(q,u,3.304,l)
 for(let u of [0,w-1.036])band(q,u+.518,1.036)
 q.box(x,.273,.027,w-2.006,.117,.238,shadow,M.STONE)
 upperBalconies(q,w,l)
 wall(q,0,w,9.012,9.556,sand)
 wall(q,0,.919,9.556,13.408,sand)
 wall(q,w-.919,w,9.556,13.408,sand)
 const v=vault(q,l,x,w-1.838,9.556,11.845,.59,13.408,.223,sand)
 lintel(v,w-1.838,9.556,11.845,.59,l,false)
 q.box(x,9.512,.057,w-1.615,.131,.309,cap,M.STONE)
 tileLine(q,x,w,13.38,.443,l)
 const crest=q.sub(0,-1.275)
 crest.box(x,14.598,-.181,w+.019,1.001,.648,sand,M.STUCCO)
 crest.box(x,15.156,-.198,w+.121,.095,.723,cap,M.STONE)
 q.box(x-.017,6.733,-19.321,w+.064,13.433,38.592,plaster,M.STUCCO,14)
 q.flat(x,13.423,-19.334,w+.105,38.613,0xa29b8f,M.GRAVEL)
 // A small inset office doorway sits between the two balconies and
 // the radius of the curved shopfront.
 const h=q.sub(w,0),u=x2-x1
 const [entryway]=openings(h,u,0,4.793,sand,M.STUCCO,[[.213,u-.145,.156,3.835,.239]])
 if(l){
  room(entryway,entryway.w,3.84,4.877,0xb4a087,0x978269,0xbda98b)
  entry(entryway,0,.006,entryway.w,3.834,sash,l,'499',true,2.541)
  entryway.front(0,3.204,-.091,entryway.w,1.218,wood,M.PLANK)
  tracklights(entryway,0,-.71,3.801,entryway.w-.021,2,l)
 }else door(entryway,0,0,entryway.w,3.834,sash,l,'',true,23)
 const [v2]=openings(h,u,4.793,9.176,sand,M.STUCCO,[[.403,u-.319,5.941,8.244,.162]])
 pane(v2,0,v2.w,v2.s,v2.h,2,sash,23,l,0,7.701,.051,0x928978)
 h.box(u/2,5.871,.036,u-.632,.086,.181,cap,M.STONE)
 h.box(u/2,4.688,.016,u,.07,.158,cap,M.STONE)
 tileLine(h,u/2,u,9.168,.483,l)
}

function radius(b,l){
 const n=l?13:7,step=pi/(2*n)
 const p=(i,y,r=R)=>[x2+r*sin(i*step),y,z0+r*cos(i*step)]
 for(let i=0;i<n;i++){
  let a=p(i,0),d=p(i+1,0),q=segment(b,a[0],a[2],d[0],d[2])
  const w=q.len
  const middle=(i+.5)/n
  const gap=abs(middle-.5)<.361
  const g=(u)=>3.831+.277*sin(pi*u/n)
  const h=(u)=>8.006+.423*sin(pi*u/n)
  const face=(y,Y,u,U,c,m=M.STUCCO,r=R)=>b.quad(p(i,y,r),p(i+1,Y,r),p(i+1,U,r),p(i,u,r),c,m,[-q.v,0,q.u])
  if(gap){
   face(0,0,.306,.306,cap)
   face(.306,.306,g(i),g(i+1),0x768181,M.WINDOW,R-.193)
   face(g(i),g(i+1),5.438,5.438,sand)
   face(5.438,5.438,h(i),h(i+1),0x88938f,M.WINDOW,R-.193)
   face(h(i),h(i+1),9.205,9.205,sand)
   for(let y of [.294,3.004,5.423,7.483])q.box(0,y,-.172,w+.059,.067,.081,sash,M.METAL)
   for(let [a,z] of [[.29,g],[5.418,h]]){
    let v=q.sub(0,-.175)
    v.beam([-w/2,z(i),.008],[w/2,z(i+1),.008],.068,.063,sash,M.METAL)
    if(l){
     b.quad(p(i,z(i)),p(i+1,z(i+1)),p(i+1,z(i+1),R-.197),p(i,z(i),R-.197),shadow,M.STONE)
     b.quad(p(i,a),p(i,a,R-.195),p(i+1,a,R-.195),p(i+1,a),cap,M.STONE)
    }
    for(let s of sides){
     const j=i+(s>0?1:0)
     let last=abs(j/n-.5)>.33
     q.box(s*(w/2-.02),(a+z(j))/2,last?-.09:-.171,.055,z(j)-a,last?.27:.074,sash,M.METAL,31)
    }
   }
   if(l&&i%3===0)q.front(0,6.517,-.139,w*.917,1.919,0xa89276,M.BLINDS)
  }else{
   face(0,0,9.205,9.205,sand)
   q.box(0,1.115,.026,w+.063,.065,.135,cap,M.STONE)
  }
  q.box(0,4.668,.034,w+.055,.078,.151,cap,M.STONE)
  q.box(0,9.068,.121,w+.134,.166,.613,wood,M.PLANK)
  b.quad(p(i,9.164,R+.491),p(i+1,9.164,R+.491),p(i+1,10.165,R-1.399),p(i,10.165,R-1.399),clay,M.TILE)
  if(l){
   q.box(0,8.954,.211,.161,.164,.521,wood,M.PLANK)
   for(let k=0;k<3;k++){
    const u=i+k/3
    b.tube(p(u,9.161,R+.522),p(u,10.186,R-1.395),.068,.051,tint(clay,k%2?1.08:.883),M.STUCCO,6)
   }
  }
 }
}


function dado(q,l,w){
 q.box(0,.382,.021,w,.485,.122,shadow,M.STONE)
 if(l){
  let n=round(w/.165)
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
   let x=w*((i+.5)/n-.5),y=.226+j*.162
   const odd=(i+j)%2
   q.front(x,y,.087,w/n-.009,.156,odd?0xe5bc88:0xb3865a,M.TILE)
   if(l===2)q.disk(x,y,.094,.036,.034,odd?wood:0xa36241,M.STUCCO,6)
  }
 }
}

function pediment(f,w,l,roundTop=false){
 const b=roundTop?12.811:13.691,h=roundTop?1.124:2.419
 const n=roundTop?18:2,d=7.691
 const y=u=>b+h*(roundTop?sin(u*pi/n):1-abs(2*u/n-1))
 const p=(u,z,t=0)=>f.p(w*u/n,y(u)+t,z)
 for(let i=0;i<n;i++){
  const x=w*(i+.5)/n
  f.b.quad(f.p(w*i/n,b-.04,0),f.p(w*(i+1)/n,b-.04,0),p(i+1,0),p(i,0),sand,M.STUCCO,[-f.v,0,f.u])
  f.b.quad(p(i,.344,.074),p(i+1,.344,.074),p(i+1,-d,.074),p(i,-d,.074),clay,M.TILE)
  f.beam([w*i/n,y(i),.148],[w*(i+1)/n,y(i+1),.148],.124,.401,wood,M.PLANK)
  if(l){
   let k=round(w/(n*.193))
   for(let j=0;j<k;j++){
    const u=i+(j+.38)/k
    let t=.119+(j%3)*.007
    f.b.tube(p(u,.375,t),p(u,-.633,t),.083,.069,tint(clay,j%2?.958:1.157),M.TILE,6)
    if(j%2===1)f.box(w*u/n,y(u)-.134,.113,.098,.209,.307,wood,M.PLANK)
   }
  }
 }
 if(!roundTop){
  const t=f.sub(w/2,.049)
  t.disk(0,b+.469,.02,.291,.286,shadow,M.STONE,15)
  t.ring(0,b+.467,.028,.192,.191,.054,sand,M.STONE,15,0,TAU)
 }
 // Tile fascia at the junction with the inset roof.
 for(let s of sides)f.sub(s===1?w:0,-d/2,-s*pi/2).front(0,11.231,.014,d+.071,b-9.476,sand,M.STUCCO)
}

function cowper(b,l){
 const W=50.322+z0,f=new Frame(b,x2+R,z0,-pi*.5)
 const cuts=[[.51,3.56,.151,3.421],[4.205,11.73,.606,3.648],[13.302,18.844,.158,4.673],[20.344,27.274,.612,3.681],[28.321,W-.346,.301,3.714]]
 let prev=0
 for(let j=cuts.length-1;j>=0;j--){
  const [a,b,s,t]=cuts[j],left=W-b,right=W-a
  let x=(left+right)/2,w=right-left
  wall(f,prev,left,0,4.793,sand)
  if(j===0||j===2){
   const q=f.sub(left,0)
   const [v]=openings(q,w,0,4.793,sand,M.STUCCO,[[0,w,s,t,j===0?.883:.474]])
   if(j===0){
    v.front(0,(t+s)/2,0,w,t-s,0x493e34,M.METAL)
    v.box(0,.297,.571,w,.311,1.981,shadow,M.STONE)
    if(l)grille(v,0,1.975,.023,w-.157,2.554,0x726051,l)
   }else{
    pane(v,0,w,.154,4.656,4,sash,56,l,.008,3.337,.079,0x806650)
    v.box(0,1.697,.123,2.146,3.134,.174,0x63402b,M.PLANK)
    v.box(0,1.702,.222,.026,3.093,.018,0x302720,M.METAL)
    if(l)for(let s of sides){
     v.pole(s*.133,.292,.993,.831,.024,bronze,M.METAL,.028,7)
     f.box(x+s*3.536,1.612,.042,.888,.361,.081,metalPlate,M.METAL)
     f.box(x+s*3.484,.69,.025,.788,.288,.051,0xa0644f,M.STONE)
     lantern(f,x+s*3.449,2.917,l)
    }
   }
  }else{
   wall(f,left,right,0,s,sand)
   const r=j===4?.331:.743
   let v=vault(f,l,x,w,s,t,r,4.793,.32,sand,M.STUCCO,cap,.151)
   v.front(0,(t+s)*.5,-.015,w,t-s,0x8d918b,M.WINDOW,[0,0,1,1])
   lintel(v,w,s,t,r,l,false)
   if(j!==4)dado(f.sub(x,0),l,w+.013)
  }
  band(f,(prev+left)/2,left-prev)
  prev=right
 }
 wall(f,prev,W,0,4.793,sand)
 band(f,(prev+W)/2,W-prev)
 const widths=[[1.333,4.865],[5.471,8.934],[10.932,15.043],[16.009,20.127],[21.654,25.318],[25.927,29.275],[30.372,32.541]]
 const lower=openings(f,W,4.793,9.201,sand,M.STUCCO,widths.reverse().map(([x,v])=>[W-v,W-x,5.512,8.081,.232]))
 for(let v of lower){
  pane(v,0,v.w,v.s,v.h,v.w>2.781?4:2,sash,23,l,.045,v.h-.58,.056,0x898d88)
  v.box(0,v.s-.072,.267,v.w+.252,.125,.22,cap,M.STONE)
 }
 const upper=[[0,W-21.796],[W-21.796,W-10.116],[W-10.116,W]]
 for(let [j,[x,X]] of upper.entries()){
  let w=X-x,t=j===1?12.819:13.692
  const q=f.sub(x,0)
  let v=vault(q,l,w*.5,w-2.584,9.912,11.88,.723,t,.213,sand)
  wall(q,0,w,9.201,9.912,sand)
  wall(q,0,1.292,9.912,t,sand)
  wall(q,w-1.292,w,9.912,t,sand)
  lintel(v,w-2.584,9.912,11.88,.723,l,false)
  q.box(w/2,9.847,.063,w-2.137,.134,.216,cap,M.STONE)
  pediment(q,w,l,j===1)
 }
 f.box(W/2,6.298,-3.783,W,12.597,7.642,plaster,M.STUCCO,14)
 f.flat(W/2,12.599,-3.821,W,7.667,0x9d8871,M.ROOF)
 f.box(W*.572,13.521,-7.23,3.043,1.723,2.845,0xa29682,M.METAL)
}

const metalPlate=0x624737
export function solidcore(b,r,l){
 frontage(b,l)
 radius(b,l)
 cowper(b,l)
 // Finish the two roof returns, then close the shallow service seam between
 // the party walls behind 479. No business in this seam.
 const v=new Frame(b,x1,z0)
 v.flat((x2+R-x1)/2,9.201,0,x2+R-x1,7.232,0xa99d82,M.ROOF)
 for(let h of [8.831,9.213]){
  const n=9
  for(let i=0;i<n;i++){
   let p=k=>[x2+R*sin(k*pi/(2*n)),h,z0+R*cos(k*pi/(2*n))]
   b.tri([x2,h,z0],p(i),p(i+1),0x998975,M.GRAVEL,[0,1,0])
  }
 }
 const wallX=side(b,r,7)
 wallX.sub(-.534,0).box(.238,3.237,-11.482,.562,6.498,22.878,0xb99978,M.STONE)
}

