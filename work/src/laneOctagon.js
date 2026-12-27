import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,min,max,abs,round,floor,tint,rng,M} from './palette.js'
import {pane,door,tiles} from './millwork.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {walls,lantern} from './laneDetails.js'

// 499 Hamilton. Both loggias are part of the shopfront walk, including
// the cross passage between the end piers of the Cowper Street arcade.
const white=0xf2ecdf,stone=0xd4c4ad,band=0xe1d2c2,grout=0xb69f89,
 tile=0xb75f3a,earth=0x924728,clay=0xa77353,plank=0x635042,ever=0x2e3936,
 green=0x3f5048,bronzeDark=0x3b403c,amber=0xceaa76,elm=0x6e713e,
 shadow=0x87705c,inset=0xbcae9a,chestnut=0x574033,glassTone=0xa29d88
const start=b=>new Frame(b,473.201,132.091,-.00735)
const radius=4.191,half=radius*Math.tan(pi/8),sx=25.706,sz=-4.191,depth=27.269
const hip=b=>start(b).sub(sx,sz)
function frames(b){
 let q=start(b)
 return [[q,sx-half], [q.sub(sx+radius,sz-half,-pi/2),depth+sz-half]]
}
function leaded(v,l,w,b,t,n,m,col=ever,tone=glassTone){
 pane(v,0,w,b,t,n,col,23,l,.058,0,.051,tone)
 if(l)for(let j=1;j<m;j++)v.box(0,b+j*(t-b)/m,.096,w,.048,.087,col,M.METAL)
}
function archedSash(v,l,b,y,w,n,chairs){
 let r=w/2
 v.arch(0,b-.105,.003,w+.326,y-b+r+.276,tint(white,1.081),M.STUCCO,17)
 v.arch(0,b-.048,.013,w+.151,y-b+r+.139,shadow,M.STUCCO,17)
 v.arch(0,b,.023,w,y-b+r,0x84908e,M.GLASS,17)
 leaded(v,l,w,b,y-.029,n,n===5?5:4,ever,chairs?0x97a19a:0xc4b49a)
 v.ring(0,y,.102,r-.058,r-.058,.065,ever,M.METAL,16)
 v.ring(0,y,.061,r+.028,r+.028,.054,band,M.STUCCO,16)
 if(l)for(let j=1;j<4;j++){
  let a=j*pi/4
  v.beam([0,y,.117],[r*cos(a),y+r*sin(a),.117],.041,.039,bronzeDark,M.METAL)
 }
 v.box(0,y,.088,w+.073,.089,.159,ever,M.METAL)
 v.box(0,b-.066,.101,w+.187,.089,.178,stone,M.STONE)
 v.disk(0,y+.031,.148,.127,.114,green,M.METAL,9)
 if(chairs&&l===2)for(let j=0;j<9;j++)
  v.box(0,b+.081+j*(y-b-.139)/9,.041,w-.061,.083,.013,0xc0c1b7,M.BLINDS)
}
function crown(v,l,w,z=0){
 for(let [y,h,d,c] of [[4.163,.071,.102,grout],[4.249,.12,.158,white],[4.356,.082,.185,band],[4.47,.136,.246,white],[4.568,.061,.278,stone]])
  v.box(0,y,d*.5+z-.039,w+.033,h,d,c,M.STUCCO)
}
function tower(b,l){
 let f=hip(b),R=rng(499),r=radius
 const g=half
 for(let i=0;i<8;i++){
  let a=f.sub(0,0,-pi*i/4).sub(0,r)
  a.front(0,6.936,0,2*g,5.213,white,M.STUCCO)
  a.box(0,9.533,.023,2*g+.112,.186,.213,band,M.PLANK)
  a.box(0,9.656,.067,2*g+.217,.093,.316,white,M.PLANK)
  if(l)for(let j=-2;j<=2;j++)a.box(j*.667,9.434,.118,.131,.124,.266,white,M.PLANK)
  let p=[a.p(-g-.145,9.722,.36),a.p(g+.145,9.722,.36),a.p(0,12.258,-r)]
  a.b.tri(...p,tint(tile,1-.014*(i%3)),M.TILE)
  a.pipe([g+.144,9.764,.368],[0,12.281,-r],.094,tint(tile,1.137),M.STUCCO,.088,7)
  a.box(0,9.701,.331,2*g+.301,.067,.112,earth,M.PLANK)
  if(l===2){
   for(let j=-9;j<=9;j++){
    let x=j*.194,d=.968-abs(x)/(g+.157)
    a.pipe([x,9.746,.357],[x,9.769+2.559*d,.357-(r+.357)*d],.058,tint(tile,R.b(.79,1.22)),M.STUCCO,.058,6)
   }
  }
  if(i>2)continue
  a.front(0,2.221,0,g*2,4.443,white,M.STUCCO)
  crown(a,l,g*2)
  for(let [y,w]of [[2.548,2.227],[7.404,2.178]]){
   for(let s of [-1,1]){
    a.box(1.463*s,y,.021,.636,.097,.194,stone,M.STONE)
    a.box(1.485*s,y+.104,.061,.653,.112,.218,white,M.STONE)
   }
   archedSash(a,l,y<4?.836:5.263,y,w,5,y<4)
  }
  a.box(0,.417,-.123,g*2+.022,.66,.364,stone,M.LIMESTONE)
  a.box(0,.782,-.064,g*2+.016,.098,.286,band,M.STONE)
  for(let s of [-1,1]){
   a.box(s*.579,.354,.295,1.083,.411,.491,earth,M.STONE)
   a.box(s*.579,.54,.321,1.136,.091,.531,clay,M.STONE)
   a.box(s*.579,.594,.29,1.063,.023,.411,shadow,M.SOIL)
   for(let j=0;j<4;j++)bush(a,s*(.183+j*.245),.563,.319,.182,R.b(.095,.199),R.pick([elm,0x807349,0x768548]),R,max(1,l),j===1?0xd07654:0)
  }
 }
 f.pole(0,0,12.198,.218,.095,earth,M.STONE,.054,7)
}
function column(v,l,w){
 v.box(0,1.971,-.312,w,3.785,.617,white,M.STUCCO)
 for(let [y,h,d,c]of [[.388,.555,.693,stone],[.692,.095,.771,band],[2.414,.072,.691,band],[2.524,.149,.806,white]])
  v.box(0,y,-.31,w+(d-.618),h,d,c,M.LIMESTONE)
 if(l){
  v.disk(0,3.438,.021,.296,.296,stone,M.STONE,18)
  v.disk(0,3.438,.042,.252,.252,white,M.STUCCO,18)
  v.disk(0,3.438,.064,.199,.199,band,M.STUCCO,15)
  v.ring(0,3.441,.077,.105,.105,.044,white,M.STUCCO,13,0,TAU)
 }
}
function archCap(a,l,w){
 // Short curved impost blocks at the ends, flat centre. The moulding
 // runs around the radiused corners instead of across the opening.
 let r=.486,t=3.836,b=2.588
 a.box(0,3.459,-.311,w,.773,.622,white,M.STUCCO)
 a.box(0,3.057,-.311,w-2*r+.062,.092,.727,band,M.STONE)
 for(let s of [-1,1]){
  let f=a.sub(s*(w*.5-r),-.312,s===1?0:pi),n=l?10:4
  for(let i=0;i<n;i++){
   let p=j=>[r*sin(pi*j/(2*n)),b+r*cos(pi*j/(2*n))]
   let [x,y]=p(i),[X,Y]=p(i+1)
   let A=f.p(x,y,.313),B=f.p(X,Y,.313),C=f.p(X,Y,-.309),D=f.p(x,y,-.309)
   f.b.quad(A,B,C,D,stone,M.STUCCO)
   f.b.quad(B,A,f.p(x,b+r,.313),f.p(X,b+r,.313),white,M.STUCCO)
   f.b.quad(C,f.p(X,b+r,-.309),f.p(x,b+r,-.309),D,white,M.STUCCO)
  }
  for(let z of [-.365,.366])f.ring(0,b,z,r-.037,r-.037,.083,band,M.STONE,n,0,pi/2)
 }
}
function bay(a,l,w,i,e){
 let rear=a.sub(0,-3.124)
 const glassDoor=(i===2&&!e)||(i===1&&e)
 archCap(a,l,w)
 if(glassDoor){
  door(rear,0,.064,1.882,2.926,green,l,e?'':'499',true,23,true,.292)
  for(let s of [-1,1])pane(rear,s*1.34,.759,.218,2.911,2,ever,23,l,.059,2.396)
  if(l){
   for(let s of [-1,1])lantern(rear,s*1.954,2.186,.19,l)
   rear.box(0,.173,.562,2.042,.027,.794,0x50483d,M.FABRIC)
  }
 }else{
  let win=w*.572
  leaded(rear,l,win,.738,2.807,5,4)
  rear.box(0,.645,.078,win+.208,.157,.208,stone,M.STONE)
  for(let j of [-1,1]){
   rear.box(j*(win/2+.085),1.813,.004,.117,2.081,.171,band,M.STUCCO)
   rear.box(j*(win/2+.163),1.816,.071,.037,2.081,.129,white,M.STUCCO)
  }
 }
 if(l){
  a.pole(0,-1.407,3.431,.441,.019,ever,M.METAL)
  a.pole(0,-1.407,3.337,.156,.289,bronzeDark,M.METAL,.121,11)
  a.pole(0,-1.407,3.294,.046,.232,0xffdea7,M.GLOW,.252,11)
 }
}
function plants(a,l,w,i,e){
 let R=rng(347+i+e*10)
 if(!e&&i===3||e&&i===0){
  a.box(0,.343,-.377,w-.023,.411,.74,stone,M.LIMESTONE)
  a.box(0,.552,-.361,w+.031,.071,.821,grout,M.STONE)
  a.box(0,.597,-.352,w-.217,.026,.621,0x674b38,M.SOIL)
  for(let s of [-1,1]){
   let x=s*.839
   a.pipe([x,.603,-.366],[x+.054,1.653,-.423],.069,plank,M.BARK,.038,7)
   for(let j=0;j<3;j++){
    let X=x+(j-1)*.416
    a.pipe([x,1.005,-.427],[X,1.71,-.461],.027,plank,M.BARK,.014,6)
    bush(a,X,1.537,-.488,.644,.91,R.pick([elm,0x5b661e,0x677533]),R,max(1,l))
   }
  }
  for(let j=-4;j<=4;j++)bush(a,.386*j,.599,-.354,.256,.386,elm,R,l)
 }else{
  for(let s of [-1,1]){
   pots(a,s*(w*.5-.516),-.392,R,max(1,l),1.146,0xb87346)
  }
 }
}
function portico(q,l,w,e){
 let n=4,post=.811,p=(w-post)/n,opening=p-post
 let a=q.sub(w*.5,0)
 a.box(0,3.952,-1.671,w,.437,3.497,white,M.STUCCO)
 a.box(0,4.226,-1.841,w,.428,3.641,white,M.STUCCO)
 a.box(0,.119,-1.037,w,.075,4.284,0xb78462,M.BRICKWALK)
 a.box(0,5.949,-1.768,w,2.976,3.614,white,M.STUCCO)
 a.box(0,7.315,-1.759,w+.237,.258,4.124,white,M.PLANK)
 a.box(0,7.119,-1.766,w+.096,.113,3.911,stone,M.STUCCO)
 crown(a,l,w)
 tiles(a,0,7.431,-1.852,w+.247,2.361,.936,tile,l)
 if(l)for(let j=-round(w*.648);j<=round(w*.648);j++)a.box(.79*j,7.218,.221,.139,.204,.296,band,M.PLANK)
 for(let i=0;i<=n;i++){
  let qx=q.sub(post*.5+p*i,0)
  column(qx,l,post)
  if(i===n)break
  let t=qx.sub(p*.5,0)
  bay(t,l,opening,i,e)
  plants(t,l,opening,i,e)
  for(let s of [-1,1]){
   let x=s*p*.219,W=p*.298
   let v=t.sub(x,.063)
   v.box(0,5.858,-.023,W+.279,1.973,.093,band,M.STUCCO)
   leaded(v,l,W,4.996,6.623,3,3,ever,i%2?0xa69f86:0x857d75)
   v.box(0,4.924,.092,W+.168,.112,.223,stone,M.STONE)
   if(l)v.box(0,6.691,.067,W+.116,.073,.114,white,M.STUCCO)
  }
 }
}
function octagon(b,r,l){
 let q=start(b),w=sx+radius-3.124
 // Ground floor wraps the two open colonnades. Roof set back behind
 // the tile edges, then a taller return at the western stair tower.
 q.box(w/2,2.137,-(depth+3.124)/2,w,4.114,depth-3.124,white,M.STUCCO)
 q.box(w/2,5.696,-(depth+3.358)/2,w+.003,3.271,depth-3.358,white,M.STUCCO)
 q.box(13.848,7.239,-14.524,27.706,.228,25.441,0xb5aa98,M.ROOF)
 for(let [e,[v,W]]of frames(b).entries())portico(v,l,W,e)
 tower(b,l)
 let stair=q.sub(2.236,.037)
 let h=8.006
 stair.box(0,7.497,-4.47,4.338,1.249,8.923,white,M.STUCCO)
 for(let s of [-1,1]){
  tiles(stair.sub(0,-4.563,-s*pi/2),0,h,0,9.265,2.467,1.188,tile,l)
  stair.beam([s*2.525,h,.189],[0,h+1.23,.189],.093,.201,white,M.PLANK)
 }
 stair.b.tri(stair.p(-2.333,h-.021,.164),stair.p(2.333,h-.021,.164),stair.p(0,h+1.221,.164),white,M.STUCCO)
 stair.box(0,h-.047,.161,4.683,.168,.245,stone,M.PLANK)
 stair.ring(0,h+.356,.191,.341,.431,.117,band,M.STONE)
 stair.disk(0,h+.359,.165,.316,.382,ever,M.WINDOW,12)
 if(l){
  for(let j=-2;j<=2;j++)stair.box(0,h+.314+j*.093,.206,.549,.035,.047,bronzeDark,M.METAL)
  for(let [x,z,w,d,h] of [[8.86,-18.51,4.211,5.91,1.03],[18.017,-15.539,1.411,5.71,1.36],[24.1,-10.733,2.134,2.631,.961],[17.29,-21.57,3.371,2.31,.762],[5.332,-13.041,2.531,4.351,.677]]){
   q.box(x,7.353+h*.5,z,w,h,d,0xa49b89,M.METAL)
   for(let s of [-1,1])q.pole(x,z+d*.218*s,7.337+h,.144,min(w,d)*.187,bronzeDark,M.METAL,min(w,d)*.185,9)
  }
 }
 for(let s of [0,1]){
  let end=hip(b).sub(0,0,-pi/2*s)
  end.box(s?half:-half,2.061,radius-1.555,.162,3.987,3.048,white,M.STUCCO)
 }
 let rear=q.sub(13.39,-depth-.013,pi)
 for(let j=0;j<8;j++)for(let k of [0,1])
  pane(rear,(j-3.5)*3.091,2.024,.916+3.737*k,2.716+3.737*k,3,green,23,l,.019,2.186+3.737*k)
 // End returns stop short of the corner windows. Close the otherwise
 // exposed side walls at the western and northern ends.
 q.box(.091,2.029,-1.773,.182,3.908,3.391,white,M.STUCCO)
 q.box(sx+radius-1.684,2.037,-depth+.124,3.358,3.919,.249,white,M.STUCCO)
}
export const loggia499={59668:octagon}
export function loggiaWalls(g,r){
 if(r[0]!==59668)return false
 let q=start(null),f=hip(null),w=sx+radius-3.124
 g.rect(q,w/2,-(depth+3.124)/2,w,depth-3.124)
 // Close behind the three tower faces while preserving both corridors.
 let polygon=[]
 for(let i=0;i<4;i++){
  let [x,,z]=f.sub(0,0,-i*pi/4).p(-half,0,radius)
  polygon.push(x,z)
 }
 // Only the facets that reach the floor are solid.
 let [x,,z]=f.p(-half,0,-half)
 g.poly([...polygon,x,z])
 for(let j=0;j<3;j++)g.rect(f.sub(0,0,-j*pi/4),0,radius+.287,2.253,.587)
 for(let [e,[a,W]] of frames(null).entries()){
  let p=(W-.811)/4
  for(let i=0;i<=4;i++){
   g.rect(a,i*p+.4055,-.309,.966,.787)
   if(i===4)break
   let t=a.sub(.4055+(i+.5)*p,0)
   if(!e&&i===3||e&&i===0)g.rect(t,0,-.368,p-.788,.843)
   else for(let s of [-1,1])g.post(t,s*((p-.811)/2-.516),-.392,.364)
  }
 }
 g.rect(q,.112,-1.78,.221,3.487)
 g.rect(q,sx+radius-1.684,-depth+.124,3.358,.249)
 return true
}

