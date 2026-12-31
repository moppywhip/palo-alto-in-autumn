// The restored warm tile, plaster stencil borders, cast brackets and
// electric candle fixtures continue through both rooms of the Stanford.
import {M,pi,TAU,sin,cos,ceil,max,round,rng,tint} from './palette.js'
import {pic} from './atlas.js'
import {glass} from './display.js'
import {insert,poster} from './uniTheatreWalkPrints.js'

export const oak=0x84502f,walnut=0x522b21,honey=0xbc864d,ebony=0x312320
export const gild=0xc39150,bronze=0x715030,cream=0xffedc5,glow=0xffdb8d
export const ochre=0xeac184,mould=0xd8aa68,plaster=0xf3e3c9
const metal=M.METAL,wood=M.PLANK,cast=0x4a3428,sides=[-1,1]

function glazedFloor(){
 return pic('221 terracotta octagons',512,512,g=>{
  const R=rng(1925)
  g.fillStyle='#b69781';g.fillRect(0,0,512,512)
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   g.save();g.translate(i*64,j*64)
   g.fillStyle=R.pick(['#944f3b','#a7523d','#b0603e','#994a38','#a3503b'])
   g.beginPath();g.moveTo(13,1);g.lineTo(51,1);g.lineTo(63,13);g.lineTo(63,51)
   g.lineTo(51,63);g.lineTo(13,63);g.lineTo(1,51);g.lineTo(1,13);g.closePath();g.fill()
   g.lineWidth=1.22;g.strokeStyle='#71392ecf';g.stroke()
   g.beginPath();g.moveTo(2,43);g.lineTo(2,13);g.lineTo(13,2);g.lineTo(51,2)
   g.strokeStyle='#f5bc8a8c';g.stroke()
   for(let k=0;k<94;k++){
    g.fillStyle=k%2?'#e6a26a1a':'#72211a1c'
    g.fillRect(R.b(3,62),R.b(3,62),R.b(.8,6),R.b(1,5))
   }
   g.restore()
  }
  for(let j=0;j<=8;j++)for(let i=0;i<=8;i++){
   g.save();g.translate(i*64,j*64);g.rotate(pi/4)
   g.fillStyle=i%2||j%2?'#8d4831':'#39535c'
   g.fillRect(-8,-8,16,16)
   g.strokeStyle=i%2||j%2?'#b96a4b':'#647580';g.strokeRect(-7.4,-7.4,14.8,14.8)
   g.restore()
  }
 })
}

function floret(g,x,y,r,petals,c,C){
 g.save();g.translate(x,y)
 g.fillStyle=c
 for(let j=0;j<petals;j++){
  g.rotate(TAU/petals)
  g.beginPath();g.ellipse(r*.55,0,r*.46,r*.23,0,0,TAU);g.fill()
 }
 g.fillStyle=C;g.beginPath();g.arc(0,0,r*.32,0,TAU);g.fill()
 g.restore()
}
export function carpet(){
 return pic('221 figured wool',384,384,g=>{
  const R=rng(361)
  g.fillStyle='#383039';g.fillRect(0,0,384,384)
  for(let i=-1;i<=4;i++)for(let j=-1;j<=8;j++){
   const x=(i+(j&1)*.5)*96,y=j*48
   g.save();g.translate(x,y)
   for(let k=0;k<4;k++){
    g.rotate(pi/2)
    g.strokeStyle='#897057';g.lineWidth=2.5
    g.beginPath();g.moveTo(17,4);g.bezierCurveTo(6,44,53,23,32,8);g.stroke()
    floret(g,32,8,8,5,'#a08865','#673d33')
    floret(g,43,26,5,5,'#693c43','#c09c73')
   }
   floret(g,0,0,23,10,'#8f5b4b','#705d4d')
   floret(g,0,0,15,10,'#aa865c','#a34f41')
   g.restore()
  }
  for(let k=0;k<9000;k++){
   g.fillStyle=k%2?'#f2d0b325':'#13111830'
   g.fillRect(R.b(0,384),R.b(0,384),1.34,2.872)
  }
 })
}
export function floor(q,l,x,d,w,h,rug=false){
 // A physical substrate below the printed surface also closes the
 // footprint for the baked light solver.
 q.flat(x,-.003,-d,w,h,rug?0x634843:0x9f543b,rug?M.FABRIC:M.STONE)
 if(!l)return
 const uv=rug?carpet():glazedFloor(),step=rug?1.033:1.938
 const n=ceil(w/step),k=ceil(h/step)
 for(let j=0;j<k;j++)for(let i=0;i<n;i++){
  const W=i===n-1?w-i*step:step,H=j===k-1?h-j*step:step
  const part=[uv[0],uv[1],uv[0]+(uv[2]-uv[0])*W/step,uv[1]+(uv[3]-uv[1])*H/step]
  q.flat(x-w*.5+i*step+W*.5,.002,-d+h*.5-j*step-H*.5,W,H,0xfff4e7,M.SIGN,part)
 }
}

