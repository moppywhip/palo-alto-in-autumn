// Structural glass doors. Positive local z is the outside of the
// doorway and the side swept by the leaves. The clearance is built
// from the same hinge and leaf dimensions as the glass.
import {M} from './palette.js'
import {silver} from './millwork.js'
import {glazing} from './display.js'
// A hinged decal needs the pivot AND its rectangle on a sign page.
// Printed door panels carry their color in the artwork. Reuse the four
// pigment bytes for 13+13 bits (half pixels on 4096²) and six page bits.
// Keep the ordinary hinge encoding for collision, sweep and culling.
function packPrint(b,j){
 const u=b.v[j*5+3],v=b.v[j*5+4],page=Math.floor(u*.5+.25)
 if(!(page>=0&&page<64&&u>=page*2&&u<=page*2+1&&v>=0&&v<=1))
  throw Error('Invalid door print '+[u,v])
 const x=Math.min(8191,Math.round((u-2*page)*8192)),y=Math.min(8191,Math.round(v*8192))
 const code=x|(y<<13)|(page<<26),k=j*4
 b.c[k]=code;b.c[k+1]=code>>>8;b.c[k+2]=code>>>16;b.c[k+3]=code>>>24
}
export const swingPair=(f,l,g,w,h,trim,handles,panel)=>swing(f,l,g,w,h,trim,handles,0,panel)
export function swing(f,l,g,w,h,trim,handles=silver,hinge=0,panel){
 const r=hinge?w:w*.5,sides=hinge?[hinge]:[-1,1]
 if(g){
  for(let s of sides)g.rect(f,s*w*.5,r*.45,.167,r+.172,.062)
  return
 }
 f.box(0,.013,0,w+.108,.035,.216,silver,17)
 f.box(0,h,0,w+.102,.098,.156,trim,17)
 if(hinge)f.box(-hinge*w*.5,h/2,0,.087,h+.013,.168,trim,M.METAL)
 for(let s of sides){
  let a=f.sub(s*w*.5,0),q=a.sub(-s*r*.5,0),first=f.b.vi
  // The outer stiles on each pane are 60.76 mm wide. Leave a
  // 5.24 mm center gap between closed leaves to avoid coplanar faces.
  glazing(q,0,r-.066,.049,h-.076,1,trim,l,0,0,.049,.285)
  q.box(0,.089,0,r-.036,.114,.091,trim,17)
  q.box(0,h-.126,.006,r-.091,.079,.113,trim,17)
  if(l){
   let x=-s*(r/2-.117)
   q.pole(x,.143,.803,.721,.019,handles,19,.019,9)
   for(let y of [.835,1.489])q.pipe([x,y,0],[x,y,.146],.018,handles,19)
   q.box(0,1.132,-.098,r-.055,.041,.046,handles,17)
   q.box(s*.217,h-.165,-.093,.397,.075,.109,trim,17)
   if(l===2)for(let y of [.201,h-.331,1.287])q.pole(s*r*.467,.056,y,.093,.016,handles,19,.013,7)
  }
  if(panel)panel(q,l,s,r,h)
  for(let j=first;j<f.b.vi;j++){
   const m=f.b.n[j*4+3]
   if(m===M.SIGN||m===M.LIT)packPrint(f.b,j)
   f.b.v[j*5+3]=s*(4096+a.x);f.b.v[j*5+4]=4096+a.z
  }
  a.box(0,h/2,0,.087,h+.013,.168,trim,17)
 }
}
