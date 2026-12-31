// Parking stripes on the 450 Sherman surface lot. The west half has
// four straight rows. The east half has six short chevrons below two
// longer rows running across the lot. Markings follow the measured taper.
import {M,cos,sin,pi} from './palette.js'
import {paint} from './motors.js'
import {fleet} from './calWestGrantParking.js'

export const asphalt=.136
const stripe=0xe2dece,azure=0x356a9e
const vehicles=[],lines=[],accessible=[]

// A row records one point per stripe in the direction of its long run.
// A negative bay number parks a vehicle facing the other way.
function row(cross,offset,angle,run,marks,cars,blue=false){
 const p=x=>cross?[x,offset]:[offset,x]
 for(let i=0;i<marks.length;i++){
  const [u,v]=p(marks[i])
  lines.push([u,v,angle,run,blue&&i<=1?azure:stripe])
 }
 if(blue)accessible.push([...p((marks[1]+marks[0])/2),angle])
 for(let [j,k,c]of cars){
  const i=Math.abs(j)-1
  const [x,z]=p((marks[i]+marks[i+1])*.5)
  const d=.063*sin(z*17.17+x*31.817),a=angle+(j<0?pi:0)+.021*cos(j*4.141)
  vehicles.push([x+d*cos(a),z+d*sin(a),a,k,paint[c],asphalt])
 }
}
function marks(start,n,d,first=d){
 return [start,...Array.from({length:n},(_,i)=>start+first+d*i)]
}

row(false,-140.378,pi+.007,5.286,marks(60.921,12,2.579,3.615),[
 [2,5,7],[3,3,2],[4,10,11],[-5,1,17],[6,4,6],[7,0,0],[11,8,5]
],true)
row(false,-128.219,.003,5.088,marks(60.797,13,2.437,3.645),[
 [2,0,2],[4,10,6],[6,8,7],[9,5,2],[10,0,11],[-12,2,8]
],true)
row(false,-121.96,pi+.005,5.139,marks(60.881,13,2.444,3.055),[
 [-1,0,7],[2,4,15],[4,3,1],[6,11,12],[-9,6,8],[10,2,7],[12,5,9],[13,1,11]
])
row(false,-110.084,.006,5.445,marks(62.196,13,2.436),[
 [2,6,12],[3,0,6],[4,4,7],[5,11,0],[-6,8,2],[8,3,0],[9,2,4],[11,6,5],[12,1,11]
])
// Northern parking edge on Jacaranda Lane. The wider first stall and
// the diagonally striped band to its west share a short concrete apron.
row(true,61.431,pi/2+.008,5.241,marks(-105.047,13,2.577,3.294),[
 [-2,10,11],[3,8,1],[6,0,7],[-7,4,0],[8,1,18],[9,6,5],[10,2,7],[11,10,7],[-12,1,3]
],true)
row(true,67.797,pi+1.019,5.826,marks(-103.79,10,3.114),[
 [1,4,6],[2,3,12],[3,10,7],[4,6,8],[5,2,10],[6,0,4],[7,8,18],[8,4,12],[9,6,14],[10,1,0]
])

row(false,-103.928,pi-.624,5.592,marks(76.596,5,3.241,3.454),[
 [2,0,17],[3,1,12],[4,2,7],[5,6,2]
])
row(false,-94.569,.591,5.233,marks(80.225,4,3.195),[
 [1,10,7],[2,0,6],[4,1,3]
])
row(false,-88.981,pi+.601,5.622,marks(75.829,5,3.198,3.454),[
 [1,5,2],[2,1,11],[3,3,5],[4,8,18]
])
row(false,-78.761,-.608,5.411,marks(76.079,5,3.216,3.511),[
 [1,3,15],[2,6,7],[3,8,12],[4,1,10],[5,11,5]
])
row(false,-73.039,pi+.622,5.527,marks(76.057,5,3.245,3.74),[
 [1,0,7],[2,8,6],[3,2,2],[4,5,9]
])
row(false,-63.744,-.616,5.663,marks(76.744,5,3.515),[
 [1,1,11],[2,0,18],[4,10,6]
])

export const parked=fleet(vehicles)

// The white arrow is the same shape at either end of the two wide
// aisles. Narrower entrances on the Fortuna side carry one-way traffic.
function arrow(f,x,z,a,k=1){
 const q=f.sub(x,z,a),y=asphalt+.008
 const p=(u,v)=>q.p(k*u,y,k*v)
 q.b.quad(p(-.157,.243),p(.157,.243),p(.157,-1.232),p(-.157,-1.232),stripe,M.WHITELINE)
 q.b.tri(p(-.657,.244),p(0,1.212),p(.657,.244),stripe,M.WHITELINE)
}
function reserved(f,x,z,a){
 const q=f.sub(x,z,a+pi/2)
 q.flat(0,.143,0,1.139,1.139,azure,M.MATTE)
 q.pole(-.123,-.361,.147,.006,.096,stripe,M.MATTE,.094,9)
 for(let [u,v,t,w]of [[-.068,-.157,1.304,.244],[.034,-.051,0,.257],[.094,.07,.013,.356],[.286,.212,1.17,.317],[.394,.357,-.24,.139]]){
  q.sub(u,v,t).flat(0,.154+.011*v,0,w,.071,stripe,M.MATTE)
 }
 for(let i=0;i<9;i++){
  const t=.185+i*.437
  q.sub(-.071+.239*cos(t),.174+.224*sin(t),t).flat(0,.156,0,.054,.089,stripe,M.MATTE)
 }
}
export function markLot(f,l){
 for(let [u,v,a,w,c]of lines)f.sub(u,v,a).flat(0,.143,0,w,.076,c,M.WHITELINE)
 for(let [x,z,a] of accessible)reserved(f,x,z,a)
 for(let i=0;i<7;i++)f.sub(-106.159,59.26+i*.683,.48).flat(0,.143,0,2.142,.097,stripe,M.WHITELINE)
 for(let [x,z,a,k]of [
  [-145.922,53.746,0,.953],[-114.109,52.68,pi/2,.867],[-75.082,52.671,pi/2,.893],
  [-134.797,96.523,0],[-132.545,96.532,pi],[-118.103,96.687,0],[-115.753,96.698,pi],
  [-99.677,96.408,0],[-84.151,96.539,pi],[-68.782,96.379,pi]
 ])arrow(f,x,z,a,k)
}
