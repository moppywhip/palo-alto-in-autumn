// A pair of curved banquettes flank the breakfront. The three booths
// and the two service counters are dimensioned independently from the
// dining plan so the return into the east side patio stays usable.
import {M,pi,tint,rng} from '../palette.js'
import {shaker} from '../barWork.js'
import {sign} from '../atlas.js'
import {glass} from '../display.js'
import {leafPot} from '../stanfordMall/salon.js'
import {bottle} from '../stanfordMall/merch.js'
import {lamp} from '../stanfordMall/retail.js'
import {install} from './structures.js'
import {visit,sides,paper,lamps} from './promenade.js'
import {chopsticks,meals,pendants,oak,coal,ash,tumbler,tableBlock} from './dining.js'
import {rokuExterior,H} from './rokuPatios.js'
import {roku as u} from './gPlan.js'

const q=u.q,P=pi/2,iron=0x312626,hide=0x94776b,white=0xffefd7,beige=0xe3d1b3,cedar=0x895332,stone=0x65524d,gilt=0xd8ab63
function roll(p,l,k){
 const c=k%2?0xf29c63:0xc44d47
 p.pole(0,0,.004,.03,.031,0xf8edcd,M.MATTE,.031,9)
 p.pole(0,0,.033,.002,.023,0x372e26,M.MATTE,.024,9)
 p.pole(0,0,.035,.002,.019,0xa8b654,M.MATTE,.019,7)
 p.ball(-.006,.044,.005,.024,c,M.GLAZE,.009,.026,7)
 if(l===2){
  p.pole(0,-.008,.051,.004,.011,0x6c973f,M.GLAZE,.011,7)
  p.ball(-.013,.057,0,.007,0xdbbc4b,M.MATTE,.005,.006,6)
 }
}
function sushi(p,l,occupied,v){
 const r=rng(v),on=occupied&&r()>.181
 p.box(0,.004,.012,.303,.007,.184,0x231f23,M.GLAZE)
 p.box(0,.008,.012,.294,.006,.171,0x3f383a,M.GLAZE)
 if(on){
  for(let i=0;i<4;i++)roll(p.sub((i-1.5)*.062,.039,0,.011),l,Math.floor(v))
  p.ball(-.079,.021,-.041,.033,0xebd295,M.MATTE,.019,.024,6)
  p.ball(.068,.021,-.041,.018,0x9eaf4a,M.MATTE,.016,.02,7)
 }
 chopsticks(p.sub(.055,-.012),0xd4955e)
 tumbler(p,-.215,.069,0x604733)
 if(l<2)return
 p.pole(-.209,-.052,.003,.023,.038,0xb29881,M.GLAZE,.048,9)
 p.pole(-.209,-.052,.024,.003,.042,0x482515,M.GLAZE,.044,9)
 p.box(.017,.009,-.097,.191,.019,.043,0xf1e8de,M.FABRIC)
}
function candle(p,x,y,z){
 p.pole(x,z,y,.087,.038,0xe4ac5e,M.GLAZE,.043,9)
 p.pole(x,z,y+.084,.026,.043,0xffca6a,M.GLOW,.043,8)
 p.ball(x,y+.117,z,.016,white,M.GLOW,.027,.015)
}
function table(plan,x,z,guests){
 const f=q.sub(x,z)
 tableBlock(plan,u,f,.735,.735)
 install(plan,f,(p,_,l)=>{
  p.pole(0,0,.006,.052,.223,iron,M.METAL,.216)
  p.pole(0,0,.051,.671,.056,iron,M.METAL)
  p.pole(0,0,.711,.056,.443,cedar,M.MAPLE,.458,l?25:12)
  if(l){
   candle(p,0,.767,0)
   for(let j=0;j<3;j++)sushi(p.sub(0,0,(j-1)*1.323,.768).sub(0,-.228),l,guests[j],j+x)
  }
 },0,.935)
 // The arc faces the aisle. Split the cheeks so neither the player
 // nor the camera clip through the high outside back.
 for(let i=0;i<9;i++){
  const a=(i-4)*.395,h=f.sub(0,0,a)
  tableBlock(plan,u,h.sub(0,-.86),.336,.651)
  if(i%3===1&&guests[(i-1)/3])plan.seat(h.sub(0,-.779),guests[(i-1)/3],{raise:0,foot:0,bench:true})
 }
 install(plan,f,(p,_,l)=>{
  const N=l?23:11
  for(let j=0;j<N;j++){
   const h=p.sub(0,0,3.571*((j+.5)/N-.5))
   h.box(0,.258,-.871,3.802/N,.405,.601,stone,M.STONE)
   h.box(0,.411,-.789,3.592/N,.112,.549,tint(hide,.975+.051*(j%2)),M.FABRIC)
   h.box(0,.661,-1.062,4.057/N,.852,.223,iron,M.MAPLE)
   h.box(0,.763,-.943,3.596/N,.56,.083,0xbda898,M.FABRIC)
   if(l)h.box(0,1.086,-1.054,4.071/N,.031,.231,gilt,M.METAL)
  }
 },0,1.265)
}
function stool(p,l){
 for(let x of sides)for(let z of sides)p.beam([x*.191,.011,z*.172],[x*.154,.61,z*.167],.037,.043,iron,M.MAPLE)
 p.box(0,.589,0,.434,.072,.428,hide,M.FABRIC)
 p.box(0,.772,-.195,.413,.359,.053,iron,M.MAPLE)
 p.box(0,.851,-.158,.437,.157,.068,hide,M.FABRIC)
 if(l)for(let z of sides)p.box(0,.202,z*.165,.386,.028,.035,gilt,M.METAL)
}
function bar(plan,x,z,a,w,n,guests,fish=false){
 const h=q.sub(x,z,a)
 tableBlock(plan,u,h.sub(0,-.376),w,.751)
 const top=fish?.961:1.023
 install(plan,h,(p,_,l)=>{
  p.box(0,top/2,-.411,w,top-.061,.673,iron,M.MAPLE)
  p.box(0,top-.042,-.37,w,.084,.831,fish?0xdeb779:0x715143,M.MAPLE)
  if(l)for(let i=0,m=Math.round(w/.112);i<m;i++)p.box(((i+.5)/m-.5)*w,top*.51,-.069,.044,top-.238,.04,cedar,M.MAPLE)
  p.box(0,.156,-.048,w,.041,.021,gilt,M.METAL)
  if(!fish||!n)return
  p.box(0,top+.037,-.594,w-.236,.077,.386,stone,M.STONE)
  glass(p,0,w-.22,top+.063,top+.288,-.376,.167)
  p.box(0,top+.291,-.596,w-.215,.022,.462,iron,M.METAL)
  if(l)for(let i=0;i<9;i++){
   let X=((i+.5)/9-.5)*(w-.341)
   p.box(X,top+.093,-.556,(w-.423)/9,.039,.253,paper,M.GLAZE)
   p.ball(X,top+.133,-.542,.093,[0xd97b5b,0xb94638,0xe5ba9d][i%3],M.MATTE,.049,.071,7)
  }
 },0,w/2+.904)
 for(let j=0;j<n;j++){
  const t=h.sub(((j+.5)/n-.5)*w,0),seat=t.sub(0,.478,pi)
  tableBlock(plan,u,seat,.448,.473)
  if(guests[j]){
   plan.seat(seat,guests[j],{raise:.16,foot:.17,bench:true})
  }
  install(plan,t,(p,_,l)=>{
   stool(p.sub(0,.478,pi),l)
   if(l)sushi(p.sub(0,-.19,pi,top+.002),l,guests[j],x+j+.123)
   if(l&&j%2===0)candle(p,.239,top,-.285)
  },null,1.155)
 }
}

