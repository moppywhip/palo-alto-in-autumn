// The watchmaker and the independent jeweller occupy two different
// corners. A shared watch movement keeps the miniature displays and
// the two exterior dials in scale. The hands are fixed at 10.09.
import {M,pi,sin,cos,rng,TAU,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {tablet,glass} from '../display.js'
import {shreve,iwc,yurman,gleim,brighton,brilliant,T} from './courtPlan.js'
import {rail,letters,wall,boards,milk,brass,chrome,glow,black} from './shopfront.js'
import {panel,sconce} from './fabric.js'
import {portal,awning,blade,litShop} from './boutique.js'
import {fitOut,casement,entryPair,roomShell} from './lease.js'
import {showrooms,ticket,runs} from './tailor.js'
import {goods,lantern} from './atelier.js'
import {ring,gem,caseRow,tray,leafPot} from './salon.js'
import {necklace,handbag} from './merch.js'
import {casework,globe,display,desk,rounded} from './retail.js'
import {boxRug,mirror} from './fittings.js'
import {chair,beech} from './table.js'

const P=pi*.5,cream=0xf1e7d4,gold=0xbe945b,ivory=0xe6dac8,bronze=0x82684e,iron=0x33312f,ink=0x262721
const hunter=0x234339,pearl=0xecdfcb,cement=0xb1aba2,bronze2=0x765431,stone=0xaca091,coffee=0x694737
const gray=0x70675c,leaf=0x405443,honey=0x986e4c,red=0xa34a38,slate=0x32414b
export function dial(q,l,r,c=brass,face=ivory,brand=''){
 const night=face===ink||face===slate
 const a=night?cream:ink
 q.disk(0,0,0,r*1.041,r*1.041,c,M.CHROME,18)
 q.disk(0,0,.007,r*.958,r*.958,face,M.MATTE,17)
 if(!l)return
 const F=(t,y)=>[r*y*sin(t*TAU/12),r*y*cos(t*TAU/12),.014]
 for(let j=0;j<12;j++){
  q.pipe(F(j,.742),F(j,.878),r*.026,a,M.METAL,r*.017,4,false)
  if(brand&&l===2)for(let k=1;k<5;k++)q.pipe(F(j+.2*k,.838),F(j+.2*k,.878),r*.008,a,M.METAL,r*.005,4,false)
 }
 q.pipe(F(10.17,-.186),F(10.17,.538),r*.045,a,M.METAL,r*.019,4)
 q.pipe(F(1.82,-.12),F(1.82,.737),r*.033,a,M.METAL,r*.018,4)
 q.disk(0,0,.021,r*.074,r*.074,c,M.CHROME,8)
 if(brand)sign(q,0,r*.438,.021,r*.628,r*.185,brand,a,'Serif',713,1)
}
function watch(q,l,k,c){
 q.box(0,.114,0,.102,.226,.063,0xf3e3c2,M.FABRIC)
 q.box(0,.126,.039,.048,.192,.039,c,M.METAL)
 q.box(0,.117,.057,.094,.1,.032,c,M.CHROME)
 dial(q.sub(0,.079,0,.127),l===2?1:0,.044,c,k%2?ink:pearl)
 if(l===2)for(let j=0;j<5;j++)q.box(0,.046+j*.034,.058,.059,.012,.016,brass,M.CHROME)
}
export function exhibit(p,l,w,d,k,index,S){
 const creamStock=k==='white',tall=k==='windowCase',jewel=k==='gem',clock=k==='dial'
 const {wood,trim,base,ink:dark,finish}=S
 let rise=tall?.793:.436
 const h=tall?.926:.703
 casework(p,w,h,d,wood,M.MAPLE,base)
 if(tall){
  for(let s of [-1,1])p.box((w-.085)*s*.5,h*.479,d*.5,.044,h*.874,.044,trim,M.CHROME)
 }
 const c=creamStock?cream:finish
 p.box(0,h+.026,0,w-.063,.051,d-.058,c,M.FABRIC)
 for(let s of [-1,1]){
  const t=p.sub(0,s*(d*.5-.016),s===1?0:pi)
  t.box(0,h+rise,0,w,.046,.052,trim,M.CHROME)
  t.box(0,h+rise-.017,-.046,w-.06,.022,.029,glow,M.GLOW)
  glass(t,0,w-.048,h+.04,h+rise-.024,.018,.301)
  for(let x of [w*.5-.021,-w*.5+.021])t.box(x,h+rise*.5,0,.026,rise,.024,trim,M.METAL)
 }
 for(let s of [-1,1])p.box((w-.031)*.5*s,h+rise,0,.051,.045,d,trim,M.CHROME)
 const q=p.sub(0,0,0,h+.063)
 if(tall||clock){
  const N=clock?Math.max(3,Math.min(8,Math.floor(w/.31))):Math.ceil(w/.672)
  for(let i=0;i<N;i++){
   const f=q.sub((i+.5-N*.5)*w/N,.022)
   if(tall&&i%2===0)necklace(f,index===1?slate:ivory,l,1.612)
   else{
    f.box(0,.039,0,.223,.079,.231,dark,M.STONE)
    watch(f.sub(0,0,0,.08),l,i,i%2?brass:chrome)
   }
  }
 }else caseRow(q,w-.139,l,c,jewel?2:index)
}
function displays(q,l,items,S){
 if(!l)return
 goods(q,l,items,S,(p,w,d,k,a)=>{
  if(['windowCase','dial','white','case','gem'].includes(k))exhibit(p,l,w,d,k,a,S)
  else if(k==='box'){
   let n=Math.max(1,Math.floor(w/1.339))
   for(let i=0;i<n;i++){
    let v=w/n-.077
    let t=p.sub((i+.5-n*.5)*w/n,0)
    t.box(0,1.562,0,v,3.117,d,S.wood,M.MAPLE)
    t.box(0,1.692,d*.5,v-.174,1.881,.086,S.finish,M.FABRIC)
    t.box(0,1.089,d*.5+.031,v-.132,.086,.368,S.base,M.LIMESTONE)
    t.box(0,2.616,d*.5+.025,v-.14,.076,.392,S.trim,M.METAL)
    t.box(0,2.574,d*.5+.027,v-.214,.02,.148,glow,M.GLOW)
    if(a%2)necklace(t.sub(0,d*.5+.079,0,1.153),a%3?ivory:slate,l,1.91)
    else for(let k=-1;k<=1;k++)watch(t.sub(.206*k,d*.5+.089,0,1.14),l,k,S.trim)
    sign(t,0,2.155,d*.5+.059,v*.828,.123,S.brand,S.ink,'Serif',663,2)
   }
  }else if(k==='pair'){
   let f=p.sub(0,0)
   f.pole(0,0,.017,.734,.064,S.trim,M.CHROME,.064,8)
   f.pole(0,0,.75,.053,w*.324,S.base,M.LIMESTONE,w*.326,13)
   tray(f.sub(0,.011,0,.78),.655,l,S.finish,1)
   for(let s of [-1,1])chair(p.sub(0,d*.363*s,s<0?0:pi),l,beech,S.finish)
  }else if(k==='ring'){
   rounded(p,0,.81,w,d,.328,S.wood,M.MAPLE)
   rounded(p,.811,.045,w+.032,d+.031,.327,S.base,M.LIMESTONE)
   for(let s of [-1,1]){
    let t=p.sub(0,.264*s,s===1?0:pi,.853)
    for(let j=0;j<3;j++)gem(t.sub((j-1)*.286,0),l,[0x88b9b2,0xc6d6c1,0xf2d6cc][j],1.093)
   }
  }else return false
  return true
 })
}
const heritage={wood:0x745332,trim:gold,base:ivory,finish:0xebddbd,ink:hunter,brand:'SHREVE & CO.',tones:[stone,hunter,ivory]}
const legacy=[
 [1.929,-.932,2.938,.746,0,'windowCase'],[7.619,-.932,2.873,.745,0,'windowCase',1],
 [1.331,-5.369,4.779,.729,-P,'dial'],[8.192,-5.406,4.975,.772,P,'dial'],
 [1.396,-12.191,4.852,.746,-P,'white'],[8.18,-11.991,5.831,.704,P,'case',1],
 [4.611,-5.417,2.031,1.236,0,'ring'],[4.832,-9.256,3.497,.761,0,'gem'],
 [4.641,-13.226,2.032,2.224,0,'pair'],[4.729,-16.147,4.83,.889,0,'shop'],
 [4.721,-18.589,4.937,.48,0,'box',1],[1.48,-16.798,1.091,.894,0,'pot'],
 [8.058,-16.748,1.017,.907,0,'pot']]
function flagship(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,0xdbc6a3,M.CUT_STONE,bronze,3.412,.447,1,.684,0,-.131,true,0)
 const t=q.sub(0,-d,P)
 let m=0xceb995
 panel(t,l,0,d,3.498,T,m,M.CUT_STONE,2.227,.065)
 for(let [x,X]of [[0,1.844],[4.878,6.962],[10.119,13.073],[16.147,d]])panel(t,l,x,X,0,3.508,m,M.CUT_STONE,2.007,.103)
 for(let x of [1.844,6.962,13.073]){
  casement(t,l,x,x+3.152,.691,3.496,1,bronze,.032,.187,2.783)
  wall(t,x,x+3.158,0,.696,m,M.CUT_STONE,.298,.133)
  if(l)sign(t,x+1.594,2.851,.133,2.016,.139,'SHREVE & CO.',milk,'Serif',608,5,true)
 }
 rail(t,0,d,3.411,.416,.114,bronze,.031)
 rail(q,0,w,3.417,.391,.109,bronze,.042)
 for(let x of [1.238,5.993,11.675,16.758])sconce(t,l,x,2.897,.197,.554,bronze)
 for(let x of [.221,w-.224])sconce(q,l,x,2.724,.197,.531,bronze)
 letters(q,w*.5,4.983,.114,6.446,.865,'SHREVE & CO.',hunter,'Serif',544,3,false,.061)
 letters(t,9.891,4.927,.128,6.522,.771,'SHREVE & CO.',hunter,'Serif',547,3,false,.065)
 for(let x of [1.883,7.579])awning(q,l,x,3.113,2.968,1.056,hunter)
 litShop(q,l,u,4.369,0xeee3ce,M.TRAVERTINE,bronze,3,14,coffee)
 if(!l)return
 displays(q,l,legacy,heritage)
 for(let [x,z]of [[4.856,-5.114],[4.757,-13.026]]){
  let f=q.sub(x,z)
  f.pole(0,0,3.032,1.349,.029,brass,M.CHROME)
  for(let j=0;j<13;j++){
   let p=f.sub(0,0,j*TAU/13)
   p.pipe([0,3.013,.019],[0,3.256,.717],.021,gold,M.CHROME)
   p.ball(0,3.267,.718,.092,glow,M.GLOW,.165,.102,7)
   if(l===2)p.pole(0,.572,2.793,.449,.031,chrome,M.CHROME,.016,5)
  }
 }
 boxRug(q.sub(4.594,-13.284),3.999,3.756,0x987752,0xb59154)
}
const midnight={wood:0x583b2b,trim:0xb4a692,base:0xd5c4a9,finish:0xe2d7c0,ink:ink,brand:'IWC',tones:[slate,chrome]}
const precision=[
 [.775,-.728,.94,.699,0,'dial'],[3.644,-.735,.853,.691,0,'dial'],
 [.371,-3.681,3.878,.237,-P,'box'],[3.998,-3.613,3.399,.214,P,'box'],
 [2.161,-4.277,1.288,.694,0,'dial'],[.844,-6.787,1.815,.689,-P,'dial'],
 [2.376,-8.967,2.969,.792,0,'shop'],[2.348,-11.017,3.854,.533,0,'box',1]]
