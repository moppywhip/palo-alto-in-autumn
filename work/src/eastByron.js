// The two pre-war buildings bracketing the big street evergreens. 624
// has an offset stack and a two-height plan. 630 has a gambrel and two
// glass gabled dormers, with a lower service wing running down Byron.
import {Frame,unit} from './mesh.js'
import {M,pi,tint,ceil,round,max,rng} from './palette.js'
import {paper,iron,pane} from './millwork.js'
import {tuft,greens,pots} from './garden.js'
import {sign} from './atlas.js'
import {side,sides,openings} from './eastMasonry.js'
import {casement,timberDoor,hipped,clipped,paving} from './eastHeritage.js'

const charcoal=0x737669,sage=0x828773,white=0xece9d8,burgundy=0x694438
const stone=0xb3a58e,soffit=0xbdb09c,drain=0x615a49
const chimney=b=>new Frame(b,741.13,15.324,pi-.003)
const entrance=b=>new Frame(b,743.071,15.447,pi-.003)
const bay=b=>new Frame(b,755.169,16.256,pi-.008)
function stack(f,l){
 const R=rng(624)
 f.box(0,2.091,-.406,1.328,4.137,1.319,stone,M.SPLITFACE)
 f.box(0,5.51,-.433,.923,2.961,1.109,stone,M.SPLITFACE)
 f.box(0,4.093,-.419,1.404,.121,1.379,soffit,M.STONE)
 f.box(0,6.912,-.426,1.085,.163,1.244,soffit,M.STONE)
 f.box(0,7.062,-.426,.777,.143,.738,0x5c4f3d,M.METAL)
 f.box(0,7.164,-.426,.927,.095,.911,burgundy,M.METAL)
 for(let s of sides){
  let x=s*.564
  f.beam([x,4.129,-.445],[s*.371,4.683,-.445],.208,1.185,stone,M.STONE)
 }
 if(l===2)for(let i=0;i<27;i++){
  let high=i>15,w=high?.921:1.325,y=.217+i*.251
  let m=i%2?3:4
  for(let j=0;j<m;j++){
   let c=R.pick([0xaa9b8b,0xae9e84,0xa09179,0xb6a993,0xcfc2ab])
   f.box(w*((j+.5)/m-.5),y,high?.141:.267,w/m-.019,.229,R.b(.043,.079),c,M.STONE,29)
  }
 }
}
function garage624(q,l){
 const wood=0x705144
 q.box(0,1.301,.013,2.534,2.362,.173,0x4f4437,M.PLANK)
 for(let j=0;j<5;j++){
  let y=.411+j*.443
  q.box(0,y,.107,2.421,.423,.093,tint(wood,j%2?1.03:.981),M.PLANK)
  if(l)for(let i=0;i<4;i++)q.box((i-1.5)*.595,y,.158,.533,.341,.048,j===4?0x645d4d:0x825e4b,j===4?M.GLASS:M.PLANK)
 }
 for(let s of sides)q.box(s*1.309,1.331,.112,.127,2.546,.208,white,M.PLANK)
 q.box(0,2.517,.113,2.711,.138,.214,white,M.PLANK)
}
function ribbons(f,w,t,l,depth=.532){
 f.box(w/2,t-.053,depth*.473,w+.041,.167,depth+.073,burgundy,M.PLANK)
 f.box(w/2,t+.053,depth*.948,w+.099,.075,.085,0x524d3e,M.METAL)
 f.box(w/2,t-.184,depth*.411,w+.018,.113,depth*.841,soffit,M.PLANK)
 if(l&&w>1.287){
  const n=round(w/.719)
  for(let j=0;j<n;j++)f.box(w*((j+.5)/n),t-.246,depth*.456,.061,.074,depth*.818,tint(soffit,.813),M.PLANK)
 }
}
function lowerWing(b,r,l){
 const R=rng(62.477),h=3.239
 b.poly([r[4]],h,0x827969,M.GRAVEL)
 for(let i=0;i<r[4].length/2;i++){
  let f=side(b,r,i),w=f.len
  if(i===4){
   let [q,a]=openings(f,w,0,h,charcoal,M.STUCCO,[[.192,1.717,.221,2.631,.812],[1.879,3.086,.808,2.536,.812]])
   timberDoor(q,l,1.302,.229,2.604,0x524637,white,'624',.681)
   casement(a,l,0,.829,2.519,1.126,1,2,white,.718)
   f.flat(1.567,.146,.165,3.179,1.544,0xa39882,M.CONCRETE)
   f.box(.151,1.694,.389,.137,3.162,.118,0x615441,M.PLANK)
  }else{
   f.front(w/2,h/2,0,w+.013,h+.017,charcoal,M.STUCCO)
   if(i===8)garage624(f.sub(w/2,0),l)
   else if(i===6)casement(f,l,2.521,1.073,2.493,1.983,2,1,white,.771)
   else if(w>3.653){
    let n=ceil(w/4.213)
    for(let j=0;j<n;j++)casement(f,l,(j+.5)*w/n,.997,2.541,1.289,1,2,white,R.b(.145,.61))
   }
  }
  ribbons(f,w,h,l,i===8?1.081:.428)
  if(w>3.202)f.pole(.127,.076,.133,3.12,.039,drain,M.METAL,.041,6)
 }
 const wing=side(b,r,8)
 for(let s of sides)wing.box(wing.len/2+s*1.303,1.552,.966,.135,2.841,.165,burgundy,M.PLANK)
}
const upper624=[744.176,30.907,744.934,30.91,744.903,15.444,741.085,15.457,741.092,16.948,736.713,16.967,736.721,30.712,740.447,30.939,740.454,32.33,744.168,32.308]
function upperWing(b,l){
 const t=6.164
 b.poly([upper624],t,0x938b78,M.GRAVEL)
 for(let i=0;i<upper624.length/2;i++){
  let f=side(b,[0,0,0,0,upper624],i),w=f.len
  f.front(w/2,4.672,0,w+.012,2.989,charcoal,M.STUCCO)
  ribbons(f,w,t,l,.641)
  if(i===2){
   casement(f,l,1.684,3.504,5.719,2.137,3,4,white,.097)
   for(let j=0;j<16;j++)if(l)f.box(.519+j*.151,3.873,.199,.023,.688,.031,iron,M.METAL)
   f.box(1.666,4.239,.2,2.411,.041,.05,iron,M.METAL)
   f.box(1.666,3.518,.127,2.507,.099,.268,tint(white,.797),M.STONE)
  }else if(i===4){
   for(let j of [1.239,3.107])casement(f,l,j,4.033,5.357,1.061,1,2,white,j>2?.66:.107)
  }else if(i===5){
   for(let j of [1.139,3.153,10.076,12.295])casement(f,l,j,3.994,5.409,1.173,1,2,white,.629)
   casement(f,l,6.649,3.579,5.75,2.481,3,4,white,.214)
  }else if(w>2.801){
   let n=round(w/3.033)
   for(let j=0;j<n;j++)casement(f,l,(j+.5)*w/n,4.041,5.312,1.104,1,2,white,.364)
  }
  if(w>4.082)f.pole(w-.22,.057,3.211,2.89,.034,drain,M.METAL,.036,6)
 }
}
function court624(b,l){
 // The shared concrete and asphalt drive passes through to rear parking.
 const q=new Frame(b,733.193,21.863,pi),R=rng(64.84)
 paving(q.sub(1.411,0),3.355,12.031,0,0x97938a,M.ROAD,.157)
 paving(q.sub(-1.943,0),3.21,12.031,0,0xc3baac,M.CONCRETE,.154)
 q.flat(.256,.158,-8.52,3.641,17.282,0x928b7e,M.ROAD)
 q.box(-.256,.196,5.954,.129,.139,11.91,0xb8ac93,M.CONCRETE)
 let v=entrance(b)
 paving(v.sub(-.831,0),1.345,5.628,0,0xb7ae9e)
 clipped(v.sub(3.159,4.139),l,7.006,.533,.651,62.42,0xf4c6a5,true)
 clipped(v.sub(3.485,1.897),l,6.172,1.061,2.091,62.43,0xefcb8b)
 clipped(v.sub(-2.379,2.989),l,1.177,.951,1.683,62.44,0xd5b683)
 if(l){
  for(let j=0;j<17;j++){
   let x=R.b(.439,5.628),z=R.b(.581,3.914)
   tuft(v,x,.171,z,.914,.75,R.pick(greens),R)
  }
  pots(v,-.086,1.122,R,l,.825,0xe38b43)
 }
 const plaque=v.sub(.371,3.378)
 plaque.box(0,.849,0,.126,1.426,.099,0x4f5346,M.METAL)
 plaque.box(0,1.437,0,1.103,.518,.113,0x625c4e,M.PLANK)
 sign(plaque,0,1.458,.069,.719,.193,'624',paper,'Sans',592,4)
}
export function stoneOffice(b,r,l){
 lowerWing(b,r,l)
 upperWing(b,l)
 stack(chimney(b),l)
 court624(b,l)
}


