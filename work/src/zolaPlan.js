// Register the public tours to the three Bryant bays. All of them
// use the street-facing BarZola lounge as the local origin. Increasing
// u goes toward Hamilton, increasing D goes into the building.
import {pi} from './palette.js'
import {swingPair} from './doors.js'
import {cardShop} from './cardinalPlan.js'

export const Z=cardShop('Zola + BarZola',181.991,123.26,pi/2,16.982,16.717,1.831,.368,1.176,
 [180.125,113.75,161,158,3,91],0x262822,1,2.412)
export const bryant=Z.frame
export const exits=[Z.door,5.691],width595=1.891
export const library=(b,l,g)=>swingPair(bryant(b).sub(exits[1],-.349),l,g,width595,2.443,0x222724,0xc7a378)
export const divide=2.864,gallery=5.522,side=8.292,end=16.608
export const grillX=1.376,grillD=6.046,grillEnd=13.278
export const diningEnd=12.947,barEnd=15.611
Z.hinges=3
Z.ceiling=3.848
Z.contains=(x,z)=>{
 let u=z-Z.z,d=x-Z.x
 return u> -8.41&&u<8.377&&d>.332&&d<(u< -2.862?diningEnd:u<2.868?barEnd:end)
}
const lamp=Z.lamp
export const rail=[6.851,7.666,8.481,9.296,10.111,10.926,11.741,12.556]
export const booths=[6.187,7.743,9.299,10.855,12.411]
export const salon=[4.852,6.193,7.534,9.744,11.085]
export const stools585=[1.284,2.389,3.494,4.599]
export const westLounge=[-1.822,-.828,.166]
export const gallerySeats=Array.from({length:8},(_,i)=>8.041+i*.843)
export const galleryX=5.322,galleryD=(gallerySeats[0]+gallerySeats[7])*.5
export const blond=0xb97841
for(let [i,d] of booths.entries()){
 lamp(-1.927,d,1.93,2.782,.987,0xffc591)
 if(i<4)lamp(1.374,d+.723,1.887,2.524,1.396,0xffcd98)
}
for(let d of [6.944,9.849,12.601])lamp(2.194,d,2.496,2.62,1.381,0xffe1b2)
for(let x of [-6.788,-4.343])for(let d of [2.557,5.332,8.681,11.451])
 lamp(x,d,2.634,3.672,1.583,0xffe6c0)
for(let x of [-1.29,1.326,3.913,6.621])for(let d of [1.657,4.01])lamp(x,d,2.67,3.454,1.221,0xffe3bc)
for(let d of [7.258,9.809,12.499,14.606])lamp(5.341,d,2.536,3.229,1.712,0xffd5a3)
for(let d of [11.042,12.528])lamp(7.763,d,1.974,2.752,1.792,0xffb44e)

// One placement pass supplies the seats, service clearances, guests
// and the small variations in place settings. An empty place is kept
// in the drawing and remains clear of the nearest occupied seat.
export function twoTops(b,place){
 const f=bryant(b)
 for(let [i,D] of booths.entries())place(f.sub(-1.921,-D),'bar',i)
 for(let [i,D] of salon.entries())place(f.sub(-3.971,-D),'dining',i)
 for(let [i,D] of [5.021,6.371,7.721,9.071,10.421].entries())place(f.sub(-7.01,-D),'wall',i)
 for(let [i,u] of westLounge.entries())place(f.sub(u,-1.47),'lounge',i)
}
// Leave the chair on the aisle available. Its position also controls
// the place setting, the server's path, and the seated camera.
export const offered=(room,i)=>i===1&&(room==='bar'||room==='dining')
const chairGap=(room,i)=>offered(room,i)?.631:.697
export function zolaTables(b){
 const places=[]
 twoTops(b,(q,room,i)=>{
  if(!offered(room,i))return
  const s=room==='bar'?1:-1
  const chair=q.sub(s*chairGap(room,i),0,s*pi*.5)
  const plate=chair.sub(0,.448,pi,.7595)
  places.push({id:'585-'+room,chair,plate,top:.465,foot:0,rail:0,
   approach:[q.x,room==='bar'?Z.z-.303:Z.z-5.46]})
 })
 return places
}
export function chairPositions(b,visitor){
 const f=bryant(b)
 const set=(q,kind,key=0,shirt=0,tall=false,turn=0)=>visitor(q,kind,key,shirt,tall,turn)
 const olive=0x707663,berry=0x884e4b,oat=0xb59770,deep=0x393846,blue=0x3e5861
 twoTops(b,(q,t,i)=>{
  if(t==='lounge'){
   set(q.sub(0,.724,pi),'booth',[0,33,29][i],i===2?olive:berry)
   set(q.sub(0,-.755,0),i===1?'bent':'tub',[0,34,0][i],oat)
   return
  }
  for(let s of [-1,1]){
   const code=t==='bar'?(s<0?[44,0,21,0,29]:[30,0,31,0,24]):
    t==='dining'?(s<0?[27,0,32,28,0]:[37,0,21,30,0]):(s<0?[0,34,32,0,0]:[0,25,31,0,0])
   const built=t==='bar'?s<0:t==='dining'&&s>0
   const a=pi*s*.5,u=s*(built?.648:chairGap(t,i))
   set(q.sub(u,0,a),built?'booth':'cane',code[i],[blue,berry,olive,deep,oat][(i+2+s)%5])
  }
 })
 for(let [i,D] of rail.entries())set(f.sub(.451,-D,-pi/2),'bar',[33,26,0,29,0,0,44,0][i],[berry,blue,oat,deep,olive][i%5],true)
 set(f.sub(grillX,-grillD+1.068,pi),'bar',0,0,true)
 for(let [i,d] of gallerySeats.entries())for(let s of [-1,1])
  set(f.sub(galleryX+s*1.107,-d,s*pi/2),'gallery')
 for(let s of [-1,1])set(f.sub(galleryX,-galleryD+s*3.789,s>0?pi:0),'gallery')
 for(let [j,D] of stools585.entries())set(f.sub(7.413,-D,-pi/2),'tall',j===3?47:0,deep,true)
 for(let u of [3.672,4.283,7.151])set(f.sub(u,-1.412,0),'tall',0,0,true)
 for(let [i,u] of [3.689,4.891].entries())set(f.sub(u,-4.571,-pi/2),'tall',i?0:36,olive,true)
}
export function zolaGuests(sit,stand){
 let k=0
 chairPositions(null,(q,kind,key,shirt,tall)=>{
  if(!key)return
  const lap=++k%2?1:-1
  sit(q,key,shirt,{raise:tall?.298:0,foot:tall?.342:0,lap,tabletop:tall?1.068:.752,edge:tall?.418:.338},tall)
 })
 const f=bryant(null)
 stand(f.sub(2.067,-7.059,pi-.08),49,0x25262a)
 stand(f.sub(2.093,-11.673,.14),37,0x26302f)
 stand(f.sub(-7.451,-2.428,-.223),35,0x2e3031)
 stand(f.sub(3.833,-3.323,-2.792),22,0x3b3833)
}

