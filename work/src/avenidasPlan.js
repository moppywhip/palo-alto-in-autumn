// On Bryant the central arcaded bay is the reception door. The
// separate opening in the single-storey wing is slightly farther back
// than the street wall. Distances below are from the glass, in metres.
import {pi} from './palette.js'
import {cardShop} from './cardinalPlan.js'
export const center=cardShop('Avenidas',157.684,-70.135,-pi/2,13.694,11.774,.485,.468,1.973,
 [145,-77.5,144,127,129,55],0x513327,0,2.399)
export const redwood=cardShop('The Redwood',157.696,-81.73,-pi/2,9.496,10.264,-3.026,.094,1.136,
 [146.5,-87.5,132,97,117,70],0x2e2925,-1,2.333)
export const foyer=b=>center.frame(b).sub(center.door,0)
center.ceiling=3.751
redwood.ceiling=3.616
export const pylons=[-4.122,.157,4.237]
export const beams=[2.177,5.883,9.886]
for(let u of [-5.344,-1.976,2.147,5.395])for(let d of beams)
 center.lamp(u+center.door,d,2.899,4.008,1.537,0xffeac7)
center.lamp(-1.479,5.461,2.183,3.021,.897,0xffebc3)
center.lamp(4.073,8.974,2.422,3.572,1.575,0xffecd6)

export const tableXs=[-1.005,2.236],tableDs=[1.874,4.088,6.52]
export const pendants=[-2.873,.36,3.22]
for(let u of pendants)for(let D of [1.651,4.596,7.806])
 redwood.lamp(u,D,2.885,3.911,1.91,0xfff1d9)
redwood.lamp(0,9.493,2.224,4.084,1.967,0xffedcd)
redwood.lamp(3.933,6.881,2.331,2.524,.963,0xffd7a1)
export const terrace=[-8.284,-5.504]
// Seats, waiting visitors and work positions use the same reference
// frames as the casework, so knees clear each table edge.
export function readers(sit,stand){
 const f=foyer(null),c=redwood.frame(null)
 const seat=(frame,k,color,side=1)=>sit(frame,k,color,{raise:0,foot:0,lap:side,tabletop:.752,edge:.292})
 stand(f.sub(-1.229,-6.976,pi/2),50,0x293b36)
 stand(f.sub(-1.228,-4.59,-pi/2+.027),49,0x496686)
 seat(f.sub(3.946,-9.731,0),26,0x574540)
 seat(f.sub(2.474,-8.226,pi),35,0xa99468,-1)
 stand(c.sub(-1.366,-9.591,1.457),44,0xf3eee3)
 stand(c.sub(-2.403,-7.731,-1.457),29,0x7c4337)
 seat(c.sub(tableXs[1]-.826,-tableDs[0],-pi/2),48,0xab8974)
 seat(c.sub(tableXs[1]+.826,-tableDs[0],pi/2),31,0x435572,-1)
 seat(c.sub(tableXs[0]+.826,-tableDs[1],pi/2),35,0x843f29,-1)
 seat(c.sub(tableXs[1]-.826,-tableDs[2],-pi/2),51,0x607a63)
}
export function protectCenter(g){
 const b=(f,x,D,w,h,p=.018)=>g.rect(f,x,-D,w,h,p)
 for(let t of [center,redwood]){
  let q=t.frame(null),{half,door,opening,depth}=t
  for(let s of [-1,1]){
   const edge=door+s*opening*.5
   b(q,(s*half+edge)*.5,.048,half-s*edge,.182)
   if(t.offset>.2)b(q,edge,t.offset/2,.122,t.offset)
   b(q,s*(half-.06),depth*.5,.142,depth)
  }
  b(q,0,depth-.044,2*half,.181)
  t.entrance(null,0,g)
 }
 let f=foyer(null)
 // The historic stairs and work areas stop short of the public aisle.
 b(f,-6.186,5.819,2.157,11.753)
 b(f,-2.472,9.584,5.381,4.431)
 b(f,-2.068,6.172,4.449,2.384)
 b(f,-1.242,4.625,.621,.667)
 for(let u of pylons)b(f,u,5.194,.472,.462)
 b(f,4.088,8.994,5.156,2.425)
 b(f,5.934,4.543,.924,3.595)
 b(f,3.774,2.427,2.804,2.731)
 b(f,-3.482,1.796,2.163,2.761)
 const c=redwood.frame(null)
 for(let u of tableXs)for(let d of tableDs)b(c,u,d,2.295,1.188)
 b(c,0,9.442,9.496,1.834)
 b(c,-2.407,7.731,.591,.691)
 b(c,-4.327,6.174,.887,4.947)
 b(c,4.253,7.567,1.019,2.736)
 b(c,4.323,2.051,.933,1.715)
 for(let x of terrace)b(c,x,-2.682,1.204,1.646)
 for(let x of [-.148,3.695])g.post(c,x,.549,.339)
}