const warmWhite=0xf7f2df,paleGray=0xd5d2c2,olive=0x9d9d8e,loden=0x3e4b44
// A continuous four-pitch skin. The lower two changes of slope are
// visible above the door. Clipped gables close both street returns.
const gambrelProfile=[
 [.764,3.398],[-.232,5.975],[-1.387,6.984],[-3.476,7.347],
 [-12.811,7.347],[-14.825,6.984],[-15.977,5.968],[-16.797,3.42]
]
function gambrel(f,l){
 const w=11.587,x=w/2
 for(let i=1;i<gambrelProfile.length;i++){
  const [z,y]=gambrelProfile[i-1],[Z,Y]=gambrelProfile[i],dy=Y-y
  const tone=i===1||i===7?loden:0x626a63
  f.b.quad(f.p(-x,y,z),f.p(x,y,z),f.p(x,Y,Z),f.p(-x,Y,Z),tone,M.ROOF,unit(-dy*f.v,z-Z,dy*f.u),[0,0,w/2.511,Math.hypot(z-Z,dy)/2.484])
  f.box(0,y+.013,z,w+.077,.063,.069,tint(tone,.835),M.METAL)
  for(let s of sides){
   const X=(x-.299)*s
   f.b.quad(f.p(X,3.246,Z),f.p(X,3.246,z),f.p(X,y,z),f.p(X,Y,Z),paleGray,M.CLAP,unit(s*f.u,0,s*f.v),[Z/2.48,0,z/2.48,(max(Y,y)-3.03)/2.55])
   f.beam([s*x,y-.059,z],[s*x,Y-.062,Z],.173,.124,warmWhite,M.PLANK)
   f.beam([s*(x-.067),y-.228,z],[s*(x-.071),Y-.229,Z],.373,.082,tint(paleGray,.897),M.PLANK)
  }
 }
 for(let s of sides){
  let q=f.sub(s*5.501,-8.047,-s*pi/2)
  for(let x of [-5.031,-1.922,1.956,5.077])casement(q,l,x,4.257,5.817,1.299,2,2,warmWhite,.32)
  q.box(0,3.331,.008,16.661,.097,.154,warmWhite,M.METAL)
  for(let j of sides)q.box(j*7.897,1.821,.071,.129,3.138,.101,warmWhite,M.PLANK)
 }
 f.box(0,3.218,.37,w+.184,.225,.941,warmWhite,M.PLANK)
 f.box(0,3.055,.261,w+.052,.109,.911,tint(warmWhite,.867),M.PLANK)
 f.box(0,3.362,.876,w+.199,.107,.123,tint(paleGray,.817),M.METAL)
 f.box(0,3.234,-16.282,w+.188,.179,.781,warmWhite,M.PLANK)
 if(l)for(let j=0;j<19;j++)f.box((j-9)*.61,3.013,.339,.086,.129,.727,warmWhite,M.PLANK)
}
function dormer(f,l){
 // Glazed lower rectangles below two triangular attic lights.
 let w=1.986,h=5.831,b=4.979,t=6.681,x=w/2
 f.box(0,b-.097,-.487,w+.23,.217,1.117,paleGray,M.PLANK)
 pane(f,0,w,b,h,4,white,23,l,.028,5.414,.053,0x766f61)
 f.b.tri(f.p(-x,h,.008),f.p(x,h,.008),f.p(0,t,.008),0x6e6255,M.WINDOW)
 f.box(0,h,.053,w+.174,.121,.118,warmWhite,M.PLANK)
 f.box(0,(h+t)/2,.039,.081,t-h,.116,warmWhite,M.PLANK)
 for(let s of sides){
  const X=x*s,Z=-1.873
  f.b.quad(f.p(X,b,0),f.p(X,h,0),f.p(X,h,Z),f.p(X,b,Z),olive,M.CLAP,unit(s*f.u,0,s*f.v))
  f.b.quad(f.p(X,h,.109),f.p(0,t,.109),f.p(0,t,Z),f.p(X,h,Z),loden,M.ROOF,unit(s*f.u*(t-h),x,s*f.v*(t-h)))
  f.beam([X,h,.138],[0,t,.138],.139,.143,warmWhite,M.PLANK)
  f.beam([X*1.079,h-.029,.133],[0,t+.131,.133],.057,.224,tint(loden,.883),M.METAL)
  f.box(X,(b+h)/2,.062,.116,h-b+.133,.135,warmWhite,M.PLANK)
  f.box(X*.988,h-.036,-.823,.17,.097,1.866,tint(paleGray,.898),M.PLANK)
 }
 if(l)for(let s of sides)f.box(s*.458,h+.218,.033,.036,.419,.056,warmWhite,M.PLANK)
}
function roundCasing(f,l,x,w,y=1.044,h=1.531){
 let q=f.sub(x,.012),t=y+h,r=w/2
 q.arch(0,y,.011,w,h,0x706a5e,M.WINDOW,l?14:7)
 q.ring(0,t-r,.029,r,r,.087,warmWhite,M.PLANK,l?15:6)
 for(let s of sides)q.box(s*(r+.037),y+(h-r)/2,.056,.084,h-r+.091,.125,warmWhite,M.PLANK)
 q.box(0,t-r,.064,w+.091,.048,.087,paleGray,M.PLANK)
 q.box(0,y+h*.409,.069,w+.137,.064,.09,paleGray,M.PLANK)
 q.box(0,y-.089,.061,w+.232,.148,.157,warmWhite,M.PLANK)
 q.box(0,t+.035,.039,w+.184,.131,.121,warmWhite,M.PLANK)
 if(l){
  for(let j of [-1,0,1])q.pipe([0,t-r,.073],[j*w*.353,t-r+(j?r*.707:r),.072],.016,warmWhite,M.PLANK,.017,5)
  q.box(0,y+.007,.086,w+.301,.052,.218,warmWhite,M.PLANK)
 }
}
function paneledBay(f,l){
 f.front(0,1.692,.002,11.032,3.351,paleGray,M.CLAP)
 f.box(0,.336,.071,11.051,.456,.13,0x928d7a,M.STONE)
 f.box(0,.584,.073,11.061,.089,.143,warmWhite,M.PLANK)
 for(let x of [-2.274,-1.246,.163,2.876,4.59])roundCasing(f,l,x,.76)
 casement(f,l,-4.343,.813,2.512,1.091,1,2,warmWhite,.342)
 timberDoor(f.sub(1.558,.038),l,1.196,.454,2.58,0x5b625a,warmWhite,'630',.704)
 f.box(1.558,2.672,.131,1.513,.132,.237,warmWhite,M.PLANK)
 for(let k of sides){
  let u=1.558+k*.718
  f.box(u,1.542,.151,.086,2.27,.223,warmWhite,M.PLANK)
  f.box(u,2.56,.173,.171,.166,.216,warmWhite,M.PLANK)
 }
 f.box(1.558,.279,.598,1.683,.351,1.117,0xa38c75,M.STONE)
 f.box(1.558,.179,1.292,1.689,.153,.344,0xc4b395,M.STONE)
 for(let s of sides){
  let q=f.sub(s*5.492,-8.037,-s*pi/2)
  q.front(0,1.649,0,16.115,3.351,paleGray,M.CLAP)
  for(let j of [-2,-1,0,1,2])casement(q,l,j*3.253,.966,2.476,1.508,2,2,warmWhite,.581)
 }
 const back=f.sub(0,-16.107,pi)
 back.front(0,1.65,0,11.051,3.37,paleGray,M.CLAP)
 casement(back,l,2.223,1.034,2.533,1.371,2,2,warmWhite,.553)
 // Side porch and a shallow roof continuation over the eastern walk.
 const ext=f.sub(-4.309,.987)
 ext.box(0,2.998,-.056,2.813,.209,2.303,warmWhite,M.PLANK)
 ext.box(0,3.123,-.063,3.017,.111,2.446,loden,M.ROOF)
 ext.box(0,.298,-.031,2.644,.335,2.207,0xb5a895,M.CONCRETE)
 for(let x of [-1.146,1.143]){
  ext.box(x,1.639,.958,.102,2.488,.143,warmWhite,M.PLANK)
  ext.box(x,.655,.956,.178,.376,.221,warmWhite,M.PLANK)
  ext.box(x,2.763,.948,.167,.173,.19,warmWhite,M.PLANK)
 }
 for(let j=0;j<2;j++)ext.box(0,.289-j*.071,1.191+j*.281,2.474,.199-.054*j,.321,0xc1b099,M.STONE)
 if(l)for(let j=0;j<6;j++)ext.box(-1.169,2.677,.869-.275*j,.11,.467,.055,warmWhite,M.PLANK)
 ext.box(0,2.738,1.046,.767,.218,.125,olive,M.PLANK)
 sign(ext,0,2.748,1.116,.51,.135,'630',paper,'Fraunces',671,3)
}
function byronWing(f,l){
 let q=f.sub(2.699,-20.294),R=rng(630)
 q.box(0,2.411,0,8.491,4.819,6.058,olive,M.CLAP)
 q.box(-2.336,1.665,2.403,6.317,3.261,3.703,paleGray,M.CLAP)
 q.box(-2.334,3.277,2.383,6.434,.198,3.94,loden,M.ROOF)
 hipped(q,8.917,6.599,4.793,5.935,l,0x69665c,paleGray,M.ROOF,.284,.345)
 for(let s of sides){
  const p=q.sub(s*4.251,.037,-s*pi/2)
  for(let i of [-1,1])casement(p,l,i*1.357,2.647,4.221,1.411,2,2,white,.445)
 }
 let r=q.sub(.095,-3.045,pi)
 for(let s of sides)casement(r,l,s*2.461,2.914,4.224,1.281,2,2,white,.636)
 timberDoor(r,l,1.008,.179,2.359,0x5e5142,paleGray)
 if(l)pots(r,1.16,.581,R,l,.787)
 // Single-storey projection visible behind the clipped hedge.
 const sun=f.sub(6.055,-3.187)
 sun.box(0,1.566,0,1.561,3.089,4.166,paleGray,M.CLAP)
 sun.box(0,3.147,0,1.816,.176,4.473,warmWhite,M.PLANK)
 sun.box(0,3.258,0,1.916,.078,4.556,loden,M.ROOF)
 casement(sun.sub(0,2.091),l,0,1.105,2.492,1.048,1,2,warmWhite,.547)
 casement(sun.sub(.803,0,-pi/2),l,0,1.077,2.549,2.451,3,2,warmWhite,.397)
}
function yard630(f,l){
 const R=rng(630.178)
 paving(f.sub(1.562,1.316),1.419,4.972,0,0xbdb19e)
 paving(f.sub(-4.295,2.572),1.659,3.623,0,0xa99480,M.BRICKWALK)
 for(let [x,z,w] of [[4.731,3.886,4.718],[-1.313,3.971,3.982],[-5.639,3.681,.777]]){
  clipped(f.sub(x,z),l,w,1.477,.956,625+x,0,true)
  clipped(f.sub(x,z-1.529),l,w*.792,.667,1.233,63.71+x,0xeac4a3)
 }
 for(let x of [-5.861,6.983])clipped(f.sub(x,-1.661,pi/2),l,9.49,1.326,.659,x+637,0,true)
 const directory=f.sub(-2.617,4.003)
 directory.box(0,.892,0,1.225,1.429,.169,0x635e55,M.PLANK)
 directory.box(0,1.629,0,1.336,.085,.218,0x78776c,M.METAL)
 directory.box(0,1.106,.099,1.058,.893,.039,0x8e887a,M.PLANK)
 sign(directory,0,1.383,.127,.783,.212,'630',paper,'Fraunces',639,7)
 sign(directory,0,1.148,.124,.983,.085,'UNIVERSITY AVENUE',paper,'Sans',592,3)
 if(l){
  for(let j=0;j<3;j++)directory.front(0,.996-j*.085,.128,.867,.043,0xb1ab9e)
  for(let j=0;j<13;j++){
   let x=R.b(-2.843,6.279)
   if(Math.abs(x-1.539)>.887)tuft(f,x,.154,4.341,.711,.371,R.pick(greens),R)
  }
 }
 // A small branching light at the eastern approach, behind the walk.
 let a=f.sub(-1.641,4.633)
 a.pole(0,0,.109,1.15,.034,warmWhite,M.METAL,.033,7)
 for(let j of [-1,1]){
  a.pipe([0,1.001,0],[j*.127,1.173,0],.023,warmWhite,M.METAL,.024,5)
  a.ball(j*.139,1.227,0,.079,paper,M.GLOW,.098,.078,7)
 }
}
export function gambrelOffice(b,r,l){
 const f=bay(b)
 paneledBay(f,l)
 gambrel(f,l)
 for(let x of [-2.797,2.477])dormer(f.sub(x,.334),l)
 byronWing(f,l)
 yard630(f,l)
}
export function byronWalls(g){
 let f=entrance(null)
 g.rect(chimney(null),0,-.414,1.334,1.327,.109)
 g.post(f,.171,.378,.111)
 g.post(f,.375,3.361,.118)
 g.rect(f,3.479,1.802,5.869,1.655,.105)
 for(let s of sides)g.disc(735.271+s*1.306,20.838,.159)
 f=bay(null)
 g.rect(f,-4.287,1.182,2.67,2.553,.107)
 g.rect(f,1.563,.701,1.699,1.439,.115)
 g.rect(f,-2.616,4.006,1.248,.175,.094)
 g.post(f,-1.641,4.631,.068)
 for(let [x,z,w] of [[4.722,3.889,4.673],[-1.316,3.973,3.922],[-5.62,3.688,.739]])g.rect(f,x,z,w,.867,.109)
 for(let x of [-5.862,6.991])g.rect(f,x,-1.668,.591,9.489,.115)
}
