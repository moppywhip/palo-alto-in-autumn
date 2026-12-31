// Mayfield Place, 2500 El Camino Real. The homes face a court on
// the west and connect over the lobby on a stack of glass bridges.
import {M,pi,rng,tint} from './palette.js'
import {pic} from './atlas.js'

export const espresso=0x5b443f,umber=0x755d54,clay=0xad8872,ochre=0xe0af54,
 cream=0xebe8de,white=0xf3f2e9,reveal=0x756d64,concrete=0xb0a99d,cyan=0x637a80,
 cedar=0x8a543a,grey=0x7c8081,dark=0x413c38,glassTint=0x647d85
export const podium=4.284,level=3.037,top=14.854,low=12.339

// The long street wall is a gradient of slim vertical tiles. A handful
// of pale dashes in the darker curved section become denser towards
// the white corner at the north end.
function mosaic(k){
 return pic('2500 Mayfield ceramic '+k,246,240,(g,w,h)=>{
  const R=rng(2500+k)
  const brown=['#65524c','#765b52','#604947','#62504b','#694d45','#715853','#5e4742']
  const light=['#d6b699','#b58660','#dec5b2','#e4dacf','#eddbb9','#a9836c']
  g.fillStyle='#574440'
  g.fillRect(0,0,w,h)
  for(let i=0;i<41;i++){
   const x=i*6
   for(let j=-1;j<10;j++){
    const y=j*24+(i%2)*12
    const col=R()<[.045,.082,.128,.212,.394][k]?light:brown
    g.fillStyle=R.pick(col)
    g.fillRect(x,y,5.79,23.6)
    g.fillStyle='#fff3de25'
    g.fillRect(x+.17,y,.463,23.6)
   }
  }
 })
}
export function tiled(q,l,w,k,b=podium,t=top){
 const n=Math.max(1,Math.round(w/3.548)),m=3,h=(t-b)/m
 if(l){
  const tile=mosaic(k)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   q.front(w*((i+.5)/n-.5),b+(j+.5)*h,.002,w/n+.003,h+.002,0xffffff,M.SIGN,tile)
 }else q.front(0,(t+b)/2,0,w+.004,t-b,tint(espresso,1.074+.098*k),M.STUCCO)
 q.box(0,b+.047,-.316,w+.057,.108,.684,espresso,M.METAL,63)
 q.box(0,t-.083,-.107,w+.036,.179,.258,0x534c4c,M.METAL,31)
 if(l===2)for(let i=1;i<m;i++)q.front(0,b+h*i,.007,w,.021,0x998981,M.METAL)
}
// The taller windows on the tiled face have alternative handed pairs,
// projecting white spandrels and a central transom. The smaller white
// building uses deep silver casings that project towards the sidewalk.
export function casement(q,l,x,b,w,h,key,style=0){
 const sill=style===2?.132:.056,z=style===2?.108:.067
 const s=q.sub(x,0),r=rng(key)
 const c=r.pick([0x668489,0x506267,0x536970,0x7a9193,0x607c83,0x556870])
 const narrow=w<1.121,double=w<2.078&&!narrow
 s.front(0,b+h*.5,.019,w+.117,h+.084,dark,M.METAL)
 s.front(0,b+h*.5,.03,w,h,c,M.WINDOW)
 if(!l)return
 const cap=style===2?0xadb1b0:0xbcbfba,n=narrow?1:double?2:3
 if(style===2){
  s.box(0,b+h*.5,.056,w+.093,h+.087,.138,grey,M.METAL,12)
  s.box(0,b+h*.5,.122,w+.138,h+.102,.023,cap,M.METAL,60)
 }
 const join=style===1&&n===3?(key%2?1:2):-1
 for(let i=0;i<=n;i++){
  const U=w*(i/n-.5),wide=i===join,W=wide?.322:i===0||i===n?.053:.042
  s.box(U,b+h/2,z,W,h+.045,wide?.117:.073,wide?white:cap,M.METAL,13)
  if(i===n)continue
  const left=wide?.157:.018,right=i+1===join?.16:.027
  if(r()<.53){
   const H=h*r.pick([.296,.425,.717,.943,1])
   s.front(U+w/(2*n)+(left-right)/2,b+h-H/2,.041,w/n-left-right,H,r.pick([0xb5b9b1,0x9cacac,0x94a5a2,0xa7a697]),M.BLINDS)
  }
 }
 if(h>1.768)s.box(0,b+h*.462,z-.004,w,.046,.072,cap,M.METAL,45)
 s.box(0,b+h+.015,z,w+.119,.051,sill,cap,M.METAL,45)
 s.box(0,b-.011,z,w+.144,.064,sill+.039,cap,M.METAL,45)
}
// The white guard sheets carry irregular vertical perforations. Dark
// spots are drawn on the sheet, with a second layer of posts behind.
function screen(){
 return pic('2500 perforated steel',192,64,(c,w,h)=>{
  const R=rng(2501)
  c.fillStyle='#e9e9e4'
  c.fillRect(0,0,w,h)
  for(let i=0;i<30;i++){
   const x=4+i*6.3
   c.fillStyle='#545351'
   for(let j=0;j<5;j++){
    if(R()>(j===0?.66:.31))continue
    c.fillRect(x,2+j*12,2.31,R.b(2.4,10))
   }
  }
 })
}
export function balcony(q,l,x,y,w=3.082,d=1.478){
 const v=q.sub(x,0,0,y)
 v.box(0,.087,d/2,w,.178,d+.042,concrete,M.CONCRETE,63)
 v.box(0,.698,d,w+.081,1.166,.073,cream,M.METAL,31)
 if(l)v.front(0,.696,d+.043,w-.036,1.099,0xffffff,M.SIGN,screen())
 for(let s of [-1,1]){
  v.box(s*w/2,.687,d/2,.053,1.082,d,cream,M.METAL,31)
  v.box(s*w/2,1.278,d/2,.074,.079,d+.03,white,M.METAL,63)
  if(l===2)v.box(s*(w/2-.059),.683,d-.134,.063,1.071,.072,grey,M.METAL,15)
 }
 v.box(0,1.279,d,w+.113,.087,.087,white,M.METAL,63)
 if(l===2)v.front(0,.088,d+.048,w,.029,grey,M.METAL)
}
export function homeFront(q,l,width,n,height,options={}){
 const {walls=clay,base=podium,count=3,rails=[],seed=0}=options
 const pitch=width/n
 q.front(0,(height+base)/2,0,width,height-base,walls,M.STUCCO)
 q.box(0,height-.068,.018,width+.061,.153,.188,tint(walls,1.12),M.METAL,63)
 for(let i=0;i<n;i++){
  const x=pitch*((i+.5)-n/2),open=rails.includes(i)
  if(open)q.front(x,(height+base)/2,.012,pitch-.018,height-base,ochre,M.STUCCO)
  for(let j=0;j<count;j++){
   const key=seed+i*23+j,Y=base+j*level,b=Y+(open?.159:.637)
   const w=open?Math.min(2.333,pitch-.322):Math.min(key%4===0?1.719:1.068,pitch*.72)
   casement(q,l,x,b,w,open?2.406:2.041,key,0)
   if(open)balcony(q,l,x,Y+.048,pitch-.093)
  }
 }
 if(l)for(let y=base+level;y<height-.66;y+=level)q.front(0,y,.016,width,.022,0x907360,M.STUCCO)
}
