// A measured envelope at the Cowper corner, fitted out as an open studio.
// Retail partitions and machine spacing are a reconstruction. The offices
// and service lane north of the studio have separate doors.
import {pi,cos,sin} from './palette.js'
import {cardShop} from './cardinalPlan.js'

const half=8.191
export const studio=cardShop('[solidcore]',494.805,-11.65,0,half*2,16.701,1.043,.263,1.579,
 [485.5,-30.625,153,182,83,168],0x273333,0,2.414)
const {x,z,door,opening}=studio
export const S=studio.frame
export const desk=b=>S(b).sub(4.119,-4.994,pi/2)
export const lockersAt=b=>S(b).sub(.593,-9.13,-pi/2)
export const waters=b=>S(b).sub(1.312,-13.323)
export const clearEnd=13.776
studio.ceiling=4.207
studio.contains=(X,Z)=>{
 const u=X-x,d=z-Z
 if(u< -8.034||u>8.036||d<=(u<.031?.489:.258)||d>(u<.122?16.596:clearEnd))return false
 return u<2.018||d>5.521||Math.hypot(u-2.018,d-5.521)<5.389
}
const bank=[-5.946,-1.998]
// Keep the cross aisle clear at the swinging glass entry.
const distances=[1.985,3.236,5.198,6.578,7.953,9.326,10.703,12.077,13.453,14.829]
export function equipment(b,op){
 const f=S(b)
 for(let i=0;i<10;i++)for(let k=0;k<2;k++)
  op(f.sub(bank[k],-distances[i],k?pi/2:-pi/2),i+k*10)
}
export function crew499(stand){
 const f=S(null)
 stand(f.sub(5.217,-4.842,pi-.129),25,0x1c2333)
 stand(f.sub(3.092,-4.985,.064),44,0xcabbb0)
 stand(f.sub(1.378,-8.626,pi+.154),35,0x374159)
 stand(f.sub(-6.128,-1.075,.258),37,0x1c273f)
}
export const lights499=[2.465,5.333,8.201,11.069,13.937]
for(let d of lights499){
 studio.lamp(-3.924,d,2.841,4.736,2.384,0xe1e8ff)
 for(let u of [-1.628,-6.487])studio.lamp(u,d,2.411,4.271,2.238,0x6b8aff)
}
export const lobbyLights=[[1.839,2.335],[2.075,5.153],[5.338,4.272],[3.086,8.384],[5.948,8.782],[2.617,11.776],[5.343,11.731]]
for(let [u,d] of lobbyLights)studio.lamp(u,d,3.116,4.073,1.858,0xffe6ca)

export function studioWalls(g){
 const f=S(null),b=(x,X,a,A,r=.018)=>g.rect(f,(x+X)/2,-(a+A)/2,X-x,A-a,r)
 b(-8.151,door-opening/2,0,.528)
 b(door+opening/2,2.09,.012,.369)
 studio.entrance(null,0,g)
 b(-8.179,-7.736,.246,16.792)
 b(-8.277,.171,16.501,38.719)
 b(-.002,8.153,clearEnd,36.266)
 b(0,5.15,36.212,38.69)
 b(-.141,.273,.093,2.702)
 b(-.141,.248,5.125,16.519)
 // Quarter-circle show window, then the shallow step at Cowper.
 const r=5.421,n=13
 for(let i=0;i<n;i++){
  const a=(i+.5)*pi/(2*n)
  let p=f.sub(2.018+r*sin(a),-5.521+r*cos(a),-a)
  g.rect(p,0,-.037,.699,.253,.031)
 }
 b(7.246,8.167,5.496,7.653)
 b(7.674,8.195,7.592,13.801)
 equipment(null,p=>g.rect(p,0,0,.76,2.841,.033))
 // Long padded bench, locker wall, check-in desk and the refill tap.
 b(.241,.869,6.226,12.066)
 b(6.78,7.727,8.123,12.829)
 g.rect(desk(null),0,0,2.927,.872,.058)
 b(.113,2.078,12.945,13.821)
 b(4.888,7.951,12.995,13.834)
 b(5.797,7.785,5.124,8.183)
 g.post(f,6.139,-6.523,.533)
 b(2.439,4.05,13.464,13.755)
 b(-7.829,-6.507,.481,1.251)
 b(-7.797,-7.342,1.12,15.442)
 b(-.598,-.006,.912,3.376)
 b(-.598,-.014,5.019,15.122)
 b(-7.793,-6.712,15.368,16.694)
 crew499(q=>g.post(q,0,0,.257))
}
