// The raised roadbed between Churchill and the California Avenue subway.
// Profiles use the 2020 survey relative to the two edge streets. Heights
// return to the game's common datum at both tie-ins.
import {Frame,segment,up} from './mesh.js'
import {M,pi,abs,min,max,ceil,smooth,mix,rng,tint} from './palette.js'
import {tuft} from './garden.js'
import {sign} from './atlas.js'
import {southLimit} from './caltrainChurchill.js'
import {calPost,calPosts} from './caltrainPlan.js'

export const southToe=2478
export function lineRise(z){
 if(z<=southLimit||z>=southToe)return 0
 return .611*smooth(southLimit,1640,z)+.206*smooth(1590,1762,z)
  -.221*smooth(1774,1971,z)-.105*smooth(1940,2130,z)
  +.09*smooth(2140,2270,z)-.581*smooth(2270,southToe,z)
}
// West and east edges of the service path, with small deviations at
// the trees in Peers Park. Cut back to the previous track fence before
// the bicycle tunnel approach so its landings remain unobstructed.
const boundary=[
 [southLimit,null,null],[1421.8,-201.06,-186.62],[1434.72,-204.16,-186.36],
 [1454.98,-204.16,-186.31],[1460.26,-201.31,-186.31],
 [1652.75,-201.32,-186.14],[1839.2,-201.19,-186.16],
 [1898.97,-200.48,-186.04],[1946.75,-198.878,-185.95],
 [1961.25,-201.18,-185.89],[2048.75,-201.24,-185.92],
 [2065.77,-199.935,-185.85],[2075.48,-201.58,-185.84],
 [2186.2,-201.97,-185.82],[2220.5,-204.75,-185.76],
 [2353.3,-204.8,-185.57],[2445.33,-204.73,-185.57],
 [2458,-203.54,-185.63],[southToe,null,null]
]
function routeEdge(track,i,d){
 const q=boundary[i]
 return q[d>0?1:2]??(track(q[0],d,true)-d*2.34)
}
// Retain mature park trees that stand outside the jog in the fence.
// A constant-width buffer would remove two of the surveyed trunks.
export function beyondWestFence(x,z,r){
 if(z<=boundary[1][0]||z>=boundary.at(-2)[0]||x> -199.8||x< -206)return false
 let i=2
 while(z>boundary[i][0])i++
 const [a,A]=boundary[i-1],[c,C]=boundary[i]
 return x+r+.05<mix(A,C,(z-a)/(c-a))
}
const steel=0x686d69,dark=0x424640,stone=0xa8a18e,aluminium=0xa5a6a1
export function railNotice(f,j){
 // A two-sided placard on the boundary mesh, set below the top tube.
 const q=f.sub(j,0)
 q.box(0,1.537,0,.568,.392,.046,aluminium,M.METAL)
 for(const face of [q,q.sub(0,0,pi)]){
  face.front(0,1.537,.026,.541,.366,0xf4eee0)
  face.front(0,1.632,.03,.507,.129,0xb92528)
  sign(face,0,1.633,.034,.445,.093,'DANGER',0xffffff,'Narrow',700,4)
  sign(face,0,1.513,.034,.467,.091,'NO TRESPASSING',0x252b2b,'Narrow',700,1)
  sign(face,0,1.413,.034,.426,.055,'CALTRAIN',0x252b2b,'Narrow',700,2)
 }
}
function perimeter(f,width,l,gate,placard){
 const c=0x535a53,n=ceil(width/3.081),step=width/n
 const a=-width/2,h=2.274
 f.box(0,.191,0,width,.121,.183,stone,M.CONCRETE,31)
 f.front(0,1.258,0,width,1.992,c,M.FENCE,[64,0,64+width/2.22,1.992/2.28])
 // Keep a silhouette when the individual wires fade in the distance.
 f.box(0,h,0,width,.042,.044,steel,M.METAL)
 if(l)f.box(0,.271,0,width,.042,.044,steel,M.METAL)
 for(let i=0;i<n;i+=l?1:2){
  const u=i*step+a
  f.box(u,1.252,0,.067,2.095,.062,c,M.METAL,31)
  if(l===2)f.box(u,2.301,0,.084,.052,.081,aluminium,M.METAL,31)
 }
 if(!l)return
 if(gate){
  const x=a+step
  for(let s of [-1,1]){
   const q=f.sub(x,0,s<0?pi:0)
   q.box(.064,1.244,0,.067,2.061,.093,dark,M.METAL)
   q.beam([.062,.31,0],[step,2.206,0],.052,.062,steel,M.METAL)
   for(const y of [.427,1.915])q.box(step,y,0,.132,.107,.136,steel,M.METAL)
  }
  f.box(x,1.117,0,.407,.083,.14,dark,M.METAL)
 }
 if(placard||gate)railNotice(f,gate?a+step/2:a+step*1.5)
}
function strip(b,[a,c,track,d,x,X,gate,placard],l){
 // The foot of the grey ballast slope broadens into a dry maintenance
 // path. At the two ends there is only enough width for the ballast.
 const edge=(u,z)=>{
  const y=lineRise(z),r=track(z,d,true)-2.062*d,w=(r-u)*d
  const crest=[r,.13+y,z],toe=[r-d*min(w*.857,.18+1.67*y),.128,z]
  return [crest,toe,[u+d*.036,.136,z],[u,.136,z]]
 }
 const p=edge(x,a),q=edge(X,c)
 const band=(i,col,m=M.GRAVEL)=>{
  const args=d>0?[q[i],p[i],p[i+1],q[i+1]]:[p[i],q[i],q[i+1],p[i+1]]
  b.quad(...args,col,m)
 }
 band(0,0x867b6d)
 band(1,0x968977)
 band(2,0x746951,M.SOIL)
 const f=segment(b,x,a,X,c)
 perimeter(f,f.len,l,gate,placard)
 if(l<2||gate)return
 const random=rng(Math.round(a*97)*d)
 const colors=[0xa89454,0xb69e5d,0x94814b,0x7c7f41,0xbd9b64]
 for(let i=0;i<f.len*.33;i++){
  const t=random(),margin=mix(abs(p[2][0]-p[1][0]),abs(q[2][0]-q[1][0]),t)
  if(margin<.33||random()>.7)continue
  for(let j=0;j<4;j++){
   const side=d*min(margin*.67,random.b(.14,.478))
   tuft(f,(t-.5)*f.len+random.b(-.45,.45),.118,-side,random.b(.24,.56),random.b(.11,.405),random.pick(colors),random)
  }
 }
}
function relay(b,[x,z],l){
 const f=new Frame(b,x,z,-pi/2,.136)
 f.box(0,.147,0,4.705,.29,3.151,stone,M.CONCRETE)
 f.box(0,1.595,0,4.398,2.636,2.891,0xc3c3b8,M.FLUTED_METAL)
 f.box(0,2.881,0,4.535,.151,3.027,0xd3d3c9,M.METAL)
 if(!l)return
 for(const s of [-1,1]){
  const q=f.sub(0,0,s>0?0:pi)
  for(const x of [-2.163,2.163])q.box(x,1.557,1.461,.084,2.576,.067,aluminium,M.METAL)
  q.box(1.365,1.88,1.461,.826,1.124,.236,aluminium,M.METAL)
  for(let i=0;i<10;i++)q.box(1.365,1.63+i*.068,1.592,.698,.027,.038,steel,M.METAL)
 }
 const door=f.sub(-.695,1.456)
 door.box(0,1.39,.014,1.238,2.23,.068,steel,M.METAL)
 door.box(0,1.394,.068,1.141,2.131,.053,aluminium,M.METAL)
 door.box(.438,1.306,.123,.093,.221,.063,dark,M.METAL)
 door.front(0,1.822,.101,.583,.133,0xb5282d)
 sign(door,0,1.822,.109,.523,.099,'CALTRAIN',0xf2eddb,'Narrow',700,3)
}
export function lineLandscape(insert,world,track){
 const g=world?.nav
 for(const d of [-1,1])for(let i=1;i<boundary.length;i++){
  const a=boundary[i-1][0],c=boundary[i][0],x=routeEdge(track,i-1,d),X=routeEdge(track,i,d)
  const n=ceil((c-a)/17.5)
  for(let j=0;j<n;j++){
   const u=mix(a,c,j/n),v=mix(a,c,(j+1)/n),A=mix(x,X,j/n),B=mix(x,X,(j+1)/n)
   const gate=d<0&&j===0&&(a===1421.8||a===1946.75||a===2353.3)||d>0&&j===1&&a===2220.5
   const placard=(i*3+j)%5===0
   insert((A+B)/2,(u+v)/2,strip,[u,v,track,d,A,B,gate,placard],12)
   g?.wall(A,u,B,v,.052,1)
  }
 }
 insert(-202.316,1446.962,relay,[-202.316,1446.962],4)
}

