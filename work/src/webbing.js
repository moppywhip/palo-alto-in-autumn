// Sweep a rounded, flat section along the centre of a belt. Each station
// specifies its outside face and the half width and depth of the padding.
// The outward vector lets the same strip twist from the side of the ribs
// across the chest and over the top of a shoulder.
import {normal,sub,dist} from './mesh.js'
import {sin,cos,TAU,abs,tint} from './palette.js'
import {curve,patch,lineOf,thread} from './tailor.js'

const round=v=>Math.sign(v)*Math.pow(abs(v),.534)
export function belt(b,guide,c,l,steps=54,border=0,stitches=0){
 let length=0
 const path=guide.map((p,i)=>{
  if(i)length+=dist(p,guide[i-1])
  return [length,...p]
 })
 const ring=t=>{
  const r=t*length
  const [x,y,z,a,h,d,w,p]=curve(path,r)
  const axis=sub(curve(path,r+.00066),curve(path,r-.00066))
  const u=normal([a,h,d],axis),v=normal(axis,u)
  return (side,out,raise=0)=>{
   const s=w*side,q=p*out+raise
   return [x+u[0]*s+v[0]*q,y+u[1]*s+v[1]*q,z+u[2]*s+v[2]*q]
  }
 }
 const rows=l===2?steps:Math.max(5,Math.ceil(steps*.358))
 const rings=lineOf(rows+1,ring)
 patch(b,l===2?20:10,rows,(u,t,i,j)=>{
  const s=sin(u*TAU),h=cos(u*TAU)
  const edge=border&&abs(s)>.846
  return [rings[j](round(s),round(h)),edge?border:c,77,.853+.138*h]
 })
 // Stitch into the rounded part of the pad. A short highlight at each
 // hole holds up better in motion than a full tube at this scale.
 if(stitches&&l===2)for(const d of [-1,1]){
  const count=Math.floor(length/.0076)
  for(let i=1;i<count-1;i++){
   const a=ring(i/count),z=ring((i+.574)/count)
   b.tube(a(d*.736,.917,.0004),z(d*.736,.917,.0004),.00067,.00067,stitches,77,4,false)
  }
 }
 return ring
}

export function harness(b,l){
 for(let s of [-1,1]){
  const pad=belt(b,[
   [-.169,1.052,s*.131,-.308,0,s,.016,.0058],
   [-.116,1.06,s*.159,-.24,0,s,.016,.0052],
   [-.043,1.074,s*.176,-.09,0,s,.015,.0042],
   [.021,1.099,s*.17,.248,0,s,.015,.0036],
   [.065,1.121,s*.153,.461,0,s,.015,.0041],
   [.083,1.147,s*.144,.658,0,s,.015,.0043],
   [.093,1.172,s*.137,.815,0,s,.016,.0057],
   [.103,1.198,s*.131,1,.017,s*.656,.024,.0093],
   [.111,1.247,s*.121,1,.055,s*.537,.028,.0104],
   [.119,1.304,s*.119,1,.177,s*.43,.03,.0116],
   [.11,1.36,s*.114,1,.325,s*.361,.031,.0121],
   [.079,1.41,s*.113,.723,1,s*.251,.031,.0121],
   [.022,1.437,s*.117,.151,1,s*.216,.0315,.0119],
   [-.028,1.435,s*.116,-.187,1,s*.264,.031,.0116],
   [-.074,1.418,s*.114,-1,.758,s*.391,.03,.0109],
   [-.115,1.388,s*.11,-1,.412,s*.401,.028,.0087],
   [-.156,1.337,s*.099,-1,.317,s*.389,.026,.0074]
  ],0x50352c,l,78,0x9d5f38,0xc28e5f)
  if(l===2){
   // A webbing slide and its folded return, just below the chest.
   const point=(t,h)=>pad(t)(h,1,.0022)
   const slide=[point(.33,-1.118),point(.33,1.118),point(.356,1.118),point(.356,-1.118)]
   thread(b,slide,.00283,0x332820,77,7,true)
   thread(b,[point(.343,-1.127),point(.343,1.127)],.00271,0x9c7952,17,8)
   patch(b,3,9,(u,t)=>[pad(.239+t*.1)(u*1.634-.817,1,.0025),tint(0x8e5132,.872+.128*t),77],false)
   for(let t of [.249,.258,.295]){
    const x=pad(t)
    thread(b,[x(-.889,1,.003),x(.889,1,.003)],.0013,0xbb7645,77,5)
   }
  }
 }
 // Flat leather loop, thickest at the rolled grip.
 belt(b,[
  [-.18,1.344,-.079,0,0,-1,.009,.003],
  [-.19,1.388,-.061,0,.156,-1,.009,.0038],
  [-.198,1.416,-.047,0,.754,-.75,.01,.005],
  [-.202,1.426,-.025,0,1,-.217,.01,.0062],
  [-.204,1.429,.001,0,1,0,.01,.0064],
  [-.202,1.427,.029,0,1,.211,.01,.0063],
  [-.198,1.419,.047,0,.717,.65,.01,.0054],
  [-.192,1.386,.061,0,.164,1,.009,.0038],
  [-.18,1.345,.08,0,0,1,.009,.003]
 ],0x603826,l,36,0x99603b,0xc48a5c)
}
