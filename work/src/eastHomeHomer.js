// Homer Avenue, opposite the Lucy house. The two roofs cut across one
// another at 469, and 505 has the long side gable and a small central dormer.
import {Frame,unit} from './mesh.js'
import {M,pi,sin,cos,max,min,round,tint,rng} from './palette.js'
import {lathe,sash,profile,spindles,skirt} from './carpentry.js'
import {course,downspout,sconce,hipped,dormer} from './woodwork.js'
import {sign} from './atlas.js'
import {grille} from './eastMasonry.js'
import {timberDoor,casement} from './eastHeritage.js'
import {bush,gardenTree,tuft,pots} from './garden.js'
import {drive} from './eastHomeModern.js'
import {skin,pair,molding,border,chimney,landing,curbGate,sashCap,dentils,pave} from './eastHomeParts.js'
const h=pi*.5,roof=0x71695a,edge=0x654634,charcoal=0x483a2b,ivory=0xfff7de
const chalk=0xece7d8,patina=0x566750,linen=0xf3e9ce,plank=0x884933
const earth=0x7f653e,beige=0xb8a081
export function railFence(q,l,w,c,height=.681,split=1.935,rails=2){
 const n=Math.max(1,round(w/split))
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,.122+height*.51,0,.104,height+.079,.104,c,M.PLANK,31)
  if(l===2)q.box(x,.168+height,0,.118,.051,.122,tint(c,1.118),M.PLANK)
 }
 for(let j=0;j<rails;j++)q.box(0,.164+height*(j+1)/(rails+.35),.055,w+.067,.089,.069,tint(c,1.034),M.PLANK)
}
function woodSteps(q,l,w,v,n,c){
 const rise=(v-.126)/n,d=.293
 for(let j=0;j<n;j++){
  const y=v-rise*j
  q.box(0,y*.5,d*(j+.5),w,y,d,tint(c,.864),M.PLANK)
  q.box(0,y-.036,d*(j+.5)+.021,w+.049,.062,d+.061,tint(c,1.13),M.PLANK)
  if(l===2)for(let s of pair){
   let x=w*s*.394
   q.pole(x,d*(j+.5)+.061,y-.011,.019,.006,0x302a24,M.METAL,.006,4)
  }
 }
 for(let s of pair){
  let x=w*.509*s
  q.box(x,.573,n*d-.178,.163,.924,.164,c,M.PLANK)
  q.box(x,1.063,n*d-.178,.209,.096,.188,tint(c,1.177),M.PLANK)
  q.box(x,v+.453,0,.161,1.019,.154,c,M.PLANK)
  q.beam([x,1.078,n*d-.136],[x,v+.921,0],.123,.139,c,M.PLANK)
  if(l)for(let j=0;j<n*2;j++)q.box(x,v+.39-rise*j/2,.071+j*d/2,.053,.782,.054,c,M.PLANK)
 }
}
function collar(f,l,x,y,w,d,t){
 for(let [v,j,p] of [[-.099,.068,.066],[0,.138,.03],[.086,.076,.112]]){
  if(l||!v)f.box(x,y+v,0,w+p,j,d+p,t,M.PLANK)
 }
}
export function craftsman469(b,r,l,nav){
 const f=new Frame(b,471.371,410.455,.02499479)
 const heather=0xc2ad8d,leather=0x935638,stone=0x92664b,window=0xe2e6d7
 if(nav){
  nav.rect(f,3.628,.779,2.919,1.927,.068)
  nav.rect(f,-2.128,2.933,6.131,.184,.078)
  nav.rect(f,-2.437,.538,4.291,.911,.08)
  nav.rect(f,6.157,.112,.138,7.638,.077)
  return
 }
 // A flush two-storey front occupying a cross-gabled attic. The broad
 // eave along the ground floor curves clear of the inset porch.
 skin(f,-1.606,-6.505,7.584,12.99,.799,3.472,heather,M.STUCCO)
 skin(f,3.777,-8.474,3.256,14.491,.803,3.477,heather,M.STUCCO)
 skin(f,1.931,-14.325,4.271,2.776,.126,3.712,heather,M.STUCCO)
 skin(f,0,-6.495,10.794,12.955,0,.941,stone,M.BRICK)
 skin(f,3.729,-.701,3.394,1.469,.811,.991,plank,M.PLANK)
 // High central ridge measured at the back. The kitchen wing continues
 // under the shallower right-hand roof line.
 skin(f,0,-7.671,10.798,10.585,3.419,4.451,leather,M.SHAKE)
 profile(f.sub(0,-2.33),[[-5.732,4.336],[0,7.635],[5.732,4.336]],10.641,roof,leather,edge,l,M.SHAKE,M.ROOF,.631)
 const rear=f.sub(0,-13.011,pi)
 skin(f,2.577,-14.318,5.595,2.955,3.354,5.716,leather,M.SHAKE)
 hipped(f.sub(2.609,-13.077),6.223,6.031,5.717,6.733,roof,charcoal,l,.336)
 // A cross gable on the neighboring garden side and a broad shed dormer east.
 const left=f.sub(-5.399,-8.194,h),right=f.sub(5.401,-8.923,-h)
 profile(left,[[-3.053,4.453],[0,6.842],[3.052,4.453]],5.317,roof,leather,edge,l,M.SHAKE,M.ROOF,.45)
 sash(left,0,5.118,.021,2.29,1.277,2,window,l,3)
 skin(right,0,-1.362,4.982,2.773,3.452,5.911,leather,M.SHAKE)
 skirt(right,0,5.707,5.939,.419,-3.647,.932,roof,edge,l)
 for(let u of [-1.017,1.017])sash(right,u,4.981,.042,1.707,1.298,2,window,l,3)
 // The apron is a single roof plane in front of the attic windows.
 skirt(f,0,11.579,3.251,.646,-2.441,.804,roof,edge,l)
 f.box(0,3.203,-.926,11.273,.172,3.108,0x907456,M.PLANK)
 f.box(0,3.058,.119,10.979,.211,.282,edge,M.PLANK)
 f.box(0,3.287,.621,11.604,.089,.106,0x514233,M.METAL)
 for(let s of pair){
  const e=f.sub(5.396*s,-2.358,-h*s)
  e.box(5.515*s,4.296,.108,11.576,.166,.33,edge,M.PLANK)
  downspout(f,s*5.256,.114,3.286,0x594535,l,.437)
  if(l)for(let j=0;j<16;j++)e.box(s*(j*.719-.148),4.121,.226,.086,.149,.514,tint(edge,1.183),M.PLANK)
  const u=1.483*s
  sash(f,u,5.217,-2.311,2.155,1.778,2,window,l,3)
  molding(f,l,u,4.236,-2.213,2.446,edge)
  if(l)f.box(u,6.202,-2.214,2.373,.121,.138,edge,M.PLANK)
 }
 if(l)for(let j=0;j<19;j++)f.box(-5.362+j*.595,3.084,.299,.105,.16,.435,0x624a38,M.PLANK)
 // A narrow oriel and a pair of long double-hungs to the left of the porch.
 const bay=f.sub(-2.203,.376)
 skin(bay,0,-.218,2.731,.454,.755,3.166,heather,M.STUCCO)
 skin(bay,0,-.206,2.812,.466,.072,1.049,0x814d33,M.BRICK)
 molding(bay,l,0,1.124,.038,2.854,stone)
 for(let u of [-.907,0,.907])sash(bay,u,2.122,.033,.744,1.716,1,window,l,1)
 for(let [x,w,n] of [[-4.698,1.012,1],[.177,.991,1]])sash(f,x,2.132,0,w,1.79,n,window,l,2)
 // A shadowed, double-width entry at the right end. Cedar boards and
 // treads are a richer oxide red than the field of split attic shakes.
 const porch=f.sub(3.568,.027)
 f.box(1.871,2.199,0,.459,2.086,.393,leather,M.PLANK)
 collar(f,l,1.871,2.936,.446,.461,stone)
 f.box(5.081,2.067,-.017,.386,2.112,.417,0xbc9770,M.PLANK)
 collar(f,l,5.081,2.897,.379,.422,stone)
 for(let x of [-1.499,1.531])porch.box(x,1.491,-.658,.144,.931,1.291,plank,M.PLANK)
 timberDoor(porch.sub(-.274,-1.212),l,1.124,.999,3.085,0x573d30,0xc1a07b,'469',.517)
 sconce(porch,.696,2.504,-1.158,l)
 woodSteps(porch,l,2.727,1.028,5,0x9d4c34)
 pave(porch.sub(0,1.452),2.978,2.671,.145,0xaf9e84,M.CONCRETE)
 for(let side of [left,right]){
  const s=side===left?-1:1
  for(let u of s<0?[-2.797,.298,3.419,6.073]:[-5.932,-3.347,.136,3.718]){
   sash(side,u,2.216,.018,1.824,1.516,2,window,l,2)
   grille(side,u,.551,.022,.471,.271,0x5d4732,l)
  }
 }
 for(let x of [1.647,3.583])sash(rear,x,2.289,.031,1.412,1.277,2,window,l,1)
 timberDoor(rear.sub(-3.887,2.758),l,.945,.866,2.976,patina,linen)
 landing(rear.sub(-3.875,2.871),l,1.322,1.534,.849,5)
 // Open rail fence, a small Japanese maple and two flower boxes.
 railFence(f.sub(-2.143,2.936),l,6.084,0x90704c,.539,1.99)
 railFence(f.sub(-5.163,2.204,h),l,1.423,0x8a714d,.547)
 curbGate(f.sub(5.993,-.381),l,1.197,1.783,edge)
 if(!l)return
 border(f.sub(-2.382,1.137),l,5.151,1.147,.743,0x596733,0xc76241,4691)
 border(f.sub(.841,2.566),l,1.828,.887,.644,0x63703f,0xe1a17a,4692)
 gardenTree(f,-4.162,2.324,2.478,1.484,0xb46438,4693,l)
 gardenTree(f,5.474,-.281,3.123,1.047,0x6d772d,4694,l)
 const R=rng(469)
 for(let s of pair)pots(porch,1.821*s,1.651,R,l,1,0xe28c69)
}


