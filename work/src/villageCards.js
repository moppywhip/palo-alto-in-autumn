// The round lettering, safe and trading room on the Embarcadero side
// of the Village. Local coordinates run from the center of the glass.
import {M,pi,TAU,sin,cos,min,max,round,rng} from './palette.js'
import {shopDoor,envelope,boarding,placard} from './villageRoom.js'
import {cardVault as s} from './villageSuitePlan.js'
import {sign} from './atlas.js'
import {collector,shield,sportWall,sportShirt} from './villageCardArt.js'
import {tracklights,tablet,counter,glass} from './display.js'

const black=0x1a1c1f,ash=0x323234,iron=0x4c525b,silver=0xb3b3a6,dull=0x82878c,brass=0xd7b76d,
 white=0xfaf8e8,ice=0xdcf8fb,oak=0xaa6331,red=0xb92f28
function word(q,x,y,z,w,c=white){
 sign(q,x,y,z,w,w*.136,'CARDVAULT',c,'Sans',700,12,true,true)
 sign(q,x,y-w*.107,z,w*.724,w*.068,'BY TOM BRADY',c,'Sans',700,8,true)
}
export function sportsFront(f,v,l){
 shopDoor(f,v,l,s,{b:.216,h:2.31,spacing:4.31,hardware:silver,glassStrength:.263})
 const w=3.405
 for(const k of [-1,1]){
  const x=k*2.838
  f.box(x,.397,.004,w,.31,.034,black,M.MATTE,3)
  if(!l)continue
  const center=k*1.929
  sign(f,center,1.318,.022,.617,.737,shield(),white)
  word(f,center,1.855,.018,1.29)
  for(let i=0;i<4;i++){
   const a=x+(i-1.5)*.84
   const [name,font]=[['Topps','Script'],['Fanatics','Sans'],['UPPER DECK','Narrow'],['PANINI','Narrow'],['MAGIC','Fraunces'],['ONE PIECE','Narrow'],['Yu-Gi-Oh!','Fraunces'],['Disney','Script']][i+(k>0?4:0)]
   sign(f,a,.391,.029,.641,.138,name,white,font,700,1)
   if(name==='PANINI'){
    for(let j of [-1,1]){
     f.front(a,.39+j*.086,.029,.719,.011,white)
     f.front(a+j*.356,.39,.029,.011,.175,white)
    }
   }
  }
  if(k===1)for(let i=0;i<3;i++)sign(f,3.587,1.727-i*.305,.022,1.307,.222,['SPORTS CARDS','POKÉMON','AND MORE'][i],white,'Narrow',780,1)
 }
}
// The opening is a cylinder with a short parallel throat at the floor.
// A straight walk through the center clears the stone sill and both rims.
function throat(q,l){
 const R=1.107,Y=1.178,a=Math.acos(.718/R),segments=l===2?44:24
 const curve=[[.718,0]]
 for(let j=0;j<=segments;j++){
  const t=-a+(pi*.5+a)*j/segments
  curve.push([R*cos(t),Y+R*sin(t)])
 }
 for(let k of [-1,1]){
  const x=k*1.232
  q.box(k*2.936,1.373,k<0?-.226:0,3.404,2.746,k<0?.269:.721,0xaaa594,M.METAL,51)
  if(k<0)q.box(-2.936,1.373,-.11,3.402,2.739,.031,ash,M.METAL,1)
  for(let i=1;i<curve.length;i++){
   let [u,y]=curve[i-1],[v,t]=curve[i]
   u*=k;v*=k
   const end=(width,h,z)=>q.p(width,h,z)
   for(let side of [-1,1]){
    const z=side*.36
    const row=[end(u,y,z),end(x,y,z),end(x,t,z),end(v,t,z)]
    if(k*side<0)row.reverse()
    q.b.quad(...row,silver,M.METAL)
   }
   const inner=[end(u,y,.36),end(v,t,.36),end(v,t,-.36),end(u,y,-.36)]
   if(k<0)inner.reverse()
   q.b.quad(...inner,iron,M.METAL)
  }
  if(k<0)q.sub(-1.232,.135,pi/2).front(0,1.37,0,.452,2.741,dull,M.METAL)
  for(let z of [-.368,.368]){
   q.front(k*.739,.177,z,.044,.354,black,M.METAL)
  }
  if(!l)continue
  for(let j=0;j<7;j++){
   const h=.302+.296*j
   q.pipe([1.118*k,h,.354],[1.118*k,h,.386],.023,iron,M.METAL,.02,6)
  }
 }
 q.box(0,(2.743+Y+R)*.5,0,2.465,2.743-Y-R,.722,silver,M.METAL,3)
 for(let z of [-.373,.373]){
  q.ring(0,Y,z,R-.003,R-.003,.042,black,M.METAL,segments*2,-a,pi+a)
  q.ring(0,Y,z+.003,R+.039,R+.039,.019,brass,M.METAL,segments*2,-a,pi+a)
 }
 if(l){
  for(let k of [-1,1])q.disk(k*1.039,1.168,-.004,.043,.043,white,M.GLOW)
  const canopy=q.sub(0,.384)
  canopy.box(0,2.519,0,9.229,.43,.039,black,M.METAL)
  for(let i=0;i<4;i++)canopy.front(2.302*(i-1.5),2.514,.025,2.302,.416,white,M.SIGN,sportWall(i))
  for(const [u,d,c]of [[.016,.039,black],[0,.046,white]])word(canopy,-.077+u,2.587-u,d,1.706,c)
 }
}
// Silver cross sections, proud rivets, a geared rim and exposed brass
// tension rods keep the circular safe legible with moving specular light.
function wheel(q,l){
 const Y=1.186
 q.box(-.253,.478,-.08,1.784,.886,.334,dull,M.METAL)
 q.box(-1.192,1.028,-.133,.162,1.981,.302,black,M.METAL)
 for(const y of [.304,1.728]){
  q.box(-1.123,y+.131,-.059,.598,.268,.263,dull,M.METAL)
  q.pole(-1.257,-.151,y-.055,.386,.115,iron,M.METAL,.115,10)
  q.pole(-1.257,-.151,y-.071,.082,.127,brass,M.METAL,.127,10)
 }
 const n=l===2?60:32
 q.pipe([0,Y,-.214],[0,Y,.104],1.122,silver,M.METAL,1.122,n)
 q.disk(0,Y,.109,.975,.975,iron,M.METAL,n)
 q.disk(0,Y,.115,.797,.797,dull,M.METAL,n)
 for(let i=0;i<3;i++){
  const [r,depth,edge,c]=[[1.093,.122,.021,white],[.948,.123,.016,black],[.629,.214,.154,silver]][i]
  q.ring(0,Y,depth,r,r,edge,c,M.METAL,n,0,TAU)
 }
 if(!l)return
 for(let i=0;i<24;i++){
  const a=i*TAU/24,b=a+pi/24
  const P=(r,z,t=a)=>[cos(t)*r,Y+sin(t)*r,z]
  q.pipe(P(.78,.153),P(.941,.153),.026,black,M.METAL,.046,6)
  q.pipe(P(.197,.173,b),P(.672,.194,b),.009,brass,M.CHROME,.021,6)
  if(l===2){
   q.pipe(P(1.027,.098,b),P(1.027,.147,b),.034,brass,M.METAL,.028,6)
   q.disk(...P(.708,.224),.019,.019,brass,M.CHROME,8)
   q.pipe(P(.948,.165),P(.773,.165),.015,dull,M.METAL,.009,7)
  }
 }
 q.pipe([0,Y,.131],[0,Y,.255],.223,silver,M.METAL,.21,n)
 q.ring(0,Y,.259,.107,.107,.071,iron,M.CHROME,n,0,TAU)
 for(let i=0;i<4;i++){
  const a=i*pi*.5
  q.pipe([cos(a)*.046,Y+sin(a)*.046,.266],[cos(a)*.294,Y+sin(a)*.294,.303],.018,brass,M.CHROME,.012,7)
 }
 q.pipe([0,Y,.18],[0,Y,.315],.093,iron,M.METAL,.063,12)
 q.disk(0,Y,.319,.043,.043,brass,M.CHROME,12)
}


