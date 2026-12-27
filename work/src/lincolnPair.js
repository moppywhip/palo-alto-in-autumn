// The two shingled cottages on the west side of the intersection.
// Photos 5–16 of the 2024 listing show the buildings in place. The
// white two-storey design at the start of the listing was a proposal.
import {Frame} from './mesh.js'
import {lincolnRoofs} from '../geo/lincoln.js'
import {M,pi,cos,sin,abs,max,min,rng,round,tint} from './palette.js'
import {sash} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {sign} from './atlas.js'
import {bush,greens,gardenTree} from './garden.js'
import {shell,cedarFence} from './lincolnDetails.js'

const smoke=0x736665,nut=0x564031,tilia=0xb3a38c,silver=0x848184,tin=0x766e68
const cedar=0x866150,ochre=0xa87b58,rust=0x934636,barn=0x9d4634
const blue=0x96bece,trim=0xeee8d8,iron=0x302d2c,canvas=0xd6cbbc,bark=0x635342
const brick=0x99604b,mortar=0x827568,ash=0xb0a494
export const pair={67224:shingleCorner,50512:backHouse}
export function pairGarden(d){
 // The two trees at the edge of the brick patio overlap in plan.
 // Keep the path from the low gate open in the navigation model.
 d.t.push(
  [-24.593,829.018,14,4.597,2.331,.192,0,0,[14,43,69,-103,99,18,-33]],
  [-20.236,832.397,5,6.704,3.763,.245,0,0,[5,-103,66,44,-89,-45,61]],
  [-25.533,824.327,14,3.429,1.662,.139,0,0,[14,19,21,49,61,-89,-93]],
  [-38.483,833.897,5,6.151,2.439,.182,0,0,[5,-33,9,68,48,58,99]])
 for(let t of d.t){
  if(t[0]===-14&&t[1]===837)t.splice(0,9,-14.41,837.286,5,7.411,4.976,.326,0,0,[5,-41,-159,112,26,79,-11])
  if(t[0]===-38.58&&t[1]===818.12)t.splice(0,4,-37.862,818.336,5,3.862)
 }
}
// The physical butts line up with the shader's 153 mm courses.
// Each course has a thin sloping lip, with a few unevenly split butts.
export function coursing(q,w,lo,hi,c,l,slope=0){
 if(l!==2)return
 const r=rng(38.13*q.x+q.z)
 for(let y=Math.ceil((lo+.041)/.153)*.153+.043;y<hi-.021;y+=.153){
  let W=slope?min(w,(hi-y)/slope*2):w
  if(W<.042)continue
  let tone=tint(c,r.b(.956,1.044))
  q.box(0,y,.005,W-.026,.011,.021,tone,M.PLANK,49)
  for(let u=-W/2+r.b(0,.897);u<W/2-.335;u+=r.b(.611,1.476)){
   let v=min(r.b(.112,.21),W/2-u)
   q.front(u+v*.5,y-.077,.004,v,.145,tint(c,r.b(.928,1.112)),M.SHAKE,[u/2.22,y/2.22,(u+v)/2.22,(y+.145)/2.22])
  }
 }
}
function divided(q,x,y,w,h,n,c,l,blinds=false){
 sash(q,x,y,.016,w,h,n,c,l,1,0x899894)
 if(l<2)return
 const pitch=w/n
 for(let i=0;i<n;i++){
  let u=x-w*.5+pitch*(i+.5)
  for(let j of [-1,1])q.box(u+j*(pitch-.088)/6,y+h*.237,.087,.019,h*.409,.028,c,M.PLANK)
  q.box(u,y+h*.24,.088,pitch-.093,.021,.026,c,M.PLANK)
  if(blinds)q.front(u,y-h*.232,.042,pitch-.151,h*.431,0xc2bfa5,M.BLINDS,[0,0,1,.539])
  q.box(u,y+.045,.113,.066,.017,.047,0x9e7b52,M.METAL)
 }
}
function cornerStairs(u,l){
 u.box(0,.462,.261,2.218,.734,.573,0xc9c3b7,M.CONCRETE)
 for(let j=0;j<4;j++){
  const h=.793-.163*j,z=.676+.298*j
  u.box(0,(h+.119)/2,z,2.21,h-.119,.296,canvas,M.CONCRETE,29)
  u.box(0,h-.013,z+.011,2.253,.048,.337,0xc9c2b6,M.CONCRETE,61)
  if(l===2)u.box(0,h-.036,z+.171,2.156,.013,.017,tint(tin,.892),M.STONE)
 }
 for(let s of [-1,1]){
  let x=s*1.03
  for(let [z,y,H]of [[.21,.806,1.542],[.724,.774,1.53],[1.592,.286,1.055]])u.box(x,(H+y)*.5,z,.028,H-y,.028,iron,M.IRON)
  u.box(x,1.549,.451,.033,.033,.536,iron,M.IRON)
  u.pipe([x,1.547,.713],[x,1.053,1.598],.019,iron,M.IRON,.019,7)
  const p=u.sub(s*.766,.246)
  p.pole(0,0,.829,.228,.083,canvas,M.CONCRETE,.157,12)
  p.pole(0,0,1.047,.098,.161,ash,M.CONCRETE,.155,12)
  p.pole(0,0,1.144,.032,.166,trim,M.CONCRETE,.177,12)
  p.pole(0,0,1.177,.003,.128,0x524035,M.SOIL,.129,12)
  if(l===2)for(let k=0;k<11;k++){
   let a=k*pi*2/11,u=p.sub(.131*cos(a),.131*sin(a),a-pi/2)
   u.beam([0,.864,-.035],[0,1.121,.031],.02,.019,canvas,M.CONCRETE)
  }
 }
}
function morningDoor(u,l){
 u.box(0,1.954,.061,1.231,2.292,.132,trim,M.PLANK,29)
 u.box(0,1.937,.123,1.078,2.228,.091,blue,M.PLANK)
 for(let y of [1.422,2.459]){
  u.front(0,y,.172,.799,.766,0x8db6c4,M.PLANK)
  for(let s of [-1,1]){
   u.box(s*.393,y,.183,.023,.767,.028,0xa3c7d3,M.PLANK)
   u.box(0,y+s*.382,.187,.807,.028,.027,0x81a1ab,M.PLANK)
  }
 }
 u.box(-.451,1.803,.179,.043,.218,.028,iron,M.METAL)
 u.ball(-.452,1.831,.222,.039,nut,M.METAL)
 u.box(0,1.995,.191,.061,.116,.064,iron,M.IRON)
 u.box(0,.839,.191,1.078,.047,.114,nut,M.PLANK)
 cornerStairs(u,l)
 if(!l)return
 sign(u,-.819,2.434,.049,.291,.119,'189',0xe3d1ad,'Serif',680,2)
 sconce(u,-.819,2.709,.034,l)
 u.box(-.817,2.573,.104,.061,.079,.058,brass,M.METAL)
}
const brass=0xac7c47
function attic(q,l){
 // Small projecting flower shelf on the gable, with sawn brackets.
 sash(q,0,4.091,.019,.984,.451,2,nut,l,-2,0x666564)
 q.box(0,3.737,.152,1.674,.087,.379,nut,M.PLANK)
 q.box(0,3.951,.333,1.691,.039,.048,tilia,M.PLANK)
 if(!l)return
 for(let j=-7;j<=7;j++){
  q.box(j*.112,3.844,.334,.037,.199,.038,tilia,M.PLANK)
  if(l===2)q.box(j*.112,3.864,.351,.017,.061,.02,canvas,M.PLANK)
 }
 for(let s of [-1,1]){
  q.beam([s*.614,3.432,.019],[s*.614,3.717,.293],.074,.081,nut,M.PLANK)
  q.box(s*.802,3.852,.177,.041,.04,.312,tilia,M.PLANK)
 }
}
function cornerRoof(f,l){
 const chimney=f.sub(-14.653,826.249)
 chimney.box(0,5.071,0,.569,1.332,.649,0x944f3b,M.BRICK)
 chimney.box(0,5.746,0,.642,.092,.702,0x8c4a39,M.BRICK)
 chimney.box(0,4.914,0,.591,.204,.672,0x8d8582,M.METAL)
 chimney.box(0,5.798,0,.476,.019,.55,0x412825)
 f.pole(-12.844,824.711,5.016,.427,.056,tin,M.METAL,.062,8)
 f.pole(-15.316,826.046,4.835,.587,.052,silver,M.METAL,.052,8)
 f.pole(-15.661,826.031,4.839,.432,.043,tin,M.METAL,.043,8)
 if(!l)return
 const q=f.sub(-10.935,825.24,-pi/2)
 for(let s of [-1,1]){
  let h=s<0?3.083:3.155
  q.beam([0,5.124,0],[s*5.241,h,-.753],.098,.138,nut,M.PLANK)
  for(let i=0;i<4;i++){
   let x=s*(.98+1.311*i),y=5.171-.408*abs(x)
   q.box(x,y-.129,-.811,.111,.163,.549,nut,M.PLANK)
  }
 }
 q.box(0,4.964,-.473,.143,.236,1.056,nut,M.PLANK)
 q.beam([0,4.517,-.956],[0,4.951,-.238],.084,.115,nut,M.PLANK)
 // Raised skylight beside the redwood on the north slope.
 const pale=0xb7bbba
 f.box(-15.352,4.573,823.446,.549,.216,1.047,pale,M.METAL)
 f.b.quad(f.p(-15.68,4.91,824.031),f.p(-15.03,4.91,824.031),f.p(-15.03,4.446,822.884),f.p(-15.68,4.446,822.884),0x919893,M.GLASS)
}
function meterRack(q,l){
 if(!l)return
 q.box(0,1.486,.066,.349,.553,.159,silver,M.METAL)
 q.pipe([0,1.473,.122],[0,1.473,.247],.102,0xc2c0bd,M.METAL,.107,12)
 q.pipe([0,1.473,.249],[0,1.473,.254],.088,0x636966,M.GLASS,.09,12)
 for(let x of [-.08,.08])q.pole(x,.087,.107,1.143,.017,tin,M.METAL,.017,7)
 q.pole(-.172,.079,1.552,1.449,.019,tin,M.METAL,.019,7)
}
function anchor(f,l,nav){
 const point=[-6.478,833.689]
 if(nav){for(let z of [829.977,830.256])nav.rect(f,-6.346,z+.311,.137,.891,.057);return}
 for(let [z,y]of [[829.977,8.77],[830.266,7.316]]){
  let X=-6.326,d=point[1]-z
  f.pipe([X,.112,z],[point[0],y,point[1]],.011,tin,M.METAL,.011,6)
  f.pipe([X,.074,z],[X-.021,2.073,z+d*1.95/y],.037,0xe8ad35,M.PLANK,.029,7)
  f.box(X,.192,z,.079,.13,.117,iron,M.METAL)
  if(l)f.pipe([X-.021,2.042,z+d*1.932/y],[X-.024,2.115,z+d*2.011/y],.041,tin,M.METAL,.034,7)
 }
}
function shingleCorner(b,row,l,nav){
 const f=new Frame(b)
 anchor(f,l,nav)
 cornerYard(f,l,nav)
 if(nav){
  nav.rect(f,-13.493,831.017,2.253,1.777,.029)
  nav.poly(lincolnRoofs['189shed'][0],.105)
  nav.disc(-16.406,831.889,.08)
  nav.disc(-9.763,827.221,.086)
  nav.disc(-11.345,832.243,.09)
  return
 }
 const [yard,q,e,north]=shell(b,67224,l,smoke,nut,0x706966,.231)
 const loft=shell(b,'189loft',l,0x6d5b52,nut,0x726d65,.231)
 // The attic window is a little above the main ridge.
 const shed=shell(b,'189shed',l,0x826855,nut,tin,.189)
 morningDoor(f.sub(-13.493,830.16),l)
 divided(q,.381,1.946,1.812,1.481,2,canvas,l,true)
 divided(q,-3.036,1.931,.849,1.485,1,canvas,l,true)
 divided(e,-2.447,1.983,1.691,1.48,2,nut,l,true)
 divided(e,2.351,1.976,.882,1.469,1,nut,l,true)
 divided(north,1.973,1.961,1.354,1.44,2,tilia,l,true)
 divided(north,-2.654,1.954,1.091,1.323,1,tilia,l)
 attic(e.sub(.189,0),l)
 meterRack(e.sub(4.115,.023),l)
 downspout(q,-2.237,.022,3.097,tin,l,.489)
 downspout(north,3.875,.021,3.116,tin,l,.433)
 for(let x of [-2.641,.162])divided(yard,x,1.916,1.434,1.44,2,tilia,l)
 sash(loft[0],0,4.736,.039,1.111,.618,2,nut,l,-3,0x697076)
 const shedDoor=shed[1]
 shedDoor.box(0,1.126,.036,1.366,1.981,.093,0x735441,M.PLANK)
 for(let s of [-1,1])shedDoor.beam([0,1.959,.103],[s*.61,.211,.103],.048,.071,ochre,M.PLANK)
 for(let x of [-1.271,1.853])e.front(x,.452,.033,.632,.218,0x28241e)
 coursing(q,9.035,.217,3.27,smoke,l)
 coursing(e,9.447,.222,5.17,smoke,l,.417)
 coursing(yard,9.447,.22,3.167,smoke,l)
 if(l){
  for(let u of [-4.332,1.708])q.front(u,.451,.029,.632,.197,0x28241d)
  for(let j=0;j<10;j++)q.box(-4.278+j*.952,2.941,.271,.071,.14,.621,nut,M.PLANK)
 }
 cornerRoof(f,l)
}


