// Four low risers off the pavement on either side of the small tree,
// a quarter turn, then the two six-step flights meet under the blue tile.
import {M,rng,tint} from './palette.js'
import {guard} from './calBirchJoinery.js'
import {bush,tuft} from './garden.js'
import {span} from './willowApproachCraft.js'

const C=-70.685,brown=0x78433c,board=0x984f40,iron=0x493530
const stone=0xb4a58f,pale=0xdaceb9,dark=0x736044
const entry=1.589,turn=.724,base=.149,inner=1.624,toe=3.667,edge=6.071
const start=297.211,end=295.711,back=293.09
const blocks=[[-inner,inner,291.313,end,entry]]
for(let s of [-1,1]){
 const step=(x,X,z,Z,h)=>blocks.push([s>0?x:-X,s>0?X:-x,z,Z,h])
 step(toe,edge,back,end,turn)
 for(let j=0;j<4;j++)step(toe,edge,start-(j+1)*(start-end)/4,start-j*(start-end)/4,base+(turn-base)*(j+1)/4)
 for(let j=0;j<6;j++)step(toe-(j+1)*(toe-inner)/6,toe-j*(toe-inner)/6,back,end,turn+(entry-turn)*(j+1)/6)
}
const box=(x,z,X,Z,h,c,m)=>[[x,z,X,z,X,Z,x,Z],h,c,m]
export const landings=[
 box(-105.399,290.315,-36.035,298.573,.142,0x747133,M.GRASS),
 box(-122.92,289.172,-111.421,298.499,.141,0x6a5436,M.SOIL),
 box(-28.391,288.847,-20.525,298.611,.144,0x62462c,M.SOIL),
 box(-117.838,258.056,-105.003,258.294,.144,dark,M.SOIL),
 box(-36.369,265.315,-23.275,266.228,.143,dark,M.SOIL),
 ...[-1,1].map(s=>box(C+(s<0?-edge:-.029+toe),start,C+(s<0?-toe+.029:edge),298.557,base,stone,M.CONCRETE)),
 box(C-toe+.059,end,C+toe-.059,298.502,.151,0x7c5b42,M.SOIL),
 ...blocks.map(([x,X,z,Z,h])=>box(C+x,z,C+X,Z,h,h===entry?0xbead96:0xaba190,h===entry?M.STONE:M.CONCRETE))
]
function rail(p,x,z,X,Z,h,H,plain=false){
 const v=span(p,x,z,X,Z),a=-v.len/2,b=v.len/2
 // The stepped curb is solid up to the sloped timber hand rail.
 const left=v.p(a,.104,.066),right=v.p(b,.104,.066)
 const top=v.p(b,H+.267,.066),from=v.p(a,h+.267,.066)
 v.b.quad(left,right,top,from,pale,M.STUCCO)
 v.b.quad(v.p(b,.104,-.066),v.p(a,.104,-.066),v.p(a,h+.267,-.066),v.p(b,H+.267,-.066),pale,M.STUCCO)
 const depth=plain?.174:.143
 for(let i=0;i<2;i++){
  const u=.282+i*.222
  v.beam([a+.014,h+u,0],[b-.014,H+u,0],.199,depth,i?brown:board,M.PLANK)
 }
 v.beam([a+.015,h+.651,0],[b-.016,H+.651,0],.061,.187,brown,M.PLANK)
 for(let q of [-1,1]){
  const x=q*(v.len*.5-.153),y=h+(H-h)*(x-a)/v.len
  v.box(x,y+.406,.006,.123,.619,.161,brown,M.PLANK)
 }
}
function clipped(f,l,g,x,z,w,d,h,bed,r){
 if(g)return g.rect(f,x,z,w,d,.045)
 const n=Math.ceil(w/.634)
 if(bed){
  f.box(x,.614,z,w-.017,1.051,d-.106,0xb7a881,M.STUCCO,15)
  f.box(x,1.165,z,w+.037,.116,d+.013,pale,M.CONCRETE,31)
 }
 const y=bed?1.194:.117,c=0x52622d
 f.box(x,y+h*.482,z,w-.093,h*.923,d-.125,tint(c,.951),M.MOSS,31)
 f.box(x,y+h*.512,z,w,h,d,c,M.SHRUB,31)
 if(l)for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5)+r.b(-.084,.084)
  f.ball(u,y+h+r.b(-.117,.013),z+d*r.b(.184,.34),.389,r.pick([0x677c37,0x5d7335,0x5d6a2f]),M.LEAF,r.b(.134,.208),d*.258,6)
 }
}
function garden(f,l,g){
 const r=rng(43212)
 for(let [x,z,w,d,h,b]of [
   [-94.747,292.768,17.851,1.629,2.344,0],[-80.693,291.872,8.41,1.715,1.473,1],
   [-61.614,291.885,7.329,1.724,1.534,1],[-48.432,292.707,17.439,1.583,2.266,0],
   [-27.628,293.476,1.144,7.861,.834,0],[-112.315,292.739,1.197,6.687,.961,0]
 ])clipped(f,l,g,x,z,w,d,h,b,r)
 if(g)return
 for(let [x,z]of [[-81.87,296.373],[-99.312,296.074],[-56.893,296.11]]){
  for(let s of [-1,1]){
   f.pole(x+.381*s,z,.079,1.975,.037,0x906338,M.PLANK,.041,7)
   for(let y of [.88,1.594])f.pipe([x+.381*s,y,z],[x,y-.053,z],.014,0x35523b,M.MATTE,.013,5)
  }
 }
 for(let x of [-84.286,-50.278]){
  f.ball(x,.522,296.717,.291,0x16734c,M.FABRIC,.467,.309,8)
  f.pole(x,296.717,.912,.136,.127,0x789035,M.FABRIC,.079,7)
 }
 for(let x of [-47.289,-54.113,-63.925,-81.16,-87.26])f.ball(x,.263,296.204,.563,0x958167,M.STONE,.362,.405,7)
 if(!l)return
 for(let x of [-58.174,-60.474,-82.134,-79.733]){
  for(let j=0;j<3;j++)bush(f,x+.544*j,.131,294.662,.51,r.b(.79,1.082),r.pick([0x526125,0x743d24,0x89803e]),r,1)
 }
 for(let j=0;j<77;j++){
  const x=r.b(-116.91,-37.18),z=r.b(294.62,298.251)
  if(x> -112&&x< -104.72||x> -76.994&&x< -64.411)continue
  tuft(f,x,.139,z,.163,.213,r.pick([0x826939,0x6d783b,0x596a30]),r)
 }
}
function risers(f,l,g){
 const q=f.sub(C,0)
 if(g){
  guard(g,q,-inner,291.478,inner,291.478,.037)
  guard(g,q,-toe,end,toe,end,.077)
  for(let s of [-1,1]){
   guard(g,q,s*toe,end,s*toe,start,.084)
   guard(g,q,s*edge,back,s*edge,start,.079)
   guard(g,q,s*inner,back,s*edge,back,.078)
   guard(g,q,s*inner,291.48,s*inner,back,.069)
   g.post(q,s*6.341,295.918,.067)
  }
  g.post(q,-2.806,297.187,.174)
  return
 }
 for(let [x,X,z,Z,h]of blocks){
  const upper=X-x<.593,lower=z>=end
  const faces=lower?13:upper?3+(x>0?4:8):3
  if(h!==turn||lower)q.box((x+X)/2,(h+.08)/2,(z+Z)/2,X-x,h-.08,Z-z,stone,M.CONCRETE,faces)
  else q.box((x+X)/2,(h+.08)/2,(z+Z)/2,X-x,h-.08,Z-z,stone,M.CONCRETE,x>0?6:10)
  if(!l)continue
  if(z>=end)q.flat((x+X)/2,h+.003,Z-.043,X-x-.116,.039,0x897964,M.MATTE)
  else if(X-x<.593)q.flat((x+X)/2,h+.004,(z+Z)/2,.046,Z-z-.109,0x928169,M.MATTE)
 }
 rail(q,-inner,end+.018,inner,end+.018,entry,entry,true)
 for(let s of [-1,1]){
  for(let x of [toe,edge]){
   rail(q,s*x,end,s*x,start,turn,base)
   q.front(s*x,(base+.371)*.5,start+.001,.132,base+.163,pale,M.STUCCO)
  }
  rail(q,s*inner,end+.011,s*toe,end+.011,entry,turn)
  rail(q,s*inner,back-.002,s*toe,back-.002,entry,turn)
  rail(q,s*toe,back-.009,s*(edge+.02),back-.009,turn,turn)
  rail(q,s*(edge+.023),back+.113,s*(edge+.023),end-.014,turn,turn)
  const lamp=q.sub(s*6.341,295.918)
  lamp.pole(0,0,.094,1.962,.037,iron,M.METAL,.036,7)
  lamp.pole(0,0,2.054,.081,.084,brown,M.METAL,.103,9)
  lamp.ball(0,2.242,0,.146,0xffe8c2,M.GLOW,.161,.146,10)
 }
 // Red double check valve and its low capped risers under the rail.
 const h=q.sub(-2.806,297.187)
 for(let x of [-.186,.186]){
  h.pole(x,0,.133,.721,.057,0x9b3621,M.METAL,.055,8)
  for(let y of [.429,.681])h.pole(x,0,y,.074,.093,0xb13c25,M.METAL,.092,8)
  h.disk(x,.814,.066,.091,.082,0xbba88a,M.METAL,8)
 }
 h.pipe([-.277,.638,0],[.277,.638,0],.067,0x963a25,M.METAL,.064,8)
 const r=rng(774132)
 for(let [x,z,w]of [[-1.946,296.468,.583],[1.308,296.314,.531],[2.544,297.336,.662],[.366,296.744,.347]])
  bush(q,x,.146,z,w,r.b(.65,1.017),r.pick([0x656e2d,0x706832,0x614120]),r,l?1:0)
}
export function stairs(f,l,g){
 risers(f,l,g)
 garden(f,l,g)
}
