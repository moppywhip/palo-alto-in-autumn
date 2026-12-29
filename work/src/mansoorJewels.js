// Original miniature settings for the two kinds of cases. Inspired by
// Mansoor's lapis and pearl strands, engraved cuffs and oval sapphires.
// The step, crown and pavilion are separate planes even on a small ring.
import {M,pi,TAU,cos,sin,tint,rng,max} from './palette.js'
import {lathe} from './tableware.js'
const gold=0xf3c465,silver=0xe2e4e1,silk=0xe9dabc,velvet=0x333638
const pearl=0xffeed8,lapis=0x2141a1,turquoise=0x37baba,ruby=0xc22851,jade=0x1b8a61,moon=0x82b4ef
const stones=[lapis,pearl,ruby,turquoise,jade,moon]
const foil=0xcba259
function gem(q,x,y,z,w,h,c,g){
 q.disk(x,y,z,w*1.17,h*1.119,g,M.METAL,10)
 const K=8,b=q.b
 const v=(i,k,t)=>q.p(x+w*k*cos(TAU*i/K),y+h*k*sin(TAU*i/K),z+w*t)
 const top=q.p(x,y,z+w*.692)
 for(let j=0;j<K;j++){
  const a=v(j,1,.127),B=v(j+1,1,.127),u=v(j+.5,.562,.693),P=v(j+1.5,.562,.693)
  b.tri(a,B,u,tint(c,j%2?1.27:.661),M.GLAZE)
  b.tri(u,B,P,tint(c,j%3===0?1.757:.852),M.GLAZE)
  b.tri(u,P,top,tint(c,.946),M.GLAZE)
 }
 for(let s of [-1,1])for(let t of [-1,1]){
  let X=x+w*.72*s,Y=y+h*.716*t
  q.pipe([X,Y,z],[x+w*.618*s,y+h*.598*t,z+w*.528],w*.097,g,M.CHROME,w*.073,5)
 }
}
function band(q,s,r,c){
 // Slightly irregular edge on the hammered cuffs.
 for(let j=0;j<16;j++){
  let a=pi*(.197+1.603*j/16),b=a+pi*1.603/16
  let p=(t,x)=>q.p(x*s,.061+sin(t)*r,.016+r*cos(t))
  q.b.quad(p(a,-1),p(a,1),p(b,1),p(b,-1),c,M.METAL)
  if(j%2)q.pipe([-.006,.061+sin(a)*r,.016+r*cos(a)],[.006,.061+sin(a)*r,.016+r*cos(a)],.0016,silver,M.CHROME,undefined,5)
 }
}
function caseTag(q,x,z,y){
 q.flat(x,y,z,.049,.023,0xfff6df,M.MATTE)
 q.flat(x,y+.001,z-.003,.027,.003,0x77644b,M.MATTE)
}
export function rings(q,l,j){
 const brass=j%2?gold:silver
 const dark=j%4===0
 q.box(0,.014,0,.169,.026,.118,dark?velvet:silk,M.FABRIC)
 q.box(0,.031,0,.146,.009,.098,dark?0x474043:0xeee5d5,M.FABRIC)
 if(!l)return
 q.box(0,.033,-.041,.14,.013,.01,foil,M.METAL)
 if(l===2&&j%4===1){
  const t=q.sub(-.039,-.012)
  band(t,.013,.033,brass)
  band(t.sub(.054,0),.019,.035,silver)
 }else for(let i=-1;i<=1;i++){
  const x=.043*i
  const r=j%2?.014:.013
  const y=.047
  q.ring(x,y,.005,r,r,.0042,brass,M.METAL,l===2?16:8,0,TAU)
  if(l===2)gem(q,x,y+.013,.009,.0067,.0082,stones[(j+6+i)%6],brass)
 }
 caseTag(q,.046,.071,.004)
}
function string(q,l,stone,bimetal){
 let last
 const pearlSet=stone===pearl||stone===lapis
 for(let k=-13;k<=13;k++){
  const a=pi*k/26,T=1-cos(a),x=.064*sin(a)
  const y=.135+.159*T+.011*T*T,z=.112-.062*T-.051*T*T
  if(last)q.pipe(last,[x,y,z],.0023,bimetal,M.METAL,.0022,4,false)
  if(l===2&&(pearlSet||k%4===0)){
   const size=(.0047+.0027*cos(a))*(pearlSet?1:.867)
   q.ball(x,y,z,size,pearlSet&&k%3===0?gold:stone,M.GLAZE,size*1.141,size,5)
  }
  last=[x,y,z]
 }
 if(!pearlSet||stone===lapis){
  q.ring(0,.124,.119,.005,.008,.0026,bimetal,M.METAL,9,0,TAU)
  gem(q,0,.092,.117,.018,.024,stone,bimetal)
 }
}
export function collar(v,l,j){
 const base=j%3===0?velvet:j%3===1?0xcdbb94:0xf0e3cb
 v.box(0,.017,0,.238,.034,.191,base,M.FABRIC)
 const q=v.sub(0,-.032,0,.033)
 // A tapered neck, shoulders and a curved front. Use the meridian of
 // the fabric for the strand so it follows the bust all the way back.
 lathe(q,[[.068,0],[.083,.041],[.121,.164],[.149,.237],[.153,.256],[.069,.287],[.061,.31],[.065,.338],[.001,.339]],
  base,M.FABRIC,l===2?20:10,(a,r,y,c,o,k)=>
   [r*cos(a),y,(k>4?.773:.527)*r*sin(a)+.067*(1-y/.34),c,o])
 if(l)string(q,l,stones[j%6],j%2?silver:gold)
 caseTag(v,.063,.116,.003)
}
export function chainTray(v,l,j){
 v.box(0,.012,0,.347,.023,.242,j%3===2?velvet:silk,M.FABRIC)
 if(!l)return
 let chain=j%2===0?gold:silver
 for(let band=0;band<2;band++){
  const r=.129-band*.026,D=.078-band*.017
  for(let i=0;i<28;i++){
   const a=i*TAU/28,b=(i+1)*TAU/28,c=stones[(j+band)%6]
   v.pipe([r*cos(a),.027,D*sin(a)],[r*cos(b),.027,D*sin(b)],.0028,chain,M.METAL,undefined,4,false)
   if(l===2&&i%2===0)v.ball(r*cos(a),.03,D*sin(a),.0069,c,M.GLAZE,.006,.007,5)
  }
 }
 caseTag(v,.117,.135,.003)
}
function drops(v,l,j){
 const c=j%3===2?velvet:0xd1b984
 v.box(0,.011,0,.142,.021,.119,c,M.FABRIC)
 v.box(0,.106,-.01,.011,.183,.025,foil,M.METAL)
 v.box(0,.195,0,.145,.013,.041,foil,M.METAL)
 if(l)for(let t of [-1,1]){
  const x=t*.039
  v.pipe([x,.184,.014],[x,.115,.021],.0028,gold,M.METAL,.0022,6)
  if(l===2){
   v.ring(x,.142,.019,.008,.015,.002,gold,M.CHROME,11,0,TAU)
   gem(v,x,.112,.022,.013,.017,stones[j%6],gold)
  }
 }
}
export function litTray(p,w,l,j,top=false){
 const n=max(1,Math.floor(w/.384)),r=rng(2281+j)
 for(let i=0;i<n;i++){
  const a=p.sub((i+.5-n*.5)*(w/n),r.b(-.036,.032),r.b(-.131,.135)),k=(j+i)%8
  if(top&&k%3!==0)collar(a,l,k)
  else if(k%4===0||k%4===3)chainTray(a,l,k)
  else if(l===2){
   drops(a.sub(-.089,0),l,k)
   rings(a.sub(.078,0),l,k+1)
  }else rings(a,l,k)
 }
}
