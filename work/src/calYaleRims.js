// Sloping concrete skirts around the College Terrace traffic circles.
// Distances run from the outside edge inwards. Both the rendered surface
// and a bicycle wheel crossing the low shoulder use the same section.
import {ash} from './calAshPlan.js'
import {sin,cos,TAU,pi,M,tint,blend,rng} from './palette.js'

function rim(u,v,r,width,crest,seed,arms){
 const p=ash(null).sub(u,v)
 const profile=[[r,.009],[r-.039,.027],[r-width+.126,.086],
  [r-width+.063,.099],[r-width+.01,.10],[r-width,.072]]
 return {u,v,r,inner:r-width,crest,seed,arms,profile,
  extent:[p.x-r,p.z-r,p.x+r,p.z+r],
  grade(x,z){
   const d=Math.hypot(x-p.x,z-p.z)
   if(d>r)return null
   for(let i=1;i<profile.length;i++){
    const [a,y]=profile[i-1],[b,Y]=profile[i]
    if(d>=b)return y+(Y-y)*(a-d)/(a-b)
   }
   return .072+(crest-.072)*(1-d/(r-width))
  }
 }
}

export const yaleRims=[
 rim(-317.724,-200.767,3.289,.88,.399,13122,[0,pi/2,pi,-pi/2]),
 rim(-317.045,-100.393,2.566,.806,.298,13123,[0,pi,-pi/2])
]

export function drawRim(f,plan,l){
 const {profile,inner,crest,seed}=plan,b=f.b,r=rng(seed)
 const n=l?64:32,step=TAU/n
 const pt=(a,d,y)=>f.p(d*cos(a),y,d*sin(a))
 const joint=0x847f73
 let medium=0xc3c0b4
 for(let j=0;j<n;j++){
  const a=step*j,A=a+step
  if(j%(n/8)===0)medium=tint(0xd2cec0,r.b(.953,1.026))
  for(let i=1;i<profile.length;i++){
   const [d,y]=profile[i-1],[D,Y]=profile[i]
   const c=i===1?0x989487:i===2?medium:i===3?0xe3ded2:i===4?0xdad7cc:joint
   b.quad(pt(a,d,y),pt(a,D,Y),pt(A,D,Y),pt(A,d,y),c,M.AGGREGATE)
   if(l&&j%(n/8)===0&&i<5){
    // Compensate for the joint width along the flared band.
    b.quad(pt(a,d,y+.002),pt(a,D,Y+.002),pt(a+.014/D,D,Y+.002),pt(a+.014/d,d,y+.002),joint,M.CONCRETE)
   }
  }
  b.tri(f.p(0,crest,0),pt(A,inner,.072),pt(a,inner,.072),blend(0x765c40,0x443625,r.b(.12,.34)),M.SOIL)
 }
}
