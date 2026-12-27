// 515–519 Webster, 2019. The upper two floors open to the street along
// their whole dining-room wall. The chimney and open loggias project by
// different amounts. The low white base projects further than either.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,round,rng,tint} from './palette.js'
import {glazing} from './display.js'
import {bush,gardenTree,tuft,pots} from './garden.js'
import {sign} from './atlas.js'

const h=pi/2,pair=[-1,1],iron=0x242224,aluminum=0x383636,glint=0x645d59
const brick=0xa16b5d,darkBrick=0x805245,white=0xf4efe6,stone=0xd7d2cb,coal=0x464245
const linen=0xeae0d2,pewter=0x71817b,cedar=0x925b3a,oak=0xb18257,brass=0xc7924c
const first=3.264,second=6.87,top=10.835,edge=11.878
const shell=(f,l,r,b,t,z,d,c=brick,m=M.BRICK,s=31)=>f.box((l+r)*.5,(b+t)*.5,z-d/2,r-l,t-b,d,c,m,s)
function sconce(f,x,y,l){
 f.box(x,y,.07,.1,.352,.126,iron,M.METAL)
 if(l){
  for(let s of pair)f.box(x,y+s*.175,.083,.091,.018,.093,0xffe2ae,M.GLOW,51)
 }
}
function rails(f,w,y,l,height=1.071){
 f.box(0,y+.039,0,w,.078,.077,iron,M.METAL)
 f.box(0,y+height,0,w+.024,.044,.059,iron,M.METAL)
 const n=round(w/1.437)||1,m=round(w/n/.117)||1
 if(!l){
  f.front(0,y+height/2,0,w,height-.07,iron,M.FENCE,[0,0,w/1.26,1])
  return
 }
 for(let i=0;i<=n;i++){
  const X=w*(i/n-.5)
  f.box(X,y+height/2,0,.046,height,.052,iron,M.METAL)
  if(i<n)for(let j=1;j<m;j++)f.box(X+w/n*j/m,y+height/2,-.002,.017,height-.046,.021,aluminum,M.METAL,15)
 }
}
function bench(q,w,l,outside){
 const c=outside?cedar:0x96765f
 q.box(0,.192,0,w,.134,.766,c,M.PLANK)
 q.box(0,.458,-.321,w,.519,.126,c,M.PLANK)
 for(let s of pair){
  q.box(s*(w/2-.062),.36,0,.085,.328,.743,c,M.PLANK)
  if(l)for(let d of pair)q.box(s*(w/2-.066),.116,d*.315,.076,.228,.077,c,M.PLANK)
 }
 const n=round(w/.809)
 for(let i=0;i<n;i++){
  let x=w*(i/n-.5)+(w/n)*.5,W=w/n-.184/n
  q.box(x,.319,.043,W-.018,.155,.629,linen,M.FABRIC)
  q.box(x,.567,-.164,W-.022,.408,.164,white,M.FABRIC)
 }
 if(l===2&&w>1.11){
  for(let s of pair)q.sub(s*(w/2-.343),.042,-s*.243).box(0,.529,0,.372,.324,.209,s<0?0xb59a78:0x92948e,M.FABRIC)
 }
}
function coffee(q,w,l){
 q.box(0,.358,0,w,.083,.615,oak,M.MAPLE)
 for(let s of pair)q.box(s*(w/2-.091),.163,0,.078,.326,.525,cedar,M.PLANK)
 if(!l)return
 q.pole(.024,.077,.401,.055,.061,coal,M.STONE,.208,14)
 for(let j=0;j<5;j++)q.pole(.023+sin(j*1.24)*.096,.077+cos(j*1.24)*.096,.438,.056,.045,j%2?0xe3a138:0x7b8c44,M.MATTE,.032,7)
}
function dining(q,l){
 q.box(0,.793,0,2.912,.089,.96,oak,M.MAPLE)
 for(let s of pair){
  q.box(s*1.099,.381,0,.127,.757,.764,iron,M.METAL)
  for(let j=-1;j<=1;j++){
   const a=q.sub(j*.787,s*.769,s>0?pi:0)
   a.box(0,.435,0,.507,.093,.512,glint,M.FABRIC)
   a.box(0,.678,-.222,.512,.411,.072,coal,M.FABRIC)
   if(l===2)for(let i of pair)for(let k of pair)a.box(i*.205,.215,k*.202,.037,.421,.036,iron,M.METAL)
  }
 }
 if(l)q.pole(-.011,.124,.841,.103,.14,brass,M.STONE,.284,13)
}
function room(f,l,upper){
 // The walnut sill continues through the open folding door.
 f.box(0,-.086,-2.652,5.263,.172,5.383,oak,M.MAPLE)
 f.box(0,2.991,-2.62,5.312,.123,5.431,white,M.STUCCO)
 f.box(0,1.482,-5.233,5.378,3.04,.191,linen,M.STUCCO)
 for(let s of pair){
  f.box(s*2.663,1.468,-2.659,.146,3.012,5.366,white,M.STUCCO)
  f.box(s*2.491,1.42,.051,.069,2.856,.091,iron,M.METAL)
  if(l)for(let i=0;i<2;i++){
   const v=f.sub(s*(2.466-i*.129),.52,s*(1.428+.253*i))
   glazing(v,0,.986,.028,2.842,1,iron,l,0,0,.034,.327)
  }
 }
 f.box(0,2.862,.015,5.184,.053,.123,iron,M.METAL)
 f.box(0,.015,.064,5.089,.02,.086,iron,M.METAL)
 if(!l)return
 f.front(.356,1.721,-5.113,2.035,1.346,0xad8967,M.MAPLE)
 f.front(.356,1.721,-5.097,1.897,1.211,0x725b49,M.MATTE)
 f.front(.131,1.844,-5.09,.633,.719,0xcc9563,M.FABRIC)
 f.front(.824,1.54,-5.084,.489,.563,0x939d87,M.MATTE)
 if(upper){
  bench(f.sub(.588,-3.557),2.799,l,false)
  coffee(f.sub(.471,-2.368),1.326,l)
  bench(f.sub(-1.531,-1.849,-h-.381),.868,l,false)
  f.flat(.219,.011,-2.457,3.468,2.536,0xbdb098,M.FABRIC)
 }else{
  dining(f.sub(-.467,-2.29),l)
  f.box(0,.443,-4.613,4.326,.865,.671,oak,M.PLANK)
  f.box(0,.918,-4.613,4.397,.097,.716,stone,M.STONE)
 }
 for(let x of [-1.683,0,1.683])for(let z of [-.71,-2.548]){
  f.pole(x,z,2.897,.034,.081,0xffdd9f,M.GLOW,.084,9)
 }
}


