// One set of rolled slide profiles for both curved and straight chutes.
// The centreline also drives the collision outline in both parks.
import {M,sin,cos,smooth} from './palette.js'
const metal=0x504e47,teal=0x1b6551,chrome=0x97998b,deep=0x223630
const marine=[0x284f72,0x315d82,0x1c3655,0x426f93]
export const spruce=[0x265b43,0x2d704e,0x164136,0x438359]

export const exit=(t,turn)=>{
 if(!turn)return [0,.562+2.778*t,0]
 const a=2.203*t,r=1.203
 return [r*(cos(a)-1),.562+r*sin(a),a]
}
export function chute(q,l,H,turn,[blue,bed,navy,rim]=marine){
 const n=l===2?19:l?11:6
 const profile=[
  [-.376,.175],[-.368,.229],[-.323,.245],[-.291,.213],[-.258,.049],[-.218,.016],
  [.218,.016],[.258,.049],[.291,.213],[.323,.245],[.368,.229],[.376,.175],[.304,-.041],[-.304,-.041]
 ]
 const section=t=>{
  const [x,z,a]=exit(t,turn)
  const drop=H-(H-.263)*smooth(.036,.91,t)
  const flare=1+.143*smooth(.81,1,t)
  return profile.map(([u,v])=>q.p(x+flare*u*cos(a),drop+v,z+flare*u*sin(a)))
 }
 // Cap the two rolled walls separately. A triangle fan across all the
 // points would cover the open mouth of the slide.
 const cap=(rim,front)=>{
  const tri=(a,b,c)=>q.b.tri(rim[a],rim[front?b:c],rim[front?c:b],blue,M.PLA)
  for(let j=1;j<4;j++){
   tri(0,j+1,j)
   tri(11,11-j,10-j)
  }
  tri(0,13,4);tri(4,13,5);tri(11,7,12);tri(7,6,12)
  tri(13,12,6);tri(13,6,5)
 }
 let last=section(0)
 cap(last,false)
 for(let i=1;i<=n;i++){
  const next=section(i/n)
  for(let j=0;j<profile.length;j++){
   const k=(j+1)%profile.length
   const hue=j===5?bed:j>10?navy:j===1||j===9?rim:blue
   q.b.quad(last[j],next[j],next[k],last[k],hue,M.PLA)
  }
  last=next
 }
 cap(last,true)
 const [x,z]=exit(.902,turn)
 q.pole(x,z,0,.255,.058,metal,M.METAL)
 if(l)q.pole(x,z,0,.041,.101,metal,M.METAL)
}

export function swings(f,l,g,count,h){
 const gap=1.771,halfSpan=(count*gap+.598)*.5
 const iron=0x367366
 for(const s of [-1,1]){
  if(g)g.post(f,halfSpan*s,0,.084)
  else{
   f.pole(halfSpan*s,0,0,h,.066,iron,M.METAL)
   f.ball(halfSpan*s,h,0,.077,teal,M.METAL)
  }
 }
 if(!g)f.pipe([-halfSpan,h,0],[halfSpan,h,0],.062,iron,M.METAL)
 for(let i=0;i<count;i++){
  const q=f.sub((i-(count-1)/2)*gap,0)
  if(g){g.rect(q,0,0,.609,.233,.06);continue}
  const baby=h<2.5,y=baby?.631:.455
  for(const s of [-1,1]){
   q.pipe([s*.374,h,0],[s*.227,y+.082,0],.013,chrome,M.METAL,.012,6)
   for(let j=0;j<4;j++){
    const a=t=>[s*.234*t,y+.079*t*t,0]
    q.beam(a(j*.25),a((j+1)*.25),.031,.21,deep,M.PLA)
   }
   if(baby)q.box(s*.213,y+.172,0,.046,.218,.251,deep,M.PLA)
  }
  if(baby)for(const s of [-1,1])q.box(0,y+.245,s*.111,.423,.098,.038,deep,M.PLA)
  if(l>1)q.flat(0,-.009,0,.893,1.746,0x5e5a48,M.PLAY_MAT)
 }
}
