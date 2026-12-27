// East side of Cowper beyond the Homer crossing. The Hodges house
// is deep in trees. Three very different residential courts follow it.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,round,ceil,abs,tint,rng} from './palette.js'
import {sash,profile,spindles,lathe,skirt} from './carpentry.js'
import {course,sconce,hipped,downspout} from './woodwork.js'
import {sign} from './atlas.js'
import {grille} from './eastMasonry.js'
import {timberDoor,casement} from './eastHeritage.js'
import {skin,pair,landing,pave,border,curbGate,chimney,sashCap,molding,cart} from './eastHomeParts.js'
import {drive,slider,rail,boxDoor,cooler,siding} from './eastHomeModern.js'
import {pickets,beamGable,clippedFir} from './eastHomeLucy.js'
import {slats} from './eastHomeContemporary.js'
import {bush,pots,gardenTree,tuft} from './garden.js'

const h=pi/2,oat=0xe1d5b9,cream=0xeee4cd,white=0xf1eade,lemon=0xd6c9ac
const teak=0x87563e,cedar=0x744b35,coal=0x3b352c,iron=0x443e36,roof=0x696155
const brown=0x5a3c2a,granite=0xa29881,putty=0xb7ac93,tan=0xbaa17c

export function hodges803(b,r,l,nav){
 const f=new Frame(b,535.556,439.308,h+.010522)
 const w=12.351,d=11.612,stucco=0xd1ba90,shake=0x704936,trim=0xe4d3af
 if(nav){
  nav.rect(f,2.962,1.623,2.214,3.278,.047)
  nav.rect(f,-4.257,.487,3.931,1.164,.059)
  nav.rect(f,-1.981,13.739,9.919,.195,.071)
  nav.rect(f,5.279,13.759,3.019,.195,.062)
  nav.rect(f,-6.886,1.067,.135,22.253,.045)
  nav.rect(f,6.512,-.654,.146,26.314,.059)
  nav.rect(f,-4.494,-18.659,1.51,1.723,.049)
  return
 }
 skin(f,.005,-d*.5,w,d,.226,3.972,stucco,M.STUCCO)
 skin(f,-3.072,-14.633,6.199,6.474,.238,3.834,shake,M.SHAKE)
 skin(f,0,-d*.5,w+.029,d+.043,.035,.851,0x81533d,M.BRICK)
 profile(f,[[-6.81,3.846],[.169,7.247],[6.82,3.858]],d,roof,shake,brown,l,M.SHAKE,M.ROOF,.894)
 profile(f.sub(-3.111,-11.63),[[-3.692,3.75],[0,4.719],[3.603,3.754]],6.193,roof,shake,brown,l,M.SHAKE,M.ROOF,.439)
 f.box(0,.96,.07,w+.065,.175,.171,tint(cedar,.881),M.PLANK)
 for(let s of pair){
  f.beam([s*6.793,3.799,.911],[.163,7.181,.911],.166,.077,trim,M.PLANK)
  f.box(6.782*s,3.786,-d/2,.139,.161,d+1.847,brown,M.PLANK)
  f.box(6.389*s,3.662,-d/2,.768,.084,d+1.662,trim,M.PLANK)
  if(l)for(let x of [1.631,4.135,6.076]){
   const t=7.182-.497*x
   f.box(x*s,t-.173,.469,.151,.214,1.013,brown,M.PLANK)
  }
 }
 // The tall shed return and a small perpendicular peak break the
 // silhouette on the narrow Homer side.
 const homer=f.sub(-6.192,-8.916,h)
 skin(homer,-1.071,-2.423,9.978,4.875,3.857,6.709,shake,M.SHAKE)
 skirt(homer,-1.086,10.672,6.825,.418,-5.311,.276,0x847562,trim,l)
 profile(homer.sub(3.901,.109),[[-2.076,5.998],[0,7.349],[2.082,5.992]],6.492,roof,shake,trim,l,M.SHAKE,M.ROOF,.625)
 for(let x of [3.837,.081,-2.773,-4.871])sashCap(homer,l,x,.091,4.417,5.941,x>1?1.014:1.231,1,trim,2)
 for(let [x,w,n] of [[6.682,2.229,3],[3.338,1.576,2],[.233,1.836,2],[-4.039,1.499,1],[-7.017,1.207,1]])sashCap(homer,l,x,.031,1.341,3.093,w,n,trim,2)
 const south=f.sub(5.084,-5.801,-h)
 skin(south,-.234,-1.103,10.473,2.316,4.057,6.251,shake,M.SHAKE)
 skirt(south,-.211,11.194,6.411,.497,-5.132,.713,roof,brown,l)
 for(let u of [-3.637,-.212,3.291])sashCap(south,l,u,.086,4.473,5.964,2.166,2,trim,2)
 for(let x of [-2.532,1.084,4.184])sash(south,x,2.194,1.122,1.745,1.617,2,trim,l,1)
 chimney(f.sub(-.886,-5.392),l,.864,.753,4.413,7.836,0x9b6048)
 // Square corner bay, asymmetrical front sash and recessed porch.
 const bay=f.sub(-4.211,1.096)
 skin(bay,0,-.646,3.769,1.361,.192,3.52,tint(stucco,.937),M.CLAP)
 skin(bay,0,-.613,3.811,1.326,.113,.893,0x88553d,M.BRICK)
 course(bay,0,.042,3.758,.922,3.411,stucco,l,.17)
 hipped(bay.sub(0,-.511),4.544,2.286,3.523,4.113,roof,trim,l,.43)
 sashCap(bay,l,0,.067,1.31,3.113,3.124,3,trim,3)
 for(let s of pair)sash(bay.sub(s*1.895,-.541,-s*h),0,2.176,.027,.759,1.682,1,trim,l,3)
 sashCap(f,l,-.924,.039,1.393,3.14,1.311,1,trim,3)
 sashCap(f,l,-.481,.039,4.283,5.835,2.737,3,trim,3)
 grille(f,2.944,4.582,.025,.758,.547,cedar,l)
 const porch=f.sub(3.128,0)
 porch.box(0,.569,.729,5.832,.862,1.589,shake,M.SHAKE)
 porch.box(0,1.013,.739,5.899,.117,1.71,trim,M.PLANK)
 porch.box(0,3.477,.837,6.351,.177,1.981,trim,M.CLAP)
 skirt(porch,0,6.643,3.596,1.994,-.08,.653,roof,brown,l)
 for(let u of [-2.65,-1.319,1.087,2.694]){
  lathe(porch,u,1.344,1.062,2.356,.153,trim,l)
  porch.box(u,1.281,1.349,.431,.439,.448,stucco,M.CLAP)
  porch.box(u,1.542,1.366,.472,.093,.494,trim,M.PLANK)
 }
 spindles(porch,-1.979,1.369,1.091,1.288,.831,trim,l)
 spindles(porch,1.871,1.372,1.076,1.481,.821,trim,l)
 timberDoor(porch.sub(-.474,.033),l,1.055,1.052,3.248,brown,trim,'803',.552)
 sconce(porch,.374,2.655,.146,l)
 sashCap(porch,l,1.751,.048,1.503,3.196,1.538,2,trim,2)
 landing(porch.sub(-.14,1.531),l,2.063,1.711,1.064,6,0xa08261,cedar)
 const rear=f.sub(-3.117,-17.918,pi)
 timberDoor(rear.sub(1.451,.03),l,.91,.773,2.807,cedar,trim)
 landing(rear.sub(1.422,.081),l,1.379,1.316,.787,4)
 sash(rear,-1.367,2.072,.029,1.803,1.418,2,trim,l,2)
 // A nearly hidden approach behind a short picket fence and an unusually
 // dense stand of mature shrubs under the redwood.
 pave(f.sub(2.954,3.191),1.673,6.139,.144,0x9e7257,M.BRICKWALK)
 pave(f.sub(3.256,9.191,-.081),1.639,5.381,.141,0xa28d71,M.CONCRETE)
 pickets(f.sub(-2.233,13.725),l,9.432,.949,trim)
 pickets(f.sub(5.764,13.711),l,2.199,.957,trim)
 pickets(f.sub(-6.887,2.773,h),l,21.971,.921,trim)
 slats(f.sub(6.58,.182,h),l,26.683,1.559,cedar)
 if(!l)return
 border(f.sub(-1.816,12.028),l,7.272,2.639,1.875,0x495830,0x9c6443,8031)
 border(f.sub(5.519,8.616,h),l,7.036,1.443,1.526,0x6d712f,0xd49263,8032)
 border(f.sub(-1.297,3.713),l,6.121,2.134,1.648,0x596936,0,8033)
 border(homer.sub(-2.223,.942),l,10.804,1.226,1.791,0x5d612f,0xc47053,8034)
 gardenTree(f,-3.499,4.572,6.244,2.557,0x73743b,8035,l)
 gardenTree(f,4.789,6.541,4.917,1.887,0xa35533,8036,l)
 gardenTree(f,.429,7.467,3.519,1.753,0xae7036,8037,l)
 if(l===2){
  const R=rng(803)
  pots(porch,1.941,1.762,R,l,1.216,0xcd8054)
  pots(porch,-1.547,1.993,R,l,1.019,0xe4b581)
 }
}


