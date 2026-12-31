// The raised patio at 220 steps down twice. Count the treads from the
// water, then the open metal stair between the maples at the rear door.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {treeFern} from './sitePlants.js'
import {flight} from './siteSteps.js'
import {bush,tuft,pots} from './garden.js'
import {clippedBed,smallTree} from './understory.js'
import {chair} from './props.js'
import {pavementWord} from './macArthurPaving.js'

export const first=2.16
const low=.182,upper=.829,topZ=-522.492,bottomZ=-521.084
const wall=0xc4b796,stone=0xbaad97,buff=0xdacfb9,tile=0x355861
const frame=0x405050,chrome=0xc4c8bc,brick=0xa05e47
const poolX=74.776,poolZ=-515.374,length=11.521,width=5.493
const pool=b=>new Frame(b,poolX,poolZ)
const south=-510.169
export const poolLanding=flight(70.62,-526.038,0,1.891,.179,8,.304,upper,first)
const beds=[[64.435,67.864],[73.112,77.849],[78.203,81.365]]
const gap=poolLanding.w*.5
const rails=[[1,1],[-1,-1]]

function edge(f,w,l){
 f.box(0,.148,0,w,.153,.299,buff,M.TRAVERTINE,31)
 f.front(0,.166,.152,w-.318,.079,tile,M.MATTE)
 if(!l)return
 const n=Math.round(w/.583)
 for(let i=1;i<n;i++)f.flat(w*(i/n-.5),.226,0,.009,.293,0x8d816c,M.STONE)
}

function rail(f){
 f.pole(0,0,low,.889,.024,chrome,M.CHROME)
 f.pole(0,0,low,.039,.074,chrome,M.CHROME,.064,9)
 for(let i=0;i<9;i++){
  const p=j=>[0,low+.889+.352*sin(j*pi/9),.352-.352*cos(j*pi/9)]
  f.pipe(p(i),p(i+1),.023,chrome,M.CHROME)
 }
 f.pole(0,.704,.144,.932,.024,chrome,M.CHROME)
}

function poolEdge(b,l){
 const q=pool(b)
 // Rectangular swimming water. U measures metres east from the tile
 // stripe at 64. V is metres across the width, centred on the pool.
 const u=64+1.743
 q.flat(0,.142,0,length,width,0x32bcae,M.MILLPOND,[u-length/2,width/2,u+length/2,-width/2])
 for(let s of [-1,1]){
  edge(q.sub(length*s/2,0,pi/2*s),width+.307,l)
  edge(q.sub(0,width*s/2,s<0?0:pi),length-.31,l)
 }
 if(!l)return
 for(const [a,d]of rails){
  const f=q.sub((length/2-.97)*a,(width/2+.43)*d,d>0?pi:0)
  for(const x of [-.334,.334])rail(f.sub(x,0))
  f.box(0,.189,.684,.689,.026,.131,chrome,M.CHROME,31)
 }
 for(let x of [-4.141,.594,4.172]){
  const k=q.sub(x,width/2+.297)
  k.flat(0,low+.006,0,.505,.24,0xebe5d6,M.TILE)
  pavementWord(k,x<0?'3 FT':'8 FT',.369,.144,low+.008,0x27383e)
 }
}

function lounge(f,l){
 const c=0x9c997c,k=0x313636
 f.box(0,.284,.258,.716,.063,1.487,c,M.FABRIC)
 f.beam([0,.302,-.471],[0,.78,-1.015],.066,.717,c,M.FABRIC)
 for(const x of [-.358,.358]){
  f.pipe([x,.283,-.472],[x,.798,-1.041],.026,k,M.METAL)
  f.pipe([x,.259,-.869],[x,.259,.998],.034,k,M.METAL)
  if(!l){
   for(const z of [-.71,.71])f.box(x,.141,z,.046,.252,.063,k,M.METAL,13)
   continue
  }
  for(const z of [-.64,.697]){
   f.pipe([x,.011,z-.122],[x,.263,z+.069],.026,k,M.METAL)
   f.pipe([x,.011,z-.122],[x,.011,z+.262],.026,k,M.METAL)
  }
 }
 if(l===2)for(let i=0;i<19;i++)f.flat(0,.317,-.399+i*.073,.681,.006,tint(c,.731),M.FABRIC)
}

const seats=[[65.321,-514.123,-1.337],[65.79,-515.426,-1.23],
 [75.411,-520.441,.07],[77.227,-520.394,-.144]]
