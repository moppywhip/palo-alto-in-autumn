// Daylit portions of the two rooms visible from the windows on Alma.
// Coordinates for each start at the door, with the counter in front.
import {M,pi,sin,cos,rng} from './palette.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'

const chalk=0xf2efe8,milk=0xf8f6f0,slate=0x262d3a,petrol=0x144a7c
const maple=0xc5905d,beech=0xdba471,blue=0x397cbe,base=0x155491
const shine=0xffefd8,wood=M.MAPLE,mat=M.METAL,pair=[-1,1]
function portal(t,l){
 t.box(0,1.143,.167,1.081,2.284,.087,0xf4eee6,mat)
 t.box(0,1.124,.218,.993,2.246,.046,blue,M.MATTE)
 t.disk(0,1.449,.243,.26,.26,0xc8d6d8,M.GLASS,28)
 t.ring(0,1.449,.257,.243,.243,.044,milk,mat,28,0,pi*2)
 if(l===2){
  t.box(-.39,1.001,.246,.043,.103,.044,slate,mat)
  t.box(-.339,.994,.295,.144,.031,.032,slate,mat)
 }
}
function planter(t,x,y,z,R,l){
 t.pole(x,z,y,.237,.109,0xbe7954,M.GLAZE,.141,13)
 t.pole(x,z,y+.22,.025,.131,0x594836,M.SOIL)
 bush(t,x,y+.203,z,.278,.344,0x548338,R,l)
 if(l<2)return
 for(let k=0;k<3;k++){
  const a=R.b(-.385,.385),n=R.pick([4,8,12])
  for(let j=0;j<n;j++){
   const v=y+.217-j*.052,u=x+a*.445+.029*sin(j*1.793)
   t.ball(u,v,z+.151+.054*cos(.53*j),.035,R.pick([0x427545,0x5a8a45,0x93a544]),M.MOSS,.049,.032,5)
  }
 }
}
function roundTop(q,l){
 // Curved outside corner, narrow vertical strips of pale oak and a
 // recessed blue foot which returns around the end of the counter.
 const rear=-.789,r=.626,n=l===2?18:9
 q.box(1.589,.552,-.404,3.159,.854,.809,beech,wood)
 q.box(1.581,.092,-.434,3.141,.175,.721,base,mat)
 q.box(1.571,1.003,-.404,3.215,.056,.862,0xb67e50,M.PLANK)
 for(let j=0;j<n;j++){
  const angle=(j+.5)*pi/(2*n),p=q.sub(-r*sin(angle),r*(cos(angle)-1),angle)
  const w=2*r*sin(pi/(4*n))
  p.box(0,.55,-.014,w+.002,.85,.036,j%2?0xd49e68:beech,wood)
  p.box(0,.092,-.065,w*.963,.168,.051,base,mat)
  p.b.tri(q.p(0,1.031,-r),p.p(-w*.52,1.031,.028),p.p(w*.52,1.031,.028),0xb67e50,M.PLANK)
  p.box(0,1.002,-.071,w+.007,.054,.198,0xb67e50,wood)
 }
 q.box(-r,.552,(rear-r)/2,.059,.84,-r-rear,beech,wood)
 for(let x of [.899,2.284]){
  q.box(x,1.049,-.436,.296,.031,.243,slate,mat)
  q.box(x,1.161,-.42,.069,.213,.065,slate,mat)
  q.box(x,1.346,-.4,.518,.357,.054,0x272623,M.MATTE)
  if(l===2)q.box(x,1.301,-.362,.391,.019,.032,0x585854,mat)
 }
}
function bench(q,l){
 q.box(0,.196,0,2.525,.381,.748,base,mat)
 q.box(0,.481,0,2.486,.192,.721,0xbec9d0,M.FABRIC)
 q.box(0,.799,-.291,2.483,.596,.162,0xb0c1ca,M.FABRIC)
 for(let d of pair){
  q.box(d*1.218,.574,0,.096,.855,.766,maple,wood)
  q.box(d*1.142,.763,.057,.141,.397,.608,0x99aebb,M.FABRIC)
  if(l===2){
   q.box(d*1.059,.946,.05,.017,.021,.642,0x855236,M.FABRIC)
   q.box(d*.448,.58,.067,.012,.018,.561,0x947052,M.FABRIC)
  }
 }
}
export function reception(f,l){
 const R=rng(21517)
 const q=f.sub(9.091,-7.257,-pi/2)
 // The slab fills the curved room, clipping its front to each chord.
 const turn=3.741,bend=7.504,end=9.035
 const reach=x=>x<=turn?.046:x<bend?.046+(x-turn)*1.517/(bend-turn):1.563+(x-bend)*3.809/(end-bend)
 const edge=[[-turn,-.046],[turn,-.046],[bend,-1.563],[end,-5.372],[end,-19.022],
  [-end,-19.022],[-end,-5.372],[-bend,-1.563]]
 const outline=edge.flatMap(([x,z])=>{
  const [u,,v]=f.p(x,0,z)
  return [u,v]
 })
 f.b.poly([outline],f.y+.014,0xdad9d5,M.TERRAZZO)
 f.b.poly([outline],f.y+3.669,0xb3774d,M.PLANK)
 for(let x=-8;x<=8;x+=1.261){
  const m=reach(Math.abs(x)+.06)+.017
  f.box(x,3.481,-(18.963+m)*.5,.116,.338,18.963-m,0xa96b41,wood)
 }
 for(let z of [-3.298,-7.479,-12.904]){
  const n=z>-4?7.495:8.877
  f.box(0,3.329,z,2*n,.213,.161,0x9a613f,wood)
  if(l===2){
   f.box(0,3.447,z,2*n,.038,.269,0xa3643d,mat)
   f.box(0,3.201,z,2*n,.041,.269,0x9a623c,mat)
  }
 }
 for(let i=0;i<6;i++){
  q.box(-.066,3.266,-1.981-i*2.508,1.126,.177,.794,chalk,mat)
  q.box(-.061,3.166,-1.981-i*2.508,1.011,.039,.679,shine,M.GLOW)
 }
 f.box(0,1.853,-18.926,18.101,3.702,.177,chalk,M.STUCCO)
 const waiting=q.sub(-3.117,-5.12)
 waiting.box(0,1.532,0,4.196,3.073,.211,chalk,M.STUCCO)
 waiting.box(0,.109,.096,4.198,.188,.076,petrol,mat)
 waiting.box(0,3.091,.021,4.424,.13,.492,beech,wood)
 sign(waiting,.534,1.919,.134,1.452,.205,'Modern Animal',slate,'Serif',781,1,false,true)
 bench(waiting.sub(.556,.546),l)
 for(let x of [-1.21,1.344])planter(waiting,x,3.165,.047,R,l)
 const left=q.sub(-1.012,-10.889,-pi/2),right=q.sub(1.045,-11.419,pi/2)
 for(let [t,c,end]of [[left,chalk,11.842],[right,beech,10.941]]){
  t.box(0,1.512,-.057,end,3.043,.175,c,t===left?M.STUCCO:wood)
  t.box(0,.093,.042,end,.182,.076,petrol,mat)
  t.box(0,3.106,-.035,end,.146,.32,c,mat)
 }
 for(let j=0;j<3;j++){
  portal(right.sub(3.479-j*3.519,0),l)
  const t=left.sub(-4.869+j*.278,0)
  t.pole(0,.15,.642,.941,.026,slate,mat)
  t.box(0,1.534,.121,.102,.084,.131,slate,mat)
 }
 q.box(0,1.561,-16.657,2.187,3.102,.13,chalk,mat)
 portal(q.sub(0,-16.615),l)
 const r=q.sub(1.128,-5.91)
 r.box(2.901,1.52,0,5.858,3.041,.267,maple,wood)
 r.box(2.087,1.694,.152,2.913,2.418,.049,milk,M.MATTE)
 r.front(2.087,1.684,.183,2.78,2.252,0x83a3b6,M.GLASS)
 r.box(2.096,1.011,.275,2.818,.112,.404,milk,M.MATTE)
 r.box(2.755,2.163,.333,1.406,.795,.386,0xe5e7e3,M.MATTE)
 for(let k of pair)r.box(2.755+k*.052,1.949,.554,.013,.198,.037,slate,mat)
 planter(r,2.297,2.567,.401,R,l)
 roundTop(q.sub(1.225,-3.309),l)
 planter(q,1.138,1.037,-3.607,R,l)
 if(l===2){
  for(let x of [-5.251,-3.902,-2.369,-.74,.854,2.12,4.02]){
   f.pole(x,-2.742,3.037,.637,.026,0x3e3c39,mat)
   f.pole(x,-2.741,2.995,.094,.074,shine,M.GLOW)
  }
 }
}
export function dispensary(q,l){
 const sky=0x69a5cc,cream=0xe4ddd0
 q.flat(4.51,.017,-3.768,10.88,7.461,0x888688,M.FABRIC)
 q.box(5.564,3.318,-3.78,12.571,.132,7.544,milk,M.STUCCO)
 for(let j=0;j<4;j++)q.box(.627+j*1.511,3.233,-2.117,.714,.049,.599,shine,M.GLOW)
 q.box(3.692,2.762,-4.635,6.372,1.17,.284,sky,M.STUCCO)
 for(let x of [1.031,6.14])q.box(x,1.136,-4.654,1.409,2.263,.268,sky,M.STUCCO)
 q.box(3.614,.571,-4.442,3.941,1.156,.474,cream,M.PLANK)
 q.box(3.646,1.125,-4.262,3.945,.068,.611,slate,mat)
 q.front(3.547,1.681,-4.416,3.757,1.089,0x790002,78)
 sign(q,3.601,2.726,-4.479,2.884,.494,'pharmacy',milk,'Sans',376,0,false,true)
 for(let i of [0,1]){
  const x=2.578+i*1.931
  q.box(x,2.109,-4.336,1.68,.217,.143,milk,mat)
  sign(q,x,2.114,-4.253,1.561,.147,'drop off    pick up',slate,'Sans',420,0)
  q.box(x,1.338,-4.779,.581,.396,.149,slate,mat)
 }
 for(let j=0;j<4;j++){
  q.box(3.658,.87+.48*j,-6.17,4.734,.061,.58,chalk,mat)
  if(l===2)for(let i=0;i<31;i++)q.box(1.529+.136*i,.994+.48*j,-6.151,.102,.229,.187,i%5?milk:0x9abccc,mat)
 }
 const desk=q.sub(3.504,-2.989)
 desk.box(0,.591,0,.507,1.093,.448,slate,mat)
 desk.box(0,1.297,-.013,.437,.317,.067,slate,mat)
 desk.front(0,1.293,.029,.396,.274,0x6f7972,M.GLASS)
 for(let x of [.718,1.371]){
  q.box(x,.494,-3.514,.612,.104,.607,slate,M.FABRIC)
  q.box(x,.765,-3.774,.602,.607,.106,slate,M.FABRIC)
  for(let d of pair)q.box(x+d*.251,.241,-3.572,.047,.471,.409,slate,mat)
 }
}
