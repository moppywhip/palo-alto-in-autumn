// Two shingled houses facing Ramona from the west. A squared-off recess
// lets you see the porch ceiling and the sidelights from either direction.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash,stairs} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {shell,barge,cedarFence,clipped} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {wall,roofProfile,clearance} from './roof.js'
import {sign} from './atlas.js'
import {bush,gardenTree,tuft,greens} from './garden.js'
import {strapLeaves,agave} from './straps.js'

const slate=0x30363b,oyster=0xe0e1d7,graphite=0x35322f,roof=0x57524e
const copper=0x7d4935,red=0xb93521,brass=0xae8857,iron=0x363835,shellac=0x744c34
const midnight=0x201f20,lichen=0x505f36,basalt=0x797368,pewter=0x8e9b9e
const shingle=0x664934,walnut=0x4d392c,terra=0x7c5442,cloud=0xede5d3
const timber=(f,x,y,z,w,h,d,c=oyster)=>f.box(x,y,z,w,h,d,c,M.PLANK)
const sides=[-1,1]

export const craftsmanHomes={50618:streetGable,50670:streetHip,50619:rearShed,50633:longGarage}
export function craftsmanYards(data){
 // The garden tree is distinct from the mature oak at the curb.
 // Lift its crown clear of the porch, as in the eastward cross section.
 for(let t of data.t)if(t[0]===73&&t[1]===892.5)
  t.splice(0,9,74.354,891.77,5,13.289,4.355,.34,0,0,[5,-34,72,-64,115,87,-33])
 if(!data.shrub)return
 const keep=[]
 for(let i=0;i<data.shrub.length;i+=3){
  const x=data.shrub[i]/8,z=data.shrub[i+1]/8
  if(x>43.377&&x<77.762&&z>867.889&&z<898.406)continue
  keep.push(...data.shrub.slice(i,i+3))
 }
 data.shrub=keep
}

