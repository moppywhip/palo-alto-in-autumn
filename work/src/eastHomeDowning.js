// T. B. Downing building, 706 Cowper. The 1890s corner tower faces Forest.
// Profile heights from registered 3DEP returns. The raised double entrance,
// ornamental woodwork and top lights are modeled separately from the walls.
import {downingLots} from './eastHome454.js'
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,sin,cos,abs,rng,hypot,tint,round} from './palette.js'
import {sash,spindles,lathe,skirt} from './carpentry.js'
import {downspout,course,sconce} from './woodwork.js'
import {bush,gardenTree} from './garden.js'
import {sign} from './atlas.js'
import {pair,skin,molding,sashCap,dentils,landing,pave,border,scallops} from './eastHomeParts.js'

const pearl=0xede9d9,vellum=0xf2ebd6,white=0xf5f0e2,detail=0xd2cbb6,olive=0x928b70
const bruise=0x342723,umber=0x665946,wood=0x5b3629,brass=0xb09a61
const roof=0x79533d,dark=0x55453c,front=494.234,center=303.267
const sill=1.188,eave=7.992
function filigree(f,l,x,y,w,h,c=white){
 if(!l)return
 const v=f.sub(x,.097,0,y)
 v.front(0,0,0,w,h,detail,M.PLA)
 for(let s of pair){
  v.box(0,s*h/2,.013,w,.049,.043,c,M.PLA,29)
  v.box(s*w/2,0,.013,.048,h,.043,c,M.PLA,29)
 }
 if(l<2)return
 v.disk(0,0,.019,h*.243,h*.246,c,M.PLA,9)
 for(let s of pair){
  v.ring(w*.239*s,.032,.027,w*.221,h*.296,.027,c,M.PLA,9,.06,pi-.061)
  v.ring(w*.245*s,-.046,.029,w*.195,h*.182,.027,c,M.PLA,8,pi+.053,TAU-.062)
  for(let j=0;j<3;j++){
   let a=j*pi/3
   v.sub(s*w*.233,.031,0,0).beam([-.073*cos(a),-.063*sin(a),0],[.074*cos(a),.068*sin(a),0],.042,.035,c,M.PLA)
  }
 }
}
// Slim corbels and paired hanging finials pick up the ring of the tower.
function corbel(q,x,z,y,l,k=1){
 const p=q.sub(x,z,0,y)
 p.box(0,-.208*k,.073*k,.123*k,.418*k,.147*k,vellum,M.PLA)
 p.box(0,-.052*k,.122*k,.143*k,.096*k,.236*k,white,M.PLA)
 if(l===2){
  p.beam([0,-.422*k,.083*k],[0,-.068*k,.268*k],.103*k,.113*k,vellum,M.PLA)
  p.pole(0,.078*k,-.504*k,.142*k,.034*k,white,M.PLA,.083*k,7,false)
  p.ball(0,-.514*k,.078*k,.056*k,white,M.PLA,.072*k,.056*k,6)
 }
}
function fanlight(q,l,x,z,b,w,h,lites=4){
 const f=q.sub(x,z)
 sashCap(f,l,0,.016,b,b+h,w,1,olive,0,0x7b8e92,detail)
 if(!l)return
 for(let j=0;j<lites;j++){
  const u=w*((j+.5)/lites-.5)
  f.box(u-w/(2*lites),b+h*.5,.096,.035,h,.034,white,M.PLA)
  f.ring(u,b+h-.188,.108,w/lites*.442,.157,.021,white,M.PLA,8)
 }
 f.box(0,b+.168,.101,w,.034,.041,vellum,M.PLA)
 for(let j=0;j<lites;j++)f.disk(w*((j+.5)/lites-.5),b+.084,.113,.057,.061,j%2?0xbc9042:0x54716c,M.GLASS,7)
}
function tower(f,l){
 const q=f.sub(3.769,-.387),r=1.691,n=12
 // One face points down Cowper and another toward Forest.
 const radius=r*cos(pi/n),width=2*r*sin(pi/n)
 const R=rng(706)
 q.pole(0,0,.063,1.142,1.825,0xc8bc9e,M.STONE,1.827,20)
 q.pole(0,0,1.101,6.78,r-.073,vellum,M.CLAP,r-.073,n)
 q.pole(0,0,7.838,1.713,r+.092,pearl,M.PLA,r+.122,26)
 for(let [y,s,k,h,c] of [
  [1.116,1.912,1.898,.114,white],[1.227,1.739,1.714,.729,pearl],[1.911,1.818,1.818,.116,detail],
  [4.074,1.748,1.862,.202,detail],[4.252,1.876,1.876,.066,white],
  [4.292,1.835,1.813,.483,pearl],[4.754,1.875,1.847,.149,olive],
  [7.324,1.728,1.869,.128,detail],[7.437,1.905,1.893,.162,white],
  [7.596,1.868,1.962,.309,pearl],[7.89,2.008,2.004,.124,white],
  [7.988,1.929,1.851,.162,detail],[8.125,1.84,1.835,.047,white],
  [9.026,1.791,1.886,.093,detail],[9.114,1.918,1.955,.151,vellum],
  [9.243,2.004,2.002,.079,olive],[9.313,2.066,2.013,.092,white]
 ])q.pole(0,0,y,h,s,c,M.PLA,k,l?32:18,false)
 for(let j=-1;j<=5;j++){
  const a=j*TAU/n,v=q.sub(0,0,-a).sub(0,radius)
  v.front(0,4.371,0,width+.013,6.436,pearl,M.CLAP)
  if(!(j%2)){
   for(let [low,t] of [[1.995,3.871],[4.972,7.194]]){
    const w=width-.062
    sash(v,0,(low+t)/2,.028,w,t-low,1,white,l,1,R.pick([0x77838b,0x9b9485,0x958875]))
    if(!l)continue
    for(let s of pair)v.box(s*(width/2-.022),(low+t)/2,.143,.05,t-low+.141,.113,olive,M.PLA)
    if(l===2&&j===2){
     v.front(0,(low+t)/2,.082,w-.071,t-low-.126,0x968a73,M.BLINDS,[0,0,1,1])
     for(let x of [-.223,0,.223])v.front(x,(low+t)/2,.103,.026,t-low,white,M.PLA)
    }
   }
  }else{
   for(let level of [1.938,4.885]){
    v.front(0,level+1.182,.019,width-.108,2.114,detail,M.PLA)
    if(!l)continue
    for(let s of pair)v.box(s*(width/2-.057),level+1.18,.076,.087,2.216,.139,olive,M.PLA)
    const n=level>4?4:3
    for(let k=0;k<n;k++)filigree(v,l,0,level+.35+k*.536,.557,.389)
   }
  }
 }
 if(l)for(let i=0;i<26;i++){
  const a=i*TAU/26,v=q.sub(0,0,-a).sub(0,1.831)
  corbel(v,0,-.033,9.159,l,.729)
  if(l===2){
   dentils(v,l,0,9.251,.104,.444,white,.118)
   v.box(0,7.765,.062,.051,.282,.027,tint(white,.933),M.PLA)
  }
 }
 // Cedar cupola. The two lower courses flare very slightly beyond the eave.
 const apex=12.932
 q.pole(0,0,9.392,.382,2.064,roof,M.ROOF,1.737,32)
 q.pole(0,0,9.769,apex-9.769,1.751,tint(roof,.871),M.ROOF,.053,32)
 if(l===2)for(let i=1;i<18;i++){
  const a=i/19,d=.548*(apex-9.773)*(1-a)+.045
  q.pole(0,0,9.77+(apex-9.77)*a,.022,d+.027,tint(roof,1.121),M.ROOF,d+.009,28,false)
 }
 q.pole(0,0,apex-.041,.307,.147,detail,M.METAL,.034,10)
 q.pole(0,0,apex+.129,.636,.034,0x756747,M.METAL,.009,7)
 q.ball(0,apex+.221,0,.11,olive,M.METAL,.102,.11)
 q.ball(0,apex+.467,0,.057,brass,M.METAL)
}


