// Pomeroy house, 543-545 Forest. The flared belt under the fish scales
// turns with the bay. A small second gable rides on the middle column.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {sash,lathe,spindles,profile} from './carpentry.js'
import {hipped,transomDoor,downspout,sconce} from './woodwork.js'
import {skin,pair,pave,border,landing,scallops,dentils,cart} from './eastHomeParts.js'
import {bush,tuft,pots} from './garden.js'

const h=pi/2,trim=0xf0e6ce,sashBar=0xeedfc1,shadow=0xa59275,band=0xede1bd
const red=0x894a3f,iron=0x473e37,wood=0x805640,glass=0xa5ada3
const cedar=0x787861,scale=0x929270,base=0x676751,roof=0x554f46
const x0=603.59,z0=263.699,r=2.373,level=.823

// Shoulder course flares outward just above the first-floor heads.
function belt(q,l,w,k=0){
 const w1=w/2+(k*.187),w2=w/2+k*.009,y=3.499,Y=3.942
 q.b.quad(q.p(-w1,y,.193),q.p(w1,y,.193),q.p(w2,Y,.015),q.p(-w2,Y,.015),cedar,M.SHAKE,null,[0,0,w*.536,.238])
 q.box(0,3.438,.061,w1*2,.129,.278,band,M.PLANK,63)
 q.box(0,3.977,.01,w,.061,.088,trim,M.PLANK,31)
 q.box(0,4.086,.011,w,.179,.03,scale,M.SHAKE,19)
 if(l){
  q.box(0,3.489,.159,w1*2,.047,.148,trim,M.PLANK)
  q.box(0,3.387,.163,w1*2,.036,.081,shadow,M.PLANK)
  q.box(0,4.219,.032,w,.062,.101,trim,M.PLANK)
  scallops(q,l,0,4.003,.035,w,.189,scale,.151,.105)
  if(l===2){
   for(let i=1;i<4;i++){
    const t=i/4
    q.box(0,y+(Y-y)*t,.207-.178*t,(1-t)*w1*2+t*w,.028,.042,tint(cedar,.872),M.PLANK,31)
   }
  }
 }
}
function roundBay(f,l){
 const n=15,p=pi/n,R=r*cos(p*.5),cap=2.676,span=2*r*sin(p*.5)
 const face=6.151,apex=8.136
 const dome=(a,r,y)=>f.p(r*sin(a),y,r*cos(a))
 for(let j=0;j<n;j++){
  let a=(j-7)*p
  const q=f.sub(R*sin(a),R*cos(a),-a)
  q.front(0,3.06,0,span+.005,6.021,cedar,M.SHAKE,[j*.132,0,(j+1)*.132,3.993])
  q.front(0,.41,.01,span+.009,.692,base,M.SHAKE)
  q.box(0,.785,.051,span+.037,.111,.135,trim,M.PLANK,31)
  belt(q,l,span+.009,Math.tan(p*.5))
  q.box(0,5.971,.083,span+.057,.139,.195,band,M.PLANK,31)
  q.box(0,6.044,.136,span+.079,.127,.353,trim,M.PLANK)
  q.box(0,6.123,.272,span+.088,.087,.114,shadow,M.PLANK)
  if(l&&j%3!==1){
   q.box(0,5.871,.109,.078,.084,.191,trim,M.PLANK)
   q.box(0,5.809,.062,.083,.059,.112,sashBar,M.PLANK,31)
  }
  const a0=a-.5*p,a1=a+.5*p
  f.b.tri(dome(a0,cap,face),dome(a1,cap,face),f.p(0,apex,0),roof,M.ROOF,null,[0,0,.537,0,.268,1.684])
  if(l===2&&j%3===1)f.b.tube(dome(a1,cap,face+.026),f.p(0,apex,0),.027,.021,tint(roof,1.134),M.ROOF,6,false)
 }
 for(let j=-2;j<=2;j++){
  const a=j*3*p,q=f.sub(R*sin(a),R*cos(a),-a)
  // Tall lower lights, then a much shallower set in the upper drum.
  // The broad center glass sits proud of the curved cladding.
  sash(q,0,2.097,.025,1.004,2.209,1,sashBar,l,1,glass)
  sash(q,0,5.038,.021,.778,1.213,1,sashBar,l,1,0xb3b4aa)
  if(l)for(let s of pair){
   q.box(.409*s,5.072,.122,.043,1.311,.052,red,M.PLANK)
   q.box(.532*s,2.081,.158,.041,2.206,.033,red,M.PLANK)
   q.box(.494*s,2.085,.069,.045,2.242,.067,trim,M.PLANK)
   q.box(.538*s,3.267,.177,.124,.078,.129,trim,M.PLANK)
   q.box(.437*s,5.722,.17,.127,.093,.197,trim,M.PLANK)
  }
 }
 f.box(0,3.122,-1.223,2*r,6.076,2.446,cedar,M.SHAKE,31)
 for(let s of pair){
  let q=f.sub(s*r,-1.434,-s*h)
  q.front(0,3.033,.003,2.902,5.849,cedar,M.SHAKE)
  belt(q,l,2.867)
  q.box(0,6.029,.134,2.978,.154,.368,trim,M.PLANK)
  q.box(0,6.111,.267,2.922,.082,.128,shadow,M.PLANK)
  const a=f.p(cap*s,face,0),b=f.p(cap*s,face,-6.367)
  f.b.quad(a,b,f.p(0,apex,-6.367),f.p(0,apex,0),roof,M.ROOF,unit(s*(apex-face),cap,0),[0,0,2.716,1.483])
  if(s<0)sash(q,-.1,4.995,.005,.823,1.167,1,sashBar,l,1)
  q.box(0,5.91,.085,2.884,.117,.191,band,M.PLANK)
 }
 f.box(0,apex,-3.168,.139,.078,6.451,tint(roof,1.171),M.ROOF)
 f.pole(0,0,apex,.173,.093,red,M.PLANK,.059,8)
 if(l===2)f.ball(0,apex+.188,0,.072,iron,M.METAL)
}

