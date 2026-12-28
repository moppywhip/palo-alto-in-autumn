// The Patio at Rudy's. Letter faces are bent channel returns, with the
// smaller script on the casing above the dark divided door pair.
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {patio,porchDoor} from './patioPlan.js'
import {glass,glazing} from './display.js'
import {swingPair} from './doors.js'
import {sign} from './atlas.js'

const wood=M.PLANK,steel=M.METAL,tile=M.STONE,stucco=M.STUCCO
const trim=0xe3d5b9,toe=0x48312b,sill=0xccc0ac,clay=0x916545,walnut=0x55291e
const dark=0x382220,cream=0xfffae9,amber=0xf5d298,zinc=0x373537
function channels(q,l){
 const f=q.sub(0,.017,0,3.365)
 const stroke=(a,b,c,d,w=.031,z=.064)=>f.beam([a,b,z],[c,d,z],w,.087,cream,steel)
 function bowl(x,y,w,h,v,start=0,end=TAU){
  const n=l?22:11
  const p=(a,r,z)=>f.p(x+(w-r)*cos(a),y+(h-r*.532)*sin(a),z)
  for(let i=0;i<n;i++){
   const a=start+i*(end-start)/n,b=a+(end-start)/n
   f.b.quad(p(a,v,.109),p(a,0,.109),p(b,0,.109),p(b,v,.109),cream,steel)
   f.b.quad(p(a,0,.109),p(a,0,.014),p(b,0,.014),p(b,0,.109),0xb5916c,steel)
   f.b.quad(p(a,v,.014),p(a,v,.109),p(b,v,.109),p(b,v,.014),0xccb292,steel)
  }
 }
 const vertical=(u,top=true,base=true)=>{
  stroke(u,-.323,u,.321,.087)
  if(top)stroke(u-.101,.319,u+.104,.319,.024,.066)
  if(base)stroke(u-.103,-.323,u+.103,-.323,.023,.068)
 }
 const letterT=u=>{
  vertical(u,false)
  stroke(u-.183,.319,u+.183,.319,.026,.067)
  for(let j of [-1,1])stroke(u+j*.183,.329,u+j*.194,.189,.029,.062)
 }
 letterT(-1.923)
 for(let u of [-1.589,-1.311])vertical(u)
 stroke(-1.573,.024,-1.32,.024,.031,.065)
 vertical(-.997,false,false)
 for(let y of [-.323,.319]){
  stroke(-1.107,y,-.712,y,.024,.068)
  stroke(-.709,y,-.69,.601*y,.031,.062)
 }
 stroke(-.982,.023,-.784,.023,.024,.068)
 stroke(-.786,-.058,-.786,.107,.032,.059)
 vertical(-.312)
 bowl(-.218,.154,.195,.176,.076,-pi/2,pi/2)
 for(let y of [-.001,.306])stroke(-.302,y,-.216,y,.041,.063)
 stroke(.002,-.328,.181,.318,.03)
 stroke(.175,.319,.348,-.324,.082,.066)
 stroke(.089,-.091,.261,-.091,.026,.062)
 for(let x of [.002,.346])stroke(x-.076,-.321,x+.081,-.321,.024,.06)
 letterT(.689)
 vertical(1.106)
 bowl(1.561,-.003,.222,.344,.081)
}
function leafPair(f,l){
 const q=porchDoor(f),w=patio.width,h=2.343
 swingPair(q,l,null,w,h,walnut,0xc79b53)
 // Deep kick panels and the ten lights turn with the glass.
 for(let s of [-1,1]){
  const a=q.sub(s*w*.5,0),v=q.sub(s*w*.25,0),i0=f.b.vi
  v.box(0,.266,0,w/2-.121,.339,.104,walnut,wood)
  for(let side of [-1,1]){
   v.box(0,.283,.061*side,w/2-.201,.226,.026,toe,wood)
   if(l)v.box(0,.297,.078*side,w/2-.262,.157,.021,walnut,wood)
  }
  v.box(0,1.336,.001,.044,1.833,.087,toe,wood)
  for(let i=0;i<=5;i++)v.box(0,.444+i*.348,.002,w/2-.09,i?.039:.081,.098,walnut,wood)
  if(l===2){
   const x=-s*(w*.25-.117)
   v.disk(x,.797,.065,.047,.047,0xc69747,steel,10)
   v.disk(x,1.493,.067,.047,.047,0xc69747,steel,10)
  }
  for(let i=i0;i<f.b.vi;i++){
   f.b.v[i*5+3]=s*(4096+a.x)
   f.b.v[i*5+4]=4096+a.z
  }
 }
 q.flat(0,.007,.44,w+.937,.961,0xc2a384,tile)
 q.flat(0,.013,.393,1.833,.663,0x3a3131,M.FABRIC)
 q.box(0,2.487,.406,3.171,.242,1.115,walnut,wood)
 q.box(0,2.758,.423,3.163,.346,.977,trim,stucco)
 for(let s of [-1,1]){
  const a=q.sub(s*1.249,.338,.996*s)
  glazing(a,0,.869,.562,2.403,2,walnut,l,0,1.963,.045,.246)
  a.box(0,.28,0,.893,.56,.124,toe,wood)
  a.box(0,.311,.063,.803,.348,.029,walnut,wood)
  a.box(0,.547,.013,.887,.087,.156,toe,wood)
  if(l)for(let y of [.907,1.243,1.598])a.box(0,y,0,.841,.036,.086,walnut,wood)
 }
 if(l){
  q.pole(0,.366,2.332,.039,.11,0xe4ca92,steel,.103,9)
  q.pole(0,.366,2.327,.011,.078,amber,M.GLOW,.076,10)
 }
}

