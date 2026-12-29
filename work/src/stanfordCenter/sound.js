// 383B. Model individual pieces from the Palo Alto showroom gallery.
// The high screen and faceted pair are opposite the two-tone lounge.
// All coordinates are in the angled Arboretum Walk storefront frame.
import {M,pi,cos,sin,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {leafPot} from '../stanfordMall/salon.js'
import {letters} from '../stanfordMall/shopfront.js'
import {rounded,desk} from '../stanfordMall/retail.js'
import {sound as u} from './mPlan.js'
import {pane,shell,lamps,shopDoor,visit,sides,rug,sofa,furnishing,sideTable} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'

const q=u.q,H=3.886,P=pi/2,honey=0xb87c48,warm=0xd4a771,oak=0xaa7144
const brass=0xd4a858,coal=0x262120,steel=0x898983,white=0xf6ecdd,base=0xe8ded2
const gold=0xbe8445,ash=0xb5a797,peat=0x564c41,blue=0x707da9

function exterior(f,_,l){
 const {w,width,entry}=u
 pane(f,0,w,9.217,0xd5c6b0,.012,3.772,.25,M.LIMESTONE)
 f.box(w/2,9.19,0,w,.137,.337,0x867971,M.METAL)
 // Oiled oak returns connect the soffit and the two display recesses.
 for(let [a,b]of [[0,.681],[w-.704,w]]){
  f.box((a+b)*.5,2.122,.047,b-a,4.263,.518,oak,M.STRIP_OAK)
  for(let i=0;i<8;i++)f.box(a+(b-a)*(i+.5)/8,2.18,.314,.052,4.262,.097,warm,M.PLANK)
 }
 f.box(w/2,4.405,.169,w-.027,1.316,.393,0x342f28,M.METAL)
 f.box(w/2,3.813,.953,w+.019,.171,2.284,honey,M.MAPLE)
 f.box(w/2,3.854,2.045,w+.059,.169,.118,coal,M.METAL)
 if(l)for(let j=0;j<18;j++)f.box(w/2,3.718,.044+j*.113,w-.129,.039,.018,0x82583e,M.MAPLE)
 letters(f,w/2,4.476,.379,5.895,.513,'BANG & OLUFSEN',white,'Avenir Next',473,4,true,.062)
 for(let [a,b]of [[.674,entry-width/2],[entry+width/2,w-.702]]){
  glazing(f,(a+b)/2,b-a,.115,3.743,3,0x39342f,l,-.147,0,.046,.339)
  f.box((a+b)/2,.056,-.024,b-a,.112,.316,peat,M.METAL)
 }
 shopDoor(f,u,l,3.726,coal,-.117,gold,2.757)
 sign(f,entry,3.015,.027,.657,.146,'383 B',white,'Sans',514,3)
}
function cone(p,l,kind=0){
 const c=kind===1?steel:brass
 p.pole(0,0,0,.067,.091,coal,M.METAL,.084,11)
 p.pole(0,0,.063,.119,.086,c,M.METAL,.069,12)
 p.pole(0,0,.182,.199,.069,kind===1?peat:0xb7803f,M.FABRIC,.035,12)
 p.pole(0,0,.381,.052,.032,c,M.METAL,.02,12)
 p.pole(0,0,.436,.019,.051,coal,M.METAL,.036,12)
 if(l>1)for(let j=0;j<12;j++)p.sub(0,0,j*pi/6).pipe([0,.092,.084],[0,.364,.037],.003,c,M.METAL,.0018,3,false)
}
function cylinder(p,l,c,kind){
 p.pole(0,0,.003,.073,.057,honey,M.STRIP_OAK,.08,12)
 p.pole(0,0,.073,.22,.083,c,kind?M.FABRIC:M.FLUTED_METAL,.081,12)
 p.pole(0,0,.298,.009,.082,coal,M.METAL,.078,12)
 p.pole(0,0,.305,.006,.044,steel,M.METAL,.05,12)
}
function gallery(p,l,w,d,lit){
 const tint0=lit?ash:oak
 const m=lit?M.STUCCO:M.MAPLE
 p.box(0,H/2,.119-d/2,w,H,.168,tint0,m)
 for(let j=0;j<3;j++){
  const y=.642+j*.693
  p.box(0,y,0,w-.138,.043,d-.029,lit?steel:honey,lit?M.METAL:M.MAPLE)
  if(l)p.box(0,y-.031,-.079,w-.294,.029,.084,lit?0xa2b1ff:0xffd797,M.GLOW)
  if(lit)p.box(0,y+.339,-d*.5+.196,w-.226,.637,.058,tint(blue,1.083-.086*j),M.EGGSHELL)
  const f=p.sub(0,.088,0,y+.024)
  if(j===0)for(let i=0;i<12;i++){
   const c=[0x719db3,honey,white,coal,brass,ash,peat][i%7]
   f.box((i-5.5)*.039,.094+sin(i)*.007,0,.033,.192+sin(i)*.014,.15,c,M.FABRIC)
  }
  if(j===1)cone(f,l,lit?0:1)
  if(j===2){
   rounded(f,0,.231,.539,.273,.039,coal,M.FLUTED_METAL,6)
   if(l)f.disk(0,.126,.139,.063,.063,gold,M.METAL,12)
  }
  for(let s of sides)cylinder(f.sub(s*w*.277,0),l,[ash,gold,peat][j],j!==1)
 }
 if(lit)for(let s of sides){
  const x=(w/2-.097)*s
  p.pole(x,.124,.001,2.743,.019,peat,M.METAL,.019,7)
  p.pole(x,.124,.019,.025,.121,coal,M.METAL,.119,8)
 }
}
function tiles(p,l,w,d){
 p.box(0,H/2,-.144,w,H,.158,honey,M.MAPLE)
 for(let [j,[x,y,c]]of [[.01,.88,coal],[-.178,1.206,gold],[.188,1.206,honey],[0,1.528,coal],[-.372,1.528,0xe8ba54],[.372,1.528,0xddae79],[-.178,1.849,brass],[.188,1.849,white]].entries()){
  const r=.203,t=p.sub(x,0,0,y)
  let center=t.p(0,0,.16)
  const v=(i,z)=>t.p(r*cos(i*pi/3+pi/6),r*sin(i*pi/3+pi/6),z)
  for(let i=0;i<6;i++){
   t.b.tri(center,v(i,.084),v(i+1,.084),tint(c,.832+.05*i),M.FABRIC)
   t.b.quad(v(i,.084),v(i,-.067),v(i+1,-.067),v(i+1,.084),tint(c,.589),M.METAL)
  }
 }
}
function theatre(p,l,w,d){
 p.box(0,.979,-.306,2.299,1.323,.107,0x171715,M.GLAZE)
 p.box(0,.979,-.378,2.346,1.364,.094,coal,M.MATTE)
 p.pole(0,-.115,.005,.027,.41,brass,M.METAL,.422,l?25:10)
 p.box(0,.511,-.085,1.134,.973,.231,peat,M.MATTE)
 for(let j=0;j<29;j++)p.box((j-14)*.039,.509,.035,.028,.969,.063,j%2?gold:warm,M.MAPLE)
 for(let s of sides){
  const f=p.sub(1.83*s,0,s*.204)
  const v=(y,r,k,i)=>f.p(r*cos(k+i*P),y,r*sin(k+i*P))
  const bands=[[.012,.465,pi/4],[.391,.35,.091],[.864,.389,-.13],[1.167,.302,.703]]
  for(let j=0;j<3;j++){
   const a=bands[j],b=bands[j+1]
   for(let i=0;i<4;i++){
    const A=v(...a,i),B=v(...b,i),C=v(...b,i+1),D=v(...a,i+1)
    f.b.tri(A,B,C,tint(gold,1.088-.115*(i%3)),M.FLUTED_METAL)
    f.b.tri(A,C,D,tint(brass,.717+.117*(i%3)),M.FLUTED_METAL)
   }
  }
  f.pole(0,0,1.155,.015,.231,gold,M.METAL,.213,4)
  f.disk(0,1.106,.329,.057,.057,0x593826,M.METAL,9)
 }
}
function orchestra(f,l,w,d){
 const x=w/2-.367
 f.box(0,H/2,-.288,w,H,.107,honey,M.MAPLE)
 for(let s of sides){
  const t=f.sub(s*x,.058)
  t.pole(0,0,.004,.041,.173,coal,M.METAL,.176,12)
  t.pole(0,0,.048,.183,.163,brass,M.METAL,.071,12)
  t.pole(0,0,.231,1.267,.074,brass,M.FLUTED_METAL,.072,12)
  t.pole(0,0,.237,.098,.078,coal,M.METAL,.078,11)
  t.pole(0,0,1.489,.024,.073,coal,M.METAL,.072,10)
 }
 for(let s of sides)for(let t of sides)f.box(s*.618,.172,.182*t,.033,.34,.041,brass,M.METAL)
 f.box(0,.473,0,1.386,.552,.481,0xc39863,M.STRIP_OAK)
 f.box(0,.741,0,1.323,.051,.439,coal,M.GLASS)
 f.disk(0,.521,.245,.087,.087,brass,M.METAL,12)
}
function statement(p,l,w,d){
 const R=rng(p.z*7)
 p.box(0,1.944,-.131,w,H,.167,honey,M.MAPLE)
 for(let [i,[x,y,W,h]]of [[-.641,2.236,.649,.462],[.079,2.119,.647,.693],[.739,1.891,.548,.421],[-.713,1.473,.542,.821],[.146,1.34,.793,.597],[.734,1.187,.329,.748]].entries()){
  const f=p.sub(x,0,0,y)
  f.box(0,0,0,W,h,.068,coal,M.MAPLE)
  f.box(0,0,.036,W-.05,h-.05,.028,paperTone,M.MATTE)
  f.box(0,0,.059,W*.727,h*.727,.018,0x514e44,M.MATTE)
  if(l)for(let j=0;j<7;j++){
   const X=R.b(-.264,.264)*W,Y=R.b(-.281,.168)*h
   f.box(X,Y,.073,.061,R.b(.092,.163),.013,R.pick([ash,white,brass,oak,base]),M.MATTE)
  }
 }
}
const paperTone=0xe2d1b8
function soundTable(p,l,w,d){
 p.box(0,.429,0,w,.842,d,honey,M.MAPLE)
 p.box(0,.838,0,w+.036,.044,d+.04,ash,M.TRAVERTINE)
 for(let j=-1;j<=1;j++){
  let t=p.sub(j*w*.292,.062,0,.866)
  const c=[gold,steel,peat][j+1]
  t.pole(0,0,0,.019,.102,coal,M.METAL,.121,13)
  t.pole(0,0,.015,.236,.016,c,M.METAL,.018,7)
  t.pipe([-.104,.25,0],[.104,.25,0],.017,coal,M.METAL,.017,7)
  for(let s of sides)t.ball(s*.096,.169,.018,.032,coal,M.FABRIC,.068,.052,9)
  for(let k=0;k<12;k++){
   const a=pi*k/12,b=pi*(k+1)/12
   t.pipe([cos(a)*.101,.189+.139*sin(a),.019],[cos(b)*.101,.189+.139*sin(b),.019],.009,c,M.METAL,.009,6)
  }
 }
}
export function soundShop(plan){
 shell(plan,u,{height:H,paving:M.TERRAZZO,finish:0xccc5bf,ceiling:0xe0dace,wallColor:base})
 cover(plan,u,H,9.319,base)
 install(plan,q,exterior,null,u.w+.322)
 const put=(...a)=>furnishing(plan,u,...a)
 put(.526,-4.936,-P,3.944,.726,orchestra)
 put(1.329,-1.143,pi,1.859,.722,gallery,false)
 put(10.769,-1.108,pi,4.174,.885,theatre)
 put(7.679,-5.318,.153,2.616,.913,soundTable)
 put(13.663,-5.111,P,3.302,.625,gallery,true)
 put(13.652,-7.698,P,1.633,.524,tiles)
 put(13.662,-10.278,P,3.355,.713,gallery,false)
 put(8.794,-13.293,0,5.123,1.057,theatre)
 put(8.766,-10.229,pi,3.183,.997,sofa,[0xddd6cb,peat])
 put(8.768,-11.556,0,1.178,1.187,sideTable,[base,steel])
 put(8.754,-11.24,0,5.081,3.493,(p,l,w,d)=>rug(p,w,d,0xd1c6b5),null,false)
 put(4.494,-4.285,0,.913,.864,(p,l)=>leafPot(p,l,1.563,ash))
 put(2.851,-10.312,0,3.299,1.061,(p,l,w,d)=>desk(p,l,w,d,honey,M.MAPLE,brass))
 put(-2.142,-8.096,0,1.177,.686,gallery,false)
 put(-2.41,-11.789,-P,3.738,.768,orchestra)
 put(-2.529,-16.114,-P,3.029,.769,gallery,true)
 put(-.381,-15.327,.091,1.762,.818,soundTable)
 put(4.369,-17.521,P,4.262,.655,gallery,false)
 put(.011,-20.851,0,3.427,.632,statement)
 put(-5.54,-17.174,pi,3.643,.721,gallery,false)
 put(-5.557,-20.378,0,3.333,1.162,sofa,[0xd5cbb9,oak])
 visit(plan,u,[[8.52,-6.419,1.271,33,0x96846b],[11.908,-11.356,-2.511,24,0x9d5f49],[2.182,-11.355,1.364,44,0x2d2c2f],[3.137,-8.393,-1.653,31],[.544,-17.181,2.146,26]])
 lamps(plan,u,[[1.222,-1.272,1.232,-13.619,5],[4.433,-1.339,4.469,-12.29,5],[8.035,-1.187,8.057,-12.721,5],[11.974,-1.271,12.017,-12.551,5],[2.527,-14.668,2.575,-19.764,3],[-1.401,-12.572,-1.373,-19.615,4],[-5.689,-16.858,-5.667,-20.084,3]],H-.07)
}
