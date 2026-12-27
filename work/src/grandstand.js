// The first two metres of each grandstand are an elevated walkway.
// The bleacher risers and the two steps per row share the same pitch.
import {M,pi,abs,min,max,ceil,floor,tint} from './palette.js'
import {oval} from './oval.js'
const silver=0xc2c3bf,rail=0x9a9c98,feet=0x787c7a,step=0xe1bf68,
 cedar=0x445045,pine=0x234036,clad=0x456751,frame=0xd2d4c9,interior=0x584c3d
const aisle=1.024,rise=.1745,run=.335
const home={x:-3.49,z:44.172,a:pi,rows:11,length:70.827,front:2.33,stairs:1.896,grade:1.149,
 entries:[-31.62,5.25,31.55],aisles:[-29.869,-20.308,-12.315,3.682,15.25,29.099]}
const away={x:-3.892,z:-42.876,a:0,rows:6,length:62.662,front:1.931,stairs:1.648,grade:.982,
 entries:[],aisles:[-21.482,-7.436,7.428,21.61]}
export const stands=[home,away]
export const standFrame=(f,h)=>f.sub(h.x,h.z,h.a)
const rightRamp=9.782
const locations=stands.map(h=>standFrame(oval(null),h))
export function sportHeight(x,z){
 if(x< -320||x> -201||z<1237||z>1331)return null
 for(let j=0;j<2;j++){
  const f=locations[j],h=stands[j],u=(x-f.x)*f.u+(z-f.z)*f.v,v=(x-f.x)*f.v-(z-f.z)*f.u
  const w=abs(u)-h.length*.5
  if(w>0){
   if(v<0||v>h.front)continue
   if(u>0&&w<rightRamp)return h.grade-(w/rightRamp)*(h.grade-.139)
   if(u<0&&w<h.stairs)return h.grade-(h.grade-.139)*floor(w*6/h.stairs)/6
   continue
  }
  if(v<0){
   if(-v<h.stairs&&h.entries.some(p=>abs(p-u)<1.229))return h.grade-(h.grade-.139)*floor(-v*6/h.stairs)/6
   continue
  }
  if(v>h.front+2*h.rows*run+.152)continue
  return h.grade+rise*max(0,min(h.rows*2,1+floor((v-h.front)/run)))
 }
 return null
}
function barrier(q,g,x,z,X,Z,r=.046){
 const a=q.p(x,0,z),b=q.p(X,0,Z)
 g.wall(a[0],a[2],b[0],b[2],r)
}
function railSpan(q,w,h,l,g){
 if(g){barrier(q,g,-w*.5,0,w*.5,0);return}
 const n=ceil(w/2.294)
 for(let i=0;i<=n;i++)q.pole(w*(i/n-.5),0,h-.042,1.127,.036,rail,M.METAL,.036,l?7:4)
 for(let i of [0,1])q.pipe([-w/2,h+.059+i,0],[w/2,h+.059+i,0],.027,silver,M.METAL)
 if(l)q.front(0,h+.553,.007,w,.961,feet,M.FENCE,[64,0,64+w/2.22,.961/2.28])
}
// Local Z points down the run, toward the field or paved apron.
function access(q,h,w,ramp,l,g){
 const d=ramp?rightRamp:h.stairs,t=(h.grade-.139)/6
 for(let s of [-1,1]){
  let u=(w*.5-.044)*s
  if(g){barrier(q,g,u,.012,u,d-.06);continue}
  for(let a of [.532,.926])q.pipe([u,h.grade+a,-.108],[u,.137+a,d+.063],.028,rail,M.METAL)
  let n=ramp?6:2
  for(let i=0;i<=n;i++){
   let z=.1+(d-.2)*i/n
   q.pole(u,z,h.grade-t*6*z/d-.031,.952,.029,rail,M.METAL)
   if(ramp)q.pole(u,z,.108,h.grade-t*6*z/d-.101,.046,feet,M.METAL)
  }
 }
 if(g)return
 if(ramp){
  q.beam([0,h.grade-.067,0],[0,.072,d],.134,w,silver,M.METAL)
  for(let s of [-1,1])q.beam([w*.49*s,h.grade+.058,0],[w*.49*s,.197,d],.115,.058,rail,M.METAL)
 }else for(let i=0;i<6;i++){
  const y=h.grade-t*i,p=d/6
  q.box(0,y-t*.5-.004,p*(i+.5),w,t+.008,p+.002,feet,M.METAL)
  q.box(0,y-.009,p*(i+.984),w,.031,.046,step,M.METAL)
 }
}
function tier(q,h,l,g){
 const r=h.length/2,y=h.grade,t=h.front,d=run*2*h.rows
 let x=-r
 for(let u of h.entries){
  railSpan(q.sub((x+u-1.229)/2,0),u-1.229-x,y,l,g)
  access(q.sub(u,0),h,2.458,false,l,g)
  x=u+1.229
 }
 railSpan(q.sub((x+r)/2,0),r-x,y,l,g)
 for(let s of [-1,1]){
  access(q.sub(s*r,-t*.5,-s*pi/2),h,t,s===1,l,g)
  const v=q.sub(s*r,-t)
  if(g){barrier(v,g,0,0,0,-d);continue}
  for(let k of [0,1]){
   v.pipe([0,y+.069+k,0],[0,y+2*h.rows*rise+.069+k,-d],.032,silver,M.METAL)
  }
  for(let j=0;j<=h.rows;j+=2)v.pole(0,-run*2*j,y+rise*2*j-.048,1.126,.033,rail,M.METAL)
 }
 railSpan(q.sub(0,-t-d),h.length,y+rise*h.rows*2,l,g)
 if(!g){
  q.box(0,y-.113,-t*.5,h.length,.226,t,silver,M.METAL)
  q.box(0,y*.5,-.035,h.length,y-.091,.09,0xa9a395,M.CONCRETE)
  if(l){
   for(let j=1;j<8;j++)q.box(0,y+.001,-t*j/8,h.length,.004,.018,feet)
   for(let a=-r+.71;a<r;a+=2.996){
    q.pole(a,-t,.132,y-.144,.064,rail,M.METAL)
    q.box(a,y*.51,.009,.021,y-.166,.011,feet)
   }
  }
 }
 const runs=[]
 x=-r
 for(let a of h.aisles){
  runs.push([x,a-aisle])
  x=a+aisle
  let u=q.sub(a,-t)
  if(g){barrier(u,g,0,.16,0,.379-d,.029);continue}
  for(let k=0;k<2*h.rows;k++){
   u.box(0,y+(k+.5)*rise,-run*(k+.5),aisle*2,rise+.012,run+.011,rail,M.METAL)
   u.box(0,y+(k+1)*rise-.007,-run*k,aisle*2,.033,.039,step,M.METAL)
  }
  for(let j=0;j<h.rows;j+=4){
   let k=min(j+3,h.rows-.4),z=-j*2*run,Z=-k*2*run,Y=y+.986+j*2*rise,H=y+.986+k*2*rise
   u.pipe([0,Y,z],[0,H,Z],.031,feet,M.METAL)
   u.pole(0,z,y+j*2*rise,.986,.031,feet,M.METAL)
   u.pole(0,Z,y+k*2*rise-.08,1.066,.031,feet,M.METAL)
  }
 }
 runs.push([x,r])
 for(let [a,b] of runs){
  let v=q.sub((a+b)/2,-t),width=b-a
  if(g){g.rect(v,0,-d*.5,width,d,.064);continue}
  for(let j=0;j<h.rows;j++){
   const Y=y+rise*j*2,z=-run*j*2
   v.box(0,Y+.398,z-.393,width,.074,.328,silver,M.METAL)
   v.box(0,Y+.01,z-.341,width,.083,.668,rail,M.METAL)
   v.box(0,Y+.182,z-.637,width,.358,.061,feet,M.METAL)
   if(l){
    v.box(0,Y+.351,z-.239,width,.054,.046,0xb3b5b5,M.METAL)
    v.box(0,Y+.435,z-.389,width,.007,.017,rail)
    for(let k=0;k<3;k++)v.box(0,Y+.055,z-.102-k*.176,width,.008,.018,feet)
   }
  }
  let n=ceil(width/2.351)
  for(let i=0;i<n;i++){
   let x=width*((i+.5)/n-.5)
   v.beam([x,y-.116,.057],[x,y+rise*2*h.rows-.155,-d],.133,.105,feet,M.METAL)
   v.pole(x,-d,.13,y+rise*2*h.rows-.152,.053,rail,M.METAL)
   if(l){
    v.pole(x,-d*.56,.139,y+rise*h.rows-.141,.07,feet,M.METAL)
    for(let j=0;j<h.rows;j++)v.box(x,y+rise*2*j+.207,-run*j*2-.381,.097,.335,.137,feet,M.METAL)
    if(i<n-1)v.beam([x,.176,-d],[x+width/n,y+rise*h.rows*2-.156,-d],.063,.061,feet,M.METAL)
   }
  }
 }
}


