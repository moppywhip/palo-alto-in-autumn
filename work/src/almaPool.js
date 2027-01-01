// The paired round bathhouse roof, stairs to the deck, and narrower
// shallow end are visible through the palms and from the train.
import {Frame,inside} from './mesh.js'
import {pi,TAU,M,cos,sin,hypot,atan2,rng,tint} from './palette.js'
import {clippedBed} from './understory.js'
import {bush,tuft} from './garden.js'
import {curve,arc,paint,curb,band,pavementWord} from './macArthurPaving.js'

const white=0xeee9dd,teal=0x298a91,chrome=0xc4c7be,slate=0x776b5e,steel=0x5b5249
const deck=.198,rise=.157
const lounge=b=>new Frame(b,-151.744,-555.204,-.469)
const radius=5.316
// Closed cubic spans, digitised clockwise in the city frame. Both the
// water and the three coping rings use exactly the same boundary.
const first=[-148.084,-537.755]
const waterline=[first]
for(let [a,b,c] of [
 [[-148.137,-539.456],[-140.227,-540.121],[-138.921,-538.504]],
 [[-138.006,-537.191],[-140.447,-533.845],[-140.297,-531.662]],
 [[-140.191,-530.12],[-137.047,-526.916],[-137.861,-525.214]],
 [[-138.672,-523.516],[-144.131,-523.169],[-145.887,-524.721]],
 [[-147.107,-525.795],[-144.011,-528.662],[-144.204,-530.921]],
 [[-144.316,-532.241],[-145.612,-531.476],[-146.17,-532.133]],
 [[-146.894,-533.174],[-148.055,-536.181],first]
])waterline.push(...curve(waterline.at(-1),a,b,c,12).slice(1))
waterline.pop()
const points=waterline.map(([x,z],i)=>{
 const n=waterline.length,a=waterline[(i+n-1)%n],b=waterline[(i+1)%n]
 const u=b[1]-a[1],v=a[0]-b[0],d=hypot(u,v)
 return (w,y)=>[x+w*u/d,y,z+w*v/d]
})
const ring=t=>points.map(p=>{const [x,,z]=p(t,0);return [x,z]}).flat()
const water=ring(.354)
const landing=6.945,tread=.44,steps=5,outer=landing+tread*steps,arcEnd=.645
const point=(q,u,r,h)=>q.p(sin(u)*r,h,cos(u)*r)
// Run the deck under the whole bottom riser, out to the east return.
// A sixth tread at deck height used to shimmer against the paving.
function toe(u,r){
 const [x,,z]=point(lounge(null),u,r,deck)
 return [x,z]
}
const paving=[-155.733,-545.737,...toe(-arcEnd,outer-1),...toe(arcEnd,outer-1),
 ...toe(arcEnd,outer),-142.04,-547.323,-134.228,-544.578,
 -132.01,-542.466,-134.321,-534.915,-134.128,-531.246,-133.726,-525.564,-133.13,-523.872,
 -135.785,-520.119,-140.144,-518.848,-144.553,-519.112,-147.869,-520.863,-151.145,-528.578,-154.893,-532.749]