function eyebrow(q,l,w){
 const y=2.819,top=3.772,x=.5*w,rise=.8
 q.box(0,top,-.018,w+.034,.172,.261,trim,M.PLANK)
 for(let i=0;i<12;i++){
  const a=(i-6)*pi/12,A=a+pi/12
  const p=x*sin(a),P=x*sin(A),b=y+rise*cos(a),B=y+rise*cos(A)
  q.b.quad(q.p(p,b,.076),q.p(P,B,.076),q.p(P,top,.076),q.p(p,top,.076),trim,M.PLANK)
  q.b.quad(q.p(p,b,-.117),q.p(p,top,-.117),q.p(P,top,-.117),q.p(P,B,-.117),band,M.PLANK)
  q.b.quad(q.p(p,b,.076),q.p(p,b,-.117),q.p(P,B,-.117),q.p(P,B,.076),band,M.PLANK)
 }
 q.ring(0,y,.097,x,rise,.037,red,M.PLANK,18)
 q.ring(0,y,.104,x+.036,rise+.036,.034,sashBar,M.PLANK,18)
 for(let s of pair)q.box(s*(x-.051),2.888,.011,.183,.141,.224,trim,M.PLANK)
 if(l)for(let s of pair){
  const u=x*s*.806
  q.disk(u,3.518,.105,.107,.107,shadow,M.PLANK,13)
  q.disk(u,3.518,.111,.079,.079,red,M.PLANK,10)
  q.disk(u,3.518,.116,.042,.042,band,M.PLANK,10)
 }
}
function frontGable(q,l){
 profile(q,[[ -1.242,3.788],[0,5.132],[1.242,3.788]],2.628,roof,cedar,trim,l,M.SHAKE,M.ROOF,.184)
 q.box(0,3.817,.132,2.404,.167,.412,band,M.PLANK)
 q.box(0,3.942,.123,2.191,.071,.304,trim,M.PLANK)
 q.front(0,4.172,.039,1.169,.315,scale,M.SHAKE)
 if(l){
  scallops(q,l,0,4.044,.06,1.17,.279,cedar,.153,.141)
  dentils(q,l,0,3.683,.201,2.111,trim,.142)
  for(let s of pair){
   q.beam([0,4.917,.155],[.916*s,3.932,.155],.073,.082,red,M.PLANK)
   q.box(.098*s,4.36,.174,.039,.604,.052,trim,M.PLANK)
   for(let j=1;j<=4;j++){
    const rise=.88-j*.153
    q.box(s*.152*j,3.958+rise*.5,.171,.042,rise,.063,trim,M.PLANK)
    if(l===2)q.ball(s*.152*j,4.017,.173,.043,band,M.PLANK,.052,.044,6)
   }
  }
  q.box(0,4.677,.226,.087,1.817,.077,trim,M.PLANK)
  for(let j=0;j<3;j++)q.box(0,4.249+j*.678,.224,.159,.073,.113,band,M.PLANK)
  q.ball(0,5.581,.216,.079,red,M.PLANK,.118)
  q.box(0,3.932,.207,1.824,.081,.134,trim,M.PLANK)
 }
}


