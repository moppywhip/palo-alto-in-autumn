// Birge Clark's early four-unit corner at Addison. A deep cross gable
// running out to Cowper, two unequal roof peaks facing Addison and a
// much smaller upper unit tucked under the oak at the back of the lot.
import {Frame,unit} from './mesh.js'
import {M,rng,tint,pi} from './palette.js'
import {sign} from './atlas.js'
import {skin,pair,cart,chimney,border,landing,pave} from './eastHomeParts.js'
import {profile,spindles} from './carpentry.js'
import {hipped,sconce,transomDoor,downspout} from './woodwork.js'
import {shakes} from './eastHome939.js'
import {stairWell} from './eastHomeTriplex.js'
import {highSash} from './eastHomeEmma.js'
import {parkKip} from './eastHomeKipling.js'
import {boxDoor} from './eastHomeModern.js'
import {gardenTree,tuft,pots} from './garden.js'
import {bench,chair} from './props.js'

const h=pi*.5,black=0x363738,bronze=0x65533e,ivory=0xece3ca,white=0xf5eedc,ecru=0xd9c6a5
const shakesColor=0x9f8567,sideColor=0x94805f,backColor=0x92856c,wall=0xb8a68a,shadow=0x494037
const roof=0x776657,soffit=0xc6b498,fir=0x435736,alder=0x77533b,oak=0xb37950,strip=0x684d38
const brick=0x9d4f3b,stone=0xa38a6a,glass=0x768382,slate=0x565b56,post=0xe0dcc9
const door=0x334b44,trim=0xe3deca,cream=0xe8dbc2,sage=0x798943,willow=0x627335,plum=0x91343e
const turf=0x808240,mahogany=0x814e39,rose=0xb74a66,rust=0xbb5c3f,honey=0xdaa441,leaf=0x516834
const concrete=0xb7aa94,curb=0xa19482,fern=0x7d883e,slab=0xb8a987,floor=0x8d6547
export const clarkCars=[[525.021,665.621,.071,1,0x877764,.149]]
export function installClark(data){
 const row=data.b.find(r=>r[0]===50757)
 if(!row)return
 // The city ring bridges across the roof over a sheltered rear patio.
 // The two upper-storey walls sit on the north side of this outline.
 row[4]=[526.14,687.33,533.28,687.5,533.51,677.53,539.664,677.699,
  539.724,674.249,546.368,674.319,546.55,666.04,536.38,665.8,536.32,668.3,
  533.32,668.23,533.39,665.42,529.08,665.32,529.02,667.87,524.17,667.75,
  523.94,677.27,526.37,677.33]
 row[5]=13
 row[7]=[0,3,13,15]
}
// Small hipped tips cover the last metre of the two gables. A short
// length of ridge remains behind each tip. The tips end independently.
function clipped(q,l,w,d,y,t,run,body){
 let s=w/2,D=t-y,V=run||.093
 let apex=q.p(0,t,-V),a=q.p(-s,y,0),b=q.p(s,y,0)
 q.b.tri(a,b,apex,roof,M.ROOF,unit(-q.v*D,V,q.u*D),[-s/2.4,0,s/2.4,0,0,Math.hypot(D,V)/2.4])
 q.box(0,y-.047,0,w+.071,.133,.099,ivory,M.PLANK)
 q.box(0,y-.126,-.173,w+.044,.061,.316,cream,M.PLANK)
 for(let k of pair){
  const A=q.p(k*s,y,0),B=q.p(k*s,y,-d),C=q.p(0,t,-d)
  const N=unit(k*D*q.u,s,k*D*q.v),a=Math.hypot(s,D)/2.554
  q.b.tri(A,B,C,roof,M.ROOF,N,[0,0,d/2.521,0,d/2.521,a])
  q.b.tri(A,C,apex,roof,M.ROOF,N,[0,0,d/2.521,a,V/2.521,a])
  q.beam([k*s,y+.019,.027],[0,t+.019,-V],.067,.108,tint(roof,1.27),M.ROOF)
  q.box(s*k,y-.049,-d*.5,.126,.154,d+.063,ivory,M.PLANK)
 }
 q.box(0,t+.017,-(V+d)*.5,.102,.064,d-V,tint(roof,1.173),M.ROOF)
 if(!l)return
 for(let i=0,n=Math.round(w/.541);i<n;i++){
  q.box(w*((i+.5)/n-.5),y-.16,-.191,.064,.11,.377,tint(soffit,.882),M.PLANK)
 }
}
function clarkSash(f,l,u,y,w,n,t=1.478,drop=0){
 const q=f.sub(u,.027)
 highSash(q,l,0,y,w,t,n,white,glass,.052,drop,trim)
 q.box(0,y+t/2+.077,.137,w+.29,.078,.112,ivory,M.PLANK)
 if(!l)return
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  for(let r of [-1,1])q.box(x+r*w/n*.157,y+t*.242,.169,.023,t*.468,.024,white,M.PLANK)
  q.box(x,y+t*.249,.169,w/n-.087,.026,.026,white,M.PLANK)
 }
 q.box(0,y-t/2-.121,.161,w+.343,.083,.183,trim,M.PLANK)
 for(let s of pair){
  q.box(s*(w*.5-.028),y-t/2-.232,.15,.113,.142,.093,ivory,M.PLANK)
 }
}
function gooseneck(q,l,x,y,z){
 if(!l)return
 q.box(x,y,z+.063,.166,.192,.091,black,M.METAL)
 q.pipe([x,y+.062,z+.086],[x,y+.156,z+.289],.024,black,M.METAL,.023,6)
 q.pipe([x,y+.156,z+.289],[x,y+.033,z+.346],.023,black,M.METAL,.023,6)
 q.pole(x,z+.346,y-.072,.137,.211,bronze,M.METAL,.069,8)
 q.ball(x,y-.094,z+.346,.072,0xffe0ad,M.GLOW,.083,.073,7)
}
function clarkDoor(q,l,n,base,c=door){
 transomDoor(q,.048,base,c,ivory,l,4)
 q.box(0,base+2.266,.145,1.523,.123,.277,trim,M.PLANK)
 if(l){
  q.box(.758,base+1.378,.093,.26,.111,.047,alder,M.PLANK)
  sign(q,.758,base+1.377,.119,.217,.103,String(n),white,'Fraunces',626,2)
  gooseneck(q,l,-.779,base+1.986,.063)
  q.box(0,base+.012,.459,.846,.027,.424,0x866346,M.FABRIC)
 }
}
function cottage971(q,l){
 skin(q,-1.144,-14.746,9.676,9.486,.078,2.991,sideColor,M.SHAKE)
 const f=q.sub(-6.004,-14.74,h)
 profile(f,[[-5.037,2.866],[.063,4.795],[5.016,2.909]],9.84,roof,shakesColor,cream,l,M.SHAKE,M.ROOF,.444)
 f.box(0,.263,0,9.524,.366,.177,0x937951,M.STONE)
 f.box(0,.45,.032,9.518,.076,.143,ivory,M.PLANK)
 shakes(f,l,0,.001,9.479,.469,2.858,97107,shakesColor,1.931)
 clarkSash(f,l,-2.402,1.731,3.349,4,1.49,.285)
 clarkSash(f,l,.521,1.763,1.713,2,1.428,.034)
 // The prominent low pent facing the street projects beyond the
 // trace, partly surrounding the turn into the porch.
 let p=f.sub(3.296,.023)
 clarkDoor(p,l,971,.457)
 p.box(-.008,.239,.726,2.801,.411,1.514,stone,M.STONE)
 p.box(-.013,.446,.762,2.858,.076,1.579,tint(cream,.848),M.STONE)
 landing(p.sub(.06,1.527),l,1.849,.73,.474,2,concrete)
 p.beam([0,2.877,-.139],[0,2.545,1.918],.143,3.121,roof,M.ROOF)
 p.box(0,2.541,1.92,3.168,.157,.152,ivory,M.PLANK)
 for(let s of pair){
  let x=1.235*s
  p.box(x,.742,1.352,.388,.621,.372,shakesColor,M.SHAKE)
  p.box(x,1.059,1.352,.449,.096,.435,trim,M.PLANK)
  p.box(x,1.813,1.352,.181,1.496,.184,ivory,M.PLANK)
  p.box(x,2.407,1.352,.27,.116,.273,white,M.PLANK)
  p.beam([s*1.418,2.804,-.045],[s*1.418,2.484,1.913],.144,.104,white,M.PLANK)
  f.box(4.644*s,1.599,.046,.143,2.711,.133,ivory,M.PLANK)
  f.beam([s*4.858,2.862,.393],[.041,4.745,.396],.084,.093,white,M.PLANK)
  if(l){
   p.beam([x,2.092,1.413],[x-s*.377,2.594,1.413],.089,.132,cream,M.PLANK)
   p.box(s*1.219,.704,.735,.277,.487,1.327,shakesColor,M.SHAKE)
   p.box(s*1.219,.965,.726,.329,.061,1.337,ivory,M.PLANK)
  }
 }
 f.box(.056,3.853,.079,1.279,.548,.11,ivory,M.PLANK)
 f.box(.056,3.853,.153,1.106,.433,.061,shadow,M.PLANK)
 if(l){
  for(let j=0;j<6;j++)f.box(.056,3.643+j*.076,.187,1.134,.039,.076,trim,M.PLANK)
  for(let s of pair)for(let j of [1.702,3.613]){
   let y=4.648-j*.374
   f.box(s*j,y-.196,.239,.116,.154,.622,ivory,M.PLANK)
   f.beam([s*j,y-.551,.058],[s*j,y-.212,.418],.092,.12,trim,M.PLANK)
  }
  for(let k=0;k<6;k++)p.box(-1.061+k*.44,2.473,1.682,.094,.105,.384,soffit,M.PLANK)
  downspout(f,-4.692,.134,2.925,bronze,l,.216)
  pots(p,-.913,.989,rng(9712),l,.823,rust,.482)
  pots(p,1.18,1.823,rng(9714),l,.921,rose,.141)
 }
 // Northern kitchen and entry to the upper residence beside the drive.
 skin(q,.991,-20.756,4.28,2.581,.09,2.945,backColor,M.SHAKE)
 let p2=q.sub(-1.167,-20.788,h)
 profile(q.sub(1.013,-22.077,pi),[[-2.44,2.849],[-.014,3.561],[2.401,2.861]],4.237,roof,wall,cream,l,M.SHAKE,M.ROOF,.186)
 let returnFace=q.sub(1.013,-22.085,pi)
 for(let s of pair)clarkSash(returnFace,l,.968*s,1.721,1.301,2,1.192,.373)
 clarkSash(p2,l,-.083,1.589,1.378,2,1.269)
 clarkSash(q.sub(-3.476,-19.537,pi),l,0,1.599,2.867,3,1.32,.578)
 chimney(q.sub(-1.774,-15.292),l,.578,.728,3.335,5.143,0x95523d)
}
function cottage505(q,l){
 skin(q,0,-5.023,7.116,10.042,.107,2.986,shakesColor,M.SHAKE)
 profile(q.sub(.008,-2.718),[[-4.037,2.913],[-.163,4.438],[3.993,2.971]],10.498,roof,wall,trim,l,M.SHAKE,M.ROOF,.047)
 clipped(q.sub(1.947,.534),l,3.793,5.941,3.011,3.71,.242,wall)
 clipped(q.sub(-1.201,1.921),l,5.468,6.091,2.975,4.044,1.209,wall)
 skin(q,-1.253,.751,4.411,1.544,.111,2.981,shakesColor,M.SHAKE)
 q.box(1.939,.261,.007,3.339,.342,.133,stone,M.STONE)
 q.box(-1.21,.274,1.514,4.498,.397,.11,stone,M.STONE)
 let a=q.sub(-1.239,1.529)
 shakes(a,l,0,.027,4.388,.419,2.971,50501,0xa1896c)
 clarkSash(a,l,.017,1.662,3.377,4,1.52,.182)
 clarkDoor(q.sub(2.319,.016),l,505,.476)
 q.box(2.315,.293,.714,2.172,.347,1.449,stone,M.STONE)
 q.box(2.29,.458,.718,2.237,.081,1.491,0xbdab8e,M.STONE)
 landing(q.sub(2.298,1.443),l,1.804,.746,.499,3,concrete)
 q.beam([2.241,2.896,.06],[2.241,2.721,1.598],.096,2.504,roof,M.ROOF)
 q.box(2.239,2.691,1.605,2.546,.112,.114,ivory,M.PLANK)
 q.box(2.265,2.701,1.219,2.433,.092,.254,trim,M.PLANK)
 for(let x of [1.228,3.294])q.box(x,1.559,1.232,.153,2.192,.151,ivory,M.PLANK)
 for(let s of pair){
  a.box(s*2.105,1.646,.052,.135,2.632,.117,ivory,M.PLANK)
  a.box(s*2.031,.444,.112,.181,.111,.188,ivory,M.PLANK)
  let f=q.sub(s*3.543,-5.007,-s*h)
  shakes(f,l,0,.029,9.9,.363,2.939,50519+s,sideColor)
  for(let x of [-3.608,-.456,2.816])clarkSash(f,l,x,1.634,x===-.456?2.196:1.684,x===-.456?3:2,1.392,x<0?.329:.037)
  f.box(0,.274,.057,9.939,.227,.138,stone,M.STONE)
  if(l){
   for(let x of [-4.878,4.891])downspout(f,x,.123,2.878,bronze,l,.337)
   a.box(s*1.672,2.863,.187,.116,.109,.433,cream,M.PLANK)
  }
 }
 if(l){
  let R=rng(50518)
  pots(q,1.224,2.032,R,l,.843,honey)
  pots(q,3.475,1.882,R,l,1.078,plum)
  a.box(-.003,.829,.269,3.702,.237,.422,alder,M.PLANK)
  for(let s of pair)a.box(s*1.324,.662,.164,.124,.347,.277,tint(alder,.862),M.PLANK)
  for(let j=0;j<14;j++)tuft(a,R.b(-1.741,1.731),.898,R.b(.201,.353),R.b(.218,.437),R.b(.156,.313),R.pick([fir,sage,leaf]),R)
 }
}