function shutters(f,l,x,y,w,h,c,cover=true){
 slider(f,l,x,y,.021,w,h,2,white,cover?.155:0)
 f.box(x,y-h/2-.064,.081,w+.218,.089,.147,tint(c,.806),M.PLANK)
 if(!l)return
 for(let s of pair){
  let u=x+s*(w*.5+.187)
  f.box(u,y,.049,.244,h+.033,.098,c,M.PLANK)
  if(l===2)for(let k=-1;k<=1;k++)f.box(u,y+h*.383*k,.116,.222,.052,.048,tint(c,1.149),M.PLANK)
 }
}
function overhang(f,l,w,t=2.914,c=roof){
 skirt(f,0,w+.571,t,1.739,-.099,.422,c,cream,l)
 f.box(0,t-.123,1.424,w+.218,.179,.199,cream,M.PLANK)
 f.box(0,t-.026,.723,w+.293,.119,1.681,tint(oat,.957),M.CLAP)
 let n=Math.max(1,round(w/2.867))
 for(let k=0;k<=n;k++){
  const x=(k/n-.5)*w
  f.box(x,t*.504,1.462,.13,t-.229,.148,cream,M.PLANK)
  if(l){
   f.box(x,.244,1.451,.188,.261,.18,granite,M.STONE)
   for(let s of pair)if(!((k===0&&s===-1)||(k===n&&s===1)))f.beam([x,t-.594,1.454],[x+s*.417,t-.136,1.454],.094,.11,white,M.PLANK)
  }
 }
 if(l)for(let i=0,m=round(w/.543);i<m;i++)f.box(w*((i+.5)/m-.5),t-.198,1.549,.081,.146,.412,cream,M.PLANK)
}
export function cowper821(b,r,l,nav){
 const f=new Frame(b,527.302,456.276,h+.008652)
 const sandstone=0xc5a685,moss=0x667359,rust=0x89452d
 if(nav){
  nav.rect(f,2.524,.647,6.117,1.617,.043)
  nav.rect(f,-3.147,4.723,4.196,.982,.068)
  return
 }
 skin(f,0,-6.681,11.591,13.389,.093,3.724,sandstone,M.STUCCO)
 skin(f,-2.557,-14.114,6.402,1.811,.051,3.681,sandstone,M.STUCCO)
 skin(f,-1.313,-7.749,9.232,9.965,3.454,6.448,tint(sandstone,1.069),M.STUCCO)
 f.box(-.082,3.77,-7.186,12.699,.185,15.236,0x766951,M.ROOF)
 f.box(-.051,3.586,-7.157,12.622,.269,15.194,tint(sandstone,.882),M.STUCCO)
 hipped(f.sub(-1.324,-7.604),10.674,11.088,6.487,8.574,rust,cream,l,.752,M.TILE)
 const upper=f.sub(-1.379,-2.729)
 for(let x of [-2.331,2.444])shutters(upper,l,x,5.091,2.339,1.553,moss,x<0)
 upper.box(0,4.016,.106,9.29,.097,.269,cream,M.PLANK)
 overhang(f.sub(2.433,.036),l,5.499,2.842,0x72513c)
 slider(f,l,-3.435,1.849,.032,3.353,1.554,3,white,.23)
 slider(f,l,.701,1.731,.046,1.729,1.198,2,white,.396)
 boxDoor(f.sub(3.372,.037,0,.276),l,0x66523b,true,'821')
 sconce(f,4.271,2.05,.167,l)
 f.box(2.518,.187,.912,6.027,.209,1.971,0xc2b79e,M.CONCRETE)
 pave(f.sub(3.341,1.899),1.438,4.456,.144,0x9f7b63,M.BRICKWALK)
 for(let s of pair){
  const q=f.sub(5.789*s,-6.752,-h*s)
  for(let u of [-4.273,-.642,3.312])slider(q,l,u,1.946,.03,2.215,1.433,2,white,.194)
  for(let x of [-2.127,2.634])shutters(f.sub(-1.311+4.615*s,-7.765,-h*s),l,x,5.126,2.057,1.578,moss)
  downspout(q,5.912,.097,3.71,putty,l,.279)
 }
 const rear=f.sub(-2.551,-15.035,pi)
 boxDoor(rear.sub(.268,.035,0,.187),l,teak)
 for(let x of [-2.07,2.143])slider(rear,l,x,1.718,.088,1.286,1.138)
 const e=rear.sub(-1.296,-2.293)
 for(let x of [-2.611,1.913])slider(e,l,x,5.155,.113,2.116,1.213)
 if(!l)return
 border(f.sub(-2.773,4.307),l,4.623,2.258,1.577,0x426335,0,8211,true)
 border(f.sub(1.247,3.924),l,1.976,3.421,.874,0x536632,0xcf8078,8212,true)
 border(f.sub(5.147,3.273),l,1.513,2.295,.947,0x4d653d,0,8213)
 gardenTree(f,-1.957,2.899,4.831,1.933,0xb6a32b,8214,l)
 pots(f,2.487,1.971,rng(821),l,1.101,0xee967d)
}
export function court821North(b,r,l,nav){
 // The carport spans the narrow courtyard between the two northern blocks.
 // Only its posts are solid.
 const f=new Frame(b,558.387,455.858,.0051)
 if(nav){
  nav.rect(f,-10.018,-7.667,11.447,.169,.049)
  for(let u of [-14.987,-12.255,-9.554,-6.816,-4.183])nav.rect(f,u,-.741,.159,.182,.051)
  return
 }
 skin(f,0,-3.991,8.209,8.041,.02,4.911,0xc5af90,M.STUCCO)
 hipped(f.sub(0,-3.817),9.632,9.048,4.891,6.411,0x88725b,cream,l,.761)
 for(let [q,n] of [[f,2],[f.sub(4.146,-3.931,-h),2],[f.sub(-4.13,-3.938,h),2],[f.sub(0,-8.055,pi),2]]){
  for(let u of [-1.857,1.878]){
   slider(q,l,u,3.669,.025,2.116,1.224,2,cream,.184)
   if(q===f&&u<0)boxDoor(q.sub(u,.03,0,.173),l,0x836849,true)
   else slider(q,l,u,1.538,.026,2.215,1.296)
  }
 }
 f.box(-9.664,2.526,-4.361,11.285,.191,7.89,0x82745d,M.ROOF)
 f.box(-9.728,2.317,-.564,11.464,.222,.261,cream,M.PLANK)
 f.box(-9.665,1.233,-7.626,11.224,2.475,.151,0xb6976e,M.PLANK)
 for(let u of [-14.987,-12.255,-9.554,-6.816,-4.183]){
  f.box(u,1.285,-.741,.132,2.347,.153,tan,M.PLANK)
  if(l){
   f.box(u,1.256,-7.53,.166,2.419,.167,cream,M.PLANK)
   f.flat(u,.155,-3.848,.064,5.776,0xe0d7bf,M.PLA)
  }
 }
 f.flat(-9.739,.147,-3.248,10.794,8.893,0x968f80,M.CONCRETE)
 f.flat(-6.836,.134,2.855,22.867,5.92,0xa09586,M.CONCRETE)
}
export function court821South(b,r,l,nav){
 const f=new Frame(b,527.936,469.204,h-.00551)
 if(nav){
  nav.rect(f,-.117,1.344,4.295,.956,.057)
  nav.rect(f,.526,4.464,6.816,1.176,.053)
  return
 }
 skin(f,0,-7.834,8.616,15.951,.042,3.133,0xc8b28d,M.STUCCO)
 skin(f,-.031,.609,4.094,1.316,.044,3.105,0xc9a97c,M.STUCCO)
 hipped(f.sub(0,-7.792),10.117,18.911,3.096,4.138,0x827264,cream,l,.787)
 const bay=f.sub(0,1.276)
 shutters(bay,l,0,1.789,2.916,1.403,0x726451)
 for(let u of [-3.125,3.067])slider(f,l,u,1.784,.148,1.12,1.421)
 const front=f.sub(-4.353,-7.946,h)
 for(let x of [-4.611,1.016,5.416]){
  boxDoor(front.sub(x,.042,0,.206),l,0x775236,true)
  slider(front,l,x+1.711,1.537,.039,1.66,1.336)
 }
 const rear=f.sub(.339,-25.081)
 skin(rear,0,0,7.932,20.117,.019,5.38,0xc6a684,M.STUCCO)
 skin(rear,-5.005,-5.532,3.965,5.744,.073,5.271,0xc1a27d,M.STUCCO)
 hipped(rear,9.105,21.496,5.328,6.752,0x796858,oat,l,.715)
 hipped(rear.sub(-4.471,-5.674),7.836,7.344,5.297,6.156,0x796858,oat,l,.576)
 const balcony=rear.sub(-3.986,3.591,h)
 for(let [q,n] of [[balcony,3],[rear.sub(3.974,-.292,-h),4]]){
  for(let i=0;i<n;i++){
   let u=(i-(n-1)*.5)*4.73
   for(let j of [0,1]){
    slider(q,l,u-.677,1.539+2.473*j,.037,2.428,1.317,2,white,.133)
    if(q===balcony)boxDoor(q.sub(u+1.283,.041,0,.169+2.549*j),l,teak,true)
   }
  }
 }
 balcony.box(0,2.641,.604,13.782,.133,1.259,0xb19b76,M.PLANK)
 rail(balcony.sub(0,1.208),l,13.569,2.632,.982,iron,5)
 const wing=rear.sub(-6.991,-5.587,h)
 for(let x of [-1.438,1.395])for(let y of [1.461,3.925])slider(wing,l,x,y,.026,2.477,1.322)
 drive(f.sub(-5.566,-17.489),2.552,24.677,0x968b7a)
 if(!l)return
 border(f.sub(-.339,4.694),l,6.898,2.213,1.484,0x4a6337,0,8215,true)
 border(f.sub(3.38,2.831),l,2.867,2.126,1.273,0x596f32,0xdf8a63,8216)
 gardenTree(f,-2.348,3.478,3.011,1.282,0xbf7e35,8217,l)
 cart(f.sub(-3.587,6.314,-.223),l,0x305a6e)
 cart(f.sub(-4.272,6.115,.281),l,0x39503b)
}


