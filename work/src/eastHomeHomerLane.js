// 459 Homer. Doors on the narrow paver walk, deep tandem roof offsets
// over each pair of entrances and separate garages off the service lane.
import {Frame,segment} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {profile} from './carpentry.js'
import {skin,pair,border,cart} from './eastHomeParts.js'
import {slider} from './eastHomeModern.js'
import {downspout} from './woodwork.js'
import {chair} from './props.js'
import {bush,tuft,pots} from './garden.js'

const h=pi/2,redwood=0x90542e,wood=0x6c5140,white=0xf5f2ee,flax=0xc8b697
const almond=0xede3d5,stucco=0xddd4c1,walnut=0x6e4532,ash=0x9a8f81
const roof=0x87786e,eave=0xcbbeb0,taupe=0x83776f,shake=0xaa6638,zinc=0x7e786d
const sienna=0x956346,brick=0x938372,silver=0xacb0ac,iron=0x34312c
const olive=0x5a643d,ivory=0xe9e2d5,green=0x475438,plum=0x6c5949,amber=0xffdea0
const charcoal=0x3d4042,water=0x388a94,turquoise=0x498693,fern=0x718847
const P=[0,8.01,16.02,24.027,32.09,40.024,48.169,56.208,64.706]

// Deep staggered cedar courses are particularly visible from the walk.
function shingles(f,l,w,b,t,seed){
 const c=seed%3?shake:0xa56540
 f.front(0,(b+t)*.5,0,w,t-b,c,M.SHAKE,[0,0,w/1.847,(t-b)/1.926])
 if(!l)return
 const n=Math.ceil((t-b)/.34),step=(t-b)/n
 const R=rng(seed+.354)
 for(let j=0;j<n;j++){
  const d=b+j*step
  f.box(0,d+.013,.009,w,.024,.047,tint(walnut,.876),M.PLANK,21)
  if(l===2){
   for(let x=-w*.5;x<w*.5-.017;){
    const u=Math.min(w*.5-x,R.b(.121,.312))
    if(u>.03){
     const t=R.b(.014,.028)
     f.b.quad(f.p(x,d+.021,t),f.p(x+u-.004,d+.021,t),f.p(x+u-.004,d+step,.005),f.p(x,d+step,.005),R.pick([0x9d532e,0xb06636,0xba7951,0xad6037,0x975231,0xb9774f]),M.PLANK,null,[0,0,u/.44,.662])
    }
    x+=u
   }
  }
 }
}
function globe(q,l,x,y,z){
 q.box(x,y,z+.058,.159,.263,.077,taupe,M.METAL)
 q.ball(x,y,z+.131,.108,amber,M.GLOW,.116,.116,l===2?9:6)
 if(l)q.pole(x,z+.134,y-.133,.057,.089,iron,M.METAL,.073,7)
}
function stepSide(f,l,x,depth,colour,num){
 const q=f.sub(x,depth)
 const V=.701,H=1.619,t=1.129
 q.box(0,.861,-depth/2,.159,1.442,depth-.063,colour,M.PLANK)
 q.box(0,H,-depth/2,.198,.093,depth+.045,taupe,M.PLANK)
 for(let j=0;j<8;j++){
  let z=.093*(j+.5),y=H-(H-t)*z/.744
  q.box(0,(y+.08)*.5,z,.158,y-.074,.094,colour,M.PLANK,29)
 }
 q.beam([0,H,0],[0,t,.744],.099,.207,colour,M.PLANK)
 q.box(0,.608,.729,.175,1.088,.133,colour,M.PLANK)
 if(!l)return
 for(let s of pair){
  for(let j=0;j<13;j++){
   let z=-depth+j*.132,y=z>0?H-(H-t)*z/.744:H
   q.box(.079*s,(y+.083)*.5,z,.007,y-.096,.013,tint(colour,.686),M.PLANK,15)
  }
 }
 if(num){
  sign(q,0,V+.216,.805,.085,.143,String(num),0x191817,'Sans',750,.01)
 }
}
function doorstep(q,l,num,s){
 // Pale doors have four square lights above a flat recessed field.
 const floor=.596,concrete=0xad8970,c=num===7||num===3?0xb1a598:taupe
 skin(q,0,-.114,2.197,.297,.088,3.008,wood,M.PLANK)
 const door=q.sub(0,.051)
 shingles(door,l,2.174,.123,3.02,num*13)
 door.box(0,1.726,.033,1.111,2.278,.082,white,M.PLANK)
 door.box(0,1.701,.09,1.006,2.221,.084,0xd9d8cf,M.PLANK)
 door.front(0,1.408,.137,.779,1.321,0xb7b5a9,M.PLANK)
 door.front(0,1.402,.141,.738,1.267,0xe1dfd2,M.PLANK)
 for(let k of pair)for(let j of pair){
  door.front(k*.194,2.417+j*.139,.147,.342,.209,(num+j)%3===0?0xffcc85:0x909896,(num+j)%3===0?M.GLOW:M.WINDOW)
 }
 if(l){
  door.front(.394*s,1.615,.145,.078,.194,iron)
  door.box(.334*s,1.611,.196,.179,.033,.104,plum,M.METAL)
  door.box(.718*s,1.883,.075,.061,.149,.093,iron,M.METAL)
  door.disk(.718*s,1.906,.125,.016,.016,silver,M.METAL,8)
  door.disk(.718*s,1.864,.127,.007,.007,0x74b270,M.GLOW,7)
 }
 globe(door,l,.741*s,2.533,.038)
 for(let j=0;j<3;j++){
  const y=floor-.149*j,z=j===0?.592:1.234+(j-1)*.331
  const d=j===0?.991:.333
  q.box(0,y*.5,z,1.781,y,d,0x8f7361,M.CONCRETE)
  q.box(0,y-.034,z+.011,1.817,.084,d+.021,concrete,M.TRAVERTINE)
  if(l===2)for(let i=0;i<6;i++){
   let x=(i-2.5)*.301
   q.flat(x,y+.011,z,.294,d-.012,tint(concrete,.997+((i*3+j)%4)*.034),M.TRAVERTINE)
   q.front(x,y-.071,z+d/2+.026,.294,.129,tint(concrete,.867+((i*5+j)%3)*.036),M.TRAVERTINE)
  }
 }
 for(let k of pair)stepSide(q,l,.934*k,.942,c,k===s?num:0)
 if(l){
  const R=rng(num+62)
  q.flat(0,floor+.016,.472,.87,.48,0x725441,M.FABRIC)
  pots(q,.646*s,.344,R,l,.594,num%2?0xefd0a2:0xc75c4a,.608)
  // Rectangular bronze letter box set into the sloping porch cheek.
  const m=q.sub(-s*.934,1.128,-s*h)
  m.box(0,.836,.116,.356,.267,.176,0x674c40,M.METAL)
  m.box(0,.995,.143,.402,.091,.237,0x866155,M.METAL)
  m.front(0,.951,.265,.328,.03,iron)
 }
}
function patio(q,l,w,t,seed,c,corner){
 // Section cut through the living floor. The upper storey sits above
 // a recessed balcony. The infill behind the railing stays walk-proof.
 const d=1.668
 skin(q,0,-(d+.184)*.5,w,d+.184,.037,2.768,c,M.STUCCO)
 skin(q,0,-d-.086,w,.182,2.701,5.15,c,M.STUCCO)
 skin(q,0,-d*.5,w,d,5.132,t,c,M.STUCCO)
 q.box(0,2.643,.031,w,.194,.237,eave,M.STUCCO)
 q.box(0,2.739,-.798,w,.13,d+.081,taupe,M.CONCRETE)
 q.box(0,3.266,.008,w,.997,.193,0xc0ae98,M.STUCCO)
 q.box(0,3.811,.017,w+.051,.094,.24,taupe,M.METAL)
 for(let side of pair){
  if(side===corner){
   q.box(side*w/2,3.256,-d*.5,.158,1.064,d,0xc3af98,M.STUCCO)
   q.box(side*w/2,3.81,-d*.5,.203,.098,d+.102,taupe,M.METAL)
  }else skin(q,(w/2-.099)*side,-d*.5,.219,d,2.781,5.168,c,M.STUCCO)
 }
 let u=w*.451
 slider(q,l,.014,3.902,-d+.028,w-.816,2.056,3,white,seed%3?.334:-.479,0x9ca39a)
 if(l){
  const R=rng(319+seed)
  let side=seed%2?1:-1
  pots(q,u*.583*side,-.683,R,l,.959,seed%3?0xe08a68:0x9d2e2f,2.814)
  chair(q.sub(-side*.529,-1,.412*side,2.81),l,tint(redwood,.919),plum)
  q.pole(side*.297,-.686,2.814,.452,.041,plum,M.METAL,.04,7)
  q.pole(side*.297,-.681,3.256,.047,.269,wood,M.PLANK,.275,12)
  q.pole(.266,-.801,4.543,.697,.014,iron,M.METAL,.014,6)
  q.pole(.266,-.801,4.404,.207,.123,plum,M.METAL,.16,7)
  bush(q,.266,4.581,-.801,.188,.232,green,R,l,0xeca383)
 }
}
function wideLights(q,l,x,y,w,c,n=2,t=1.219){
 const a=q.sub(x,.012)
 slider(a,l,0,y,.013,w,t,n,white,c,0x8f9b98)
 if(l){
  a.box(0,y-t/2-.051,.067,w+.081,.071,.134,eave,M.PLANK)
  a.box(0,y+t/2+.044,.061,w+.111,.071,.143,white,M.PLANK)
 }
}
function livingPair(f,l,i,w,low,high){
 const c=i===2?0xe9e1d4:i===1?0xe0d6c3:stucco
 const core=2.457
 // The broad shingle panel above two front doors lines up with the
 // raised ridge, while the balcony walls continue the quieter pitch.
 skin(f,0,-.951,2*core,1.915,.012,high-.021,c,M.STUCCO)
 const bay=f.sub(0,.066)
 shingles(bay,l,2*core,5.112,high,821+i)
 bay.box(0,5.103,.016,2*core+.159,.098,.189,plum,M.PLANK)
 for(let s of pair){
  const number=8-i*2-(s>0?1:0)
  const x=s*1.204
  doorstep(f.sub(x,.071),l,number,s)
  wideLights(f.sub(x,.127),l,0,6.422,1.821,(number%4-.5)*.234,2,1.071)
  const panel=f.sub(x,0)
  slider(panel,l,0,3.959,.021,1.611,1.196,2,white,-.256)
  // The pair closest to the property line is the end return.
  const width=w-core-.397
  const center=s*(core+width/2)
  patio(f.sub(center,.003),l,width,low,number,c,number===1||number===8?s:0)
  if(number!==1&&number!==8)skin(f,(w-.197)*s,-.814,.413,1.674,0,low,c,M.STUCCO)
  else{
   skin(f,(w-.197)*s,-.814,.413,1.674,0,2.773,c,M.STUCCO)
   skin(f,(w-.197)*s,-.814,.413,1.674,5.116,low,c,M.STUCCO)
  }
  for(let j of pair){
   wideLights(f,l,center+j*(width/2-.773),6.158,1.138,number%2?.363:-.278,2,1.229)
  }
  downspout(f,s*(w-.166),.039,low-.189,zinc,l,.211)
 }
 // Sparse wall-trained vine and a silvered maple trunk between steps.
 if(l){
  const R=rng(4594+i)
  for(let j=0;j<3;j++){
   let x=R.b(-.162,.173),z=R.b(1.186,1.36)
   f.pipe([0,.118,1.384],[x,1.947,z],.041,plum,M.PLANK,.028,6)
   f.pipe([x,1.947,z],[x*2.39,3.226+j*.284,z+.14],.028,plum,M.PLANK,.013,6)
   for(let k=0;k<3;k++){
    let a=R.b(-.613,.713),y=R.b(2.617,3.996),v=z+R.b(-.417,.383)
    f.pipe([x,1.984,z],[a,y,v],.017,plum,M.PLANK,.008,6)
    if((i+j+k)%4===0)bush(f,a,y,v,.219,.27,0x9f672d,R,l)
   }
  }
  for(let s of pair){
   bush(f,s*.123,.114,1.838,.341,.69,green,R,l,0xd3936f)
   tuft(f,.344*s,.134,2.034,.251,.373,fern,R)
  }
 }
}


