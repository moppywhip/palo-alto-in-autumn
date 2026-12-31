// 290 Lowell. County imagery and the January and April 2025
// street views show framing, weather barrier and staging, in place
// of the earlier house measured by the 2020 lidar survey.
import {M,tint,rng,pi} from './palette.js'
import {sign,labelUV} from './atlas.js'
import {E,N,S,W,both,rect,gableX,ridge,shed} from './bryantNeighborsRoof.js'
import {strip,loam,row} from './bryantNeighborsYard.js'
import {bunch,sedge} from './bryantNeighborsGrass.js'
import {property} from './bryantRinconadaYard.js'
import {cart} from './eastHomeParts.js'
import {verge} from './bryantRinconadaLowell.js'

const blue=0x305194,ash=0x75796e,silver=0xb9b9aa,pine=0xbb8960,canvas=0x293e36
const paint={color:blue,material:M.FABRIC,roof:0xabaaa0,trim:pine,finish:M.TIN,skirt:.312,foundation:0x797668}

// Galvanized fencing with return legs, diagonal diamond mesh
// and a dark green scrim attached inside the site.
function screen(q,l,w,cover,segments=Math.ceil(w/3.148)){
 const y=.146,H=1.954,h=H-y
 for(let i=0;i<=segments;i++){
  const x=(w-.056)*(i/segments-.5)
  q.box(x,(H+y)/2,0,.049,h,.049,silver,M.METAL,31)
  if(l){
   q.box(x,.174,-.034,.144,.078,.412,0x796f57,M.STONE,31)
   if(l===2)for(const v of [.513,1.739])q.box(x,v,.008,.079,.071,.054,ash,M.METAL,31)
  }
 }
 for(const v of [y+.035,H-.038])q.box(0,v,-.013,w,.041,.035,silver,M.METAL)
 if(cover){
  q.box(0,1.033,-.061,w-.015,1.723,.028,canvas,M.FABRIC,3)
  if(l)for(let i=1;i<segments;i++){
   const u=w*(i/segments-.5)
   q.front(u,1.024,-.042,.019,1.659,0x48584a,M.FABRIC)
  }
 }
 // One folded hem between each pair of posts, with a little
 // exposed olive fabric where the screen wrinkles near the bottom.
 if(l&&cover)for(let j=0;j<segments;j++){
  const a=w*(j/segments-.5),r=w/segments
  const p=(t,y)=>q.p(a+t*r,y,-.039+.027*Math.sin(t*pi))
  const drop=.108+Math.sin(a*3.36)*.047
  q.b.tri(p(.04,.271),p(.956,.26),p(.44,.297+drop),0x394b41,M.FABRIC)
  q.b.tri(p(.08,.235),p(.961,.252),p(.42,.259+drop),0x2b3d37,M.FABRIC)
  if(l===2)for(const t of [.09,.33,.67,.91])q.front(a+t*r,H-.031,.016,.016,.079,0x43453d,M.IRON)
 }
 const uv=[64,0,64+w/2.069,h/2.061]
 q.front(0,(H+y)/2,0,w,h,0xa7aca6,M.FENCE,uv)
 if(!cover)q.sub(0,-.024,N).front(0,(H+y)/2,0,w,h,0xa7aca6,M.FENCE,uv)
}