function recess(q,id,w,x,span,d,h,base,c,l){
 const profile=roofProfile({10:lincolnRoofs[id][1]},0,w)
 const left=x-span*.5,right=x+span*.5
 // Keep the original rake above the cut, including the off-centre peak.
 for(let [a,b,low] of [[-w*.5,left,.489],[left,right,h],[right,w*.5,.489]]){
  let line=[[a,clearance(profile,a)],...profile.filter(([u])=>u>a&&u<b),[b,clearance(profile,b)]]
  wall(q,line,low,c,M.SHAKE,null)
  if(low===h)continue
  q.front((a+b)*.5,.245,0,b-a,.49,basalt,M.STONE)
  timber(q,(a+b)*.5,.489,.038,b-a,.09,.082,tint(c,.713))
  if(l)coursing(q.sub((a+b)*.5,0),b-a,.545,3.33,c,l)
 }
 const p=q.sub(x,0),dark=tint(c,.695)
 p.box(0,(h+base)*.5,-d-.076,span+.048,h-base,.155,dark,M.SHAKE)
 for(let s of sides){
  p.box((span*.5+.051)*s,(h+base)*.5,-d*.503,.124,h-base,d,c,M.SHAKE)
  timber(p,(span*.5+.056)*s,(h+base)*.5,.055,.127,h-base,.118,dark)
 }
 timber(p,0,h,-d*.48,span+.042,.068,d*1.042,tint(c,.859))
 timber(p,0,h+.015,.058,span+.286,.165,.131,dark)
 p.box(0,(base+.061)*.5,-d*.5,span+.04,base-.061,d+.069,basalt,M.STONE)
 timber(p,0,base-.038,-d*.472,span+.061,.074,d+.215,shellac)
 if(l===2){
  for(let i=1;i<9;i++)timber(p,0,base+.002,-d*i/9,span,.006,.008,graphite)
  for(let i=1;i<16;i++)timber(p,span*(i/16-.5),h-.036,-d*.5,.023,.016,d,dark)
 }
 return p.sub(0,-d,0,base)
}
function lamp(q,y,z,l){
 if(!l)return
 q.pole(0,z,y-.21,.209,.018,iron,M.METAL,.019,7)
 q.pole(0,z,y-.06,.063,.109,iron,M.METAL,.084,8)
 q.pole(0,z,y-.236,.048,.155,iron,M.METAL,.061,8)
 q.ball(0,y-.335,z,.116,0xffe9b6,M.GLOW,.143,.116,10)
 q.pole(0,z,y-.476,.039,.041,brass,M.METAL,.047,7)
 if(l===2)for(let s of sides)q.pole(s*.118,z,y-.382,.176,.009,iron,M.METAL,.009,6)
}
function panel(q,x,y,w,h,c,l){
 timber(q,x,y,.016,w,h,.053,c)
 if(l===2){
  for(let s of sides){
   timber(q,x+w*.5*s,y,.057,.032,h,.035,tint(c,1.26))
   timber(q,x,y+h*.5*s,.057,w,.029,.035,tint(c,1.15))
  }
 }
}
function handle(q,l,x){
 if(!l)return
 q.box(x,1.034,.166,.066,.268,.029,brass,M.METAL)
 q.ball(x,1.017,.217,.046,brass,M.METAL,.048,.052,9)
 q.box(x,1.134,.189,.026,.041,.019,iron,M.METAL)
}
function redDoor(q,l){
 const base=.997,d=1.14
 const p=recess(q,50618,11.542,-.241,2.851,d,3.512,base,slate,l)
 timber(p,0,1.102,.048,1.131,2.199,.081,red)
 for(let s of sides){
  const u=p.sub(s*.762,.046)
  timber(u,0,1.104,.022,.432,2.215,.104,oyster)
  u.front(0,1.331,.086,.289,1.456,pewter,M.WINDOW,[0,0,1,1])
  if(l)for(let j=1;j<5;j++)timber(u,0,.612+j*.286,.112,.286,.019,.034)
  timber(p,1.007*s,1.095,.105,.103,2.248,.128)
  timber(p,.557*s,1.096,.109,.089,2.192,.132)
  panel(p.sub(0,.094),s*.239,.505,.394,.758,tint(red,.873),l)
  panel(p.sub(0,.094),s*.239,1.536,.394,1.068,tint(red,.928),l)
 }
 timber(p,0,2.238,.115,2.206,.124,.179)
 timber(p,0,.038,.158,2.181,.067,.253,tint(iron,1.146))
 lamp(p,2.478,.789,l)
 handle(p,l,-.475)
 if(l){
  timber(p,0,.031,.526,1.051,.027,.581,0x846246)
  sconce(p,1.219,1.711,.069,l)
 }
 const u=q.sub(-.241,.065)
 stairs(u,2.591,base,l,graphite,false,.316,0x785240)
 // One thin painted handrail. The far side opens into the planted bed.
 if(!l)return
 for(let [z,y,h] of [[.037,.984,.9],[1.532,.211,.967]])u.pole(-1.307,z,y,h,.038,oyster,M.METAL,.038,9)
 u.pipe([-1.307,1.916,-.038],[-1.307,1.157,1.597],.039,oyster,M.METAL,.039,9)
 for(let i=0;i<5;i++)timber(u,0,base-.027-i*.171,.154+i*.316,2.615,.056,.347,tint(shellac,1.132))
 if(l===2){
  for(let [i,num] of [...'1106'].entries())sign(q,1.358,2.511-i*.138,.038,.09,.13,num,cloud,'Serif',650,0)
  q.box(1.683,1.625,.135,.368,.261,.261,midnight,M.METAL)
 }
}