function doubleDoor(q,l,c){
 const w=5.343,t=2.221
 q.front(0,1.264,.023,w+.121,t+.13,0x514a41)
 q.box(0,1.253,.063,w,t,.051,c,M.PLANK,29)
 for(let s of pair)q.box(s*(w/2+.086),1.307,.124,.142,2.414,.254,tint(stucco,.911),M.STUCCO,29)
 q.box(0,2.456,.076,w+.356,.119,.219,almond,M.STUCCO)
 if(!l)return
 for(let j=0;j<5;j++){
  let u=(j-2)*w/5
  q.front(u,1.247,.092,w/5-.068,t-.087,tint(c,.873))
  q.front(u,1.254,.096,w/5-.118,t-.139,tint(c,1.072),M.PLANK)
 }
 for(let j=1;j<4;j++)q.front(0,.146+j*t*.25,.099,w,.019,taupe,M.PLANK)
 q.box(0,1.083,.155,.206,.044,.104,silver,M.METAL)
}
function lane(q,l,i,w,t){
 for(let s of pair){
  const num=8-2*i-(s>0?1:0)
  const x=s*(w*.5)
  const f=q.sub(-x,0)
  doubleDoor(f,l,num===4?0x968a79:0x908475)
  const u=-3.007*s
  globe(f,l,u,2.196,.057)
  f.box(u,1.72,.073,.207,.21,.117,tint(wood,.798),M.PLANK)
  sign(f,u,1.728,.135,.112,.144,String(num),ivory,'Sans',615,.15)
  // The kitchen's broad counter-height windows. A smaller high sash
  // belongs to the upstairs bath beside the chimney stack.
  const A=f.sub(0,.011)
  wideLights(A,l,-.519*s,3.913,3.576,i%2?-.07:.316,3,1.638)
  wideLights(A,l,2.317*s,4.246,1.103,.132,2,.856)
  wideLights(A,l,-1.247*s,6.486,2.777,num%2?.263:-.527,2,1.097)
  const bay=q.sub(-1.196*s,.081)
  shingles(bay,l,2.394,5.188,t,391+num)
  wideLights(bay.sub(0,.063),l,0,6.626,1.795,-.147,2,.981)
  downspout(q,s*(w-.163),.042,t-.72,zinc,l,.215)
  // Keep the concrete and road in separate strips.
  f.flat(0,.143,2.125,w-.074,4.246,0xa8927e,M.CONCRETE)
  f.flat(0,.146,1.53,w-.063,.019,0x796653)
  f.flat(0,.147,3.217,w-.063,.026,0x796653)
  for(let k of pair)f.flat(k*2.779,.146,2.098,.023,4.127,0x826850)
  if(l&&num%3!==2){
   const R=rng(num+3743)
   const p=f.sub(3.445*s,.931)
   border(p,l,.905,1.693,num===1?.713:1.032,olive,0xeca19b,671+num)
   if(num===3||num===6||num===7)cart(f.sub(-3.439*s,.567,-.192*s),l,num===3?0x335745:0x445468)
   if(l===2)for(let j=0;j<3;j++)tuft(f,3.301*s,.157,2.087+j*.336,.272,.441,olive,R)
  }
 }
}
function roofBreak(q,l,u,U,w,ridge,base,cap,c){
 const f=q.sub(U,-w/2,-h)
 const depth=U-u
 profile(f,[[-5.139,base],[.061,ridge],[5.114,cap]],depth,roof,c,eave,l,M.STUCCO,M.ROOF,.056)
 const hi=Math.min(base,cap)
 const d=hi-6.841
 if(d>.02)f.box(0,6.796+d*.5,-depth*.5,w,d+.174,depth,c,M.STUCCO,31)
}
function vents(q,l,i){
 for(let s of pair){
  const f=q.sub(1.467*s,-5.179)
  f.box(0,9.611,0,.617,1.401,.574,0xbfb09f,M.STUCCO,31)
  f.box(0,10.182,0,.696,.121,.69,0x605951,M.METAL)
  f.pole(0,0,10.204,.119,.21,zinc,M.METAL,.21,8)
  f.pole(0,0,10.321,.059,.267,iron,M.METAL,.267,8)
  const vent=q.sub(.566*s,-5.09)
  vent.pole(0,0,9.133,.626,.111,ash,M.METAL,.117,7)
  vent.pole(0,0,9.762,.079,.159,zinc,M.METAL,.152,7)
  if(!l)continue
  let a=q.sub(3.318*s,-6.407)
  for(let j=0;j<2;j++){
   a.pole(.28*j,0,7.947,.973,.064,0x544d47,M.METAL,.062,6)
   a.pole(.28*j,0,8.911,.052,.063,0x8f8174,M.METAL,.094,7)
  }
 }
}
function eavesAndWalls(q,l){
 // Pair boundaries and individual centerlines follow the unit parcels.
 // The whole spine is lower at both exposed ends. The four clusters of
 // chimney caps are visible in both ortho imagery and the point cloud.
 const w=9.656,D=P[8]
 for(let i=0;i<4;i++){
  const u=P[i*2],U=P[i*2+2],a=(u+U)/2,d=(U-u)*.5
  const A=a-2.455,B=a+2.455
  const low=[6.99,7.237,7.162,7.105][i],raised=[7.804,7.841,7.753,7.727][i]
  const c=i===1?0xe7dbc9:i===2?0xe5dfd4:stucco
  // Back wall begins behind the openings in the west balcony.
  skin(q,a,-(w+1.83)/2,2*d,w-1.83,.013,6.874,c,M.STUCCO)
  livingPair(q.sub(a,0),l,i,d,low,raised)
  lane(q.sub(a,-w,pi),l,i,d,raised)
  roofBreak(q,l,u,A,w,i?8.944:8.69,low,i?7.54:7.331,stucco)
  roofBreak(q,l,A,B,w,9.557-.023*i,raised,8.041-.043*i,c)
  roofBreak(q,l,B,U,w,i===3?8.656:8.943,i===3?6.965:7.154,i===3?7.274:7.53,c)
  vents(q.sub(a,0),l,i)
 }
 // Solid gable returns, high bath windows and the exposed short
 // metal rail at the open end of each living room balcony.
 for(let side of pair){
  const end=q.sub(side===1?D:0,-w/2,side===1?-h:h)
  const r=-side
  end.box(r*3.792,3.179,.008,1.942,.846,.136,0xbfae99,M.STUCCO)
  end.box(r*3.8,3.648,.014,2,.108,.183,taupe,M.METAL)
  end.box(r*3.774,4.071,.046,1.903,.043,.063,taupe,M.METAL)
  for(let s of pair)end.box(r*3.8+s*.881,3.843,.046,.052,.413,.058,taupe,M.METAL)
  wideLights(end,l,2.848*r,6.26,1.744,.225,2,.761)
  wideLights(end,l,-2.073*r,6.244,1.272,-.419,1,.741)
  downspout(end,-2.659*r,.079,7.036,eave,l,.143)
  // Hopper relief along the front elevation, near the downpipe.
  if(side===1){
   end.front(.321,1.895,.025,1.226,.717,taupe)
   end.front(.321,1.895,.042,1.121,.631,0x857c6e,M.FENCE)
   for(let s of pair)for(let j=0;j<3;j++)end.box(.321+s*.269,1.697+j*.186,.066,.477,.078,.074,0xaaa28d,M.STONE)
  }
 }
}
function wall(q,l,w,h,c){
 q.box(0,h/2+.124,0,w,h,.101,c,M.PLANK,31)
 q.box(0,h+.161,0,w+.012,.115,.151,ash,M.PLANK)
 const n=Math.ceil(w/1.971)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),h*.5+.174,0,.123,h+.184,.154,tint(c,.773),M.PLANK)
 if(l===2)for(let x=-w*.5+.111;x<w*.5;x+=.136)q.box(x,h*.5+.126,.017,.011,h-.085,.083,tint(c,.673),M.PLANK,21)
}
function fence(q,l,w,t,c){
 q.box(0,t+.141,0,w+.052,.065,.057,c,M.METAL)
 q.box(0,.242,0,w+.021,.061,.046,c,M.METAL)
 const n=Math.ceil(w/1.621)
 for(let j=0;j<=n;j++)q.box((j/n-.5)*w,t*.5+.196,0,.072,t+.128,.082,c,M.METAL)
 for(let j=-w*.5+.149;j<w*.5;j+=l?.137:.25)q.box(j,.5*t+.211,0,.026,t-.077,.023,c,M.METAL,15)
}
function trellis(f,l){
 const w=2.288
 f.box(0,2.431,0,w+.897,.193,.213,ash,M.PLANK)
 f.box(0,2.487,.476,w+.738,.137,.181,taupe,M.PLANK)
 for(let s of pair){
  f.box(s*w*.5,1.371,0,.188,2.547,.192,taupe,M.PLANK)
  f.box(s*w*.5,.891,0,.374,1.497,.349,0xb5a089,M.STONE,31)
  f.box(s*w*.5,1.671,0,.491,.125,.461,flax,M.STONE)
  f.beam([s*w*.5,1.993,0],[s*.719,2.384,0],.082,.114,ash,M.PLANK)
  f.beam([s*w*.5,2.037,.061],[s*w*.5,2.417,.487],.081,.099,taupe,M.PLANK)
 }
 for(let j=-5;j<=5;j++)f.box(j*.277,2.603,.093,.096,.171,1.443,taupe,M.PLANK)
 fence(f.sub(-1.049,-.517,h-.208),l,1.169,1.751,iron)
 f.box(1.136,1.771,.242,.588,.402,.104,0x4e4233,M.PLANK)
 sign(f,1.136,1.769,.304,.477,.228,'459',0xf2e4bf,'Serif',593,4)
 f.box(1.128,1.281,.231,.189,.347,.112,grateColor,M.METAL)
 for(let k=0;k<4;k++)for(let j of pair)f.front(1.127+.038*j,1.209+k*.058,.293,.049,.024,ash)
 if(!l)return
 // Dormant wisteria twists over the timber.
 const R=rng(45912)
 for(let s of pair)for(let k=0;k<6;k++){
  let p=[1.129*s+R.b(-.12,.13),1.602,R.b(-.095,.041)]
  for(let j=0;j<9;j++){
   const y=Math.min(2.683,1.876+j*.242)+R.b(-.08,.113)
   const t=[s*(1.111-j*j*.021)+R.b(-.202,.219),y,j>2?R.b(-.082,.614):R.b(-.124,.166)]
   f.pipe(p,t,.023,wood,M.PLANK,.012,5)
   p=t
  }
  if(k===1||k===4)bush(f,s*.768,2.633,.114,.29,.227,olive,R,l)
 }
}
const grateColor=0x424144


