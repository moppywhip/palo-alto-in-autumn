// The glazing fills the smaller transverse gable on Cambridge. The
// colored pieces make a new abstract pattern. Their dark gaps are the
// lead lines and the tall rectangular sections have projecting stiles.
import {M,rng,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const cedar=0x915850,rose=0xbc8977,lead=0x382f33,stone=0xbc886c
const colors=[0x645171,0x82475c,0x53637e,0x38485b,0x444264,0x633f4c,0x84677f,
 0xba9a7c,0x657385,0x805d68,0x6f4f58,0x6d5568,0x825467,0x414e5e,0x885352]
const x0=5.217,z0=3.521,apex=10.73,half=3.354,edge=3.015
const top=x=>apex-Math.abs(x)*(apex-edge)/half
function paneWeave(q,l){
 const r=rng(606383)
 q.front(0,1.526,.021,4.285,2.901,0xaa7365,M.BOARD_SCREEN)
 q.front(0,2.938,.023,6.301,.234,lead,M.MATTE)
 q.b.tri(q.p(-3.291,3.007,.012),q.p(3.291,3.007,.012),q.p(0,10.634,.012),lead,M.MATTE)
 // The central spine and both sloping stone returns carry the load.
 for(let k=-6;k<6;k++){
  const x=k*.519+.031,X=(k+1)*.519-.031
  const H=top(Math.max(Math.abs(x),Math.abs(X)))-.294
  const w=X-x,base=[2.829,2.829,1.694,1.437,1.437,1.929,1.091,1.091,1.927,2.834,2.834,2.834][k+6]
  q.front((X+x)*.5,(H+base)*.5,.031,w,H-base,0x9b8472,M.METAL)
  if(l===0){
   q.front((X+x)*.5,(H+base)*.5,.052,w,H-base,r.pick(colors),M.GLAZE)
   continue
  }
  const h=H-base,n=Math.ceil(h/.812)
  const cut=(i,t)=>[x+w*t,base+h*i/n]
  for(let j=0;j<n;j++){
   const a=cut(j,0),b=cut(j,1),c=cut(j+1,1),d=cut(j+1,0)
   const m=[x+w*r.b(.281,.674),base+h*(j+r.b(.243,.736))/n]
   const glass=(a,b,c)=>{
    const X=(a[0]+b[0]+c[0])/3,Y=(a[1]+b[1]+c[1])/3
    const pt=([u,v])=>q.p(X+(u-X)*.944,Y+(v-Y)*.938,.045)
    q.b.tri(pt(a),pt(b),pt(c),tint(r.pick(colors),r.b(.791,1.18)),M.GLAZE)
   }
   for(let [i,u]of [[a,b],[b,c],[c,d],[d,a]])glass(i,u,m)
  }
  const high=Math.max(top(x),top(X))-.236
  q.b.tri(q.p(x,H+.008,.048),q.p(X,H+.008,.048),q.p(k<0?X:x,high,.048),
    r.pick(colors),M.GLAZE)
  if(k%2===0)q.box((X+x)*.5,(base+H)/2,.069,.022,H-base,.019,0x916861,M.METAL)
 }
 for(let j=-6;j<=6;j++){
  const x=j*.519,t=top(x)-.175
  const w=Math.abs(j)===2?.221:j%3===0?.076:.053
  const base=Math.abs(j)<=4?.091:2.817
  q.box(x,(t+base)*.5,.083,w,t-base,.104,Math.abs(j)===2?rose:cedar,M.METAL,29)
 }
 for(let h of [3.174,5.052,6.584,8.762]){
  const w=(apex-h-.166)*2*half/(apex-edge)
  q.box(0,h,.101,Math.min(w,6.291),.065,.067,cedar,M.METAL)
 }
 for(let s of [-1,1]){
  const x=3.241*s
  q.beam([x,3.089,.119],[0,10.614,.119],.132,.161,rose,M.PLANK)
  q.box(x,1.547,.076,.207,3.112,.181,rose,M.PLANK)
 }
}
function notice(q,l,g){
 // Changeable-letter board, at right angles to the window.
 const p=q.sub(.388,1.246,-1.463)
 if(g){g.rect(p,0,0,2.323,.188,.032);return}
 const ivory=0xfaf2d7
 for(let x of [-1.117,1.117])p.box(x,.862,0,.077,1.521,.097,rose,M.PLANK)
 p.box(0,1.143,0,2.279,.861,.139,cedar,M.PLANK)
 if(!l)return
 for(let side of [0,Math.PI]){
  const a=p.sub(0,0,side)
  a.front(0,1.143,.075,2.174,.773,0x3f3533,M.MATTE)
  for(let i=0;i<5;i++)a.box(0,.824+.153*i,.081,2.094,.016,.013,0x675553,M.METAL)
  for(let [t,y,w,h]of [['WESLEY UNITED',1.394,1.697,.132],['METHODIST CHURCH',1.224,1.808,.137],
   ['SUNDAY WORSHIP',1.047,1.321,.098],['12 PM   •   2 PM',.922,1.188,.098]])
   sign(a,0,y,.096,w,h,t,ivory,'Sans',640,4)
 }
}
export function frontGable(q,l,g){
 const t=q.sub(x0,z0)
 if(g){
  g.rect(t,0,-1.851,6.385,3.742,.064)
  notice(t,l,g)
  return
 }
 t.box(0,1.488,-1.794,6.432,2.991,3.607,stone,M.SPLITFACE,15)
 t.b.tri(t.p(-3.241,2.968,0),t.p(3.241,2.968,0),t.p(0,10.659,0),cedar,M.PLANK)
 for(let s of [-1,1]){
  const x=s*half
  facet(t,[x,.463,x,-3.746,0,-7.525,0,.463],u=>apex-(apex-edge)*u/x,0x85675b,M.SHAKE,.159,0x69483e)
  t.beam([x,edge-.078,.467],[0,apex-.078,.467],.187,.152,rose,M.PLANK)
  t.box(x,2.951,-1.461,.111,.152,4.011,cedar,M.PLANK)
 }
 paneWeave(t,l)
 notice(t,l)
}
