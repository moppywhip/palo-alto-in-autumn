// The Cowper Street end of the First Presbyterian sanctuary is set back
// under the ridge. Smaller gables cross it twice on the way to the garden.
import {unit} from './mesh.js'
import {M,pi,abs,hypot,max,min,tint} from './palette.js'
import {sign} from './atlas.js'

const brick=0xae5639,field=0xa84f35,roof=0x897a65,rafters=0x443531,
 brown=0x4b352c,wood=0x5e4739,bar=0x53453d,bronze=0x8d7b5c,
 dull=0x5a5552,board=M.PLANK
const x0=456.192,x1=494.017,z0=870.697,naveHeight=14.062
const crossX=468.604,porchX=487.791
const chancel=457.672,entrance=492.751,west=865.016,east=876.382
export const naveWall=[
 chancel,868.063,456.747,868.627,456.747,872.741,chancel,873.346,
 chancel,east,464.892,east,464.892,882.603,472.245,882.603,472.245,east,
 485.978,east,485.978,880.072,489.687,880.072,489.687,east,
 491.101,east,entrance,874.803,entrance,872.374,492.403,872.374,
 492.403,869.021,entrance,869.021,entrance,866.59,491.101,west,
 489.687,west,489.687,861.432,485.978,861.432,485.978,west,
 472.245,west,472.245,858.816,464.892,858.816,464.892,west,chancel,west
]

// Full length exposed edges, rake caps, redwood purlins and deep soffits.
// The brick top follows the 3DEP planes all the way up the gable.
export function steep(q,half,length,lo,peak,l,c=roof){
 const rise=peak-lo,H=hypot(half,rise)
 for(let d of [-1,1]){
  const x=d*half,n=unit(d*q.u*rise,half,d*q.v*rise)
  const p=(x,y,z)=>q.p(x,y,z)
  q.b.quad(p(x,lo,0),p(x,lo,-length),p(0,peak,-length),p(0,peak,0),c,M.ROOF,n,[0,0,length/3.47,H/3.387])
  q.b.quad(p(x,lo-.137,0),p(x,lo-.137,-length),p(0,peak-.137,-length),p(0,peak-.137,0),0x756253,board,n.map(a=>-a))
  q.box(x,lo-.077,-length/2,.107,.191,length+.055,rafters,board)
  if(l)q.box(x+d*.065,lo-.013,-length/2,.077,.056,length+.073,dull,M.METAL)
  for(let z of [-length,0]){
   let s=z===0?1:-1
   q.beam([x,lo-.038,z],[0,peak-.038,z],.185,.168,bar,board)
   if(l){
    q.beam([x,lo+.025,z+s*.061],[0,peak+.025,z+s*.061],.063,.082,0x6c6053,M.METAL)
    q.beam([x*.976,lo-.121,z-s*.501],[0,peak-.267,z-s*.501],.145,.112,rafters,board)
   }
  }
 }
 q.box(0,peak-.017,-length*.5,.152,.093,length+.077,wood,M.ROOF)
}

// A clipped field below a rake. No flat rectangle sticks through the roof.
function fill(f,x,X,y,Y,c,m,z=0,lower=.111){
 if(X-x<.016)return
 const s=m===M.BRICK?2.27:2.791
 const A=f.p(x,lower,z),B=f.p(X,lower,z),C=f.p(X,Y,z),D=f.p(x,y,z)
 const n=[-f.v,0,f.u]
 f.b.tri(A,B,C,c,m,n,[x/s,lower/s,X/s,lower/s,X/s,Y/s])
 f.b.tri(A,C,D,c,m,n,[x/s,lower/s,X/s,Y/s,x/s,y/s])
}
function fold(q,l,w,h,span,y=0){
 const top=x=>h-abs(x)*span-.272
 for(let d of [-1,1]){
  const left=d<0?-w:0,right=d<0?0:w
  fill(q,left,right,top(left),top(right),wood,board,y)
  q.beam([0,h-.351,y+.064],[w*d,top(w)-.075,y+.064],.126,.165,bar,board)
  if(l>1)for(let i=.164;i<w-.051;i+=.185){
   const u=d*i,hi=top(u)-.107
   q.front(u,(hi+.184)/2,y+.015,.012,hi-.184,darkWood)
  }
 }
}
const darkWood=0x402d22