function kidney(q,l){
 // The pool outline is approximated from its ortho and a distinct
 // return gap with two rounded ends. It sits behind a separate gate.
 const ring=[434.371,343.541,434.24,342.167,434.389,340.814,434.807,339.229,
  435.511,338.58,436.373,338.229,437.144,338.291,437.778,338.467,
  438.414,338.962,438.782,339.566,438.913,340.762,438.853,341.821,
  438.311,343.09,437.84,344.221,437.788,345.176,437.946,346.997,
  437.628,348.137,437.131,348.771,436.32,349.042,435.509,349.063,
  434.703,348.776,434.046,348.211,433.855,347.494,433.89,346.177,
  434.004,345.313,434.236,344.761]
 q.b.poly([ring],.188,water,M.GLASS)
 for(let k=0;k<ring.length;k+=2){
  let f=segment(q.b,ring[k],ring[k+1],ring[(k+2)%ring.length],ring[(k+3)%ring.length])
  f.box(0,.209,0,f.len+.057,.121,.268,tint(almond,.953+(k%5)*.017),M.TRAVERTINE)
  if(l===2)for(let s of pair)f.box(0,.177,s*.132,f.len+.02,.044,.021,turquoise,M.LIMESTONE)
 }
 for(let [x,z,k] of [[438.644,341.318,-1],[433.931,347.192,1]]){
  for(let s of pair){
   const d=z+s*.348
   q.pipe([x,.162,d],[x,.581,d],.042,silver,M.CHROME)
   q.pipe([x,.581,d],[x-.217*k,.68,d],.042,silver,M.CHROME)
   q.pipe([x-.217*k,.68,d],[x-.56*k,.641,d],.042,silver,M.CHROME)
   q.pipe([x-.56*k,.641,d],[x-.644*k,.178,d],.042,silver,M.CHROME)
  }
 }
}
function recreation(q,l,nav){
 const rails=[[435.661,350.393,0,13.086],[435.679,335.846,0,13.128],[442.174,343.112,h,14.619],[429.186,343.119,h,14.679]]
 if(nav){
  nav.rect(q,435.681,343.118,13.151,14.624,.041)
  return
 }
 q.flat(435.692,.14,343.131,13.184,14.574,0xb29e8b,M.AGGREGATE)
 if(l)for(let j=1;j<8;j++)q.flat(435.711,.144,335.96+j*1.783,12.951,.017,brick)
 kidney(q,l)
 for(let [x,z,a,w] of rails)fence(q.sub(x,z,a),l,w,1.503,iron)
 const grill=q.sub(430.477,340.348,-h)
 grill.box(0,.568,0,2.707,.861,.8,taupe,M.SPLITFACE)
 grill.box(0,1.026,0,2.796,.101,.898,almond,M.LIMESTONE)
 grill.box(.203,1.24,0,1.127,.371,.669,charcoal,M.METAL)
 grill.box(.201,1.427,0,1.016,.167,.547,silver,M.METAL)
 grill.box(.202,1.353,.364,.943,.058,.106,zinc,M.METAL)
 grill.front(-.146,.695,.42,.702,.486,zinc,M.METAL)
 if(l)for(let j=-2;j<=2;j++)grill.disk(.218+j*.174,1.182,.365,.046,.046,silver,M.METAL,8)
 const R=rng(4596)
 for(let j=0;j<3;j++)chair(q.sub(440.976,345.594+j*1.217,h+.164-j*.124,.145),l,taupe,iron)
 for(let x of [430.442,433.641,440.83])pots(q,x,337.193,R,l,1.112,0xc16438)
 if(l)for(let z of [346.421,348.181]){
  q.box(431.57,.448,z,2.538,.121,.388,0x945739,M.PLANK)
  for(let s of pair)q.box(431.57+s*.973,.316,z,.139,.351,.369,wood,M.PLANK)
 }
 q.box(431.57,.861,347.257,2.771,.113,1.096,sienna,M.PLANK)
 q.box(431.57,.493,347.247,1.875,.654,.336,wood,M.PLANK)
}
function pavers(q,x,z,X,Z,w,t=.146){
 const f=segment(q.b,x,z,X,Z)
 f.flat(0,t,0,f.len+.075,w,0x948371,M.BRICKWALK)
 for(let s of pair)f.flat(0,t+.002,w*.49*s,f.len+.046,.044,tint(brick,.711))
}
function garden(q,l,nav){
 const gate=q.sub(440.049,411.044)
 recreation(q,l,nav)
 if(nav){
  for(let s of pair)nav.post(gate,s*1.144,0,.224)
  nav.rect(gate,-.967,-.563,.173,1.126,.04)
  nav.rect(q,436.939,411.079,3.937,.133,.081)
  nav.rect(q,442.449,411.075,2.491,.134,.07)
  nav.rect(q,453.698,412.56,.127,2.953,.076)
  nav.rect(q,448.661,413.876,9.936,.165,.069)
  nav.rect(q,443.714,412.589,.161,2.778,.061)
  nav.rect(q,438.841,385.087,.114,46.144,.041)
  return
 }
 // At Homer a short lath fence is flanked by the cedar gate pier,
 // smooth plaster spandrel, exposed blue pipes and the paver walk.
 trellis(gate,l)
 pavers(q,440.056,414.308,440.056,410.629,1.928)
 pavers(q,440.056,410.629,440.105,403.103,1.713)
 pavers(q,440.105,403.113,439.931,359.904,1.73)
 pavers(q,439.931,359.914,441.411,351.377,1.722)
 pavers(q,441.408,351.39,443.007,351.322,1.449,.143)
 pavers(q,443.007,351.318,443.007,344.319,1.406,.15)
 pavers(q,443.007,344.332,444.921,343.829,1.422,.155)
 pavers(q,444.929,343.826,456.431,343.719,1.416)
 for(let i=0;i<4;i++)for(let s of pair){
  const z=346.195+(P[i*2]+P[i*2+2])/2+s*1.209
  pavers(q,440.657,z,442.322,z,1.717,.145)
 }
 wall(q.sub(436.973,411.079),l,3.936,1.779,0x897661)
 wall(q.sub(438.841,385.087,h),l,46.158,1.918,0x8a8170)
 fence(q.sub(442.436,411.075),l,2.431,1.291,0x534c46)
 fence(q.sub(448.661,413.876),l,10.006,1.219,iron)
 for(let x of [443.714,453.698])fence(q.sub(x,412.552,h),l,2.646,1.269,iron)
 const p=q.sub(449.783,411.42)
 p.box(0,.361,-.05,1.321,.488,.63,0x8a8e81,M.METAL)
 for(let j=0;j<3;j++){
  const x=-.404+j*.347
  p.pole(x,.142,.172,.742,.056,0x3e7182,M.METAL,.056,7)
  p.pole(x,.142,.914,.182,.122,0x4385a0,M.METAL,.122,7)
  p.pipe([x,1.126,.142],[x+.17,1.181,.142],.053,ash,M.METAL)
  p.ball(x+.189,1.184,.134,.101,0xaf5426,M.METAL,.081,.117,7)
 }
 border(q.sub(447.116,412.751),l,4.662,1.113,.561,olive,0xd6a878,45902)
 border(q.sub(451.721,412.316),l,1.476,1.217,.969,green,0,45903)
 border(q.sub(441.614,394.372,h),l,8.821,1.247,1.344,olive,0xd59d68,45904,true)
 border(q.sub(442.28,373.922,h),l,7.973,1.088,.941,fern,0,45905,true)
 border(q.sub(442.264,359.466,h),l,5.432,.914,1.083,green,0,45906)
 border(q.sub(436.397,354.428,h),l,6.02,1.543,1.294,olive,0xb78b81,45907,true)
 const R=rng(45985)
 if(l){
  for(let j=0;j<23;j++)tuft(q,441.356+R()*.188,.124,356.173+R()*49.716,.318,R.b(.198,.474),olive,R)
  for(let j=0;j<8;j++){
   let z=349.861+j*8.076
   let b=q.sub(441.696,z)
   bush(b,.087,.145,.09,.523,.814,green,R,l,j%3===1?0xdbb08a:0)
   b.pole(-.488,-.055,.145,.552,.049,iron,M.METAL,.046,7)
   b.pole(-.488,-.055,.691,.111,.073,amber,M.GLOW,.073,7)
   b.pole(-.488,-.055,.806,.067,.143,iron,M.METAL,.073,7)
   if(j%2)pots(q,443.221,z+.577,R,l,.867,0xeda65e)
  }
 }
 // A shared concrete strip leads onto Downing Lane.
 q.flat(455.907,.138,378.362,4.8,64.756,0x988572,M.AGGREGATE)
 border(q.sub(455.272,352.923),l,1.411,1.048,.461,green,0,45927)
 border(q.sub(457.021,369.185),l,1.034,.813,.368,olive,0,45928)
}
function townhouses(b,r,l,nav){
 const q=new Frame(b,443.79,346.2,h+.001238)
 garden(new Frame(b),l,nav)
 if(nav){
  for(let i=0;i<4;i++){
   let u=(P[i*2]+P[i*2+2])*.5
   nav.rect(q,u,.944,4.566,1.96,.047)
   nav.rect(q,u,1.961,.424,.277,.043)
  }
  return
 }
 eavesAndWalls(q,l)
}
export function installHomerLane(d){
 // The automated crowns appeared in the steps, just behind the little
 // center trunks. Keep each crown, placing its trunk between the cheeks.
 for(let [x,z,X,Z] of [[442.6,402.52,441.747,402.568],[441.5,386,441.633,386.295],[440.75,370.75,441.584,370.20]]){
  const t=d.t.find(t=>t[0]===x&&t[1]===z)
  if(t){t[0]=X;t[1]=Z}
 }
}
export const homerLane={51747:townhouses}

