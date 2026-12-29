import {steaming} from './kettle.js'
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'

// Local +Z is out to the sidewalk. Ranges along each facade run in local X.
// Cut the opening out of the wall, return on the two jambs, then let the
// individual shop continue behind the property line.
export const lime=0xf3e4cb,wash=0xe6cfad,oak=0x624030,aged=0x493328,gild=0xc09650
export function panel(f,x,X,b,t,c=lime,m=M.STUCCO,z=0){
 if(X>x&&t>b)f.front((x+X)*.5,(b+t)*.5,z,X-x,t-b,c,m)
}
export function walls(f,x,X,b,t,holes,c,m=M.STUCCO){
 let a=x
 for(const [u,w,h,H] of holes.slice().sort(([v],[w])=>v-w)){
  panel(f,a,u-w/2,b,t,c,m)
  panel(f,u-w/2,u+w/2,b,h,c,m)
  panel(f,u-w/2,u+w/2,H,t,c,m)
  a=u+w/2
 }
 panel(f,a,X,b,t,c,m)
}
export function sash(f,l,x,w,b,t,c,frame=oak,n=2,bar=0,d=.177,beam=.056,glow=0xc1b7a8){
 let v=reveal(f,x,w,b,t,d,c)
 pane(v,0,w,b,t,n,frame,23,l,0,bar,beam,glow)
 f.box(x,b-.035,.016,w+.143,.096,.179,tint(c,.89),M.STONE,29)
 return v
}
export function bracket(f,l,w,h,r,dx=.678,c=aged,th=.13){
 let n=max(2,round((w-.31)/dx))
 for(let i=0;i<=n;i++){
  let x=(w-.31)*(i/n-.5)
  f.box(x,h-th*.716,r*.5,th,th*1.435,r,c,M.PLANK)
  if(l===2)f.beam([x,h-th*2.426,0],[x,h-th*1.732,r*.686],th*.92,th*.92,c,M.PLANK)
 }
}
export function redTile(f,l,w,y,z,d,h,c=0xa5573d,r=.38){
 f.box(0,y-.059,z+d-.092,w,.104,.197,aged,M.PLANK)
 f.box(0,y-.072,z+d-r*.5,w,.061,r,tint(oak,.88),M.PLANK,32)
 tiles(f,0,y,z,w,d,h,c,l)
 if(l)bracket(f.sub(0,z+d-r),l,w,y-.106,r-.022,.808)
}
export function balcony(f,l,w,y,d,c=aged,h=1.014){
 f.box(0,y-.084,d/2,w,.17,d,c,M.PLANK)
 bracket(f,l,w,y-.162,d,.79,c,.156)
 let sides=[f.sub(0,d-.031),...[-1,1].map(s=>f.sub(s*(w/2-.045),d*.5,-s*pi/2))]
 for(let [j,q] of sides.entries()){
  let L=j?d:w
  for(let H of [y+.062,y+h])q.box(0,H,0,L,.089,.117,c,M.PLANK)
  if(!l)continue
  let n=ceil((L-.08)/.133)
  for(let k=0;k<=n;k++)q.box((L-.08)*(k/n-.5),y+h*.5,0,k%11?.051:.089,h,.069,tint(c,k%11?1.2:1),M.PLANK,13)
 }
}
export function lantern(f,x,y,z,l,hang=false,c=iron){
 if(!l)return
 let q=f.sub(x,z,0,y)
 q.pole(0,0,.202,.072,.161,c,M.METAL,.041,6)
 q.pole(0,0,-.149,.351,.102,0xffdb99,M.GLOW,.138,6)
 q.pole(0,0,-.191,.056,.074,c,M.METAL,.123,6)
 if(hang)q.pole(0,0,.263,hang,.016,c,M.METAL,.016,5)
 else q.beam([0,.339,-.249],[0,.22,0],.036,.04,c,M.METAL)
 if(l===2)for(let j=0;j<6;j++){
  let v=q.sub(0,0,j*pi/3)
  v.beam([0,-.173,.099],[0,.217,.138],.016,.019,c,M.METAL)
 }
}
export function emblem(id,w,h,lines,bg=''){
 return pic('lanes-'+id,w,h,(g,w,h)=>{
  if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}
  for(let [text,x,y,W,H,font='Sans',bold=520,track=2,col='#fff',slant=false] of lines)textFit(g,text,x,y,W,H,font,bold,col,track,slant)
 })
}
export function menu(q,x,y,z,w,h,name,l,frame=oak,fg=0x352622,bg=0xffefd3){
 if(l<2)return
 let svg=pic('lanes-bill-'+name,104,138,(g,w,h)=>{
  g.fillStyle=hex(bg);g.fillRect(0,0,w,h)
  g.strokeStyle=hex(fg);g.strokeRect(3,3,98,132)
  textFit(g,name,52,18,84,13,'Fraunces',480,hex(fg),4)
  g.fillStyle=hex(fg)
  let R=rng(81913)
  for(let j=0;j<11;j++){
   let Y=33+j*9
   g.fillRect(11,Y,R.b(36,66),1.9);g.fillRect(86,Y,R.b(6,9),1.9)
   g.fillRect(11,Y+3,R.b(15,56),1)
  }
 })
 q.box(x,y,z,w+.069,h+.081,.096,frame,M.PLANK)
 q.front(x,y,z+.05,w,h,0xffffff,M.SIGN,svg)
}
export function cups(f,l,x,y,z,c=0xf8f7e9,coffee=0x422916){
 if(l<2)return
 f.pole(x,z,y,.014,.092,c,M.MATTE,.092,9)
 f.pole(x,z,y+.013,.096,.034,c,M.MATTE,.049,9)
 f.pole(x,z,y+.109,.002,.043,coffee,M.MATTE,.043,9)
 if(y<1)steaming(f,x,y+.112,z,.806)
 f.ring(x+.05,y+.069,z,.013,.017,.008,c,M.MATTE,8,-2,2)
}
// Repeated pendant shades with recessed warm bulbs.
export function pendants(q,l,x,z,y,top,w,n,color,metal=iron){
 if(!l)return
 for(let j=0;j<n;j++){
  let X=x+(max(1,n-1)===1&&n===1?0:j/(n-1)-.5)*w
  q.pole(X,z,y+.209,max(.03,top-y-.209),.014,metal,M.METAL,.014,5)
  q.pole(X,z,y,.212,.196,color,M.METAL,.066,l===2?12:7)
  q.pole(X,z,y-.027,.03,.155,0xffdd97,M.GLOW,.16,9)
 }
}
export function bottle(q,l,x,y,z,c,width=.046,h=.328,tag=paper){
 if(l<2)return
 q.pole(x,z,y,h*.687,width,c,M.METAL,width,6)
 q.pole(x,z,y+h*.675,h*.116,width,c,M.METAL,width*.417,6)
 q.pole(x,z,y+h*.786,h*.208,width*.417,c,M.METAL,width*.385,6)
 q.front(x,y+h*.318,z+width+.001,width*1.57,h*.316,tag)
}
export function bottleRack(q,l,x,z,w,y,n,wood=oak,colors=[0x242823,0x3e3426,0x342227]){
 if(!l)return
 let f=q.sub(x,z),R=rng(x+z+43)
 f.box(0,y+n*.214,-.16,w,.428*n,.124,tint(wood,.679),M.PLANK)
 for(let d of [-1,1])f.box((w-.061)*.5*d,y+n*.214,-.036,.062,.428*n,.331,wood,M.PLANK)
 for(let i=0;i<n;i++){
  let Y=y+i*.428
  f.box(0,Y,-.015,w,.041,.272,wood,M.PLANK)
  if(l===2)for(let j=0;j<(w-.25)/.137;j++)if(R()>.11)bottle(f,l,.134-w/2+j*.137,Y+.02,.045,R.pick(colors),R.b(.032,.046),R.b(.286,.348),R.pick([0xffedca,0x9c6c44,0xb79a7b]))
 }
}
