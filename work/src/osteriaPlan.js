// The Hamilton entrance sits just east of the Cardinal lobby. At the
// far corner the dining room continues behind a second run of windows.
import {pi} from './palette.js'
import {cardShop,shopWalls,east,south,axis,hallWidth,hallEnd,hotelOutline,sideAxis} from './cardinalPlan.js'
const west=axis+3.019,back=south-sideAxis+2.208
const R=(east-west)/2,L=-R,C=east-R,D=south-back
const notch=hotelOutline.right-C,B=hallEnd
export const osteria=cardShop('Osteria',C,south,0,R*2,D,-3.336,.989,1.235,[62,118,122,140,34,132],0x44332a,1,2.405)
osteria.ceiling=3.906
const {contains}=osteria
osteria.contains=(x,z)=>contains(x,z)&&(x>hotelOutline.right||south-z<B)
export const cornerPrint={R,L,C,D,notch,B}
export const spandrels=[1.444,4.43,5.182,8.064]
export const partition=-2.074
export const hostEdge=-4.948
export const kitchen=9.451
export const barD=11.098
export const lightDrops=[[-3.792,3.457,2.49],[-.113,2.674,2.561],[3.669,2.644,2.594],
 [.145,6.918,2.469],[4.359,6.942,2.548],[3.718,10.551,2.398]]
// Centre of each table. The local +Z edge is the long side. A paired
// arrangement of bistro chairs runs along the two short ends.
export const linenTables=[
 // u, d, angle, seats, seated guests clockwise
 [-5.119,1.026,0,2,[34,30]],
 [-.434,1.116,0,2,[27,33]],[2.236,1.113,0,4,[]],
 [5.489,2.13,pi/2,4,[35,0,26,31]],
 [5.476,5.108,pi/2,2,[25,20]],
 [5.46,8.011,pi/2,4,[24,32]],
 [-.451,5.175,0,2,[]],[2.529,5.321,0,2,[31,23]],
 [-.562,7.664,0,2,[30,29]],[2.514,7.806,0,4,[]],
 [-3.956,8.714,0,2,[21,35],true]
]
export const stools=[[4.863,12.846,0],[2.865,11.175,pi/2],[2.869,12.498,pi/2]]
export const railSeats=[[4.862,12.846,0,29],[2.894,11.175,pi/2,34]]
export function tableChairs(p,n){
 const chairs=[]
 for(let s of [-1,1])for(let d of n===2?[0]:[-.322,.322])chairs.push(p.sub(.722*s,d,s*pi/2))
 return chairs
}
export const osteriaZones=[
 {x:C,z:south,y:osteria.y,half:R,depth:B,lights:[],ceiling:osteria.ceiling},
 {x:(east+hotelOutline.right)/2,z:south-B,y:osteria.y,half:(east-hotelOutline.right)/2,depth:D-B,lights:[],ceiling:osteria.ceiling}
]
const lamp=(u,d,y,r,n,c)=>{
 osteria.lamp(u,d,y,r,n,c)
 osteriaZones[+(d>=B)].lights.push(osteria.lights.at(-1))
}
for(let [u,d,h]of lightDrops)lamp(u,d,h,4.22,1.326,0xffcd82)
export const pictureWall=[[1.81,2.488],[4.639,2.493],[7.083,2.479]]
for(let [d,h]of pictureWall)lamp(-6.18,d,h,2.839,.591,0xffb861)
for(let d of [3.754,6.688,9.628,12.702])lamp(R-.519,d,2.446,2.896,.742,0xffce87)
lamp(-3.833,8.665,2.186,2.806,.847,0xff9d63)
lamp(.272,11.036,2.763,4.277,1.103,0xffe7b6)
lamp(notch+.453,(B+D)*.5,2.775,2.991,.896,0xffce8e)
lamp(1.091,13.016,2.337,3.572,.899,0xffbc6a)
lamp(4.488,12.292,2.388,3.161,1.066,0xffd587)

export function osteriaFoot(g){
 const f=osteria.frame(null),r=(x,d,w,h)=>g.rect(f,x,-d,w,h,.037)
 shopWalls(osteria,g)
 // Solid stone jambs separate both shopfronts from the hotel. Leave
 // a clean return to the hotel's opposite wall at the inside corner.
 const gap=west-axis-hallWidth/2
 r(L-gap*.5,B*.5,gap,B)
 const h=back-hotelOutline.southReturn
 r((notch+R)*.5,D+h*.5,R-notch,h)
 r(R-.059,D*.5,.154,D)
 r(R-.441,.435,.87,.87)
 r(L+.382,.266,.791,.526)
 r(L+.017,B*.5,.146,B)
 r(notch+.069,(B+D)*.5,.137,D-B)
 r((notch+L)*.5,B,notch-L,.14)
 r((notch+R)*.5,D,R-notch,.137)
 const [a,b,c,d]=spandrels
 r(partition,.5*a,.415,a)
 r(partition,(b+c)/2,.547,c-b)
 r(partition,(d+kitchen)/2,.439,kitchen-d)
 // Galley, built-in bar, window ledge and service station.
 r((L+notch)*.5,(kitchen+B)/2,notch-L,B-kitchen)
 r((L+partition)*.5,9.096,partition-L,.897)
 r(-5.716,4.316,1.904,4.375)
 r(-6.301,7.854,.71,2.675)
 r((notch+2.14)*.5,(9.691+D)*.5,2.14-notch,D-9.691)
 r(2.528,12.019,1.771,2.857)
 r(4.597,13.396,4.181,1.246)
 r(6.018,11.313,1.301,3.368)
 for(let [x,d]of stools)r(x,d,.539,.556)
 for(let [x,d,a,n] of linenTables){
  const p=f.sub(x,-d,a)
  g.rect(p,0,0,2.094,n===2?1.031:1.413,.017)
 }
}
export function osteriaGuests(dine,stand){
 const f=osteria.frame(null)
 for(let [u,d,a,n,people]of linenTables){
  const p=f.sub(u,-d,a)
  for(let [i,q]of tableChairs(p,n).entries())if(people[i])dine(q,people[i])
 }
 for(let [x,d,a,k]of railSeats)dine(f.sub(x,-d,a,.218),k,true)
 stand(f.sub(-5.595,-3.672,.151),48)
 stand(f.sub(.917,-11.462,1.373),45)
 stand(f.sub(-.778,-11.839,.051),46)
}
