// Two older houses retained in the 1978 Webster Wood plan. Cross gables,
// recessed porch and the canted cottage alignment are visible in the
// city inventory and laser sections. All other elevations extrapolated.
import {clippedBed} from './understory.js'
import {Frame,segment} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash,profile,lathe} from './carpentry.js'
import {hipped,downspout,course,transomDoor,sconce} from './woodwork.js'
import {skin,pair,pave,cart,border} from './eastHomeParts.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {boxDoor} from './eastHomeModern.js'
import {specs} from './motors.js'

const h=pi/2,plinth=.115,wall=0xc9b59c,base=0x94816a,walnut=0x735538,cedar=0x62452f
const white=0xf2f1ec,picket=0xb99c7b,iron=0x50382f,red=0xa35d46,ash=0xac9a85
const glass=0x879796,shingle=0x675748,shutter=0x7a664e,loam=0x765841
function character(q,l,x,z,w,H,t,big=false){
 q.box(x,(H+t)/2,z+.056,w+.391,t-H+.361,.113,shutter,M.PLANK,31)
 if(big){
  sash(q,x,(H+t-.616)*.5,z+.123,w,t-H-.573,1,white,l,0,0x738583,false)
  sash(q,x,t-.234,z+.121,w,.449,1,white,l,0,0x56675e,false)
 }else sash(q,x,(H+t)*.5,z+.122,w,t-H,1,white,l,1,glass,false)
 if(l){
  q.box(x,H-.137,z+.091,w+.429,.076,.228,walnut,M.PLANK,31)
  q.box(x,t+.163,z+.105,w+.451,.068,.238,tint(shutter,1.122),M.PLANK,31)
 }
}
function porch664(f,l){
 const R=rng(664),y=1.249
 skin(f,-2.273,6.318,5.031,2.574,.112,y,base,M.CLAP)
 f.box(-2.335,y-.081,6.21,5.114,.186,3.082,shutter,M.PLANK)
 f.box(-2.379,y-.11,7.737,4.989,.149,.121,cedar,M.PLANK)
 skin(f,-3.084,7.573,3.491,.237,y,1.96,wall,M.CLAP)
 skin(f,-4.712,6.509,.194,2.055,y,1.973,wall,M.CLAP)
 for(let x of [-4.698,-1.491]){
  const p=f.sub(x,7.537)
  lathe(p,0,0,1.958,1.871,.113,picket,l)
  p.box(0,2.022,0,.277,.112,.261,walnut,M.PLANK)
  p.box(0,3.751,0,.339,.149,.374,picket,M.PLANK)
 }
 f.box(-3.055,1.985,7.568,3.614,.108,.292,walnut,M.PLANK)
 f.box(-4.693,1.985,6.558,.288,.108,2.313,walnut,M.PLANK)
 skin(f,-2.354,7.49,5.001,.291,3.817,4.977,wall,M.CLAP)
 skin(f,-4.699,6.29,.281,2.368,3.811,4.97,wall,M.CLAP)
 f.box(-2.346,3.804,7.496,5.056,.086,.346,base,M.PLANK)
 f.box(-2.234,3.938,6.276,5.031,.181,2.485,0xb79e7c,M.PLANK)
 transomDoor(f.sub(-.718,0),5.193,y,0x644433,0x74523e,l,2)
 sconce(f,.008,3.016,5.216,l)
 sash(f,-2.921,2.485,5.202,1.593,1.665,2,cedar,l,-2,0x96a2a6)
 if(l){
  course(f,-2.337,7.644,4.949,3.832,4.872,wall,l,.118)
  f.box(-1.496,2.486,5.299,.432,.161,.072,0x3b3129,M.PLANK)
  sign(f,-1.496,2.492,5.342,.316,.086,'664',white,'Sans',716,114)
  for(let x of [-4.214,-3.838])pots(f,x,6.185,R,l,.893,0xe88c6b,y+.011)
 }
 if(l===2){
  // Hammock slung from the porch posts, just behind the clapboard rail.
  const A=i=>[-4.61+i*.249,2.577-.578*Math.sin(pi*i/12),7.235]
  for(let i=0;i<12;i++){
   const [x,v,z]=A(i),[X,V,Z]=A(i+1)
   const d=.347*Math.sin(pi*i/12),D=.347*Math.sin(pi*(i+1)/12)
   const tones=[0xc18051,0xe3c798,0x625849,0xd2b387,0xc9beab]
   for(let j=0;j<5;j++){
    let a=(j-2)/2.51,b=(j-1)/2.51
    f.b.quad(f.p(x,v+d*a*a,z+d*a),f.p(X,V+D*a*a,Z+D*a),f.p(X,V+D*b*b,Z+D*b),f.p(x,v+d*b*b,z+d*b),tones[j],M.FABRIC,[0,.64,.714])
   }
   f.pipe([x,v+.631*d,z+d],[X,V+.631*D,Z+D],.012,0x644837,M.FABRIC,.012,5)
  }
  for(let [x,w] of [[-1.771,.118],[-2.046,.162],[-2.368,.097]]){
   f.ball(x,2.023+w*.805,7.577,w,0xbd682e,M.SHAKE,w*.85,w,7)
   f.pole(x,7.569,2.029+w*1.57,.058,.021,0x686333,M.BARK,.017,5)
  }
 }
 // Brick cheek walls on either side of the stair with a narrow black rail.
 const q=f.sub(-.55,7.758),rise=(y-.123)/7,step=.304
 for(let j=0;j<7;j++){
  const v=y-j*rise
  q.box(0,(v+.098)/2,(j+.492)*step,1.802,v-.098,step+.036,red,M.BRICK)
  q.box(0,v-.027,(j+.546)*step,1.728,.063,step+.066,0xa96250,M.BRICK)
  if(l===2)for(let m=-3;m<=3;m++)q.box(m*.211,v+.006,(j+.511)*step,.011,.013,step+.044,0xce9984,M.CONCRETE,31)
 }
 for(let s of pair){
  q.box(.943*s,.759,.428,.243,1.311,.859,red,M.BRICK)
  q.box(.943*s,.526,1.247,.24,.862,.832,red,M.BRICK)
  q.box(.949*s,1.379,.407,.294,.106,.927,0xae6a52,M.BRICK)
  q.box(.951*s,.957,1.236,.298,.101,.884,0xae6751,M.BRICK)
  if(l){
   q.pipe([.917*s,2.092,-.077],[.917*s,1.045,2.274],.039,iron,M.METAL,.039,8)
   for(let [z,top] of [[.156,1.988],[1.316,1.477],[2.101,1.121]]){
    q.pole(.917*s,z,.157,top-.157,.033,iron,M.METAL,.033,7)
   }
  }
 }
}
function bentBay664(f,l){
 // The central picture window sits ahead of its two angled sashes.
 const q=f.sub(2.537,8.223),Z=1.106,half=.947,W=2.31
 for(let s of pair){
  const [x,,z]=q.p(s*half,0,0),[X,,D]=q.p(s*W,0,-Z)
  const p=s>0?segment(q.b,x,z,X,D):segment(q.b,X,D,x,z)
  p.box(0,2.442,-.091,p.len+.067,4.668,.209,wall,M.CLAP)
  p.box(0,.609,-.023,p.len+.073,.979,.151,base,M.CLAP)
  p.box(0,1.233,.054,p.len+.136,.122,.176,walnut,M.PLANK)
  character(p,l,0,.024,.653,1.894,3.608)
  if(l)course(p,0,.014,p.len-.065,1.335,4.672,wall,l,.112)
 }
 skin(q,0,-.392,half*2,.81,.113,4.779,wall,M.CLAP)
 q.box(0,.616,.026,half*2+.028,1.001,.121,base,M.CLAP)
 q.box(0,1.236,.029,half*2+.131,.134,.214,walnut,M.PLANK)
 character(q,l,0,.037,1.447,1.896,3.615,true)
 for(let u of [-.857,.857])if(l){
  q.beam([u,1.238,.063],[u,.734,-.057],.177,.157,cedar,M.PLANK)
 }
 q.box(0,4.514,-.513,3.275,.441,1.181,wall,M.CLAP)
 q.box(0,4.704,-.436,4.493,.134,.928,picket,M.PLANK)
}
function crowns664(q,l){
 hipped(q.sub(0,-.003),10.556,15.683,4.994,7.526,shingle,cedar,l,.181,M.ROOF)
 // The short east-west saddle crosses the long ridge under the trees.
 profile(q.sub(-4.914,.11,h),[[-4.116,5.026],[0,7.299],[4.095,5.026]],9.873,shingle,wall,cedar,l,M.CLAP,M.ROOF,.285)
 const a=q.sub(2.263,8.346)
 skin(a,0,-1.14,5.347,2.381,4.612,5.021,wall,M.CLAP)
 profile(a,[[-2.708,4.994],[0,6.716],[2.692,4.994]],5.806,shingle,wall,cedar,l,M.CLAP,M.ROOF,.196)
 a.box(0,4.803,.079,5.508,.203,.211,walnut,M.PLANK)
 a.box(0,4.711,.073,5.437,.054,.178,cedar,M.PLANK)
 a.box(0,5.014,.128,5.551,.181,.186,cedar,M.PLANK)
 for(let x of [-2.127,-1.659,1.723,2.147])a.beam([x,4.73,.119],[x,4.358,-.252],.139,.139,cedar,M.PLANK)
 character(a,l,0,.019,.779,5.328,5.94)
 const b=q.sub(-1.607,6.947)
 skin(b,0,-1.422,1.942,2.887,5.159,6.395,wall,M.CLAP)
 character(b,l,0,.044,1.172,5.332,6.228)
 b.box(0,6.491,-1.318,2.377,.182,3.27,shingle,M.ROOF)
 b.box(0,6.397,.259,2.503,.124,.161,cedar,M.PLANK)
 for(let s of pair)b.box(.954*s,5.789,.054,.114,1.224,.143,cedar,M.PLANK)
}
function channing664(b,r,l,nav){
 const q=new Frame(b,792.844,586.351,pi-.012)
 if(nav){
  nav.rect(q,-.554,8.734,2.125,2.317,.092)
  nav.rect(q,2.553,8.112,3.414,.342,.044)
  return
 }
 skin(q,0,-.939,9.738,12.269,.112,4.944,wall,M.CLAP)
 skin(q,0,-.964,9.795,12.274,.096,1.163,base,M.CLAP)
 skin(q,2.527,6.098,4.669,2.139,.106,4.947,wall,M.CLAP)
 skin(q,-1.368,-7.704,5.189,2.086,.091,3.167,wall,M.CLAP)
 q.beam([-1.368,3.362,-8.968],[-1.368,4.739,-6.104],.18,5.786,shingle,M.ROOF)
 for(let s of pair){
  const p=q.sub(4.869*s,-.678,-s*h)
  const width=12.228
  for(let x of [s*(-5.162),s*(-3.227),s*.06,s*3.192]){
   character(p,l,x,.002,1.012,1.93,3.579)
  }
  if(l)course(p,0,.003,width-.188,1.168,4.873,wall,l,.122)
  downspout(p,-6.196*s,.028,4.988,walnut,l,.364)
  character(q.sub(0,-7.073,pi),l,-3.051*s,.018,.789,1.939,3.577)
  sash(p,-.788*s,5.887,.111,.927,.937,1,white,l,1)
 }
 const rear=q.sub(-.449,-8.749,pi)
 boxDoor(rear.sub(0,.021,0,.169),l,cedar,true)
 sash(rear,2.165,1.741,.012,1.033,1.354,1,white,l,1)
 crowns664(q,l)
 bentBay664(q,l)
 porch664(q,l)
 pave(q.sub(-.534,9.853),1.732,4.554,.143,0xbcb4a7,M.CONCRETE,4)
 border(q.sub(2.936,9.381),l,3.176,1.284,1.716,0x4f662d,0,6648,true)
 border(q.sub(-3.351,8.252),l,2.667,.945,.719,0x57623c,0x875135,6647)
 border(q.sub(5.719,3.461,h),l,10.233,1.273,1.056,0x465c2e,0,6649)
 if(l){
  const R=rng(664)
  for(let i=0;i<15;i++){
   const x=R.b(-4.577,-1.763)
   tuft(q,x,.132,R.b(9.088,9.968),.347,.394,R.pick([0x768346,0x536538,0x919844]),R)
  }
  gardenTree(q,3.763,10.303,3.738,1.415,0x435c2e,664,l)
 }
}


