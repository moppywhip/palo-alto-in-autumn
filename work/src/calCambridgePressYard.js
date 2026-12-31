// The narrow Peral continuation leads past the newspaper offices to
// the vehicle stackers. The other entrance is between 438 and 430.
import {M,pi,rng} from './palette.js'
import {fleet,fireplug} from './calWestGrantParking.js'
import {yard} from './calGrantSouthPaving.js'
import {bikeRack} from './calAshPatios.js'
import {bush,tuft} from './garden.js'
import {guard} from './calBirchJoinery.js'
import {pressOffice} from './calCambridgePress.js'
import {cal} from './calBirchPlan.js'
import {ring} from './willowApproachCraft.js'
import {oakLobby} from './calCambridgeOak.js'

const apron=.148,base=.157,bed=.171
const plane=[
 [[-72.082,-139.972,-68.122,-139.972,-68.122,-137.098,-54.823,-137.098,-54.823,-109.405,-72.082,-109.405],apron,0x958c7d,M.ROAD],
 [[-68.243,-109.414,-68.245,-116.313,-67.784,-116.307,-67.781,-111.064,-66.746,-110.013,
   -57.712,-110.033,-57.715,-109.845,-43.604,-109.812,-43.604,-109.418],base,0xb6aa94,M.CONCRETE],
 [[-54.859,-140.353,-40.221,-140.349,-40.219,-134.766,-39.193,-134.769,-39.181,-109.398,
   -43.821,-109.398,-43.822,-129.813,-54.858,-129.811],.136,0x6f6a60,M.ROAD],
 [[-54.863,-110.544,-43.694,-110.542,-43.698,-109.388,-54.878,-109.401],.159,0xb2a48c,M.CONCRETE],
 [[-51.691,-110.156,-43.567,-110.175,-43.511,-109.142,-49.917,-109.294,-51.581,-109.413],bed,0x795c3e,M.SOIL],
 [[-44.364,-115.312,-43.116,-115.331,-43.027,-110.133,-44.284,-109.988],bed+.003,0x624d33,M.SOIL]
]
const racks=[
 [-58.402,-126.298,pi+.008,0,0xa6b2b8,apron],[-58.457,-131.638,.002,10,0xe1e1d8,apron],
 [-64.774,-135.478,-.007,11,0x872928,apron],
 [-53.276,-137.398,-pi/2+.029,1,0xe9e5d7,.136],[-44.852,-137.214,pi/2-.012,4,0x6d7074,.136]
]
const cars=fleet(racks)

function yardwork(f,l,g){
 const hydrant=f.sub(-51.483,-107.614,-.105,.139)
 if(g){
  cars.occupy(g)
  g.post(hydrant,0,0,.207)
  guard(g,f,-51.221,-109.617,-43.804,-109.509,.426)
  guard(g,f,-43.482,-109.862,-43.518,-115.046,.463)
 }else{
  fireplug(hydrant,l)
  const R=rng(450438)
  for(let [x,z,n,a,h,w]of [[-51.241,-109.533,2,0,.91,.428],[-49.535,-109.556,6,.008,1.744,.582],
   [-45.337,-109.511,4,.019,.891,.535],[-43.549,-110.712,6,-pi/2,1.577,.564]]){
   const q=f.sub(x,z,a)
   for(let i=0;i<n;i++){
    const u=i*.645
    bush(q,u,bed,0,w,h*R.b(.885,1.065),R.pick([0x4f6039,0x657039,0x536831]),R,l)
    if(l===2)tuft(q,u-.037,bed,.38,.266,.246,0x577234,R)
   }
  }
  for(let x of [-54.559,-51.752,-48.977,-46.214,-43.461]){
   const d=x===-48.977?3.777:4.862
   f.flat(x,.143,-135.293-d/2,.085,d,0xb6af97,M.WHITELINE)
  }
  f.flat(-48.644,.143,-139.733,1.239,1.188,0x83684c,M.SOIL)
  f.flat(-63.071,.152,-128.122,.081,6.074,0x9b998e,M.WHITELINE)
  for(let [x,z]of [[-64.065,-107.668],[-43.694,-107.647]]){
   f.flat(x,.146,z,1.141,1.013,0x785d44,M.SOIL)
   if(l)for(let j=0;j<6;j++)tuft(f,x+.423*Math.cos(j),.148,z+.371*Math.sin(j),.148,R.b(.163,.233),R.pick([0xad7a40,0x977036,0x7d914c]),R)
  }
 }
 for(let x of [-65.781,-60.833]){
  const q=f.sub(x,-107.644,.004,.139)
  if(g)g.rect(q,0,0,.823,.097,.029)
  else bikeRack(q,l||1)
 }
}
const court=yard(plane,yardwork)
export const press={
 id:44747,
 grade:court.grade,extent:court.extent,
 draw(b,r,l){
  const f=cal(b)
  pressOffice(f,l)
  oakLobby(f,l)
  court.draw(f,l)
 },
 walls(g){
  const f=cal(null)
  pressOffice(f,0,g)
  g.poly(ring(f,[-54.867,-109.974,-43.714,-109.975,-43.7,-129.9,-54.831,-129.9]))
  court.block(g,f)
 },
 prepare(d,r){if(r[11])r[11]=null},
 extra(w){cars.park(w)}
}
