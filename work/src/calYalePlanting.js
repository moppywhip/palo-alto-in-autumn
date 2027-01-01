// The tall off-centre clump at College is visible above the signs.
// Its narrow leaves droop as they age. Keep the stem forks and crown
// outlines at all three distances, even in the shadow pass.
import {TAU,cos,sin,blend,rng,M,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {strapLeaves} from './straps.js'

function rosette(f,l,x,y,z,s,seed){
 const b=f.b,r=rng(seed)
 for(let i=0;i<86;i++){
  const a=2.39996*i+r.b(-.075,.075),u=cos(a),v=sin(a)
  const t=(i+r())/86
  const elevation=1.42-2.398*t+r.b(-.102,.102)
  const length=s*r.b(.69,1.051),width=length*r.b(.021,.046)
  const dry=t>.816&&r()<.643
  const c=tint(dry?0xb99050:blend(0x9fa940,0x41612e,t),r.b(.752,1.183))
  const curve=.11+t*t*.784,wave=r.b(-.166,.166)
  if(!l&&i%3||l===1&&i%2)continue
  const n=l===2?4:2
  let last
  for(let j=0;j<=n;j++){
   const k=j/n,theta=elevation-curve*k
   const reach=.063+length*k*cos(theta)
   const h=y+length*k*sin(theta)-t*.123
   const turn=wave*k*k,mid=x+u*reach-v*turn,d=z+v*reach+u*turn
   const w=width*(1-.969*k*k)
   const left=f.p(mid+v*w,h,d-u*w),right=f.p(mid-v*w,h,d+u*w)
   if(j)b.quad(last[0],last[1],right,left,tint(c,.541+.549*k),M.MATTE)
   last=[left,right]
  }
 }
}

function stems(f,l){
 const start=[-1.089,.289,-.324],base=[-.956,.924,-.337]
 f.pipe(start,base,.125,0x75624b,M.BARK,.103,9)
 const forks=[[-1.231,2.252,-.436,.874],[-.762,1.691,-.74,.688],
  [-.436,1.418,.101,.635],[-1.428,1.348,.092,.582]]
 for(let [i,[x,y,z,r]]of forks.entries()){
  const end=[x,y,z],t=i?.071:.09
  f.pipe(base,end,t,0x73583e,M.BARK,t*.695,l?8:5)
  if(l){
   for(let k=1;k<9;k++){
    const p=j=>base.map((value,n)=>value+(end[n]-value)*j)
    f.pipe(p(k/10),p(k/10+.028),t*(1.083-k*.031),0x967e59,M.BARK,t*(1.043-k*.031),8,false)
   }
  }
  rosette(f,l,x,y,z,r,1360+i)
 }
}

export function plantIsland(f,plan,l){
 const {seed,inner,crest}=plan
 const ground=d=>crest-(crest-.072)*d/inner
 const college=plan.arms.length===4
 if(college)stems(f,l)
 const clusters=college?24:15
 for(let i=0;i<clusters;i++){
  const r=rng(1248*seed+i)
  const a=i*2.39996,d=(inner-.347)*Math.sqrt((i+.377)/clusters)
  const x=d*cos(a),z=d*sin(a),h=ground(d)-.057
  const size=r.b(.339,.631),height=r.b(.366,.78)*(1-.489*d/inner)
  const c=r.pick([0x667135,0x547233,0x5b622d,0x38522c,0x56662c,0x627843])
  if(i%4===1&&l===2)strapLeaves(f,x,h,z,size*1.393,height*1.911,c,r)
  else bush(f,x,h,z,size,height,c,r,l)
 }
 if(!l)return
 // A band of river stones follows the concrete. Use the same positions
 // at both close distances, changing only the tessellation.
 const count=Math.round(TAU*(inner-.089)/.153)
 for(let j=0;j<count;j++){
  const r=rng(seed+414*j),a=(j+r.b(-.106,.106))*TAU/count
  const d=inner-r.b(.052,.113),q=f.sub(0,0,a)
  const c=r.pick([0xaf9c87,0xa1998a,0xb1a18b,0xabaaa0,0x928978,0xc2b799])
  q.ball(d,ground(d)+.015,0,r.b(.066,.096),c,M.PEBBLE,r.b(.061,.083),r.b(.074,.104),l===2?7:5)
 }
 for(let j=0;j<61;j++){
  const r=rng(seed+2831*j),a=j*TAU/61,d=inner-r.b(.168,.402)
  const x=cos(a)*d,z=sin(a)*d
  tuft(f,x,ground(d)-.019,z,r.b(.145,.386),r.b(.109,.303),r.pick([0x849143,0x977c3f,0x647331]),r)
  if(l===2&&j%3){
   const c=r.pick([0xb79e76,0xa18e78,0x998872])
   f.ball(x,ground(d),z,r.b(.038,.083),c,M.PEBBLE,.041,.052,5)
  }
 }
}
