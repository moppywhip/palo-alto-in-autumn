// Caltrain public platform equipment. Most coordinates are mapped OSM
// amenity or shelter centres. Coordinates here precede the 3DEP adjustment.
import {Frame} from './mesh.js'
import {tintedPane} from './shuttleCabin.js'
import {seatRow} from './benches.js'
import {hoop} from './props.js'
import {M,pi,abs,min,max,sin,cos} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {calOffset} from './calUnderCuts.js'
const iron=0x3e4344,iron2=0x525153,red=0xc41f2e,wine=0x883c43
const black=0x1e2627,white=0xf6f4eb,amber=0xf0b546,silver=0xb5b8b6,navy=0x274c78

// Back-to-back shoebox luminaires. A second short outreach on the tall
// poles illuminates the passenger walk separately from the parking court.
function lamp(f,l,tall,speakers){
 const h=tall?7.314:5.447
 f.box(0,h*.5,0,.108,h,.108,iron,M.METAL)
 f.box(0,.281,0,.398,.562,.413,0xb7b1a5,M.CONCRETE)
 f.box(0,.631,0,.219,.144,.219,iron,M.METAL)
 const light=(s,y)=>{
  f.box(0,y,s*.208,.069,.076,.34,iron,M.METAL)
  f.box(0,y,s*.414,.365,.176,.472,iron,M.METAL)
  f.box(0,y-.096,s*.414,.299,.021,.391,0xffdf9c,M.GLOW)
 }
 light(1,5.26);light(-1,h-.199)
 if(!l)return
 for(const y of [1.533,2.445]){
  f.box(0,y,0,.124,.037,.126,0x6e6866,M.METAL)
 }
 if(speakers){
  // A double horn looks along the platform. The short brackets and
  // the conduits sit above the walk but below the light outriggers.
  const bracket=f.sub(0,.238,0,3.192)
  bracket.box(0,-.089,-.108,.42,.059,.286,iron,M.METAL)
  for(let s of [-1,1]){
   const q=bracket.sub(s*.084,0,-s*pi*.444)
   q.box(0,0,.029,.157,.134,.161,iron2,M.METAL)
   const mouth=(i,w,h,z,y)=>q.p((i===0||i===3?-1:1)*w,y+(i<2?-1:1)*h,z)
   for(let i=0;i<4;i++){
    const j=(i+1)%4
    q.b.quad(mouth(i,.079,.061,.087,0),mouth(j,.079,.061,.087,0),
     mouth(j,.166,.102,.279,-.059),mouth(i,.166,.102,.279,-.059),iron,M.METAL)
   }
   q.front(0,-.059,.281,.33,.205,black)
   if(l===2){
    q.front(0,-.06,.285,.21,.153,0x353838,M.METAL)
    q.disk(0,-.059,.289,.049,.049,black,M.METAL,9)
    q.pipe([0,.062,.019],[0,.158,.039],.012,iron2,M.METAL,.012,5)
    q.pipe([0,.158,.039],[s*.203,.151,-.105],.012,iron2,M.METAL,.012,5)
   }
  }
 }
 if(tall){
  f.box(0,4.21,0,.139,.222,.196,iron,M.METAL)
  f.box(0,4.105,.133,.091,.096,.198,white,M.METAL)
  f.disk(0,4.103,.236,.034,.034,0x2e3839,M.GLASS,9)
 }
}
function basket(f,l){
 // Exposed aggregate, lightly chamfered at the corners. The cast hood
 // sits on a round foot with the two openings cut into its lower ring.
 const body=0xb2a394,hood=0x91a7a3,b=f.b
 const edge=[[.289,.319],[.321,.287],[.321,-.287],[.289,-.319],
  [-.289,-.319],[-.321,-.287],[-.321,.287],[-.289,.319]]
 for(let i=0;i<edge.length;i++){
  const [x,z]=edge[i],[X,Z]=edge[(i+1)%8]
  b.quad(f.p(x,0,z),f.p(X,0,Z),f.p(X,.955,Z),f.p(x,.955,z),body,M.AGGREGATE)
  b.tri(f.p(0,.955,0),f.p(x,.955,z),f.p(X,.955,Z),body,M.AGGREGATE)
 }
 f.pole(0,0,.955,.049,.305,hood,M.METAL,.297,l===2?18:12)
 if(l<2){
  f.ball(0,1,0,.297,hood,M.METAL,.284,.284,8)
  return
 }
 const angle=[.013,.13,.671,.998,1.273],n=12
 const point=(i,a,rad=.294)=>f.p(rad*cos(a)*sin(i*pi/6),1+.284*sin(a),rad*cos(a)*cos(i*pi/6))
 const top=b.vi
 b.space(n*angle.length+1,n*angle.length*6)
 b.vert(f.p(0,1.284,0),[0,1,0],hood,M.METAL,0,0)
 for(const [j,a] of angle.entries())for(let i=0;i<n;i++){
  const u=i*pi/6-f.a
  b.vert(point(i,a),[cos(a)*sin(u),sin(a),cos(a)*cos(u)],hood,M.METAL,0,0)
  const k=top+1+j*n+i,K=top+1+j*n+(i+1)%n
  if(j===angle.length-1)b.idx(k,K,top)
  else if(j!==1||i%6!==0&&i%6!==5){b.idx(k,K,K+n);b.idx(k,K+n,k+n)}
 }
 for(const s of [0,6]){
  const [low,high]=[angle[1],angle[2]]
  for(const d of [-1,1]){
   const side=s+d
   b.quad(point(side,low),point(side,high),point(side,high,.26),point(side,low,.26),iron,M.METAL)
  }
  for(const a of [low,high])for(let i=s-1;i<=s;i++)
   b.quad(point(i,a),point(i+1,a),point(i+1,a,.26),point(i,a,.26),iron2,M.METAL)
  for(let i=s-1;i<=s;i++)
   b.quad(point(i,low,.26),point(i+1,low,.26),point(i+1,high,.26),point(i,high,.26),black,M.MATTE)
 }
}
// Rolled front edge, shallow pan and reclined steel back. The inner
// surface meets the seatRow support height at 465 mm.
const profile=[
 [.415,.232,.413,.202],[.451,.232,.434,.202],
 [.465,.211,.437,.194],[.465,-.127,.437,-.142],
 [.476,-.15,.455,-.178],[.505,-.166,.489,-.195],
 [.894,-.229,.898,-.259],[.923,-.243,.928,-.273],
 [.933,-.265,.954,-.268]
]
function seat(f,l,n){
 if(!l)return
 const w=n*.5
 const point=(i,side,k)=>f.p(side*w,profile[i][k],profile[i][k+1])
 const under=0x64323a
 for(let j=1;j<profile.length;j++){
  const prev=j-1
  f.b.quad(point(prev,-1,0),point(prev,1,0),point(j,1,0),point(j,-1,0),wine,M.METAL)
  f.b.quad(point(prev,1,2),point(prev,-1,2),point(j,-1,2),point(j,1,2),under,M.METAL)
  for(const s of [-1,1]){
   const left=s<0?2:0,right=2-left
   f.b.quad(point(prev,s,left),point(prev,s,right),point(j,s,right),point(j,s,left),wine,M.METAL)
  }
 }
 for(const [j,s] of [[0,1],[profile.length-1,-1]])
  f.b.quad(point(j,-s,2),point(j,s,2),point(j,s,0),point(j,-s,0),wine,M.METAL)
 f.box(0,.397,-.044,n-.211,.074,.109,iron,M.METAL)
 for(const s of [-1,1]){
  const x=(w-.216)*s
  f.box(x,.204,-.032,.078,.393,.119,iron,M.METAL)
  f.box(x,.028,0,.241,.047,.332,iron,M.METAL)
  if(l===2)for(const d of [-1,1])f.pole(x+.074*d,.121*d,.051,.014,.016,silver,M.METAL,.016,6)
 }
 if(l<2)return
 // The 3-place rows need two dividers either side of the centre seat.
 const edge=w-.055
 const arms=n>2.31?[-edge,-.371,.371,edge]:[-edge,0,edge]
 for(const x of arms){
  f.pipe([x,.461,.168],[x,.653,.091],.021,iron2,M.METAL,.021,7)
  f.pipe([x,.651,.092],[x,.677,.047],.021,iron2,M.METAL,.021,7,false)
  f.pipe([x,.676,.048],[x,.682,-.219],.021,iron2,M.METAL,.021,7)
 }
 for(let j=1;j<=9;j++){
  const y=.505+j*.0389,z=-.164-j*.0063
  const p=(s,h)=>f.p(s*(w-.029),y+h,z-.162*h)
  f.b.quad(p(-1,0),p(1,0),p(1,.007),p(-1,.007),under,M.METAL)
 }
}
function validator(f,l){
 f.pole(0,0,0,1.077,.066,iron,M.METAL,.067,8)
 f.pole(0,0,0,.069,.135,silver,M.METAL,.128,8)
 f.box(0,1.191,0,.308,.567,.192,iron,M.METAL)
 f.box(0,1.241,.109,.272,.461,.055,navy,M.METAL)
 if(!l)return
 f.front(0,1.344,.142,.194,.147,0x98c8ad,M.GLOW)
 f.disk(0,1.147,.14,.096,.096,0xe9e9d6,M.MATTE,14)
 f.disk(0,1.147,.147,.081,.081,0x325e83,M.MATTE,14)
 sign(f,0,1.147,.152,.142,.052,'Clipper',0xf8f5e9,'Sans',670,0)
 sign(f,0,1.346,.154,.173,.056,'TAG HERE',0x293d3e,'Narrow',670,0)
 f.box(0,1.495,0,.327,.055,.233,iron,M.METAL)
 f.front(.083,1.443,.144,.046,.014,0x72dc6f,M.GLOW)
}
function ticket(f,l){
 f.box(0,1.049,0,.968,2.098,.543,silver,M.METAL)
 f.box(0,1.977,.023,1.099,.277,.659,red,M.METAL)
 f.front(0,.997,.274,.902,1.616,iron)
 sign(f,0,1.981,.361,.988,.201,'TICKETS',white,'Narrow',760,6)
 if(!l)return
 const face=pic('cal-station-ticket',173,144,(c,w,h)=>{
  c.fillStyle='#1a527c';c.fillRect(0,0,w,h);c.fillStyle='#468299';c.fillRect(0,88,w,h-88)
  textFit(c,'California Avenue',86,21,149,18,'Sans',620)
  textFit(c,'ZONE 3',87,49,62,16,'Sans',650,'#ffc345')
  for(let i=0;i<3;i++){
   c.fillStyle='#bad4d4';c.fillRect(10+i*52,89,48,36)
   textFit(c,['DAY','SINGLE','CLIPPER'][i],33+i*52,107,45,12,'Narrow',650,'#1d3763')
  }
 })
 f.front(-.118,1.292,.282,.482,.396,0xffffff,M.LIT,face)
 f.box(-.096,.564,.293,.556,.225,.059,0x25282a,M.METAL)
 f.box(-.111,.589,.323,.451,.055,.028,silver,M.METAL)
 f.box(.288,1.283,.309,.241,.568,.087,0x747f85,M.METAL)
 f.box(.288,1.422,.361,.147,.036,.027,0x272f2e)
 f.box(.288,1.134,.352,.181,.121,.027,navy)
 for(let j=0;j<4;j++)f.box(-.264+.106*j,.974,.287,.077,.058,.026,[0x93c27d,silver,silver,0xe35d49][j])
}
function routeCard(q,l){
 for(const s of [-1,1])q.box(.476*s,.974,-.033,.049,1.948,.055,iron,M.METAL)
 q.box(0,1.58,0,1.147,1.211,.044,silver,M.METAL)
 if(!l)return
 const uv=pic('cal-station-board',216,245,(c,w,h)=>{
  c.fillStyle='#f2eede';c.fillRect(0,0,w,h)
  c.fillStyle='#b3232b';c.fillRect(0,0,w,28);c.fillRect(19,39,3,192)
  textFit(c,'Selected stops',106,15,185,17,'Sans',700)
  const stops=['San Francisco','Millbrae','San Mateo','Redwood City','Palo Alto','California Avenue','Mountain View','Sunnyvale','San Jose']
  stops.forEach((name,i)=>{
   c.fillStyle=i===5?'#e1ad43':'#374653';c.beginPath();c.arc(20,43+i*23,i===5?8:5,0,2*pi);c.fill()
   textFit(c,name,99,44+i*23,128,14,'Sans',i===5?730:590,i===5?'#a42429':'#374653')
  })
  c.fillStyle='#287697';c.fillRect(171,41,29,184)
  textFit(c,'3',185,152,22,27,'Sans',740)
 })
 q.front(0,1.582,.026,1.061,1.143,0xffffff,M.SIGN,uv)
}
function shelter(f,l,n,tvm){
 const w=n/2,H=2.222,R=H+.319,d=.663
 f.box(0,H-.034,0,n+.094,.148,1.364,iron,M.METAL)
 for(const angle of [0,pi]){
  const q=f.sub(0,0,angle)
  const p=(s,t)=>q.p(s*(w+.041-d*t),H+.052+(R-H-.052)*t,d*(1-t))
  q.b.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),0x54554f,M.METAL)
  q.b.tri(p(1,0),q.p(w+.041,H+.052,-d),p(1,1),0x494a46,M.METAL)
  for(const s of [-1,1])q.box(w-.049,1.093,.555*s,.065,2.187,.066,iron,M.METAL)
  const end=q.sub(w-.049,0,-pi/2)
  end.box(0,.219,0,1.09,.094,.058,iron,M.METAL)
  tintedPane(end,0,1.151,0,1.049,1.804,.32)
  if(l){
   end.box(0,1.171,0,.039,1.987,.078,iron,M.METAL)
   end.front(0,H-.034,.099,.485,.123,black)
   sign(end,0,H-.034,.103,.361,.094,'Caltrain',white,'Sans',720,0)
  }
 }
 f.box(0,.211,-.571,n,.084,.061,iron,M.METAL)
 tintedPane(f,0,1.165,-.556,n-.108,1.821,.435)
 for(let i=1;i<4;i++)f.box((i/4-.5)*n,1.164,-.559,.048,1.972,.071,iron,M.METAL)
 if(!l)return
 f.box(0,2.089,.234,min(n-.287,1.547),.051,.131,0xffdea4,M.GLOW)
 for(const s of [-1,1])f.box((w-.033)*s,.083,.554,.1,.162,.094,silver,M.METAL)
 if(tvm){
  ticket(f.sub(-.744,-.221),l)
  routeCard(f.sub(.563,-.386),l)
 }else seat(f.sub(0,-.181),l,min(n-.44,2.644))
}


