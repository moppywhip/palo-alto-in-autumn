// North on Emerson. Two different cross sections shown in the county scan.
// For evidence and approximations see references/lincoln.md.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash} from './carpentry.js'
import {course,downspout} from './woodwork.js'
import {shell,clipped,cedarFence} from './lincolnDetails.js'
import {roof} from './roof.js'
import {bush} from './garden.js'
import {topLights,archedVent,shingledPeak} from './emersonWalkLights.js'
import {porch27,porch27Center,porch35,gallery35} from './emersonWalkEntries.js'
import {scallopedFence,vegetableBed,roseBorder,trellis,irisBorder,approach} from './emersonWalkGardens.js'

const ivory=0xede3c9,cream=0xd8c7a9,clay=0x875c46,ash=0x857668
const glass=0x899d9c,slate=0x54555a,shade=0x352e2a
const sage=0xced1b6,chalk=0xe8e7de,redwood=0x975848,rose=0x916c5d
const trim=(f,x,y,z,w,h,d,c=ivory)=>f.box(x,y,z,w,h,d,c,M.PLANK)

export const emersonCottages={50531:gable27,50533:diamonds35}
export function emersonLawns(data){
 if(!data.shrub)return
 const a=[]
 for(let i=0;i<data.shrub.length;i+=3){
  const x=data.shrub[i]/8,z=data.shrub[i+1]/8
  if(x>9.055&&x<41.077&&z>765.779&&z<796.124)continue
  a.push(...data.shrub.slice(i,i+3))
 }
 data.shrub=a
}

// The fascia turns the corner at the small pediments. Four narrow
// courses catch a shadow beneath the projecting top moulding.
function eaves(f,y,w,l,paint=ivory,teeth=false){
 trim(f,0,y,.081,w,.142,.177,paint)
 if(!l)return
 trim(f,0,y+.076,.142,w+.16,.047,.233,paint)
 trim(f,0,y-.083,.074,w+.019,.044,.145,tint(paint,.796))
 trim(f,0,y-.135,.036,w-.119,.042,.106,paint)
 if(l===2&&teeth){
  const n=Math.round(w/.151)
  for(let i=0;i<n;i++)trim(f,w*((i+.5)/n-.5),y-.081,.163,.062,.079,.066,paint)
 }
}
function rake(f,y,w,h,z,l,paint=ivory){
 const x=w*.5
 for(let s of [-1,1]){
  f.beam([0,y,z],[s*x,y-h,z],.13,.177,paint,M.PLANK)
  if(!l)continue
  f.beam([0,y+.082,z+.036],[s*x,y-h+.082,z+.036],.049,.22,tint(paint,1.105),M.PLANK)
  f.beam([0,y-.11,z+.016],[s*(x-.193),y-h+h*.193/x-.11,z+.016],.046,.122,tint(paint,.864),M.PLANK)
 }
}
function shadeSash(f,x,y,w,h,n,panes,l,paint=ivory,z=.018){
 const q=f.sub(x,z,0,y)
 sash(q,0,0,0,w,h,n,paint,l,panes,glass)
 if(!l)return
 trim(q,0,h*.5+.145,.094,w+.34,.057,.199,paint)
 trim(q,0,-h*.5-.151,.061,w+.082,.089,.107,paint)
 for(let s of [-1,1])trim(q,s*(w*.5+.08),.028,.032,.053,h+.194,.059,tint(paint,.862))
}
function foundation(f,w,h,l){
 f.box(0,(h+.078)*.5,.005,w,h-.078,.083,clay,M.BRICK)
 trim(f,0,h-.05,.06,w+.08,.111,.154,cream)
 if(l)for(let x=-w/2+.454;x<w/2-.29;x+=1.098){
  f.front(x,.292,.053,.361,.166,shade,M.IRON)
  for(let j=0;j<4;j++)trim(f,x,.229+.042*j,.066,.368,.019,.037,ash)
 }
}