// The slab cases have a lit spine, dividers, thick clear fronts, chrome
// corners and a pitched row of cards in individual sleeves on each level.
function cards(q,w,d,l,rows,seed){
 const h=rows*.231+.341,r=rng(543+seed),n=round(w/.163)
 q.box(0,.138,0,w,.272,d,black,M.METAL)
 q.box(0,h/2+.087,-d*.435,w,h-.203,d*.122,ash,M.METAL)
 for(let k of [-1,1]){
  q.box(k*(w/2-.025),h/2,0,.045,h,d-.012,iron,M.METAL)
  q.box(k*(w/2-.018),h/2,d/2,.038,h,.026,black,M.METAL)
 }
 q.box(0,h-.041,0,w-.015,.081,d,black,M.METAL)
 if(l&&rows<=4){
  q.flat(0,h+.004,0,w-.117,d-.093,0x414044,M.METAL)
  q.flat(0,h+.008,d*.38,w-.13,d*.134,silver,M.METAL)
  for(let k of [-1,1]){
   const a=q.sub(k*(w/2-.001),0,-k*pi/2)
   sign(a,0,h*.563,.005,.376,.435,shield(),silver)
  }
  for(let i=0;i<n-1;i++){
   const x=(w-.151)*((i+.5)/(n-1)-.5)
   q.flat(x,h+.012,.056,.102,.137,white,M.SIGN,collector(i+seed%5))
   if(d>.67)q.flat(x,h+.012,-.153,.105,.137,white,M.SIGN,collector(6+i%3))
  }
 }
 if(!l)return
 for(let j=0;j<rows;j++){
  const y=j*.231+.286,a=d*.409,b=d*.452
  q.box(0,y,0,w-.088,.018,d-.024,dull,M.METAL)
  q.front(0,y+.01,b,w-.085,.026,ice,M.GLOW)
  for(let i=0;i<n;i++){
   const x=(w-.084)*((i+.5)/n-.5),color=r.pick([dull,iron,0xb7bacc,silver])
   const h=.161+r()*.018,Y=y+.021+h/2
   if(l===2){
    q.box(x,Y,a,.119,h,.019,color,M.METAL,15)
    q.front(x,Y+h*.396,a+.012,.097,.022,i%3?white:red,M.MATTE)
    q.front(x,Y-.013,a+.013,.093,.129,white,M.LIT,collector(round(r()*18)))
   }else q.front(x,Y,a,.107,h,white,M.LIT,collector(round(r()*11)))
  }
 }
 glass(q,0,w-.067,.26,h-.047,d*.496,.082)
}
function base(q,w,d,l,rows,seed,back=false){
 const n=max(1,round(w/1.369)),a=w/n
 for(let i=0;i<n;i++)cards(q.sub((i+.5-n/2)*a,0),a-.021,d-.033,l,rows,i+seed)
 if(!back)return
 const z=-(d/2-.008),h=rows*.231+.341
 q.front(0,h*.501,z,w,h,ash,M.MATTE)
 if(l)for(let i=0;i<n;i++){
  const b=q.sub((i+.5-n/2)*a,z-.006,pi)
  b.front(0,h*.629,0,a-.026,h*.697,white,M.SIGN,sportWall((i+seed)%4))
  word(b,0,.148,.01,a*.677)
 }
}
function packs(q,w,d,l){
 const n=round(w/.218),r=rng(1873)
 q.box(0,1.042,-d*.398,w,2.01,d*.156,black,M.METAL)
 for(let j=0;j<6;j++){
  const y=.265+j*.309
  q.box(0,y,0,w,.032,d,iron,M.METAL)
  if(!l)continue
  if(j<5)q.front(0,y+.284,.454*d,w-.013,.016,white,M.GLOW)
  let k=0
  for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*w
   if(i%3===0)k=round(r()*11)
   q.box(x,y+.139,.115,.187,.231,.21,[0x204570,0xb65c25,0x296355,0x99192d][k%4],M.MATTE,30)
   q.front(x,y+.139,.22,.186,.23,white,M.SIGN,collector(k))
   if(l===2)q.front(x+.018,y,.006+d/2,.071,.021,white,M.SIGN,collector(i%2))
  }
 }
}
function framed(q,x,y,z,w,i,l){
 const h=w*.68
 q.box(x,y,z,w+.085,h+.077,.083,black,M.PLANK)
 q.front(x,y,z+.044,w,h,white,M.SIGN,sportShirt(i))
 if(l)glass(q,x,w,y-h/2,y+h/2,z+.056,.107)
}
function mural(q,w,y,h,i){
 q.front(0,y,.009,w,h,white,M.SIGN,sportWall(i%4))
}
function gallery(f,l){
 const rear=f.sub(0,-s.depth)
 for(let k of [-1,1]){
  const a=f.sub(k*4.621,0,k*pi*.5)
  for(let i=0;i<2;i++)mural(a.sub(-k*(1.997+4.012*i),0),4.012,1.412,2.674,i+(k===1?2:0))
  const q=a.sub(-k*12.886,0)
  boarding(q,0,1.359,.027,7.99,2.693,oak,.046,.121)
  if(l){
   for(let i=0;i<3;i++){
    const x=k*(-2.69+2.41*i)
    framed(q,x,1.744,.099,1.229,(i+(k>0?2:0))%4,l)
   }
  }
 }
 rear.front(-.598,1.619,.013,4.563,2.215,black,M.MATTE)
 if(l){
  placard(rear,-.701,1.88,.051,1.243,.683,sportWall(1),true)
  word(rear,-.699,1.342,.052,1.538)
  framed(rear,2.494,1.657,.066,1.33,1,l)
  framed(rear,-3.508,1.5,.062,1.141,0,l)
 }
 const rows=[-1.034,-3.766,-6.528,-9.434,-12.706,-15.612]
 for(let i=0;i<rows.length;i++){
  const z=rows[i]
  f.box(0,2.681,z-.114,9.28,.137,.155,black,M.METAL)
  tracklights(f,0,z,2.669,8.83,6,l,iron)
 }
 if(l)for(let k=-3;k<=3;k++)f.box(k*1.264,2.728,-8.43,.03,.049,16.82,iron,M.METAL)
}
function lounge(q,w,d,l,table){
 if(table){
  q.box(0,.441,0,w,.051,d,0x513c32,M.PLANK)
  for(let i of [-1,1]){
   const x=i*w*.382
   q.box(x,.214,0,.059,.415,d-.076,black,M.METAL)
  }
  if(l){
   q.box(-.134,.486,-.053,.345,.038,.249,white,M.MATTE,15)
   q.flat(-.134,.506,-.053,.345,.249,white,M.SIGN,sportWall(3))
  }
  return
 }
 q.box(0,.239,0,w-.181,.344,d-.15,black,M.FABRIC)
 q.box(0,.645,-.301,w-.065,.565,.265,ash,M.FABRIC)
 for(let i of [-1,1])q.box(i*(w/2-.105),.467,0,.194,.536,d-.011,ash,M.FABRIC)
 for(let i=0;i<4;i++){
  const a=(w-.495)/4
  q.box(a*(i-1.5),.42,.1,a-.018,.163,d-.267,iron,M.FABRIC)
  q.box(a*(i-1.5),.713,-.202,a-.022,.42,.15,iron,M.FABRIC)
 }
}
export function sportsStock(f,l){
 envelope(f,s,0x966d4d,0x241f1d,ash,0x25272a,black)
 gallery(f,l)
 throat(f.sub(0,-8.43),l)
 for(const [id,x,z,w,d]of s.pieces){
  let q=f.sub(x,z)
  if(id==='wheel')wheel(q,l)
  if(id==='intro'){
   base(q,w,d,l,4,3,true)
   if(l)q.front(0,2.288,-.181,w,.739,white,M.SIGN,sportWall(3))
  }
  if(id==='glass')base(q.sub(0,0,-pi/2),d,w,l,7,2)
  if(id==='counter'){
   base(q.sub(0,0,-pi/2),d,w,l,3,5,true)
   tablet(q,-.14,.852,1.035,l)
  }
  if(id==='packs')packs(q.sub(0,0,pi/2),d,w,l)
  if(id==='feature'){
   counter(q,w-.065,.764,d-.08,black,ash,M.METAL,0)
   if(l){
    sign(q,0,.392,d/2-.035,.342,.459,shield(),silver)
    for(let j=0;j<3;j++)for(let i=0;i<5-2*j;i++){
     const a=.205*(i+j-2),h=.926+.278*j
     q.box(a,h,0,.204,.275,.493,0x272b3c,M.METAL)
     q.front(a,h,.25,.199,.26,white,M.SIGN,collector((j*3+i)%11))
    }
   }
  }
  if(id==='west'){
   // A lit vitrine flush against the fixed leaf to the left of the passage.
   base(q.sub(-.435,.13),2.93,.49,l,7,6)
   q.front(-.44,2.155,.375,2.951,.254,black,M.METAL)
   sign(q,-.44,2.156,.383,1.532,.133,'SPORTS CARDS',white,'Narrow',700,9)
  }
  if(id==='locker')base(q.sub(0,0,-pi/2),d,w,l,3,1)
  if(id==='cases')base(q.sub(0,0,pi/2),d,w,l,3,7)
  if(id==='jerseys'){
   for(let k of [-1,1]){
    const a=q.sub(k*.073,0,-k*pi/2)
    boarding(a,0,1.35,0,d-.013,2.7,oak,.138,.091)
    if(l)for(let j=0;j<2;j++)for(let i=0;i<2;i++)framed(a,(i-.5)*2.062,.833+1.067*j,.115,1.311,j+2*i,l)
   }
  }
  if(id==='display')for(let k of [-1,1])base(q.sub(k*w*.25,0,-k*pi/2),d,w*.5,l,3,6+k)
  if(id==='seat'||id==='coffee')lounge(q,w,d,l,id==='coffee')
  if(id==='pay'){
   const a=q.sub(0,0,pi/2)
   counter(a,d-.087,1.016,w-.091,black,0x8f603c,M.PLANK,0)
   tablet(a,.24,.173,1.028,l)
   if(l)word(a,0,.568,w/2-.036,1.715)
  }
 }
}