function cityShade(f,l){
 // A short 2025 eyebrow over the windows. Leave the sky break toward
 // the separate wood parklet. The dark soffit hides its roller tube.
 f.box(.021,3.921,.619,11.247,.164,1.478,zinc,steel)
 f.box(.029,3.901,1.341,11.232,.207,.079,0x554636,steel)
 f.box(.011,3.855,.59,11.147,.052,1.389,0x413431,wood)
 f.box(.013,4.078,-.038,11.287,.057,.366,0x766c59,steel)
 for(let x of [-5.34,-2.674,0,2.675,5.393]){
  f.box(x,3.796,.511,.061,.064,1.511,0x4a403c,steel)
  f.beam([x,4.069,.039],[x,3.955,1.319],.026,.035,0x595147,steel)
  if(!l)continue
  f.box(x,3.741,.956,.078,.046,.123,0x333237,steel)
  f.pipe([x,3.746,.96],[x,3.681,.832],.056,0x282628,steel,.071,8)
  f.pipe([x,3.682,.833],[x,3.674,.82],.062,amber,M.GLOW,.061,8)
 }
}
export function patioFront(f,l){
 const u=patio.door
 f.box(.021,3.396,-.131,11.402,1.389,.296,clay,stucco)
 f.box(.019,2.752,-.051,11.394,.397,.258,trim,stucco)
 f.box(.018,2.98,.059,11.353,.049,.088,0x664327,wood)
 for(let s of [-1,1]){
  const x=u+s*3.557,d=3.731,t=f.sub(x,-.114)
  glass(t,0,d,.417,2.528,.003,.304)
  t.box(0,.183,0,d,.456,.241,toe,wood)
  t.box(0,.434,.022,d+.039,.078,.288,sill,tile)
  t.box(0,2.558,-.016,d+.024,.103,.234,toe,wood)
  const span=d/3
  for(let i=0;i<3;i++){
   const q=t.sub((i-1)*span,.038)
   q.box(0,.219,.089,span-.074,.318,.061,0x584232,wood)
   q.box(0,.228,.127,span-.159,.214,.023,0x42332d,wood)
   q.box(0,2.503,.017,span-.051,.052,.112,walnut,wood)
   q.box(0,.528,.031,span-.051,.053,.133,walnut,wood)
   if(l){
    for(let k of [-1,1])q.box(k*(span/2-.094),1.522,.017,.049,2.017,.108,walnut,wood)
    q.box(0,1.515,.04,span-.182,.027,.104,tint(walnut,1.17),wood)
   }
  }
  for(let i of [-1,1]){
   t.box(i*span/2,1.313,0,.152,2.609,.313,trim,stucco)
   t.box(i*span/2,.319,.036,.18,.667,.327,sill,tile)
  }
  const a=t.sub(s*(d/2+.088),.022)
  a.box(0,1.369,.063,.383,2.757,.4,trim,stucco)
  a.box(0,.551,.097,.416,1.104,.424,0xcdbb9f,tile)
  a.box(0,1.115,.108,.461,.072,.486,sill,tile)
  if(l)for(let i=0;i<3;i++)a.front(0,.27+i*.274,.311,.412,.012,0x8a765b,M.CONCRETE)
  const j=f.sub(u+s*1.61,-.057)
  j.box(0,1.378,0,.359,2.766,.366,trim,stucco)
  j.box(0,.276,.02,.396,.578,.405,sill,tile)
  if(s>0)sign(j,.022,2.415,.193,.348,.184,'412',0x332526,'Fraunces',585,4,false,true)
  if(l){
   sign(t,0,1.825,.159,1.028,.306,'THE PATIO',0xf5e8c7,'Fraunces',730,1)
   sign(t,0,1.629,.161,.608,.13,"@ Rudy's",cream,'Script',490,0)
  }
 }
 leafPair(f,l)
 const q=f.sub(u,.049)
 channels(q.sub(.159,0),l)
 sign(q,.055,2.749,.124,.956,.264,"@ Rudy's",0x4c2922,'Script',615,1,false,true)
 cityShade(f,l)
}
