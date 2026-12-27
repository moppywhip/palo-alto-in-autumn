// The public walk between 534 and 536 Emerson. See references/bellsBooks.md.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,hex,TAU} from './palette.js'
import {pic,sign} from './atlas.js'

const black=0x252c30,brass=0xbb9250
function courses(){
 return pic('bells-cinder-block',414,414,(c,w,h)=>{
  const r=rng(6125)
  c.fillStyle='#6b635b';c.fillRect(0,0,w,h)
  for(let j=0;j<20;j++)for(let i=-1;i<10;i++){
   const x=(i+.5*(j%2))*41.4,y=j*20.7
   c.fillStyle=hex(tint(0xe3e1dc,r.b(.897,1.08)))
   c.fillRect(x+1.22,y+.97,40.35,19.73)
   c.fillStyle='#ffffff67';c.fillRect(x+.9,y+1,40.2,1.45)
   c.fillStyle='#26242442';c.fillRect(x+1.23,y+19.55,40.1,.95)
  }
  for(let i=0;i<4223;i++){
   c.fillStyle=i%3===1?'#63534436':'#ffffff5b'
   c.fillRect(r()*w,r()*h,r.b(.58,2.9),r.b(.52,2.23))
  }
 })
}
// An original botanical drawing of Western leatherwood. A cluster forms
// at a twig tip where the leaves are just opening. Each yellow calyx has
// a short folded rim and filament-thin stamens.
function sprig(i){
 return pic('bells-dirca-'+i,575,654,c=>{
  const r=rng(2452+i)
  function line(points,col,width){
   c.beginPath()
   c.moveTo(points[0],points[1])
   for(let j=2;j<points.length;j+=6)c.bezierCurveTo(...points.slice(j,j+6))
   c.strokeStyle=col;c.lineWidth=width;c.stroke()
  }
  function leaf(a,w,h){
   c.save()
   c.rotate(a)
   const g=c.createLinearGradient(-w,-h*.23,w,-h*.74)
   g.addColorStop(0,'#24392e')
   g.addColorStop(.24,'#77a04f')
   g.addColorStop(.55,'#c1d65e')
   g.addColorStop(.68,'#80a740')
   g.addColorStop(1,'#e8e580')
   c.beginPath();c.moveTo(0,0)
   c.bezierCurveTo(-w*1.5,-h*.34,-w*.81,-h*.89,w*.28,-h)
   c.bezierCurveTo(w*.39,-h*.697,w*1.15,-h*.43,0,0)
   c.fillStyle=g;c.fill();c.strokeStyle='#cad995';c.lineWidth=2;c.stroke()
   c.save();c.clip()
   for(let j=0;j<5;j++)for(let s of [-1,1]){
    let y=-h*(.09+.141*j)
    line([0,y,.61*w*s,y-h*.09,.36*w*s,y-h*.17,w*s,y-h*.193],'#f6f2ad99',1.63)
   }
   c.restore()
   line([0,2,w*.13,-h*.389,-w*.23,-h*.651,w*.28,-h],'#e9e3a6',3.42)
   c.restore()
  }
  function flower(ang,h,w){
   c.save();c.rotate(ang)
   c.beginPath();c.moveTo(-8,0)
   c.bezierCurveTo(16,h*.237,-w,h*.313,-w,h*.78)
   c.bezierCurveTo(-w,h*1.07,-w*.55,h*1.039,-.42*w,h*.925)
   c.bezierCurveTo(.031*w,h*1.071,.25*w,h,.53*w,h*.935)
   c.bezierCurveTo(w,h*1.043,w*.98,h*.978,w,h*.774)
   c.bezierCurveTo(w,h*.526,28,h*.18,12,-1)
   c.closePath()
   let g=c.createLinearGradient(-w,37,w,h*.23)
   g.addColorStop(0,'#8b5321');g.addColorStop(.238,'#dda51a')
   g.addColorStop(.421,'#fff073');g.addColorStop(.694,'#f7b51b');g.addColorStop(1,'#ffde51')
   c.fillStyle=g;c.fill()
   c.strokeStyle='#da9826';c.lineWidth=2;c.stroke()
   for(let j=-2;j<=2;j++){
    let x=j*w*.258,u=x+r.b(-23,31),v=h+r.b(57,122)
    line([x,h*.95,x-9,h+33,u+17,v-26,u,v],'#ffefb3',1.9)
    c.fillStyle='#e7ad37';c.beginPath();c.ellipse(u,v,2.88,8,r.b(-.83,.21),0,TAU);c.fill()
   }
   line([-9,h*.123,18,h*.46,-w*.41,h*.37,-w*.337,h*.925],'#fff374a8',2)
   c.restore()
  }
  c.save()
  c.translate(287,277)
  leaf(-1.191,.37*100,r.b(128,218))
  leaf(.956,49,r.b(171,244))
  leaf(r.b(-.248,.45),54,r.b(175,261))
  for(let j=0;j<2+i%2;j++)flower(-.473+j*.438+r.b(-.047,.064),r.b(141,208),r.b(29,39))
  leaf(-2.029,25,r.b(96,124))
  c.restore()
 })
}
function westernLeatherwood(f,l){
 // Branches fan toward the open ends of the passage.
 const joint=(x,y,t)=>f.p(-x,y,.029+t)
 function stem(x,y,X,Y,d,v,u){
  let ax=x,ay=y
  for(let i=1;i<=21;i++){
   const t=i/21
   let c=x+(X-x)*t,h=y+(Y-y)*t+d*t*(1-t)
   const w=(v+(u-v)*t)
   for(let [k,o,s,col]of [[1,0,0,0x795132],[.26,.27,.004,0xa37036],[.14,.68,.006,0xdeb874]]){
    f.b.quad(joint(ax,ay+(o-k)*w,s),joint(c,h+(o-k)*w,s),joint(c,h+(o+k)*w,s),joint(ax,ay+(o+k)*w,s),col,M.STUCCO)
   }
   ax=c;ay=h
  }
 }
 stem(19.7,.128,14.37,2.527,2.396,.087,.046)
 stem(14.37,2.527,4.246,2.423,-2.452,.046,.035)
 stem(4.246,2.423,.24,1.337,-1.337,.035,.018)
 stem(15.934,2.236,24.87,2.632,-2.269,.064,.027)
 stem(24.87,2.632,29.731,1.36,-1.828,.027,.014)
 stem(10.24,1.814,8.564,2.878,-1.003,.023,.008)
 stem(20.47,1.85,22.17,1.38,.193,.019,.007)
 // Depth differs slightly between the buds and those in the foreground.
 for(let [d,y,r,i]of [[1.267,1.348,1.062,1],[4.246,2.423,2.169,3],[8.564,2.878,1.33,0],[10.24,1.855,1.722,2],[14.37,2.527,1.898,1],[17.282,1.882,1.043,3],[22.17,1.38,1.402,0],[24.87,2.632,1.422,2],[26.796,1.754,1.518,3],[29.597,1.322,1.178,0]]){
  let v=sprig(i)
  if(i%2===1)v=[v[2],v[1],v[0],v[3]]
  f.front(-d,y-r*.086,.046,r,r*1.137,0xf9f1e3,M.SIGN,v)
 }
}
export function bellAlley(b,l){
 const n=new Frame(b,-9.329,77.192),S=new Frame(b,-9.505,79.86,pi)
 const panels=courses(),w=30.889
 n.front(-w/2,3.19,-.014,w,6.38,0xb09577,M.STUCCO)
 for(let j=0;j<8;j++){
  const x=-(.5+j)*w/8
  n.front(x,1.899,.003,w/8,3.76,black,M.SIGN,panels)
  let v=[panels[0],panels[1],panels[2],panels[1]+.663*(panels[3]-panels[1])]
  n.front(x,5.07,.002,w/8,2.594,0xc8ab7b,M.SIGN,v)
 }
 n.box(-w/2,3.746,.03,w,.173,.129,0x393c3e,M.CONCRETE)
 n.box(-w/2,6.334,.015,w,.191,.237,0x645849,M.STONE)
 S.front(15.38,3.267,-.02,30.76,6.55,0x9c967f,M.STUCCO)
 S.box(15.38,6.485,0,30.76,.18,.26,0x53564e,M.STONE)
 n.box(-15.49,.082,1.334,31.24,.099,2.68,0xada99b,M.CONCRETE,31)
 if(!l)return
 westernLeatherwood(n,l)
 for(let d of [2.113,7.208,12.903,18.23,23.221,28.753]){
  n.flat(-d,.135,1.346,.012,2.682,0x6d6758)
  S.box(d,3.266,.002,.343,6.518,.119,0x8d8879,M.STUCCO)
  S.box(d,5.858,.074,.438,.254,.115,0xb5ac99,M.CONCRETE)
 }
 for(let d of [5.152,13.882,21.288,27.205]){
  let m=S.sub(d,0)
  m.box(0,3.032,.063,.389,.263,.136,0x5b5b52,M.METAL)
  m.box(0,2.965,.126,.328,.134,.154,0xf9ce8b,M.GLOW)
 }
 for(let d of [4.3,11.849,21.387,26.262]){
  let p=n.sub(-d,.087)
  p.pole(0,0,1.708,4.527,.026,black,M.METAL)
  p.pipe([0,1.727,0],[.734,1.727,0],.023,black,M.METAL)
  for(let y of [1.732,2.732,3.596]){
   p.box(.144,y,0,.354,.047,.063,black,M.METAL)
   p.disk(.314,y,.042,.041,.041,0x383838,M.METAL,8)
  }
 }
 for(let y of [3.237,3.312,4.278]){
  n.pipe([-30.87,y,.073],[0,y,.073],.012,black,M.METAL)
  S.pipe([.06,y+.371,.073],[30.72,y+.371,.073],.014,0x776e5a,M.METAL)
 }
 S.front(15.339,.454,.012,30.69,.647,0x48534b,M.STUCCO)
 let p=S.sub(26.564,.033)
 p.box(0,1.289,.022,1.295,2.294,.078,0x464c41,M.METAL)
 p.front(0,1.281,.068,1.21,2.189,0x344942,M.METAL)
 p.box(.43,1.131,.094,.047,.347,.079,brass,M.METAL)
 sign(p,0,1.973,.073,.295,.122,'536',0xede1c5,'Fraunces',530,6)
}

