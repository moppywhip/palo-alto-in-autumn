// The two deep lots between Waverley and Cowper have very different
// approaches. The small diagonal front sits at the back of an open
// courtyard, while the portico across the street has ivy at eye level.
import {M,pi,tint,cos,sin} from './palette.js'
import {dividedLight as light,doorLight,wood,frontWalk,fascia,gardenWalk} from './porchFrame.js'
import {sash,pediment} from './carpentry.js'
import {downspout,sconce,stairRun} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {sign} from './atlas.js'

const linen=0xf3ead5,lace=0xe8e6d8,cherry=0x803d33,clay=0x98543a,putty=0xbcb099
const cream=0xebe2d3,shadow=0x493833,iron=0x383636,lightGray=0xbdbbb6
const green=0x495f2e,laurel=0x3a5234,moss=0x4f6837,shutter=0x373434
export const lincolnCourt={
 51006:{side:M.CLAP,color:0x6e6a61,trim:linen,shingles:0x60594d,panes:3,lap:.161,
  base:.728,ceiling:3.147,plinth:M.BRICK,foundation:clay,sill:0x83725f,deck:0xaa714e,
  inset:[-1.035,1.174,.202],step:[.061,2.379,4,.304],landing:1.234,treads:clay,
  walk:putty,stepMaterial:M.BRICK,streetDrive:[-7.832,10.14],detail:portico},
 50761:{side:M.STUCCO,color:0xcac6b8,trim:lace,shingles:0x6b6a66,finish:M.SLATE,
  base:.717,ceiling:3.159,skirt:0xb5a38a,sill:0xb4afa3,panes:2,
  court:[-13.978,-3.071,5.351,-10.65],sideLights:{8:false,9:false,10:false},detail:diagonal}
}

function column(f,x,z,b,t,k,l){
 f.pole(x,z,b,t-b,.125*k,linen,M.PLANK,.103*k,l===2?12:8)
 for(const [y,s] of [[t,-1],[b,1]]){
  wood(f,x,y+.056*s,z,.344*k,.119,.344*k,linen)
  if(!l)continue
  f.pole(x,z,y+.139*s,.052,.165*k,lace,M.PLANK,.166*k,10)
  if(l===2){
   f.pole(x,z,y+.152*s,.028,.152*k,linen,M.PLANK,.163*k,12)
   f.pole(x,z,y+.217*s,.021,.135*k,linen,M.PLANK,.137*k,12)
  }
 }
}

function portico({f,rear},o,l,nav,r){
 clipped(f,l,nav,[[-6.057,5.148,-3.955,5.438,1.041,.956],
  [4.862,1.203,6.627,7.409,1.164,1.046],[6.635,7.391,9.477,7.85,1.116,1.031]],laurel)
 if(nav){
  nav.rect(f,.055,.655,2.709,1.276)
  nav.post(f,-3.563,4.618,.105)
  nav.post(f,2.872,5.631,.134)
  return
 }
 const B=o.base,c=o.trim
 doorLight(rear,.061,B,cherry,c,l,0)
 rear.box(.061,1.799,.164,.849,1.754,.025,tint(cherry,.864),M.PLANK)
 if(l)for(let x of [-.142,.264])for(let y of [1.304,2.128]){
  wood(rear,x,y,.184,.353,.678,.048,cherry)
  wood(rear,x,y,.207,.291,.617,.032,tint(cherry,1.071))
 }
 for(let s of [-1,1]){
  const x=.061+s*.866
  light(rear,x,1.854,.357,1.964,1,0,c,l)
  if(l===2)for(let j=0;j<4;j++)for(let a of [-1,1]){
   const y=.885+j*.486,dx=.16*a
   rear.beam([x-dx,y,.166],[x+dx,y+.487,.166],.022,.029,c,M.PLANK)
  }
  column(f,.061+s*1.172,1.073,B,3.317,1,l)
  column(f,.061+s*1.172,.159,B,3.317,.849,l)
 }
 f.box(.061,B*.5,.628,2.735,B,1.256,clay,M.BRICK)
 f.box(.061,B-.042,.665,2.837,.112,1.339,clay,M.BRICKWALK)
 wood(f,.061,3.369,.696,2.936,.171,1.479,c)
 pediment(f,.061,3.603,1.561,3.235,.773,1.761,linen,lace,o.shingles,l)
 f.arch(.061,2.88,.036,1.771,.479,0x71817f,M.WINDOW,23)
 f.ring(.061,2.904,.1,.886,.457,.05,linen,M.PLANK,22)
 for(let j=0;j<9;j++)f.beam([.061,2.901,.088],
  [.061+.896*cos(pi*j/8),2.906+.478*sin(pi*j/8),.088],.027,.028,c,M.PLANK)
 fascia(f,.061,3.079,3.492,c,l)
 fascia(f,0,12.983,5.887,c,l)
 for(let [x,w] of [[-4.947,1.033],[-2.684,1.026],[2.636,1.052],[5.004,1.072]]){
  for(let y of [1.958,4.815]){
   light(f,x,y,w,1.556,1,3,c,l)
   for(let s of [-1,1]){
    const u=x+s*(w*.5+.375)
    wood(f,u,y,.056,.489,1.693,.127,shutter)
    if(l===2)for(let j=-10;j<11;j++)wood(f,u,y+j*.071,.125,.413,.026,.036,0x4d423c)
   }
  }
 }
 light(f,.055,4.903,1.172,1.462,1,3,c,l)
 if(!l)return
 const x0=.055
 for(let i=0;i<11;i++)bush(f,x0-1.659+i*.315,3.329,1.417,.328,r.b(.261,.561),r.pick([laurel,green,moss]),r,l)
 for(let s of [-1,1]){
  const x=x0+1.461*s
  pots(f,x0+.883*s,.487,r,l,.911,0xf7f1db,B)
  ivy(f,x0+s*3.853,.867,4.483,l,r)
  for(let j=0;j<7;j++){
   const z=1.367+j*.814
   bush(f,x+s*r.b(.112,.578),.147,z,r.b(.479,.77),r.b(.598,1.122),s===1?green:laurel,r,l,j%3?0:0xc5597a)
   if(l===2)tuft(f,x+s*.07,.147,z+.446,.682,.603,moss,r)
  }
  for(let j=0;j<4;j++)bush(f,x,.99+j*.607,1.196,.244,.732,moss,r,l)
 }
 downspout(f,-6.194,.008,6.048,lace,l)
 gardenTree(f,-3.563,4.618,5.582,2.738,0x73802e,510061,l)
 gardenTree(f,2.872,5.631,6.037,2.578,0x716835,510062,l)
 // Red ribbon and the little round wreath on the dark door.
 for(let j=0;j<14;j++){
  let a=j*2*pi/14
  rear.ball(.061+.214*cos(a),1.973+.214*sin(a),.233,.079,tint(laurel,j%2?1:1.252),M.MOSS,.069,.073,6)
 }
 rear.disk(.061,1.769,.31,.083,.06,cherry,M.FABRIC,9)
}

