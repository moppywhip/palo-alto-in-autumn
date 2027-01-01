// Approach from the west. Brick cheeks, broad treads and slotted timber
// panels frame the porch opening. The concrete steps and door sill use
// the same surfaces as the walking test.
import {M} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {main,entry,pavementBase as p,red,trim,shell,black,stone,brown} from './calWellesleyGablesPlan.js'

const brick=0xa46246,base=.082,center=-2.527,
 deck=.564,edge=-.649,step=.351,left=-1.918,right=1.866
const porch=q=>entry(q,edge,center)
const e=porch(main(ash(null)))
const pave=(x,z,X,Z,h,c,m,b=base)=>p.put(e,[x,z,x,Z,X,Z,X,z],h,c,m,b)
pave(left,-1.984,right,0,deck,0xc6b796,M.CONCRETE)
pave(-.928,-.016,.92,step,.428,0xb4a68d,M.CONCRETE)
pave(-.932,step-.024,.928,step*2,.291,0xc5b496,M.CONCRETE)
// The narrow walk takes a slight offset around the linden at the
// corner and opens between the two posts.
p.put(e,[-.758,.673,-.758,1.978,-.979,4.062,-1.175,7.148,
 -.179,7.148,.186,4.211,.689,2.234,.751,.673],.154,0xbbae92,M.AGGREGATE,.064)

function entryDoor(q,l){
 const D=q.sub(.083,-1.882,0,deck)
 D.box(0,1.014,.043,1.369,2.172,.141,trim,M.PLANK,13)
 D.front(0,1.013,.121,1.161,2.043,brown,M.MATTE)
 D.front(-.067,.992,.128,.843,1.982,0x734633,M.HEARTWOOD)
 D.front(-.061,1.587,.136,.684,.559,0x364543,M.WINDOW)
 D.front(.459,1.233,.139,.196,1.318,0x5d6561,M.WINDOW)
 D.box(0,2.111,.124,1.508,.121,.142,trim,M.PLANK,61)
 if(!l)return
 for(let s of [-1,1]){
  D.box(s*.589,1.014,.138,.082,2.036,.07,shell,M.PLANK,13)
  D.box(-.059+s*.122,1.579,.147,.027,.551,.025,red,M.PLANK,13)
  D.box(-.067+s*.188,.691,.15,.316,.986,.043,0x855b46,M.HEARTWOOD,61)
 }
 D.box(.243,.926,.189,.053,.242,.047,0x966e42,M.METAL)
 D.ball(.239,.966,.246,.051,0xc5a76b,M.METAL,.057,.056,7)
 const lamp=D.sub(-.945,.165,0,1.867)
 lamp.box(0,.03,0,.119,.382,.163,black,M.METAL,13)
 lamp.box(0,.031,.127,.132,.298,.179,0xffe4b8,M.GLOW,15)
 for(let y of [-.123,.175])lamp.box(0,y,.129,.207,.056,.227,black,M.METAL)
}
function pair(q,l,g,s){
 const x=1.187*s,r=q.sub(x,-.162)
 if(g){
  g.rect(r,0,.191,.543,1.054,.027)
  wall(g,q,x,-.194,s<0?left:right,-.194,.078)
  if(s<0)wall(g,q,left,-.18,left,-1.904,.081)
  return
 }
 r.box(0,.514,.193,.487,.934,.943,brick,M.BRICK,15)
 r.box(0,.986,.189,.564,.104,.984,0xc4a081,M.CUT_STONE,63)
 r.box(0,1.418,-.026,.352,.797,.344,brick,M.BRICK,15)
 r.box(0,1.775,-.027,.419,.124,.411,stone,M.TRAVERTINE)
 r.box(0,2.358,-.015,.219,1.202,.221,trim,M.PLANK,15)
 r.box(0,2.863,-.011,.266,.121,.263,shell,M.PLANK,63)
 r.beam([.024*s,2.43,0],[.421*s,2.846,0],.107,.083,trim,M.PLANK)
 r.beam([0,2.476,-.064],[0,3.128,-.586],.106,.085,trim,M.PLANK)
 const X=s<0?left:right,dx=Math.abs(X-x)-.161
 const cx=s*(1.346+dx/2)
 q.box(cx,.938,-.219,dx,.826,.146,0x945d46,M.BRICK,15)
 q.box(cx,1.328,-.217,dx+.024,.087,.193,0xb99b87,M.CUT_STONE,63)
 if(!l)return
 for(let i=0;i<9;i++)r.front(0,.203+.089*i,.666,.479,.006,0xa9856f,M.MATTE)
 if(s<0){
  q.box(left+.018,.879,-1.091,.159,.711,1.589,brick,M.BRICK,15)
  q.box(left+.014,1.276,-1.093,.197,.089,1.62,stone,M.TRAVERTINE)
 }
}
export function porchSteps(f,l,g){
 const q=porch(f)
 for(let s of [-1,1])pair(q,l,g,s)
 if(g){
  g.rect(q,.083,-1.808,1.383,.193,.019)
  return
 }
 entryDoor(q,l)
 q.box(-.018,2.826,-.078,right-left+.208,.144,.257,shell,M.PLANK)
 q.box(-.002,2.747,-.063,right-left+.171,.061,.246,0xbda98b,M.PLANK,63)
 if(!l)return
 for(let j=0;j<3;j++)q.box(.004,deck-.015-j*.137,j*step+.016,1.844+j*.003,.043,.081,0xcbbba4,M.TRAVERTINE,61)
 for(let j=0;j<8;j++)
  q.box(-.008,deck+.003,-.134-j*.229,3.731,.005,.009,0x928367,M.MATTE,16)
 for(let i=-3;i<=3;i++)
  q.beam([i*.464,2.681,.024],[i*.464,3.709,-1.786],.113,.096,shell,M.PLANK)
}
