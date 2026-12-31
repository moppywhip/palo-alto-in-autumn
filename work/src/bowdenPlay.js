// Two small play towers, drawn from the proposed arrangements and
// the as-built survey. Local +z runs down each slide. Sweep the actual
// channel cross-section along the run, including its rolled edges.
import {M,pi,TAU,cos,sin,atan2,hypot,smooth,tint} from './palette.js'
import {pad} from './bowdenPlan.js'

const blue=0x284f72,navy=0x1c3655,sun=0xeac03c,amber=0xdb982d
const grass=0x718e2a,pine=0x246545,patina=0x436734,steel=0xb1afa0
const metal=0x504e47,brown=0x604535,dark=0x533a31,iron=0x232b2c
function rod(f,n,p,r,c,k=6){
 let a=p(0)
 for(let i=1;i<=n;i++){
  const b=p(i/n)
  f.pipe(a,b,r,c,M.METAL,r,k,false)
  a=b
 }
}
const line=(g,q,x,z,X,Z,r)=>{
 const [a,,b]=q.p(x,0,z),[c,,d]=q.p(X,0,Z)
 g.wall(a,b,c,d,r)
}
const exit=(t,turn)=>{
 if(!turn)return [0,.562+2.778*t,0]
 const a=2.203*t,r=1.203
 return [r*(cos(a)-1),.562+r*sin(a),a]
}
function chute(q,l,H,turn){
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
   const hue=j===5?0x315d82:j>10?navy:j===1||j===9?0x426f93:blue
   q.b.quad(last[j],next[j],next[k],last[k],hue,M.PLA)
  }
  last=next
 }
 cap(last,true)
 const [x,z]=exit(.902,turn)
 q.pole(x,z,0,.255,.058,metal,M.METAL)
 if(l)q.pole(x,z,0,.041,.101,metal,M.METAL)
}
// Flanged sections with an open mouth. Each profile remains normal to
// the sloping centerline, so the rings stay circular through both bends.
function tube(q,l,H){
 const parts=l===2?22:l?15:10,drop=H-.237,D=3.136
 const profile=(t,r,offset=0)=>{
  const o=1-t,a=atan2(drop*6*t*o,D)
  const y=H+.368-drop*t*t*(3-2*t),z=.562+D*t
  return Array.from({length:parts},(_,i)=>{
   const b=TAU*i/parts,d=sin(b)*r
   return q.p(r*cos(b),y+d*cos(a)-offset*sin(a),z+d*sin(a)+offset*cos(a))
  })
 }
 const join=(a,b,c,shade=1)=>{
  for(let j=0;j<parts;j++){
   const k=(j+1)%parts
   q.b.quad(a[j],a[k],b[k],b[j],c,M.PLA,null,null,shade)
  }
 }
 const n=l?12:8
 let last=profile(0,.404),inside=profile(0,.362)
 join(inside,last,sun)
 for(let i=1;i<=n;i++){
  const next=profile(i/n,.404),inner=profile(i/n,.362)
  join(last,next,i<n*.6?sun:0xeab839)
  join(inner,inside,0xd69427,.41+.435*(i/n)**3)
  last=next;inside=inner
 }
 join(last,inside,0xffde68)
 for(let i=0;i<=4;i++){
  const t=i/4,lo=profile(t,.401,-.029),a=profile(t,.433,-.021),b=profile(t,.433,.021)
  join(lo,a,amber);join(a,b,0xf2c84a);join(b,profile(t,.401,.029),amber)
  if(l===2)for(let j=0;j<parts;j+=2){
   const p=a[j]
   q.b.ball(p,.011,.012,.011,0xac7925,M.METAL,5,4)
  }
 }
 for(const s of [-1,1]){
  q.pole(.233*s,3.303,0,.329,.049,metal,M.METAL)
  if(l)q.pole(.233*s,3.303,0,.027,.079,metal,M.METAL)
 }
}
function stair(f,l,h){
 const n=Math.round(h/.176),d=.266,w=.843
 for(let i=0;i<n;i++){
  const y=h*(1-(i+1)/n)
  f.box(0,y+.072,.577+(i+.5)*d,w,.156,d+.009,tint(brown,i%2?.84:1),M.MATTE)
  if(l)f.flat(0,y+.152,.577+(i+.87)*d,w-.02,.036,0xc0ac76,M.METAL)
 }
 for(const s of [-1,1]){
  const x=(w*.5+.028)*s,z=.577+(n-.47)*d
  f.beam([x,h-.123,.466],[x,.032,z+.099],.104,.071,dark,M.METAL)
  f.pole(x,z,0,.835,.047,brown,M.METAL)
  f.pipe([x,h+.698,.553],[x,.832,z],.032,grass,M.METAL)
  f.pipe([x,h+.433,.553],[x,.557,z],.027,grass,M.METAL)
  if(l)for(const t of [.255,.51,.765])f.pipe([x,h*(1-t)-.043,.553+t*(z-.553)],[x,h*(1-t)+.679,.553+t*(z-.553)],.018,grass,M.METAL)
 }
}
function canopy(f,l,h){
 // Narrow pitched roof. Alternating moulded planks and two gable
 // braces frame the opening on the upper transfer platform.
 for(const s of [-1,1]){
  const n=l?6:2
  for(let i=0;i<n;i++){
   const span=t=>[s*.857*t,h+1.915-.443*t,0]
   f.beam(span(i/n),span((i+1)/n),.068,1.719,i%2?0xd7a261:0xb47a42,M.PLANK)
  }
  for(const t of [-1,1]){
   f.beam([0,h+1.917,t*.857],[s*.878,h+1.459,t*.857],.093,.066,brown,M.PLANK)
   if(l)f.beam([s*.562,h+1.25,t*.56],[s*.306,h+1.709,t*.56],.062,.066,dark,M.PLANK)
  }
 }
 f.box(0,h+1.936,0,.121,.066,1.873,0x865637,M.PLANK)
}
function tower(f,l,large){
 const h=large?1.243:.936
 f.box(0,h-.068,0,1.20,.128,1.20,brown,M.METAL)
 for(const side of [-1,1])for(const end of [-1,1]){
  const x=.559*side,z=.559*end
  f.pole(x,z,-.024,h+1.711,.061,dark,M.METAL,.061,l?10:6)
  if(l)for(const y of [h-.062,h+.157,h+.792,h+1.342]){
   f.pole(x,z,y,.076,.069,grass,M.METAL,.069,8)
   if(l===2)f.pipe([x,y+.034,z],[x+.077*side,y+.034,z],.013,steel,M.METAL,.013,6)
  }
 }
 canopy(f,l,h)
 const rail=f.sub(0,0,-pi*.5)
 rail.box(0,h+.146,.563,1.043,.199,.052,grass,M.PLA)
 rail.pipe([-.55,h+.966,.57],[.55,h+.966,.57],.034,blue,M.METAL)
 for(let j=0;j<=6;j++){
  const x=(j-3)*.147
  rail.pole(x,.568,h+.224,.742,.023,blue,M.METAL)
  if(l)for(let i=0;i<3;i++)rail.pole(x,.568,h+.328+.158*i,.135,.061,[0xf1bf48,grass,0xb96332][(i+j)%3],M.PLA,.061,7)
 }
 for(const side of [-1,1]){
  const q=f.sub(0,0,side<0?pi:0)
  for(const s of [-1,1]){
   q.box(.463*s,h+.331,.556,.153,.59,.112,side>0?blue:grass,M.PLA)
   q.pipe([s*.449,h+.42,.625],[s*.443,h+.871,.749],.033,brown,M.METAL)
  }
  rod(q,l?10:6,t=>[.444*cos(t*pi),h+.864+.411*sin(t*pi),.742],.034,brown)
  if(side>0&&large)tube(q,l,h)
  else chute(q,l,h,side<0)
 }
 stair(f.sub(0,0,pi*.5),l,h)
}

