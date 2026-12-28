// Four neighboring frontages between Webster and Byron. The local
// positive x axis points toward Webster. See references/hamilton.md.
import {Frame} from './mesh.js'
import {pi,M,tint} from './palette.js'
import {sash} from './carpentry.js'
import {hipped,downspout,sconce,transomDoor} from './woodwork.js'
import {porch,iron,white,pale,pair,half} from './websterPorches.js'
import {sashCap,skin} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {frontYard} from './hamiltonGardens.js'

const ash=0x574f49,roof=0x585758,umber=0x514034,bronze=0x534939,buff=0xead8bd
const plaster=M.STUCCO,wood=M.PLANK,metal=M.METAL,putty=0xd5c9af,glass=0x8c9690
const stone=0x9c9180
function wall(q,x,w,d,y,c,m=plaster,h=.489){
 skin(q,x,-d*.5,w,d,.06,h,tint(c,.732),plaster)
 skin(q,x,-d*.5,w,d,h,y,c,m)
}
function rain(q,x,high,l,c=bronze){
 downspout(q,x,.052,high-.088,c,l,.236)
 if(l)q.box(x,.247,.282,.223,.087,.335,stone,M.CONCRETE)
}
function flank(q,l,side,x,y,n,first,spacing,w,h,c,panes){
 const p=q.sub(x,-first,-side*half)
 for(let i=0;i<n;i++)sash(p,side*i*spacing,y,0,w,h,1,c,l,panes,glass)
}
function outlet(q,l,x,z,y,c=stone){
 q.box(x,y+.157,z,.413,.52,.381,c,plaster)
 q.box(x,y+.441,z,.502,.061,.446,pale,M.STONE)
 if(l){
  q.pole(x,z,y+.472,.192,.111,tint(ash,1.137),metal)
  q.pole(x,z,y+.651,.036,.166,ash,metal)
 }
}
function vent(q,l,x,y,z,w=.593){
 if(!l)return
 q.box(x,y,z+.022,w,.195,.041,0x4b4d48,M.METAL)
 if(l===2)for(let j=-1;j<=1;j++)q.box(x,y+.053*j,z+.059,w+.021,.017,.034,putty,wood,31)
}
// 620. The upper storey is much narrower than the skirt of the roof.
// A bank of small lights faces the street between the two leaders.
export function house620(b,l){
 const q=new Frame(b,732.592,157.948,pi)
 wall(q,0,9.166,11.161,3.855,buff,plaster,.55)
 const back=q.sub(-.394,-11.142)
 wall(back,0,7.796,4.631,3.829,0xdac4a6)
 const eave=q.sub(0,-5.637)
 hipped(eave,10.225,12.938,3.828,5.53,ash,umber,l,.431)
 hipped(q.sub(-.361,-13.281),8.83,6.261,3.682,5.169,ash,umber,l,.414)
 // The outer corners of the upper roof follow a small step on the east.
 const upper=q.sub(.203,-.036)
 skin(upper,.427,-5.691,5.234,11.382,3.799,6.331,buff,plaster)
 skin(upper,-2.566,-2.636,.779,5.269,3.778,6.331,buff,plaster)
 hipped(q.sub(.169,-5.367),7.239,12.862,6.226,7.604,0x514b4a,bronze,l,.576)
 sash(upper,-.085,5.265,0,2.045,1.478,2,white,l,2,glass)
 for(let s of pair){
  sash(upper,-.095+1.664*s,5.275,0,.718,1.41,1,white,l,2,0x809292)
  upper.box(2.518*s,5.078,.047,.079,2.213,.069,tint(buff,.868),plaster)
  downspout(upper.sub(0,0,0,4.143),s*2.48,.118,2.036,bronze,l,.198)
 }
 upper.box(.044,4.353,.066,5.211,.104,.146,putty,plaster)
 upper.box(.039,4.421,.121,5.269,.041,.13,pale,M.STONE)
 flank(upper,l,1,3.044,5.229,4,1.771,2.478,.829,1.328,pale,2)
 flank(upper,l,-1,-2.955,5.253,2,1.522,2.284,1.034,1.375,white,2)
 flank(upper,l,-1,-2.194,5.244,2,6.523,2.379,1.016,1.283,white,2)
 const rear=upper.sub(.421,-11.382,pi)
 for(let s of pair)sash(rear,s*1.346,5.237,0,1.465,1.427,2,pale,l,2)
 q.box(0,3.471,.062,9.347,.19,.184,0xe1c9a7,plaster)
 q.box(0,3.599,.169,9.494,.089,.082,tint(buff,.882),wood)
 sashCap(q,l,-2.184,0,1.117,2.991,3.126,3,white,3,0x85918f)
 sashCap(q,l,2.97,0,1.137,2.986,1.19,1,white,3,0x818c85)
 for(let s of pair){
  rain(q,s*4.397,3.821,l)
  flank(q,l,s,s*4.583,2.112,4,1.345,2.67,1.065,1.774,white,2)
  vent(q,l,3.121*s,.377,0)
  if(l){
   const p=q.sub(4.583*s,-1.748,-s*half)
   for(let j=0;j<4;j++)vent(p,l,-s*j*2.562,.371,0)
  }
 }
 // The stucco garden wall and iron railing are on different levels.
 porch(b,l,'h620',0xae9b88,pale,iron,0x563025,'620')
 outlet(q,l,-3.305,-13.925,4.648)
 for(let x of [-2.282,.041,2.369])sash(back.sub(0,-4.631,pi),x,2.03,0,1.122,1.681,1,pale,l,1)
 frontYard(b,l,55793)
}
// 626 and 628 share a long hip with a shorter west return. The
// entrance is set into the front wall, with a second door off the drive.
export function house626(b,l){
 const q=new Frame(b,747.789,157.818,pi)
 const linen=0xf0eee2,edge=0xe2dfda
 wall(q.sub(0,-1.206),0,7.386,12.662,3.941,linen)
 wall(q,1.626,4.134,1.206,3.941,linen)
 wall(q,-3.086,1.214,1.206,3.941,linen)
 q.box(-1.463,3.736,-.603,2.035,.397,1.206,linen,plaster,47)
 const west=q.sub(4.279,-3.938)
 wall(west,0,1.359,12.861,3.917,linen)
 wall(q.sub(2.871,-13.851),0,2.997,2.948,3.923,linen)
 wall(q.sub(-2.404,-13.837),0,2.553,2.498,2.84,linen)
 hipped(q.sub(-.125,-6.683),8.62,14.751,3.862,6.11,roof,edge,l,.421)
 hipped(q.sub(.7,-8.627),10.101,10.953,3.896,6.599,roof,edge,l,.399)
 hipped(q.sub(3.394,-10.343),4.395,14.094,3.856,5.048,0x605d59,edge,l,.38)
 hipped(q.sub(-2.216,-14.44),3.167,4.68,2.746,3.71,roof,edge,l,.235)
 // Recessed pairs flank the picture light. Narrow double-hung
 // windows down the driveway reflect the tree by the carriage house.
 for(let s of pair){
  sashCap(q,l,s<0?-3.071:2.795,0,1.23,3.14,s<0?.73:.911,1,white,1,0x9da3a1)
  rain(q,s*3.541,3.873,l,pale)
  vent(q,l,s<0?-3.109:2.503,.38,0)
 }
 sashCap(q,l,.848,0,1.268,3.137,1.907,2,white,2,glass)
 flank(q,l,1,3.694,2.116,2,.885,1.921,.835,1.793,white,1)
 flank(q,l,1,4.959,2.112,4,5.125,2.874,.881,1.821,white,1)
 flank(q,l,-1,-3.693,2.028,5,1.309,2.428,.837,1.751,white,2)
 sash(q.sub(2.904,-16.799,pi),0,2.072,0,2.139,1.554,2,white,l,1)
 sash(q.sub(-2.41,-16.335,pi),0,1.741,0,1.26,1.362,2,white,l,1)
 porch(b,l,'h626',0xb4b0a4,edge,iron,0x414d51,'626')
 // Small upper canopy over the second entrance in the west return.
 transomDoor(west.sub(.016,0),0,.342,0x635c50,edge,l)
 west.box(0,.23,.319,1.249,.223,.62,stone,M.CONCRETE)
 if(l)sign(west,0,2.881,.117,.264,.09,'628',iron,'Serif',613)
 q.box(4.441,3.285,-3.493,1.78,.126,1.019,edge,wood)
 q.box(4.441,3.377,-3.471,1.871,.093,1.157,roof,M.ROOF)
 if(l){
  const door=q.sub(4.959,-11.618,-half)
  door.box(0,1.329,.016,1.086,2.154,.083,edge,wood)
  door.box(0,1.312,.069,.924,2.086,.073,0x635c50,wood)
  sconce(door,.741,2.067,.024,l)
  for(let x of [1.603,-2.591])q.pole(x,-8.749,4.025,1.643,.044,ash,metal)
 }
 frontYard(b,l,55792)
}


