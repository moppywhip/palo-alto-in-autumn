// 520-526 Ramona. Front is on the right of HABS CA-2067 sheet 2.
// Keep the footprint of the rebuilt front wing from the city polygons.
// The small rear room facing the court was a separate showroom in 1984.
import {pi,cos,sin,atan2,hypot,clamp,max,min} from './palette.js'
import {cardShop,shopWalls} from './cardinalPlan.js'
const x=76.237,z=51.994
export const wide=3.784,step=7.067,short=10.486,join=1.556
const back=x-60.018,end=4.41
export const wineRoom=cardShop('The Wine Room',x,z,-pi/2,2*end,back,0,.167,1.193,[59,47,158,80,145,40],0x402d20,1,2.047)
wineRoom.ceiling=2.808
wineRoom.contains=(X,Z)=>X<=x&&X>60.018&&Z>(X>x-step?z-wide:z-end)&&Z<(X>x-short?z+wide:z+join)
const {frame}=wineRoom
export const tastingAreas=[
 {x,z,a:-pi/2,y:.162,half:wide,depth:step,lights:[],ceiling:2.819},
 {x:x-step,z:z-(end-wide)*.5,a:-pi/2,y:.162,half:(wide+end)*.5,depth:short-step,lights:[],ceiling:2.889},
 {x:x-short,z:z-(end-join)*.5,a:-pi/2,y:.162,half:(end+join)*.5,depth:back-short,lights:[],ceiling:3.524}
]
const lamp=(u,d,h,r,k,c)=>{
 wineRoom.lamp(u,d,h,r,k,c)
 tastingAreas[+(d>step)+ +(d>short)].lights.push(wineRoom.lights.at(-1))
}
export const pendants520=[1.372,2.705,4.141,5.571,7.116]
for(let [j,d]of pendants520.entries())lamp(-1.813,d,2.019,2.936,j%2?.778:.641,0xff9843)
lamp(2.441,3.567,2.11,3.437,1.047,0xffb555)
lamp(.301,4.652,2.669,5.391,.803,0xffdda3)
lamp(-2.567,8.179,2.159,3.117,.818,0xff9e55)
lamp(2.209,8.314,2.676,4.913,1.239,0xffd279)
lamp(-.464,9.594,2.387,3.105,.697,0xff8847)
lamp(.299,13.026,2.853,4.447,1.573,0xffbf74)
lamp(2.989,13.393,2.333,3.566,1.239,0xffd295)
lamp(1.381,15.625,1.976,2.765,.872,0xff9c48)
export const seats520=[
 // Settee, armchairs, high table and the short return of the bar.
 [1.871,1.169,pi+.119,.889,1.581,'settee'],
 [1.58,4.726,-.205,.821,.887,'hide',58],
 [2.524,4.793,.027,.834,.901,'hide',49],
 [3.519,7.536,pi/2,.544,.643,'stool',61],
 [2.236,7.514,-pi/2,.547,.638,'stool'],
 [-.777,1.479,pi/2,.526,.581,'stool'],
 [-.783,2.386,pi/2,.531,.581,'stool',62],
 [-.782,3.321,pi/2,.524,.584,'stool',60],
 [-.814,4.494,pi/2,.53,.581,'stool'],
 [-.824,5.581,pi/2,.53,.581,'stool',34],
 [-.802,6.508,pi/2,.529,.581,'stool',55],
 [-1.89,8.811,pi,.532,.583,'stool'],
 [-2.812,8.827,pi,.541,.582,'stool',27],
 // North arm of the rear lounge, then the couch in the arched window.
 [3.738,13.809,pi/2,.862,2.831,'banquette',59],
 [2.126,13.171,-pi/2-.098,.772,.794,'club',63],
 [2.162,14.306,-pi/2+.069,.777,.791,'club'],
 [-.908,13.585,-pi/2,.897,2.732,'settee'],
 [.326,12.332,pi-.046,.709,.701,'club'],
 [.316,14.776,.081,.746,.717,'club',56]
]
export const tables520=[
 [2.142,2.973,0,1.213,1.824,.443,2],
 [2.876,7.518,0,.729,.721,.962,2],
 [2.945,13.667,0,.657,1.868,.437,3],
 [.197,13.563,.079,.877,1.127,.46,3]
]
// Align the plate/block and the guests against a single wall datum.
export function wineGuests(seat,stand){
 const f=frame(null)
 for(let [u,d,a,w,h,m,id]of seats520)if(id){
  const high=m==='stool'
  seat(f.sub(u,-d,a,high?.237:-.021),id,high)
 }
 stand(f.sub(-2.438,-3.869,.017),46)
 stand(f.sub(-2.481,-6.735,-.239),48)
}
export function wineWalls(g){
 const f=frame(null)
 const r=(u,d,w,h,rad=.032)=>g.rect(f,u,-d,w,h,rad)
 shopWalls({...wineRoom,half:wide},g)
 const edge=(u,d,D)=>r(u,(d+D)/2,.162,D-d)
 edge(wide,0,step)
 r((wide+end)/2,step,end-wide,.159)
 edge(end,step,back)
 edge(-wide,0,short)
 r(-(wide+join)/2,short,wide-join,.168)
 edge(-join,short,back)
 r((end-join)/2,back,end+join,.174)
 for(let s of [-1,1])r(s*.978,-.294,.423,.465)
 // A continuous bar front encloses the staff aisle.
 r(-2.448,4.576,2.54,7.634,.046)
 // Include the magazine stand, floor lamp and hearth tools either
 // side of the chimney. The rear rugs carry low footrests.
 r(3.398,3.106,.801,1.724)
 r(3.147,1.351,1.083,1.664)
 r(3.232,4.558,.638,1.011)
 r(3.061,15.585,2.496,.832)
 r(-.638,15.631,1.47,.931)
 r(.951,15.866,1.783,.651)
 r(4.121,13.349,.496,4.677)
 r(2.552,9.993,3.539,.802)
 // Draped opening between the bar and the old rear showroom.
 r(-1.383,10.434,.382,.339)
 r(2.548,10.471,3.659,.243)
 r(2.583,10.781,2.694,.354)
 for(let [u,d,a,w,h,m]of seats520){
  const t=f.sub(u,-d,a),pad=m==='stool'?.014:.039
  g.rect(t,0,0,h,w,pad)
 }
 for(let [u,d,a,w,h]of tables520)g.rect(f.sub(u,-d,a),0,0,w,h,.021)
}

