// Returns follow the old wall thickness: the flat plate glass stays at
// the street line, while a setback places the door under the transom.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {reveal} from './millwork.js'

export function streetDoor(t,l,b,num,wood,rail=.36){
 const f=t.frame(b),{door,offset,opening,height}=t
 const g=reveal(f,door,opening,-.004,3.099,offset,wood,M.PLANK)
 t.entrance(b,l,null,(q,k,s,r)=>{
  q.box(0,rail*.5+.061,.004,r-.037,rail,.109,wood,M.PLANK)
  if(k){
   q.box(0,rail*.5+.077,0,r-.161,rail-.086,.121,wood,M.PLANK)
   q.box(0,.104,.004,r-.091,.113,.131,0xa57941,M.METAL)
  }
 })
 glazing(g,0,opening,height+.051,3.098,1,wood,l,0,0,.059,.327)
 if(num)sign(g,0,height+.298,.046,.451,.143,String(num),0xfbf0cf,'Fraunces',541,4)
 // Side casings return to the display. The threshold board is separate
 // from the moving stile and remains visible with both leaves open.
 for(let s of [-1,1]){
  g.box(s*(opening*.5+.052),1.541,offset*.461,.107,3.093,offset+.071,wood,M.PLANK)
  g.box(s*(opening*.5+.066),1.549,offset,.148,3.086,.146,wood,M.PLANK)
 }
 g.flat(0,.012,offset*.5,opening-.054,offset,0x9f8a73,M.TRAVERTINE)
}
export function shell235(f,t,l,wall,floor,material,trim,height=4.312){
 const {width:w,depth:d,half}=t
 f.flat(0,.002,-(d+t.offset)*.5,w,d-t.offset,floor,material)
 f.box(0,height+.083,-d*.5,w,.157,d,0xfff7eb,M.MATTE,32)
 let dw=f.sub(0,-d+.018)
 for(let [q,W]of [[dw,w],...[1,-1].map(s=>[f.sub(s*(half-.029),-d*.5,s*pi/2),d])]){
  q.front(0,height*.5,0,W,height+.023,wall,M.MATTE)
  q.box(0,.063,.02,W,.124,.041,trim,M.PLANK)
  if(l){
   q.box(0,.129,.028,W,.014,.038,trim,M.PLANK)
   q.box(0,height-.044,.037,W,.106,.076,trim,M.PLANK)
  }
 }
 // Join the shallow ledges of the display to the finished floor.
 for(let s of [-1,1]){
  let x=t.door+s*t.opening*.5
  f.flat((x+half*s)*.5,.002,-t.offset*.5,Math.abs(half*s-x),t.offset,floor,material)
 }
}

export function deskItems(f,l,top,books=0x883c22){
 f.box(0,top+.019,0,.219,.038,.166,0x5d5650,M.METAL)
 f.box(0,top+.142,.007,.067,.277,.039,0x4d5152,M.METAL)
 f.box(0,top+.293,0,.459,.293,.042,0x292625,M.METAL)
 if(!l)return
 f.front(0,top+.294,.023,.422,.247,0x637183,M.GLASS)
 for(let [x,w] of [[.002,.353],[.239,.053]])f.box(x,top+.013,.196,w,.023,.116,0xe8e5dd,M.METAL)
 for(let i=0;i<4;i++){
  let p=f.sub(-.408,.082,i*.075,top+i*.023)
  p.box(0,.011,0,.157,.022,.209,i===3?books:0xf2eddc,M.FABRIC)
  p.box(0,.011,0,.151,.016,.211,0xe1d6c4,M.MATTE)
 }
 if(l===2){
  for(let i=0;i<11;i++)f.box(0,top+.027,.158+.008*i,.314,.005,.003,0x58534a,M.MATTE)
  for(let i=0;i<10;i++)f.front(0,top+.205+.021*i,.025,.35,.011,i%3?0x74899b:0xe9e8de,M.MATTE)
 }
}
