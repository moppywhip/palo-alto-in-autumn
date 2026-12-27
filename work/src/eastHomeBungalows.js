// Two very different bungalows, staggered one lot apart near Homer.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,cos,sin} from './palette.js'
import {profile,skirt,sash,spindles,pediment} from './carpentry.js'
import {hipped,transomDoor,downspout,course,sconce} from './woodwork.js'
import {hipped as tiled,casement} from './eastHeritage.js'
import {grille} from './eastMasonry.js'
import {bush,pots,tuft,gardenTree} from './garden.js'
import {sign} from './atlas.js'
import {cart,pair,pave,skin,chimney,molding,border,landing,curbGate} from './eastHomeParts.js'
import {drive} from './eastHomeModern.js'

const h=pi/2,pearl=0xf2ecdc,pale=0xdcd5be,slate=0x676253
const bronze=0x4d3929,timber=0x754535,red=0xa46443,navy=0x4f7280,sienna=0x81422c

// Fan and spear leaves fill the deep shade in front of the tile bungalow.
function rosette(f,l,u,v,r,c,R){
 if(!l)return
 const q=f.sub(u,v)
 for(let j=0;j<(l===2?16:7);j++){
  let a=j*2.399,t=q.sub(0,0,a)
  const y=r*R.b(.384,1.144),d=r*R.b(.471,.979),w=r*R.b(.059,.128)
  const toe=t.p(0,.129,0),p=t.p(0,.127+y*.806,d*.521),tip=t.p(.03,.132+y,d)
  for(let s of pair){
   let k=t.p(w*s,.117+y*.769,d*.553)
   const paint=tint(c,.858+R()*.29)
   t.b.tri(toe,k,p,paint,M.PLA)
   t.b.tri(tip,p,k,paint,M.PLA)
  }
 }
}
export function bungalow744(b,r,l,nav){
 const f=new Frame(b,495.124,373.205,-h-.0154)
 const body=0xf1e4c9,gate=-1.676
 if(nav){
  nav.rect(f,-4.536,7.482,4.416,.311,.099)
  nav.rect(f,2.817,7.482,7.288,.331,.099)
  nav.rect(f,gate,.821,2.476,1.707,.109)
  nav.rect(f,2.209,.352,4.093,.763,.128)
  nav.rect(f,6.346,2.544,.151,9.773,.088)
  for(let z of [363.247,363.982])nav.disc(506.031,z,.345)
  return
 }
 const eave=3.249,finish=0x945538
 skin(f,0,-4.709,8.128,9.445,.015,eave,body,M.STUCCO)
 skin(f,-5.27,-4.509,2.496,7.156,0,eave,body,M.STUCCO)
 skin(f,-2.801,-13.368,10.796,8.578,0,eave,body,M.STUCCO)
 skin(f,-5.708,-14.013,5.226,8.462,.101,eave,body,M.STUCCO)
 f.box(.039,.394,-4.723,8.191,.564,9.53,0xb99b7c,M.PEBBLE,31)
 tiled(f.sub(-1.436,-8.809),12.006,19.346,eave,4.802,l?1:0,finish,bronze,M.TILE,1.656,.77)
 tiled(f.sub(-5.071,-13.431),7.978,10.886,eave-.031,4.283,l?1:0,finish,bronze,M.TILE,.827,.46)
 chimney(f.sub(-4.721,-8.573),l,.751,.826,3.292,4.865,0x904c31,0xc29875)
 // A three-part sunroom with divided lights sits between square white piers.
 const sun=f.sub(2.005,.394)
 skin(sun,0,-.315,3.76,.663,.013,3.074,body,M.STUCCO)
 sun.box(0,.779,-.118,3.933,.932,.947,0xad8061,M.PEBBLE)
 sun.box(0,1.138,.383,4.022,.172,.39,timber,M.BRICKWALK)
 sash(sun,0,1.973,.102,3.404,1.509,3,pearl,l,-4,0x97a29a,false)
 for(let s of pair){
  const x=1.856*s
  sun.box(x,1.693,.104,.211,2.871,.296,body,M.STUCCO)
  if(l)sun.box(x,2.864,.164,.293,.128,.343,pale,M.PLA)
 }
 skirt(sun,0,4.511,2.928,.643,-.462,.401,finish,timber,l,M.TILE)
 if(l)for(let i=-9;i<=9;i++)sun.pipe([i*.229,2.933,.648],[i*.229,3.314,-.398],.055,0xa16143,M.TILE,.049,5,false)
 const entry=f.sub(gate,0)
 skin(entry,0,.366,2.756,.881,.034,.468,0xb26e43,M.BRICKWALK)
 entry.box(0,.468,.348,2.831,.121,.963,0xc58052,M.BRICKWALK,31)
 landing(entry.sub(0,.765),l,1.922,.747,.533,3,0xb97b52)
 transomDoor(entry,.043,.494,0x673322,timber,l,3)
 for(let x of [-.864,.874])sash(entry,x,1.736,.021,.449,1.671,1,timber,l,-2)
 for(let s of pair){
  let x=s*1.213
  entry.box(x,1.701,.544,.247,2.581,.302,body,M.STUCCO)
  entry.box(x,.816,.544,.408,.712,.46,0xe4d5b6,M.STUCCO)
  entry.box(x,1.132,.544,.448,.098,.488,pale,M.STONE)
  entry.box(x,2.759,.543,.336,.138,.359,timber,M.PLANK)
 }
 entry.box(0,2.911,.546,3.121,.229,.298,timber,M.PLANK)
 entry.box(0,2.863,.289,2.974,.071,1.014,tint(body,.794),M.STUCCO)
 for(let j=0;j<6;j++)entry.box(-1.266+j*.491,2.977,.91,.089,.127,.542,timber,M.PLANK)
 sign(entry,0,2.907,.702,.527,.163,'744',pearl,'Serif',565,6)
 sconce(entry,-.806,2.792,.682,l)
 sash(f,-4.614,1.861,-.913,1.873,1.464,2,timber,l,-3)
 const side=f.sub(-6.517,0,h)
 const rear=f.sub(0,-17.735,pi)
 for(let x of [-2.224,-4.825,-7.108])sash(side,x,1.929,.029,1.362,1.244,2,timber,l,-3)
 for(let x of [-.452,2.517,5.433])sash(rear,x,1.719,0,1.458,1.449,2,pale,l,-3)
 const n=f.sub(4.087,0,-h)
 for(let x of [1.61,4.967,7.553])sash(n,x,1.791,0,1.819,1.337,2,0xe8e0cb,l,-3)
 downspout(n,.147,.036,eave-.165,bronze,l,.431)
 downspout(side,-1.066,.022,eave-.182,bronze,l,.438)
 // White low court wall with capped gateposts, terracotta paving, two
 // heights of palms, and darker planting under the canopy.
 const q=f.sub(gate,7.482)
 for(let [s,len] of [[-1,4.179],[1,7.019]]){
  q.box(s*(.943+len*.5),.511,0,len,.777,.303,body,M.STUCCO,31)
  q.box(s*(.943+len*.5),.887,0,len+.09,.089,.344,pearl,M.STUCCO)
  for(let u of [.968,len+.934]){
   q.box(u*s,.598,0,.364,.924,.395,body,M.STUCCO)
   q.box(u*s,1.061,0,.431,.12,.437,pearl,M.STUCCO)
   q.box(u*s,1.137,0,.381,.043,.399,pale,M.STUCCO)
  }
 }
 f.box(6.342,.563,2.49,.234,.84,9.88,0x765033,M.PLANK,31)
 pave(entry.sub(0,1.211),1.694,7.118,.147,0xc18057,M.BRICKWALK,8)
 const R=rng(744.3)
 for(let [x,z,w,d,height,c] of [
  [2.091,5.823,5.231,1.845,.969,0x485d33],[-4.645,5.117,3.03,1.361,1.185,0x4e743b],
  [2.091,1.45,3.739,1.548,1.244,0x344e36],[-4.621,2.134,3.721,1.312,1.161,0x496437]
 ])border(f.sub(x,z),l,w,d,height,c,0,744+x+z)
 for(let [x,z,r] of [[.141,3.728,1.192],[-3.233,5.751,1.336],[-3.915,2.489,1.632],[1.168,3.05,1.222],[2.654,4.361,1.291],[-6.277,6.673,.971],[4.867,4.729,1.337]])rosette(f,l,x,z,r,R.pick([0x557542,0x658049,0x7a8e47]),R)
 if(l){
  for(let s of pair){
   pots(entry,1.141*s,1.862,R,l,.902,s===1?0xe37c71:0xe6bc50)
   bush(q,s*1.41,.113,.322,.598,.635,0x809054,R,l)
  }
  for(let i=0;i<2;i++)cart(new Frame(b,506.031,363.247+i*.735,-h+.034*i),l,i?0x23516e:0x242c2f,.962+.023*i)
 }
 drive(f.sub(-8.184,-7.584),3.144,18.619)
}
function brow(f,l,x,w,y){
 molding(f,l,x,y,.003,w,pale)
 if(l===2)for(let i=0;i<6;i++)f.box(x+w*(i/6-.417),y-.119,.084,.047,.091,.094,pearl,M.PLA,29)
}
export function bungalow759(b,r,l,nav){
 const f=new Frame(b,526.983,388.024,h+.001)
 const blue=0x5d8090,redwood=0x83503b,wood=0x694133,cream=0xeee1c9,eave=3.386
 if(nav){
  nav.rect(f,.527,.187,1.18,.479,.083)
  nav.rect(f,4.397,-.529,1.893,3.215,.119)
  nav.rect(f,4.392,1.501,1.613,1.151,.077)
  nav.rect(f,.158,4.431,7.742,1.179,.047)
  nav.rect(f,8.941,-5.973,3.24,.126,.089)
  nav.rect(f,-3.761,-2.272,.151,12.196,.069)
  nav.disc(518.274,386.227,.338)
  return
 }
 skin(f,0,-7.712,7.117,15.437,.039,eave,blue,M.CLAP)
 skin(f,2.966,-9.632,6.609,15.312,.041,eave,blue,M.CLAP)
 skin(f,6.794,-5.012,1.288,6.152,.031,eave,blue,M.CLAP)
 skin(f,-.314,-16.204,.856,2.554,.041,eave,blue,M.CLAP)
 f.box(.023,.427,-7.725,7.189,.712,15.582,0xb1a18b,M.PEBBLE,31)
 profile(f.sub(.927,.039),[[-5.094,3.416],[0,4.994],[5.094,3.416]],16.121,slate,wood,cream,l,M.SHAKE,M.ROOF,.524)
 hipped(f.sub(5.325,-5.098),5.371,7.176,eave-.009,4.297,0x726952,pale,l,.325)
 hipped(f.sub(2.416,-13.79),9.436,8.047,eave-.018,4.545,slate,pale,l,.411)
 course(f,0,.018,7.087,.769,eave,blue,l,.155)
 // Narrow brick stack rises through the eave and sets back in the attic.
 skin(f,.031,.126,1.161,.483,.031,3.004,0x9b624b,M.BRICK)
 f.box(.033,2.968,.109,1.228,.123,.537,0x946b51,M.BRICK)
 f.box(.033,3.166,.114,.923,.367,.313,0x8f5840,M.BRICK)
 chimney(f.sub(.024,-1.253),l,.67,.717,3.161,5.537,0x8a5843,0xb09773)
 brow(f,l,.915,10.143,3.324)
 for(let s of pair){
  f.beam([.927,4.965,.595],[.927+s*5.022,3.38,.595],.136,.115,pearl,M.PLA)
  f.beam([.927,4.813,.539],[.927+s*4.617,3.357,.539],.068,.121,pale,M.PLA)
 }
 // A small cap, leaded transom and gable louver above two different windows.
 const q=f.sub(.927,.131)
 pediment(q,0,4.021,.071,2.032,.351,.309,pale,pearl,slate,l)
 sash(q,0,3.802,.046,1.736,.398,1,pearl,l,-8,0x738990,false)
 if(l)for(let j=0;j<3;j++)q.front(0,4.091+j*.063,.151,.916-j*.199,.024,0x8d8578)
 saddle(f,l,-1.891,1.951,.952,2.794,2.217,3,pearl)
 saddle(f,l,2.033,1.914,1.144,2.747,1.291,1,pearl)
 const n=f.sub(-3.574,0,h)
 for(let x of [-2.159,-5.226,-9.402,-12.141]){
  sash(n,x,1.928,0,x===-5.226?2.331:1.163,1.427,x===-5.226?3:1,pale,l,2)
  grille(n,x,.483,.022,.587,.237,0x706455,l)
 }
 const south=f.sub(6.272,0,-h)
 for(let x of [3.338,6.316,10.348,13.482,15.862])sash(south,x,1.91,x<8.105?1.201:0,1.639,1.48,2,pale,l,2)
 const back=f.sub(0,-17.294,pi)
 for(let x of [-4.934,-1.408])sash(back,x,1.973,.014,1.721,1.499,2,cream,l,1)
 transomDoor(back.sub(-3.112,0),0,.38,redwood,pale,l,3)
 downspout(n,-.221,.101,eave-.096,pale,l,.331)
 downspout(south,16.798,.064,eave-.14,cream,l,.399)
 const porch=f.sub(4.529,0)
 skin(porch,.365,-.943,2.642,2.194,.111,.791,blue,M.CLAP)
 porch.box(.365,.778,-.934,2.807,.153,2.244,redwood,M.PLANK)
 porch.box(.021,3.136,-.079,2.726,.244,.226,cream,M.PLANK)
 porch.box(.049,3.145,-.855,2.969,.107,2.023,0xe5dbc3,M.PLANK)
 transomDoor(porch.sub(0,0),-1.905,.819,0x753c27,pearl,l,3)
 porch.box(.976,1.942,-.046,.186,2.312,.201,pearl,M.PLA)
 porch.box(.976,1.108,-.046,.357,.63,.365,cream,M.PLANK)
 spindles(porch.sub(.971,-.971,h),0,0,.844,1.739,.806,cream,l)
 sconce(porch,-.736,2.632,-1.883,l)
 sign(porch,0,3.141,.039,.523,.159,'759',0x463527,'Serif',560,5)
 landing(porch.sub(0,.181),l,1.511,1.519,.829,5,0xae8b6f,0x745948)
 pave(porch.sub(0,1.193),1.503,4.864,.148,0xaf9075,M.CONCRETE,5)
 curbGate(f.sub(-3.774,-2.371,h),l,12.281,1.023,0x7c513c)
 border(f.sub(.031,4.324),l,7.253,1.511,1.492,0x835439,0,761,true)
 border(f.sub(-1.063,1.267),l,4.051,1.452,.738,0x567345,0xfdd49a,762)
 border(f.sub(2.612,2.542),l,1.729,1.366,.832,0x657d46,0xdd776a,763)
 border(f.sub(6.102,1.877,h),l,5.477,1.181,1.196,0x526342,0,759)
 if(l){
  cart(new Frame(b,518.274,386.227,h-.056),l,0x385d42,1.019)
  gardenTree(f,-2.189,1.987,2.967,1.046,0x865733,761,l)
  pots(f,5.366,1.558,rng(759),l,.832,0xeaa05f)
 }
 drive(f.sub(-5.215,-13.866),2.938,22.802)
 drive(f.sub(8.921,-18.81),2.934,28.045,0x9f8f7d)
 curbGate(f.sub(8.941,-5.973),l,3.197,1.447,0x875948)
 border(f.sub(6.367,-10.513,h),l,6.227,1.103,.875,0x556934,0xd78065,763)
 border(f.sub(-4.112,-9.262,h),l,5.285,.994,1.627,0x536332,0,764)
}
function saddle(f,l,x,y,b,t,w,n,c){
 const q=f.sub(x,.022)
 sash(q,0,y,.014,w,t-b,n,c,l,1)
 molding(q,l,0,t+.162,.016,w+.372,c)
 q.box(0,b-.228,.044,w+.207,.099,.11,c,M.PLANK)
 for(let s of pair){
  q.box((w*.5+.096)*s,y,.046,.121,t-b+.227,.138,c,M.PLA)
  q.box((w*.5+.099)*s,t+.128,.094,.149,.152,.095,c,M.PLA)
 }
}
