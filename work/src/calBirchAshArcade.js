// 409 Sherman. Five arched openings, four rows of French windows on
// each floor, black shutters, iron balcony guards and curved hoods.
import {M,tint,sin,cos,pi} from './palette.js'
import {sign} from './atlas.js'
import {panel} from './calBirchJoinery.js'
const warm=0xe7dbbf,shade=0xb5a893,ink=0x2f3031,glass=0x4c5759,wood=0x6a4e38
export const arcX=-23.622,arcFront=116.011,arcHead=10.794,arcWidth=13.167
const bay=2.466,spring=2.237,key=3.327,radius=.966
function canopy(q,l){
 const N=[8,12,16][l],K=[3,5,7][l],c=0x383a3e
 const p=(i,j)=>q.p(.906*cos(pi*i/N),.97*sin(pi*i/N)*cos(j*pi*.5/K),.102+.903*sin(pi*i/N)*sin(j*pi*.5/K))
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){
  const a=p(i,j),b=p(i+1,j),d=p(i,j+1),e=p(i+1,j+1),col=tint(c,j%2?.964:1.044)
  if(!i)q.b.tri(a,b,e,col,M.FABRIC)
  else if(i===N-1)q.b.tri(a,b,d,col,M.FABRIC)
  else q.b.quad(a,b,e,d,col,M.FABRIC)
 }
 for(let i=0;i<N;i++){
  const a=p(i,K),b=p(i+1,K),e=b.slice(),d=a.slice()
  d[1]-=.087;e[1]-=.087
  q.b.quad(a,b,e,d,c,M.FABRIC)
 }
}
function sash(q,l,k){
 q.front(0,.975,.012,1.674,2.08,0x8a7962,M.STUCCO)
 q.front(0,1.024,.026,1.237,2.029,k%2?glass:0x445355,M.WINDOW)
 for(let a of [-1,1]){
  q.box(a*.719,.974,.06,.328,2.094,.109,ink,M.FLUTED_METAL,61)
  q.front(a*.56,1.049,.044,.071,2.075,warm,M.PLANK)
  if(l)q.front(a*.289,1.011,.051,.032,1.982,shade,M.METAL)
 }
 q.front(0,1.024,.052,.097,1.973,warm,M.PLANK)
 for(let j=0;j<5;j++)q.front(0,.213+j*.394,.062,1.091,.043,warm,M.PLANK)
 q.box(0,-.046,.066,1.426,.111,.266,warm,M.STONE,61)
 q.box(0,-.142,.056,1.247,.097,.208,shade,M.STONE,61)
 const n=l===2?9:5
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*1.286
  q.pole(x,.317,-.003,.919,.017,ink,M.METAL,.015,5)
  if(l)q.pole(x,.317,.738,.045,.039,ink,M.METAL,.03,5)
 }
 for(let h of [.12,.615,.859])q.box(0,h,.317,1.353,.039,.042,ink,M.METAL,63)
 for(let a of [-1,1])q.box(a*.65,.855,.208,.044,.041,.25,ink,M.METAL,63)
 canopy(q.sub(0,0,0,1.844),l)
}
function arch(q,l,g,i){
 const left=!i?-arcWidth/2+2*bay:-bay/2,right=i===4?arcWidth/2-2*bay:bay/2
 if(g){
  for(let [a,b]of [[left,-radius],[radius,right]])g.rect(q,(a+b)*.5,-.214,b-a,.438,.019)
  return
 }
 for(let [a,b,s]of [[left,-radius,-1],[radius,right,1]]){
  panel(q,a,b,.054,key,0,warm)
  panel(q,a,b,.058,key,-.451,shade)
  q.box(s*radius,1.172,-.225,.014,2.147,.45,shade,M.STUCCO,s<0?4:8)
 }
 const n=l?16:9
 const p=(j,z,r=radius)=>q.p(r*cos(pi*j/n),spring+r*sin(pi*j/n),z)
 for(let j=0;j<n;j++){
  for(let z of [0,-.451]){
   const a=p(j,z),b=p(j+1,z),c=a.slice(),d=b.slice()
   c[1]=q.p(0,key,0)[1];d[1]=c[1]
   if(!z)q.b.quad(b,a,c,d,warm,M.STUCCO)
   else q.b.quad(a,b,d,c,shade,M.STUCCO)
  }
  q.b.quad(p(j,0),p(j+1,0),p(j+1,-.451),p(j,-.451),shade,M.STUCCO)
  if(l)q.b.quad(p(j,.032),p(j,.032,1.014),p(j+1,.032,1.014),p(j+1,.032),0xd5c5a8,M.STONE)
 }
 const central=i===2
 const r=q.sub(0,-1.682)
 r.front(0,1.78,.017,bay-.239,3.238,shade,M.STUCCO)
 if(i===0||i===4){
  r.box(0,1.214,.041,1.034,2.222,.088,wood,M.PLANK,61)
  r.front(0,1.549,.093,.836,1.294,glass,M.WINDOW)
  r.front(0,.522,.097,.849,.577,0x70563c,M.PLANK)
  if(l)r.pole(.341,.123,.947,.349,.026,0xb7a47c,M.CHROME,.026,6)
 }else if(central){
  r.box(0,1.446,.022,1.944,2.53,.137,wood,M.PLANK,61)
  r.front(0,1.496,.101,1.836,2.438,0x394641,M.WINDOW)
  for(let i=-4;i<=4;i++)r.front(i*.222,1.203,.109,.043,1.984,wood,M.PLANK)
  for(let y of [.296,.848,1.487,2.168])r.front(0,y,.121,1.833,.062,0x846647,M.PLANK)
  for(let i=-2;i<=2;i++)r.beam([0,2.203,.121],[i*.387,2.676,.121],.03,.036,warm,M.PLANK)
  for(let side of [-1,1])r.pole(.133*side,.198,.904,.521,.019,0xb19a6d,M.CHROME,.019,6)
 }else{
  const a=i===1?1:-1
  r.box(a*.951,1.191,.061,.55,2.234,.081,wood,M.PLANK,13)
  r.box(-a*.163,1.579,.091,.741,.521,.084,0x6a5940,M.METAL,61)
  r.front(-a*.163,1.579,.136,.687,.474,0xcebb95,M.METAL)
  sign(r,-a*.163,1.605,.147,.429,.139,i===1?'407':'409',0x422c1c,'Serif',590,2)
 }
 q.box(0,3.268,-.911,.256,.073,.257,0xffe6b8,M.GLOW,47)
}
export function arches(f,g,l){
 const q=f.sub(arcX,arcFront,pi)
 for(let i=0;i<5;i++)arch(q.sub((i-2)*bay,0),l,g,i)
 if(g)return
 q.box(0,key+.058,-.881,arcWidth,.112,1.725,shade,M.STUCCO,32)
 panel(q,-arcWidth/2,arcWidth/2,key,arcHead,0,warm)
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)sash(q.sub((i-1.5)*3.075,0,0,3.911+3.361*j),l,i+3*j)
 q.box(0,arcHead-.251,.084,arcWidth+.022,.148,.228,0xcfc0a1,M.STONE,61)
 q.box(0,arcHead-.064,.107,arcWidth+.118,.173,.347,0xf0e5c9,M.STUCCO,61)
 q.disk(0,3.515,.047,.224,.214,shade,M.STONE,12)
 q.disk(0,3.515,.078,.149,.156,warm,M.STONE,12)
 if(l)for(let x of [-6.156,-3.695,-1.233,1.233,3.695,6.156]){
  q.box(x,2.186,.063,.123,.277,.151,0x8b7559,M.METAL,61)
  q.box(x,2.179,.142,.099,.204,.123,0xf3d8a5,M.GLOW,61)
  q.disk(x,10.229,.031,.123,.119,shade,M.STONE,10)
 }
}
