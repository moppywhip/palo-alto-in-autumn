// 505 South California. Two cash machines beneath the folded red fascia
// face California. The lower, open ribbon on the west leads to the lot.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {room,glazing,entry} from './display.js'
import {apron,ash,site,solids} from './calAshPlan.js'
import {ink,sash,shutter,service,units} from './calAshMasonry.js'
import {station,teller,panels,planter,bench} from './calYaleDesk.js'
import {southbound} from './calYaleTransit.js'
import {tarmac,earth,lot,row,access,stripedLot,arrow,hedge,bed,lip} from './calYaleLots.js'

const brick=0x9c6654,steel=0x695f59,bronze=0x433d38,travertine=0xe4dbce,warm=0xe3d2ad,stainless=0xb6b5aa
const wine=0x781d26,red=0xad2529,paper=0xfbefe1,gold=0xffcd74
const x=-239.773,X=-215.476,z=13.314,Z=46.381,center=(x+X)*.5,mid=(z+Z)*.5,W=X-x,D=Z-z
const west=-239.582,east=-216.788,north=14.516,south=46.265
const pavement=apron()
pavement.slab(west,east,north,south,0xcab7a6,M.TERRAZZO,.163)
pavement.slab(-243.183,-218.296,9.416,14.625,0xbaad97,M.CONCRETE,.157)
pavement.slab(-243.756,-239.046,14.512,46.306,0xb8a991,M.CONCRETE,.153)
pavement.slab(-218.299,-215.14,12.327,46.354,0xbfb39f,M.CONCRETE,.159)
pavement.slab(-219.629,-216.832,9.218,12.334,0xb5a994,M.CONCRETE,.153)
pavement.slab(-221.341,-219.629,9.472,12.345,0xbcb09c,M.CONCRETE,.153)
bed(pavement,-224.322,-221.317,12.025,14.442)
bed(pavement,-235.931,-232.335,9.526,10.953)
bed(pavement,-240.991,-238.272,10.594,12.269)
bed(pavement,-243.511,-241.886,26.536,38.261)
bed(pavement,-216.733,-215.328,37.842,45.532)
bed(pavement,-216.726,-215.948,20.537,37.816)
const lotCars=lot(
 row(-273.643,14.927,3.871,0,-2.335,[[1,0],[3,9]],5.079),
 row(-260.973,14.928,2.876,0,-1.991,[[2,11],[8,1]],5.108),
 row(-281.921,25.848,3.457,0,2.348,[0,0,[1,18],0,[2,5],0,[0,1],[10,7]],5.187,false),
 row(-283.426,31.008,3.462,0,-.754,[[4,8],0,[3,5],0,[3,1],[5,14],0,[11,3],[10,0]],5.22),
 row(-285.614,42.293,3.467,0,.816,[[0,7],0,[2,2],0,0,[1,18],0,[0,4],0,[6,9]],5.11)
)
pavement.slab(-291.949,-243.334,10.742,46.761,0x64605c,M.ROAD,tarmac)
pavement.slab(-252.474,-243.03,8.811,11.227,0x696460,M.ROAD,tarmac+.002)
pavement.put(ash(null),[-251.222,8.309,-245.013,8.344,-244.861,9.412,
 -251.528,9.412],.149,0xafa28c,M.CONCRETE)
