// Near the end of Rinconada, a tile-roofed house with deep shade
// between its projecting garage and the recessed portico. Two small
// flowering trees stand either side of the wide sandstone walk.
import {M,sin,cos,tint,rng} from './palette.js'
import {W,E,N,S,both,rect,gableX,gableZ,profileX,profileZ,chimney} from './bryantNeighborsRoof.js'
import {entry,lights,number,garage,drain,porchLight,vent} from './bryantNeighborsTrim.js'
import {row,loam,brick,strip,slab,grass,stoop} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {rolls} from './bryantApproachTile.js'
import {lily} from './bryantRinconadaLily.js'
import {bush} from './garden.js'
import {cart} from './eastHomeParts.js'

const stucco=0xe8dabc,cedar=0x5e3b2f,tile=0xa96445
const style={color:stucco,roof:tile,finish:M.TILE,trim:cedar,skirt:.267,foundation:0xa48b73}
const wall=[185.79,2088.37,185.79,2094.47,190.17,2094.47,190.17,2102.67,191.76,2102.67,191.76,2103.28,
 195.06,2103.28,195.06,2104.79,198.68,2104.79,198.68,2100.02,209.76,2100.02,209.76,2104.94,
 215.11,2104.94,215.11,2100.47,218.35,2100.47,218.35,2097.91,219.31,2097.91,219.31,2089.95,
 212.49,2089.95,212.49,2092.81,207.83,2092.81,207.83,2091.02,207.51,2091.02,207.51,2088.36,
 204.63,2088.36,204.63,2091.02,198.8,2091.02,198.8,2089.81,191.12,2089.81,191.12,2088.37]

// Distinct pitches are particularly visible from the bike route.
// The span at the pool side is deeper south of the ridgeline.
function roofs(f,l){
 const roof={...style,spring:2.536,inset:.429}
 gableX(f,l,roof,185.391,2087.854,196.647,2094.982,2.537,3.699,185.79,null)
 gableZ(f,l,{...style,spring:2.675},193.561,2089.346,199.395,2105.178,2.718,3.724,2089.81,2104.79)
 profileZ(f,l,style,2092.926,2103.405,null,2103.28,191.76,194.52,2.559,
  [[189.551,3.146],[190.726,3.263],[192.369,2.573],[193.693,2.787],[194.521,3.025]])
 profileX(f,l,style,195.746,212.689,null,null,2091.02,2100.02,2.234,
  [[2090.592,2.737],[2092.643,3.014],[2095.013,3.723],[2100.483,2.152]])
 profileX(f,l,style,212.658,219.798,null,219.31,2089.95,2097.91,2.374,
  [[2089.461,2.539],[2090.981,2.744],[2095.067,3.543],[2100.86,2.502]])
 gableZ(f,l,{...style,spring:2.64},209.394,2095.134,215.512,2105.133,2.683,3.679,null,2104.94)
 gableZ(f,l,{...style,spring:2.76},201.846,2090.663,207.943,2095.229,2.799,3.743,null,null)
 gableZ(f,l,{...style,spring:2.398},204.241,2087.937,207.823,2092.36,2.406,2.998,2088.36,null)
 // Low return under the long ridge, above the exterior door.
 f.box(210.206,2.761,2092.419,5.291,.217,1.711,tile,M.TILE)
 rolls(f.sub(188.637,2094.982,S),l,style,6.394,2.539,.326)
 rolls(f.sub(189.551,2097.591,W),l,style,11.932,2.921,.371)
 chimney(f,l,193.811,2099.526,.836,.684,4.667,0x8b5037,M.BRICK,2.842)
 chimney(f,l,205.61,2091.243,.847,.703,4.779,stucco,M.STUCCO,2.896)
 // Tiled shelter with square timber supports in front of the door.
 gableZ(f,l,{...style,spring:2.891,inset:.312},188.651,2095.627,192.514,2102.922,2.948,3.303,null,2102.657)
 gableZ(f,l,style,189.769,2097.641,193.372,2102.111,3.077,3.672,null,null)
 rolls(f.sub(188.651,2099.281,W),l,style,7.27,2.926,.206)
 const q=f.sub(188.786,2099.246,W)
 q.box(0,2.671,0,7.138,.241,.227,cedar,M.PLANK)
 for(const u of [-3.401,.748,3.352]){
  q.box(u,1.551,0,.195,2.232,.198,cedar,M.PLANK)
  q.box(u,.482,0,.298,.496,.29,stucco,M.STUCCO)
  q.box(u,.726,0,.328,.079,.34,0x97684d,M.BRICK)
  if(l)for(const s of both)q.beam([u,2.09,0],[u+s*.484,2.606,0],.097,.124,cedar,M.PLANK)
 }
}

