import {Frame} from './mesh.js'
import {pi,cos,sin,max,abs,round,ceil,tint,rng,M} from './palette.js'
import {glazing,entry} from './display.js'
import {bush,tuft} from './garden.js'

import {mix,clamp} from './palette.js'
import {lyttonDeck as deck} from './laneLytton530.js'

// 525 University, the second courtyard. From the upper plaza the path
// divides around a glass stair and steps down to the office lawn. Both
// end walks continue out to the street alongside the new retaining beds.
const steel=0xb3b4b7,slate=0x5b5550,retaining=0x726860,shadow=0x494642,pumice=0xb9b0a3
const bench=0xe2dbcc,dove=0xe9e3d8,white=0xf8f6f1,ironwork=0x353331
const redwood=0x976447,soil=0x533f2d,glassEdge=0xb1c2c5,blue=0x668186
const low=.157,upper=deck,top=-74.669,bottom=-72.141,X=558.579
const step=(upper-low)/6,rise=top-bottom
const west=527.247,east=581.564,north=-99.324
const westRamp=521.314,westEnd=527.324,eastRamp=589.273,eastEnd=577.496
const right=-94.159,left=-96.672
const lawn=[[547.811,-65.42,-.228],[549.169,-64.476,.487],[565.871,-70.479,3.107],[567.177,-70.519,-2.83],[568.482,-69.611,-2.849]]
const picnic=[[554.974,-88.029],[562.170,-88.029]]
const planters=[
 // x,z, width, depth and exposed face of the built-in timber seat.
 [537.466,-88.326,6.193,8.887,0],
 [540.493,-82.692,1.884,2.191,0],
 [546.107,-90.101,3.441,5.314,2],
 [552.317,-92.071,8.967,1.374,1],
 [546.553,-83.023,4.246,4.927,2],
 [550.847,-81.742,4.352,2.388,3],
 [564.572,-92.065,8.833,1.416,1],
 [571.037,-90.098,3.913,5.347,4],
 [570.534,-83.099,4.943,4.834,4],
 [565.667,-81.785,4.783,2.389,3],
 [577.748,-85.388,4.976,14.714,0],
 [547.362,-76.219,3.464,2.913,0],
 [569.715,-76.257,3.51,2.941,0]
]
// A separate 2025 lawn at the lower landing. The back wall of the
// older 525 module starts at the far side of the green.
const lowerBed=[
 [532.057,-69.901,17.431,5.319],[581.425,-69.737,6.276,5.778],
 [544.778,-67.828,1.734,7.611],[571.695,-67.814,1.761,7.566]
]
const lowBlocks=[[548.023,3.827],[557.99,4.713],[568.263,3.363]]
function slab(q,x,z,X,Z,y,c,m=M.AGGREGATE){
 q.box((x+X)*.5,(y+.065)*.5,(z+Z)*.5,X-x,y-.065,Z-z,c,m)
}
function hillside(q,l,x,X,z,Z,y,Y){
 q.b.quad(q.p(x,y,z),q.p(X,Y,z),q.p(X,Y,Z),q.p(x,y,Z),0xc8bfb0,M.AGGREGATE)
 for(let a of [z,Z])q.b.quad(q.p(x,y,a),q.p(X,Y,a),q.p(X,.082,a),q.p(x,.082,a),slate,M.CONCRETE)
 if(!l)return
 let n=max(1,round(abs(X-x)/1.182))
 for(let j=1;j<n;j++){
  let h=mix(y,Y,j/n)+.006
  q.flat(mix(x,X,j/n),h,(z+Z)*.5,.016,Z-z,0x968d7e,M.CONCRETE)
 }
}
function gradeRamp(q,l,g,x,X,z,Z){
 if(g){
  g.wall(x,z,X,z,.052)
  g.wall(x,Z,X,Z,.059)
  return
 }
 hillside(q,l,x,X,z,Z,low,upper)
 let n=7
 for(let t of [z,Z]){
  let c=t===z?0x645d56:0x7c756b
  q.beam([x,low+.917,t],[X,upper+.917,t],.055,.063,c,M.METAL)
  q.beam([x,low+.112,t],[X,upper+.112,t],.141,.137,slate,M.CONCRETE)
  for(let i=0;i<=n;i++)q.pole(mix(x,X,i/n),t,mix(low,upper,i/n),.946,.029,c,M.METAL,.029,l?8:5)
 }
}
function terraces(q,l,g){
 if(g){
  // Side approach steps, garage court and perimeter beds.
  for(let [x,z,w,d]of[
   [524.606,-91.103,4.977,5.566],
   [524.727,-79.631,5.014,6.754],
   [530.854,-80.101,7.015,8.512],
   [537.767,-78.997,6.675,6.251],
   [585.736,-86.279,7.841,15.091],
   [582.646,-77.077,1.787,3.766],
   [525.507,-98.015,3.354,2.628],
   [585.857,-97.767,7.124,2.005]
  ])g.rect(q,x,z,w,d)
  g.wall(west,-93.436,west,-83.22,.057)
  g.wall(540.938,-78.494,540.938,-72.061,.064)
  g.wall(576.267,-77.976,576.267,-72.113,.058)
  g.wall(576.271,top,583.155,top,.041)
  g.wall(west,top,540.927,top,.053)
  for(let [x,w]of lowBlocks)g.rect(q,x,-73.386,w,2.396)
  for(let x of [541.32,576.041])g.rect(q,x,-74.349,.256,4.712)
 }else{
  slab(q,520.819,-99.423,590.174,-62.879,low,0xb8b1a6)
  slab(q,west,north,east,left,upper,dove)
  slab(q,524.301,north,west,-96.819,upper,shadow)
  slab(q,westEnd,left,eastEnd,right,upper,dove)
  slab(q,west,right,east,top,upper,dove)
  // Concrete upper path and pale rectangular setts in front of the canopy.
  q.flat(558.624,upper+.006,-86.337,28.384,13.419,0xd8d4c9,M.LIMESTONE)
  q.flat(558.504,upper+.009,-77.144,13.659,4.913,0xd7d1c6,M.LIMESTONE)
  q.flat(557.637,low+.008,-67.378,23.952,8.545,0x668546,M.GRASS)
  q.box(557.646,low+.007,-63.133,24.018,.056,.161,0x938676,M.AGGREGATE)
  if(l){
   for(let i=0;i<26;i++)q.flat(544.589+i*1.119,upper+.016,-86.289,.013,13.273,0xb4ada2,M.CONCRETE)
   for(let j=0;j<19;j++)q.flat(558.598,upper+.018,-92.874+j*.718,28.421,.013,0xc2bcae,M.CONCRETE)
   for(let j=0;j<6;j++)q.flat(530.718,upper+.012,-94.011-j*.833,6.794,.022,0xbab5a9,M.CONCRETE)
   for(let j=0;j<21;j++)q.flat(534.969+j*2.252,upper+.008,-94.507,.017,1.913,0x999488,M.CONCRETE)
   for(let j=0;j<15;j++)q.flat(546.787+j*1.601,low+.013,-71.925,.021,.413,slate,M.CONCRETE)
  }
  // At the high street wall there is a passage under the planters.
  q.box(527.401,.664,-85.584,.338,1.317,8.652,0x797269,M.CONCRETE)
  q.box(527.379,1.362,-85.598,.43,.109,8.725,retaining,M.CONCRETE)
  q.box(527.373,1.823,-87.688,.089,1.046,5.879,slate,M.METAL)
  for(let j=0;j<15;j++)q.box(527.267,1.729,-90.565+j*.397,.244,.784,.068,retaining,M.METAL)
  q.flat(524.294,low+.008,-85.761,5.766,4.786,0xb3aa9e,M.CONCRETE)
  for(let j=0;j<6;j++){
   let z=top-rise*(j+.5)/6,y=upper-step*j
   slab(q,541.016,z+rise/12,576.267,z-rise/12,y,bench)
   q.box(558.631,y-.047,z-rise/12,.012,.065,.047,retaining,M.CONCRETE)
   if(l)q.box(558.632,y-.028,z-rise/12,35.193,.028,.027,tint(bench,.858),M.AGGREGATE)
  }
  for(let [x,w]of lowBlocks){
   for(let k=0;k<2;k++){
    let z=bottom-1.841+k*1.181,y=upper+.024-step*3*k
    q.box(x,y/2,z,w,y,1.18,0xded6c8,M.AGGREGATE)
    for(let i=0;i<5;i++)q.box(x,y+.039,z+.098+i*.097,w-.086,.075,.086,tint(redwood,.914+i*.039),M.PLANK)
    if(l)for(let u of [-.339,.339])q.box(x+w*u,y-.206,z+.609,.367,.08,.053,0xffe3af,M.GLOW)
   }
  }
  for(let z of [-75.538,-73.158])for(let x of [541.32,576.041]){
   let y=z<top?upper:low
   q.box(x,y+.387,z,.24,.816,2.36,0xc9c1b5,M.AGGREGATE)
   if(l)q.box(x,y+.573,z,.252,.077,.418,0xffe8be,M.GLOW)
  }
  // Retaining walls where the planted decks meet the sidewalk.
  for(let [x,z,w,d]of[[524.601,-91.176,5.178,5.636],[524.663,-79.651,5.046,6.841],
    [530.802,-80.028,7.091,8.651],[537.804,-78.979,6.621,6.394],[585.742,-86.276,7.918,15.173],
    [582.664,-77.138,1.846,3.707],[525.493,-97.976,3.267,2.563],[585.891,-97.823,7.223,2.115]]){
   let u=q.sub(x,z)
   u.box(0,.766,0,w,1.453,d,slate,M.AGGREGATE)
   u.box(0,1.533,0,w+.071,.111,d+.062,retaining,M.CONCRETE)
   u.flat(0,1.595,0,w-.177,d-.171,soil,M.SOIL)
   if(l){
    let R=rng(x+z)
    for(let j=0;j<w*d*.64;j++){
     let a=(R()-.5)*(w-.817),b=(R()-.5)*(d-.817)
     bush(u,a,1.581,b,R.b(.423,.768),R.b(.383,.854),R.pick([0x49582c,0x678148,0x6e773f]),R,l,0)
     if(l===2&&j%2===1)tuft(u,a+.292,1.587,b-.14,.858,.681,0x9b9651,R)
    }
   }
  }
  for(let [x,w]of[[534.068,13.656],[578.908,5.372]]){
   q.box(x,1.252,top,w,.312,.162,pumice,M.CONCRETE)
   q.box(x,1.927,top,w,.112,.129,slate,M.METAL)
   for(let j=0;j<=round(w*5);j++)q.box(x+(j/round(w*5)-.5)*w,1.616,top,.036,.612,.032,ironwork,M.METAL)
  }
 }
 gradeRamp(q,l,g,westRamp,westEnd,left,right)
 gradeRamp(q,l,g,eastRamp,eastEnd,left,right)
}
function landscape(q,l,g,lowStep){
 let R=rng(lowStep?5525:5530),y=lowStep?low:upper
 for(let [x,z,w,d,k=0]of lowStep?lowerBed:planters){
  let a=k===2?-pi/2:k===3?pi:k===4?pi/2:0,u=q.sub(x,z,a,y),W=(k%2===0&&k)?d:w,D=(k%2===0&&k)?w:d
  if(g){
   g.rect(u,0,k?.224:0,W,D+(k?.448:0))
   continue
  }
  u.box(0,.253,0,W,.481,D,0x736a61,M.AGGREGATE)
  u.box(0,.485,0,W+.042,.07,D+.041,slate,M.CONCRETE)
  u.flat(0,.528,0,W-.213,D-.211,soil,M.SOIL)
  if(k){
   let z=D/2
   u.box(0,.238,z+.213,W-.137,.399,.435,pumice,M.AGGREGATE)
   for(let j=0;j<4;j++)u.box(0,.456,z+.078+.108*j,W-.061,.085,.099,tint(redwood,1.061-j*.044),M.PLANK)
   if(l){
    for(let s of [-1,1])u.box(.374*W*s,.244,z+.438,.312,.087,.041,0xffe7b4,M.GLOW)
    for(let i=0;i<3;i++)u.box((i-1)*W*.324,.491,z+.223,.022,.027,.394,0x604e43,M.METAL)
   }
  }
  if(!l)continue
  let n=max(1,round(W/.871)),m=max(1,round(D/.898))
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   let a=W*((i+.5)/n-.5)+R.b(-.12,.12),b=D*((j+.5)/m-.5)+R.b(-.102,.102)
   let c=R.pick([0x425628,0x546f3b,0x74834b,0x808743,0x657745])
   if((i+j)%3!==1)bush(u,a,.51,b,R.b(.393,.617),R.b(.314,.652),c,R,l,(i*17+j*3)%29===0?0xc4a55a:0)
   else tuft(u,a,.533,b,.931,R.b(.391,.729),tint(c,1.2),R)
   if(l===2&&j%3===0)tuft(u,a-.147,.537,b-.291,.716,R.b(.523,.736),0xa7a164,R)
  }
 }
}

