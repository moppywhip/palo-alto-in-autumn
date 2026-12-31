// The northbound platform backs onto a narrow strip of gravel and
// planting between the black fence and the Alma sidewalk. 3DEP locates
// three groups of taller crowns. The long open run is a feature, too.
import {Frame} from './mesh.js'
import {M,rng,tint} from './palette.js'
import {bush,gardenTree,tuft} from './garden.js'

const olive=0x667345,bay=0x49633e,sage=0x748458,ochre=0xad7d3f
// x, z, spread, height, colour. Compress the crowns across the street
// setback, leaving the short open view to Bowden's plinth at z2524.
const groups=[
 [
  [-182.776,2497.18,.494,1.395,sage],[-182.744,2498.11,.477,1.565,bay],
  [-182.741,2499.05,.496,1.813,bay],[-182.77,2500.11,.498,1.332,olive],
  [-182.795,2501.07,.511,1.194,olive],[-182.736,2502.02,.464,.74,sage],
  [-182.82,2502.71,.388,.603,sage]
 ],
 [
  [-182.746,2508.31,.859,3.763,ochre],
  [-182.751,2514.03,.499,.821,bay],[-182.761,2514.86,.469,1.231,olive],
  [-182.817,2515.77,.913,4.709,olive],[-182.802,2516.56,.496,1.171,sage],
  [-182.769,2517.48,.526,1.237,sage],[-182.819,2519.51,.997,4.655,bay],
  [-182.732,2520.53,.467,1.148,olive],[-182.707,2521.31,.498,1.307,bay],
  [-182.78,2522.14,.491,.832,bay],[-182.72,2522.98,.468,.571,sage],
  [-182.775,2526.47,.465,1.977,olive]
 ],
 [
  [-182.545,2624.15,.468,.663,sage],[-182.557,2625.09,.523,1.173,bay],
  [-182.549,2626.37,.986,4.636,bay],[-182.469,2627.71,.624,1.184,olive],
  [-182.29,2628.89,.658,1.691,sage],[-182.376,2630.17,.698,1.698,bay],
  [-182.304,2631.44,.746,1.863,bay],[-182.321,2632.93,.782,1.981,olive],
  [-182.289,2634.51,.781,2.177,bay],[-182.34,2635.92,.791,1.776,olive],
  [-182.246,2637.44,.827,2.048,bay],[-182.186,2638.96,.873,1.727,sage]
 ],
 [
  [-181.914,2640.69,1.287,4.586,bay],[-182.287,2641.96,.915,2.129,bay],
  [-181.864,2643.45,.982,2.421,olive],[-181.737,2645.29,.892,1.941,bay],
  [-181.582,2646.99,.927,1.292,sage],[-181.418,2648.71,.686,1.037,sage],
  [-181.463,2651.35,.953,1.929,bay],[-181.539,2653.62,1.692,5.059,olive],
  [-182.634,2654.46,.481,1.024,sage],[-181.471,2655.27,.976,1.237,sage]
 ]
]

function planting(b,group,l){
 const f=new Frame(b)
 for(const [x,z,r,h,c] of group){
  const seed=x*9+z*3.17,d=rng(seed)
  // Keep the tree silhouettes from the end of the block as well.
  if(h>3)gardenTree(f,x,z,h,r,c,seed,l||1,0,c===ochre)
  else bush(f,x,.106,z,r,h,tint(c,d.b(.944,1.096)),d,1)
 }
}
function strip(b,[z,n],l){
 const f=new Frame(b,-183.048,z,0),d=rng(z)
 f.flat(0,.108,n*.5,.514,n,0x927c64,M.PEBBLE)
 if(!l)return
 for(let j=0;j<n;j++)if(d()<.41){
  const x=d.b(-.144,.571),u=j+.5
  for(let i=0;i<3;i++)tuft(f,x+d.b(-.125,.131),.104,u+d.b(-.31,.31),.326,d.b(.116,.313),d.pick([olive,sage,0xb39a61]),d)
 }
}

export function caltrainVerge(insert,nav){
 for(const group of groups){
  const t=group[0][1],T=group.at(-1)[1]
  insert(-182.55,(t+T)/2,planting,group,(T-t)/2+3)
  for(const [x,z,r,h]of group)if(h>.86)nav?.disc(x,z,h>3?.134:.67*r,1)
 }
 for(let z=2503;z<2655;z+=19)insert(-183,z+9.5,strip,[z,19],11)
}