function clockwork(q,l,u){
 const {w}=u
 portal(q,l,u,T,0x343331,M.METAL,ink,3.09,.181,1,.507,0,-.068,false,0)
 letters(q,w*.5,4.316,.132,1.827,.716,'IWC',milk,'Serif',596,2)
 letters(q,w*.5,3.729,.145,2.583,.187,'SCHAFFHAUSEN',milk,'Sans',613,4)
 rail(q,0,w,3.26,.487,.133,0x47423d,.069)
 awning(q,l,w*.5,w-.068,3.062,.971,iron)
 litShop(q,l,u,3.674,0xe0d2bd,M.STUCCO,iron,2,15,coffee)
 if(!l)return
 displays(q,l,precision,midnight)
 let p=q.sub(.127,.781,P)
 p.box(0,3.926,0,.119,1.298,.171,iron,M.METAL)
 p.box(.311,4.266,0,1.097,.133,.166,iron,M.METAL)
 for(let s of [-1,1])dial(p.sub(0,s*.139,s<0?pi:0,3.679),l,.471,chrome,ink,'IWC')
 dial(q.sub(2.14,-10.684,0,2.008),l,.502,gold,ivory,'IWC')
 for(let z of [-3.238,-5.446,-7.625])globe(q,2.213,2.698,z,.159,brass,3.674,l)
}
const cable={wood:0xc9b89f,trim:0xb2ab97,base:0xf1ede1,finish:0x504b45,ink:cream,brand:'DAVID YURMAN',tones:[chrome,ivory,black]}
const silver=[
 [1.727,-.911,2.629,.728,0,'windowCase',1],[7.038,-.948,2.624,.721,0,'windowCase',1],
 [.47,-4.331,4.771,.392,-P,'box',1],[8.321,-4.851,5.056,.383,P,'box',1],
 [4.331,-5.551,3.38,1.461,0,'ring'],[2.112,-10.348,5.719,.727,-P,'case'],
 [6.629,-10.352,5.728,.72,P,'gem'],[4.372,-15.837,4.376,.893,0,'white'],
 [2.867,-19.559,2.701,1.784,0,'pair'],[6.012,-19.596,2.222,1.727,0,'pair'],
 [.477,-17.854,5.767,.377,-P,'box',1],[8.273,-17.741,5.841,.414,P,'box'],
 [2.222,-23.159,2.999,.719,0,'case'],[6.638,-23.171,3.067,.724,0,'gem'],
 [4.332,-26.733,5.298,.812,0,'shop'],[4.346,-29.261,5.629,.474,0,'box',1],
 [.826,-26.573,.999,.934,0,'pot'],[7.865,-26.761,1.058,.997,0,'pot']]