function swing(f,l){
 const height=2.351,rail=height-.796,paint=0x467439
 f.pipe([-3.638,height,0],[3.638,height,0],.071,paint,M.METAL,.071,l?10:6)
 for(const x of [-3.541,0,3.541]){
  for(const s of [-1,1]){
   f.pole(x,.796*s,0,rail+.016,.073,paint,M.METAL,.073,l?10:6)
   f.pole(x,.796*s,0,.076,.103,patina,M.METAL)
  }
  rod(f,l?14:8,t=>[x,rail+.796*sin(pi*t),.796*cos(pi*t)],.073,paint,l?9:6)
  f.pipe([x-.093,height,0],[x+.093,height,0],.084,patina,M.METAL)
 }
 for(let i=0;i<4;i++){
  const q=f.sub((i-1.5)*1.771,0),bucket=i===1||i===2,y=bucket?.694:.46
  for(let s of [-1,1]){
   const x=.312*s,X=(bucket?.207:.246)*s
   q.pipe([x-.058,height,0],[x+.058,height,0],.086,metal,M.METAL)
   q.pipe([x,height-.073,0],[X,y+.037,0],.009,steel,M.METAL,.009,5)
   if(l===2)for(let j=1;j<=13;j++){
    const t=j/14
    q.pole(x+t*(X-x),0,height-.070-(height-y-.108)*t,.026,.013,metal,M.METAL,.012,5,false)
   }
   q.pipe([X,y+.097,0],[X,y-.021,.101],.012,metal,M.METAL)
   q.pipe([X,y+.097,0],[X,y-.021,-.101],.012,metal,M.METAL)
  }
  if(bucket){
   q.ball(0,y-.17,0,.214,iron,M.MATTE,.041,.173)
   for(const s of [-1,1]){
    q.ball(.185*s,y-.107,0,.028,iron,M.MATTE,.102,.142)
    q.pipe([0,y-.189,s*.148],[0,y-.044,s*.182],.033,iron,M.MATTE)
   }
   rod(q,l?16:8,t=>[.207*cos(t*TAU),y-.034,.176*sin(t*TAU)],.046,iron)
  }else{
   q.box(0,y-.043,0,.519,.051,.217,iron,M.MATTE)
   if(!i){
    q.box(0,y+.13,-.11,.487,.324,.053,iron,M.MATTE)
    q.ball(0,y+.313,-.11,.245,iron,M.MATTE,.095,.027)
   }
  }
 }
}
function climber(f,l){
 const green=0x236944,h=2.11
 for(const s of [-1,1]){
  f.pole(s*.159,0,0,h+.073,.064,pine,M.METAL)
  f.pipe([s*.159,h-.15,0],[s*1.29,h+.023,.431],.033,green,M.METAL)
  f.pipe([s*.159,h-.15,0],[s*1.29,h+.023,-.431],.033,green,M.METAL)
  f.pipe([s*1.29,h+.023,.431],[s*1.29,h+.023,-.431],.032,green,M.METAL)
 }
 const coil=t=>[-1.292+.277*sin(t*TAU*3.661),.132+t*1.99,.276*cos(t*TAU*3.661)]
 rod(f,l===2?68:l?38:24,coil,.029,green)
 f.pipe([-1.292,0,.276],coil(0),.035,green,M.METAL)
 f.pipe(coil(1),[-1.29,h+.023,0],.032,green,M.METAL)
 for(let i=0;i<3;i++){
  const c=f.sub(1.29,0,(i%2)*pi/2)
  rod(c,l?16:8,t=>[.192*cos(TAU*t),.467+.625*i+.322*sin(TAU*t),0],.028,green)
 }
 f.pole(1.29,0,0,.164,.033,pine,M.METAL)
 f.pole(1.29,0,2.033,.11,.033,pine,M.METAL)
}
export function bowdenPlay(spot,g){
 for(const [x,z,a,large]of [[pad[0],pad[1],-.591,false],[-106.92,2512.54,-.392,true]]){
  const f=spot(x,z,a,tower,large)
  g.rect(f,0,0,1.29,1.29,.044)
  const length=Math.round((large?1.243:.936)/.176)*.266
  g.rect(f,-.588-length*.5,0,length,.997,.051)
  line(g,f,0,.606,0,large?3.49:3.16,large?.41:.388)
  const q=f.sub(0,0,pi)
  for(let i=1;i<=5;i++){
   const [x,z]=exit((i-1)/5,true),[X,Z]=exit(i/5,true)
   line(g,q,x,z,X,Z,.359)
  }
 }
 const f=spot(-105.22,2501.91,pi*.5,swing)
 for(const x of [-3.541,0,3.541])line(g,f,x,-.796,x,.796,.073)
 for(let i=0;i<4;i++)g.rect(f,(i-1.5)*1.771,0,.481,.302,.038)
 const q=spot(-112.89,2521.75,.647,climber)
 g.post(q,0,0,.223);g.post(q,1.29,0,.232);g.post(q,-1.29,0,.297)
}
