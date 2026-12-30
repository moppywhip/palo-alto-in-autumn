// Three quite different houses with contemporary shingle cladding and
// attached garages. Coordinates stay tied to the measured street edge.
import {M,pi,round,tint} from './palette.js'
import {wood,dividedLight as light,doorLight,fascia,squarePost} from './porchFrame.js'
import {sconce,downspout} from './woodwork.js'
import {pediment,skirt} from './carpentry.js'
import {clipped,cedarFence} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'
import {bush,gardenTree,pots} from './garden.js'
import {strapLeaves} from './straps.js'
import {fittedGarage} from './eastHome911.js'

const tan=0xba8168,umber=0x543629,chalk=0xe1d8c0
const ebony=0x39332e,pine=0x385735,woodrose=0x9b6857
const stone=0x938372,asphalt=0x715649
export const redwoodHomes={
 50488:{color:0x85533b,side:M.SHAKE,shingles:0x7f6b5b,trim:woodrose,base:.276,ceiling:2.689,
  inset:[-1.128,1.117,2.592],step:[.214,1.453,1,.344],deck:stone,walk:0x9b9083,
  streetDrive:[-4.912,0,5.528],sideLights:{2:false},detail:paired},
 50442:{color:0x824c36,side:M.SHAKE,shingles:0x6a5346,trim:0xa57056,base:.283,ceiling:2.809,
  inset:[-.655,2.677,1.692],step:[1.342,1.316,1,.329],walk:0x948277,streetDrive:[6.987,-2.147,5.005],
  sideLights:{3:false},detail:lantern},
 50487:{color:0x78432a,side:M.SHAKE,shingles:0x5a503f,trim:0x584235,base:.348,ceiling:2.784,
  step:[-5.464,1.318,1,.397],landing:-1.171,streetDrive:[.117,0,5.076],
  tree:[11.84,964.73,11.263,968.799],sideLights:{7:false,8:false},panes:0,detail:corner}
}

function shingleDoor(q,l,w,h,c,frame){
 // Shallow vertical seams and a wide raised casing on the tilt-up door.
 q.box(0,h*.5+.133,.083,w+.144,h+.161,.1,ebony,M.PLANK)
 q.box(0,h*.5+.139,.163,w,h,.099,c,M.PLANK)
 for(const s of [-1,1])wood(q,s*(w*.5+.136),h*.5+.188,.213,.214,h+.157,.289,frame)
 wood(q,0,h+.233,.271,w+.536,.186,.367,frame)
 if(!l)return
 const n=round(w/.203)
 q.front(0,.194,.224,w-.013,.096,tint(c,.81),M.METAL)
 for(let j=1;j<n;j++){
  const x=w*(j/n-.5)
  q.front(x,h*.5+.161,.221,.018,h-.086,tint(c,.813),M.PLANK)
  if(l===2)q.front(x+.012,h*.5+.161,.223,.01,h-.092,tint(c,1.142),M.PLANK)
 }
 q.box(0,1.022,.242,.149,.062,.069,0x493934,M.METAL)
 q.box(0,h+.357,.239,w+.467,.055,.384,tint(frame,1.21),M.PLANK)
}

function bronze(q,l,w,h,panes,blinds=false){
 light(q,0,0,w,h,panes,0,0x503b30,l,.058,0x697371)
 if(!blinds)return
 for(let i=0;i<panes;i++){
  let v=w/panes
  q.front(v*(i+.5)-w*.5,.046,.129,v-.147,h-.21,i%2?0xc5bdb1:0xbfb9b1,M.BLINDS)
 }
}

function paired({f,rear},o,l,nav,r){
 clipped(f,l,nav,[[4.995,4.787,8.313,4.787,1.384,.956,0x506033]])
 if(nav){nav.post(f,5.635,2.669,.134);return}
 shingleDoor(f.sub(-4.912,.012),l,5.159,2.188,0xb47e6a,tan)
 doorLight(rear,.238,o.base,0x674033,woodrose,l,1)
 bronze(f.sub(3.877,.056,0,1.448),l,3.868,1.995,2)
 bronze(f.sub(7.047,.069,0,1.579),l,1.317,1.755,1,true)
 wood(f,0,2.739,.128,16.94,.218,.298,woodrose)
 // The upper window bay projects more than two metres from the rest
 // of this floor. The rear wall comes from the surveyed roof step.
 const bay=f.sub(.689,-.467)
 bay.box(0,4.17,-1.229,4.368,2.364,2.504,o.color,M.SHAKE)
 pediment(bay,0,5.251,.089,4.786,.829,4.268,woodrose,o.color,o.shingles,l,M.SHAKE)
 bronze(bay.sub(0,.036,0,4.471),l,2.268,1.208,2,true)
 const upper=f.sub(0,-2.729)
 bronze(upper.sub(-3.311,.049,0,4.368),l,1.552,1.301,2)
 bronze(upper.sub(5.658,.072,0,4.384),l,2.425,1.277,3)
 if(!l)return
 sconce(rear,-.625,2.031,.144,l)
 for(let x of [-7.978,-1.182,1.182,8.128])squarePost(f,x,.18,.123,2.721,.192,woodrose,l)
 for(let s of [-1,1]){
  wood(bay,s*2.125,4.131,.056,.134,2.252,.16,woodrose)
  for(let j=1;j<6;j++)wood(bay,s*j*.417,5.872-j*.153,.214,.117,.152,.64,tan)
 }
 const side=f.sub(-8.36,-7.665,pi/2)
 for(let x of [-3.204,.042,3.278])light(side,x,1.756,1.507,1.039,2,0,umber,l)
 pots(f,-1.221,.761,r,l,.936,0xcdb597)
 pots(f,1.416,1.294,r,l,.742,0xd67a66)
 ivy(f,5.513,1.327,6.851,l,r)
 gardenTree(f,5.635,2.669,5.648,2.343,0xbb4c32,446,l)
 for(let j=0;j<11;j++)bush(f,r.b(1.974,4.471),.135,r.b(2.478,5.108),r.b(.38,.671),r.b(.394,1.134),pine,r,l,j%2?0xb77a56:0)
 if(l===2)for(let x of [-1.561,1.861,5.861])strapLeaves(f,x,.16,.56,.833,1.323,0x577037,r)
}

