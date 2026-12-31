// The office changes section at the glass tower. The west fins rise
// through the low glass spandrel. The east terraces have open corners.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {guard,panel,sash} from './calBirchJoinery.js'

export const skin=0xd2c9b5,alum=0x999e9f,trim=0x34393d,board=0x8b6446
export const paving=.148
const silver=0xa8aba7,cap=0xe2dfd1
const shades=[0x5d7171,0x465e60,0x576766,0x57706e,0x536565,0x496567]
export function ribbon(q,l,w,y,Y,n,blind=0,door=0){
 const m=w/n,h=Y-y
 for(let i=0;i<n;i++){
  const u=(i+.5)*m
  q.front(u,y+h/2,0,m,h,shades[(i+Math.floor(Y))%shades.length],M.WINDOW)
  if(i)q.box(i*m,y+h/2,.026,.048,h-.009,.078,trim,M.METAL,13)
  if(l&&blind){
   const k=blind===2?1:.629+(i%4)*.065
   q.front(u,Y-h*k/2-.054,.018,m-.053,h*k-.121,0x77918a,M.BLINDS)
  }
  if(l===2)q.front(u,Y-.093,.026,m-.048,.076,0xa1a79d,M.METAL)
 }
 if(door){
  const a=(n-.5)*m
  q.front(a,y+2.74,.052,m-.051,.083,alum,M.METAL)
  q.front(a+.331*m,y+1.3,.056,.051,.27,cap,M.METAL)
  if(l)q.pole(a+.33*m,.091,y+1.183,.292,.022,alum,M.CHROME,.022,6)
 }
 q.box(w/2,y+.041,.027,w-.007,.082,.098,trim,M.METAL,1)
}
function piers(q,g,l,w,n,h){
 for(let i=0;i<=n;i++){
  const x=i*w/n
  if(g){g.rect(q,x,-.462,.382,.972,.043);continue}
  q.box(x,(h+.101)*.5,-.462,.377,h-.095,.941,skin,M.STUCCO,15)
  if(l){
   q.front(x,(h+.136)*.5,.014,.173,h-.189,0x616366,M.METAL)
   q.front(x-.062,(h+.146)*.5,.019,.021,h-.193,alum,M.METAL)
  }
 }
}
export function fins(q,g,l,w,n,visa=false){
 piers(q,g,l,w,n,4.117)
 if(g)return
 ribbon(q.sub(0,-.891),l,w,.081,4.024,5*n,visa?0:1)
 ribbon(q.sub(0,-.782),l,w,4.024,8.641,5*n)
 ribbon(q.sub(0,-1.373),l,w,8.641,12.627,4*n,0,1)
 q.box(w*.5,4.173,-.333,w,.811,1.192,skin,M.STUCCO,61)
 q.box(w*.5,4.534,.234,w-.098,.093,.187,board,M.PLANK,17)
 q.box(w*.5,8.691,-.279,w,.579,1.27,0x5d767c,M.WINDOW,61)
 q.box(w*.5,9.011,.318,w-.066,.098,.151,alum,M.METAL,17)
 q.box(w*.5,9.492,-.094,w-.111,.931,.073,0x6b8181,M.WINDOW,15)
 q.box(w*.5,9.962,-.088,w-.077,.067,.105,silver,M.METAL,63)
 const count=n*11
 for(let i=0;i<count;i++){
  const x=w*(i+.5)/count
  q.box(x,6.493,.017,l?.067:.107,3.826,.868,silver,M.METAL,31)
  if(l===2)q.front(x,6.498,.453,.058,3.801,cap,M.METAL)
 }
 for(let i=1;i<n;i++){
  const x=i*w/n
  q.box(x,10.71,-.726,.317,3.647,.782,0x65686b,M.METAL,15)
 }
 if(l)for(let i=1;i<n*4;i++)q.front(w*i/(n*4),9.493,-.047,.042,.872,alum,M.METAL)
 if(visa)sign(q,w-2.331,4.151,.278,2.124,.591,'VISA',0x222949,'Sans',820,3)
}