function projection(f,l){
 const q=f.sub(3.016,.45)
 // The brickwork hangs a storey above the terrace and corbels back
 // into the main wall under the recessed front panel.
 shell(q,-.793,.793,6.208,12.488,0,.678)
 q.front(0,7.915,.012,1.027,2.053,darkBrick,M.BRICK)
 for(let s of pair)q.box(s*.689,8.056,.041,.221,3.764,.119,brick,M.BRICK)
 for(let i=0;i<8;i++){
  let w=.238+i*.156
  q.box(0,5.283+i*.121,-.187+i*.019,w,.14,.544,brick,M.BRICK)
 }
 for(let [y,w] of [[6.308,1.628],[8.944,1.138],[11.954,1.633]])soldiers(q,0,y,w,.117,l)
 q.box(0,12.493,-.275,1.712,.155,.938,white,M.STONE)
 q.box(0,12.582,-.278,1.818,.056,1.067,stone,M.STONE)
 q.box(0,10.143,.063,.914,.571,.11,white,M.STONE)
 if(l){
  sign(q,0,10.256,.128,.709,.142,'ANNO',iron,'Serif',642,7)
  sign(q,0,10.037,.128,.591,.222,'2019',iron,'Serif',712,2)
 }
}
function soldiers(f,x,y,w,z,l){
 f.box(x,y,z,w,.236,.065,darkBrick,M.BRICK,31)
 if(l!==2)return
 let n=round(w/.091)
 for(let i=0;i<n;i++)f.front(x+((i+.5)/n-.5)*w,y,z+.039,w/n-.008,.231,tint(brick,.859+(i*11%7)*.029),M.STUCCO)
}