function boardRail(f,l,w,b,H,c){
 const n=round(w/.181)
 f.box(0,b+.038,.022,w+.048,.086,.163,tint(c,.834),M.PLANK)
 f.box(0,b+H,.025,w+.082,.093,.164,tint(c,.879),M.PLANK)
 if(!l){f.front(0,b+.5*H,.068,w,H,c,M.PLANK);return}
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5)
  f.box(x,b+.507*H,.049,w/n-.011,H-.083,.104,tint(c,.933+(i*41)%9*.012),M.PLANK)
 }
}
function stairCase(q,l,w,t,z,c,metal){
 const n=round((t-.151)/.164),step=z/n
 for(let i=0;i<n;i++){
  const y=t-i*(t-.155)/n
  q.box(0,y-.045,i*step,w,.111,step+.044,c,M.CONCRETE)
 }
 for(let s of pair){
  let x=s*(w/2-.061)
  q.beam([x,t-.239,-.141],[x,.035,z],.188,.139,metal,M.METAL)
  q.pipe([x,t+.908,-.161],[x,1.226,z],.035,metal,M.METAL)
  if(l)for(let j=0;j<16;j++)q.pole(x,z*j/16,t-.161-(t-.308)*j/16,1.021,.017,metal,M.METAL,.017,6)
 }
}
export function cowper825(b,r,l,nav){
 const f=new Frame(b,523.106,485.557,h-.00412)
 const clap=0xd4c5a4,board=0xe2d5b5,timber=0x786444
 if(nav){
  nav.rect(f,-2.183,.471,1.248,1.022,.067)
  nav.rect(f,.799,.636,3.129,1.415,.057)
  nav.rect(f,-4.274,1.257,2.269,.896,.044)
  nav.rect(f,-4.921,-10.421,1.271,4.146,.049)
  nav.rect(f,4.917,.756,1.781,.819,.046)
  return
 }
 // Tall brick chimney, broad apron and board balcony at the front townhouse.
 skin(f,0,-4.167,11.872,8.243,.105,5.338,clap,M.STUCCO)
 hipped(f.sub(-.058,-4.116),13.316,10.226,5.358,6.834,0x655b49,board,l,.817)
 siding(f.sub(1.716,-.018),l,7.979,2.942,5.271,clap,.206)
 slider(f,l,-4.426,1.867,.039,2.165,1.312,2,white,.036)
 slider(f,l,-1.068,1.838,.047,1.293,.938,2,white,.054)
 slider(f,l,4.121,1.425,.039,2.171,1.664,2,white,.334)
 boxDoor(f.sub(.971,.087,0,.453),l,0x4d4939,true,'825')
 sconce(f,1.894,2.218,.138,l)
 slider(f,l,-.286,4.512,.068,1.732,.887,2,white,.155)
 slider(f,l,3.453,4.099,.046,3.816,1.925,3,white,.203)
 f.box(1.764,2.761,.768,7.046,.183,1.651,0x886e4f,M.PLANK)
 boardRail(f.sub(1.774,1.566),l,7.124,2.837,.992,board)
 for(let s of pair)boardRail(f.sub(1.772+s*3.521,.833,h),l,1.507,2.844,.991,board)
 for(let x of [1.822,5.122])f.box(x,1.392,1.38,.141,2.549,.161,board,M.PLANK)
 chimney(f.sub(-2.512,.501),l,1.241,.914,.049,6.395,0xa66246,0x8b7058)
 f.box(-2.511,1.516,.714,1.482,2.61,.626,0x9e5938,M.BRICK)
 f.box(.796,.266,.57,2.613,.318,1.289,0xb67652,M.BRICK)
 landing(f.sub(.787,1.197),l,1.646,.796,.442,2,0xa0806a)
 f.flat(.813,.137,1.944,2.838,.248,0x806349,M.BRICKWALK)
 for(let s of pair){
  const q=f.sub(s*5.953,-4.126,-s*h)
  for(let u of [-1.991,1.971])for(let y of [1.621,4.192])slider(q,l,u,y,.052,2.556,1.337,2,cream,.119)
  downspout(q,-3.812,.048,5.211,cream,l,.534)
 }
 // A narrower court serving the rear units runs to a second two-storey wing.
 const north=f.sub(-2.523,-24.129,h),south=f.sub(5.958,-24.136,-h)
 skin(f,1.718,-24.129,8.438,33.118,.054,5.113,0xc3b79e,M.STUCCO)
 hipped(f.sub(1.68,-24.113),9.927,34.335,5.122,6.458,roof,oat,l,.612)
 skin(f,-5.456,-32.122,6.294,12.834,.033,5.176,tint(clap,.937),M.STUCCO)
 hipped(f.sub(-4.655,-32.213),9.507,13.991,5.163,6.794,roof,board,l,.788)
 for(let j=0;j<2;j++){
  for(let i=0;i<7;i++)slider(south,l,(i-3)*4.572,1.467+2.458*j,.033,2.692,1.317,3,cream,.106)
  for(let i=0;i<3;i++){
   const x=4.388+i*4.418
   slider(north,l,x-.756,1.436+j*2.452,.021,2.268,1.237,2,cream,.176)
   boxDoor(north.sub(x+1.169,.052,0,.243+j*2.462),l,0x7c6240)
  }
 }
 north.box(8.871,2.586,.698,16.604,.144,1.521,0x8a775d,M.PLANK)
 rail(north.sub(9.312,1.401),l,15.673,2.639,.94,timber,5)
 for(let u of [3.213,7.565,11.967,16.277])north.box(u,2.513,1.417,.11,4.789,.108,board,M.PLANK)
 stairCase(f.sub(-4.874,-12.56),l,1.194,2.699,4.026,granite,timber)
 const end=f.sub(-8.607,-32.167,h)
 for(let x of [-4.417,0,4.464])for(let y of [1.491,3.974])slider(end,l,x,y,.035,2.395,1.254)
 for(let x of [-6.441,-3.246,.336,3.514])for(let y of [1.475,3.923]){
  const q=f.sub(x,x< -2.48?-38.543:-40.747,pi)
  slider(q,l,0,y,.053,2.139,1.228)
 }
 if(!l)return
 border(f.sub(-4.274,1.233),l,2.629,1.357,1.312,0x384f2c,0,8251,true)
 border(f.sub(4.103,1.221),l,3.761,1.367,1.123,0x4d652e,0xcd9861,8252,true)
 border(f.sub(-7.001,-15.259,h),l,16.144,1.481,1.793,0x405831,0,8253,true)
 border(f.sub(6.557,-13.342,h),l,17.566,.963,1.221,0x496442,0xb57153,8254)
 const R=rng(825)
 for(let x of [-1.42,2.543])pots(f,x,1.501,R,l,.844,0xe89a73)
}


