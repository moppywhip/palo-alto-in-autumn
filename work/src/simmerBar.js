// Simmer & Steamer. A self-service screen around the front corner,
// steam kettles and warmers, clear sneeze guard and yellow prep wall.
// Measurements behind the photographed front counter are estimates.
import {M,pi,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {vessel} from './ceramic.js'
import {silver,paper,iron} from './millwork.js'
import {atRestaurant,simmer,drinks444,ice444,inner,serving444} from './university444Plan.js'
import {steamLabel} from './varsityTwinArt.js'
import {steamerKiosk,scoops} from './steamerCards.js'
import {garnish,bowl444} from './varsityTwinMeals.js'
const white=0xfffaf0,marble=0xf3f1ec,grey=0xafa9a1,cream=0xe6ded1,satin=0x968e86,pan=0x5c5955
const red=0xbb3f1e,brown=0x713820,green=0x5c8b47,gold=0xdc9d3c,black=0x212224
const metal=M.METAL,chrome=M.CHROME,glaze=M.GLAZE,wood=M.PLANK,stone=M.LIMESTONE
const sides=[-1,1]
const h=.957
function base(f,l,w,d,c=marble){
 f.box(0,.087,0,w-.114,.151,d-.096,satin,metal)
 f.box(0,.49,0,w-.068,.83,d-.051,c,stone)
 f.box(0,.917,0,w,.08,d,marble,stone)
 if(l)for(let s of sides){
  f.box(0,.122,s*(d*.5-.021),w-.077,.069,.029,silver,metal)
  f.box(0,.864,s*(d*.5-.018),w-.089,.021,.022,white,stone)
 }
}
function kiosk(q,l){
 q.box(0,.019,0,.38,.037,.268,black,metal)
 q.box(0,.228,-.076,.161,.43,.063,iron,metal)
 q.box(0,.262,-.003,.103,.134,.171,iron,metal)
 // The screen inclines back slightly to face a standing guest.
 const p=(x,y,z=0)=>q.p(x,.424+y,.119-y*.165+z)
 q.b.quad(p(-.229,-.326),p(.229,-.326),p(.229,.326),p(-.229,.326),black,metal)
 q.b.quad(p(-.206,-.287,.002),p(.206,-.287,.002),p(.206,.288,.002),p(-.206,.288,.002),paper,M.LIT,null,steamerKiosk())
 q.b.quad(p(.226,-.325,-.025),p(-.226,-.325,-.025),p(-.226,.325,-.025),p(.226,.325,-.025),iron,metal)
 for(let s of sides){
  const x=s*.223
  q.beam([x,.098,.163],[x,.748,.051],.056,.014,iron,metal)
  q.box(0,.424+s*.318,.104-s*.052,.459,.027,.034,black,metal)
 }
 const reader=q.sub(.331,.064,.112)
 reader.box(0,.079,0,.14,.143,.177,black,metal)
 reader.box(0,.157,-.025,.136,.134,.131,iron,metal)
 reader.front(0,.185,.044,.099,.066,0xb8d3d1,M.GLOW)
 if(l){
  reader.box(0,.139,.052,.115,.049,.042,0x332f2f,metal)
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)reader.box(.033*i,.164,.051+j*.021,.026,.01,.018,j===2&&i===1?0x58a44f:grey,metal)
  reader.front(.001,.064,.092,.119,.024,0x161519)
  q.box(-.372,.092,.061,.202,.179,.177,cream,metal)
  q.box(-.37,.183,.081,.168,.017,.048,iron,metal)
  q.box(-.362,.216,.08,.121,.067,.008,white,M.FABRIC)
  q.pipe([0,.163,-.114],[-.169,.034,-.131],.008,black,M.MATTE,.008,5)
  q.pipe([-.169,.034,-.131],[-.329,.032,-.006],.008,black,M.MATTE,.008,5)
 }
}
const bowlLip=[[.73,0,.7],[.936,.271,.83],[.97,.611],[.983,.869],[1,.941],[.995,.996],[.923,.973],[.897,.74,.87]]
function warmer(q,l,i){
 const n=l===2?18:11,c=i%2?silver:0x99948e
 q.pole(0,0,.002,.073,.163,pan,metal,.178,n)
 q.pole(0,0,.068,.123,.176,c,chrome,.196,n)
 q.pole(0,0,.182,.021,.195,iron,metal,.196,n)
 vessel(q,0,.18,0,.377,.091,.377,0xbdbab2,chrome,bowlLip,n)
 const panel=q.sub(0,.18)
 panel.box(0,.119,.004,.156,.086,.055,iron,metal)
 panel.disk(-.059,.126,.034,.007,.007,i%3?red:0x76c954,M.GLOW,6)
 panel.disk(.031,.119,.034,.031,.031,silver,metal,9)
 panel.disk(.037,.119,.037,.023,.023,black,metal,8)
 if(!l)return
 const t=q.sub(.003,0,i*.267)
 if(i===0||i===3){
  t.pole(0,0,.244,.029,.19,c,chrome,.172,n)
  t.pole(0,0,.271,.036,.174,0xc4c0b9,chrome,.064,n)
  for(let s of sides)t.pole(s*.041,0,.299,.053,.017,black,metal,.017,6)
  t.box(0,.353,0,.117,.028,.035,iron,metal)
  t.pipe([-.179,.263,0],[.178,.264,0],.007,black,metal,.006,5)
 }else{
  const color=i===1?brown:i===2?0xf9f1d7:0xbb531e
  t.pole(0,0,.225,.022,.16,color,glaze,.166,n)
  const r=rng(223+i)
  for(let j=0;j<(l===2?25:6);j++){
   const x=r.b(-.108,.108),z=r.b(-.093,.101)
   t.sub(x,z,r()*pi).ball(0,.245,0,.029,tint(color,r.b(.89,1.17)),glaze,r.b(.008,.016),.046,5)
  }
  garnish(t,l,r,0,.256,0,.129,.129,59,i===2?[white,cream,0xf1e1b1]:[0x6a3a20,red,gold,white])
 }
 // The same long hooked black handles as in the local press photos.
 const p=q.sub(-.034,-.128,.077+.12*sin(i*78))
 p.pipe([0,.23,0],[-.061,.491,-.013],.009,black,metal,.012,6)
 p.ring(-.093,.491,-.013,.031,.024,.009,iron,metal,7)
 p.pipe([-.128,.49,-.013],[-.128,.467,-.012],.006,iron,metal,.007,5)
}
function toppings(q,l){
 const r=rng(41485)
 for(let i=0;i<4;i++)for(let s of sides){
  const x=i*.282-.422,z=s*.123
  const c=[red,0x536c39,marble,0x789a49,brown,0xcf6721,green,0xf2a718][i*2+(s+1)/2]
  const p=q.sub(x,z)
  p.box(0,.026,0,.272,.047,.243,silver,metal)
  p.flat(0,.052,0,.242,.219,pan,metal)
  p.flat(0,.055,0,.232,.209,c,glaze)
  if(!l)continue
  for(let j=0;j<(l===2?33:8);j++){
   const f=p.sub(r.b(-.103,.102),r.b(-.094,.095),r()*pi)
   f.box(0,.058,0,.036,r.b(.009,.035),.023,tint(c,r.b(.82,1.214)),M.MATTE,31)
  }
  if(s===1){
   p.ball(.044,.075,0,.031,grey,metal,.009,.049,6)
   p.pipe([.046,.073,.018],[.016,.136,-.156],.009,silver,metal,.011,5)
  }
 }
}
function line(f,l){
 const [,d,x,D]=serving444
 const line=f.sub(x-.363,-(d+D)*.5,-pi/2)
 const a=line.sub(0,0,0,h+.001)
 base(line,l,D-d,.726)
 kiosk(a.sub(-2.155,.161),l)
 for(let i=0;i<5;i++)warmer(a.sub(-1.243+i*.453,-.024),l,i)
 toppings(a.sub(1.365,-.041),l)
 const end=a.sub(2.374,.063)
 bowl444(end.sub(.132,-.022,.119),l,rng(411),3)
 end.box(-.126,.024,0,.197,.046,.236,white,M.FABRIC)
 end.box(-.133,.127,-.093,.214,.207,.013,marble,M.MATTE)
 sign(end,-.133,.131,-.083,.192,.123,scoops())
 glass(a,.344,3.953,.04,.784,.293,.133)
 a.box(.344,.783,.296,3.965,.013,.017,0xa2afa9,metal)
 for(let i=0;i<4;i++){
  const v=a.sub(-1.638+i*1.318,.286)
  v.pole(0,0,.007,.794,.012,silver,chrome,.012,7)
  for(let y of [.051,.724])v.box(0,y,.004,.069,.038,.028,satin,metal)
 }
 if(l){
  for(let i=0;i<5;i++){
   const p=a.sub(-1.249+i*.453,.339)
   p.box(0,.06,0,.219,.113,.01,marble,metal)
   sign(p,0,.061,.008,.192,.033,['Rice','Bulgogi','White Rice','Simmer','Spicy Pork'][i],iron,'Sans',650,0)
  }
  const menu=line.sub(0,.351)
  menu.box(-2.13,.519,0,1.228,.603,.011,0xfff8e4,M.MATTE)
  sign(menu,-2.13,.549,.01,1.082,.417,steamLabel(),0x3b3432)
 }
 const endCap=f.sub(-1.005,-2.049)
 base(endCap,l,.681,.738)
 const wrap=endCap.sub(.013,.034,0,h)
 for(let i=0;i<3;i++){
  const v=wrap.sub(i*.173-.163,.138+.014*i)
  v.pole(0,0,.003,.143,.071,i===0?silver:0xe0d8ca,metal,.067,8)
  v.pole(0,0,.13,.036,.069,i===0?iron:paper,M.MATTE,.069,10)
  if(l)for(let j=-2;j<=2;j++)v.pipe([j*.021,.143,.006],[j*.026,.249+.035*sin(i+j),.027],.009,i===0?iron:cream,metal,.009,6)
 }
}
function prep(f,l){
 const p=f.sub(-inner+.257,-2.854,-pi/2)
 base(p,l,2.353,.518,cream)
 for(let i=0;i<5;i++){
  const x=(i-2)*.453
  p.box(x,.498,.243,.44,.715,.041,white,wood)
  p.ball(x+.143,.774,.284,.023,white,glaze,.024,.023,5)
 }
 p.box(.729,1.937,-.116,.486,.714,.287,white,metal)
 p.front(.728,1.821,.033,.334,.414,0x473e32,metal)
 p.box(.738,1.653,.108,.386,.029,.203,silver,metal)
 p.box(.06,1.689,-.243,.307,.188,.011,white,metal)
 sign(p,.06,1.692,-.234,.29,.175,scoops())
 if(!l)return
 const eggs=p.sub(-.219,0,0,h)
 for(let j=0;j<3;j++){
  eggs.box(0,.056*j+.027,0,.364,.043,.263,0xb0a493,M.MATTE)
  for(let i=-2;i<=2;i++)eggs.ball(.067*i,.051+.056*j,.112,.027,0xe5d1ae,M.MATTE,.035,.028,5)
 }
 for(let j=0;j<2;j++)for(let i=0;i<4;i++)eggs.ball(.065*i-.101,.161,-.063+j*.067,.028,paper,M.MATTE,.039,.028,5)
 for(let i=0;i<4;i++){
  const x=.381+i*.175
  p.pole(x,0,h,.19,.083,i%2?iron:cream,metal,.082,8)
  p.pole(x,0,1.131,.031,.09,silver,metal,.088,8)
 }
}
function softDrinks(f,l){
 const p=drinks444(f)
 base(p,l,1.622,.468)
 const r=rng(476)
 p.box(-.024,1.134,-.036,.47,.342,.337,iron,metal)
 p.box(-.024,1.239,.134,.433,.04,.037,grey,metal)
 p.box(-.021,1.337,.003,.229,.137,.014,white,M.FABRIC)
 p.front(-.024,1.175,.139,.296,.079,0xf4f5ed,M.MATTE)
 if(!l)return
 for(let i=0;i<4;i++){
  const v=p.sub((i<2?-.581:.581)+(i%2===0?.084:-.084),.009)
  v.pole(0,0,h,.132,.079,i%2?paper:0xba8352,glaze,.074,9)
  for(let j=0;j<(l===2?17:5);j++){
   const x=r.b(-.049,.043),z=r.b(-.043,.043)
   v.pipe([x,1.061,z],[x*1.221,r.b(1.167,1.255),z*1.097],.005,i%2?grey:paper,M.MATTE,.006,5)
  }
 }
 const u=ice444(f)
 base(u,l,1.562,.518,cream)
 const m=u.sub(0,-.024,0,h)
 m.box(-.242,.399,-.052,.78,.796,.369,pan,metal)
 m.box(-.241,.427,.118,.745,.441,.127,black,metal)
 m.box(-.239,.704,.124,.778,.24,.157,iron,metal)
 sign(m,-.242,.702,.209,.542,.109,'WATER',paper,'Sans',740,5)
 for(let i=0;i<3;i++){
  const x=-.43+i*.189
  m.pole(x,.175,.372,.253,.026,silver,chrome,.042,7)
  m.box(x,.298,.187,.043,.145,.032,grey,metal)
  m.disk(x,.601,.209,.036,.041,i===1?green:gold,glaze,9)
 }
 m.box(-.246,.099,.156,.77,.034,.218,silver,metal)
 for(let j=0;j<4;j++){
  const x=.285+.143*(j%2),z=-.101+.207*(j>>1),r=.046,H=.135+j*.039
  m.pole(x,z,0,H,r,paper,glaze,r+.012,8)
  if(l===2)for(let n=0;n<j+5;n++)m.pole(x,z,H-.009*n,.004,.062,white,glaze,.06,8)
 }
}
export function simmerBar(b,l){
 const f=atRestaurant(b,simmer)
 line(f,l)
 prep(f,l)
 softDrinks(f,l)
}