function cottage507(q,l){
 // The low gable near the garden passes in front of a lean-to. The
 // north wall is under the upper studio, which has its own shorter hip.
 skin(q,6.62,-12.939,6.109,5.991,.117,2.893,backColor,M.SHAKE)
 profile(q.sub(9.758,-12.548,-h),[[-2.838,2.668],[-.189,3.669],[2.836,2.654]],6.627,roof,shakesColor,cream,l,M.SHAKE,M.ROOF,.259)
 let p=q.sub(6.716,-9.927)
 clarkDoor(p.sub(-1.742,.031),l,507,.366,mahogany)
 clarkSash(p,l,1.131,1.535,2.973,3,1.45,.391)
 let g=q.sub(9.719,-12.694,-h)
 clarkSash(g,l,.018,1.478,2.636,3,1.264,.241)
 p.box(0,.214,1.457,5.874,.214,3.187,0x876047,M.PLANK)
 p.box(.011,.352,1.467,5.978,.103,3.196,floor,M.PLANK)
 let curb=p.sub(-1.694,3.045)
 landing(curb,l,1.653,.672,.397,2,concrete)
 if(l){
  let R=rng(50771)
  for(let j=0;j<18;j++)p.box(0,.408,.041+j*.171,5.841,.018,.016,strip,M.PLANK)
  for(let [x,z] of [[-2.709,2.694],[2.721,2.773],[2.571,.611],[-.471,.552]]){
   pots(p,x,z,R,l,R.b(.791,1.246),R.pick([rose,honey,plum]),.417)
  }
  chair(p.sub(1.936,1.156,-.981,.411),l,alder)
  chair(p.sub(.326,1.158,.747,.411),l,alder)
  p.pole(1.17,2.154,.407,.616,.067,bronze,M.METAL)
  p.pole(1.17,2.154,1.031,.054,.52,alder,M.PLANK,.538,12)
  p.pole(1.17,2.154,1.089,.244,.094,rust,M.STONE,.153,8)
  tuft(p,1.17,1.316,2.154,.474,.383,leaf,R)
 }
 skin(q,11.186,-18.781,10.085,5.891,.107,5.048,wall,M.CLAP)
 hipped(q.sub(11.189,-18.761),10.985,6.731,5.074,6.218,roof,cream,l,.159)
 // The thin band on the survey at roof height 2.24 marks the lower
 // south eave. Its patio posts return to the front of the garden.
 skin(q,12.904,-14.859,6.729,2.29,.11,2.217,shakesColor,M.SHAKE)
 q.beam([13.117,2.855,-16.175],[13.117,2.176,-13.239],.135,6.823,roof,M.ROOF)
 q.box(13.154,2.139,-13.254,6.977,.126,.133,cream,M.PLANK)
 for(let x of [10.045,13.124,16.086])q.box(x,1.178,-13.492,.14,2.099,.138,ivory,M.PLANK)
 clarkSash(q.sub(12.945,-13.683),l,-1.423,1.402,1.837,2,1.251)
 clarkSash(q.sub(12.938,-13.682),l,1.612,1.423,1.517,2,1.161)
 for(let [x,z,a,w]of [[11.191,-15.823,0,9.928],[11.207,-21.783,pi,9.946],[16.253,-18.747,-h,5.889],[6.126,-18.726,h,5.85]]){
  let f=q.sub(x,z,a)
  f.box(0,2.637,.039,w,.146,.164,ivory,M.PLANK)
  if(a===h)boxDoor(f.sub(1.731,.079,0,2.697),l,door,true,'965')
  let n=w>8?3:2
  for(let j=0;j<n;j++){
   let u=w*((j+.5)/n-.5)
   if(j===1&&a===h)continue
   clarkSash(f,l,u,3.884,w>8?2.074:1.639,2,1.134,j?.207:.551)
   if(a===pi||a===-h)clarkSash(f,l,u,1.493,1.558,2,1.154,.377)
  }
 }
 let upper=q.sub(6.106,-17.201,h)
 upper.box(-.547,2.617,.949,3.202,.174,1.996,floor,M.PLANK)
 upper.box(-.529,2.514,1.817,3.304,.139,.206,ivory,M.PLANK)
 for(let x of [-2.003,.972])upper.box(x,1.807,1.751,.139,3.408,.138,trim,M.PLANK)
 spindles(upper,-.509,1.768,2.657,3.009,.927,trim,l,false)
 spindles(upper.sub(.944,.873,-h),0,0,2.639,1.719,.937,trim,l,false)
 stairWell(upper.sub(-2.123,1.054,h),l,4.239,14,2.681,1.347,0x846549,ivory)
 if(l){
  sconce(upper,.817,4.372,.106,l)
  for(let j=0;j<2;j++)pots(upper,-1.76+j*.577,.343,rng(96512+j),l,.783,rose,2.71)
 }
}
function clarkGarden(q,l){
 q.flat(3.821,.121,-6.865,24.563,28.881,turf,M.GRASS)
 q.flat(-7.579,.126,-6.274,2.132,27.642,tint(turf,1.073),M.GRASS)
 pave(q.sub(2.302,2.073),1.482,6.371,.148,slab,M.AGGREGATE,4)
 pave(q.sub(-7.619,-11.412,h),1.513,2.076,.149,slab,M.AGGREGATE,2)
 pave(q.sub(-.83,-21.683,h+.041),3.695,8.678,.15,concrete,M.CONCRETE,3)
 pave(q.sub(4.957,-6.597),1.047,14.786,.142,0x927659,M.BRICKWALK,7)
 pave(q.sub(4.062,-16.283),1.983,7.632,.144,curb,M.CONCRETE,5)
 // A mature oak in the survey stands beside the other apartment, above
 // the tiny deck at the head of the stair. The stone-lined bed traces
 // the two curves in the point cloud at the curb.
 let R=rng(971522)
 border(q.sub(-5.991,-1.672,h),l,11.639,1.097,.528,leaf,0,97136)
 border(q.sub(-7.063,-15.634,h),l,5.118,.989,.666,willow,honey,97117)
 border(q.sub(-4.208,-5.019,h),l,7.596,.914,.849,fir,rose,97118)
 border(q.sub(-1.337,2.119),l,4.509,.815,.716,leaf,rose,50515)
 border(q.sub(4.136,-1.517,h),l,3.851,.732,.617,sage,plum,505318)
 border(q.sub(10.986,-2.357,.461),l,6.064,1.658,1.192,willow,honey,505025)
 border(q.sub(9.336,4.939,.378),l,4.783,1.468,1.012,fir,plum,505024)
 border(q.sub(14.661,5.052,-.692),l,4.378,.961,1.369,leaf,rose,505022)
 border(q.sub(17.212,-9.593,h),l,6.449,.982,.873,fir,0,505027)
 if(l){
  gardenTree(q,6.423,-.58,4.328,1.839,0x944328,50725,l)
  gardenTree(q,14.99,-8.051,3.79,1.762,0x93852d,50724,l)
  gardenTree(q,-3.535,3.96,3.674,1.563,0x7a3c22,50723,l)
  bench(q.sub(11.724,-1.051,pi-.24,.154),1.836,l,alder)
  for(let i=0;i<38;i++){
   let a=2.43+i*.091
   let x=-1.941+Math.cos(a)*4.391,z=.563-Math.sin(a)*3.282
   if(x<1.254){
    q.ball(x,.168,z,R.b(.125,.193),tint(curb,R.b(.773,1.229)),M.STONE,.083,R.b(.097,.149),5)
    if(i%2===1)tuft(q,x+.08,.129,z-.247,R.b(.364,.551),R.b(.197,.439),R.pick([sage,fern,leaf]),R)
   }
  }
  for(let i=0;i<3;i++)cart(q.sub(-.436-.658*i,-20.288,.027+pi),l,[0x474845,0x334b39,0x2c4757][i])
  for(let [x,z,a,tags] of [[4.142,5.529,-.096,['505','507']],[-7.737,-19.431,h,['965','971']]]){
   const p=q.sub(x,z,a)
   p.box(0,.612,0,.1,1.089,.116,bronze,M.PLANK)
   p.box(0,.997,.067,.648,.068,.363,alder,M.PLANK)
   for(let j=0;j<2;j++){
    let u=(j-.5)*.303
    p.box(u,1.167,.032,.278,.26,.458,0x49504b,M.METAL)
    p.box(u,1.18,.282,.264,.229,.044,door,M.METAL)
    sign(p,u,1.155,.318,.188,.096,tags[j],ivory,'Sans',621,3)
    p.box(u,1.241,.312,.129,.021,.024,bronze,M.METAL)
   }
  }
 }
}
function clarkCorner(b,r,l,nav){
 let q=new Frame(b,529.71,687.411,.024)
 if(nav){
  parkKip(nav,clarkCars[0])
  nav.rect(q,-6.932,-11.462,1.869,2.743,.063)
  nav.rect(q,-1.248,.734,4.437,1.57,.025)
  nav.rect(q,2.274,1.062,2.273,2.156,.048)
  nav.rect(q,6.701,-8.461,5.913,3.224,.039)
  nav.rect(q,12.785,-13.608,6.611,.479,.051)
  nav.rect(q,11.712,-1.049,1.761,.603,.054)
  for(let [x,z] of [[6.423,-.58],[14.99,-8.051],[-3.535,3.96],[4.142,5.529],[-7.737,-19.431]])nav.post(q,x,z,.147)
  return
 }
 cottage971(q,l)
 cottage505(q,l)
 cottage507(q,l)
 clarkGarden(q,l)
}
export const birgeClark={50757:clarkCorner}

