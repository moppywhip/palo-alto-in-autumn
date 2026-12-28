// 235 Alma. The porch sits within the small forward gable, on the
// right of the house when viewed through the hedge from the sidewalk.
import {M,pi,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {sign} from './atlas.js'
import {cart} from './eastHomeParts.js'
import {course,downspout} from './woodwork.js'
import {roof} from './roof.js'
import {bush,tuft,gardenTree} from './garden.js'
import {surveyAprons} from './surveyAprons.js'

const home=b=>new Frame(b,-149.30,-355.01,1.577)
const fog=0x98b0c3,shakes=0x869eba,trim=0xf1efe8,shade=0xd7d8d3
const brick=0x9a5847,cedar=0xa55d3f,grain=0x7b422c,navy=0x263952
const lock=0x927452,bronze=0x393635,earth=0x674b38,slate=0xb9b3a8
const wd=M.PLANK,iron=M.METAL,pair=[-1,1]
const floor=1.158,top=3.565,face=6.124,back=3.951
const west=-4.601,east=4.578,start=-.569,middle=(east+start)/2
const threshold=.781,run=.287,going=6*run,aisle=2.173
const gateX=4.879,gateZ=8.997,gateW=1.667
const stepY=.173
export function alma235Site(data,p){
 p[11]=null
 const a=home(null)
 // The driveway enters beside the redwood. The shorter tree in the
 // middle of the old forecourt was replaced during construction.
 data.t=data.t.filter(([x,z])=>!(x===-158.23&&z===-356.67))
 surveyAprons(data,[[-165.55,-348.247,-pi/2,2.414,1.394,.531]],59469)
 const points=(L,R,lo,hi)=>[[L,lo],[R,lo],[R,hi],[L,hi]].flatMap(([u,v])=>{
  const [x,,z]=a.p(u,0,v)
  return [x,z]
 })
 data.s.push([3,points(gateX,8.733,-12.65,13.82)])
 // Align the corner of the porch base and the side of the bay.
 p[4]=[[-1.596,-5.241],[west,-5.241],[west,face],[east,face],[east,-6.211],[-1.596,-6.211]]
   .flatMap(([u,v])=>{const [x,,z]=a.p(u,0,v);return [x,z]})
 // Clear the coarse hedge estimates from the new front beds and drive.
 if(data.shrub){
  const h=data.shrub
  let n=0
  for(let i=0;i<h.length;i+=3){
   const x=h[i]/8,z=h[i+1]/8
   if(x> -163.163&&x< -136.51&&z> -361.492&&z< -346.11)continue
   h[n++]=h[i];h[n++]=h[i+1];h[n++]=h[i+2]
  }
  h.length=n
 }
}
function window(f,x,y,w,h,l,shutters=false){
 const q=f.sub(x,0,0,y)
 q.box(0,0,.032,w+.228,h+.201,.088,trim,wd)
 q.front(0,0,.079,w+.051,h+.049,0x605750,M.IRON)
 q.front(0,0,.086,w,h,0x9d998d,M.WINDOW,[0,0,1,1])
 q.box(0,-.011,.108,w+.042,.048,.063,shade,wd)
 q.box(0,-h/2-.083,.076,w+.295,.069,.178,shade,wd)
 if(l)for(let d of pair){
  q.box(0,d*(h/2+.012),.096,w+.041,.041,.054,trim,wd)
  q.box(d*(w/2+.008),0,.092,.031,h,.044,trim,wd)
  if(!shutters)continue
  const t=q.sub(d*(w/2+.348),.009)
  t.box(0,0,.023,.451,h+.192,.067,navy,wd)
  for(let s of pair){
   t.box(.189*s,0,.064,.063,h+.165,.048,0x425064,wd)
   t.box(0,s*(h*.5+.063),.068,.357,.061,.047,0x38475a,wd)
   t.front(0,s*(h*.248+.025),.062,.281,h*.42,0x2e4258,wd)
  }
  t.box(0,0,.064,.351,.063,.042,0x374a5c,wd)
 }
}
function siding(f,x,z,w,lo,hi,l,c=fog){
 f.front(x,(lo+hi)/2,z,w,hi-lo,c,M.CLAP)
 if(l)course(f,x,z,w,lo,hi,c,l,.151,.027)
}
function shell(f,row,l){
 const w=east-west,h=top-floor
 // In the survey the main ridge continues over the back. The front
 // cross-gable has a much shorter ridge. Keep all six measured hips.
 const [cx,cz,V,faces,walls,drip]=row[10]
 const model=[cx,cz,V.map((v,i)=>i%3===2?v+238:v),faces,walls,drip]
 const r=[...row]
 r[10]=model
 // No added chimney on the measured ridge.
 r[1]=1
 roof(f.b,r,l,{color:fog,side:M.CLAP,trim,shingles:0x62544c,finish:M.ROOF})
 f.box((east+west)/2,.578,.438,w,1.144,11.371,brick,M.BRICK)
 f.box(1.491,.582,-5.704,6.174,1.141,1.028,brick,M.BRICK)
 f.box(-.015,(floor+top)/2,-.646,w,h,9.194,fog,M.CLAP,14)
 f.box(1.491,2.293,-5.711,6.174,2.303,1.028,fog,M.CLAP)
 const leftW=start-west,left=(west+start)/2
 f.box(left,(floor+top)/2,(face+back)/2,leftW,h,face-back,fog,M.CLAP,12)
 siding(f,left,face,leftW,floor-.012,top,l)
 siding(f,middle,back,east-start,floor-.012,top,l)
 const side=f.sub(east,-.632,-pi/2),other=f.sub(west,.463,pi/2)
 f.box(left,1.154,face+.012,leftW,.095,.104,shade,wd)
 f.box(left,top-.121,face+.03,leftW,.178,.141,trim,wd)
 f.box(west+.061,2.314,face+.029,.119,2.304,.095,shade,wd)
 if(l){
  // The tall paired shutters belong only to the street window.
  for(let [x,w]of [[-3.763,1.116],[-.41,.816],[2.891,1.156]])window(side,x,2.343,w,1.4,l)
  for(let x of [-3.716,.139,2.977])window(other,x,2.331,1.046,1.341,l)
  downspout(f,west+.033,face+.104,top-.09,shade,l)
  for(let [x,z,w]of [[west+.371,-.013,11.321],[east-.487,-.515,11.242]]){
   f.box(x,3.446,z,1.361,.085,w,shade,M.PLANK)
  }
 }
 window(f.sub(0,face),-2.393,2.455,1.119,1.719,l,true)
 window(f.sub(0,back),2.942,2.288,.925,1.246,l)
 // Painted shingles are set back from two courses of rake trim.
 const X=1.843,Y=5.463,L=-1.159,H=3.639,R=4.981,T=6.302
 f.b.tri(f.p(L,H-.142,T),f.p(R,H-.142,T),f.p(X,Y-.11,T),shakes,M.SHAKE,
  [-f.v,0,f.u],[0,0,2.71,0,1.337,.81])
 f.box((L+R)/2,H-.128,5.311,R-L,.116,2.152,shade,wd)
 f.box((L+R)/2,H-.102,T+.074,R-L,.177,.152,trim,wd)
 if(l)for(let x of [L,R]){
  f.beam([x,H-.038,T+.103],[X,Y-.035,T+.103],.172,.142,trim,wd)
  f.beam([x+.099*Math.sign(X-x),H-.119,T+.069],[X,Y-.198,T+.069],.052,.123,shade,wd)
 }
}
function doorstep(q,l){
 q.box(0,1.051,.042,1.185,2.14,.109,trim,wd)
 q.box(0,1.006,.091,.967,2.022,.053,navy,wd)
 q.front(0,1.464,.125,.767,.927,0x998472,M.WINDOW,[0,0,1,1])
 q.box(0,1.457,.148,.764,.039,.036,navy,wd)
 q.box(0,1.461,.147,.036,.933,.033,navy,wd)
 q.box(0,.028,.157,1.13,.047,.219,bronze,iron)
 if(!l)return
 for(let d of pair){
  q.box(d*.207,.495,.116,.354,.763,.046,0x192a40,wd)
  q.box(d*.207,.497,.141,.288,.681,.037,0x38485c,wd)
  q.box(d*.523,1.047,.114,.042,2.086,.049,shade,wd)
 }
 q.box(.407,.943,.153,.088,.144,.074,lock,iron)
 q.ball(.408,.937,.211,.042,lock,iron)
 q.box(.655,1.132,.083,.051,.084,.039,0xead8af,iron)
}
function seat(q,l){
 const c=0x292729,pillow=0xdddcd6
 for(let d of pair){
  const x=.632*d
  q.box(x,.427,.012,.045,.781,.046,c,iron)
  q.box(x,.282,.511,.052,.551,.053,c,iron)
  q.beam([x,.524,.511],[x,.63,.043],.054,.047,c,iron)
 }
 for(let j=0;j<4;j++)q.box(0,.398,.092+j*.129,1.319,.051,.118,c,iron)
 for(let y of [.492,.794])q.box(0,y,.049,1.306,.053,.047,c,iron)
 if(l===2){
  for(let i=-6;i<=6;i++)q.box(i*.094,.652,.047,.024,.291,.027,c,iron)
  for(let d of pair){
   const t=q.sub(d*.389,.198,d*.202)
   t.box(0,.584,0,.306,.319,.118,pillow,M.FABRIC)
   t.ball(0,.581,.023,.199,pillow,M.FABRIC,.201,.089,10)
   for(let j=-2;j<=1;j++){
    const z=.114-Math.abs(j+.5)*.021
    t.beam([j*.067,.521,z],[(j+.5)*.067,.583,z+.012],.011,.017,navy,M.FABRIC)
    t.beam([(j+.5)*.067,.583,z+.012],[(j+1)*.067,.524,z],.011,.017,navy,M.FABRIC)
   }
  }
 }
}
function porch(f,l){
 const z=face-.091,lower=floor-.047
 f.box(middle,lower,(face+back)/2,east-start,.107,face-back+.098,cedar,wd)
 f.box(middle,floor-.039,face+.033,east-start+.054,.106,.093,cedar,wd)
 if(l===2)for(let j=1;j<=13;j++)f.flat(middle,floor+.009,back+.145*j,east-start,.012,grain,wd)
 doorstep(f.sub(.442,back,0,floor),l)
 const left=start+.126,right=east-.131,last=threshold+aisle/2
 for(let x of [left,right])f.box(x,2.327,z,.237,2.348,.232,trim,wd)
 f.box(middle,3.335,z,east-start,.272,.246,trim,wd)
 f.box(right,3.341,5.008,.233,.274,2.162,shade,wd)
 f.box(middle,3.473,5.075,east-start,.044,2.258,0xc7d1d4,M.CLAP)
 if(l){
  for(let j=0;j<3;j++)sign(f,right,3.055-j*.141,z+.122,.113,.142,'235'[j],0x39434d,'Serif',680,1)
  for(let x of [.566,3.33])f.pole(x,5.104,3.427,.026,.089,0xffddae,M.GLOW,.092,16)
  seat(f.sub(2.854,4.143,0,floor),l)
  const R=rng(23503)
  f.pole(4.096,4.315,floor,.507,.142,shade,M.GLAZE,.2,13)
  bush(f,4.096,floor+.44,4.315,.334,.679,0x4b7740,R,l)
 }
 // Six redwood steps. The handrail sits inside the sloping white cap.
 const rise=(floor-stepY)/6
 for(let j=0;j<6;j++){
  let h=floor-j*rise,t=face+run*(j+.5)
  f.box(threshold,h/2+.03,t,aisle,h-.06,run,grain,wd,45)
  f.box(threshold,h-.019,t+.012,aisle+.018,.041,run+.012,j%2?cedar:0x9b593d,wd)
 }
 const fence=(q,w)=>{
  for(let y of [floor+.098,floor+.955])q.box(0,y,0,w,.079,.112,trim,wd)
  const n=Math.ceil(w/.152)
  if(l)for(let j=1;j<n;j++)q.box(w*(j/n-.5),floor+.518,0,.043,.821,.049,trim,wd)
 }
 fence(f.sub((last+right)/2,z),right-last)
 fence(f.sub(right,(z+back)/2,pi/2),z-back)
 for(let d of pair){
  const x=threshold+aisle/2*d,E=face+going-.063
  f.box(x,.747,E,.148,1.207,.147,trim,wd)
  f.box(x,1.058,z,.161,2.128,.155,trim,wd)
  const rail=(dz,y)=>[x,y,dz]
  const high=floor+.967,low=high-5*rise
  f.beam(rail(z,high+.008),rail(E,low+.008),.106,.168,trim,wd)
  f.beam(rail(z,floor-.057),rail(E,stepY+.058),.238,.121,shade,wd)
  f.box(x,low+.077,E,.159,.051,.162,trim,wd)
  if(!l)continue
  for(let j=1;j<13;j++){
   const t=j/13
   f.box(x,high+(low-high)*t-.503,z+(E-z)*t,.043,.929,.053,trim,wd)
  }
  const X=x-.128*d
  f.pipe([X,high-.093,z+.066],[X,low-.128,E+.031],.036,cedar,wd,.036,10)
  for(let [v,y]of [[z+.069,high-.092],[E,low-.117]])f.pipe([x,y-.08,v],[X,y-.028,v],.016,bronze,iron)
 }
}
function gardenGate(f,l){
 const q=f.sub(gateX,gateZ,-pi/2)
 for(let d of pair)q.box(d*gateW*.5,.735,0,.126,1.238,.123,trim,wd)
 q.box(0,.564,0,gateW-.162,.787,.077,trim,wd)
 for(let h of [.233,.914])q.box(0,h,0,gateW-.132,.088,.106,shade,wd)
 const A=gateW/2-.076
 const arch=x=>1.376-.224*x*x
 for(let i=-6;i<6;i++){
  const x=i*A/6,X=x+A/6
  q.beam([x,arch(x),0],[X,arch(X),0],.117,.103,trim,wd)
  if(l)q.box(x,(arch(x)+.941)/2,0,.062,arch(x)-.941,.052,trim,wd)
 }
 if(l>1){
  for(let y of [.325,1.133])q.box(-A,y,0,.152,.063,.133,bronze,iron)
  q.box(A,1.079,0,.196,.053,.139,bronze,iron)
  q.ball(A-.047,1.091,.079,.037,bronze,iron)
 }
}
function beds(f,l){
 const R=rng(235),large=rng(2359),light=0x56703e
 f.flat(-.416,.128,9.803,10.502,7.415,0x617139,M.GRASS)
 f.flat(-2.981,.133,7.125,4.975,1.98,earth,M.SOIL)
 f.flat(3.301,.133,7.061,3.098,1.839,earth,M.SOIL)
 f.flat(.738,.145,8.947,3.164,2.443,slate,M.STONE)
 f.box(.738,.149,8.956,3.176,.048,2.478,0xb8afa4,M.LIMESTONE)
 for(let j=0;j<5;j++)f.flat(2.607+.479*j,.145,gateZ,.396,1.424,tint(slate,R.b(.912,1.046)),M.CONCRETE)
 for(let j=0;j<8;j++)f.flat(-5.019,.135,7.864-j*.727,.704,.631,0xb3aba1,M.CONCRETE)
 f.flat(6.812,.143,.679,3.691,26.17,0xbab1a6,M.AGGREGATE)
 if(l){
  for(let j=-4;j<=4;j++)f.flat(6.806,.146,.366+j*3.033,3.705,.016,0x938982,M.CONCRETE)
  // Meadow behind the screen. Staggered stone joints across the landing.
  for(let i=1;i<4;i++)f.flat(.744,.176,7.717+i*.619,3.151,.013,0x8f887b,M.STONE)
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)f.flat(-.463+i*1.033+.511*(j%2),.176,8.031+j*.619,.013,.601,0x887c6c,M.STONE)
  for(let i=0;i<18;i++){
   const x=i<12?-4.451+i*.331:2.362+(i-12)*.399
   bush(f,x,.141,R.b(6.46,7.217),R.b(.333,.641),R.b(.584,1.192),R.pick([0x456534,light,0x577347]),R,l,
    i%5<3?0xe1e1bd:0)
   bush(f,x,.141,7.782,R.b(.192,.361),R.b(.176,.499),R.pick([0x455947,0x556848,0x496242]),R,l)
   if(l===2)tuft(f,x+.18,.132,7.461,.437,R.b(.294,.682),0xb6a755,R)
  }
  gardenTree(f,-2.863,7.596,3.227,.736,0x9c433b,1730,l,0xb94d55)
  // The gate opens onto the driveway. Keep its full width clear.
  for(let j=0;j<4;j++)bush(f,4.632,.14,7.754-j*.722,.472,1.255,light,R,l)
  for(let j=0;j<16;j++){
   const z=13.091-j*1.439
   bush(f,9.031,.146,z,.554,R.b(.366,.798),0x53644a,R,l,0xeee1c3)
  }
 }
 f.flat(-.296,.137,12.791,10.589,1.206,earth,M.SOIL)
 for(let i=0;i<16;i++){
  const x=-5.139+i*.619,h=large.b(1.508,1.765)
  bush(f,x,.128,12.896+large.b(-.077,.124),large.b(.551,.739),h,large.pick([0x395f35,0x48653d,0x396038]),large,l)
  if(l===2)bush(f,x,.129,13.252,.334,large.b(.361,.577),light,R,l)
 }
 if(l)for(let i=0;i<10;i++)bush(f,-5.725,.14,11.737-i*.949,.716,R.b(1.717,2.396),0x345537,R,l)
}
function driveway(f,l){
 // The long perspective between the house and the redwood ends at
 // a pale, four-panel glazed door just visible in the street view.
 const bay=f.sub(6.13,-12.519)
 bay.box(0,1.538,-.289,5.633,2.863,.496,0x826253,M.BRICK)
 bay.box(0,3.017,-.241,5.952,.123,.748,0x776654,M.METAL)
 bay.box(0,1.305,.034,4.793,2.387,.164,shade,iron)
 const W=1.109,H=.509
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const x=(j-1.5)*(W+.055),y=.464+i*(H+.049)
  bay.front(x,y,.118,W,H,0x85928d,M.GLASS)
  if(l===2)bay.box(x,y-H/2,.135,W,.025,.061,trim,iron)
 }
 for(let d of pair)bay.box(d*2.396,1.311,.134,.091,2.446,.117,trim,iron)
 for(const [x,z,c]of [[8.884,.917,0x234362],[8.878,.165,0x34536b],[8.876,-.581,0x2a3838]])
  cart(f.sub(x,z,pi/2+.044*Math.sin(z*17)),l,c,1.102)
 // Leaf mulch and two utility covers interrupt the broad pale walk.
 const pit=new Frame(f.b,-164.797,-355.063,pi/2)
 pit.flat(.166,.144,0,9.714,1.229,earth,M.SOIL)
 pit.flat(-2.801,.147,.001,.576,1.258,0xb9b5ac,M.CONCRETE)
 pit.box(-1.254,.145,-.319,.313,.018,.466,0x827b6d,M.METAL)
 pit.box(-1.258,.154,-.313,.257,.014,.381,0xa09e8e,M.CONCRETE)
 if(l===2){
  const r=rng(23567)
  for(let j=0;j<103;j++){
   const x=r.b(-4.385,4.913)
   if(Math.abs(x+2.813)<.32)continue
   const q=pit.sub(x,r.b(-.514,.512),r.b(-pi,pi))
   q.flat(0,.145+r.b(.001,.003),0,r.b(.019,.087),r.b(.062,.176),r.pick([0xb26830,0x7e4f2a,0xbd8b36,0xc98d52]),M.LITTER)
  }
 }
}
function boundary(f,l){
 const weathered=0x837462
 // The north fence divides the pharmacy parking court from the garden.
 for(let [x,z,a,w,h]of [[-6.477,.517,pi/2,25.642,1.602],[9.502,-.093,pi/2,26.812,1.719],
    [1.491,-12.731,0,15.951,1.681],[gateX,11.439,-pi/2,3.212,1.046],
    [gateX,7.079,-pi/2,2.131,1.051],[-5.469,5.234,0,1.823,1.743]]){
  const q=f.sub(x,z,a)
  q.box(0,.159+h/2,0,w,h,.098,weathered,wd)
  if(l)for(let j=0,n=Math.ceil(w/2.154);j<=n;j++)q.box(w*(j/n-.5),h*.5+.145,0,.115,h+.204,.156,weathered,wd)
  if(l===2)for(let y of [.241,h+.137])q.box(0,y,0,w,.098,.124,0x695747,wd)
 }
}
export function alma235(b,row,l,nav){
 const f=home(b)
 if(nav){
  nav.rect(f,threshold,face+going/2,aisle+.142,going,.081)
  nav.rect(f,gateX,9.68,.136,7.224,.058)
  nav.rect(f,-.416,12.903,10.431,.995,.104)
  nav.rect(f,-5.703,7.757,.716,9.763,.153)
  nav.rect(f,-6.477,.517,.114,25.642,.069)
  nav.rect(f,9.502,-.093,.105,26.812,.059)
  nav.rect(f,1.491,-12.731,15.943,.105,.059)
  nav.rect(f,6.13,-12.522,5.552,.341,.048)
  nav.rect(f,8.891,.178,.774,2.246,.077)
  nav.rect(f,-5.469,5.234,1.823,.115,.06)
  const tree=f.sub(-2.863,7.596)
  nav.disc(tree.x,tree.z,.143)
  return
 }
 shell(f,row,l)
 porch(f,l)
 boundary(f,l)
 driveway(f,l)
 gardenGate(f,l)
 beds(f,l)
}
