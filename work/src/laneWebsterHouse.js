import {Frame} from './mesh.js'
import {pi,cos,sin,max,round,floor,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane} from './millwork.js'
import {glass,entry,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots,bush} from './garden.js'
import {panel} from './laneDetails.js'

import {display} from './laneGlass.js'

import {websterSeniorCars} from './laneCars.js'

// 401 Webster. The lower two corners of the U are terraces. On Webster
// the tall western arm stands on piers over the covered entry court.
const west=pi/2,east=-pi/2,north=pi,
 L=696.338,R=731.692,N=-129.337,S=-96.626,K=-116.916,
 end=708.742,back=721.431,
 brick=0xb76e5b,red=0xa45e4d,deep=0x7d473e,dark=0x433833,
 ironC=0x343337,cream=0xf4e7d8,light=0xffffe3,rail=0x4a4443,
 concrete=0xb19789,roof=0xc4c3bc,paving=0xac715b,teal=0x396963,
 aqua=0x458d8a,glassC=0x889797,alum=0x777b76
function line(q,l,w,y,h=1.049,color=rail){
 for(let t of [y+.109,y+h])q.box(0,t,0,w+.025,.049,.067,color,M.METAL)
 let n=max(1,round(w/.833))
 for(let i=0;i<=n;i++)q.box(w*(i/n-.5),y+h/2,0,.047,h,.043,color,M.METAL)
 if(!l)return
 n=round(w/.156)
 for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),y+h*.52,0,.024,h-.063,.027,color,M.METAL)
}
function top(f,w,y=14.943){
 for(let [u,d,h,c,m]of [[.079,.116,.11,red,M.BRICK],[.197,.155,.124,brick,M.BRICK],[.33,.184,.09,deep,M.STONE]]){
  f.box(0,y-u,d/2-.083,w+.055,h,d,c,m,61)
 }
 f.box(0,y-.029,-.03,w+.162,.058,.26,0xac9587,M.METAL)
}
function window(q,l,w,b,h,n=2,c=0x7e8887){
 // Flush anodized aluminum frames with a brick soldier sill.
 pane(q,0,w,b,b+h,n,ironC,23,l,.035,0,.049,c)
 q.box(0,b-.056,.078,w+.102,.124,.169,red,M.BRICK)
 q.box(0,b+h+.027,.043,w+.135,.062,.117,dark,M.METAL)
 for(let s of [-1,1])q.box(s*(w/2-.015),b+h*.5,.079,.046,h,.112,ironC,M.METAL)
}
function bay(q,l,w,t,h,side=1){
 // The corner return carries the same glass line around two sides.
 q.box(0,t+h/2,.306,w,h+.367,.634,brick,M.BRICK)
 q.box(0,t-.523,.247,w,.713,.593,brick,M.BRICK)
 let f=q.sub(0,.628)
 window(f,l,w-.024,t,h,2)
 let v=q.sub(side*w/2,.344,-side*pi/2)
 window(v,l,.605,t,h,1)
}
function balconyWindow(q,l,w,y,color){
 let h=2.193
 q.front(0,y+1.157,.014,w,2.414,0x533c36,M.STUCCO)
 pane(q,0,w-.218,y+.192,y+h,3,dark,23,l,.038,0,.063,0x887f70)
 q.box(0,y+.132,.511,w,.169,1.076,deep,M.BRICK)
 q.box(0,y+.48,1.028,w,.757,.144,color,M.BRICK)
 q.box(0,y+.862,1.041,w+.032,.104,.187,red,M.BRICK)
 for(let s of [-1,1])q.box(s*w/2,y+1.441,.49,.213,2.879,1.184,brick,M.BRICK)
 q.box(0,y+2.701,.489,w+.085,.403,1.168,brick,M.BRICK)
 if(l){
  for(let y0 of [y+.911,y+1.04])q.box(0,y0,1.085,w,.043,.048,ironC,M.METAL)
  for(let s of [-1,0,1])q.box(s*w*.398,y+.986,1.068,.051,.218,.059,rail,M.METAL)
 }
}
function upperLytton(q,l){
 // Tall entry and common rooms below the three residential floors.
 q.box((L+R)/2,5.91,(N+K)/2,R-L,11.846,K-N,brick,M.BRICK)
 q.box(714.368,13.359,-122.66,19.429,3.148,11.883,red,M.BRICK)
 q.box(714.513,13.321,-119.946,26.891,3.104,6.094,brick,M.BRICK)
 q.box(714.282,13.311,-115.713,28.329,3.126,3.496,brick,M.BRICK)
 let f=q.sub((L+R)/2,N,north)
 top(f,R-L,11.93)
 for(let b of [1.487,6.881,9.862]){
  for(let x of [698.432,701.902,726.412,729.688])window(q.sub(x,N,north),l,x===701.902?1.838:2.431,b,1.491,2)
  for(let x of [707.462,719.274])bay(q.sub(x,N,north),l,2.391,b,1.547,x<712?1:-1)
  for(let x of [704.441,722.107])window(q.sub(x,N,north),l,.732,b+.352,.972,1)
  // Shadowed window group at the center of the Lytton face.
  let a=q.sub(713.534,N,north)
  a.box(0,b+.236,.121,8.112,1.839,.239,red,M.BRICK)
  a.front(0,b+.648,.246,7.493,1.747,0x473937,M.STUCCO)
  for(let x of [-1.891,1.891])window(a.sub(x,.252),l,3.503,b+.017,1.499,3)
  a.box(0,b-.021,.33,7.773,.189,.206,red,M.BRICK)
  if(l)for(let x of [-3.731,0,3.731])a.box(x,b+.682,.417,.279,2.131,.43,brick,M.BRICK)
 }
 for(let x of [698.43,701.9,707.46,711.963,715.105,719.27,726.412,729.688])window(q.sub(x,N,north),l,x===701.9?1.838:2.431,3.497,1.457,2)
 let u=q.sub(714.368,-128.627,north)
 for(let [x,w]of [[-8.348,1.372],[-5.952,2.682],[-2.026,3.129],[1.764,3.039],[5.93,2.714],[8.304,1.313]])window(u.sub(x,.041),l,w,12.661,1.625,w<2?1:2)
 top(u,19.473,14.973)
 for(let [X,Y,x,y,dx,dz]of [[L,704.653,-129.37,-122.931,7.323,-125.946],[724.087,R,-129.361,-125.199,6.768,-127.17]]){
  let w=Y-X,d=y-x,a=q.sub((X+Y)/2,(x+y)/2)
  a.box(0,11.938,0,w+.051,.224,d+.046,0xa96955,M.BRICKWALK)
  line(a.sub(0,-d/2,north),l,w-.176,12.036,.857,red)
  for(let s of [-1,1])line(a.sub(s*(w/2-.159),0,-s*pi/2),l,d-.118,12.038,.836,red)
  let g=q.sub((X+Y)/2,y+.018,north)
  g.box(0,13.441,-.141,w*.574,2.88,.357,red,M.BRICK)
  window(g.sub(0,.038),l,w*.504,12.45,1.877,3)
  if(l)for(let s of [-1,1])pots(a,s*w*.313,-d*.25,rng(X+s),l,1.355,0,12.061)
 }
 // Stepped sides along Webster and the garden driveway.
 let v=q.sub(L,(N+K)/2,west)
 top(v,K-N,11.95)
 for(let b of [1.21,6.781,9.801]){
  bay(v.sub(-4.903,0),l,2.402,b,1.491,-1)
  for(let [x,w]of [[-.391,1.676],[2.726,.536],[4.623,.522]])window(v.sub(x,0),l,w,b+.246,1.173,w>1?2:1)
 }
 for(let [x,z,w]of [[704.668,-125.814,5.661],[701.107,-119.864,6.177]]){
  let q0=q.sub(x,z,west)
  window(q0,l,w*.57,12.491,1.627,2)
  top(q0,w,14.968)
 }
}
function crest(f,l){
 // Small blue and ivory tile motif at the porte-cochere.
 f.box(0,0,.036,3.775,.896,.112,0xf2e9d9,M.STONE)
 let v=f.sub(-1.398,.109)
 v.front(0,0,.007,.686,.686,0x557481)
 v.front(0,0,.014,.661,.661,paper)
 let a=.166
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  let x=(i-2)*a,y=(j-2)*a
  const c=(i*j)%2?0x628395:0x7397a8
  if((i+j)%2===0&&i!==j)continue
  let h=(i+j)%2?1:0
  v.b.tri(v.p(x,.003+y,.021),v.p(x+a,y+h*a,.021),v.p(x+a*(1-h),y+a,.021),c,0)
 }
 sign(f,.342,.086,.103,2.627,.357,'Webster House',dark,'Fraunces',505,0)
 if(l)sign(f,.341,-.214,.104,1.994,.118,'A FRONT PORCH COMMUNITY',teal,'Sans',555,7)
}
function fixture(q,l){
 q.pole(0,0,1.763,.536,.093,light,M.GLOW,.107,11)
 q.pole(0,0,1.716,.051,.111,rail,M.METAL,.117,9)
 q.pole(0,0,2.273,.07,.131,rail,M.METAL,.116,9)
 if(l)for(let i=0;i<4;i++)q.box(.112*cos(i*pi/2),2.012,.112*sin(i*pi/2),.016,.556,.017,rail,M.METAL)
}

