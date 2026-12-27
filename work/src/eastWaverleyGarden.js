// Guest parking, two pedestrian gates and the Forest garage entrance.
import {M,pi,rng,abs,tint} from './palette.js'
import {sign} from './atlas.js'
import {gardenTree,bush,tuft,pots} from './garden.js'
import {sconce} from './woodwork.js'
import {pair,cart,pave,border} from './eastHomeParts.js'
import {touchpad} from './eastHomeModern.js'
import {parkKip} from './eastHomeKipling.js'
import {surveyAprons} from './surveyAprons.js'
import {sand,soap,rail,soldier,balconyRail} from './eastWaverleyBay.js'
import {courtDrive,cutCourtDrive,rampGrade} from './eastWaverleyDrive.js'
import {townFoot} from './eastWaverleyTown.js'

const h=pi/2,gateZ=258.335,gateX=373.591,iron=0x433b34
const red=0xae4735,bronze=0x80614b,cedar=0x705039
const roadside=0xbfae95,warm=0x947760,concrete=0xc7b9a4,white=0xe7dfca
const parking=[356.351,358.959,361.567,364.175,366.783,369.391,371.999]
export const courtGuestCars=[
 [parking[2]+.071,236.46,-h+.002,0,0x363945,.148],
 [parking[3]-.073,236.589,h+.022,3,0xb6b1a2,.148],
 [parking[6]-.119,236.451,h-.013,7,0x63727d,.148]
]
export function gardenSurvey(data,courtFoot){
 let r=data.b.find(a=>a[0]===51728),t=data.b.find(a=>a[0]===51729)
 if(!r||!t)return
 r[4]=courtFoot.slice()
 t[4]=townFoot.slice()
 // This crown is centred on the garage. The trunk is at the edge
 // of the planting strip west of it.
 let tree=data.t?.find(([x,z])=>x===382.85&&z===272.13)
 if(tree){tree[0]=379.854;tree[1]=272.122;tree[2]=3}
 if(data.shrub)for(let j=data.shrub.length-3;j>=0;j-=3){
  let x=data.shrub[j]/8,z=data.shrub[j+1]/8
  if(x>352.41&&x<389.055&&z>234.172&&z<272.583){
   if(abs(gateZ-z)<1.641||abs(gateX-x)<1.297||x>359.565&&x<368.771&&z>268.37||x<355.254&&z>246.179)
    data.shrub.splice(j,3)
  }
 }
 if(!data.k||!data.s)return
 surveyAprons(data,[
  [347.79,239.545,-h-.001149,3.693,1.493,.491],
  [364.476,277.498,pi-.002439,3.988,1.454,.411],
  [384.71,277.449,pi-.002439,3.544,1.463,.433]
 ],51728)
 cutCourtDrive(data)
}
export function gradeCourt(x,z){
 if(x<352.389||x>395.157||z<233.862||z>272.917)return null
 const h=rampGrade(x,z)
 if(h!==null)return h
 if(z<240.626||z<243.22&&x<374.8)return .148
 if(z>268.369&&x>359.855&&x<368.424)return .147
 if(abs(z-gateZ)<.953||abs(x-gateX)<.981)return .148
 return null
}
function wall(q,l,w,t=1.66){
 q.box(0,(.096+t)*.5,0,w,t-.096,.231,sand,M.STUCCO,15)
 q.box(0,t-.011,0,w+.018,.104,.277,soap,M.STONE,31)
 soldier(q.sub(0,.107),l,w,t-.29,.257)
 if(l===2){
  q.box(0,.204,.117,w-.045,.169,.029,0xcdbeaa,M.STUCCO,29)
  q.box(0,t-.078,.127,w-.056,.032,.047,0x9a836c,M.PLANK,29)
 }
}
function gate(q,l,lab,second=false){
 const half=.968
 for(let s of pair){
  const x=(half+.137)*s
  q.box(x,1.252,0,.267,2.274,.349,cedar,M.PLANK,15)
  q.box(x,2.39,0,.312,.147,.394,bronze,M.PLANK,31)
  q.box(x,.276,0,.281,.324,.357,0xb9a48b,M.STONE,31)
  const i=q.sub(s*.475,.016)
  balconyRail(i,l,.901,.19,1.36,iron)
  if(l){
   i.box(-s*.398,1.019,.039,.055,.321,.067,0xa88c65,M.METAL)
   i.box(-s*.393,1.059,.095,.067,.046,.081,bronze,M.METAL)
   for(let y of [.406,1.244])q.box(s*.972,y,.057,.124,.041,.044,iron,M.METAL)
  }
 }
 const label=q.sub(-1.101,.202)
 touchpad(label,l)
 label.box(0,1.77,.041,.436,.215,.037,iron,M.METAL)
 sign(label,0,1.789,.063,.384,.114,lab,0xf7e4b6,'Sans',670,3)
 if(l===2)sconce(q,1.111,1.969,.17,l)
 for(let z of [-.157,.158])q.box(0,2.481,z,2.981,.152,.085,cedar,M.PLANK)
 for(let j=0;j<15;j++){
  let x=(j-7)*.211
  q.box(x,2.607,-.154,.094,.119,1.109,bronze,M.PLANK)
  if(l)q.box(x,2.551,.362,.101,.047,.103,cedar,M.PLANK)
 }
 if(!second&&l)for(let i=0;i<5;i++)q.box(0,2.677,-.651+i*.219,3.166,.034,.067,cedar,M.PLANK)
}
function standpipe(q,l){
 q.pole(0,0,.115,.714,.082,red,M.METAL,.082,9)
 q.pole(0,0,.786,.075,.104,red,M.METAL,.092,8)
 q.pole(0,0,.859,.028,.054,bronze,M.METAL,.047,8)
 for(let s of pair){
  q.pipe([0,.684,0],[.157*s,.684,.086],.047,red,M.METAL,.065,8)
  q.pipe([.143*s,.684,.071],[.191*s,.684,.103],.078,0xb85b42,M.METAL,.068,8)
  if(l){
   q.pipe([.013*s,.479,0],[.14*s,.41,.029],.008,rail,M.METAL,.008,5)
   q.pipe([.14*s,.41,.029],[.154*s,.611,.077],.008,rail,M.METAL,.008,5)
  }
 }
}
const carts=[[377.716,270.714,-.036],[378.569,270.922,.111],[379.403,271.081,-.067],[378.545,269.324,.537]]
const walls=[
 [354.371,250.632,h,13.277,1.762],
 [354.363,264.726,h,10.636,1.581],
 [357.84,244.086,pi,6.751,1.557],
 [357.118,270.011,0,5.359,1.563],
 [370.428,270.298,0,3.928,1.543],
 [372.463,270.728,-h,1.063,1.561],
 [372.354,269.495,-h,1.347,1.555],
 [375.831,271.324,0,2.357,1.318],
 [377.011,270.12,-h,2.392,1.317]
]
function gardens(f,l){
 for(let [x,z,a,w,t]of walls)wall(f.sub(x,z,a),l,w,t)
 gate(f.sub(354.433,gateZ,h),l,'653 – 685')
 gate(f.sub(gateX,271.188),l,'653 – 685',true)
 standpipe(f.sub(353.051,252.497,h),l)
 pave(f.sub(352.31,gateZ,-h),1.928,21.267,.149,concrete,M.CONCRETE,13)
 pave(f.sub(gateX,259.301),1.915,13.535,.149,concrete,M.CONCRETE,8)
 f.flat(373.595,.148,258.401,1.966,1.802,concrete,M.CONCRETE)
 f.flat(368.403,.147,260.875,1.037,3.109,concrete,M.CONCRETE)
 f.flat(360.31,.124,252.131,2.108,10.012,0x9d7964,M.HERRINGBONE)
 f.flat(356.035,.123,264.852,3.687,8.166,0x9d7964,M.HERRINGBONE)
 f.flat(376.164,.124,268.163,2.952,5.287,0x9d7964,M.HERRINGBONE)
 // Townhouse herringbone pavers run all the way to the apron.
 const drive=f.sub(364.146,268.444)
 pave(drive,8.578,4.461,.147,warm,M.HERRINGBONE,1)
 for(let s of pair){
  drive.flat(4.162*s,.151,2.235,.174,4.466,0xc29c7f,M.BRICKWALK)
  drive.flat(2.12*s,.151,1.026,4.037,.082,0x7a5a46,M.BRICKWALK)
 }
 if(!l)return
 const R=rng(65321)
 for(let [x,z,k,y,s,c,d]of [
  [353.723,247.958,h,3.433,.688,0x486538,.946],
  [353.703,256.195,h,1.881,.54,0x38492d,.872],
  [353.675,264.799,h,6.819,.879,0x596732,.724],
  [358.114,270.564,0,3.136,.73,0x354f38,.448],
  [375.833,266.254,0,1.968,1.189,0x63713a,.782],
  [389.215,269.092,h,5.842,.93,0x495839,1.57],
  [370.643,270.898,0,1.892,.831,0x426339,.689]
 ])border(f.sub(x,z,k),l,y,s,d,c)
 for(let [x,z,k]of [[353.416,256.55,3.72],[355.222,259.798,3.961],[356.443,247.194,4.109],[379.827,266.686,4.89]]){
  gardenTree(f,x,z,k,k*.354,R.pick([0x51632f,0x798040,0x45603d]),3*(x+z|0),l)
 }
 for(let [x,z]of [[357.917,246.972],[355.775,254.351],[356.983,267.279],[359.235,266.591],[380.073,267.154],[379.735,270.968],[371.332,271.599]]){
  bush(f,x,.131,z,.602,R.b(.747,1.297),R.pick([0x687640,0x6e774c,0x4d5e36]),R,l)
 }
 for(let x of [358.717,369.047])for(let j=0;j<8;j++)
  tuft(f,x+R.b(-.351,.352),.139,269.643+.212*j,.517,R.b(.249,.671),0x798043,R)
 for(let [x,z]of [[361.083,256.693],[357.153,260.632],[371.571,269.394],[375.531,261.37]])
  pots(f,x,z,R,l,.917,jade(R))
}
function jade(R){return R.pick([0xd06448,0xff9f7a,0,0xd8b767])}