function bay(q,l,x,w,n){
 const p=q.sub(x,.014),h=1.367,y=2.178
 p.box(0,1.999,.152,w+.132,2.048,.341,slate,M.SHAKE)
 sash(p,0,y,.338,w,h,n,oyster,l,-2,pewter,false)
 for(let s of sides){
  let t=p.sub(s*(w*.5+.042),.159,-s*pi*.5)
  sash(t,0,y,.037,.237,h,1,oyster,l,1,pewter,false)
 }
 p.beam([0,3.17,-.084],[0,3.026,.672],.092,w+.495,graphite,M.ROOF)
 timber(p,0,1.424,.235,w+.227,.097,.526)
 timber(p,0,2.913,.22,w+.185,.087,.482)
 if(l){
  timber(p,0,1.336,.243,w+.158,.057,.481,tint(slate,1.36))
  timber(p,0,3.012,.66,w+.482,.093,.072,tint(slate,1.046))
  for(let i=0;i<=n;i++){
   const u=w*(i/n-.5)
   timber(p,u,1.253,.197,.083,.159,.348)
   if(l===2)p.beam([u,1.051,.018],[u,1.261,.305],.057,.082,slate,M.PLANK)
  }
 }
}
function charcoalAttic(q,b,l){
 const outer=q.sub(-.333,.605)
 // The southern eave ends higher than its partner.
 for(let [end,h] of [[-6.078,3.525],[6.737,3.097]]){
  const a=[0,6.628,0],z=[end,h,0]
  outer.beam(a,z,.237,.122,oyster,M.PLANK)
  if(l){
   outer.beam([0,6.691,.056],[end,h+.063,.056],.064,.103,cloud,M.PLANK)
   outer.beam([0,6.429,-.071],[end,h-.199,-.071],.133,.151,graphite,M.PLANK)
   for(let u of [.42,.837])timber(outer,u*end,6.251+u*(h-6.628),-.267,.151,.145,.645,slate)
  }
 }
 sash(q,-.346,5.003,.021,2.218,1.054,3,oyster,l,-3,pewter)
 timber(q,-.346,4.352,.123,2.453,.091,.257,graphite)
 if(l===2){
  const u=q.sub(-.333,0)
  coursing(u,10.214,3.478,6.532,slate,l,.545)
  for(let x of [-1.266,-.354,.557])timber(q,x,4.244,.078,.077,.136,.122,slate)
 }
 const [,north,,south]=shell(b,'1106cross',l,slate,oyster,roof,3.568,M.SHAKE,M.ROOF,null)
 for(let t of [north,south]){
  sash(t,t===north?.536:-.56,5.483,.02,2.229,1.127,3,oyster,l,3,pewter)
  timber(t,0,4.661,.059,6.652,.067,.148,slate)
 }
 for(let end of ['s','n']){
  const shed=shell(b,'1106shed'+end,l,slate,oyster,roof,5.081,M.SHAKE,M.ROOF,null)
  const face=shed[end==='s'?3:1]
  sash(face,0,5.649,.019,1.671,.568,3,oyster,l,-2,pewter,false)
 }
}
function streetGable(b,row,l,nav){
 const f=new Frame(b),q=f.sub(67.878,875.258,-pi/2)
 gableLot(f,l,nav)
 if(nav){
  nav.rect(q,-.241,.839,2.771,1.686,.056)
  nav.rect(q,-3.647,.185,3.009,.397,.017)
  nav.rect(q,3.679,.183,2.791,.397,.019)
  return
 }
 const [,north,back,indent,tail,south]=shell(b,50618,l,slate,oyster,roof,.49,M.SHAKE,M.ROOF,basalt,(_,i)=>!i)
 charcoalAttic(q,b,l)
 redDoor(q,l)
 bay(q,l,-3.647,2.85,5)
 bay(q,l,3.679,2.627,4)
 for(let [t,u,n,w] of [[north,-5.556,2,2.204],[north,3.904,3,3.019],
  [south,-2.813,2,2.052],[south,1.872,3,2.493],[back,-2.756,2,2.029],[back,1.073,3,2.557],
  [indent,0,2,2.206],[tail,.169,1,.805]])sash(t,u,2.024,.037,w,1.304,n,oyster,l,3,pewter)
 downspout(q,-5.598,.052,3.64,slate,l,.37)
 downspout(q,5.638,.052,3.334,slate,l,.37)
 const stack=f.sub(61.732,871.336)
 stack.box(0,6.162,0,.598,2.404,.681,copper,M.BRICK)
 stack.box(0,7.384,0,.677,.126,.752,shellac,M.BRICK)
 stack.box(0,7.462,0,.728,.074,.794,basalt,M.CONCRETE)
 if(l)stack.pole(0,0,7.499,.181,.168,terra,M.STONE,.166,8)
}

