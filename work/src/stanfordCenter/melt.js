// Northwest facade at 705A. Field dimensions from the lease boundary,
// three half-round fanlights, an open pergola and the planter return at
// the diagonal cut in the patio. The roll-up panels can be seen from below.
import {M,pi,sin,cos,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {letters,chrome,glow,black} from '../stanfordMall/shopfront.js'
import {fries,burger,outdoor} from '../stanfordMall/table.js'
import {blades} from '../stanfordMall/flowers.js'
import {along} from '../stanfordMall/axis.js'
import {melt as u} from './gPlan.js'
import {lamps,visit,shell,sides,paper,shopDoor,pane} from './promenade.js'
import {cover} from './via.js'
import {install,plinth} from './structures.js'
import {meals,tableBlock,pendants} from './dining.js'

const P=pi/2,q=u.q,H=3.881,top=8.324,cream=0xdbcdba,brick=0xbc7760,iron=0x282828
const amber=0xf7942e,eggshell=0xfff7e3,coal=0x302925,oak=0x99613f,al=0x90806c,plum=0x532e25
const bays=[3.532,9.064,14.596],r=2.286,h=3.696
function fan(f,l,i){
 // Curtain wall arch and radiating return all the way into the reveal.
 const N=l?28:14,z=-.174
 const p=(j,w,d)=>f.p(-w*cos(pi*j/N),h+w*sin(pi*j/N),d)
 for(let j=0;j<N;j++){
  const shade=tint(cream,1-.021*cos(j*4.27))
  const a=p(j,r,.036),b=p(j+1,r,.036)
  const crown=v=>[v[0],f.y+6.234,v[2]]
  f.b.quad(a,b,crown(b),crown(a),cream,M.STUCCO)
  f.b.quad(a,p(j,r,z-.141),p(j+1,r,z-.141),b,shade,M.STUCCO)
  f.b.tri(f.p(0,h,z),p(j+1,r,z),p(j,r,z),0x8c8079,M.WINDOW)
  f.b.quad(p(j,r+.056,.075),p(j+1,r+.056,.075),p(j+1,r-.053,.075),p(j,r-.053,.075),iron,M.METAL)
  f.b.quad(p(j,r-.053,.075),p(j+1,r-.053,.075),p(j+1,r-.053,z),p(j,r-.053,z),iron,M.METAL)
 }
 for(let j=-1;j<2;j++){
  const x=j*1.162,d=Math.sqrt(r*r-x*x)
  f.box(x,h+.5*d,-.103,.064,d,.116,iron,M.METAL)
 }
 for(let y of [h-.057,2.466])f.box(0,y,-.052,r*2+.07,.121,.146,iron,M.METAL)
 if(i===0){
  for(let s of sides)glazing(f,s*1.637,1.314,.074,2.456,1,iron,l,-.153,0,.077,.392)
  shopDoor(f,{entry:0,width:u.width},l,2.468,iron,-.137,chrome,2.378)
  f.box(0,3.069,-.113,4.567,1.174,.179,iron,M.METAL)
  sign(f,0,3.234,.002,1.922,.569,'Meltiest',amber,'Snell Roundhand',764,0,true,true)
  for(let [x,s]of [[-1.574,'WORLD’S'],[1.581,'BURGERS']])
   sign(f,x,3.196,.002,1.066,.117,s,eggshell,'Sans',706,3,true)
 }else{
  // A section of track is visible above each dining-room opening.
  glazing(f,0,4.591,2.548,h,4,iron,l,-.154,0,.067,.263)
  f.box(0,2.604,-1.078,4.479,.041,2.191,0x534b45,M.METAL)
  if(l)for(let x of [-2.185,-1.124,0,1.124,2.185])f.box(x,2.561,-1.061,.065,.088,2.28,iron,M.METAL)
  for(let z of [-.121,-1.113,-2.109])f.box(0,2.536,z,4.426,.098,.065,iron,M.METAL)
 }
 for(let s of sides){
  const x=s*(r+.233)
  f.box(s*r,h*.5,-.119,.112,h,.299,iron,M.METAL)
  f.box(x,1.929,-.054,.409,3.904,.274,brick,M.BRICK)
  f.box(x,.148,.043,.418,.307,.211,iron,M.METAL)
  f.box(x,3.874,.088,.495,.203,.233,cream,M.TRAVERTINE)
  if(l)f.box(x,3.066,.144,.118,.326,.182,iron,M.METAL)
 }
}
export function halfRoof(p,l,w,h=8.311,r=1.552){
 const n=l===2?12:l?8:5
 const a=t=>[h+r*sin(t),-r+r*cos(t)]
 for(let j=0;j<n;j++){
  const [y,z]=a(P*j/n),[Y,Z]=a(P*(j+1)/n)
  p.b.quad(p.p(0,y,z),p.p(w,y,z),p.p(w,Y,Z),p.p(0,Y,Z),0x646365,M.METAL)
  if(!l)continue
  for(let i=0,m=Math.round(w/.669);i<=m;i++)
   p.beam([w*i/m,y+.011,z+.009],[w*i/m,Y+.011,Z+.009],.027,.04,iron,M.METAL)
 }
 p.box(w*.5,h-.042,-.174,w,.189,.451,iron,M.METAL)
 p.box(w*.5,h+r-.047,-2.084,w,.122,1.111,0x706a66,M.METAL)
}
function portals(p,l){
 let x=0
 for(let [i,X]of bays.entries()){
  pane(p,x,X-r,6.234,cream,.036)
  fan(p.sub(X,0),l,i)
  x=X+r
 }
 pane(p,x,u.w,6.234,cream,.036)
 pane(p,0,u.w,top,cream,.036,6.234)
 halfRoof(p,l,u.w,top,1.666)
 letters(p,bays[0]+.101,6.784,.236,2.739,.574,'MELT',amber,'Avenir Next',880,.4,true,.042)
 letters(p,bays[0]-.96,6.773,.231,.569,.219,'the',amber,'Baskerville',677,0,true,.042)
 p.box(.469,3.942,.592,.114,.689,1.018,iron,M.METAL)
 p.box(.469,3.948,.078,.086,.786,.18,iron,M.METAL)
 for(let s of sides)sign(p.sub(.469,.632,s*P),0,3.965,.064,.794,.233,'MELT',amber,'Avenir Next',876,1,true)
}
function fence(plan,A,B,plants=true){
 const f=along(q,A,B),w=f.len,d=plants?.479:.083
 tableBlock(plan,u,f,w,d)
 install(plan,f,(p,_,l)=>{
  p.box(0,.059,0,w+.028,.096,d,iron,M.METAL)
  p.box(0,.489,0,w,.798,d,iron,M.METAL)
  if(l)for(let i=0;i<6;i++)p.box(0,.171+i*.129,0,w-.032,.104,d+.023,tint(oak,.865+.044*((i+2)%5)),M.PLANK)
  const n=Math.ceil(w/1.92)
  for(let i=0;i<=n;i++)p.box((i/n-.5)*w,.472,0,.059,.944,d+.047,iron,M.METAL)
  p.box(0,.915,0,w+.056,.054,d+.032,iron,M.METAL)
  if(plants){
   const R=rng(w*56.171)
   for(let j=0,m=Math.ceil(w/.253);j<m;j++){
    const x=((j+.5)/m-.5)*w
    if(l)blades(p,x,.936,R.b(-.059,.059),.274,R.b(.223,.425),R.pick([0x667336,0x45522a,0x778145]),R,13)
    p.ball(x,.959,0,.151,0x45572c,M.SHRUB,.136,.209,7)
   }
  }
 },null,w/2+.616)
}
function shelter(plan){
 for(let [a,b]of [[[.182,.483],[.182,4.091]],[[.315,4.133],[1.953,4.133]],[[5.589,.121],[5.589,3.87]],[[5.821,4.151],[10.099,4.151]]])fence(plan,a,b)
 fence(plan,[10.303,4.15],[14.309,4.15],false)
 fence(plan,[14.343,4.145],[17.43,1.037],false)
 const f=q.sub(10.259,2.047)
 for(let x of [-4.633,0,4.031])for(let z of [-1.822,1.944]){
  const h=f.sub(x,z)
  tableBlock(plan,u,h,.098,.098)
  install(plan,h,(p,_,l)=>p.box(0,1.428,0,.104,2.856,.104,iron,M.METAL),0,.235)
 }
 install(plan,f,(p,_,l)=>{
  for(let z of [-1.879,1.936])p.box(-.303,2.804,z,8.799,.199,.182,iron,M.METAL)
  for(let x of [-4.648,0,4.056])p.box(x,2.801,.022,.133,.207,3.89,iron,M.METAL)
  const n=l?37:17
  for(let j=0;j<n;j++)p.box(-4.652+(j+.5)*8.657/n,2.848,.001,5.238/n,.055,3.951,iron,M.METAL)
 },0,5.314)
 // Two gentle swags across the canopy.
 for(let [a,b]of [[-4.616,-.054],[.062,4.019]])for(let s of sides)
  install(plan,f.sub((a+b)/2,0),(p,_,l)=>{
   const c=t=>[(t-.5)*(b-a),2.767-.297*sin(pi*t),s*(2*t-1)*1.862]
   for(let j=0;j<11;j++){
    const [x,y,z]=c((j+.5)/11)
    p.pipe(c(j/11),c((j+1)/11),.012,iron,M.METAL,.011,4,false)
    p.pole(x,z,y-.083,.098,.028,black,M.METAL,.029,5)
    p.ball(x,y-.103,z,.046,glow,M.GLOW,.048,.046,7)
   }
  },0,3.358)
}

function tray(p,l,full,k){
 if(!full){
  if(l>1)p.box(0,.005,.057,.122,.009,.157,eggshell,M.MATTE)
  return
 }
 const R=rng(k)
 p.box(-.022,.012,.001,.391,.023,.267,al,M.METAL)
 p.flat(-.022,.026,.001,.374,.251,eggshell,M.MATTE)
 if(R()>.43){
  burger(p.sub(-.096,-.005,0,.028),R)
  fries(p.sub(.009,-.026,0,.032),R)
 }else{
  const f=p.sub(-.071,.003,.227,.031)
  for(let s of [0,1]){
   const c=f.sub(.021*s,-.012*s,.314*s,.049*s)
   for(let [y,t,w,v]of [[.013,.023,.156,0xca803b],[.026,.014,.167,0xf9b624],[.042,.021,.151,0xebac56]])c.box(0,y,0,w,t,w,v,M.MATTE)
   if(l===2)for(let i=0;i<4;i++)c.box(i*.027-.061,.053,0,.011,.003,.127,0xa15526,M.MATTE)
  }
  p.pole(.088,.016,.027,.077,.051,paper,M.PLA,.071,11)
  p.pole(.088,.016,.104,.003,.062,0xcf602d,M.GLAZE,.066,11)
 }
 p.pole(.212,.071,0,.164,.041,eggshell,M.MATTE,.053,10)
 p.pole(.212,.071,.164,.013,.054,amber,M.MATTE,.053,9)
 p.pole(.217,.072,.17,.077,.006,eggshell,M.PLA,.006,5)
 if(l===2)sign(p.sub(.212,.071,pi),0,.093,.054,.066,.02,'MELT',amber,'Sans',891,0)
}
function line(plan){
 // Keep the prep area and customer queue on opposite sides of the pass.
 const f=q.sub(4.591,-6.479)
 tableBlock(plan,u,f,7.659,1.02)
 install(plan,f,(p,_,l)=>{
  p.box(0,.479,0,7.634,.924,.934,oak,M.MAPLE)
  p.box(0,.958,0,7.764,.108,1.072,iron,M.STONE)
  p.box(0,.084,0,7.533,.161,.891,black,M.METAL)
  if(l)for(let j=0;j<42;j++)p.box((j-20.5)*.176,.516,.471,.169,.781,.023,tint(oak,.868+.249*sin(j*7.2)),M.MAPLE)
  for(let x of [-2.36,-.713]){
   p.box(x,1.129,0,.233,.217,.194,black,M.METAL)
   p.box(x,1.348,0,.488,.325,.034,iron,M.METAL)
   p.box(x,1.362,.017,.444,.264,.016,eggshell,M.GLOW)
   sign(p,x,1.389,.033,.269,.078,'MELT',amber,'Sans',880,0)
   if(l)for(let i=0;i<3;i++)p.box(x+.318+.077*i,1.092,.195,.069,.162,.116,[cream,oak,black][i],M.PLA)
  }
  p.box(2.438,1.527,0,2.723,.073,.703,chrome,M.METAL)
  for(let s of sides)p.box(2.438+s*1.252,1.265,0,.058,.527,.622,iron,M.METAL)
  for(let i=0;i<5;i++){
   const x=1.478+i*.488
   p.box(x,1.228,.044,.376,.421,.255,tint(cream,.818+i*.027),M.MATTE)
   sign(p,x,1.224,.176,.254,.07,'MELT',amber,'Avenir Next',840,1)
   if(l)p.box(x,1.429,.04,.384,.072,.126,0xd8ba8b,M.MATTE)
  }
  p.box(2.433,1.664,-.031,1.251,.238,.092,iron,M.METAL)
  sign(p,2.431,1.662,.018,1.089,.129,'PICK UP',eggshell,'Avenir Next',637,4)
 },0,4.317)
 const sub=q.sub(4.391,-9.261)
 tableBlock(plan,u,sub,7.593,1.531)
 install(plan,sub,(p,_,l)=>{
  p.box(0,1.665,-.418,7.594,3.88,.736,whiteTile,M.TILE)
  p.box(0,.478,.292,7.631,.929,.864,al,M.METAL)
  p.box(0,.967,.318,7.593,.076,.871,chrome,M.METAL)
  const board=[
   ['MELTBURGERS','MeltBurger','Spicy Mission','BBQ Bacon','Swiss ’n’ Shroom'],
   ['MELTED CLASSICS','Three Cheese Classic','Avocado Bacon Melt','Mac Daddy','Fries'],
   ['SHAKES','Chocolate','Strawberry','Vanilla','Cookies & Cream']
  ]
  for(let [j,lines]of board.entries()){
   const x=j*2.36-2.326
   p.box(x,2.686,.436,2.297,1.096,.138,black,M.METAL)
   p.box(x,2.686,.511,2.211,1.017,.019,0x392e27,M.MATTE)
   for(let i=0;i<lines.length;i++)sign(p,x,3.027-.171*i,.526,i?1.286:1.659,i?.107:.162,lines[i],i?eggshell:amber,'Avenir Next',i?559:766,i?1:2,true,true)
   for(let s of sides)p.box(x+s*.581,3.539,.399,.039,.659,.036,iron,M.METAL)
   p.box(x,1.153,.346,1.639,.304,.441,iron,M.METAL)
   p.box(x,1.295,.346,1.662,.055,.449,chrome,M.METAL)
   p.box(x,1.796,.469,1.647,.076,.291,al,M.METAL)
   if(l)for(let i=0;i<6;i++){
    const X=x+(i-2.5)*.242
    p.pole(X,.459,1.333,.171,.061,eggshell,M.PLA,.089,9)
    p.pole(X,.459,1.466,.026,.084,0xffb143,M.MATTE,.091,9)
    p.disk(X,1.109,.575,.037,.037,al,M.METAL,9)
   }
  }
 },null,4.276)
 visit(plan,u,[[2.327,-7.548,P,45,0x332c24],[4.753,-8.053,-P,47,0xe5d8c6],[6.88,-7.596,P,44,0x373637],[2.271,-5.129,-P,25],[4.077,-4.191,-P,38],[7.142,-5.246,-P,27]])
}
const whiteTile=0xe2d7bd
function dining(plan){
 const a=q.sub(14.461,-7.161)
 tableBlock(plan,u,a,5.752,.755)
 install(plan,a,(p,_,l)=>{
  p.box(0,.213,0,5.759,.392,.731,oak,M.PLANK)
  p.box(0,.437,.057,5.713,.078,.552,0x75442a,M.FABRIC)
  p.box(0,.778,-.279,5.754,.704,.134,0x995d3b,M.FABRIC)
  if(l)for(let i=0;i<20;i++)p.box((i-9.5)*.287,.783,-.172,.264,.675,.117,0xa05e3e,M.FABRIC)
  p.box(0,1.487,-.235,5.911,.703,.095,coal,M.METAL)
  sign(p,0,1.532,-.178,5.219,.389,'GRILLED CHEESE',amber,'Avenir Next',780,5,true)
 },0,3.494)
 const x=q.sub(10.369,-8.134)
 tableBlock(plan,u,x,2.47,.613)
 install(plan,x,(p,_,l)=>{
  p.box(0,H*.5,0,2.486,H,.566,whiteTile,M.TILE)
  p.box(-.212,1.146,.298,1.27,2.29,.117,iron,M.METAL)
  sign(p,-.212,1.623,.369,.874,.079,'RESTROOMS',eggshell,'Sans',537,1)
  p.box(.232,1.021,.386,.031,.514,.057,chrome,M.CHROME)
 },0,1.597)
 const rows=[
  [13.388,-6.345,0,1.331,[27,25,21],-1],[16.037,-6.345,0,1.323,[28,32],-1],
  [15.576,-3.439,0,1.335,[]],[12.541,-3.439,0,1.368,[24,22]],
  [16.471,-1.133,P,1.234,[30,32,35]],[11.949,-1.187,P,1.229,[]],
  [8.21,-1.294,P,1.276,[31,35,22]],[5.451,-1.134,P,.803,[29,34]],[1.469,-1.274,P,.832,[]],
  [7.114,2.964,P,1.292,[23,27]],[9.215,2.969,P,1.243,[33,24]],[11.324,3.002,P,1.275,[]],[13.424,3.046,P,1.211,[]],
  [7.146,.873,P,1.234,[35,26]],[11.491,.846,P,1.225,[]],[14.598,1.012,P,1.256,[31,29,23]],
  [1.301,1.287,0,1.303,[25,21,31]]
 ]
 meals(plan,u,rows,{dish:tray,wood:0xab754e,style:outdoor})
 pendants(plan,u,[[2.309,-5.671],[4.103,-5.672],[6.757,-5.677],[13.366,-6.348],[16.038,-6.348]],2.359,H,.251,iron)
 lamps(plan,u,[[1.244,-2.173,16.548,-2.173,9],[1.377,-5.465,15.951,-5.465,7],[1.328,-7.876,8.62,-7.876,4]],H,.076,coal)
}
export function theMelt(plan){
 plinth(plan,-221.135,-74.405,-203.39,-68,.146,0xd8cdbb,M.AGGREGATE)
 cover(plan,u,H,9.064,cream)
 shell(plan,u,{height:H,ceiling:0x433834,paving:M.TERRAZZO,finish:0xb2a597,wallColor:brick,wallMat:M.BRICK,
  more:{0:bays.slice(1).map(x=>[x,2*r-.197])}})
 install(plan,q.sub(8.842,-.321),(p,_,l)=>portals(p.sub(-8.842,.321),l),0,9.481)
 line(plan)
 dining(plan)
 shelter(plan)
}
