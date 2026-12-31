// Palo Alto Central's southern courts turn to align with the tracks.
// Absolute x,z dimensions below preserve that small rotation relative to
// Sherman. The two and three storey sections step around the courtyards.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {door} from './millwork.js'
import {bush,pots} from './garden.js'
import {site,west,east,solid,plant,glass} from './calParkFrame.js'
import {darkWindow,drain,white,stucco,shaded,ink,lead,gardenGate} from './calParkSpans.js'
import {roof,apron,finial} from './calParkSouthTile.js'
import {boundary} from './calParkSouthWall.js'

const rail=(id,height,build)=>site(id,height,(f,l,g)=>build(new Frame(f.b),l,g))
function casements(q,l,n,w,h=3,base=.099){
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5)
  for(let j=0;j<h;j++){
   const y=base+1.799+j*2.869
   darkWindow(q,l,u,y,i%3===2?1.417:2.102,j===0?1.527:1.278,2,(i+j)%4?M.GLASS:M.WINDOW)
  }
 }
}
function openCourt(q,l,w,flank,depth=1){
 const a=w*.5
 // Slim side returns make private terraces inside the garden. The glazing
 // is set back from the rail, well clear of the path behind the porches.
 const n=Math.max(2,Math.floor(w/5.346))
 for(let i=0;i<n;i++){
  const t=q.sub((i+.5)*w/n-a,0)
  glass(t,l,0,1.442,.012,w/n-1.204,2.343,3,ink,0x7b7a73,M.GLASS)
  darkWindow(t,l,.352,4.505,2.311,1.385)
  if((i+flank)%3===1)glass(t,l,-.314,7.326,.009,2.47,1.408,2,ink,0xa19781,M.WINDOW)
  else darkWindow(t,l,-.027,7.37,1.972,1.315)
  if(l){
   t.box(0,2.881,.659*depth,w/n-.032,.124,1.533*depth,white,M.STUCCO)
   t.box(.008,2.151,1.32*depth,w/n-.228,.063,.073,lead,M.IRON)
   t.box(.008,2.553,1.32*depth,w/n-.228,.138,.16,ink,M.PLANK)
   const count=Math.floor(w/n/.373)
   for(let j=0;j<count;j++)t.box((j+.5-count/2)*.354,2.351,1.319*depth,.057,.38,.048,lead,M.PLANK)
   if(i%2===0)pots(t,-w/n*.34,.712,rng(34947+i+flank),l,.81)
  }
 }
}

function north(f,l,g){
 solid(f,g,-251.823,2535.019,-239.615,2545.103,8.398,stucco)
 solid(f,g,-253.847,2545.107,-240.806,2565.048,8.433,stucco)
 solid(f,g,-255.068,2546.582,-253.851,2564.921,5.712,white)
 solid(f,g,-256.431,2564.948,-251.11,2568.443,3.763,stucco)
 // The wall conceals the lower windows of the station end unit. Its
 // planted upper ledge is separate from the deep tiled awnings below.
 boundary(f,l,g,-234.666,2519.061,2572.15,3.813,true)
 for(let z of [2535.616,2545.187,2552.538,2559.187,2565.222]){
  const a=z<2545?-239.638:-240.789
  solid(f,g,a,z,-234.881,z+.189,3.196,stucco)
 }
 if(g)return
 const q=f.sub(-240.791,2555.048,east)
 openCourt(q,l,19.594,7)
 casements(f.sub(-239.608,2540.221,east),l,2,9.778,3,-.124)
 casements(f.sub(-255.081,2555.825,west),l,4,17.811,2,-.19)
 casements(f.sub(-253.852,2555.747,west,5.704),l,5,18.974,1,-.365)
 casements(f.sub(-247.273,2565.055),l,3,12.124,3,-.172)
 roof(f,-253.969,2545.037,-240.668,2565.173,8.53,11.182,2.957)
 for(const x of [-251.273,-240.166])finial(f,x,7.992,2536.316,9.09)
 for(const z of [2546.675,2563.76])finial(f,-249.132,8.293,z,11.611)
 f.box(-245.72,8.439,2540.021,12.383,.109,10.096,0xb7af9d,M.GRAVEL)
 for(const x of [-251.77,-239.675])f.box(x,8.691,2539.954,.217,.465,10.214,white,M.STUCCO)
 for(const z of [2535.074,2544.978])f.box(-245.691,8.683,z,11.834,.477,.212,white,M.STUCCO)
 plant(f,l,-246.52,2540.676,8.49,1.45,1.596,.82)
 const s=f.sub(-253.728,2568.456)
 door(s,.422,.034,1.167,2.337,lead,l,'',false,M.GLASS)
 apron(s,5.399,2.682,.853,1.096,l)
 const r=rng(368)
 for(let v=2537.016;v<2564;v+=2.627)bush(f,-237.089,.122,v,.485,.885,0x53613a,r,1)
}

