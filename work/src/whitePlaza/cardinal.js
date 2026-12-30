// Embroidered and woven marks drawn here for the shop floor and jerseys.
import {pic,textFit} from '../atlas.js'
import {sin,cos,rng} from '../palette.js'

export function blockS(white=false){
 return pic('Lasuen varsity '+white,320,402,(g,w,h)=>{
  const paint=(p,ink,width)=>{
   g.beginPath()
   for(let i=0;i<p.length;i++)g[i?'lineTo':'moveTo'](...p[i])
   g.closePath()
   g.lineJoin='round'
   if(width){g.lineWidth=width;g.strokeStyle='#fff9e9';g.stroke()}
   g.fillStyle=ink;g.fill()
  }
  g.save()
  const ink=white?'#f9f4e6':'#ad171e'
  paint([[75,21],[236,21],[291,75],[291,131],[221,131],[221,91],[99,91],
   [99,165],[235,165],[291,218],[291,324],[235,380],[83,380],[27,324],
   [27,267],[99,267],[99,310],[221,310],[221,233],[82,233],[27,179],[27,74]],ink,white?0:12)
  // The branches are irregular paired fans around a single stem.
  const R=rng(7586),v=[[],[]]
  for(let i=0;i<2;i++){
   const s=i?1:-1,p=v[i]
   for(let j=0;j<20;j++){
    const h=j*13.1+53,r=(11+j*3.414)*R.b(.67,1.17)
    const x=160+s*r
    p.push([160+s*r*.493,h-6],[x,h+R.b(0,9)],[x+s*R.b(0,8),h+14],[160+s*r*.396,h+5.4])
   }
   p.push([160+s*11,302],[160+s*14,349])
  }
  paint([[160,33],...v[0],...v[1].reverse()],'#13563c',5)
  g.restore()
 })
}
export function varsity(light=false){
 return pic('Cardinal arch '+light,430,140,(g,w,h)=>{
  const label='STANFORD'
  for(let i=0;i<label.length;i++){
   const a=(i-3.5)*.091
   g.save()
   g.translate(w*.5+548*sin(a),55+548*(1-cos(a)))
   g.rotate(a)
   textFit(g,label[i],0,0,49,84,'Georgia',800,light?'#981e24':'#fdf8ec')
   g.restore()
  }
 })
}
export function matGraphic(){
 return pic('Bookstore entrance',512,516,(g,w,h)=>{
  g.fillStyle='#1e1b20';g.fillRect(0,0,w,h)
  const R=rng(1901)
  for(let i=0;i<6324;i++){
   g.fillStyle=i%2?'#65625e45':'#00000039'
   g.fillRect(R.b(5,w-5),R.b(4,h-4),R.b(1,3),R.b(.4,2))
  }
  g.lineWidth=3;g.strokeStyle='#100d13';g.strokeRect(6,6,w-12,h-12)
 })
}
