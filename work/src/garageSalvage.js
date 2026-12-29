// Reused materials in the Palo Alto garage. Lid rings divide strips of
// upholstery on the chairs, and two suspended hulls float among green
// and clear glass telephone-insulator pendants.
import {M,pi,sin,cos,abs,TAU,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {keenMark} from './keenFootwear.js'
import {tracklights} from './display.js'
import {barrels,glassHook} from './garagePlan.js'
const pipe=0x35322d,chrome=0x9f9991,board=0x916340,cream=0xe2d9c7
const strips=[0xb63928,0xb18e56,0x9a2521,0x3b3133,0xe9d5af,0x9a2622,0x836343,0x294d4f,0x9b2821,0x552622,0xb63c34,0xbb8e55]
function barrelSeat(q,k,l){
 const c=[0x234973,0x3c4344,0x355b7a][k]
 const r=.295
 q.pole(0,0,.018,.363,r,c,M.GLAZE,r,20)
 for(let y of [.005,.193,.354])q.pole(0,0,y,.021,r+.006,k?chrome:c,M.METAL,r+.011,20)
 q.pole(0,0,.371,.071,.308,0x684536,M.FABRIC,.313,20)
 q.pole(0,0,.44,.012,.301,0x412b21,M.FABRIC,.302,20)
 const n=24
 for(let j=0;j<n;j++){
  const a=TAU*j/n,b=TAU*(j+1)/n
  const ring=(r,t,y)=>q.p(r*cos(t),y,-r*sin(t))
  let p=ring(.29,a,.474),u=ring(.29,b,.474)
  let piece=strips[(k*3+Math.floor(j/4))%12]
  q.b.tri(q.p(0,.489,0),p,u,piece,M.FABRIC)
  q.b.quad(ring(.304,a,.448),ring(.304,b,.448),u,p,piece,M.FABRIC)
  if(j>=n/2)continue
  // The seat back is a half cylinder, open at both shoulders.
  const top=t=>.673+.204*sin(t)
  const outer=t=>ring(.314,t,top(t))
  const inner=t=>ring(.269,t,top(t))
  const A=outer(a),B=outer(b),U=inner(a),V=inner(b)
  q.b.quad(ring(r,a,.368),ring(r,b,.368),B,A,c,M.GLAZE)
  q.b.quad(A,B,V,U,0x59382a,M.FABRIC)
  const i=(j+3*k)%12,split=j%5===0
  let P=ring(.256,b,.469),Q=ring(.256,a,.469)
  if(split){
   const h=top(a)-.094
   let W=ring(.266,b,h),T=ring(.266,a,h)
   q.b.quad(P,Q,T,W,strips[i],M.FABRIC)
   q.b.quad(W,T,U,V,strips[(i+5)%12],M.FABRIC)
  }else q.b.quad(P,Q,U,V,strips[i],M.FABRIC)
  if(j===0||j===n/2-1){
   let t=j===0?a:b
   q.b.quad(ring(.305,t,.448),ring(.257,t,.448),inner(t),outer(t),0x5f3e2c,M.FABRIC)
  }
 }
 if(l===2)q.front(0,.274,.297,.111,.047,0xc1a464,M.MATTE)
}
const topPrint=k=>pic('garageTop'+k,436,222,(g,w,h)=>{
 g.fillStyle='#ded3bd'
 g.fillRect(0,0,w,h)
 const R=rng(34587+k)
 for(let i=0;i<437;i++){
  let u=R.b(0,w),v=R.b(0,h)
  g.fillStyle=R.pick(['#5f3927a0','#362821a0','#f8f3e167'])
  g.fillRect(u,v,R.b(.8,17),R.b(.7,4))
 }
 g.save()
 g.translate(k?w*.37:w*.96,k?h*.31:h*.7)
 g.rotate(k?-.14:-.492)
 g.fillStyle=k?'#644130':'#dab332'
 g.fillRect(-344,-92,514,161)
 for(let j=0;j<9;j++){
  g.fillStyle=k?'#ded6c1':'#242021'
  g.fillRect(-331+j*57,-92,14,161)
 }
 g.restore()
 textFit(g,'ONE WAY',k?w*.78:w*.236,k?h*.83:h*.247,w*.413,h*.19,'Sans',781,'#302a25',4)
 for(let j=0;j<4;j++){
  g.fillStyle='#543d2c'
  g.beginPath();g.arc(j%2?w-16:16,j<2?14:h-14,4,0,TAU);g.fill()
 }
})
function salvageTable(q,w,h,d,k,l){
 q.box(0,h-.029,0,w,.056,d,0xb6a284,M.METAL)
 q.flat(0,h+.001,0,w,d,0xffffff,M.SIGN,topPrint(k))
 for(let s of [-1,1]){
  const r=w*.5
  for(let t of [-1,1]){
   q.beam([s*(r-.049),h-.046,t*(d/2-.04)],[s*(r-.011),.027,t*(d/2-.024)],.064,.054,k?pipe:cream,M.METAL)
   q.box(s*(r-.011),.014,t*(d/2-.024),.068,.026,.06,pipe,M.METAL)
  }
  q.box(0,h-.049,s*(d/2-.019),w,.082,.039,k?pipe:0xddd4b8,M.METAL)
  if(l===2)for(let j=0;j<7;j++)q.box(-.44*w+j*.141*w,h-.027,s*(d/2+.002),.021,.014,.008,0x563827,M.METAL)
 }
}
function hull(q,color,l){
 const n=l===2?20:12
 const chord=t=>{
  const r=.387*(1.011-abs(t)**2.288),h=2.666+.095*t*t+.321*abs(t)**9
  return [[-.073,.947],[-.261,.649],[-.334,.121],[-.327,-.265],[-.292,-.556],[-.218,-.839],[-.15,-.96],[-.069,-1],[.069,-1],[.15,-.96],[.218,-.839],[.292,-.556],[.327,-.265],[.334,.121],[.261,.649],[.073,.947]]
   .map(([a,k])=>q.p(a*r/.334,h+.142+k*.182,1.911*t))
 }
 let last
 for(let j=0;j<=n;j++){
  const row=chord(2*j/n-1)
  if(j!==0){
   for(let k=0;k<row.length;k++){
    const i=(k+1)%row.length
    q.b.quad(last[k],last[i],row[i],row[k],k===1||k===13?cream:k===15?pipe:k===7?tint(color,.8):color,M.GLAZE)
   }
  }
  if(j===0||j===n)for(let k=1;k<row.length-1;k++)q.b.tri(row[0],row[k],row[k+1],color,M.METAL)
  last=row
 }
 for(let s of [-1,1]){
  q.pole(0,s*1.24,2.985,.78,.013,pipe,M.METAL)
  for(let t of [-1,1])q.beam([t*.285,3.109,s*1.24],[t*.027,2.687,s*1.24],.035,.056,0x473321,M.FABRIC)
  if(l===2)sign(q.sub(.367*s,.041,s<0?pi/2:-pi/2),0,2.804,0,.244,.07,keenMark())
 }
}
function insulator(q,v,teal,l){
 const c=teal?0x519688:0xc7a679
 const a=teal?0x8bd4c8:0xf8d891
 q.pole(0,0,v+.162,3.932-v-.162,.006,pipe,M.METAL,.006,5)
 q.pole(0,0,v+.153,.074,.034,pipe,M.METAL)
 q.pole(0,0,v+.054,.119,.085,c,M.GLAZE,.047,11)
 q.pole(0,0,v+.016,.045,.093,a,M.GLAZE,.079,11)
 q.pole(0,0,v,.031,.068,0xffca77,M.GLOW,.08,11)
 if(l===2){
  for(let j=0;j<3;j++)q.pole(0,0,v+.039+.046*j,.015,.092-.015*j,tint(a,1.04),M.GLAZE,.094-.015*j,12)
  q.pole(0,0,v-.017,.021,.038,0xffe79f,M.GLOW,.041,9)
 }
}
export function ceiling278(f,l){
 if(!l)return
 for(let i=0;i<7;i++){
  const d=1.028+2.472*i
  f.box(0,3.782,-d,11.964,.211,.187,0x423a34,M.METAL)
  tracklights(f,0,-d-.196,3.635,11.352,9,l,0x332d28)
 }
 for(let x of [-4.162,2.772]){
  f.pipe([x,3.452,-.513],[x,3.452,-16.811],.218,chrome,M.METAL,.217,14)
  for(let j=0;j<7;j++){
   let z=-1.662-j*2.269
   f.pipe([x,3.452,z],[x,3.452,z+.034],.225,0x766958,M.METAL,.226,14)
   if(j%3===1){
    f.box(x,3.245,z,.276,.111,.356,0x3a3634,M.METAL)
    for(let k=0;k<6;k++)f.box(x,3.183,z-.166+k*.065,.284,.021,.018,0x917e6c,M.METAL)
   }
  }
 }
 for(let [x,z,a,c] of [[-1.841,-5.173,.046,0xbd3e23],[.838,-5.234,-.028,0x285449]])hull(f.sub(x,z,a),c,l)
 const R=rng(1946),[x,d]=glassHook
 const q=f.sub(x,-d)
 // The large wooden cable reel sits flush with the underside of the roof.
 q.pole(0,0,3.612,.079,1.279,board,M.PLANK,1.281,24)
 q.pole(0,0,3.59,.096,.553,0x775333,M.PLANK,.553,16)
 for(let j=0;j<22;j++){
  let t=j*2.4,r=.333+.069*j
  insulator(q.sub(cos(t)*r,r*sin(t)),R.b(2.574,3.215),j%3===1,l)
 }
 for(let i=0;i<9;i++){
  const t=i/9*TAU
  q.pole(.482*cos(t),.482*sin(t),3.57,.022,.021,chrome,M.CHROME)
 }
}
export function recycled278(f,l){
 if(!l)return
 barrels.forEach(([x,d,a],k)=>barrelSeat(f.sub(x,-d,a),k,l))
 salvageTable(f.sub(-.102,-9.967),1.062,.46,.492,0,l)
 salvageTable(f.sub(.187,-11.627),1.651,.496,.941,1,l)
}
