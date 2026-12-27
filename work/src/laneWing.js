import {Frame} from './mesh.js'
import {pi,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {pane} from './millwork.js'
import {glass,glazing} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {oak,walls,sash,pendants} from './laneDetails.js'

import {display} from './laneGlass.js'

import {wingCars} from './laneCars.js'

// Wing, 480 Lytton. The existing concrete structure was retained while
// a new glass perimeter, clerestory and a single-pitch roof went up.
// Local X points west to the opaque end of the building.
const brassClay=0x994837,frame=0xabadac,fog=0xd0d4d3,mull=0x4f5657,
 mint=0x9bcac2,warm=0xf6edda,felt=0x536365,steel=0xb4b4b4,limestone=0x92847b,
 tan=0x978878,screen=0x373f41,shadow=0x6a6161,deep=0x363135
const wing=b=>new Frame(b,502.476,-131.112,pi+.00067)
const boxes=[
 [1.176,.317],[2.906,.317],[4.594,.317],[6.328,.317],[8.033,.317],
 [.087,-1.353],[.087,-3.021],[.087,-4.698],[.087,-6.445],[.087,-8.079]
]
const beds=[[11.055,.458,5.098],[22.799,.411,9.647]]
function planting(q,l){
 let R=rng(480)
 for(let [x,z] of boxes){
  let f=q.sub(x,z)
  f.box(0,.544,0,1.134,.862,1.156,brassClay,M.METAL)
  f.box(0,.991,0,1.04,.041,1.067,0x59422d,M.SOIL)
  if(l){
   f.box(0,.219,0,1.151,.119,1.174,0x873d30,M.METAL)
   for(let j=0;j<4;j++){
    tuft(f,(j%2-.5)*.535,.971,(floor(j/2)-.5)*.536,.514,R.b(.391,.679),0x9dab58,R)
    if(l===2)bush(f,(j%2-.5)*.502,.986,(floor(j/2)-.5)*.402,.273,.373,R.pick([0x4a642d,0x697b37,0x696736]),R,l)
   }
  }
 }
 for(let [x,z,w] of beds){
  let f=q.sub(x,z)
  f.box(0,.418,0,w,.569,.769,0x777570,M.CONCRETE)
  f.box(0,.717,0,w-.148,.044,.642,0x6d5032,M.SOIL)
  if(l)for(let j=0;j<w-.11;j+=.639){
   let u=j-w*.5+.381,X=x+u
   let scr=X<10.791||X>18.161&&X<20.104||X>23.972&&X<25.743
   bush(f,u,.733,.031,.427,scr?R.b(.843,1.275):R.b(.156,.411),R.pick([0x4b5b28,0x70833b,0x384823]),R,l)
  }
 }
 hoop(q.sub(21.512,1.341),l)
}
function workstation(v,l,light=false){
 v.box(0,.797,0,1.723,.057,.843,light?0xb79872:fog,M.PLANK)
 for(let s of [-1,1])v.box(.727*s,.394,0,.119,.776,.716,mull,M.METAL)
 let c=v.sub(.083,.843,pi+.239)
 chair(c,l,felt,mull)
 c.box(0,.963,-.239,.426,.531,.074,felt,M.FABRIC)
 if(l===2){
  v.box(0,1.013,.029,.11,.371,.103,mull,M.METAL)
  v.box(0,1.326,.057,.791,.451,.065,screen,M.METAL)
  v.box(0,1.332,.095,.719,.389,.022,light?0xf0dfbd:0x608094,M.MATTE)
  v.box(.039,.849,.302,.436,.037,.168,mull,M.METAL)
 }
}
function fins(q,l,w,n,depth=.77){
 // Translucent panes are canted in plan and sit on short metal shoes.
 let mid=5.461,h=3.198
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5),f=q.sub(x,depth*.49,-.038)
  f.box(0,mid,0,.041,h,depth,mint,M.GLASS)
  f.box(0,mid,depth*.5,.061,h,.037,0xb5dad5,M.METAL)
  if(l)for(let y of [3.924,6.981])f.box(0,y,0,.093,.057,depth+.055,frame,M.METAL)
 }
}
function frameGlass(q,l){
 let p=q.sub(.857,-.931),east=q.sub(.865,-6.278,pi/2)
 glazing(p,13.539,27.061,3.861,7.088,21,0x535b5b,l,0,0,.055,.296)
 glazing(east,0,10.735,3.86,7.078,8,mull,l,0,0,.071,.272)
 fins(p.sub(13.101,.112),l,26.125,30)
 fins(east.sub(0,.118),l,10.441,11)
 let back=q.sub(14.081,-11.746,pi)
 glazing(back,0,26.396,3.862,7.061,18,mull,l,0,0,.069,.352)
 fins(back.sub(-1.669,.094),l,21.995,28,.691)
 for(let y of [3.696,7.253]){
  q.box(13.988,y,-6.333,27.991,.372,12.668,fog,M.METAL)
  if(l){
   q.box(14.111,y+.168,-6.317,27.819,.059,12.737,tint(fog,.789),M.METAL)
   q.box(13.967,y-.187,-6.329,28.037,.047,12.721,frame,M.METAL)
  }
 }
 q.box(27.798,5.462,-6.294,.413,3.414,12.577,fog,M.METAL)
 q.box(28.687,3.767,-5.907,1.829,7.336,11.809,shadow,M.TILE)
 q.box(28.602,3.57,-5.891,1.621,6.738,11.783,limestone,M.TILE)
 q.box(17.47,5.411,-6.57,9.671,3.318,1.849,0xc59e6e,M.PLANK)
 if(!l)return
 let R=rng(480)
 for(let i=0;i<10;i++){
  let v=q.sub(1.376+i*2.866,-6.182)
  v.box(0,5.486,.388,.138,3.265,.153,frame,M.METAL)
  if(i>0&&i<9)glazing(v.sub(0,1.234,pi/2),.083,4.416,3.893,7.016,3,frame,l,0,0,.031,.131)
  if(i<9){
   workstation(v.sub(1.321,2.448,pi/2,3.851),l,i%3===1)
   workstation(v.sub(1.172,-2.982,-pi/2,3.851),l)
  }
 }
 for(let x of [2.214,9.712,18.408,26.221]){
  let v=q.sub(x,-1.363)
  v.box(0,5.422,0,.207,3.278,.179,fog,M.METAL)
  if(x>17)for(let s of [-1,1])v.beam([0,3.815,0],[s*1.638,7.048,.022],.124,.137,fog,M.METAL)
  pots(v.sub(.514,-.665,0,3.837),0,0,R,l,1.434)
 }
 for(let j=0;j<2;j++)for(let i=0;i<7;i++)q.box(2.487+i*3.612,6.948,-3.243-j*5.571,2.736,.047,.141,0xffeabf,M.GLOW)
}
function corner(q,l){
 q.box(14.352,1.927,-6.225,27.142,2.871,.129,tan,M.TILE)
 q.box(4.53,.294,-.919,7.432,.317,.143,limestone,M.TILE)
 q.box(.881,.301,-4.893,.152,.325,8.002,limestone,M.TILE)
 q.box(4.535,.108,-4.83,7.339,.14,8.081,0xc0b4a3,M.STONE)
 let f=q.sub(.882,-.939)
 glazing(f,3.703,7.413,.431,2.719,5,frame,l,0,0,.053,.373)
 glazing(f.sub(0,-3.94,pi/2),0,7.871,.431,2.724,5,frame,l,0,0,.051,.383)
 q.box(.891,3.072,-4.881,.192,.811,7.957,limestone,M.TILE)
 q.box(4.647,3.085,-.906,7.626,.774,.184,limestone,M.TILE)
 q.box(.94,1.963,-10.542,.246,3.433,3.314,limestone,M.TILE)
 q.box(4.613,1.976,-8.918,7.482,3.455,.181,tan,M.TILE)
 q.box(8.399,1.918,-4.761,.221,3.493,8.346,0xc3aa90,M.PLANK)
 let face=q.sub(.728,-10.316,pi/2)
 sash(face,l,.16,1.72,.646,2.705,limestone,frame,2,0,.041)
 if(l){
  let R=rng(408)
  for(let j=0;j<5;j++)f.box(.802+j*1.452,2.417,-.029,1.408,.533,.036,0xdddace,M.BLINDS)
  let table=f.sub(3.713,-2.745,0,.171)
  table.box(0,.733,0,4.341,.093,1.711,oak,M.PLANK)
  for(let s of [-1,1]){
   table.box(1.351*s,.358,0,.091,.722,1.329,frame,M.METAL)
   for(let j=0;j<4;j++)chair(table.sub((j-1.5)*1.061,s*1.167,s>0?pi:0),l,felt,mull)
  }
  for(let x of [.674,6.768])pots(f,x,-.731,R,l,1.813)
  pendants(f,l,3.571,-2.982,2.418,3.412,3.669,4,0xffebb9,brassClay)
 }
}
function frontage(q,l){
 let f=q.sub(0,-.831)
 let bays=[[11.184,1.881,.623,2.733],[15.277,2.738,.152,2.752],[18.923,1.839,.628,2.715],[22.822,1.782,.629,2.712],[26.949,.933,.631,2.704]]
 walls(f,8.263,27.991,.06,3.636,bays,0x786960,M.TILE)
 for(let [x,w,a,h] of bays){
  if(a<.2){
   let v=display(f,l,x,w,h,.002,1.661,'',{trim:frame,d:6.36,sill:.183,depth:.321,wall:warm,paving:0xc4b4a1,spacing:.523,cross:2.355,beam:.039,coating:.211})
   v.box(0,1.131,-3.397,2.224,.939,.473,0x79644e,M.PLANK)
   v.box(0,1.63,-3.37,2.357,.075,.595,0xb1a394,M.STONE)
   v.box(0,2.641,-1.784,2.294,.04,.163,0xffde9e,M.GLOW)
   f.box(x,2.791,.396,3.023,.14,.932,frame,M.METAL)
   f.box(x,2.731,.698,2.987,.053,.319,0xf7f4ed,M.METAL)
  }else sash(f,l,x,w,a,h,0xaeaaa0,fog,w>1?2:1,0,.156,.046,0xc5ac8e)
 }
 f.box(12.975,1.935,.093,1.214,.698,.053,0x28272a,M.METAL)
 sign(f,12.975,1.957,.137,1.068,.201,'WING',0xf1f1ef,'Sans',468,4)
 sign(f,17.48,2.581,.097,.634,.177,'480',fog,'Sans',611,7)
 if(l){
  f.box(17.026,1.196,.083,.109,.211,.051,mull,M.METAL)
  for(let j=0;j<4;j++){
   let y=2.94+j*.153
   f.box(17.847,y,.027,19.081,.023,.027,0x726961,M.STONE)
  }
  f.box(14.986,.099,.796,28.284,.123,1.921,0xb4a69b,M.CONCRETE)
 }
}
function clerestory(q,l){
 let v=q.sub(14.842,-2.424)
 v.box(0,7.593,-3.949,20.997,.385,7.893,frame,M.METAL)
 pane(v,0,20.912,7.793,8.888,17,frame,23,l,.028,0,.073,0xb1ac9d)
 for(let s of [-1,1])q.b.tri(v.p(10.54*s,7.72,0),v.p(10.54*s,8.955,0),v.p(10.54*s,7.722,-7.995),steel,M.METAL,[-s,0,0])
 let p=v.sub(0,.294)
 let t=(z)=>9.139+z*.174
 p.b.quad(p.p(-11.112,t(0),0),p.p(11.112,t(0),0),p.p(11.112,t(-9.106),-9.106),p.p(-11.112,t(-9.106),-9.106),0x777673,M.TIN)
 p.box(0,9.098,0,22.357,.217,.154,steel,M.METAL)
 for(let s of [-1,1])p.beam([s*11.069,9.103,0],[s*11.069,7.521,-9.141],.124,.135,frame,M.METAL)
 if(l)for(let j=0;j<42;j++){
  let x=(j-20.5)*.537
  p.beam([x,9.155,0],[x,7.569,-9.119],.041,.043,frame,M.METAL)
 }
}

