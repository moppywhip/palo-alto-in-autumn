// The 1920s wings, the library and the hall use three distinct roof
// profiles. Dimensions below are at the wall plate, in metres. +Z is
// the face of the gable. The hall ridge sits well west of its centre.
import {M,pi,sin,cos,sqrt,hypot,rng} from './palette.js'

export const cream=0xeee2ca, ivory=0xfff5dc, sand=0xdacaab,
 steel=0x413e38, grey=0x837a6f, spruce=0x4c5e59, pane=0x35474b,
 bronze=0x856c51, cedar=0xa17043, clay=0xb25b3b
const tile=127 // barrel tile, U along the gutter, V uphill
const sides=[-1,1]
export function schoolRoof(f,l,w,d,eave,peak,ridge=0,over=.456,color=cream,wallMask=15){
 const b=f.b,W=w*.5,D=d*.5,L=D+over
 f.box(0,(eave+.053)/2,0,w,eave-.053,d,color,M.STUCCO,wallMask)
 for(const s of sides){
  const q=f.sub(0,D*s,s===1?0:pi)
  b.tri(q.p(-W,eave,0),q.p(W,eave,0),q.p(s*ridge,peak-.201,0),color,M.STUCCO)
  const x=s*(W+over),run=W-s*ridge,k=(peak-eave-.201)/run
  const Y=eave+.201-k*over,inv=1/hypot(1,k)
  const p=(z,a=0)=>f.p(x,Y-a,z),top=(z,a=0)=>f.p(ridge,peak-a,z)
  const dz=s*L
  b.quad(p(dz),p(-dz),top(-dz),top(dz),s<0?clay:0xc56945,tile,
   [s*k*inv*f.u,inv,s*k*inv*f.v],[0,0,Math.round(L*2/.232),Math.round((run+over)*1.01/inv/.345)])
  b.quad(p(-dz,.201),p(dz,.201),top(dz,.201),top(-dz,.201),0xbc925f,M.PLANK)
  f.box(x,Y-.102,0,.126,.207,L*2,cedar,M.PLANK,15)
  for(const end of sides){
   f.beam([x,Y-.111,end*L],[ridge,peak-.111,end*L],.187,.107,cedar,M.PLANK)
   if(l){
    f.pipe([x,Y+.004,end*L],[ridge,peak+.008,end*L],.095,0x9c4930,M.TILE,.089,6)
    f.beam([s*W,eave-.123,end*(D+.005)],[ridge,peak-.319,end*(D+.005)],.137,.148,ivory,M.STUCCO)
   }
  }
  if(l){
   f.box(x+s*.032,Y+.006,0,.209,.131,L*2+.086,grey,M.METAL,47)
   if(l===2){
    const step=2*L/Math.round(2*L/.66)
    for(let z=-L+.16;z<L;z+=step)
     f.beam([x-s*.05,Y-.26,z],[s*(W-.039),eave-.074,z],.11,.083,0x986134,M.PLANK)
   }
  }
 }
 f.pipe([ridge,peak+.047,-L-.074],[ridge,peak+.047,L+.074],.105,0xab5337,M.TILE,.105,l?8:4)
}

// Umber-banded square mosaic. Keep the same tile sequence at both
// pedestrian distances, including the wall returns at the doors.
export function mosaic(f,l,x,y,z,w,h){
 f.front(x,y+h/2,z,w,h,0xa49b89,M.STUCCO)
 if(!l)return
 const nx=Math.round(w/.291),ny=Math.round(h/.291)
 const R=rng(7151+Math.round((x+w)*17))
 const colors=[0x8a7662,0xbcb09f,0x827f77,0xd1c5b5,0xa48870,0xdad7cf,0xe1ccb1,0xc5bfb9,
  0x70695f,0x948877,0x8c867f,0xada89b,0xe3dcd0,0xc9b699,0x9f9582,0x867062]
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const c=R.pick(colors)
  f.front(x+((i+.5)/nx-.5)*w,y+(j+.5)*h/ny,z+.015,w/nx-.007,h/ny-.007,c,M.GLAZE)
 }
}

