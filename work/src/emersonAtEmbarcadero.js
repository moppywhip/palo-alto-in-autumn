// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan, PorchDetail, FacadeDetail, RoofFit} from '../types/homes.js' */
// The three fronts between Embarcadero and the white pickets.
// The two-storey shingle house and the deep, wooded 1234 lot have
// separate approaches. See references/emersonMelville.md.
import {cornerPlan} from './emersonCorner.js'
import {M,pi} from './palette.js'
import {dividedLight as light,wood,doorLight,gardenWalk,squarePost} from './porchFrame.js'
import {sconce,downspout} from './woodwork.js'
import {bush,pots,tuft,gardenTree} from './garden.js'
import {hood,panelDoor} from './emersonMelville.js'
import {ivy} from './emersonWest.js'
import {cart} from './eastHomeParts.js'
import {cedarFence} from './lincolnDetails.js'

const putty=0xe8e1ce,cream=0xf1ecdf,redwood=0x754b33,cedar=0x6d4736
const dark=0x44372b,copper=0x644337,blue=0x2559a0

/** @satisfies {Record<number,HomePlan>} */
export const embarcaderoPlans={
 50498:cornerPlan,
 50499:{base:.464,ceiling:5.903,trim:dark,color:0x735446,shingles:0x60564a,
  side:M.SHAKE,foundation:0x845541,plinth:M.BRICK,step:[4.325,1.487,2,.326],
  landing:1.091,treads:0x876354,walk:0xa59b89,curved:true,detail:blueEntry},
 50510:{base:.513,ceiling:2.647,trim:putty,color:0x6b6548,side:M.SHAKE,
  shingles:0x56483e,foundation:0x7e563c,plinth:M.BRICK,step:[1.044,1.477,3,.302],
  inset:[.095,2.318,1.417],fit:treeGable,sideLights:{10:false,14:false},
  streetDrive:[-6.926,6.57,2.739],driveMaterial:M.GRAVEL,
  walk:0x926349,walkMaterial:M.BRICKWALK,curved:true,treads:0x8e654b,detail:treeCourt}
}

// The height samples visible under the canopy peak at 3.6 m and drop
// toward both sides. Complete the front gable where the fit had a flat
// plate. The transverse pitch passes within 2 cm of the new back tip.
/** @type {RoofFit} */
function treeGable(row){
 const [x,z,points,planes,heights,edge]=row[10],v=points.slice()
 const h=heights.slice()
 const eave=2646,top=3633
 const a=v.length/3
 // Cut the valleys out of the receiving plane so that the two pitches
 // meet on shared edges without a second surface under either slope.
 v.push(93,10159,top,93,6552,top,-1808,8022,2922,1994,8022,2922)
 for(const i of [16,17,18,19,20,21])v[i*3+2]=eave
 for(const i of [10,11,12,13,14,15])h[i]=[2703]
 h[12]=[2763,50000,3633]
 h[13]=[2763]
 const lip=edge.indexOf(18)+1
 // Provide the two rear valleys as well as the cheek returns at either
 // side of the short, recessed wings. The gutters follow the rake.
 return [x,z,v,[planes[0],[0,-483,[3,4,5,6,a+2,a+1,a+3,7,0]],planes[2],
  [374,0,[17,18,a,a+1,a+2]],[-374,0,[a,19,20,a+3,a+1]],
  [0,-684,[6,16,17,a+2]],[0,-420,[20,21,7,a+3]]],h,
  [...edge.slice(0,lip),a,...edge.slice(lip)]]
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} y @param {number} w */
function picture(f,l,x,y,w){
 // A broad unbroken pane with a narrow casement at either end.
 const q=f.sub(x,.034)
 const main=w-.709
 light(q,0,y,main,1.072,1,0,putty,l,.053,0x7d8c94)
 for(const s of [-1,1]){
  light(q,s*(main/2+.244),y,.269,1.073,1,1,putty,l,.032,0x58655f)
  wood(q,s*(w/2+.073),y,.085,.116,1.379,.165,dark)
 }
 wood(q,0,y+.681,.113,w+.381,.105,.226,dark)
 wood(q,0,y-.641,.152,w+.316,.072,.21,putty)
 if(!l)return
 for(const s of [-1,1]){
  const i=s*(w*.5-.104)
  wood(q,i,y-.777,.096,.113,.213,.181,copper)
  q.beam([i,y-.938,.017],[i,y-.653,.206],.098,.087,redwood,M.PLANK)
 }
}