function verge(f,l,w,y,h,depth,cap=false){
 const X=w*.5
 const p=f.p(-X,y,.001),q=f.p(X,y,.001),r=f.p(0,y+h,.001)
 if(l===2&&w>3.45)for(let j=0;j<5;j++){
  const width=w*(1-(j+.982)*.14/h)-.39
  scallops(f,l,0,y+.012+j*.14,.025,width,.14,white,.186,.143)
 }
 f.b.tri(p,q,r,vellum,M.PLA,[-f.v,0,f.u],[0,0,w/2.178,0,X/2.178,h/2.18])
 for(let s of pair){
  const A=f.p(X*s,y,-depth),B=f.p(X*s,y,.317),C=f.p(0,y+h,.317),D=f.p(0,y+h,-depth)
  f.b.quad(A,B,C,D,dark,M.ROOF,unit(f.u*h*s,X,f.v*h*s),[0,0,depth/2.163,hypot(X,h)/2.196])
  f.beam([0,y+h-.067,.253],[s*X,y-.067,.253],.192,.225,white,M.PLA)
  f.b.quad(f.p(s*X,y-.138,0),f.p(0,y+h-.139,0),f.p(0,y+h-.139,.286),f.p(s*X,y-.138,.286),detail,M.PLA)
  if(!l)continue
  f.beam([0,y+h-.152,.353],[s*X,y-.152,.353],.061,.093,detail,M.PLA)
  f.beam([0,y+h+.018,.346],[s*(X+.109),y-.037,.346],.077,.136,vellum,M.PLA)
  if(l===2)for(let j=0,n=round(X/.166);j<n;j++){
   const u=(.5+j)/n
   f.box(s*u*X,y+h*(1-u)-.193,.311,.089,.118,.086,white,M.PLA,29)
  }
 }
 molding(f,l,0,y-.096,.024,w-.177,white)
 if(cap&&l)for(let i=1;i<8;i++){
  const u=i/8
  f.front(0,y+h*u,.016,w*(1-u)*.908,.026,detail,M.PLA)
 }
}
function gabledWindow(f,l,y,w,t){
 sash(f,0,y+.577,.063,w,.648,1,olive,l,0,0x6e7577)
 molding(f,l,0,y+.986,.049,w+.424,white)
 molding(f,l,0,y+.144,.057,w+.355,white)
 if(l)for(let j=1;j<6;j++)f.front(w*(j/6-.5),y+.576,.126,.021,.623,vellum)
 if(l)for(let i=1;i<3;i++)f.front(0,y+.25+.642*i/3,.131,w,.024,vellum)
 if(l&&t>1.576)filigree(f,l,0,y+1.337,1.096,.318)
}
function roofline(f,l){
 const x=.481,x0=-4.037,x1=5.001,y=8.148,t=12.509,z=.219,z0=-15.882
 const peak=f.p(x,t,-2.009),tail=f.p(x,t,-13.062)
 for(let side of pair){
  const u=side>0?x1:x0
  const A=f.p(u,y,z),B=f.p(u,y,z0)
  f.b.quad(A,B,tail,peak,dark,M.ROOF,unit(side*f.u*(t-y),abs(u-x),side*f.v*(t-y)),[0,0,6.315,2.428])
  f.box(u,y-.139,(z+z0)/2,.159,.264,z-z0,vellum,M.PLA)
  for(let [v,w] of [[z,-2.009],[z0,-13.062]])f.beam([u,y+.032,v],[x,t+.036,w],.067,.127,tint(dark,1.218),M.ROOF)
 }
 for(let [v,w,P] of [[z,-2.009,peak],[z0,-13.062,tail]]){
  let s=v>0?1:-1
  f.b.tri(f.p(x0,y,v),f.p(x1,y,v),P,roof,M.ROOF,unit(-f.v*(t-y)*s,abs(v-w),f.u*(t-y)*s),[0,0,3.31,0,1.66,2.037])
 }
 f.box(x,t+.02,-7.523,.139,.096,11.206,tint(dark,1.123),M.ROOF)
 const q=f.sub(1.136,-.254)
 skin(q,0,-.729,3.429,1.481,8.193,9.781,pearl,M.CLAP)
 verge(q,l,3.874,9.757,1.987,2.827)
 sash(q,0,10.196,.041,1.251,.512,1,detail,l,0,0x57585a)
 const wing=f.sub(-1.368,1.426)
 skin(wing,0,-2.693,3.775,5.41,4.756,8.208,pearl)
 for(let s of pair)wing.box(s*1.807,6.462,.066,.153,3.399,.117,white,M.PLA)
 molding(wing,l,0,7.944,.084,4.12,white)
 dentils(wing,l,0,7.769,.091,3.843,white)
 verge(wing,l,4.657,8.193,2.372,4.639,true)
 gabledWindow(wing,l,8.247,1.203,2.372)
 sashCap(wing,l,0,.014,5.267,7.303,1.642,1,olive,1,0x95938d,detail)
 if(l){
  wing.front(0,6.778,.094,1.48,.985,0xd7d1c0,M.FABRIC)
  wing.box(0,6.269,.107,1.479,.033,.039,olive,M.METAL)
  for(let s of pair)corbel(wing,s*1.843,.062,7.901,l,1.192)
 }
 for(let s of pair){
  let side=wing.sub(s*1.891,-1.383,-s*pi/2)
  sashCap(side,l,0,.003,5.446,7.203,.937,1,detail,1,0x928d82,vellum)
 }
 if(l===2){
  // The shallow skylights sit on the west slope facing the parking drive.
  for(let z of [-1.167,-.171]){
   const panel=f.sub(-1.368,1.426+z-1.013)
   const A=panel.p(-.393,10.234,.333),B=panel.p(-1.338,9.271,.333)
   const C=panel.p(-1.338,9.271,-.338),D=panel.p(-.393,10.234,-.338)
   f.b.quad(A,B,C,D,0xb2b2ae,M.GLASS)
  }
 }
}
function doors(q,l){
 q.box(0,2.597,.057,2.119,2.813,.143,vellum,M.PLA)
 for(let s of pair){
  const f=q.sub(s*.447,.132)
  f.box(0,2.408,.021,.886,2.459,.094,wood,M.PLA)
  f.front(0,2.822,.074,.641,.998,0x99856d,M.WINDOW,[0,0,1,1])
  if(l)for(let k of pair){
   f.box(k*.342,2.827,.095,.053,1.12,.056,umber,M.PLA)
   f.box(0,2.827+k*.529,.093,.717,.069,.059,umber,M.PLA)
   f.box(k*.177,1.774,.086,.298,.801,.051,inkPaint(s,k),M.PLA)
  }
  if(l===2){
   f.pole(-s*.364,.162,2.138,.227,.022,brass,M.CHROME)
   f.box(-s*.358,2.237,.106,.106,.326,.065,brass,M.METAL)
   f.front(0,2.841,.113,.639,.037,wood,M.PLA)
  }
 }
 q.front(0,3.761,.156,1.782,.286,0x594339,M.GLASS)
 if(l)sign(q,0,3.774,.171,.49,.153,'706',0xf8df96,'Fraunces',617,9)
 molding(q,l,0,3.951,.107,2.179,white)
 for(let s of pair)q.box(s*.973,2.544,.178,.114,2.631,.167,vellum,M.PLA)
 if(l===2){
  sconce(q,-1.163,3.138,.013,l)
  sconce(q,1.167,3.138,.013,l)
 }
}
function inkPaint(s,k){return s===k?0x48281e:0x532e1d}


