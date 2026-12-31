// 945 Emerson. A stepped white garage, red plank gates and a lower
// covered passage break up the gap between 941 and the old grocery.
import {emersonRoofs} from '../geo/emersonWalk.js'
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {Frame,edge,inside} from './mesh.js'
import {sign} from './atlas.js'
import {wood,facing,dividedLight} from './porchFrame.js'
import {wall,roof,roofProfile} from './roof.js'
import {course,transomDoor,downspout} from './woodwork.js'
import {cart} from './eastHomeParts.js'
import {bush,pots} from './garden.js'
import {boards,clearBed,sectionalDoor} from './emersonWalkGates.js'

const vanilla=0xeeeadd,pearl=0xe6e4dc,light=0xf6f5ef,shadow=0x37312e
const iron=0x39403f,cedar=0x906342,slate=0x626464,rust=0x9d4439,brass=0xb4864b
const slab=.145
const drive=[
 8.755,656.55,18.136,656.55,18.136,657.747,19.97,657.747,
 19.97,661.114,19.821,661.114,19.821,665.128,8.755,665.019
]
const [,garageRoof]=emersonRoofs[945]
const garageRow={4:emersonRoofs[945][0],9:[0],10:garageRoof}

function garage(b,l){
 const pale=0xe7e6dc
 roof(b,garageRow,l,{color:pale,side:M.CLAP,trim:light,shingles:slate,finish:M.ROOF})
 for(let i=0;i<4;i++){
  const f=facing(b,garageRow,i),w=edge(garageRow[4],i).w
  wall(f,roofProfile(garageRow,i,w),.196,pale,M.CLAP,0x8b857b)
  for(const s of [-1,1])wood(f,s*(w*.5-.056),1.177,.012,.132,2.13,.078,pearl)
  if(i===2){
   sectionalDoor(f,2.517,1.942,l,0xeceae5,pearl,4)
   const top=roofProfile(garageRow,i,w)[1][1]
   for(let s of [-1,1]){
    f.beam([-.005,top-.105,.107],[s*1.574,top-(s===1?.971:1.021),.107],.102,.068,pearl,M.PLANK)
    if(l)f.beam([-.005,top-.189,.044],[s*1.379,top-(s===1?.926:.991),.044],.035,.059,light,M.PLANK)
   }
   if(l===2)for(let y=2.423;y<2.96;y+=.125)
    wood(f,-.012,y,.008,(3.11-y)*3.648,.014,.021,0xd0cfc8)
  }
  if(i===0)dividedLight(f,.152,1.516,1.114,.677,2,2,vanilla,l)
  if(i===1)course(f,0,.004,w,.216,2.137,pale,l)
 }
}

// The pan below the white fascia rises towards the old shop. Its low
// roof is several feet below the adjacent parapet, even at the high end.
function passage(f,l){
 const enamel=0xe8e7da,patina=0x868981
 const stops=[[661.107,2.363],[662.158,2.325],[663.665,2.374],[665.15,2.571]]
 for(let i=1;i<stops.length;i++){
  const [z,y]=stops[i-1],[Z,Y]=stops[i]
  const a=19.679,b=25.671
  f.b.quad(f.p(a,y,z),f.p(a,Y,Z),f.p(b,Y-.032,Z),f.p(b,y-.032,z),patina,M.METAL)
  f.beam([b,Y-.077,Z],[b,y-.077,z],.165,.112,enamel,M.PLANK)
  if(l)for(let v of [0,.5])f.beam([a,y+(Y-y)*v,z+(Z-z)*v],
   [b,y+(Y-y)*v-.032,z+(Z-z)*v],.024,.033,0xb4afa3,M.METAL)
 }
 f.box(22.732,2.169,663.086,5.732,.115,3.941,shadow,M.PLANK)
 // Close off the covered passage at the cottage side too.
 boards(f.sub(25.532,663.111,-pi/2),4.075,2.102,l,0x836046)
 for(let z of [661.185,665.036]){
  wood(f,25.515,1.216,z,.151,2.261,.153,enamel)
 }
}