function flowerTree(f,l,x,z,height){
 const R=rng(Math.round(300*z)),stem=0x786a49
 f.pipe([x,.071,z],[x+.041,1.339,z-.037],.04,stem,M.BARK,.028,7)
 if(l)f.pole(x+.165,z,.108,1.26,.014,0x947b50,M.PLANK,.013,4)
 for(let j=0;j<(l?7:5);j++){
  const a=2.4*j,v=R.b(.423,.733),y=height-R.b(.228,.732)
  const u=x+v*cos(a),t=z+v*sin(a)
  f.pipe([x+.033,1.018+j*.047,z-.031],[u,y,t],.018,stem,M.BARK,.008,5)
  if(l)f.pipe([u-.101*cos(a),y-.183,t-.107*sin(a)],[u+.18*sin(a),y+.122,t-.176*cos(a)],.012,stem,M.BARK,.006,4)
  const w=R.b(.396,.572)
  bush(f,u,y-.206,t,w,R.b(.367,.598),tint(0x87954f,R.b(.939,1.218)),R,l,0xe8e3c1)
  if(l)for(let i=0;i<6;i++){
   const a=i*2.405,x=u+w*.684*sin(a),z=t+w*.721*cos(a)
   f.b.spray([x,y+R.b(-.109,.203),z],a+.221,-.237,.199,.137,R.b(-.64,.529),
    tint(0xe0dcae,R.b(.894,1.097)),M.FLOWER,[sin(a),.364,cos(a)],1,i%2)
  }
 }
}

// Each piece of cloth hangs from its own bracket. A fold travels a
// little diagonally down from the rod so both sides shade differently.
function pennants(q,l){
 const u=-.823
 q.box(u,2.536,.12,.109,.217,.161,0x51473d,M.IRON)
 q.pipe([u,2.52,.113],[u+.13,3.31,1.304],.023,0xbaa687,M.PLANK,.016,6)
 q.pipe([u+.071,3.287,1.301],[u+.723,3.287,1.301],.016,0xb18c5c,M.PLANK,.014,6)
 q.pipe([u-.743,2.736,.521],[u+.068,2.736,.521],.015,0x905c34,M.PLANK,.015,6)
 function drape(x,y,z,w,h,us){
  const pos=(a,b,r=0)=>q.p(x+w*a+b*b*.123,y-h*b+.053*sin(7*a+4*b)*b,
   z+sin(a*11+b*3)*(.013+.067*b)+sin(b*6+a*6)*(.006+.036*b)+r)
  function panel(a,b,A,B,c){
   const v=[pos(a,b),pos(a,B),pos(A,B),pos(A,b)]
   q.b.quad(...v,c,M.FABRIC)
   q.b.quad(...v.reverse(),tint(c,.939),M.FABRIC)
  }
  const count=l===2?6:3
  if(!us){
   for(let i=0;i<6;i++)for(let j=0;j<count;j++){
    panel(i/6,j/count,(i+1)/6,(j+1)/count,i<3?0xe5bc30:0x1f6294)
   }
   return
  }
  for(let i=0;i<13;i++){
   const a=i/13,A=(i+1)/13
   const c=i%2?0xeee4cb:0xad3831
   for(let j=0;j<count;j++){
    const b=j/count,B=(j+1)/count
    if(i>6||b>=.4)panel(a,b,A,B,c)
    else{
     panel(a,b,A,Math.min(.4,B),0x334777)
     if(B>.4)panel(a,.4,A,B,c)
    }
   }
  }
  if(l===2)for(let i=0;i<9;i++)for(let j=0;j<6-i%2;j++){
   const a=(i+.57)*.0585,b=(j+.56+.5*(i%2))*.063
   const v=[pos(a-.009,b-.006,.007),pos(a,b+.007,.007),pos(a+.009,b-.006,.007)]
   q.b.tri(...v,0xf7f0de,M.FABRIC)
  }
 }
 drape(u-.688,2.732,.517,.643,.809,false)
 drape(u+.116,3.277,1.295,.564,1.195,true)
}