// Staging is open on the back to show the blue sheathing. Each
// continuous run has an inner and outer line of standards, walk
// planks at both levels, and bracing at the ends of each bay.
function scaffold(q,l,w,n,H=7.055){
 const deck=[2.471,4.716],t=0x756447,platform=.924
 for(let j=0;j<=n;j++){
  const x=(w-.072)*(j/n-.5)
  for(const k of [.146,platform]){
   q.box(x,(.157+H)/2,k,.04,H-.157,.04,ash,M.IRON,31)
   if(l){
    q.box(x,.159,k,.159,.065,.136,0x7a644e,M.PLANK,31)
    if(l===2)for(const y of deck)q.box(x,y-.083,k,.081,.097,.073,0x64534a,M.IRON,31)
   }
  }
  for(const y of deck)q.box(x,y-.078,.542,.061,.058,1.023,ash,M.IRON)
 }
 for(const y of deck){
  q.box(0,y,.526,w+.076,.081,.793,t,M.PLANK)
  q.box(0,y+1.031,platform,.03+w,.043,.044,ash,M.IRON,31)
  if(!l)continue
  q.box(0,y+.538,platform,.03+w,.029,.03,ash,M.IRON,31)
  q.box(0,y+.072,platform-.061,w,.105,.048,0x866547,M.PLANK,31)
  if(l===2)for(const k of [.332,.517,.714])q.flat(0,y+.043,k,w,.017,0x3d382e,M.PLANK)
 }
 for(let j=0;j<n;j++){
  const a=(w-.072)*(j/n-.5),b=a+(w-.072)/n
  for(const y of [.192,2.477,4.729]){
   const t=Math.min(y+2.089,H-.038)
   const reverse=(j%2===0)!==(y===2.477)
   q.beam([reverse?a:b,y,.958],[reverse?b:a,t,.958],.034,.032,silver,M.METAL)
   if(l&&y<4.672)q.beam([reverse?b:a,y,.996],[reverse?a:b,t,.996],.029,.032,ash,M.METAL)
  }
 }
}
function barrier(q,l){
 q.box(0,.171,0,.367,.074,.359,0x45423b,M.PLA,31)
 q.pole(0,0,.207,.913,.092,0xe6541d,M.PLA,.057,l?8:5,true)
 for(const t of [.647,.883]){
  const w=.094-.038*(t-.207)
  q.pole(0,0,t,.112,w,0xf6e9d5,M.MATTE,w-.004,l?8:5,false)
 }
}
function card(q,l,x,y,w=.266,h=.349){
 q.box(x,y,.054,w,h,.013,0xddd9c8,M.PLA,29)
 if(!l)return
 q.front(x,y+h*.27,.064,w*.755,h*.163,0x76463e,M.MATTE)
 for(let i=0;i<3;i++)q.front(x,y+h*(.066-.136*i),.067,w*(.739-i*.151),.013,0x666559,M.MATTE)
}
function wallOpening(q,l,x,y,w,h,c=0x272f33){
 const t=tint(blue,.637)
 q.front(x,y,.016,w+.166,h+.211,t,M.FABRIC)
 q.front(x,y,.024,w,h,c,M.MATTE)
 for(const s of both){
  q.box(x+s*(w+.059)/2,y,.067,.062,h+.086,.089,pine,M.PLANK,31)
  q.box(x,y+s*(h+.062)/2,.068,w+.151,.061,.113,0xb79877,M.PLANK,31)
 }
 if(l){
  q.front(x,y-h/2-.094,.039,w+.208,.071,0x48618b,M.FABRIC)
  if(w>1.563)q.box(x,y,.073,.049,h,.081,ash,M.METAL)
 }
}
function awning(q,l,w,d){
 const tar=0x9daebd
 q.box(0,1.731,d/2,w,3.156,d,tar,M.FABRIC,15)
 const skin={...paint,roof:0xc2cdd2,color:tar,trim:0xc2beb8,finish:M.FABRIC}
 ridge(q,l,skin,w/2+.095,-.148,d+.083,3.281,3.979,0,d)
 for(const s of both)q.box(s*(w-.051)/2,1.833,d+.049,.048,3.334,.04,silver,M.METAL,31)
 for(let j=0;j<4;j++)q.front((j/3-.5)*w*.949,1.634,d+.025,.054,2.874,0xbfc3cd,M.FABRIC)
 q.front(.658,1.228,d+.069,1.022,2.137,0x26333a,M.FABRIC)
}

// The footprint steps in on both sides of the connecting roof.
// The southern projection has its own much lower overhang.
const plan=[
 141.745,1699.614,141.745,1707.584,142.872,1707.584,142.872,1715.94,
 141.576,1715.94,141.576,1724.039,152.274,1724.039,152.274,1722.259,
 153.107,1722.259,153.107,1715.94,151.792,1715.94,151.792,1707.604,153.858,1707.604,153.858,1699.614]
