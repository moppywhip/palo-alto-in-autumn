import {Frame} from './mesh.js'
import {pi,TAU,hypot,ceil,floor,tint,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver} from './millwork.js'
import {bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {emblem} from './laneDetails.js'

import {garageDeck,websterRows,websterCars} from './laneCars.js'
import {arrowMark,parkingBays,fixtures,meter} from './laneGarage.js'

// Webster & Cowper Garage, 520 Webster. The shorter façades have
// entrances toward University Avenue. They line up with the cross-aisle
// north of the ramp. See the 2025 Walker drawings AG-113 and AG-403A/B.
const west=pi/2,east=-pi/2,north=pi,
 W=560.343,E=620.863,C=590.603,N=49.119,S=95.021,
 fold=72.071,throat=58.716,
 surface=0xa6a29b,warm=0xbcb7ae,concrete=0xb2aea4,stone=0x9d9a93,
 steel=0x7c8c88,zinc=0x9ca7a5,metal=0x687676,shadow=0x525b5c,
 white=0xf0eee2,blue=0x125583,amber=0xf5bd32,black=0x343836,road=0x6c6966
const floors=[3.445,6.336,9.224,12.117,15.009],grid=[574.167,582.398,590.628,598.861,607.092]
const supports=[
 [W,N],[E,N],[W,S],[E,S],
 [564.911,N],[616.273,N],[564.911,S],[616.273,S],
 ...[W,E].flatMap(x=>[63.558,67.753,72.084,76.387,82.169,88.493].map(z=>[x,z])),
 ...[574.167,607.092].flatMap(x=>[62.409,67.754,72.092,76.422,81.569].map(z=>[x,z])),
 ...grid.flatMap(x=>[[x,N],[x,S],[x,67.754],[x,76.379]]),
].filter(([x,z],i,A)=>!A.slice(0,i).some(([X,Z])=>hypot(x-X,z-Z)<.15))
const refCores=[
 [564.277,51.362,4.134,3.623,pi],
 [616.955,51.369,4.134,3.623,0],
 [563.119,92.755,4.232,3.711,pi],
 [618.101,92.761,4.232,3.711,0]
]
const pay=[608.667,53.797],elev=[610.927,51.4]
function gradeSign(){
 return pic('lane-webster-spaces',122,235,(g,w,h)=>{
  g.fillStyle='#175576';g.fillRect(0,0,w,h)
  g.fillStyle='#fff';g.fillRect(0,21,w,5)
  g.beginPath();g.arc(w/2,23,22,0,TAU);g.fill()
  textFit(g,'P',w/2,22,31,30,'Sans',820,'#0e5b76')
  for(let j=0;j<7;j++){
   let y=61+j*24.921
   g.fillStyle='#15363a';g.fillRect(58,y-9,55,19)
   textFit(g,['ROOF','LVL 5','LVL 4','LVL 3','LVL 2','LVL 1','LVL B'][j],28,y,48,12,'Narrow',612,'#fff')
   textFit(g,['84','63','41','23','20','12','47'][j],86,y,42,13,'Sans',680,'#bfef94',7)
  }
 })
}
function gate(q,l){
 q.box(0,3.115,.261,10.568,.379,.681,warm,M.AGGREGATE)
 q.box(0,3.098,.603,10.624,.372,.084,stone,M.METAL)
 let a=q.sub(-.247,.613)
 a.box(0,4.881,0,1.243,2.402,.23,shadow,M.METAL)
 if(!l)return
 a.front(0,4.88,.121,1.18,2.336,white,M.LIT,gradeSign())
 for(let y of [4.023,5.735])a.box(0,y,-.336,.314,.163,.628,metal,M.METAL)
 for(let [x,w,title] of [[-3.535,3.017,'PUBLIC PARKING'],[-.059,2.049,'EXIT ONLY'],[3.403,2.098,'ENTER ONLY']]){
  q.front(x,3.096,.657,3.458,.352,white,M.METAL)
  sign(q,x,3.099,.663,w,.224,title,black,'Sans',765,12)
 }
 for(let s of [-1,1]){
  let v=q.sub(s*2.048,.12)
  v.box(0,2.694,.013,3.721,.152,.097,s<0?0xac3c30:blue,M.METAL)
  for(let k of [-1,1])v.box(1.442*k,2.862,.037,.021,.341,.031,metal,M.METAL)
  if(s>0)sign(v,0,2.697,.072,2.334,.129,'CHECK CLEARANCE',white,'Narrow',610,6)
  else{
   v.disk(0,2.69,.074,.186,.186,white)
   v.disk(0,2.69,.087,.164,.164,0xb43226)
   v.front(0,2.689,.093,.276,.057,white)
  }
 }
}
function passage(q,l,w){
 // The two rows of strip lighting continue across the ramp heads.
 let R=rng(1071+w)
 for(let k=0;k<10;k++){
  let x=(k-4.5)*w/10
  q.box(x,3.016,0,.224,.303,7.312,concrete,M.CONCRETE)
  if(l){
   fixtures(q.sub(x+.276,0,pi/2),l,2.834,2.797)
   for(let s of [-1,1]){
    q.box(x+.344,2.762,s*2.81,.172,.215,.14,metal,M.METAL)
    q.box(x+.344,2.641,s*2.809,.119,.051,.121,R()<.617?0xc85631:0x8fb858,M.GLOW)
   }
  }
 }
 if(l===2)for(let y of [-2.292,-1.881,2.267]){
  q.box(0,2.958,y,w,.061,.059,steel,M.METAL)
  for(let x=-w/2+.212;x<w/2;x+=5.166)q.box(x,3.054,y,.083,.254,.094,metal,M.METAL)
 }
}
// Open rails in front of each floor. The central bays have splayed
// stiffeners, with the smaller repeating bars between them.
function rails(q,l,y,length,n,brace){
 let P=length/n,front=brace?.256:.305
 q.box(0,y+.964,front,length,.093,.098,steel,M.METAL)
 q.box(0,y+.382,front-.003,length,.091,.109,steel,M.METAL)
 if(!l)return
 if(l===2){
  for(let j=0;j<3;j++)q.box(0,y+.515+j*.136,front+.012,length,.026,.034,zinc,M.METAL)
  q.box(0,y+.204,front-.009,length,.037,.045,zinc,M.METAL)
 }
 for(let j=0;j<=n;j++){
  let x=P*j-length/2
  q.box(x,y+.528,front-.048,.071,1.101,.102,metal,M.METAL)
  if(brace&&j>0&&j<n&&j%2===0&&y<14){
   for(let s of [-1,1])q.beam([x+s*(P-.06),y+.127,-.08],[x+s*.164,y+2.691,-.077],.117,.113,zinc,M.METAL)
  }
 }
}
function outer(q,l,width,side){
 for(let k=0;k<5;k++){
  let y=floors[k]
  q.box(0,y-.157,.167,width,.354,.512,concrete,M.CONCRETE)
  rails(q,l,y,width-.284,side?22:27,side)
  if(l){
   q.box(0,y-.234,.44,width+.027,.061,.067,zinc,M.METAL)
   if(k!==4)for(let x of [-.44,-.183,.182,.44]){
    let f=q.sub(width*x,-.28)
    f.box(0,y+1.114,0,.172,2.84,.187,metal,M.METAL)
    for(let s of [-1,1])f.beam([s*.131,y+1.996,0],[s*.882,y+2.78,0],.085,.081,zinc,M.METAL)
   }
  }
 }
}
function structure(q,l){
 q.box(C,.035,fold,61.349,.244,46.766,surface,M.CONCRETE,31)
 for(let [x,z] of supports){
  q.box(x,7.582,z,.411,15.033,.473,concrete,M.AGGREGATE,15)
  if(l){
   q.box(x,.831,z,.473,1.432,.536,stone,M.CONCRETE,31)
   q.box(x,1.463,z,.478,.116,.542,amber,M.METAL,15)
   q.box(x,2.796,z,.575,.254,.632,warm,M.CONCRETE)
  }
 }
 for(let y of floors){
  q.box(C,y-.145,fold,60.387,.294,45.718,surface,M.CONCRETE)
  if(l)for(let x of grid)q.box(x,y-.303,fold,.267,.419,45.933,tint(stone,.91),M.CONCRETE)
 }
 for(let [x,z,a,w,side] of [[W,fold,west,S-N,true],[E,fold,east,S-N,true],[C,N,north,E-W,false],[C,S,0,E-W,false]]){
  outer(q.sub(x,z,a),l,w,side)
 }
 for(let [x,z,a,w] of [[C,N,north,E-W],[C,S,0,E-W],
  ...[W,E].flatMap((x,i)=>[[x,79.242,i?east:west,31.404],[x,51.818,i?east:west,5.628]])]){
  let v=q.sub(x,z,a)
  v.box(0,.271,.114,w,.278,.487,warm,M.CONCRETE)
  rails(v,l,.294,w,ceil(w/2.418),false)
 }
 gate(q.sub(W,throat,west),l)
 gate(q.sub(E,throat,east),l)
 for(let z of [58.627,85.271])passage(q.sub(C,z),l,57.223)
 for(let x of [569.882,611.377])passage(q.sub(x,71.945,pi/2),l,18.672)
}

function pv(q,l){
 // Each full run of solar panels falls slightly toward Hamilton.
 // Leave the raised lift shaft proud of the silver canopy.
 let pv=0x34444f,edge=0xbcc4bb
 let h=z=>17.656-.0068*(z-N)
 for(let i=0;i<26;i++){
  let x=C+(i-12.5)*2.363,skip=x>=608.101&&x<613.731,z=skip?54.324:48.752,Z=95.324
  q.beam([x,h(z),z],[x,h(Z),Z],.112,2.321,pv,M.GLASS)
  if(l){
   q.beam([x-1.171,h(z)+.021,z],[x-1.171,h(Z)+.021,Z],.131,.046,edge,M.METAL)
   q.beam([x,h(z)-.094,z],[x,h(Z)-.094,Z],.113,.135,metal,M.METAL)
   if(l===2)for(let j=0;j<18;j++){
    let u=48.805+2.574*j
    if(u>z)q.box(x,h(u)+.071,u,2.351,.029,.033,zinc,M.METAL,17)
   }
  }
 }
 for(let z of [49.089,57.486,67.744,76.435,85.892,94.964]){
  q.box(C,h(z)-.184,z,61.348,.198,.148,steel,M.METAL)
  for(let x of [W,574.167,C,607.092,E]){
   q.box(x,(h(z)+14.956)/2,z,.169,h(z)-15.096,.161,zinc,M.METAL)
   if(l)for(let i of [-1,1])q.beam([x,16.074,z],[x+i*1.201,h(z)-.147,z],.097,.081,steel,M.METAL)
  }
 }
}
function markings(q,l){
 parkingBays(q,l,websterRows)
 if(!l)return
 // Mark the transfer aisles between pairs of signed accessible spaces.
 for(let x of [577.751,585.443,593.395,601.766]){
  for(let i=0;i<8;i++)q.sub(x,49.722+.602*i,.296).flat(0,.167,0,1.776,.093,white,M.WHITELINE)
 }
 for(let [x,z,a,p,n,access] of websterRows)if(access)for(let i=0;i<n;i++){
  let f=q.sub(x+i*p,49.612)
  f.box(0,1.056,0,.051,1.766,.057,zinc,M.METAL)
  f.box(0,1.888,.002,.531,.693,.066,blue,M.METAL)
  f.front(0,1.889,.041,.491,.661,white,M.SIGN,emblem('wc-access',80,119,[
   ['P',40,21,64,28,'Sans',705],['ACCESSIBLE',40,53,72,14],['PARKING',40,71,64,15],['ONLY',40,93,57,15]
  ]))
 }
 for(let x of [566.551,577.888,590.483,603.212,615.119]){
  for(let s of [-1,1])arrowMark(q.sub(x,58.761+s*1.953,s>0?0:pi),0,.171,0)
 }
 for(let x of [570.027,611.451])for(let s of [-1,1])arrowMark(q.sub(x+1.371*s,72.147,s>0?-pi/2:pi/2),0,.172,0)
 for(let x of [579.043,591.113,602.283])for(let s of [-1,1])arrowMark(q.sub(x,85.483+s*1.237,s>0?0:pi),0,.169,0,.845)
 for(let x of [562.882,618.088]){
  let f=q.sub(x,58.753,x<C?pi:0)
  f.flat(0,.167,0,4.953,.123,amber,M.WHITELINE)
  f.flat(1.339,.172,2.163,.399,4.133,white,M.WHITELINE)
  f.flat(-.235,.176,2.016,2.388,2.611,white,M.SIGN,emblem('wc-stop',108,93,[['STOP',54,47,103,77,'Narrow',693]]))
 }
}
function ramps(q,l){
 let f=q.sub(C,fold)
 for(let z of [-4.173,0,4.173]){
  f.box(0,.671,z,32.77,1.124,.292,concrete,M.CONCRETE)
  if(l){
   f.box(0,1.261,z,32.81,.095,.31,z?warm:amber,M.METAL)
   f.box(0,2.979,z,32.821,.524,.311,stone,M.CONCRETE)
   for(let x of [-12.36,-4.122,4.121,12.337])fixtures(f.sub(x,z+.21),l,1.323,2.748)
  }
 }
 for(let s of [-1,1]){
  let v=f.sub(0,s*2.081,s<0?pi:0)
  v.beam([-16.351,.024,0],[16.381,3.364,0],.229,3.988,stone,M.CONCRETE)
  if(!l)continue
  for(let t of [-1,1]){
   v.beam([-16.329,.171,t*1.733],[16.238,3.495,t*1.734],.05,.104,amber,M.WHITELINE)
   v.box(-16.324,.569,t*1.812,.23,.819,.206,amber,M.METAL)
  }
  let y=2.576
  v.box(-16.022,y,0,.153,.458,3.888,blue,M.METAL)
  let up=v.sub(-16.104,0,west)
  sign(up,0,y,.011,3.335,.278,s>0?'↑    UPPER LEVELS':'↑    EXIT',white,'Narrow',682,11)
 }
}
function stair(q,l){
 // The lower flights remain visible through the steel frames on the
 // corners. Upper turns are simpler as they sit behind the perimeter.
 q.box(-2.035,7.519,0,.201,14.863,3.572,concrete,M.AGGREGATE)
 q.box(0,7.531,-1.713,4.237,14.911,.209,concrete,M.CONCRETE)
 for(let [k,y] of floors.entries()){
  let b=k?floors[k-1]:garageDeck,d=(y-b)/2
  for(let i=0;i<2;i++){
   let s=i?1:-1,z=s*.691
   let h=b+i*d
   q.box(1.529*s,h+d-.079,-.027,1.134,.188,3.165,surface,M.CONCRETE)
   q.beam([-1.093*s,h-.065,z],[1.095*s,h+d-.066,z],.142,1.298,concrete,M.CONCRETE)
   if(l){
    if(l===2&&k<3)for(let u=0;u<9;u++){
     let x=(u-4)*.243*s
     q.box(x,h+d*(u+1)/9-.093,z,.251,.187,1.279,warm,M.CONCRETE)
    }
    q.beam([-1.074*s,h+.976,z+.639],[1.076*s,h+d+.978,z+.639],.063,.051,steel,M.METAL)
    for(let j=0;j<4;j++)q.box(s*(j*.692-1.038),h+d*j/3+.548,z+.635,.042,.855,.052,metal,M.METAL)
   }
  }
  rails(q.sub(0,1.237),l,b,4.031,3,false)
 }
 if(l){
  q.box(-1.433,1.531,1.564,.598,.626,.111,shadow,M.METAL)
  sign(q,-1.433,1.636,1.629,.475,.149,'STAIRS',white,'Narrow',661)
  sign(q,-1.433,1.428,1.63,.135,.182,'1',white,'Sans',623)
 }
}
function shaft(q,l){
 q.box(0,9.26,0,3.071,18.376,4.967,stone,M.AGGREGATE)
 q.box(0,18.543,0,3.394,.213,5.228,warm,M.CONCRETE)
 let v=q.sub(0,2.491)
 v.box(0,1.334,.026,1.844,2.471,.123,shadow,M.METAL)
 for(let s of [-1,1])v.box(s*.401,1.298,.101,.786,2.228,.034,zinc,M.METAL)
 if(l){
  v.box(1.117,1.417,.027,.17,.373,.058,black,M.METAL)
  v.disk(1.117,1.493,.068,.044,.041,0xffda84,M.GLOW)
  sign(v,0,2.431,.105,.841,.161,'ELEVATOR',white,'Sans',655,13)
  v.box(-1.214,1.707,.046,.446,.633,.118,blue,M.METAL)
  sign(v,-1.214,1.707,.114,.215,.369,'1',white)
 }
}

const aprons=[
 // Each station is one section of pavement perpendicularly across
 // the garage access. The north and south curbs turn at different
 // points, keeping the Cowper arcade and the trees on either side.
 [[518.063,48.816,518.061,55.703],[523.133,50.068,523.13,55.923],
  [540.418,50.872,540.412,55.973],[550.717,50.211,548.233,55.979],
  [556.679,54.922,554.417,61.047],[559.956,54.644,559.947,62.679]],
 [[621.246,54.631,621.231,62.641],[625.816,53.793,625.904,61.603],
  [630.096,51.691,630.189,59.749],[636.412,51.871,636.416,59.399]]
]
function curb(q,row,l){
 const p=(i,y,u)=>q.p(row[i][0]+u*(row[i][2]-row[i][0]),y,row[i][1]+u*(row[i][3]-row[i][1]))
 for(let i=1;i<row.length;i++){
  const strip=(u,v,y,c,m)=>q.b.quad(p(i-1,y,v),p(i,y,v),p(i,y,u),p(i-1,y,u),c,m,[0,1,0])
  strip(0,1,.153,road,M.ROAD)
  if(!l)continue
  strip(.498,.512,.159,amber,M.WHITELINE)
  if(i===1||i===row.length-1)continue
  for(let s of [0,1]){
   let a=p(i-1,.153,s),b=p(i,.153,s)
   q.beam(a,b,.138,.231,concrete,M.CONCRETE)
  }
 }
}
function walks(q,l){
 for(let row of aprons)curb(q,row,l)
 if(l){
  for(let [x,z] of [[526.448,53.986],[547.341,54.026],[629.217,58.107]])arrowMark(q.sub(x,z),0,.166,0,.908)
  for(let [x,z] of [[526.409,51.642],[547.372,51.98],[629.222,54.459]])arrowMark(q.sub(x,z,pi),0,.166,0,.908)
 }
 // Reddish paving continues along 531 Cowper under the side arcade.
 q.box(534.13,.079,56.866,26.362,.173,1.534,0xac7560,M.BRICKWALK)
 q.box(558.252,.082,78.844,2.488,.131,32.591,0xb8ad9c,M.CONCRETE)
 q.box(590.827,.069,96.707,62.063,.147,1.789,0xa89e8d,M.CONCRETE)
 q.box(622.841,.064,79.094,2.713,.157,32.759,0xada693,M.CONCRETE)
 if(!l)return
 let R=rng(531)
 for(let [x,z,w,d]of [[555.429,71.834,2.671,17.869],[556.311,88.771,1.28,10.615],[625.241,79.067,1.943,28.639]]){
  let v=q.sub(x,z)
  v.box(0,.081,0,w,.132,d,0x726350,M.SOIL)
  for(let i of [-1,1])v.box(i*w*.5,.193,0,.117,.175,d,stone,M.CONCRETE)
  for(let i=0;i<d;i+=1.575){
   let X=R.b(-.312,.34),Z=-d/2+.527+i
   bush(v,X,.157,Z,R.b(.358,.551),R.b(.533,1.015),R.pick([0x517031,0x577446,0x456534]),R,l,i%2>1?0xc98e62:0)
   if(l===2)for(let k=0;k<4;k++)tuft(v,X+R.b(-.515,.565),.163,Z+R.b(-.489,.493),R.b(.322,.469),R.b(.212,.632),R.pick([0x779146,0xa79a48,0x617737]),R)
  }
 }
}
function deck(b,r,l){
 let q=new Frame(b)
 structure(q,l)
 for(let [x,z,w,d,a] of refCores)stair(q.sub(x,z,a),l)
 shaft(q.sub(...elev),l)
 if(l)meter(q.sub(...pay),l)
 ramps(q,l)
 markings(q,l)
 pv(q,l)
 walks(q,l)
}
export const websterDeck={57584:deck}
export function websterWalls(g,r){
 if(r[0]!==57584)return false
 let q=new Frame(null)
 for(let [x,z] of supports)g.rect(q,x,z,.463,.512)
 for(let [x,z,w,d] of refCores)g.rect(q,x,z,w,d)
 g.rect(q,...elev,3.113,5.317)
 g.rect(q,...pay,.652,.725)
 g.rect(q,C,fold,32.877,8.678)
 for(let x of [W,E]){
  g.wall(x,N,x,54.606,.351)
  g.wall(x,63.352,x,S,.353)
 }
 for(let z of [N,S])g.wall(W,z,E,z,.378)
 websterCars(g)
 return true
}
export function websterGrade(x,z){
 if(x>=559.935&&x<=621.321&&z>=48.681&&z<=95.47)return garageDeck
 return null
}

