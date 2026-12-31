// The street has two distinct storefronts under 260's cantilever, then a
// much lower cleaners. The county roof polygon joins all three together.
import {pi,rng,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {door} from './millwork.js'
import {specs} from './motors.js'
import {lane,mayfieldCars,mayfieldGrade} from './calParkMayfield.js'
import {site,cal,extent,local,solid,glass,plant,plantBox,west,east,south} from './calParkFrame.js'

const cream=0xf1e9d5,wall=0xe9dec3,trim=0x554d42,bronze=0x524538,stone=0xd4c4a0
const iron=0x353637,sky=0x708896,silver=0xbab8ad,copper=0x9b4f3d

function restaurant(f,l,g){
 const q=f.sub(166.1,-13.767)
 const troughs=[[-9.02,2.55],[-6.25,2.91],[.547,2.94],[3.546,2.94],[8.219,2.013],[10.278,1.986]]
 for(let [u,w] of troughs)plantBox(q,g,l,u,.939,w,.551,.62,0x884d37)
 for(let u of [-11.025,-5.52,0,5.574,11.091]){
  if(g)g.post(q,u,.408,.21)
  else q.pole(u,.408,.114,3.285,.217,stone,M.CONCRETE,.211,l===2?11:8)
 }
 if(g)return
 const r=rng(250)
 for(let [u,w] of troughs){
  q.box(u,.755,.944,w+.033,.046,.565,0xb47c58,M.METAL,29)
  const n=Math.round(w/.367)
  for(let j=0;j<n;j++){
   const x=u+w*((j+.5)/n-.5),h=r.b(.741,1.187)
   if(l)q.pole(x,.964,.771,h*.767,.026,0x6b6344,M.BARK,.012,5)
   bush(q,x,.802,.97,.318,h,0x5c7247,r,l)
   if(l===2)bush(q,x,.992,1.031,.253,h*.832,0x748249,r,1)
  }
 }
 // Two dark glazed double doors interrupt the line of dwarf bamboo.
 for(let j=0;j<4;j++){
  const u=(j-1.5)*5.557,p=q.sub(u,0)
  glass(p,l,0,1.757,.011,5.414,3.085,4,trim,0x687374,M.GLASS,.055,2.718)
  if(j===1||j===3){
   const x=j===1?-.244:-1.063
   door(p,x,.124,1.937,2.749,bronze,l,j===1?'250':'',true,M.GLASS,true,.136)
   if(l){
    sign(p,x,1.943,.265,1.318,.193,'PROTÉGÉ',cream,'Sans',460,9,false,true)
    p.flat(x,.153,.582,2.171,.747,0x504b42,M.FABRIC)
    for(let r of [-1,1])p.pole(x+.124*r,.307,.831,.856,.021,0xaf8f66,M.CHROME,.02,6)
   }
  }else if(l){
   for(let i=0;i<16;i++){
    const t=(i-7.5)*.297
    p.front(t,1.512,.04,.222,2.164,tint(0xabafa0,i%2?.76:.85),M.FABRIC)
   }
  }
  p.box(0,3.245,.353,5.515,.257,.815,0x514239,M.PLANK,61)
  p.box(0,3.023,.736,5.522,.228,.086,0x383330,M.FABRIC)
  if(l===2){
   for(let n=0;n<8;n++)p.box(0,3.102,n*.086,5.496,.017,.058,0x714f3c,M.PLANK,61)
   for(let n of [-1,1])p.pole(1.417*n,.392,3.032,.027,.073,0xffc374,M.GLOW,.077,8)
  }
 }
 const casework=q.sub(-1.496,.164)
 casework.box(0,1.519,.051,.443,.708,.098,0x8e7452,M.METAL)
 casework.front(0,1.521,.103,.389,.665,cream)
 if(l){
  sign(casework,0,1.718,.11,.318,.046,'PROTÉGÉ',iron,'Sans',500,5)
  for(let j=0;j<14;j++)casework.front(0,1.627-j*.027,.111,.143+(j%3)*.052,.006,trim)
 }
}

function lobby(f,l,g){
 const q=f.sub(151.189,-13.989)
 solid(f,g,147.689,-26.992,151.291,-17.658,12.304,wall)
 solid(f,g,150.994,-17.794,154.95,-13.985,3.382,trim,M.METAL)
 const palm=f.sub(149.988,-14.215)
 if(g){
  g.post(palm,0,0,.395)
  return
 }
 f.flat(149.365,.146,-15.841,3.482,3.828,0xab9a81,M.TERRAZZO)
 if(l)for(let z of [-14.48,-15.66,-16.84])f.flat(149.34,.148,z,3.278,.017,0x88765e,M.TERRAZZO)
 q.box(-1.814,12.431,-8.368,3.743,.223,9.597,0xded4be,M.STONE)
 sign(q,-1.417,7.052,-3.652,1.851,.688,'260',0x443f38,'Sans',520,7,false,true)
 const entry=f.sub(152.87,-13.979)
 glass(entry,l,0,1.819,.003,3.762,3.114,4,bronze,0x72817d,M.GLASS,.069,2.622)
 door(entry,0,.104,1.947,2.747,bronze,l,'260',true,M.GLASS)
 if(l)sign(entry,0,1.933,.253,1.491,.265,'Typeface',cream,'Sans',550)
 q.box(.372,7.064,-.659,1.221,7.261,1.414,cream,M.STUCCO)
 q.box(1.984,3.989,-.586,4.676,1.139,1.929,wall,M.STUCCO)
 const upper=q.sub(2.403,-.569)
 glass(upper,l,0,7.508,0,3.089,5.891,3,iron,0x829395,M.GLASS,.073,7.171)
 for(let Y of [5.184,6.271,8.28,9.408])upper.box(0,Y,.082,3.136,.056,.107,trim,M.METAL,29)
 const r=rng(260)
 palm.pole(0,0,.116,.419,.554,0x867768,M.STONE,.583,10)
 palm.pole(0,0,.49,1.573,.116,0x987556,M.BARK,.079,8)
 const n=l===2?18:10
 for(let i=0;i<n;i++){
  const t=palm.sub(0,0,2*pi*i/n),h=r.b(.096,.574),w=r.b(.146,.24),d=r.b(.787,1.261)
  const color=tint(0x698449,r.b(.78,1.26))
  t.b.quad(t.p(-.009,2.03,0),t.p(.009,2.03,0),t.p(w/2,2.1+h,d*.546),t.p(-w/2,2.1+h,d*.546),color,M.PALM)
  t.b.tri(t.p(-w/2,2.1+h,d*.546),t.p(w/2,2.1+h,d*.546),t.p(.053,1.829+h*.43,d),color,M.PALM)
 }
}

const returns=[157.645,163.349,168.917,174.461]
function terraces(f,l){
 // Four through-slots in the roof let light down onto the recessed
 // third floor. Expose the red-brown soffit beyond the cream piers.
 f.box(164.596,11.184,-13.468,27.635,.327,2.191,copper,M.PLANK)
 f.box(164.596,11.208,-12.373,27.694,.382,.162,0xad5948,M.METAL)
 let x=150.779
 for(const center of [...returns,180.202]){
  const X=Math.min(178.414,center-1.788)
  f.box((x+X)/2,11.202,-15.163,X-x,.346,1.209,copper,M.PLANK)
  x=center+1.788
 }
 f.box(164.592,10.948,-13.549,27.572,.171,2.235,0x723c2d,M.PLANK)
 f.box(164.418,10.174,-14.213,26.941,.862,1.266,wall,M.STUCCO)
 f.box(166.072,3.969,-14.183,22.926,1.184,1.559,wall,M.STUCCO)
 f.box(166.111,7.619,-14.716,22.928,.221,2.353,stone,M.CONCRETE)
 for(let u of [154.793,160.533,166.133,171.71,177.141]){
  f.box(u,7.071,-14.602,1.411,7.412,2.383,cream,M.STUCCO)
  if(l===2)f.front(u,7.081,-13.406,1.235,7.301,0xeee5d0,M.LIMESTONE)
 }
 for(const [i,x] of returns.entries()){
  const q=f.sub(x,-13.885),w=4.278
  const bay=q.sub(0,.139)
  glass(bay,l,0,6.087,0,w,3.187,2,trim,sky,M.GLASS,.079,5.573)
  for(let y of [6.618,7.202])bay.box(0,y,.079,w,.057,.119,trim,M.METAL)
  glass(q,l,0,8.951,-1.942,w,2.492,3,trim,0x738688,M.GLASS,.058,9.548)
  q.box(0,7.661,-.793,w+.071,.172,2.212,stone,M.STONE)
  q.front(0,8.271,.283,w,.927,0x7395a3,M.GLASS)
  q.box(0,8.754,.277,w,.047,.051,silver,M.CHROME)
  if(!l)continue
  for(const j of [-1,0,1])q.box(j*w*.49,8.211,.272,.044,1.079,.06,silver,M.CHROME)
  if(i!==2)for(let j of [-1,1]){
   const p=q.sub(j*.934,-.458,.13*j+i*.14,7.756)
   const c=[0x428892,0x9f6056,0xaabac2,0x55afb1][i]
   p.box(0,.392,0,.417,.053,.39,c,M.METAL)
   p.box(0,.626,-.179,.417,.37,.055,c,M.METAL)
   if(l===2)for(let u of [-.156,.156])for(let v of [-.141,.149])p.box(u,.196,v,.029,.391,.031,bronze,M.METAL)
  }
 }
}

function office(f,l,g){
 // The Mayfield Lane return is wider than the front on both ends.
 solid(f,g,153.406,-52.609,179.289,-48.364,11.361,wall,M.STUCCO,3.061,63)
 solid(f,g,153.396,-48.391,182.497,-41.098,11.423,wall,M.STUCCO,3.059,63)
 solid(f,g,153.412,-52.014,159.26,-44.239,3.071,wall)
 solid(f,g,171.672,-52.031,179.285,-44.227,3.082,wall)
 solid(f,g,179.281,-48.379,182.47,-44.24,3.08,wall)
 solid(f,g,153.432,-44.26,182.436,-41.053,3.077,wall)
 garage(f,l,g)
 lane(f,l,g)
 solid(f,g,147.718,-41.103,182.478,-39.279,11.411,wall)
 // Cut a full-height recess into the east side. The 4 m floor is
 // beside the cleaners' roof. Both glazed upper levels return into it.
 solid(f,g,147.71,-39.293,175.048,-26.991,11.335,wall)
 solid(f,g,151.293,-27.008,175.054,-15.838,11.357,wall)
 solid(f,g,175.031,-39.281,177.917,-33.312,11.39,wall)
 solid(f,g,175.035,-26.063,177.925,-15.849,11.385,wall)
 solid(f,g,175.037,-33.321,177.956,-26.054,4.047,wall)
 solid(f,g,154.963,-15.876,177.912,-13.774,7.613,wall)
 lobby(f,l,g)
 restaurant(f,l,g)
 cleaners(f,l,g)
 if(g)return
 terraces(f,l)
 const rear=f.sub(166.343,-52.611,south)
 for(let j=0;j<5;j++){
  const u=(j-2)*4.966
  glass(rear,l,u,7.403,.007,3.336,6.34,2,trim,sky,M.GLASS,.076)
  for(let k=0;k<6;k++)rear.box(u,4.916+k*.91,.133,3.364,.075,.278,trim,M.METAL,61)
 }
 rear.box(0,11.243,.206,26.139,.27,.677,copper,M.PLANK)
 for(let [u,v,a,w,n]of[[177.936,-36.327,east,4.821,4],[177.936,-23.469,east,4.051,3],
  [177.936,-18.576,east,3.924,3],[175.06,-29.668,east,6.562,5],
  [176.425,-33.304,0,1.855,2],[176.492,-26.071,south,1.867,2]]){
  const side=f.sub(u,v,a)
  for(let y of [5.743,9.027])glass(side,l,0,y,.024,w,2.464,n,trim,sky,M.GLASS,.06,y+.563)
 }
 const returnBay=f.sub(182.498,-43.81,east)
 for(let y of [5.73,9.034])glass(returnBay,l,0,y,.025,7.961,2.461,5,trim,0x8b999b,M.GLASS,.054,y+.561)
 const rail=f.sub(177.874,-29.696,east)
 rail.front(0,4.487,.03,7.216,.889,0x829cad,M.GLASS)
 rail.box(0,4.926,.03,7.246,.064,.065,silver,M.METAL)
 if(l)for(let i=-2;i<=2;i++)rail.box(i*1.764,4.496,.037,.044,.992,.049,silver,M.METAL)
 f.box(164.321,11.41,-30.447,19.539,.182,11.176,0xc3b8aa,M.GRAVEL)
 for(const [x,z,y,w,d,h] of [[158.928,-29.162,11.493,2.394,4.408,1.947],
  [163.318,-30.428,11.494,2.58,4.115,1.944],[153.802,-32.957,11.319,1.512,2.521,1.344],
  [173.763,-35.916,11.329,1.42,1.015,1.342]])plant(f,l,x,z,y,w,d,h)
 // Air trunks run around three sides of the plant enclosure.
 for(const [x,z,w,d,h]of[[163.224,-20.764,16.61,.717,1.155],[164.851,-24.926,18.141,.542,1.257],
  [170.305,-22.377,.755,4.177,1.123],[172.392,-31.64,.483,8.67,1.196],
  [154.592,-29.585,5.965,2.405,1.029],[153.932,-20.164,3.156,.897,.916],
  [152.637,-21.167,.755,2.783,1.022],[154.786,-26.462,.533,2.176,1.057]]){
  f.box(x,11.33+h/2,z,w,h,d,0xb7b2a7,M.METAL,31)
 }
}

function cleaners(f,l,g){
 const c=0xe4e3c9,green=0x7e8564
 solid(f,g,177.952,-39.231,189.005,-13.401,3.719,c)
 solid(f,g,182.525,-47.793,185.799,-39.13,4.531,c)
 solid(f,g,182.521,-42.577,185.803,-39.361,4.986,c,M.STUCCO,4.512,63)
 if(g)return
 const rear=f.sub(184.238,-47.794,south)
 door(rear,.513,.014,1.117,2.782,green,l,'',false,M.BLINDS)
 for(let z of [-44.387,-45.998]){
  f.pole(185.065,z,4.524,.328,.426,0x83796a,M.METAL,.381,9)
  f.pole(185.065,z,4.844,.077,.473,0xc8c2b4,M.METAL,.482,9)
 }
 const q=f.sub(183.482,-13.397)
 q.box(0,3.616,.848,11.093,.252,1.846,0xc5c7ad,M.STUCCO)
 q.box(0,3.751,1.81,11.091,.241,.172,c,M.METAL)
 q.box(0,4.062,-.037,10.986,.777,.411,c,M.STUCCO)
 q.box(0,4.461,-.029,11.057,.092,.504,0x929275,M.METAL)
 q.box(0,3.021,.169,10.922,.937,.326,0xcdcfaf,M.STUCCO)
 glass(q,l,0,1.386,.017,10.528,2.269,8,silver,0x7e8a82,M.GLASS,.047)
 door(q,-.525,.143,1.203,2.532,silver,l,'240',false,M.GLASS)
 sign(q,-.079,3.213,.344,4.055,.367,'CALIFORNIA AVENUE',bronze,'Sans',570,7,false,true)
 sign(q,-.079,2.821,.343,6.554,.416,'NORGE  VILLAGE  CLEANERS',bronze,'Sans',670,8,false,true)
 q.box(0,.275,.123,10.74,.387,.256,0x9b7156,M.BRICK)
 for(let u of [-5.439,5.427])q.box(u,1.874,.209,.228,3.721,.411,c,M.STUCCO)
 if(l){
  // A line of translucent garment covers below the ceiling track.
  const r=rng(240)
  for(let x=-4.952;x<5.14;x+=.37){
   if(Math.abs(x+.525)<.844)continue
   const h=r.b(.814,1.377)
   q.front(x,1.932-h/2,.047,.287,h,r.pick([0xb3b2a1,0x858e88,0x886d63,0x84828c,0x6d8485]),M.FABRIC)
   q.front(x,1.87,.054,.102,.071,0xe3dbc7)
  }
  q.front(0,2.023,.145,10.43,.048,silver,M.METAL)
  q.front(1.109,1.71,.158,.644,.423,0x364d47)
  sign(q,1.109,1.71,.165,.548,.182,'OPEN',0xa6d0ba,'Sans',600,4,true)
  for(let u of [-4.52,-1.302,1.902,4.326])q.pole(u,1.09,3.451,.054,.099,0xffe2b4,M.GLOW,.088,8)
 }
 const side=f.sub(189.011,-26.49,east)
 side.box(0,3.756,.068,25.744,.155,.216,0xc2c0af,M.METAL)
 side.box(0,.458,.018,25.715,.695,.067,0xb2ac94,M.CONCRETE)
 door(side,6.955,.078,1.086,2.506,green,l,'',false,M.BLINDS)
 if(l)for(let j=0;j<7;j++)side.box((j-3)*3.635,1.838,.044,.032,3.688,.081,0xb6ae94,M.STUCCO)
 plant(f,l,179.916,-30.865,3.715,2.842,2.531,2.565)
 plant(f,l,184.697,-31.416,3.722,1.724,1.601,.899)
}

export const officeSites=[site(44759,11.361,office,{extra:officeCars,grade:officeGrade,extent:extent(147.6,-54,197.5,-13.8)})]

const cars=[[160.927,1,0xaeb6b8],[163.291,0,0x282c32],[169.943,2,0xa33228]]
function officeCars(w){
 mayfieldCars(w)
 for(let [u,k,c] of cars){
  const q=cal(null).sub(u,-47.917,west)
  w.lotCars.push([q.x,q.z,q.a,k,c,.146])
 }
}
function officeGrade(x,z){
 const [u,v]=local(x,z)
 if(Math.abs(u-149.365)<1.741&&Math.abs(v+15.841)<1.914)return .146
 if(u>159.246&&u<171.682&&v>-52.819&&v<-44.211)return .146
 return mayfieldGrade(u,v)
}
function garage(f,l,g){
 const q=f.sub(165.482,-52.04,south)
 for(let u of [-6.176,6.19]){
  if(g)g.post(q,u,.064,.096)
  else q.pole(u,.064,.061,.987,.066,0xe4b94b,M.METAL,.066,8)
 }
 if(g){
  for(let [u,k] of cars){
   const [w,d]=specs[k]
   g.rect(f,u,-47.917,d-.112,w-.098,.061)
  }
  return
 }
 q.flat(0,.146,-3.538,12.436,8.622,0x858179,M.CONCRETE)
 for(let x of [-5.78,-3.341,-.966,3.058,5.781])q.flat(x,.154,-4.259,.087,5.274,0xf1dfa3,M.WHITELINE)
 q.front(0,1.654,-7.736,12.416,2.986,0x5b574d,M.CONCRETE)
 q.box(0,2.923,-.228,12.36,.281,.242,0x534e47,M.METAL)
 for(let x of [-4.427,-2.288]){
  q.disk(x,2.916,-.089,.157,.157,0xd9c5a8,M.METAL,12)
  q.disk(x,2.916,-.082,.139,.139,0xa13b30,M.METAL,12)
  q.front(x,2.915,-.073,.176,.036,cream)
 }
 sign(q,3.716,2.919,-.083,1.578,.226,'ENTER',cream,'Sans',560,5)
 sign(q,1.727,2.919,-.083,1.522,.157,'CLEARANCE',cream,'Sans',500,2)
 sign(q,6.994,2.604,.031,.591,.234,'260',bronze,'Sans',570,8)
 if(l){
  q.box(6.986,1.907,.058,.489,.699,.051,0x7f877e,M.METAL)
  q.front(6.986,1.907,.089,.433,.621,cream)
  sign(q,6.986,2.103,.096,.398,.066,'PRIVATE',bronze,'Sans',600)
  for(let j=0;j<7;j++)q.front(6.985,1.993-.049*j,.102,.333-.034*(j%3),.01,0x6e7d78)
  sign(q,6.529,1.836,.047,.303,.117,'PARKING',0xae4b36)
  for(const x of [-5.371,-.807,5.304]){
   q.box(x,3.007,-2.137,.185,.086,1.628,0x6f675c,M.METAL)
   q.box(x,2.955,-2.137,.147,.036,1.494,0xffe6bc,M.GLOW)
  }
  for(let x of [2.245,5.732])q.pole(x,-7.577,.087,2.989,.044,0x706c65,M.METAL,.044,6)
 }
}
