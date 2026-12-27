import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,paper,silver,pane} from './millwork.js'
import {glass,glazing,entry,room} from './display.js'
import {chair} from './props.js'
import {arcade} from './ramona.js'
import {walls} from './laneDetails.js'

import {ribbon} from './laneGlass.js'

import {archBand} from './millwork.js'
// 435 Tasso. The cut across the two lower floors terminates at a recessed
// second arch and a brass and glass entrance, open to the sidewalk.
// Local x points toward University. The lower arcade recedes behind z = 0.
const face=605.216,Z=-46.677,east=-pi/2,west=pi/2,N=-33.199,S=5.553,D=30.04,
 brick=0x874535,red=0x9b553f,base=0x703f32,shadow=0x663927,
 clay=0xaa684b,cream=0xe3ccb1,limestone=0xd8bda3,cap=0xf0e2cf,
 gold=0xb29454,satin=0xc7a86b,brass=0x867143,metal=0x3d312b,
 dark=0x282827,light=0xffdfa5,side=0xbcb5a1,brown=0x55443c,
 pier=-1.881,lot=[-26.423,-22.151],A=-8.151,B=-2.936,entryZ=-5.727
function barrel(q,l,w,y,t,d,skin){
 let r=w/2,n=l?32:13
 let P=(i,z,roof=false)=>q.p(r*cos(pi*i/n),roof?t:y+r*sin(pi*i/n),z)
 for(let i=0;i<n;i++){
  q.b.quad(P(i,0),P(i,0,true),P(i+1,0,true),P(i+1,0),skin,M.BRICK)
  q.b.quad(P(i,0),P(i,-d),P(i+1,-d),P(i+1,0),limestone,M.STONE)
 }
 for(let s of [-1,1]){
  q.box(s*(r+.151),y*.5,-d/2,.302,y,d,skin,M.BRICK)
  q.box(s*(r+.106),y*.5,.037,.238,y,.131,limestone,M.STONE)
  q.box(s*(r+.052),y*.5,.078,.122,y,.134,cream,M.STONE)
  q.box(s*(r+.189),y*.5,.073,.026,y,.073,cap,M.STONE)
  if(l)for(let h=.729;h<y-.1;h+=.734)q.front(s*(r+.122),h,.152,.24,.013,shadow,M.STONE)
 }
 archBand(q,0,y,.086,w,r,.267,limestone,M.STONE,l,28)
 archBand(q,0,y,.15,w+.022,r+.011,.121,cream,M.STONE,l,28,cream)
 archBand(q,0,y,.137,w+.368,r+.184,.035,cap,M.STONE,l,28)
}
function plate(q,l,w,h){
 q.box(0,0,.059,w,h,.08,satin,M.METAL)
 sign(q,0,.007,.106,w*.673,h*.546,'435',0x634929,'Fraunces',611,6)
 if(l)for(let s of [-1,1])for(let k of [-1,1]){
  q.disk(s*w*.409,k*h*.321,.11,.014,.014,brass,M.METAL,7)
 }
}
function chandelier(q,l){
 q.pole(0,0,3.588,1.921,.021,brass,M.METAL,.018,7)
 q.ball(0,4.308,0,.166,gold,M.METAL,.163,.182,8)
 for(let i=0;i<(l?22:6);i++){
  let v=q.sub(0,0,i*2.37),b=3.828+i%5*.223,d=i%3*.137+.262
  v.pipe([0,4.303,0],[d,b+.146,0],.012,brass,M.METAL,.009,5)
  v.pole(d,0,b+.059,.081,.043,brass,M.METAL,.034,6)
  v.ball(d,b,.004,.061,light,M.GLOW,.059,.063,7)
 }
}
function doorway(q,l){
 let f=q.sub(0,entryZ)
 barrel(f,l,2.389,3.935,6.387,.337,brick)
 let u=f.sub(0,-.368)
 room(u,2.41,5.309,5.691,cream,0xbfb8a6,side,.173)
 entry(u,0,.019,2.196,2.574,brass,l,'',true,2.511,.166)
 plate(u.sub(0,.054,0,2.923),l,2.336,.717)
 for(let s of [-1,1]){
  u.box(s*1.149,1.396,.034,.122,2.508,.133,brass,M.METAL)
  u.box(s*1.094,4.026,.016,.139,1.521,.148,brass,M.METAL)
 }
 glass(u,0,2.211,3.282,5.031,.012,.226)
 chandelier(u.sub(0,-1.566),l)
 u.box(0,1.398,-5.565,2.433,2.529,.026,0x927b60,M.PLANK)
 u.front(0,1.432,-5.541,1.621,2.207,0x909582,M.GLASS)
 u.box(0,1.434,-5.51,.055,2.226,.039,metal,M.METAL)
 u.box(0,2.682,-5.449,2.44,.078,.087,light,M.GLOW)
 if(!l)return
 for(let s of [-1,1]){
  let v=u.sub(s*.182,.178)
  v.ring(0,1.136,0,.122,.128,.039,brass,M.METAL,14,0,TAU)
  for(let y of [1.026,1.248])v.pipe([0,y,-.16],[0,y,0],.021,brass,M.METAL,.021,6)
  v.box(s*.373,1.336,-.084,.212,.213,.029,0x2a5175,M.METAL)
  v.ring(s*.373,1.337,-.061,.073,.073,.011,paper,M.STONE,13,0,TAU)
  for(let y of [1.015,1.31])u.box(s*1.193,y,-.064,.074,.169,.04,0x2f3332,M.METAL)
 }
 // Aluminum access button pedestal and bronze wall plaque.
 let v=f.sub(-1.734,.944)
 v.pole(0,0,.162,1.096,.063,silver,M.CHROME,.063,9)
 v.box(0,1.162,.016,.131,.182,.132,silver,M.METAL)
 v.disk(0,1.173,.089,.05,.05,iron,M.METAL,12)
}
function entryCourt(q,l){
 barrel(q,l,3.048,4.68,6.746,.592,brick)
 plate(q.sub(3.339,.014,0,1.634),l,.683,.356)
 q.box((S+1.831)/2,3.348,-2.933,S-1.831,6.793,5.871,brick,M.BRICK)
 q.box(1.614,3.157,-3.187,.463,6.468,5.282,base,M.BRICK)
 q.box(pier,2.375,-.274,.243,4.781,.574,red,M.BRICK)
 q.box(-1.483,6.407,-3.226,6.611,.169,6.327,cream,M.STUCCO)
 q.box(.09,6.534,-1.244,3.945,.242,2.796,brick,M.BRICK)
 q.box(-.501,6.374,-4.012,5.441,.203,3.487,0xdac7a9,M.STONE)
 q.box(-2.068,3.188,entryZ-.126,2.004,6.414,.233,brick,M.BRICK)
 q.box(1.44,3.166,entryZ-.147,.677,6.332,.258,brick,M.BRICK)
 doorway(q,l)
 // Diagonal glazing at the two office floors. An old brick seat wall
 // turns below the glass and opens toward the walk.
 let w=hypot(B-A,entryZ),v=q.sub((A+B)/2,entryZ*.5,atan2(entryZ,B-A))
 v.box(0,.511,-.297,w,.917,.633,brick,M.BRICK)
 v.box(0,.849,.122,w,.122,.672,limestone,M.STONE)
 v.box(0,3.594,-.141,w,1.227,.292,brick,M.BRICK)
 pane(v,0,w-.047,.953,3.016,6,dark,23,l,-.026,0,.063,0x817e76)
 pane(v,0,w-.053,4.225,6.307,6,dark,23,l,-.038,0,.061,0x716e5e)
 let z=q.sub((A+pier+.114)/2,-.196),span=pier-A+.198
 z.box(0,3.635,0,span,1.477,.39,brick,M.BRICK)
 z.box(0,2.914,0,span,.137,.421,red,M.BRICK)
 z.box(0,6.106,0,span,1.301,.39,brick,M.BRICK)
 z.box(0,5.453,0,span,.191,.419,red,M.BRICK)
 z.box(0,3.051,-1.825,span,.196,3.679,cream,M.STUCCO)
 z.box(0,5.587,-1.826,span,.167,3.681,cream,M.STUCCO)
 if(l){
  for(let y of [2.927,5.486])for(let x of [-6.691,-4.981,-3.27])q.pole(x,-.713,y,.088,.098,0x71695f,M.METAL,.116,9)
  for(let x of [-.828,.897])for(let z of [-1.134,-4.714])q.pole(x,z,6.193,.111,.102,0xf0d9ad,M.GLOW,.119,9)
 }
}

