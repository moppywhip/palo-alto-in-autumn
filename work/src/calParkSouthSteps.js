// South court at Palo Alto Central. The blocks beside the tracks are
// parallel to the railway. The pool and five staggered sections along
// Oregon turn back to face Park Boulevard.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {pots} from './garden.js'
import {site,east,west,plant,solid,glass} from './calParkFrame.js'
import {stucco,shaded,white,ink,stone,lead,darkWindow,drain} from './calParkSpans.js'
import {roof,apron,finial} from './calParkSouthTile.js'

function lights(q,l,n,w,first=0,end=3){
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5),a=Math.min(w/n-.609,2.13)
  for(let j=first;j<end;j++){
   const y=1.633+j*2.932
   if(l)darkWindow(q,l,x,y,a,j===2?1.25:1.353,2,(j+i)%4===1?M.WINDOW:M.GLASS)
   else q.front(x,y,.024,a,1.282,0x7f8281,M.WINDOW)
  }
 }
}
function porch(q,l,w,seed,d=1.389){
 if(!l){
  for(const y of [1.457,4.421,7.488])q.front(0,y,.023,y>6?2.231:w-.53,y>6?1.35:2.21,0x777574,M.WINDOW)
  q.box(0,3.765,d*.496,w-.08,1.144,d+.068,shaded,M.STUCCO,31)
  q.box(0,6.391,d/2,w+.112,.186,d+.226,0x945738,M.TILE)
  return
 }
 glass(q,l,0,1.457,.013,w-.45,2.312,3,ink,0x828482,M.GLASS)
 glass(q,l,0,4.421,.014,w-.658,2.29,3,ink,0x84888a,M.WINDOW)
 darkWindow(q,l,-.132,7.488,Math.min(w-.836,2.277))
 for(const s of [-1,1]){
  q.box(s*(w/2-.113),1.792,d*.49,.209,3.459,d,stucco,M.STUCCO,31)
  q.box(s*(w/2-.124),4.842,d-.097,.157,3.067,.149,lead,M.PLANK)
 }
 q.box(0,3.144,d/2,w+.038,.205,d+.207,white,M.STUCCO)
 q.box(0,3.716,d,w-.096,.879,.142,shaded,M.STUCCO)
 q.box(0,4.173,d,w-.033,.095,.197,white,M.CONCRETE)
 apron(q.sub(0,-.043),w+.106,6.365,d+.117,.7,l)
 if(l===2)pots(q,.709-w*.5,d*.52,rng(seed),l,.957,0,3.251)
}
function gravel(f,l,x,z,X,Z,h,n){
 f.box((x+X)/2,h+.023,(z+Z)/2,X-x+.049,.067,Z-z+.044,0xbdb5a7,M.GRAVEL,31)
 const k=n%2?-.3:.244,c=n%3===0?0xa89b87:0xb9ab97
 plant(f,l,(x+X)/2+k,(z+Z)/2-.892,h+.046,1.09,1.753,.605,c)
 if(l)plant(f,l,(x+X)/2+k-1.441,(z+Z)/2-.891,h+.051,.934,1.181,.514)
}
function railing(f,l,g,x,z,X,Z,h,c=stucco){
 solid(f,g,x,z,X,Z,h,c)
 if(g)return
 f.box((x+X)/2,h+.019,(z+Z)/2,X-x+.059,.073,Z-z+.062,white,M.CONCRETE)
}

// 2585 Park. Each unit steps about five metres toward the station.
// The two tiled end units are higher than the middle roof terraces.
const steps=[
 [254.239,266.674,263.412,279.267,9.183],
 [263.417,261.583,273.269,274.277,9.118],
 [273.274,256.592,283.197,269.233,9.087],
 [283.202,251.728,293.138,264.257,9.056],
 [293.143,246.603,302.766,259.565,9.102]
]
function stepped(f,l,g){
 for(let i=0;i<steps.length;i++){
  const [x,z,X,Z,h]=steps[i],u=(x+X)/2,w=X-x
  solid(f,g,x,z,X,Z,h,i%2?white:stucco)
  const court=f.sub(u,Z+.008),front=f.sub(u,z-.011,pi)
  railing(f,l,g,x+.08,Z+.078,x+.238,Z+1.761,3.066+i*.032)
  railing(f,l,g,x+.231,Z+1.745,X-.31,Z+1.921,2.838+i*.054,shaded)
  if(g)continue
  for(const s of [-1,1]){
   porch(court.sub(s*w*.236,0),l,w*.43,73841+i*4+s,1.202)
   lights(front.sub(s*w*.24,0),l,1,3.5)
  }
  drain(front,w*.5-.461,h)
  if(!i||i===4){
   roof(f,x-.113,z-.142,X+.112,Z+.161,h+.054,h+1.893,1.916)
   finial(f,i?x+.645:X-.731,h-.184,z+1.342,h+2.17)
   plant(f,l,u+.472,z+4.59,h+.161,1.681,.991,.481)
  }else{
   gravel(f,l,x,z,X,Z,h,i)
   // The upper floor projects over the recessed patio. A short
   // parapet with tile coping rises on the Oregon side.
   f.box(u,h+.624,Z-.266,w-.188,1.171,.531,stucco,M.STUCCO)
   f.box(u,h+1.224,Z-.263,w-.088,.134,.616,0x995e41,M.TILE)
   finial(f,x+1.121,h-.2,Z-1.459,h+1.654)
   finial(f,X-1.119,h-.2,Z-1.433,h+1.672)
  }
  if(i)lights(f.sub(x-.007,z+2.287,west),l,1,3.721)
  if(i<4)lights(f.sub(X+.008,Z-2.46,east),l,1,3.984,1)
 }
 // A sheltered walk across the end of the row.
 const q=f.sub(254.228,272.903,west)
 if(g)return
 for(const j of [-1,0,1])lights(q.sub(j*4.011,0),l,1,3.821)
 drain(q,-5.839,9.021)
 drain(q,5.933,9.004)
}