const collection=[[176.682,2095.332,0x374037,.962],[176.631,2096.338,0x44708d,1.021]]
function openings(f,l){
 const arch=f.sub(185.79,2091.38,W),slats=0x493a31
 garage(arch,l,4.878,2.134,slats,0x524332,0,true)
 if(l)for(let i=-15;i<=15;i++)arch.front(i*.158,1.231,.092,.012,2.099,0x372824,M.PLANK)
 // The cross beam returns up the sides instead of extending around
 // the entire front gable. Grapevines thread above the rafters.
 for(const t of both){
  arch.box(t*2.729,2.433,.334,.129,.176,.763,cedar,M.PLANK)
  arch.beam([t*2.714,1.979,.066],[t*2.714,2.393,.638],.128,.091,cedar,M.PLANK)
  drain(arch,l,t*2.966,2.481,0x5a4234)
 }
 arch.box(0,2.469,.662,5.998,.127,.153,cedar,M.PLANK)
 for(let j=0;j<15;j++){
  const u=(j-7)*.404
  arch.box(u,2.565,.472,.072,.118,.992,cedar,M.PLANK)
 }
 const R=rng(109)
 for(let i=0;i<63;i++){
  const u=(i-31)*.091
  const h=.224+sin(i*.32)*.098
  arch.b.spray(arch.p(u,2.541+h*R.b(-.2,.45),.868+R.b(.017,.165)),
   arch.a+R.b(-.63,.61),R.b(-.512,.125),R.b(.277,.592),h*2.054,
   R.b(-.625,.617),tint(0x61782d,R.b(.689,1.164)),M.SHRUB,
   [-arch.v,.453,arch.u],.957,i%2)
 }
 pennants(f.sub(185.79,2095.139,W),l)
 const door=f.sub(190.17,2101.246,W)
 entry(door,l,.329,0x73452d,cedar,1.11,2.213,3)
 number(door,l,-.909,1.69,1991)
 porchLight(door,l,.979,1.986)
 for(const z of [2095.891,2098.557])lights(f.sub(190.17,z,W),l,0,1.57,1.841,1.434,2,2,cedar)
 lights(f.sub(196.781,2104.79,S),l,0,1.623,1.784,1.389,3,3,cedar)
 lights(f.sub(193.126,2103.28,S),l,0,1.641,1.569,1.293,2,2,cedar)
 for(const x of [201.264,204.829,208.164])lights(f.sub(x,2100.02,S),l,0,1.291,1.443,1.263,2,2,cedar)
 lights(f.sub(212.433,2104.94,S),l,0,1.603,2.173,1.54,3,3,cedar)
 vent(f.sub(212.433,2104.94,S),l,0,3.076,.553,.254,cedar)
 for(const z of [2091.419,2094.089,2096.843])lights(f.sub(219.31,z,E),l,0,1.63,1.443,1.178,2,2,cedar)
 lights(f.sub(216.969,2100.47,S),l,0,1.522,1.368,1.297,2,2,cedar)
 for(const x of [214.62,217.203])lights(f.sub(x,2089.95,N),l,0,1.577,1.267,1.123,2,2,cedar)
 lights(f.sub(206.016,2088.36,N),l,0,1.446,1.147,1.088,2,2,cedar)
 lights(f.sub(196.83,2089.81,N),l,0,1.379,1.592,1.237,2,2,cedar)
 for(const x of [199.806,202.618])lights(f.sub(x,2091.02,N),l,0,1.431,1.639,.912,2,2,cedar)
 for(const [x,z,c,h]of collection)cart(f.sub(x,z,W,-.013),l,c,h)
}