function roundBay(f,l){
 const q=f.sub(0,.88)
 skin(q,0,-.467,2.176,.957,.154,4.927,vellum)
 for(let s of pair){
  const side=q.sub(s*1.093,.015,-s*.654)
  const k=side.sub(s*.841,0)
  k.front(0,2.461,0,1.707,4.892,vellum,M.CLAP)
  k.front(0,.632,.019,1.698,1.141,pearl,M.PLA)
  sashCap(k,l,0,.025,1.952,4.129,.899,1,olive,1,0x7e7970,detail)
  k.box(0,1.191,.093,1.877,.182,.187,vellum,M.PLA)
  if(l){
   k.front(0,3.628,.062,.788,.898,0xd0c7b1,M.BLINDS,[0,0,1,1])
   corbel(k,s*.717,.081,4.769,l)
   k.box(0,4.77,.162,1.714,.171,.331,white,M.PLA)
   if(l===2)for(let k0=0;k0<4;k0++)k.disk(s*(.671-.141*k0),4.659-.087*k0,.21,.053,.047,olive,M.PLA,8)
  }
 }
 q.box(0,3.065,.052,2.15,2.343,.123,detail,M.PLA)
 q.box(0,1.191,.088,2.233,.179,.184,white,M.PLA)
 q.box(0,1.911,.147,2.307,.12,.162,olive,M.PLA)
 q.box(0,4.279,.147,2.307,.106,.172,olive,M.PLA)
 q.disk(0,3.045,.131,1.008,.979,0x6d7376,M.GLASS,36)
 q.arch(0,3.087,.14,1.841,.891,0xa39c8b,M.FABRIC,18)
 q.ring(0,3.046,.155,1.008,.979,.071,vellum,M.PLA,34,0,TAU)
 q.ring(0,3.046,.166,.962,.936,.042,olive,M.PLA,34,0,TAU)
 if(l){
  for(let k=0;k<2;k++)q.front(0,3.062+k*.067,.179,1.977,.044,olive,M.PLA)
  q.ring(0,3.044,.197,1.073,.999,.03,white,M.PLA,33,0,TAU)
 }
}
function archedTop(q,l){
 const y=8.436
 q.front(0,y+.278,.035,1.858,.602,olive,M.PLA)
 q.arch(0,y,.062,1.681,1.427,0x7d7971,M.GLASS,18)
 q.ring(0,y+.584,.112,.835,.835,.123,detail,M.PLA,19)
 q.ring(0,y+.584,.147,.802,.801,.052,vellum,M.PLA,19)
 if(l){
  for(let i=1;i<8;i++){
   const a=pi*i/8
   q.beam([0,y+.609,.156],[cos(a)*.825,y+.595+sin(a)*.804,.152],i===4?.067:.022,.037,vellum,M.PLA)
  }
  q.ring(0,y+.583,.166,.247,.247,.043,white,M.PLA)
  q.disk(0,y+.606,.167,.118,.114,white,M.PLA)
  q.box(0,y+.591,.17,1.812,.071,.07,white,M.PLA)
  for(let j=-3;j<=3;j++)q.box(j*.268,y+.302,.132,.038,.557,.043,white,M.PLA)
  q.box(0,y+.302,.117,1.684,.037,.054,white,M.PLA)
 }
 molding(q,l,0,y-.067,.084,2.062,detail)
}
function forestFace(b,l){
 const f=new Frame(b,488.243,298.484,pi)
 // Canted first-floor bay, with its large porthole just above the hedge.
 roundBay(f,l)
 const q=f.sub(0,.933)
 skin(q,0,-1.172,4.362,2.349,4.838,8.126,pearl)
 molding(q,l,0,4.825,.025,4.444,white)
 molding(q,l,0,7.987,.054,4.638,vellum)
 sashCap(q,l,0,.016,5.378,7.479,1.062,1,olive,1,0x86888c,detail)
 verge(q,l,5.114,8.059,2.962,4.564)
 archedTop(q,l)
 for(let s of pair){
  corbel(q,s*2.169,.022,7.951,l)
  corbel(q,s*2.154,.014,4.841,l)
  q.box(s*2.116,6.431,.024,.162,3.13,.109,white,M.PLA)
  if(l===2)q.beam([s*1.212,4.725,.077],[s*2.148,4.733,.059],.088,.092,vellum,M.PLA)
 }
 downspout(f,-2.315,.011,7.963,olive,l,.321)
 downspout(f,2.187,.067,7.863,detail,l,.321)
 for(let x of [3.187,7.169]){
  sashCap(f,l,x,.019,5.256,7.382,.852,1,olive,1,0x858076,detail)
  if(l)f.front(x,6.714,.083,.724,x>5?1.123:.418,0xdad2c2,M.BLINDS,[0,0,1,1])
 }
 const side=f.sub(4.151,0)
 for(let x of [-1.219,1.66,2.843,3.969]){
  if(x>0){
   sashCap(side,l,x,.02,1.834,3.994,.815,1,olive,1,0x958672,detail)
   if(l)side.front(x,3.556,.083,.716,.75,0xd4c9b0,M.BLINDS,[0,0,1,1])
  }else sash(side,x,2.938,.042,.564,1.498,1,olive,l)
 }
 // A second porch projects onto Forest. Its stair ends exactly at the
 // garden walk below the circular window.
 skin(side,0,.888,2.806,1.922,.105,sill,detail,M.CLAP)
 skin(side,0,.887,3.481,2.067,4.151,4.381,white,M.PLA)
 skirt(side,0,3.771,4.456,2.004,-.162,.509,dark,vellum,l)
 for(let s of pair){
  lathe(side,s*1.271,1.661,sill,2.993,.106,vellum,l,true)
  spindles(side.sub(1.27*s,.819,-s*pi/2),0,0,sill,1.536,.893,white,l)
 }
 side.box(0,sill+1.123,.114,1.293,2.271,.188,wood,M.PLA)
 sash(side,0,sill+1.47,.231,.86,.97,1,wood,l,1)
 side.front(0,sill+2.393,.085,1.198,.267,olive,M.GLASS)
 dentils(side,l,0,4.112,1.887,2.753,vellum,.143)
 landing(side.sub(0,1.849),l,1.997,2.01,sill,7,0x977662,0xdad2c4)
 pave(side.sub(0,3.877),1.743,1.659,.145)
 f.box(5.928,10.778,-3.212,.531,3.274,.443,0xbda996,M.BRICK)
 f.box(5.933,12.415,-3.207,.604,.148,.523,detail,M.STONE)
 for(let x of [-3.453,6.129,8.095]){
  f.box(x,.691,.067,.799,.519,.121,0x877d69,M.STONE)
  if(l===2)for(let j=0;j<6;j++)f.front(x,.486+j*.079,.131,.738,.026,0x5a4f40)
 }
}