// Full-height bronze glazing with a real depth difference between brick,
// mullions, stop and glass. The centre pair of doors has a finer grid.
function entranceGlass(q,l,h,w){
 const tall=x=>h-abs(x)*1.571-.307
 const mid=3.049,depth=.024
 for(let d of [-1,1]){
  const a=d<0?-w:0,b=d<0?0:w
  fill(q,a,b,tall(a),tall(b),0x344958,M.GLASS,depth,.178)
  q.beam([0,h-.339,depth+.032],[d*w,tall(w)-.052,depth+.032],.101,.164,bar,M.METAL)
 }
 const n=5
 for(let i=0;i<=n;i++){
  const x=(2*i/n-1)*w
  const y=tall(x)
  q.box(x,(y+mid)/2,depth+.068,.064,y-mid,.135,bar,M.METAL)
  if(l&&i!==0&&i!==n)q.box(x+.014,(y+mid)/2,depth+.143,.021,y-mid-.019,.019,bronze,M.METAL)
 }
 for(let y=mid;y<h-.54;y+=1.39){
  const width=min(w,(h-y-.36)/1.575)*2
  if(width>.161)q.box(0,y,depth+.081,width-.096,.064,.118,bar,M.METAL)
 }
 for(let x of [-w,-.927,0,.927,w]){
  const y=mid-.178
  q.box(x,(mid+.178)*.5,depth+.098,.081,y,.121,brown,board)
 }
 q.box(0,mid-.026,depth+.112,w*2,.136,.119,wood,board)
 q.box(0,.145,depth+.241,w*2+.171,.058,.642,0xbba78f,M.CONCRETE)
 if(!l)return
 for(let d of [-1,1]){
  for(let [x,W] of [[.463,.883],[(w+.927)/2,w-1.006]]){
   const u=d*x
   q.box(u,.294,depth+.137,W,.238,.062,brown,board)
   for(let y of [1.057,1.784,2.352])q.box(u,y,depth+.123,W,.049,.082,wood,board)
   q.box(u,1.366,depth+.151,.042,1.973,.079,wood,board)
  }
  for(let y of [1.075,1.433])q.pipe([d*.142,y,depth+.141],[d*.142,y,depth+.229],.017,bronze,M.METAL)
  q.pipe([d*.142,1.022,depth+.239],[d*.142,1.481,depth+.239],.019,bronze,M.METAL)
 }
}
function sanctuaryDoor(f,l){
 const q=f.sub(entrance,z0,-pi/2),w=1.677,run=4.107
 const top=x=>naveHeight-1.572*abs(x)-.241
 for(let d of [-1,1]){
  const a=d<0?-run:w,b=d<0?-w:run
  fill(q,a,b,top(a),top(b),brick,M.BRICK)
  const p=q.sub(d*w,-.181,d*pi/2)
  p.front(0,(top(w)+.11)/2,0,.38,top(w)-.11,0x854130,M.BRICK)
  // The returns splay back toward the transepts.
  const dx=entrance-491.101,dz=east-z0-run
  const r=q.sub(run*d,0,d<0?pi/4:-pi/4)
  const w1=hypot(dx,dz)
  fill(r,d<0?-w1:0,d<0?0:w1,d<0?top(run+dz):top(run),d<0?top(run):top(run+dz),field,M.BRICK)
  if(l)q.box(d*(w+.064),(top(w)+.065)/2,.044,.117,top(w)-.076,.099,tint(brick,.911),M.BRICK)
 }
 entranceGlass(q.sub(0,-.354),l,naveHeight,w)
 // The pair of banners is fixed to the brick cheeks flanking the glass.
 for(let [i,c] of [0xb85044,0xd59034,0xd8bf48,0x559749,0x4274a1,0x624e8a].entries())
  q.front(-2.964+i*.143,2.801,.094,.143,1.508,c,M.FABRIC)
 q.box(-2.609,3.6,.086,1.028,.039,.071,bar,M.METAL)
 q.box(2.839,2.983,.076,1.633,.476,.066,0xf0e6d8,M.FABRIC)
 if(l){
  sign(q,2.776,2.998,.118,1.29,.206,'ALL ARE WELCOME',0x39364a,'Sans',610,1)
  for(let j=0;j<2;j++)q.box(3.509,2.993+j*.026,.134,.105,.018,.027,0xbc7350,M.METAL)
 }
}


