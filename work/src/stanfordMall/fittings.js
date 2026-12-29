// Joinery helpers for clothing stores. Coordinates always denote real
// objects, so displays and seats can share their measured collision boxes.
import {M,pi,TAU,rng,tint,sin,cos,max,round,ceil} from '../palette.js'
import {sign} from '../atlas.js'
import {form,handbag,shoe,stack,folded,jacket} from './merch.js'
import {casework,display,desk,rack,rounded} from './retail.js'
import {black,brass,chrome,milk,rail,glow} from './shopfront.js'
import {leafPot,ring} from './salon.js'

const walnut=0x956644,metal=0x544939
export function mirror(q,l,w,h,trim=brass,base=.121,thick=.087){
 q.box(0,base+h*.5,0,w,h,thick,trim,M.METAL)
 for(let s of [-1,1])q.sub(0,0,s===1?0:pi).front(0,base+h*.5,thick*.5+.003,w-.076,h-.073,0xece9de,M.MIRROR)
 if(l===2)for(let s of [-1,1])q.box(s*(.5*w-.029),base+h*.5,thick*.5,.013,h-.042,.009,glow,M.GLOW)
}
export function riser(q,l,w,d,h,c,m,looks,free=false){
 q.box(0,h*.46,0,w-.079,h*.919,d-.071,tint(c,.838),m,15)
 q.box(0,h-.026,0,w,.054,d,c,m,31)
 if(!l)return
 for(let [x,z,a,color,skirt=false,k=1]of looks)form(q.sub(x,z,a,h),l,color,skirt,k,!free)
}
export function wardrobe(p,l,w,d,h,wood,trim,tones,kind=0,under=0){
 const oak=tint(wood,.787)
 p.box(0,h*.5,-d*.5+.028,w,h,.056,oak,M.MAPLE)
 for(let s of [-1,1])p.box((w-.061)*s*.5,h*.5,0,.061,h,d,wood,M.MAPLE)
 p.box(0,h-.06,0,w,.119,d,wood,M.MAPLE)
 p.box(0,.104,0,w,.207,d,wood,M.MAPLE,31)
 if(!l)return
 const t=Math.min(h-.541,1.973)
 if(under===0||under===1){
  p.box(0,t+.104,0,w-.098,.055,d-.038,wood,M.MAPLE)
  rack(p,w-.154,l,tones,kind,trim,t,true)
  const R=rng(p.x-p.z)
  const n=Math.floor(w/.624)
  for(let i=0;i<n;i++){
   const q=p.sub((i+.5-n*.5)*.598,.012,(R()-.5)*.266,t+.133)
   if(i%3===under)handbag(q,tones[(2*i+1)%tones.length],l,1.155,1)
   else stack(q,R.pick(tones),R()>.667?l:1,R,2+i%3)
  }
 }else{
  const n=4
  const R=rng(p.z*.332-p.x*.619)
  const count=max(1,round(w/.577))
  for(let i=0;i<n;i++){
   let y=.225+i*(h-.632)/n
   p.box(0,y-.027,0,w-.119,.054,d-.023,wood,M.MAPLE,31)
   for(let j=0;j<count;j++){
    const q=p.sub((j+.5-count*.5)*(w-.112)/count,0,0,y)
    if(under===3||i===0){
     const c=R.pick(tones)
     for(let s of [-1,1])shoe(q.sub(s*.087,0,-.327),c,l,1,i%2===1)
    }else if(under===4||i===2&&j%2)handbag(q,R.pick(tones),l,1.143,(i+j)%3)
    else stack(q,R.pick(tones),l,R,3+i%2)
   }
  }
 }
 p.box(0,h-.132,d*.381,w-.081,.014,.041,glow,M.GLOW)
 if(l===2)for(let s of [-1,1])p.box((w-.063)*s*.5,h*.5,d*.504,.019,h,.016,trim,M.METAL,1)
}
export function fineRail(p,l,w,tones,kind=3,trim=chrome,light=false){
 if(l)rack(p,w-.097,l,tones,kind,trim,1.766,light)
 if(!light)return
 for(let s of [-1,1])p.box((w-.102)*s*.456,1.177,-.137,.051,2.352,.062,trim,M.METAL)
 p.box(0,.101,0,w,.2,.564,tint(tones[0],1.091),M.MAPLE,31)
 p.box(0,2.323,.036,w,.068,.432,trim,M.METAL,63)
 if(l===2)p.box(0,2.278,.14,w-.079,.022,.062,glow,M.GLOW)
}
export function fitting(q,l,w,h,c,trim,drape,signage='F I T T I N G'){
 q.box(0,h*.5,0,w,h,.114,tint(c,.379),M.STUCCO)
 for(let s of [-1,1])q.box(w*.48*s,h*.5,.065,.136,h,.241,c,M.STUCCO)
 rail(q,-w*.5,w*.5,h-.139,.263,.279,c,.036,M.STUCCO)
 if(!l)return
 const n=ceil((w-.016)/.093)
 const m=(w-.171)/n
 for(let i=0;i<n;i++){
  let f=q.sub((i+.5-n*.5)*m,.076+(i%2)*.038,i%2?.375:-.375)
  f.box(0,h*.47,0,m+.045,h-.431,.066,tint(drape,i%2?.82:1.04),M.FABRIC,5)
 }
 rail(q,-w*.479,w*.479,h-.264,.154,.047,trim,.11)
 if(signage)sign(q,0,h-.139,.178,Math.min(w*.595,1.436),.091,signage,trim,'Sans',586,6)
}
export function placard(q,l,w,h,label,ink=black,stock=milk){
 q.box(0,.016,0,w+.018,.032,.151,ink,M.METAL)
 q.box(0,h*.5,0,w,h,.021,stock,M.MATTE)
 if(l===2)sign(q,0,h*.617,.017,w*.822,.051,label,ink,'Sans',576,3)
}
export function boxRug(q,w,d,c,edge=c){
 q.flat(0,.011,0,w,d,edge,M.FABRIC)
 q.flat(0,.014,0,w-.124,d-.126,c,M.FABRIC)
}
export function spots(f,l,items,fn){
 if(!l)return
 for(let [x,z,w,d,a,k,j]of items)fn(f.sub(x,z,a),w,d,k,j)
}
