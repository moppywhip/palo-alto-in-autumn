// Structural glass doors. Positive local z is the outside of the
// doorway and the side swept by the leaves. The two clearances share
// the same widths, hinge axes and head height as the rendered pairs.
import {M} from './palette.js'
import {silver} from './millwork.js'
import {glazing} from './display.js'
export function swingPair(f,l,g,w,h,trim,handles=silver){
 let r=w*.5
 if(g){
  for(let s of [-1,1])g.rect(f,s*r,r*.45,.167,r+.172,.062)
  return
 }
 f.box(0,.013,0,w+.108,.035,.216,silver,17)
 f.box(0,h,0,w+.102,.098,.156,trim,17)
 for(let s of [-1,1]){
  let a=f.sub(s*r,0),q=a.sub(-s*r*.5,0),first=f.b.vi
  glazing(q,0,r-.044,.049,h-.076,1,trim,l,0,0,.049,.285)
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
  for(let j=first;j<f.b.vi;j++){
   f.b.v[j*5+3]=s*(4096+a.x);f.b.v[j*5+4]=4096+a.z
  }
  a.box(0,h/2,0,.087,h+.013,.168,trim,17)
 }
}