/** @type {FacadeDetail} */
function blueEntry(frame,o,l,nav,r){
 const x=4.325,B=o.base,landing=1.091
 if(nav){
  nav.rect(frame.f,x,.532,1.854,1.118,.046)
  nav.post(frame.f,6.624,2.446,.141)
  return
 }
 if(!('w' in frame))return
 const {f}=frame,q=f.sub(x,0)
 const casing=0xd3c6ae
 for(const X of [-6.707,6.712]){
  wood(f,X,3.123,.041,.175,5.757,.133,dark)
  downspout(f,X,.176,5.61,0x544439,l)
 }
 wood(f,0,3.295,.124,13.821,.179,.28,0x4d3929)
 wood(f,0,3.374,.174,13.876,.073,.301,copper)
 // The side returns rise to two ridges, both visible from the corner.
 for(const s of [-1,1]){
  const end=f.sub(6.79*s,0,-s*pi/2)
  const centre=s>0?7.009:10.722
  for(const v of [1.913,5.686,8.927]){
   light(end,v*s,v>5?4.68:4.451,1.132,v>5?1.181:1.465,2,1,casing,l,.049,0x717b78)
   wood(end,v*s,5.412,.144,1.41,.076,.158,dark)
  }
  for(const z of [3.631,centre])for(let j=0;j<5;j++)wood(end,s*z,6.853-j*.083,.079,.516+.151*j,.057,.12,dark)
 }
 for(const u of [-4.276,.053,x])picture(f,l,u,4.644,u===x?2.581:2.234)
 for(const u of [-4.157,-.612,1.681]){
  const w=u< -3?2.557:1.364
  light(f,u,1.838,w,1.661,w>2?3:2,1,casing,l,.061,0x70817b)
  wood(f,u,2.82,.091,w+.35,.104,.186,redwood)
  if(l)wood(f,u,.91,.093,w+.451,.087,.278,dark)
 }
 q.box(0,B*.5,landing*.5,1.846,B,landing,0x856450,M.BRICK)
 q.box(0,B-.022,landing*.5,1.898,.071,landing+.076,0x8e8471,M.STONE)
 panelDoor(q,l,0,B+.025,blue,putty)
 // This little gable is a hood hung on carved brackets. The front
 // steps remain unobstructed all the way to the blue threshold.
 const peak=q.sub(0,1.258)
 hood(peak,l,2.588,2.906,3.513,1.379,0x66412e,cream,o.shingles)
 for(const s of [-1,1]){
  const u=s*.982
  wood(q,u,2.688,.132,.139,.608,.176,putty)
  wood(q,u,2.866,.701,.146,.136,1.337,putty)
  q.beam([u,2.379,.173],[u,2.853,1.113],.116,.126,putty,M.PLANK)
  if(l){
   wood(peak,u,2.819,.035,.179,.097,.248,cream)
   for(let j=1;j<=3;j++)wood(q,u,2.873,j*.24+.112,.163,.12,.042,cream)
  }
 }
 if(!l)return
 sconce(q,-.757,2.319,.167,l)
 for(let j=-7;j<=7;j++){
  const u=.163*j
  wood(f,u,3.157,.159,.064,.14,.337,copper)
 }
 gardenWalk(f,l,[[x,1.788],[x,3.67],[4.081,6.38],[4.081,7.921]],1.311,o.walk)
 for(const s of [-1,1])pots(f,x+s*1.211,1.267,r,l,.678,0x82634b)
 ivy(f,-1.896,.83,7.016,l,r,0x4b572e)
 for(let i=0;i<4;i++){
  bush(f,2.459+r.b(-.217,.132),.151,1.196+i*.611,.702,r.b(1.253,1.787),0x44562c,r,l)
  bush(f,6.278,.151,1.391+i*.832,.778,r.b(1.116,1.779),0x426038,r,l)
 }
 gardenTree(f,6.624,2.446,4.793,1.672,0x68734a,52533,l)
 for(let j=0;j<4;j++){
  const u=5.831+.483*j,z=6.379+r.b(-.499,.29)
  bush(f,u,.139,z,.52,r.b(.487,1.015),0x72804c,r,l,0x935e85)
  if(l===2)tuft(f,u,.153,z+.473,.527,.596,0x999b5c,r)
 }
 for(let j=0;j<8;j++)bush(f,-1.38+j*.507,.135,5.303+r.b(-.424,.291),.68,
  r.b(.821,1.483),0x3e5227,r,l)
}