// The narrow sidelight next to each terrace stays on the same stone
// grid as the lower bay. At the corner the last bay becomes the drive.
export function terraces(q,g,l,w){
 const n=4,span=w/n
 piers(q,g,l,w,n,9.261)
 if(g)return
 q.box(w/2,8.785,-.437,w,.953,1.043,skin,M.STUCCO,61)
 ribbon(q.sub(0,-1.414),l,w,9.227,12.644,16,0,1)
 for(let i=0;i<n;i++){
  const p=q.sub(i*span,0)
  const big=4.947,u=big+.029,small=span-big
  if(i){
   ribbon(p.sub(.093,-1.193),l,span-.186,.082,3.967,4)
   p.box(u,2.056,-.521,.183,3.954,1.151,skin,M.STUCCO,13)
  }else{
   p.box(span*.5,1.849,-1.206,span-.14,3.637,.084,0x706b60,M.FLUTED_METAL,1)
   p.front(span*.5,3.589,-1.159,span-.187,.089,trim,M.METAL)
   p.front(span*.5,.279,-1.158,span-.194,.124,trim,M.METAL)
   if(l)for(let j=0;j<28;j++)p.front(span*.5,.399+j*.114,-1.151,span-.226,.018,0x534c42,M.METAL)
   p.box(.429,1.861,-1.118,.449,3.654,.229,skin,M.STUCCO,13)
   if(l)p.box(.437,2.243,-.941,.178,.092,.134,0xf3d8ae,M.GLOW,31)
  }
  p.box(span*.5,3.993,-.512,span-.128,.642,1.684,skin,M.STUCCO,49)
  ribbon(p.sub(.106,-1.463),l,span-.212,4.119,8.344,4,0,1)
  p.box(u,6.317,-.676,.273,4.096,1.717,skin,M.STUCCO,13)
  p.front(u,6.317,.189,.142,4.038,0x626362,M.METAL)
  p.box((u+.159)/2,8.467,-.413,u-.271,.177,2.331,trim,M.METAL,55)
  p.box(u+small*.5,8.467,-.54,small-.294,.161,1.931,0x515049,M.METAL,55)
  p.box(span*.5,4.314,.133,span-.249,.072,.194,board,M.PLANK,17)
  for(const [x,X]of [[.182,u-.137],[u+.139,span-.187]]){
   p.front((x+X)/2,4.872,.108,X-x,1.063,0x79867d,M.WINDOW)
   p.box((x+X)/2,5.408,.102,X-x,.054,.072,alum,M.METAL,59)
  }
  if(l)for(let j=1;j<4;j++)p.front(.137+(u-.27)*j/4,4.876,.115,.024,1.038,alum,M.METAL)
  p.box(span*.052,10.742,-.959,.277,3.022,.523,0x747477,M.METAL,13)
 }
}
export function entry(q,g,l,w){
 if(g)return guard(g,q,0,-1.108,w,-1.108,.078)
 const c=w*.5
 const m=2.586
 for(const i of [-1,1]){
  q.box(c+i*(m+.553),8.376,-1.013,1.281,8.519,1.257,skin,M.STUCCO,13)
  q.box(c+i*(m+.106),8.553,-.213,.398,8.956,.986,board,M.PLANK,13)
  if(l)for(let j=0;j<7;j++)q.front(c+i*(m+.105),4.507+j*1.257,.291,.385,.012,0x514238,M.METAL)
 }
 const k=[.03,1.288,2.537,c,c+.997,w-1.232,w-.023]
 sash(q.sub(0,-1.147),l,k,{sill:.18,base:paving,head:3.892,transom:2.563,doors:[2,3],
  frame:trim,fill:skin,blind:0x41423f,width:.065,clear:true})
 q.box(c,4.129,-.307,w-.311,.559,1.864,0x50524f,M.METAL,61)
 for(const [y,Y]of [[4.073,8.376],[8.376,12.967]]){
  ribbon(q.sub(c-m,.104),l,2*m,y,Y,3)
  q.front(c,Y-.337,.143,m*2,.613,0x66858a,M.WINDOW)
  q.front(c,Y-.673,.153,m*2,.048,silver,M.METAL)
  q.front(c,Y-.043,.151,m*2,.049,silver,M.METAL)
 }
 q.box(c,13.123,-.651,m*2+.307,.388,2.23,0xc9d7cd,M.STUCCO,31)
 if(l)for(let j=-1;j<=1;j++)q.front(c+j*1.617,13.126,.47,.043,.35,alum,M.METAL)
 const d=1.974
 for(let i=0;i<3;i++){
  const u=c+(i-1)*d
  q.box(u,3.992,.763,d-.033,.044,3.966,0x708780,M.GLASS,63,.67)
  q.box(u,3.938,.755,.095,.131,4.031,trim,M.METAL,61)
 }
 sign(q,c,5.214,.193,2.678,.897,'385',0xf7dcb1,'Sans',490,4)
 if(l){
  q.box(c,3.694,-.544,w-.441,.046,.153,0xf9dda7,M.GLOW,63)
  q.box(c,3.627,-.843,w-.483,.046,.151,0xffebbf,M.GLOW,63)
  q.flat(c,paving+.005,-.384,2.773,1.296,0x343536,M.FABRIC)
 }
}
