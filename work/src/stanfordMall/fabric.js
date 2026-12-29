// Roofs and service details for one- and two-storey mall buildings.
// The front of a wall is at z=0 and its thickness extends inward.
import {M,pi,cos,sin,TAU,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {wall,rail,slab,vents,brass,milk,chrome,black,glow} from './shopfront.js'
import {box} from './retail.js'
import {local,point,range} from './axis.js'
const grey=0x958f83,iron=0x424548,dark=0x393b39,sand=0xd3c5b0
export function panel(q,l,x,X,y,H,c,m=M.STUCCO,k=2.651,z=.017,depth=.234){
 if(X-x<.012)return
 wall(q,x,X,y,H-y,c,m,depth,z)
 if(!l||!k)return
 const n=Math.max(1,Math.round((X-x)/k)),t=tint(c,.76)
 for(let i=1;i<n;i++)q.box(x+(X-x)*i/n,(y+H)*.5,z+.003,.017,H-y,.008,t,M.MATTE,1)
 if(H-y>3.515)rail(q,x,X,(y+H)*.5,.009,.019,t,z+.005,M.MATTE)
}
export function coping(q,w,h,c=grey,x=0,extend=.035){
 rail(q,x-extend,x+w+extend,h,.341,.078,c,-.083)
 rail(q,x-.011,x+w+.017,h-.061,.266,.053,tint(c,.67),-.081)
}
export function sconce(f,l,x,y=2.777,z=.069,h=.412,c=iron){
 f.box(x,y,z,.161,h+.066,.172,c,M.METAL)
 f.box(x,y,z+.107,.126,h-.088,.105,glow,M.GLOW)
 if(l===2)for(let s of [-1,1])f.box(x,y+s*(h*.5-.024),z+.064,.175,.069,.232,c,M.METAL)
}
export function doors(f,x,l,n=1,c=sand,z=.049,sz=1.116,H=2.526){
 f.box(x,H*.5,z,sz*n+.09,H+.062,.08,iron,M.METAL)
 for(let j=0;j<n;j++){
  const u=x+sz*(j-(n-1)*.5),s=j%2?-1:1
  f.box(u,H*.5,z+.028,sz-.017,H-.035,.094,c,M.METAL)
  if(!l)continue
  let v=u+s*(sz*.5-.133)
  f.box(v,.924,z+.1,.109,.164,.046,iron,M.METAL)
  f.box(v-.054*s,.934,z+.163,.174,.038,.042,chrome,M.CHROME)
  f.box(u,.123,z+.082,sz-.091,.177,.015,tint(c,.81),M.METAL)
  if(l===2)for(let y of [.288,1.172,2.213])f.box(u-(sz*.5-.031)*s,y,z+.099,.033,.126,.063,grey,M.METAL)
 }
 if(l)sconce(f,l,x,H+.251,z+.055,.199)
}
export function drain(f,l,x,h,c=grey,z=.111){
 if(!l)return
 f.box(x,h*.5,z,.136,h,.176,c,M.METAL)
 f.box(x,.164,z+.042,.187,.327,.253,tint(c,.736),M.METAL)
 for(let i=.582;i<h;i+=1.934)f.box(x,i,z,.162,.049,.198,iron,M.METAL)
}
export function plant(f,l,x,z,y,w,d,turn=0){
 if(!l)return
 let q=f.sub(x,z,turn,y)
 q.box(0,.116,0,w+.187,.223,d+.164,0x746d66,M.METAL,31)
 vents(q.sub(0,0,0,.231),0,0,w,d,l)
}
export function parapet(q,poly,h,c=grey){
 let end=poly.at(-1)
 for(let [x,z]of poly){
  let [X,Z]=end
  coping(q.sub(X,Z,Math.atan2(z-Z,x-X)),Math.hypot(x-X,z-Z),h,c)
  end=[x,z]
 }
}
export function mast(q,l,x,y,z,w,d,h,c=iron){
 q.box(x,y+h*.5,z,w,h,d,c,M.METAL)
 if(!l)return
 q.box(x,y+h,z,w+.063,.15,d+.066,tint(c,.65),M.METAL)
 for(let v of [-1,1])q.box(x+v*(w*.5+.015),y+h*.5,z,.032,h,d*.567,tint(c,1.167),M.METAL)
}
export function placard(q,l,x,y,z,w,h,d,t,c,ink=milk){
 q.box(x,y,z-.026,w,h,d,c,M.METAL)
 if(!l)return
 sign(q,x,y,z+d*.5+.001,w*.873,h*.577,t,ink,'Sans',663,4)
}
