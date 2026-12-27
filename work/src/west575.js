import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// 575 High and 167 Hamilton occupy a single roof polygon in the source
// outlines. Use the separate wall planes and the first-floor leasing plan.
// West side of 575 faces High, south side faces Hamilton.
const root=b=>new Frame(b,-77.372,102.79),D=28.459,W=22.603
const stone=0xa28d7f,brick=0x927e6d,brass=0xe5ae55,frame=0x433b32,pewter=0x6d6b63
const rowWest=f=>f.sub(0,0,pi/2),rowSouth=f=>f.sub(0,D)
const highArches=[9.505,12.881,16.246,19.611,22.976,26.341]
const hamArches=[2.186,5.834,9.482,13.13,16.778,20.426]

// Each of the fixed brass panels follows the same curved rail. Its
// changing normal catches the sky differently as the player walks by.
function ribbon(q,w,l){
 const h=3.556,t=5.032,n=round(w/3.312),m=n*(l?18:7),a=.212
 const d=x=>.486-a*cos(x/w*n*2*pi)+.039*cos(x/w*n*4*pi)
 const p=(x,y)=>q.p(x,y,d(x))
 for(let j=0;j<m;j++){
  let x=w*j/m,X=w*(j+1)/m
  q.b.quad(p(x,h),p(X,h),p(X,t),p(x,t),brass,M.GLASS)
  q.b.quad(q.p(x,h,-.069),q.p(X,h,-.069),p(X,h),p(x,h),0x725539,M.METAL)
  q.b.quad(p(x,t),p(X,t),q.p(X,t,-.069),q.p(x,t,-.069),0x725539,M.METAL)
 }
 if(!l)return
 for(let j=0;j<=2*n;j++){
  let x=w*j/(n*2)
  q.box(x,(h+t)*.5,d(x),.014,t-h,.019,0x63442d,M.METAL)
  if(l===2)for(let s of [-1,1]){
   let u=x+s*.084
   if(u<0||u>w)continue
   for(let y of [3.981,4.639]){
    q.disk(u,y,d(u)+.009,.025,.026,0x5b442d,M.METAL,7)
    q.disk(u,y+.001,d(u)+.017,.017,.017,0xd8b37a,M.CHROME,7)
   }
  }
 }
}
// The radius is set slightly wider than the clear opening. Cutting the
// curve off at the fascia leaves a little flat area visible at the crown.
function crown(q,x,w,l){
 const f=q.sub(x,0),n=l?11:6,mid=2.373
 const u=i=>cos(i*pi/n)*w/2,v=i=>mid+sin(i*pi/n)*1.33
 const top=i=>f.p(u(i),3.87,0),base=(i,d=0)=>f.p(u(i),v(i),d)
 for(let j=0;j<n;j++){
  f.b.quad(base(j+1),base(j),top(j),top(j+1),brick,M.BRICK,null,[(u(j+1)+x)/2.1,v(j+1)/2.1,(u(j)+x)/2.1,3.87/2.1])
  f.b.quad(base(j),base(j+1),base(j+1,-.431),base(j,-.431),stone,M.BRICK,null,null,.78)
  f.b.quad(base(j,-.431),base(j+1,-.431),f.p(u(j+1),3.87,-.431),f.p(u(j),3.87,-.431),brick,M.BRICK)
  if(l){
   let p=(i,a)=>f.p((w/2+a)*cos(i*pi/n),mid+(1.33+a)*sin(i*pi/n),.015)
   f.b.quad(p(j,0),p(j,.145),p(j+1,.145),p(j+1,0),j%2?0x8e7a69:0x867365,M.BRICK)
  }
 }
 for(let s of [-1,1]){
  f.box(s*(w/2+.074),mid*.5,-.011,.146,mid,.057,stone,M.BRICK)
  if(l)f.box(s*(w/2+.027),.199,-.019,.056,.397,.067,0x877763,M.STONE)
 }
}
function lane(q,w,bays,clear,start,l){
 let edge=start
 for(let x of bays){
  let a=x-clear/2
  q.box((a+edge)/2,1.918,-.211,a-edge+.009,3.836,.439,brick,M.BRICK)
  crown(q,x,clear,l)
  edge=a+clear
 }
 q.box((w+edge)/2,1.926,-.215,w-edge+.002,3.852,.447,brick,M.BRICK)
 ribbon(q,w,l)
}