function parking(b,l){
 let f=new Frame(b),R=rng(480)
 f.box(487.658,.098,-109.357,30.537,.073,17.879,0x74726e,M.ROAD)
 f.box(487.675,.106,-117.684,30.659,.098,1.429,0xb9ac9d,M.CONCRETE)
 for(let [x,n,s] of [[476.938,3,-1],[489.823,4,-1],[472.615,10,1]]){
  for(let j=0;j<=n;j++){
   let v=f.sub(x+j*2.956,s<0?-113.916:-104.323,s>0?.995:-1.087)
   let c=s<0&&x>480&&j===0?0x3c719f:0xd9d4c7
   v.box(0,.138,0,5.871,.009,.083,c,M.WHITELINE,16)
   if(j<n&&l)v.sub(2.081,-s*1.197).box(0,.189,0,.135,.118,1.572,0xada091,M.CONCRETE)
  }
 }
 let accessible=f.sub(487.976,-113.866,-1.086)
 accessible.box(0,.139,0,5.743,.009,2.921,0x4b74a3,M.ROAD,16)
 if(l){
  for(let i=0;i<8;i++)accessible.box(-2.327+i*.653,.148,-2.671,.094,.012,2.078,0xe4e3d1,M.WHITELINE,16)
  for(let x of [493.571,495.901,498.375,500.741]){
   let v=f.sub(x,-116.547,.478)
   v.box(0,.141,0,1.763,.097,.754,0x584939,M.SOIL)
   for(let i=-1;i<=1;i++)tuft(v,.498*i,.199,0,.517,.778,R.pick([0x697c39,0x877442,0x6c8139]),R)
  }
  f.box(474.149,.119,-117.723,3.333,.073,1.984,0xa9a39c,M.CONCRETE)
  f.box(471.269,1.491,-117.707,2.877,2.783,2.926,0x8d8782,M.METAL)
  for(let i=0;i<12;i++)f.box(471.263,.282+.211*i,-116.194,2.598,.081,.033,0x6a6968,M.METAL)
 }
}
function back(q,l){
 let f=q.sub(14.493,-11.759,pi)
 let openings=[[-8.141,1.946,.614,2.713],[-4.483,1.761,.157,2.637],[2.181,1.595,.612,2.713],[6.083,1.624,.616,2.716],[9.712,1.588,.613,2.713]]
 walls(f,-14.117,13.561,.077,3.556,openings,limestone,M.TILE)
 for(let [x,w,b,t]of openings){
  if(b>.5)sash(f,l,x,w,b,t,tan,fog,2,0,.124,.041,0xb2b2a7)
  else{
   display(f,l,x,w,t,0,w-0.08,'',{trim:frame,wall:warm,d:3.742,cross:2.292,depth:.294,coating:.321})
   f.box(x,2.712,.374,2.389,.126,.901,fog,M.METAL)
   f.box(x+1.661,1.828,.029,.818,.418,.053,deep,M.METAL)
   sign(f,x+1.661,1.821,.077,.669,.126,'WING',fog,'Sans',540,3)
  }
 }
 f.box(14.223,1.728,.011,1.553,3.415,.131,limestone,M.TILE)
 if(!l)return
 let stairs=f.sub(-11.998,1.171)
 for(let j=0;j<19;j++)stairs.box(-2.324+j*.257,.296+.193*j,0,.288,.116,1.176,0x838380,M.METAL)
 for(let s of [-1,1]){
  let v=stairs.sub(0,.565*s)
  for(let y of [.152,1.156])v.beam([-2.466,y+.083,0],[2.528,y+3.832,0],.076,.074,frame,M.METAL)
  for(let j=0;j<6;j++)v.box(-2.342+j*.951,1.003+.714*j,0,.056,1.089,.057,frame,M.METAL)
 }
 stairs.box(2.947,3.744,-.004,1.042,.239,1.284,frame,M.METAL)
 for(let z of [-.532,.542])stairs.box(3.363,1.951,z,.117,3.514,.118,frame,M.METAL)
 stairs.box(2.977,4.352,-.636,1.066,.978,.084,mull,M.METAL)
}
function wingOffice(b,r,l){
 let q=wing(b)
 corner(q,l)
 frontage(q,l)
 frameGlass(q,l)
 clerestory(q,l)
 back(q,l)
 planting(q,l)
 parking(b,l)
}
export const wingLytton={57579:wingOffice}
export function wingBlocks(g,r){
 if(r[0]!==57579)return false
 let q=wing(null)
 g.poly(r[4])
 for(let [x,z] of boxes)g.rect(q,x,z,1.114,1.139)
 for(let [x,z,w] of beds)g.rect(q,x,z,w,.799)
 g.rect(q,21.512,1.34,.726,.198)
 g.rect(q,26.516,-12.947,6.035,1.441)
 g.rect(new Frame(null,471.269,-117.707),0,0,2.821,2.915)
 wingCars(g)
 return true
}