function diagonal({f},o,l,nav,r){
 // Align the opening and steps to the 3.19 m chamfer. The path bends
 // to pass the low wall and stay to one side of the oak.
 const entry=f.sub(-4.245,-9.255,.85653)
 frontWalk(entry,{base:o.base,treads:putty,step:[0,1.983,3,.365],depth:1.618},l,nav)
 const side=f.sub(-3.2,-4.025,pi/2)
 clipped(f,l,nav,[[-11.617,-2.62,-11.703,2.765,.971,.743],
  [-10.993,-1.681,-7.631,-3.741,.832,.738],[3.767,-.945,3.806,6.166,1.526,.983]],laurel)
 if(nav){
  nav.rect(side,2.331,.529,1.841,1.06)
  nav.post(f,-8.14,-3.762,.104)
  nav.rect(f,-9.491,-5.715,3.782,.174)
  return
 }
 doorLight(entry,0,o.base,0xa67038,0x9c7848,l,0)
 light(entry,0,4.733,1.168,1.419,1,2,lace,l)
 pediment(entry,0,3.096,1.171,1.922,.618,1.319,shadow,cream,o.shingles,l,M.STUCCO)
 for(let s of [-1,1]){
  wood(entry,s*.78,2.998,.511,.126,.155,1.219,shadow)
  entry.beam([s*.78,2.411,.068],[s*.78,2.957,.747],.091,.137,shadow,M.PLANK)
 }
 const wing=f.sub(-9.593,-10.454,-.0012)
 for(let x of [-2.587,.057,2.681]){
  light(wing,x,2.021,1.432,1.649,2,1,lace,l)
  light(wing,x,4.792,1.237,1.357,1,3,lace,l)
 }
 for(let x of [-2.42,.093,2.407])light(side,x,4.592,.932,1.537,1,1,lace,l)
 light(side,-1.281,1.902,2.181,1.599,3,1,lace,l)
 doorLight(side,2.331,.759,lace,lace,l,2)
 stairRun(side.sub(2.331,.037),1.813,.716,4,.253,putty,lightGray,l)
 sconce(side,.423,2.49,.027,l)
 for(let s of [-1,1])light(f,s*1.433,4.586,1.055,1.472,1,2,lace,l)
 sash(f,0,1.951,.023,3.931,1.931,3,lace,l,1)
 if(!l)return
 const pale=0xc7bca3
 gardenWalk(f,l,[[-5.498,-8.148],[-6.334,-6.665],[-5.343,-3.921],[-5.343,-1.274],[-5.373,1.391],
  [-5.314,5.629],[-5.314,16.549]],1.329,0xafa791)
 f.flat(-4.729,.142,-1.729,1.231,1.837,pale,M.CONCRETE)
 f.box(-9.491,.617,-5.715,3.782,.944,.179,0xbcb19d,M.STUCCO)
 f.box(-9.491,1.113,-5.715,3.882,.092,.222,putty,M.STONE)
 sign(f,-2.449,1.529,.092,.601,.216,'439',iron,'Serif',610,1)
 downspout(f,-3.032,.016,5.45,lace,l)
 downspout(side,3.873,.041,5.44,lace,l)
 gardenTree(f,-8.14,-3.762,3.531,1.513,0x829345,507611,l)
 for(let i=0;i<4;i++){
  ivy(f,-9.174,1.098+i*.905,3.581,l,r)
  ivy(f,-8.691,6.874+i*.781,3.402,l,r)
 }
 for(let i=0;i<7;i++)bush(f,-2.647+i*.889,.15,1.113,.662,r.b(1.119,1.753),laurel,r,l,0xdcdfce)
 for(let i=0;i<7;i++)bush(f,-11.204+i*.571,.163,-5.728,.739,r.b(.999,2.067),moss,r,l)
}