function pickup(f,l){
 const base=0xc9b57e
 for(let [x,z,a]of carts)cart(f.sub(x,z,a),l,0x367696,1.052)
 const q=f.sub(380.217,270.941,-.133)
 for(let s of pair)for(let t of pair){
  let x=s*.271,z=t*.459
  q.pole(x,z,.234,.735,.023,rail,M.METAL,.023,7)
  if(l){
   q.pipe([x-.068,.228,z],[x+.069,.228,z],.086,0x423a33,M.PLA,.086,7)
   q.pipe([x-.071,.228,z],[x+.073,.228,z],.032,0x9da294,M.METAL,.032,7)
  }
 }
 q.box(0,.659,0,.665,.574,1.028,base,M.FABRIC,31)
 for(let y of [.339,.621,.952])q.box(0,y,0,.712,.044,1.097,rail,M.METAL,31)
 q.flat(0,.981,0,.642,1.053,0x8a7961,M.FABRIC)
 if(l){
  for(let k=0;k<4;k++){
   q.b.ball(q.p(k%2?.144:-.128,.978,k*.227-.318),.184,.162,.222,k<2?0xe8e0cb:0xf2edda,M.FABRIC,8,5)
  }
  balconyRail(f.sub(379.713,271.719),l,2.016,.126,.934,rail)
 }
}
const bays=[[369.994,242.59,0x4c5950],[371.882,242.594,0x38576a]]
function dumpster(q,l,c){
 q.box(0,.752,0,1.751,1.117,1.09,c,M.METAL,31)
 q.box(0,1.331,0,1.813,.164,1.187,tint(c,1.22),M.METAL)
 for(let s of pair){
  q.box(.441*s,1.446,.061,.822,.084,1.043,0x413c33,M.PLA)
  q.box(.862*s,.862,0,.181,.193,.973,tint(c,.85),M.METAL)
  if(l)for(let j of pair)q.pipe([.632*s,.214,.369*j],[.748*s,.214,.369*j],.077,0x373932,M.PLA,.077,8)
 }
 if(l){
  for(let j=0;j<9;j++)q.box((j-4)*.192,1.496,.057,.034,.029,.861,rail,M.PLA)
  q.box(0,.754,.547,.428,.32,.024,0xbfb59e,M.METAL,29)
  q.front(0,.854,.562,.39,.051,tint(c,.78))
  for(let i=0;i<3;i++)q.front(0,.786-i*.058,.565,.257-i*.037,.017,rail)
 }
}
function guestCourt(f,l){
 const R=rng(65343)
 f.flat(372.608,.148,237.241,39.822,6.744,0x857e76,M.ROAD)
 f.flat(370.612,.148,241.867,8.176,2.511,0x948f86,M.ROAD)
 f.flat(359.699,.148,241.896,13.619,2.552,0x948f86,M.ROAD)
 f.flat(355.004,.151,239.475,4.935,6.846,0xb2a18a,M.AGGREGATE)
 f.flat(390.628,.147,256.17,4.186,31.185,0x938a80,M.ROAD)
 f.box(364.267,.204,233.995,18.904,.174,.207,0xb2a88f,M.CONCRETE)
 for(let i=0;i<parking.length;i++){
  let x=parking[i]
  f.flat(x-1.304,.155,236.45,.086,4.512,0xcdc6b5,M.WHITELINE)
  f.box(x,.211,234.672,1.56,.141,.194,roadside,M.CONCRETE,31)
  if(l===2)for(let s of pair){
   f.box(x+.588*s,.283,234.695,.094,.02,.089,tint(white,R.b(.872,1.094)),M.PLA,31)
   f.box(x+.641*s,.229,234.775,.193,.064,.027,white,M.METAL,31)
  }
 }
 f.flat(parking.at(-1)+1.304,.155,236.494,.082,4.463,0xcdc6b5,M.WHITELINE)
 for(let [x,z,c]of bays)dumpster(f.sub(x,z,pi),l,c)
 if(l){
  const q=f.sub(359.41,234.142)
  q.pole(0,0,.149,1.527,.027,rail,M.METAL)
  q.box(0,1.63,.028,.563,.374,.036,0xe1d8c4,M.METAL)
  sign(q,0,1.69,.051,.453,.11,'GUEST',iron,'Sans',693,3)
  sign(q,0,1.552,.052,.473,.102,'PARKING',iron,'Sans',692,3)
  const t=f.sub(363.441,243.173,pi)
  for(let i=0;i<4;i++)t.box((i-1.5)*.211,.733,.183,.178,.454,.287,0x8c867f,M.METAL)
  t.box(0,.414,.207,.922,.153,.271,0x67635d,M.METAL)
  for(let j=0;j<4;j++)t.pole((j-1.5)*.211,.214,.145,.282,.037,rail,M.METAL)
 }
}
function navigation(f,g){
 for(let [x,z,a,w]of walls)g.rect(f.sub(x,z,a),0,0,w,.231,.023)
 g.rect(f,354.432,gateZ,.264,2.332,.051)
 g.rect(f,gateX,271.189,2.325,.261,.054)
 g.disc(353.051,252.497,.139)
 g.disc(353.416,256.55,.188)
 g.rect(f,379.719,271.718,2.019,.108,.058)
 g.rect(f,380.213,270.944,.739,1.084,.038)
 for(let [x,z,a]of carts)g.rect(f.sub(x,z,a),0,0,.621,.657,.043)
 for(let x of parking)g.rect(f,x,234.671,1.563,.194,.061)
 g.rect(f,364.267,233.995,18.905,.212,.034)
 g.disc(359.415,234.142,.061)
 g.rect(f,363.441,242.971,1.176,.426,.071)
 for(let [x,z]of bays)g.rect(f,x,z,1.875,1.158,.04)
 for(let car of courtGuestCars)parkKip(g,car)
}
export function gardenCourt(f,l,g){
 courtDrive(f,l,g)
 if(g){navigation(f,g);return}
 guestCourt(f,l)
 pickup(f,l)
 gardens(f,l)
}