// 2581 Park. The lower wing wraps a pool court. Its narrow return
// contains the two vent stacks seen from the Grant sidewalk.
function westCourt(f,l,g){
 solid(f,g,276.742,214.404,289.146,232.985,9.01,stucco)
 solid(f,g,275.433,232.993,288.051,243.647,9.015,white)
 railing(f,l,g,275.147,214.629,275.421,232.956,3.133)
 railing(f,l,g,275.44,214.363,276.748,214.582,3.167)
 railing(f,l,g,275.448,232.649,276.761,232.882,3.186)
 railing(f,l,g,289.223,233.862,289.414,242.821,2.651)
 if(g)return
 const q=f.sub(276.734,223.72,west),e=f.sub(289.152,223.663,east)
 for(let i=-1;i<=1;i++){
  porch(q.sub(i*5.842,0),l,4.961,63110+i,1.196)
  porch(e.sub(i*5.89,0),l,4.778,63230+i,1.336)
 }
 const north=f.sub(282.944,214.396,pi)
 lights(north,l,3,11.532)
 drain(north,5.796,9.029)
 lights(f.sub(275.425,238.387,west),l,3,9.89)
 lights(f.sub(288.06,238.373,east),l,2,9.923)
 lights(f.sub(281.732,243.655),l,3,11.447)
 roof(f,276.615,214.3,289.28,233.117,9.114,10.98,2.019)
 for(const v of [219.18,228.97]){
  finial(f,284.816,8.929,v,11.865)
  plant(f,l,283.217,v-.762,9.237,1.218,1.367,.565)
 }
 gravel(f,l,275.369,233.141,288.122,243.744,9.05,5)
 finial(f,276.331,8.892,234.383,11.043)
}

// The two wings facing the dead end on Grant follow world x,z.
// This keeps the narrow path between buildings parallel to the track.
function grantHouse(f,l,g){
 const q=new Frame(f.b)
 solid(q,g,-271.512,2694.831,-265.263,2705.171,9.112,stucco)
 solid(q,g,-265.255,2694.302,-254.784,2706.769,8.916,white)
 railing(q,l,g,-271.654,2692.915,-254.812,2693.114,3.172,stucco)
 railing(q,l,g,-271.625,2693.11,-271.429,2694.897,3.152)
 railing(q,l,g,-254.814,2693.09,-254.632,2694.548,3.162)
 railing(q,l,g,-271.579,2705.227,-271.392,2706.862,2.957)
 railing(q,l,g,-271.417,2706.688,-265.466,2706.911,2.92)
 if(g)return
 lights(q.sub(-271.519,2700.031,west),l,3,9.966)
 lights(q.sub(-268.383,2694.825,pi),l,2,5.833)
 lights(q.sub(-260.023,2694.295,pi),l,3,9.323)
 lights(q.sub(-254.778,2700.537,east),l,3,11.522)
 lights(q.sub(-268.322,2705.179),l,2,5.171)
 for(let i of [-1,1])porch(q.sub(-259.97+i*2.468,2706.776),l,4.443,58529+i)
 roof(q,-271.653,2694.723,-265.149,2705.348,9.206,11.021,1.663)
 gravel(q,l,-265.263,2694.184,-254.671,2706.901,8.979,6)
 finial(q,-265.083,8.576,2695.17,11.219)
 finial(q,-256.192,8.655,2706.121,11.025)
 q.box(-258.47,9.518,2695.596,6.826,1.071,2.639,stucco,M.STUCCO)
 q.box(-258.483,10.064,2695.597,6.939,.091,2.768,white,M.CONCRETE)
 q.box(-257.011,9.38,2702.009,4.556,.831,7.525,shaded,M.STUCCO)
 q.box(-257.018,9.825,2701.996,4.669,.088,7.678,white,M.CONCRETE)
}