bed(pavement,-287.775,-276.769,9.207,16.117)
bed(pavement,-266.528,-263.232,9.244,16.712)
bed(pavement,-255.891,-251.164,9.213,16.416)
bed(pavement,-253.117,-250.403,25.668,32.471)
bed(pavement,-251.461,-244.278,38.353,48.159)
bed(pavement,-291.733,-289.367,17.122,44.678)
bed(pavement,-245.002,-241.812,9.158,11.863)
bed(pavement,-244.502,-242.798,12.091,16.024)
function park(f,l,g){
 southbound(f,l,g)
 const strips=[
  [-223.945,13.72,-221.819,13.62,1.026,1.029],
  [-235.42,10.243,-232.957,10.215,.963,.566,0xd4be73],
  [-240.441,11.387,-238.865,11.399,.985,.644],
  [-242.729,27.086,-242.676,37.651,.977,.574],
  [-216.113,38.216,-216.029,44.907,.864,.536],
  [-216.297,20.835,-216.308,37.525,.695,.724],
  [-287.031,14.693,-277.541,14.836,1.623,.842],
  [-265.017,10.597,-265.163,15.788,1.371,.816],
  [-254.322,10.24,-252.177,15.181,1.445,.969],
  [-251.759,26.263,-251.932,31.526,1.377,.897],
  [-250.167,39.79,-245.644,44.695,2.435,.939],
  [-290.486,18.293,-290.566,43.217,1.545,.881],
  [-243.618,10.473,-243.595,15.556,1.226,.819]
 ]
 for(let [x,z,X,Z,w,h,c]of strips)hedge(f,g,l,x,z,X,Z,w,h,earth,c)
 for(let edge of [[-244.99,9.164,-244.708,16.136],[-244.577,16.056,-243.088,16.119],
  [-251.172,9.187,-251.192,16.465],[-255.901,16.452,-251.181,16.463],
  [-266.542,16.711,-263.22,16.765],[-287.74,16.139,-276.762,16.132],
  [-289.341,17.126,-289.336,44.725],[-285.416,44.927,-251.459,44.93],
  [-251.422,44.952,-251.446,38.377],[-251.434,38.384,-244.292,38.375],
  [-253.13,25.667,-250.413,25.647],[-250.381,25.66,-250.411,32.484],
  [-250.395,32.461,-253.126,32.452],[-253.129,32.48,-253.14,25.675],
  [-243.524,26.575,-243.51,38.236],[-235.925,10.954,-232.331,10.955],
  [-224.355,12.017,-221.344,12.027],[-215.286,37.831,-215.296,45.554],
  [-215.94,20.532,-215.962,37.867]])lip(f,g,l,...edge)
 if(g){lotCars.block(g);return}
 lotCars.mark(f,l)
 if(!l)return
 for(let [x,z,a]of [[-246.633,18.113,pi/2],[-247.711,33.232,-pi/2],[-249.155,20.692,2.351],[-273.242,20.879,pi],
  [-286.783,26.847,pi/2],[-268.707,36.911,0],[-249.373,12.595,-pi/2]])arrow(f.sub(x,z,a))
 const left=f.sub(-244.86,18.628,0)
 stripedLot(left,l,2.961,.982)
 access(f.sub(-244.968,20.992))
 stripedLot(f.sub(-244.911,23.247),l,2.914,1.44)
 for(let u of [19.351,22.451])f.flat(-244.942,tarmac+.008,u,3.1,.083,0xe7dfd1,M.WHITELINE)
 f.flat(-266.153,tarmac+.003,28.512,31.885,.074,0xdfd6c7,M.WHITELINE)
}
function atm(q,l){
 q.box(0,1.487,.034,1.062,1.981,.142,0xb99a67,M.METAL,63)
 q.box(0,1.667,.116,.961,1.461,.048,0x292525,M.METAL,63)
 q.front(0,2.151,.143,.917,.473,red,M.MATTE)
 if(!l)return
 sign(q,0,2.222,.15,.827,.153,'WELLS',gold,'Serif',730,4)
 sign(q,0,2.066,.151,.831,.151,'FARGO',gold,'Serif',730,2)
 q.box(-.087,1.609,.151,.687,.456,.089,ink,M.METAL,63)
 q.front(-.087,1.608,.2,.587,.367,0x432724,M.GLOW)
 q.box(.337,1.611,.19,.135,.068,.098,stainless,M.METAL,63)
 q.front(.338,1.613,.24,.087,.018,0x75bf71,M.GLOW)
 q.box(-.085,1.318,.211,.693,.059,.208,stainless,M.METAL,63)
 q.box(.018,1.096,.156,.763,.063,.097,sash,M.METAL,63)
 q.front(.021,1.096,.211,.647,.031,0x100f0e,M.MATTE)
 if(l===2){
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)q.box(-.134+i*.042,1.35,.173+j*.042,.035,.013,.035,0x59544b,M.METAL,31)
  q.pole(0,.187,1.855,.038,.028,ink,M.METAL,.025,5,false)
  q.front(0,1.625,.205,.171,.115,red,M.MATTE)
  q.front(.015,1.551,.206,.357,.009,paper,M.MATTE)
 }
}
function bankSign(q,l){
 q.box(0,3.571,.016,2.456,2.036,.178,wine,M.METAL)
 const side=q.sub(0,.109)
 for(let [i,t]of ['WELLS','FARGO'].entries()){
  if(l)sign(side,.019,3.883-i*.59,.007,2.124,.661,t,0x35121b,'Serif',760,1,false,true)
  sign(side,0,3.931-i*.59,.041,2.124,.661,t,gold,'Serif',760,1,false,true)
 }
 if(l){
  q.box(0,2.435,.063,.381,.111,.274,bronze,M.METAL,63)
  q.box(0,2.378,.096,.347,.029,.162,warm,M.GLOW,47)
 }
}
function redWall(q,l,a,b){
 const w=b-a,p=q.sub((a+b)*.5,0)
 p.box(0,1.396,-.092,w,2.634,.184,travertine,M.TRAVERTINE,29)
 p.box(0,3.856,.057,w,2.334,.261,wine,M.METAL,45)
 const spacing=w/4
 if(l){
  for(let i=-2;i<=2;i++)p.front(i*spacing,1.399,.003,.018,2.57,0x928873,M.STONE)
  for(let i=0;i<37;i++){
   const x=w*((i+.5)/37-.5)
   p.box(x,3.849,.196,.024,2.287,.021,0x91333c,M.METAL,13)
  }
 }
 for(let x of [a+1.385,b-2.972]){
  atm(q.sub(x,.017),l)
  q.box(x,2.686,.189,.388,.093,.286,bronze,M.METAL,63)
  q.box(x,2.629,.213,.34,.024,.211,0xfce7bd,M.GLOW,47)
 }
}
const top=5.073
function eaves(f,l){
 const q=f.sub(center,mid),w=W/2,d=D/2
 q.box(0,5.166,0,W,.214,D,warm,M.CONCRETE,47)
 q.box(0,5.313,0,W+.043,.168,D+.044,steel,M.METAL,47)
 // The low ridge runs parallel to El Camino.
 const p=(x,z,h)=>q.p(x,h,z)
 const a=p(0,-d+2.832,5.815),b=p(0,d-2.563,5.822)
 const slope=0xa8a297
 for(let s of [-1,1]){
  const t=p(s*w,-d,5.399),u=p(s*w,d,5.399)
  if(s===1)q.b.quad(a,b,u,t,slope,M.ROOF)
  else q.b.quad(t,u,b,a,slope,M.ROOF)
 }
 q.b.tri(p(-w,-d,5.399),a,p(w,-d,5.399),slope,M.ROOF)
 q.b.tri(p(w,d,5.399),b,p(-w,d,5.399),slope,M.ROOF)
 f.box(-231.887,6.305,41.174,15.494,2.094,10.213,0xb5a891,M.STUCCO,31)
 f.box(-231.872,7.319,41.187,15.655,.153,10.268,steel,M.METAL,31)
 f.box(-234.439,7.877,42.449,9.786,1.048,7.556,0xaaa092,M.STUCCO,31)
 f.flat(-234.441,8.413,42.461,9.517,7.27,0x625e54,M.ROOF)
 units(f,l,8.396,[[-237.434,42.616,2.615,2.812,.343],[-233.159,41.277,2.124,1.849,.279]])
 if(!l)return
 for(let i=0;i<10;i++){
  const y=5.407
  f.box(-239.191+i*2.459,y,13.437,.474,.143,.223,0x8f8b81,M.METAL,31)
 }
 for(let i=0;i<14;i++)q.box(w-.647,5.046,-d+1.412+i*2.298,.207,.045,.209,warm,M.GLOW,47)
}
function vertical(q,x,h=top,w=.099,d=.231,c=bronze){
 q.box(x,(h+.119)*.5,.023,w,h-.119,d,c,M.METAL,13)
}
// Glazing wraps the brick corner. A short bronze transom spans the
// doorway, while the upper lights continue across the full banking hall.
function entrance(q,l,u,v,x){
 const n=q.sub(0,-.073),w=v-u
 const pane=(a,b)=>{
  const x=(a+b)*.5
  if(l){
   glazing(n,x,b-a,.316,top,Math.max(1,Math.round((b-a)/1.726)),stainless,l,0,4.117,.054,.529)
   n.box(x,2.456,.062,b-a,.093,.128,stainless,M.METAL,47)
   n.box(x,.821,.082,b-a,.071,.127,stainless,M.METAL,47)
  }else n.front(x,2.591,0,b-a,4.97,0x435256,M.WINDOW)
  n.box(x,.164,0,b-a,.331,.169,steel,M.STONE,29)
 }
 pane(u,x-1.123)
 pane(x+1.123,v)
 if(l){
  entry(n,x,0,2.157,top,stainless,l,'',true,2.466,.165,true)
  n.box(x,4.117,0,2.192,.079,.131,stainless,M.METAL,47)
  n.front(x+1.67,1.36,.106,.714,.987,wine,M.MATTE)
  for(let i=0;i<8;i++)n.front(x+1.669,1.691-i*.081,.11,.563-.076*(i%3),.024,0xffedd0,M.MATTE)
 }else n.front(x,2.602,-.012,2.245,4.955,0x445358,M.WINDOW)
 for(let X of [x-1.101,x+1.102,u,v])vertical(n,X,top,.099,.176,stainless)
 q.box((u+v)/2,.16,.294,w+.055,.032,.587,0xc1b5a1,M.TERRAZZO,31)
}
function lobby(q,l){
 if(!l)return
 const t=4.976
 room(q,7.318,t,7.065,travertine,0x9f927f,0xe8e2d4,.166)
 for(let z of [-.887,-3.239,-5.842])panels(q,l,0,z,2.366,3,t-.112)
 q.front(.414,2.085,-7.038,5.585,3.189,0xd2ad78,M.PLANK)
 q.front(.266,2.447,-7.018,4.35,.95,wine,M.MATTE)
 sign(q,.283,2.459,-7.011,3.98,.679,'WELLS FARGO',gold,'Serif',730,2)
 teller(q.sub(.083,-4.524),l,5.458,0xa7744c,0xece6d9)
 for(let x of [-3.099,3.086])planter(q.sub(x,-1.474),l,0xa89b82)
 bench(q.sub(-2.936,-2.788,-pi/2),l,wine)
}
function california(f,l){
 const q=f.sub(center,north,pi)
 const a=center-east,b=center-west
 q.box(-6.044,2.54,-.086,6.904,5.118,.277,brick,M.BRICK,29)
 bankSign(q.sub(-7.226,.069),l)
 redWall(q,l,4.734,b)
 entrance(q,l,-2.609,4.721,2.064)
 lobby(q.sub(1.062,-.279),l)
 for(let x of [a,-9.485,-2.594,4.696,b])vertical(q,x,top,.194,.246,bronze)
 const corner=q.sub((a-9.479)/2,-.053)
 if(l)glazing(corner,0,-9.477-a,.177,top,1,steel,l,0,4.116,.053,.513)
 else corner.front(0,2.626,.033,-9.466-a,4.922,0x4e5e5b,M.WINDOW)
 if(l){
  q.front(-4.016,2.321,.087,.924,.796,0x473c2f,M.METAL)
  q.front(-4.017,2.219,.089,.753,.049,0xd7c7a7,M.METAL)
  sign(q,-4.014,2.446,.106,.661,.287,'505',warm,'Serif',630,5)
 }
}
function camino(f,l){
 const q=f.sub(east,south,-pi/2),len=south-north
 const breakAt=4.557,spacing=(len-breakAt)/8
 q.box(breakAt/2,2.535,-.119,breakAt,5.093,.285,0xa77159,M.BRICK,13)
 bankSign(q.sub(2.208,.041),l)
 if(l){
  q.front(1.758,1.519,.038,.695,.506,steel,M.METAL)
  q.front(1.765,1.691,.041,.671,.077,warm,M.MATTE)
  q.front(1.765,1.509,.041,.317,.169,steel,M.METAL)
  q.front(1.787,1.509,.044,.661,.013,ink,M.MATTE)
 }
 // Eight paired bays. Roller shades cover the upper third of the glass.
 const height=1.491
 for(let i=0;i<8;i++){
  const x=breakAt+(i+.5)*spacing
  const shade=[1.642,1.789,1.341,1.807,1.277,1.195,1.181,1.251][i]
  const sill=i===7?.172:height
  if(i<7){
   q.box(x,.745,-.136,spacing,1.451,.237,0xb4a998,M.STUCCO,13)
   q.box(x,1.457,-.037,spacing,.086,.248,warm,M.LIMESTONE,45)
  }
  if(l){
   glazing(q,x,spacing-.123,sill,top,2,stainless,l,-.088,4.062,.055,.652)
   q.front(x,top-shade/2,-.219,spacing-.165,shade,i%3?0xada894:0xc2bba6,M.BLINDS)
   q.box(x,top-shade,-.189,spacing-.158,.04,.052,stainless,M.METAL,13)
   if(i===1||i===5){
    const r=q.sub(x+.826,-.173)
    r.front(0,2.017,.013,1.061,.789,wine,M.MATTE)
    r.front(0,1.954,.019,.781,.034,paper,M.MATTE)
    r.front(0,1.793,.019,.868,.013,gold,M.MATTE)
    sign(r,0,2.197,.019,.814,.117,'WELLS FARGO',paper,'Serif',740,0)
    sign(r,0,2.046,.019,.736,.073,'CALIFORNIA AVENUE',paper,'Sans',570,2)
   }
  }else q.front(x,(top+sill)/2,-.081,spacing,top-sill,0x52606a,M.WINDOW)
  vertical(q,x-spacing/2,top,.217,.473,bronze)
 }
 vertical(q,len,top,.201,.338,bronze)
 if(!l)return
 for(let i=0;i<4;i++){
  const u=q.sub(breakAt+(2*i+1)*spacing,-.306),w=2*spacing
  const depth=i===3?3.852:6.372
  room(u,w-.041,5.023,depth,0xcac6b7,0x756d64,0xdad6ce,.162)
  panels(u,l,0,-1.144,w/3,3,4.887)
  if(i===3){
   bench(u.sub(.056,-1.434,pi),l,wine)
   planter(u.sub(-2.556,-1.587),l,warm)
  }else{
   panels(u,l,0,-4.547,w/3,3,4.857)
   for(let x of [-1.825,1.418]){
    station(u.sub(x,-3.187,x*.093+pi),l,1.937,0x4b3735)
    u.box(x-.097,1.387,-5.435,2.751,2.519,.093,0xb5aca1,M.FABRIC,29)
    u.box(x-.079,2.197,-5.377,.894,.448,.068,sash,M.METAL,31)
    u.front(x-.073,2.194,-5.338,.823,.386,i%2?0x835b43:0x4d737f,M.MATTE)
   }
   planter(u.sub(2.427,-1.628),l,0x857866)
  }
 }
}
function parkingFace(f,l){
 const q=f.sub(west,north,pi/2),len=south-north
 q.box(0,2.553,-.108,.357,5.195,.226,brick,M.BRICK,13)
 q.box(13.436,2.556,-.119,7.316,5.177,.308,brick,M.BRICK,13)
 q.box(28.168,2.556,-.119,7.232,5.173,.308,brick,M.BRICK,13)
 q.box(5.333,4.131,-.119,9.523,1.888,.262,travertine,M.STUCCO,13)
 q.box(20.81,4.176,-.119,7.627,1.827,.262,travertine,M.STUCCO,13)
 const door=q.sub(0,0)
 entrance(door,l,.207,9.826,5.871)
 lobby(q.sub(5.872,-.213),l)
 if(l){
  service(q,l,27.851,.067,bronze,1.126,2.351)
  shutter(q,l,29.416,1.786,.054,1.48,.97,steel)
  glazing(q,20.835,7.59,.298,3.291,5,bronze,l,0,2.556,.059,.463)
  room(q.sub(20.796,-.247),7.547,3.216,4.75,0xb5ab9f,0x908678,warm)
  for(let x of [18.764,21.955])station(q.sub(x,-2.297),l,1.726,steel)
 }else q.front(20.843,1.79,0,7.561,3.081,0x434c54,M.WINDOW)
 for(let x of [0,9.814,17.059,24.571,len])vertical(q,x,top,.204,.298,steel)
 q.box((len+3.631)/2,3.323,1.383,len-3.58,.169,2.962,0xdecfb1,M.CONCRETE,63)
 q.box((len+3.621)/2,3.399,2.84,len-3.536,.191,.141,steel,M.METAL,31)
 for(let u of [3.941,10.458,17.263,24.234,len-.174]){
  q.box(u,1.743,2.461,.204,3.179,.237,bronze,M.METAL,15)
  if(l){
   q.box(u,3.156,1.411,.166,.186,2.829,steel,M.METAL,47)
   q.box(u,.257,2.461,.301,.226,.331,0x8b8171,M.STONE,31)
  }
 }
 const p=f.sub(west,south)
 p.box((east-west)*.5,2.613,-.116,east-west,5.114,.248,brick,M.BRICK,13)
 if(l){
  service(p,l,5.381,.059,steel,1.24)
  service(p,l,6.754,.058,steel,1.239)
  for(let x of [1.447,14.882,16.688])shutter(p,l,x,2.891,.029,1.602,1.724,steel)
 }
}
function draw(f,l){
 eaves(f,l)
 california(f,l)
 camino(f,l)
 parkingFace(f,l)
 park(f,l)
}
function walls(f,g){
 solids(g,f,[[west,east,north,south]])
 for(let u of [3.941,10.458,17.263,24.234,south-north-.174])g.rect(f,west-2.461,north+u,.237,.204,.057)
 park(f,0,g)
}
export const wells={...site(67574,draw,walls,pavement),extra:lotCars.add}