const chalk=0xf0e7cf,cream=0xe1dfcf,slate=0x807664,green=0x3f532d,lead=0x70685e
function lattice(q,l,x,w,n=3){
 q.box(x,1.518,.044,w+.332,1.568,.106,0xd1cbb5,M.STUCCO)
 sash(q,x,1.521,.12,w,1.356,n,white,l,-3,0x72838a)
 if(l){
  q.box(x,.723,.128,w+.345,.109,.309,slate,M.STONE)
  q.box(x,.784,.158,w+.359,.057,.313,cream,M.STONE)
  for(let i=1;i<4;i++)q.front(x,.847+i*.334,.214,w-.038,.031,white)
  for(let s of pair){
   q.box(x+(w/2+.111)*s,1.527,.112,.069,1.484,.151,cream,M.PLANK)
  }
 }
}
function ivyRow(q,l,w,d,h,R){
 // Flat-topped, clipped privet hedges stepped down beside the entrance.
 q.flat(0,.13,0,w+.285,d+.236,loam,M.SOIL)
 if(q.b.growth)return clippedBed(q,0,0,w,h,green,l,d,940,.13)
 q.box(0,.127+h/2,0,w,h,d,tint(green,.798),M.MOSS,31)
 if(!l)return
 const count=Math.ceil(w/.557)
 for(let i=0;i<count;i++){
  let x=(i+.5-count/2)*w/count
  bush(q,x,h-.606,.107,.496,.74,tint(green,R.b(.91,1.26)),R,l)
  if(l===2)bush(q,x,h-.848,-.025,.498,.736,tint(green,R.b(.913,1.041)),R,1)
 }
}
function casement940(q,l,R){
 const g=q.sub(2.458,2.313)
 transomDoor(g,.026,.213,0x463928,lead,l,3)
 sconce(g,-.839,1.891,.088,l)
 g.box(0,.186,.971,2.416,.103,2.153,red,M.BRICK)
 g.box(0,2.375,.388,2.521,.138,1.027,cream,M.STUCCO)
 g.box(0,2.482,.389,2.692,.096,1.176,slate,M.ROOF)
 for(let s of pair){
  g.box(1.166*s,1.296,.329,.272,2.319,.704,cream,M.STUCCO)
  g.box(1.166*s,2.245,.318,.36,.137,.765,cream,M.STUCCO)
 }
 if(l){
  g.box(.834,1.867,.154,.479,.162,.052,0x352f24,M.METAL)
  sign(g,.834,1.865,.184,.301,.091,'940',cream,'Sans',662,48)
  pots(g,-.829,1.264,R,l,.841,0xe7b161,.25)
 }
 ivyRow(q.sub(-1.96,3.016),l,4.586,.991,1.357,R)
 ivyRow(q.sub(.823,3.294),l,.791,.749,1.009,R)
}
export const woodHouseCar=[[829.504,644.672,-.169,5,0x3f4753,.149]]
function middlefield940(b,r,l,nav){
 const p=new Frame(b,0,0)
 const q=p.sub(826.619,639.227,-.503),R=rng(940)
 if(nav){
  const [[x,z,a,t]]=woodHouseCar,[L,W]=specs[t]
  nav.rect(p.sub(x,z,a),0,0,L-.119,W-.063,.069)
  nav.rect(q,-1.955,3.032,4.584,.996,.074)
  nav.rect(q,.821,3.293,.79,.744,.067)
  return
 }
 skin(q,0,0,13.631,4.653,.107,2.556,chalk,M.STUCCO)
 skin(p,820.927,642.789,4.38,4.623,.102,2.543,chalk,M.STUCCO)
 skin(p,833.124,636.996,6.563,4.256,.103,2.534,chalk,M.STUCCO)
 hipped(q,16.135,5.154,2.436,4.874,slate,lead,l,.216)
 hipped(p.sub(820.918,642.782),4.966,5.121,2.413,4.813,slate,lead,l,.143)
 hipped(p.sub(833.559,636.981),7.248,4.859,2.411,4.692,slate,lead,l,.132)
 for(let s of pair){
  q.box(0,.277,2.318*s,13.611,.316,.11,0xcfc6af,M.STUCCO)
  if(l)for(let x of [-3.389,-1.266,.512,4.553]){
   q.box(x,.322,2.367*s,.463,.153,.033,0x62574a,M.METAL)
   for(let u of [-.051,0,.051])q.box(x,.323+u,2.398*s,.467,.013,.044,lead,M.METAL,31)
  }
 }
 lattice(q.sub(0,2.326),l,-2.157,3.26,4)
 lattice(q.sub(0,2.326),l,.571,.979,1)
 lattice(q.sub(0,2.326),l,4.964,1.409,2)
 const rear=q.sub(0,-2.326,pi)
 for(let x of [-4.629,-2.017,.71,3.563])lattice(rear,l,x,1.461,2)
 casement940(q,l,R)
 const road=p.sub(836.408,636.985,-h)
 lattice(road,l,-.037,1.892,2)
 lattice(p.sub(834.82,639.127),l,0,1.282,2)
 lattice(p.sub(833.55,634.868,pi),l,0,2.653,3)
 lattice(p.sub(820.956,645.107),l,0,2.547,3)
 const end=p.sub(818.741,642.784,h)
 lattice(end,l,-.834,1.448,2)
 boxDoor(end.sub(.851,.027,0,.184),l,lead,true)
 for(let s of pair){
  downspout(road,1.798*s,0,2.457,lead,l,.266)
  downspout(end,1.983*s,.021,2.443,lead,l,.238)
 }
 if(l){
  // Staggered roof courses on the old cottage point along its skew ridge.
  for(let i=1;i<9;i++){
   const y=2.456+2.42*i/9,z=2.559*(1-i/9)
   for(let s of pair)q.box(0,y,z*s,16.117-5.106*i/9,.04,.063,tint(slate,1.091),M.ROOF,31)
  }
 }
 // Short apron between the old chapel wall and Middlefield. The dark
 // automobile is a parked silhouette in the orthophoto, type inferred.
 p.flat(834.364,.14,644.626,17.266,3.576,0x777167,M.ROAD)
 p.flat(830.686,.142,644.479,8.49,3.721,0x817b70,M.ROAD)
 p.flat(831.751,.143,642.82,2.169,3.363,ash,M.CONCRETE)
 pave(road.sub(-.747,.005),1.187,6.483,.141,0xb5aa94,M.AGGREGATE,5)
 border(p.sub(839.415,640.908,-.078),l,6.676,2.245,.841,0x577039,0,9407)
 border(p.sub(836.71,634.127,-.184),l,6.501,1.226,.741,0x697c44,0xdaa656,9409)
 if(l){
  for(let i=0;i<13;i++)tuft(p,R.b(834.183,841.776),.123,R.b(640.807,642.447),.492,.504,R.pick([0x848b3a,0x566a31,0x59673e]),R)
 }
}
function sharedUtility(b,r,l,nav){
 if(nav)return
 const q=new Frame(b,804.647,644.31,pi+.016)
 const siding=0x9e7855
 skin(q,0,0,5.713,7.51,.113,2.692,siding,M.CLAP)
 hipped(q,6.363,8.149,2.598,4.621,shingle,cedar,l,.182)
 boxDoor(q.sub(-1.042,3.756,0,.169),l,cedar,true)
 sash(q,1.226,1.603,3.762,1.232,1.053,2,white,l,1)
 sconce(q,-1.876,1.941,3.781,l)
 for(let s of pair){
  const side=q.sub(2.857*s,0,-s*h)
  for(let x of [-1.644,1.735])sash(side,x,1.841,.019,1.294,.706,2,cream,l,0)
  downspout(q,2.685*s,3.756,2.673,cedar,l,.333)
 }
 if(l){
  q.box(0,.153,4.771,5.931,.076,2.163,0xb2a489,M.AGGREGATE)
  q.box(1.681,1.953,3.82,.141,.153,.241,lead,M.METAL)
  cart(q.sub(-3.584,1.438,h),l,0x405747)
  cart(q.sub(-3.536,.487,h),l,0x47677a)
 }
}
export const woodHeritage={56080:channing664,56171:middlefield940,56170:sharedUtility}
export function installWoodHeritage(data){
 data.t.push([835.092,641.684,1,6.048,2.162,.264,3,0,[1,19,-6,3,-13,4,9]])
 for(let id of [56080,56171,56170]){
  const r=data.b.find(r=>r[0]===id)
  if(!r)continue
  if(r[11])r[11][2]=null
  if(id===56080){
   const q=new Frame(null,792.844,586.351,pi-.012)
   r[4]=[[-4.792,7.676],[.235,7.676],[.323,7.109],[1.608,8.228],[3.473,8.228],[4.857,7.116],[4.857,-7.077],[1.223,-7.077],[1.223,-8.752],[-3.994,-8.752],[-3.994,-7.077],[-4.856,-7.077]].flatMap(([u,v])=>{
    const [x,,z]=q.p(u,0,v)
    return [x,z]
   })
   r[5]=r[6]=0;r[7]=[]
  }
 }
}
