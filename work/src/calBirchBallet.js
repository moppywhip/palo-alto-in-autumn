// 370/368. The upper office terrace is open to the sky-lit cut in the
// elevation. Its handrail and both flights share the actual grade changes.
import {seatPlan,west as seating} from './calBirchSeats.js'
import {M,pi,tint,rng} from './palette.js'
import {bounds} from './mesh.js'
import {sign} from './atlas.js'
import {fern} from './wildGreens.js'
import {ring,pavement,square} from './willowApproachCraft.js'
import {cal,local,balletWest as x,balletEast as X} from './calBirchPlan.js'
import {panel,edge,site,room,sash,guard,blade,serviceDoor,conduit,ventilator,dark,paper,metal} from './calBirchJoinery.js'

const street=-13.585,glassLine=-14.064,upstage=-17.386,back=-49.072
const H=7.376,ceiling=6.514,rail=0x4f4741,oak=0x8d6045,wall=0xe3d9be
const floor=.151,balcony=3.709,half=(floor+balcony)*.5,step=(balcony-floor)/20
const a=26.724,A=29.398,b=-13.997,B=-16.932,c=-15.454,tread=(A-a)/10,jamb=30.52
const landingLeft=21.149,turn=25.403
const inL=16.127,inR=21.745,porch=-47.352
const slab=pavement(),empty=cal(null)
const beds=[[22.633,-13.511,.68],[30.062,-13.368,.62]]
const outline=[x,street,x+.38,street,x+.38,glassLine,landingLeft,glassLine,
 landingLeft,upstage,jamb,upstage,jamb,street,X,street,X,back,inR,back,inR,porch,inL,porch,inL,back,x,back]
function put(L,R,F,G,y,color,mat,from=.043){
 slab.put(empty,square((L+R)/2,(F+G)/2,R-L,F-G),y,color,mat,from)
}
slab.put(empty,[x+.334,-13.062,a-.003,-13.062,a-.003,c+.037,turn,c+.037,
 turn,glassLine+.003,x+.334,glassLine+.003],floor,0xb5a68d,M.AGGREGATE)
slab.put(empty,[landingLeft,glassLine,turn,glassLine,turn,c-.009,a-.003,c-.009,
 a-.003,upstage+.003,landingLeft,upstage+.003],balcony,0xa59986,M.AGGREGATE,balcony-.227)