const reed=0x57722f,olive=0x506635,terrace=0xb79169
const path=[178.758,2099.748,179.413,2099.982,180.047,2100.323,187.911,2100.547,
 190.216,2100.525,190.216,2101.973,188.053,2101.997,180.159,2101.985,179.173,2102.253,178.758,2102.517]

function border(f,l){
 const R=rng(757489)
 flowerTree(f,l,181.417,2098.637,2.696)
 flowerTree(f,l,181.154,2103.334,2.538)
 f.pole(179.213,2102.061,.147,.493,.166,0x383633,M.MATTE,.251,10)
 f.pole(179.213,2102.061,.591,.053,.263,0x525450,M.MATTE,.264,10)
 f.pole(179.213,2102.061,.649,.025,.224,0x272824,M.PLANK,.225,10)
 if(!l)return
 for(const [x,z,X,Z,n]of [[176.513,2094.567,176.686,2099.472,10],[176.574,2102.688,176.571,2109.151,15],
  [179.381,2094.633,181.125,2098.421,9],[179.371,2103.936,179.586,2108.824,11],[180.802,2094.624,185.991,2094.91,9]]){
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,b=x+(X-x)*t+R.b(-.21,.246),v=z+(Z-z)*t+R.b(-.097,.097)
   if(b<177.14&&(Math.abs(v-2095.32)<.716||Math.abs(v-2096.338)<.707))continue
   lily(f,l,b,v,R.b(.342,.588),R.b(.351,.693),tint(reed,R.b(.716,1.181)),i%5===1)
  }
 }
 // Laid stone field interrupted by three narrow brick bands.
 for(const x of [179.083,181.994,184.758]){
  f.flat(x,.149,2091.38,.202,5.391,brick,M.BRICKWALK)
 }
 for(const z of [2088.779,2093.972])f.flat(182.295,.15,z,6.944,.218,brick,M.BRICKWALK)
 for(let i=0;i<16;i++){
  const x=180.345+i*.436,z=2101.139+.011*i
  f.flat(x,.154,z,.013,1.366,0x795734,M.STONE)
  for(let j=-1;j<=1;j+=2)f.flat(x+.211,.154,z+.249*j,.415,.011,0x7c5938,M.STONE)
 }
}

