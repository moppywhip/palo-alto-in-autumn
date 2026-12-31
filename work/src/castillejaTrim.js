// Castilleja. All dimensions in metres above the street datum.
// The Craftsman buildings and the later concrete wings share dark
// green paint, but have quite different joinery and eave profiles.
import {pi,M,abs} from './palette.js'
import {pic,textFit} from './atlas.js'

export const pine=0x394942, sage=0x556358, forest=0x34453f, shadow=0x2a302b,
 glass=0x354347, bronze=0x635f53, buff=0xc99f76, cream=0xe5d6ba,
 stone=0xc3b8a3, shake=0xa36646, slate=0x665749, copper=0x8e5142
export const both=[-1,1]

// A frame at the gable centre with +z running along the ridge. The
// roof skin, underside, verge and eaves stay joined even at low detail.
// Eave is measured at the outside face of the wall, below the sheathing.
export function ridge(f,l,w,d,eave,peak,{over=.59,verge=.53,color=slate,roof=M.ROOF,finish=shake,
 wall=M.SHAKE,paint=pine,ends=3,tails=false,soffit=0xb29a76,thickness=.19}={}){
 const half=w/2,len=d/2+verge,extent=half+over
 const pitch=(peak-thickness-eave)/half
 const edge=peak-extent*pitch
 for(const s of both){
  const side=f.sub(0,0,-s*pi/2)
  const P=(x,z,y=0)=>side.p(x,peak-z*pitch-y,z)
  f.b.quad(P(-len,extent),P(len,extent),P(len,0),P(-len,0),color,roof)
  f.b.quad(P(len,extent,thickness),P(-len,extent,thickness),
    P(-len,0,thickness),P(len,0,thickness),soffit,M.PLANK)
  side.box(0,edge-thickness/2,extent,len*2,thickness+.038,.109,paint,M.PLANK,15)
  if(l)side.box(0,edge+.008,extent+.058,2*len+.045,.098,.122,sage,M.METAL,29)
  if(l===2&&tails){
   const N=Math.max(2,Math.round((d-.23)/.66))
   for(let i=0;i<=N;i++){
    const u=(i/N-.5)*(d-.195)
    side.beam([u,eave-.068,half-.061],[u,edge-thickness-.043,extent],.148,.089,paint,M.PLANK)
   }
  }
  const q=f.sub(0,s*d/2,s===1?0:pi)
  if(ends&(s===1?1:2)){
   f.b.tri(q.p(-half,eave,0),q.p(half,eave,0),q.p(0,peak-thickness,0),finish,wall)
   if(tails&&l)for(const i of [-.812,-.409,0,.409,.812]){
    const u=i*half,y=peak-thickness-abs(u)*pitch
    q.box(u,y-.132,verge*.52,.147,.224,verge+.169,paint,M.PLANK,45)
   }
  }
  for(const a of both)q.beam([0,peak-thickness*.53,verge],
   [a*extent,edge-thickness*.53,verge],thickness+.041,.126,paint,M.PLANK)
 }
 if(l)f.box(0,peak-.018,0,.226,.073,len*2+.127,color,roof,31)
}

export function woodSash(f,l,x,y,w,h,n=2,paint=pine){
 const q=f.sub(x,0,0,y)
 q.front(0,h/2,.021,w,h,paint,M.PLANK)
 const pitch=(w-.193)/n
 for(let i=0;i<n;i++){
  const u=(i+.5-n/2)*pitch
  q.front(u,h/2,.042,pitch-.078,h-.227,glass,M.WINDOW)
  if(l===2){
   for(const t of [-.167,.167])q.front(u+t*(pitch-.075),.719*h,.069,.028,.56*h-.113,paint,M.PLANK)
   q.front(u,.728*h,.072,pitch-.056,.036,paint,M.PLANK)
  }
 }
 if(!l)return
 q.box(0,.441*h,.081,w-.212,.062,.068,paint,M.PLANK,49)
 for(let i=0;i<=n;i++)q.box((i-n/2)*pitch,h/2,.069,i===0||i===n?.134:.075,h,.081,paint,M.PLANK,13)
 q.box(0,h-.049,.055,w,.098,.119,paint,M.PLANK,25)
 q.box(0,.053,.099,w+.097,.105,.212,paint,M.PLANK,61)
}

// A continuous run of bronze sash. Put the metal against the glass,
// keeping the slab edges behind it when seen from an oblique angle.
export function metalLight(f,l,x,y,z,w,h,n,rail=0,color=forest,tint=glass,material=M.GLASS){
 f.front(x,y+h*.5,z,w,h,color,M.METAL)
 f.front(x,y+h*.5,z+.018,w-.119,h-.142,tint,material)
 if(!l)return
 for(let j=0;j<=n;j++){
  const u=x+(j/n-.5)*(w-.056)
  f.box(u,y+h*.5,z+.061,.058,h,.082,color,M.METAL,13)
 }
 for(const v of [.036,h-.037])f.box(x,y+v,z+.047,w,.074,.097,color,M.METAL,49)
 if(rail)f.box(x,y+rail,z+.063,w,.057,.067,color,M.METAL,49)
}

export function sconce(f,l,x,y){
 f.box(x,y,.059,.281,.434,.162,pine,M.METAL,61)
 f.box(x,y,.186,.203,.307,.117,0xffe5be,M.GLOW,13)
 for(const s of both)f.box(x,y+s*.179,.171,.29,.059,.213,sage,M.METAL,61)
 if(l===2)for(const s of both)f.box(x+s*.094,y,.247,.021,.307,.024,pine,M.METAL,13)
}

// Back-to-back standoffs on the paired oak doors.
export function pulls(f,x,y,z,l){
 if(!l)return
 for(const s of both){
  const a=x+.103*s
  f.pole(a,z+.072,y-.184,.368,.017,0xb19a65,M.METAL,.017,l===2?7:4)
  for(const h of [-.139,.139])f.box(a,y+h,z+.023,.031,.033,.087,bronze,M.METAL,29)
 }
}

// Long fascias need a shallow artwork rectangle. A square or a
// short label crops the gold lettering to a few pixels at street range.
export function inscription(f,x,y,z,w,h,name,c){
 const height=Math.max(16,Math.min(64,Math.round(474/Math.max(5,name.length*.948))))
 const uv=pic(name+'/Castilleja',474,height,(g,W,H)=>{
  textFit(g,name,W/2,H/2,W*.975,H*.892,'Serif',600,'#fff',3)
 })
 f.front(x,y,z,w,h,c,M.SIGN,uv)
}