export function lights(f,l,x,y,z,w,h,n,m,tone=steel,glass=pane){
 f.front(x,y+h/2,z,w,h,tone,M.METAL)
 f.front(x,y+h/2,z+.02,w-.143,h-.127,glass,M.GLASS)
 if(!l)return
 for(let i=0;i<=n;i++)f.box(x+(i/n-.5)*(w-.066),y+h/2,z+.069,.069,h,.098,tone,M.METAL,13)
 for(let i=0;i<=m;i++)f.box(x,y+.034+i*(h-.068)/m,z+.064,w,.068,.076,tone,M.METAL,49)
 if(l===2)f.box(x,y-.06,z+.055,w+.09,.117,.219,grey,M.METAL,31)
}

// Continuous plaster reveal and a recessed, curved sash. The back of the
// opening is the face of the structural wall. Side fins and the spandrel
// at the spring line hide it from oblique views.
export function roundLight(f,l,x,y,w,h,n,top,returnDepth,blind=false,split=0){
 const radius=w/2, spring=y+h-radius, seg=l===2?26:l?16:9
 const q=f.sub(x,0),glass=.045,face=returnDepth
 const pt=(i,z)=>q.p(radius*cos(i*pi/seg),spring+radius*sin(i*pi/seg),z)
 for(let i=0;i<seg;i++){
  const u=radius*cos(i*pi/seg),v=radius*cos((i+1)*pi/seg)
  q.b.quad(pt(i+1,face),pt(i,face),q.p(u,top,face),q.p(v,top,face),cream,M.STUCCO)
  q.b.quad(pt(i,glass),pt(i,face),pt(i+1,face),pt(i+1,glass),sand,M.STUCCO)
 }
 for(const s of sides){
  const t=q.sub(s*radius,0,s*pi/2)
  t.front(s*(face+glass)/2,(spring+y)/2,0,face-glass,spring-y,0xe5d6be,M.STUCCO)
 }
 if(blind){
  q.arch(0,y,glass,w,h,0xdeceb6,M.STUCCO,seg)
  return
 }
 q.arch(0,y,glass,w,h,steel,M.METAL,seg)
 q.arch(0,y+.087,glass+.013,w-.175,h-.175,pane,M.GLASS,seg)
 q.box(0,y-.055,face*.5,w,.11,face+.047,sand,M.STUCCO,31)
 if(!l)return
 for(let i=1;i<n;i++){
  const u=(i/n-.5)*w,H=spring+sqrt(radius*radius-u*u)-y-.024
  q.box(u,y+H*.5,glass+.055,.073,H,.056,steel,M.METAL,15)
 }
 for(const Y of [spring,y+(spring-y)*.54])q.box(0,Y,glass+.053,w,.087,.073,steel,M.METAL,49)
 if(split)q.box(0,split,glass+.056,w,.397,.167,0x716053,M.METAL,49)
 if(l===2){
  q.ring(0,spring,glass+.079,radius-.086,radius-.086,.069,steel,M.METAL,seg)
  for(const s of sides)q.box(s*(radius-.053),(spring+y)/2,.119,.097,spring-y,.078,steel,M.METAL,15)
 }
}

export function schoolDoors(f,l,x,y,z,w=1.944,trim=ivory,bar=true){
 f.front(x,y+1.151,z,w+.206,2.314,steel,M.METAL)
 for(const s of sides){
  const t=f.sub(x+s*w*.25,z+.037,0,y)
  t.box(0,1.115,0,w/2-.018,2.23,.095,trim,M.METAL,13)
  t.front(0,1.182,.059,w*.5-.241,1.713,steel,M.METAL)
  t.front(0,1.182,.073,w*.5-.319,1.638,pane,M.GLASS)
  if(!l)continue
  t.box(0,.129,.056,w*.5-.081,.203,.029,grey,M.METAL,31)
  if(bar)t.box(0,1.027,.088,w*.5-.219,.084,.044,trim,M.METAL,49)
  if(l===2){
   t.pipe([-s*(w*.25-.078),.887,.123],[-s*(w*.25-.078),1.286,.123],.023,grey,M.METAL)
   for(let k of [.913,1.254])t.box(-s*(w*.25-.078),k,.086,.032,.026,.066,grey,M.METAL)
  }
 }
}