function gable27(b,row,l,nav){
 const f=new Frame(b),q=f.sub(21.432,771.136,pi/2),top=.653
 garden27(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['1027rear'][0],.107)
  nav.rect(q,0,1.021,8.083,2.095,.062)
  nav.rect(q,porch27Center,2.557,3.074,1.106,.037)
  nav.rect(q,0,2.561,7.975,.971,.033)
  return
 }
 const [,south,back,,,north]=shell(b,50531,l,sage,ivory,slate,top,M.CLAP)
 const [,side,r]=shell(b,'1027rear',l,sage,cream,slate,.52,M.CLAP)
 // The back addition has a flat lintel and shorter sashes.
 shadeSash(side,0,1.924,1.381,1.113,2,3,l)
 shadeSash(r,-1.749,1.83,1.612,1.338,2,1,l)
 shadeSash(back,.263,4.817,1.742,1.044,2,3,l)
 for(let [g,idx]of [[south,1],[north,-1]]){
  for(let x of [-1.994,1.277])shadeSash(g,x,2.106,1.497,1.485,2,1,l)
  topLights(g,idx*(26.058-g.x),5.125,1.864,1.444,2,l,ivory,0x41443b)
  eaves(g,3.353,idx<0?7.395:9.446,l,ivory)
 }
 // The west gable runs 19 vertical metres to one metre in plan.
 // Return the light casings to the sloping face, beneath the scallops.
 foundation(q.sub(0,1.926),7.97,top,l)
 porch27(q,top,l)
 eaves(q.sub(0,1.887),2.801,8.497,l,0xf2eee4)
 const loft=f.sub(20.986,771.109,pi/2),paint=0xeeeae1
 if(l===2)for(let y=3.806;y<5.931;y+=.117){
  const w=(7.839-y)*2/1.213
  trim(loft,0,y,-.104-(y-5.873)/19,w,.012,.014,tint(sage,1.041))
 }
 topLights(loft,0,5.094,2.188,1.438,2,l,paint,0x353c39)
 trim(loft,0,5.922,-.05,3.132,.087,.22,paint)
 shingledPeak(loft,l,0xbfc2a2)
 archedVent(loft,6.317,.718,.139,l,paint)
 for(let s of [-1,1]){
  loft.beam([0,7.823,-.096],[s*3.408,3.69,-.096],.165,.288,tint(paint,.904),M.PLANK)
  loft.beam([0,7.921,.015],[s*3.454,3.731,.015],.159,.149,paint,M.PLANK)
  if(!l)continue
  loft.beam([0,8.014,.016],[s*3.51,3.755,.016],.046,.197,tint(paint,1.072),M.PLANK)
  loft.beam([0,7.762,-.011],[s*3.326,3.728,-.011],.051,.2,tint(paint,.872),M.PLANK)
 }
}

// The two diamonds are wider than they are high. Their lites are
// set on the same diagonals as the red-brown perimeter mouldings.
function diamond(f,y,w,h,l){
 const q=f.sub(0,.071,0,y)
 const p=(i,r,z=0)=>[[0,h*r,z],[w*r,0,z],[0,-h*r,z],[-w*r,0,z]][i%4]
 q.b.quad(...[3,2,1,0].map(i=>q.p(...p(i,1))),0x475853,M.GLASS,[-q.v,0,q.u])
 for(let i=0;i<4;i++){
  q.beam(p(i,1),p(i+1,1),.074,.158,redwood,M.PLANK)
  if(!l)continue
  q.beam(p(i,.854,.041),p(i+1,.854,.041),.063,.099,tint(redwood,1.157),M.PLANK)
  q.beam(p(i,.699,.026),p(i+1,.699,.026),.034,.074,ivory,M.PLANK)
 }
 if(l===2)for(let s of [-1,1])for(let t of [.25,.5,.75]){
  const a=t*.712,b=(1-t)*.712
  q.beam([s*w*a,h*b,.033],[-s*w*b,-h*a,.033],.023,.037,0xb0af9f,M.METAL)
 }
}