const entryX=-.419,porchZ=2.827
function frieze(q,l,w){
 q.box(0,4.217,0,w+.15,.176,.176,vellum,M.PLA)
 q.box(0,3.841,0,w,.059,.098,white,M.PLA)
 if(!l)return
 const n=round(w/.129)
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5)
  q.box(u,4.007,0,.035,.261,.037,vellum,M.PLA,63)
  if(l===2){
   q.pole(u,0,3.93,.097,.041,white,M.PLA,.026,5,false)
   q.pole(u,0,3.872,.059,.026,white,M.PLA,.041,5,false)
  }
 }
 for(let s of pair){
  const x=s*(w/2-.122)
  q.beam([x,3.437,0],[x-s*.341,3.824,0],.084,.097,white,M.PLA)
  if(l===2)for(let j=0;j<3;j++)q.disk(x-s*(.034+j*.099),3.771-j*.013,.062,.038,.038,white,M.PLA,8)
 }
}
function porchRun(q,l,bays,open=-1){
 for(let [i,x] of bays.entries()){
  lathe(q,x,0,sill,3.019,.108,vellum,l,true)
  for(let y of [2.201,3.481,3.572])q.box(x,y,0,.249,.067,.254,white,M.PLA)
  if(i===0)continue
  const u0=bays[i-1],w=x-u0,u=(u0+x)/2
  frieze(q.sub(u,0),l,w)
  if(i!==open)spindles(q,u,0,sill,w-.127,.911,white,l)
 }
}
function verandah(f,l){
 skin(f,-1.895,1.293,8.316,3.537,.042,sill,detail,M.CLAP)
 skin(f,-4.891,-2.172,2.316,4.721,.064,sill,detail,M.CLAP)
 f.box(-1.892,sill-.084,1.343,8.517,.163,3.559,vellum,M.PLA)
 f.box(-4.893,sill-.089,-2.238,2.499,.162,4.641,vellum,M.PLA)
 f.flat(-1.892,sill+.018,1.328,8.257,3.532,0x948069,M.PLA)
 f.flat(-4.87,sill+.018,-2.245,2.462,4.615,0x948069,M.PLA)
 const q=f.sub(0,porchZ)
 skirt(f,-1.864,8.936,4.432,3.316,-.217,.629,dark,white,l)
 f.box(-1.848,4.257,1.603,8.887,.189,3.302,detail,M.PLA)
 skirt(f.sub(-3.771,-2.223,pi/2),0,4.971,4.384,2.542,-.189,.621,dark,white,l)
 f.box(-5.003,4.219,-1.973,2.616,.206,4.388,detail,M.PLA)
 porchRun(q,l,[-5.876,-3.673,-1.456,.618,2.184],3)
 porchRun(f.sub(-5.876,-.293,pi/2),l,[-3.567,-1.411,.721,2.974])
 const g=q.sub(entryX,.471)
 verge(g,l,3.56,4.372,1.078,2.46)
 filigree(g,l,0,4.626,1.416,.264)
 g.box(0,4.307,.183,3.31,.077,.298,white,M.PLA)
 dentils(g,l,0,4.221,.162,3.075,vellum,.133)
 const s=q.sub(entryX,.235)
 landing(s,l,1.982,2.167,sill,7,0x9b7662,0xedeadf)
 for(let side of pair){
  const x=side*1.055
  s.box(x,.502,.525,.21,.96,1.034,pearl,M.PLA)
  for(let j=0;j<7;j++){
   const t=sill-j*.151
   s.box(x,t*.499,j*.31+.142,.238,t,.309,white,M.PLA)
   s.box(x,t+.031,j*.31+.131,.283,.073,.339,detail,M.PLA)
  }
  s.beam([x,sill+.892,-.071],[x,.947,2.003],.057,.062,white,M.METAL)
  if(l)downspout(q,side>0?2.175:-5.899,.083,4.306,white,l,.323)
 }
 pave(s.sub(0,2.194),1.965,3.645,.146)
 const door=f.sub(entryX,0)
 doors(door,l)
 for(let x of [-3.165,-1.989,1.496])fanlight(f,l,x,0,2.394,x>0?1.139:.853,1.281,3)
 if(l){
  door.pole(0,1.322,3.764,.417,.028,brass,M.METAL)
  door.pole(0,1.322,3.751,.176,.248,brass,M.METAL,.106,11)
  for(let u of [-.132,0,.132])door.ball(u,3.691,1.322,.084,0xffcc70,M.GLOW,.14,.084,7)
 }
}
function parkingElevation(b,l){
 const v=new Frame(b,485.476,307.14)
 const q=v.sub(0,1.363)
 skin(q,0,-.776,5.071,1.621,1.113,7.989,pearl)
 skin(q,0,-.773,5.244,1.623,.061,1.124,detail)
 verge(q,l,5.911,8.109,3.782,5.989,true)
 for(let x of [-1.066,1.066]){
  sashCap(q,l,x,.048,1.919,4.047,1.213,1,olive,1,0x9da49e,detail)
  sashCap(q,l,x,.048,5.332,7.511,1.129,1,olive,1,0xa3947f,detail)
 }
 molding(q,l,0,4.884,.078,5.219,vellum)
 if(l){
  sash(q,0,9.123,.041,1.322,1.327,2,white,l,2)
  for(let k of pair){
   q.box(k*2.466,4.483,.077,.144,6.919,.148,white,M.PLA)
   corbel(q,k*2.461,.099,7.999,l)
   sash(v,4.897+k*1.052,6.321,.021,1.028,2.081,1,detail,l,1)
   sash(v,5.051+k*.894,3.043,.024,1.106,2.016,1,detail,l,1)
  }
 }
 skin(v,-5.217,.601,4.373,3.653,4.183,8.171,pearl)
 skin(v,-5.172,1.466,4.844,4.693,.056,4.516,vellum)
 v.box(-5.339,4.777,2.096,5.655,.189,3.483,white,M.PLA)
 v.box(-5.235,5.028,2.054,5.741,.139,3.629,0x958472,M.ROOF)
 v.box(-5.177,8.197,.822,4.788,.236,3.542,white,M.PLA)
 skirt(v,-5.19,5.118,8.248,2.796,-1.916,2.612,dark,white,l)
 if(l){
  sash(v,-4.685,6.575,2.457,2.372,1.829,2,detail,l,1)
  sash(v,-4.133,2.863,3.824,2.339,1.742,2,detail,l,1)
  downspout(v,-7.46,3.834,4.846,vellum,l,.172)
 }
 const rear=new Frame(b,478.775,301.645,pi/2)
 const back=new Frame(b,476.162,298.947,pi)
 skin(back,0,-1.172,4.86,2.419,.108,4.918,vellum)
 sashCap(back,l,-.35,.059,1.801,3.807,1.291,1,olive,1,0xa4947e,vellum)
 sash(back,1.359,2.946,.063,.812,1.929,1,detail,l,1)
 back.box(0,4.987,-1.115,5.193,.198,2.717,white)
 back.box(0,5.134,-1.115,5.113,.129,2.623,dark,M.ROOF)
 if(l)spindles(back,0,.089,5.178,4.923,.923,white,l,false)
 skin(rear,0,2.605,5.387,4.831,.033,4.972,pearl)
 skin(rear,0,1.394,4.963,2.913,4.968,7.604,vellum)
 verge(rear.sub(0,2.857),l,5.614,7.587,1.691,5.612)
 sash(rear,0,6.161,2.877,1.289,1.618,1,olive,l,1)
 rear.box(0,5.077,3.884,5.693,.179,2.751,white,M.PLA)
 rear.box(0,5.209,3.865,5.642,.108,2.696,dark,M.ROOF)
 if(l){
  sash(rear,.647,2.896,5.037,1.893,1.747,2,olive,l,1)
  rear.box(-1.661,2.211,5.081,1.071,2.332,.179,wood,M.PLA)
  landing(rear.sub(-1.665,5.119),l,1.265,1.811,1.063,6,0xb3a085,olive)
 }
}


