// The house on the other Ramona corner. The recessed entrance
// faces Lincoln, behind a red brick half wall. The large west
// dormer, overhanging sills and flared lower eave face Ramona.
import {lincolnRoofs} from '../geo/lincoln.js'
import {M,pi,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {sash} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {shell,clipped,cedarFence} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {bush,gardenTree,greens} from './garden.js'
import {strapLeaves} from './straps.js'

const roof=0x75655d,rust=0x945537,grain=0x985434,oak=0x86503a,shake=0x935438,dark=0x553728
const chalk=0xf1ebd9,cream=0xe4dcc5,shadow=0x766553,bronze=0x6b543c,stone=0x918275
const red=0x9a533d,brick=0xa6604c,clay=0x995846,earth=0x623d2a,faded=0x7f6956
const door=0x313e42,soot=0x292729,tin=0xb7ac94,glass=0x91a4a6

export function copelandGarden(d){
 const rest=[]
 for(let i=0;i<d.shrub.length;i+=3){
  const x=d.shrub[i]/8,z=d.shrub[i+1]/8
  if(x>=92.773&&x<125.216&&z>852.459&&z<867.72)continue
  rest.push(...d.shrub.slice(i,i+3))
 }
 d.shrub=rest
 for(let t of d.t){
  if(t[0]===104.48&&t[1]===853.26)t.splice(0,9,104.763,853.298,6,6.504,2.684,.214,0,0,[6,98,-151,-66,-69,33,-21])
  if(t[0]===122&&t[1]===862.5)t[8][0]=16
 }
 d.t.push([96.667,865.876,3,9.54,3.39,.296,0,0,[16,-58,144,57,-93,127,74]])
}
function cornice(q,w,y,c,l){
 q.box(0,y,.035,w,.181,.187,c,M.PLANK)
 q.box(0,y+.089,.066,w+.037,.046,.23,tint(c,1.083),M.PLANK)
 if(!l)return
 q.box(0,y-.082,.061,w+.028,.034,.212,tint(c,.871),M.PLANK)
 if(l!==2)return
 const n=Math.ceil(w/.094)
 for(let j=0;j<n;j++)q.box(((j+.5)/n-.5)*(w-.072),y+.016,.139,.051,.048,.047,c,M.PLANK)
}

function trim(q,x,y,w,h,l){
 // Pair of casement leaves with transoms either side of
 // the large undivided central light.
 const a=q.sub(x,.015,0,y),sw=w*.184
 a.box(0,0,.039,w+.105,h+.084,.093,chalk,M.PLANK)
 a.front(0,.007,.104,w-.066,h-.04,glass,M.WINDOW,[.012,0,.988,1])
 a.box(0,-h/2-.028,.076,w+.209,.079,.215,chalk,M.PLANK)
 if(!l)return
 for(let k of [-1,1]){
  a.box(k*(w/2-.024),0,.11,.055,h+.064,.038,chalk,M.PLANK)
  a.box(k*(w/2-sw),0,.132,.094,h+.036,.078,chalk,M.PLANK)
  a.box(0,k*(h/2-.023),.112,w,.055,.061,chalk,M.PLANK)
  const t=a.sub(k*(w/2-sw/2),.127)
  t.box(0,0,0,.031,h-.057,.032,chalk,M.PLANK)
  for(let j=-1;j<=1;j++)t.box(0,j*h/4,.004,sw-.066,.028,.046,chalk,M.PLANK)
 }
 a.box(0,0,.119,.064,h,.054,chalk,M.PLANK)
 a.box(0,h/2+.068,.077,w+.135,.043,.175,cream,M.PLANK)
}

function dormer(b,l){
 const [front,south,back,north]=shell(b,'1103dormer',l,shake,cream,roof,3.461,M.SHAKE,M.ROOF,null,
  (_,idx)=>idx===2)
 // The cheeks and sills cast separate shadows on the steep roof.
 for(let x of [-1.909,1.902]){
  const q=front.sub(x,0)
  sash(q,0,5.035,.025,1.759,.983,3,chalk,l,-2,glass,false)
  q.box(0,4.492,.097,2.512,.089,.389,chalk,M.PLANK)
  q.box(0,4.385,.059,2.432,.129,.285,cream,M.PLANK)
  if(l){
   q.box(0,4.328,.055,2.385,.043,.327,chalk,M.PLANK)
   q.box(0,4.446,.099,2.469,.039,.387,cream,M.PLANK)
   for(let k of [-1,1])q.box(k*.935,5.029,.061,.057,1.088,.117,cream,M.PLANK)
  }
 }
 front.box(0,4.511,.094,7.841,.064,.169,cream,M.PLANK)
 cornice(front.sub(0,.481),8.926,5.479,cream,l)
 if(!l)return
 coursing(front,7.727,4.551,5.502,shake,l)
 front.box(0,5.597,.247,7.881,.043,.595,cream,M.PLANK)
 for(let q of [north,south])q.box(0,5.106,.019,1.796,.042,.049,tint(cedarShade,.81),M.PLANK)
}
const cedarShade=0x8e6148

function entrance(wall,doorway,l){
 const h=.516
 const q=doorway.sub(.651,0)
 // Dark, two-light door viewed from the brick step on Lincoln.
 q.box(0,1.565,.082,1.078,2.168,.169,chalk,M.PLANK)
 q.box(0,1.529,.164,.941,2.016,.073,door,M.PLANK)
 if(l){
  for(let k of [-1,1]){
   const x=k*.209
   q.front(x,2.254,.204,.319,.249,0x7b8986,M.WINDOW,[0,0,1,1])
   for(let s of [-1,1]){
    q.box(x+s*.173,2.26,.211,.035,.313,.039,tint(door,.817),M.PLANK)
    q.box(x,2.26+s*.139,.213,.331,.031,.047,tint(door,1.071),M.PLANK)
   }
   for(let [y,H]of [[1.724,.649],[.979,.384]]){
    q.front(x,y,.204,.336,H,tint(door,1.082),M.PLANK)
    for(let s of [-1,1]){
     q.box(x+s*.17,y,.219,.026,H+.018,.025,tint(door,.775),M.PLANK)
     q.box(x,y+s*H/2,.222,.34,.032,.038,tint(door,s>0?.735:1.21),M.PLANK)
    }
   }
  }
  q.box(0,1.315,.217,.334,.067,.038,0x7a7c76,M.METAL)
  q.box(-.421,1.543,.212,.054,.224,.048,bronze,M.METAL)
  q.ball(-.421,1.541,.26,.043,bronze,M.METAL)
  q.box(0,.536,.132,.991,.043,.324,0x686052,M.METAL)
  sconce(q,-1.079,2.077,.212,l)
  q.box(-.963,1.581,.047,.147,.095,.054,door,M.METAL)
 }
 const w=doorway.sub(0,.055)
 w.box(0,h/2,1.259,3.052,h,2.883,brick,M.BRICK)
 w.flat(0,h+.006,1.274,3.067,2.813,red,M.BRICKWALK)
 w.box(1.356,.988,1.285,.303,.941,2.53,brick,M.BRICK)
 w.box(1.349,1.473,1.273,.342,.083,2.596,clay,M.BRICKWALK)
 w.box(1.351,1.222,2.415,.362,1.45,.367,red,M.BRICK)
 w.box(1.351,2.341,2.415,.162,.779,.171,chalk,M.PLANK)
 w.box(1.351,1.954,2.415,.313,.097,.309,chalk,M.PLANK)
 w.box(1.351,2.623,1.284,.221,.294,2.739,cream,M.PLANK)
 w.box(0,2.759,2.422,3.034,.239,.249,chalk,M.PLANK)
 w.box(.011,2.812,1.451,3.081,.086,3.021,cream,M.PLANK)
 if(l===2)for(let j=0;j<24;j++)
  w.box(-1.417+j*.125,2.766,1.455,.012,.012,2.944,tint(cream,.821),M.PLANK)
 if(l){
  for(let i=0;i<13;i++){
   const X=-1.426+i*.223
   w.box(X,.484,2.676,.218,.079,.34,tint(clay,.9+i%3*.083),M.BRICK)
  }
  w.box(-.066,.263,2.866,2.978,.139,.348,clay,M.BRICK)
  w.box(-.066,.348,2.879,3.021,.067,.359,tint(orangeBrick,1.032),M.BRICKWALK)
 }
 sash(wall,0,1.864,.061,1.677,.909,3,cream,l,-2,glass)
}
const orangeBrick=0xaf6a51

function lincolnGable(q,l){
 // A small central light within the original steep gable. The
 // upper dormer widens out above the shallow projecting bay.
 sash(q,.568,6.883,.022,.998,1.174,1,chalk,l,2,glass)
 sash(q,-1.559,5.019,.025,1.244,1.426,2,chalk,l,2,glass)
 sash(q,1.806,4.983,.025,1.185,1.358,2,chalk,l,2,glass)
 sash(q,1.886,2.043,.012,1.193,1.407,2,chalk,l,2,glass)
 const bay=q.sub(-1.332,.237)
 bay.box(0,1.597,0,2.617,2.549,.493,oak,M.SHAKE)
 sash(bay,0,1.871,.274,2.341,1.314,3,chalk,l,2,glass)
 bay.box(0,2.869,.074,2.874,.149,.775,cream,M.PLANK)
 bay.box(0,2.968,.078,2.921,.079,.846,roof,M.ROOF)
 if(!l)return
 for(let k of [-1,1]){
  q.beam([.762,9.069,.541],[.762+k*5.241,4.145,.541],.131,.092,dark,M.PLANK)
  q.beam([.77,8.918,.413],[.77+k*4.957,4.161,.413],.097,.106,cream,M.PLANK)
 }
 for(let x of [-3.963,4.517])downspout(q,x,.041,3.902,tin,l,.487)
}
export function copeland(b,row,l,nav){
 const f=new Frame(b)
 yard(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['1103room'][0],.054)
  nav.rect(f,100.869,856.659,3.004,3.092,.053)
  nav.rect(f,108.614,855.182,2.694,.627,.054)
  return
 }
 const [inset,recess,front,south,back,upper,lane,street]=shell(b,50660,l,rust,cream,roof,.413,M.SHAKE)
 entrance(inset,recess,l)
 dormer(b,l)
 trim(front,.534,1.803,3.487,1.396,l)
 cornice(f.sub(98.793,859.93,pi/2),10.054,2.626,cream,l)
 lincolnGable(street,l)
 coursing(front,6.273,.482,2.734,grain,l)
 coursing(street,9.795,.486,3.696,oak,l)
 if(l){
  downspout(front,3.042,.057,2.697,tin,l,.675)
  front.box(0,2.659,.258,6.35,.061,.552,cream,M.PLANK)
  for(let x of [2.995,2.703])front.box(x,.681,.044,.151,.429,.078,0x654535,M.PLANK)
 }
 for(let x of [-4.752,-2.655,1.697,4.37]){
  sash(south,x,1.928,.013,1.419,1.396,2,cream,l,2,glass)
  if(x> -4.5)sash(south,x,5.099,.013,1.371,1.205,2,cream,l,1,glass)
 }
 sash(south,-.135,7.466,.011,.905,1.068,1,cream,l,2,glass)
 sash(back,.223,4.689,.019,2.764,1.474,3,chalk,l,2,glass)
 sash(back,-2.106,1.842,.019,.863,1.332,1,chalk,l,1,glass)
 const room=shell(b,'1103room',l,oak,cream,0x817875,.288)
 for(let j of [1,2,3])sash(room[j],0,1.69,.034,j===2?3.63:2.518,1.372,j===2?4:3,cream,l,2,glass)
 const stack=f.sub(109.175,860.584)
 stack.box(0,8.448,0,.762,2.494,1.327,0x8e4e3f,M.BRICK)
 stack.box(0,9.698,0,.836,.141,1.396,0x975442,M.BRICK)
 stack.box(0,9.791,0,.817,.081,1.343,stone,M.CONCRETE)
 if(l)for(let k of [-1,1]){
  stack.box(0,9.932,.331*k,.554,.256,.584,tint(brick,.746),M.TILE)
  stack.box(0,10.072,.331*k,.588,.059,.616,soot,M.METAL)
 }
}