function lantern({f,rear},o,l,nav,r){
 // The survey outline jogs toward the side yard. Project the whole
 // garage apron to the right of that jog, beneath a shallow roof.
 if(nav){
  nav.rect(f,7.907,-.187,4.317,4.671)
  nav.rect(f,4.917,1.069,2.283,2.181)
  return
 }
 const bay=f.sub(6.987,2.174)
 bay.box(0,1.391,-2.358,5.983,2.782,4.733,o.color,M.SHAKE)
 shingleDoor(bay,l,4.682,2.216,0x91624f,0x956146)
 skirt(bay,0,6.654,2.703,.581,-3.561,.291,asphalt,0x98614a,l)
 // A flange runs below the second-floor corner lights.
 fascia(bay,0,6.526,2.702,0xe6dac7,l)
 skirt(f,-1.159,10.862,2.693,.798,-2.134,.539,0x72624f,0x9b6b4a,l)
 doorLight(rear,1.343,o.base,0x815034,chalk,l,2)
 light(rear,.092,1.598,.732,1.665,1,0,0x4a3731,l)
 bronze(f.sub(-3.359,.023,0,1.634),l,3.467,1.73,3)
 for(let x of [-3.138,1.771]){
  const q=f.sub(x,.058)
  light(q,0,4.094,2.577,1.28,2,0,chalk,l)
  wood(q,0,3.333,.167,2.877,.095,.27,woodrose)
 }
 if(!l)return
 sconce(rear,2.175,1.918,.081,l)
 for(let x of [-5.91,-.66,2.636])squarePost(f,x,.113,.143,2.73,.156,woodrose,l)
 downspout(bay,2.878,.167,2.747,0xa59280,l)
 pots(f,2.38,1.919,r,l,.879,0xf2d086)
 for(let j=0;j<14;j++){
  const x=r.b(-6.167,-.483),z=r.b(1.243,4.051)
  bush(f,x,.152,z,r.b(.481,.931),r.b(.516,1.474),r.pick([0x586d39,0x326535,0x405833]),r,l)
 }
 ivy(f,-2.784,6.761,6.019,l,r)
 ivy(f,3.191,3.438,1.639,l,r)
 ivy(f,3.166,7.421,1.468,l,r)
 const side=f.sub(-6.231,-6.653,pi/2)
 for(let x of [-3.82,-.382,2.72])light(side,x,4.071,1.784,1.146,2,0,chalk,l)
}

function corner({f},o,l,nav,r){
 cedarFence(f.sub(-9.049,2.654),5.434,1.895,l,nav,0x9f7c55,.071)
 cedarFence(f.sub(-3.727,2.655),1.434,1.937,l,nav,0x997653,.107)
 if(nav)return
 const west=f.sub(-7.099,-1.166)
 doorLight(west,1.656,o.base,0x673829,0x987d57,l,3)
 bronze(west.sub(-1.174,.041,0,1.644),l,2.422,1.582,2)
 for(let x of [-1.417,1.596])bronze(west.sub(x,.063,0,4.422),l,2.04,1.64,2,true)
 // Broad first floor eave with the lower garage gable in front.
 fittedGarage(f.sub(.117,.101),l,4.792,0x917e6d,2.217)
 pediment(f,.117,2.632,.462,6.871,1.227,4.101,0x693f2f,o.color,0x584e48,l,M.SHAKE)
 const gable=f.sub(-5.604,-.815)
 for(const s of [-1,1]){
  gable.beam([0,6.938,.058],[4.981*s,5.395,.058],.174,.247,umber,M.PLANK)
  wood(gable,s*3.719,5.594,.109,.106,.126,.828,umber)
 }
 if(!l)return
 for(let x of [-3.831,3.795])downspout(f,x,.141,3.015,0x926243,l)
 // The magnolia's trunk stands between the fence end and the next
 // yard. The masonry garage opening is kept clear on the right.
 ivy(f,-9.859,3.983,4.663,l,r)
 ivy(f,3.724,1.361,1.262,l,r)
 sconce(west,.64,2.012,.149,l)
 pots(f,-4.072,1.654,r,l,1.162,0xceb85e)
 for(let i=0;i<6;i++)bush(f,3.664,.133,.595+i*.662,.828,r.b(1.274,2.777),0x486338,r,l)
 if(l===2)for(let x of [-8.07,-9.147,-10.573])strapLeaves(f,x,.145,3.383,1.165,1.743,0x687536,r)
}
