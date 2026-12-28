// Apartment details visible along Everett. Service doors, aluminum
// sliders with split curtains, shallow shaded terraces and pool edges.
import {M,tint,rng,cos,sin,pi} from './palette.js'
import {pair} from './eastHomeParts.js'

const metal=M.METAL,shadow=0x393c39,linen=[0xc6bfae,0xbdbbb3,0xb7aba0,0xd2cfc3,0x9e9489]
export function slider(q,l,w,b,t,n,seed,alum=0xc2beba,transom=.0,door=false){
 const y=(b+t)*.5,d=t-b,R=rng(seed),v=w/n
 const glass=R.pick([0x78908e,0x818b85,0x7c8880,0x827e74,0x627774,0x8e938e])
 q.front(0,y,.011,w+.068,d+.054,shadow)
 q.front(0,y,.021,w,d,glass,M.WINDOW,[0,0,1,1])
 if(!l)return
 q.box(0,b-.022,.068,w+.098,.077,.158,alum,metal,31)
 q.box(0,t+.008,.064,w+.086,.057,.152,tint(alum,.854),metal,47)
 const cloth=R.pick(linen),stack=R()<.719,fold=R()<.289?.976:R.b(.086,.455)
 for(let i=0;i<n;i++){
  const u=-w*.5+i*v,K=t-.009
  q.box(u,y,.063,.041,d-.025,.116,alum,metal,29)
  if(door&&i===1){
   q.box(u-.061,y-.102,.114,.119,.306,.045,shadow,metal,31)
   q.box(u-.078,y-.094,.149,.039,.261,.054,alum,metal,29)
  }
  if(stack){
   const dir=i<n/2?1:-1,A=fold*(i===0||i===n-1?1:.16)
   const W=(v-.082)*A,x=u+v*.5-dir*(v-.061-W)*.5
   q.front(x,y,.029,W,d-.068,cloth,M.BLINDS,[0,0,A,1])
   if(l===2&&W>.174)for(let j=0;j<Math.ceil(W/.123);j++){
    const p=x+W*((j+.531)/Math.ceil(W/.123)-.5)
    q.front(p,y,.033,.031,d-.071,tint(cloth,.889),M.BLINDS)
   }
  }else{
   const H=(d-.083)*fold*R.b(.94,1.014)
   q.front(u+v/2,K-H/2,.03,v-.055,H,cloth,M.BLINDS,[0,0,1,fold])
   q.box(u+v/2,K-H,.049,v-.061,.019,.032,tint(alum,.914),metal,29)
  }
 }
 q.box(w*.5,y,.064,.044,d-.023,.119,alum,metal,29)
 if(transom){
  q.box(0,b+transom,.071,w,.048,.135,alum,metal,61)
  q.front(0,b+transom*.5,.038,w-.056,transom-.051,tint(glass,.845),M.WINDOW)
  if(l>1)for(let i=1;i<n;i++){
   const x=(i/n-.5)*w
   q.box(x,b+transom*.486,.128,.135,.031,.037,alum,metal,29)
  }
 }
}
export function bars(q,l,w,h,c,step=.119){
 q.box(0,h-.006,0,w+.035,.048,.056,c,metal)
 if(!l)return
 q.box(0,.089,-.003,w-.017,.029,.029,c,metal)
 const n=Math.round(w/step)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5),post=j===0||j===n||j%14===0
  const a=post?.037:.018
  if(l===1&&!post&&j%2)continue
  q.box(x,post?h*.5:(h+.06)*.5,0,a,post?h-.012:h-.113,a+.002,c,metal,15)
  if(post&&l===2)q.box(x,.021,.001,.077,.042,.072,c,metal,31)
 }
}
// Wire garden chair with two bent skids. Its origin is at floor level.
export function gardenChair(p,l,c,seat,wide=.58){
 const u=wide*.417,v=wide*.474
 p.box(0,.443,0,wide,.073,.497,seat,M.FABRIC)
 p.box(0,.728,-.227,wide-.031,.47,.079,seat,M.FABRIC)
 if(!l)return
 for(let s of pair){
  p.box(v*s,.608,-.044,.053,.038,.431,c,metal,29)
  p.box(u*s,.31,.134,.036,.599,.041,c,metal,29)
  p.box(u*s,.49,-.19,.036,.944,.034,c,metal,29)
  p.box(u*s,.02,-.031,.033,.035,.407,c,metal)
  p.box(u*s,.402,0,.031,.076,.511,c,metal)
  if(l===2)p.box(s*(wide*.5-.023),.748,-.206,.023,.38,.061,c,metal,29)
 }
 p.box(0,.966,-.228,wide+.013,.038,.059,c,metal,31)
}
export function bistro(t,l,top,leg,h=.657,r=.344){
 t.pole(0,0,h-.05,.053,r,top,M.PLANK,r,l===2?16:9)
 t.pole(0,0,.052,h-.088,.037,leg,metal,.044,7)
 t.pole(0,0,.013,.054,r*.659,leg,metal,r*.523,10)
 if(l===2){
  const p=t.sub(-r*.353,r*.072,.22,h+.007)
  p.box(0,.018,0,.139,.034,.206,0x7d4837,M.FABRIC)
  p.box(0,.034,.007,.123,.014,.184,0xead6b1,M.MATTE)
  t.pole(r*.302,-r*.267,h+.002,.129,.047,0xe1d0ae,M.GLAZE,.053,8)
  t.pole(r*.302,-r*.267,h+.131,.005,.041,0x553424,metal,.042,8)
 }
}
export function pool(q,l,w,d,c,tile,pale){
 const border=.242,R=rng(7471)
 q.box(0,-.111,0,w+.45,.071,d+.46,tile,M.SLATE,15)
 const n=l===2?24:8,k=l===2?17:5
 const loc=(i,j)=>q.p(w*(i/n-.5),-.089+.0026*sin(i*1.36+j*.429)+.0015*cos(j*3.197),d*(j/k-.5))
 for(let i=0;i<n;i++)for(let j=0;j<k;j++){
  q.b.quad(loc(i,j+1),loc(i+1,j+1),loc(i+1,j),loc(i,j),tint(c,R.b(.977,1.022)),M.GLASS)
 }
 for(let s of pair)for(let a of [0,1]){
  const A=a?w:d,B=a?d:w
  const p=q.sub(a?0:(B/2+border*.5)*s,a?(B/2+border*.5)*s:0,a?0:pi/2)
  p.box(0,-.096,0,A+.016,.179,border,tile,M.TILE)
  p.box(0,-.015,.003,A+(a?.496:-.058),.042,border+.038,pale,M.TRAVERTINE)
  if(l)for(let j=0;j<A-.23;j+=.491){
   p.flat(j-A/2,.007,0,.007,border+.026,0x877b6a,M.MATTE)
  }
 }
 if(!l)return
 for(let s of pair){
  const p=q.sub(w*.283*s,d*.5*s,s===1?0:pi)
  for(let x of [-.263,.263]){
   p.pole(x,.291,-.01,.792,.021,0xb2b9b9,M.CHROME)
   p.pole(x,-.292,-.169,.955,.021,0xb2b9b9,M.CHROME)
   const pt=a=>[x,.774+.292*sin(a),.292*cos(a)]
   for(let i=0;i<7;i++)p.pipe(pt(i*pi/7),pt((i+1)*pi/7),.022,0xb2b9b9,M.CHROME,.022,7,false)
   p.pole(x,.294,.006,.028,.065,0xb2b9b9,M.CHROME)
  }
 }
}
