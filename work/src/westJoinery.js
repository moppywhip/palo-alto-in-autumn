// Building perimeter in the survey orientation. Use metrical coordinates for
// wall assembly and preserve each original vertex, including splayed corners.
import {Frame,edge} from './mesh.js'
import {M,tint,round,max} from './palette.js'
import {pane} from './millwork.js'
export function perimeter(b,r,visit){
 const p=r[4]
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i)
  visit(new Frame(b,e.cx,e.cz,e.a),e.w,i,e)
 }
}
export function cap(f,w,h,c,m=M.STONE,d=.205){
 f.box(0,h-.075,.016,w+.052,.178,d,c,m,61)
 f.box(0,h+.013,.012,w+.073,.055,d+.036,tint(c,1.16),m,61)
}
export function grating(f,x,w,b,t,n,trim,room,l,z=0,rows=4,beam=.046,color=0xe6e6e0){
 pane(f,x,w,b,t,n,trim,room,l,z,0,beam,color)
 if(l)for(let k=1;k<rows;k++)f.box(x,b+(t-b)*k/rows,z+.038,w,beam,.074,trim,M.METAL,29)
}
// Inset wall and gently projecting vertical mullions of a ribbon window.
export function strip(f,x,b,w,h,c,l,step,z=0,color=0xc7c8c2,m=23){
 f.box(x,b+h*.5,z,w+.171,h+.219,.174,tint(c,.55),M.METAL,31)
 pane(f,x,w,b,b+h,max(1,round(w/step)),c,m,l,z+.109,b+h*.751,.062,color)
 f.box(x,b-.053,z+.109,w+.217,.113,.298,c,M.METAL,61)
}

