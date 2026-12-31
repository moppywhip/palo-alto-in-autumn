// Fixtures follow PE-13008 at the play court and the 3DEP hedge lines
// around the long central lawn. The seat anchors and the collision model
// use the same resting frames as the slats.
import {Frame,segment,bounds} from './mesh.js'
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {bench,hoop} from './props.js'
import {seatRow,diningSeat} from './benches.js'
import {table,fountain,twinBins} from './scottFittings.js'
import {clippedBed,plantBed} from './understory.js'
import {cycleCrossing} from './bowdenCrossing.js'
import {angle} from './calUnderCuts.js'
import {bowden,borders} from './bowdenPlan.js'
import {bowdenPlay} from './bowdenPlay.js'
import {logShelter} from './bowdenShelter.js'

const green=0x284f40,steel=0x596265,wood=0x855840,half=pi/2
const seats=[
 [-131.13,2485.86,half],[-132.78,2494.36,-half],[-133.07,2506.39,-half,[0,32,0x396258,.978]],
 [-140.35,2510.56,-half],[-115.05,2498.98,0],[-117.27,2497.89,-half],
 [-105.13,2521.58,.81],[-124.69,2523.78,-half],[-126.45,2529.00,0],
 [-133.65,2533.61,half],[-110.86,2533.62,-half],[-104.97,2542.1,half],
 [-133.42,2549.84,half],[-110.94,2550.36,-half],[-140.13,2558.29,-half],
 [-105.03,2558.41,half],[-133.58,2565.52,half],[-110.87,2565.28,-half,[1,27,0xb9854f,1.004]],
 [-140.17,2572.93,-half],[-105.06,2572.61,half],[-133.54,2580.93,half],
 [-110.94,2581.17,-half]
]
const hedges=[
 // A trimmed strip along High, and short wings backing the playground.
 [-127.31,2485.44,-114.01,2485.45,.94,.91],[-113.34,2483.45,-106.47,2483.47,.99,.97],
 [-141.96,2497.42,-141.97,2511.54,1.17,1.42],
 [-122.68,2516.24,-122.64,2525.35,.91,.96],[-122.65,2525.46,-116.51,2525.41,.94,.98],
 [-115.44,2525.39,-108.53,2525.22,.87,.98],[-115.56,2524.51,-109.96,2524.47,.88,.99],
 [-102.56,2531.87,-102.66,2543.28,1.14,1.17],[-103.59,2539.2,-103.57,2553.51,1.03,1.04],
 [-103.62,2576.9,-103.58,2591.52,1.12,1.26],
 [-152.9,2582.59,-139.71,2582.51,.96,1.26],[-152.98,2582.57,-152.95,2589.98,1.07,1.15]
]
// The four alternating pairs of U-shaped boxwood enclosures. Leave
// the open end of every bay clear, including both table approaches.
for(const [x,X,z,Z]of [[-141.69,-138.69,2554.61,2562.17],[-132.15,-135.1,2562.61,2568.37],
 [-141.72,-138.75,2569.02,2576.53],[-132.07,-135.04,2577.23,2583.36],
 [-103.28,-106.04,2554.58,2561.72],[-112.49,-109.25,2562.41,2568.63],
 [-103.55,-106.02,2569.08,2576.72],[-112.42,-109.47,2577.31,2584.13]]){
 hedges.push([x,z,x,Z,.958,1.16],[x,z,X,z,.88,1.08],[x,Z,X,Z,.92,1.03])
}
// Individual sheared shrubs stand taller than the hedge at the path
// from the bicycle racks and along the south end of the playing field.
// Keep them off the aisle corners and the table transfer spaces.
const shrubGroups=[
 [[-139.97,2498.32,1.17,2.99],[-139.84,2501.07,1.16,2.91],[-139.73,2503.64,1.19,3.05],
  [-139.61,2505.83,.967,2.39],[-139.33,2507.96,1.13,2.74]],
 [[-131.99,2541.16,.92,2.42],[-130.74,2541.26,1.15,2.57],
  [-143.62,2546.33,.93,2.46],[-143.63,2547.88,.96,2.93]],
 [[-139.37,2586.03,1.12,2.11],[-144.39,2587.32,.79,1.54]],
 [[-139.12,2597.86,1.12,2.75],[-137.23,2597.82,1.08,2.81],[-134.78,2597.76,1.01,2.94],
  [-132.97,2597.62,.86,2.64],[-127.21,2597.11,.96,2.68],[-125.04,2597.34,.88,2.58]]
]
const fences=[
 [-133.99,2490.52,-133.91,2495.96],[-133.87,2499.68,-133.73,2503.11],
 [-133.74,2505.43,-133.9,2509.37],[-133.86,2509.37,-126.95,2509.35],
 [-128.43,2490.41,-128.43,2485.56],[-128.44,2485.56,-115.14,2485.45],
 [-101.5,2484.96,-101.46,2491.86],[-101.39,2494.46,-101.4,2519.11],
 [-101.41,2520.65,-101.36,2525.12],[-101.36,2525.12,-103.22,2525.16]
]
function border(f,l,n){
 const r=rng(372+f.z),posts=Math.ceil(n/2.28)
 const h=1.068
 for(let i=0;i<=posts;i++){
  const x=n*(i/posts-.5)
  f.box(x,h*.5,0,.109,h+.063,.109,wood,M.PLANK,31)
  if(l)f.box(x,h+.026,0,.125,.039,.126,0x704b39,M.PLANK,31)
 }
 for(let y of [.162,.871])f.box(0,y,0,n,.091,.073,0x78523b,M.PLANK)
 if(!l)return
 const count=Math.ceil(n/.137),w=n/count
 for(let i=0;i<count;i++){
  const x=w*(i+.5)-n*.5
  f.box(x,.536,.052,.076,.94,.032,tint(wood,r.b(.87,1.08)),M.PLANK,31)
  if(l===2&&i%2===0)f.front(x,.873,.069,.013,.012,0x4a4236,M.METAL)
 }
}
function hedge(f,l,n,h,d){
 clippedBed(f,0,0,n,h,0x547035,l,d,230,.01)
 // A filtered crown has small translucent gaps. A dark core gives
 // each line depth and closes them even in the distant mesh.
 f.box(0,h*.48,0,n,.684*h,d*.69,0x425732,M.MOSS,31)
}
function board(f,l){
 const dark=0x432e26
 for(const side of [-1,1]){
  f.box(side*.979,.664,0,.155,1.398,.154,0x635043,M.PLANK)
  f.box(side*.979,1.359,0,.184,.044,.181,dark,M.PLANK)
  f.box(side*.979,.056,0,.243,.136,.243,0x9d9381,M.CONCRETE)
 }
 f.box(0,.969,0,2.397,.737,.171,dark,M.PLANK)
 if(!l)return
 const face=pic('bowden-park',592,182,(g,w,h)=>{
  let r=rng(1092)
  for(let j=0;j<6;j++){
   g.fillStyle=j%2?'#3e302a':'#382c28';g.fillRect(0,j*h/6,w,h/6)
   g.fillStyle='#513e33'
   for(let i=0;i<15;i++)g.fillRect(r()*w,(j+r())*h/6,12+r()*80,.9)
  }
  g.fillStyle='#518777';g.fillRect(14,24,w-28,h-38)
  g.fillStyle='#352c29';g.fillRect(19,29,w-38,h-48)
  g.fillStyle='#175446';g.fillRect(163,5,266,47)
  textFit(g,'City of Palo Alto',w/2,28,224,27,'Serif',600,'#f6edd6',1,true)
  textFit(g,'JERRY BOWDEN',w/2,85,w*.84,49,'Serif',700,'#f2e8cd',3)
  textFit(g,'PARK',w/2,136,202,38,'Serif',700,'#f6e8cf',9)
 })
 for(const s of [0,pi]){
  const q=f.sub(0,0,s)
  q.front(0,.969,.087,2.385,.731,0xffffff,M.SIGN,face)
  for(const a of [-1,1])for(const b of [-1,1])q.pipe([a*.982,.971+b*.228,.086],[a*.982,.971+b*.228,.098],.019,0xaba48c,M.METAL,.018,6)
 }
}
function bikeSign(f,l){
 f.pole(0,0,0,2.81,.043,0x89908b,M.METAL)
 f.box(0,2.422,0,1.58,.634,.037,0x216856,M.METAL)
 if(!l)return
 for(const a of [0,pi]){
  const q=f.sub(0,0,a)
  q.front(0,2.422,.021,1.545,.602,0xf1efd9,M.MATTE)
  q.front(0,2.422,.024,1.508,.563,0x266552,M.MATTE)
  sign(q,0,2.526,.028,1.353,.154,'CALIFORNIA AVE',0xf8f5ed)
  sign(q,0,2.314,.028,1.352,.139,a?'BIKE TUNNEL  →':'←  BIKE TUNNEL',0xf8f5ed)
 }
}
function municipal(f,l,occupied){
 // In the lowest detail setting the seated actors can just outlast
 // the middle mesh, particularly at the near corner of a cell.
 bench(f,1.905,l||(occupied?1:0),0x727763,green)
}
function picnic(f,l){
 table(f,l)
 if(!l)return
 // A folded paper lunch bag and two cups on the occupied end.
 f.box(.346,.885,-.038,.154,.196,.128,0xb68851,M.MATTE)
 f.box(.346,.99,-.038,.166,.035,.109,0xc69961,M.MATTE)
 for(const s of [-1,1]){
  const x=.838,z=.164*s
  f.pole(x,z,.787,.118,.031,0xe6daca,M.MATTE,.044,12)
  f.pole(x,z,.818,.047,.037,s>0?0xaa613d:0x426858,M.MATTE,.042,12)
  f.pole(x,z,.904,.014,.047,0x43382f,M.MATTE,.043,12)
 }
}
function chess(f,l){
 table(f,l)
 if(!l)return
 f.box(0,.787,0,.568,.015,.569,0x494944,M.METAL,31)
 for(const s of [-1,1])for(const t of [-1,1])f.pole(s*.261,t*.259,.795,.002,.009,0xc2bba7,M.METAL)
 const a=.059
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)f.flat((i-3.5)*a,.796,(j-3.5)*a,a,a,(i+j)%2?0xe5d4ae:0x344741,M.MATTE)
}

