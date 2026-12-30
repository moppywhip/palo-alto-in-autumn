// Emerson between Channing and Lincoln. Each row keeps its own street
// edge and survey roof, including the diagonal house facing Addison.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,hypot,tint} from './palette.js'
import {wood,dividedLight as light,doorLight,squarePost,fascia} from './porchFrame.js'
import {pediment} from './carpentry.js'
import {chair} from './recess.js'
import {sconce,downspout} from './woodwork.js'
import {clipped,cedarFence} from './lincolnDetails.js'
import {bush,gardenTree,pots} from './garden.js'
import {emersonWest,ivy,spearFence} from './emersonWest.js'
import {strapLeaves,fountainGrass,bamboo} from './straps.js'

const dove=0xe2ded5,ivory=0xf0ede1,alder=0x96613d,iron=0x443933,graphite=0x393a39
const umber=0x5a4236,ash=0x6e675d
export const emersonPlans={
 ...emersonWest,
 51612:{color:0xd3ccc0,side:M.CLAP,trim:dove,shingles:0x736656,base:.862,ceiling:3.437,
  lap:.263,step:[-.691,1.387,5,.249],rail:'iron',railColor:graphite,skirt:0x696457,
  panes:0,treads:0x686462,detail:screen},
 51617:{color:0x959d91,side:M.CLAP,lap:.239,trim:ivory,shingles:0x48464a,base:.47,ceiling:2.945,sideLights:{1:false},
  inset:[-.712,1.612,1.556],step:[.44,2.103,2,.36],skirt:0x9e9b8f,treads:0xaaa395,
  walkMaterial:M.HERRINGBONE,walk:0xb39d7a,detail:group},
 66870:{color:0xcfaa65,side:M.PLANK,trim:0x57482d,shingles:0x5b5654,base:.345,ceiling:3.359,
  streetDrive:false,inset:[-2.596,1.784,1.597],step:[-.942,1.276,1,.367],panes:0,skirt:0x655335,
  walkMaterial:M.PEBBLE,walk:0x867563,detail:courtyard},
 66873:{color:0x8c755c,side:M.SHAKE,trim:0xe2ddce,shingles:0x635f58,base:.807,ceiling:3.034,
  inset:[-2.974,1.962,2.302],step:[.618,1.939,4,.332],stepMaterial:M.BRICK,lap:.139,skirt:0x9a7c67,
  walkMaterial:M.BRICKWALK,walk:0x8c604e,treads:0x94654f,panes:3,detail:braced},
 50535:{color:0x777f79,side:M.CLAP,trim:dove,shingles:ash,base:.493,ceiling:2.851,
  inset:[2.268,3.797,2.385],step:[3.013,1.302,2,.321],sideLights:{5:[.192,1.973,2.412,1.254,2,1,dove]},
  walk:0xb6a58b,deck:0x82674d,detail:blueHouse}
}