export const flowering=property({
 id:47877,extent:[178.751,2085.838,255.181,2109.538],siding:style,plan:wall,
 top:[2.536,2.574,3.004,2.995,2.938,2.677,2.921,2.675,2.478,2.198,2.671,2.64,2.742,2.541,2.495,
  2.938,2.374,2.536,2.63,2.767,2.888,2.933,2.582,2.398,2.613,2.764,2.886,2.858,2.787,2.534],
 grounds:[
  strip(178.816,2085.843,255.184,2109.451,loam,M.SOIL,.113),
  strip(179.877,2095.503,188.336,2107.112,grass,M.GRASS,.12),
  strip(195.771,2106.313,214.577,2109.216,grass,M.GRASS,.12),
  strip(223.85,2094.558,247.668,2106.582,0x819154,M.GRASS,.119),
  drive(true,185.812,2091.38,5.414,0xc8b6a1,M.TRAVERTINE),
  slab(path,terrace,M.STONE,.151),
  strip(176.126,2099.371,177.307,2102.432,0xad684e,M.BRICKWALK,.141),
  strip(176.128,2099.588,177.258,2102.207,0xaa815c,M.STONE,.145),
  strip(187.425,2095.225,190.228,2102.801,terrace,M.TRAVERTINE,.153),
  ...stoop(190.17,2101.246,W,2.19,.993,.329,1.879,.313,brick,M.BRICKWALK,.153),
  strip(198.017,2099.036,210.861,2105.481,0xb68a66,M.TRAVERTINE,.142),
  strip(219.313,2088.769,221.589,2097.882,0x977756,M.PEBBLE,.129)
 ],
 fences:[
  [179.774,2086.034,198.727,2086.041,1.716,'cedar',0x73543d],
  [198.757,2086.127,224.891,2086.133,1.793,'cedar',0x846343],
  [224.881,2086.118,254.914,2086.134,1.776,'cedar',0x785339],
  [254.918,2086.115,254.918,2109.494,1.679,'cedar',0x6e5137],
  [220.236,2109.241,235.619,2109.265,1.558,'clipped',0x526032,.986],
  [191.448,2109.244,205.48,2109.241,1.434,'clipped',0x586139,.821],
  [178.979,2106.114,182.709,2106.257,.787,'clipped',0x506339,.522]
 ],
 beds:[
  ...row(179.684,2087.334,185.096,2086.783,5,1.158,2.324,olive),
  ...row(180.261,2094.644,188.037,2095.007,7,.822,.846,0x486335),
  ...row(188.139,2095.427,188.313,2098.931,3,.859,1.485,0x3b5233),
  ...row(186.457,2103.279,189.386,2102.896,4,.787,1.067,0x486327),
  ...row(179.88,2107.652,188.59,2107.53,6,1.183,1.881,0x48572b),
  ...row(192.528,2105.878,198.411,2105.863,6,.836,1.233,olive),
  ...row(196.116,2087.422,209.812,2087.527,8,1.239,1.916,0x536736),
  ...row(218.724,2106.541,226.033,2107.661,5,1.592,2.116,olive),
  ...row(251.951,2087.783,252.324,2107.597,9,1.717,2.592,0x607137),
  [176.69,2099.181,.467,.411,olive,0xe6dbb2],
  [176.667,2103.357,.511,.692,0x567238],[176.714,2106.247,.414,.521,reed],
  [184.934,2094.92,.827,1.061,0x54703b],[185.851,2095.354,.829,.867,olive,0xac4834],
  [186.683,2096.553,.622,.811,olive],[185.792,2087.941,.599,1.776,0x405a32],
  [187.271,2104.683,1.177,1.735,0x66723d],[182.639,2107.114,.658,.81,0x4d6131],
  [182.728,2108.431,1.19,2.522,0x546734],[200.604,2107.778,1.277,2.633,0x904331]
 ],
 posts:[...collection.map(([x,z])=>[x,z,.33]),[181.417,2098.637,.076],[181.154,2103.334,.076],[179.213,2102.061,.212],
  [188.786,2095.845,.129],[188.786,2099.994,.129],[188.786,2102.598,.129]],
 build(f,l){
  roofs(f,l)
  openings(f,l)
  border(f,l)
 }
})

export const rearTile=property({
 id:47870,extent:[221.495,2086.641,224.791,2093.261],siding:style,top:2.457,
 plan:rect(221.715,2086.9,224.602,2093.083),
 build(f,l){
  gableZ(f,l,{...style,spring:2.432},221.521,2086.688,224.793,2093.261,2.51,3.135,2086.9,2093.083)
  const door=f.sub(223.15,2093.083,S)
  entry(door,l,.178,0x8a5b44,cedar,.926,1.971)
  lights(f.sub(221.715,2090.103,W),l,0,1.526,1.093,.828,2,2,cedar)
 }
})