function cablework(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xe6dbc9,M.TRAVERTINE,0xb3a58d,3.76,.43,1,.299,0,-.186,false,0)
 letters(q,w*.5,4.624,.152,6.224,.756,'DAVID YURMAN',ink,'Serif',533,4,false,.063)
 for(let x of [.226,w-.224])for(let i=-2;i<=2;i++)q.box(x+.07*i,3.103,.134,.04,6.188,.153,0xd3c2a7,M.MAPLE)
 rail(q,.165,w-.166,3.707,.459,.173,bronze,.087)
 litShop(q,l,u,4.536,0xe7e0d3,M.STUCCO,brass,3,15,stone)
 if(!l)return
 displays(q,l,silver,cable)
 for(let z of [-5.28,-11.173,-15.726,-19.732,-26.593]){
  let f=q.sub(w*.5,z)
  for(let j=0;j<17;j++){
   let p=f.sub(0,0,j*TAU/17),y=3.205+.256*cos(j*TAU/17)
   p.pole(0,.881,y,4.551-y,.009,chrome,M.CHROME,.009,4)
   p.pole(0,.881,y-.068,.083,.039,glow,M.GLOW,.041,7)
  }
 }
 const r=q.sub(w*.5,-20.131)
 boxRug(r,6.232,4.412,0xa99e88,0xe6d9c7)
}
const gleam={wood:0x8a6445,trim:gold,base:ivory,finish:0xe1d5bf,ink:0x374038,brand:'GLEIM',tones:[cream,iron,brass]}
const family=[
 [1.046,-.881,1.143,.689,0,'windowCase'],[4.747,-.948,1.772,.719,0,'windowCase',1],
 [.458,-5.162,5.794,.315,-P,'box',1],[5.63,-5.176,5.746,.352,P,'box'],
 [2.992,-5.563,2.183,.721,0,'gem'],[1.368,-11.042,4.789,.718,-P,'white'],
 [4.801,-11.021,4.782,.738,P,'dial'],[2.971,-15.882,3.615,.742,0,'case',1],
 [3.116,-19.228,2.641,1.905,0,'pair'],[2.389,-22.656,3.644,.879,0,'shop'],
 [2.633,-25.987,4.287,.526,0,'box'],[5.385,-22.467,.728,.714,0,'pot']]