function screen({f},o,l,nav,r){
 spearFence(f,-5.386,-1.605,2.463,.929,ivory,l,nav)
 spearFence(f,.223,4.563,2.463,.929,ivory,l,nav)
 clipped(f,l,nav,[[-5.181,1.756,-1.641,1.756,.963,.828,0x4e6b3a],[.356,1.801,4.592,1.801,.997,.928,0x526440]])
 if(nav)return
 fascia(f,0,10.044,3.47,dove,l)
 const q=f.sub(-.691,.073)
 light(f,-2.956,2.056,3.02,1.884,2,0,dove,l)
 light(f,1.259,2.164,1.256,1.668,1,1,dove,l)
 light(f,3.397,2.171,1.247,1.655,1,1,dove,l)
 // Narrow wood screen door, brass hardware and the folding screen
 // behind the wide left-hand window.
 doorLight(f,-.691,o.base,0x6f6756,dove,l,0)
 q.front(0,2.461,.174,.936,1.064,0x5c6866,M.WINDOW)
 q.box(0,1.391,.136,.934,1.017,.061,dove,M.PLANK)
 for(let s of [-1,1])wood(q,s*.467,1.957,.156,.073,2.184,.079,ivory)
 sconce(q,.02,3.247,.132,l)
 if(!l)return
 for(let y of [.917,1.983,3.02])wood(q,0,y,.165,.969,.071,.094,ivory)
 for(let j=-3;j<=3;j++)wood(q,j*.117,1.424,.173,.019,.816,.023,0xbebbb3)
 q.ball(.365,1.886,.197,.04,iron,M.METAL)
 // Paired drapes. Fold the linen toward the frame and leave a
 // generous gap on each pane so the glass catches the street trees.
 for(let x of [-3.712,-2.202])for(let s of [-1,1]){
  const n=l===2?9:3
  for(let j=0;j<n;j++){
   const point=(k,y)=>f.p(x+s*(.673-k*(y>2?.41:.326)/n),y,.066+.014*(k%2))
   f.b.quad(point(j,1.179),point(j+1,1.179),point(j+1,2.934),point(j,2.934),
    tint(0xc0bcb0,j%2?1.063:.853),M.FABRIC,[-f.v,0,f.u])
  }
 }
 downspout(f,-4.856,.024,3.508,0x97978c,l)
 gardenTree(f,3.459,1.246,5.143,2.713,0x687436,262,l)
 pots(f,-1.715,.384,r,l,.633,0xc54739)
 for(let x of [1.616,4.58,-3.361])bush(f,x,.13,.646,.621,1.163,0x51723b,r,l)
}

function group({f,rear},o,l,nav,r){
 if(nav){nav.post(f,3.026,2.456,.097);return}
 doorLight(rear,.265,o.base,0x3e392c,ivory,l,3)
 light(f,-2.475,1.925,1.111,1.553,1,1,ivory,l)
 light(f,2.92,1.882,1.087,1.341,1,1,ivory,l)
 fascia(f,0,8.463,2.932,ivory,l)
 // The low gable is on the side facing the paved courtyard.
 const wing=f.sub(-4.145,-5.123,pi/2)
 for(const s of [-1,1])wing.beam([0,4.128,.311],[s*(s<0?6.41:5.417),s<0?2.922:3.117,.311],.14,.173,ivory,M.PLANK)
 if(!l)return
 // The ironwork turns away from the pavement around the porch chair.
 for(let x of [-.878,-5.361,-9.539,-14.366,-18.503])light(wing,x,1.934,1.221,1.366,1,1,ivory,l)
 const p=wing.sub(2.611,.037)
 light(p,0,1.962,1.212,1.44,1,1,ivory,l)
 wood(p,0,1.31,.277,1.663,.098,.331,0x43372f)
 for(let j=-5;j<=5;j++){
  const x=j*.146
  p.pipe([x,1.302,.359],[x,1.836,.427],.015,iron,M.IRON,.013,5)
  if(l===2){
   const hook=t=>[x+.069*sin(t),1.739+.09*cos(t),.42]
   for(let k=0;k<10;k++)p.pipe(hook(k*pi*.2),hook((k+1)*pi*.2),.009,iron,M.IRON,.009,5,false)
  }
 }
 p.box(0,1.817,.427,1.623,.026,.073,iron,M.IRON)
 chair(f.sub(-.262,-.542,.387,o.base+.031),0x77533a,l,r)
 sconce(rear,1.067,2.173,.097,l)
 for(let x of [-.612,1.479]){
  squarePost(f,x,-.079,o.base,2.861,.147,ivory,l)
  f.box(x,.398,.396,.196,.499,.884,0x928777,M.CONCRETE)
  wood(f,x,.686,.357,.226,.061,.981,0xb0aba2)
 }
 // Low stained decking on the landing and inset
 // concrete paving across the quiet side court.
 for(let j=0;j<7;j++)wood(f,.429,.489,-1.119+j*.16,1.909,.029,.146,0xac927a)
 f.flat(-2.981,.125,3.527,4.072,4.717,0xb39d7a,M.HERRINGBONE)
 f.flat(2.977,.128,3.437,3.916,4.865,0xb39d7a,M.HERRINGBONE)
 for(let x of [-4.188,4.086])downspout(f,x,.05,2.954,ivory,l)
 pots(f,-1.064,.657,r,l,.858,0xe2a43e)
 pots(f,1.751,.593,r,l,.55,0xdf644a)
 for(let x of [-4.46,-3.164,-2.368,2.459,3.85,4.199])bush(f,x,.138,.678,.789,r.b(.715,1.442),0x455b31,r,l)
 gardenTree(f,3.026,2.456,3.453,1.768,0x817036,580,l)
 ivy(f,-3.776,5.066,2.828,l,r)
 ivy(f,3.228,5.001,2.725,l,r)
}

