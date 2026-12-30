// The shingled pair east of Bryant share dark joinery. One has a
// full-width recessed loggia. Next door, two steep gables stand clear of
// the main ridge and a narrow porch only opens on the driveway side.
import {M,pi,sin,cos,tint} from './palette.js'
import {doorLight,dividedLight as light,wood} from './porchFrame.js'
import {sash,lathe,pediment} from './carpentry.js'
import {chimney,scallops} from './eastHomeParts.js'
import {dormer,sconce,downspout,course} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {frontPitch} from './frontPitch.js'
import {pots,bush,tuft} from './garden.js'
import {chair} from './recess.js'
import {ivy} from './emersonWest.js'

const ink=0x292e2d,leaf=0x4a6037,rust=0x8b5641,slate=0x514d48
const umber=0x51382c,iron=0x393330,chestnut=0x75503c
export const lincolnPair={
 50641:{color:0x925c43,trim:ink,side:M.SHAKE,casing:ink,shingles:0x605047,
  base:1.012,ceiling:3.627,inset:[-5.225,5.225,2.636],skirt:rust,sill:chestnut,
  treads:0x815446,deck:0x825746,rail:'iron',railColor:ink,step:[-1.246,2.16,5,.307],
  walk:0xb6957b,walkMaterial:M.BRICKWALK,streetDrive:false,detail:loggia},
 50644:{color:0x947058,trim:0x67462e,side:M.SHAKE,casing:iron,shingles:slate,
  base:.726,ceiling:3.443,inset:[-5.524,-.677,2.383],skirt:0x6c5141,sill:umber,
  step:[-2.148,1.814,4,.321],rail:'iron',railColor:iron,treads:0x77574c,deck:umber,
  walk:0xb37756,walkMaterial:M.BRICKWALK,streetDrive:[-6.931,14.54],driveMaterial:M.BRICKWALK,
  fit:row=>frontPitch(row,43,44,[[4.971,3.931],[6.53,3.366]]),detail:twins}
}

function shoulder(f,x,h,s,l,c){
 // Small concave fillets at the tops of the round posts.
 let n=l===2?9:4
 for(let j=0;j<n;j++){
  const a=pi*.5*j/n,b=pi*.5*(j+1)/n
  const p=x+s*(.147+.327*(1-cos(a))),q=x+s*(.147+.327*(1-cos(b)))
  const y=h-.392*(1-sin(a)),v=h-.392*(1-sin(b))
  f.b.quad(f.p(p,h,.074),f.p(q,h,.074),f.p(q,v,.074),f.p(p,y,.074),c,M.SHAKE,[-f.v,0,f.u])
  if(l)f.beam([p,y,.041],[q,v,.041],.042,.187,umber,M.PLANK)
 }
}