export function zolaLimits(g){
 const f=bryant(null),rect=(x,X,d,D,r=.027)=>g.rect(f,(x+X)/2,-(d+D)/2,X-x,D-d,r)
 // The rest of parcel 51739 includes UPS and the three Hamilton shops.
 rect(-14.391,-8.223,-.027,37.531)
 rect(-8.461,-2.811,diningEnd-.129,37.531)
 rect(-2.865,2.872,barEnd-.175,37.531)
 rect(2.795,8.498,end-.151,37.531)
 rect(8.074,8.539,0,16.831)
 rect(-8.413,Z.door-Z.opening*.5,-.028,.402)
 rect(Z.door+Z.opening*.5,exits[1]-width595/2,-.021,.439)
 rect(exits[1]+width595/2,8.561,-.023,.44)
 Z.entrance(null,0,g)
 library(null,0,g)
 rect(-3.029,-2.641,.267,2.867)
 rect(-3.087,-2.691,4.392,diningEnd)
 rect(2.751,2.985,.16,1.632)
 rect(2.666,3.073,3.831,end)
 rect(divide,6.362,gallery-.122,gallery+.213)
 rect(7.981,8.421,gallery-.132,gallery+.162)
 // West, dining room.
 rect(-8.414,-7.287,1.897,3.195)
 rect(-8.264,-7.646,3.682,4.349)
 rect(-8.333,-6.037,4.346,11.13)
 rect(-4.923,-2.831,4.364,11.889)
 rect(-8.31,-5.912,11.552,diningEnd)
 rect(-4.396,-2.867,12.186,diningEnd)
 rect(-5.979,-4.352,12.425,diningEnd)
 rect(-7.611,-3.728,.321,1.338)
 // Bar, the window lounge, and the path behind the banquette.
 rect(-2.628,.87,.301,2.575)
 rect(-2.888,-2.539,2.372,3.016)
 rect(-2.792,.124,4.891,5.155)
 rect(-2.847,-.861,5.437,13.116)
 rect(.902,2.86,5.495,14.743)
 rect(2.314,2.86,4.961,5.505)
 rect(-.884,2.265,14.518,barEnd)
 rect(-2.875,-1.291,13.687,barEnd)
 // Library at the corner.
 rect(7.671,8.428,.393,5.513)
 rect(3.176,4.639,.233,1.137)
 rect(6.724,8.404,.343,1.311)
 rect(3.018,5.283,4.118,5.603)
 rect(3.006,4.047,3.141,4.377)
 // Gallery. Leave an aisle around both ends of the long table.
 rect(4.596,6.037,7.541,14.434)
 rect(7.621,8.498,5.571,13.607)
 rect(2.839,3.285,5.526,end)
 rect(6.911,8.429,15.916,16.591)
 chairPositions(null,(q,t)=>{
  if(t==='booth')return
  if(t==='tall')g.post(q,0,0,.218)
  else g.rect(q,0,-.107,.496,.522,.032)
 })
 zolaGuests(()=>{},q=>g.post(q,0,0,.254))
}
