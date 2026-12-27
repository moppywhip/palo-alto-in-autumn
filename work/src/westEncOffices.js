import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'

// Corner of Encina and El Camino Real, a former long-span structure
// facing the highway. The three apparent heights belong to different
// parapets. The west arm conceals a section of the curved original roof.
const ivory=0xebdfce,stucco=0xdbceb9,tan=0xc9b599,sand=0xb79f85
const charcoal=0x323d3c,pine=0x304942,slate=0x343936,khaki=0x737163
const sun=0xffeac1,leaf=0x587341,amber=0xc09c4d,grey=0x737879,blue=0x3674a0
const walk=.198,road=.153,entryLevel=.222
const ring=[-7.864,-100.306, -19.391,-100.529, -27.709,-118.484,-52.945,-118.404,-39.949,-89.151,-32.385,-89.311,-29.952,-92.426,-7.694,-92.87]
const lane805=surface([-60.993,-117.214,-53.824,-119.654,-25.79,-119.78,-24.2,-114.16,-23.966,-110.349,-1.516,-110.504,-1.26,-85.678,-5.416,-83.87,-31.241,-83.311,-34.136,-84.412,-38.448,-82.705,-43.292,-82.617,-45.724,-85.243,-49.528,-94.224],road,0x7a7876,M.ROAD)
const approach=surface([-54.714,-119.138,-54.931,-117.649,-41.983,-88.141,-40.716,-87.519,-31.358,-87.662,-28.836,-90.782,-7.461,-91.118,-5.769,-92.816,-6.065,-100.508,-7.932,-102.238,-18.273,-102.437,-26.229,-119.551],walk,0xc8bdad)
const signPad=[-40.616,-85.972,.17]
const planter=[-52.09,-110.284,1.153]
const clinic=[-21.331,-109.653,-2.006]
const blacktop=[
 [-50.867,-101.302,-1.994,8,0xf0eee6],
 [-48.365,-96.423,-1.94,0,0x8c99a1],
 [-19.898,-87.758,-.948,6,0xa22e31],
 [-12.427,-87.493,-.949,1,0xc7cbbe]
]
export const officeCars=drive(blacktop,road)
export const officeGrade=(x,z)=>approach.at(x,z)??lane805.at(x,z)
// Keep the offset S-shaped route through the western parking lane,
// and carry the concrete apron back into both recessed entrances.
function swung(pts,i,x,w,d){
 let p=edge(pts,i),u=p.dx/p.w,v=p.dz/p.w,t=p.w/2+x-w/2
 const P=(s,y)=>[p.x+s*u+y*v,p.z+s*v-y*u]
 pts.splice(i*2+2,0,...P(t,0),...P(t,d),...P(t+w,d),...P(t+w,0))
}
export function officeFoot(g,r){
 if(r[0]!==51587)return false
 let h=ring.slice()
 swung(h,5,0,2.781,.914)
 swung(h,1,-3.971,3.326,.965)
 g.poly(villagePolygon(h),.125)
 const f=village(null)
 driverFoot(g,officeCars)
 g.rect(f.sub(...signPad),0,0,2.338,.497)
 g.rect(f.sub(...planter),0,0,5.114,.67)
 g.rect(f.sub(...clinic),0,0,3.32,.443)
 g.post(f,-38.443,-85.835,.105)
 g.rect(f,-8.831,-89.782,.822,.757)
 g.rect(f,-8.591,-108.42,.928,.918)
 g.post(f,-24.415,-91.262,.056)
 return true
}
export function officeGuests(dine,stand){
 const f=village(null)
 stand(f.sub(-29.724,-89.551,-2.193),25)
 stand(f.sub(-20.468,-105.124,-2.707),33)
}
function barrel(f,l){
 // Wall angles differ by about a degree. Span endpoints follow each
 // line independently so there is no projecting slab at the returns.
 for(let j=0;j<16;j++){
  const p=t=>{
   let z=-118.33+17.834*t
   let y=4.732+1.676*sin(pi*t)
   return [[-52.761+7.972*t,y,z],[-35.581+8.337*t,y,z]]
  }
  let [a,b]=p(j/16),[c,d]=p((j+1)/16)
  f.b.quad(f.p(...c),f.p(...d),f.p(...b),f.p(...a),0xa5a69e,M.ROOF)
  if(l)f.beam(c,d,.064,.073,grey,M.METAL)
 }
 f.beam([-35.392,4.889,-118.171],[-27.159,4.889,-100.773],.858,.284,stucco,M.STUCCO)
 for(let n=0;n<4;n++){
  let u=f.sub(-31.356+n*1.562,-115.615+n*3.573,1.151)
  u.box(0,4.583,0,2.331,1.492,1.974,0x949891,M.METAL)
  u.box(0,5.33,0,2.419,.108,2.077,0xb4b8b4,M.METAL)
  if(l)u.pole(.008,.01,5.373,.07,.774,0x3e4141,M.METAL,.771,12)
 }
 for(let i=0;i<5;i++)f.pole(-19.175+i*2.584,-98.16,4.125,1.659,.211,tint(grey,1.27),M.METAL)
 f.box(-11.614,5.145,-96.696,2.182,1.511,2.13,0x828888,M.METAL)
 f.box(-11.614,5.906,-96.696,2.261,.107,2.207,0xa9aba7,M.METAL)
 f.beam([-44.814,4.72,-100.407],[-19.549,4.72,-100.453],5.39,.159,stucco,M.STUCCO)
 f.beam([-19.243,4.021,-100.316],[-19.161,4.021,-92.734],1.966,.135,stucco,M.STUCCO)
 const extension=[-19.329,-100.389,-7.969,-100.198,-7.769,-93.024,-19.304,-92.777]
 f.b.poly([villagePolygon(extension)],5.026,0x797775,M.ROOF)
 f.b.poly([villagePolygon(ring)],3.578,0x88877c,M.ROOF)
}
function capBand(q,w,H,l){
 q.box(0,H-.261,-.067,w+.024,.504,.294,tint(stucco,.975),M.STUCCO)
 q.box(0,H-.063,-.091,w+.052,.179,.412,ivory,M.STONE)
 q.box(0,H+.021,-.063,w+.109,.066,.472,0xe7decf,M.METAL)
 q.box(0,H-.526,-.012,w+.039,.081,.224,sand,M.STONE)
 if(l)q.front(0,H-.603,.061,w,.031,tint(sand,.803),M.STONE)
}
function facia(q,w,h,l,c=stucco,ground=true){
 const y=ground?.061:3.442
 q.box(0,(y+h)/2,-.153,w+.041,h-y,.309,c,M.STUCCO)
 capBand(q,w,h,l)
 if(!ground)return
 q.box(0,.343,-.114,w+.034,.474,.326,tan,M.STONE)
 q.box(0,.581,-.093,w+.054,.074,.368,ivory,M.STONE)
 if(l>=1){
  q.front(0,3.535,.012,w+.01,.033,sand)
  q.front(0,4.886,.012,w+.01,.023,tint(tan,.964))
 }
}
function field(q,w,t,l,n=3,shade=true){
 q.box(0,(.572+t)/2,.012,w+.189,t-.446,.126,tint(tan,.871),M.STONE)
 pane(q,0,w,.653,t,n,charcoal,l?M.BLINDS:M.WINDOW,l,.096,2.381,.055,0x99b2b4)
 q.box(0,.636,.103,w+.241,.098,.244,ivory,M.STONE)
 if(!shade)return
 q.beam([0,t+.239,.09],[0,t-.322,1.136],.074,w+.307,pine,M.FABRIC)
 q.box(0,t-.421,1.123,w+.313,.217,.052,pine,M.FABRIC)
 for(let s of [-1,1]){
  let v=q.sub((w*.5+.151)*s,0,-s*pi*.5)
  v.b.tri(v.p(-s*.082,t+.234,0),v.p(-s*1.148,t-.337,0),v.p(-s*.082,t-.344,0),tint(pine,.912),M.FABRIC)
  v.pipe([-s*1.117,t-.401,0],[-s*.039,t-.401,0],.021,charcoal,M.METAL)
 }
 if(l){
  q.box(0,t-.49,1.151,w+.301,.026,.019,tint(pine,1.294),M.FABRIC)
  if(l===2)for(let i=1;i<n;i++)q.beam([w*(i/n-.5),t+.278,.08],[w*(i/n-.5),t-.294,1.122],.012,.013,tint(pine,1.285),M.FABRIC)
 }
}
function batten(q,x,t,l){
 q.box(x,t*.5,-.013,.264,t,.18,tint(stucco,1.042),M.STUCCO)
 if(l)q.box(x,.747,-.007,.337,.577,.221,tan,M.STONE)
}
function address(q,x,y,z,n,w,h){
 sign(q,x+.026,y-.016,z,w,h,n,tint(sand,.777),'Sans',675,8)
 sign(q,x,y,z+.021,w,h,n,slate,'Sans',645,8)
}
function vestibule(q,w,x,g,d,l,n){
 for(let s of [-1,1]){
  let width=w/2+s*x-g/2,u=-s*(w/2-width*.5)
  if(width>.023){
   q.box(u,1.719,-.127,width,3.448,.252,stucco,M.STUCCO)
   q.box(u,.371,-.086,width,.457,.248,tan,M.STONE)
  }
 }
 const f=q.sub(x,-d)
 for(let s of [-1,1])f.box(s*g*.5,1.726,d*.501,.118,3.438,d+.05,tint(stucco,.877),M.STUCCO)
 f.box(0,3.264,d*.504,g,.435,d+.018,ivory,M.STUCCO)
 f.box(0,entryLevel-.029,d*.438,g,.066,d*1.249,0xad9b83,M.TERRAZZO)
 f.box(0,1.618,-.104,g,3.29,.189,pine,M.METAL)
 door(f,0,.028,1.868,3.034,charcoal,l,'',true,M.WINDOW,false,.122)
 for(let s of [-1,1]){
  let a=g*.5-.977
  if(a>.184)pane(f,s*(a*.5+.952),a-.061,.287,3.051,1,charcoal,M.BLINDS,l,.048,2.384,.064)
 }
 sign(f,0,2.71,.128,.744,.301,n,ivory,'Sans',640,6)
 if(!l)return
 f.pole(0,.546,3.018,.059,.119,sun,M.GLOW)
 f.flat(0,entryLevel+.008,d*.601,1.551,.664,0x524e48,M.FABRIC)
 f.box(-g*.5+.119,1.143,.327,.114,.263,.135,grey,M.METAL)
}
function suite(q,x,n,lines,l){
 if(!l)return
 let f=q.sub(x,.122)
 let h=.579+lines.length*.182
 f.box(0,1.738,0,1.412,h,.069,charcoal,M.METAL)
 f.front(0,1.738,.037,1.377,h-.041,0x354e4e)
 sign(f,0,1.738+h*.5-.214,.044,1.223,.214,n,sun,'Sans',580,3)
 f.front(0,1.738+h*.5-.386,.046,1.241,.016,amber)
 for(let [i,title]of lines.entries())sign(f,0,1.738+h*.5-.56-i*.182,.047,1.266,.146,title,0xf3ecd9,'Sans',505,1)
 if(l===2)for(let x of [-.654,.654])for(let s of [-1,1])f.disk(x,1.739+s*(h*.5-.036),.05,.012,.012,silver,M.METAL,7)
}
function office(q,w,i,l){
 if(i===3){
  const width=19.864
  let f=q.sub(-w*.5+.5*width,0)
  facia(f,width,7.471,l)
  address(f,.122,5.43,.122,'805',2.064,.772)
  for(let x of [-6.174,.338,6.724]){
   field(f.sub(x,0),x<1?4.196:3.964,3.155,l,4)
   for(let d of [-1,1])batten(f,x+2.419*d,6.927,l)
  }
  f=q.sub(width*.5,0)
  facia(f,w-width,6.263,l,tint(stucco,1.039))
  for(let x of [-3.274,2.6])field(f.sub(x,0),4.284,3.069,l,4)
  for(let x of [-5.777,-.51,5.629])batten(f,x,5.698,l)
  if(l)barnLamp(f,-.491,3.629,.167,l,pine)
 }else if(i===4){
  facia(q,w,6.264,l,tint(stucco,1.04))
  field(q,5.954,3.184,l,5)
  for(let x of [-3.404,3.404])batten(q,x,5.774,l)
  address(q,0,4.501,.064,'825',1.841,.696)
 }else if(i===5){
  facia(q,w,6.264,l,stucco,false)
  vestibule(q,w,0,2.781,.914,l,'825')
  q.beam([0,3.862,.008],[0,3.261,1.077],.109,w-.327,pine,M.FABRIC)
  q.box(0,3.209,1.062,w-.321,.172,.064,pine,M.FABRIC)
  sign(q,0,3.213,1.106,2.496,.136,'FEINBERG MEDICAL GROUP',ivory,'Sans',600,4)
  if(l)sign(q,0,1.874,-.788,1.445,.163,'Feinberg Medical Group',ivory,'Sans',540,0)
 }else if(i===6){
  facia(q,w,7.695,l)
  for(let [x,width,n]of [[-6.39,4.617,4],[.137,4.118,4],[6.757,4.791,4]]){
   field(q.sub(x,0),width,3.166,l,n)
   for(let s of [-1,1])batten(q,x+(width*.5+.371)*s,7.116,l)
  }
  suite(q,-10.003,'825',['FEINBERG','MEDICAL GROUP'],l)
  q.box(0,5.964,-.043,w,.151,.237,ivory,M.STONE)
  if(l){
   for(let x of [-6.411,.11,6.804])pane(q,x,3.289,4.27,5.249,4,khaki,M.BLINDS,l,.02,0,.068,0x8b9d9c)
   for(let x of [-3.166,3.947])barnLamp(q,x,3.266,.101,l,pine)
  }
 }else if(i===7){
  facia(q,w,7.742,l)
  field(q.sub(-1.178,0),3.233,2.981,l,3,false)
  door(q,1.851,.054,1.033,2.527,slate,l)
  q.box(0,5.962,-.038,w,.134,.266,ivory,M.STONE)
  if(l)for(let k=-6;k<=6;k++)q.box(1.779,4.244+.072*k,.083,1.294,.032,.116,khaki,M.METAL)
 }else if(i===1){
  facia(q,w,7.602,l,stucco,false)
  vestibule(q,w,-3.971,3.326,.965,l,'805')
  for(let [x,d]of [[-7.862,2.213],[.978,2.938],[5.784,4.478]])field(q.sub(x,0),d,3.125,l,round(d/1.211),false)
  for(let x of [-6.912,-1.939,3.062,8.859])batten(q,x,6.941,l)
  q.box(-3.97,3.653,.733,4.305,.188,1.727,khaki,M.METAL)
  q.box(-3.97,3.771,.733,4.426,.075,1.812,ivory,M.STONE)
  address(q,-3.97,4.589,.061,'805',1.776,.658)
  suite(q,-1.501,'805 · A',['Daryl K. Hoffman, MD','Nawal Johansen, MD'],l)
  if(l)for(let x of [-5.867,-2.126])barnLamp(q,x,2.892,.155,l,pine)
 }else if(i===0){
  facia(q,w,7.713,l)
  field(q.sub(-1.451,0),5.876,3.163,l,5,false)
  door(q,3.228,.079,1.108,2.862,charcoal,l)
  suite(q,4.735,'805 · B',['Internal Medical Group'],l)
  if(l)barnLamp(q,3.218,3.292,.116,l,pine)
 }else{
  facia(q,w,7.431,l)
  door(q,6.227,.044,1.232,2.763,khaki,l)
  if(l)for(let x of [-11.382,-6.711,-.845,7.933,11.758]){
   q.box(x,3.442,.14,.107,6.618,.137,tint(stucco,.871),M.METAL)
   q.box(x,.984,.142,.161,.116,.16,bronze,M.METAL)
   if(x<4)strip(q,x+1.354,2.322,1.684,.662,khaki,l,.847)
  }
 }
}