function roof575(f,l){
 f.box(W/2,10.711,D/2,W,.237,D,stone,M.STONE)
 f.flat(W/2,10.837,D/2,W-.12,D-.12,0x9e998c,M.GRAVEL)
 for(let [q,w,n] of [[rowWest(f),D,4],[rowSouth(f),W,3],[f.sub(W,0,pi),W,3]]){
  q.box(w/2,7.231,-.238,w,6.941,.468,0xa5917d,M.BRICK)
  q.box(w/2,10.623,-.011,w+.09,.129,.261,stone,M.STONE)
  for(let i=0;i<n;i++){
   let x=w*(i+.5)/n,k=w/n-.971
   for(let j=0;j<2;j++){
    let b=4.732+3.221*j,h=1.743
    q.box(x,b+h/2,.018,k+.154,h+.247,.156,0x87745e,M.BRICK)
    pane(q,x,k,b,b+h,5,frame,23,l,.112,0,.052,(j+i)%3===0?0x848890:0x717d83)
    q.box(x,b-.107,.091,k+.24,.129,.258,brick,M.BRICK)
    if(l){
     q.box(x,b+h+.133,.081,k+.193,.209,.254,stone,M.BRICK)
     for(let s of [-1,1])q.box(x+s*(k/2+.121),b+h/2,.058,.131,h+.337,.179,0xa28c76,M.BRICK)
     for(let i of [0,4])q.box(x+k*((i+.5)/5-.5),b+h*.91,.143,k/5-.154,h*.09,.043,0x9e9d9a,M.BLINDS)
    }
   }
  }
  q.box(w/2,11.872,-.072,w+.072,.078,.085,pewter,M.METAL)
  if(l){
   for(let j=0;j<5;j++)q.box(w/2,10.984+j*.174,-.073,w+.072,.024,.023,silver,M.METAL)
   for(let j=0;j<=n*3;j++)q.box(w*j/(n*3),11.292,-.079,.055,1.147,.061,silver,M.METAL)
  }
  // Rectangular steel sun trellises over the upper deck.
  if(q.a===pi)continue
  for(let j=0;j<n;j++){
   let k=w/n-.937,t=q.sub((j+.5)*w/n,-1.524)
   for(let s of [-1,1]){
    t.box(s*k*.48,12.074,-1.123,.091,2.613,.108,pewter,M.METAL)
    t.box(s*k*.48,13.331,0,.108,.11,2.723,pewter,M.METAL)
    t.box(0,13.42,1.281*s,k,.11,.079,pewter,M.METAL)
   }
   let m=l?17:6
   for(let i=0;i<m;i++)t.box(k*((i+.5)/m-.5),13.507,0,.093,.109,2.683,0x8c9292,M.METAL)
  }
 }
 // Fourth floor sits back from the balustrade and rises above the trellis.
 f.box(12.72,12.516,14.771,19.652,3.489,19.896,0x88867f,M.STUCCO)
 f.box(12.707,14.254,14.761,19.918,.191,20.147,0xabada4,M.TIN)
 for(let [q,w] of [[f.sub(2.846,14.771,pi/2),19.37],[f.sub(12.666,24.744),18.86],[f.sub(12.647,4.776,pi),18.871]]){
  pane(q,0,w,11.216,13.797,13,frame,23,l,0,13.193,.076,0x696f6f)
 }
 if(l){
  f.box(15.801,14.692,12.581,3.863,.871,2.34,0x9b9b97,M.TIN)
  f.box(15.801,15.106,12.581,3.978,.061,2.465,0x91948b,M.METAL)
 }
}
function ramp(q,l){
 // Garage mouth and recessed apartment shutter.
 q.box(.805,1.934,-.353,1.623,3.912,.692,brick,M.BRICK)
 q.box(5.339,3.423,-1.341,7.744,.953,2.737,stone,M.BRICK)
 const u=reveal(q,4.519,5.874,.129,3.061,2.182,stone,M.BRICK)
 u.box(0,1.565,0,5.894,2.979,.159,0x352f29,M.METAL)
 if(l){
  for(let j=0;j<27;j++)u.box(0,.216+j*.104,.076,5.866,.034,.077,0x817a70,M.METAL)
  u.box(0,1.647,.112,5.824,.265,.057,0x544f48,M.FENCE)
  for(let s of [-1,1]){
   u.pole(s*2.571,.555,.169,.993,.076,0xb0a15b,M.METAL)
   u.pole(s*2.571,.555,.869,.113,.078,0x3c372f,M.METAL)
  }
  u.box(0,2.767,.217,1.93,.283,.045,0x494339,M.METAL)
  sign(u,0,2.771,.246,1.803,.176,'PRIVATE PARKING',paper,'Sans',630,5)
  q.box(7.949,1.652,.024,.36,.551,.122,0x7c827e,M.METAL)
  q.front(7.952,1.766,.089,.263,.184,0x313737,M.METAL)
 }
}
// Number 100 was marketed as retail on High, separate from the studio.
// The brochure shows a polished concrete floor and a glazed screen.
function front100(q,l){
 let f=q.sub(11.193,-.584)
 room(f,6.111,3.691,5.729,0xc5bfb2,0xb2aa98,0xe0ded1)
 glazing(f,-1.688,2.826,.177,3.717,3,frame,l,0,2.48,.064)
 glazing(f,1.07,1.723,.177,3.711,1,frame,l,0,2.484,.059)
 entry(f,2.507,0,1.067,3.712,0x796c5a,l,'100',false,2.484)
 f.box(.116,1.925,-5.629,4.258,3.428,.105,0x575654,M.METAL)
 pane(f,.104,4.131,.246,3.555,4,frame,23,l,-5.542,2.56,.08,0xbcbbb2)
 if(l){
  for(let i=-2;i<=2;i++){
   f.box(i*1.179,3.411,-2.649,.351,.061,4.362,0xe9e0ca,M.GLOW)
   f.box(i*1.179-.476,3.514,-2.661,.143,.19,4.631,0x9b9a8c,M.METAL)
  }
  f.box(-1.3,.594,-3.668,2.831,.831,.693,0x999896,M.PLANK)
  f.box(-1.3,1.006,-3.669,2.974,.07,.773,0xf8f3e1,M.STONE)
  for(let j=0;j<6;j++)f.box(-2.49+.471*j,.538,-3.301,.442,.563,.024,0xbeb29f,M.PLANK)
  f.front(-1.69,1.48,.067,1.428,1.793,0xded8c8,M.BLINDS)
 }
}

