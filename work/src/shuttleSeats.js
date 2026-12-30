// Coordinates in metres along the coach and to the rider's right.
// Seat geometry, passenger hips and the window camera share these rows.
export const lowRows=[-.354,.453,1.256,2.096]
export const highRows=[-4.36,-3.55,-2.741]
export const windowSeat={t:lowRows[1]+.011,l:.957-.043,base:.347}
export const seatedPassenger=3

// Leave the window pair accessible. The outside seats over the rear
// wheel wells and the seat beside the front door stay empty too.
const places=[
 [lowRows[2],-.957],[highRows[1],.573],[lowRows[0],-.957],
 [highRows[0],-1.019],[lowRows[3],.51],[highRows[2],-.573],
 [lowRows[1],-.51],[highRows[0],.573]
]
const looks=[21,34,20,26,25,33,29,30,24,23,28,32,22,35]
export function coachGroup(i,seated,colors){
 const count=4+(7*i+1)%5
 const group=[]
 for(let j=0;j<count;j++){
  const [t,l]=places[j],s=.952+.012*((j*3+i)%7)
  const k=looks[(i*5+j*3)%looks.length]
  const a={act:seated,k,s,c:colors[(i*7+j*5+3)%colors.length],
   phase:(i*.673+j*2.485)%6.28,index:23031+i*10+j,delta:0,
   support:{foot:0,raise:.491/s-.465,lap:'both',window:Math.abs(l)>.8?Math.sign(l):0},passenger:true}
  group.push({a,t:t+.011,l:l*.976,base:t< -2?.847:.347})
 }
 return group
}
export function passengers(buses,place,seated,colors){
 if(!buses)return
 for(let i=0;i<buses.length;i++){
  const bus=buses[i]
  if(!bus.cabin)continue
  const {x,y,z,U,V,a:yaw,pitch,bank,fade}=bus.cabin
  const rows=bus.riders??=coachGroup(i,seated,colors)
  for(const {a,t,l,base} of rows){
   a.fade=fade
   place(a,x+t*U-l*V,y+base+pitch*t+bank*l,z+t*V+l*U,yaw,0,0,0,1.34)
  }
 }
}
