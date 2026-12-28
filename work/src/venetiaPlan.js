// 417 and 419 University Avenue. Local x runs toward Kipling. The café
// and enoteca rent adjacent units. Only a service hatch connects them.
import {Frame} from './mesh.js'
import {cos,pi,sin} from './palette.js'

const front=-11.43
export const coffee={name:'Café Venetia',x:373.632,z:front,half:2.888,y:.162,a:0,depth:20.381,ceiling:6.592,entry:-.133,lights:[]}
export const wine={name:'Enoteca Venetia',x:378.858,z:front,half:2.338,y:.162,a:0,depth:15.312,ceiling:6.632,entry:.196,lights:[]}
export const venetiaZones=[coffee,wine]
export const at417=(b,q=coffee)=>new Frame(b,q.x,q.z,q.a,q.y)
export const cafeBack=11.796
export const rearWall=.708
export const wineBar={start:3.111,end:11.128,x:-.256}
export const top=.741
export const shelf=1.049
export const venetiaShops=venetiaZones.map(t=>{
 const h=Math.ceil(8*(t.depth+1.623)),x=t.x+t.entry
 return {name:t.name,grid:[x-4,front+1.423-h/8,65,h+2,32,h],
  contains:(u,v)=>Math.abs(u-t.x)<t.half-.076&&v<front+.006&&v>front-t.depth&&
   (t!==coffee||u<t.x+rearWall||v>front-cafeBack)}
})

// A rotated elliptical front keeps the central queue clear of the small
// tables. Geometry and collision follow identical sections of the bow.
export function bankX(d){
 const k=(d-4.288)/5.318
 return .043-.196*sin(k*pi)
}
export const bow=[[.864,2.888],[.762,2.938],[.689,3.029],[.645,3.148],[.635,3.359],[.562,3.393],[.43,3.438],[.289,3.546],[.168,3.721],[.097,3.916],[.043,4.288]]
for(let i=1;i<=20;i++)bow.push([bankX(4.288+5.318*i/20),4.288+5.318*i/20])
bow.push([.096,9.819],[.215,10.007],[.365,10.135],[.539,10.216],[.687,10.238],[.708,10.676])
export const endTables=[13.088,14.988,16.831,18.714]
export const rattan=[
 // Facade-side tables sit on the inside of the fully folded doors.
 [-1.667,1.031,-.046,24,29],[1.778,1.179,.122,0,0],
 [-1.395,1.347,.021,0,31,true],[1.563,1.862,-.119,28,35,true]
]
const curb=[
 [372.126,1.19,0x9786b0,32,21],[374.412,0,0,29,34],
 [376.574,1.353,0xc04c51,0,0],[379.658,1.229,0x9d8cb7,27,23]
]
export const streetFrame=b=>new Frame(b,0,-8.085,0,.15)
export const fence=[[371.087,373.211],[373.505,375.423],[375.914,377.701],[378.379,380.811]]
export const pavementPots=[[371.041,.391],[373.347,.355],[375.658,.493],[378.036,.668],[380.956,.379]]
export const lampPosts=[371.087,380.812]
export const stools=[13.129,14.049,14.987,15.891,16.798,17.698,18.61]
export const bouquets=[3.811,5.375,7.131,8.738,10.764]
export const overBar=[4.012,6.171,8.322,10.423]
export const orbs=[[.121,2.014,4.203],[-.589,4.536,3.721],[-.51,9.167,3.974]]
export function venetiaSeats(b,table,seat){
 const f=at417(b),t=at417(b,wine)
 function pair(q,a,z,m,n,kind='cane',umbrella=0,c=0){
  table?.(q,kind,umbrella,c)
  for(let [i,k] of [m,n].entries()){
   const dir=(i?1:-1)*pi/2+(i?z:a)
   const r=(k?.567:.494)+(kind==='curb'?-.027:0)
   seat?.(q.sub(r*sin(dir),-r*cos(dir),dir),kind,k)
  }
 }
 for(let [x,d,a,m,n,w]of rattan)pair((w?t:f).sub(x,-d,a),-.177,.157,m,n)
 for(let [i,[x,u,c,m,n]] of curb.entries())
  pair(streetFrame(b).sub(x,.022*sin(i)),i%2?.042:-.114,-.064,m,n,'curb',u,c)
 for(let [i,d]of [4.813,7.383,9.298,...endTables].entries()){
  const q=f.sub(-1.971,-d)
  table?.(q,'booth')
  seat?.(q.sub(-.533,0,-pi/2),'banquette',[0,30,0,25,0,26,31][i])
  seat?.(q.sub(.499,.014,.5*pi+.107*cos(i)),'low',[0,22,0,0,0,33,29][i])
 }
 for(let [i,d]of stools.entries())
  seat?.(f.sub(-.093,-d,-pi/2-.036*cos(i)),'high',[0,23,26,0,0,34,0][i])
 for(let [i,d]of [4.338,5.661,6.672,7.632,8.934,10.129].entries())
  seat?.(t.sub(wineBar.x+.373,-d,pi/2+.143*sin(i*3.442)),'bar',[22,0,0,35,31,0][i])
 for(let [i,d]of [4.719,7.434,10.124].entries()){
  const q=t.sub(1.605,-d,-pi/2)
  pair(q,-.045,-.076,[0,28,0][i],[0,25,0][i],'salon')
 }
 pair(t.sub(-.077,-13.372,.203),.288,-.169,27,22,'salon')
}
export const queue=[[-.349,9.972,-.442,26],[.177,3.061,-1.057,34]]
export function venetiaGuests(at){
 venetiaSeats(null,null,(q,kind,k)=>{
  if(!k||kind==='curb')return
  const raised=kind==='bar'||kind==='high'
  at(raised?q.sub(0,0,0,.302):q,0,0,pi/2,raised?5:k%3?0:1,k,.969+.018*cos(k))
 })
 const f=at417(null),t=at417(null,wine)
 // The café line faces the register, just past the pastry case.
 at(f,1.227,-5.013,1.993,4,45,.968)
 at(f,1.341,-8.722,2.871,2,44)
 for(let [x,d,a,k]of queue)at(f,x,-d,a,2,k,.981)
 at(t,-1.309,-9.343,.224,2,47,.967)
 at(t,-1.511,-4.315,-.017,4,44)
}