function lobby(f,l){
 f.box(W*.5,3.875,D*.5,W,.254,D,0x9c9082,M.CONCRETE)
 f.flat(W*.5,.168,D*.5,W,D,0x988778,M.STONE)
 let west=rowWest(f)
 west.box(14.572,1.847,-1.477,.412,3.706,2.959,brick,M.BRICK)
 west.box(14.592,2.314,.022,.627,.716,.077,0xc9ae86,M.METAL)
 sign(west,14.59,2.318,.071,.575,.378,'575',0x352e26,'Fraunces',487,1)
 // Elevator and staircase behind the arcaded entrance.
 let g=west.sub(19.512,-2.893)
 g.box(0,1.918,-2.458,9.856,3.849,4.784,brick,M.BRICK)
 pane(g,-2.229,5.352,.217,3.647,4,frame,23,l,0,2.441,.06,0xd7c3a3)
 door(g,-3.244,.057,1.136,3.648,0x947959,l)
 if(l){
  g.box(-3.986,1.486,.141,.198,.363,.076,bronze,M.METAL)
  g.front(-3.986,1.561,.183,.108,.061,0x323333,M.GLASS)
  g.box(-.143,1.538,.127,.574,.781,.058,pewter,M.METAL)
  g.front(-.143,1.55,.159,.526,.723,0xb2aca1,M.STONE)
  for(let k=0;k<7;k++)g.front(-.142,1.788-.085*k,.167,.415,.019,frame)
  g.box(2.425,1.447,.011,1.046,2.554,.171,0x756455,M.METAL)
  g.box(2.43,1.347,.121,.383,.077,.088,silver,M.CHROME)
 }
 // Short cuts into each of the two sheltered studio doors.
 let h=f.sub(5.174,24.431)
 pane(h,0,4.778,.19,3.651,4,frame,23,l,.021,2.413,.059,0xc4b499)
 door(h,.666,.076,1.153,3.612,frame,l)
 const a=west.sub(26.332,-7.668)
 a.box(0,1.884,-.09,4.191,3.766,.19,0x957e6b,M.BRICK)
 pane(a,0,3.614,.227,3.363,3,frame,23,l,.036,2.433,.065,0xc2b79b)
 door(a,.746,.124,1.041,3.371,frame,l)
 for(let j=0;j<4;j++){
  let z=16.224+j*3.345
  f.pole(1.585,z,3.688,.105,.149,iron,M.METAL)
  f.pole(1.585,z,3.673,.024,.111,0xffdeae,M.GLOW)
  if(l){
   f.flat(1.594,.169,z-1.624,2.657,.024,0x787364,M.CONCRETE)
   f.flat(1.594,.169,z,2.657,.018,0x756c60,M.CONCRETE)
  }
 }
 for(let x of [3.254,5.721]){
  f.pole(x,26.37,3.686,.108,.146,iron,M.METAL)
  f.pole(x,26.37,3.671,.024,.111,0xffd898,M.GLOW)
 }
 if(l){
  for(let z of [15.1,23.694])pots(f,2.371,z,rng(515+z),l,1,0,.172)
  for(let x of [4.081,6.774])f.flat(x,.169,26.421,.023,4.01,0x7a6d60,M.CONCRETE)
 }
}
// Reformers in the Hamilton-facing Pilates studio. Carriages, headrests,
// metal guides, shoulder supports and bars are visible through the glazing.
function reformer(q,l){
 const body=0xe8ddc8,pad=0xbdb39f
 for(let s of [-1,1]){
  q.box(s*.342,.473,0,.08,.172,2.45,body,M.PLANK)
  for(let z of [-1.036,1.036])q.box(.341*s,.324,z,.077,.313,.091,0xddd8c9,M.METAL)
  q.box(0,.497,s*1.183,.636,.155,.087,body,M.PLANK)
  q.box(s*.182,.721,.469,.113,.295,.127,pad,M.FABRIC)
  if(l===2){
   q.box(s*.27,.565,0,.031,.038,2.316,silver,M.CHROME)
   q.pipe([s*.348,.479,-.886],[s*.348,.885,-1.167],.024,iron,M.METAL)
   q.pole(s*.276,1.173,.547,.392,.019,silver,M.METAL)
   q.pipe([s*.28,.886,1.18],[s*.184,.733,.469],.011,0x817c74,M.FABRIC)
  }
 }
 q.box(0,.568,-.016,.615,.144,1.317,pad,M.FABRIC)
 q.box(0,.656,.753,.223,.091,.441,pad,M.FABRIC)
 q.box(0,.887,-1.163,.721,.061,.057,iron,M.METAL)
}
function studio575(q,l){
 const mnt=q.sub(15.037,-.549),chalk=0xdccdb2,blue=0x7c8e9e
 mnt.box(0,1.911,-7.293,14.742,3.763,.236,chalk,M.STUCCO)
 mnt.box(0,.158,-3.599,14.726,.079,7.193,0xc8b295,M.PLANK)
 mnt.box(-7.322,1.923,-3.524,.179,3.84,7.251,0xa3a499,M.STUCCO)
 for(let j=2;j<6;j++){
  let c=hamArches[j],k=q.sub(c,-.542)
  if(j===3||j===5){
   for(let s of [-1,1])glazing(k,s*1.15,1.214,.183,3.747,2,frame,l,0,2.487,.062)
   entry(k,0,0,1.093,3.72,frame,l,j===3?'120':'',false,2.49)
  }else{
   glazing(k,0,3.662,.19,3.74,3,frame,l,0,2.493,.062)
   k.front(0,.845,-.023,3.583,1.231,0xd5d4c7,M.GLASS)
  }
  if(j===4){
   sign(k,.05,1.918,.093,2.069,.355,'MNTSTUDIO',paper,'Sans',569,7)
   sign(k,.05,1.667,.097,1.716,.11,'R E F O R M E R   P I L A T E S',paper,'Sans',488,0)
  }
  if(j===3)sign(k,.009,1.759,.082,.651,.103,'MNT',paper,'Sans',632,8)
 }
 if(!l)return
 // Perimeter mirrors, warm timber cubbies and the small retail rail.
 pane(mnt,2.337,9.002,.559,3.072,4,silver,23,l,-7.12,0,.042,0xd5cec3)
 mnt.box(0,3.552,-4.381,13.581,.097,5.615,0xe6dfd5,M.STUCCO)
 mnt.box(-5.509,1.634,-7.052,2.483,2.753,.37,0xb6956a,M.PLANK)
 for(let i=0;i<6;i++){
  mnt.box(-6.589+i*.431,1.648,-6.757,.047,2.763,.429,chalk,M.PLANK)
  mnt.box(-5.516,.281+.485*i,-6.794,2.486,.041,.417,chalk,M.PLANK)
  mnt.box(-5.291+i*1.966,3.477,-4.981,.113,.041,4.273,0xffe7cd,M.GLOW)
 }
 for(let i=0;i<5;i++){
  let u=-1.942+i*1.773
  reformer(mnt.sub(u,-2.757),l)
  if(l===2)reformer(mnt.sub(u,-5.65,pi),l)
 }
 counter(mnt.sub(-4.564,-2.728),2.227,1.186,.712,0xc6a581,cream)
 tablet(mnt,-4.292,-2.772,1.241,l,1)
 mnt.box(-5.5,1.268,-2.864,.576,.15,.218,blue,M.PLANK)
 mnt.box(-5.493,1.431,-2.817,.498,.145,.228,0xe4dbbe,M.PLANK)
 for(let s of [-1,1])mnt.pole(-5.941+s*.765,-1.148,.229,1.674,.027,pewter,M.METAL)
 mnt.box(-5.941,1.916,-1.148,1.593,.037,.035,silver,M.METAL)
 if(l===2)for(let i=0;i<11;i++){
  let v=mnt.sub(-6.573+i*.129,-1.146,1.293)
  v.pole(0,.009,1.721,.205,.012,silver,M.CHROME)
  v.box(0,1.652,0,.427,.167,.07,i%3===0?0xa4aa9a:blue,M.FABRIC)
  v.box(0,1.397,0,.334,.575,.067,i%3===0?0xa4aa9a:blue,M.FABRIC)
 }
}
function north575(q,l){
 q.box(W/2,1.874,-.121,W,3.828,.241,brick,M.BRICK)
 for(let j=0;j<4;j++){
  let x=7.03+j*3.321
  pane(q,x,2.679,.813,3.292,2,frame,23,l,.069,2.629,.06,0x959a99)
  q.box(x,.651,.056,2.847,.238,.218,stone,M.BRICK)
 }
 door(q,3.814,.044,1.513,3.231,frame,l)
 sign(q,3.824,2.781,.207,.62,.209,'575',paper)
 if(l){
  q.box(1.332,1.618,.049,1.68,2.963,.198,0x755f4d,M.METAL)
  for(let k=0;k<16;k++)q.box(1.339,1.047+k*.109,.173,1.604,.029,.077,0x907a65,M.METAL)
  q.box(3.816,3.368,.538,3.079,.153,1.208,0x7d673d,M.METAL)
  q.box(21.108,1.806,.114,.913,.698,.227,0x898c83,M.METAL)
  for(let j=0;j<3;j++)q.pole(20.9+.184*j,.171,.132,1.39,.047,pewter,M.METAL)
 }
}
function high575(b,l){
 const f=root(b),a=rowWest(f),h=rowSouth(f)
 roof575(f,l)
 lane(a,D,highArches,2.497,7.421,l)
 lane(h,W,hamArches,2.668,0,l)
 // Close the two exposed ends and turn the corner in brass.
 a.box(D+.176,4.296,.154,.351,1.482,.315,brass,M.GLASS)
 a.box(.021,4.296,.166,.069,1.482,.324,brass,M.METAL)
 h.box(W-.059,4.298,.166,.11,1.485,.324,brass,M.METAL)
 ramp(a,l)
 front100(a,l)
 lobby(f,l)
 studio575(h,l)
 north575(f.sub(W,0,pi),l)
}