function mosaic(blue=false){
 return pic('221 rosette '+(blue?'cobalt':'gold'),424,106,g=>{
  g.fillStyle=blue?'#e5c48c':'#d4a663';g.fillRect(0,0,424,106)
  for(let i=0;i<4;i++){
   g.save();g.translate(i*106+53,53)
   const c=blue?'#3e5365':'#835835'
   g.strokeStyle=c;g.lineWidth=3.7;g.strokeRect(-50,-50,100,100)
   g.rotate(pi/4)
   g.fillStyle=blue?'#b06440':'#be7742';g.fillRect(-29,-29,58,58)
   floret(g,0,0,43,8,c,'#e4bd76')
   floret(g,0,0,21,8,'#edd097','#a25f3d')
   for(let i=0;i<4;i++){
    g.rotate(pi/2)
    g.fillStyle=i%2?'#647563':'#a9633a'
    g.beginPath();g.ellipse(49,0,13,5,0,0,TAU);g.fill()
   }
   g.restore()
  }
  g.fillStyle='#f9d393';g.fillRect(0,1,424,2);g.fillRect(0,102,424,2)
 })
}
export function frieze(q,l,u,y,z,w,h,blue=false){
 if(!l){
  q.front(u,y,z,w,h,0xad7748,M.STUCCO)
  return
 }
 const uv=mosaic(blue),count=max(1,round(w/(4*h))),dx=w/count
 for(let i=0;i<count;i++)q.front(u-w/2+(i+.5)*dx,y,z,dx,h,0xfff3dd,M.SIGN,uv)
}
export function gildedField(q,l,y,w,h,band=.14){
 for(let s of sides){
  frieze(q,l,0,y+s*(h-band)/2,.019,w,band)
  const a=q.sub(s*(w-band)/2,.019)
  if(!l){a.front(0,y,0,band,h-band*2,mould,M.STUCCO);continue}
  const n=max(1,round((h-2*band)/(4*band))),step=(h-2*band)/n
  for(let j=0;j<n;j++){
   const v=y-h/2+band+j*step,b=band/2
   q.b.quad(a.p(b,v,0),a.p(b,v+step,0),a.p(-b,v+step,0),a.p(-b,v,0),
    0xfff3dd,M.SIGN,null,mosaic())
  }
 }
}

// The narrow insert format belongs by the rail. The electrically lit
// cases at the back of the public lobby have black velvet surrounds.
export function framed(q,l,k,y,w,h,lit=false,narrow=false){
 const c=lit?walnut:gild,d=lit?.137:.053,t=lit?.057:.024
 q.box(0,y,d*.5,w,h,d,lit?ebony:bronze,lit?wood:metal,61)
 if(!l)return
 const H=h-(lit?.323:narrow?.054:.114),W=w-(lit?.181:narrow?.058:.105)
 q.front(0,y,d+.003,w-.023,h-.023,lit?0x291e20:0xeadaae,M.MATTE)
 q.front(0,y,d+.007,W,H,lit?0xe5c291:0xffefda,lit?M.LIT:M.POSTER,narrow?insert(k):poster(k))
 for(let s of sides){
  q.box(s*(w-t)/2,y,d+.013,t,h,.026,c,metal,61)
  q.box(0,y+s*(h-t)/2,d+.013,w-t*2,t,.026,c,metal,61)
  if(l===2){
   q.front(s*(w*.5-t*.72),y,d+.028,.006,h-.043,cream,metal)
   q.front(0,y+s*(h*.5-t*.72),d+.028,w-.042,.005,cream,metal)
  }
 }
 if(l===2)glass(q,0,w-2*t,y-h/2+t,y+h/2-t,d+.016,lit?.103:.078)
}