function brassMonument(f,l){
 const q=f.sub(...signPad)
 q.box(0,.341,0,2.491,.394,.498,sand,M.STONE)
 q.box(0,1.067,0,2.347,1.213,.302,stucco,M.STUCCO)
 q.box(0,1.676,0,2.426,.094,.381,ivory,M.STONE)
 for(let i of [0,pi]){
  let p=q.sub(0,0,i,.131)
  p.front(0,1.014,.158,2.143,.805,pine)
  sign(p,0,1.239,.163,1.474,.307,'825',ivory,'Sans',650,15)
  sign(p,0,.92,.163,2.029,.185,'Feinberg Medical Group',paper,'Sans',535,1)
  if(l)sign(p,0,.714,.165,1.2,.105,'EL CAMINO REAL',ivory,'Sans',600,13)
 }
 let t=f.sub(-38.443,-85.835)
 t.box(0,.354,0,.311,.488,.311,ivory,M.CONCRETE)
 t.pole(0,0,.424,6.753,.059,silver,M.METAL,.033,9)
 t.pole(0,0,7.163,.123,.082,amber,M.CHROME,.033,9)
 if(l){
  t.pipe([.027,1.366,.052],[.037,7.126,.044],.007,ivory,M.METAL)
  t.box(.045,1.442,.044,.074,.253,.078,khaki,M.METAL)
 }
}
function frontage(f,l){
 const R=rng(82511)
 for(let [x,z,a,w,d]of [[...planter,5.291,.753],[...clinic,3.351,.52],[-37.416,-87.028,-.019,5.294,.856],[-39.984,-85.681,-.042,5.151,.828],[-16.218,-84.196,-.019,6.22,1.19],[-34.827,-84.479,-.026,3.633,1.056]]){
  let q=f.sub(x,z,a)
  q.box(0,.191,0,w,.194,d,0xa7a08d,M.CONCRETE)
  q.flat(0,.297,0,w-.147,d-.128,0x735039,M.SOIL)
  for(let j=-w*.5+.264;j<w*.5-.079;j+=.644)bush(q,j,.26,R.b(-.1,.1),R.b(.336,.583),R.b(.374,z>-86?.554:.797),R.pick([0x536743,0x5c7639,0x627433,0x4c6844]),R,l,R()>.79?0xeba474:0)
 }
 for(let [x,z]of [[-8.831,-89.782],[-8.591,-108.42]]){
  const p=f.sub(x,z)
  p.box(0,.554,0,.82,.883,.784,0xc5bcb0,M.STONE)
  p.box(0,.974,0,.871,.105,.84,ivory,M.STONE)
  p.flat(0,1.041,0,.718,.683,0x5a482e,M.SOIL)
  bush(p,0,1.029,0,.571,.797,leaf,R,l,0xffddae)
 }
 let p=f.sub(-24.415,-91.262,-.089)
 p.pole(0,0,walk,2.338,.027,grey,M.METAL)
 p.box(0,2.286,0,.407,.644,.047,silver,M.METAL)
 p.front(0,2.281,.026,.382,.618,blue)
 if(l){
  sign(p,0,2.438,.032,.311,.193,'P',paper,'Sans',730)
  sign(p,0,2.176,.033,.37,.088,'PARKING ONLY',paper,'Narrow',730)
 }
}
function pavement(f,l){
 lane805.draw(f.b)
 approach.draw(f.b)
 curb(f,[-54.931,-117.649,-41.983,-88.141,-40.716,-87.519,-31.358,-87.662,-28.836,-90.782,-7.461,-91.118,-5.769,-92.816,-6.065,-100.508,-7.932,-102.238,-18.273,-102.437],.223,0xbeb2a3,M.CONCRETE,.114,true)
 if(!l)return
 for(let i=0;i<5;i++){
  let p=f.sub(-24.891+i*3.851,-87.681-i*.068,-.946)
  p.flat(0,road+.012,-1.435,5.161,.086,i<2?blue:0xe0ddce,M.WHITELINE)
 }
 for(let i=0;i<8;i++){
  let p=f.sub(-25.76+i*.326,-87.849,-.943)
  p.flat(0,road+.011,0,4.687,.088,0xe4e1d3,M.WHITELINE)
 }
 let p=f.sub(-51.175,-101.328,1.153)
 for(let i=0;i<3;i++)p.flat(-2.741+i*5.667,road+.009,0,.079,2.158,0xf0e7cb,M.WHITELINE)
 p.flat(2.943,road+.011,1.074,11.382,.069,0xe8e1ca,M.WHITELINE)
 pointSign(f,-44.113,-89.852,-1.984,road,ivory)
 pointSign(f,-5.196,-88.578,1.625,road,ivory)
 pointSign(f,-12.455,-106.151,-.033,road,ivory)
 for(let i=0;i<10;i++){
  f.sub(-52.352+i*1.144,-114.237+i*2.53,1.153).flat(0,walk+.005,0,.018,1.588,sand,M.MATTE)
  f.flat(-29.11+i*2.443,walk+.006,-91.427-i*.05,.014,1.544,sand)
 }
 // Water collection slots.
 for(let [x,z]of [[-2.079,-90.174],[-27.041,-85.449],[-45.332,-93.839]]){
  f.flat(x,road+.013,z,.731,.52,charcoal,M.METAL)
  for(let i=0;i<8;i++)f.flat(x-.318+i*.091,road+.018,z,.029,.534,khaki,M.METAL)
 }
}
function corner805(b,r,l){
 const f=village(b)
 pavement(f,l)
 perimeter(b,r,(q,w,i)=>office(q,w,i,l))
 barrel(f,l)
 brassMonument(f,l)
 frontage(f,l)
}
export const encinaOffices={51587:corner805}

