// Details found on the low-rise flats and professional offices around Homer.
import {M,pi,max,min,ceil,round,abs,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {pair,pave} from './eastHomeParts.js'

export const porcelain=0xf2ede0,gunmetal=0x453f32
// Horizontal sliding sash with the narrow outer lights and unobtrusive
// aluminum tracks on the postwar buildings. Blind drops vary by apartment.
export function slider(f,l,x,y,z,w,h,n=2,c=porcelain,drop=0,glass=0xa3a396){
 const q=f.sub(x,z,0,y)
 q.front(0,0,.018,w+.058,h+.054,0x50493f,M.PLA)
 q.front(0,0,.024,w,h,glass,M.WINDOW,[0,0,1,1])
 if(!l){
  q.front(0,-h*.5,.037,w+.091,.083,c)
  for(let s of pair)q.front(s*w*.5,0,.039,.067,h,c)
  return
 }
 for(let s of pair){
  q.box(0,s*h*.5,.048,w+.083,.055,.081,c,M.METAL,29)
  q.box(w*.5*s,0,.042,.061,h+.092,.092,c,M.METAL,29)
 }
 for(let i=1;i<n;i++){
  let u=n===3?w*(i-1.5)*.499:w*(i/n-.5)
  q.box(u,0,.055,.061,h,.058,c,M.METAL,29)
  if(l===2){
   q.front(u+.024,0,.087,.014,h,tint(c,.67))
   q.box(u-.009,-.014,.097,.021,.092,.035,tint(c,.788),M.METAL,29)
  }
 }
 if(drop){
  let h0=h*min(abs(drop),.969),u=drop<0?-1:1
  if(drop>0)q.front(0,(h-h0)*.5,.031,w-.072,h0,tint(0xc4c1b3,.978-.35*(1-drop)),M.BLINDS,[0,0,1,max(.197,h0*.683)])
  else for(let s of pair){
   let width=w*min(.42,.492*abs(drop))
   q.front((w-width-.042)*.5*s,0,.034,width,h-.061,0xc1b39d,M.FABRIC)
   if(l===2)for(let j=.06;j<width;j+=.098)q.front((w*.5-j)*s,0,.037,.022,h-.077,0x968e7b)
  }
 }
 if(l===2){
  q.box(0,-h*.5-.047,.034,w+.169,.054,.154,tint(c,.857),M.METAL,21)
  q.front(0,-h*.5+.064,.047,w-.097,.017,tint(c,.657))
  q.front(0,h*.5-.071,.041,w-.103,.027,tint(c,.71))
 }
}
export function siding(f,l,w,b,t,c,step=.116){
 f.front(0,(b+t)*.5,.008,w,t-b,c,M.PLANK)
 if(l===2){
  let n=ceil((t-b)/step)
  for(let j=0;j<n;j++)f.box(0,b+(j+.5)*(t-b)/n,.019,w,.015,.021,tint(c,.852),M.PLANK,17)
 }
}
export function stack(f,l,w,d,h,c,seed=0){
 f.box(0,h*.5,0,w,h,d,tint(c,.9),M.SPLITFACE,31)
 f.box(0,h-.053,0,w+.066,.122,d+.083,tint(c,.756),M.STONE,31)
 f.box(0,h+.135,0,w*.572,.229,d*.711,gunmetal,M.METAL,31)
 f.box(0,h+.271,0,w*.689,.053,d*.853,0x2c2924,M.METAL)
 if(l<2)return
 const R=rng(seed+82.31)
 for(let y=.179;y<h-.205;){
  let k=min(h-.198-y,R.b(.084,.195))
  if(k<=.005)break
  for(let x=0;x<w;){
   let a=min(w-x,R.b(.166,.545))
   f.box(x+(a-w)/2,y+k/2,(d+.018)/2,max(.028,a-.009),k,R.b(.035,.117),tint(c,R.b(.724,1.244)),M.SPLITFACE,29)
   x+=a
  }
  y+=k+.009
 }
}
export function rail(f,l,w,y,height,c=gunmetal,bars=6){
 const n=max(1,round(w/1.129))
 for(let i=0;i<=n;i++){
  f.box((i/n-.5)*w,y+height/2,0,.053,height,.056,c,M.METAL,31)
 }
 f.box(0,y+height,0,w+.074,.052,.083,c,M.METAL,31)
 let k=l?bars:2
 for(let i=1;i<=k;i++)f.box(0,y+i/(k+1)*height,.018,w,.026,.027,c,M.METAL,31)
}
export function boxDoor(q,l,c=0x685242,glazed=false,label=''){
 q.box(0,1.049,.052,1.017,2.098,.116,0x453930,M.PLANK,31)
 q.box(0,1.031,.124,.896,2.063,.067,c,M.PLANK,29)
 if(glazed)q.front(0,1.439,.176,.729,.882,0xb0b5a5,M.WINDOW,[0,0,1,1])
 if(!l)return
 q.box(0,.016,.168,1.058,.053,.227,0xc0b092,M.METAL)
 q.box(.37,.956,.19,.056,.157,.039,0xa2977f,M.METAL)
 q.box(.315,1.011,.213,.164,.027,.043,0xc7b58d,M.CHROME)
 if(l===2&&!glazed)q.disk(0,1.526,.167,.023,.023,0x302f28,M.METAL,7)
 if(label)sign(q,0,glazed?1.893:1.746,.183,.275,.151,String(label),porcelain,'Sans',673,4)
}
export function plinth(q,l,w,c=0xc8bda2){
 q.box(0,.163,0,w,.168,.942,c,M.STONE,31)
 if(l===2)q.box(0,.217,.451,w+.071,.054,.121,tint(c,1.107),M.STONE)
}
export function drive(f,w,d,c=0xa8a297,brick=false){
 pave(f,w,d,.144,c,brick?M.BRICKWALK:M.CONCRETE,max(1,round(d/(brick?4.311:2.867))))
 for(let s of pair){
  f.flat((w*.5-.147)*s,.147,d/2,.259,d,tint(c,.862),M.CONCRETE)
  if(d>5)f.box(w*s*.5,.156,(d-3.243)*.5,.091,.071,d-3.176,tint(c,1.089),M.CONCRETE,31)
 }
}
export function touchpad(q,l){
 if(!l)return
 q.box(0,1.401,.058,.143,.267,.096,0x7d7562,M.METAL)
 q.front(0,1.458,.111,.119,.088,0x302c24)
 if(l===2)for(let i=0;i<3;i++)for(let j=0;j<4;j++)q.front((i-1)*.034,1.393-j*.027,.112,.023,.016,porcelain)
}
export function cooler(q,l,w,d,t){
 q.box(0,.027,0,w+.192,.064,d+.167,0x776d62,M.METAL,31)
 q.box(0,t/2+.029,0,w,t,d,0xb8ad9e,M.METAL,31)
 q.box(0,t+.038,0,w+.045,.067,d+.038,0xc6beaf,M.METAL,31)
 if(!l)return
 let r=min(w,d)*.361
 q.pole(0,0,t+.061,.03,r,0x69645a,M.METAL,r,10)
 for(let s of pair){
  const f=q.sub(0,s*d/2,s===1?0:pi)
  f.front(0,t*.5+.033,.006,w*.865,t*.73,0x5e5d54)
  if(l===2)for(let i=0;i<5;i++)f.box(0,t*(.216+i*.152),.022,w*.814,.034,.054,0xbcb5a4,M.METAL,17)
 }
}