function candle(f,l,x,z,y,s){
 f.pole(x,z,y,.158*s,.021*s,cream,metal,.017*s,6,false)
 if(l===2)f.pole(x,z,y-.053*s,.061*s,.024*s,gild,metal,.052*s,7,false)
 f.ball(x,y+.212*s,z,.033*s,glow,M.GLOW,.062*s,.033*s,5)
}
// The decorative middle of the basket is pierced through. Leave the
// centre of the cast scrolls transparent between the two bent hoops.
function basketBand(){
 return pic('221 pierced brass',237,94,(g,w,h)=>{
  const c='#5e422e',leaf='#bb8440'
  g.strokeStyle=c;g.lineWidth=7
  for(let s of sides){
   g.save()
   g.translate(w*.5,0)
   g.scale(s,1)
   g.beginPath();g.moveTo(5,61);g.bezierCurveTo(61,33,80,8,97,22)
   g.bezierCurveTo(121,45,76,47,83,32);g.stroke()
   g.beginPath();g.moveTo(107,59);g.bezierCurveTo(67,20,17,20,29,63)
   g.bezierCurveTo(44,94,65,49,42,51);g.stroke()
   g.strokeStyle=leaf;g.lineWidth=2
   g.beginPath();g.moveTo(37,48);g.bezierCurveTo(70,15,109,21,96,44);g.stroke()
   g.fillStyle=leaf
   for(let i=0;i<3;i++){
    g.beginPath();g.ellipse(66+i*13,59+6*i,12,5,.413,0,TAU);g.fill()
   }
   g.fillStyle=c;g.fillRect(114,-1,7,h+2)
   g.restore()
  }
  g.fillStyle=c;g.fillRect(w/2-4,0,8,h)
  for(let y of [0,h-8])g.fillRect(0,y,w,8)
 })
}
function basket(f,y,r,s,n){
 const uv=basketBand()
 for(let i=0;i<n;i++){
  const p=(j,t)=>f.p(-r*sin(j*TAU/n),y+t*s,r*cos(j*TAU/n))
  f.b.quad(p(i+1,.002),p(i,.002),p(i,.114),p(i+1,.114),0xe2be90,M.SIGN,null,uv)
  const a=f.sub(0,0,i*TAU/n,y).sub(0,r+.007)
  a.disk(0,.054*s,0,.035*s,.031*s,bronze,metal,7)
  a.disk(0,.054*s,.005,.021*s,.016*s,gild,metal,6)
 }
 for(let dy of [.001,.097])f.pole(0,0,y+dy*s,.021*s,r+.006,cast,metal,r+.006,n,false)
}
function chain(f,s,drop){
 const start=s*.89,n=Math.ceil((drop-start)/.088)
 for(let j=0;j<n;j++){
  const h=(drop-start)/n
  const a=f.sub(0,0,j*pi/2+.441)
  a.ring(0,start+h*(j+.5),0,.017,h*.571,.009,cast,metal,9,0,TAU)
 }
}
function acanthus(a,s){
 const p=a.sub(0,.614*s,pi/2)
 for(let [x,y,w,h,d]of [[.078,-.066,.092,.072,.015],[-.165,-.127,.088,.065,.012]]){
  p.ring(x*s,y*s,0,w*s,h*s,d*s,cast,metal,13,-.3*pi,1.501*pi)
  p.disk((x+w*.593)*s,(y-h*.758)*s,.003,.017*s,.014*s,gild,metal,7)
 }
 a.pipe([0,-.249*s,.099*s],[0,-.307*s,.235*s],.014*s,cast,metal,.015*s,4,false)
 a.pipe([0,-.307*s,.235*s],[0,-.161*s,.449*s],.015*s,cast,metal,.012*s,4,false)
}