function sideGable(g,i,l){
 const y=i?5.389:5.43
 course(g,0,0,3.913,.647,3.571,chalk,l,.116)
 topLights(g,0,2.094,1.765,1.626,2,l,redwood,ivory,true,2)
 for(let x of [-1.915,1.915]){
  trim(g,x,2.083,.038,.119,2.889,.121,chalk)
  if(l){
   trim(g,x,3.413,.112,.243,.106,.249,tint(redwood,.786))
   trim(g,x,3.472,.146,.293,.047,.296,redwood)
  }
 }
 // The cornice turns back for a short distance at each end.
 for(let s of [-1,1])eaves(g.sub(s*1.896,.311),3.561,1.011,l,redwood)
 if(l===2)for(let Y=3.634;Y<y-.124;Y+=.116)
  trim(g,0,Y,.007,(y-Y)*2/.764,.014,.016,chalk)
 rake(g,y,4.739,1.767,.453,l,redwood)
 diamond(g,4.066,.538,.403,l)
 downspout(g,i?2.018:-2.008,.118,3.622,0xc4bbaa,l)
 trellis(g,l,i)
}

function diamonds35(b,row,l,nav){
 const f=new Frame(b),q=f.sub(21.224,787.511,pi/2),top=.737
 garden35(f,l,nav)
 if(nav){
  for(let j of [0,1])nav.poly(lincolnRoofs['1035front'+j][0],.124)
  nav.rect(q,0,.941,5.089,1.943,.037)
  nav.rect(q,0,2.534,2.439,1.261,.04)
  return
 }
 const [,s,back,,,n]=shell(b,50533,l,chalk,redwood,rose,.541,M.CLAP)
 // The short roof between the street pediment and the north cross
 // gable has a steep, clipped cheek. Follow its unequal rakes.
 const tip=[22.535,5.895,782.484]
 for(const end of [[22.21,4.275,780.311],[22.454,5.485,783.03]]){
  f.beam(tip,end,.091,.123,redwood,M.PLANK)
  if(l)f.beam([tip[0]-.025,tip[1]+.055,tip[2]],
   [end[0]-.025,end[1]+.055,end[2]],.034,.147,tint(redwood,1.123),M.PLANK)
 }
 for(let i of [0,1]){
  const [g,right,,left]=shell(b,'1035front'+i,l,chalk,redwood,rose,.596,M.CLAP)
  sideGable(g,i,l)
  let wing=i?right:left
  shadeSash(wing,0,2.207,.714,1.538,1,2,l,redwood)
 }
 // The entry is under the short steep roof between the two wings.
 roof(b,{9:[0],10:lincolnRoofs['1035entry'][1]},l,{color:chalk,side:M.CLAP,trim:redwood,shingles:rose,finish:M.ROOF})
 foundation(q.sub(0,1.759),5.141,top,l)
 porch35(q,top,l,redwood)
 eaves(q.sub(0,1.689),2.914,5.387,l,redwood)
 gallery35(q,l,redwood)
 topLights(q,0,6.041,2.228,1.29,2,l,redwood,ivory,true,1)
 archedVent(q,7.097,.71,.16,l,redwood)
 if(l){
  trim(q,0,6.992,.082,.395,.108,.204,redwood)
  trim(q,0,6.906,.076,.257,.08,.169,tint(redwood,.872))
  trim(q,0,6.844,.057,.153,.071,.135,redwood)
 }
 if(l===2)for(let y=4.922;y<8.461;y+=.115)trim(q,0,y,.004,(8.624-y)*2/.745,.013,.017,chalk)
 rake(q,8.625,11.914,4.425,.463,l,redwood)
 shadeSash(back,-1.956,1.946,1.295,1.404,2,1,l)
 shadeSash(back,3.768,2.241,2.066,1.19,2,1,l)
 shadeSash(back,.095,5.499,1.794,1.549,2,3,l)
 for(let [g,dir]of [[s,1],[n,-1]]){
  let x=dir*(25.016-g.x)
  for(let a of [-1.928,1.621])shadeSash(g,x+a,2.147,1.346,1.452,2,3,l)
  shadeSash(g,x,4.888,1.616,1.201,2,1,l)
  let d=g.sub(x,0)
  eaves(d,3.582,6.653,l,redwood)
  rake(d,6.816,6.846,3.247,.461,l,redwood)
 }
 shadeSash(n,-4.894,2.144,1.643,1.532,2,2,l)
}