function westL(f,l,g){
 solid(f,g,-259.832,2572.323,-247.181,2598.088,6.063,stucco)
 solid(f,g,-260.081,2598.094,-248.975,2605.209,9.177,stucco)
 solid(f,g,-262.381,2598.265,-260.084,2601.864,5.975,white)
 if(g)return
 // The long flat runs are bordered by tile only at the north end.
 const w=f.sub(-259.842,2585.372,west),e=f.sub(-247.17,2585.383,east)
 casements(w,l,6,24.712,2)
 casements(e,l,6,24.479,2)
 drain(w,-10.667,5.845)
 drain(e,11.317,5.983)
 casements(f.sub(-253.515,2572.311,pi),l,3,12.176,2,-.163)
 casements(f.sub(-254.519,2605.221),l,3,10.716)
 casements(f.sub(-248.958,2601.624,east),l,2,6.828)
 for(let y of [7.316,4.644])darkWindow(f.sub(-260.092,2603.687,west),l,0,y,2.176)
 roof(f,-260.183,2597.991,-248.854,2605.358,9.239,11.157,1.873)
 finial(f,-249.881,8.98,2602.699,11.533)
 roof(f,-259.939,2572.231,-247.034,2588.221,6.163,7.91,1.783)
 for(const z of [2581.33,2595.153])plant(f,l,-255.037,z,z<2590?6.267:6.056,1.355,1.193,.713)
}

function terrace(id,x,z,X,Z,out,settings={}){
 const {seam,join,screen}=settings
 return rail(id,11.58,(f,l,g)=>{
  const eastFace=out===east
  solid(f,g,x,z,X,Z,9.158,stucco)
  if(seam){
   const [a,b,c,d]=seam
   solid(f,g,a,b,c,d,3.767,white)
  }
  if(screen)boundary(f,l,g,X,z,Z,0,false,screen)
  if(join)boundary(f,l,g,X,Z,join,3.683,true)
  if(g)return
  const face=f.sub(eastFace?X+.009:x-.009,(z+Z)/2,out)
  openCourt(face,l,Z-z-.421,id,eastFace?.64:1)
  drain(face,(Z-z)/2-.183,9.142)
  roof(f,x-.109,z-.145,X+.117,Z+.142,9.232,11.126,1.809)
  const end=eastFace?x+.645:X-.734
  finial(f,end,8.898,z+1.411,11.311)
  finial(f,end,8.854,Z-1.331,11.213)
  plant(f,l,(x+X)/2-.375,(Z+z)/2-.619,9.335,1.106,1.544,.681)
  if(!seam){
   casements(f.sub((x+X)/2,Z+.011),l,2,X-x-.263,3,-.154)
   casements(f.sub((x+X)/2,z-.011,pi),l,2,X-x-.361,3,-.166)
  }
 })
}

// Two two-storey stacks flank a taller tiled end. These are not one
// constant-height block. The west balconies project into the inner court.
function southL(f,l,g){
 solid(f,g,-248.174,2624.277,-236.821,2631.557,9.189,stucco)
 solid(f,g,-249.968,2631.563,-237.017,2655.052,6.135,stucco)
 boundary(f,l,g,-234.516,2621.289,2631.714,3.541,false)
 boundary(f,l,g,-234.497,2631.714,2660.461,3.978,true,[],[2639.928,2642.927,2650.644])
 for(const z of [2624.33,2631.529,2639.858,2647.731,2654.828]){
  solid(f,g,-236.999,z,-234.733,z+.171,3.342,stucco)
 }
 if(g)return
 const end=f.sub(-248.192,2627.977,west)
 darkWindow(end,l,1.296,4.661,2.417)
 darkWindow(end,l,-1.785,7.684,1.998,1.186)
 door(end,-1.234,.035,1.284,2.483,ink,l,'',false,M.GLASS)
 casements(f.sub(-236.81,2627.888,east),l,2,6.558)
 roof(f,-248.291,2624.137,-236.715,2631.712,9.244,11.202,1.908)
 finial(f,-237.759,8.88,2628.63,11.368)
 const w=f.sub(-249.98,2643.322,west),e=f.sub(-237.009,2643.39,east)
 casements(w,l,6,22.373,2,-.165)
 casements(e,l,5,22.887,2,-.154)
 roof(f,-250.053,2640.884,-236.887,2655.183,6.197,7.943,1.908)
 for(const z of [2634.602,2636.171,2646.115]){
  plant(f,l,-242.948,z,z<2640?6.129:6.299,1.523,.996,.509)
 }
 casements(f.sub(-243.554,2655.063),l,3,11.724,2)
 for(const z of [2632.976,2643.384,2651.523])drain(w.sub(z-2643.322,0),0,5.797)
}

