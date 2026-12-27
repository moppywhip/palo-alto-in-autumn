import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,atan2,rng,tint,blend} from './palette.js'
import {roof,roofProfile,wall} from './roof.js'
import {clippedBed} from './understory.js'

const ink=0x353531,basalt=0x716659
// Each measured roof entry has its own wall ring. Always use the
// corresponding wall profile, including changes of pitch inside a span.
export function shell(b,key,l,color,trim,shingles,base=.453,side=M.SHAKE,finish=M.ROOF,stone=basalt,opening=null){
 const [outline,survey]=lincolnRoofs[key]
 const row={0:0,1:0,9:[0],10:survey}
 const walls=[]
 for(let i=0;i<outline.length/2;i++){
  const e=edge(outline,i),f=new Frame(b,e.cx,e.cz,e.a)
  walls.push(f)
  // A recessed entry under a continuous upper floor needs a cutout.
  // Let the porch supply the front in place of an unbroken full wall.
  if(opening&&opening(f,i,e.w,l))continue
  wall(f,roofProfile(row,i,e.w),base,color,side,stone)
  if(l)f.box(0,base-.008,.045,e.w+.075,.122,.097,tint(trim,.86),M.PLANK)
 }
 roof(b,row,l,{color,side,trim,shingles,finish})
 return walls
}

export function barge(q,w,y,h,c,l){
 // Rake trim has a thin upper lip and a set of three exposed lookouts.
 for(let s of [-1,1]){
  const x=s*w*.5
  q.beam([0,y+h-.101,0],[x,y-.101,0],.197,.134,c,M.PLANK)
  if(!l)continue
  q.beam([0,y+h-.039,.051],[x,y-.039,.051],.068,.111,tint(c,1.349),M.PLANK)
  q.beam([0,y+h-.209,-.145],[x,y-.209,-.145],.087,.116,tint(c,.691),M.PLANK)
  q.box(x*.718,y+h*.282-.281,-.36,.138,.201,.754,tint(c,.92),M.PLANK)
  q.box(x*.713,y+h*.282-.384,-.197,.112,.062,.326,tint(c,.908),M.PLANK)
 }
 if(!l)return
 q.box(0,y+h-.252,-.316,.172,.269,.775,c,M.PLANK)
 q.box(0,y+h-.399,-.277,.144,.065,.55,tint(c,.78),M.PLANK)
}

export function cedarFence(f,w,h,l,nav,wood=0x774831,slot=.358){
 if(nav){nav.rect(f,0,0,w,.123,.056);return}
 const rail=tint(wood,.746),cap=tint(wood,1.268),top=h-slot-.091,post=round(w/2.179)||1
 f.box(0,.091+top*.5,0,w,top,.082,wood,M.PLANK)
 f.box(0,h+.024,0,w+.061,.072,.153,rail,M.PLANK)
 if(!l)return
 f.box(0,h+.071,0,w+.081,.033,.196,cap,M.PLANK)
 f.box(0,top+.073,0,w+.024,.072,.108,rail,M.PLANK)
 f.box(0,.199,0,w,.134,.119,rail,M.PLANK)
 let r=rng(w*2+h+f.x),count=Math.ceil(w/.156)
 for(let j=0;j<=post;j++){
  let x=w*(j/post-.5)
  f.box(x,h*.5+.087,0,.135,h+.028,.152,tint(wood,.829),M.PLANK)
  f.box(x,h+.132,0,.176,.063,.196,cap,M.PLANK)
 }
 for(let j=0;j<count;j++){
  let x=w*((j+.5)/count-.5),d=w/count
  let tone=tint(wood,r.b(.825,1.175))
  f.box(x,h-slot*.5-.005,0,.051,slot+.029,.06,tone,M.PLANK)
  if(l===2){
   // Terminate boards under the thicker posts. A plank edge too
   // close to the side of a post can sparkle when viewed edge-on.
   const depth=.089+r()*.019
   const p=w*(round((x/w+.5)*post)/post-.5)
   let a=x-d*.5+.0035,b=x+d*.5-.0035
   if(abs(x-p)<d*.5+.071){
    if(x<p)b=min(b,p-.062)
    else a=max(a,p+.062)
   }
   if(b-a<.017)continue
   const mid=(a+b)*.5
   f.box(mid,top*.5+.097,0,b-a,top,depth,tone,M.PLANK)
   for(let y of [.301,top-.032])f.box(mid,y,depth*.5+.002,.011,.011,.008,ink,M.METAL)
  }
 }
}

export function clipped(f,l,nav,segments,green=0x4c612c){
 for(let [x,z,u,v,h,w=.988,c=green] of segments){
  const a=atan2(v-z,u-x),width=hypot(u-x,v-z)
  let q=f.sub((x+u)/2,(z+v)/2,a)
  if(nav){nav.rect(q,0,0,width,w*.819,.042);continue}
  clippedBed(q,0,0,width,h-.076,c,l,w)
  q.flat(0,.117,0,width+.075,w*1.094,0x664730,M.SOIL)
 }
}