// Lay a set of panels on the measured plane. Use its two slopes so
// the glint follows the rows even on the oblique section at the corner.
export function solarArray(f,start,u,v,n,m,l){
 const nx=v[1]*u[2]-v[2]*u[1],ny=v[2]*u[0]-v[0]*u[2],nz=v[0]*u[1]-v[1]*u[0]
 const normal=unit(f.u*nx-f.v*nz,ny,f.v*nx+f.u*nz)
 const point=(x,z,y=0)=>f.p(start[0]+x*u[0]+z*v[0],start[1]+u[1]*x+z*v[1]+y,start[2]+x*u[2]+z*v[2])
 const quad=(x,z,X,Z,y,c,mat)=>f.b.quad(point(x,Z,y),point(X,Z,y),point(X,z,y),point(x,z,y),c,mat,normal)
 quad(0,0,n,m,0,0x6a7475,M.METAL)
 if(!l)return
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  quad(i+.019,j+.021,i+.981,j+.979,.016,0x2c343f,M.CHROME)
  if(l===2)for(let h=1;h<3;h++)
   quad(i+.018,j+h/3,i+.982,j+h/3+.006,.022,0x5e686c,M.METAL)
 }
}

function courtyard({f,rear},o,l,nav,r){
 const screen=new Frame(f.b,9.25,727.243,pi/2)
 cedarFence(screen.sub(-7.017,0),11.974,1.94,l,nav,0x8a785e,.295)
 cedarFence(screen.sub(2.391,0),2.958,1.927,l,nav,0x8b7961,.288)
 clipped(screen,l,nav,[[4.189,-.798,7.507,-.798,1.816,1.178,0x405728],[7.614,-.881,7.614,-8.421,1.866,1.193,0x485d36]])
 cedarFence(screen.sub(-12.978,-4.288,pi/2),8.623,1.946,l,nav,0x796950,.292)
 if(nav){
  nav.post(screen,-7.812,-.979,.135)
  nav.post(f,3.477,3.404,.106)
  nav.post(screen,5.145,-3.933,.122)
  return
 }
 // A narrow strip of glazing and the long vertical boards carry
 // round the corner, between the bamboo and the recessed entrance.
 light(f,-4.339,1.978,2.851,2.083,2,0,graphite,l)
 light(f,2.316,2.081,.619,2.562,1,0,iron,l)
 light(f,5.013,4.902,1.123,2.557,1,0,iron,l)
 light(f,3.034,4.991,.544,2.638,1,0,iron,l)
 const end=f.sub(6.145,-3.176,-1.534)
 light(end,-.185,5.239,3.379,1.873,3,0,graphite,l,.087)
 light(end,3.814,5.314,1.472,1.59,2,0,graphite,l,.089)
 // Clerestory in the stepped wall running along Addison.
 const clerestory=f.sub(-.104,-.047,.153)
 light(clerestory,-.351,5.496,3.336,1.281,3,0,umber,l,.053)
 wood(clerestory,-.343,4.712,.108,3.638,.087,.267,alder)
 const north=f.sub(-1.586,-7.268,pi/2+.154)
 for(const x of [-5.882,-1.445,2.977]){
  light(north,x,5.653,3.227,1.151,3,0,umber,l,.137)
  wood(north,x,4.886,.099,3.469,.098,.285,alder)
 }
 for(let x of [3.109,5.811]){
  wood(f,x,3.567,.079,.104,6.749,.234,umber)
  if(l)wood(f,x,3.567,.199,.043,6.86,.064,alder)
 }
 doorLight(rear,-.942,o.base,alder,iron,l,2)
 light(rear,.679,1.77,1.459,2.299,1,0,graphite,l)
 if(l)for(let j=0;j<18;j++)wood(f,3.309+j*.127,1.853,.014,.024,3.034,.059,0xb18d53)
 solarArray(f,[-1.153,8.379,-4.154],[1.117,0,.172],[-.231,-.585,1.505],6,2,l)
 solarArray(f,[-.764,8.386,-7.447],[1.113,0,.173],[-.271,-.339,1.756],6,1,l)
 if(!l)return
 const gate=screen.sub(-.041,.064)
 wood(gate,0,2.182,0,2.523,.183,.224,0x725034)
 for(let i=-4;i<=4;i++)wood(gate,.282*i,2.317,0,.072,.113,.754,umber)
 for(let s of [-1,1])squarePost(gate,s*.945,0,.122,2.147,.127,umber,l)
 bamboo(screen.sub(-4.942,-.236),1,5173)
 bamboo(screen.sub(-2.567,-.593),1,9705)
 bamboo(screen.sub(-11.005,-.389),l,567)
 bamboo(screen.sub(2.892,-.413),l,148)
 for(let x of [-3.045,-2.469,1.28,2.15]){
  bush(f,x,.139,.702,.568,1.402,0x5e6733,r,l)
  if(l===2)strapLeaves(f,x,.146,1.358,.787,.563,0x536b43,r)
 }
 gardenTree(screen,5.145,-3.933,5.832,2.915,0xcc6740,942,l)
 gardenTree(screen,-7.812,-.979,4.89,2.337,0x627135,212,l)
 gardenTree(f,3.477,3.404,4.932,1.948,0x678249,813,l)
 // Ivy over the slats at the entrance.
 for(let j=0;j<26;j++){
  const x=-9.194+.316*j
  bush(screen,x,.166+r.b(0,1.161),.113,r.b(.259,.439),r.b(.967,1.384),0x567039,r,l)
 }
 if(l===2)for(let x of [1.596,2.37,-2.704,-5.129])strapLeaves(screen,x,.133,.286,.757,1.106,0x657a41,r)
}