put(A,jamb,b,B,half,0xaaa18f,M.CONCRETE,half-.132)
for(let j=0;j<10;j++){
 const u=a+j*tread,v=u+tread-.004,p=floor+(j+1)*step,Q=balcony-j*step
 put(u,v,b,c+.041,p,0xb2a58d,M.CONCRETE,p-.083)
 put(u,v,c-.043,B,Q,0xb2a58d,M.CONCRETE,Q-.083)
}
// The open tread gaps are four millimetres wide. Shoes span them.
function stairFloor(x,z){
 const [u,v]=local(x,z)
 if(v>=B&&v<=b&&u>=a-.004&&u<=jamb){
  if(u>=A)return half
  const i=Math.max(0,Math.floor((u-a)/tread))
  return v>c?floor+(i+1)*step:balcony-i*step
 }
 return slab.grade(x,z)
}
function walls(g,q){
 seatPlan(cal(null),0,g,seating)
 g.poly(ring(q,outline))
 g.rect(q,29.314,-51.684,2.291,2.851,.026)
 for(const [u,z,w]of beds)g.rect(q,u,z,w,w,.022)
 for(const u of [x+.091,21.185,25.693,X-.089])g.rect(q,u,street,.203,.22,.037)
 guard(g,q,landingLeft,glassLine,turn,glassLine,.061)
 guard(g,q,turn,glassLine,turn,c,.049)
 guard(g,q,a,b,jamb,b,.049)
 guard(g,q,turn,c,A,c,.036)
 guard(g,q,a,B,jamb,B,.035)
 guard(g,q,a,B,a,upstage,.041)
}
function ironwork(q,l){
 // Straight steel stringers support open concrete treads. The two long
 // return rails turn at the landing under the small high window.
 for(let k of [-1,1]){
  const y=k===1?floor:balcony-step
  const Y=k===1?half-step:half
  const start=k===1?b:c-.043,end=k===1?c+.041:B
  for(let z of [start-.083,end+.083]){
   q.beam([a,y-.007,z],[A,Y+step-.007,z],.148,.071,rail,M.METAL)
   if(l)q.beam([a,y+.047,z+.017],[A,Y+step+.047,z+.017],.037,.057,tint(rail,1.28),M.METAL)
  }
  for(let z of [start-.018,end+.018]){
   const h=y+1.016,T=Y+step+1.016
   q.beam([a,h,z],[A,T,z],.074,.063,rail,M.METAL)
   if(l)q.beam([a,h+.044,z],[A,T+.044,z],.027,.069,0x706459,M.METAL)
   q.beam([a,h-.779,z],[A,T-.779,z],.039,.034,rail,M.METAL)
   for(let j=0;j<=20;j++){
    if(!l&&j%5)continue
    const broad=j%5===0
    const X=a+(A-a)*j/20,V=h+(T-h)*j/20,w=broad?.044:.016
    q.box(X,V-(broad?.511:.402),z,w,broad?1.015:.809,w,rail,M.METAL,15)
   }
  }
 }
 for(let z of [b-.016,B+.02]){
  q.box((A+jamb)/2,half+1.016,z,jamb-A,.077,.067,rail,M.METAL,51)
  if(l)for(let i=1;i<=8;i++)q.box(A+i*.127,half+.514,z,.02,.967,.022,rail,M.METAL,15)
 }
 // At the switchback the two sloping inner rails end in a short, flat turn.
 q.box(A+.011,half+1.021,c,.069,.075,.216,rail,M.METAL,61)
 for(let z of [b-.093,B+.104]){
  q.box(A+.109,half/2,z,.096,half-.136,.098,rail,M.METAL,15)
 }
 const u=landingLeft,v=turn-.01
 q.box((u+v)/2,balcony+.932,glassLine-.047,v-u,.058,.073,rail,M.METAL,51)
 q.box((u+v)/2,balcony+.131,glassLine-.047,v-u,.04,.032,rail,M.METAL,51)
 const n=l?40:10
 for(let i=0;i<=n;i++){
  const x=u+(v-u)*i/n,w=l&&i%10?.014:.036
  q.box(x,balcony+.473,glassLine-.047,w,.924,w,rail,M.METAL,15)
 }
 const z=(glassLine+c)/2
 q.box((turn+a)/2,balcony+.929,c-.017,a-turn,.066,.064,rail,M.METAL,51)
 for(let i=0;i<9;i++)q.box(turn+.059+i*.149,balcony+.449,c-.017,.022,.933,.025,rail,M.METAL,15)
 q.box(turn-.021,balcony+.927,z,.069,.067,glassLine-c,rail,M.METAL,60)
 for(let i=0;i<10;i++)q.box(turn-.021,balcony+.459,c+.061+i*.132,.027,.948,.026,rail,M.METAL,15)
 for(let i=0;i<10;i++){
  const x=a+tread*i,y=floor+(i+1)*step,Y=balcony-i*step
  q.box(x+.015,y-.039,(b+c+.041)/2,.034,.015,b-c-.009,0x554d44,M.METAL)
  q.box(x+tread-.018,Y-.039,(B+c-.043)/2,.031,.016,c-B-.107,0x554d44,M.METAL)
 }
}
function garden(q,l){
 for(const [x,z,w]of beds){
  const r=rng(x*299),f=q.sub(x,z,0,x<25?.151:.139)
  f.box(0,.249,0,w,.491,w,0x976244,M.CLAP,15)
  f.flat(0,.472,0,w-.043,w-.047,0x463525,M.SOIL)
  for(let s of [-1,1]){
   f.box(0,.502,s*(w-.043)/2,w-.005,.039,.051,0xb08057,M.PLANK,31)
   f.box(s*(w-.046)/2,.506,0,.045,.037,w-.096,0xb08057,M.PLANK,31)
  }
  fern(f.sub(0,0,0,.464),l,r,x<25?1.722:1.208,14)
 }
}
function studio(f,l){
 const q=f.sub(0,glassLine),upper=f.sub(0,upstage)
 // Below the high studio windows the ground floor has one dark door and
 // broad panes. Behind are two warm timber barres and tall dressing mirrors.
 room(q,l,15.934,22.378,3.154,6.672,0xb9b094,0xb38457)
 sash(q,l,[16.031,17.511,18.664,19.729,21.012,22.247],
  {head:3.054,doors:[2],num:370,transom:2.418,sill:.264,frame:0x342e29,fill:0x624638})
 if(l){
  for(let u of [16.205,21.899])q.box(u,1.7,-5.324,.129,3.114,.292,0x776854,M.PLANK)
  for(let j=0;j<5;j++){
   const x=16.637+1.202*j
   q.box(x,1.614,-5.423,1.144,2.715,.082,0x967555,M.MAPLE,29)
   q.front(x,1.614,-5.375,1.072,2.597,0xc7c3b4,M.MIRROR)
  }
  for(let y of [.941,1.218])q.pipe([16.284,y,-4.893],[21.931,y,-4.893],.023,0xd39b62,M.MAPLE)
  for(let x of [16.644,18.912,21.384]){
   q.pole(x,-4.894,.161,1.079,.025,dark,M.METAL)
   q.pole(x,-3.864,2.964,.144,.217,0xffe0b5,M.GLOW,.201,9)
  }
  for(let [x,w,c]of [[17.424,.49,0x8ba0aa],[18.05,.434,0xe2d2a7],[21.483,.357,0xab816d]]){
   q.front(x,.898,.019,w,.601,c,M.MATTE)
   q.front(x,1.104,.025,w*.87,.028,paper)
   sign(q,x,.999,.029,w*.922,.084,'BALLET',paper,'Serif')
   q.front(x,.76,.025,w*.817,.124,paper)
  }
 }
 panel(q,15.756,16.027,.074,3.431,0,wall)
 panel(q,16.027,22.256,3.054,3.451,-.009,wall)
 panel(q,22.256,22.957,.033,3.459,0,wall)
 sash(q,l,[22.959,23.565,24.505,25.366],{doors:[1],num:368,head:3.253,sill:.316,
  frame:dark,fill:0x70533f,transom:2.378,blind:0x4e5150})
 panel(q,22.902,25.405,3.269,3.493,-.003,wall)
 if(l){
  q.disk(24.043,1.735,.024,.275,.275,paper,M.MATTE,22)
  q.disk(24.043,1.735,.029,.236,.236,0x37443b,M.MATTE,22)
  sign(q,24.046,1.735,.033,.392,.268,'V',paper,'Serif')
  q.front(25.017,1.669,.021,.808,1.276,0xa4aba5,M.BLINDS)
  q.front(24.947,1.343,.036,.438,.594,paper)
  for(let i=0;i<6;i++)q.front(24.949,1.54-.079*i,.042,.345-.069*(i%3),.015,0x524c4b)
 }
 // The landing is a terrace in front of a much deeper second level.
 panel(q,15.736,landingLeft,balcony,4.811,0,wall)
 sash(q,l,[15.838,17.642,19.364,21.027],{sill:4.919,base:4.812,head:ceiling,transom:0,frame:dark,blind:0x6d787b})
 if(l)for(let i=0;i<19;i++)q.front(18.438,4.951+i*.083,.012,5.127,.011,0x8b9292,M.METAL)
 edge(f,landingLeft,glassLine,landingLeft,upstage,balcony,ceiling,wall)
 sash(upper,l,[21.195,22.242,23.536,24.962,26.283,27.711],
  {doors:[0],transom:5.878,sill:4.022,base:balcony,head:6.159,frame:0x382f29,blind:0x657071,fill:wall})
 panel(upper,landingLeft,27.751,6.164,ceiling,-.001,wall)
 panel(upper,27.751,jamb,balcony,ceiling,0,wall)
 panel(upper,landingLeft,jamb,.043,balcony,0,0x9a7659,M.VERTICAL_SIDING)
 edge(f,turn-.003,glassLine,turn-.003,c,.056,balcony-.11,0xad8567,M.VERTICAL_SIDING)
 edge(f,turn,c-.014,a,c-.014,.031,balcony-.225,0xa57961,M.VERTICAL_SIDING)
 for(let u of [22.885,25.347,28.612]){
  f.pole(u,-15.531,6.441,.088,.202,0x6e5c4d,M.METAL,.205,10)
  if(l)f.pole(u,-15.531,6.417,.033,.153,0xffe4bf,M.GLOW,.159,10)
 }
}
function draw(b,rec,l){
 seatPlan(cal(b),l,null,seating)
 const q=cal(b),p=q.sub(0,street),width=X-x
 // Three suspended fascia bays with a shallow rust-stained cedar cap.
 edge(q,X,street,X,back,.036,H,0xe0d6bf)
 edge(q,X,back,x,back,3.127,H,0xc8c0af)
 edge(q,X,back,inR,back,.036,3.127,0xb9b4a8)
 edge(q,inL,back,x,back,.036,3.127,0xc6baac)
 edge(q,inR,back,inR,porch,.036,3.127,0xb1a896)
 edge(q,inL,porch,inL,back,.036,3.127,0xa69984)
 edge(q,inR,porch,inL,porch,.036,3.127,0xa99d8b)
 q.box((inR+inL)/2,3.17,(back+porch)/2,inR-inL,.086,porch-back,0xb9ac98,M.STUCCO,32)
 edge(q,x,back,x,street,.036,H,0xe0d4c0)
 edge(q,x+.27,street-.035,x+.27,glassLine,.044,ceiling,wall)
 edge(q,jamb-.018,upstage,jamb-.018,street-.031,.044,ceiling,wall)
 p.box((X+x)/2,ceiling+.061,-1.935,width-.362,.122,3.912,wall,M.STUCCO,32)
 q.flat((X+x)/2,7.012,(street+back)/2,width,street-back,0xa29882,M.GRAVEL)
 q.box((X+x)/2,H,back+.018,width+.034,.078,.224,0xbfa887,M.METAL,31)
 const ends=[x+.091,21.185,25.693,X-.089]
 for(let i=0;i<4;i++){
  const a=ends[i]
  p.box(a,3.814,.012,.198,7.476,.262,oak,M.PLANK,31)
  p.front(a-.015,4.072,.147,.048,6.846,0xa37751,M.PLANK)
  p.box(a,7.574,.013,.223,.054,.289,0x7e6852,M.METAL,31)
  if(!i)continue
  const A=ends[i-1],w=a-A
  p.box((A+a)/2,6.927,0,w-.035,.864,.195,i===1?0x9d6e50:0x95674a,M.PLANK,29)
  p.box((A+a)/2,3.512,-.064,w-.061,.462,.248,0x775340,M.PLANK,49)
  p.box((A+a)/2,7.371,-.051,w-.034,.066,.308,0x775b45,M.METAL,31)
  for(let j=1;j<4;j++)p.box(A+w*j/4,6.936,.108,.039,.864,.043,0x614637,M.METAL,13)
 }
 studio(q,l)
 ironwork(q,l)
 garden(q,l)
 q.flat(28.036,.143,-15.351,5.016,4.094,0xa49581,M.AGGREGATE)
 slab.draw(b)
 blade(p,l,18.948,3.51,.191,6.385,.397,'VB VICTORIA BALLET & ART',paper,'Sans',false,650,1)
 blade(p,l,26.77,3.511,.192,7.415,.393,'MASSAGE THERAPY CENTER',paper,'Sans',false,765,0)
 // Deep double doors and hinged timber yard gates face the back lot.
 const returnWall=q.sub(jamb-.022,-15.926,pi/2)
 returnWall.front(0,3.251,.006,.694,1.181,dark)
 returnWall.front(0,3.252,.016,.604,1.106,0x525458,M.WINDOW)
 const t=q.sub(X,back,pi),rear=q.sub(inR,porch,pi)
 const sand=0xb4a999
 for(let [x,w]of [[3.893,3.424],[8.568,2.842],[12.374,2.664]]){
  t.box(x,5.391,.024,w+.13,1.871,.087,0x817767,M.METAL,29)
  for(let s of [-1,1])t.front(x+s*w*.251,5.412,.073,w*.488,1.733,0x64798a,M.WINDOW)
  t.box(x,6.398,.186,w+.202,.09,.512,sand,M.STONE,61)
  if(l)t.box(x,4.433,.083,w+.078,.087,.215,0xb8b09e,M.STONE,61)
 }
 sash(rear.sub(0,.136),l,[.239,1.182,2.128,3.811,5.317],{base:.143,doors:[0,1],sill:.266,head:2.713,
  transom:2.256,frame:0xb6b4af,fill:sand,blind:0x786c61})
 sign(rear,1.132,2.493,.217,.922,.278,'370',paper,'Sans',690,3)
 sign(rear,.718,1.682,.217,.523,.28,'VB',paper,'Sans',620,4)
 blade(t,l,11.599,3.359,.04,3.638,.268,'VB VICTORIA BALLET',dark,'Sans',false,620,2)
 for(let x of [2.056,5.343,8.976])t.box(x,1.594,.028,.177,3.13,.195,0xc2b9a8,M.STUCCO,15)
 for(let i=0;i<2;i++){
  const x=6.274+i*1.761
  t.box(x,1.649,.063,1.714,2.897,.041,0x403732,M.MATTE,3)
  const n=l?12:3
  for(let j=0;j<n;j++){
   const a=(j+.5)/n-.5,h=1.968-a*a*.147
   t.box(x+a*1.698,h*.5+.151,.152,1.697/n-.008,h,.116,tint(oak,.921+.076*(j%3)),M.PLANK,29)
  }
  if(l)for(let y of [.582,1.677])t.box(x,y,.224,1.689,.069,.043,rail,M.METAL,61)
 }
 serviceDoor(t,l,3.789,.161,1.428,2.387,0x47483c,true)
 serviceDoor(t,l,1.117,.158,1.183,2.58,rail)
 if(l){
  for(let x of [6.911,8.433])t.pole(x,.082,3.517,1.144,.024,rail,M.METAL,.024,5)
  t.pipe([6.909,3.513,.082],[8.444,3.513,.082],.027,rail,M.METAL,.027,5,false)
  for(let i=0;i<7;i++){
   const stripe=rear.sub(3.984,1.15+i*.619,.358)
   stripe.flat(0,.137,0,2.183,.078,paper,M.WHITELINE)
  }
 }
 const bin=q.sub(29.314,-51.684,pi)
 bin.box(0,1.129,0,2.291,2.047,2.851,0xa89e81,M.TIN,31)
 bin.box(0,2.159,0,2.409,.084,2.942,0x776f65,M.METAL,61)
 for(let s of [-1,1])bin.box(s*.461,1.154,1.451,.891,1.939,.081,0x958d7a,M.TIN,61)
 if(l)for(let s of [-1,1])bin.box(s*.11,1.224,1.526,.039,.327,.067,dark,M.METAL,61)
 if(l)for(let i=0;i<4;i++)q.pole(17.761+i*2.873,-30.811,6.977,.742,.132,metal,M.METAL,.154,7)
 for(let [x,z] of [[22.418,-38.596],[19.956,-32.125],[25.515,-41.613]])ventilator(q,l,x,7.015,z,1.121,1.636,.461)
}
export const ballet=site(59421,draw,walls,stairFloor,bounds(ring(empty,[x,-13.02,X,-13.02,X,-17.552,x,-17.552])))
