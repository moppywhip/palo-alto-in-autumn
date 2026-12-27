import {pi,M,min,max,abs,round,tint} from './palette.js'
import {iron,paper,reveal,pane} from './millwork.js'
import {glazing,entry,room} from './display.js'

// Joinery for the side streets. Facades with no room behind can still take
// an opaque insert. A deep display is returned in shop coordinates with its
// doors at z = 0 and counters, lights etc. on the negative side.
export function display(f,l,x,w,h,dx,dw,num,o={}){
 let {depth=.206,sill=.394,trim=iron,lower=trim,wall=0xeae3d8,paving=0xb9a894,
  ceiling=0xeee8da,frame=wall,cross=2.515,step=.161,d=5.432,
  coating=.436,spacing=1.533,beam=.046,m=M.STONE}=o
 let q=reveal(f,x,w,step,h,depth,frame)
 room(q,w,h+.019,d,wall,paving,ceiling,step)
 if(dw)entry(q,dx,0,dw,h,trim,l,num,dw>1.59,cross||2.453,step)
 for(let [a,b] of dw?[[-w/2,dx-dw/2],[dx+dw/2,w/2]]:[[-w/2,w/2]]){
  let u=(a+b)/2,v=b-a
  if(v<.053)continue
  if(sill>step+.03)q.box(u,(step+sill)/2,-.022,v,sill-step,.178,lower,m,17)
  if(sill>step+.128&&l)q.box(u,sill-.013,.031,v,.043,.151,tint(trim,1.13),M.METAL)
  glazing(q,u,v,sill,h,max(1,round(v/spacing)),trim,l,.002,cross,beam,coating)
 }
 return q
}

// The folded glazing along Bryant is canted outward on a welded frame.
// Top is the back rail. Depth and drop are independent of its height.
export function rake(f,l,w,top,depth,drop,n,trim,c=0x91a0a4){
 let base=top-drop
 f.box(0,base,depth,w+.074,.086,.089,trim,M.METAL)
 f.box(0,top,.012,w+.074,.102,.094,trim,M.METAL)
 f.b.quad(f.p(-w/2,base,depth),f.p(w/2,base,depth),f.p(w/2,top,0),f.p(-w/2,top,0),c,M.GLASS)
 for(let s of [-1,1])f.b.tri(f.p(s*w/2,top,0),f.p(s*w/2,base,0),f.p(s*w/2,base,depth),tint(c,.684),M.GLASS)
 if(!l)return
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*w
  f.beam([x,base,depth],[x,top,0],.074,.062,trim,M.METAL)
  if(j%2===0||j===n)f.beam([x,base,.017],[x,base,depth],.054,.056,trim,M.METAL)
  if(l===2)f.beam([x,base+.031,depth+.018],[x,top+.025,.035],.026,.029,tint(trim,1.27),M.METAL)
 }
}
export function suspended(f,l,w,y,d,c,braces=3,h=.129,hang=.927){
 f.box(0,y,d/2,w,h,d,c,M.METAL)
 if(l){
  f.box(0,y-h*.302,d+.013,w,.029,.026,tint(c,.769),M.METAL)
  for(let i=0;i<braces;i++){
   let a=(i/(braces-1)-.5)*(w-.388)
   f.pipe([a,y+hang,.009],[a,y+h*.322,d-.108],.015,iron,M.METAL,.015,5)
   if(l===2){
    f.box(a,y+hang,.021,.087,.181,.061,iron,M.METAL)
    f.box(a,y-h*.646,d*.5,.064,.063,d-.16,tint(c,.669),M.METAL)
   }
  }
 }
}
export function ribbon(f,l,w,b,t,count,c=iron,glass=0xa59e8e,bar=.63){
 let h=t-b
 // Continuous bands are installed on top of spandrels, not one large
 // portal insert repeated across the floor.
 for(let j=0;j<count;j++){
  let u=w*((j+.5)/count-.5)
  f.front(u,(t+b)*.5,-.034,w/count,h,tint(glass,1+((j*137+round(b*17))%17-8)*.017),l?M.WINDOW:M.GLASS,[0,0,1,1])
 }
 for(let y of bar>0?[b,t,t-bar]:[b,t])if(y>=b)f.box(0,y,.018,w+.013,.093,.089,c,M.METAL,61)
 if(!l)return
 for(let j=0;j<=count;j++){
  let x=w*(j/count-.5)
  f.box(x,(b+t)/2,.008,.061,h,.121,c,M.METAL,13)
  if(l===2)f.front(x,(b+t)/2,.071,.038,h,tint(c,1.261),M.METAL)
 }
}
