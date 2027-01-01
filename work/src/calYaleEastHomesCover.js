// Weather cover tied beneath the rocker panels. The plan of each
// successive loop tightens around the bumper, belt, glass and roof.
// A darker return hem lets the wheel faces show underneath.
import {pi,TAU,cos,sin,M,tint} from './palette.js'
import {normal,sub} from './mesh.js'

const cloth=0xe2e1de,hem=0xbabbb5,aluminum=0xb4b3ab
// Half length, half width, offset, height, exponent, fold depth
const drape=[
 [2.118,.869,0,.182,.468,.026],
 [2.166,.911,.005,.245,.448,.039],
 [2.212,.929,.018,.382,.437,.036],
 [2.224,.935,.016,.554,.461,.017],
 [2.133,.918,.012,.717,.528,.011],
 [1.976,.843,-.048,.8,.532,.013],
 [1.509,.839,-.217,.885,.544,.018],
 [1.26,.781,-.214,1.102,.561,.011],
 [1.003,.706,-.279,1.352,.645,.007],
 [.717,.58,-.265,1.431,.72,.003],
 [.483,.409,-.274,1.473,.886,.001]
]
const curve=(a,n)=>Math.sign(a)*Math.pow(Math.abs(a),n)
function point(j,a){
 const [u,v,x,y,p,amp]=drape[j]
 const t=cos(a),s=sin(a)
 const A=x+u*curve(t,p)
 const pleat=amp*(.77*cos(a*27+.336*j)+.59*sin(a*16-.481*j))
 const wing=Math.exp(-((A-.621)**2)*18)*(j===6?.188:j===7?.165:j===5?.069:j===4?.022:0)
 const wheel=Math.exp(-((Math.abs(A)-1.361)**2)*3.8)
 const tuck=j<5?wheel*[.17,.14,.116,.097,.073][j]:0
 const dy=(j<4?wheel*(.122-.035*j)+pleat*.63:0)
 return [A+pleat*t,y+dy,v*curve(s,p)+(pleat+wing+tuck)*s]
}
function skin(q,l,cover){
 const b=q.b,n=l===2?88:l?48:22,h=drape.length
 const mesh=drape.map((_,j)=>Array.from({length:n},(_,i)=>q.p(...point(j,TAU*i/n))))
 const ix=b.vi
 b.space(n*h+1,n*(h-1)*6+n*3)
 for(let j=0;j<h;j++)for(let i=0;i<n;i++){
  const tang=sub(mesh[j][(i+1)%n],mesh[j][(i+n-1)%n])
  const rise=sub(mesh[Math.min(j+1,h-1)][i],mesh[Math.max(j-1,0)][i])
  const f=normal(rise,tang)
  const c=j?tint(cover,.955+.036*j/(h-1)):hem
  b.vert(mesh[j][i],f,c,M.FABRIC,i*3/n,j*.138)
  if(!j)continue
  const u=ix+j*n+i,v=ix+j*n+(i+1)%n
  b.idx(u-n,u,v)
  b.idx(u-n,v,v-n)
 }
 const k=b.vert(q.p(-.264,1.488,0),[0,1,0],cover,M.FABRIC,0,0)
 for(let i=0;i<n;i++)b.idx(k,k-n+(i+1)%n,k-n+i)
 if(!l)return
 for(let i=0;i<n;i++){
  q.pipe(point(0,TAU*i/n),point(0,TAU*(i+1)/n),.009,hem,M.FABRIC,.009,4,false)
 }
 // Running stitches over the side panels ahead of the mirror pockets.
 for(let a of [.842,pi-.842,pi+.842,TAU-.842]){
  const at=j=>{
   const [x,y,z]=point(j,a)
   return [x,y+.008,z*1.007]
  }
  for(let j=1;j<9;j++)q.pipe(at(j),at(j+1),.006,hem,M.FABRIC,.006,5,false)
 }
}
export function coveredCar(f,l,g){
 return drapedSedan(f.sub(-312.791,-248.964,-pi/2+.011),l,g)
}
export function drapedSedan(q,l,g,cover=cloth){
 if(g){g.rect(q,0,0,4.247,1.739,.089);return}
 q.box(0,.338,0,3.263,.265,1.308,0x25252a,M.MATTE,47)
 for(let i of [-1,1])for(let j of [-1,1]){
  const t=q.sub(1.362*i,.679*j,j<0?pi:0,.311)
  const c=0x302f30
  t.pipe([0,0,-.051],[0,0,.134],.315,c,M.MATTE,.302,l===2?18:12)
  t.disk(0,0,.145,.196,.196,aluminum,M.METAL,l===2?18:12)
  if(l){
   t.disk(0,0,.148,.168,.168,0x4d4c4d,M.IRON,14)
   t.disk(0,0,.155,.054,.054,aluminum,M.METAL,11)
   for(let i=0;i<5;i++){
    const a=i*TAU/5
    t.beam([cos(a)*.028,sin(a)*.028,.155],[cos(a)*.169,sin(a)*.169,.154],.031,.016,aluminum,M.METAL)
   }
  }
 }
 skin(q,l,cover)
}
