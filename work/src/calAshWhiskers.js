// Cheeks and ear cups are part of the miniature head, with separate
// eye and ear ranges for small movements.
import {M,abs,tint,blend} from './palette.js'
import {Frame} from './mesh.js'
import {section,oval,fur,coats,striped,white,black,jet} from './calAshFur.js'
const muzzle=0xffeedb,inner=0xd9928c,lip=0x642e31
const skull=[
 [-.068,.003,.016,.018],[-.056,.005,.045,.044],[-.035,.006,.068,.061],
 [-.008,.005,.079,.069],[.012,.002,.081,.068],[.036,-.001,.074,.06],
 [.052,-.006,.061,.052],[.063,-.01,.043,.04],[.069,-.015,.023,.028],[.071,-.021,.007,.009]
]
function crown(coat){
 const [back,bib,,,dark]=coats[coat]
 return (j,c,s)=>{
  if(coat==='snow'){
   const a=s<-.25?.08:s>.723?.169:j>4?.551:.233
   return blend(back,dark,a)
  }
  if(coat==='domino')return s>.451+c*.128?black:white
  if(coat==='tortie')return c<-.397&&j>=4||s>.331&&c>.352?dark:back
  if(coat==='calico')return s>.195-c*.174?c>0?black:dark:back
  if(j<5)return tint(back,.967+.054*s)
  if(coat==='tux')return s<-.315||abs(c)<.17&&j>=6?white:back
  if(s<-.538)return bib
  if(striped(coat)&&j<7&&s>.81&&abs(c)<.463)return blend(back,dark,.639)
  return back
 }
}
function smile(b,coat,l){
 const [back,bib]=coats[coat]
 const c=coat==='tortie'||coat==='sable'?tint(back,1.259):blend(bib,muzzle,.617)
 oval(b,0,-.043,.053,.031,.017,.023,c,7,4)
 for(let s of [-1,1])oval(b,.016*s,-.026,.065,.021,.016,.016,c,l===2?8:5,4)
 const nose=coat==='sable'||coat==='tortie'?0x433032:0xd88885
 const A=[-.011,-.013,.082],B=[.011,-.013,.082],C=[0,-.024,.083],D=[0,-.016,.088]
 b.tri(C,B,D,nose,fur)
 b.tri(A,C,D,nose,fur)
 b.tri(B,A,D,tint(nose,1.131),fur)
 b.tri([-.009,-.014,.062],A,B,tint(nose,.82),fur)
 if(l!==2)return
 const p=new Frame(b)
 p.pipe([0,-.023,.082],[0,-.033,.08],.0013,lip,fur,.0011,4,false)
 for(let s of [-1,1]){
  p.pipe([0,-.032,.08],[.011*s,-.041,.075],.0012,lip,fur,.0008,4,false)
  p.pipe([.011*s,-.041,.075],[.022*s,-.037,.074],.0008,lip,fur,.0003,4,false)
  for(let j=-1;j<=1;j++){
   const start=[.024*s,-.027+.004*j,.078]
   const bend=[.071*s,-.027+.013*j,.081+.006*j]
   const tip=[(.119-.008*abs(j))*s,-.033+.024*j,.055+.021*j]
   // Both planes meet along the fine, upturned cheek hair.
   b.tri(start,[.024*s,start[1]-.00123,.078],bend,white,fur,[0,1,0])
   b.tri(bend,[bend[0],bend[1]-.00082,bend[2]],tip,white,fur,[0,1,0])
  }
 }
}
function eye(b,l,s,iris,sleep){
 const x=.0345*s,y=.004,z=.063,p=new Frame(b,x,z,-s*.456,y)
 if(sleep){
  for(let j=-2;j<2;j++){
   const pt=t=>[t*.008,.0024*t*t-.002,.004]
   p.pipe(pt(j),pt(j+1),.0022,jet,fur,.0022,4,false)
  }
  return
 }
 const n=l===2?10:7
 p.ball(0,0,0,.0169,jet,fur,.0182,.0089,n)
 if(l===2){
  p.disk(0,0,.0082,.0148,.0162,iris,fur,13)
  p.disk(-.0019*s,.001,.0095,.0101,.0153,jet,fur,12)
  p.disk(-.0041,.009,.0103,.0032,.0037,0xfffbf2,M.PLA,8)
  p.disk(.0041,-.008,.0103,.0016,.0013,0xc7ced3,M.PLA,6)
 }
}
function ear(b,s,coat,l){
 const [,,,ear,dark]=coats[coat]
 const c=coat==='calico'&&s<0?dark:ear
 const shade=coat==='snow'?0xb8756f:inner
 const A=[.016*s,.051,.022],B=[.082*s,.018,-.008],C=[.075*s,.109,-.019]
 const R=[.054*s,.043,-.043],D=[.051*s,.059,.004],tip=[.071*s,.098,-.012]
 const inside=[.029*s,.055,.019],outer=[.074*s,.031,-.002]
 const face=(a,b0,c0,h)=>s<0?b.tri(a,b0,c0,h,fur):b.tri(b0,a,c0,h,fur)
 face(A,B,R,c)
 face(A,R,C,c)
 face(R,B,C,tint(c,.89))
 if(l!==2)return face(B,A,C,c)
 face(A,C,inside,c)
 face(inside,C,tip,tint(c,1.159))
 face(B,outer,C,tint(c,1.145))
 face(outer,tip,C,c)
 face(inside,tip,D,shade)
 face(tip,outer,D,tint(shade,.847))
 face(inside,D,outer,tint(shade,.961))
 face(A,inside,outer,tint(c,1.149))
 face(B,A,outer,c)
}
export function face(b,l,coat,sleep,mark){
 const start=b.vi,[,,,,dark,iris]=coats[coat]
 section(b,l===2?skull:skull.filter((_,i)=>i%2===0),l===2?14:8,crown(coat))
 smile(b,coat,l)
 if(l===2&&striped(coat)){
  const f=new Frame(b)
  for(let s of [-1,1]){
   f.pipe([s*.012,.064,.023],[s*.009,.029,.062],.0055,dark,fur,.001,4,false)
   f.pipe([s*.028,.054,.033],[s*.024,.036,.054],.0048,dark,fur,.001,4,false)
   for(let j=0;j<2;j++)
    f.pipe([s*.066,-.009-j*.012,.047],[s*.08,-.001-j*.017,.015],.001,dark,fur,.0047,4,false)
  }
 }
 mark(1,start,[0,0,0])
 for(let s of [-1,1]){
  let k=b.vi
  eye(b,l,s,iris,sleep)
  mark(sleep?1:s>0?2:3,k,sleep?[0,0,0]:[.0345*s,.004,.063])
  k=b.vi
  ear(b,s,coat,l)
  mark(s>0?5:6,k,[.051*s,.042,-.007])
 }
}