// 2583 Park steps down one storey away from its tiled end. Thick
// retaining walls separate the end patio from the station parking.
function lower(f,l,g){
 const q=new Frame(f.b)
 solid(q,g,-255.074,2711.716,-244.438,2717.873,9.56,stucco)
 solid(q,g,-254.638,2717.882,-241.739,2724.951,6.957,white)
 solid(q,g,-254.167,2724.96,-244.193,2742.344,6.873,stucco)
 railing(q,l,g,-255.96,2710.712,-240.522,2710.914,2.986)
 railing(q,l,g,-240.569,2710.947,-240.377,2718.886,2.846)
 railing(q,l,g,-244.662,2717.658,-240.618,2717.872,2.974)
 railing(q,l,g,-244.169,2724.971,-242.186,2725.182,2.762)
 railing(q,l,g,-242.427,2725.214,-242.193,2742.659,2.836)
 railing(q,l,g,-244.121,2742.463,-242.465,2742.678,2.822)
 if(g)return
 lights(q.sub(-249.713,2711.708,pi),l,3,9.975)
 lights(q.sub(-255.083,2714.809,west),l,2,5.497)
 lights(q.sub(-244.431,2714.771,east),l,2,5.453)
 lights(q.sub(-241.731,2721.419,east),l,2,6.51,0,2)
 lights(q.sub(-254.646,2721.443,west),l,2,6.598,0,2)
 lights(q.sub(-249.167,2742.351),l,3,9.243,0,2)
 for(let s of [-1,1]){
  const long=q.sub(s===1?-244.184:-254.175,2733.567,s===1?east:west)
  lights(long,l,5,16.84,0,2)
  drain(long,8.217,6.733)
  for(let j=-1;j<=1;j++)apron(long.sub(j*5.594,0),4.84,3.014,1.025,.693,l)
 }
 roof(q,-255.172,2711.584,-244.261,2717.941,9.629,11.292,1.619)
 gravel(q,l,-254.739,2717.999,-241.633,2724.933,6.976,2)
 gravel(q,l,-254.28,2725.019,-244.049,2742.454,6.931,1)
 finial(q,-244.614,6.722,2718.956,8.385)
 finial(q,-250.071,6.648,2718.913,8.513)
 finial(q,-245.328,6.864,2725.887,8.59)
 finial(q,-252.889,6.691,2741.128,8.166)
 plant(q,l,-249.028,2714.041,9.733,1.486,1.029,.467)
}

// The pool deck and small, hipped service building sit within the
// locked courtyard. Match the long edge to the adjacent railway wing.
function pool(f,l,g){
 const q=new Frame(f.b)
 solid(q,g,-263.915,2710.606,-260.15,2715.943,2.991,shaded)
 const a=-272.223,b=2709.732,c=-257.689,d=2726.158
 // Thin railings surrounding the private court. They also stop
 // movement across the water from either side of the footpath.
 if(g)g.rect(q,(a+c)*.5,(b+d)*.5,c-a,d-b,.021)
 if(g)return
 roof(q,-264.076,2710.402,-260.023,2716.118,3.047,3.907,1.911)
 for(const i of [-1,1])darkWindow(q.sub(-263.922,2713.274,west),l,i*1.215,1.994,1.603,.612)
 q.box(-261.809,1.216,2715.992,1.121,2.13,.117,lead,M.PLANK,31)
 q.flat((a+c)/2,.171,(b+d)/2,c-a,d-b,0xb6a58b,M.CONCRETE)
 for(const [x,z,A,w] of [[a,(b+d)/2,west,d-b],[c,(b+d)/2,east,d-b],[(a+c)/2,b,pi,c-a],[(a+c)/2,d,0,c-a]]){
  const rail=q.sub(x,z,A)
  rail.box(0,.342,0,w-(A===west||A===east?.207:.044),.409,.189,stone,M.STUCCO,31)
  rail.box(0,1.985,0,w-.096,.063,.068,ink,M.IRON)
  const n=Math.ceil(w/(l?.223:1.183))
  for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5),r=j%7?.031:.076
   rail.box(x,1.254,0,r,1.442,r,lead,M.IRON,15)
  }
 }
 const water=q.sub(-267.698,2717.365)
 water.flat(0,.177,0,5.386,9.924,white,M.STONE)
 water.flat(0,.183,0,5.05,9.6,0x435e65,M.TILE)
 water.flat(0,.191,0,4.904,9.439,0x497f7e,M.MILLPOND)
 if(l){
  for(let i of [-1,1]){
   const x=1.593+i*.301
   water.pole(x,4.871,.172,.758,.036,white,M.CHROME)
   water.pipe([x,.915,4.864],[x,.753,4.194],.034,white,M.CHROME)
   water.pole(x,4.2,.185,.572,.032,white,M.CHROME)
  }
  for(let z of [2711.305,2725.292]){
   pots(q,-271.044,z,rng(83472+z),l)
   pots(q,-258.646,z,rng(32713+z),l)
  }
 }
}

export const southSteps=[
 site(65565,11.527,grantHouse),
 site(65566,12.173,westCourt),
 site(65568,11.661,stepped),
 site(65569,4.002,pool),
 site(65570,11.387,lower)
]
