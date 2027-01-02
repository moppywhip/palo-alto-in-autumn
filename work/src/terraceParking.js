// @ts-check
// Read along the 2026 county flight strips. Distances measured east
// from Amherst or south from Stanford. Positive is the right curb,
// negative the opposite curb. The vehicles themselves are representative.
/** @typedef {[metres:number,model:number,paint:number]} Space */
/** @typedef {[x:number,z:number,spaces:Space[]]} Street */
const white=0xebece9,pearl=0xd2d4d3,silver=0xa5a6a3,gray=0x50565c,
 black=0x202126,red=0x982d25,blue=0x283d5d,green=0x344b49
/** @type {Street[]} */
const avenues=[
 [-1952,2425,[ // College Avenue
  [-16.8,2,silver],[-64.3,1,gray],[-76.5,6,pearl],[-108.6,0,white],[-153.1,9,black],
  [146.1,3,gray],[231.1,6,silver],[-408.4,5,gray],[422.9,11,white],
  [-487.1,8,black],[-516.6,4,silver],[-546.5,6,gray],[-589.8,8,white],
  [514.8,3,gray],[521.3,0,white],[527.8,1,red],[542,2,gray],[612,6,silver],
  [-736.3,0,blue],[-776.8,3,white],[-822.5,6,black]
 ]],
 [-1935.5,2624.1,[ // California Avenue
  [14.4,2,black],[29.3,9,gray],[49.3,4,black],[59.5,1,gray],[-65.5,8,green],
  [-148,1,gray],[-154.2,7,white],[158,3,white],[227.1,4,silver],[242.6,9,black],
  [-319.2,0,blue],[-411.5,6,white],[-435.1,1,pearl],[-490.7,8,pearl],[-503,3,gray],
  [-527.3,0,black],[-546.5,5,red],[-736.8,3,silver],[-781.2,1,black]
 ]]
]
/** @type {Street[]} */
const sideStreets=[
 [-1216.5,2149.2,[ // Cornell
  [-42.9,8,gray],[-48.5,6,black],[52.6,0,pearl],[69.6,6,blue],
  [-83.3,7,white],[-89.6,3,red],[-95.5,2,white],[118.8,8,white],[134.9,6,silver],
  [-160.8,3,white],[271,0,white],[-316.4,4,white],[-326.2,3,gray],[-334.1,6,pearl],[376.2,7,white]
 ]],
 [-1310.7,2156.9,[ // Princeton
  [-33.4,6,green],[-74.8,7,gray],[-94.4,3,white],[-192.2,8,gray],[269.3,8,pearl],
  [309.5,3,white],[328,1,gray],[-339.3,6,silver],[-345.6,2,white],[357.8,0,silver]
 ]],
 [-1405.7,2165.4,[ // Oberlin
  [-38.5,10,white],[98.8,0,white],[105.4,6,gray],[115.9,6,white],[132,3,black],
  [138.6,8,pearl],[148.3,3,silver],[177.1,6,gray],[-182.1,1,pearl],
  [230.6,6,white],[268,0,white],[301.1,2,white],[307.3,1,red],[312.6,1,black],
  [341.7,4,white],[380.2,5,red],[386.4,2,gray]
 ]],
 [-1499.1,2173.1,[ // Harvard
  [-36.5,2,pearl],[-120.1,6,gray],[-129.5,1,pearl],[140.7,3,silver],[146.8,0,white],
  [193.8,6,gray],[231.2,0,white],[-256,8,white],[263.9,6,gray],[309.9,2,pearl],[343.8,0,white]
 ]],
 [-1592.9,2180.9,[ // Hanover
  [-185.5,3,pearl],[-233.6,2,white],[-266.5,1,silver],[274.1,4,gray],[306.4,6,white],
  [319.9,8,green],[328.5,0,white],[343.5,6,white],[386.5,1,silver]
 ]],
 [-1687.2,2188.8,[ // Dartmouth. The middle gaps are the two parks.
  [146.4,0,pearl],[-152.7,3,white],[188.2,2,white],[-262.4,0,silver],[355.3,6,gray],[381.6,0,blue]
 ]],
 [-1781.4,2196.5,[ // Columbia
  [-74.3,8,gray],[161.7,1,white],[-167,6,white],[167.8,3,white],[185.7,0,pearl],
  [192.3,1,gray],[-292.8,0,blue],[347,2,white],[380.3,5,gray]
 ]],
 [-1875.6,2204.4,[[260.7,3,gray],[300.6,6,silver],[342.2,0,gray]]],
 [-1969.6,2211.9,[[132.6,6,black],[198.3,1,gray],[299.4,9,white]]]
]

// Project to the actual gutter. The axis moves relative to it at each
// block and both sides of California taper around the traffic filters.
/** @param {number[][]} curbs @returns {Array<[number,number,number,number,number]>} */
export function terraceParking(curbs){
 const nearby=curbs.filter(p=>p[0]<-1120&&p[1]>2100&&p[1]<2660)
 /** @type {Array<[number,number,number,number,number]>} */
 const cars=[]
 for(const streets of [avenues,sideStreets]){
  const a=(streets===avenues?0:Math.PI/2)-.0834,u=Math.cos(a),v=Math.sin(a)
  for(const [x,z,spaces] of streets)for(const [offset,model,color] of spaces){
   const sign=Math.sign(offset),d=Math.abs(offset),X=x+u*d,Z=z+v*d
   let distance=9,yaw=a
   for(const p of nearby)for(let j=2;j<p.length;j+=2){
    const dx=p[j-2]-X,dz=p[j-1]-Z,rx=p[j]-p[j-2],rz=p[j+1]-p[j-1]
    const width=rx*u+rz*v
    if(Math.abs(width)<.04)continue
    const h=-(dx*u+dz*v)/width
    if(h<0||h>1)continue
    const w=sign*((dz+h*rz)*u-(dx+h*rx)*v)
    const turn=Math.atan((rz*u-rx*v)/width)
    if(Math.abs(turn)>.056||w<3.1||w>=distance)continue
    distance=w
    yaw=a+turn
   }
   if(distance===9)continue
   const inset=sign*(distance-1.213-(model%4)*.032)
   cars.push([X-v*inset,Z+u*inset,yaw+(sign<0?Math.PI:0)+.012*Math.sin(offset),model,color])
  }
 }
 return cars
}