// Twenty stone treads climb in a half turn around the spolia before
// straightening along the glazed back room. The circular segment and
// the rake share the same landings in mesh, motion and collision.
export const stair={X:63.912,Z:55.175,outer:1.596,inner:.381,n:10,run:2.885,m:10,landing:60.029,rise:.186,floor:.159}
const {X,Z,outer,inner,n,run,m,landing,rise,floor}=stair
export const steps520=(t,r)=>{
 const angle=pi/2-clamp(t/n)*pi
 return [X+cos(angle)*r-max(0,t-n)*run/m,Z+sin(angle)*r]
}
export const nearStair520=(x,z,r)=>x>landing-r&&x<X+outer+r&&z>Z-outer-r&&z<Z+outer+r
export function ramonaGrade(x,z){
 if(x<59.94||x>76.665||z<(x>65.751?55.778:53.55)||z>58.612)return null
 if(x<X){
  if(z>Z+inner&&z<Z+outer)return floor+rise*max(0,.5+(x-X)*n/((z-Z)*pi))
  if(z<Z-inner&&z>Z-outer)return floor+rise*(n+min(m,m*(X-x)/run+.5))
  return floor
 }
 if(x<X+outer&&hypot(x-X,z-Z)<outer)
  return floor+rise*(n*(.5-atan2(z-Z,x-X)/pi)+.5)
 return floor
}
export function stairWalls(g){
 for(let radius of [inner,outer])for(let i=0;i<20;i++){
  const [x,z]=steps520(i/2,radius),[u,d]=steps520((i+1)/2,radius)
  g.wall(x,z,u,d,.076)
 }
 for(let z of [Z-inner,Z-outer])g.wall(landing,z,X,z,.071)
 g.disc(X,Z,inner)
 g.disc(60.396,56.977,.329)
 g.disc(60.356,55.213,.241)
 // The tiled bell cote projects from the south wall at the old
 // boundary. Four small urns stand below the iron grille.
 g.wall(62.45,58.179,63.994,58.179,.33)
 for(let i=0;i<4;i++)g.disc(67.312+i*.57,56.057,.294)
}