function casement(f,l,w,b,t,framed=false){
 const H=t-b,Y=(b+t)/2
 if(!framed)soldiers(f,0,t+.117,w+.095,.022,l)
 f.box(0,Y,.027,w+.038,H+.044,.12,iron,M.METAL)
 f.front(0,Y,.093,w-.11,H-.112,framed?0x668484:0x7f9690,M.WINDOW)
 if(!l)return
 f.box(0,Y,.124,.053,H,.092,iron,M.METAL,15)
 f.box(0,t-.596,.126,w,.051,.084,iron,M.METAL)
 if(H>2.05)f.box(0,b+.494,.122,w,.036,.074,iron,M.METAL,31)
 f.box(0,b-.038,.088,w+.103,.074,.207,framed?iron:darkBrick,M.METAL)
}
function leader(q,l,x,b){
 q.pole(x,.103,b,10.121-b,.068,0x803d33,M.METAL,.065,8)
 q.box(x,10.154,.087,.328,.273,.237,0x934535,M.METAL)
 if(l)for(let y of [4.996,6.866,9.104])q.box(x,y,.135,.195,.056,.197,darkBrick,M.METAL)
}
function returns(f,l){
 for(let side of pair){
  const q=f.sub(side*4.661,0,-side*h)
  q.box(side*11.748,11.768,.035,23.614,.218,.246,white,M.STONE)
  q.box(side*11.772,11.889,.061,23.719,.069,.303,stone,M.STONE)
  q.box(side*11.748,10.926,.021,23.534,.129,.113,white,M.STONE)
  soldiers(q,side*11.73,6.924,23.47,.009,l===2?1:l)
  for(let x of [.529,14.853,22.91])leader(q,l,side*x,first+.052)
  for(let x of [2.783,12.114,17.587,21.043]){
   let w=x<5?1.769:x>18?1.279:1.872
   casement(q.sub(side*x,0),l,w,7.932,9.88)
   casement(q.sub(side*x,0),l,w,4.424,6.272)
  }
  const bay=q.sub(side*7.343,0)
  bay.box(0,8.775,.186,2.663,4.317,.38,iron,M.METAL)
  casement(bay.sub(0,.383),l,1.591,7.435,10.026,true)
  casement(bay,l,1.482,3.464,6.123,true)
  if(side>0){
   bay.box(0,3.311,.546,2.568,.217,1.141,white,M.STONE)
   rails(bay.sub(0,1.087),2.526,3.421,l)
   for(let s of pair){
    rails(bay.sub(1.261*s,.545,h),1.077,3.421,l)
    sconce(bay,.944*s,5.225,l)
   }
  }
 }
 const back=f.sub(0,-23.532,pi)
 for(let x of [-2.987,.024,3.091])for(let b of [4.171,7.851]){
  casement(back.sub(x,0),l,1.842,b,b+2.07)
 }
}
function upperFloors(f,l){
 const r=f.sub(-1.491,0)
 // Continuous south return, narrow north jamb, deep setback at the opening.
 shell(f,1.137,4.661,first,top,.002,23.531)
 shell(f,-4.661,-4.118,first,top,0,23.529)
 shell(f,-4.123,1.139,first,top,-5.266,18.263)
 shell(f,-4.128,1.142,first+2.944,second,.018,5.338)
 shell(f,-4.143,1.146,second+2.946,top,.021,5.349)
 for(let y of [first,second])room(r.sub(0,0,0,y+.072),l,y===second)
 for(let s of pair){
  r.box(2.729*s,6.712,.092,.279,6.746,.245,white,M.STONE)
  for(let y of [5.464,9.112])sconce(r.sub(0,.214),2.731*s,y,l)
 }
 for(let [y,w,d] of [[10.089,5.884,.277],[10.198,5.966,.361],[10.272,6.024,.457]]){
  r.box(0,y,.068,w,.101,d,white,M.STONE)
 }
 r.box(0,6.692,.816,5.96,.15,1.754,white,M.STUCCO)
 r.box(0,6.807,.82,6.017,.177,1.776,coal,M.METAL)
 rails(r.sub(0,1.665),5.928,6.901,l)
 for(let s of pair)rails(r.sub(s*2.955,.867,h),1.587,6.901,l)
 // At the lower terrace the rail crosses in front of the fireplace.
 rails(f.sub(.134,3.061),10.937,first+.051,l)
 for(let s of pair)rails(f.sub(.134+s*5.455,.768,h),4.563,first+.051,l)
 if(l){
  bench(f.sub(3.232,1.007,0,first+.046),2.356,l,true)
  coffee(f.sub(3.201,2.219,0,first+.046),1.207,l)
  for(let s of pair)bench(f.sub(-3.438+s*.904,1.739,s*1.172,first+.046),.813,l,true)
  coffee(f.sub(-3.446,1.911,0,first+.046),.657,l)
 }
 for(let [x,z,w,d] of [[0,-.073,9.326,.199],[0,-23.419,9.328,.22],[-4.54,-11.748,.239,23.347],[4.54,-11.748,.239,23.351]]){
  f.box(x,(edge+top)/2,z,w,edge-top,d,brick,M.BRICK)
 }
 f.box(0,top-.034,-11.751,9.227,.081,23.327,stone,M.AGGREGATE)
 for(let z of [.014,-23.513]){
  f.box(0,11.772,z,9.467,.213,.347,white,M.STONE)
  f.box(0,11.896,z,9.54,.066,.401,stone,M.STONE)
 }
 projection(f,l)
 returns(f,l)
 if(!l)return
 const roof=f.sub(0,0,0,top+.015)
 for(let s of pair)roof.box(s*4.379,.543,-11.714,.15,1.091,23.173,white,M.STUCCO)
 roof.box(0,.514,-.253,8.873,1.04,.119,white,M.STUCCO)
 roof.box(0,.496,-23.236,8.832,1,.152,white,M.STUCCO)
 dining(roof.sub(-.661,-6.023),l)
 bench(roof.sub(1.631,-3.288,pi),2.316,l,true)
 coffee(roof.sub(1.836,-4.106),1.427,l)
 bench(roof.sub(-2.721,-2.873,pi-.763),.836,l,true)
 roof.box(1.54,.478,-12.596,2.634,.932,2.687,brick,M.BRICK)
 roof.box(1.54,.948,-12.596,2.735,.102,2.835,white,M.STONE)
 roof.flat(1.54,1.012,-12.596,2.193,2.338,0x3c413f,M.GLASS)
 for(let x of [-1.323,0,1.323])roof.box(x,.566,-20.411,.919,1.138,1.417,0xc2bebb,M.METAL)
}