function porch(q,l){
 const post=2.249,depth=2.443
 q.box(0,.411,-1.132,5.187,.766,2.816,base,M.SHAKE,31)
 q.box(0,level-.044,-1.135,5.282,.088,2.881,tint(wood,1.201),M.PLANK)
 q.box(0,.703,.295,5.331,.123,.101,band,M.PLANK)
 q.box(0,3.792,-2.367,5.282,.112,5.46,trim,M.PLANK)
 // A shallower roof drops across the side of the porch.
 const a=q.sub(.102,.441)
 profile(a,[[ -2.601,3.855],[0,4.848],[2.714,3.855]],5.979,roof,cedar,trim,l,M.SHAKE,M.ROOF,.07)
 for(let x of [0,post,-post]){
  lathe(q,x,0,level,2.078,x===0?.153:.119,trim,l,true)
  q.box(x,.962,0,.423,.328,.418,trim,M.PLANK)
  q.box(x,1.124,0,.456,.061,.456,band,M.PLANK)
  q.box(x,2.904,0,.404,.17,.372,band,M.PLANK)
  if(l){
   q.box(x,2.873,0,.472,.061,.419,red,M.PLANK)
   q.box(x,.914,0,.468,.039,.458,shadow,M.PLANK)
  }
 }
 for(let s of pair)eyebrow(q.sub(s*post*.5,.064),l,post-.043)
 const side=q.sub(post,-1.191,-h)
 eyebrow(side,l,2.339)
 lathe(q,post,-2.372,level,2.078,.112,trim,l,false)
 q.box(0,3.637,-2.414,4.815,.2,.163,trim,M.PLANK)
 spindles(q,post*.5,.012,level,post-.205,.836,trim,l,l===2)
 spindles(side,0,0,level,2.261,.853,trim,l,false)
 frontGable(q.sub(0,.496),l)
 landing(q.sub(-post*.5,.307),l,1.892,1.298,level,4,0xa89a85,iron)
 const door=q.sub(-post*.5,-depth)
 transomDoor(door,0,level,0x863d33,trim,l,2)
 sash(door,0,3.309,.017,.962,.336,1,trim,l,0)
 sconce(door,.826,2.719,.052,l)
 sash(q,post*.54,2.125,-depth,1.129,1.647,1,trim,l,1,glass)
 if(l){
  q.box(-.138,3.074,.329,.641,.186,.075,iron,M.METAL)
  sign(q,-.138,3.07,.374,.555,.153,'545',trim,'Fraunces',643,3)
  q.flat(-post*.5,level+.006,-1.796,.898,.494,0x524c3b,M.FABRIC)
  for(let i=0;i<4;i++){
   const u=.199+i*.344
   q.box(u,1.566,.164,.321,.269,.173,iron,M.METAL,31)
   q.box(u,1.658,.256,.298,.048,.043,0x594b43,M.METAL)
   if(l===2){
    q.front(u,1.494,.255,.122,.042,0x9f8660)
    q.disk(u+.089,1.56,.254,.017,.017,0xa9a389,M.METAL,7)
   }
  }
  pots(q.sub(1.785,-1.126),0,0,rng(545),l,.77,0,level)
  if(l===2){
   q.pole(-.975,-.993,3.368,.409,.011,iron,M.METAL)
   q.ball(-.975,3.318,-.993,.114,0xffeac9,M.GLOW,.131)
   q.pole(-.975,-.993,3.386,.102,.134,iron,M.METAL,.074,8)
  }
 }
}
function sideGable(q,l){
 sash(q,0,5.851,.018,1.704,1.354,2,trim,l,1,glass)
 sash(q,0,2.207,.004,1.787,1.792,2,trim,l,2,glass)
 sash(q,-2.379,2.303,.004,1.008,1.452,1,trim,l,1,glass)
 belt(q,l,7.724)
 q.box(0,6.697,.112,2.693,.073,.238,band,M.PLANK)
 if(l){
  scallops(q,l,0,6.751,.048,2.558,.239,scale,.16,.12)
  for(let s of pair){
   q.beam([s*2.982,5.529,.195],[0,8.085,.195],.079,.087,trim,M.PLANK)
   q.box(s*.996,6.294,.153,.056,.776,.043,red,M.PLANK)
  }
  q.box(0,7.372,.11,.417,.554,.072,shadow,M.PLANK)
  for(let j=0;j<6;j++)q.box(0,7.135+j*.092,.158,.402,.046,.097,trim,M.PLANK)
 }
}
function wings(f,l){
 skin(f,604.91,254.685,9.354,9.787,.095,3.739,cedar,M.SHAKE)
 skin(f,604.222,249.725,8.066,2.532,.084,3.826,cedar,M.SHAKE)
 skin(f,604.913,257.204,9.361,8.005,.08,4.705,cedar,M.SHAKE)
 skin(f,608.282,259.712,4.785,3.123,.082,3.781,cedar,M.SHAKE)
 skin(f,603.129,260.207,5.798,2.647,.075,3.863,cedar,M.SHAKE)
 const a=f.sub(600.201,257.407,h)
 const other=f.sub(609.612,257.409,-h)
 profile(a,[[-4.414,4.664],[0,8.417],[4.414,4.664]],9.406,roof,cedar,trim,l,M.SHAKE,M.ROOF,.159)
 sideGable(a,l)
 sideGable(other,l)
 hipped(f.sub(604.321,254.103),8.943,11.606,3.645,7.499,roof,trim,l,.316)
 const back=f.sub(604.182,248.41,pi)
 for(let s of pair)sash(back,1.721*s,2.094,0,1.203,1.497,1,trim,l)
 for(let s of pair){
  const q=f.sub(s>0?609.636:600.164,251.575,-s*h)
  sash(q,0,2.14,0,1.267,1.733,1,trim,l,1)
  q.box(0,.756,.036,3.672,.097,.137,band,M.PLANK)
  if(l)downspout(q,1.326*s,.079,3.564,0xb9a98d,l,.13)
  const p=f.sub(s>0?609.62:600.177,257.444,-s*h)
  p.box(0,.728,.058,8.433,.109,.159,trim,M.PLANK)
  p.box(0,.374,.026,8.483,.522,.068,base,M.SHAKE)
  for(let j of [-1,1]){
   p.box(3.947*j,2.224,.04,.116,3.113,.163,band,M.PLANK)
   p.front(2.454*j,.433,.068,.467,.231,iron)
   if(l)for(let i=0;i<5;i++)p.front(2.454*j,.354+i*.04,.082,.451,.017,base)
  }
 }
}
export function pomeroy(b,r,l,nav){
 const f=new Frame(b),p=f.sub(607.96,263.713)
 if(nav){
  nav.rect(p,-1.125,1.026,1.898,1.264,.046)
  nav.rect(f,610.657,265.081,1.583,2.714,.056)
  nav.rect(f,603.364,266.615,2.379,.825,.12)
  return
 }
 wings(f,l)
 roundBay(f.sub(x0,z0),l)
 porch(p,l)
 // Concrete walk narrows to single file between two low clipped hedges.
 const path=f.sub(606.601,265.189,.032)
 pave(path,1.103,8.994,.141,0xb3a592)
 pave(f.sub(598.421,242.122),2.936,32.054,.138,0xa19381)
 border(f.sub(610.373,265.172),l,2.356,1.536,2.472,0x486133,0,545)
 border(f.sub(610.872,265.874),l,1.586,.908,1.682,0x4b6433,0,542)
 border(f.sub(603.266,266.77),l,2.433,1.446,2.287,0x456133,0,543)
 border(f.sub(605.308,271.176,.031),l,.88,4.937,1.251,0x4f6135,0,536,true)
 border(f.sub(607.319,271.613,.029),l,.858,4.308,1.113,0x556d45,0,535,true)
 if(l){
  const R=rng(543)
  for(let i=0;i<11;i++)tuft(f,600.737+R()*4.093,.139,265.92+R()*2.189,.573,.292+R()*.34,0x6c813c,R)
  for(let i=0;i<5;i++)bush(f,608.129+.927*i,.123,266.902-.43*R(),.563,.609+R()*.496,0x657b38,R,l,0xc76444)
  bush(f,601.184,.12,265.258,.951,1.752,0x586c43,R,l)
  pots(p.sub(-.007,1.003),.272,.423,R,l,1.057,0xd67557)
 }
}


