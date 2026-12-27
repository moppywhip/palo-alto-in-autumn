// Cowper between Hamilton and The Marc. The municipal survey gives
// this building two polygons. The little one is actually the exposed
// concrete stair on the north, as tall as the penthouse parapet.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,round,rng,tint} from './palette.js'
import {glass,glazing,entry,room} from './display.js'
import {letters,grille} from './eastMasonry.js'
import {chair,hoop} from './props.js'
import {bush,tuft} from './garden.js'
import {border} from './eastHomeParts.js'
import {touchpad,cooler} from './eastHomeModern.js'

const h=pi/2,stone=0xd6c6b0,band=0xd7cec0,silk=0xded5c5
const clay=0xbc6743,terra=0xd57c53,bed=0x6f4b34,ink=0x343534
const steel=0x555956,nickel=0xb0b5ad,slate=0x323e42,warm=0xe7e0d4
const aluminum=0x898b83,willow=0x61733d,hedge=0x4b6034
const start=189.251,front=521.306
const line=[.585,4.578,8.571,12.564,16.557,20.55]
const racks=[[-3.246,1,0x314957],[5.939,0],[13.09,1,0x318a89],[21.118,0]]
const outline=[527.192,186.487,534.167,186.487,534.167,182.706,544.14,182.706,544.14,185.208,
 559.982,185.208,559.982,211.93,547.423,211.93,547.423,212.376,540.923,212.376,
 540.923,209.57,529.148,209.57,529.148,212.252,521.351,212.252,521.351,210.367,
 524.086,210.367,524.086,190.294,523.083,190.294,523.083,start,527.192,start]

export function install611(data){
 const stair=data.b.find(r=>r[0]===67081)
 if(stair){
  stair[2]=15.108
  stair[4]=[524.094,182.671,524.094,186.483,534.163,186.483,534.163,182.671]
 }
 const office=data.b.find(r=>r[0]===67080)
 if(office)office[4]=outline.slice()
 // The city's current two inventoried pistaches are at the ends of a
 // group of four on the frontage. The two young crowns in between
 // show up at ~4.5 and ~4.1 metres in the laser cross-section.
 for(let [x,z,y,r,d] of [[518.444,191.563,5.977,1.813,.144],[518.503,199.386,5.753,1.736,.14]]){
  if(!data.t.some(([a,b])=>Math.hypot(a-x,b-z)<1))data.t.push([x,z,1,y,r,d,3,0,[1,-56,16,102,-72,-25,38],'Pistacia chinensis'])
 }
}