const heights=[6.547,6.513,6.649,6.458,6.487,6.519,6.553,6.673,6.463,6.49,5.823,6.522,6.541,6.493]
function decks(f,l){
 for(const [x,X,z,Z,y]of [[141.745,153.858,1699.614,1707.592,6.53],[141.576,153.107,1715.94,1724.039,6.496]]){
  const v=(z+Z)/2,span=(Z-z)/2+.461
  const stage={...paint,spring:y-.084,inset:.415}
  gableX(f,l,stage,x-.752,z-.461,X+.838,Z+.461,y,8.018,x,X)
  if(!l)continue
  // The exposed porch-and-rake tails are regular, with a darker
  // strip where the waterproof layer stops short of the edge.
  for(const s of both){
   const a=s>0?X:x
   for(let j=0;j<7;j++){
    const d=(j+.374)*span/7
    f.box(a+s*.388,y+(1-d/span)*(8.018-y)-.219,v+d,.779,.142,.083,pine,M.PLANK)
    f.box(a+s*.388,y+(1-d/span)*(8.018-y)-.216,v-d,.779,.142,.083,pine,M.PLANK)
   }
   for(let i=0;i<20;i++){
    const u=x+(i+.155)*(X-x)/20
    f.beam([u,y-.186,v+s*(span-.024)],[u,y+.042,v+s*(span-.666)],.118,.083,pine,M.PLANK)
   }
  }
 }
 const q=f.sub(147.197,1711.676,E)
 shed(f.sub(152.137,1711.677,E),l,{...paint,roof:0x5e7cac,finish:M.FABRIC},9.642,9.684,5.792,6.726)
 for(let j=0;j<3;j++){
  const u=(j-1)*1.518
  q.beam([u,5.871,4.782],[u,6.254,.079],.091,.103,pine,M.PLANK)
 }
 for(const [z,a] of [[1707.599,S],[1715.924,N]]){
  const q=f.sub(147.326,z,a)
  const d=a===S?1:-1
  q.b.quad(q.p(-4.477,6.174+.44*d,0),q.p(4.477,6.174-.44*d,0),
   q.p(4.477,6.691,0),q.p(-4.477,6.691,0),blue,M.FABRIC)
 }
}

