// 530 Ramona. The public rooms are entered from opposite sides of one
// recess. Their street windows sit on their short walls. Both floor
// grids join the same point on the pedestrian street.
import {pi} from './palette.js'
import {cardShop,shopWalls} from './cardinalPlan.js'
import {Frame} from './mesh.js'
export const arcade530={x:76.665,z:65.029,w:3.42,d:2.417,start:65.925,end:69.325,north:58.612,south:71.401}
const {x,z,w,d,start,end,north,south}=arcade530
const doors=x-d/2
function shop(name,side,X,a,ext){
 const u=(x+X)/2,Z=z-side*w*.5
 const t=cardShop(name,u,Z,a,x-X,side*(Z-ext),side*(doors-u),.181,1.192,[65.25,58,112,112,106,56],0x69452f,-side,2.159)
 t.ceiling=3.653
 return t
}
export const mansoor=shop('Mansoor Fine Jewelers',1,start,0,north)
export const forestSpa=shop('Forest Spa Boutique',-1,end,pi,south)
export const ramona530=[mansoor,forestSpa]
export const jewelerTracks=[-3.814,-1.134,1.534,3.969]
for(let u of jewelerTracks)for(let v of [1.275,3.425])
 mansoor.lamp(u,v,3.216,3.683,1.436,0xfff3e5)
for(let u of [.874,2.742])mansoor.lamp(u,2.473,1.104,1.972,.681,0xffecd6)
mansoor.lamp(-2.112,2.878,.976,2.048,.637,0xffdba4)
for(let u of [-2.488,.012,2.358])for(let v of [1.248,3.343])
 forestSpa.lamp(u,v,2.862,3.951,1.172,0xffeed6)
forestSpa.lamp(-.724,4.091,1.911,2.266,.738,0xe8fbfc)
forestSpa.lamp(1.828,1.253,1.343,2.379,.815,0xffd3ac)
// Case widths, not just their center lines, determine the two
// parallel aisles and the short cross aisle under the side windows.
export const jewelCases=[
 // center, depth, angle, width, thickness, display tier
 [.874,2.478,-pi/2,2.642,.723,1],
 [2.742,2.426,pi/2,2.389,.729,2],
 [-2.496,2.794,0,5.987,.721,3]
]
export const tallCases=[[4.86,1.874,1.686],[4.86,3.625,1.769]]
export const chairs530=[-1.421,-.517]
export function guests530(visit){
 const m=mansoor.frame(null),a=forestSpa.frame(null)
 visit(m,-1.053,-3.522,pi*.412,0,48)
 visit(m,-2.642,-3.597,pi*.543,2,109,0x2a4453)
 visit(m,-.947,-1.971,-pi*.532,1,107,0x873e32)
 visit(a,2.114,-3.563,pi*.558,0,49)
 visit(a,-.534,-.462,pi*1.5,3,112,0x5c6751)
}
export function walls530(g){
 const out=new Frame(null)
 const rect=(x0,z0,x1,z1)=>g.rect(out,(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,.027)
 rect(start,z-w*.5,x-d,z+w*.5)
 rect(start,z+w*.5,end,south)
 for(let t of ramona530){
  shopWalls(t,g)
  const f=t.frame(null)
  for(let s of [-1,1])g.rect(f,s*t.half,-t.depth*.5,.152,t.depth,.031)
  g.rect(f,0,-t.depth,t.width,.144,.032)
 }
 const m=mansoor.frame(null)
 const r=(u,v,w,h)=>g.rect(m,u,-v,w,h,.034)
 for(let [u,v,a,w,h]of jewelCases)g.rect(m.sub(u,-v,a),0,0,w,h,.029)
 for(let [u,v,w]of tallCases)r(u,v,.586,w)
 // The rear counter bounds the staff workbench and one guest
 // is at the end of the case nearest the bench.
 r(-2.476,3.653,5.992,1.952)
 r(-5.078,1.217,.666,2.363)
 r(-.947,1.937,.583,.694)
 r(-2.89,.327,2.996,.582)
 r(4.196,4.456,.664,.394)
 r(.023,4.361,.835,.533)
 const f=forestSpa.frame(null)
 const s=(u,v,w,h)=>g.rect(f,u,-v,w,h,.031)
 // Reception counter with closed staff aisle, treatment suite door
 // and product shelves. The two seats face away from the shared arch.
 s(2.168,3.482,2.829,2.336)
 s(-3.104,2.516,.578,3.713)
 s(-1.056,4.317,2.797,.573)
 s(-.994,.473,1.83,.864)
 s(.428,.393,.803,.688)
 s(1.915,.266,1.671,.411)
}