// Cast panel reveals and form ties, carried round both corners.
function concrete(q,l,w,t,n,rows){
 if(!l)return
 const s=w/n,H=t/rows
 for(let i=1;i<n;i++)q.front(i*s,t*.5,.007,.012,t,0x978776)
 for(let j=1;j<rows;j++){
  q.front(w*.5,j*H,.008,w,.019,0x837360)
  q.front(w*.5,j*H-.014,.009,w,.006,silk)
 }
 if(l!==2)return
 for(let i=0;i<n;i++)for(let j=0;j<rows;j++)for(let x of [.15,.85])for(let y of [.23,.77]){
  q.disk((i+x)*s,(j+y)*H,.012,.021,.021,0x8e7f6c,M.AGGREGATE,6)
 }
}
function planter(q,l,w,d,t,h,c,bamboo=false){
 const R=rng(131*q.z-331*q.x)
 q.box(0,t/2+.061,0,w,t-.104,d,stone,M.AGGREGATE,31)
 q.box(0,t-.019,0,w+.023,.061,d+.023,band,M.AGGREGATE,31)
 q.flat(0,t+.016,0,w-.233,d-.196,bed,M.SOIL)
 if(!l)return
 const n=round(w/(bamboo?.112:.353))
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)*.89,z=R.b(-d*.31,d*.31)
  if(!bamboo){
   bush(q,x,t+.011,z,.314,h*R.b(.8,1.084),tint(c,R.b(.856,1.019)),R,l)
   continue
  }
  const v=q.sub(x,z,R()*pi),H=R.b(.741,1.091)*h,a=R.b(-.317,.387)
  v.pipe([0,t,0],[a,H+t,0],.026,R.pick([0xba9656,0x878a49,0xdcb561]),M.PLANK,.012,5)
  for(let k=0;k<(l===2?4:2);k++){
   let y=.854-k*.116+R()*.082,u=y*a+R.b(-.121,.177)
   v.b.spray(v.p(u,y*H+t,.036),v.a+R(),R.b(-.496,.473),R.b(.44,.921),R.b(.62,.893),R.b(-.4,.4),R.pick([0x7b8e3c,0x828947,0x4d662a,0x9e9a36]),M.SHRUB,[cos(v.a)*.804,.594,sin(v.a)*.804])
  }
 }
}
export function core611(b,r,l,g){
 const q=new Frame(b,524.094,182.671,h)
 if(g){
  g.rect(q,1.862,1.906,3.771,2.758)
  return
 }
 q.box(1.906,7.564,-5.034,3.812,15.088,10.069,stone,M.AGGREGATE,31)
 concrete(q,l,3.812,15.108,2,12)
 concrete(q.sub(0,-10.068,h),l,10.068,15.108,5,12)
 concrete(q.sub(3.816,0,-h),l,10.068,15.108,5,12)
 q.flat(1.906,15.117,-5.034,3.568,9.811,0x948d7d,M.ROOF)
 q.front(3.182,7.625,.021,.649,9.756,slate)
 q.front(3.182,7.625,.023,.597,9.684,0x6c8d96,M.WINDOW,[0,0,1,1])
 for(let t of [2.797,5.201,7.613,10.028,12.473])q.box(3.182,t,.041,.652,.047,.044,ink,M.METAL,17)
 q.box(1.901,2.197,.011,3.804,1.016,.073,tint(stone,1.04),M.AGGREGATE)
 letters(q,3.174,2.397,.076,.525,.269,'611',0x60564c,'Sans',662,4)
 if(l){
  for(let i=0;i<5;i++)q.disk(.296+i*.727,2.069,.052,.017,.017,0x927e68,M.STONE,6)
  const access=q.sub(3.814,-1.031,-h)
  access.box(0,1.405,.051,.469,.136,.093,steel,M.METAL)
  touchpad(access,l)
 }
 planter(q.sub(1.832,1.844),l,3.644,1.38,.632,3.324,hedge,true)
 planter(q.sub(1.872,2.907),l,3.701,.811,.566,.333,hedge)
 q.flat(1.932,.143,1.826,3.811,3.744,0xc6b69a,M.BRICKWALK)
}

// Full-height glass wall behind the entrance slit, with the top-light
// left clear between the concrete stair and the clay screen.
function atrium(q,l){
 const a=q.sub(-1.38,-5.887)
 room(a,2.762,10.737,5.572,0xbeb6a9,0xc9b892,warm,.179)
 a.box(0,1.466,-5.259,2.764,2.682,.225,0x8e7a63,M.PLANK)
 a.front(0,1.447,-5.138,1.471,2.557,aluminum,M.METAL)
 a.front(0,1.447,-5.127,.021,2.557,ink)
 a.box(0,3.276,-2.926,2.76,.334,4.592,band,M.AGGREGATE)
 a.box(0,7.082,-2.532,2.76,.343,5.008,band,M.AGGREGATE)
 if(l){
  for(let y of [3.069,6.879,10.684])for(let z of [-1.109,-3.198])a.box(0,y,z,1.458,.057,.113,0xffe3b3,M.GLOW)
  a.box(.836,.584,-3.522,1.162,.833,.553,0x94735b,M.PLANK)
  a.box(.836,1.011,-3.522,1.189,.065,.588,band,M.STONE)
  const j=a.sub(1.327,-.295,-h)
  touchpad(j,l)
  a.box(-.896,.536,-2.792,.414,.706,.422,0x897457,M.PLANK)
  bush(a,-.896,.849,-2.792,.326,.731,hedge,rng(241),l)
 }
 for(let s of [-1,1])glazing(a,s*1.174,.411,.184,2.949,1,steel,l,-.037)
 entry(a,0,0,1.897,2.942,nickel,l,null,true,2.541,.182)
 a.box(0,2.993,.036,2.771,.117,.234,aluminum,M.METAL)
 glazing(a,0,2.73,3.052,10.757,2,ink,l,-.059,7.092,.042,.61)
 for(let y of [5.074,9.018])a.box(0,y,-.041,2.737,.035,.055,ink,M.METAL)
 a.box(0,10.99,-2.425,2.778,.444,6.612,stone,M.AGGREGATE)
 glass(a,0,2.778,11.194,12.233,.841,.382)
 a.box(0,12.253,.845,2.782,.035,.034,aluminum,M.METAL)
 a.box(0,10.958,.858,2.785,.038,.122,band,M.METAL)
 // Outer stone-lined walk with flush thresholds.
 q.flat(-1.378,.15,-2.213,2.794,7.814,0xc8b598,M.BRICKWALK)
 q.box(-1.383,.169,-5.673,2.748,.057,.481,0xd0c0aa,M.STONE,31)
}