function sheathing(q,l,w,y=6.489){
 // Roll laps on the waterproof wrap and the pale diagonal marks
 // across the exposed material. These remain below the window trims.
 const n=Math.round(w/1.176)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  q.front(x,(y+.321)/2,.002,w/n-.024,y-.321,tint(blue,j%2?.979:1.083),M.FABRIC)
 }
 if(!l)return
 for(let h=1.019;h<y-.103;h+=1.085){
  q.front(0,h,.005,w-.012,.022,0x253f76,M.FABRIC)
  if(l===2)for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5)+.084*Math.sin(h*5.762)
   q.b.quad(q.p(x-.207,h-.331,.011),q.p(x+.159,h-.092,.011),q.p(x+.122,h-.045,.011),q.p(x-.248,h-.286,.011),0x6385b1,M.FABRIC)
  }
 }
}
function elevations(f,l){
 const front=f.sub(147.801,1699.611,N)
 sheathing(front,l,12.093)
 wallOpening(front,l,-3.377,5.076,1.681,1.416)
 wallOpening(front,l,.847,5.192,.923,1.821)
 wallOpening(front,l,2.619,5.192,.941,1.821)
 wallOpening(front,l,4.573,5.192,1.134,1.829)
 wallOpening(front,l,-3.426,1.73,1.383,2.277)
 wallOpening(front,l,1.174,1.628,2.831,2.59)
 wallOpening(front,l,4.463,1.714,1.86,2.138)
 front.box(1.796,1.563,.082,.372,2.381,.032,0x886449,M.PLANK)
 const north=f.sub(153.864,1703.572,E)
 sheathing(north,l,7.918)
 wallOpening(north,l,-.054,4.952,2.687,2.633,0x9e9a90)
 wallOpening(north,l,.07,1.563,2.41,2.181)
 for(const t of both)north.box(t*.622,4.931,.097,.065,2.61,.074,0xb9b4a8,M.METAL)
 const connector=f.sub(151.796,1711.756,E)
 sheathing(connector,l,8.257,5.821)
 for(const t of both){
  connector.front(1.876*t,2.965,.042,3.271,4.698,0x242528,M.MATTE)
  connector.box(1.824*t,3.153,.128,3.172,.236,.211,0x725440,M.PLANK)
  for(const z of [-1.483,-.56,.553,1.477])
   connector.box(1.82*t+z,2.938,.152,.092,4.74,.113,0x74563d,M.PLANK)
 }
 const west=f.sub(141.571,1719.977,W)
 sheathing(west,l,7.981)
 wallOpening(west,l,.318,4.836,2.895,1.817)
 wallOpening(f.sub(141.738,1703.315,W),l,-.981,4.976,1.772,1.862)
 const rear=f.sub(146.925,1724.046,S)
 sheathing(rear,l,10.661)
 for(const x of [-3.823,-1.699,1.425,3.801]){
  wallOpening(rear,l,x,1.778,1.753,2.376)
  wallOpening(rear,l,x,4.938,1.561,1.862)
 }
 const east=f.sub(153.115,1719.956,E)
 sheathing(east,l,4.577)
 east.front(0,1.79,.042,3.888,2.899,0x2d2620,M.MATTE)
 for(const x of [-1.718,-.876,.119,.97,1.827]){
  east.box(x,1.771,.131,.099,2.908,.103,0x946342,M.PLANK)
 }
 // Projecting upper square with the narrow gable above it. A strip
 // of loose white plastic hangs diagonally across the opening.
 const bay=east.sub(0,1.211)
 east.box(0,5.154,.607,4.282,3.587,1.252,blue,M.FABRIC,63)
 sheathing(bay.sub(0,.025,0,3.241),l,4.254,3.554)
 ridge(east,l,{...paint,spring:6.857,inset:.225},2.248,-.577,1.678,7.086,7.979,null,1.245)
 wallOpening(bay.sub(0,.035),l,.061,5.512,2.839,2.537,0x49484b)
 bay.box(0,3.378,-.067,4.362,.158,.168,pine,M.PLANK)
 if(l){
  const p=[bay.p(-2.083,3.352,-.077),bay.p(1.431,3.355,-.078),
   bay.p(1.391,1.617,-.416),bay.p(.551,1.822,-.387),bay.p(-.994,2.613,-.245)]
  for(let i=1;i<p.length-1;i++){
   bay.b.tri(p[0],p[i+1],p[i],i%2?0xc0bbb2:0xaaa79f,M.FABRIC)
   bay.b.tri(p[0],p[i],p[i+1],0x827f72,M.FABRIC)
  }
 }
 scaffold(f.sub(147.851,1699.483,N),l,13.728,6)
 scaffold(f.sub(153.991,1703.711,E),l,8.415,4,6.91)
 scaffold(f.sub(151.963,1711.701,E),l,8.341,4,5.776)
 scaffold(f.sub(146.925,1724.246,S),l,11.291,5,6.852)
 scaffold(f.sub(141.482,1703.653,W),l,8.211,3)
 awning(f.sub(154.995,1703.384,E),l,6.056,2.754)
 // White temporary cover just visible down the side passage from Lowell.
 const shade=f.sub(139.31,1706.786,N)
 ridge(shade,l,{...paint,color:0x889fb6,roof:0xc1cacb,trim:0xb4b8ab,finish:M.FABRIC},1.559,0,6.641,2.671,4.093,0,6.574)
 for(const s of both){
  shade.box(1.494*s,1.418,3.238,.047,2.618,6.574,0x9aabb2,M.FABRIC,15)
  shade.box(1.507*s,1.437,6.638,.084,2.655,.081,silver,M.METAL,31)
 }
 shade.box(0,2.589,6.632,3.057,.188,.115,0x7b9fc2,M.FABRIC)
 shade.front(0,1.39,6.481,2.877,2.312,0x36342e,M.MATTE)
}