export function pomeroyBack(b,r,l,nav){
 const f=new Frame(b),p=f.sub(608.113,234.419)
 if(nav){
  nav.rect(f,602.233,234.663,2.161,2.136)
  nav.rect(f,604.317,240.878,.853,2.349)
  return
 }
 skin(p,0,0,6.594,14.989,.102,4.853,cedar,M.SHAKE)
 hipped(p,7.026,15.496,4.913,7.035,roof,trim,l,.261)
 p.box(0,2.71,0,6.716,.155,15.065,trim,M.PLANK)
 p.box(0,.54,0,6.698,.118,15.04,band,M.PLANK)
 p.box(0,4.516,0,6.744,.281,15.133,base,M.SHAKE,15)
 const porch=f.sub(603.396,234.415,h)
 skin(porch,0,-.749,5.593,1.499,.095,2.289,cedar,M.SHAKE)
 porch.beam([0,3.311,-1.453],[0,2.332,.298],.164,5.917,roof,M.ROOF)
 for(let s of pair){
  const a=p.sub(0,s*7.499,s===1?0:pi)
  const q=p.sub(s*3.303,0,-s*h)
  for(let y of [1.561,3.747])for(let j of pair)sash(a,j*1.534,y,0,1.082,1.223,1,trim,l,1)
  for(let x of [-5.534,-2.165,1.863,5.212]){
   if(s===1||Math.abs(x)>3)sash(q,x,1.592,.006,1.394,1.342,2,trim,l,1)
   sash(q,x,3.696,.006,1.306,1.134,2,trim,l,1)
  }
  if(l)downspout(q,s*6.789,.077,4.732,shadow,l,.092)
 }
 transomDoor(porch,0,.257,0x7d4c3c,trim,l,2)
 for(let s of pair)sash(porch,s*1.74,1.51,0,1.011,1.147,1,trim,l)
 porch.box(0,.204,.978,2.107,.251,2.041,0xb7aa9b,M.CONCRETE,31)
 for(let i=0;i<3;i++)cart(f.sub(604.392,240.093+.73*i,h),l,[0x4d5f3c,0x435864,0x323e48][i])
 pave(f.sub(601.831,213.376),5.864,28.741,.132,0xa59783)
 f.flat(608.131,.129,219.916,6.571,13.161,0x79756d,M.ROAD)
 border(f.sub(603.141,247.431),l,5.947,1.013,.98,0x4c6435,0,545)
 if(l){
  const R=rng(612)
  for(let j=0;j<7;j++)bush(f,605.093+j*.92,.136,242.163+R()*.514,.641,.89+R()*.371,0x597344,R,l,0xf1edd8)
 }
}