// Dark gasketed joints between the terracotta rainscreen tiles.
function clayPanel(q,l,x,w,b,t,count,rows){
 q.front(x,(b+t)*.5,.007,w,t-b,clay,M.STUCCO)
 if(!l)return
 if(l===1){
  for(let k=1;k<rows;k++)q.front(x,b+(t-b)*k/rows,.011,w,.014,0x824931)
  return
 }
 const R=rng(192*q.x-q.z),s=w/count,d=(t-b)/rows
 for(let j=0;j<rows;j++){
  for(let i=0;i<count;i++){
   let a=x+s*(i+.5-count/2),v=b+d*(j+.5)
   q.front(a,v,.021,s-.012,d-.016,tint(terra,R.b(.974,1.027)),M.STUCCO)
  }
  q.front(x,b+d*j+.001,.017,w,.012,0x874a35)
 }
}
function sunscreen(q,l,w){
 // Six pinned columns with ceramic baguettes crossing the front and
 // returning on the north. Solid band above is four full tile courses.
 const base=3.105,high=7.135
 const count=25,d=(high-base)/count
 for(let k=0;k<(l?count:12);k++){
  let y=base+(k+.5)*(l?d:(high-base)/12)
  let c=tint(terra,.906+((k*7)%5)*.027)
  if(!l){
   q.front(w*.5,y,.032,w,.138,c,M.STUCCO)
   continue
  }
  q.box(w*.5,y,.011,w+.027,.056,.106,c,M.STUCCO,51)
  q.box(.038,y,-1.395,.103,.056,2.685,c,M.STUCCO,60)
  if(l===2){
   q.front(w*.5,y+.024,.065,w,.011,0xe2986c,M.STONE)
   for(let i=1;i<20;i++)q.front(w*i/20,y,.067,.019,.057,0x744735)
  }
 }
 if(!l)return
 for(let i=0;i<=20;i++){
  const x=.044+(w-.094)*i/20
  q.box(x,5.117,-.097,.036,4.048,.077,aluminum,M.METAL,13)
  if(l===2)for(let j of [3.21,5.112,7.052]){
   q.box(x,j,-.264,.039,.043,.459,aluminum,M.METAL)
   q.box(x,j,-.459,.108,.149,.042,aluminum,M.METAL)
  }
 }
 for(let z of [-.11,-1.299,-2.483])q.box(.117,5.134,z,.043,4.066,.049,nickel,M.METAL)
 q.box(10.565,3.132,-.463,21.134,.149,.148,band,M.METAL)
}
function protectedDoor(q,l){
 q.box(0,1.555,-.039,1.082,2.741,.106,band,M.METAL)
 q.front(0,1.612,.018,.909,2.464,0x829592,M.BLINDS,[0,0,1,1])
 if(l===2){
  q.pole(.366,.091,1.169,.487,.013,steel,M.METAL)
  for(let y of [1.186,1.634])q.pipe([.366,y,.016],[.366,y,.093],.014,steel,M.METAL)
 }
}
function deskBay(q,l,seed){
 const R=rng(seed),wood=R.pick([0xd7b582,0xd8c49a,0xd8c7ac])
 q.box(0,.912,0,2.147,.071,.891,wood,M.MAPLE)
 for(let s of [-1,1])q.box(s*.93,.531,0,.048,.76,.767,aluminum,M.METAL)
 if(l===1)return
 for(let j=0;j<(R()<.62?1:2);j++){
  let u=j*.621-R.b(.192,.442),a=q.sub(u,.08,R.b(-.219,.2))
  a.box(0,1.089,0,.065,.271,.048,steel,M.METAL)
  a.box(0,1.24,0,.57,.347,.057,ink,M.METAL)
  a.front(0,1.24,.032,.52,.311,0x424c55,M.MATTE)
 }
 chair(q.sub(.06,-.689,R.b(-.514,.431),.173),2,0x564942)
 q.box(.864,.986,-.028,.254,.076,.191,0xdee3dc)
 q.box(-.144,.955,-.214,.372,.023,.138,slate)
}
function curtain(q,l){
 // A shallow view into a divided office, with privacy rollers and two
 // narrower exit doors. The ground floor glass is set back 2.78 m.
 const a=q.sub(0,-2.787)
 room(a.sub(11.071,0),20.089,3.083,5.334,0xb6b3a3,0x89877e,warm,.176)
 for(let x of [6.684,13.817]){
  a.box(x,1.602,-2.66,.128,2.847,5.295,0xb8b29c,M.STUCCO)
  protectedDoor(a.sub(x,.042),l)
 }
 for(let [x,w,n] of [[3.583,5.076,5],[10.248,5.989,6],[17.738,6.713,7]]){
  const b=a.sub(x,0)
  if(l){
   b.box(0,2.966,-2.379,w*.676,.068,.227,0xffedcd,M.GLOW)
   b.box(.404,1.649,-5.287,w*.613,1.137,.047,0x666059,M.METAL)
   b.front(.404,1.649,-5.251,w*.598,1.06,0xd5d5c7,M.PLA)
   for(let i=0;i<n;i++){
    let u=w*((i+.5)/n-.5),shade=[.43,.48,.44,1.078,.44,1.703,.74][(round(x)+i)%7]
    b.front(u,3.06-shade/2,-.219,w/n-.022,shade,0xb1b29b,M.FABRIC)
    b.box(u,3.055-shade,-.216,w/n-.017,.037,.043,0x70756e,M.METAL)
   }
   for(let i of [-1,1])deskBay(b.sub(i*w*.251,-1.722,.079*i*x),l,i*x)
   planter(b.sub(w*.281,-3.718),l,1.043,.465,.595,.528,hedge)
  }
  glazing(b,0,w,.226,3.056,n,slate,l,0,0,.043,.694)
 }
 // Upper plane is inset behind the horizontal shades.
 q.box(10.571,3.324,-4.636,21.164,.493,8.318,band,M.AGGREGATE)
 q.box(10.568,3.578,-4.901,21.159,.062,8.378,ink,M.METAL)
 q.front(10.548,5.358,-.638,21.107,3.754,0x678387,M.WINDOW,[0,0,1,1])
 for(let i=0;i<=19;i++){
  let x=i*21.11/19
  q.box(x,5.353,-.603,.048,3.749,.108,slate,M.METAL,29)
 }
 q.box(10.53,5.937,-.59,21.11,.046,.091,slate,M.METAL)
 q.box(10.57,5.313,-4.516,21.129,3.625,7.725,ink,M.METAL)
 ribbon(q.sub(-.022,-4.363,h),l,5.913,3.594,7.139,4,0x57777b)
 q.box(.456,5.365,-1.719,.53,3.532,2.462,band,M.STONE)
 for(let x of line){
  q.pole(x,-.499,.131,6.986,.246,stone,M.AGGREGATE,.246,l===2?16:8)
  if(l===2){
   q.pole(x,-.499,.139,.082,.258,band,M.AGGREGATE,.249,14)
   q.pole(x,-.499,3.026,.062,.262,nickel,M.METAL,.257,14)
  }
 }
 for(let x of [.011,21.134]){
  const west=x<1
  let s=q.sub(x,west?-1.776:-.041)
  s.box(west?.515:.935,1.614,west?-.635:-1.433,west?1.027:1.879,3.067,west?1.314:2.844,clay,M.STUCCO)
  clayPanel(s,l,west?.518:.931,west?1.028:1.867,.172,3.118,west?1:2,7)
 }
 // Open path behind the stainless rail, with four small subposts.
 if(l){
  q.pipe([1.094,1.059,-.09],[20.322,1.059,-.09],.025,nickel,M.METAL)
  for(let i=0;i<=8;i++)q.pole(1.092+i*2.397,-.09,.139,.922,.018,nickel,M.METAL)
 }
 q.flat(10.629,.149,-1.517,21.49,3.222,0xb8af98,M.BRICKWALK)
}