function plankGate(q,l){
 const paint=0xad3834,dark=0x6e2824
 wood(q,0,1.108,-.071,3.546,1.943,.095,dark)
 for(let [x,w,c,hinge] of [[-1.151,1.117,paint,-1],[.131,1.089,0xa43132,-1],[1.214,1.028,0x962926,1]]){
  const p=q.sub(x,0)
  boards(p,w,1.856,l,c,.113,.191)
  if(l){
   wood(p,0,2.052,-.022,w,.049,.112,tint(c,1.115))
   for(let y of [.435,1.739]){
    p.box(hinge*(w/2-.082),y,.034,.165,.043,.021,iron,M.METAL)
    p.pole(hinge*(w/2-.021),.044,y-.046,.092,.018,iron,M.METAL)
    if(l===2)for(let u of [.055,.119])p.disk(hinge*(w/2-u),y,.046,.014,.014,0x87827b,M.METAL,6)
   }
  }
 }
 // The centre stile is white. The two leaves on its right almost
 // meet at a dark iron latch. Short bars show through above the gate.
 wood(q,-.508,1.142,.014,.155,2.047,.132,pearl)
 for(let x of [-1.787,1.812])wood(q,x,1.274,.012,.153,2.309,.153,vanilla)
 wood(q,0,2.302,-.006,3.746,.395,.252,pearl)
 wood(q,0,2.529,-.024,3.838,.093,.284,light)
 wood(q,.021,2.597,-.042,3.884,.048,.302,0x89897c)
 if(l){
  wood(q,0,2.129,.113,3.722,.057,.112,light)
  for(let i=0;i<13;i++)q.box((i-6)*.258,2.089,-.019,.035,.117,.033,iron,M.METAL)
  for(let x of [-.683,.555]){
   q.box(x,1.09,.036,.059,.174,.02,0x65472d,M.METAL)
   q.ball(x,1.091,.084,.036,brass,M.METAL)
   q.disk(x,1.043,.051,.011,.019,shadow,M.METAL,6)
  }
  q.pipe([.615,.227,.045],[.615,.451,.045],.014,iron,M.METAL)
  q.box(.677,.451,.055,.146,.026,.029,iron,M.METAL)
  q.disk(1.358,2.359,.124,.165,.166,0x302e2c,M.METAL)
  q.beam([1.358,2.361,.127],[1.358,2.436,.317],.057,.062,iron,M.METAL)
  q.pole(1.358,.318,2.309,.126,.112,0x343836,M.METAL,.044,10)
  q.ball(1.358,2.303,.318,.067,0xffd99e,M.GLOW,.044,.067,8)
 }
 sign(q,.011,2.302,.131,.375,.166,'945',0x8e362c,'Sans',710,5)
}

// The pale dish just above the joint is seen nearly in profile.
function dish(q){
 const p=q.sub(0,0,-1.01,2.575)
 const rim=(i,d)=>[.318*cos(i),.251*sin(i)+.212,d-.183*sin(i)]
 const cone=[0,.212,-.077]
 for(let i=0;i<16;i++){
  const a=rim(i*TAU/16,0),b=rim((i+1)*TAU/16,0)
  p.b.tri(p.p(...cone),p.p(...a),p.p(...b),0xe9e7dc,M.METAL)
  p.pipe(a,b,.011,pearl,M.METAL,.011,5,false)
 }
 p.pipe([.006,-.442,-.157],[0,.176,-.141],.031,iron,M.METAL)
 p.box(0,.132,-.105,.101,.114,.112,slate,M.METAL)
 p.pipe([.001,-.034,.164],[0,.173,.401],.016,slate,M.METAL)
 p.pipe([0,.174,.404],[0,.224,.322],.038,iron,M.METAL,.069)
}

function lattice(q,l){
 wood(q,0,.997,-.031,1.202,1.701,.089,0x644630)
 boards(q,1.191,1.689,l,cedar,.125,.157)
 for(let s of [-1,1])wood(q,s*.59,1.143,.027,.11,2.095,.103,0x714a32)
 wood(q,0,2.169,0,1.257,.071,.167,0x573a2a)
 wood(q,0,1.861,.017,1.208,.067,.119,0x755138)
 if(!l)return
 for(let i=-4;i<=4;i++)for(let s of [-1,1]){
  const u=i*.119,x=Math.min(.53,Math.max(-.53,u-.116)),X=Math.min(.53,Math.max(-.53,u+.116))
  q.beam([x,2.007+s*(x-u),s*.015],[X,2.007+s*(X-u),s*.015],.021,.024,0x604134,M.PLANK)
 }
 q.box(.426,1.151,.041,.188,.057,.036,iron,M.METAL)
 q.pole(.39,.068,1.114,.117,.017,0x73634e,M.METAL)
}

