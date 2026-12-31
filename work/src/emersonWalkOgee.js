// Dark sash in light-painted casings at the corner of Emerson and
// Addison. The curving glazing bars are modelled in front of the pane.
import {M,tint} from './palette.js'
import {wood} from './porchFrame.js'

const ebony=0x3d3d38,cream=0xf0e9d8,sill=0xcfc4ae

// A leaded light sits in the bottom sash facing Emerson. The other
// colored window there is a horizontal light with no meeting rail.
function leaded(p,w,h,l){
 const y=h>1?.046-h/4:0,H=h>1?h/2-.087:h-.092
 const q=p.sub(0,0,0,y),n=h>1?3:5,width=(w-.104)/n
 const colors=[0x527462,0x809ca0,0xb58a54,0x698c8e,0x6d7758]
 q.front(0,0,.089,w-.103,H,0x383b36,M.METAL)
 for(let i=0;i<n;i++){
  const x=width*(i+.5-n*.5),c=colors[i]
  q.front(x,0,.094,width-.014,H-.026,c,M.GLASS)
  if(l<2)continue
  for(let s of [-1,1]){
   const y=s*H*.347
   q.front(x,y,.098,width-.023,H*.231,s>0?tint(c,1.092):tint(c,.844),M.GLASS)
   q.front(x,s*H*.231,.101,width,.015,ebony,M.METAL)
   for(let t of [-1,1])q.beam([x,s*H*.231,.102],[x+t*.441*width,0,.102],.014,.016,ebony,M.METAL)
  }
  q.disk(x,0,.113,.046,.054,i%2?0xad7152:0xd6ab52,M.GLASS,8)
  q.disk(x,0,.117,.016,.018,0xffd073,M.GLASS,8)
 }
}

function glazingBars(p,w,h,pattern,l){
 if(pattern==='stained'){leaded(p,w,h,l);return}
 const round=pattern==='round'
 const count=pattern==='single'?1:2,n=l===2?10:6
 const pitch=(w-.069)/count,lo=h>1?.071:-h/2+.049,hi=h/2-.045
 const mid=(hi+lo)*.5,half=(hi-lo)*.5
 for(let k=0;k<count;k++){
  const x=pitch*(k+.5-count/2)
  for(let s of [-1,1]){
   const point=i=>{
    const t=2*i/n-1
    if(round){
     const depth=Math.min(pitch*.51,half*1.028)
     return [x+t*pitch/2,mid+s*(half-depth*Math.sqrt(Math.max(0,1-t*t))),.098]
    }
    // Reverse the curvature halfway across each pane. Mirroring a
    // second S-curve creates the crossing bars within the upper sash.
    const v=t*(1.384-.384*t*t)
    return [x+t*pitch/2,mid+s*half*v,.098]
   }
   for(let i=0;i<n;i++)p.beam(point(i),point(i+1),.018,.021,ebony,M.PLANK)
  }
 }
}

export function ogee(f,x,y,width,h,l,pattern='double'){
 const q=f.sub(x,.021,0,y)
 wood(q,0,0,.03,width+.21,h+.205,.084,cream)
 q.front(0,0,.076,width+.031,h+.031,ebony,M.PLANK)
 q.front(0,0,.083,width-.061,h-.063,pattern==='stained'?0x70978c:0x7c8b89,M.WINDOW,[0,0,1,1])
 if(!l)return
 if(h>1)wood(q,0,.058,.089,width-.023,.049,.052,ebony)
 if(pattern!=='plain')glazingBars(q,width,h,pattern,l)
 wood(q,0,h/2+.113,.062,width+.271,.053,.144,cream)
 wood(q,0,-h/2-.094,.082,width+.257,.073,.163,sill)
 wood(q,0,-h/2-.151,.037,width+.156,.047,.104,tint(cream,.803))
 for(let s of [-1,1])wood(q,s*(width/2-.001),0,.091,.039,h+.038,.059,ebony)
}
