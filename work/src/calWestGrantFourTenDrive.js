// The west parking bay runs farther back than the east one. The two
// ramps have separate profiles from raw survey heights against the walk.
import {M,pi,mix} from './palette.js'
import {fleet} from './calWestGrantParking.js'
import {guard} from './calBirchJoinery.js'
import {sign} from './atlas.js'
import {span} from './willowApproachCraft.js'

const gate=0x693d3b,steel=0x433638,stone=0xc8b89b,cap=0xdfcdaf,paint=0xe1d7c5
const entries=[
 {a:-111.397,b:-105.431,A:-117.749,B:-104.856,back:258.298,break:289.147,
  latch:293.84,seam:-106.427,
  grade:[[284.126,-1.469],[286.418,-1.321],[288.493,-1.077],[290.982,-.624],[293.826,-.187],[295.75,.087],[297.054,.156],[298.514,.153]]},
 {a:-35.962,b:-28.398,A:-36.495,B:-23.307,back:266.214,break:288.825,
  latch:294.55,seam:-34.623,
  grade:[[284.94,-1.391],[286.268,-1.327],[288.813,-1.121],[291.215,-.772],[293.514,-.351],[295.762,-.038],[297.837,.151],[298.621,.151]]}
]
function level(t,z){
 if(z<=t.grade[0][0])return t.grade[0][1]
 for(let i=1;i<t.grade.length;i++){
  const [u,y]=t.grade[i-1],[v,h]=t.grade[i]
  if(z<=v)return mix(y,h,(z-u)/(v-u))
 }
 return t.grade.at(-1)[1]
}
// A low earthen return around the large sequoia east of the gate.
function grade(x,z){
 for(let t of entries){
  if(z<t.back||z>t.grade.at(-1)[0])continue
  if(x<(z>t.break?t.a:t.A)||x>(z>t.break?t.b:t.B))continue
  if(t===entries[1]&&x> -28.718&&z<272.468)return .239
  return level(t,z)
 }
 return null
}
const stalls=[
 [-114.826,262.479,pi,1,0xe2dfd5,-1.469],
 [-114.826,265.168,0,2,0x282f32,-1.469],
 [-114.826,267.857,pi,1,0x818b96,-1.469],
 [-114.826,273.235,pi,3,0x494e52,-1.469],
 [-114.826,281.302,pi,0,0xe4e2d7,-1.469],
 [-26.265,274.023,0,1,0x88929c,-1.391],
 [-26.265,279.401,pi,2,0x232933,-1.391]
]
export const rearParking=fleet(stalls)
function ironwork(f,l,t,east){
 const z=t.latch,h=level(t,z),a=east?t.seam:t.a+.145,b=east?t.b-.145:t.seam
 const q=f.sub((a+b)/2,z,0,h)
 for(let x of [t.a+.12,t.seam,t.b-.12]){
  f.box(x,h+.93,z,.168,2.097,.171,steel,M.METAL,31)
  f.box(x,h+1.977,z,.211,.091,.208,gate,M.METAL)
 }
 // The top rail dips toward the middle on the east pair.
 for(let s of [-1,1]){
  const w=(b-a)/2-.119,p=q.sub(s*((b-a)/4-.041),.017*s)
  const upper=x=>east?1.688+s*x*.122:1.722
  for(let y of [.156,1.133])p.box(0,y,0,w,.066,.089,gate,M.METAL)
  p.beam([-w/2,upper(-w/2),0],[w/2,upper(w/2),0],.061,.066,gate,M.METAL)
  const n=Math.round(w/(l?.118:.218))
  for(let j=0;j<=n;j++){
   const x=w*(j/n-.5),h=upper(x)-.037
   p.box(x,.099+h/2,.006,.031,h,.033,gate,M.METAL,15)
  }
 }
 const k=east?-1:1,x=(t.seam+(east?t.a:t.b))*.5,w=Math.abs(t.seam-(east?t.a:t.b))
 const r=f.sub(x,z+.043,0,h)
 r.box(0,1.393,0,w-.094,.083,.093,gate,M.METAL)
 for(let j=0;j<8;j++)r.box(w*(j/8-.438),1.146,.003,.033,2.087,.054,gate,M.METAL,31)
 r.box(0,.721,.036,w-.123,1.182,.051,gate,M.FLUTED_METAL)
 r.box(0,2.222,.019,w-.126,.064,.075,steel,M.METAL)
 if(!l)return
 r.box(-k*.356,1.105,.083,.132,.209,.049,steel,M.METAL)
 r.disk(-k*.356,1.104,.128,.033,.031,0xb28f50,M.METAL,7)
 for(let [i,x]of (east?[-1.018,-.421,.051]:[1.728]).entries()){
  const p=q.sub(x,.077)
  p.box(0,.967,0,.433,.354,.021,paint,M.METAL)
  p.front(0,1.073,.014,.387,.067,i===1?0xd79c2f:0xd2b8b0,M.MATTE)
  const words=east?[['NO','PARKING'],['CAUTION','GATE'],['PRIVATE','PARKING']][i]:['PRIVATE','PARKING']
  sign(p,0,.977,.021,i===0&&east?.113:.338,.042,words[0],steel,'Sans',600,2)
  sign(p,0,.896,.022,i===1?.217:.349,.041,words[1],steel,'Sans',630,2)
 }
}
function curb(f,x,z,X,Z,y){
 const p=span(f,x,z,X,Z)
 p.box(0,(y-1.714)*.5,0,p.len,y+1.714,.201,stone,M.CONCRETE,3)
 p.box(0,y+.013,0,p.len,.076,.244,cap,M.STONE,51)
}
function draw(f,l){
 for(let [i,t]of entries.entries()){
  const sorted=[t.back,t.break,...t.grade.map(a=>a[0])].sort((a,b)=>a-b)
  for(let j=1;j<sorted.length;j++){
   const z=sorted[j-1],Z=sorted[j],y=level(t,z),h=level(t,Z)
   const [x,X]=z>=t.break?[t.a,t.b]:[t.A,t.B]
   f.b.quad(f.p(x,h,Z),f.p(X,h,Z),f.p(X,y,z),f.p(x,y,z),0x8c857a,M.CONCRETE)
   if(!l||Z<=t.break)continue
   const v=mix(z,Z,.666),u=v+.023
   const a=level(t,v)+.005,b=level(t,u)+.005
   f.b.quad(f.p(x,b,u),f.p(X,b,u),f.p(X,a,v),f.p(x,a,v),0x736958,M.MATTE)
  }
  const far=t.grade.at(-1)[0]-.327
  for(let [x,X]of [[t.a,t.A],[t.b,t.B]]){
   curb(f,x,t.break,x,far,i?.44:.413)
   curb(f,x,t.break,X,t.break,i?.693:.612)
   curb(f,X,t.back,X,t.break,i?.519:.587)
  }
  curb(f,t.A,t.back,t.B,t.back,.952)
  ironwork(f,l,t,i===1)
  const z=i?272.679:261.135,x=i?-26.27:-114.83
  for(let j=0;j<(i?5:9);j++)f.flat(x,t.grade[0][1]+.006,z+j*2.689,5.122,.089,paint,M.MATTE)
 }
 f.box(-26.013,-.721,269.332,5.41,1.92,6.272,0x91836c,M.STONE,31)
 f.flat(-25.997,.247,269.331,5.256,6.119,0x736041,M.SOIL)
}
function block(g,f){
 for(let t of entries){
  for(let x of [t.a,t.b])guard(g,f,x,t.break,x,t.grade.at(-1)[0]-.329,.106)
  guard(g,f,t.a,t.latch,t.b,t.latch,.117)
  g.rect(f,(t.A+t.B)*.5,(t.back+t.break)/2,t.B-t.A,t.break-t.back,.078)
  g.rect(f,(t.a+t.b)*.5,(t.break+t.latch)/2,t.b-t.a,t.latch-t.break,.021)
 }
 rearParking.occupy(g)
}
export const terrain={grade,draw,block}