// The sandwich shop at 167 Hamilton has a separate staff entrance from
// the rear parking lot. Keep the narrow walk beside the Creamery open.
const sw167=b=>new Frame(b,-54.769,131.124)
const deepBlue=0x335266,skyBlue=0x258bc0,oak=0xbe9364,alum=0xa9aeae
const panel=0xc8b9a9,patio=0xb2a18f,ash=0x56534c,frontWidth=15.225,side=28.334
function frame167(f,l){
 const w=frontWidth,h=13.346,m=side
 f.box(.598,8.151,-.388,1.196,10.303,.781,panel,M.STUCCO)
 f.box(w-.751,8.151,-.398,1.502,10.303,.803,panel,M.STUCCO)
 f.box(w*.5,12.317,-.403,w,2.03,.812,panel,M.STUCCO)
 f.box(w*.5,3.831,-.433,w,1.49,.87,panel,M.STUCCO)
 f.box(w*.5,13.326,-.351,w+.05,.082,.894,0xddd3c6,M.STONE)
 let a=1.196,b=w-1.501,g=(a+b)*.5,d=b-a
 let reveal167=reveal(f,g,d,4.487,11.326,.396,0xb3a698)
 reveal167.box(0,4.631,-.071,d,.309,.14,alum,M.METAL)
 for(let v of [4.747,8.237]){
  pane(reveal167,0,d,v,v+2.692,7,alum,23,l,0,0,.045,0x638092)
  if(l)for(let j=0;j<7;j++){
   let x=d*((j+.5)/7-.5)
   if((j+(v<6?0:2))%3===0)reveal167.front(x,v+2.484,.022,d/7-.023,.364,0x809aa5,M.BLINDS)
  }
 }
 reveal167.front(0,7.827,-.015,d,.877,0x8199a2,M.GLASS)
 reveal167.box(0,11.139,-.011,d,.354,.135,0xaca9a1,M.METAL)
 for(let j=0;j<=7;j++)reveal167.box(d*(j/7-.5),7.919,.067,.051,6.664,.117,alum,M.METAL)
 let east=f.sub(w,0,-pi/2),north=f.sub(w,-m,pi)
 for(let [q,k,n] of [[east,m,4],[north,w,2]]){
  q.box(k/2,6.568,-.132,k,13.145,.253,panel,M.STUCCO)
  q.box(k/2,13.185,-.114,k,.338,.266,panel,M.STUCCO)
  q.box(k/2,13.377,-.109,k+.07,.068,.335,0xd1c3b1,M.METAL)
  if(l)for(let j=1;j<ceil(k/3.146);j++)q.box(j*3.146,6.621,.004,.018,13.222,.015,0x978a7f,M.STONE)
  for(let j=0;j<n;j++){
   const x=(j+.5)*k/n,u=k/n-1.963
   for(let b of [4.816,8.151]){
    if(q===east&&(j===0||j===3))continue
    q.box(x,b+1.121,.019,u+.342,2.615,.177,0xc6b7a7,M.STONE)
    pane(q,x,u,b,b+2.21,3,alum,23,l,.118,0,.051,0x83919b)
   }
   if(q===north&&j===0){
    door(q,x+.319,.021,2.037,2.967,alum,l,'',true)
    for(let s of [-1,1])pane(q,x+.319+s*1.63,1.212,.509,2.961,1,alum,23,l,.067)
    q.box(x+.221,3.198,.688,5.008,.132,1.601,alum,M.METAL)
    sign(q,x+.298,2.541,.211,1.997,.194,'MENDOCINO FARMS',cream,'Fraunces',596,1)
   }else if(q===north){
    pane(q,x,4.93,.817,3.066,4,alum,23,l,.041,2.566,.078,0x96a3a2)
    q.box(x,.651,.064,5.049,.259,.188,0xa69992,M.STONE)
   }else if(j===2){
    q.box(x,1.437,.017,1.368,2.83,.181,0x938777,M.METAL)
    q.box(x-.368,1.271,.136,.238,.062,.082,silver,M.CHROME)
    if(l)for(let i=0;i<6;i++)q.box(x,1.922+.098*i,.119,.895,.04,.043,0x49423a,M.METAL)
   }
  }
 }
 // Setback, low screen and two connected roof terraces.
 f.flat(w*.5,12.362,-m*.5,w,m,0xb3afa5,M.GRAVEL)
 f.box(6.58,13.764,-14.73,13.155,2.941,24.097,0xc1b5aa,M.STUCCO)
 f.box(6.58,15.241,-14.73,13.257,.162,24.238,0xcfc7bb,M.TIN)
 pane(f,7.726,10.117,12.796,14.913,7,alum,23,l,-2.632,0,.069,0x78858a)
 if(l){
  f.box(3.12,15.437,-6.482,2.729,1.209,4.807,0x9f998e,M.STUCCO)
  for(let j=1;j<=5;j++)f.front(j*2.746,12.299,.009,.014,2.054,0x988d7f,M.METAL)
  for(let j=0;j<5;j++)f.front(.595,4.77+j*1.423,.007,1.186,.017,0xa79a8c,M.STONE)
 }
}