function garage(q,l){
 let w=lot[1]-lot[0],g=q.sub((lot[1]+lot[0])*.5,0)
 // Recess the service grille behind a narrow brick return.
 g.box(0,2.883,-1.742,w+.089,.196,3.548,side,M.STUCCO)
 for(let s of [-1,1])g.box(s*(w/2+.266),1.539,-1.817,.57,3.099,3.671,brick,M.BRICK)
 g.box(0,1.512,-3.493,w,2.989,.147,dark,M.METAL)
 for(let k=-1;k<=1;k++)g.box(k*w*.33,1.504,-3.365,.137,2.628,.051,metal,M.METAL)
 if(l){
  for(let i=0;i<15;i++)g.box(0,.191+i*.17,-3.391,w,.066,.05,0x797067,M.METAL)
  for(let s of [-1,1]){
   g.pole(s*(w*.5-.363),-.866,.128,.997,.078,0xb58538,M.METAL,.081,8)
   g.pole(s*(w*.5-.363),-.866,.877,.109,.087,silver,M.METAL,.089,8)
  }
  g.box(0,2.757,-1.613,1.569,.064,.179,light,M.GLOW)
 }
}
function storefront(q,l){
 for(let [a,b]of [[N,lot[0]],[lot[1],A]]){
  let w=b-a,v=q.sub((a+b)*.5,0),n=w>9?2:1
  for(let i=0;i<n;i++){
   let d=w/n,h=v.sub((i+.5)*d-w/2,0)
   let t=d-.745
   walls(h,-d/2,d/2,.025,6.732,[[0,t,.789,2.828]],brick,M.BRICK)
   let g=h.sub(0,-.677)
   room(g,t,2.859,4.632,0xe6d9c8,0xada498,cream,.742)
   glazing(g,0,t,.782,2.795,5,dark,l,.017,0,.055,.609)
   for(let s of [-1,1]){
    h.box(s*(d/2-.194),1.757,-.386,.369,3.395,.774,brick,M.BRICK)
    if(l)for(let k=0;k<9;k++)g.box(s*(t/2-.088-k*.086),1.789,-.119,.062,2.01,.041,side,M.FABRIC)
   }
   h.box(0,.483,-.361,t,.685,.797,brick,M.BRICK)
   h.box(0,.844,-.327,t+.015,.107,.794,limestone,M.STONE)
   h.box(0,2.849,-.323,t+.052,.168,.719,base,M.BRICK)
   if(l){
    g.box(0,1.084,-1.731,t*.641,.088,1.17,0xb99670,M.PLANK)
    g.box(0,1.929,-4.398,1.677,.921,.087,0x2d3436,M.GLASS)
    for(let s of [-1,1]){
     g.box(s*t*.206,.749,-1.713,.11,.684,1.073,metal,M.METAL)
     for(let j=-1;j<=1;j++)chair(g.sub(j*1.087,-1.842+s*.912,s<0?0:pi,.419),l,0x473c33,metal)
    }
   }
   pane(h,0,t,4.131,5.626,5,dark,23,l,.021,0,.063,0x756d61)
   h.box(0,4.064,.063,t+.066,.161,.207,red,M.BRICK)
   h.box(0,5.719,.052,t+.061,.187,.137,red,M.BRICK)
  }
 }
 garage(q,l)
 q.box((lot[0]+lot[1])/2,4.827,-.214,lot[1]-lot[0],3.897,.416,brick,M.BRICK)
}
function otherWalls(q,l){
 let w=S-N,mid=(S+N)/2
 let u=q.sub(mid,0)
 u.box(0,6.912,-.678,w,.424,1.395,brick,M.BRICK)
 u.box(0,7.207,-.137,w,.148,.338,red,M.BRICK)
 u.box(0,9.873,-.353,w,1.046,.613,brick,M.BRICK)
 u.box(0,10.447,-.316,w+.099,.133,.719,shadow,M.BRICK)
 u.box(0,10.563,-.302,w+.203,.139,.871,side,M.STONE)
 u.box(0,9.354,-.671,w,.116,1.167,side,M.STUCCO)
 ribbon(u.sub(0,-.691),l,w,7.26,9.331,19,dark,0x826f5a,.379)
 for(let [v,a,n,low]of [[q.sub(N,-D/2,west),D,5,true],[q.sub(S,-D/2,east),D,5,false],[q.sub(mid,-D,pi),w,7,true]]){
  v.box(0,5.224,-.089,a,10.418,.172,brick,M.BRICK)
  v.box(0,10.461,-.058,a+.037,.174,.258,side,M.STONE)
  if(low)for(let y of [.947,4.244]){
   for(let j=0;j<n;j++){
    let g=v.sub(a*((j+.5)/n-.5),.048)
    let w=a/n-.985
    pane(g,0,w,y,y+1.611,4,dark,23,l,.014,0,.064,0x72695e)
    g.box(0,y-.048,.071,w+.106,.109,.212,red,M.BRICK)
   }
  }
  ribbon(v.sub(0,.078),l,a-.111,7.442,9.381,n*3,dark,0x7b7064,.327)
  v.box(0,7.228,.043,a,.249,.213,base,M.BRICK)
 }
 u.box(0,10.359,-D/2,w-.251,.326,D-.441,0x9a978e,M.ROOF)
 let m=q.sub(-12.906,-18.859)
 for(let s of [-1,1]){
  m.box(s*9.337,11.403,0,.318,2.104,11.659,side,M.METAL)
  m.box(0,11.411,s*5.827,19.137,2.136,.297,side,M.METAL)
 }
 for(let x of [-5.448,-1.276,3.627]){
  m.box(x,11.742,.221,3.575,2.551,7.994,0xa8a59c,M.METAL)
  if(l)m.box(x,13.059,.12,3.701,.121,8.163,silver,M.METAL)
 }
 q.box(1.354,11.361,-12.976,3.689,1.66,3.924,side,M.STUCCO)
}
function brickOffice(b,r,l){
 let q=new Frame(b,face,Z,west)
 entryCourt(q,l)
 storefront(q,l)
 otherWalls(q,l)
 q.box(-3.643,.064,-2.147,11.769,.178,7.311,0x914835,M.BRICKWALK)
 q.box(.597,.067,.955,9.732,.158,2.377,0xa05c43,M.BRICKWALK)
 q.box(-19.936,.064,.759,24.719,.149,1.643,0xae7656,M.BRICKWALK)
 q.box(-24.191,.066,-.953,4.38,.187,5.515,0x998d7e,M.CONCRETE)
}
export const tasso435={59714:brickOffice}
export function tasso435Walls(g,r){
 if(r[0]!==59714)return false
 let q=new Frame(null,face,Z,west)
 g.poly([face,Z+N,face,Z+lot[0],face+3.449,Z+lot[0],face+3.449,Z+lot[1],face,Z+lot[1],face,Z+A,face-entryZ,Z+B,face-entryZ,Z+1.387,face,Z+1.387,face,Z+S,face+D,Z+S,face+D,Z+N],.191)
 g.rect(q,pier+.134,-.268,.497,.695)
 g.disc(face-entryZ-.944,Z-1.734,.111)
 for(let s of [-1,1])g.disc(face+.866,Z+(lot[0]+lot[1])/2+s*((lot[1]-lot[0])*.5-.363),.134)
 let v=q.sub((A+B)/2,entryZ/2,atan2(entryZ,B-A))
 g.rect(v,0,.168,hypot(B-A,entryZ),.524)
 return true
}

