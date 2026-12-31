// 2221 and 2225 share a two-storey lobby. The ladder of blue
// glass above 2225 is framed separately from the screened 2221
// windows, with an open planting box at the north jamb.
import {M,pi,sin} from './palette.js'
import {sign} from './atlas.js'
import {glazing,room,entry,tracklights,counter} from './display.js'
import {span} from './willowApproachCraft.js'
import {site,ash,outline,apron} from './calAshPlan.js'
import {pane,shutter,units,service} from './calAshMasonry.js'
import {outlineFace,envelope,sidewalkPanel} from './calYaleEastDetail.js'
import {row,lot} from './calYaleLots.js'

const p=[-155.569,-165.782,-158.615,-154.808,-138.44,-154.856,
 -138.545,-164.188,-142.328,-164.045,-142.452,-162.777,-147.711,-162.484,-147.713,-165.771]
const plate=apron(),F=ash(null),A=outlineFace(F,p)
const wall=0xbba98c,pale=0xe4d6ba,silver=0xbdbcb9,shade=0x526876,ink=0x272735
const W=A.len,w=7.342,x=-1.442,u=3.879,h=10.461
sidewalkPanel(plate,A,-W/2,W/2,-.119,1.236,.151,0xb3aa9c)
plate.slab(-160.195,-159.066,-162.819,-161.526,0x79553c,M.SOIL,.157)
plate.put(F,[-139.083,-165.995,-139.147,-154.924,
 -128.173,-154.965,-124.928,-166.912],.144,0x59554e,M.ROAD)
const cars=lot(row(-135.547,-162.576,.027,2.487,pi-.018,
 [[3,1],0,[11,8]],5.077))
function planter(q,l){
 const a=q.sub(-4.967,.672)
 a.box(0,.411,0,.989,.534,1.235,0xa49a73,M.STONE,31)
 a.box(0,.658,0,1.037,.096,1.267,0xc8ba97,M.STONE,61)
 a.flat(0,.719,0,.931,1.163,0x685234,M.SOIL)
 if(!l)return
 for(let i=0;i<11;i++){
  const v=a.sub(0,.151*sin(2*i),2.396*i)
  const t=1.357+.339*sin(i*5)
  v.pipe([0,.692,.041],[.118,t,.434],.056,0x586542,M.SHRUB,.016,5)
  v.pipe([.087,t-.196,.316],[-.077,t+.163,.489],.035,0x607344,M.SHRUB,.021,4)
 }
}
function screen(q,l){
 const a=q.sub(x,0)
 pane(a,l,0,6.958,.045,w,3.815,0x929898,shade,4,8,true,.051)
 if(l){
  for(let i=0;i<15;i++)a.box((i-7)*w/15,6.958,.184,.055,3.841,.208,silver,M.METAL,61)
  for(let i=0;i<7;i++)a.box(0,6.958+(i-3)*.531,.173,w+.027,.058,.202,silver,M.METAL,61)
 }
 a.box(0,4.313,.097,w+.119,1.583,.173,0xe0dfdf,M.METAL,61)
 if(l){
  sign(a,.013,3.825,.201,4.729,.274,'Beverly Hills Plastic Surgeons',0x6d6864,'Sans',668,3,false,true)
  sign(a,0,3.846,.231,4.729,.274,'Beverly Hills Plastic Surgeons',ink,'Sans',668,3,false,true)
  a.box(0,4.499,.201,.692,.638,.053,0xb5ad9c,M.METAL)
  sign(a,0,4.524,.241,.563,.357,'BH',ink,'Serif',642,1)
 }
 a.box(0,3.047,.691,w+.317,.121,1.433,silver,M.METAL)
 for(let b of [-2.83,0,2.83]){
  a.pipe([b,3.659,.172],[b,3.067,1.023],.017,0x878a89,M.METAL)
  if(l)a.pole(b,.831,2.953,.045,.092,0xffe7b6,M.GLOW)
 }
}
function doctors(q,l){
 const a=q.sub(x,0)
 room(a,w+.041,3.211,5.016,0xaba698,0xaaa495,0xf6eede,.157)
 entry(a,-.292,.022,1.993,3.013,0x626562,l,'2221',true,2.673,.159,true)
 for(let s of [-1,1]){
  const width=w/2-1.009+s*.292,b=s*w/2-s*width/2
  glazing(a,b,width,.169,2.997,1,0x747873,l,.039,0,.041,.577)
  a.box(b,.291,.063,width,.227,.123,silver,M.METAL)
  a.front(b,1.147,.021,width-.046,1.534,0x547571,M.BLINDS)
 }
 if(!l)return
 tracklights(a,-.334,-1.151,3.041,5.329,7,l,dark)
 counter(a.sub(1.129,-3.821),3.264,1.26,.767,0xbcb19c,0xdcd3b7)
}
const dark=0x333c42
function lobby(q,l){
 const a=q.sub(u,-.081)
 room(a,2.187,3.182,5.897,0xac9671,0x99886f,pale,.155)
 entry(a,0,.022,1.883,3.015,0x5a5752,l,'2225',true,2.537,.158,true)
 pane(a,l,0,6.583,.064,2.121,7.198,dark,0x3e6074,11,1,false,.042)
 for(let j=0;j<=11;j++)a.box(0,2.984+j*.653,.213,2.204,.044,.318,silver,M.METAL)
 if(l){
  tracklights(a,0,-.913,2.983,1.311,2,l)
  for(let i=0;i<9;i++)a.box(0,.251+i*.168,-2.976-i*.312,1.944,.199,.328,pale,M.STONE,31)
 }
}
function ladder(f,l){
 const q=envelope(f,p,8.22,wall)
 q.box(0,(h+2.963)/2,-1.931,W,h-2.963,3.866,wall,M.STUCCO,63)
 for(const [b,d]of [[(-w/2+x-W/2)/2,.593],[2.591,.853],[5.257,.867]]){
  q.box(b,1.543,-.222,d,3.11,.583,wall,M.STUCCO,31)
  q.box(b,.448,.016,d+.031,.567,.141,silver,M.METAL,29)
 }
 q.box(u,10.61,-1.727,3.472,2.076,3.728,pale,M.STUCCO,63)
 q.box(u,11.65,-1.547,3.752,.122,4.132,silver,M.METAL,63)
 q.box(x,h-.08,.097,w+.912,.176,.522,0xefe5d1,M.STUCCO,63)
 doctors(q,l)
 screen(q,l)
 planter(q,l)
 lobby(q,l)
 const r=span(f,...p.slice(4,8))
 service(r,l,1.353,.043,0x655f4d,1.189)
 shutter(r,l,-2.217,2.219,.075,2.259,1.252,0x786d62)
 pane(r,l,0,5.833,.032,7.539,2.163,dark,shade,1,5,true)
 if(l)units(f,l,8.22,[[-140.772,-159.312,1.921,2.397,.771]])
 cars.mark(f,l)
}
function solid(f,g){
 outline(g,f,p)
 g.rect(outlineFace(f,p),-4.967,.672,1.014,1.242,.046)
 cars.block(g)
}
export const twoOffices={...site(66557,ladder,solid,plate),extra:cars.add}