function monument(f,l){
 f.box(0,.102,0,.94,.201,.408,0xa69e8c,M.CONCRETE)
 for(let x of [-.262,.262])f.box(x,1.658,0,.056,3.054,.074,iron,M.METAL)
 f.box(0,1.175,0,.888,1.668,.202,0xd9b47b,M.METAL)
 f.box(0,2.702,0,.881,1.371,.198,0x8c1422,M.METAL)
 f.box(0,3.579,0,.894,.379,.213,white,M.METAL)
 for(const q of [f,f.sub(0,0,pi)]){
  q.disk(.092,3.582,.109,.151,.151,red)
  sign(q,-.021,3.579,.114,.606,.134,'Caltrain',0x241f22,'Sans',750,0)
  for(const [i,v] of ['California','Avenue','Station'].entries())
   sign(q,0,3.082-i*.226,.109,.773,.172,v,white,'Sans',640,0)
  if(!l)continue
  q.front(0,1.564,.113,.416,.482,white)
  q.front(0,1.6,.116,.26,.301,black)
  for(const s of [-1,1]){
   q.front(s*.062,1.639,.121,.087,.102,white)
   q.disk(s*.077,1.508,.121,.022,.022,white,0,8)
  }
  q.front(0,1.4,.118,.302,.047,black)
 }
}
// Wayfinding for this game's local service. The smaller name strips
// hang on the public sign structures, clear of ramps and platforms.
function connection(q,l,key){
 const atPalo=key<2,returning=key===1||key===2
 const h=atPalo?1.121:2.357,w=atPalo?3.27:2.426
 q.box(0,h,0,w,.297,.079,iron,M.METAL)
 if(!l)return
 const text=['Next   California Avenue','Southbound via subway','Northbound via underpass','Next   Palo Alto'][key]
 const label=pic('cal-local-'+key,atPalo?501:403,52,(c,w,h)=>{
  c.fillStyle='#f1eee5';c.fillRect(0,0,w,h)
  c.fillStyle=returning?'#36474d':'#b42332';c.fillRect(0,0,94,h)
  textFit(c,returning?'CHANGE':'LOCAL',47,26,78,22,'Narrow',680)
  textFit(c,text,47+w/2,26,w-108,27,'Sans',650,'#273840')
 })
 for(const face of [q,q.sub(0,0,pi)])face.front(0,h,.042,w-.041,.258,0xffffff,M.SIGN,label)
}
function departureStrip(b,[x,z,d],l){
 const q=new Frame(b,x,z,-d*pi/2,.459)
 connection(q,l,d===1?0:1)
}
function platformSign(f,l,d){
 const dir=d>0?'SOUTHBOUND   •   SAN JOSE':'NORTHBOUND   •   SAN FRANCISCO'
 f.box(0,1.739,0,.129,3.467,.131,iron,M.METAL)
 f.box(0,.254,0,.352,.501,.367,0xafa595,M.CONCRETE)
 const q=f.sub(0,1.224,pi*.5)
 q.box(0,3.383,0,2.709,.102,.266,iron,M.METAL)
 q.box(0,2.903,0,2.451,.738,.178,iron,M.METAL)
 if(f.z>2582&&f.z<2620)connection(q,l,d>0?2:3)
 for(const u of [q,q.sub(0,0,pi)]){
  u.front(0,3.092,.096,2.337,.297,white)
  u.front(0,2.722,.097,2.334,.272,0x221f19)
  u.front(0,2.912,.102,2.332,.057,red)
  sign(u,0,3.089,.103,2.176,.246,'California Avenue',0x2a2b30,'Sans',680,0,false,true)
  sign(u,0,2.721,.105,2.238,.153,dir,amber,'Narrow',680,0,true)
 }
}
const locations=[
 [-202.625,2539.485,1,2.91,true],[-201.815,2575.64,1,3.92,false],
 [-201.745,2601.68,1,3.94,false],[-202.07,2644.085,1,5.37,true],
 [-184.225,2612.565,-1,3.93,false],[-184.68,2539.76,-1,2.74,true],[-184.76,2517.515,-1,3.93,false]
]
const benches=[
 [-206.27,2515.911,1,2.843],[-184.46,2543.24,-1],[-202.27,2569.46,1],
 [-186.486,2571.36,-1],[-202.12,2582.42,1],[-186.39,2588.49,-1],
 [-202.14,2591.29,1],[-204.1,2606.91,1],[-184.33,2623.71,-1],
 [-204.08,2623.73,1],[-184.41,2652.62,-1],[-185.623,2665.27,-1],[-203.51,2665.35,1]
]
const baskets=[
 // The depot bins stand opposite the two end piers, clear of all five arches.
 [-184.58,2514.81],[-202.23,2515.274],[-202.09,2523.346],[-184.32,2534.73],
 [-184.27,2558.99],[-186.52,2573.81],[-202.07,2584.21],[-202.16,2593.41],
 [-186.12,2595.41],[-202.25,2604.27],[-184.3,2616.74],[-184.3,2621.51],
 [-201.48,2624.68],[-201.46,2647.85],[-184.69,2651.06],[-202.7,2662.37],[-185.83,2663.96]
]
const readers=[
 [-206.59,2524.15],[-184.25,2529.58],[-202.99,2532.41],[-183.792,2562.594],
 [-202.08,2566.34],[-201.95,2620.37],[-201.3,2637.37],[-184.62,2646.83],
 [-185.67,2667.34],[-202.28,2676.91],[-202.15,2695.86]
]
const lights=[
 [-202.19,2504.121],[-202.31,2528.97],[-203.273,2549.98],[-202.36,2567.731],
 [-202.212,2587.784],[-204.073,2617.031],[-201.467,2635.807],[-202.04,2653.428],
 [-203.781,2668.79],[-201.875,2687.306],
 [-184.274,2505.15],[-184.062,2525.702],[-184.127,2547.312],[-184.068,2560.669],
 [-186.039,2579.869],[-186.097,2599.511],[-184.193,2618.405],
 [-186.24,2634.092],[-184.024,2649.863],[-185.528,2668.517],[-185.551,2688.788]
]
function draw(b,[x,z,a,paint,args],l){
 paint(new Frame(b,x,z,a,.455),l,...args)
}
export function calFurniture(insert,world,track){
 // Same board footprints and plate heights as stationBoard in depot.js.
 for(const d of [-1,1])for(const z of [-18.517,16.51]){
  const x=track(z,d)-d*(d>0?5.888:5.037)
  insert(x,z,departureStrip,[x,z,d],2)
 }
 const g=world?.nav
 const spot=(x,z,angle,paint,...args)=>{
  z+=calOffset
  insert(x,z,draw,[x,z,angle,paint,args],4)
  return new Frame(null,x,z,angle,.455)
 }
 // Keep every platform object on the upper level. A subway traveller
 // passes under the seating and platform posts on the covered stretches.
 const capsule=(q,x,z,n,r)=>{
  if(!g)return
  const h=max(0,n/2-r)
  const [a,,b]=q.p(x-h,0,z),[c,,d]=q.p(x+h,0,z)
  g.wall(a,b,c,d,r,1)
 }
 const placeseat=(q,n)=>{
  capsule(q,0,0,n,.297)
  if(g)seatRow(g,q,'Caltrain',n>2.31?3:2,.742)
 }
 for(const [x,z,d,n,tvm] of locations){
  const q=spot(x,z,-d*pi/2,shelter,n,tvm)
  capsule(q,0,-.56,n,.07)
  for(const s of [-1,1])capsule(q.sub(s*(n/2-.048),0,pi*.5),0,0,1.17,.076)
  if(tvm){
   capsule(q,-.744,-.221,1,.318)
   capsule(q,.563,-.386,1.161,.058)
  }else placeseat(q.sub(0,-.181),min(n-.44,2.644))
  world?.light?.add(q.x,q.z,3.486,.429)
 }
 for(const [x,z,d,n=1.842] of benches)placeseat(spot(x,z,-d*pi/2,seat,n),n)
 for(const [x,z] of readers)capsule(spot(x,z,x< -194?-pi/2:pi/2,validator),0,0,.238,.153)
 for(const [x,z] of baskets)capsule(spot(x,z,x< -194?-pi/2:pi/2,basket),0,0,.675,.342)
 for(const [i,[x,z]] of lights.entries()){
  const q=spot(x,z,x< -194?-pi/2:pi/2,lamp,x< -194,i%3===1)
  capsule(q,0,0,.413,.239)
  world?.light?.add(x,q.z,7.713,.82)
 }
 for(const [x,z,d] of [[-202.342,2507.21,1],[-203.21,2545.81,1],[-202.084,2596.06,1],[-201.917,2649.06,1],[-202.083,2678.72,1],
  [-184.159,2511.912,-1],[-184.207,2551.318,-1],[-186.253,2591.53,-1],[-184.24,2608.647,-1],[-185.678,2677.42,-1]]){
  capsule(spot(x,z,-d*pi/2,platformSign,d),0,0,.418,.218)
 }
 capsule(spot(-204.918,2524.121,pi/2,ticket),0,0,1.075,.307)
 capsule(spot(-207.137,2509.836,pi,monument),0,0,.864,.22)
 capsule(spot(-206.524,2515.911,-pi/2,routeCard),0,0,1.15,.083)
 for(let i=0;i<4;i++)capsule(spot(-203.02,2533.591+i*.987,-.21,hoop,[0x35546a,0,0xc9684b,0][i]),0,0,1.71,.252)
}