function loggia({f,rear,w},o,l,nav,r){
 const B=o.base
 if(nav){
  nav.rect(f,3.297,1.727,2.818,1.667)
  nav.rect(f,-4.454,.923,1.541,1.311)
  return
 }
 doorLight(rear,-1.246,B,0x5c3322,ink,l,2)
 light(rear,-3.634,2.532,1.42,.901,2,2,ink,l)
 light(rear,2.024,2.329,2.534,1.534,2,1,ink,l)
 for(let x of [-2.371,2.119])light(f,x,5.034,2.045,1.777,2,1,ink,l)
 for(let s of [-1,1]){
  const q=f.sub(5.235*s,-2.433,-s*pi*.5)
  light(q,0,5.049,1.156,1.713,1,1,ink,l)
  wood(q,0,3.778,.037,4.961,.067,.131,chestnut)
 }
 f.box(0,3.583,.006,w+.051,.457,.142,o.color,M.SHAKE)
 if(l)course(f,0,.032,w,3.743,6.331,o.color,l,.143,.071)
 for(let [a,b] of [[-5.23,-2.434],[-.068,5.23]]){
  const x=(a+b)/2
  f.box(x,.897,.038,b-a,1.774,.27,rust,M.SHAKE)
  wood(f,x,1.831,.052,b-a+.069,.085,.327,ink)
  if(l){
   wood(f,x,1.739,.05,b-a+.036,.059,.314,chestnut)
   course(f,x,.181,b-a,.141,1.701,rust,l,.139)
  }
  for(let u of [a+.187,b-.187]){
   lathe(f,u,0,1.835,1.545,.191,ink,l)
   if(u>-4.354)shoulder(f,u,3.383,-1,l,o.color)
   if(u<4.565)shoulder(f,u,3.383,1,l,o.color)
  }
 }
 const roof=f.sub(-1.384,0)
 dormer(roof,2.484,-.899,7.179,7.884,ink,rust,o.shingles,l,2)
 if(!l)return
 sconce(rear,-.347,2.691,.043,l)
 wood(f,0,3.799,.044,w+.031,.078,.123,chestnut)
 wood(f,0,6.267,.327,w+1.014,.181,.859,0x553d30)
 wood(f,0,6.387,.418,w+1.121,.098,.889,ink)
 wood(f,0,6.423,.416,w+1.123,.055,.894,o.shingles)
 for(let j=0;j<15;j++)wood(f,-5.071+j*.724,6.146,.386,.094,.084,.791,tint(chestnut,1.447))
 downspout(f,4.989,.057,6.349,ink,l,.609)
 for(let i=0;i<2;i++)chair(f.sub(1.131+1.475*i,-.974,.432-i*.579,B+.025),0xad7647,l,r)
 ivy(f,2.663,.628,5.517,l,r,0x405531)
 for(let [x,z,a,h,c] of [[1.117,1.554,.991,1.584,0x4c6c35],[3.307,1.578,1.412,2.564,0x465f32],
   [5.052,1.192,.973,2.762,leaf],[-4.918,1.277,.933,2.35,leaf],[-8.137,3.196,1.65,2.327,0x364e35],
   [6.038,4.67,1.443,3.172,0x43552b],[-6.016,5.416,1.428,2.701,0x485631]]){
  bush(f,x,.141,z,a,h,c,r,l,h>2.4?0xf3ddba:0)
 }
 if(l===2){
  // Coiled hose resting on its iron hanger.
  const q=f.sub(.461,.284,0,1.016)
  wood(q,0,.252,-.009,.187,.13,.243,ink)
  for(let i=0;i<4;i++)for(let j=0;j<18;j++){
   const point=t=>[.317*sin(t*pi/9)+.025*i,.286*cos(t*pi/9),i*.039]
   q.pipe(point(j),point(j+1),.017,0x196351,M.MATTE,.017,5)
  }
  for(let j=0;j<9;j++)tuft(f,.646+.458*j,.136,2.613+r.b(-.125,.34),.405,.379,0x697b37,r)
 }
}

function twins({f,rear},o,l,nav,r){
 const B=o.base
 clipped(f,l,nav,[[1.064,5.393,5.576,5.393,.686,.766],[5.568,5.351,5.574,2.317,.762,.694]],0x566531)
 if(nav)return
 doorLight(rear,-2.148,B,0x643b25,iron,l,2)
 sash(rear,-4.167,2.031,.017,1.213,1.687,1,iron,l,2)
 light(f,1.682,1.997,2.499,1.561,2,1,iron,l)
 light(f,4.34,1.969,1.013,1.556,1,1,iron,l)
 lathe(f,-5.197,-.174,B,3.299-B,.199,0xdbc7a7,l)
 for(let s of [-1,1]){
  const x=s*1.878
  const q=f.sub(x,-1.162)
  q.box(0,5.169,-.936,3.755,1.968,1.872,o.color,M.SHAKE)
  // Each room has its own straight ridge, little arched vent and drip line.
  pediment(q,0,6.189,.053,3.82,2.067,3.817,tint(umber,.79),o.color,slate,l,M.SHAKE)
  light(q,0,5.199,2.232,1.171,2,1,iron,l)
  q.arch(0,6.664,.109,.406,.765,0x302b26,M.PLANK,10)
  if(l){
   wood(q,0,4.483,.059,3.773,.127,.214,0x503525)
   for(let i=0;i<8;i++)wood(q,0,6.733+i*.076,.127,.339,.025,.058,iron)
   scallops(q,l,0,5.969,.138,3.618,.15,o.color,.149,.15)
  }
  const side=f.sub(s*5.546,-5.687,-s*pi*.5)
  for(let i of [-1,1])light(side,1.304*i,5.491,1.317,1.591,1,1,iron,l)
 }
 if(!l)return
 chimney(f.sub(.792,-5.94),l,.561,.882,7.049,10.424,0x764734)
 sconce(rear,-1.377,2.268,.043,l)
 downspout(f,-5.489,.025,3.404,iron,l)
 downspout(f,5.342,.032,3.481,iron,l)
 ivy(f,2.444,.654,5.861,l,r)
 bush(f,4.583,.148,3.095,1.405,2.447,0x384b29,r,l,0xbd4c59)
 bush(f,-4.213,.157,.463,.836,1.842,leaf,r,l)
 pots(f,-.73,.325,r,l,.679,0xf1ccb0)
 if(l===2){
  for(let x of [-5.119,-4.473,-.941])f.beam([x,2.844,-.124],[x,3.233,-.726],.126,.125,umber,M.PLANK)
  for(let i=0;i<8;i++)tuft(f,-4.347,.144,1.972+.773*i,.523,.44,0x7f8341,r)
 }
}