function porch(q,l){
 const base=1.022,x=.119,d=1.943
 const p=recess(q,50670,10.72,x,2.694,d,3.484,base,shingle,l)
 // A glazed quarter-light in a dark stained door below the porch lamp.
 timber(p,0,1.091,.059,1.059,2.187,.106,shellac)
 p.front(0,1.636,.121,.868,.868,pewter,M.WINDOW,[0,0,1,1])
 for(let s of sides){
  const u=p.sub(0,.095)
  panel(u,s*.21,.633,.361,.92,walnut,l)
  timber(u,s*.445,1.641,.077,.057,.882,.071,walnut)
  timber(u,s*.597,1.109,.039,.151,2.232,.114,walnut)
  sash(p,s*.888,1.457,.032,.352,1.149,1,cloud,l,-2,pewter)
 }
 if(l){
  for(let u of [-.206,0,.206])timber(p,u,1.627,.136,.021,.832,.022,walnut)
  for(let v of [1.216,1.679,2.069])timber(p,0,v,.143,.894,.036,.046,walnut)
 }
 timber(p,0,2.245,.133,2.443,.115,.146,walnut)
 handle(p,l,.427)
 lamp(p,2.459,d*.569,l)
 const t=q.sub(x,.077)
 stairs(t,2.454,base,l,walnut,false,.291,0x624334)
 for(let s of sides){
  let v=t.sub(s*1.271,.013)
  v.box(0,.521,.714,.238,.92,1.399,shingle,M.SHAKE)
  timber(v,0,.973,.713,.273,.074,1.464,walnut)
  timber(v,0,1.169,.157,.203,1.146,.216,walnut)
  timber(v,0,1.031,1.54,.176,.157,.183,shellac)
  v.beam([0,1.831,-.089],[0,1.096,1.61],.091,.139,walnut,M.PLANK)
  if(l)for(let i=0;i<7;i++)timber(v,0,1.393-i*.052,.209+.19*i,.039,.699-.08*i,.039,walnut)
  if(s===-1)sconce(t,1.577*s,2.749,.076,l)
 }
 if(l===2){
  for(let [i,num] of [...'1112'].entries())sign(t,-1.502,2.158-i*.124,.044,.081,.121,num,cloud,'Serif',650,0)
  t.box(1.586,1.884,.083,.393,.137,.219,iron,M.METAL)
 }
}
function hipUpper(b,f,l){
 const [a]=shell(b,'1112front',l,shingle,walnut,walnut,5.146,M.SHAKE,M.ROOF,null)
 const [,,bck]=shell(b,'1112rear',l,shingle,walnut,walnut,4.089,M.SHAKE,M.ROOF,null)
 const [,n]=shell(b,'1112north',l,shingle,walnut,walnut,4.737,M.SHAKE,M.ROOF,null)
 const [,,,s]=shell(b,'1112south',l,shingle,walnut,walnut,4.69,M.SHAKE,M.ROOF,null)
 for(let q of [a,bck,n,s]){
  const y=q===a?5.744:q===bck?5.237:5.471
  sash(q,0,y,.029,1.725,.806,3,tint(walnut,1.293),l,-2,pewter)
  timber(q,0,y-.526,.073,1.986,.123,.164,walnut)
 }
 barge(a.sub(0,.332),3.784,5.773,.873,walnut,l)
 const stack=f.sub(70.211,884.399)
 stack.box(0,3.283,0,.713,6.289,.761,terra,M.BRICK)
 stack.box(0,6.369,0,.872,.177,.916,copper,M.BRICK)
 stack.box(0,6.496,0,.902,.094,.953,basalt,M.CONCRETE)
 if(l)stack.box(0,6.622,0,.511,.159,.562,iron,M.METAL)
}
function streetHip(b,row,l,nav){
 const f=new Frame(b),q=f.sub(70.796,889.258,-pi/2)
 hipLot(f,l,nav)
 if(nav){nav.rect(q,.119,.863,2.916,1.748,.042);return}
 const [,north,back,south]=shell(b,50670,l,shingle,walnut,walnut,.489,M.SHAKE,M.ROOF,basalt,(_,i)=>!i)
 hipUpper(b,f,l)
 porch(q,l)
 for(let s of sides){
  const u=q.sub(s*3.309,0)
  timber(u,0,2.367,.037,2.872,1.805,.073,walnut)
  sash(u,0,2.367,.081,2.526,1.508,2,cloud,l,1,pewter)
  timber(u,0,1.436,.141,2.883,.103,.159,walnut)
  timber(u,0,3.327,.091,2.961,.116,.187,walnut)
  if(l){
   // Each sash has a shade lowered to a slightly different height.
   for(let j of sides){
    const height=s===1?(j===1?1.116:.731):(j===1?.251:.39)
    u.front(.649*j,3.053-height*.5,.14,1.144,height,tint(oyster,s===1?.714:.85),M.BLINDS)
    timber(u,.649*j,3.053-height,.162,1.145,.032,.045,cloud)
   }
  }
  downspout(q,s*5.218,.037,4.046,walnut,l,.474)
 }
 timber(q,0,3.692,.106,10.866,.177,.245,walnut)
 timber(q,0,3.943,.248,10.941,.126,.534,walnut)
 if(l)for(let i=0;i<=20;i++)timber(q,(i-10)*.531,3.834,.269,.099,.132,.532,shingle)
 for(let t of [north,south]){
  for(let u of [-5.096,-1.667,2.061,5.347])sash(t,u,2.4,.011,2.005,1.536,2,cloud,l,2,pewter)
  timber(t,0,3.768,.097,15.507,.109,.184,walnut)
 }
 for(let s of sides)sash(back,s*3.291,2.274,.027,2.383,1.526,3,cloud,l,3,pewter)
 timber(back,0,1.318,.051,1.134,2.43,.114,walnut)
 sash(back,0,1.95,.121,.86,.883,1,cloud,l,-3,pewter,false)
 sconce(back,.853,2.099,.056,l)
}