function brickCourt(f,x,z,w,d,l,walk=false){
 const r=rng(x*23+z)
 f.flat(x,.127,z,w,d,walk?0x9b755b:0x96705b,M.BRICKWALK)
 if(l!==2)return
 // Chipped cement perimeter with a few misaligned square edge pavers.
 for(let s of [-1,1]){
  let n=round(d/.204)
  for(let j=0;j<n;j++){
   let a=x+s*(w/2+r.b(-.024,.024)),u=z+d*((j+.5)/n-.5)
   f.box(a,r.b(.117,.124),u,.129,.034,d/n-.006,tint(brick,r.b(.74,1.211)),M.CONCRETE,29)
  }
 }
}
function cornerYard(f,l,nav){
 cedarFence(f.sub(-16.349,819.51),12.041,1.687,l,nav,0x785c46,.081)
 cedarFence(f.sub(-10.267,820.041,pi/2),1.09,1.665,l,nav,0x7d6148,.104)
 if(nav)return
 // A narrow brick path turns the corner, with a broader, stepped
 // landing under the blue door. Keep the utility meters off the path.
 f.flat(-15.472,.118,826.967,13.105,14.36,0x876542,M.SOIL)
 f.flat(-24.132,.117,823.761,7.999,9.012,0x8d7659,M.SOIL)
 brickCourt(f,-13.546,833.106,2.003,2.814,l,true)
 brickCourt(f,-10.742,825.591,1.08,11.84,l,true)
 f.flat(-11.776,.129,832.065,1.801,1.078,0x956648,M.BRICKWALK)
 f.flat(-16.837,.126,833.955,4.66,.729,0x927b5b,M.BRICKWALK)
 if(l){
  const r=rng(189.025)
  for(let [x,z,d,h,col]of [[-10.007,831.447,.903,.771,0],[-10.645,831.228,.847,.718,0],[-9.626,830.844,.529,.719,0],[-15.489,831.171,.536,1.036,0],[-15.034,830.769,.431,.877,0],[-11.91,820.328,.756,.713,0],[-21.373,832.418,.738,.929,0]])
   bush(f,x,.119,z,d,h,r.pick(greens),r,l,col)
  gardenTree(f,-11.345,832.243,3.572,1.218,0x849853,176.339,l,0x9166c0,true)
  gardenTree(f,-9.763,827.221,3.87,1.501,0x8c8946,48.117,l,0,true)
  // Brick border turns back toward the side gate under the tree.
  f.box(-20.089,.161,832.249,1.078,.109,.172,brick,M.BRICK)
  f.box(-19.493,.151,833.066,.172,.107,1.714,brick,M.BRICK)
  for(let j=-3;j<=3;j++)f.box(-11.547,.157,822.391+j*.149,.236,.119,.136,0x84735b,M.STONE)
 }
}
function frenchDoors(q,l){
 q.box(0,1.208,.043,1.638,2.106,.14,0x743f2f,M.PLANK,29)
 for(let s of [-1,1]){
  const x=s*.389
  q.box(x,1.218,.108,.764,2.057,.098,barn,M.PLANK)
  q.front(x,1.262,.165,.532,1.674,0xa39686,M.WINDOW,[0,0,1,1])
  if(!l)continue
  for(let k of [-1,1])q.box(x+k*.27,1.259,.183,.029,1.697,.039,rust,M.PLANK)
  for(let y of [.413,2.109])q.box(x,y,.179,.571,.023,.042,rust,M.PLANK)
  q.box(x-s*.289,1.107,.167,.047,.207,.052,iron,M.IRON)
  q.ball(x-s*.289,1.162,.218,.038,brass,M.METAL)
 }
 q.box(0,.181,.149,1.671,.07,.381,nut,M.PLANK)
}
function octagon(q,l){
 // Convex octagonal light in a painted timber frame.
 const p=a=>q.p(.274*cos(a),.236*sin(a),.068)
 for(let j=0;j<8;j++){
  let a=(j+.5)*pi/4,b=a+pi/4
  q.b.tri(q.p(0,0,.068),p(a),p(b),0x9e8f71,M.GLASS)
 }
 q.ring(0,0,.078,.264,.223,.069,barn,M.PLANK,8,pi/8,2*pi+pi/8)
 if(l)q.ring(0,0,.083,.261,.215,.017,ochre,M.PLANK,8,pi/8,2*pi+pi/8)
}
function lowEnd(f,l){
 const q=f.sub(-28.335,821.809)
 q.box(0,1.231,-1.312,2.464,2.441,2.625,cedar,M.SHAKE)
 q.b.quad(q.p(-1.331,2.416,.299),q.p(1.456,2.416,.299),q.p(1.456,2.846,-2.802),q.p(-1.331,2.846,-2.802),0x705549,M.ROOF)
 q.box(0,2.355,.263,2.792,.134,.086,ochre,M.PLANK)
 q.box(0,.222,.025,2.472,.227,.049,nut,M.PLANK,29)
 divided(q,.094,1.448,1.398,1.118,1,rust,l)
 if(l){
  coursing(q,2.445,.298,2.288,cedar,l)
  for(let j=0;j<5;j++)q.box(-1.061+j*.527,2.297,.137,.074,.124,.394,nut,M.PLANK)
  for(let s of [-1,1]){
   let a=q.sub(s*1.232,0)
   a.b.tri(a.p(0,2.416,.301),a.p(0,2.843,-2.796),a.p(0,2.433,-2.794),cedar,M.SHAKE)
  }
 }
}
function bay(f,l){
 const q=f.sub(-31.625,821.841)
 frenchDoors(q.sub(-1.073,0),l)
 octagon(q.sub(.361,0,0,1.639),l)
 sash(q,.031,3.678,.043,2.103,1.164,2,nut,l,-3,0xb7b5a6)
 coursing(q,4.139,.283,4.991,cedar,l,.405)
 if(!l)return
 for(let x of [-1.887,.06,1.902]){
  const y=4.945-.336*abs(x)
  q.box(x,y-.183,.189,.122,.205,.531,nut,M.PLANK)
  q.beam([x,y-.474,.054],[x,y-.178,.343],.09,.085,nut,M.PLANK)
 }
 for(let s of [-1,1])q.beam([0,5.012,.395],[s*2.54,4.177,.395],.114,.14,0x957556,M.PLANK)
}
function arbor(q,l,nav){
 const arch=3.861,depth=3.664
 for(let s of [-1,1]){
  let x=s*arch/2
  for(let z of [-depth,0]){
   if(nav){nav.disc(q.p(x,0,z)[0],q.p(x,0,z)[2],.102);continue}
   q.box(x,1.296,z,.115,2.349,.132,nut,M.PLANK)
   q.box(x,.182,z,.178,.193,.204,0x857e6f,M.CONCRETE)
   q.beam([x,1.888,z],[x-s*.684,2.373,z],.101,.094,nut,M.PLANK)
  }
  if(nav)continue
  q.box(x,2.369,-depth/2,.122,.226,depth+.611,nut,M.PLANK)
  q.beam([x,.239,.044],[x,1.687,-1.14],.073,.063,nut,M.PLANK)
  q.beam([x,1.621,.024],[x,.241,-1.14],.073,.052,nut,M.PLANK)
 }
 if(nav)return
 for(let j=0;j<7;j++){
  let z=-depth*j/6,y=2.573+.042*sin(j*5)
  q.box(0,y,z,arch+.764,.158,.109,tint(nut,.919+.112*sin(j*7)),M.PLANK)
 }
 if(!l)return
 for(let j=0;j<22;j++){
  let u=(j-10.5)*.206
  q.beam([u,2.698+.036*sin(j*.5),.237],[u,2.693,-depth-.297],.047,.053,tint(tilia,.538),M.PLANK)
 }
 // Twining old vines trained along the top, thickest at the street.
 let r=rng(140.762)
 for(let x of [-1.893,1.875]){
  for(let k of [-1,1]){
   let last=[x,.139,k*.1]
   for(let j=1;j<12;j++){
    let p=[x+.123*sin(j*.692),.138+j*.237,.116*k*cos(j*.539)]
    q.pipe(last,p,.038,bark,M.BARK,.031,5)
    last=p
   }
   q.pipe(last,[x+k*.786,2.846,-.77],.026,bark,M.BARK,.019,5)
  }
  for(let z of [-.371,-1.784,-3.289])bush(q,x+r.b(-.4,.35),2.534,z,.779,r.b(.477,.941),r.pick(greens),r,l)
 }
}
function courtGarden(f,l,nav){
 const q=f.sub(-30.737,834.031)
 cedarFence(f.sub(-26.241,819.41),6.127,1.618,l,nav,0x886d53,.084)
 cedarFence(f.sub(-33.065,831.942,-pi/2),4.472,1.753,l,nav,0x74513a,.138)
 cedarFence(f.sub(-34.049,833.991),2.03,1.764,l,nav,0x76593d,.098)
 if(nav)nav.rect(f,-32.641,829.47,.082,1.138,.053)
 arbor(q,l,nav)
 if(nav){
  nav.rect(f,-34.68,833.951,1.107,.633,.032)
  nav.rect(f,-26.343,832.437,3.914,1.172,.076)
  return
 }
 f.flat(-28.397,.119,827.93,12.606,12.861,0x90704e,M.SOIL)
 brickCourt(f,-31.582,828.077,2.552,12.974,l)
 f.flat(-29.519,.125,823.168,3.478,2.553,0xbc9678,M.BRICKWALK)
 f.flat(-27.792,.121,829.034,4.832,5.526,0x9a7e50,M.SOIL)
 // A weathered low planter, visible beneath the tree canopy.
 const u=f.sub(-26.342,832.458)
 u.box(0,.248,0,3.886,.315,1.136,0x8c7259,M.PLANK)
 u.flat(0,.409,0,3.729,1.013,0x6b5339,M.SOIL)
 for(let k of [-1,1]){
  u.box(0,.438,k*.553,4.041,.069,.127,0xb39d80,M.PLANK)
  u.box(k*1.946,.441,0,.106,.061,1.107,0x9e8466,M.PLANK)
 }
 if(!l)return
 const r=rng(179.05)
 for(let i=-3;i<=3;i++){
  u.box(i*.593,.267,.589,.081,.332,.12,nut,M.PLANK)
  bush(u,i*.534,.431,r.b(-.08,.08),r.b(.24,.38),r.b(.29,.68),r.pick(greens),r,l)
 }
 gardenTree(f,-16.406,831.889,3.584,1.441,0x758252,22.339,l,0,true)
 gardenTree(f,-40.907,833.172,4.96,1.872,0x729143,62.54,l,0xd6475f)
 for(let [x,z,w,h]of [[-40.43,833.649,1.19,3.69],[-39.439,833.821,1.08,3.254],[-39.075,833.473,1.051,3.723],[-41.093,832.244,.824,2.292],[-38.59,833.94,.865,1.831],[-33.614,833.817,.491,2.109],[-29.242,822.644,.43,.813],[-32.917,827.884,.372,.552],[-32.955,829.212,.39,.637],[-28.402,831.803,.614,.844],[-27.511,822.836,.556,.699]])
  bush(f,x,.121,z,w,h,r.pick(greens),r,l,x< -38?0xd14c67:0)
 // The pale brick walk finishes at an actual hinged, open wooden gate.
 const gate=q.sub(-1.904,-4.561,pi/2)
 gate.box(.661,1.311,0,.114,2.432,.114,0x634c37,M.PLANK)
 gate.box(0,.561,0,1.151,.863,.068,nut,M.PLANK)
 gate.box(0,1.032,0,1.181,.093,.086,ochre,M.PLANK)
 for(let j=0;j<9;j++)gate.box(-.51+j*.126,.567,.038,.076,.863,.028,ochre,M.PLANK)
 gate.box(-.438,.911,.066,.142,.034,.046,iron,M.IRON)
 sign(gate,.222,.819,.065,.348,.112,'179',0xf2dabe,'Serif',651,2)
 for(let j of [0,1]){
  let u=f.sub(-35.121+j*.581,833.963,-.083+j*.174)
  u.box(0,.527,0,.512,.814,.527,j?0x405345:0x49534f,M.METAL)
  u.box(0,.933,.007,.538,.072,.587,j?0x586055:0x4a4e49,M.METAL)
  for(let s of [-1,1])u.pipe([s*.216,.212,-.132],[s*.307,.212,-.132],.092,iron,M.MATTE,.091,8)
  u.front(0,.749,.271,.183,.127,0xa8a190)
 }
}
function backHouse(b,row,l,nav){
 const f=new Frame(b)
 courtGarden(f,l,nav)
 if(nav){
  for(let key of ['179loft','179end'])nav.poly(lincolnRoofs[key][0],.083)
  nav.rect(f,-28.335,820.502,2.479,2.632,.037)
  return
 }
 const [alley,,yard]=shell(b,50512,l,0x855b46,nut,0x994f3d,.281)
 const [side,front,other]=shell(b,'179end',l,0x785343,nut,0x845344,.254)
 shell(b,'179loft',l,cedar,nut,0x975a48,.223)
 bay(f,l)
 lowEnd(f,l)
 const back=f.sub(-33.328,824.096,-pi/2-.041)
 back.box(0,1.215,.149,1.151,2.121,.179,rust,M.PLANK)
 back.front(0,1.542,.271,.872,1.146,0x746253,M.WINDOW,[0,0,1,1])
 back.box(0,.227,.341,1.359,.257,.689,tin,M.STONE)
 sconce(back,.792,1.957,.053,l)
 if(!l)return
 for(let x of [-3.46,-.88,1.215,3.356])divided(alley,x,1.374,1.122,1.012,2,nut,l)
 divided(yard,-2.424,1.479,2.225,1.199,2,canvas,l)
 divided(side,.445,1.452,1.151,.967,2,nut,l)
 divided(other,.484,1.437,1.326,1.019,2,tilia,l)
 meterRack(side.sub(-.748,.019),l)
 coursing(front,5.782,.276,2.674,nut,l)
 downspout(front,2.679,.105,2.674,tin,l)
 for(let x of [-1.71,2.24])front.box(x,1.613,.031,.081,2.21,.064,nut,M.PLANK)
 // A single transverse skylight just before the low connecting roof.
 f.box(-37.788,2.848,827.313,1.37,.166,1.187,tin,M.METAL)
 f.flat(-37.788,2.94,827.313,1.272,1.089,0x989998,M.GLASS)
 f.pole(-38.211,823.844,3.063,.559,.122,silver,M.METAL,.123,9)
 f.pole(-38.211,823.844,3.617,.064,.16,tin,M.METAL,.091,9)
 f.pole(-37.077,822.111,3.487,.463,.077,silver,M.METAL,.075,8)
}