// Corrugated press box. The windows face the field, with the ladder
// platform, a short lens hood and the guarded camera deck above them.
function booth(f,l,g){
 const t=f.sub(2.984,55.03,pi),W=9.264,D=2.864,base=4.961,h=3.217
 if(g){
  g.rect(t,0,-.977,W+.137,1.085,.061)
  return
 }
 for(let s of [-1,1]){
  t.box(s*4.144,2.52,-.922,.238,4.769,.298,rail,M.METAL)
  t.beam([s*4.144,.438,-.922],[0,base,-.922],.107,.134,rail,M.METAL)
 }
 t.box(0,base-.102,0,W+.265,.237,D+.173,cedar,M.METAL)
 t.box(0,base+h*.5,0,W,h,D,pine,M.METAL)
 t.box(0,base+h+.045,0,W+.173,.156,D+.151,cedar,M.METAL)
 for(let k=0;k<4;k++){
  const u=t.sub(0,0,pi*.5*k),w=k%2?D:W,d=(k%2?W:D)/2,q=u.sub(0,d)
  if(l)for(let x=-w*.5+.119;x<w*.495;x+=.238)q.box(x,base+h/2,.008,.062,h-.062,.031,clad,M.METAL)
  if(k===0){
   q.box(0,6.62,.047,8.991,1.796,.108,frame,M.METAL)
   for(let i=0;i<7;i++){
    let x=(i-3)*1.266,p=q.sub(x,.103)
    for(let j of [0,1]){
     let y=6.199+.851*j,open=j===0&&(i===1||i===5)
     p.front(0,y,.009,1.209,.813,open?interior:0x94a6a2,open?M.PLANK:M.GLASS)
     if(open&&l){
      p.front(0,y,.015,1.14,.681,0x292928)
      p.box(-.227,y-.164,.038,.396,.308,.073,0x394041,M.MATTE)
      p.box(-.208,y-.196,.08,.096,.034,.013,frame,M.METAL)
     }
    }
   }
   for(let s of [-1,1])q.box(s*1.899,6.589,.12,.121,1.852,.097,pine,M.METAL)
   q.box(.728,7.914,.228,1.128,.14,.451,rail,M.METAL)
   q.box(.733,7.787,.269,.561,.174,.206,0x25312b,M.METAL)
  }else if(k===1||k===3){
   q.box(-.592,6.334,.064,1.032,2.516,.12,frame,M.METAL)
   q.front(-.592,6.319,.134,.923,2.333,clad,M.PLANK)
   for(let x of [-.592,.691]){
    q.box(x,6.749,.153,.777,1.344,.067,frame,M.METAL)
    q.front(x,6.746,.198,.708,1.275,0x849998,M.GLASS)
   }
  }
  railSpan(q.sub(0,-.062),w-.128,8.253,l,null)
  if(l)q.box(0,8.316,0,w+.019,.128,.037,silver,M.METAL)
 }
 if(l){
  for(let s of [-1,1]){
   t.pole(3.503+s*.231,-1.617,4.663,4.918,.022,silver,M.METAL)
   t.pipe([s*2.118,8.251,.483],[s*2.118,8.596,.483],.127,feet,M.METAL)
   t.box(s*2.118,8.674,.465,.387,.141,.469,rail,M.METAL)
  }
  for(let i=0;i<13;i++)t.box(3.503,4.803+i*.317,-1.615,.486,.037,.044,silver,M.METAL)
 }
}
export function grandstands(f,l,g){
 for(let h of stands)tier(standFrame(f,h),h,l,g)
 booth(f,l,g)
}

