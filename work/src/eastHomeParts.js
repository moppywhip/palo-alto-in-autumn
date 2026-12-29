// Joinery and ground details shared by the older homes off Cowper.
// A building frame runs left to right from the street, +z toward the curb.
import {M,round,ceil,max,min,rng,tint} from './palette.js'
import {clippedBed} from './understory.js'
import {sash} from './carpentry.js'
import {bush,tuft} from './garden.js'

export const pair=[-1,1],ink=0x42382d,slate=0x524d46,soapstone=0xbeb5a5,putty=0xe9e2d2
export const willow=0x4c693c,boxwood=0x425632,loam=0x6d533b,oxblood=0x8f5243
export function skin(q,x,z,w,d,base,top,c,m=M.CLAP){
 q.box(x,(top+base)/2,z,w,top-base,d,c,m,31,[.775,.775,1,1])
}
export function molding(q,l,x,y,z,w,c,shadow=0){
 q.box(x,y,z+.056,w,.155,.143,c,M.PLANK,31)
 if(!l)return
 q.box(x,y+.083,z+.099,w+.054,.061,.211,tint(c,1.053),M.PLANK)
 q.box(x,y-.064,z+.07,w+.029,.048,.164,shadow||tint(c,.85),M.PLANK)
 if(l===2)q.box(x,y+.045,z+.074,w+.033,.037,.167,tint(c,.95),M.PLANK)
}
export function dentils(q,l,x,y,z,w,c,spacing=.192){
 if(!l)return
 const n=round(w/spacing)
 q.box(x,y+.064,z+.048,w,.056,.113,c,M.PLANK,31)
 if(l===2)for(let i=0;i<n;i++)q.box(x+w*((i+.5)/n-.5),y,z+.028,.094,.117,.076,c,M.PLANK,61)
}
export function sashCap(q,l,x,z,b,t,w,n,c,lights=1,glass=0x9a9c98,band=c){
 sash(q,x,(t+b)/2,z,w,t-b,n,c,l,lights,glass)
 if(!l)return
 q.box(x,b-.157,z+.063,w+.159,.105,.081,band,M.PLANK,29)
 molding(q,l,x,t+.153,z,w+.297,band)
 if(l<2)return
 for(let s of pair){
  const u=x+s*(w/2+.088)
  q.box(u,(t+b)/2,z+.044,.071,t-b+.221,.088,band,M.PLANK,29)
  q.box(u,t+.035,z+.078,.135,.141,.137,band,M.PLANK)
  q.disk(u,t+.036,z+.149,.047,.047,tint(band,.742),M.PLANK,9)
  q.disk(u,t+.036,z+.153,.032,.032,c,M.PLANK,8)
 }
}
export function chimney(q,l,w,d,y,t,c=0x9d6048,cap=0xb39c82){
 const gap=.049
 q.box(0,(t+y)/2,0,w,t-y,d,c,M.BRICK,31)
 q.box(0,t-.084,0,w+.201,.139,d+.194,cap,M.STONE)
 if(!l)return
 for(let i=0;i<3;i++)q.box(0,t-.193-.088*i,0,w+.145-.041*i,.087,d+.148-.038*i,tint(c,1.19-.056*i),M.BRICK)
 if(l===2){
  q.box(0,t+.095,0,w-.153,.223,d-.146,0x362f2b,M.METAL)
  q.box(0,t+.227,0,w+.02,gap,d+.017,0x5c5043,M.METAL)
 }
}
// A row of stepped shadows under narrow scalloped cedar shingles.
export function scallops(q,l,x,y,z,w,h,c,step=.156,drop=.116){
 if(l<2)return
 const n=round(w/step),k=round(h/drop)
 for(let row=0;row<k;row++){
  const d=h/k,r=w/n/2,m=row%2
  const base=y+row*d
  const v=z+.005*(row%2)
  for(let a=0;a<n-m;a++){
   const u=x-w/2+(2*a+1+m)*r
   const col=tint(c,.89+(row*13+a*7)%9*.009)
   q.b.quad(q.p(u-r,base+d*.53,v),q.p(u-r*.583,base+d*.141,v),q.p(u+r*.583,base+d*.141,v),q.p(u+r,base+d*.53,v),col,M.PLANK)
   q.front(u,base+d*.762,v,2*r-.006,d*.49,col,M.PLANK)
  }
 }
}
export function landing(q,l,w,depth,t,n=6,c=soapstone,rail=0){
 const rise=(t-.137)/n,d=depth/n
 q.box(0,t*.395,depth*.151,w,t*.774,depth*.337,tint(c,.817),M.CONCRETE)
 for(let j=0;j<n;j++){
  const top=t-j*rise,z=(j+.5)*d
  q.box(0,top*.5,z,w,top,d+.003,c,M.CONCRETE,29)
  q.box(0,top-.023,z+.023,w+.022,.053,d+.054,tint(c,1.124),M.STONE,31)
  if(l===2)q.front(0,top-.064,z+.51*d,w-.019,.02,tint(c,.597))
 }
 if(!rail)return
 for(let s of pair){
  const x=s*(w*.5-.04),P=[x,t+.866,-.166],Q=[x,.951,depth+.111]
  q.pipe(P,Q,.034,rail,M.METAL,.034,7)
  for(let a of [.109,.879]){
   const z=P[2]+(Q[2]-P[2])*a,y=P[1]+(Q[1]-P[1])*a
   q.pole(x,z,y-.971,.97,.026,rail,M.METAL)
  }
 }
}
export function pave(q,w,d,y=.137,c=soapstone,m=M.CONCRETE,count=0){
 const k=count||max(1,round(d/1.557))
 q.flat(0,y-.0025,d/2,w,d,0x675b4d,m)
 for(let i=0;i<k;i++)q.flat(0,y,d*(i+.5)/k,w-.022,d/k-.016,tint(c,.966+(i*7)%4*.017),m)
}
export function border(q,l,w,d,h,c=willow,flower=0,seed=0,row=false){
 const R=rng(seed||q.x+q.z*7.87),n=ceil(w/min(1.322,d*.924))
 q.flat(0,.132,0,w,d,loam,M.SOIL)
 if(row&&q.b.growth){
  clippedBed(q,0,0,w,h*(flower?.859:.976),c,l,d*.958,seed,.132)
  if(!flower)return
 }else if(row)q.box(0,.119+h*.368,0,w,.626*h,d*.681,tint(c,.695),M.MOSS,31)
 if(!l)return
 for(let j=0;j<n;j++){
  let v=R.b(-.152,.152)*d,u=w*((j+.5)/n-.5)
  let height=h*(row?R.b(.93,1.089):R.b(.707,1.257))
  let col=tint(c,R.b(.852,1.182)),r=min(.847,d*R.b(.472,.636))
  bush(q,u,.124,v,r,height,col,R,l,flower&&R()>.278?flower:0)
  if(l>1&&!row&&R()>.368)tuft(q,u+r*.338,.121,d*.405,r*.927,R.b(.186,.411),tint(c,1.231),R)
 }
}
export function curbGate(f,l,w,h,c,bars=0,style=false){
 const m=bars?M.METAL:M.PLANK
 for(let s of pair){
  let x=s*w/2
  f.box(x,.215+h/2,0,.148,h+.172,.137,c,m,31)
  f.box(x,h+.318,0,.191,.054,.199,c,m)
  if(style&&l===2)f.ball(x,h+.402,0,.079,c,m,.091,.079,7)
 }
 for(let y of [.305,.153+h-.16])f.box(0,y,-.03,w,.087,.081,c,m)
 const n=round(w/(bars||.146))
 if(!l){f.front(0,.151+h/2,.013,w,h,tint(c,.806),m);return}
 for(let i=1;i<n;i++){
  let x=w*(i/n-.5)
  f.box(x,.14+h/2,.022,bars?.041:.105,h,.052,c,m,61)
  if(l>1&&style&&!bars)f.b.tri(f.p(x-.053,.14+h,.049),f.p(x+.053,.14+h,.049),f.p(x,.245+h,.049),c,m)
 }
}


