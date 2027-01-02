// @ts-check
// Birch and Cambridge meet at the narrow end of the building. A strip
// of low planting opens up where each run of windows steps back.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {gardenTree,tuft} from './garden.js'
import {hydrant} from './hydrant.js'
import {ash,apron,wall} from './calAshPlan.js'
import {well,parkingSign} from './calParkCurb.js'
import {sign} from './atlas.js'

export const court=apron()
const paint=0xded4c3,brick=0xa74d3d,cedar=0x725338
court.put(ash(null),[89.149,-108.928,104.924,-108.939,105.772,-109.681,105.779,-140.698,
 101.413,-140.675,101.444,-137.613,103.612,-137.415,103.615,-119.542,
 101.378,-119.299,101.314,-115.874,104.109,-115.843,104.107,-110.151,89.154,-110.164],
 .152,0xb7ac9b,M.CONCRETE)
court.slab(101.892,103.652,-119.51,-130.277,0x88745b,M.GRAVEL,.164)
court.slab(101.55,103.634,-130.107,-137.55,0x695443,M.SOIL,.181)
court.slab(101.465,105.228,-138.046,-140.417,0xb09880,M.AGGREGATE,.173)
court.slab(104.101,104.497,-110.067,-116.404,0x8f7d66,M.GRAVEL,.166)
court.slab(101.301,104.363,-116.388,-118.628,0xaba594,M.CONCRETE,.169)
const plug=[102.122,-107.376],rack=[102.973,-107.369],meter=[107.445,-119.271]
const saplings=[[103.235,-120.786,3.391,1.284,0x68813c],[103.187,-127.186,2.836,1.627,0x909043],
 [102.843,-130.966,2.699,1.19,0x996442],[102.721,-134.473,2.913,1.455,0x746032]]

/** @param {Frame} q @param {Detail} l */
function directory(q,l){
 for(const s of [-1,1])q.box(s*.856,.806,0,.094,1.371,.142,cedar,M.PLANK,31)
 q.box(0,1.459,0,1.969,.109,.239,0x5c4332,M.PLANK,31)
 q.box(0,1.609,-.016,.85,.216,.089,0xb68a53,M.PLANK,31)
 sign(q,0,1.608,.034,.637,.163,'2290',0x4f382b,'Sans',689,4)
 for(const [i,n]of ['Blue Turtle Dental','Evergreen Park Dental','Palo Alto Dental Studio'].entries()){
  const y=1.232-i*.328
  q.box(0,y,0,1.648,.276,.096,i===1?0xc59a63:0xb98e57,M.PLANK,31)
  if(!l)continue
  sign(q,0,y,.055,1.474,.142,n,0x422d22,'Serif',618,0)
  for(const s of [-1,1])q.disk(s*.778,y,.053,.017,.017,0x896344,M.METAL,7)
 }
}