function doors(q,l,w,h,paint){
 timber(q,0,.153+h*.5,.038,w,h,.091,graphite)
 const span=w-.133,half=span*.5
 for(let s of sides){
  const u=q.sub(s*half*.5,.086)
  timber(u,0,.164+h*.5,.014,half-.022,h-.046,.031,paint)
  timber(u,s*(half*.5+.072),.168+h*.5,.055,.136,h+.124,.136,walnut)
  if(!l)continue
  for(let j=0;j<4;j++){
   u.front((j-1.5)*half*.22,h-.325,.046,half*.186,.309,pewter,M.WINDOW,[0,0,1,1])
   if(l===2)timber(u,(j-1.5)*half*.22,h-.979,.04,.017,.866,.016,tint(paint,.708))
  }
  for(let y of [.239,h-.578,h-.069])timber(u,0,y,.074,half-.028,.081,.06,tint(paint,1.113))
  u.box(-s*(half*.5-.124),1.011,.103,.057,.219,.082,iron,M.METAL)
 }
 timber(q,0,h+.248,.134,w+.383,.183,.266,walnut)
}
function rearShed(b,row,l,nav){
 if(nav)return
 const [front,south,back,north]=shell(b,50619,l,slate,oyster,roof,.232)
 sash(front,0,1.615,.034,2.459,.642,3,oyster,l,3,pewter)
 sash(north,0,1.426,.037,2.414,.882,3,oyster,l,2,pewter)
 sash(south,-.137,1.46,.024,2.041,.706,2,oyster,l,2,pewter)
 doors(back,l,2.919,1.911,0x717779)
 sconce(back,-1.807,1.821,.01,l)
}
function longGarage(b,row,l,nav){
 if(nav)return
 const [front,south,back,north]=shell(b,50633,l,shingle,walnut,roof,.267)
 doors(back,l,2.813,1.926,0x8f6247)
 for(let t of [south,north])for(let s of sides)sash(t,s*2.546,1.424,.007,1.497,.896,2,oyster,l,2,pewter)
 sash(front,0,1.513,.021,2.209,.906,3,cloud,l,1,pewter)
}
function walkway(f,x,X,z,w,l,brick=false){
 let length=X-x
 f.flat((x+X)*.5,.121,z,length,w,brick?0xa66a4e:0xb4a999,brick?M.BRICKWALK:M.CONCRETE)
 if(!l)return
 if(brick){
  for(let s of sides)f.flat((x+X)*.5,.127,z+s*w*.497,length,.123,0x744837,M.BRICK)
 }else{
  const n=Math.ceil(length/1.389)
  for(let i=1;i<n;i++)f.flat(x+length*i/n,.125,z,.016,w,0x716456,M.MATTE)
 }
}
function gableLot(f,l,nav){
 cedarFence(f.sub(55.864,868.111),23.84,1.762,l,nav,0x764e3f,.093)
 cedarFence(f.sub(54.422,883.098),21.118,1.822,l,nav,0x654632,.207)
 cedarFence(f.sub(43.943,872.7,pi/2),9.132,1.741,l,nav,walnut,.138)
 clipped(f,l,nav,[[67.528,868.717,71.289,868.692,1.812,1.214,0x495f35],
  [68.973,870.107,68.99,873.344,1.087,1.094,lichen],
  [66.591,882.674,72.974,882.774,.721,.686,0x526537]])
 if(nav){
  nav.disc(72.034,879.667,.105)
  return
 }
 walkway(f,69.487,77.772,875.503,1.476,l)
 f.flat(51.575,.114,879.987,2.924,5.118,0x736558,M.GRAVEL)
 f.flat(73.072,.112,875.596,9.232,14.134,0x748344,M.GRASS)
 f.flat(47.98,.117,876.129,7.734,2.739,0x877666,M.GRAVEL)
 if(!l)return
 const r=rng(8806.251)
 gardenTree(f,72.034,879.667,3.419,.903,0xb9a453,378,l,0,true)
 for(let i=0;i<5;i++){
  let x=69.131+r.b(-.154,.28),z=877.374+i*.833
  bush(f,x,.113,z,r.b(.564,.84),r.b(.639,1.013),r.pick(greens),r,l)
 }
 for(let s of sides)for(let i=0;i<5;i++){
  let z=875.503+s*(1.45+.238*i)
  if(i<2)bush(f,69.848,.112,z,.39,.417,lichen,r,l)
  tuft(f,70.51,.114,z,.507,.382,0x758443,r)
 }
 if(l===2){
  for(let i=0;i<6;i++)strapLeaves(f,73.325+i*.629,.115,882.819,.746,.494,0x4e643d,r)
  // Service boxes beside the street edge of the lawn.
  f.box(76.343,.207,870.753,.938,.203,.646,0x868476,M.CONCRETE)
  f.box(76.343,.321,870.755,.956,.037,.663,0x737368,M.CONCRETE)
 }
}
function hipLot(f,l,nav){
 cedarFence(f.sub(43.913,888.773,pi/2),10.944,1.921,l,nav,walnut,.176)
 cedarFence(f.sub(57.732,898.336),8.233,1.77,l,nav,0x6e4833,.163)
 clipped(f,l,nav,[[71.685,884.742,71.66,887.063,.914,1.051,0x555c34],
  [49.227,884.171,49.199,892.205,1.544,.893,0x48542e]])
 if(nav)return
 const walk=889.139
 walkway(f,72.398,77.737,walk,1.634,l,true)
 walkway(f,54.462,77.768,896.574,3.151,l)
 f.flat(74.462,.113,889.146,6.557,11.289,0x6f5946,M.SOIL)
 f.flat(54.373,.116,891.362,3.892,6.25,0x7e7165,M.GRAVEL)
 if(!l)return
 const r=rng(891.591)
 for(let s of sides){
  for(let j=0;j<6;j++){
   const u=73.082+j*.741,v=walk+s*r.b(1.111,1.277)
   if(l===2)strapLeaves(f,u,.118,v,.695,.558,r.pick([0x526638,0x7b8e3f,0x446832]),r)
   else tuft(f,u,.116,v,.536,.339,0x566e36,r)
  }
  for(let i=0;i<16;i++){
   const x=72.295+(i%4)*1.429+r.b(-.271,.189),z=walk+s*(2.085+Math.floor(i/4)*1.041+r.b(-.176,.17))
   if(i%3===1)agave(f,l,x,.117,z,r.b(.298,.445),0x5c7457,r)
   else if(i%2===0)bush(f,x,.118,z,r.b(.428,.687),r.b(.591,.885),r.pick(greens),r,l,i%4===0?0xe3b492:0)
   else tuft(f,x,.121,z,.453,.612,0x748248,r)
  }
 }
}