function whiteLounge(q,l){
 // Wide slatted resort seats on the lawn.
 q.box(0,.317,.071,.653,.116,.584,white,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*.296,.254,.186,.088,.509,.081,dove,M.PLANK)
  q.beam([s*.294,.021,-.431],[s*.294,.356,.341],.09,.08,white,M.PLANK)
  q.box(s*.332,.554,.082,.133,.071,.641,white,M.PLANK)
 }
 for(let i=-2;i<=2;i++){
  let x=i*.132
  q.beam([x,.292,-.129],[x,1.076-.016*i*i,-.447],.119,.054,white,M.PLANK)
  if(l===2)q.box(x,.387,.056,.119,.061,.547,white,M.PLANK)
 }
}
function canopy(q,l,g){
 let f=q.sub(X,-88.013,0,upper)
 const w=11.727,d=6.876,h=3.64
 for(let s of [-1,1])for(let k of [-1,1]){
  let x=s*(w*.5-.635),z=k*(d*.5-.749)
  if(g){g.post(f,x,z,.181);continue}
  f.box(x,h*.5,z,.188,h,.198,ironwork,M.METAL)
  f.box(x,.093,z,.254,.167,.266,slate,M.METAL)
  if(l)f.box(x,h-.283,z,.246,.431,.229,slate,M.METAL)
 }
 if(!g){
  for(let s of [-1,1]){
   f.box(s*w*.5,h,0,.117,.288,d+.153,ironwork,M.METAL)
   f.box(0,h,s*d*.5,w,.287,.114,ironwork,M.METAL)
  }
  for(let s of [-1,1]){
   f.flat(s*(w*.25+.022),h+.181,0,w*.5-.071,d-.014,blue,M.GLASS)
   f.box(s*.081,h+.012,0,.071,.274,d+.039,ironwork,M.METAL)
  }
  for(let i=0;i<=11;i++)f.box(w*(i/11-.5),h-.018,0,.11,.248,d,slate,M.METAL)
  for(let j=0;j<=5;j++){
   let z=d*(j/5-.5)
   f.box(0,h-.014,z,w,.261,.083,slate,M.METAL)
   if(l&&j<5)for(let k=1;k<=6;k++)f.box(0,h-.016,z+k*d/35,w-.03,.119,.044,ironwork,M.METAL)
   if(j===0||j===5)for(let s of [-1,1])f.box(s*3.4,h-.153,z,.813,.04,.033,0xffedcc,M.GLOW)
  }
  if(l)for(let s of [-1,1]){
   let a=f.sub(3.574*s,0)
   a.box(0,3.482,0,3.663,.114,.291,ironwork,M.METAL)
   a.box(0,3.422,0,3.52,.026,.119,0xffead3,M.GLOW)
  }
 }
 for(let [x,z]of picnic){
  let u=q.sub(x,z,0,upper)
  if(g){g.rect(u,0,0,2.885,2.039);continue}
  u.box(0,.806,0,2.941,.174,.943,bench,M.AGGREGATE)
  for(let s of [-1,1]){
   u.box(s*1.212,.419,0,.423,.783,.883,dove,M.CONCRETE)
   for(let j=-1;j<=1;j++){
    u.box(j*.874,.233,s*.826,.623,.436,.471,pumice,M.AGGREGATE)
    u.box(j*.874,.467,s*.826,.658,.084,.516,bench,M.AGGREGATE)
   }
  }
  if(l){
   u.box(.548,.908,-.137,.311,.037,.214,ironwork,M.METAL)
   u.box(.548,1.018,-.033,.316,.212,.022,0x747579,M.METAL)
   u.front(.548,1.022,-.017,.298,.186,0x8e978f,M.GLASS)
   for(let s of [-1,1]){
    u.pole(s*.929,-s*.226,.897,.139,.051,dove,M.STONE,.057,9)
    u.pole(s*.929,-s*.226,1.042,.03,.067,ironwork,M.METAL,.062,9)
   }
  }
 }
}
function pavilion(q,l,g){
 let f=q.sub(X,-77.563,0,upper)
 if(g){
  g.rect(f,0,0,5.71,5.089)
  g.disc(X,-82.202,1.401)
  return
 }
 let R=rng(525123)
 q.pole(X,-82.202,upper,.527,1.393,retaining,M.CONCRETE,1.419,l===2?44:26)
 q.pole(X,-82.202,upper+.531,.04,1.318,soil,M.SOIL,1.323,l===2?36:20)
 if(l)for(let j=0;j<15;j++)bush(q,X+.888*cos(j*2.399),upper+.567,-82.202+.811*sin(j*2.399),.436,R.b(.434,.791),R.pick([0x758349,0x697d3b]),R,l)
 q.pole(X,-82.202,upper+.367,1.656,.083,0x5d4933,M.BARK,.047,6)
 for(let i=0;i<7;i++){
  let a=i*2.399,dx=.777*cos(a),dz=.777*sin(a)
  q.pipe([X,upper+1.094,-82.202],[X+dx,upper+2.441,-82.202+dz],.042,0x5d4933,M.BARK,.024,6)
  if(l)bush(q,X+dx,upper+2.107,-82.202+dz,.689,R.b(.89,1.178),R.pick([0x6c7a37,0x687a32,0x8b8237]),R,l)
 }
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   f.box(s*2.804,1.689,t*2.456,.112,3.426,.128,white,M.METAL)
   f.box(s*2.557,1.671,t*2.251,.109,3.342,.101,white,M.METAL)
  }
  let side=f.sub(s*2.771,0,-s*pi/2)
  glazing(side,0,4.9,.018,3.164,4,white,l,.036,0,.044,.128)
  side.box(0,3.23,.047,5.013,.139,.067,white,M.METAL)
  side.box(0,2.733,.064,5.012,.091,.038,white,M.METAL)
  let v=f.sub(0,s*2.467,s===1?0:pi)
  v.box(0,3.216,.015,5.771,.119,.128,white,M.METAL)
  if(s===-1){
   glazing(v,0,5.571,.011,3.181,5,white,l,.043,0,.04,.109)
  }else{
   entry(v,0,.006,1.898,3.134,white,l,'',true,2.486,.022)
   for(let u of [-1,1])glazing(v,u*1.859,1.763,.011,3.183,2,white,l,.017,0,.048,.088)
  }
 }
 f.box(0,3.367,0,5.721,.102,5.094,glassEdge,M.GLASS)
 for(let i=-2;i<=2;i++)f.box(i*1.347,3.338,0,.087,.116,4.979,white,M.METAL)
 f.box(0,.788,-1.694,4.477,1.618,1.016,slate,M.AGGREGATE)
 f.box(0,1.693,-1.661,4.63,.127,1.209,pumice,M.CONCRETE)
 f.box(0,.033,0,5.58,.044,4.917,0xa6a097,M.TERRAZZO)
 // Stairwell descends to the garage. Only the upper landing is visible.
 for(let s of [-1,1]){
  f.box(s*1.97,.31,-.364,.249,.517,2.724,pumice,M.CONCRETE)
  f.box(s*1.97,.744,-.359,.113,.681,2.638,white,M.METAL)
  f.pipe([s*1.917,1.139,.934],[s*1.917,1.143,-1.644],.033,0x928f8b,M.METAL)
  for(let i=0;i<6;i++)f.pole(s*1.909,.907-i*.493,.071,1.078,.023,steel,M.METAL,.023,6)
 }
 f.box(0,.071,-.315,3.72,.014,2.693,0x3d3935,M.MATTE)
 for(let i=0;i<4;i++)f.box(0,.091,.991-.316*i,3.642,.021,.066,tint(bench,1-i*.261),M.STONE)
 if(l)for(let s of [-1,1])f.box(s*1.677,3.281,0,.079,.061,3.821,0xffefd9,M.GLOW)
}
function switchgear(b,r,l){
 let f=new Frame(b,587.234,-77.112,-.011)
 f.box(0,1.563,0,4.794,3.063,7.637,0xada59b,M.AGGREGATE)
 f.box(0,3.124,0,4.892,.16,7.716,0xe3dfd7,M.CONCRETE)
 f.box(0,3.217,0,4.574,.046,7.053,slate,M.GRAVEL)
 for(let j=0;j<3;j++)for(let s of [-1,1]){
  let p=f.sub(s*1.199,(j-1)*2.277)
  p.box(0,3.654,0,1.836,1.051,1.809,0x878783,M.METAL)
  p.pole(0,0,4.213,.078,.776,ironwork,M.METAL,.738,10)
  if(l)for(let i=-2;i<=2;i++)p.box(i*.24,4.302,0,.031,.032,1.167,pumice,M.METAL)
 }
 let v=f.sub(2.45,0,-pi/2)
 for(let x of [-1.791,1.791]){
  v.box(x,1.529,.02,3.371,2.719,.128,slate,M.METAL)
  if(l)for(let j=0;j<18;j++)v.box(x,.349+j*.133,.105,3.164,.062,.114,0x706e68,M.METAL)
 }
}
function court(b,r,l){
 let q=new Frame(b)
 terraces(q,l)
 landscape(q,l,null,0)
 landscape(q,l,null,1)
 canopy(q,l)
 pavilion(q,l)
 for(let [x,z,a]of lawn)whiteLounge(q.sub(x,z,a,low))
}
export const officeCourt={57873:court,57876:switchgear}
export function courtObstacles(g,r){
 if(r[0]===57876){g.rect(new Frame(null,587.234,-77.112,-.011),0,0,4.798,7.673);return true}
 if(r[0]!==57873)return false
 let q=new Frame(null)
 terraces(q,0,g)
 landscape(q,0,g,0)
 landscape(q,0,g,1)
 canopy(q,0,g)
 pavilion(q,0,g)
 for(let [x,z,a]of lawn)g.rect(q.sub(x,z,a),0,0,.748,.749)
 return true
}
export function courtGrade(x,z){
 if(z<north||z>-62.871||x<520.826||x>590.138)return null
 if(z<left)return x>=west&&x<=east?upper:low
 if(z<right)return x<westEnd?mix(low,upper,clamp((x-westRamp)/(westEnd-westRamp),0,1)):x>eastEnd?mix(low,upper,clamp((eastRamp-x)/(eastRamp-eastEnd),0,1)):upper
 if(z<top)return x>=west&&x<=east?upper:low
 if(z<bottom&&x>=541.013&&x<=576.272)return low+step*clamp(ceil((bottom-z)*6/(bottom-top)),0,6)
 return low
}
export function courtyardSeats(dine){
 for(let [x,z,a]of [lawn[0],lawn[3]])dine(new Frame(null,x,z,a,low),25)
 for(let [i,j,s]of [[0,0,1],[0,1,-1],[1,0,-1]]){
  let [x,z]=picnic[i]
  dine(new Frame(null,x+.874*j,z+.826*s,s===1?pi:0,upper),24+i*8+j)
 }
 let high=bottom-1.841
 dine(new Frame(null,547.661,high+.266,0,upper-.399),31)
 dine(new Frame(null,558.319,high+1.419,0,low),27)
}
export function courtyardLife(add){
 add(543.134,-78.954,543.191,-93.697,.582,24.6,'downtown',upper)
 add(551.717,-78.393,554.199,-78.464,.241,17.22,'downtown',upper)
}