function goldsmith(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xd5c2a1,M.CUT_STONE,bronze,3.454,.281,1,.612,0,-.073,false,0)
 q.box(w*.5,4.021,.097,w-.197,1.041,.147,hunter,M.METAL)
 letters(q,w*.5,4.152,.203,2.866,.525,'GLEIM',0xefd897,'Serif',591,7)
 sign(q,w*.5,3.749,.231,2.393,.155,'THE JEWELER',0xf2d6a6,'Serif',617,6,true)
 litShop(q,l,u,4.141,pearl,M.TRAVERTINE,bronze,2,15,coffee)
 if(!l)return
 displays(q,l,family,gleam)
 for(let x of [.196,w-.222])sconce(q,l,x,2.794,.136,.399,brass)
 for(let z of [-4.372,-9.148,-15.949,-22.54])lantern(q,l,2.998,z,2.773,4.104,.32,brass)
}
const lights={wood:0xddc8a6,trim:0xb99f75,base:0xe6dac9,finish:0xecded3,ink:slate,brand:'BRILLIANT EARTH',tones:[ivory,brass]}
const garden=[
 [2.656,-1.381,3.634,.89,0,'white'],[11.863,-3.297,1.473,.698,P,'shop'],
 [2.332,-4.873,2.858,1.731,0,'pair'],[5.314,-5.054,2.372,1.748,0,'pair'],
 [2.29,-9.784,2.933,1.961,0,'pair'],[5.463,-9.965,2.307,1.971,0,'pair'],
 [1.767,-14.294,2.063,1.926,0,'pair'],[5.037,-14.518,2.188,1.84,0,'pair'],
 [4.091,-7.372,3.918,.721,0,'gem'],[3.726,-12.211,4.366,.724,0,'white'],
 [9.433,-7.862,3.498,.736,0,'case',1],[9.453,-12.306,4.361,.769,0,'shop'],
 [10.186,-15.836,4.377,.574,0,'box',1],[7.883,-14.896,.95,.986,0,'pot'],
 [.902,-7.616,.913,.851,0,'pot'],[11.994,-5.829,1.046,.941,0,'pot']]
