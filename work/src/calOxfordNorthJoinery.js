// Exterior woodwork of the apartment court. All dimensions are in
// metres from the finished ground grid. Local +z is the face of a wall.
import {M,pi,tint} from './palette.js'
import {facet,perimeter} from './willowApproachCraft.js'

export const chalk=0xf2ecdf,lime=0xe0dccc,ashlar=0xc4bdab,cedar=0x6c5447,
 iron=0x494840,ashBrown=0x77574b,glass=0x70807e,bronze=0x716752
export function skin(f,l,p,h,c=lime,m=M.CLAP){
 perimeter(f,p,q=>{
  q.front(0,h*.5,0,q.len,h,c,m)
  q.box(0,.247,-.014,q.len+.02,.395,.097,ashlar,M.STUCCO,29)
  if(l){
   q.box(.5*q.len,(h+.371)/2,.011,.085,h-.371,.049,chalk,M.PLANK,13)
   q.box(0,.464,.013,q.len+.068,.034,.075,0xb5b09f,M.PLANK,49)
  }
 })
}
// Close the rake all the way down to its own eaves. The smaller
// gables continue into the crossing roof and have no exposed rear.
export function gable(q,l,w,d,eave,ridge,{
 c=ashBrown,trim=chalk,side=lime,m=M.CLAP,over=.326,rake=.273,back=true,
 vent=false,base=eave-.092,rear=d+rake
}={}){
 const half=w/2,W=half+over,slope=(ridge-eave)/W
 for(let s of [-1,1]){
  const x=s*W
  facet(q,[0,rake,x,rake,x,-rear,0,-rear],u=>ridge-s*slope*u,c,M.SHAKE,.106,tint(trim,.867))
  const sill=eave+over*slope-.08
  if(sill>base+.001){
   const a=q.sub(s*half,0,-s*pi/2)
   a.front(s*d/2,(base+sill)*.5,.002,d,sill-base,side,m)
  }
  q.box(x,eave-.074,(rake-rear)/2,.081,.169,rear+rake+.031,trim,M.PLANK,47)
  if(l)q.box(x,eave-.012,(rake-rear)/2,.118,.058,rear+rake+.061,tint(c,.82),M.METAL,31)
 }
 q.box(0,ridge+.017,(rake-rear)/2,.122,.052,rear+rake+.063,tint(c,1.108),M.SHAKE,31)
 for(let far of back?[false,true]:[false]){
  const r=far?q.sub(0,-d,pi):q
  const h=Math.max(base,eave+slope*over-.078)
  if(h>base+.001)r.front(0,(h+base)/2,.003,w,h-base,side,m)
  r.b.tri(r.p(-half,h,.003),r.p(half,h,.003),r.p(0,ridge-.075,.003),side,m)
  for(let s of [-1,1]){
   r.beam([0,ridge-.067,rake],[s*W,eave-.067,rake],.172,.111,trim,M.PLANK)
   if(l)r.beam([0,ridge-.006,rake+.04],[s*W,eave-.006,rake+.04],.053,.058,c,M.PLANK)
  }
  if(!l||!vent||far)continue
  const t=r.sub(0,.024,0,ridge-.553)
  t.box(0,0,0,.663,.298,.071,trim,M.PLANK,29)
  t.front(0,0,.042,.584,.219,iron,M.MATTE)
  for(let j=-2;j<=2;j++)t.box(0,j*.044,.056,.581,.023,.055,ashlar,M.PLANK,29)
 }
}
export function hip(q,l,w,d,eave,ridge,c=ashBrown,trim=chalk,cut=d/2-w/2){
 const W=w/2,D=d/2,drop=ridge-eave
 for(let s of [-1,1]){
  facet(q,[s*W,D,s*W,-D,0,-cut,0,cut],x=>ridge-s*drop*x/W,c,M.SHAKE,.116,trim)
  facet(q,[W,s*D,-W,s*D,0,s*cut],(x,z)=>ridge-drop*(s*z-cut)/(D-cut),c,M.SHAKE,.116,trim)
  q.box(W*s,eave-.069,.003,.107,.177,d+.018,trim,M.PLANK,47)
  q.box(.002,eave-.069,s*D,w+.039,.173,.117,trim,M.PLANK,47)
  if(l)for(let t of [-1,1])q.beam([0,ridge+.021,s*cut],[W*t,eave+.014,D*s],.056,.082,tint(c,1.139),M.SHAKE)
 }
 // A horizontal soffit covers the changing set-back of the walls.
 q.box(0,eave-.116,0,w-.07,.048,d-.066,tint(trim,.839),M.PLANK,32)
 q.box(0,ridge+.012,0,.137,.061,2*cut+.064,tint(c,1.109),M.SHAKE,31)
}
export function sash(q,l,x,y,w,h,n=1,drop=.538,trim=chalk,grids=0){
 const r=q.sub(x,.033,0,y),c=tint(trim,.859),stride=(w-.071)/n
 r.box(0,0,0,w+.109,h+.141,.079,c,M.PLANK,29)
 for(let i=0;i<n;i++){
  const u=(i+.5-n/2)*stride,sw=stride-.049,H=h-.082
  if(drop<1)r.front(u,-drop*H/2,.045,sw,H*(1-drop),glass,M.WINDOW)
  if(drop)r.front(u,(1-drop)*H/2,.047,sw,H*drop,0xbaafa0,M.BLINDS)
  if(!l)continue
  r.box(u,0,.065,sw,.038,.041,trim,M.PLANK,61)
  if(i)r.box(u-.5*stride,0,.06,.072,h+.028,.053,trim,M.PLANK,13)
  if(l===2&&grids){
   for(let j=1;j<grids;j++)r.box(u+sw*(j/grids-.5),H*.251,.058,.021,H*.47,.026,trim,M.METAL,13)
   r.box(u,H*.243,.058,sw,.022,.024,trim,M.METAL,61)
  }
 }
 if(!l)return
 for(let s of [-1,1]){
  r.box(.5*w*s,0,.051,.093,h+.077,.099,trim,M.PLANK,13)
  r.box(0,s*h/2,.053,w+.12,.091,.102,trim,M.PLANK,61)
 }
 r.box(0,-.5*h-.058,.064,w+.188,.071,.18,trim,M.PLANK,61)
}
export function stovepipe(f,l,x,z,y,h,c=0xa1998a,round=false){
 if(!l)return
 const r=f.sub(x,z,0,y)
 if(round){
  r.pole(0,0,-.12,h+.102,.096,c,M.METAL,.093,7,false)
  r.pole(0,0,h-.084,.108,.116,iron,M.METAL,.119,8,false)
  r.pole(0,0,h+.02,.071,.168,c,M.METAL,.083,9,'end')
 }else{
  r.box(0,h*.5-.17,0,.471,h+.313,.379,c,M.STUCCO,15)
  r.box(0,h-.024,0,.514,.066,.427,tint(c,.896),M.STUCCO)
  r.box(0,h+.071,0,.343,.161,.271,iron,M.METAL,15)
  r.box(0,h+.148,0,.421,.076,.342,bronze,M.METAL,31)
 }
}
export function postLight(q,l,x,y){
 q.box(x,y,.049,.138,.251,.099,iron,M.METAL,29)
 q.box(x,y,.148,.153,.223,.154,0xffe8bc,M.GLOW,29)
 if(!l)return
 for(let j of [-1,1]){
  q.box(x,y+.111*j,.14,.183,.028,.191,iron,M.METAL,29)
  q.box(x+.074*j,y,.221,.018,.243,.022,iron,M.METAL,13)
 }
}
export function cottageDoor(q,l,x,y,c=0x665448,w=.944,trim=chalk,drop=0){
 const r=q.sub(x,.04,0,y)
 r.box(0,1.054-drop/2,.013,w+.193,2.132-drop,.133,tint(trim,.854),M.PLANK,29)
 r.front(0,1.028-drop/2,.086,w,2.066-drop,c,M.PLANK)
 r.front(0,1.528-drop/2,.093,w-.224,.815-drop,0x516466,M.WINDOW)
 if(!l)return
 for(let s of [-1,1]){
  r.box(s*(w/2+.038),1.043-drop/2,.082,.094,2.102-drop,.054,trim,M.PLANK,13)
  r.box(.173*s,1.524-drop/2,.112,.026,.834-drop,.036,tint(c,1.314),M.PLANK,13)
  r.front(s*(w*.226),.571,.092,.36*w,.799,tint(c,.842),M.PLANK)
  r.front(s*(w*.226),.569,.095,.291*w,.717,tint(c,1.112),M.PLANK)
 }
 r.box(0,2.101-drop,.101,w+.251,.124,.086,trim,M.PLANK,61)
 r.box(0,.024,.12,w+.108,.043,.15,ashlar,M.STONE,29)
 r.box(.394,.957,.112,.068,.174,.051,bronze,M.METAL,29)
 r.ball(.394,.973,.167,.041,0xbda26f,M.CHROME,.041,.048,6)
 if(l===2)for(let k=0;k<2;k++)r.box(0,1.388+.287*k-drop*(k+1)/3,.101,w-.246,.034,.031,c,M.PLANK,61)
}
// Each landing has a low concrete cheek and a fine wrought handrail.
// Doors stay shut. Collision follows the outer edge of the bottom step.
export function stoop(q,l,g,x,y=.617,n=3,w=1.321,d=.742,sides=[-1,1]){
 const a=q.sub(x,0),z=d+(n-1)*.283,step=(y-.149)/n
 if(g){g.rect(a,0,z*.5,w,z,.046);return}
 a.box(0,y*.5,0,w,y,d*2,0xc7bcaa,M.CONCRETE,29)
 for(let j=0;j<n-1;j++){
  const h=y-step*(j+1),v=d+.283*(j+.5)
  a.box(0,h*.5,v,w-.012*j,h,.285,0xb8ad9f,M.CONCRETE,29)
  if(l)a.box(0,h-.018,v+.132,w-.02,.052,.076,0xcfc4b6,M.CONCRETE,29)
 }
 for(let s of sides){
  const r=a.sub(s*(w/2-.037),0)
  r.box(0,y*.507,d/2,.102,y+.063,d,0xbfae9a,M.CONCRETE,29)
  const top=d-.061,base=z-.052
  r.pipe([0,y+.877,.048],[0,y+.877,top],.028,iron,M.METAL,.027,6)
  r.pipe([0,y+.877,top],[0,1.062,base],.028,iron,M.METAL,.027,6)
  for(let v of [.116,top,base])r.pole(0,v,v===base?.21:y-.022,.917,.029,iron,M.METAL,.029,6)
  if(l===2){
   for(let j=1;j<5;j++)r.pole(0,.116+(top-.116)*j/5,y,.876,.013,iron,M.METAL,.014,4,false)
   for(let j=1;j<n*2;j++){
    const v=top+(base-top)*j/(n*2),h=y+.877+(1.062-y-.877)*j/(n*2)
    const h0=y-(1+Math.floor((v-d)/.283))*step
    r.pole(0,v,h0,h-h0,.013,iron,M.METAL,.013,4,false)
   }
  }
 }
}