function bonsai(p,l,s=1){
 const c=0x483126,r=rng(p.x+p.z)
 p.pole(0,0,0,.084*s,.181*s,c,M.GLAZE,.221*s,9)
 if(!l)return
 p.pole(0,0,.079*s,.041*s,.223*s,0x6b5130,M.STONE,.205*s,10)
 const h=.295*s
 p.pipe([0,.089*s,0],[-.039,h,0],.033*s,c,M.BARK,.027*s,7)
 for(let [x,y]of [[.161,.291],[-.174,.361],[.057,.413],[-.057,.531]]){
  const z=s*r.b(-.068,.068)
  p.pipe([-.039,h,0],[s*x,s*y,z],.018*s,c,M.BARK,.013*s,6)
  for(let j=0;j<3;j++)p.ball(s*(x+r.b(-.061,.063)),s*y,z+.036*j,.078*s,r.pick([0x30492a,0x556737,0x486036]),M.SHRUB,.053*s,.069*s,7)
 }
}
function cranes(p,l){
 // Folded wings in several silhouettes across the figured plaster.
 p.box(0,1.671,0,7.878,3.389,.183,beige,M.TRAVERTINE)
 const wing=(f,a,b,c,h)=>f.b.tri(f.p(...a),f.p(...b),f.p(...c),h,M.MATTE)
 if(!l)return
 for(let i=0;i<26;i++)p.box((i-12.5)*.291,1.745,.092,.013,3.177,.011,0xb99e78,M.MAPLE)
 for(let [x,y,a,c]of [[-3.197,2.443,.076,0x51453d],[-2.31,2.228,.23,0x7d604c],[-1.885,2.786,.35,0x57483b],[-.824,2.134,-.096,0x986f46],[.125,2.533,.294,0x754f37],[1.148,2.04,.073,0x49423f],[2.391,2.582,-.22,0x3c3733],[2.904,1.942,.136,0xa67e51]]){
  const f=p.sub(x,.118,0,y)
  f.beam([-.233,-a*.39,0],[.238,a*.491,0],.055,.022,c,M.MATTE)
  f.beam([.21,a*.447,0],[.337,.114+a*.531,0],.023,.016,c,M.METAL)
  f.beam([.337,.114+a*.531,0],[.447,.083+a*.511,0],.019,.014,c,M.METAL)
  wing(f,[-.159,-.049,.014],[.116,.021,.014],[-.324,.351+a*.45,.014],c)
  wing(f,[-.151,-.039,.016],[-.424,-.291+a*.3,.016],[.136,.021,.016],tint(c,.711))
  if(l>1)for(let i=0;i<5;i++){
   f.beam([-.101+i*.026,.079,.013],[-.418+i*.044,.216+i*.026,.016],.021,.013,c,M.METAL)
   f.beam([-.178+i*.041,-.056,.013],[-.489+i*.028,-.167-i*.019,.016],.023,.014,c,M.METAL)
  }
 }
}
function screens(plan){
 const f=q.sub(7.174,-6.664,P)
 tableBlock(plan,u,f,5.831,.416)
 install(plan,f,(p,_,l)=>{
  p.box(0,.498,0,5.841,.999,.414,stone,M.TRAVERTINE)
  p.box(0,.936,0,5.901,.052,.48,coal,M.MAPLE)
  const random=rng(1611)
  for(let i=0;i<=5;i++){
   const y=1.01+i*.493
   p.box(0,y,0,5.879,.061,.398,cedar,M.MAPLE)
   if(!l||i===5)continue
   let x=-2.871
   while(x<2.799){
    const X=Math.min(2.925,x+random.b(.474,1.21))
    p.box(x,y+.24,0,.034,.477,.354,coal,M.MAPLE)
    if(i===3||i===1&&random()<.686){
     for(let j=0;j<7;j++)p.box(x+(j+.5)*(X-x)/7,y+.249,0,(X-x)*.097,.428,.165,ash,M.MAPLE)
    }else if(X-x>.391){
     const a=p.sub((x+X)/2,0,0,y+.035)
     if(random()>.467)bonsai(a,l,.67)
     else{
      a.pole(0,0,0,.067,.118,gilt,M.METAL,.129,8)
      a.ball(0,.193,0,.129,random()>.4?white:0xd1a36f,M.GLAZE,.148,.128,9)
     }
    }
    x=X
   }
  }
  for(let x of [-2.903,0,2.903])p.box(x,1.837,0,.112,3.533,.447,iron,M.MAPLE)
 },0,3.491)
 for(let s of sides){
  const z=-6.78+1.589*s,e=q.sub(6.497,z,P)
  tableBlock(plan,u,e,2.764,.597)
  install(plan,e,(p,_,l)=>{
   p.box(0,.231,0,2.767,.43,.567,0x55413b,M.MAPLE)
   p.box(0,.436,.028,2.789,.063,.537,hide,M.FABRIC)
   p.box(0,.719,-.214,2.742,.573,.118,hide,M.FABRIC)
   if(l)for(let i=0;i<12;i++)p.box((i-5.5)*.229,.741,-.153,.221,.506,.073,0xba9986,M.FABRIC)
   const f=p.sub(-s*1.14,-.431)
   for(let j=0;j<7;j++){
    let t=f.sub(0,0,s*(j+.5)*.216).sub(0,.449)
    t.box(0,.237,0,.161,.454,.606,stone,M.STONE)
    t.box(0,.438,0,.169,.058,.561,hide,M.FABRIC)
    t.box(0,.712,-.198,.128,.568,.123,hide,M.FABRIC)
   }
  },0,1.845)
 }
}
function host(p,_,l){
 p.box(0,.523,0,1.369,1.042,.612,cedar,M.MAPLE)
 p.box(0,1.044,0,1.437,.076,.649,stone,M.TRAVERTINE)
 if(!l)return
 for(let j=0;j<17;j++)p.box((j-8)*.077,.538,.321,.024,.971,.051,oak,M.MAPLE)
 p.box(0,.649,.377,1.011,.224,.029,iron,M.METAL)
 sign(p,0,.656,.395,.809,.082,'S U S H I   R O K U',white,'Sans',528,2)
 p.box(-.36,1.146,-.048,.344,.149,.196,iron,M.MATTE)
 p.box(-.36,1.195,-.143,.308,.116,.017,0x718791,M.GLOW)
 bonsai(p.sub(.372,-.093,0,1.083),l,.84)
}
function kitchen(plan){
 const f=q.sub(14.265,-6.513,P)
 tableBlock(plan,u,f,12.541,.262)
 install(plan,f,(p,_,l)=>{
  p.box(0,H*.5,0,12.614,H,.249,0x784f39,M.MAPLE)
  p.box(1.88,.431,.434,7.713,.853,.626,iron,M.MAPLE)
  p.box(1.88,.872,.444,7.761,.073,.694,beige,M.TRAVERTINE)
  if(l)for(let i=0;i<4;i++){
   const y=1.21+i*.44
   p.box(3.382,y,.291,5.091,.063,.357,iron,M.MAPLE)
   p.box(3.382,y-.037,.365,4.998,.019,.067,0xffcd78,M.GLOW)
   const r=rng(13+i)
   for(let j=0;j<24;j++){
    const v=p.sub(.973+j*.209,.339,0,y+.033)
    bottle(v,r.pick([0x61503c,0x8f5332,0x3e4832,0xb4a689,0x503732]),l,r.b(1.157,1.632),2,0xd6af62)
    if(l>1)v.box(0,.119,.046,.074,.094,.014,beige,M.MATTE)
   }
  }
  if(l){
   const r=rng(302)
   p.box(-.611,1.661,.158,2.476,1.429,.117,0x604538,M.MAPLE)
   for(let i=0;i<3;i++){
    const Y=.971+i*.492
    p.box(-.609,Y,.427,2.505,.042,.411,cedar,M.MAPLE)
    p.box(-.609,Y+.378,.338,2.411,.024,.057,0xffc681,M.GLOW)
    for(let j=0;j<9;j++){
     const X=-1.662+j*.259
     if(i<2){
      const c=r.pick([0xefebe2,0x403b36,0x949f89,0x3a4138])
      for(let k=0,n=3+Math.floor(2*r());k<n;k++)
       p.pole(X,.423,Y+.026+.045*k,.068,.076,c,M.GLAZE,.1,8)
     }else bottle(p.sub(X,.464,0,Y+.025),r.pick([0x625335,0x50483a,0xaba38e]),l,1.529,2)
    }
   }
   for(let i=0;i<5;i++)p.box(1.103+i*.376,.967,.493,.316,.128,.325,0xc59f7b,M.MAPLE)
  }
  p.box(-3.799,1.145,.507,3.272,2.281,.765,stone,M.TRAVERTINE)
  p.box(-3.799,1.356,.899,2.894,1.059,.04,0x271c17,M.MATTE)
  p.box(-3.799,1.873,.978,2.883,.036,.224,0xffda9f,M.GLOW)
  if(l)for(let j=-4;j<=4;j++)p.pole(-3.799+j*.314,.948,.857,.153,.112,white,M.GLAZE,.113,10)
 },0,6.969)
 const rear=q.sub(5.153,-12.895)
 tableBlock(plan,u,rear,8.129,.229)
 install(plan,rear,(p,_,l)=>{
  cranes(p,l)
  for(let x of [-3.837,-1.125,1.466,3.911]){
   leafPot(p.sub(x,.38),l,1.638,coal)
   if(l)p.pole(x,.849,.008,.043,.106,0xffc98b,M.GLOW,.142,9)
  }
 },0,4.654)
 const hall=q.sub(10.883,-13.243)
 tableBlock(plan,u,hall,6.153,.217)
 install(plan,hall,(p,_,l)=>{
  p.box(0,H*.5,0,6.153,H,.211,cedar,M.MAPLE)
  for(let x of [-1.721,1.415]){
   p.box(x,1.18,.138,1.163,2.368,.117,iron,M.MAPLE)
   p.box(x+.462,1.023,.231,.037,.451,.048,gilt,M.METAL)
   sign(p,x,1.606,.207,.701,.067,x>0?'KITCHEN':'RESTROOMS',white,'Sans',494,1)
  }
 },0,3.551)
}
function atmosphere(plan){
 const p=q.sub(7.071,-6.437)
 install(plan,p,(f,_,l)=>{
  if(!l)return
  const r=rng(1007)
  for(let j=0;j<32;j++)f.box((j-15.5)*.437,3.454,0,.043,.128,12.719,iron,M.METAL)
  for(let i=0;i<37;i++)f.box(0,3.379,(i-18)*.344,13.928,.034,.043,coal,M.METAL)
  for(let k=0;k<143;k++)f.box(r.b(-6.831,6.885),3.421,r.b(-6.17,6.17),.045,.041,.046,white,M.GLOW)
 },0,10.819)
 const fixtures=[[2.514,-11.545],[5.254,-11.595],[7.961,-11.528],[2.148,-5.081],[2.161,-8.633],[8.689,-4.899],[8.698,-8.713],[6.391,-1.63],[10.467,-2.178]]
 pendants(plan,u,fixtures,2.283,3.494,.336,gilt)
 for(let [x,z]of fixtures)lamp(plan,q,x,z,3.726,.863)
 lamps(plan,u,[[.839,-1.216,.839,-9.498,5],[11.766,-1.327,11.766,-10.674,7],[2.912,-10.413,8,-10.413,5],[4.854,-3.723,4.854,-8.997,4]],3.345,.071,iron)
}
export function sushiRoku(plan){
 rokuExterior(plan,sushi)
 const f=q.sub(1.027,-1.926)
 tableBlock(plan,u,f,1.388,.627)
 install(plan,f,host,null,1.165)
 visit(plan,u,[[.854,-2.606,P,44,0x30292b],[12.72,-9.386,pi,46,white]])
 plan.stand(q.sub(12.673,-3.783,pi),shaker,iron,true)
 kitchen(plan)
 screens(plan)
 bar(plan,11.492,-2.766,P,4.895,8,[25,26,0,23,0,0,22,32])
 bar(plan,12.455,-6.018,pi,1.901,1,[0])
 bar(plan,11.541,-9.003,P,2.459,4,[29,35,0,27],true)
 bar(plan,12.839,-10.998,pi,2.536,4,[23,31,0,0],true)
 for(let [x,g]of [[2.571,[29,33]],[5.287,[25,0,28]],[7.988,[0,0,0]]])table(plan,x,-11.476,g)
 const rows=[
  [4.049,-1.522,.76,.866,[23,25],0,true],[6.233,-1.522,.76,.866,[],0,true],[8.503,-1.522,.76,.866,[32,30],0,true],
  [.983,-4.424,.607,.825,[31,32],0,true],[3.313,-4.423,-.607,.826,[21,24],0,true],
  [.983,-6.728,-.607,.82,[],0,true],[3.313,-6.728,.607,.813,[24,29],0,true],
  [.983,-9.034,.607,.816,[33,32],0,true],[3.313,-9.034,-.607,.825,[],0,true],
  [5.689,-4.29,P,.81,[26,25],-1],[5.689,-5.61,P,.832,[],-1],
  [5.689,-7.934,P,.814,[28,29],-1],[5.689,-9.197,P,.816,[],-1],
  [8.457,-4.879,P,1.396,[32,33,22]],[8.457,-8.271,P,1.398,[]]
 ]
 meals(plan,u,rows,{dish:sushi,wood:0x895132,seatColor:0xcdb098})
 atmosphere(plan)
}