// Tilted perspective from the side reveals two garden terraces and
// the rear stair. These stack independently of the screen on Cowper.
function ribbon(q,l,w,b,t,n,c,doors=[]){
 const d=w/n,H=t-b,y=(t+b)/2
 q.front(0,y,.012,w,H,c,M.WINDOW,[0,0,1,1])
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,y,.055,.051,H,.096,slate,M.METAL,29)
  if(doors.includes(j)){
   let s=q.sub(x+d*.5,.062)
   s.box(0,b+1.263,.03,d-.081,2.43,.109,band,M.METAL)
   s.front(0,b+1.292,.089,d-.231,2.225,c,M.WINDOW,[0,0,1,1])
   if(l===2)s.pole(d*.5-.168,.12,b+1.073,.536,.019,nickel,M.METAL)
  }
 }
 for(let a of [b,t])q.box(0,a,.046,w+.046,.061,.117,steel,M.METAL)
}
function edge(q,l,w,top){
 const n=round(w/1.349)
 glass(q,0,w,top,top+1.097,.018,.526)
 for(let y of [top,top+1.102])q.box(0,y,.02,w,.038,.046,aluminum,M.METAL)
 if(l)for(let i=0;i<=n;i++)q.front(w*(i/n-.5),top+.548,.026,.012,1.083,0x92b5bc,M.GLASS)
}
function vent(q,l,x,w,b,t,n,c){
 q.front(x,(t+b)/2,.016,w,t-b,c,M.METAL)
 if(l)for(let j=1;j<n;j++)q.front(x+w*(j/n-.5),(t+b)/2,.021,.012,t-b,0x78756e)
}
function upper(q,l){
 // Three floors of office below a single pavilion and a projecting
 // rectangular frame around the fourth floor patio.
 q.box(8.791,7.452,-19.426,17.574,.672,37.294,0x978e7d,M.AGGREGATE)
 q.box(8.796,9.463,-20.488,17.597,3.119,36.041,0x67797c,M.METAL)
 ribbon(q.sub(8.786,-2.451),l,17.49,7.843,10.881,15,0x79a3ac,[4,10])
 for(let s of [-1,1]){
  let v=q.sub(8.792+s*8.819,-20.512,-s*h)
  ribbon(v,l,35.991,7.821,10.934,26,0x71888b,[6,14])
 }
 const frame=q.sub(8.789,-1.917)
 frame.box(0,11.069,-18.391,17.576,.478,36.983,band,M.METAL)
 frame.box(0,11.306,-18.395,17.532,.042,36.903,0xd6c9b6,M.AGGREGATE)
 edge(frame.sub(0,-.042),l,17.117,11.325)
 for(let s of [-1,1]){
  edge(frame.sub(8.51*s,-3.313,-s*h),l,6.491,11.319)
  frame.pole(4.248*s,-1.052,11.271,3.614,.224,stone,M.AGGREGATE,.224,l?13:7)
  frame.pole(4.782*s,-5.019,11.29,3.559,.216,stone,M.AGGREGATE,.216,l?13:7)
 }
 frame.box(0,15.014,-2.137,17.577,.489,4.492,band,M.METAL)
 frame.box(0,14.777,-2.106,17.549,.039,4.43,silk,M.METAL)
 for(let s of [-1,1]){
  frame.box(s*8.456,13.261,-.302,.651,3.941,.781,band,M.METAL)
  frame.box(s*7.961,15.019,-5.991,1.623,.491,3.687,band,M.METAL)
  frame.box(s*8.476,13.219,-7.821,.621,3.758,.525,band,M.METAL)
  frame.box(s*8.584,11.812,-4.119,.348,1.042,7.612,band,M.METAL)
  if(l){
   let t=frame.sub(s*8.792,-4.108,-s*h)
   for(let i=-3;i<=3;i++)t.front(i*1.036,15.001,.014,.013,.441,0x807568)
  }
 }
 frame.box(0,13.121,-21.167,17.489,3.693,29.338,band,M.METAL)
 frame.box(0,15.019,-21.88,17.516,.486,28.657,band,M.METAL)
 ribbon(frame.sub(0,-6.468),l,16.539,11.352,14.758,12,0x587880,[3,8])
 frame.flat(0,15.277,-21.871,16.946,28.095,0xc3b9a4,M.ROOF)
 // Penthouse rooms open to the terrace at each end.
 for(let s of [-1,1]){
  let a=frame.sub(s*8.756,-21.768,-s*h)
  vent(a,l,0,27.991,11.389,15.232,23,band)
  for(let x of [-9.178,-1.362,6.777,8.113])a.front(x,13.161,.024,1.193,3.032,0x809195,M.WINDOW,[0,0,1,1])
 }
 if(l){
  for(let i=-6;i<=6;i++){
   let x=(i+.5)*1.307
   frame.front(x,15.003,.118,.013,.484,0x938b7f)
   frame.front(x,11.071,.106,.012,.456,0x968f84)
   frame.box(x,14.751,-2.091,.014,.019,4.439,0x827768,M.METAL,32)
  }
  for(let x of [-6.227,-2.078,2.077,6.227]){
   frame.pole(x,-1.427,14.725,.062,.068,0xffdea7,M.GLOW,.072,7)
   q.pole(x+8.787,-3.115,10.798,.062,.076,0xffd6a0,M.GLOW,.079,6)
  }
  for(let k=0;k<9;k++)frame.flat(0,11.338,-.226-k*.885,16.712,.019,0x7e7668,M.STONE)
  for(let k=-7;k<=7;k++)frame.flat(k*1.094,11.341,-3.981,.011,7.616,0x8f887d,M.STONE)
 }
 // Roof plant enclosure rises above the hat. Mechanical screens on
 // the other roofs are deliberately lower.
 const plant=frame.sub(-4.274,-13.421,0,15.289)
 plant.box(0,1.072,0,7.715,2.157,3.386,0xa7a396,M.METAL)
 plant.box(0,2.156,0,7.821,.141,3.484,band,M.METAL)
 for(let s of [-1,1])grille(plant.sub(0,s*1.707,s<0?pi:0),0,1.139,.016,7.453,1.707,0xb4a994,l)
 for(let z of [-13.67,-18.416,-26.211,-32.317])cooler(frame.sub(4.472,z,0,15.287),l,2.568,2.144,1.062)
}
function returnWalls(q,l){
 // Open reveals around the two-storey south stair and garage lane.
 q.box(22.079,4.475,-3.967,1.878,8.796,7.858,stone,M.AGGREGATE,31)
 q.box(10.984,4.026,-23.377,20.477,7.89,30.601,silk,M.AGGREGATE,31)
 q.box(.527,4.053,-5.612,1.035,8.066,7.668,0xcdb699,M.AGGREGATE,31)
 q.box(-1.661,5.431,-12.132,3.354,10.748,1.311,0xbcaa93,M.AGGREGATE,31)
 const south=q.sub(23.015,-.057,-h)
 concrete(south,l,7.74,8.904,4,7)
 south.front(.471,4.517,.037,.929,8.81,clay,M.STUCCO)
 clayPanel(south.sub(0,.039),l,.461,.923,.128,8.924,1,20)
 // Bands return into the garden behind the northwest corner.
 q.box(20.447,4.043,-13.5,.3,7.88,11.601,stone,M.AGGREGATE,31)
 let side=q.sub(20.611,-13.692,-h)
 for(let y of [.344,3.917]){
  ribbon(side,l,10.835,y,y+3.13,8,0x7e9293)
  side.box(0,y+3.373,.033,10.904,.482,.209,stone,M.AGGREGATE)
 }
 for(let k=0;k<4;k++)planter(side.sub((k-1.5)*2.577,.291,0,7.634),l,2.527,.772,.39,.463,willow)
 // Core faces on the way into the rear lane.
 q.box(19.686,7.53,-22.873,6.87,14.862,6.478,stone,M.AGGREGATE,31)
 let t=q.sub(23.137,-19.637,-h)
 concrete(t,l,6.482,14.951,3,12)
 t.front(1.071,7.298,.022,.611,9.366,0x73959c,M.WINDOW,[0,0,1,1])
 let u=q.sub(19.771,-19.61)
 ribbon(u,l,3.864,3.461,11.234,3,0x6a8184)
 edge(u,l,3.79,11.36)
 q.box(20.239,4.365,-32.389,4.864,8.59,12.542,stone,M.AGGREGATE,31)
 side=q.sub(22.708,-32.405,-h)
 for(let b of [.326,4.112]){
  ribbon(side,l,11.684,b,b+3.161,9,0x7e8c90)
  side.box(0,b+3.426,.023,12.159,.541,.28,stone,M.AGGREGATE)
 }
 q.box(-1.865,6.104,-19.295,9.339,12.013,12.977,stone,M.AGGREGATE,31)
 q.box(-1.278,6.078,-32.385,5.444,11.961,13.023,stone,M.AGGREGATE,31)
 // The north return is visible straight down the little court between
 // 512 and 518 Hamilton. A single-storey shelf projects 2.5m further
 // than the windows here. The upper deck turns back to the elevator.
 let north=q.sub(-4.037,-29.974,h)
 north.box(0,2.182,1.181,14.174,4.193,2.487,stone,M.AGGREGATE,31)
 north.box(0,4.174,1.214,14.389,.235,2.619,band,M.METAL)
 north.flat(0,4.299,1.202,14.276,2.49,0xb6a994,M.AGGREGATE)
 for(let [bot,top] of [[4.376,7.721],[8.059,11.11]]){
  ribbon(north,l,13.127,bot,top,11,0x638991)
  north.box(0,top+.23,.079,13.591,.388,.292,stone,M.AGGREGATE)
 }
 concrete(north.sub(-7.082,2.43),l,14.164,4,8,3)
 grille(north,4.659,1.849,2.456,3.147,2.777,0x90897b,l)
 north.box(-4.79,1.245,2.46,1.297,2.351,.098,0xab9a87,M.METAL)
 north.front(-4.79,1.211,2.518,1.13,2.139,0x7d7970,M.METAL)
 north.box(-4.386,1.169,2.551,.158,.047,.086,aluminum,M.CHROME)
 concrete(q.sub(-6.541,-22.795,h),l,9.977,12.026,5,9)
 let lane=q.sub(8.527,-38.987,pi)
 lane.box(0,5.531,-.226,24.181,10.857,.414,band,M.AGGREGATE,31)
 // Drives enter from the alley behind Cowper. Keep them shut at grade.
 for(let x of [3.918,-2.587]){
  const c=lane.sub(x,.056)
  c.front(0,1.718,.012,6.106,3.105,ink)
  grille(c,0,1.759,.051,5.97,2.997,0x827d71,l)
  c.box(0,3.307,.068,6.195,.117,.187,nickel,M.METAL)
  if(l)for(let s of [-1,1])c.pole(s*2.745,.27,.115,.855,.075,0xbe8c40,M.METAL)
 }
 for(let y of [4.035,7.736])ribbon(lane.sub(.516,.012),l,23.683,y,y+3.166,18,0x72888b)
 lane.box(.516,7.361,.013,24.064,.461,.219,stone,M.AGGREGATE)
 lane.box(.516,11.113,.013,24.044,.445,.216,band,M.METAL)
}