function lights(t,x,d,y,r,p,c){
 t.lights.push([t.x+x,y,t.z-d,r,p,c])
}
for(let [x,d,y]of orbs)lights(coffee,x,d,y-.338,4.112,.636,0xffdc91)
for(let d of bouquets)lights(coffee,1.842,d,2.506,2.669,.458,0xffe0ba)
for(let d of [3.891,6.152,8.413,10.674])
 lights(coffee,-2.234,d,2.442,2.413,.34,0xffd69a)
for(let d of [5.874,7.459])lights(coffee,.266,d,1.516,1.542,.247,0xffecc9)
for(let d of endTables){
 lights(coffee,-1.73,d,2.856,3.147,.375,0xffd896)
 lights(coffee,-.124,d,2.733,2.467,.334,0xffecd1)
}
for(let d of overBar){
 lights(wine,-.492,d,2.355,2.612,.511,0xffbf79)
 lights(wine,-1.834,d,1.861,1.691,.315,0xffcd84)
}
for(let d of [2.641,5.171,7.777,10.254])lights(wine,1.792,d,2.321,1.985,.355,0xffd392)
lights(wine,-.313,1.954,3.241,3.172,.44,0xffdfaa)
lights(wine,-.077,13.372,2.387,3.146,.534,0xffc585)
lights(wine,-1.712,14.274,2.075,2.057,.323,0xffe487)
lights(wine,1.592,14.274,2.075,2.057,.323,0xffe487)

// Foundation below the shuttered service end, narrow party walls and
// retained serving bays in the alternate apartments. Entries are open
// here. The folding leaves are physically stacked at the jambs.
export function venetiaWalls(g){
 const f=at417(null),t=at417(null,wine)
 const rect=(q,x,d,w,h,r=.021)=>g.rect(q,x,-d,w,h,r)
 g.poly([365.633,-11.43,370.887,-11.43,370.887,-38.955,365.633,-38.937])
 g.poly([381.066,-11.43,388.76,-11.43,389.12,-38.85,381.066,-38.99])
 g.poly([370.875,-31.811,374.344,-31.811,374.344,-23.226,376.432,-23.226,
  376.432,-11.43,376.614,-11.43,376.614,-26.742,381.091,-26.742,
  381.091,-38.988,370.875,-38.956],.045)
 rect(f,-2.614,.51,.324,1.014)
 rect(f,2.593,.724,.578,1.466)
 rect(t,-2.121,.64,.43,1.265)
 rect(t,2.121,.625,.389,1.23)
 // Shelves at the door, the curved espresso bar and its raised rail.
 rect(f,2.247,1.928,.91,1.885)
 rect(f,-2.511,2.992,.489,1.569)
 rect(f,-2.526,6.595,.472,5.535)
 g.post(f,-2.468,-9.905,.23)
 rect(f,-2.441,11.026,.542,1.447)
 rect(f,-2.516,15.871,.464,7.531)
 rect(f,.507,16.148,.496,7.745)
 rect(f,-1.121,20.261,3.554,.329)
 g.poly([...bow.flatMap(([x,d])=>[x+f.x,f.z-d]),f.x+2.824,f.z-10.676,
  f.x+2.824,f.z-2.888],.097)
 rect(f,1.79,11.224,2.149,1.212)
 for(let [x,d]of queue)g.post(f,x,-d,.204)
 // Separate wine room with its own table service.
 g.post(t,1.927,-.966,.235)
 rect(t,-2.042,2.146,.398,2.772)
 rect(t,-1.278,7.116,2.079,8.017)
 rect(t,2.064,2.689,.297,2.312)
 rect(t,2.052,7.193,.246,6.752)
 rect(t,1.941,12.987,.575,4.131)
 rect(t,-1.961,13.415,.502,4.216)
 rect(t,-.189,15.042,3.926,.553)
 venetiaSeats(null,(q,kind)=>{
  g.post(q,0,0,kind==='booth'?.333:.342)
 },(q,kind)=>{
  g.post(q,0,0,kind==='cane'||kind==='curb'?.326:kind==='salon'?.284:.204)
 })
 const street=streetFrame(null)
 for(let [x,w]of pavementPots)rect(street,x,.008,w,.509)
 for(let [u,v]of fence)rect(street,(u+v)/2,-.394,v-u,.081)
}