function crossRail(f,l,w,t,c){
 f.box(0,t+.067,.011,w,.116,.146,c,M.PLANK)
 f.box(0,t+.867,.015,w,.092,.173,cream,M.PLANK)
 const n=l?round(w/.173):12
 for(let i=0;i<n;i++)f.box(w*((i+.5)/n-.5),t+.461,.046,l?w/n-.016:.135,.713,.077,tint(c,.922+.013*((i*47)%9)),M.PLANK)
}
function stackedPorch(f,l,w,y,stories=2){
 // Each floor is independently supported on the narrow forked piers.
 let n=Math.max(2,round(w/4.609))
 for(let i=0;i<stories;i++){
  const t=y+i*2.69
  f.box(0,t-.106,.868,w,.192,1.756,0xb7ae95,M.CONCRETE)
  f.box(0,t+2.395,.886,w+.149,.174,1.833,white,M.CLAP)
  f.box(0,t+2.343,1.649,w+.193,.246,.201,oat,M.PLANK)
  crossRail(f.sub(0,1.623),l,w,t,tint(oat,.958))
  for(let k=0;k<=n;k++){
   let x=w*(k/n-.5)
   f.box(x,t+1.211,1.618,.122,2.484,.14,white,M.PLANK)
   if(l)for(let s of pair)if((s===-1&&k>0)||(s===1&&k<n))f.beam([x,t+1.833,1.618],[x+.429*s,t+2.287,1.618],.109,.099,white,M.PLANK)
  }
  const R=rng(837+i)
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5)
   slider(f,l,u,t+1.264,.039,Math.min(2.96,w/n-.499),2.09,3,white,((i+j)%3)*.121)
   if(l===2&&((i+j)%2===1||j===1)){
    pots(f,u+.611,1.222,R,l,.791,i+j===2?0xe28a56:0xd2aa68,t)
    const chair=f.sub(u-.786,1.084,.27,t)
    chair.box(0,.455,0,.549,.063,.494,0x736249,M.PLANK)
    for(let a of pair)for(let b of pair)chair.box(.211*a,.226,.193*b,.031,.435,.03,0xb1ac99,M.METAL)
    for(let a of pair)chair.beam([a*.219,.453,-.196],[a*.219,.946,-.329],.034,.031,white,M.METAL)
    for(let k=0;k<4;k++)chair.box(0,.681+k*.078,-.259-.019*k,.449,.049,.04,0x76654e,M.PLANK)
   }
  }
 }
}
function sideGable(q,l,w,d,low,peak,body,trim){
 profile(q,[[-w*.5,low],[.063,peak],[w*.5,low]],d,0x7e745f,body,trim,l,M.CLAP,M.ROOF,.625)
 q.box(0,low-.033,.163,w-.043,.135,.281,trim,M.PLANK)
 for(let s of pair)q.box(w*.439*s,low+.021,.397,.124,.226,.608,trim,M.PLANK)
 if(l)q.box(.063,peak-.152,.373,.142,.216,.686,trim,M.PLANK)
}
export function cowper837(b,r,l,nav){
 const f=new Frame(b,529.519,508.253,h+.00476)
 const sand=0xe1d7bd,field=0xd8cdb5,board=0xe6ddc8
 if(nav){
  nav.rect(f,-8.361,3.851,6.633,1.93,.078)
  nav.rect(f,8.262,3.722,5.957,1.84,.063)
  nav.rect(f,14.044,-16.512,1.976,4.111,.061)
  return
 }
 // The central garage is beneath two stacked porch walks. Two unequal
 // wings continue east along the block flanking an open rear court.
 skin(f,.02,-5.207,25.479,10.423,.041,7.556,sand,M.STUCCO)
 skin(f,-8.712,-20.832,7.723,43.609,.112,7.191,field,M.STUCCO)
 skin(f,-7.779,-26.214,12.907,32.921,.118,7.108,field,M.STUCCO)
 skin(f,8.619,-5.788,7.57,13.994,.082,7.254,sand,M.STUCCO)
 skin(f,9.486,-19.881,9.389,13.551,.063,7.154,sand,M.STUCCO)
 hipped(f.sub(0,-5.288),26.704,13.016,7.491,9.061,0x716757,white,l,.832)
 hipped(f.sub(-8.664,-23.664),14.03,40.136,7.088,9.488,0x776b58,white,l,.946)
 hipped(f.sub(9.168,-15.858),11.588,23.987,7.069,8.792,0x776b58,white,l,.769)
 const garage=f.sub(0,.018)
 garage.front(0,1.012,.036,9.823,1.966,0x2e2a25)
 garage.box(0,1.823,.722,10.266,.198,1.756,sand,M.STUCCO)
 for(let s of pair){
  garage.box(4.839*s,.977,.669,.464,1.754,1.555,board,M.STUCCO)
  garage.box(4.771*s,.995,1.417,.226,.42,.113,iron,M.METAL)
  if(l)garage.front(4.771*s,1.098,1.49,.127,.085,0xf2d69f,M.GLOW)
 }
 if(l){
  for(let i=-24;i<=24;i++)garage.box(i*.183,.904,.104,.032,1.616,.037,0x544f43,M.METAL)
  for(let t of [.382,1.354])garage.box(0,t,.118,8.972,.043,.061,0x4e4b43,M.METAL)
 }
 garage.box(0,1.866,1.606,.992,.27,.108,0x5e5342,M.METAL)
 sign(garage,0,1.866,1.669,.799,.183,'837',0xe8dbbb,'Sans',643,5)
 stackedPorch(f.sub(0,.043),l,9.957,2.029)
 for(let s of pair){
  const x=s<0?-8.969:8.877,v=s<0?.981:1.245
  const q=f.sub(x,v)
  skin(q,0,-.657,7.628,1.341,.163,7.279,field,M.CLAP)
  sideGable(q,l,8.723,11.631,7.191,s<0?8.867:8.483,field,white)
  for(let j of [0,1]){
   const y=3.574+2.49*j
   slider(q,l,s<0?.095:-.128,y,.058,2.943,1.284,2,white,.162*(1-j))
   q.box(0,y-.762,.167,3.113,.119,.267,board,M.PLANK)
   q.box(0,y+.707,.176,3.128,.114,.216,tint(sand,.889),M.PLANK)
   q.box(0,y-1.105,.083,7.652,.078,.082,tint(sand,.92),M.PLANK)
  }
  if(l)course(q,0,.025,7.497,1.89,7.301,sand,l,.217)
  q.box(0,1.032,.066,7.606,1.872,.131,tint(sand,.754),M.STUCCO)
  grille(q,2.231,.836,.166,1.134,.433,iron,l)
  grille(q,-2.342,.836,.166,1.134,.443,iron,l)
  downspout(q,s*3.534,.153,7.217,white,l,.421)
 }
 const north=f.sub(-14.271,-26.09,h),south=f.sub(14.179,-19.82,-h)
 for(let side of [north,south]){
  let n=side===north?8:3
  for(let j=0;j<n;j++){
   let x=(j-(n-1)/2)*(side===north?3.947:4.15)
   for(let y of [3.357,5.923])slider(side,l,x,y,.093,j%3===1?1.762:2.456,1.349,2,cream,j%2?.229:.345)
   grille(side,x,.913,.059,.767,.416,0x635947,l)
  }
 }
 const c=f.sub(-1.305,-26.31,-h),c2=f.sub(4.706,-19.855,h)
 // Private-facing balconies are simpler than those at the street.
 for(let [q,w,n] of [[c,31.541,7],[c2,13.285,3]]){
  for(let t of [2.047,4.672]){
   q.box(0,t-.079,.529,w,.17,1.086,0xb4aa96,M.CONCRETE)
   rail(q.sub(0,1.052),l,w,t,.933,0x666451,5)
   for(let j=0;j<n;j++){
    let x=w*((j+.5)/n-.5)
    boxDoor(q.sub(x-1.229,.053,0,t),l,0x73503c)
    slider(q,l,x+.721,t+1.209,.043,2.026,1.227)
   }
  }
 }
 // East ends and the side walls of the bay nearest the street.
 for(let [x,z] of [[-8.666,-42.667],[9.473,-26.684]]){
  let q=f.sub(x,z,pi)
  for(let u of [-1.799,1.776])for(let y of [3.357,5.915])slider(q,l,u,y,.083,2.561,1.344)
 }
 for(let s of pair){
  let q=f.sub(12.729*s,-5.043,-s*h)
  for(let x of [-2.921,1.804])for(let y of [3.439,5.986])slider(q,l,x,y,.134,2.127,1.218)
 }
 for(let [x,z,y] of [[-9.231,-30.732,9.358],[8.431,-17.692,8.637],[9.894,-22.972,8.571]])cooler(f.sub(x,z,0,y),1,1.182,.74,.527)
 drive(f.sub(.033,.763),8.521,8.027,0x948b7b)
 for(let s of pair)f.box(4.475*s,.338,4.772,.239,.497,6.984,granite,M.CONCRETE)
 if(!l)return
 for(let s of pair){
  border(f.sub(8.71*s,4.394),l,7.379,3.813,1.76,s>0?0x516235:0x525e34,0,8371+s)
  border(f.sub(8.68*s,7.312),l,6.872,1.947,1.111,0x5b703d,0xb67738,8373+s,true)
  border(f.sub(4.921*s,5.784,h),l,4.971,.771,.648,0x6b8344,0xcf9578,8378+s,true)
 }
 gardenTree(f,-10.636,5.613,4.914,1.934,0x9a5a32,8376,l)
 gardenTree(f,10.897,5.342,4.236,1.476,0x976b36,8377,l)
 if(l===2){
  const R=rng(837)
  for(let s of pair)for(let i=0;i<16;i++)tuft(f,s*(4.901+R()*3.791),.152,7.748+R()*.451,R.b(.28,.527),R.b(.431,.974),0x658029,R)
 }
}