function garden(q,l){
 const R=rng(611)
 const v=q.sub(10.771,.457,0,.036)
 border(v,l,20.862,.654,.365,hedge,0,623)
 q.box(10.771,.166,.829,20.944,.139,.089,0xc6b692,M.AGGREGATE)
 for(let j=0;j<24&&l;j++){
  let x=R.b(.343,21.501)
  tuft(q,x,.172,R.b(.184,.627),R.b(.193,.323),R.b(.204,.387),tint(willow,R.b(.859,1.158)),R)
 }
 for(let [x,bike,col] of racks)hoop(q.sub(x,2.562,0,.139),l,bike&&col)
 for(let x of [-5.851,2.312,10.135,18.749]){
  const pot=q.sub(x,2.847)
  pot.flat(0,.152,0,1.664,1.281,bed,M.SOIL)
  if(!l)continue
  for(let s of [-1,1]){
   pot.pole(s*.359,0,.139,1.686,.034,0x785536,M.PLANK,.032,7)
   pot.box(s*.184,1.457,0,.396,.074,.024,0x63554b,M.METAL)
   tuft(pot,s*.513,.151,.309,.381,.227,0x888c40,R)
   bush(pot,s*.519,.151,-.248,.331,.424,willow,R,l)
  }
 }
}
export function office611(b,r,l,g){
 const q=new Frame(b,front,start,h)
 if(g){
  for(let x of line)g.post(q,x,-.499,.257)
  g.rect(q,10.641,-.089,19.334,.069,.03)
  g.rect(q,10.756,.462,20.846,.593,.025)
  for(let [x,bike] of racks)g.rect(q,x,2.617,bike?1.786:.711,bike?.341:.083,.048)
  g.rect(q,-5.218,-29.974,2.487,14.174,.097)
  g.rect(q,8.527,-38.838,24.177,.346,.064)
  for(let x of [3.918,-2.587])for(let s of [-1,1])g.post(q,8.527-x+s*2.745,-39.313,.079)
  return
 }
 returnWalls(q,l)
 upper(q,l)
 atrium(q,l)
 curtain(q,l)
 sunscreen(q,l,21.134)
 q.box(11.502,8.028,-.471,23.025,1.789,.891,clay,M.STUCCO)
 clayPanel(q,l,11.502,23.011,7.121,8.923,22,4)
 clayPanel(q,l,22.073,1.875,.136,7.129,2,16)
 for(let y of [7.108,8.937])q.box(11.51,y,-.363,23.063,.061,.864,tint(clay,.889),M.METAL)
 clayPanel(q.sub(-.01,-1.434,h),l,0,2.875,7.103,8.936,3,4)
 // The small manifold plate on the wall by the rose garden.
 if(l){
  q.box(22.02,1.184,.085,.657,.167,.146,steel,M.METAL)
  for(let i=-1;i<=1;i++){
   q.pipe([22.02+i*.208,1.179,.124],[22.02+i*.208,1.163,.258],.065,aluminum,M.CHROME)
   q.disk(22.02+i*.208,1.163,.26,.067,.067,nickel,M.METAL)
   q.disk(22.02+i*.208,1.163,.267,.046,.046,steel,M.METAL)
  }
 }
 garden(q,l)
}