function braced({f,rear},o,l,nav,r){
 const trim=o.trim
 if(nav)nav.post(f,-3.797,2.893,.076)
 clipped(f,l,nav,[[-5.267,4.776,-.993,4.776,.862,.755,0x526734],[2.265,4.753,3.628,4.753,.953,.762,0x536934]])
 if(nav)return
 const B=o.base
 light(f,-4.069,2.213,1.28,1.439,1,1,trim,l)
 light(f,3.532,2.271,2.167,1.429,2,3,trim,l)
 light(rear,-1.467,2.402,1.688,1.272,2,3,trim,l)
 doorLight(rear,.603,B,0x513f38,trim,l,3)
 const porch=f.sub(-.526,.754)
 pediment(porch,0,3.167,0,6.439,1.782,3.676,trim,o.color,o.shingles,l,M.SHAKE)
 porch.box(0,3.003,-1.178,6.309,.226,2.543,trim,M.PLANK)
 for(let s of [-1,1]){
  const x=2.308*s
  porch.box(x,1.241,-.832,.677,.901,.639,0x976f57,M.BRICK)
  wood(porch,x,1.695,-.832,.745,.083,.678,trim)
  squarePost(porch,x,-.833,1.716,3.221,.296,trim,l)
 }
 f.box(-1.948,B+.302,.048,3.071,.611,.385,0x8b6f5d,M.SHAKE)
 wood(f,-1.947,B+.632,.046,3.135,.091,.416,trim)
 if(!l)return
 for(let x of [-2.69,0,2.69]){
  const y=4.712-Math.abs(x)*.52
  wood(porch,x,y,.046,.141,.164,.748,trim)
  porch.beam([x,y,.311],[x,y-.57,-.102],.111,.132,trim,M.PLANK)
 }
 sconce(rear,1.461,2.441,.087,l)
 for(let s of [-1,1]){
  const x=.618+s*1.153
  f.box(x,.568,.758,.322,.934,1.571,0x916553,M.BRICK)
  f.box(x,1.063,.758,.376,.082,1.657,0xe1d2b9,M.STONE)
  pots(f,x,1.304,r,l,.776,s<0?0xffb199:0xe8dfb4,1.109)
 }
 pots(f,-2.647,1.736,r,l,1.163,0xe7aaa6)
 gardenTree(f,-3.797,2.893,3.768,1.787,0xb35331,663,l,0,true)
 ivy(f,-3.311,.945,3.255,l,r)
 for(let j=0;j<7;j++)bush(f,2.784+r.b(-.38,.83),.129,1.031+j*.426,.592,r.b(.578,1.377),0x51713d,r,l,0xe1ae92)
}

