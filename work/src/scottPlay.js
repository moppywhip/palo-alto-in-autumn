import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'

const rubber=0x262d2b,gunmetal=0x484940,yellow=0xf1ae27
const stone=0xb3a792,aluminum=0xacaca6,white=0xe8e6d6

// Follow a 3D centerline with short contiguous steel sections.
function rod(f,n,path,r,c,parts=6){
 let last=path(0)
 for(let j=1;j<=n;j++){
  const p=path(j/n)
  f.pipe(last,p,r,c,M.METAL,r,parts,false)
  last=p
 }
}
export function swing(f,l){
 // A single T with two bucket seats. The scan across the top bar is
 // 2.96 m long, with the center of the tube 2.08 m off the chips.
 f.pole(0,0,-.012,2.09,.076,yellow,M.METAL,.074,l?12:7)
 f.pipe([-1.482,2.08,0],[1.482,2.08,0],.062,yellow,M.METAL,.062,l?12:7)
 f.pole(0,0,0,.056,.117,gunmetal,M.METAL)
 f.pole(0,0,1.937,.111,.082,0xd58c20,M.METAL)
 for(const side of [-1,1]){
  const q=f.sub(side*.869,0,side===-1?.012:-.013)
  const z=side>0?.024:-.052
  f.pipe([1.483*side,2.08,0],[1.505*side,2.08,0],.064,0xb54b27,M.METAL)
  for(const end of [-1,1]){
   const u=.322*end,x=.217*end
   q.pipe([u-.036,2.08,0],[u+.036,2.08,0],.072,0x8a7754,M.METAL)
   q.pipe([u,2.022,0],[x,.792,z],.0097,aluminum,M.METAL,.009,5)
   if(l===2){
    // Alternating pale links in the zinc chain.
    for(let j=0;j<17;j++){
     const t=(j+.53)/17
     q.pole(u+t*(x-u),z*t,2.022-t*1.23,.021,.0158,0x8f8877,M.METAL,.015,5,false)
    }
   }
   for(const leg of [-1,1])q.pipe([x,.804,z],[x,.658,z+.141*leg],.014,gunmetal,M.METAL)
  }
  q.ball(0,.457,z,.211,rubber,M.MATTE,.048,.182,9)
  const h=q.sub(0,z)
  for(let end of [-1,1]){
   // The belt is hollow and the small openings at the bottom are actual
   // gaps between these three straps.
   h.pipe([0,.444,end*.155],[0,.684,end*.173],.033,rubber,M.MATTE)
   h.ball(end*.196,.548,0,.031,rubber,M.MATTE,.153,.142,8)
   if(l)h.ball(end*.225,.636,0,.012,aluminum,M.METAL)
  }
  const n=l?16:8
  const edge=i=>[.219*cos(i*TAU/n),.71+.029*sin(i*TAU/n),.176*sin(i*TAU/n)]
  for(let i=0;i<n;i++){
   const a=edge(i),b=edge(i+1)
   const base=v=>[v[0]*.928,v[1]-.098,v[2]*.916]
   h.beam(a,b,.085,.021,rubber,M.MATTE)
   if(l)h.pipe(base(a),base(b),.017,rubber,M.MATTE,.017,6,false)
  }
 }
}

// The small spring rider is a turtle. The cast shell has a saddle and a
// rolled lip, a short curved neck and four rounded flippers.
export function rocker(f,l){
 const blue=0x78909a,tan=0xb7af90
 f.pole(0,0,-.006,.046,.143,gunmetal,M.METAL)
 f.pole(0,0,.361,.036,.114,gunmetal,M.METAL)
 if(l)rod(f,l===2?75:34,t=>[.093*cos(t*10*pi),.033+t*.339,.093*sin(t*10*pi)],.018,0x32312b)
 else f.pole(0,0,0,.38,.084,rubber,M.METAL)
 const k=l===2?13:8
 f.ball(-.063,.499,0,.336,tan,M.MATTE,.098,.194,k)
 f.ball(-.072,.564,0,.35,blue,M.METAL,.132,.193,k)
 f.ball(-.05,.635,0,.245,0x36484e,M.MATTE,.047,.144,k)
 f.ball(-.31,.641,0,.102,blue,M.METAL,.116,.174,k)
 f.pipe([.191,.552,0],[.32,.84,0],.104,blue,M.METAL,.075,9)
 f.ball(.336,.868,0,.137,blue,M.METAL,.127,.095,k)
 f.ball(.41,.838,0,.097,tan,M.MATTE,.055,.088,k)
 for(let s of [-1,1]){
  for(const end of [-1,1]){
   const p=f.sub(end*.224-.036,s*.169,end*s*.31)
   p.ball(0,.467,0,.084,blue,M.METAL,.061,.107,7)
  }
  f.pipe([.263,.748,0],[.263,.748,s*.249],.021,aluminum,M.METAL)
  f.pipe([.263,.748,s*.12],[.263,.748,s*.256],.028,rubber,M.MATTE)
  f.box(.093,.37,s*.211,.167,.032,.115,gunmetal,M.METAL)
  f.pipe([.024,.424,0],[.119,.37,s*.19],.022,aluminum,M.METAL)
  if(l){
   f.ball(.394,.904,.073*s,.037,ivoryEye,M.MATTE,.043,.017)
   f.ball(.404,.905,.086*s,.02,rubber,M.MATTE,.023,.008)
   for(let i=0;i<4;i++){
    const a=f.sub(-.071,0,(i-1.5)*.598)
    a.ball(0,.581,s*.177,.049,0x496671,M.MATTE,.043,.023,6)
   }
  }
 }
}
const ivoryEye=0xf6e9d5