export function chandelier(q,l,base,ceiling,s=1){
 const f=q.sub(0,0,0,base),n=l===2?16:8
 const drop=ceiling-base
 f.pole(0,0,-.264*s,(l===2?.916*s:drop)+.264*s,.02*s,cast,metal,.013*s,6,false)
 if(l===2)chain(f,s,drop)
 f.pole(0,0,drop-.139,.145,.056,cast,metal,.154,9,false)
 f.pole(0,0,-.298*s,.242*s,.086*s,bronze,metal,.168*s,9)
 f.ball(0,-.334*s,0,.077*s,gild,metal,.083*s,.077*s,6)
 if(!l){
  f.pole(0,0,0,.057*s,.632*s,cast,metal,.647*s,8,false)
  f.pole(0,0,.057*s,.113*s,.592*s,glow,M.GLOW,.592*s,8,false)
  return
 }
 // Two airy tiers. The chain rods terminate at the basket and the
 // curved arms meet its hub, leaving the tall centre open to the plaster.
 for(let tier=0;tier<2;tier++){
  const r=(tier?.383:.764)*s,y=tier?.506*s:0,N=tier?6:8
  if(l===2)basket(f,y,r,s,n)
  else f.pole(0,0,y,.117*s,r,cast,metal,r,n,false)
  for(let j=0;j<N;j++){
   const a=f.sub(0,0,TAU*(j+.25)/N)
   if(j%2===0||l===2){
    const b=[0,y-.177*s,r*.653],c=[0,y+.079*s,r]
    a.pipe([0,y-.227*s,0],b,.024*s,cast,metal,.015*s,5,false)
    a.pipe(b,c,.015*s,cast,metal,.013*s,5,false)
    if(l===2)a.pipe(c,[0,(tier?.998:.682)*s,tier?.072*s:r*.412],.012*s,bronze,metal,.009*s,5,false)
   }
   candle(a,l,0,r,y+.15*s,s)
   if(l===2&&!tier)acanthus(a,s)
   if(l===2&&tier&&j%2===0){
    a.pipe([0,y+.129*s,r],[.107*s,y+.179*s,r],.011*s,bronze,metal,.014*s,5,false)
    candle(a,l,.107*s,r,y+.219*s,s*.865)
   }
  }
 }
}
export function sconce(q,l,y,triple=false){
 if(!triple){
  q.pole(0,.024,y-.27,.286,.042,bronze,metal,.157,11)
  q.pole(0,.026,y,.039,.166,gild,metal,.173,11)
  q.pole(0,.026,y+.04,.022,.149,glow,M.GLOW,.124,9)
  if(l===2){
   for(let i=-2;i<=2;i++){
    const a=q.sub(0,.029,i*.569)
    a.pipe([0,y-.22,.05],[0,y,.155],.011,0xe4b367,metal,.018,5,false)
   }
   q.ball(0,y-.29,.064,.039,gild,metal,.086,.039,5)
  }
  return
 }
 q.disk(0,y-.157,.037,.114,.148,cast,metal,12)
 for(let i of [-1,0,1]){
  const x=i*.182,t=i?y:y+.125
  q.pipe([0,y-.22,.038],[x,t-.141,.213],.016,cast,metal,.015,6)
  q.pipe([x,t-.141,.213],[x,t,.213],.016,cast,metal,.014,6)
  candle(q,l,x,.213,t,.82)
 }
}

// Upright cane, several side shoots and draping two-tone leaf blades.
export function palm(q,l,seed){
 const soil=0x3f3021,terra=0xc48262,R=rng(seed*652+209)
 q.pole(0,0,.014,.323,.142,terra,M.STONE,.201,12)
 q.pole(0,0,.291,.068,.214,0xd49772,M.STONE,.215,12)
 q.pole(0,0,.351,.01,.194,soil,M.SOIL,.192,11)
 if(!l)return
 q.pole(0,0,.013,.038,.171,0x945a44,M.STONE,.167,12)
 q.pole(0,0,.316,.012,.219,0xc28462,M.STONE,.218,12)
 const drift=R.b(0,2*pi)
 for(let [j,h]of [1.71,1.306,.912,.691].entries()){
  const x=.114*cos(drift+j*2.24),z=.124*sin(drift+j*2.24)
  q.pipe([x*.36,.352,z*.36],[x,h-.066,z],.024,0x936e4b,M.BARK,.013,6,false)
  const n=l===2?16:8
  for(let k=0;k<n;k++){
   const a=q.sub(x,z,k*2.399+drift+j),t=k/n
   const u=R.b(.248,.442)-.129*t,d=R.b(.164,.349)-.057*t
   const y=h-R.b(0,.114),fall=R.b(.053,.293)+.232*t
   const c=R.pick([0x4a7244,0x5d863b,0x6f904c,0x476e39,0x3e694c])
   const p=(v,t)=>a.p(v*(.002+.031*sin(pi*t)),y+u*sin(2.77*t)-fall*t*t+
    (v?.014:0)*sin(t*pi),t*d)
   const parts=l===2?6:4
   for(let i=0;i<parts;i++){
    const b=i/parts,e=(i+1)/parts
    if(l===2){
     q.b.quad(p(-1,e),p(0,e),p(0,b),p(-1,b),tint(c,1.219-.047*i),M.MATTE)
     q.b.quad(p(0,e),p(1,e),p(1,b),p(0,b),tint(c,1.081-.062*i),M.MATTE)
    }else q.b.quad(p(-1,e),p(1,e),p(1,b),p(-1,b),c,M.MATTE)
   }
  }
 }
}