function blueHouse({f,rear},o,l,nav,r){
 if(nav){
  nav.post(f,-2.429,3.761,.09)
  nav.post(f,5.398,5.378,.161)
  return
 }
 light(f,-.343,1.787,2.659,1.421,3,0,dove,l)
 light(f,-2.718,1.82,.887,1.399,1,0,dove,l)
 doorLight(rear,3.024,o.base,0x46443a,dove,l,2)
 // A single short louvred vent sits high in the gable.
 f.front(1.617,4.033,.058,.981,.365,0x473c33,M.MATTE)
 if(l)for(let i=-2;i<=2;i++)wood(f,1.617,4.033+i*.069,.084,1.014,.033,.086,0x8c9386)
 fascia(f,-.769,5.956,2.901,dove,l)
 for(let [x,y] of [[-4.181,2.982],[4.093,4.245]])
  f.beam([1.987,4.94,.317],[x,y,.317],.136,.154,dove,M.PLANK)
 // The second floor starts behind the first ridge and turns at
 // the garden. Its narrow ribbon windows are visible over the roof.
 const upper=f.sub(0,-6.927,-.007)
 light(upper,2.076,5.527,3.256,.849,4,0,ivory,l,.081)
 light(upper,5.875,5.221,2.452,1.176,2,1,ivory,l,.077)
 if(!l)return
 downspout(f,-3.689,.047,2.944,ash,l)
 sconce(rear,2.428,2.102,.024,l)
 bush(f,1.553,.136,1.266,.759,2.33,0x365e33,r,l)
 gardenTree(f,-2.429,3.761,4.36,1.858,0xa24929,596,l,0,true)
 gardenTree(f,5.398,5.378,5.22,2.579,0xbd4830,765,l)
 ivy(f,-1.415,1.591,4.735,l,r)
 for(let j=0;j<=7;j++)bush(f,4.99+.824*j,.136,r.b(1.184,2.695),.773,r.b(.694,1.28),0x556f34,r,l,j%2?0:0xc34039)
 for(let j=0;j<7;j++)bush(f,r.b(1.166,1.639),.143,3.014+j*.608,r.b(.424,.729),r.b(.45,.863),0x50672a,r,l)
 fountainGrass(f,l,4.571,4.937,r,.905,1.128)
 if(l===2)strapLeaves(f,5.051,.129,4.436,.903,1.345,0x789344,r)
}