// Palo Alto's domestic wheeled carts. Set the hinge on the back and leave
// the sidewalk clear, even at the handles. A cart is about 61 cm wide.
export function cart(q,l,c=0x2e4b60,h=.991){
 const base=.141,t=base+h
 q.box(0,base+h*.48,-.017,.569,h*.883,.593,c,M.PLA,31)
 q.box(0,base+h*.723,.024,.601,h*.439,.637,tint(c,1.061),M.PLA)
 q.box(0,t-.013,.033,.656,.093,.726,tint(c,1.104),M.PLA)
 if(!l)return
 q.box(0,t+.068,.054,.541,.078,.593,c,M.PLA)
 q.box(0,t-.043,-.356,.718,.067,.059,tint(c,.759),M.PLA)
 q.box(0,t-.052,.407,.269,.056,.06,tint(c,.812),M.PLA)
 for(let s of pair){
  q.pipe([s*.199,base+.122,-.24],[s*.322,base+.122,-.24],.122,0x292824,M.PLA,.122,9)
  q.pipe([s*.317,base+.122,-.24],[s*.335,base+.122,-.24],.052,0x545249,M.METAL,.052,7)
  q.box(.171*s,t+.107,.033,.036,.042,.601,tint(c,.893),M.PLA)
  if(l>1)q.box(.221*s,base+h*.689,.342,.037,h*.433,.023,tint(c,.942),M.PLA)
 }
 if(l===2){
  q.box(0,base+h*.751,.346,.146,.071,.017,0x929389)
  q.front(0,base+h*.754,.357,.11,.033,0x343936)
 }
}
