import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,abs,round,ceil,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,paper,silver,pane,door} from './millwork.js'
import {glass} from './display.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {aged,walls,sash,bracket,redTile,lantern} from './laneDetails.js'

import {clayHip} from './laneMozart.js'
import {gable} from './lanePerry.js'

// The Spanish Revival offices, Tinney facade, courtyard and Bryant return
// are four different buildings sharing a palette of dark metal casements.
const gold=0xe7c997,terra=0x9b4d33,clay=0xb97851,sand=0xf0dec1,flax=0xf6e2ba,
 cream=0xf1ebdb,ecru=0xd6c6ac,chalk=0xfff3df,tea=0xe5c38a,stone=0xd1ac7d,
 pine=0x3a514d,ebony=0x403430,bark=0x513429,ink=0x483539,indigo=0x2a383a,claret=0x673638

function tileBase(q,l,w){
 q.box(0,.453,.037,w,.741,.091,stone,M.LIMESTONE)
 if(l===2)for(let j=0;j<round(w/.334);j++){
  let x=(j+.5)*w/round(w/.334)-w/2
  for(let y of [.298,.611]){
   q.box(x,y,.085,.309,.291,.023,0x415c57,M.STONE)
   q.disk(x,y,.101,.096,.113,0xb28c50,M.TILE,6)
   q.disk(x,y,.105,.062,.078,0x293f3b,M.STONE,6)
  }
 }
}
function archGlass(q,l,w,b,y,h,n,c,perimeter,glass=0xb4a58c,trans=0){
 // The wall continues behind. The outer ring is the angled plaster return.
 const a=w*.5,N=l===2?19:l?12:8
 pane(q,0,w,b,y,n,c,23,l,.129,trans,.057,glass)
 for(let i=0;i<N;i++){
  let A=i*pi/N,B=(i+1)*pi/N
  q.b.tri(q.p(0,y,.139),q.p(a*cos(A),y+h*sin(A),.139),q.p(a*cos(B),y+h*sin(B),.139),glass,M.GLASS)
 }
 q.ring(0,y,.153,a-.033,h-.026,.086,c,M.METAL,N)
 if(l){
  q.ring(0,y,.144,a+.071,h+.062,.072,perimeter,M.STUCCO,N)
  for(let j=1;j<n;j++){
   let x=(2*j/n-1),H=h*Math.sqrt(1-x*x)
   q.box(x*a,y+H*.5,.16,.053,H,.064,c,M.METAL)
  }
 }
 for(let s of [-1,1])q.box(s*(a+.096),(b+y)/2,.088,.104,y-b,.169,perimeter,M.PLANK)
 q.box(0,b-.041,.091,w+.327,.083,.264,perimeter,M.STONE)
}
function deck(q,l,w,y,d,c=iron,h=.817){
 q.box(0,y-.117,d*.5,w,.186,d,bark,M.PLANK)
 q.box(0,y-.026,d-.025,w+.044,.072,.1,aged,M.PLANK)
 q.box(0,y+h,d,w,.056,.066,c,M.METAL)
 if(!l)return
 let n=ceil(w/.172)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),y+h*.5,d,j%6?.028:.058,h,.042,c,M.METAL,13)
 for(let t of [-1,1]){
  let v=q.sub(t*w/2,d*.5,-t*pi/2)
  v.box(0,y+h,0,d,.051,.067,c,M.METAL)
  if(l===2)for(let j=1;j<d/.163;j++)v.box(j*.163-d/2,y+h*.5,0,.033,h,.048,c,M.METAL,13)
 }
 bracket(q,l,w,y-.188,d+.112,1.542,bark,.122)
}
function hood(q,l,w,y,g=claret){
 let n=l?18:10,r=.418
 for(let j=0;j<n;j++){
  let a=j*pi/n,A=(j+1)*pi/n,p=(a,z)=>q.p(w/2*cos(a),y+r*sin(a),z)
  q.b.quad(p(a,.696),p(A,.696),p(A,0),p(a,0),g,M.TIN)
 }
 for(let z of [.693,.269])q.ring(0,y,z,w/2-.03,r-.032,.066,ebony,M.METAL,n)
 for(let s of [-1,1]){
  let f=q.sub(s*(w-.077)/2,.34,-s*pi/2)
  f.box(0,y,0,.78,.075,.091,ebony,M.METAL)
  f.box(-s*.272,y-.281,0,.053,.553,.049,ebony,M.METAL)
  if(l)f.beam([s*.311,y,0],[-s*.249,y-.504,0],.051,.039,ebony,M.METAL)
  if(l===2)f.ring(-s*.144,y-.151,.022,.101,.102,.019,ebony,M.METAL,10,0,TAU)
 }
}
function chapel(q,l,w,d,y,H,c,wood,roof){
 gable(q,l,w,d,y,H,roof,c,wood,M.STUCCO)
 if(l){
  let n=round(w/.218)
  for(let j=0;j<n;j++){
   let x=w*((j+.5)/n-.5),Y=y+H*(1-abs(x)*2/w)
   q.pipe([x,Y+.053,.149],[x,Y+.051,-.48],.077,roof,M.STUCCO,.071,5)
  }
 }
}
function porch251(q,l){
 q.box(0,1.271,-2.963,5.178,2.289,5.94,flax,M.STUCCO)
 clayHip(q.sub(0,-2.83),l,6.084,6.377,2.457,.999,terra)
 for(let s of [-1,1]){
  archGlass(q.sub(s*1.401,0),l,1.075,.928,1.943,.43,3,ebony,flax,0xb5aca3,1.419)
  archGlass(q.sub(s*2.589,-1.221,-s*pi/2),l,.893,.939,1.933,.389,3,ebony,flax,0xb5aca3,1.416)
 }
 let R=rng(8791)
 for(let j=-5;j<=5;j++){
  bush(q,j*.529,.195,.424,.531,R.b(.568,.842),0x677035,R,l)
  if(l)bush(q,j*.504,R.b(1.924,2.274),.245,.666,R.b(.424,.74),R.pick([0x365328,0x536237]),R,l,j%3===0?0xda9673:0)
 }
 if(l)for(let i=0;i<4;i++)for(let t of [-1,1])bush(q,t*2.076,.58+i*.305,.308,.452,.58,0x56662e,R,l)
}
function annex(b,r,l){
 const f=new Frame(b,106.24,-153.923),w=8.749,g=f.sub(-6.568,-6.098)
 f.box(0,3.416,-3.093,w,6.548,6.236,flax,M.STUCCO)
 f.box(0,5.093,-12.548,11.97,9.99,13.433,flax,M.STUCCO)
 f.box(0,6.323,-1.621,w+.184,.265,3.416,flax,M.STUCCO)
 // The raised rounded parapet is in front of the tile roof. A chain of
 // ten carved tails marks the floor level over the front windows.
 f.disk(0,5.834,.135,1.981,1.65,flax,M.STUCCO,30)
 f.ring(0,5.834,.148,1.948,1.602,.106,tint(flax,.91),M.STONE,18,.416,pi-.416)
 f.box(0,4.813,.068,w+.142,3.167,.107,flax,M.STUCCO)
 bracket(f.sub(0,.029),l,w-.149,3.323,.425,.907,ebony,.147)
 for(let y of [.736,4.012]){
  archGlass(f.sub(0,.123),l,1.338,y,y+1.565,.532,2,iron,flax,0xaa9e88,y+.886)
  for(let t of [-1,1]){
   pane(f,t*2.629,1.141,y,y+1.931,2,iron,23,l,.168,y+.844,.061)
   if(l)for(let j of [.417,1.29,1.644])f.box(t*2.629,y+j,.241,1.167,.031,.043,iron,M.METAL)
  }
 }
 for(let t of [-1,1]){
  lantern(f,t*1.292,2.095,.341,l,false,ebony)
  let u=f.sub(t*w/2,-3.004,-t*pi/2)
  for(let j of [-1,1])for(let y of [.774,4.244])pane(u,j*1.446,1.115,y,y+1.739,2,iron,23,l,.076,y+.861)
 }
 f.box(0,6.401,-2.071,9.104,.146,4.053,tint(flax,.941),M.STONE)
 clayHip(f.sub(0,-3.342),l,9.341,6.112,6.588,1.104,terra)
 g.box(-3.349,3.477,-6.656,6.897,6.677,13.361,flax,M.STUCCO)
 // Tall central hip and chimney behind a shaded upper loggia.
 clayHip(f.sub(-.115,-12.503,pi/2),l,14.321,12.821,9.659,1.453,terra)
 clayHip(g.sub(-2.896,-6.387,pi/2),l,14.492,7.998,6.939,1.778,terra)
 let p=g.sub(-3.099,.031)
 p.box(0,3.419,.245,6.579,.211,1.561,sand,M.STONE)
 archGlass(p.sub(-2.452,.116),l,1.113,4.231,5.677,.374,3,iron,flax,0x90867a,4.884)
 p.box(-2.378,5.087,0,1.638,3.371,.219,flax,M.STUCCO)
 for(let j of [-.479,1.718])pane(p,j,1.229,3.72,6.194,2,iron,23,l,.046,5.748,.051)
 deck(p.sub(.638,0),l,4.684,3.79,1.055,iron,.912)
 for(let j of [-1.689,.571,2.941])p.pole(j,.877,3.83,2.967,.085,bark,M.PLANK,.085,4)
 p.box(.536,6.754,.598,5.654,.154,1.244,aged,M.PLANK)
 redTile(p,l,6.831,6.883,.012,1.228,.451,terra)
 let a=g.sub(-6.707,-6.38,pi/2)
 for(let j of [-4.364,-1.392,1.452,4.432])for(let y of [.977,4.153])archGlass(a.sub(j,0),l,1.205,y,y+1.589,.483,2,iron,flax,0x938473,y+.817)
 let c=g.sub(.315,-1.386)
 c.box(0,5.232,0,1.129,10.425,.93,flax,M.STUCCO)
 c.box(0,10.427,0,1.208,.177,.976,cream,M.STONE)
 for(let k of [-1,1])c.pole(k*.24,0,10.453,.341,.167,terra,M.TILE,.142,10)
 let R=rng(251)
 for(let j=-6;j<=6;j++)bush(f,j*.617,.119,.643,.605,R.b(.549,.88),0x415330,R,l)
 let v=new Frame(b,96.023,-153.972)
 porch251(v,l)
 let walk=f.sub(-6.202,.197)
 walk.flat(0,.148,-2.307,3.407,5.61,clay,M.BRICKWALK)
 walk.box(0,1.162,-.352,3.372,2.022,.115,aged,M.PLANK)
 for(let t of [-1,1])walk.box(t*1.704,1.326,-.333,.484,2.47,.647,flax,M.STUCCO)
 walk.ring(0,2.102,-.209,1.487,.331,.177,flax,M.STUCCO,12)
 if(l)for(let j=-8;j<=8;j++)walk.box(j*.173,1.271,-.221,.069,2.23-.006*j*j,.074,iron,M.METAL)
 redTile(walk,l,4.006,2.494,-1.184,1.511,.417,terra)
 sign(walk,1.693,1.642,.023,.361,.162,'251',ebony,'Fraunces',670,5)
 let rear=new Frame(b,102.662,-173.336,pi)
 for(let j=-2;j<=2;j++)for(let y of [.909,4.076])pane(rear,j*3.454,1.296,y,y+1.88,2,iron,23,l,.085,y+.939)
}
function tinney(b,r,l){
 const f=new Frame(b,122.347,-153.354),w=12.938
 f.box(0,3.601,-5.179,w,7.156,10.314,cream,M.STUCCO,62)
 // Elliptical four-light arches, paired sashes and the wide centre
 // transom follow the retained 1926 elevations.
 let holes=[[0,4.001,.058,2.998]]
 walls(f,-w/2,w/2,0,3.394,holes,cream)
 let top=[[-4.371,2.107,4.861,6.212],[0,2.731,4.861,6.212],[4.371,2.107,4.861,6.212]]
 walls(f,-w/2,w/2,3.394,7.228,top,cream)
 for(let [x,W,y,H]of top)sash(f,l,x,W,y,H,cream,pine,x?2:3,5.557,.171,.085,0xc6c7ba)
 for(let t of [-1,1]){
  let p=f.sub(t*4.366,0)
  archGlass(p,l,2.504,1.009,2.866,.441,4,pine,cream,0xdddcd5,2.574)
  hood(p,l,3.066,2.842)
  p.box(0,.416,.022,4.131,.792,.191,ecru,M.LIMESTONE)
  let side=f.sub(t*w/2,-5.056,-t*pi/2)
  for(let i of [-3.517,-.172,3.337]){
   archGlass(side.sub(i,0),l,1.916,1.046,2.833,.519,2,pine,cream,0xaaa393)
   pane(side,i,1.734,4.872,6.213,2,pine,23,l,.053,5.521)
  }
 }
 f.box(0,3.367,.24,5.198,.274,1.356,ecru,M.STUCCO)
 f.box(0,3.622,.298,5.608,.088,1.477,chalk,M.STONE)
 let v=f.sub(0,-.712)
 v.box(0,1.908,-.022,4.137,2.928,.194,ecru,M.STUCCO)
 for(let j=0;j<3;j++)f.box(0,.211+j*.06,.793-j*.306,4.582,.149+j*.11,.339,0x995942,M.BRICKWALK)
 f.box(0,.317,-.247,4.232,.491,.988,0xbe724c,M.BRICKWALK)
 for(let s of [-1,1]){
  v.box(s*2.036,1.657,.325,.176,2.926,.861,cream,M.STUCCO)
  pane(v,s*1.221,1.379,1.252,2.668,2,pine,23,l,.136,2.379)
 }
 door(v.sub(0,.106,0,.337),0,.043,1.017,2.317,pine,l,'255',false,23,false,.302)
 for(let [y,h,W,c]of [[6.826,.144,.327,ecru],[7.061,.096,.862,pine],[7.142,.122,1.004,chalk],[7.307,.262,.153,cream],[7.498,.102,.276,ecru]])f.box(0,y,-5.088,w+W,h,10.209+W,c,M.STONE)
 let R=rng(232)
 for(let i of [-1,1])for(let j=0;j<4;j++)bush(f,i*(3.563+j*.866),.138,.328,.409,R.b(.236,.435),0x44542c,R,l)
 let bridge=f.sub(-8.464,-3.139)
 deck(bridge,l,4.335,4.176,2.256,iron,.834)
 bridge.box(0,3.923,1.188,4.232,.224,2.788,aged,M.PLANK)
 bridge.box(0,1.431,.636,4.087,2.678,.131,aged,M.PLANK)
 if(l)for(let i=-10;i<=10;i++)bridge.box(i*.176,1.491,.746,.046,2.706,.067,iron,M.METAL)
}