// A parked green telescopic handler is visible on the April pass,
// between the construction gate and the cantilevered end of the house.
const lift=[158.966,1718.371,W-.49]
function machine(f,l){
 const q=f.sub(...lift)
 const green=0x26704c,light=0x438057,tire=0x292925,grey=0x435054,brown=0x625545
 q.box(0,.857,.084,1.774,.521,3.938,0x273833,M.METAL,31)
 q.box(0,1.379,-1.409,1.919,.841,1.574,green,M.METAL)
 q.box(0,1.821,-1.879,2.047,.119,.683,light,M.METAL)
 q.box(-.626,1.381,.072,.668,.666,1.281,light,M.METAL)
 for(const s of both){
  q.pipe([-.961,.731,1.344*s],[.961,.731,1.344*s],.176,brown,M.IRON,.176,6,false)
  for(const side of both){
   const t=q.sub(side*.973,1.344*s,side===1?E:W)
   const n=l===2?13:8
   t.pipe([0,.728,-.249],[0,.728,.225],.578,tire,M.MATTE,.58,n,true)
   t.pipe([0,.728,.226],[0,.728,.253],.326,tint(green,.908),M.METAL,.319,n,true)
   t.pipe([0,.728,.258],[0,.728,.285],.135,grey,M.METAL,.139,6,true)
   if(l===2)for(let j=0;j<n;j++){
    const a=j*2*pi/n,u=.579*Math.sin(a),v=.579*Math.cos(a)
    t.beam([u-.057*Math.cos(a),.728+v+.057*Math.sin(a),-.201],
     [u+.054*Math.cos(a),.728+v-.054*Math.sin(a),.204],.083,.073,0x3a3831,M.MATTE)
   }
   if(l)t.box(0,1.394,-.034,1.086,.071,.528,green,M.METAL)
  }
 }
 const cab=q.sub(.638,.315)
 cab.box(0,1.505,0,.825,.626,1.39,green,M.METAL)
 cab.box(0,2.085,-.088,.781,1.078,1.287,grey,M.GLASS,15)
 cab.box(0,2.731,-.041,.998,.122,1.581,light,M.METAL)
 for(const s of both){
  cab.beam([s*.413,1.321,.77],[s*.413,2.751,.531],.087,.094,green,M.METAL)
  cab.box(s*.41,2.026,-.744,.078,1.438,.087,green,M.METAL)
  cab.box(s*.429,2.123,-.124,.049,.046,1.268,0x253732,M.IRON,31)
 }
 cab.pole(.21,-.482,2.789,.079,.067,0x454034,M.METAL,.064,6,true)
 cab.pole(.21,-.482,2.866,.127,.061,0xfc9528,M.GLOW,.049,6,true)
 q.box(-.148,1.989,-1.592,.624,.712,.723,green,M.METAL)
 q.beam([-.121,2.074,-1.669],[-.121,4.454,2.222],.428,.481,green,M.METAL)
 q.beam([-.121,4.442,2.179],[-.121,5.366,3.724],.343,.361,0x41413d,M.IRON)
 if(l){
  // The lettering follows the slope of the boom. Its printed side
  // is the one facing out along Bryant.
  const p=(z,h)=>q.p(.125,2.074+(1.669+z)*2.38/3.891+h,z)
  q.b.quad(p(1.904,-.106),p(-.625,-.106),p(-.625,.107),p(1.904,.107),
   0xddd9bf,M.SIGN,null,labelUV('SUNBELT RENTALS','Narrow',740,2,13.87))
  q.sub(.133,2.028,E).disk(0,4.332,.001,.091,.091,0xf0c138,M.MATTE,9)
 }
 q.pipe([-.134,1.529,-.198],[-.134,3.673,1.441],.094,grey,M.IRON,.094,7,false)
 q.pipe([-.134,3.654,1.434],[-.134,4.141,1.813],.061,silver,M.CHROME,.061,7,false)
 q.box(-.121,5.267,3.738,1.726,.139,.199,tire,M.IRON)
 for(const s of both){
  q.box(-.121+.599*s,5.199,3.812,.086,.74,.112,tire,M.IRON)
  q.box(-.121+.599*s,4.826,4.112,.104,.064,.683,tire,M.IRON)
  q.box(s*.791,1.61,-2.215,.144,.117,.044,0xb54837,M.MATTE)
 }
 if(l){
  for(let j=0;j<7;j++)q.box(.024,1.224+.061*j,-2.213,1.114,.036,.035,tire,M.IRON,31)
  for(const j of [0,1])q.box(.649,.686+.207*j,.312,.976,.054,.771,ash,M.METAL)
  for(let j=0;j<4;j++){
   q.box(0,1.613+.328*j,-.914,.236,.211,.041,green,M.METAL)
  }
 }
}

