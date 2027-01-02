// From Churchill to the Stanford Avenue split. The pavement, curb cuts,
// poles and moving lanes use the same measured crossing coordinates.
import {Frame,segment} from './mesh.js'
import {M,pi} from './palette.js'
import {signalMast} from './calCamino.js'
import {bicycle} from './calCaminoPaint.js'
import {camino,crossings,hasEvergreen} from './evergreenPlan.js'

const chalk=0xe7e5d7,green=0x6ca551
function crossing(b,plan){
 for(const [x,z,X,Z,n] of plan.walks){
  const q=segment(b,x,z,X,Z),pitch=q.len/(2*n+1)
  for(const s of [-1,1])q.flat(0,.014,1.591*s,q.len,.26, chalk,M.WHITELINE)
  if(!n)continue
  const width=n<10?.407:pitch
  for(let i=0;i<n;i++)
   q.flat((i-(n-1)*.5)*pitch*2,.014,0,width,2.938,chalk,M.WHITELINE)
 }
 for(const bar of [...plan.bars,...plan.sideBars]){
  const q=segment(b,...bar)
  q.flat(0,.018,0,q.len,.311,chalk,M.WHITELINE)
 }
 // Short green conflict markings with narrow white borders, not a
 // solid painted ribbon through the junction.
 for(const [x,z,X,Z,w]of plan.cycles){
  const q=segment(b,x,z,X,Z),n=Math.floor(q.len/3.598)
  for(let i=0;i<n;i++){
   const a=(i-(n-1)*.5)*q.len/n
   q.flat(a,.011,0,1.179,w,green,M.WHITELINE)
   for(const d of [-1,1])q.flat(a,.013,d*w*.5,1.179,.143,chalk,M.WHITELINE)
  }
 }
}
function pole(b,[x,z,a,len,name,lit,across,y],l){
 signalMast(new Frame(b,x,z,a,y),len,name,lit,l,across)
}

// Project the divider and the bike-lane edge individually around the
// median and the turn pockets. Keep the phase of broken lines across
// road segments, even at a streaming boundary.
const rows=[...camino,[2142.27,-742.154,-727.442]]
function at(z,side,d){
 let j=1
 while(j<rows.length-1&&rows[j][0]<z)j++
 const a=rows[j-1],b=rows[j],i=side>0?1:2,m=(b[i]-a[i])/(b[0]-a[0])
 return [a[i]+(z-a[0])*m+d*side*Math.hypot(1,m),z]
}
const arrows=[[1596,1],[1611,-1],[1734,1],[1808,-1],[1968,1],[2059,1],[2130,-1]]
function lanes(b,[side,lo,hi],l){
 function stripe(v,end,d,w=.117,c=chalk){
  const q=segment(b,...at(v,side,d),...at(end,side,d))
  q.flat(0,.012,0,q.len,w,c,M.WHITELINE)
 }
 for(let z=lo;z<hi-.05;z+=9.144){
  const V=Math.min(z+9.144,hi)
  const end=Math.min(z+3.048,hi)
  for(const d of [-1.61,1.61])stripe(z,end,d)
  // Southbound beside the service road the verge is particularly
  // narrow. The bike buffer begins only after the through lanes spread.
  if(side<0&&z>1554||side>0&&z>1701)stripe(z,V,-4.803,.161)
  if(side>0&&z>1750||side<0&&z>1730){
   stripe(z,V,-5.608,.108)
   if(V-z>2.164){
    const q=segment(b,...at(z+1.022,side,-5.608),...at(z+2.012,side,-4.803))
    q.flat(0,.013,0,q.len,.123,chalk,M.WHITELINE)
   }
  }
  if(side>0&&(z>=1702&&z<1755||z>=2025&&z<2090)||
     side<0&&(z>=1792&&z<1862||z>=2123))stripe(z,V,4.82,.149)
 }
 if(l)for(const [z,s]of arrows){
  if(side!==s||z<lo||z>=hi)continue
  const [x]=at(z,side,-6.39),[X]=at(z+1,side,-6.39)
  const a=Math.atan2(1,X-x)+(side>0?pi*.5:-pi*.5)
  new Frame(b,x,z,a).flat(0,.022,0,1.094,3.246,chalk,M.SIGN,bicycle())
 }
}

export function evergreenJunctions(w,insert){
 if(!hasEvergreen(w.data))return
 const g=w.nav
 for(const plan of crossings){
  const [X,Z]=plan.walks[0]
  insert(X+15,Z+19,crossing,plan,34)
  for(const [i,row] of plan.masts.entries()){
   const [x,z,a,len,,light]=row
   g.disc(x,z,.232)
   insert(x,z,pole,[...row,i%2===0,g.height(x,z)],len+1.27)
   if(light){
    const q=new Frame(null,x,z,a).sub(-3.716,0)
    w.light.add(q.x,q.z,9.586,.619)
   }
  }
 }
 for(const side of [-1,1]){
  const ranges=side>0?[[1520,1753.61],[1789.19,2087.85],[2123.44,2141.23]]:
    [[1520,1764.12],[1796.11,2091.56],[2124.21,2140.24]]
  for(const [start,end] of ranges){
   for(let v=start;v<end;v+=45.72){
    const V=Math.min(v+45.72,end)
    insert(...at((v+V)*.5,side,0),lanes,[side,v,V],27)
   }
  }
 }
}