const ladders=[20,28,62,79].map(i=>{
 const [x,,z]=points[i](0,0),[X,,Z]=points[i](1,0)
 return [x,z,atan2(X-x,z-Z)]
})
function coping(b,l){
 const edge=ring(.397)
 b.poly([paving,edge],deck,0xbeb3a1,M.AGGREGATE)
 b.poly([ring(0)],.139,0x30a4ad,M.MILLPOND)
 for(let i=0;i<points.length;i++){
  const p=points[i],q=points[(i+1)%points.length]
  const c=tint(white,1-.021*(i%4))
  b.quad(p(0,.138),q(0,.138),q(0,.207),p(0,.207),i%4===0?0x396083:0x2d4e73,M.TILE)
  if(l&&i%2===0)b.quad(p(0,.208),q(0,.208),q(.025,.225),p(.025,.225),0xe1e2db,M.TILE)
  b.quad(p(0,.207),q(0,.207),q(.051,.239),p(.051,.239),c,M.STONE)
  b.quad(p(.051,.239),q(.051,.239),q(.397,deck),p(.397,deck),c,M.TRAVERTINE)
 }
 if(!l)return
 for(const place of ladders){
  const q=new Frame(b,...place)
  for(let s of [-1,1]){
   q.pole(s*.342,-.548,.201,.61,.026,chrome,M.CHROME)
   for(let j=0;j<10;j++){
    const p=i=>[s*.342,.811+.426*sin(i*pi/10),-.122-.426*cos(i*pi/10)]
    q.pipe(p(j),p(j+1),.026,chrome,M.CHROME)
   }
   q.pole(s*.342,.304,.134,.679,.026,chrome,M.CHROME)
   q.pole(s*.342,-.548,.198,.034,.067,chrome,M.CHROME)
  }
  q.box(0,.179,.302,.673,.039,.092,chrome,M.CHROME)
 }
 for(const [i,value]of [[6,'8 FT'],[30,'8 FT'],[42,'3 FT'],[66,'8 FT']]){
  const [x,,z]=points[i](.566,0),[X,,Z]=points[i](1,0)
  const q=new Frame(b,x,z,atan2(x-X,Z-z))
  q.flat(0,deck+.006,0,.48,.217,0xf3eddc,M.TILE)
  pavementWord(q,value,.383,.153,deck+.009,0x293340)
 }
 for(let i=0;i<points.length;i+=3){
  const [x,,z]=points[i](.079,0),[X,,Z]=points[i](.379,0)
  const q=new Frame(b,x,z,atan2(Z-z,X-x))
  q.beam([0,.238,0],[hypot(X-x,Z-z),.202,0],.005,.012,0xa09884,M.MATTE)
 }
}
function sunbed(q,l,c){
 q.box(0,.442,.163,.701,.091,1.427,c,M.FABRIC)
 q.beam([0,.433,-.554],[0,1.009,-1.077],.071,.736,c,M.FABRIC)
 if(!l)return
 for(let s of [-1,1]){
  const x=s*.359
  for(let z of [-.552,.751])q.pole(x,z,.181,.269,.022,white,M.METAL)
  q.pipe([x,.414,.926],[x,.414,-.586],.029,white,M.METAL)
  q.pipe([x,.422,-.563],[x,1.051,-1.096],.021,white,M.METAL)
  q.pipe([x,.458,-.522],[x,.688,.081],.023,white,M.METAL)
  q.pipe([x,.688,.081],[x,.681,-.583],.023,white,M.METAL)
  q.pipe([x,.681,-.583],[x,.423,-.593],.023,white,M.METAL)
 }
 q.pipe([-.363,1.04,-1.08],[.363,1.04,-1.08],.024,white,M.METAL)
 if(l===2)for(let j=0;j<13;j++)q.flat(0,.49,j*.089-.369,.644,.012,tint(c,.817),M.FABRIC)
}
function roundRoom(q,r,h,l,windows){
 const n=windows?26:17,wh=Math.ceil(n*.13),top=deck+5*rise
 const base=windows?top:.122
 q.pole(0,0,.072,base-.061,r-.321,0xbeae97,M.CONCRETE,r-.321,n)
 q.pole(0,0,h-.147,.142,r+.327,slate,M.METAL,r+.286,n)
 q.pole(0,0,h-.021,.251,r+.283,0x867665,M.ROOF,.365,n)
 if(windows)q.pole(0,0,h+.206,.207,.544,steel,M.METAL,.51,12)
 const R=r-.327
 for(let j=0;j<n;j++){
  let a=TAU*(j+.5)/n
  const s=q.sub(sin(a)*R*cos(pi/n),cos(a)*R*cos(pi/n),-a)
  const w=2*R*sin(pi/n),ht=h-base-.123
  if(windows&&(j<wh||j>=n-wh)){
   s.front(0,base+ht/2,.016,w,ht,0x625848,M.WINDOW)
   s.box(-w/2,base+ht/2,.061,.071,ht,.146,white,M.METAL)
   if(l&&j===0)s.box(-w/2+.078,base+.933,.193,.031,.541,.071,chrome,M.CHROME)
  }else{
   s.box(0,base+ht/2,-.046,w+.027,ht,.081,0xd7cab4,M.STUCCO,1)
  }
 }
}
// A shallow fan of five steps extends across the front of the round
// room. The walking height, handrails and nosings share the same arc.
const path=curve([-112.815,-535.641],[-121.324,-535.689],[-124.269,-527.126],[-135.096,-530.522],24)
const backWay=curve([-135.21,-541.781],[-127.152,-540.386],[-121.226,-540.192],[-114.304,-540.527],16)
const walks=[path,backWay].map(p=>band(p,1.039).flat())
const granite=[[-142.856,-548.618,1.148],[-143.793,-548.513,.562],[-142.37,-548.042,.344]]
function pavilion(b,l){
 const q=lounge(b)
 roundRoom(q,radius,3.613,l,true)
 roundRoom(new Frame(b,-145.371,-557.651,.231),4.114,3.071,l,false)
 for(let j=0;j<steps;j++){
  const y=deck+rise*(steps-j),near=j?landing+tread*(j-1):4.487,far=landing+tread*j
  for(let i=0;i<24;i++){
   const a=(i-12)*arcEnd/12,c=(i-11)*arcEnd/12
   const p=(r,y)=>point(q,a,r,y),d=(r,y)=>point(q,c,r,y)
   b.quad(p(near,y),p(far,y),d(far,y),d(near,y),0xc7bead,M.AGGREGATE,[0,1,0])
   b.quad(p(far,y-rise),d(far,y-rise),d(far,y),p(far,y),0x958776,M.CONCRETE)
   if(l){
    b.quad(p(far-.052,y+.002),p(far+.014,y+.002),d(far+.014,y+.002),d(far-.052,y+.002),white,M.STONE,[0,1,0])
    b.quad(p(far+.014,y-.035),d(far+.014,y-.035),d(far+.014,y+.002),p(far+.014,y+.002),0xdad6c4,M.STONE)
   }
   if(i===0||i===23){
    const end=i?d:p
    b.quad(end(near,.06),end(far,.06),end(far,y),end(near,y),0xbaa78f,M.AGGREGATE)
   }
  }
 }
 for(const a of [-.536,0,.536]){
  const f=q.sub(0,0,-a)
  const h=deck+rise*steps+.919,foot=deck+.914
  f.pole(0,landing-.196,h-.978,.984,.023,chrome,M.CHROME)
  f.pole(0,outer-.106,deck,.919,.023,chrome,M.CHROME)
  f.pipe([0,h,landing-.196],[0,foot,outer-.106],.027,chrome,M.CHROME)
 }
 for(const [x,z,w] of granite){
  b.ball([x,.297,z],w,.793*w,.871*w,0xb7a497,M.PEBBLE,9,5)
 }
}
const arcBed=arc(-141.669,-525.185,7.585,6.542,.272,2.695,28)
const beds=[]
for(let j=0;j<5;j++){
 const a=(j-2)*.317
 beds.push([-141.826+5.438*sin(a),-525.389+4.419*cos(a),pi-a])
}
for(let j=0;j<3;j++)beds.push([-151.499+j*.358,-537.822+j*1.723,-1.414])
const bedsAt=[[-147.899,-524.177],[-150.877,-540.436],[-137.824,-521.664]]
const surrounds=[
 [-129.086,-535.329,4.255,2.856],[-128.023,-522.861,4.568,2.967],
 [-117.843,-542.736,4.138,3.476],[-119.732,-519.77,3.91,1.844]
]
function table(f,l){
 const base=0x3e423d
 f.pole(0,0,.168,.625,.046,base,M.METAL)
 f.pole(0,0,.181,.056,.342,base,M.METAL)
 f.pole(0,0,.774,.061,.591,base,M.METAL,.589,18)
 f.pole(0,0,.836,.016,.556,0x5b7275,M.GLASS,.556,18)
 for(const a of [-1.45,1.741]){
  const c=f.sub(.826*sin(a),.826*cos(a),pi-a)
  c.box(0,.591,-.012,.467,.049,.474,0x516f62,M.FABRIC)
  c.beam([0,.577,-.203],[0,1.073,-.311],.048,.466,0x51725c,M.FABRIC)
  for(const s of [-.234,.234]){
   for(let z of [-.211,.191])c.pipe([s*.925,.177,z],[s,.591,z],.017,base,M.METAL)
   if(l)c.pipe([s,.541,-.201],[s,1.084,-.312],.018,base,M.METAL)
  }
 }
}
function bedsAndWalk(b,l){
 const f=new Frame(b)
 for(const p of walks)b.poly([p],.182,0xc3b9a9,M.AGGREGATE)
 for(const p of [path,backWay])paint(b,p,0xa49b87,.019,.185,M.MATTE)
 for(const p of [path,backWay]){
  if(!l)continue
  for(let i=2;i<p.length-1;i+=3){
   const [x,z]=p[i],u=p[i+1],a=atan2(u[1]-z,u[0]-x)
   f.sub(x,z,a).flat(0,.185,0,.018,1.043,0x8c8069,M.MATTE)
  }
 }
 const court=arc(-141.669,-525.185,6.039,5.912,.381,2.645,28)
 b.poly([[...court,...arcBed.slice().reverse()].flat()],.216,0x71523a,M.SOIL)
 curb(b,court,0xb5a99b,.163,.284,.086)
 for(let i=0;i<arcBed.length-1;i+=2){
  const [x,z]=arcBed[i],[X,Z]=arcBed[i+2]
  const q=f.sub((x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x))
  clippedBed(q,0,0,hypot(X-x,Z-z)+.11,.586,0x55642c,l,.566,329+i,.136)
 }
 let r=rng(82682)
 const palette=[0x5b7438,0x627c34,0x48622e,0x506227]
 for(let i=0;i<surrounds.length;i++){
  const [x,z,w,d]=surrounds[i]
  const oval=arc(x,z,w,d,0,TAU,32)
  b.poly([oval.slice(1).flat()],.238,0x614935,M.SOIL)
  curb(b,oval,0xc8bcaa,.164,.371,.069)
  for(let j=0;j<21;j++){
   const a=TAU*j/21,p=x+cos(a)*(w-.566),q=z+sin(a)*(d-.583)
   const rh=r.b(.428,.867)
   bush(f,p,.243,q,.858,rh,r.pick(palette),rng(271*i+j),l)
   // Root the fans in the raised soil. Keep even the leaning tips
   // inside the limestone rim on the shallow side of each oval.
   if(l&&!(j%2))tuft(f,p-.353*cos(a),.238,q-.36*sin(a),1.032,.987,0x809645,rng(692*j))
  }
 }
 for(const [x,z,w,d]of [[-142.677,-551.867,1.564,.846],[-137.54,-545.937,4.423,1.917],[-151.765,-544.82,1.457,.83]]){
  for(let i=0;i<11;i++)bush(f,x+r.b(-w,w),.135,z+r.b(-d,d),1.017,r.b(.915,1.68),r.pick(palette),rng(i+z),l)
 }
 table(f.sub(-132.494,-531.996,-.236),l)
}
export function drawGarden(b,_,l){
 const f=new Frame(b)
 pavilion(b,l)
 bedsAndWalk(b,l)
 coping(b,l)
 for(let i=0;i<beds.length;i++)sunbed(f.sub(...beds[i]),l,i>4?white:teal)
 for(let [x,z]of bedsAt){
  f.pole(x,z,.186,.417,.043,white,M.METAL)
  f.pole(x,z,.598,.07,.313,white,M.METAL,.314,10)
 }
}
export function gardenWalls(g){
 g.poly(water,.049)
 for(const place of ladders)g.rect(new Frame(null,...place),0,-.463,.74,.206,.037)
 for(const [x,z,w]of granite)g.disc(x,z,w*.934)
 g.disc(-151.744,-555.204,radius-.244)
 g.disc(-145.371,-557.651,4.164)
 for(const a of [-.536,0,.536]){
  const q=lounge(null).sub(0,0,-a)
  g.rect(q,0,(landing+outer)/2-.148,.046,outer-landing+.181,.026)
 }
 for(const s of [-1,1]){
  const q=lounge(null).sub(0,0,arcEnd*s)
  g.rect(q,0,(4.487+outer)/2,.056,outer-4.487,.03)
 }
 for(let p of beds)g.rect(new Frame(null,...p),0,-.098,.714,1.955,.043)
 for(let [x,z]of bedsAt)g.disc(x,z,.293)
 g.disc(-132.494,-531.996,1.094)
 for(let [x,z,w,d]of surrounds)g.poly(arc(x,z,w,d,0,TAU,18).slice(1).flat(),.038)
 for(let i=1;i<arcBed.length;i++)g.wall(...arcBed[i-1],...arcBed[i],.262)
}
const centre=lounge(null)
export function gardenGrade(x,z){
 const X=x-centre.x,Z=z-centre.z
 if(x< -141&&z< -544.936){
  const a=atan2(X*centre.u+Z*centre.v,Z*centre.u-X*centre.v),r=hypot(X,Z)
  if(Math.abs(a)<arcEnd&&r>=4.487&&r<=outer){
   return deck+rise*(steps-Math.max(0,Math.ceil((r-landing)/tread)))
  }
 }
 if(inside(x,z,paving))return deck
 if(walks.some(v=>inside(x,z,v)))return .182
 return null
}
