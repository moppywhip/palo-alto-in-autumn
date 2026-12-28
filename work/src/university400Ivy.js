// Behind the new lettering the ivy is pruned into a pair of rectangular
// clearings. At eye height the flat cut surface breaks into vines, folded
// leaves and occasional runners reaching down onto the bare brick.
import {M,pi,sin,cos,ceil,min,max,rng,tint} from './palette.js'
import {unit} from './mesh.js'
import {clippedBed} from './understory.js'
import {hedge} from './university400Plan.js'

const tones=[0x5d7334,0x738541,0x426031,0x536731,0x38542b,0x647836,0x626d36,0x4a663b]
const dry=[0x93852e,0xad822b,0xa45324,0x945239]
const stems=[0x685534,0x797441,0x664a30,0x564733]
function folded(f,x,y,z,a,w,len,c,curve){
 const u=cos(a),v=sin(a)
 const pt=(X,Y,d)=>f.p(x+u*X*w+v*Y*len,y+v*X*w-u*Y*len,z+d)
 const tip=pt(0,1.03,curve),petiole=pt(0,.061,0)
 const fold=pt(-.036,.392,curve+.017)
 for(let s of [-1,1]){
  const top=pt(s*.53,.138,curve*.31),side=pt(s*.32,.577,curve+.003)
  const col=s<0?c:tint(c,.872)
  const n=unit(-f.u*s*.344-f.v,.31-f.v*s*.248,f.u)
  f.b.quad(petiole,top,side,fold,col,M.MATTE,n,null,[.659,.86,.922,.984])
  f.b.tri(side,fold,tip,tint(col,1.069),M.MATTE,n)
  f.b.tri(petiole,top,pt(s*.161,-.094,curve*.48),tint(col,.917),M.MATTE,n)
 }
}
function runner(f,x,y,z,R,reach,bronze){
 const drift=R.b(-.34,.33),leaves=ceil(reach/.073)+1,tone=R.pick(stems)
 const h=R.b(.7,1.7),c=R.pick(bronze?dry:tones)
 const pt=k=>[x+k*drift+sin(k*5.6+h)*.041,y-k*reach,z+.047*cos(k*3.71+h)]
 for(let j=0;j<leaves;j++){
  const a=pt(j/leaves),b=pt((j+1)/leaves)
  f.pipe(a,b,.004,tone,M.MATTE,.0032,3,false)
  let size=R.b(.069,.123)*(1-j*.237/leaves)
  folded(f,...a,(j%2?1:-1)*R.b(.448,1.202)+drift,size,R.b(.91,1.31)*size,
   tint(c,R.b(.81,1.16)),R.b(.033,.074))
 }
}
// Each cut uses exact x limits and individual top and bottom profiles.
// Adjacent patches share the placement function but have different twigs.
export function mat(f,l,seed,spans){
 let tile=0
 for(let [a,b,base,cap,hang=true] of spans){
  const R=rng(seed+tile++*.331),S=rng(seed+tile*.743)
  const n=ceil((b-a)/.353),w=(b-a)/n
  const value=(p,x)=>typeof p==='number'?p:p(x)
  const edge=x=>[value(base,x),value(cap,x),.121+.016*sin(x*3.128+seed)+.013*sin(x*6.147)]
  for(let i=0;i<n;i++){
   const u=a+i*w,v=u+w
   let [y,m,d]=edge(u),[t,H,D]=edge(v)
   if(y>=m&&t>=H)continue
   const shade=.956+.042*sin(u*3.431+seed)
   f.b.quad(f.p(u,y,d),f.p(v,t,D),f.p(v,H,D),f.p(u,m,d),tint(0x405330,shade),M.MOSS,
    unit(-f.v,.091,f.u),[u/1.825,y/1.825,v/1.825,H/1.825],[.763,.772,.967,.992])
   f.b.quad(f.p(u,y,-.017),f.p(v,t,-.017),f.p(v,t,D),f.p(u,y,d),0x344524,M.MOSS,[0,-1,0])
   f.b.quad(f.p(u,m,d),f.p(v,H,D),f.p(v,H,-.167),f.p(u,m,-.167),0x556d30,M.MOSS,[0,1,0])
   if(!i)f.sub(u,d/2-.049,pi/2).front(0,(y+m)*.5,0,d+.098,m-y,0x45582d,M.MOSS)
   if(i===n-1)f.sub(v,D/2-.055,-pi/2).front(0,(t+H)*.5,0,D+.11,H-t,0x45582d,M.MOSS)
   if(!l)continue
   const extent=(m+H-y-t)*.5,count=ceil(max(.09,extent)/(l===2?.283:.449))
   const scale=l===2?.594:.827
   for(let j=0;j<=count;j++){
    const x=u+R.b(.045,.951)*w,vary=j/count
    const margin=min(.108*scale/.413,(value(cap,x)-value(base,x))*.434)
    const h=value(base,x)+margin+(value(cap,x)-value(base,x)-2*margin)*vary+R.b(-.057,.064)
    const ang=f.a+R.b(-.311,.357),inc=R.b(.114,.615)
    const tone=tint(R.pick(tones),R.b(.908,1.129)*(1-.114*(1-vary)))
    const z=(d+D)*.5+R.b(.04,.116),width=R.b(.763,1.092)*scale
     *(!j||j===count?.839:1)
    f.b.spray(f.p(x,h,z),ang,R.b(-.313,.299),width,width*R.b(.812,1.154),
     R.b(-1.1,.934),tone,M.SHRUB,unit(-sin(ang),inc,cos(ang)),R.b(.852,1.074),(i+j)%2)
    if(l===2&&(j===0||j===count||R()<.112)){
     let a=ang+R.b(-.363,.379)
     f.b.spray(f.p(x-.025,h-.035,z+.028),a,R.b(-.34,.336),.278,.303,R.b(-.63,.69),
      tint(R.pick(tones),1.032),M.SHRUB,unit(-sin(a),.37,cos(a)))
    }
   }
   if(l===2&&hang&&y>.636&&y<4.491&&S()<.48){
    const x=u+S()*(v-u)
    runner(f,x,value(base,x)+.04,.154,S,min(y-.307,S.b(.093,.569)),S()<.079)
   }else if(l===2&&S()<.386){
    const x=u+S()*(v-u),bottom=value(base,x)
    const top=min(value(cap,x),3.071)
    if(top>bottom+.471)runner(f,x,S.b(bottom+.255,top),.229,S,.158,S()<.075)
   }
  }
 }
}
export const topLine=(height,phase)=>x=>height+.048*sin(x*2.7+phase)+.019*cos(x*7.48+phase)
// Short black steel edging, brick ends and leafy hedge lengths in front
// of the climbing wall. Their exact runs are shared with navigation.
export function beds(b,l){
 for(let [i,[frame,x,z,w,d,h,tone]] of hedge.entries()){
  const f=frame(b)
  f.box(x,.177,z,w,.085,d,0x55442f,M.SOIL,31)
  f.box(x,.184,z+d/2,w+.041,.126,.034,0x4d4b37,M.METAL,31)
  for(let j of [-1,1])f.box(x+j*w/2,.185,z,.044,.127,d+.017,0x695348,M.BRICK,31)
  clippedBed(f,x,z,w-.132,h,tone,l,d-.069,386.2+i,.189)
 }
}