/** @param {Frame} p @param {Detail} l */
function news(p,l){
 const blue=0x138ace,edge=0x176799,white=0xeee9db
 p.box(0,.135,0,.466,.26,.377,edge,M.METAL,31)
 p.box(0,.624,0,.526,.743,.441,blue,M.METAL,31)
 p.beam([-.286,1.002,.221],[.286,1.002,.221],.05,.099,edge,M.METAL)
 // Folded metal cover with a sloping top and a rolled front lip.
 const cap=0x238bc3
 p.b.quad(p.p(-.281,.981,-.233),p.p(-.281,1.124,.188),p.p(.281,1.124,.188),p.p(.281,.981,-.233),cap,M.METAL)
 p.box(0,1.054,.195,.562,.14,.022,blue,M.METAL,3)
 for(const s of [-1,1]){
  const x=.281*s
  p.b.tri(p.p(x,.981,-.233),p.p(x,1.124,.188),p.p(x,.981,.188),blue,M.METAL)
  p.box(0,.214,s*.188,.458,.036,.02,edge,M.METAL,31)
 }
 if(!l)return
 p.box(0,.682,.216,.458,.539,.043,edge,M.METAL,29)
 p.front(0,.677,.243,.391,.435,white)
 sign(p,0,.853,.249,.36,.063,'DAILY POST',0x213449,'Sans',804,0)
 p.front(-.069,.68,.25,.22,.146,0x7e9495)
 for(let j=0;j<9;j++)p.front(.127,.773-.031*j,.251,.091,.009,0x575953)
 for(let i=0;i<3;i++)p.front(-.067,.561-.038*i,.252,.222,.011,0x656664)
 p.box(.007,.39,.254,.229,.035,.092,white,M.METAL,31)
 for(const s of [-1,1]){
  const side=p.sub(s*.267,0,-s*pi/2)
  for(const [i,t]of [...'POST'].entries())sign(side,0,.877-i*.17,.007,.158,.168,t,white,'Sans',890,0)
 }
}
/** @param {Frame} f @param {Detail} l */
export function dentalGarden(f,l){
 const r=rng(2290)
 directory(f.sub(103.376,-128.866,-pi/2),l)
 for(let [x,z,h,a,c]of saplings)gardenTree(f,x,z,h,a,c,1022+z,l,0,h<3)
 if(l===2)for(let j=0;j<29;j++){
  tuft(f,r.b(102.29,103.389),.186,r.b(-137.043,-119.718),r.b(.078,.195),r.b(.087,.288),r.pick([0x9b8748,0x685c37,0x6b7643]),r)
 }
 const q=f.sub(97.28,-107.49,pi/2)
 well(q,l,0,0)
 hydrant(f.sub(plug[0],plug[1],-.09,.14),l,0)
 news(f.sub(rack[0],rack[1],pi+.014,.144),l)
 parkingSign(f.sub(meter[0],meter[1],-.19),l)
 // The fence carries a deep lattice strip above the vertical boards.
 const gate=f.sub(102.083,-142.748,-pi/2)
 gate.box(0,.956,0,4.954,1.638,.116,0x968f7c,M.PLANK,31)
 if(l)for(let i=0;i<33;i++){
  const x=(i-16)*.148
  gate.box(x,.955,.046,.142,1.601,.047,i%3===1?0xaba291:0xb2a996,M.PLANK,29)
 }
 gate.box(0,2.146,0,5.067,.114,.178,paint,M.PLANK,31)
 for(let i=-1;i<=1;i++)gate.box(i*2.434,1.174,0,.14,2.181,.157,paint,M.PLANK,31)
 if(l)for(let i=0;i<20;i++)for(const s of [-1,1]){
  const x=(i-9.5)*.226,z=s*.021
  gate.beam([x-s*.156,1.748,z],[x+s*.156,2.115,z],.046,.04,paint,M.PLANK)
 }
 for(const s of [-1,1]){
  const v=f.sub(103.179,-139.022+s*.893,-pi/2)
  v.pipe([0,.947,-1.225],[0,.947,1.314],.037,0x554f42,M.METAL,.034,8)
  for(let d of [-1.147,1.224])v.pole(0,d,.149,.787,.034,0x605548,M.METAL,.034,8,false)
 }
 if(!l)return
 f.box(100.988,.104,-106.887,5.158,.089,.144,brick,M.CONCRETE,29)
 f.box(108.026,.093,-112.467,.137,.108,3.515,brick,M.CONCRETE,21)
 for(let z of [-114.51,-121.041,-127.572,-134.103,-140.634]){
  f.flat(110.011,.012,z,.518,.073,paint,M.WHITELINE)
  f.flat(110.011,.014,z,.073,.88,paint,M.WHITELINE)
 }
 for(const z of [-110.993,-113.451,-115.817,-119.848,-122.799,-125.762,-128.758,-131.7,-134.61,-137.616]){
  f.flat(104.698,.155,z,2.121,.014,0x746c61,M.AGGREGATE)
 }
}
/** @param {Frame<null>} f @param {Obstacles} g */
export function dentalWalls(f,g){
 g.post(f,plug[0],plug[1],.186)
 g.rect(f,rack[0],rack[1],.51,.453,.034)
 g.post(f,meter[0],meter[1],.056)
 for(const [x,z]of saplings)g.post(f,x,z,.059)
 wall(g,f,103.376,-127.984,103.376,-129.748,.077)
 wall(g,f,102.083,-140.314,102.083,-145.183,.068)
 for(const s of [-1,1])wall(g,f,101.992,-139.022+s*.893,104.483,-139.022+s*.893,.041)
}