const pierZ=[-115.963,-109.223,-103.536,-97.254],doorZ=-112.129
function porteCochere(q,l){
 let f=q.sub(700.913,doorZ,west)
 // Deep visitor recess, low brass handles and a teal welcome panel.
 let v=display(f,l,0,6.07,2.654,0,2.037,'401',{depth:.127,d:5.916,wall:cream,paving:0xd3c7b2,frame:brick,trim:rail,cross:2.261,sill:.216,step:.174,beam:.057,coating:.341})
 counter(v.sub(-.466,-3.622),3.628,1.219,1.236,0xa97555,cream)
 tablet(v,.374,-3.481,1.239,l)
 v.box(0,1.438,-5.761,5.939,2.527,.058,0x846347,M.PLANK)
 crest(v.sub(-.129,-5.636,0,1.915),l)
 if(l){
  for(let x of [-2.169,2.08])pots(v,x,-1.585,rng(401+x),l,1.328)
  for(let x of [-1.301,.217,1.41])for(let z of [-1.48,-3.141])v.pole(x,z,2.507,.182,.106,light,M.GLOW,.113,11)
 }
 f.box(-3.722,1.527,-.115,1.386,3.014,.235,red,M.BRICK)
 f.box(0,2.784,-.081,6.187,.26,.188,red,M.BRICK)
 let u=q.sub(700.913,-102.781,west)
 u.box(0,1.448,-.161,12.629,2.912,.356,brick,M.BRICK)
 for(let j=-1;j<=1;j++)window(u.sub(j*3.949,.036),l,3.384,.689,1.739,3)
 for(let x of [697.822,699.791]){
  let f=q.sub(x,-116.912)
  f.box(0,1.342,.017,1.591,2.213,.066,0x5f6559,M.METAL)
  if(l)for(let j=-5;j<=5;j++)f.box(0,1.328+.161*j,.049,1.437,.061,.101,alum,M.METAL)
 }
 for(let [i,z] of pierZ.entries()){
  let x=696.617
  q.box(x,2.938,z,.814,5.827,.718,brick,M.BRICK)
  q.box(x,.221,z,.838,.256,.757,red,M.BRICK)
  q.box(x,2.696,z,.991,.177,.94,deep,M.STONE)
  fixture(q.sub(x-.509,z,west),l)
 }
 q.box(702.407,5.776,-106.721,12.192,.286,20.384,concrete,M.CONCRETE)
 q.box(698.735,2.829,doorZ,4.586,.268,6.674,concrete,M.CONCRETE)
 // Glass transom spanning the height of the entry court.
 f.box(0,4.347,-.181,9.601,2.883,.337,brick,M.BRICK)
 pane(f,0,5.998,3.184,5.176,4,rail,23,l,.048,.0,.057,0x82695a)
 u.box(0,4.328,-.181,12.704,2.916,.337,brick,M.BRICK)
 for(let j=-1;j<=1;j++)window(u.sub(j*3.949,.035),l,3.397,3.142,1.808,3)
 q.box(698.672,.074,-106.599,5.279,.172,20.743,paving,M.BRICKWALK)
 q.box(694.181,.069,-106.768,4.731,.165,19.773,0xa9664c,M.BRICKWALK)
 q.box(691.008,.058,doorZ-.101,1.715,.169,4.291,0xae7352,M.BRICKWALK)
 q.box(694.173,.062,-122.091,4.211,.161,1.642,0xb78269,M.BRICKWALK)
 if(l)for(let z of [-114,-110,-105,-101]){
  for(let x of [697.35,699.417])q.pole(x,z,z<-108?2.666:5.601,.088,.156,0xffe4b6,M.GLOW,.154,12)
 }
 crest(q.sub(696.12,doorZ-.182,west,3.326),l)
 q.box(696.216,3.301,doorZ-.183,.246,1.099,4.187,red,M.BRICK)
 // Return of the southwest wing above the gate, as seen from the drive.
 q.box(704.781,2.865,-96.843,7.991,5.703,.473,red,M.BRICK)
 let south=q.sub(702.531,-96.46)
 for(let x of [-4.721,-1.821,1.734,4.695]){
  south.box(x,2.991,.117,.627,5.942,.648,brick,M.BRICK)
 }
 for(let x of [-3.272,-.025,3.191]){
  let h=south.sub(x,.438)
  line(h,l,2.639,.137,2.121,dark)
  if(l){
   h.box(0,1.044,0,2.661,.048,.071,dark,M.METAL)
   h.pole(0,-.45,4.831,.834,.128,light,M.GLOW,.166,9)
  }
 }
}
function westArm(q,l){
 let z=(K+S)/2,w=S-K
 q.box((L+end)/2,10.271,z,end-L,9.099,w,brick,M.BRICK)
 q.box(709.762,8.856,-109.481,2.149,11.904,13.918,brick,M.BRICK)
 let v=q.sub(L,z,west)
 for(let k=0;k<3;k++){
  let y=6.821+k*2.949
  bay(v.sub(-8.291,.018),l,2.372,y,1.667,-1)
  for(let [pos,u,n]of [[-3.411,4.808,3],[3.461,4.314,3]]){
   window(v.sub(pos,.069),l,u,y,1.612,n)
  }
  bay(v.sub(8.651,.013),l,2.472,y,1.674,1)
  // Small punched vents sit between the wider bays.
  if(l)for(let x of [-6.179,.385,6.603]){
   let h=v.sub(x,.102)
   h.front(0,y+.434,0,.22,.201,dark,M.METAL)
   for(let j=-1;j<=1;j++)h.box(0,y+.441+j*.064,.021,.2,.022,.063,red,M.METAL)
  }
 }
 top(v,w)
 let a=q.sub((end+L)/2,S)
 for(let y of [6.788,9.732,12.668]){
  window(a.sub(-4.668,0),l,2.507,y,1.691,2)
  window(a.sub(.134,0),l,.677,y+.312,.929,1)
  window(a.sub(4.022,0),l,2.486,y+.197,1.496,3)
 }
 top(a,end-L)
 let u=q.sub(end,-99.431,east)
 for(let y of [6.851,9.811,12.71])window(u,l,2.536,y,1.473,2)
 // Translucent pool cover over the west terrace.
 q.box(702.883,2.829,-94.637,10.941,.144,3.69,0x41766e,M.METAL)
 q.box(702.901,2.959,-94.637,10.794,.139,3.554,0x618781,M.GLASS)
 for(let x of [697.617,700.217,702.832,705.397,708.228]){
  q.box(x,2.973,-94.62,.114,.112,3.667,teal,M.METAL)
  q.box(x,1.459,-92.912,.084,2.961,.091,teal,M.METAL)
 }
 line(q.sub(702.293,-92.782),l,12.617,.147,1.96,dark)
}
function southCourtyard(q,l){
 let w=10.609,u=q.sub(715.861,-106.668)
 q.box(715.939,4.512,-111.792,w,9.041,10.066,brick,M.BRICK)
 q.box(715.918,11.997,-113.986,w,5.893,5.892,brick,M.BRICK)
 u.box(0,5.416,.026,w,1.416,.388,red,M.BRICK)
 pane(u,0,9.805,.388,4.857,6,dark,23,l,.073,2.762,.074,0xa57c63)
 for(let y of [6.188,9.114]){
  let f=y<9?u:u.sub(0,-4.372)
  pane(f,0,9.725,y,y+2.127,5,rail,23,l,.065,0,.06)
  line(u.sub(0,.148),l,w-.256,y,.943,rail)
 }
 u.box(0,8.784,.062,w,.623,.511,brick,M.BRICK)
 let h=u.sub(0,-4.334)
 window(h,l,7.331,12.324,1.697,4)
 u.box(0,.058,5.162,w,.176,11.081,paving,M.BRICKWALK)
 for(let i of [-1,1]){
  let v=u.sub(i*2.389,3.214)
  v.pole(0,0,.161,2.289,.036,alum,M.METAL)
  v.pole(0,0,2.357,.642,1.614,0xe4ceb2,M.FABRIC,.074,8)
  v.pole(0,0,.792,.061,.727,cream,M.METAL,.727,14)
  v.pole(0,0,.179,.069,.279,ironC,M.METAL)
  if(l)for(let j=0;j<4;j++)chair(v.sub(cos(j*pi/2)*.889,sin(j*pi/2)*.889,j*pi/2+pi/2,.161),l,0xb48966)
 }
 line(q.sub(715.233,-93.511),l,13.797,.137,1.957,ironC)
 line(q.sub(710.808,-99.323,west),l,13.651,.136,1.765,ironC)
}
function eastArm(q,l){
 let s=-93.606,m=(s+K)/2,d=s-K
 // Punch the ground-floor gate under the eastern end of the U.
 q.box(726.531,10.264,m,10.224,9.087,d,brick,M.BRICK)
 q.box(726.533,2.916,-109.437,10.196,5.818,14.951,red,M.BRICK)
 q.box(726.571,5.69,-97.713,10.064,.208,8.273,concrete,M.CONCRETE)
 for(let x of [721.824,726.466,731.124]){
  q.box(x,2.891,-94.134,.642,5.803,.661,red,M.BRICK)
  q.pole(x+.005,-93.514,4.127,.996,.108,light,M.GLOW,.132,10)
  q.box(x,5.396,-93.774,.124,.674,.528,rail,M.METAL)
 }
 for(let x of [724.12,728.791]){
  let a=q.sub(x,-94.178)
  line(a,l,4.241,.128,2.171,dark)
  if(l)a.box(0,1.238,0,4.246,.048,.063,dark,M.METAL)
 }
 q.box(726.469,.067,-97.744,10.449,.164,8.794,0x9f9688,M.CONCRETE)
 q.box(726.527,2.864,-101.888,9.86,5.684,.121,red,M.BRICK)
 let t=q.sub(726.517,-101.813)
 for(let x of [-2.39,2.396]){
  window(t.sub(x,.083),l,3.924,.43,2.277,3)
  window(t.sub(x,.078),l,3.915,3.047,1.675,3)
 }
 let f=q.sub(726.538,s)
 for(let b of [6.822,9.773,12.684]){
  window(f.sub(-3.161,.019),l,2.57,b,1.54,2)
  window(f.sub(.011,.019),l,.705,b+.314,.963,1)
  bay(f.sub(3.416,0),l,2.421,b,1.563,1)
 }
 top(f,10.246)
 for(let [x,t]of [[back,west],[R,east]]){
  let v=q.sub(x,m,t)
  for(let b of [.934,3.893,6.821,9.777,12.671]){
   for(let j=-2;j<=2;j++){
    let h=v.sub(j*4.302,x===R?.018:.062)
    if(x===back&&j<0||b<5&&(x===back?j>0:j<0))continue
    if(x===back&&j>0&&b<11&&b>3)balconyWindow(h,l,3.103,b-.725,red)
    else window(h,l,j%2?2.809:1.941,b,1.533,2)
   }
  }
  top(v,d)
 }
 let a=q.sub(R,(N+K)/2,east)
 for(let b of [1.057,3.63,6.696,9.637])for(let j of [-1,0,1])window(a.sub(j*3.668,.037),l,2.007,b,1.467,2)
 top(a,K-N,11.874)
 // The short eastern bay falls from the roof line at the parking edge.
 // Ground columns beneath the narrower projecting gallery face the
 // added line of parking on the neighboring parcel.
 for(let j=-3;j<=3;j++)q.box(732.96,1.261,-109.483+j*4.65,.432,2.367,.611,red,M.BRICK)
 q.box(732.479,5.652,-109.534,1.731,6.627,29.186,red,M.BRICK)
 let g=q.sub(733.39,-109.433,east)
 for(let y of [3.927,6.851])for(let j=-3;j<=3;j++)window(g.sub(j*4.002,.009),l,2.18,y,1.34,2)
 g.box(0,8.824,.071,29.267,.252,.266,deep,M.BRICK)
}