const bath=[60.024,-516.842]
function patio(f,l){
 for(let [x,z,a]of seats)lounge(f.sub(x,z,a,low),l)
 // Cast basin, round foot, narrow stem, and a shallow concave bowl.
 const q=f.sub(...bath,0,low)
 const stone=0xb6a890
 for(let [y,h,a,d]of [[0,.106,.293,.238],[.106,.077,.238,.132],[.183,.494,.114,.079],
   [.677,.073,.082,.148],[.75,.093,.154,.36],[.843,.037,.36,.353]]){
  q.pole(0,0,y,h,a,stone,M.TRAVERTINE,d,l?24:12)
 }
 q.pole(0,0,.877,.008,.305,0x759093,M.MILLPOND,.299,l?16:9)
 if(!l)return
 f.flat(bath[0],.186,-515.048,.128,3.586,brick,M.BRICKWALK)
 f.flat(60.937,.186,bath[1],5.832,.128,brick,M.BRICKWALK)
 for(const s of [-1,1]){
  const k=f.sub(59.829,-516.899+s*1.571,s<0?-1.156:-2.116,low)
  chair(k,l,0x929a88,frame)
  k.box(0,.507,.015,.437,.101,.432,0xd2c7aa,M.FABRIC)
  k.box(0,.718,-.135,.405,.362,.091,0xc0b991,M.FABRIC)
  if(l===2)for(let j=0;j<5;j++){
   const y=.552+.07*j
   for(let i=-2;i<2;i++){
    const v=i%2===0?.049:0
    k.beam([i*.1,y+v,-.083],[(i+1)*.1,y+.049-v,-.083],.018,.011,0x748c84,M.FABRIC)
   }
  }
  pots(f,59.673,-516.85+.728*s,rng(81+s),l,.716,0,low)
 }
}

function splitFlight(f){
 const step=(upper-low)/4,tread=(bottomZ-topZ)/4
 const a=69.111,b=81.945,w=b-a
 for(let j=0;j<4;j++){
  const z=topZ+tread*j,y=upper-step*j
  f.box((a+b)/2,(y+.087)/2,z+tread/2,w,y-.087,tread-.003,stone,M.AGGREGATE,31)
  f.box((a+b)/2,y-.026,z+tread,w,.047,.033,buff,M.STONE)
 }
 for(let [x,W]of [[68.47,1.289],[74.611,.863],[80.232,.733],[82.367,.871]]){
  f.box(x,(upper+.111)*.5,(bottomZ+topZ)*.5,W,upper-.084,bottomZ-topZ+.056,wall,M.STUCCO)
  f.box(x,upper+.038,(bottomZ+topZ)*.5,W+.03,.044,bottomZ-topZ+.089,buff,M.STONE)
 }
}
function planting(b,l){
 const f=new Frame(b)
 for(const [x,w,z,d]of [[58.364,.101,-524.411,3.851],[82.796,.101,-524.411,3.851],[63.131,10.016,topZ,.12]]){
  f.box(x,upper-.059,z,w,.409,d,wall,M.STUCCO)
  if(l)f.box(x,upper+.165,z,w+.031,.044,d+.033,buff,M.TRAVERTINE)
 }
 const r=rng(8432)
 treeFern(f.sub(58.689,-516.917,.382,low),l,5481)
 for(let i=0;i<14;i++){
  const k=rng(874+i*83)
  const x=k.b(58.088,59.796),z=k.b(-519.55,-514.196)
  bush(f,x,.186,z,k.b(.281,.478),k.b(.254,.608),k.pick([0x69792d,0x89902f,0x556829]),k,l)
  if(l)tuft(f,x,.162,z,.457,.513,0x9eac43,k)
 }
 for(let [a,c]of beds){
  const w=c-a,u=(a+c)/2,z=-524.413
  f.box(u,upper+.068,z,w,.448,3.337,wall,M.STUCCO,31)
  f.flat(u,upper+.298,z,w-.267,3.086,0x6e5039,M.SOIL)
  for(let i=0;i<10;i++){
   const x=r.b(a+.421,c-.414),s=z+r.b(-1.04,1.04)
   bush(f,x,1.023,s,.756,r.b(.537,1.471),r.pick([0x64662d,0x6e7029,0x3f5826,0x815939]),rng(89*i+a),l)
  }
 }
 if(b.growth){
  smallTree(f.sub(0,0,0,.322),66.243,-519.215,2.849,1.843,0xc97523,137,0,false)
  smallTree(f.sub(0,0,0,.872),79.515,-524.408,2.833,1.711,0xa35025,819,0,false)
 }
 for(let j=0;j<21;j++){
  const x=r.b(56.147,58.317),z=r.b(-524.01,-512.04)
  bush(f,x,.137,z,r.b(.784,1.631),r.b(1.111,2.43),r.pick([0x516337,0x68702a,0x597333]),rng(3*j+1),l)
  if(l)tuft(f,x+1.173,.181,z,.893,.862,0x778c35,rng(j*34))
 }
 f.box(66.138,.323,-519.202,3.119,.568,2.561,wall,M.STUCCO,31)
 f.flat(66.138,.616,-519.202,2.811,2.293,0x6d4c34,M.SOIL)
 for(let j=0;j<9;j++)bush(f,r.b(65.001,66.995),.586,r.b(-520.19,-518.31),.491,r.b(.52,1.146),0x5e6a2e,rng(173*j),l)
 clippedBed(f,70.334,south,28.341,2.469,0x415328,l,.874,8196,.119)
 clippedBed(f.sub(84.551,-516.562,pi/2),0,0,11.961,1.951,0x4a5931,l,.77,7248,.119)
}