function cottage(b,row,l){
 const butter=0xe1d2b7,deep=0x523e34
 roof(b,row,l,{color:butter,side:M.CLAP,trim:pearl,shingles:0x91654a,finish:M.ROOF,chimney:false})
 for(let i=0;i<4;i++){
  const q=facing(b,row,i),w=edge(row[4],i).w
  wall(q,roofProfile(row,i,w),.487,butter,M.CLAP,0xa8886d)
  for(let s of [-1,1])wood(q,s*(w/2-.065),2.126,.019,.13,3.449,.086,pearl)
  wood(q,0,.489,.027,w+.044,.136,.114,pearl)
  if(l&&i===3)course(q,0,.005,w,.516,3.779,butter,l,.159)
  for(let x of i===3?[-3.239,2.461]:[-3.327,0,3.327])
   dividedLight(q,x,2.129,i===3?1.881:1.132,1.597,i===3?2:1,2,pearl,i===3?l:Math.min(1,l))
  if(i===3){
   transomDoor(q.sub(-.631,0),.024,.519,deep,vanilla,l,3)
   for(let j=0;j<3;j++)q.box(-.631,.216+j*.125,.453-j*.139,1.589,.142,.886-j*.273,0xc9b293,M.CONCRETE)
   downspout(q,4.671,.041,3.701,pearl,l,.279)
  }
 }
 const f=new Frame(b,35.03,665.25)
 f.box(0,6.835,0,.568,1.236,.409,0x9d644b,M.BRICK)
 f.box(0,7.419,0,.649,.087,.468,0x9c725b,M.BRICK)
 f.box(0,7.486,0,.727,.078,.524,0xb79277,M.STONE)
 f.pole(.05,-.024,7.509,.248,.137,iron,M.METAL,.128,10)
 f.pole(.05,-.024,7.748,.122,.201,slate,M.METAL,.081,10)
 if(l){
  f.box(0,7.347,0,.608,.062,.441,0x925645,M.BRICK)
  for(let i=0;i<3;i++)f.pole(.05,-.024,7.577+.059*i,.018,.145,0x80746c,M.METAL,.145,10)
  // The two much smaller vents either side of the chimney.
  for(let [x,z,y] of [[-.641,-1.655,6.283],[1.123,1.928,5.81]]){
   f.pole(x,z,y-.54,.937,.058,slate,M.METAL)
   f.pole(x,z,y+.376,.093,.104,iron,M.METAL,.067,7)
  }
 }
}

function approach(f,l,nav){
 // The concrete continues across the full width at the sidewalk.
 // Old automatic shrub returns here correspond to two parked cars.
 const carts=[[18.955,658.613,1.611,0x384038],[18.731,664.019,1.009,0x353936],[10.865,657.107,2.847,0x315d8c]]
 if(nav){
  nav.drives.push({id:51622,f:new Frame(null,5.442,662.112,pi/2),drive:[0,0,3.001],ds:0})
  for(const [x,z,a] of carts)nav.rect(f.sub(x,z,a),0,0,.661,.702,.035)
  nav.wall(13.146,664.815,18.113,664.879,.264)
  nav.wall(18.136,656.566,18.136,657.812,.067)
  nav.wall(18.136,657.779,19.86,657.96,.066)
  nav.wall(19.737,661.068,19.737,665.13,.107)
  return
 }
 // The centre expansion joint lines up with the right garage jamb.
 f.b.poly([drive],slab,0xbeb4a3,M.CONCRETE,1,13.221)
 lattice(f.sub(18.136,657.185,pi/2),l)
 boards(f.sub(19.011,657.865,pi+.096),1.771,1.943,l,0x86543a)
 for(let [x,z,a,c] of carts)cart(f.sub(x,z,a),l,c)
 if(!l)return
 const r=rng(51622)
 for(let i=0;i<8;i++){
  const x=13.526+i*.61,h=r.b(.521,.845)
  if(i%3)pots(f,x,664.787,r,l,r.b(.536,.774),i%2?0xe69374:0xdeccc3,slab)
  else{
   f.box(x,.256,664.764,.543,.236,.421,0x9e674d,M.STONE)
   f.flat(x,.376,664.764,.496,.356,0x513825,M.SOIL)
   bush(f,x,.311,664.756,.354,h,0x435a32,r,l,i===3?0xebbf77:0xb84c3a)
  }
 }
 // Narrow planting on the cottage side. Leave the few steps from
 // the back of the gate to the cottage clear.
 for(let [x,z] of [[27.892,660.119],[27.645,659.248],[27.35,667.099],[27.708,668.285],[27.408,669.658]])
  bush(f,x,.14,z,r.b(.583,.817),r.b(.804,1.315),r.pick([0x3e582a,0x5e6b36,0x61723f]),r,l)
}

export const emerson945={
 id:51622,
 prepare(data){clearBed(data,8.706,656.458,28.978,665.147)},
 extent:[8.755,656.55,19.971,665.128],
 grade:(x,z)=>inside(x,z,drive)?slab:null,
 draw(b,row,l){
  const f=new Frame(b)
  cottage(b,row,l)
  garage(b,l)
  passage(f,l)
  plankGate(f.sub(19.737,662.848,pi/2),l)
  boards(f.sub(19.837,664.902,pi/2),.473,1.981,l,0x87664a)
  if(l)dish(f.sub(20.138,661.268,pi/2))
  approach(f,l,null)
 },
 walls(g,row){
  g.poly(row[4])
  g.rect(facing(null,row),-.631,.427,1.598,.903,.043)
  g.poly(garageRow[4])
  approach(new Frame(null),0,g)
 }
}