const annex=rect(137.713,1728.599,146.711,1737.514)
export const blueGarage=property({
 id:65997,plan:annex,top:3.087,siding:paint,extent:[137.187,1727.956,148.42,1738.321],
 build(f,l){
  const q=f.sub(146.717,1733.079,E)
  gableX(f,l,{...paint,spring:3.061,inset:.423},137.241,1728.129,147.335,1737.986,3.128,4.439,137.716,146.723)
  sheathing(q,l,8.807,3.032)
  q.front(0,1.54,.028,4.244,2.726,0x31302b,M.MATTE)
  q.box(0,2.833,.057,4.44,.174,.093,pine,M.PLANK)
  for(const s of both){
   q.box(s*2.123,1.503,.059,.138,2.673,.125,pine,M.PLANK)
   q.box(s*.851,1.321,.096,.094,2.302,.044,0x675948,M.PLANK)
  }
  for(const i of both)q.beam([2.67+i*.249,.142,1.501],[2.67+i*.249,4.439,.531],.056,.057,silver,M.METAL)
  for(let j=0;j<(l?15:6);j++){
   const t=(j+.64)/(l?15:6)
   q.box(2.67,.142+4.297*t,1.501-.97*t,.461,.033,.037,silver,M.METAL)
  }
  if(l)for(let j=0;j<7;j++)
   q.beam([-2.06+j*.236,.145,1.491],[-2.06+j*.236,2.777,.361],.08,.226,tint(ash,.811+j*.057),M.METAL)
  for(const z of [1728.594,1737.522]){
   const side=f.sub(142.207,z,z<1730?N:S)
   sheathing(side,l,8.876,3.045)
   for(const s of both)wallOpening(side,l,1.741*s,1.907,1.486,1.477)
  }
 }
})

const cones=[[161.914,1695.182,N],[165.313,1699.379,E],[165.246,1707.853,E],[164.56,1723.546,E]]
const carts=[
 [165.429,1739.256,.093,0x45573b,1.026],[165.446,1738.453,.04,0x344833,1.031],
 [165.422,1737.526,-.026,0x373a32,.737],[165.521,1736.643,.154,0x2a5a81,1.026]]