export function poolTerrace(b,_,l){
 const f=new Frame(b)
 const layout=[57.013,-526.328,84.487,-526.328,84.487,south,57.013,south]
 const water=[poolX-length/2,poolZ-width/2,poolX+length/2,poolZ-width/2,poolX+length/2,poolZ+width/2,poolX-length/2,poolZ+width/2]
 b.poly([layout,water],low,stone,M.AGGREGATE)
 f.box(70.552,.453,-524.395,24.438,.751,3.813,0xb2a389,M.AGGREGATE,31)
 splitFlight(f)
 poolLanding.draw(b,l,0x696960,0x3e4641)
 poolEdge(b,l)
 patio(f,l)
 planting(b,l)
}

export function poolWalls(g){
 const f=new Frame(null)
 poolLanding.walls(g)
 g.rect(f,poolX,poolZ,length+.22,width+.219,.038)
 for(const [a,d]of rails)g.rect(pool(null),a*(length/2-.97),d*(width/2+.43),.692,.089,.067)
 for(const [x,z,a]of seats)g.rect(new Frame(null,x,z,a),0,0,.742,2.028,.039)
 for(const z of [-518.462,-515.327])g.rect(f,59.794,z,.678,.694,.037)
 g.disc(...bath,.345)
 g.disc(58.689,-516.917,.139)
 g.rect(f,66.138,-519.202,3.119,2.561,.034)
 for(const [a,b]of beds)g.rect(f,(a+b)*.5,-524.413,b-a,3.337,.053)
 for(const [x,w]of [[68.47,1.289],[74.611,.863],[80.232,.733],[82.367,.871]])g.rect(f,x,(bottomZ+topZ)/2,w,bottomZ-topZ,.067)
 // The landing meets the only opening in the lowest balcony.
 for(const s of [-1,1]){
  const near=poolLanding.x+s*gap,end=70.292+s*12.718
  g.rect(f,(near+end)*.5,-526.092,Math.abs(end-near),.057,.039)
  for(let x of [end,70.292+s*6.843])g.rect(f,x,-528.267,.142,4.425,.037)
 }
 g.rect(f,70.607,-530.327,2.312,.128,.053)
 for(let s of [-1,1])g.rect(f,70.292+s*3.966,-530.347,3.34,.103,.045)
 g.rect(f,63.131,topZ,10.016,.119,.059)
 for(const x of [58.364,82.796])g.rect(f,x,-524.411,.114,3.851,.053)
 g.rect(f,70.331,south,28.312,.808,.06)
 g.rect(f,84.551,-516.562,.787,11.961,.06)
}
export function poolGrade(x,z){
 if(z< -526.035&&x>57.524&&x<83.056)return first
 const h=poolLanding.grade(x,z)
 if(h!=null)return h
 if(x>=58.331&&x<=82.771&&z>=-526.301&&z<=topZ)return upper
 if(x>=69.111&&x<=81.945&&z>=topZ&&z<bottomZ)return upper-(upper-low)/4*Math.floor((z-topZ)*4/(bottomZ-topZ))
 return z<=south&&z>=-526.328&&x>=57.013&&x<=84.487?low:null
}