// The existing contact wire sits at y=6.31. Each surveyed bay carries
// a suspended messenger, a feed wire and the static wire on the mast.
const grey=0x454644,upper=9.711,lower=8.429
export function wireHead(f,l){
 f.box(0,8.884,0,.181,.342,.2,steel,M.METAL)
 f.box(0,9.352,0,.071,.725,.078,dark,M.METAL)
 f.box(-.264,lower,0,.689,.064,.064,aluminium,M.METAL)
 f.box(0,upper,0,.232,.059,.115,aluminium,M.METAL)
 if(!l)return
 for(let i=0;i<9;i++)
  f.box(0,9.094+.065*i,0,.205,.029,.211,0x565958,M.METAL,31)
 f.box(-.533,lower,0,.137,.104,.213,steel,M.METAL)
 f.beam([-.531,lower,0],[0,8.07,0],.044,.058,steel,M.METAL)
}
function span(b,[a,c,track,d,x,X,first],l){
 const n=max(4,ceil((c-a)/7.3)),sag=.312*((c-a)/65)**2
 const cables=(i)=>{
  const t=i/n,z=mix(a,c,t),y=lineRise(z),crown=4*sag*t*(1-t),m=mix(x,X,t)
  return [[track(z,d,true),7.25+y-crown,z],[m,upper+y-crown*1.64,z],[m-.533*d,lower+y-crown*2.1,z]]
 }
 let p=cables(0)
 for(let i=1;i<=n;i++){
  const q=cables(i)
  for(let k=0;k<(first?1:3);k++){
   const r=k===2?.011:.015
   b.tube(p[k],q[k],r,r,grey,M.METAL,4,false)
  }
  if(i<n&&l){
   const [u,h,t]=q[0],at=6.31+lineRise(t)
   b.tube([u,at,t],q[0],.009,.009,steel,M.METAL,4,false)
   if(l===2)b.tube([u,at-.012,t],[u,at+.059,t],.023,.023,aluminium,M.METAL,5,false)
  }
  p=q
 }
}
export const wireStart=1392,wireEnd=calPosts.at(-1)[0]
export function overhead(insert,track){
 for(const d of [-1,1]){
  let a=wireStart,x=track(a,d,true)-d*(d>0?3.254:3.275)
  for(const pair of calPosts){
   const c=pair[d>0?0:1],X=calPost(track,c,d)
   insert((x+X)/2,(a+c)/2,span,[a,c,track,d,x,X,a===wireStart],(c-a)/2+3)
   a=c;x=X
  }
 }
}
