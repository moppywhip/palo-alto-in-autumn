// The entrance facing Sheridan, with the faceted sunroom, a little
// lounge behind the doors and the pair of blue striped verandah chairs.
import {M,pi,tint} from './palette.js'
import {pic,textFit} from './atlas.js'
import {glass} from './display.js'
import {span,ring,panes} from './willowApproachCraft.js'
import {sash} from './calBirchJoinery.js'
import {seatRow} from './benches.js'
import {brick,cream,bronze} from './calSheridanIvy.js'

export const entrance=f=>f.sub(-136.85,334.4,pi)
const slate=0x63666a,porch=.192,post=0xe4dccc,rail=0x383436,blue=0x1c344c
const wood=0x735544
function mat(){
 return pic('Ivy Park Sheridan doormat',432,240,(c,w,h)=>{
  c.fillStyle='#132d47'
  c.fillRect(0,0,w,h)
  c.strokeStyle='#f2eee0';c.lineWidth=2.4
  for(const s of [-1,1]){
   c.beginPath();c.moveTo(215,80);c.bezierCurveTo(215+s*37,70,215+s*33,35,215,20)
   c.bezierCurveTo(213,59,214,68,212,78);c.stroke()
   c.beginPath();c.moveTo(215,77);c.bezierCurveTo(215+s*18,91,215+s*43,83,215+s*55,54)
   c.lineTo(215+s*24,59);c.stroke()
  }
  textFit(c,'IVY PARK',w/2,117,299,43,'Serif',580,'#f5f1e7',2.5)
  textFit(c,'at Palo Alto',w/2,162,191,26,'Serif',490,'#f1efe4',1,true)
  textFit(c,'2701  EL CAMINO REAL',w/2,208,214,18,'Sans',600,'#dcdedb',2)
 })
}
function chair(f,l,g,white){
 if(g){
  g.rect(f,0,0,.676,.708,.027)
  seatRow(g,f,'Ivy Park',1)
  return
 }
 const c=white?0xe8e3cd:wood,cloth=white?0xdad6c6:0xe5e1ce
 for(const s of [-1,1]){
  const x=s*.303
  f.box(x,.285,.264,.042,.562,.049,c,M.PLANK,15)
  f.beam([x,0,-.251],[x,.893,-.336],.048,.045,c,M.PLANK)
  f.box(x,.603,-.002,.066,.059,.686,c,M.PLANK)
  if(white){
   for(let j=0;j<6;j++)f.box(x,.507,j*.078-.23,.017,.15,.015,cloth,M.FABRIC,15)
   f.beam([x,.016,-.417],[x,.036,.407],.04,.058,c,M.PLANK)
  }
 }
 f.box(0,.371,0,.574,.066,.606,c,M.PLANK)
 f.box(0,.432,.006,.544,.065,.544,cloth,M.FABRIC,31)
 f.box(0,.689,-.277,.563,.45,.087,cloth,M.FABRIC)
 f.box(0,.94,-.335,.627,.04,.058,c,M.PLANK)
 if(!l||white)return
 for(let i=-2;i<=2;i++){
  const x=i*.114
  f.flat(x,.466,.01,.052,.529,blue,M.FABRIC)
  f.front(x,.691,-.23,.052,.437,blue,M.FABRIC)
  f.front(x,.436,.281,.052,.057,blue,M.FABRIC)
 }
}
function lounge(q,l){
 const oak=0x94613b
 q.flat(0,.171,-1.831,8.759,3.661,0x977052,M.PLANK)
 q.box(0,3.111,-1.84,8.782,.067,3.7,0xe0c9a6,M.STUCCO,32)
 q.front(0,1.579,-3.642,8.765,3.116,0xd5b887,M.STUCCO)
 q.front(0,.536,-3.622,8.752,.802,oak,M.PLANK)
 q.front(-1.97,1.863,-3.605,1.638,1.243,wood,M.PLANK)
 q.front(-1.97,1.863,-3.579,1.527,1.135,0x97846a,M.FABRIC)
 for(const s of [-1,1])q.sub(s*4.378,-1.795,s*pi/2).front(0,1.618,0,3.61,3.217,0xd8ba96,M.STUCCO)
 q.box(1.67,.713,-2.418,3.302,1.076,.846,oak,M.PLANK,15)
 q.box(1.67,1.275,-2.387,3.401,.069,.919,cream,M.STONE,31)
 if(!l)return
 for(let i=0;i<3;i++){
  const x=.62+i*1.065
  q.pole(x,-2.308,2.46,.629,.011,bronze,M.METAL,.013,6,false)
  q.pole(x,-2.308,2.265,.199,.141,0xffd688,M.GLOW,.081,9)
 }
 for(let i=0;i<12;i++)q.box(.244+i*.26,.703,-1.983,.034,1.03,.043,0x795339,M.PLANK,13)
 q.box(-2.511,.438,-2.631,2.193,.531,.712,0x4d8081,M.FABRIC)
 q.box(-2.511,.936,-2.934,2.209,.515,.196,0x446f6e,M.FABRIC)
 for(const s of [-1,1])q.box(-2.511+s*.568,.921,-2.769,.485,.439,.185,0xd2b767,M.FABRIC)
}
function doors(q,l){
 lounge(q,l)
 sash(q,l,[-4.364,-3.26,-2.21,-1.111,0,1.111,2.21,3.26,4.364],{
  doors:[3,4],sill:.538,base:porch,head:2.968,width:.099,frame:cream,
  coating:.25,fill:brick,skirt:M.BRICK,kick:.203,transom:2.406,clear:true
 })
 if(l)for(const s of [-1,1]){
  const x=s*.555
  q.front(x,1.376,.061,.027,1.93,post,M.METAL)
  for(let j of [-1,1])q.box(x+j*.456,1.327,.048,.123,2.036,.039,cream,M.METAL,15)
  for(let h of [.443,2.297])q.box(x,h,.052,.948,.127,.029,cream,M.METAL,51)
  q.pole(s*.114,.118,.961,.419,.021,rail,M.METAL,.021,9)
  for(let y of [1.022,1.348])q.pipe([s*.114,y,.037],[s*.114,y,.121],.02,rail,M.METAL,.021,8,false)
  for(let i=0;i<4;i++)q.front(x,.81+i*.414,.064,1.042,.025,post,M.METAL)
 }
 if(l===2){
  for(let i=-8;i<=8;i++)q.flat(.516*i,porch+.002,2.223,.006,4.399,0x866850,M.STONE)
  for(let i=1;i<=8;i++)q.flat(0,porch+.003,.526*i,9.064,.007,0x97775e,M.STONE)
 }
 q.flat(0,porch+.009,.931,2.369,1.297,0xe1e0d6,M.SIGN,mat())
}
function pier(p,l){
 p.box(0,.4,0,.527,.604,.515,brick,M.BRICK,15)
 p.box(0,.742,0,.571,.081,.556,0xccbda9,M.STONE,31)
 p.box(0,1.913,0,.38,2.283,.359,post,M.PLANK,15)
 p.box(0,2.953,0,.498,.109,.43,cream,M.PLANK,15)
 p.box(0,1.963,.245,.138,.679,.149,rail,M.METAL)
 p.front(0,1.968,.321,.101,.601,0xffebbe,M.GLOW)
 if(l)for(const s of [-1,1]){
  p.front(s*.028,1.96,.324,.008,.574,bronze,M.METAL)
  p.box(s*.152,1.856,.177,.044,2.135,.039,cream,M.PLANK,13)
 }
}