function sandwich(q,x,z,l){
 const v=q.sub(x,z,.13)
 v.pole(0,0,.988,.026,.158,0xebe4cf,M.STONE,.177,12)
 v.box(0,1.029,0,.216,.04,.136,0xdcb070,M.STONE)
 v.box(.009,1.057,0,.216,.019,.144,0x70903b,M.FABRIC)
 v.box(-.018,1.076,.005,.154,.021,.152,0xb54c35,M.FABRIC)
 v.box(0,1.102,.002,.22,.044,.135,0xdeae65,M.STONE)
 v.pole(.01,0,1.024,.176,.005,0xd1a871,M.PLANK,.005,4)
 v.pole(-.142,-.183,.983,.182,.042,0xeda541,M.STONE,.054,8)
 if(l===2){
  v.pole(-.142,-.183,1.165,.018,.056,paper,M.STONE,.052,8)
  v.pipe([-.142,1.176,-.183],[-.118,1.289,-.172],.008,paper,M.FABRIC)
  v.box(.141,.999,-.108,.073,.015,.116,0xf8f4e7,M.FABRIC)
 }
}
function farmChair(q,l){
 const c=0xa98255
 // Local +z is the seated guest's sightline.
 q.box(0,.627,0,.405,.055,.417,c,M.PLANK)
 q.box(0,.92,-.18,.412,.22,.05,c,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*.163,.616,-.175,.029,.903,.03,ash,M.METAL)
  q.box(s*.163,.396,.175,.029,.469,.03,ash,M.METAL)
  q.box(s*.163,.372,0,.027,.025,.356,ash,M.METAL)
 }
}
function twoTop(f,l,food=false){
 f.box(0,.944,0,.796,.068,.728,0xe3c792,M.PLANK)
 f.box(0,.497,0,.073,.689,.079,frame,M.METAL)
 f.box(0,.198,0,.401,.073,.368,frame,M.METAL)
 if(!l)return
 for(let s of [-1,1])farmChair(f.sub(.631*s,0,s*pi/2),l)
 if(food)sandwich(f,0,.033,l)
}
function menu167(){
 return pic('west-farm-counter-menu',328,135,(c,w,h)=>{
  c.fillStyle='#edf1ed';c.fillRect(0,0,w,h)
  for(let side of [0,1]){
   const x=82+side*164
   textFit(c,side?'SALADS':'SANDWICHES',x,23,139,17,'Fraunces',705,'#34464c',7)
   c.fillStyle='#5193aa';c.fillRect(x-69,38,137,2)
   let menu=side?['Fajita Steak','Avocado','Cobb']:['Chicken Pesto Caprese','Not So Fried Chicken','Turkey Avo Salsa Verde']
   for(let j=0;j<3;j++){
    textFit(c,menu[j],x,54+j*26,132,11,'Sans',556,'#374d53')
    c.fillStyle='#a4a09a';c.fillRect(x-45,63+j*26,90,2)
   }
  }
 })
}
function farmDining(f,l){
 room(f.sub(9.171,-.497),11.804,3.374,7.911,0xc1b9a7,0x978574,0xe1d9c7)
 const c=0xe4d9bd
 f.box(9.191,3.178,-4.402,11.774,.267,7.892,0xe2d9c8,M.STUCCO)
 if(!l)return
 for(let j=0;j<15;j++)f.box(3.704+j*.789,2.996,-4.464,.097,.138,7.829,0xdfd3b9,M.PLANK)
 f.box(9.123,1.951,-8.268,11.813,2.949,.111,0x9d907c,M.PLANK)
 // White fluted counter, powder-blue stools, suspended planter and lamps.
 const u=f.sub(8.026,-5.513)
 counter(u,7.526,1.164,1.271,0xe0d2b8,0xfff4dd,M.PLANK)
 if(l===2)for(let i=0;i<68;i++)u.box((i-33.5)*.107,.661,.651,.055,.864,.044,0xeee0c7,M.PLANK)
 let m=u.sub(-1.415,-2.593)
 m.front(0,2.329,0,3.189,1.293,0xfff7da,M.LIT,menu167())
 sign(m,4.378,2.547,.031,2.786,.512,'eat happy',0xffe4b9,'Script',500,1,true)
 for(let i=0;i<5;i++){
  let x=i*1.032-3.149
  u.box(x,1.488,.404,.037,.623,.054,ash,M.METAL)
  u.box(x+.509,1.795,.394,1.032,.039,.034,ash,M.METAL)
  u.front(x+.514,1.493,.414,.976,.532,0x3b0000,78,[0,0,1,1])
  if(l===2){
   for(let j=0;j<2;j++){
    u.box(x+.266+j*.47,1.197,-.121,.423,.064,.437,0x706d65,M.METAL)
    u.box(x+.263+j*.47,1.231,-.122,.389,.024,.393,[0x668639,0xae4a34,0xd3b479][(i+j)%3],M.FABRIC)
   }
  }
 }
 tablet(u,2.902,.001,1.228,l)
 u.box(-.94,2.421,.208,5.514,.163,.427,oak,M.PLANK)
 for(let x of [-3.576,1.644])u.pole(x,.207,2.455,.581,.015,frame,M.METAL)
 if(l===2)for(let i=0;i<13;i++)bush(u,-3.492+.421*i,2.439,.209,.279,.316,0x4d6033,rng(i+167),1)
 const bench=f.sub(6.686,-2.887)
 bench.box(0,.397,0,5.303,.456,.553,0xb58e60,M.PLANK)
 bench.box(0,.982,-.173,5.312,.711,.136,0x96a6b7,M.FABRIC)
 bench.box(0,.641,0,5.284,.098,.557,0xbc986f,M.PLANK)
 if(l===2)for(let j=-10;j<=10;j++)for(let i of [0,1])bench.disk(j*.237+.086*i,1.022+i*.174,-.092,.021,.021,0x697886,M.FABRIC,6)
 for(let i=0;i<4;i++){
  let x=-1.977+i*1.29
  bench.box(x,.929,.71,.848,.063,.629,0xe6c597,M.PLANK)
  bench.box(x,.526,.711,.055,.73,.053,iron,M.METAL)
  farmChair(bench.sub(x,1.311,pi),l)
  bench.pole(x,.722,2.316,.716,.015,iron,M.METAL)
  bench.pole(x,.722,2.212,.159,.168,ash,M.METAL,.061,8)
  bench.pole(x,.722,2.197,.016,.132,0xffdb99,M.GLOW)
 }
 tracklights(f,10.654,-2.891,2.912,7.693,6,l)
}