// 644. A low roof over the front room intersects the longer hip.
// There is open ground past the cut-in on the drive side.
export function house644(b,l){
 const q=new Frame(b,777.771,159.435,pi)
 const wheat=0xdacfb5,stain=0x585348,green=0x315247
 wall(q,0,8.281,12.082,2.872,wheat,M.CLAP,.371)
 wall(q,5.179,2.077,5.053,2.821,wheat,M.CLAP,.378)
 hipped(q.sub(0,-5.967),9.742,13.687,2.829,4.72,0x655f59,stain,l,.576)
 hipped(q.sub(3.58,-2.579),6.521,6.644,2.776,4.16,0x655f59,stain,l,.439)
 sash(q,-1.088,1.651,0,3.519,1.557,3,pale,l,2)
 sash(q,4.346,1.692,0,2.047,1.47,2,pale,l,2)
 vent(q,l,-1.072,.281,0,.77)
 vent(q,l,4.317,.277,0,.49)
 for(let x of [-4.069,6.109])rain(q,x,2.771,l,stain)
 for(let x of [-4.094,4.142,6.16])q.box(x,1.562,.042,.138,2.426,.091,pale,wood)
 porch(b,l,'h644',0x9e8571,pale,iron,green)
 q.box(2.07,2.812,.312,2.616,.087,1.544,stain,wood)
 q.box(2.07,2.732,1.071,2.579,.144,.108,green,wood)
 if(l)sign(q,2.07,2.738,1.139,.312,.109,'644',white,'Serif',663,3)
 for(let u of [1.042,3.097]){
  q.box(u,1.536,.754,.111,2.47,.115,pale,wood)
  if(l)q.beam([u,2.324,.775],[u,2.76,.138],.079,.074,pale,wood)
 }
 flank(q,l,-1,-4.141,1.711,4,1.875,2.551,1.083,1.34,pale,2)
 flank(q,l,1,6.218,1.659,2,1.323,2.353,1.039,1.248,pale,1)
 flank(q,l,1,4.141,1.824,2,6.456,3.966,1.295,1.185,pale,1)
 const rear=q.sub(0,-12.082,pi)
 transomDoor(rear,0,.28,green,white,l)
 for(let s of pair)sash(rear,2.311*s,1.756,0,1.877,1.169,2,white,l,1)
 q.box(-4.338,2.271,-4.707,.607,4.429,.913,0x976547,M.BRICK)
 q.box(-4.338,4.539,-4.707,.738,.128,1.04,pale,M.STONE)
 q.box(-4.338,4.653,-4.707,.366,.149,.624,0x846752,M.BRICK)
 frontYard(b,l,55791)
}