function vent(q,l,y){
 q.disk(0,y,.046,.364,.364,sand,M.STONE,14)
 q.disk(0,y,.057,.261,.261,aged,M.PLANK,11)
 if(!l)return
 q.ring(0,y,.066,.305,.305,.044,stone,M.STONE,16,0,TAU)
 for(let j=-2;j<=2;j++)q.box(0,y+j*.087,.075,.486-j*j*.025,.046,.048,gold,M.PLANK)
}
function courtyardPosts(f,l){
 // The small gate between 255 and the courtyard wall.
 let q=f.sub(0,0)
 let r=2.031
 for(let s of [-1,1]){
  q.box(s*(r+.141),1.209,0,.531,2.221,.616,gold,M.STUCCO)
  q.box(s*(r+.141),2.302,.006,.676,.134,.782,stone,M.STONE)
  q.box(s*(r+.141),.329,0,.582,.399,.692,stone,M.STONE)
  lantern(q,s*(r+.145),2.521,.211,l)
 }
 q.ring(0,2.289,0,r+.15,1.658,.078,iron,M.METAL,l?22:11)
 q.ring(0,2.301,0,r-.031,1.116,.041,iron,M.METAL,l?22:11)
 q.ring(0,1.746,.124,r-.127,.377,.067,iron,M.METAL,l?22:11)
 q.ring(0,1.594,.119,r-.124,.377,.032,iron,M.METAL,l?22:11)
 q.box(0,.408,.056,3.881,.267,.138,iron,M.METAL)
 q.box(0,.241,.038,3.871,.084,.156,aged,M.PLANK)
 q.disk(0,3.494,.047,.565,.318,aged,M.PLANK,18)
 q.ring(0,3.494,.074,.549,.307,.044,gold,M.METAL,18,0,TAU)
 sign(q,0,3.491,.09,.746,.343,'265',paper,'Fraunces',611,4)
 if(!l)return
 for(let j=-13;j<=13;j++){
  let x=j*.145,t=1.423+.375*Math.sqrt(1-(x/1.912)**2)
  q.box(x,.313+t*.5,.093,j%6?.036:.058,t,.057,iron,M.METAL,13)
  if(l===2)q.pole(x,.093,t+.316,.128,.033,bronze,M.METAL,.005,6)
 }
 q.disk(0,1.144,.143,.256,.256,bark,M.METAL,14)
 for(let j=0;j<17;j++){
  let a=(j+.5)*pi/17
  q.ring(2.053*cos(a),2.292+1.35*sin(a),.011,.137,.121,.025,iron,M.METAL,10,-.173,5.97)
 }
 let p=q.sub(-2.178,.365)
 p.box(0,1.237,0,.307,.548,.106,bronze,M.METAL)
 p.front(0,1.363,.057,.218,.148,pine,M.GLASS)
 if(l===2)for(let x of [-1,0,1])for(let j=0;j<4;j++)p.box(x*.07,1.052+j*.064,.075,.049,.043,.036,silver,M.METAL)
}
function fountain(q,l){
 q.box(0,.413,-1.885,3.289,.541,3.944,tea,M.STUCCO)
 q.box(0,.693,-1.876,3.412,.101,4.017,terra,M.BRICKWALK)
 q.pole(0,0,.168,.516,1.386,tea,M.STONE,1.386,22)
 q.pole(0,0,.674,.108,1.46,clay,M.BRICK,1.457,22)
 q.pole(0,0,.751,.057,1.279,0x3e6455,M.GLASS,1.25,22)
 q.pole(0,0,.8,.329,.133,stone,M.STONE,.069,10)
 q.pole(0,0,1.073,.181,.118,stone,M.STONE,.625,16)
 q.pole(0,0,1.266,.218,.101,stone,M.STONE,.052,10)
 q.pole(0,0,1.459,.096,.072,stone,M.STONE,.346,14)
 if(!l)return
 let R=rng(265)
 for(let x of [-1.128,1.106])for(let z of [-1.271,-2.397,-3.322])bush(q,x,.733,z,.693,R.b(.72,1.159),R.pick([0x7e653b,0x674730,0x8a7937]),R,l)
 for(let i=0;i<8;i++){
  let u=q.sub(0,0,i*pi/4)
  u.pipe([0,1.246,.59],[0,.794,.762],.021,0x85abab,M.GLASS,.016,4)
 }
}
function arcade265(q,l){
 // Recessed upper balconies between the crowned gables.
 let h=11.715,w=26.908,n=5
 q.box(0,h*.5+1.897,-7.872,w,h-3.794,15.292,gold,M.STUCCO)
 q.box(0,1.987,-8.287,w,3.896,13.991,gold,M.STUCCO)
 q.box(0,3.972,0,w,.281,1.274,sand,M.STONE)
 let d=w/n
 for(let j=-2;j<=2;j++){
  let v=q.sub(d*j,.149)
  if(j%2===0){
   v.box(0,7.746,-.265,d-.114,8.002,.819,gold,M.STUCCO)
   v=v.sub(0,.151)
   let a=v.sub(0,.184)
   archGlass(a,l,2.034,8.637,10.113,.974,2,ebony,tea,0x7e766a)
   pane(a,0,1.821,4.754,6.994,2,ebony,23,l,.062,6.507)
   chapel(v.sub(0,.338),l,d+.38,5.299,11.612,1.199,gold,ecru,terra)
   vent(v.sub(0,.364),l,11.878)
  }else{
   for(let k of [-1,1]){
    archGlass(v.sub(k*1.127,-.281),l,1.905,4.376,6.331,.721,2,ebony,tea,0x776e61)
    pane(v,k*1.186,1.644,8.184,10.798,2,ebony,23,l,-.211,10.251)
   }
   deck(v,l,d-.056,8.114,1.034)
   v.pole(0,.777,8.115,3.727,.096,bark,M.PLANK,.113,5)
   v.box(0,11.526,.112,d,.194,1.676,aged,M.PLANK)
   redTile(v,l,d,11.666,-2.616,3.745,.953,terra)
   v.box(d*.472,12.157,-.644,.597,1.342,.384,sand,M.STUCCO)
   v.disk(d*.472,12.765,-.436,.303,.403,sand,M.STUCCO,12)
   v.disk(d*.472,12.787,-.413,.169,.239,bark,M.PLANK,10)
  }
  let t=v.sub(0,-.21)
  for(let k of [-1,1]){
   let a=t.sub(k*d*.25,.673)
   arcade(a,d*.45,.188,2.614,.681,3.833,.936,l,gold)
   a.box(d*.239,1.427,-.463,.215,2.651,.923,gold,M.STUCCO)
   pane(a,0,d*.461,.219,3.346,2,bark,23,l,-1.096,2.576)
  }
  lantern(t,0,2.741,.911,l)
 }
}
function bryantWing(q,l){
 // Frontage faces Lytton. Three large mosaic windows, projecting wood
 // sunshade, upper gable on the left and the offset terrace on the right.
 const w=20.58
 q.box(0,2.389,-6.697,w,4.684,13.416,gold,M.STUCCO)
 q.box(0,4.281,-6.596,w+.088,.086,13.48,tint(gold,.883),M.STONE)
 q.box(-5.036,4.952,-6.768,10.575,.664,13.613,gold,M.STUCCO)
 q.box(5.083,6.271,-6.656,10.433,3.89,13.371,gold,M.STUCCO)
 let R=rng(269)
 for(let i=0;i<3;i++){
  let t=q.sub(-8.346+3.369*i,.047)
  archGlass(t,l,2.708,.927,3.149,.757,4,ebony,tea,R.pick([0xb5c7cb,0xb3b8ad,0x94aab8]),2.892)
  tileBase(t,l,2.697)
  if(l)for(let s of [-1,1])t.box(s*1.424,3.121,.216,.366,.122,.319,sand,M.STONE)
 }
 let v=q.sub(5.021,.052)
 archGlass(v,l,3.296,.554,3.226,.932,3,ebony,sand,0x9a9589,2.563)
 for(let s of [-1,1]){
  let u=v.sub(2.751*s,.056)
  pane(u,0,1.522,.88,3.103,2,ebony,23,l,.064,2.152)
  tileBase(u,l,1.522)
  u.pole(-s*.914,.164,.863,2.236,.124,cream,M.STONE,.133,9)
  u.box(-s*.914,.458,.134,.408,.792,.346,gold,M.STONE)
  for(let y of [.881,3.117])u.box(-s*.914,y,.163,.393,.112,.413,sand,M.STONE)
  pane(v,2.626*s,2.381,5.267,7.326,2,ebony,23,l,.082,6.858)
  v.box(2.626*s,5.214,.15,2.646,.132,.295,sand,M.STONE)
  lantern(v,4.656*s,3.218,.286,l)
 }
 q.box(5.093,8.271,.018,10.634,.152,.311,sand,M.STONE)
 deck(q.sub(5.101,-.785),l,10.349,8.345,.694,iron,.822)
 for(let t of [-1,1])pots(q,5.071+t*3.991,-1.364,R,l,1.6,0,8.322)
 let back=q.sub(0,-3.181)
 back.box(0,8.096,-5.484,19.961,6.849,11.061,gold,M.STUCCO)
 for(let x of [-6.631,-3.321,.071,3.309,6.727]){
  archGlass(back.sub(x,.117),l,1.475,8.634,10.104,.729,2,ebony,tea,0x94856c)
  if(x<1)pane(back,x,1.466,5.389,7.344,2,ebony,23,l,.168,6.98)
 }
 redTile(back,l,20.428,11.486,-3.652,4.662,1.351,terra)
 let g=back.sub(-6.241,2.094)
 g.box(0,8.562,-2.682,6.714,6.438,5.606,gold,M.STUCCO)
 chapel(g.sub(0,.814),l,7.633,5.551,11.571,1.338,gold,aged,terra)
 for(let j=-1;j<=1;j++)archGlass(g.sub(j*1.636,.104),l,1.086,8.716,10.226,.602,2,ebony,tea,0x94785f,9.855)
 deck(back.sub(.706,0),l,6.263,8.317,1.396)
 let a=q.sub(-2.864,-.375)
 for(let i=-4;i<=4;i++)a.box(i*.668,7.654,-.519,.142,.201,3.694,bark,M.PLANK)
 a.box(0,7.529,.742,6.324,.169,.168,bark,M.PLANK)
 for(let j of [-2,2])bush(a,j,5.263,-.075,.819,1.021,0x525d2f,R,l,0xda615a)
 // Bryant return. Ground garage gate and small arcaded portal are at
 // different levels, with a line of French windows overhead.
 let side=q.sub(w*.5,-12.534,-pi/2)
 side.box(0,5.841,-4.576,24.094,11.566,8.831,gold,M.STUCCO)
 side.box(-4.187,8.112,-1.211,10.494,7.099,2.312,gold,M.STUCCO)
 for(let x of [-8.61,-6.115,-3.596,-1.047])pane(side,x,1.566,8.693,10.886,2,ebony,23,l,.079,10.513)
 for(let j of [-1,0,1])archGlass(side.sub(j*2.664-4.686,.081),l,1.544,4.681,6.211,.709,2,ebony,tea,0x898783)
 redTile(side,l,20.314,11.568,-3.427,4.374,1.189,terra)
 let garage=side.sub(-3.056,.159)
 garage.box(0,1.839,0,5.263,3.433,.338,stone,M.STONE)
 garage.box(0,1.723,.151,4.741,3.184,.087,ink,M.PLANK)
 if(l)for(let i=-10;i<=10;i++)garage.box(i*.204,1.694,.213,.068,3.123,.067,iron,M.METAL)
 let gate=side.sub(-7.088,.274)
 archGlass(gate,l,1.805,.101,2.664,.615,2,bark,tea,0x6f624e)
 door(gate,0,.217,1.535,2.527,aged,l,'265',true,23,true)
 for(let x of [-8.315,-5.817,-.289,5.453,9.348])lantern(side,x,3.341,.381,l)
 for(let j=0;j<3;j++){
  let v=side.sub(1.941+j*4.045,.093)
  for(let y of [1.164,4.966])pane(v,0,1.516,y,y+1.965,2,ebony,23,l,.116,y+1.386)
  archGlass(v,l,1.469,8.491,10.217,.927,2,ebony,sand)
  chapel(v.sub(0,.772),l,4.753,4.593,11.479,1.002,gold,aged,terra)
  deck(v,l,2.111,8.384,.863)
 }
 let e=q.sub(-w/2,-5.106,pi/2)
 for(let x of [-3.459,-.232,2.971]){
  archGlass(e.sub(x,.114),l,2.411,.703,2.91,.844,2,ebony,sand)
  pane(e,x,2.277,5.755,7.464,2,ebony,23,l,.319,6.868)
  archGlass(e.sub(x,.458),l,1.552,8.811,10.57,.648,2,ebony,sand)
 }
}
function courtyard(b,r,l){
 let f=new Frame(b,128.517,-164.612)
 arcade265(f,l)
 let bry=new Frame(b,152.614,-155.343,-.034)
 bryantWing(bry,l)
 let q=new Frame(b,132.321,-153.841)
 courtyardPosts(q,l)
 q.box(2.913,.099,-5.39,14.599,.139,12.328,0xb16a4c,M.BRICKWALK)
 q.box(-2.914,.953,0,1.154,1.712,.346,gold,M.STUCCO)
 q.box(6.593,1.061,0,8.447,1.944,.368,gold,M.STUCCO)
 q.box(6.637,2.061,.01,8.611,.14,.432,stone,M.STONE)
 q.box(10.83,1.054,-.78,.351,1.954,1.819,gold,M.STUCCO)
 let R=rng(284)
 for(let j=0;j<10;j++){
  let x=2.849+j*.747
  bush(q,x,1.796,.06,.721,R.b(.48,.887),R.pick([0x476028,0x4c6532,0x546a38]),R,l,R.pick([0xc13b42,0xe25181,0xe23765]))
  if(j%2===1)bush(q,x,.206,.473,.426,R.b(.344,.681),0x7c6733,R,l)
 }
 fountain(q.sub(4.211,-4.177),l)
 let rear=new Frame(b,137.432,-180.05,pi)
 rear.box(0,5.554,0,44.516,11.112,1.397,gold,M.STUCCO)
 for(let x=-6;x<=6;x++)for(let y of [.962,4.586,8.313])pane(rear,x*3.294,1.673,y,y+2.086,2,ebony,23,l,.781,y+1.648)
 redTile(rear,l,45.191,11.156,-2.858,4.493,1.486,terra)
}
export const tinneyRow={51654:annex,60124:tinney,60125:courtyard}
export function tinneyBlocks(g,r){
 if(r[0]===51654){
  g.poly(r[4])
  g.rect(new Frame(null,97.275,-157.162),0,0,8.774,6.379)
  g.rect(new Frame(null,106.243,-153.543),0,0,8.711,1.215)
  return true
 }
 if(r[0]===60124){
  g.poly(r[4])
  g.rect(new Frame(null,122.318,-153.332),0,0,4.617,1.822)
  g.rect(new Frame(null,113.269,-159.445),0,0,5.851,8.424)
  g.rect(new Frame(null,122.317,-161.214),0,0,13.047,3.676)
  return true
 }
 if(r[0]===60125){
  g.poly(r[4])
  g.rect(new Frame(null,135.832,-154.108),0,0,15.153,1.254)
  g.rect(new Frame(null,162.877,-169.619),0,0,1.255,21.167)
  return true
 }
}

