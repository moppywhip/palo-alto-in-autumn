import {M,pi,TAU,sin,cos,rng,tint,min,max} from '../palette.js'
import {glass,glazing} from '../display.js'
import {pic,sign,textFit} from '../atlas.js'
import {bush} from '../garden.js'
import {parasol} from '../laneTerraces.js'
import {site,point,footprint} from './axis.js'
import {wall,span,barrier,openPair,letters,rail,slab,canopy,vents,soffitLamp,black,brass,chrome,milk,glow} from './shopfront.js'
import {W,party,hostess,carriage,street,kink,lip,east,tipU,tipZ,bistroPoly,quarryWalk,diag} from './buildingWPlan.js'
import {tables,fixedBench,terrace} from './table.js'
import {guard,horse} from './bistroStone.js'
import {urn,drifts} from './flowers.js'
import {cherryFloor} from './cherryRoom.js'

const biscuit=0xc19a6e,dune=0xdac5a0,ivory=0xeee5cf,porcelain=0xfff6e5
const stain=0x885238,trim=0xd6cab9,gold=0xc8ae69,slate=0x454347
const paver=0xe0d8c4,doorBar=2.717,awning=3.794
const patio=[
 [22.527,1.308,0,.813,[25,30]],[24.157,1.332,0,.821],
 [22.659,3.277,pi/2,.839,[23,26]],[24.796,3.313,pi/2,.851],
 [32.836,1.283,0,1.388,[24,26,0,23]],[35.277,1.29,0,1.382],
 [33.811,3.174,pi/2,.818],[36.535,3.166,pi/2,.846,[33,21]],
 [38.497,1.341,0,.798]
]
const vines=[21.029,25.894,30.742,35.702,40.482,45.344]
const canvas=[22.721,37.977,43.28]
const lettering='P.F. CHANG’S'
function menu(){
 return pic('ssc.pfc.menu',160,214,(g,w,h)=>{
  g.fillStyle='#eee3c9';g.fillRect(0,0,w,h)
  g.fillStyle='#2e251e';g.fillRect(0,0,w,43)
  textFit(g,lettering,w/2,21,w*.904,16,'Sans',500,'#e7c792',5)
  for(let [i,name]of ['DUMPLINGS','Lettuce Wraps','Shrimp Tempura','WOK FIRED','Mongolian Beef','Sesame Chicken','Lo Mein'].entries()){
   if(i===0||i===3){
    textFit(g,name,w/2,59+18*i,114,8.6,'Sans',760,'#b63f21',8)
    g.fillStyle='#c39e6c';g.fillRect(13,66+18*i,w-26,1.3)
   }else textFit(g,name,w/2,59+18*i,120,8,'Serif',500,'#332f23',3)
  }
  g.fillStyle='#b83f29';g.fillRect(0,194,w,16)
  textFit(g,'PALO ALTO',w/2,202,110,8,'Sans',700,'#fff2d8',10)
 })
}
function placard(q,l){
 q.pole(0,0,0,.047,.242,black,M.METAL,.192,11)
 q.pole(0,0,.042,.952,.041,slate,M.METAL)
 q.box(0,1.031,0,.618,.823,.049,0x322d29,M.METAL)
 if(l)q.front(0,1.031,.029,.572,.763,0xfff1d8,M.SIGN,menu())
}
function fence(q,a,b,y,l){
 const f=q.sub((a+b)*.5,y),n=Math.round((b-a)/1.174)
 const w=(b-a)/n
 for(let j=0;j<=n;j++)f.box((j-n*.5)*w,.495,0,.042,.988,.056,porcelain,M.METAL,31)
 for(let h of [.151,.958])f.box(0,h,0,b-a,.036,.053,porcelain,M.METAL)
 if(!l)return
 for(let i=0;i<n;i++){
  const p=f.sub((i+.5-n*.5)*w,0)
  for(let v of [-1,1]){
   p.box(v*w*.217,.555,0,.026,.647,.037,ivory,M.METAL)
   p.box(0,.556+v*.205,0,w*.444,.023,.037,ivory,M.METAL)
   if(l===2)p.box(v*w*.31,.551,0,w*.184,.021,.042,ivory,M.METAL)
  }
  p.box(0,.559,0,.029,.746,.04,ivory,M.METAL)
 }
}
function front(q,l){
 wall(q,party,kink,3.939,3.573,biscuit,M.BRICK,.257)
 rail(q,party,kink,7.513,.32,.098,dune,-.092)
 canopy(q,20.743,45.536,4.127,3.904,ivory,paver,l,{h:.16,n:16})
 for(let [a,b]of [[party,21.328],[25.83,26.128],[30.552,30.911],[35.37,35.69],[39.504,kink]]){
  wall(q,a,b,-.046,3.995,biscuit,M.BRICK,.31)
 }
 for(let [a,b]of [[21.328,25.83],[30.91,35.37],[35.69,39.504]]){
  glazing(q,(a+b)*.5,b-a,.059,3.926,3,trim,l,-.094,2.914,.061,.358)
  rail(q,a,b,.053,.205,.106,slate,-.093)
 }
 openPair(q,hostess,-.128,2.33,3.874,trim,l,{split:doorBar,silver:gold,brassKick:true})
 for(let s of [-1,1]){
  const X=s===-1?26.642:30.019
  glazing(q,X,1.034,.068,3.91,1,trim,l,-.12,doorBar,.071,.282)
 }
 const turn=q.sub(kink,0,pi/2)
 wall(turn,0,lip,0,6.562,biscuit,M.BRICK,.193,.094)
 const p=q.sub(0,lip)
 wall(p,kink,50.668,3.495,3.067,biscuit,M.BRICK,.27)
 wall(p,kink,40.274,-.02,3.58,biscuit,M.BRICK,.228)
 wall(p,40.274,50.522,0,.324,biscuit,M.BRICK,.248)
 glazing(p,45.396,10.276,.329,3.516,7,trim,l,-.071,2.664,.053,.411)
 rail(p,kink,50.687,6.58,.271,.08,dune,-.105)
 wall(p,50.546,tipU,0,7.625,biscuit,M.BRICK,.264)
 rail(p,50.53,tipU,7.625,.282,.079,ivory,-.089)
 const vine=rng(40419)
 for(let x of vines){
  q.box(x,1.952,4.051,.201,3.921,.251,ivory,M.METAL)
  q.box(x,.266,4.06,.764,.537,.767,0x53643b,M.MOSS,31)
  for(let j=0;j<8;j++){
   let a=(x+j*2.385)
   bush(q,x+.112*cos(a),j*.472+.026,4.033+.172*sin(a),.453,.952,
    vine.pick([0x395827,0x506f2a,0x618233,0x4c6636]),vine,l)
  }
 }
 for(let i=0;i<45;i++)bush(q,20.983+.548*i,vine.b(3.412,3.675),4.084+vine.b(-.118,.129),.486,vine.b(.817,1.026),vine.pick([0x67813c,0x3c6429,0x6e923a,0x3f5c28]),vine,l)
 letters(q,hostess,6.44,.139,8.823,1.173,lettering,0xffeac2,'"Avenir Next",sans-serif',500,2,true,.072)
 rail(q,hostess-3.78,hostess+3.78,5.94,.094,.046,0xc0a887,.109)
 for(let x of canvas)parasol(q.sub(x,4.794),l,1.448,2.861,0xc26343,false,x!==37.977)
 for(let [a,b]of [[21.243,25.447],[31.221,35.258],[36.185,40.029],[40.928,44.884]])fence(q,a,b,4.077,l)
 for(let s of [-1,1]){
  const x=hostess+s*1.709
  guard(q.sub(x,3.259),l,s===1)
  q.box(x+s*.571,.264,4.089,.724,.555,.779,0x4d682d,M.MOSS,31)
  if(l){
   for(let i=0;i<4;i++)bush(q,x+s*.568+vine.b(-.236,.249),.022,4.074+vine.b(-.272,.27),.29,.668,0x57732c,vine,l)
  }
 }
 placard(q.sub(30.274,4.807,-.344),l)
 if(l){
  for(let i=0;i<12;i++){
   const x=21.76+i*2.035
   q.box(x,3.774,2.075,.098,.141,4.133,dune,M.METAL)
   soffitLamp(q,x,3.693,3.217,l,slate,.092)
  }
  for(let x=21.53;x<40;x+=2.946)q.box(x,3.558,1.463,.938,.129,.268,0x7a7466,M.METAL)
 }
}
function eastSide(f,l){
 const d=tipZ-164
 const edge=tipZ-174.458
 wall(f,0,d,4.312,3.217,biscuit,M.BRICK,.348)
 rail(f,.057,d+.073,7.57,.392,.083,dune,-.141)
 for(let [a,b]of [[0,5.59],[16.6,17.341],[carriage-2.532,carriage-2.319],[carriage+2.314,carriage+2.613],[edge,d]])wall(f,a,b,-.023,4.449,biscuit,M.BRICK,.293)
 for(let [a,b]of [[5.59,16.599],[17.341,carriage-2.531],[carriage+2.613,edge]]){
  glazing(f,(a+b)*.5,b-a,.674,4.421,Math.ceil((b-a)/1.681),trim,l,-.142,3.315,.062,.318)
  wall(f,a,b,-.031,.704,biscuit,M.BRICK,.276)
  rail(f,a,b,.665,.384,.072,dune,-.091)
  if(l&&a>22)for(let j=0;j<4;j++)rail(f,a,b,1.658+.761*j,.166,.062,trim,.056)
 }
 openPair(f,carriage,-.042,2.259,3.924,ivory,l,{split:doorBar,silver:gold,brassKick:true})
 for(let s of [-1,1])glazing(f,carriage+s*1.744,1.194,.085,4.304,1,trim,l,-.062,doorBar,.072,.275)
 canopy(f,carriage-2.36,carriage+2.357,2.037,3.754,ivory,0xede5d5,l,{n:5})
 wall(f,carriage-1.223,carriage+1.223,3.931,.381,biscuit,M.BRICK,.25)
 letters(f,carriage,5.118,.096,7.044,.783,lettering,porcelain,'"Avenir Next",sans-serif',500,4,true,.042)
 rail(f,carriage-3.09,carriage+3.09,4.301,.064,.044,0xffeac8,.117)
 for(let i=0;i<4;i++)f.box(33.184+i*1.561,2.066,.026,.976,3.334,.163,0x8b826e,M.METAL)
 if(l)for(let j=0;j<21;j++)rail(f,32.686,38.398,.531+j*.151,.063,.064,0x454741,.126)
 // Roses around the high tiled plinth. Keep the opening to the short
 // walkway from El Camino clear, including the bench in the shade.
 const gardens=f.sub(carriage+3.826,2.696)
 horse(gardens,l)
 if(l){
  for(let s of [-1,1])drifts(gardens.sub(s*.966,0,pi/2),0,.033,0,3.175,.612,l,4,2,.709)
  drifts(gardens,0,.015,1.558,2.587,.539,l,0,2,.544)
  fixedBench(f.sub(carriage-4.382,1.423),l,null,2.648,0xb77b4f,slate)
 }
}
function service(b,l){
 const q=site(b,.15),f=q.sub(119.56,164,pi)
 const trim=0x676155
 wall(f,0,12.58,0,7.528,biscuit,M.BRICK,.271)
 rail(f,.016,12.589,7.575,.293,.069,dune,-.088)
 const s=f.sub(12.58,5.739,-pi*.5)
 wall(s,0,5.749,0,7.534,biscuit,M.BRICK,.257)
 rail(s,0,5.788,7.557,.277,.081,dune,-.091)
 for(let i=0;i<2;i++){
  const x=i?8.967:4.289
  wall(f,x-.613,x+.613,.053,2.676,trim,M.METAL,.139,.029)
  f.box(x,1.296,.041,1.083,2.521,.065,0x948e78,M.METAL)
  if(l)f.pole(x+.353,.099,.939,.388,.018,chrome,M.CHROME)
 }
 // Low, enclosed refuse/service pocket tucked inside the north step.
 wall(f,1.891,12.439,0,2.763,0xb6ac99,M.METAL,.201,5.452)
 wall(f.sub(1.931,0,pi/2),0,5.461,0,2.846,biscuit,M.BRICK,.259)
 f.box(7.171,2.876,2.626,10.519,.168,5.627,0xb3ae9e,M.METAL)
 if(!l)return
 for(let x=2.162;x<12.36;x+=.482)f.box(x,1.426,5.472,.054,2.748,.063,0x8c8474,M.METAL)
 for(let x of [2.064,6.979,12.217])f.box(x,1.429,5.467,.123,2.835,.161,trim,M.METAL)
 f.box(11.118,.893,5.524,.288,.18,.045,0x333231,M.METAL)
 sign(f,7.12,1.803,5.556,1.972,.135,'SERVICE ONLY',black,'Sans',700,8)
}
function draw(b,k,l){
 const q=W(b)
 slab(q,bistroPoly,-.032,.034,0x956548,M.STRIP_OAK)
 slab(q,bistroPoly,5.439,.248,0xb9b19f,M.ROOF)
 front(q,l)
 eastSide(street(b),l)
 service(b,l)
 const roof=q.sub(0,0,0,5.694)
 for(let [x,z,w,d]of [[24.871,-10.341,2.322,2.577],[28.434,-17.163,3.387,1.811],[34.972,-13.932,2.129,1.833],[40.212,-15.013,4.37,2.377],[37.131,-7.378,1.917,2.735]])vents(roof,x,z,w,d,l)
 if(l)tables(quarryWalk(b),l,null,patio,terrace)
 cherryFloor(q,l)
}
export function bistroW(plan){
 plan.add(...diag(40.112,-7.936),30.244,draw)
 tables(quarryWalk(null),0,plan,patio,terrace)
 const f=W(null),e=street(null)
 fixedBench(street(null,.15).sub(carriage-4.382,1.423),0,plan,2.648)
 plan.nav.push(g=>{
  span(g,f,party,hostess-1.119);span(g,f,hostess+1.119,kink)
  span(g,f,kink,tipU,lip)
  g.rect(f,kink,lip/2,.208,lip)
  for(let [q,d]of [[e,carriage],[f,hostess]])for(let s of [-1,1])g.rect(q,d+s*1.037,.559,.091,1.146)
  span(g,e,0,carriage-1.081);span(g,e,carriage+1.081,tipZ-164)
  for(let x of vines)g.post(f,x,4.037,.484)
  for(let x of canvas)g.post(f,x,4.794,.191)
  for(let s of [-1,1])g.rect(f,hostess+s*1.709,3.259,.781,.866)
  for(let [a,b]of [[20.941,26.427],[30.246,45.543]])span(g,f,a,b,4.087,.064)
  g.post(f,30.274,4.807,.287)
  g.rect(e,carriage+3.826,2.696,1.197,2.61)
  // The prep wing and bin store are not part of the restaurant walk-in.
  g.poly(footprint(f,[[party,-11.82],...bistroPoly.slice(1,5),[44.198,-19.553],[40.52,-19.36],[40.52,-11.82]]))
  g.rect(site(null),112.408,161.229,10.561,5.617)
 })
 cherryFloor(f,0,plan)
 plan.stand(f.sub(26.731,1.672,1.973),30)
 plan.stand(f.sub(25.963,2.228,-.583),34)
 plan.stand(f.sub(44.921,5.497,-.875),37)
 for(let [x,z]of [[hostess,1.327],[24.483,-5.889],[33.847,-5.469],[40.212,-7.351],[39.046,-10.743],[48.622,-11.53],[52.764,-1.317],[32.586,3.233]])plan.light(...diag(x,z),6.962,1.11)
}