// Original enamel ribbon study for the plinth by Alma. Two crossing
// strokes spring from the same point and unfold toward the field.
function sculpture(f,l){
 f.box(0,.079,0,1.797,.184,1.664,0xbab5a6,M.CONCRETE,31)
 f.box(0,.193,0,.477,.092,.377,steel,M.METAL)
 const n=l===2?27:14
 for(const s of [-1,1]){
  const p=t=>[s*(.071+.67*sin(t*pi)*sin(t*TAU-.38)),.229+1.973*t,.331*s*sin(t*TAU)]
  const rim=(t,d)=>{
   const a=2.58*t+.933*s,b=d*(.096+.088*sin(t*pi)),[x,y,z]=p(t)
   return [x+b*cos(a),y,z+b*sin(a)]
  }
  for(let j=1;j<=n;j++){
   const u=(j-1)/n,v=j/n,c=s>0?0xd37c38:0x387d7f
   const quad=[rim(u,-1),rim(u,1),rim(v,1),rim(v,-1)].map(p=>f.p(...p))
   f.b.quad(...quad,c,M.METAL)
   f.b.quad(...quad.reverse(),s>0?0xcd4a37:0x2b5968,M.METAL)
   for(const side of [-1,1])f.pipe(rim(u,side),rim(v,side),.021,c,M.METAL,.021,5,false)
  }
 }
 if(l)f.flat(.567,.174,.644,.304,.18,0x716045,M.METAL)
}
function edging(b,{points,y,c,m}){
 const shade=tint(c,.83)
 for(let i=0;i<points.length;i++){
  const [x,z]=points[i],[X,Z]=points[(i+1)%points.length]
  b.quad([x,.102,z],[x,y,z],[X,y,Z],[X,.102,Z],shade,m,null,null,[.64,.94,.94,.64])
 }
}
function draw(b,[x,z,a,y,fn,args],l){
 fn(new Frame(b,x,z,a,y),l,...args)
}
export function bowdenPark(world,insert){
 const g=world.nav
 for(const border of borders){
  const [x,z,X,Z]=bounds(border.points.flat())
  insert((x+X)*.5,(z+Z)*.5,edging,border,Math.hypot(X-x,Z-z)*.5+.12)
 }
 const spot=(x,z,a,paint,...args)=>{
  const y=g.floor({x,z})
  insert(x,z,draw,[x,z,a,y,paint,args],4)
  return new Frame(null,x,z,a,y)
 }
 for(const [x,z,a,visitor]of seats){
  const f=spot(x,z,a,municipal,!!visitor)
  g.rect(f,0,-.017,1.929,.596,.037)
  seatRow(g,f,bowden)
  if(visitor)g.seatRows.at(-1).visitor=visitor
 }
 for(const [x,z,a,isChess]of [[-131.78,2498.05,0],[-131.78,2502.10,0],[-112.37,2596.62,-.034,true]]){
  const f=spot(x,z,a,isChess?chess:z<2500?picnic:table)
  g.rect(f,0,0,2.147,1.737)
  for(const side of [-1,1]){
   const q=f.sub(0,.718*side,side>0?pi:0)
   for(const end of [-1,1]){
    diningSeat(g,q.sub(.633*end,0),bowden,-end,.449)
    const s=g.seatRows.at(-1)
    s.approach=.847
    s.packOffset=.71
    if(z<2500&&end===-side)s.visitor=side<0?[2,26,0x7b3e37,1.022]:[3,22,0x405470,.978]
   }
  }
 }
 for(const [x,z,a]of [[-130.33,2488.62,half],[-125.12,2525.54,0],
  [-105.28,2525.86,0],[-116.71,2596.48,0]])g.rect(spot(x,z,a,twinBins),0,0,1.489,.611)
 g.rect(spot(-123.09,2486.21,0,fountain),0,.236,.396,.721)
 for(const [x,z,X,Z,h,d]of hedges){
  const f=segment(null,x,z,X,Z)
  insert(f.x,f.z,draw,[f.x,f.z,f.a,.105,hedge,[f.len,h,d]],f.len/2+d)
  g.wall(x,z,X,Z,d*.399)
 }
 for(const group of shrubGroups){
  const bed=[]
  for(const [x,z,r,h]of group){
   g.disc(x,z,r*.786-.136)
   bed.push(x,z,r,h,tint(0x456430,.916+.19*rng(x+z)()),1,0)
  }
  insert(bed[0],bed[1],plantBed,bed,17)
 }
 for(const [x,z,X,Z]of fences){
  const f=segment(null,x,z,X,Z)
  insert(f.x,f.z,draw,[f.x,f.z,f.a,.124,border,[f.len]],f.len/2+.22)
  g.wall(x,z,X,Z,.069)
 }
 for(const [x,z,a,bike]of [[-147.77,2491.39,half,0x8c4c36],[-146.51,2491.39,half,0],[-145.18,2491.39,half,0x3d564c],
  [-144.03,2491.39,half,0],[-147.02,2495.02,0,0],[-147.02,2493.88,0,0x44536e]]){
  const f=spot(x,z,a,hoop,bike)
  g.rect(f,0,bike?.089:0,bike?1.738:.717,bike?.502:.066)
 }
 g.rect(spot(-129.42,2484.28,-.086,board),0,0,2.404,.182)
 g.disc(-132.31,2481.89,.062)
 spot(-132.31,2481.89,angle,bikeSign)
 insert(-128.39,2472.79,cycleCrossing,null,35)
 g.rect(spot(-154.03,2524.62,.72,sculpture),0,0,1.79,1.66)
 logShelter(g,insert)
 bowdenPlay(spot,g)
}
