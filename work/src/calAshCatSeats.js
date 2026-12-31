// Sit close to the playroom floor, facing the window, steps, or mural.
// Each cushion has its own seat. Two visitors and the desk attendant
// belong to the same plan as the furniture and occupancy checks.
import {M,pi,tint} from './palette.js'
import {seatRow} from './benches.js'
import {looking,seated} from './pose.js'
import {catFront} from './calAshCatPlan.js'
const label='Mini Cat Town',cream=0xede6d2,maple=0xd5b180,stone=0xb1a08b
const spacing=.817
// x, depth, yaw, cushions, covering, occupied cushion, clothing
const seats=[
 [-1.812,6.209,0,2,cream],
 [1.58,11.146,-pi/2,2,0xb8afa3,0,0x7c8d9f],
 [-2.116,11.571,pi/2,2,cream],
 [-3.856,16.414,-pi/2,2,0xd5b9a1,1,0x82595d],
 [3.773,16.997,pi/2,2,cream],
 [-1.793,22.281,0,2,stone],
 [2.961,21.583,pi*.523,1,maple],
 [-2.437,8.074,pi*.742,1,maple]
]
const shift=(i,n)=>spacing*(i-(n-1)/2)
export function catVisitors(at){
 const q=catFront(null)
 at(q,3.681,-4.306,2.106,looking,35,.981,0x314562)
 for(let [x,d,a,n,c,i,shirt]of seats)if(i!=null){
  const f=q.sub(x,-d,a)
  at(f,shift(i,n),.049,pi/2,seated,i?21:31,.971,shirt,{bench:true,raise:.014,foot:0,lap:'both'})
 }
}
function couch(f,l,n,c){
 const W=n*spacing
 f.box(0,.237,0,W+.108,.27,.753,maple,M.MAPLE,31)
 for(let s of [-1,1]){
  f.box(s*(W*.5+.062),.475,0,.12,.389,.763,c,M.FABRIC,31)
  for(let t of [-1,1])f.box(s*(W*.5-.022),.086,.318*t,.092,.158,.084,maple,M.MAPLE,15)
 }
 for(let i=0;i<n;i++){
  const x=shift(i,n)
  f.box(x,.397,.046,spacing-.007,.136,.684,c,M.FABRIC,31)
  f.beam([x,.382,-.248],[x,.903,-.395],.179,spacing-.009,c,M.FABRIC)
  if(l===2)for(let s of [-1,1])
   f.box(x+s*.174,.669,-.217,.022,.023,.056,tint(c,.773),M.MATTE,31)
 }
}
function stool(f,l){
 const n=l===2?12:6
 f.pole(0,0,.381,.078,.214,maple,M.MAPLE,.222,n,'end')
 f.pole(0,0,.455,.017,.207,0x86a5a5,M.FABRIC,.199,n,'end')
 for(let k=0;k<3;k++){
  const leg=f.sub(0,0,2.094*k)
  leg.pipe([0,.012,.201],[0,.387,.116],.027,0xb5814d,M.MAPLE,.037,6,false)
 }
}
export function loungeSeats(q,l,g){
 for(let [x,d,a,n,c,guest]of seats){
  const f=q.sub(x,-d,a)
  if(g){
   g.rect(f,0,0,n===1?.448:n*spacing+.213,n===1?.445:.837,.027)
   for(let i=0;i<n;i++)if(guest!==i)seatRow(g,f.sub(shift(i,n),0),label,1,spacing,n===1?.472:.465)
  }else if(n===1)stool(f,l)
  else couch(f,l,n,c)
 }
}