/** @type {PorchDetail} */
function treeCourt(frame,o,l,nav,r){
 const Z=10.881,x=1.044
 // The planked fence is broken twice, once for the narrow walk and
 // once for the longer gravel drive to the detached garage.
 cedarFence(frame.f.sub(-2.643,Z),4.994,1.304,l,nav,cedar,.275)
 cedarFence(frame.f.sub(4.068,Z),3.976,1.336,l,nav,cedar,.275)
 cedarFence(frame.f.sub(-5.185,8.864,pi/2),3.947,1.391,l,nav,cedar,.246)
 if(nav){
  nav.post(frame.f,-1.521,7.032,.102)
  nav.post(frame.f,-3.593,8.866,.099)
  nav.post(frame.f,5.351,6.741,.106)
  nav.post(frame.f,3.448,8.73,.121)
  nav.rect(frame.f,-4.41,9.851,1.413,.808,.023)
  nav.rect(frame.f,-.117,Z-.868,.128,1.649,.025)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame
 const xc=-1.079
 light(f,xc,1.713,1.697,1.417,3,1,putty,l,.037,0x627265)
 wood(f,xc,.924,.092,2.186,.106,.192,putty)
 for(const s of [-1,1]){
  const wing=f.sub(s*3.218,s<0?-1.753:-1.469)
  light(wing,0,1.492,1.119,1.161,1,1,putty,l,.066,0x748282)
  wood(wing,0,2.211,.084,1.434,.092,.169,cedar)
 }
 doorLight(rear,x,o.base,redwood,putty,l,3,.031)
 squarePost(f,2.132,-.159,o.base,2.652,.157,putty,l)
 wood(f,1.207,2.593,.052,2.316,.153,.167,putty)
 for(const s of [-1,1]){
  f.beam([0,3.541,.185],[s*2.66,2.541,.185],.123,.143,putty,M.PLANK)
  if(l)f.beam([0,3.478,.069],[s*2.36,2.601,.069],.054,.128,copper,M.PLANK)
 }
 if(!l)return
 for(const s of [-1,1])wood(f,s*2.279,2.604,.257,.107,.176,.276,cream)
 sconce(rear,1.929,2.174,.168,l)
 for(let j=0;j<5;j++)wood(f,0,3.284-.071*j,.079,.336+.088*j,.049,.097,dark)
 gardenWalk(f,l,[[x,.923],[x,2.673],[.468,5.186],[x,8.685],[x,12.371]],1.283,o.walk,true,o.walkMaterial)
 const gate=f.sub(-.117,Z-.868,pi/2)
 cedarFence(gate,1.649,1.177,l,null,0x704638,.29)
 if(l===2){
  gate.beam([-.748,.269,.065],[.717,.851,.065],.069,.081,cedar,M.PLANK)
  for(const u of [-.124,2.093])wood(f,u,1.463,Z,.213,.105,.192,copper)
  for(const side of [-1,1])for(let i=0;i<3;i++)
   wood(f,side*.405,2.769+i*.173,.148,.059,.088,.236,putty)
 }
 gardenTree(f,-3.593,8.866,6.469,1.785,0x7e8347,14494,l,0,true)
 gardenTree(f,5.351,6.741,6.733,2.873,0x4a642f,71921,l)
 gardenTree(f,-1.521,7.032,5.613,2.271,0x737838,31493,l,0,true)
 gardenTree(f,3.448,8.73,5.597,2.141,0x4d6129,14667,l)
 for(let j=0;j<10;j++){
  const z=.854+.894*j
  bush(f,-2.845+r.b(-.785,.28),.134,z,.779,r.b(.42,1.243),0x526436,r,l)
  bush(f,4.243+r.b(-.421,.417),.139,z,.85,r.b(1.2,2.251),0x445633,r,l)
  if(j%2===0)tuft(f,-.748,.138,z,.762,.468,0x7a8247,r)
 }
 ivy(f,4.181,11.357,3.26,l,r,0x535e2a)
 for(let j=0;j<9;j++){
  const u=-4.793+j*.525
  bush(f,u,.157,11.309+r.b(-.1,.229),.376,r.b(.276,.792),0x686b34,r,l)
  if(j>3)bush(f,u,.131,10.338,.547,r.b(1.182,2.129),0x555f2e,r,l)
 }
 for(let j=0;j<2;j++)cart(f.sub(-4.798+j*.766,9.858,pi-.191*j),l,j?0x465342:0x3e5861)
}