function earth(q,l,u){
 const {w,d}=u
 const t=u.entry
 // The design drawing shows one champagne canopy above each opening.
 // A fixed sidelight and the pair of glazed doors share the right bay.
 wall(q,0,.961,0,T,cream,M.BRICK,.404,.148)
 wall(q,5.117,7.71,0,T,cream,M.BRICK,.414,.148)
 wall(q,12.178,w,0,T,cream,M.BRICK,.414,.148)
 wall(q,.961,12.174,3.632,T-3.632,cream,M.BRICK,.414,.148)
 casement(q,l,.961,5.117,.262,3.669,2,bronze,-.016,.146,0)
 wall(q,.943,5.128,0,.272,cream,M.BRICK,.4,.126)
 entryPair(q,l,u,3.634,bronze,-.158)
 for(let [x,X]of [[7.715,t-u.width*.5],[t+u.width*.5,12.171]])casement(q,l,x,X,.071,3.66,1,bronze,-.079)
 for(let [x,w]of [[3.033,4.342],[9.953,4.573]])q.box(x,3.742,.263,w,.892,.722,0xbcad91,M.CUT_STONE)
 for(let x of [6.117,12.617])sconce(q,l,x,2.694,.223,.439,bronze)
 letters(q,9.773,4.965,.212,5.228,.572,'BRILLIANT EARTH',0x323637,'Sans',572,2,false,.061)
 litShop(q,l,u,4.121,cream,M.STUCCO,bronze,3,15,stone)
 if(!l)return
 displays(q,l,garden,lights)
 for(let [x,z]of [[2.306,-4.842],[5.347,-4.982],[2.343,-9.829],[5.463,-9.947],[1.805,-14.301],[5.033,-14.53],[9.411,-7.741]])globe(q,x,2.642,z,.171,brass,4.126,l)
}
const leather={wood:honey,trim:0xc89458,base:0xdcb987,finish:0xebdea9,ink:ink,brand:'Brighton',tones:[0x5b3d2b,0x7c2824,0xc49a67,0xe0b784,0x494b4d]}
const charms=[
 [1.714,-1.107,2.447,.731,0,'windowCase'],[6.423,-.996,2.194,.764,0,'windowCase',1],
 [3.943,-4.426,2.457,.913,0,'white'],[3.989,-7.487,2.842,.971,0,'case',1],
 [2.577,-10.808,3.229,.746,0,'shop'],[5.89,-10.683,1.563,.837,0,'stand',2],
 [3.071,-13.147,5.363,.641,0,'bag']]