// The hoop is a fan-shaped opaque backboard on an offset green mast,
// facing the Scott Street end. The concrete apron has no painted key.
export function halfCourt(f,l){
 const green=0x315b4e,paint=0xe7e3d4,red=0xb64b2b
 f.pole(0,0,-.023,3.136,.089,green,M.METAL,.084,l?12:7)
 f.pole(0,0,.021,.118,.141,green,M.METAL)
 f.pipe([0,3.089,0],[0,3.279,1.041],.081,green,M.METAL,.08,9)
 f.pipe([0,2.604,0],[0,3.26,.994],.049,green,M.METAL)
 for(const s of [-1,1]){
  f.pipe([0,3.197,.413],[s*.391,3.532,1.046],.03,green,M.METAL)
  f.box(.391*s,3.399,1.018,.061,.631,.031,green,M.METAL)
 }
 const q=f.sub(0,1.073)
 // The straight lower corners sit below an arched crown.
 const P=[[-.578,2.877],[.578,2.877],[.824,3.209]]
 for(let k=0;k<=16;k++)P.push([.824*cos(pi*k/16),3.423+.553*sin(pi*k/16)])
 P.push([-.824,3.209])
 for(let i=0;i<P.length;i++){
  const a=P[i],b=P[(i+1)%P.length]
  const [u,v,w,y]=[q.p(...a,.032),q.p(...b,.032),q.p(...a,-.032),q.p(...b,-.032)]
  q.b.tri(q.p(0,3.434,.032),u,v,paint,M.MATTE)
  q.b.tri(q.p(0,3.434,-.032),y,w,paint,M.MATTE)
  q.b.quad(w,y,v,u,0xc8bcab,M.METAL)
 }
 const target=0x674837
 for(const x of [-.293,.293])q.front(x,3.287,.034,.039,.448,target)
 for(const y of [3.055,3.522])q.front(0,y,.034,.626,.031,target)
 q.box(0,3.04,.14,.186,.072,.194,red,M.METAL)
 const loop=t=>[.234*sin(t*TAU),3.069,.402+.234*cos(t*TAU)]
 rod(q,l?22:10,loop,.014,0xd04825)
 if(l){
  for(const s of [-1,1]){
   q.pipe([.073*s,2.932,.036],[.181*s,3.064,.244],.012,red,M.METAL)
   for(let y of [3.182,3.593])q.pipe([.39*s,y,.026],[.39*s,y,.041],.018,aluminum,M.METAL)
   for(let j=0;j<10;j++){
    const a=j/10
    const net=t=>{
     const radius=.224-.114*sin(t*2.04),angle=(a+s*t*.152)*TAU
     return [radius*sin(angle),3.062-.421*t,.402+radius*cos(angle)]
    }
    rod(q,l===2?5:2,net,.0046,white,4)
   }
  }
 }
}
export function bocce(f,l){
 const timber=0x827560
 // Two rows of inset sleeper boards. Their geometry sits above a
 // traversable decomposed-granite surface, with no tall wall blocking it.
 for(const s of [-1,1]){
  f.box(9.04*s,.043,0,.128,.147,4.419,timber,M.PLANK)
  f.box(0,.043,2.156*s,18.014,.147,.124,0x98836d,M.PLANK)
  f.box(0,.076,2.228*s,18.224,.064,.033,stone,M.CONCRETE)
  for(let i=-3;i<=3;i++){
   const x=i*2.731
   f.box(x,.063,2.267*s,.122,.152,.087,gunmetal,M.METAL)
   if(l===2)f.pole(x,2.166*s,.111,.009,.014,gunmetal,M.METAL,.013,5)
  }
 }
 if(!l)return
 // One end of a game. Use two distinct colours, a small pallino and paired
 // rings etched into each player's balls. No snagging on loose game pieces.
 for(const [x,z,c] of [[5.05,-.36,white],[4.39,.047,0x385e45],[5.17,-.52,0xb14126],
  [5.074,.27,0x355645],[3.674,-.91,0xb64725],[6.324,-.805,0x255949],[-5.476,.851,0xaf4431]]){
  const r=c===white?.024:.054
  f.ball(x,r-.003,z,r,c,M.MATTE,r,r,10)
  if(c===white||l===1)continue
  for(const k of [-1,1]){
   const q=f.sub(x,z,x+z)
   q.ring(0,r-.003,.026*k,.044,.044,.0031,0xc9b88b,M.MATTE,11,0,TAU)
  }
 }
 const r=rng(61082)
 for(let i=0;i<67;i++){
  const x=r.b(-8.912,8.912),z=r.b(-2.053,2.047)
  f.sub(x,z,r()*pi).flat(0,r.b(.001,.003),0,r.b(.022,.058),.023,
   tint(stone,r.b(.893,1.096)),M.PEBBLE)
 }
}