function grounds(b,l){
 const q=new Frame(b,493.361,313.343,pi)
 q.flat(0,.117,-.212,20.168,2.775,0x756f66,M.ROAD)
 q.flat(17.701,.118,2.867,10.888,7.716,0x807870,M.ROAD)
 q.flat(26.716,.116,10.704,8.819,21.824,0x746e67,M.ROAD)
 q.flat(4.324,.119,2.759,4.662,3.58,0x797268,M.ROAD)
 for(let i=0;i<6;i++)q.flat(26.71,.123,2.713+i*3.135,6.114,.091,0xe8e3d5)
 const lawn=new Frame(b,499.812,299.718,-pi/2)
 border(lawn.sub(-.367,-1.562),l,3.966,1.972,1.204,0x31452a,0,702,true)
 border(lawn.sub(1.631,-2.737,-1.007),l,3.391,1.166,.991,0x405132,0,710,true)
 border(lawn.sub(-8.479,-1.689),l,4.113,1.381,1.059,0x40593e,0,717,true)
 border(lawn.sub(-11.421,.722),l,1.032,1.294,.783,0x45613d,0,734,true)
 const flank=new Frame(b,488.243,298.484,pi)
 border(flank.sub(-3.681,2.262),l,3.843,1.047,1.11,0x435d34,0,719,true)
 border(flank.sub(-.124,2.621),l,3.129,1.181,.905,0x507336,0,744,true)
 border(flank.sub(1.983,3.478),l,1.581,1.278,1.236,0x34452a,0,792,true)
 if(!l)return
 gardenTree(flank,-2.021,3.923,3.162,1.416,0x8f7140,71,l)
 gardenTree(flank,5.705,4.09,3.721,1.724,0xb25f35,73,l)
 const R=rng(716.03)
 for(let [x,z,r,h] of [[.982,-.673,.834,1.615],[-.946,-.708,.671,1.261],[-5.847,-1.076,.729,2.468],[-7.632,-.496,.539,.956],[-9.565,-1.803,.601,1.862]]){
  bush(lawn,x,.139,z,r,h,0x3f5630,R,l)
 }
 for(let x of [-2.113,-1.05,.719,1.37])bush(flank,x,.141,1.763,.677,1.107,0x4a5d2f,R,l)
}
export function downing(b,rec,l,nav){
 downingLots(b,rec[0],l,nav)
 const f=new Frame(b,front,center,-pi/2)
 if(nav){
  nav.rect(f,entryX,4.053,2.306,2.262,.049)
  nav.rect(f,-4.915,-2.212,2.143,4.608,.083)
  nav.rect(new Frame(null,484.092,296.613),0,-.972,2.049,2.112,.031)
  nav.rect(new Frame(null,472.67,299.979),0,0,1.958,1.401,.064)
  nav.rect(f,3.634,3.639,3.96,1.621,.117)
  nav.rect(f,-4.933,4.083,3.461,1.178,.112)
  nav.disc(490.264,294.561,.101)
  nav.disc(482.538,294.394,.106)
  return
 }
 const width=307.14-298.484,d=front-478.775
 skin(f,.455,-d/2,width,d,.069,1.152,detail,M.STONE)
 skin(f,.455,-d/2,width,d,1.145,4.852,vellum)
 skin(f,.455,-d/2,width,d,4.849,eave,pearl,M.PLA)
 skin(f,.455,-d/2,width+.149,d+.121,1.063,1.201,white,M.PLA)
 skin(f,.455,-d/2,width+.116,d+.172,4.769,4.942,vellum,M.PLA)
 skin(f,.455,-d/2,width+.376,d+.348,7.843,8.153,white,M.PLA)
 for(let side of pair){
  const u=.455+side*width/2
  f.box(u,4.515,.019,.141,6.76,.139,white,M.PLA)
  const frame=f.sub(u,-d/2,-side*pi/2)
  molding(frame,l,0,7.887,.072,d+.241,vellum)
  dentils(frame,l,0,7.719,.078,d,detail)
  course(frame,0,.006,d,1.218,4.627,vellum,l,.133)
 }
 scallops(f,l,2.888,5.018,.017,1.007,2.207,pearl)
 fanlight(f,l,1.587,0,5.749,1.457,1.338,5)
 tower(f,l)
 roofline(f,l)
 forestFace(b,l)
 parkingElevation(b,l)
 verandah(f,l)
 grounds(b,l)
}