function paired(z,Z,x,j,tail=false){
 return rail(j,11.61,(f,l,g)=>{
  solid(f,g,-252.203,z+.886,-244.681,Z,9.175,stucco)
  solid(f,g,-244.676,z,x,Z-.122,9.198,white)
  const a=(z+Z)/2
  boundary(f,l,g,x,z,Z,0,false,[z+3.193,Z-2.766])
  if(tail){
   boundary(f,l,g,x,Z,2718.923,3.911,true)
   solid(f,g,-237.849,Z-.098,-234.687,Z+.209,3.806,stucco)
   solid(f,g,-239.504,2718.69,x-.224,2718.929,3.658,shaded)
  }
  if(g)return
  const t=f.sub(-252.212,a+.385,west)
  openCourt(t,l,Z-z-1.336,j,.673)
  roof(f,-252.32,z+.78,-244.572,Z+.146,9.244,11.193,1.942)
  finial(f,-251.461,8.833,Z-1.043,11.361)
  casements(f.sub(-239.32,Z-.113),l,2,9.17,3,-.093)
  const r=f.sub((x-244.676)/2,a)
  r.box(0,9.223,0,x+244.743,.101,Z-z+.041,0xb9b09c,M.GRAVEL)
  const edge=f.sub(x+.004,a,east)
  edge.box(0,9.418,-.078,Z-z-.129,.472,.193,stucco,M.STUCCO)
  edge.box(0,9.682,-.075,Z-z-.047,.101,.264,0x924f36,M.TILE)
  for(const v of [z+.873,Z-1.045]){
   f.box(x-2.412,9.986,v,4.503,1.444,1.609,stucco,M.STUCCO)
   f.box(x-2.406,10.718,v,4.59,.102,1.735,white,M.CONCRETE)
   plant(f,l,x-7.086,v,9.265,1.481,1.212,.497)
  }
  for(let s of [-1,1])finial(f,x-1.405,8.869,a+s*(Z-z)*.45,11.117)
 })
}

function gatehouse(f,l,g){
 const front=f.sub(-255.921,2680.721)
 gardenGate(front,l,g,4.411,'',1.162,2.043)
 solid(f,g,-257.968,2676.106,-253.813,2679.061,5.173,stucco)
 solid(f,g,-256.83,2674.113,-256.619,2676.098,3.193,shaded)
 if(g)return
 roof(f,-258.071,2676.014,-253.715,2680.154,5.2,5.929,1)
 const q=front.sub(0,-1.643)
 darkWindow(q,l,0,4.461,1.792,.838)
}

function railEnd(f,l,g){
 solid(f,g,-237.893,2678.12,-236.244,2687.522,3.613,shaded)
 boundary(f,l,g,-234.456,2674.065,2690.731,3.934,true)
 if(g)return
 roof(f,-238.034,2678.041,-236.091,2687.587,3.706,4.58,.646)
 casements(f.sub(-237.906,2682.615,west),l,2,8.027,1)
}

export const southHomes=[
 rail(65550,11.866,north),
 rail(65551,11.792,westL),
 terrace(65552,-241.569,2572.15,-234.594,2585.186,west,
  {screen:[2574.58,2582.67],join:2590.09}),
 terrace(65553,-241.548,2590.09,-234.551,2601.646,west,
  {screen:[2592.636,2599.617],join:2609.107}),
 terrace(65555,-261.932,2610.119,-254.911,2620.397,east,{seam:[-261.41,2605.215,-261.161,2610.034]}),
 terrace(65556,-261.909,2628.107,-254.964,2638.828,east,{seam:[-261.623,2620.411,-261.384,2628.003]}),
 terrace(65557,-261.896,2644.994,-254.917,2655.32,east,{seam:[-261.411,2638.851,-261.154,2644.906]}),
 terrace(65558,-261.812,2663.241,-254.771,2673.711,east),
 rail(65559,6.071,gatehouse),
 terrace(65560,-241.624,2609.107,-234.493,2621.289,west,{screen:[2611.216,2618.84]}),
 rail(65561,11.667,southL),
 paired(2660.461,2674.065,-234.469,65562),
 rail(65563,4.688,railEnd),
 paired(2690.731,2705.018,-234.429,65564,true)
]
