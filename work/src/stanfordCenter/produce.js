import {M,pi,cos,sin,tint,rng,max} from '../palette.js'
import {sign} from '../atlas.js'
import {sides} from './promenade.js'
const oak=0xaf7743,honey=0xc2915a,ash=0x895631,black=0x28221b
const fruit=[
 ['Fuji',0xc33322],['Bartlett',0xb4b444],['Granny Smith',0x96b93b],['Honeycrisp',0xe8642b],
 ['Mandarins',0xf98b13],['Avocados',0x434627],['Fuyu',0xec7820],['Lemons',0xfddb3b],
 ['Pomegranates',0xb51c27],['Oranges',0xff9821],['D’Anjou',0xb3c860],['Gala',0xe34422],
 ['Plums',0x6b253c],['Tomatoes',0xd5361b],['Limes',0x73a131],['Asian Pear',0xce8b3f]
]
function pile(p,l,w,d,k,style){
 const R=rng(p.x+2.73*p.z)
 const [name,c]=fruit[k],pear=k===1||k===10,avocado=k===5
 const r=avocado?.052:k===8?.068:.046
 const nx=max(3,Math.floor((w-.024)/(r*2))),nz=max(2,Math.floor((d-.023)/(r*2)))
 const slope=.307
 const h=t=>.899-slope*t
 for(let s of sides){
  let x=s*(w/2-.011)
  p.beam([x,h(-d*.5),-d*.5],[x,h(d*.5),d*.5],.143,.019,honey,M.MAPLE)
  p.box(0,h(s*d*.5),s*d*.498,w,.151,.035,ash,M.MAPLE)
 }
 p.beam([0,h(-d*.5)-.038,-d*.5],[0,h(d*.5)-.038,d*.5],.037,w-.029,c,M.MATTE)
 // Only exposed fruit gets stems and leaves. The shallow tray beneath
 // continues the colour of the mound through the lower levels of detail.
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  let x=((i+.5)/nx-.5)*(w-.031),z=((j+.5)/nz-.5)*(d-.023)
  const x0=x+.017*((j%2)-.5)+R.b(-.013,.013),z0=z+R.b(-.012,.012)
  const g=R.b(.877,1.131),y=h(z)+.023+.055*cos(x*pi/w)*cos(z*pi/d)+R.b(-.026,.024)
  if(l===0)continue
  let color=tint(c,R.b(.769,1.183))
  if(k===0||k===3||k===11){
   const blush=R()
   if(blush>.877)color=k===0?0xdf8935:0xecac4b
   if(blush<.103)color=0xa31b13
  }
  if(l===1&&((j+i)%2))continue
  const radius=r*g*(l===1?1.19:1)
  p.ball(x0,y,z0,radius,color,k===12?M.GLAZE:M.MATTE,radius*(pear?1.197:avocado?1.291:.973),radius,l===2?6:4)
  if(l===2&&pear)p.ball(x0+.011,y+r*.79,z0,r*.614,color,M.MATTE,r*.863,r*.597,5)
  if(l===2&&R()>.642){
   const b=y+radius*(pear?1.478:.876)
   p.pipe([x0,b,z0],[x0+.01,b+.018,z0-.007],.003,ash,M.MAPLE,.003,4,false)
   if(R()>.417)p.ball(x0+.017,b+.009,z0-.011,.022,0x59752a,M.MATTE,.007,.01,4)
  }
 }
 if(style===0&&k%2===0||style===1){
  const y=h(-d*.348)+.263
  p.pole(0,-d*.352,h(-d*.35),.294,.008,black,M.METAL,.008,5)
  p.box(0,y,-d*.348,.389,.181,.018,k%3?0xffcd4f:0x88ae71,M.MATTE)
  sign(p,0,y+.007,-d*.348+.013,.33,.068,name,black,'Georgia',646,1)
 }
}
export function produceBin(f,l,w,d,[seed,n,style=0]){
 const c=style===0?oak:0x805030
 f.box(0,.383,0,w-.119,.666,d-.087,c,M.MAPLE)
 f.box(0,.689,0,w,.096,d,honey,M.MAPLE)
 f.box(0,.109,0,w,.069,d,ash,M.MAPLE)
 for(let s of sides)for(let t of sides){
  f.box(s*(w*.5-.047),.381,t*(d*.5-.031),.084,.65,.063,honey,M.MAPLE)
  f.pole(s*(w*.5-.087),t*(d*.5-.087),.005,.094,.057,black,M.METAL,.057,6)
 }
 f.box(0,.792,-d*.451,w,.548,.073,ash,M.MAPLE)
 for(let i=0;i<n;i++)pile(f.sub(((i+.5)/n-.5)*w,0),l,w/n,d,(seed+i)%fruit.length,style)
}
export function clothCanopy(q,c,l){
 const h=2.302,r=1.577
 q.pole(0,0,.001,.039,.281,black,M.METAL,.27,13)
 q.pole(0,0,.021,h+.435,.033,black,M.METAL,.028,8)
 q.ball(0,h+.484,0,.047,black,M.METAL,.054,.047,8)
 for(let i=0;i<8;i++){
  const p=k=>[r*cos(.25*pi*k),h,r*sin(.25*pi*k)]
  const a=p(i),b=p(i+1),t=[0,h+.423,0]
  for(let j of sides){
   const w=q.sub(0,0,0,j<0?-.016:0)
   q.b.tri(w.p(...t),w.p(...(j<0?a:b)),w.p(...(j<0?b:a)),tint(c,j<0?.831:i%2?1.036:1),M.FABRIC)
  }
  q.beam(a,b,.029,.023,c,M.FABRIC)
  if(l){
   q.pipe([0,h+.377,0],a,.013,black,M.METAL,.01,5,false)
   q.pipe([0,h-.11,0],[a[0]*.422,h+.227,a[2]*.422],.012,black,M.METAL,.011,5,false)
  }
 }
}