const wire=[
 // Temporary gate, security screen and pedestrian strip on Lowell.
 [137.272,1693.927,140.438,1693.896,true],
 [140.43,1693.911,143.119,1693.949,true],
 [143.137,1694.187,146.763,1693.882,true],
 [146.805,1693.867,161.49,1693.807,true],
 [161.517,1693.824,161.531,1723.09,true],
 [161.521,1723.116,161.511,1729.368,true,2],
 [161.504,1729.388,161.476,1739.634,true],
 // Protective fencing along the curb deliberately has no fabric.
 [164.739,1699.683,164.788,1723.06,false],
 [164.797,1729.939,164.845,1739.376,false],
 [164.78,1699.695,163.81,1699.695,false],
 [164.783,1723.061,163.836,1723.062,false],
 [164.821,1729.943,163.814,1729.946,false],
 [164.844,1739.358,163.92,1739.356,false],
 [149.302,1690.572,154.213,1690.619,false],
 [149.303,1690.6,149.303,1691.45,false],
 [154.211,1690.642,154.206,1691.471,false]
]
function boards(q,l){
 const yellow=0xdaaa36,ink=0x3d3225
 q.box(0,0,.043,.966,.652,.049,yellow,M.MATTE,31)
 if(!l)return
 sign(q,0,.077,.074,.671,.214,'M N',ink,'Sans',780,1)
 sign(q,0,-.115,.074,.698,.113,'BUILDERS',ink,'Sans',750,1)
 if(l===2)q.front(0,-.206,.077,.548,.015,ink)
}
function notice(q,l){
 q.box(0,0,.055,.385,.288,.034,0xe9e3d0,M.MATTE,31)
 if(l)sign(q,0,.04,.078,.288,.136,'290',0x292a26,'Sans',685,1)
}
function equipment(f,l){
 for(const [x,z,X,Z,cover,count]of wire){
  const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)+(X-x>1||Z-z>1?pi:0))
  screen(q,l,Math.hypot(X-x,Z-z),cover,count)
 }
 const front=f.sub(161.444,1693.693,N)
 boards(front.sub(.749,0,0,1.561),l)
 for(const [x,w,c]of [[1.886,1.154,0x524535],[3.082,1.092,0xd4cec5],[4.256,1.106,0xb8b779]]){
  front.box(x,1.571,.021,w,.574,.049,c,M.PLA)
  if(l)for(const j of [-1,0,1])front.front(x,1.587+j*.107,.051,w*(.416-.123*j),.027,j===0?0x85766a:0x928775,M.MATTE)
 }
 const gate=f.sub(143.136,1693.808,N)
 boards(gate.sub(1.104,0,0,1.581),l)
 card(gate,l,.357,1.588,.426,.58)
 card(gate,l,-.917,1.526,.685,.608)
 notice(gate.sub(-1.816,0,0,1.672),l)
 card(gate,l,-2.639,1.721,.539,.332)
 const east=f.sub(161.57,1726.887,E)
 boards(east.sub(1.116,0,0,1.557),l)
 notice(east.sub(2.983,0,0,1.767),l)
 const plac=east.sub(-.249,0)
 plac.box(0,1.311,.044,.664,1.072,.031,0xd0a044,M.MATTE,31)
 if(l)for(let i=0;i<6;i++)plac.front(0,1.672-.135*i,.068,i%2?.371:.497,i===0?.076:.028,0x816333)
 for(const z of [1701.211,1709.77,1717.761,1722.824,1732.331,1738.532])
  card(f.sub(z<1728?164.825:164.883,z,E),l,0,1.153,.223,.311)
 card(f.sub(151.362,1690.479,N),l,0,1.174)
 for(const [x,z,a]of cones){
  const q=f.sub(x,z,a,x>165?-.133:0)
  barrier(q,l)
  q.box(0,.869,.103,.268,.189,.028,0xe1ab2f,M.MATTE,31)
 }
 // Ribbed, pale ochre container behind the corner.
 const freight=f.sub(159.718,1697.614,E)
 freight.box(0,1.421,0,6.016,2.553,2.401,0xc6b483,M.FLUTED_METAL,31)
 for(const s of both){
  freight.box(s*2.914,1.416,1.224,.136,2.597,.137,0xc1ac79,M.METAL,31)
  freight.box(0,2.683,s*1.171,6.196,.123,.113,0xb9a369,M.METAL,31)
 }
 if(l)for(let i=0;i<21;i++)
  freight.box((i-10)*.264,1.442,1.216,.131,2.31,.073,0xbfa974,M.METAL,15)
 freight.front(.251,2.336,1.273,2.202,.497,0xe8dcbe,M.MATTE)
 freight.front(.695,2.336,1.276,1.306,.476,0x344f79,M.MATTE)
 if(l){
  for(const d of [-.079,.032,.121]){
   freight.front(-.397,2.336+d,1.281,.61+d,.026,0x4f6769)
   freight.front(.695,2.336+d,1.281,d<0?.754:1.029,d<0?.037:.058,0xd8dfd3)
  }
  for(const s of both){
   freight.box(2.986*s,2.669,0,.057,.111,2.289,0x9d8051,M.METAL,31)
   freight.box(2.998*s,1.444,1.124,.097,2.237,.067,0x97815b,M.METAL,31)
  }
 }
 // Stacks of boards and partial sheeting behind the gates.
 for(const [x,z,w,d,c]of [[143.223,1696.751,3.89,1.197,0xb99268],
  [152.414,1727.923,5.565,1.272,0xa77b54],[152.173,1734.235,5.738,.887,0xc8b39b]]){
  const q=f.sub(x,z)
  q.box(0,.621,0,w,.943,d,c,M.PLANK)
  if(l)for(let i=1;i<9;i++)q.box(0,.127+i*.107,0,w+.021,.029,d+.022,tint(c,.722),M.PLANK,15)
  for(const s of both)q.box(s*w*.298,.627,0,.043,.968,d+.048,0x7c7261,M.METAL,19)
 }
 const pile=f.sub(154.389,1732.079)
 pile.box(0,.86,0,4.136,1.37,1.816,0x8c7354,M.PLANK,15)
 for(let i=0;i<10;i++)pile.box(.376*(i-4.5),1.293,.233,.169,2.248,.983,tint(0xb7a391,1-.019*i),M.PLANK)
 pile.box(0,2.449,-.16,4.282,.144,1.751,0xbfc5c1,M.FABRIC)
 for(const [x,z,a,c,h]of carts)cart(f.sub(x,z,E+a,-.138),l,c,h)
}
function planting(f,l){
 const R=rng(50296)
 for(const [z,Z]of [[1695.521,1699.174],[1700.182,1721.743],[1730.294,1739.227]]){
  for(let i=z;i<Z;i+=R.b(.324,.612)){
   const x=164.237+R.b(-.135,.156)
   bunch(f,l,x,i,R.b(.246,.497),R.b(.287,.715),tint(0x78914b,R.b(.811,1.162)))
   if(l)sedge(f,x+.203,i,.329,R.b(.306,.583),0x949453,R)
  }
 }
 // Remaining cut stump beside the new access.
 f.pole(164.286,1722.611,.102,.219,.201,0x6a4939,M.BARK,.163,8,true)
 f.pole(164.286,1722.611,.319,.011,.134,0xb19975,M.PLANK,.135,8,true)
 if(l)for(let j=0;j<24;j++)f.ball(R.b(163.964,164.604),.128,R.b(1695.41,1699.132),R.b(.04,.127),tint(0xcab69b,R.b(.673,1.119)),M.MATTE,.059,.077,5)
}
const grounds=[
 strip(137.174,1693.226,161.879,1739.66,0x927559,M.SOIL,.123),
 {...strip(140.69,1693.024,145.901,1699.752,0xb8a891,M.AGGREGATE,.146),crossing:[143.2955,1690.367,N,5.211]},
 strip(137.395,1694.185,140.513,1728.419,0x8c806f,M.GRAVEL,.132),
 strip(146.656,1725.784,162.255,1735.146,0xa79a7d,M.GRAVEL,.147),
 strip(154.145,1699.434,158.924,1708.163,0xbeb097,M.GRAVEL,.144),
 strip(155.087,1719.219,161.409,1725.789,0x988870,M.GRAVEL,.145),
 strip(163.657,1723.411,164.8,1729.612,0xa59680,M.GRAVEL,.141),
 verge(false,1695.374,1723.389),verge(false,1729.629,1739.484),
 strip(137.21,1690.451,140.337,1691.534,loam,M.SOIL,.118),
 strip(146.449,1690.456,158.069,1691.55,loam,M.SOIL,.119)
]
const fences=[
 [137.264,1693.923,137.255,1739.626,1.938,'cedar',0x826146,.134],
 [142.809,1739.631,161.526,1739.631,1.963,'cedar',0x4c5a48,.159]
]
const beds=[
 ...row(164.196,1696.777,164.159,1699.063,3,.374,.673,0x674a37),
 ...row(164.179,1700.211,164.237,1704.647,5,.459,.776,0x85774a),
 ...row(164.221,1709.271,164.254,1713.617,4,.426,.617,0x745834),
 ...row(164.291,1732.017,164.287,1739.027,6,.44,.577,0x839144),
 ...row(138.851,1706.048,138.891,1721.254,12,.728,1.477,0x4b6237)
]
export const lowellWorks=property({
 id:50296,plan,top:heights,siding:paint,extent:[137.118,1690.274,165.998,1739.716],
 grounds,fences,beds,posts:[...cones.map(([x,z])=>[x,z,.142]),...carts.map(([x,z])=>[x,z,.311])],
 barriers(g){
  for(const [x,z,X,Z]of wire)g.wall(x,z,X,Z,.039)
  // The laydown area is fenced off from the public path. Bound the
  // inner pieces as well, in case the camera starts within the lot.
  for(const [x,z,X,Z]of [[158.482,1694.447,160.973,1700.838],[154.045,1700.361,157.812,1706.491],
   [156.654,1716.436,161.39,1720.477],[137.783,1700.15,140.876,1706.787],[141.176,1696.019,145.268,1697.419],
   [149.558,1727.215,155.25,1728.598],[149.148,1733.719,155.276,1734.731],[152.186,1731.069,156.606,1732.968]])g.poly(rect(x,z,X,Z))
 },
 build(f,l){
  decks(f,l)
  elevations(f,l)
  equipment(f,l)
  planting(f,l)
  machine(f,l)
 }
})