runs(brighton,charms,-1,2.237,9.822,['bag','mix'])
runs(brighton,charms,1,2.313,9.487,['bag','box'])
function english(q,l,u){
 const {w}=u
 portal(q,l,u,T,0x79654c,M.MAPLE,iron,3.017,.332,2,.293,2.44,-.123,false,0)
 for(let x of [1.508,6.433])awning(q,l,x,2.638,2.653,1.072,0xbcaf93)
 q.box(w*.5,3.861,.103,w-.118,1.431,.128,0xb49671,M.MAPLE)
 letters(q,w*.5,3.834,.184,3.863,.894,'Brighton',ink,'Script',615,1,false)
 litShop(q,l,u,4.338,0xddc4a2,M.STUCCO,iron,3,15,coffee)
 if(!l)return
 displays(q,l,charms,leather)
 for(let z of [-4.261,-7.377,-10.773]){
  const p=q.sub(3.981,z)
  p.pole(0,0,2.856,1.531,.019,iron,M.METAL)
  for(let i=0;i<9;i++){
   const f=p.sub(0,0,i*TAU/9)
   f.pipe([0,2.798,.019],[0,2.998,.464],.018,brass,M.CHROME)
   f.ball(0,3.021,.481,.066,glow,M.GLOW,.163,.066,8)
  }
 }
}
export function jewellers(plan){
 showrooms(plan,[
  [shreve,flagship,legacy,[[2.613,-7.421,-1.446,21,iron],[2.523,-5.585,1.487,33],[7.038,-4.431,-1.477,28],[7.121,-10.481,-1.562,23],[5.261,-17.231,.116,25,iron],[6.153,-14.832,3.102,30]],M.LIMESTONE,0xc4b7a4],
  [iwc,clockwork,precision,[[2.393,-9.982,.021,21,iron],[2.551,-7.889,-3.112,29],[3.137,-2.512,-1.547,23]],M.PARQUET,0xae8e65],
  [yurman,cablework,silver,[[2.569,-27.873,.181,27,iron],[3.671,-25.432,2.99,30],[1.087,-10.956,-1.417,23,iron],[3.292,-11.434,1.407,21],[5.665,-9.683,-1.687,29],[5.791,-17.261,.315,34],[7.854,-22.291,-.172,37]],M.CUT_STONE,0xdccebc],
  [gleim,goldsmith,family,[[2.776,-23.771,.086,23,iron],[3.096,-21.309,3.036,21],[1.783,-6.963,1.576,30],[3.997,-11.169,-1.492,28]],M.PARQUET,0xb7986c],
  [brighton,english,charms,[[1.976,-11.824,.136,27],[1.649,-8.536,1.427,22],[6.252,-3.687,-1.663,26],[4.639,-5.629,2.871,30]],M.STRIP_OAK,0xa87d4d],
  [brilliant,earth,garden,[[2.164,-6.249,-.121,23],[4.229,-8.476,.036,28],[7.721,-4.808,.119,21,slate],[10.276,-8.824,.061,27,slate],[9.316,-6.711,2.886,33],[8.63,-13.666,-.098,35,slate]],M.STRIP_OAK,0xc5ab8d]
 ])
}