// Edge braces stand proud of the shaded glass. Two tension rods cross
// between the large timbers, visible in the approach from Lincoln.
export function ribbon(q,w,h,count,l,braced=false,start=.357){
 q.front(0,(start+h)/2,0,w,h-start,0x65706b,M.GLASS)
 q.front(0,(start+.076)/2,0,w,start-.076,brick,M.BRICK)
 q.box(0,start,.037,w,.081,.142,bar,M.METAL)
 q.box(0,h-.109,.027,w,.188,.151,bar,board)
 const dx=w/count
 for(let i=0;i<=count;i++){
  let x=(i-count*.5)*dx
  q.box(x,(start+h)/2,.046,.072,h-start,.151,bar,M.METAL)
  if(l)q.box(x+.027,(start+h)/2,.132,.014,h-start,.019,0x776651,M.METAL)
  if(l&&i<count&&dx>1.374)q.box(x+dx/2,(start+h)/2,.029,.046,h-start,.081,brown,M.METAL)
 }
 q.box(0,h-.613,.06,w,.046,.089,bar,M.METAL)
 if(!braced)return
 const bottom=.219
 for(let i=0;i<count;i++){
  const x=(i-count*.5)*dx
  q.beam([x,bottom,.173],[x+dx*.726,h-.096,.173],.183,.211,0x938574,board)
  if(!l)continue
  q.pipe([x+.112,h-.089,.297],[x+dx-.122,.324,.297],.017,bronze,M.METAL)
  q.box(x+.053,bottom,.21,.311,.339,.326,0x969085,M.CONCRETE)
  for(let y of [.409,h-.295]){
   let x1=x+(y-bottom)/(h-.096-bottom)*dx*.726
   q.pipe([x1,y,.224],[x1,y,.311],.029,iron,M.METAL)
  }
 }
}
const iron=0x413d35
function transept(f,l,d,chancelSide){
 const x=chancelSide?crossX:porchX,h=chancelSide?11.192:7.044
 const z=chancelSide?d<0?858.816:882.603:d<0?861.432:880.072
 const w=chancelSide?3.685:1.854
 const q=f.sub(x,z,d<0?pi:0)
 const depth=abs(z-z0)-5.683
 for(let s of [-1,1]){
  const left=s<0?-w:0,right=s<0?0:w
  fill(q,left,right,h-abs(left)*1.578-.24,h-abs(right)*1.578-.24,field,M.BRICK)
  const side=q.sub(s*w,-depth*.5,-s*pi*.5)
  const hi=h-1.572*w-.171
  side.front(0,(hi+.061)/2,0,depth,hi-.061,brick,M.BRICK)
  side.box(0,hi-.053,.022,depth+.027,.157,.12,bar,board)
  if(!chancelSide&&s===-d){
   const t=side.sub(0,.027)
   t.front(0,1.534,.01,depth-.194,2.795,0x57636c,M.GLASS)
   for(let k of [-1,1]){
    t.box((depth-.193)*k*.5,1.536,.068,.102,2.817,.111,brown,board)
    t.box(k*.231,1.511,.072,.049,2.819,.133,brown,board)
   }
  }
 }
 if(chancelSide){
  const top=x=>h-1.574*abs(x)-.351
  for(let s of [-1,1]){
   const a=s<0?-1.691:0,b=s<0?0:1.691
   fill(q,a,b,top(a),top(b),0x435366,M.GLASS,.014,.427)
   q.box(1.809*s,top(1.81)*.5,.121,.221,top(1.81),.413,tint(brick,.928),M.BRICK)
  }
  for(let j=-3;j<=3;j++){
   const x=j*.429,y=top(x)
   q.box(x,(y+.369)/2,.087,.082,y-.369,.164,brown,board)
   if(l)for(let k=1;k<=7;k++){
    let a=x-.206,b=x+.206
    const z=k*1.241+.318+(j%2)*.285
    if(z<top(max(abs(a),abs(b))))q.box(x,z,.072,.423,.054,.083,wood,board)
   }
  }
 }else{
  // The gabled hood of the smaller transept covers the low porch.
  const height=(a)=>h-abs(a)*1.57-.204
  for(let s of [-1,1]){
   let a=s<0?-2.53:0,b=s<0?0:2.53
   fill(q,a,b,height(a),height(b),bar,board,.239,2.671)
   q.box(1.813*s,1.42,.163,.163,2.807,.199,brown,board)
   q.box(.881*s,2.437,.219,1.741,.093,.233,brown,board)
  }
  q.front(0,1.415,.016,3.144,2.569,0x313236,M.GLASS)
  for(let i=-2;i<=2;i++)q.box(i*.77,1.421,.137,.088,2.574,.134,wood,board)
  if(l)for(let i of [-1,1]){
   q.box(i*.434,.314,.141,.78,.289,.105,wood,board)
   q.box(i*.138,1.189,.181,.029,.311,.087,bronze,M.METAL)
  }
 }
}
function flank(f,d,l){
 const z=d<0?west:east
 for(let [a,b] of [[chancel,464.92],[472.21,485.99],[489.63,491.154]]){
  const q=f.sub((a+b)/2,z,d<0?pi:0),w=b-a
  q.front(0,2.433,0,w,4.716,field,M.BRICK)
  if(a>471&&a<480){
   ribbon(q.sub(0,.035),w,2.878,6,l,true,.456)
   q.box(0,2.818,.474,w+.06,.273,1.05,brown,board)
  }
  q.box(0,2.82,1.459,w,.216,.178,bar,board)
  if(l){
   for(let i=.328;i<w-.14;i+=1.216)q.box(i-w*.5,2.792,.755,.123,.18,1.459,wood,board)
  }
 }
}
export function sanctuary(f,l){
 steep(f.sub(x1,z0,-pi/2),7.103,x1-x0,2.907,naveHeight,l)
 steep(f.sub(crossX,883.38),5.324,25.372,2.851,11.192,l)
 steep(f.sub(porchX,881.082),2.737,20.516,2.758,7.044,l)
 sanctuaryDoor(f,l)
 flank(f,-1,l);flank(f,1,l)
 for(let d of [-1,1]){
  transept(f,l,d,true)
  transept(f,l,d,false)
 }
 const q=f.sub(chancel,z0,pi/2)
 fold(q,l,5.688,naveHeight,1.57)
 const back=q.sub(0,.941)
 back.box(0,4.691,-.489,4.131,9.294,.956,brick,M.BRICK)
 for(let s of [-1,1]){
  const end=q.sub(s*2.047,.412,-s*pi/2)
  end.box(0,4.732,0,1.062,9.397,.141,brick,M.BRICK)
 }
 back.box(0,9.368,-.481,4.284,.113,1.243,0x685c50,M.METAL)
 if(l){
  // Warm light under the overhangs at both side doors.
  for(let d of [-1,1])for(let i=0;i<3;i++)f.ball(488.485-i*.694,2.69,z0+d*8.107,.108,0xffd39a,M.GLOW,.058,.112,8)
 }
}