function garage(f,l){
 f.box(0,1.338,.014,3.082,2.354,.161,iron,M.METAL)
 for(let k=0;k<4;k++){
  let y=.504+k*.554
  for(let s of pair){
   f.front(s*.721,y,.106,1.343,.432,pewter,M.GLASS)
   if(l){
    f.box(s*.721,y+.222,.115,1.385,.028,.036,aluminum,M.METAL)
    f.box(s*.721,y-.218,.11,1.383,.021,.032,glint,M.METAL)
   }
  }
  f.box(0,y,.116,.094,.553,.048,iron,M.METAL,13)
 }
}
function bottom(f,l){
 shell(f,-5.13,-3.736,.091,3.027,0,25.234,white,M.STUCCO)
 shell(f,.282,5.416,.083,3.031,.002,25.231,white,M.STUCCO)
 shell(f,-3.748,.288,.098,3.042,-3.628,21.604,stone,M.STUCCO)
 f.box(.131,3.08,-11.853,11.033,.447,26.583,white,M.STUCCO)
 f.box(.127,3.258,-.916,11.177,.094,4.948,stone,M.AGGREGATE)
 f.box(.136,3.187,1.438,11.168,.041,.076,iron,M.METAL)
 garage(f.sub(3.26,.006),l)
 for(let x of [-4.133,.628])sconce(f,x,2.427,l)
 f.box(1.214,1.787,.044,.652,1.511,.104,iron,M.METAL)
 f.front(1.214,1.787,.113,.573,1.424,0x454943,M.WINDOW)
}
export function brickHomes(b,l){
 const f=new Frame(b,696.631,49.55,h)
 bottom(f,l)
 frontDoor(f,l)
 planting(f,l)
 boundary(f.sub(7.425,-14.638,-h),l)
 boundary(f.sub(-6.957,-14.638,h),l)
 upperFloors(f.sub(0,-1.706),l)
}