function walk(f,x,X,z,w,l,stone,band){
 const k=Math.round((X-x)/.78),r=rng(x+X+z)
 f.flat((x+X)/2,.122,z,X-x,w,band,M.BRICKWALK)
 if(l)for(let j=0;j<k;j++){
  f.flat(x+(X-x)*(j+.5)/k,.128,z,(X-x)/k-.016,w-.187,tint(stone,r.b(.926,1.064)),M.SLATE)
 }
}
// Register the path to the gable and porch, not the raw image grid.
// The small plots run in a second line to its south.
function garden27(f,l,nav){
 const z=771.136+porch27Center
 cedarFence(f.sub(31.207,765.814),19.553,1.747,l,nav,0x855942)
 cedarFence(f.sub(40.832,771.864,pi/2),12.085,1.813,l,nav)
 clipped(f,l,nav,[[9.46,766.2,18.743,766.2,1.274,.773],[18.549,766.2,26.18,766.231,1.633,.703],
  [10.427,777.046,18.824,776.944,.768,.741,0x637032],[25.27,777.799,40.825,777.683,1.923,1.073]])
 scallopedFence(f.sub(9.114,z,pi/2),l,nav)
 for(let i=0;i<3;i++)vegetableBed(f.sub(11.499+i*2.405,775.545,-.034),l,nav,i)
 if(nav)return
 approach(f,z,1.648,17.539,0x9c6958,M.HERRINGBONE)
 f.flat(17.954,.108,z,.832,2.537,0xa26c57,M.HERRINGBONE)
 walk(f,9.157,18.303,773.941,.648,l,0xb89e81,0x887057)
 f.flat(17.906,.138,774.337,.739,3.555,0xb19877,M.GRAVEL)
 roseBorder(f,l)
}
function garden35(f,l,nav){
 cedarFence(f.sub(30.66,796.09),20.136,1.627,l,nav,0x956846)
 cedarFence(f.sub(40.841,787.071,pi/2),18.117,1.773,l,nav)
 clipped(f,l,nav,[[17.139,779.602,21.953,779.192,1.334,.615],
  [18.519,781.722,18.57,784.54,.778,.698],[15.275,794.827,25.792,795.438,1.796,.901],
  [10.289,796.004,15.665,795.317,1.443,.627]])
 if(nav){
  nav.disc(16.347,792.087,.639)
  nav.disc(15.916,785.286,.558)
  return
 }
 approach(f,787.52,1.978,18.141,0xae7862,M.BRICKWALK)
 irisBorder(f,l)
 f.flat(14.076,.12,778.417,10.321,.593,0x9e8061,M.GRAVEL)
 let r=rng(713220)
 for(let [x,z,w,h,c]of [[16.347,792.087,1.092,1.883,0x575f2c],[15.916,785.286,.822,1.711,0x6e692e],
  [18.637,791.115,.693,1.195,0x58632b],[18.58,792.947,.703,1.548,0x425734],
  [11.122,780.318,.462,.651,0x6f7a3e],[16.053,779.624,.676,.937,0x466136],
  [11.118,793.097,.886,.856,0x555a2f],[10.686,794.081,.763,.726,0x5c7429]
 ])bush(f,x,.116,z,w,h,c,r,l)
}