function fence(q,w,l,nav){
 if(nav){nav.rect(q,0,0,w,.094,.024);return}
 const count=Math.ceil(w/.074),r=rng(733.376)
 for(let y of [.353,.857])q.box(0,y,-.048,w,.049,.063,dark,M.PLANK)
 for(let j=0;j<5;j++)q.box(w*(j/4-.5),.536,-.062,.099,.813,.108,faded,M.PLANK)
 if(!l){q.box(0,.553,.004,w,.807,.049,faded,M.PLANK);return}
 for(let i=0;i<count;i++){
  const x=w*((.5+i)/count-.5),y=.959+r.b(-.019,.03),c=tint(faded,r.b(.807,1.223))
  q.box(x,y*.5+.058,0,w/count-.006,y-.116,.052,c,M.PLANK)
  q.pole(x,0,y-.011,.063,.037,c,M.PLANK,.018,4)
  if(l===2)for(let h of [.353,.859])q.box(x,h,.028,.01,.012,.008,bronze,M.METAL)
 }
}
// Young, espaliered trees lose their leaves early. Their limbs
// part around the central picture window and spread under the gutter.
function trained(q,x,a,l,r){
 const root=[x,.114,.947]
 function stem(p,t,height,n,w,depth){
  let u=p
  for(let j=0;j<n;j++){
   const f=j/n,k=1-.718*f
   let z=u[2]-.073+r.b(-.057,.042)
   const v=[u[0]+t*height/n+r.b(-.098,.093),u[1]+height/n,z]
   q.pipe(u,v,w*k,0x74503b,M.BARK,w*(k-.67/n),l===2?7:4,false)
   if(depth&&j>=n-3){
    let h=r.b(.415,.761)
    stem(v,t*.661+(j%2?1:-1)*r.b(.189,.944),h,3,depth===2?.019:.009,depth-1)
   }else if(!depth&&j===2&&l>1&&r()<.49){
    let tip=[v[0]+r.b(-.136,.132),v[1]+r.b(.13,.386),v[2]-.094]
    q.pipe(v,tip,.004,0x69503f,M.BARK,.0017,4,false)
    if(r()<.38)q.ball(...tip,.023,0xb97538,M.FABRIC,.037,.016,5)
   }
   u=v
  }
 }
 for(let j=-1;j<=1;j++)stem(root,a+j*.447,r.b(1.587,2.126),5,.033,2)
}
function yard(f,l,nav){
 const front=f.sub(93.926,861.721,pi/2)
 fence(front,8.023,l,nav)
 clipped(f,l,nav,[
  [93.511,853.532,93.706,855.979,1.058,.868,0x42612c],
  [93.244,853.661,99.171,853.763,1.097,1.183,0x53662f],
  [100.873,853.187,109.519,853.07,1.725,.882,0x48632d],
  [109.704,853.322,114.526,853.347,1.759,1.142,0x456330],
  [94.124,865.559,96.544,865.577,1.674,1.148,0x586333],
  [101.76,865.799,110.071,866.443,1.55,1.296,0x475932]])
 cedarFence(f.sub(116.893,853.137),5.828,1.826,l,nav,faded,.296)
 cedarFence(f.sub(124.343,861.153,pi/2),12.827,1.828,l,nav,0x8d644b,.179)
 cedarFence(f.sub(113.184,867.638),22.218,1.753,l,nav,0x966d58,.298)
 if(nav){
  nav.disc(97.284,855.364,.282)
  nav.rect(f,98.582,861.684,1.099,5.521,.032)
  return
 }
 // A brick border, a single step on the diagonal path and a right
 // turn across the porch toward the two small square lights in the door.
 f.flat(93.662,.124,856.92,1.526,1.474,red,M.BRICKWALK)
 f.box(94.402,.206,856.913,.178,.14,1.653,clay,M.BRICK)
 f.box(96.994,.194,856.883,5.098,.134,1.688,brick,M.BRICKWALK)
 f.box(99.981,.193,855.204,3.898,.146,1.343,clay,M.BRICKWALK)
 f.box(100.58,.218,854.794,2.813,.17,.845,red,M.BRICKWALK)
 f.flat(93.554,.121,861.66,1.062,8.152,earth,M.SOIL)
 front.box(0,.19,-.028,8.118,.144,.226,clay,M.BRICKWALK)
 f.flat(96.512,.129,861.767,4.976,7.688,0x66412d,M.SOIL)
 f.flat(121.46,.119,856.812,5.56,5.921,0xb99575,M.GRAVEL)
 f.flat(116.673,.124,864.61,5.771,4.643,0xa56d56,M.BRICKWALK)
 gardenTree(f,97.284,855.364,5.015,1.942,0x375229,17.599,l)
 if(!l)return
 const r=rng(1103)
 for(let j=0;j<15;j++){
  const x=94.685+j*.304
  f.box(x,.269,856.078,.301,.057,.12,red,M.BRICK)
  f.box(x,.261,857.763,.301,.062,.124,red,M.BRICK)
 }
 for(let i=0;i<5;i++){
  f.box(94.384,.275,856.279+i*.304,.245,.039,.296,tint(brick,r.b(.91,1.128)),M.BRICKWALK)
 }
 const facade=f.sub(99.465,861.24,pi*.5)
 trained(facade,-1.723,.035,l,r)
 trained(facade,1.147,.223,l,r)
 for(let i=0;i<20;i++){
  let p=i*.393
  bush(f,93.414,.125,857.947+p,r.b(.267,.373),r.b(.19,.337),0x536228,r,l)
  bush(f,98.025+r.b(-.499,.492),.121,857.957+p,r.b(.394,.723),r.b(.591,.979),r.pick(greens),r,l)
 }
 for(let i=0;i<21;i++){
  let x=r.b(94.472,97.263),z=r.b(858.221,864.775)
  bush(f,x,.132,z,r.b(.563,.811),r.b(.479,1.241),i%4?r.pick(greens):0x717963,r,l)
 }
 for(let i=0;i<14;i++){
  let x=r.b(94.193,98.659),z=r.b(854.317,855.867)
  bush(f,x,.12,z,r.b(.461,.834),r.b(.832,1.457),0x426030,r,l,i%6?0:0xe6ddbd)
 }
 gardenTree(f,95.237,863.941,2.967,1.036,0x6c693b,23.99,l,0,true)
 gardenTree(f,113.028,854.55,4.344,1.361,0x6b562c,641.4,l,0,true)
 if(l===2){
  for(let z of [855.299,859.349,861.445])for(let j=0;j<5;j++){
   const x=90.276+r.b(-.341,.355)
   strapLeaves(f,x,.114,z+r.b(-.576,.556),r.b(.419,.684),r.b(.627,.969),0x59702e,r)
  }
  for(let j=0;j<17;j++)strapLeaves(f,r.b(94.739,98.407),.128,r.b(858.026,863.699),.508,r.b(.462,.849),r.pick(greens),r)
 }
}