function tileJoints(q,w,l){
 if(l!==2)return
 for(let j=0;j<7;j++){
  const y=.282+j*.392
  q.front(0,y,.006,w,.008,0xd2ccc2,M.STUCCO)
  for(let x=.378+j%2*.37;x<w-.071;x+=.758)q.front(x-w/2,y+.192,.007,.009,.381,0xd3d0c9,M.STUCCO)
 }
}
function sideGate(q,w,l){
 const t=2.003
 q.box(0,1.139,.021,w,t,.112,iron,M.METAL)
 if(!l)return
 for(let j=0;j<13;j++)q.box(0,.237+j*.151,.079,w-.041,.139,.037,tint(aluminum,.838+j%4*.024),M.METAL,49)
 q.box(.397,1.114,.127,.073,.183,.068,iron,M.METAL)
 q.box(.34,1.153,.157,.137,.027,.037,glint,M.METAL)
}
function frontDoor(f,l){
 const q=f.sub(-1.728,0)
 glazing(q,0,3.924,.18,2.753,4,iron,l,.034,0,.054,.376)
 q.box(0,.152,-1.815,4.121,.049,3.772,oak,M.MAPLE)
 for(let s of pair)q.box(s*2.012,1.493,-1.804,.116,2.793,3.622,linen,M.STUCCO)
 if(l){
  for(let s of pair){
   q.pole(s*.087,.146,1.012,.671,.023,aluminum,M.CHROME)
   for(let y of [1.063,1.628])q.pipe([s*.087,y,.062],[s*.087,y,.146],.02,iron,M.METAL)
  }
  q.box(.115,.607,-3.181,2.876,.906,.566,cedar,M.MAPLE)
  q.box(.115,1.09,-3.181,2.922,.073,.603,white,M.STONE)
  q.front(.011,1.938,-3.57,1.833,1.028,brass,M.METAL)
  q.front(.011,1.948,-3.56,1.73,.936,0x557473,M.FABRIC)
  pots(q,-.727,-3.048,rng(51),l,.714,0,1.131)
  for(let x of [-1.267,0,1.267])q.pole(x,-1.174,2.597,.288,.114,0xffce83,M.GLOW,.036,10)
 }
 tileJoints(f.sub(-4.433,0),1.387,l)
 tileJoints(f.sub(2.849,.002),5.119,l)
 sideGate(f.sub(-6.241,0),1.065,l)
 sideGate(f.sub(6.036,0),1.066,l)
 for(let x of [-6.98,6.992])f.box(x,1.238,.011,.619,2.227,.307,white,M.STUCCO)
 f.box(-4.796,1.241,.068,1.81,2.231,.163,white,M.STUCCO)
 for(let j=0;j<2;j++){
  let x=j?-4.443:-5.143
  f.box(x,1.412,.239,.391,.502,.207,iron,M.METAL)
  if(!l)continue
  sign(f,x,1.963,.17,.411,.171,j?'515':'519',iron,'Sans',513,7)
  f.box(x,1.686,.247,.408,.052,.238,glint,M.METAL)
  f.disk(x-.138,1.463,.351,.019,.02,brass,M.CHROME,8)
 }
}
function planting(f,l){
 // Flagstone in the car entrance and all the way up to the sliding door.
 f.flat(3.317,.146,2.429,3.323,4.886,0xb6ac9d,M.AGGREGATE)
 f.flat(-1.846,.146,.696,6.816,1.428,0xb2a294,M.AGGREGATE)
 f.flat(.851,.144,1.99,1.866,1.621,0xab9f91,M.AGGREGATE)
 for(let z of [.858,2.776])f.pole(3.298,z,.148,.004,.144,glint,M.METAL,.143,11)
 if(l)for(let j=0;j<7;j++){
  let z=.359+j*.692
  for(let i=0;i<4;i++){
   let x=2.073+i*.829
   f.flat(x,.1483,z,.817,.68,tint(0xc1b8ad,.954+((j*5+i*3)%7)*.012),M.AGGREGATE)
  }
 }
 f.flat(-2.731,.132,2.896,8.375,3.184,0x5b482f,M.SOIL)
 const R=rng(51519)
 rails(f.sub(-2.692,4.441),8.54,.152,l,1.017)
 rails(f.sub(1.581,2.91,h),3.046,.152,l,1.017)
 rails(f.sub(1.141,1.397),.89,.152,l,1.017)
 rails(f.sub(.693,.689,h),1.369,.152,l,1.017)
 rails(f.sub(-6.951,2.21,h),4.324,.153,l,1.057)
 f.box(-2.679,.434,4.035,8.291,.548,.521,0x434e2e,M.MOSS)
 f.box(1.211,.44,2.662,.535,.567,2.695,0x535530,M.MOSS)
 if(l){
  gardenTree(f,-3.246,3.506,3.878,1.613,0x728167,519,l,0,true)
  gardenTree(f,-5.99,2.279,2.684,1.048,0x627861,515,l)
  for(let i=0;i<20;i++)bush(f,-6.66+i*.396,.175,4.054,.363,R.b(.507,.749),0x6b793e,R,l)
  for(let i=0;i<12;i++)bush(f,-6.51+i*.58,.158,R.b(1.753,3.363),.39,R.b(.381,.786),R.pick([0x7b8f6a,0x68714a,0x74806c]),R,l,i%3?0:0xe6d5c1)
  for(let i=0;i<9;i++)bush(f,1.245,.16,1.504+i*.288,.357,.718,0x5c6431,R,l)
 }
 f.flat(6.431,.14,2.273,1.934,4.217,0x6c5037,M.SOIL)
 f.box(5.379,.488,.457,.633,.669,.633,0x5d6732,M.MOSS)
 if(l){
  bush(f,5.389,.161,.467,.51,.727,0x727942,R,l)
  for(let x of [6.09,6.613,7.037])for(let z=.78;z<4.35;z+=.304)tuft(f,x,.146,z,.641,R.b(.616,1.146),R.pick([0x767532,0x969747,0x777942]),R)
  for(let i=0;i<6;i++)bush(f,5.644,.158,.649+i*.578,.433,.841,0x505821,R,l)
 }
}
function boundary(q,l){
 q.box(0,.995,0,29.113,1.755,.121,0xa77655,M.PLANK)
 for(let y of [.281,1.804])q.box(0,y,-.038,29.176,.086,.169,coal,M.METAL)
 if(l)for(let i=0;i<=14;i++)q.box(-14.537+i*2.076,.993,.009,.106,1.78,.149,aluminum,M.METAL)
}