// Paired scrolls, a turned neck and a stepped square abacus. The capitals
// are still visible above the porch wall at the corner of Cowper.
export function ionic(q,l,x,z,b,h,r,c){
 lathe(q,x,z,b,h,r,c,l)
 if(!l)return
 const f=q.sub(x,z,0,b+h)
 f.box(0,-.059,0,2.886*r,.123,2.886*r,c,M.PLANK)
 f.box(0,-.143,0,2.649*r,.047,2.664*r,tint(c,.861),M.PLANK)
 for(let s of pair){
  const v=f.sub(0,0,s<0?pi:0)
  for(let side of pair){
   const a=r*1.062*side,y=-r*1.155
   v.disk(a,y,r*1.156,r*.696,r*.696,tint(c,.812),M.PLANK,9)
   v.ring(a,y,r*1.174,r*.481,r*.481,.178*r,c,M.PLANK,11,0,2*pi)
   v.disk(a,y,r*1.194,.216*r,.216*r,c,M.PLANK,7)
   if(l===2){
    v.box(a,y,0,.962*r,.978*r,2.211*r,tint(c,.87),M.PLANK)
    v.ring(a,y,r*1.193,r*.254,r*.254,.108*r,c,M.PLANK,10,-.671,3.961)
   }
  }
 }
}
function crown(q,l,x,z,w,y,t,base=ivory){
 const f=q.sub(x,z)
 molding(f,l,0,y,.081,w,base)
 dentils(f,l,0,y-.145,.139,w-.159,base,.131)
 for(let s of pair){
  f.box(s*w/2,y-.069,.093,.121,.203,.162,base,M.PLANK)
  if(l){
   f.disk(s*w/2,y-.147,.189,.067,.071,tint(base,.827),M.PLANK,12)
   f.disk(s*w/2,y-.145,.193,.034,.038,base,M.PLANK,9)
  }
  f.beam([s*w*.546,y+.053,.16],[0,t,.16],.076,.212,base,M.PLANK)
  f.beam([s*w*.553,y+.106,.179],[0,t+.049,.179],.035,.272,tint(base,1.088),M.PLANK)
 }
 f.b.tri(f.p(0,t,.076),f.p(-w/2,y,.076),f.p(w/2,y,.076),tint(base,.916),M.PLANK)
}