const tableXs=[4.71,6.862,9.014]
function terrace(f,l){
 const rail=0x676964,k=0xa59580
 f.box(7.046,.112,.722,7.642,.148,2.792,0x766961,M.STONE)
 for(let x of tableXs)twoTop(f.sub(x,.893),l,true)
 // Slatted side screen and framed, whitewashed street panels.
 const q=f.sub(3.314,.754,pi/2)
 for(let j=0;j<7;j++)q.box(0,.286+.354*j,0,2.445,.212,.121,j%2?0xb1a693:0xa69988,M.PLANK)
 for(let s of [-1,1])q.box(s*1.211,1.428,0,.094,2.554,.114,rail,M.METAL)
 f.box(7.044,1.152,1.996,7.558,.071,.138,rail,M.METAL)
 f.box(7.039,.286,1.991,7.573,.078,.13,rail,M.METAL)
 for(let j=0;j<8;j++){
  let x=3.314+j*1.061
  f.box(x,.667,1.977,.047,1.044,.12,rail,M.METAL)
  if(j===7)break
  f.box(x+.531,.705,1.946,1.018,.799,.099,k,M.PLANK)
  if(l)for(let n=0;n<4;n++)f.box(x+.531,.421+.189*n,1.999,1.016,.177,.02,tint(0xbaa994,1+.093*cos(j*3+n*13)),M.PLANK)
 }
 // The divider at the entrance separates the ramp from the entry walk.
 for(let x of [12.729,14.837]){
  for(let z of [.124,1.87])f.pole(x,z,.161,.927,.022,alum,M.CHROME)
  f.pipe([x,1.087,.108],[x,1.087,1.89],.022,alum,M.CHROME)
  if(l)f.pipe([x,.638,.116],[x,.638,1.898],.014,alum,M.CHROME)
 }
 f.box(14.953,.262,1.047,.524,.273,2.164,0x8e806f,M.STONE)
 if(l)for(let j=0;j<6;j++)bush(f,14.985,.335,.137+j*.36,.336,.581,0x596935,rng(8167+j),1)
 f.box(10.882,.607,1.867,.594,.911,.523,0x636662,M.METAL)
 f.box(10.882,1.062,1.864,.515,.037,.453,0x47362c,M.SOIL)
 if(l){
  for(let i=0;i<4;i++)tuft(f,10.724+i*.089,1.074,1.874,.296,.499,0x798143,rng(i+21))
  const menu=f.sub(10.991,.222,-.243)
  menu.box(0,.187,0,.407,.067,.344,iron,M.METAL)
  menu.box(0,.974,0,.06,1.537,.071,iron,M.METAL)
  menu.box(0,1.675,0,.545,.759,.058,iron,M.METAL)
  menu.front(0,1.693,.032,.495,.657,0xe6e9df,M.FABRIC)
  menu.front(0,1.734,.039,.479,.247,paper,M.SIGN,menu167())
  menu.front(0,1.459,.037,.495,.134,skyBlue,M.METAL)
  sign(menu,0,1.463,.042,.419,.078,'ORDER HERE',paper,'Sans',693,5)
 }
}
function shopFront(f,l){
 const frame=0xcfcbbd
 // West recess is the office lobby. Its entry is a different width
 // and material from the folding storefront windows.
 if(l){
  f.box(.428,.676,.757,1.186,1.038,.852,0x4b5050,M.METAL)
  f.box(.428,1.206,.751,1.137,.059,.807,0x5c492d,M.SOIL)
  for(let j=0;j<7;j++){
   const r=rng(2307+j)
   tuft(f,.046+j*.143,1.203,.747,.452,.943,0x70462f,r)
   bush(f,.035+.134*j,1.168,.96,.218,.212,0x899237,r,1,0xfaf6dd)
  }
 }
 f.box(.341,1.587,-.367,.693,3.17,.751,panel,M.STUCCO)
 f.box(3.586,1.598,-.399,.427,3.168,.817,panel,M.STUCCO)
 let q=reveal(f,2.066,2.712,.164,3.153,.773,0xb7a893)
 q.box(0,1.687,-.125,2.788,3.196,.228,0x504947,M.METAL)
 pane(q,-.756,1.128,.281,3.037,1,ash,23,l,.03,2.512,.044,0x6c716d)
 door(q,.585,.031,1.443,3.105,ash,l)
 if(l){
  q.box(-1.706,1.374,.96,.179,.441,.074,ash,M.METAL)
  q.front(-1.705,1.488,1.009,.107,.083,0xe0d0b9,M.GLOW)
 }
 for(let j=0;j<3;j++){
  let x=5.346+j*2.382
  glazing(f,x,2.374,.261,2.913,2,frame,l,-.51,0,.082,.349)
  if(l){
   f.box(x,2.805,-.375,.029,.264,.159,ash,M.METAL)
   for(let y of [2.189,.614])f.box(x,y,-.439,.119,.043,.093,pewter,M.METAL)
  }
 }
 f.box(3.963,1.531,-.492,.448,3.183,.211,0xa69781,M.PLANK)
 f.box(11.412,1.569,-.503,.395,3.164,.198,0x97856e,M.PLANK)
 entry(f,13.02,-.535,2.804,2.933,0xafa99d,l,'',true,2.467,.16,true)
 f.box(14.839,1.589,-.403,.776,3.191,.794,0x9e907c,M.PLANK)
 f.box(9.006,3.044,-.493,10.982,.188,.393,0x9a9082,M.PLANK)
 f.box(8.887,2.944,-.297,11.191,.116,.091,paper,M.PLANK)
 // Eight framed panels of smoked glass cantilever over the terrace.
 const x0=3.246,w=11.212,d=2.214,y=3.097
 f.box(x0+w/2,y,d,w+.075,.102,.114,alum,M.METAL)
 for(let i=0;i<=8;i++){
  let x=x0+w*i/8
  f.box(x,3.089,.886,.067,.097,2.738,pewter,M.METAL)
  if(l&&i>0)f.b.quad(f.p(x-w/8,3.121,d),f.p(x,3.121,d),f.p(x,3.121,-.47),f.p(x-w/8,3.121,-.47),0x940000,78,null,[0,0,1,1])
  if(i%2===0){
   f.box(x,4.122,.068,.145,.172,.156,ash,M.METAL)
   f.pipe([x,4.119,.06],[x,3.128,2.11],.023,alum,M.CHROME)
  }
  if(i<5){
   f.pole(x+.506,1.092,2.6,.484,.024,alum,M.CHROME)
   f.box(x+.505,2.61,1.09,.69,.059,.31,alum,M.METAL)
   if(l)f.box(x+.512,2.579,1.083,.628,.016,.212,0xf4dfbb,M.GLOW)
  }
 }
 // The two-level blue and silver lettering is carried on the canopy.
 f.box(6.698,3.314,2.243,6.281,.343,.128,skyBlue,M.METAL)
 f.box(6.698,3.484,2.228,6.213,.023,.174,0x9bc1cf,M.METAL)
 sign(f,6.705,3.308,2.326,4.393,.272,'sandwich market',paper,'Fraunces',530,2,false,true)
 sign(f,6.711,3.721,2.206,6.151,.489,'MENDOCINO FARMS',0x45413e,'Fraunces',689,1,false,true)
 sign(f,6.684,3.74,2.282,6.151,.489,'MENDOCINO FARMS',0xeeeae0,'Fraunces',689,1,false,true)
 sign(f,14.494,4.427,.054,.864,.406,'167',pewter,'Sans',634,4)
 if(l){
  f.front(12.482,1.512,-.437,.415,.486,paper,M.SIGN,pic('west-farm-hours',92,91,(c,w,h)=>{
   c.fillStyle='#f3ecdd';c.fillRect(0,0,w,h)
   c.fillStyle='#1589bf';c.fillRect(0,0,w,16)
   textFit(c,'HOURS',46,31,68,13,'Fraunces',691,'#305d73',3)
   textFit(c,'DAILY',46,51,61,9,'Sans',539,'#3f3d36')
   textFit(c,'10:30 am – 9 pm',46,71,82,12,'Sans',590,'#3f3d36')
  }))
  f.front(13.551,1.375,-.434,.281,.108,skyBlue,M.METAL)
 }
}
function hamilton167(b,l){
 let f=sw167(b)
 frame167(f,l)
 farmDining(f,l)
 terrace(f,l)
 shopFront(f,l)
}
function pair(b,r,l){
 high575(b,l)
 hamilton167(b,l)
}
export const corner575={51646:pair}
export function guests575(dine,stand){
 const f=sw167(null)
 for(let j of [0,2])for(let s of [-1,1])dine(f.sub(tableXs[j]+s*.631,.893,s*pi/2,.18),20+j*4+(s+1))
 stand(f.sub(11.861,.682,pi+.27),31)
 stand(f.sub(2.427,.229,pi-.404),24)
}
export function footprint575(g,r){
 if(r[0]!==51646)return false
 const f=root(null),u=sw167(null)
 // Follow the corridor behind the brick piers, with the dogleg shown
 // on the leasing plan. It is passable from six different arches.
 g.rect(f,W/2,7.267,W,14.536)
 g.rect(f,(W+2.897)/2,19.472,W-2.897,9.95)
 g.rect(f,(W+7.641)/2,26.221,W-7.641,3.507)
 let a=14.523
 for(let x of highArches.slice(2)){
  let j=x-1.242
  g.rect(f,.208,(j+a)*.5,.421,j-a)
  a=x+1.242
 }
 g.rect(f,.208,(a+D)*.5,.421,D-a)
 for(let j=0;j<3;j++)g.rect(f,.418+j*3.657,D-.219,j===0?.844:.973,.439)
 for(let z of [15.1,23.694])g.post(f,2.371,z,.321)
 g.rect(u,frontWidth/2,-14.419,frontWidth,27.937)
 g.rect(u,.351,-.179,.693,.428)
 g.rect(u,.428,.757,1.186,.852)
 g.rect(u,7.152,.806,7.744,2.602)
 g.post(u,10.917,1.892,.28)
 for(let x of [12.729,14.837])g.rect(u,x,1.014,.077,1.769)
 g.rect(u,14.984,1.07,.477,2.237)
 return true
}