function roofs(q,l){
 for(let [x,z,w,d,y] of [
  [702.582,-106.862,12.202,20.273,14.854],[707.933,-109.731,5.788,14.813,14.959],
  [714.247,-113.754,11.263,6.268,14.986],[726.504,-105.439,10.029,23.441,14.868],
  [714.312,-122.729,19.351,11.827,14.946],[714.501,-119.892,26.859,5.901,14.914],
  [707.529,-108.866,6.883,12.654,17.706],[718.531,-115.198,5.398,2.245,17.611]]){
  q.box(x,y-.044,z,w,.094,d,roof,M.ROOF)
  if(y>16){
   q.box(x,y-1.586,z,w-.144,3.139,d-.148,red,M.BRICK)
   let f=q.sub(x,z+d/2)
   f.box(0,y-.938,-.015,w*.52,1.048,.195,dark,M.METAL)
   if(l)for(let i=0;i<8;i++)f.box(0,y-.464-i*.127,.12,w*.525,.063,.084,alum,M.METAL)
  }
 }
 // Raised mechanical screens either side of the center mast.
 for(let [x,z,w,d,h]of [[709.111,-119.363,2.602,2.263,1.041],[717.926,-117.683,2.816,2.231,1.289],[702.321,-108.265,2.387,3.313,.519]]){
  let g=q.sub(x,z)
  g.box(0,14.938+h/2,0,w,h,d,0x7f837e,M.METAL)
  g.box(0,14.974+h,0,w+.032,.076,d+.049,0xb4b4ad,M.METAL)
  for(let i of [-1,1])g.pole(i*.547,0,15+h,.179,.399,0x5b5f5f,M.METAL,.426,9)
 }
}
function landscape(q,l){
 let R=rng(401)
 // Keep the surveyed trees and hedges. Only the bed on the inside of
 // the porte-cochere and the rose troughs by the gate are hand planted.
 for(let z of [-115.249,-107.494,-103.113,-98.485]){
  let f=q.sub(695.509,z)
  f.box(0,.362,0,.808,.436,1.317,red,M.BRICK)
  f.box(0,.57,0,.877,.072,1.371,concrete,M.STONE)
  f.flat(0,.612,0,.749,1.216,0x755644,M.SOIL)
  for(let t of [-.336,.331])bush(f,0,.618,t,.39,R.b(.443,.557),R.pick([0x416334,0x687437]),R,l,z< -107?0xc77165:0)
 }
 for(let x of [712.633,715.599,719.347]){
  let f=q.sub(x,-93.207)
  f.box(0,.431,0,1.847,.559,.667,concrete,M.STONE)
  f.flat(0,.718,0,1.594,.481,0x715039,M.SOIL)
  for(let j of [-1,0,1])bush(f,j*.552,.725,0,.312,R.b(.35,.56),0x5b6d34,R,l,0xc77952)
 }
}
function house(b,r,l){
 let q=new Frame(b)
 upperLytton(q,l)
 westArm(q,l)
 eastArm(q,l)
 porteCochere(q,l)
 southCourtyard(q,l)
 roofs(q,l)
 landscape(q,l)
}
const stallZ=-122.934,pitch=2.339,width=28.068
function carport(b,r,l){
 // 630 Lytton. An open shed over a single line of spaces. The roof
 // drains toward the beam along the access lane.
 let q=new Frame(b)
 let h=q.sub(740.874,stallZ+width/2,west)
 h.box(0,.062,2.549,width+.217,.18,12.618,0x898888,M.ROAD)
 h.box(0,1.527,-3.694,width,3.011,.218,0xbca697,M.STUCCO)
 h.box(0,2.38,3.72,width+.026,.209,.218,0x78564a,M.METAL)
 h.box(0,3.002,-3.706,width+.029,.221,.181,concrete,M.METAL)
 let w=width/2+.054
 let p=(x,z,d)=>h.p(x,2.788-z*.078+d,z)
 for(let i of [0,-.118])b.quad(p(-w,3.83,i),p(w,3.83,i),p(w,-3.741,i),p(-w,-3.741,i),i?0xa08d7f:roof,M.METAL)
 for(let i of [-w,w])h.beam([i,3.026,-3.771],[i,2.444,3.823],.246,.176,red,M.PLANK)
 for(let i=0;i<=12;i++){
  let u=(i-6)*pitch
  if(i%2===0){
   h.box(u,1.268,3.539,.137,2.371,.168,0x655347,M.METAL)
   h.beam([u,1.834,3.526],[u,2.387,2.642],.075,.113,0x755448,M.METAL)
   h.beam([u,2.229,3.608],[u,2.901,-3.603],.168,.116,0x735649,M.METAL)
   if(l&&i>0)h.box(u-pitch,2.548,-.754,.991,.073,.149,light,M.GLOW)
  }
  h.flat(u,.163,-.693,.061,5.578,0xece4cf,M.WHITELINE)
  if(i<12)h.box(u+pitch/2,.215,-2.517,1.591,.126,.212,concrete,M.CONCRETE)
 }
 let n=q.sub(740.902,-122.955,north)
 n.box(0,1.108,0,7.503,2.104,.187,0xc8b197,M.STUCCO)
 n.box(0,2.127,.024,7.546,.103,.219,deep,M.METAL)
 if(l){
  for(let i=-8;i<=8;i++)n.box(i*.412,2.299,0,.053,.41,.131,rail,M.METAL)
  let v=n.sub(2.976,.136)
  v.box(0,1.47,0,.623,.698,.051,cream,M.METAL)
  sign(v,0,1.638,.031,.561,.097,'RESERVED',teal,'Sans',643,2)
  sign(v,0,1.463,.034,.554,.093,'PARKING',teal,'Sans',643,2)
  sign(v,0,1.284,.033,.552,.074,'WEBSTER HOUSE',rail,'Narrow',558,1)
 }
}
export const websterHouse={57867:house,57912:carport}
export function websterHouseWalls(g,r){
 let q=new Frame(null)
 if(r[0]===57867){
  g.poly([L,N,R,N,R,-94.043,721.449,-94.043,721.414,-93.344,708.566,-93.344,708.58,-92.769,696.301,-92.769,696.294,-96.293,700.892,-96.299,700.898,K,L,K],.157)
  for(let j=-3;j<=3;j++)g.rect(q,732.96,-109.483+j*4.65,.444,.622)
  for(let z of pierZ)g.rect(q,696.617,z,.881,.749)
  for(let z of [-115.249,-107.494,-103.113,-98.485])g.rect(q,695.509,z,.896,1.391)
  for(let x of [712.633,715.599,719.347])g.rect(q,x,-93.207,1.911,.674)
  return true
 }
 if(r[0]!==57912)return false
 g.rect(q,740.91,-122.974,7.527,.179)
 g.rect(q,744.568,-108.918,.218,28.062)
 for(let j=0;j<=12;j+=2)g.rect(q,737.335,stallZ+j*pitch,.171,.141)
 websterSeniorCars(g)
 return true
}