function sunroom(q,l){
 // Each plane of the upper glass room has a separate outlook over the
 // drive. The white open trellis projects beyond the glass corners.
 const plan=[[-4.263,-.112],[-4.263,1.44],[-2.467,3.057],[2.467,3.057],
             [4.263,1.44],[4.263,-.112]]
 const wall=ring(q,plan.flat())
 q.b.poly([wall],9.276,0x998a7b,M.ROOF)
 q.b.poly([wall],6.415,0x9c836e,M.PLANK)
 for(let i=0;i<plan.length-1;i++){
  const p=span(q,...plan[i],...plan[i+1]),w=p.len
  p.front(0,4.818,0,w,3.093,0xbdb5a8,M.VERTICAL_SIDING)
  panes(p,0,4.942,w-.302,1.811,w>4?4:2,l,post,.17)
  p.front(0,5.316,.122,w-.398,.046,post,M.PLANK)
  p.front(0,6.53525,0,w,.3415,0xb3a699,M.VERTICAL_SIDING)
  p.front(0,9.060,0,w,.432,post,M.PLANK)
  const n=w>4?4:w>2?2:1
  glass(p,0,w,6.706,8.844,0,.578)
  for(let j=0;j<=n;j++){
   const edge=j===0||j===n
   const x=edge?(j===0?-1:1)*(w/2-.061):w*(j/n-.5)
   p.box(x,7.803,.038,edge?.101:.056,2.187,.091,post,M.METAL,15)
  }
  p.box(0,6.741,.043,w-.081,.101,.13,cream,M.PLANK,61)
  p.box(0,8.811,.037,w-.043,.116,.121,cream,M.METAL,61)
  if(l){
   const count=Math.ceil(w/.43)
   for(let j=0;j<count;j++)p.box(((j+.5)/count-.5)*w,8.986,.242,.069,.089,.491,post,M.METAL,61)
   p.box(0,9.078,.411,w-.186,.072,.089,post,M.METAL)
  }
 }
 // Pale roller shades and a couple of tables behind the clear top sash.
 q.front(0,7.661,-.251,8.52,2.654,0xb8af95,M.BLINDS)
 q.box(0,9.213,.92,6.298,.19,1.958,0xd9cdbb,M.PLANK,32)
 for(let x of [-1.191,1.549]){
  q.pole(x,1.563,6.414,.772,.062,bronze,M.METAL,.057,8,false)
  q.pole(x,1.563,7.171,.062,.52,0xcfbea1,M.PLANK,.517,12)
  for(let s of [-1,1])q.box(x+.711*s,6.831,1.342,.132,.871,.57,0x657579,M.FABRIC)
 }
}
function canopy(q,l){
 const outer=[[-11.071,-.806],[-11.071,3.751],[-4.323,3.751],[-3.116,4.638],
              [3.116,4.638],[4.323,3.751],[16.078,3.751],[16.078,-.806]]
 const inner=outer.map(([x,z])=>[x,z<0?z:z*.19])
 const light=0xf3ebdb
 for(let i=1;i<outer.length-2;i++){
  const a=outer[i],b=outer[i+1],c=inner[i+1],d=inner[i]
  const p=span(q,...a,...b)
  const at=([x,z],y)=>q.p(x,y,z)
  q.b.quad(at(a,3.196),at(b,3.196),at(c,3.69),at(d,3.69),slate,M.TIN)
  // The ceiling needs a downward normal for the porch lighting.
  const e=[a[0],-.806],g=[b[0],-.806]
  q.b.quad(at(e,2.997),at(g,2.997),at(b,2.997),at(a,2.997),0xe6d8c0,M.PLANK)
  q.b.quad(at(d,3.69),at(c,3.69),at(g,3.69),at(e,3.69),slate,M.TIN)
  p.front(0,3.09,0,p.len,.219,0xe0d6c5,M.PLANK)
  p.front(0,3.159,.018,p.len,.036,cream,M.METAL)
  if(!l)continue
  const n=Math.ceil(p.len/.521)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
   q.beam([x,3.199,z],[x,3.695,z*.19],.023,.033,tint(slate,1.275),M.METAL)
   if(j%2===0)p.box((t-.5)*p.len,2.919,-.137,.105,.149,.413,light,M.PLANK,15)
  }
 }
 for(const x of [-9.66,-5.589,0,6.03,10.483])
  q.pole(x,1.799,2.96,.04,.128,0xffefbf,M.GLOW,.11,l?12:6,'start')
}

export function coveredPorch(f,l,g){
 const q=entrance(f)
 for(const x of [-10.459,-6.576,-2.656,2.656,7.382,12.349]){
  const z=Math.abs(x)<3?3.378:2.937
  if(g)g.rect(q,x,z,.519,.509,.023)
  else pier(q.sub(x,z),l)
 }
 for(const [x,z,a,white]of [[-2.371,1.33,.216,false],[-3.691,1.341,-.234,false],[2.405,1.347,-.214,true]])
  chair(q.sub(x,z,a,porch),l,g,white)
 if(g)g.post(q,-3.07,1.273,.224)
 else{
  q.pole(-3.07,1.273,porch,.512,.069,bronze,M.METAL,.044,8,false)
  q.pole(-3.07,1.273,porch+.505,.061,.281,wood,M.PLANK,.286,11)
  doors(q,l)
  sunroom(q,l)
  canopy(q,l)
 }
}
