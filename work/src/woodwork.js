// Common wood-frame details for the residential blocks. All dimensions
// in metres. The front face is local +z. A roof is positioned at the
// centre of its eaves, including the visible overhang, not the wall line.
import {M,pi,max,min,round,abs,hypot,tint,blend,clamp,rng} from './palette.js'
import {unit,up} from './mesh.js'
import {sash} from './carpentry.js'
const shadow=0x3e362f,bronze=0x514636,white=0xece5d7,copper=0x857155
/** @param {import('../types/geometry.js').Material} [mat] */
export function hipped(f,w,d,y,tip,c,edge,l,tail=.702,mat=M.ROOF){
 if(w>d){return hipped(f.sub(0,0,pi*.5),d,w,y,tip,c,edge,l,tail,mat)}
 const h=tip-y,X=w*.5,Z=d*.5,j=max((d-w)*.5,.017),k=mat===M.TILE?2.067:2.661
 const rise=hypot(h,X)/k
 for(let s of [-1,1]){
  let a=f.p(-X,y,Z*s),b=f.p(X,y,Z*s),p=f.p(0,tip,j*s),r=f.p(0,tip,-j*s)
  f.b.tri(a,b,p,c,mat,unit(-f.v*h*s,X,f.u*h*s),[-X/k,0,X/k,0,0,rise])
  let A=f.p(X*s,y,-Z*s),B=f.p(X*s,y,Z*s),N=unit(f.u*h*s,X,f.v*h*s)
  f.b.tri(A,B,p,c,mat,N,[-Z/k,0,Z/k,0,j/k,rise])
  f.b.tri(A,p,r,c,mat,N,[-Z/k,0,j/k,rise,-j/k,rise])
  if(l){
   for(let t of [-1,1]){
    const a=f.p(X*t,y+.025,s*Z),b=f.p(0,tip+.041,j*s)
    f.b.tube(a,b,.061,.046,tint(c,1.075),mat,6,false)
   }
  }
 }
 if(l){
  f.box(0,y-.053,0,w-.063,.112,d-.086,tint(edge,.826),M.PLANK,47)
  f.box(0,tip,0,.163,.091,j*2,tint(c,1.072),mat)
  for(let s of [-1,1])for(let axis=0;axis<2;axis++){
   const q=f.sub(axis?s*X:0,axis?0:s*Z,axis?-s*pi/2:s===1?0:pi),span=axis?d:w
   q.box(0,y-.06,0,span+.057,.151,.095,edge,M.PLANK)
   if(l<2||tail<.161)continue
   q.box(0,y+.009,.015,span+.143,.039,.119,tint(c,1.227),M.METAL,31)
   q.box(0,y-.119,.047,span,.056,.079,tint(edge,.814),M.PLANK)
   const n=max(2,round((span-.813)/.525))
   for(let i=0;i<n;i++){
    let x=((i+.5)/n-.5)*(span-.813)
    q.box(x,y-.176,-.5*tail-.056,.071,.121,tail,edge,M.PLANK,47)
   }
  }
 }
}
export function dormer(f,w,z,y,peak,frame,body,c,l,n=2){
 let q=f.sub(0,z)
 let h=peak-y,wid=w*.5
 q.box(0,y+h*.5,-.971,w,h,1.979,body,M.CLAP)
 if(l){
  sash(q,0,y+h*.539,.038,w-.47,h*.673,n,frame,l,0,0x5a6461)
  for(let k of [-1,1])q.box(k*(wid-.099),y+h*.5,.061,.161,h,.121,frame,M.PLANK)
 }
 hipped(q.sub(0,-.934),w+.482,2.506,peak,peak+w*.142,c,frame,l,.11)
}
export function downspout(f,x,z,top,c,l,offset=.21){
 if(l!==2)return
 const path=[[x,.136,z+.265],[x,.216,z+.063],[x,top-.386,z+.063],[x,top-.137,z+offset],[x,top,z+offset]]
 for(let j=1;j<path.length;j++)f.pipe(path[j-1],path[j],.043,c,M.METAL,.043,8)
 for(let h=.531;h<top-.402;h+=2.054)f.box(x,h,z+.067,.093,.042,.097,tint(c,.851),M.METAL)
}
export function course(f,x,z,w,lo,hi,c,l,step=.164,lip=.014){
 if(l<2)return
 const count=max(2,round((hi-lo)/step))
 for(let j=1;j<count;j++){
  let y=lo+(hi-lo)*j/count
  f.box(x,y,z+.003,w,.012,lip,tint(c,1.028),M.PLANK,35,[.793,.836,.991,1])
 }
}
export function transomDoor(f,z,base,c,t,l,divisions=3){
 const q=f.sub(0,z,0,base)
 q.box(0,1.094,.038,1.229,2.207,.122,t,M.PLANK)
 q.box(0,1.047,.105,1.027,2.095,.087,c,M.PLANK)
 if(l<1)return
 q.box(0,2.23,.123,1.365,.094,.132,t,M.PLANK)
 q.box(0,.027,.12,1.18,.069,.158,bronze,M.METAL)
 for(let s of [-1,1])q.front(.545*s,1.065,.146,.025,2.13,shadow)
 if(!divisions)return
 let w=.836,h=.717
 q.front(0,1.601,.153,w,h,0x73857d,M.WINDOW,[0,0,1,1])
 for(let i=0;i<=divisions;i++)q.box(w*(i/divisions-.5),1.601,.165,i%divisions?.033:.058,h+.067,.037,c,M.PLANK)
 for(let u of [-1,0,1])q.box(0,1.601+u*h*.5,.165,w+.062,u===0?.038:.063,.048,c,M.PLANK)
 if(l===2){
  for(let k of [-1,1]){
   q.front(k*.211,.707,.154,.329,.813,tint(c,.922),M.PLANK)
   for(let j of [-1,1]){
    q.box(k*.211+j*.164,.707,.169,.026,.822,.018,tint(c,.957),M.PLANK)
    q.box(k*.211,.707+j*.412,.172,.352,.029,.018,tint(c,1.128),M.PLANK)
   }
  }
  q.box(.429,.954,.17,.072,.213,.034,bronze,M.METAL)
  q.ball(.429,.932,.229,.051,0xb29861,M.METAL)
  q.box(.429,1.19,.162,.068,.063,.032,0xba9f68,M.METAL)
 }
}
export function sconce(f,x,y,z,l){
 if(l===0)return
 const q=f.sub(x,z,0,y)
 q.box(0,0,.053,.172,.239,.11,bronze,M.METAL)
 q.box(0,.003,.157,.121,.181,.115,0xffe7b6,M.GLOW)
 q.box(0,.113,.14,.197,.048,.196,bronze,M.METAL)
 q.box(0,-.099,.167,.161,.042,.149,bronze,M.METAL)
 if(l===2){
  for(let s of [-1,1]){
   q.box(s*.057,0,.225,.011,.192,.014,bronze,M.METAL)
   q.beam([s*.099,.129,.136],[0,.186,.136],.021,.179,tint(bronze,1.198),M.METAL)
  }
 }
}
export function stairRun(f,w,y,n,step,c,t,l,rail=false,side=true){
 const rise=(y-.133)/n
 let depth=n*step
 for(let j=0;j<n;j++){
  let top=y-j*rise,z=step*(.5+j)
  f.box(0,top*.5+.036,z,w,top-.072,step+.003,c,M.BRICK,31)
  if(l){
   f.box(0,top-.028,z+.012,w+.05,.058,step+.032,tint(c,1.143),M.BRICKWALK,31)
   f.front(0,top-.071,z+step*.5+.01,w,.028,tint(c,.752))
  }
 }
 if(!l)return
 for(let k of [-1,1]){
  const x=(w*.5+.114)*k
  if(side){
   for(let j=0;j<n;j++){
    let top=y-j*rise+.17
    f.box(x,top*.5+.044,(j+.5)*step,.207,top-.088,step+.011,t,M.STUCCO)
   }
   f.beam([x,y+.159,0],[x,.344,depth],.082,.254,t,M.STONE)
  }
  if(rail){
   let u=(w*.5+.047)*k
   for(let v of [0,.843])f.pole(u,v*depth,y-(y-.15)*v+.097,.789,.023,bronze,M.METAL)
   f.pipe([u,y+.882,0],[u,.981,depth*.929],.025,bronze,M.METAL)
  }
 }
}