export function homer505(b,r,l,nav){
 const f=new Frame(b,527.06,411.1,-.03433109654)
 const ship=0x799294,blue=0x839c9b,shade=0x4d6464,terracotta=0xa65e40
 const slate=0x797671,seal=0x474539,white=0xfff5d8,base=.941
 if(nav){
  nav.rect(f,5.514,.887,2.334,1.966,.078)
  nav.rect(f,14.507,.379,3.341,.787,.056)
  nav.rect(f,-.611,-7.954,1.617,1.852,.043)
  nav.rect(f,18.199,-.641,1.456,.131,.043)
  nav.rect(f,8.611,1.373,2.568,1.277,.082)
  return
 }
 const d=11.467,w=17.457
 skin(f,8.727,-5.754,w,d,.021,base,0x788985,M.CLAP)
 skin(f,12.138,-5.757,10.654,d,base,3.981,ship,M.CLAP)
 skin(f,3.453,-6.939,6.961,9.06,base,3.991,blue,M.CLAP)
 skin(f,18.326,-8.478,1.719,5.936,0,3.773,blue,M.CLAP)
 // Primary ridge runs parallel to Homer. The porch gable and two
 // hipped dormers interrupt it on either side.
 const west=f.sub(.016,-6.123,h),east=f.sub(w,-6.123,-h)
 profile(west,[[-5.875,3.967],[-.144,6.813],[6.621,3.967]],w,slate,terracotta,white,l,M.SHAKE,M.ROOF,.811)
 hipped(f.sub(18.211,-8.444),3.261,6.901,3.846,4.757,slate,white,l,.496)
 profile(f.sub(3.509,.195),[[-4.111,3.895],[0,5.978],[4.117,3.895]],4.998,slate,terracotta,white,l,M.SHAKE,M.ROOF,.517)
 let front=f.sub(0,-.024)
 // The eave fascia is deep and white, with a denticulated lower edge
 // and gable returns.
 for(let [x,z,w] of [[3.552,.393,8.031],[12.779,.268,10.66],[8.692,-11.724,18.666]]){
  const q=f.sub(x,z,z<0?pi:0)
  q.box(0,3.859,-.144,w,.243,.502,white,M.PLANK)
  q.box(0,3.691,-.159,w,.104,.368,tint(white,.889),M.PLANK)
  q.box(0,3.599,-.159,w,.104,.449,white,M.PLANK)
  q.box(0,3.934,.113,w+.097,.09,.158,0xc4bfaa,M.METAL)
  dentils(q,l,0,3.702,.014,w-.415,white,.149)
 }
 for(let s of pair){
  const q=f.sub(3.513,.244)
  q.beam([4.137*s,3.817,.379],[0,5.943,.379],.133,.296,tint(white,.904),M.PLANK)
  q.beam([4.126*s,3.897,.515],[0,5.985,.515],.064,.184,white,M.PLANK)
  q.box(3.611*s,3.704,.153,.804,.166,.706,white,M.PLANK)
 }
 casement(f,l,3.503,4.239,4.94,2.132,4,2,white,0,.224)
 crown(f,l,3.508,.259,2.341,5.094,5.381,white)
 for(let q of [west,east]){
  sashCap(q,l,.013,.029,4.393,5.681,2.31,3,white,3)
  crown(q,l,.012,.067,2.556,5.844,6.214,white)
  molding(q,l,0,3.793,.01,11.866,white)
 }
 const frontDorm=f.sub(11.158,-2.221)
 skin(frontDorm,0,-1.196,3.164,2.411,4.575,5.581,terracotta,M.SHAKE)
 casement(frontDorm,l,0,4.708,5.414,2.741,4,2,white,0,.017)
 hipped(frontDorm.sub(0,-1.091),3.777,3.028,5.643,6.437,slate,white,l,.218)
 molding(frontDorm,l,0,5.584,.121,3.441,white)
 dormer(f.sub(7.311,-9.143,pi),3.052,.145,4.657,5.812,white,terracotta,slate,l,3)
 chimney(f.sub(9.234,-5.63),l,.775,.615,4.143,7.487,0xa85e47)
 chimney(f.sub(2.696,-5.691),l,.645,.631,4.245,7.154,0x977262)
 // Low plinth, full-width porch and long spindles below the Ionic columns.
 const porch=f.sub(3.449,0)
 porch.box(0,base-.017,-1.143,6.996,.197,2.751,white,M.PLANK)
 porch.box(0,.644,-.045,6.819,.614,.155,tint(blue,.746),M.CLAP)
 porch.box(0,.209,-.035,6.877,.121,.128,seal,M.METAL)
 porch.box(0,3.456,-1.046,7.024,.178,2.938,0xd3d4c5,M.CLAP)
 for(let u of [.242,2.236,4.437,6.693]){
  ionic(f,l,u,.082,base,2.516,.155,white)
  f.box(u,.529,.099,.452,.846,.434,0xb4c0b3,M.CLAP)
  f.box(u,.952,.103,.501,.101,.462,white,M.PLANK)
  if(u<4.3)spindles(f,u+1.026,.106,base+.049,1.883,.756,white,l)
 }
 spindles(west,5.001,.124,base+.046,2.111,.739,white,l)
 f.box(3.473,3.497,.081,6.954,.213,.297,white,M.PLANK)
 f.box(.069,3.551,-1.197,.316,.231,2.855,white,M.PLANK)
 const inset=f.sub(0,-2.385)
 for(let u of [.172,6.638])ionic(inset,l,u,.063,base,2.481,.139,white)
 timberDoor(inset.sub(5.441,.032),l,1.136,base+.056,3.172,0x643b30,white,'505',.683)
 crown(inset,l,5.436,.111,1.528,3.284,3.486,white)
 sconce(inset,4.443,2.967,.053,l)
 sashCap(inset,l,2.266,.046,1.204,3.252,3.079,3,white,3)
 landing(f.sub(5.553,.165),l,2.011,1.771,1.022,6,0x999684,0x524936)
 pave(f.sub(5.539,1.927),1.927,2.441,.147,0xbab6a3,M.CONCRETE)
 for(let u of [4.502,6.581]){
  f.box(u,.635,1.061,.187,.896,1.924,ship,M.CLAP)
  f.box(u,1.127,1.008,.291,.133,2.134,white,M.PLANK)
  f.box(u,.719,1.941,.377,.986,.316,blue,M.CLAP)
  f.box(u,1.214,1.944,.469,.126,.422,white,M.PLANK)
 }
 // The window frames stand well proud of the siding. One narrow vertical
 // pane and one high horizontal light separate the porch and main bay.
 const right=f.sub(12.161,-.024)
 course(right,0,0,10.58,.226,3.59,ship,l,.152)
 molding(right,l,0,.91,.016,10.662,white)
 molding(right,l,0,.183,.011,10.668,shade)
 for(let x of [-5.262,5.224])right.box(x,1.869,.046,.146,3.452,.127,white,M.PLANK)
 sashCap(f,l,7.898,.019,1.441,3.228,1.022,1,white,3)
 casement(f,l,10.247,2.382,3.212,2.054,3,1,white,0,.028)
 crown(f,l,10.247,.051,2.329,3.298,3.497,white)
 const bay=f.sub(14.349,.563)
 skin(bay,0,-.313,3.91,.636,.079,3.686,blue,M.CLAP)
 for(let v of [.771,.888,3.518])molding(bay,l,0,v,.011,4.039,white)
 sashCap(bay,l,0,.048,1.106,3.304,3.661,3,white,3,0xabb19e)
 if(l){
  course(bay,0,.02,3.964,.116,.81,blue,l,.119)
  for(let x of [-1.86,1.86])bay.box(x,.528,.056,.137,.749,.138,white,M.PLANK)
 }
 for(let x of [7.199,11.466,16.927])grille(f,x,.462,.037,.631,.329,shade,l)
 const back=f.sub(0,-11.476,pi)
 for(let x of [-1.736,-5.886,-11.298,-15.471])sashCap(back,l,x,.042,1.594,3.275,2.284,2,white,1)
 timberDoor(back.sub(-8.412,.064),l,1.067,.889,2.949,shade,white)
 landing(back.sub(-8.401,.077),l,1.833,1.467,.873,5)
 for(let [x,w,n] of [[-3.156,2.057,2],[.064,2.562,3],[2.548,1.611,1]])sashCap(west,l,x,.034,1.316,3.315,w,n,white,2)
 for(let x of [-2.584,-4.975])sashCap(east,l,x,.025,1.341,3.36,1.776,2,white,2)
 timberDoor(east.sub(2.871,1.759),l,.977,.862,2.918,shade,white,'507')
 for(let v of [6.903,17.323])downspout(f,v,.067,3.89,0xe9e6d6,l,.309)
 drive(f.sub(19.077,-5.362),2.863,10.346,0xb8af9b)
 if(!l)return
 // The planted border rises along the porch, with the lawn uninterrupted
 // in front of the double-hung windows and the path at the center.
 border(f.sub(2.049,.831),l,3.952,1.653,.744,0x607540,0xb57048,5051)
 border(f.sub(8.343,1.179),l,3.299,1.917,1.408,0x446538,0,5052)
 border(f.sub(11.112,1.073),l,2.345,1.131,1.499,0x627636,0,5053)
 border(f.sub(-1.186,-3.161,h),l,8.476,1.721,1.178,0x4f6b38,0xdabb73,5054)
 gardenTree(f,.117,1.526,3.266,1.387,0xbc7d38,5055,l)
 if(l===2){
  const R=rng(505)
  for(let j=0;j<36;j++){
   const x=j<17?-.348+R()*4.308:12.155+R()*5.711
   const z=j<17?1.394+R()*.476:.884+R()*.578
   tuft(f,x,.135,z,.255+R()*.418,.367+R()*.52,0x547339,R)
  }
  for(let x of [3.979,6.941])pots(f,x,.387,R,l,.937,0xe48e66,.994)
  pots(f,6.963,2.344,R,l,.747,0xf1c275)
 }
}

