import {M,rng,tint,round} from './palette.js'

// Two-high cream lockers on plinths. Draw only a single set of panels
// in the distance, with the stamped vents and catches close to the walk.
export function lockers(q,w,l,col=0xe6ddca,h=1.857){
 const d=.457
 q.box(0,h*.5+.156,0,w,h,d,0xb5a895,M.METAL)
 q.box(0,h+.156,0,w+.018,.042,d+.043,tint(col,.889),M.METAL)
 q.box(0,.19,.017,w-.011,.113,d+.049,0x887968,M.STONE)
 if(!l)return
 const m=round(w/.337),a=(w-.036)/m,b=(h-.107)/2
 const r=rng(q.x+q.z*1.351)
 for(let j=0;j<m;j++){
  const x=a*(j+.5-.5*m)
  for(let i=0;i<2;i++){
   const y=b*(i+.5)+.23
   q.front(x,y,.232,a-.011,b-.018,tint(col,r.b(.938,1.039)),M.METAL)
   const u=x+.287*a
   q.front(u,y,.237,.046,.137,0x484745,M.METAL)
   if(l<2)continue
   q.box(u,y-.034,.249,.035,.018,.031,0xbbaf95,M.METAL,31)
   q.front(u,y+.034,.243,.028,.028,0x9e9177,M.CHROME)
   for(let k of [-1,0,1]){
    q.front(x,y+b*.36+k*.026,.235,a*.42,.007,0x8d8479,M.METAL)
    q.front(x-a*.446,y+k*.291,.238,.02,.068,0xbaafa0,M.METAL)
   }
  }
 }
}

