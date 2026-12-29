// Small made-for-the-room botanical sheets in walnut and linen.
import {M,rng} from './palette.js'
import {pic} from './atlas.js'
function sheet(seed){
 return pic('530-botanical-'+seed,308,457,(p,w,h)=>{
  const r=rng(seed*419+73169)
  p.fillStyle=seed?'#f9f3df':'#eadfd2'
  p.fillRect(0,0,w,h)
  p.translate(w/2,h*.956)
  for(let k=0;k<4;k++){
   const angle=(k-1.64)*.26+(seed?.03:-.021)
   const len=[271,387,326,243][k]
   p.save()
   p.rotate(angle)
   p.strokeStyle='#4a3c21';p.lineWidth=1.4
   p.beginPath()
   p.moveTo(0,0);p.quadraticCurveTo(-29,-len*.47,0,-len);p.stroke()
   for(let j=1;j<11;j++){
    const t=j/10,x=-51*t*(1-t),y=-t*len
    for(let s of [-1,1]){
     p.save();p.translate(x,y);p.rotate(s*r.b(.314,1.27)*(1-t*.427))
     const a=(seed?19:9)*r.b(.831,1.271),h=seed?r.b(37,55):r.b(54,93)
     p.fillStyle=seed?r.pick(['#648689cb','#678672c0','#547866e5','#7b9d7ddc']):r.pick(['#857e49dc','#a46431cb','#5e6226d4','#3b5332ce'])
     p.beginPath();p.moveTo(0,0)
     p.bezierCurveTo(-a,-h*.226,-a,-h*.871,0,-h)
     p.bezierCurveTo(a,-h*.9,a,-h*.3,0,0)
     p.fill()
     p.beginPath();p.moveTo(0,0);p.lineTo(1,-h*.859)
     p.lineWidth=.786;p.strokeStyle='#ece0ab';p.stroke()
     p.restore()
    }
   }
   p.restore()
  }
  for(let k=0;k<7000;k++){
   p.fillStyle=r.pick(['#b0895d21','#f7d9ad2f','#f7f3dc1c'])
   p.fillRect(w*(r()-.5),-h*r(),r.b(.9,3.6),r.b(.6,2.2))
  }
 })
}
export function prints(v){
 for(let i of [0,1]){
  const t=v.sub(.718*(i-.5),0)
  t.box(0,0,.043,.656,.912,.079,0x614a33,M.MAPLE)
  t.front(0,0,.085,.591,.849,0xfff5d3,M.MATTE)
  t.front(0,0,.087,.495,.731,0xfdf7ed,M.SIGN,sheet(i))
 }
}
