import {Frame} from './mesh.js'
import {pi,sin,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,pane} from './millwork.js'
import {bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {woodenSash,paintedDoor,steps} from './laneCottage.js'
import {rail} from './laneKipling.js'
import {gable} from './lanePerry.js'

// 525 Hamilton. The low mitred wing and upper casement over the porch
// follow the 2026 six-unit listing. The former curbside parking faces
// a separate long shed on the alley side of the house.
const gray=0xb9b9b3,warmGray=0xaaa69e,trim=0xeeeae6,mahogany=0x934745,
 charcoal=0x383a3b,tin=0xa0a09f,roof=0x625c56,deck=0x8a837d,
 umber=0x6a4f38,light=0xf1dfc6,stone=0xb0a08b,mortar=0x887762,
 east=-pi/2,west=pi/2,north=pi,x0=575.073,z0=130.153,w=10.224,d=13.936
function casement(f,l,x,b,w,h,n,meeting=0){
 let v=f.sub(x,.069)
 v.box(0,b+h/2,.003,w+.231,h+.241,.113,trim,M.PLANK)
 pane(v,0,w,b,b+h,n,charcoal,23,l,.066,meeting?b+h*meeting:0,.036,0x98948d)
 for(let j=0;j<=n;j++){
  let x=w*(j/n-.5),span=j===0||j===n?.118:.167
  v.box(x,b+h/2,.104,span,h+.108,.101,trim,M.PLANK)
  if(l)v.box(x,b+h/2,.157,span*.441,h-.02,.024,mahogany,M.PLANK)
 }
 v.box(0,b-.078,.146,w+.275,.117,.125,trim,M.PLANK)
 v.box(0,b+h+.09,.088,w+.243,.126,.178,trim,M.PLANK)
 if(l){
  for(let s of [-1,1])v.box(s*w*.417,b-.149,.135,.096,.082,.098,trim,M.PLANK)
  for(let j=0;j<n;j++){
   let a=w*((j+.5)/n-.5)
   v.front(a,b+h*.746,.086,w/n-.158,h*.469,0xe0d6c4,M.BLINDS,[0,0,1,1])
  }
 }
 return v
}
function treeFern(q,h,l,R){
 // Short fibrous trunks and separate curved fronds with paired pinnae.
 q.pole(0,0,.132,h,h*.087,0x563c29,M.BARK,h*.098,l?9:6)
 if(l)for(let j=0;j<8;j++)q.pole(0,0,h*.111*j+.159,h*.105,h*.098,0x503625,M.BARK,h*.112,7,false)
 let n=l?14:8
 for(let j=0;j<n;j++){
  let v=q.sub(0,0,j*2.399,h+.115),span=h*R.b(1.007,1.419),bend=h*(.997+.68*j/n)
  let peak=h*(1.086+.288*j/n),c=R.pick([0x769337,0x709143,0x83a54c,0x647f2d,0x537333,0x8fa641])
  let y=t=>peak*t-bend*t*t
  for(let i=0;i<4;i++){
   let a=i/4,b=(i+1)/4
   v.beam([0,y(a),span*a],[0,y(b),span*b],h*.026,h*.018,0x698032,M.MOSS)
  }
  if(!l){
   v.b.tri(v.p(-h*.107,y(.286),span*.224),v.p(0,y(.897),span),v.p(h*.135,y(.376),span*.366),c,M.MOSS)
   continue
  }
  let m=l===2&&h>.6?16:8
  for(let i=0;i<m;i++){
   let t=.123+.8*i/m,u=t+.23*(1-t),a=h*.143*(.279+sin(pi*t)),s=h*(l===2?.021:.041)
   for(let k of [-1,1]){
    let p=v.p(0,y(t),span*t),r=v.p(k*a,y(u)-s*2.228,span*u)
    v.b.tri(p,v.p(0,y(t+.05),span*t+s*2.169),r,tint(c,R.b(.876,1.177)),M.MOSS,[0,1,0])
    if(l===2)v.b.tri(p,r,v.p(k*a*.697,y(u)-s*1.983,span*(u-.061)),c,M.MOSS,[0,1,0])
   }
  }
 }
}
function upper(f,l){
 let a=f.sub(-1.088,.298)
 // Main front gable, with the ridge west of the centre of the house.
 // The east pitch runs out over the stepped wing against a small shed.
 let D=d+.703
 let A=a.p(-4.412,5.692,0),B=a.p(0,8.321,0),C=a.p(4.442,5.685,0)
 let u=a.p(-4.412,5.692,-D),v=a.p(0,8.321,-D),w=a.p(6.491,5.779,-D)
 f.b.quad(A,B,v,u,roof,M.ROOF)
 f.b.quad(B,C,a.p(6.491,5.779,-3.339),a.p(0,8.316,-3.339),roof,M.ROOF)
 f.b.quad(a.p(0,8.316,-3.339),a.p(6.491,5.779,-3.339),w,v,roof,M.ROOF)
 f.b.tri(A,C,B,gray,M.CLAP)
 f.b.tri(u,v,w,gray,M.CLAP)
 for(let s of [-1,1]){
  a.beam([s*4.429,5.681,.061],[0,8.318,.061],.245,.198,trim,M.PLANK)
  a.beam([s*4.466,5.774,.143],[0,8.418,.143],.059,.096,tin,M.METAL)
 }
 a.box(0,8.326,-D/2,.154,.078,D+.072,roof,M.ROOF)
 a.box(-4.402,5.669,-D/2,.105,.22,D,trim,M.PLANK)
 a.box(6.411,5.73,-D/2,.136,.214,D,trim,M.PLANK)
 let r=f.sub(2.989,-(d-.439)/2)
 r.box(.391,5.769,0,4.327,.182,d+.89,trim,M.PLANK)
 // Shallow shed over the right-hand pair on Hamilton.
 let h=f.sub(3.466,.523)
 h.b.quad(h.p(-2.212,5.869,0),h.p(2.095,5.869,0),h.p(2.095,6.646,-3.544),h.p(-2.212,6.646,-3.544),roof,M.ROOF)
 h.box(.032,5.764,-.029,4.194,.198,.172,trim,M.PLANK)
 h.beam([2.044,5.817,.022],[2.044,6.552,-3.548],.165,.152,trim,M.PLANK)
 h.b.tri(h.p(1.68,5.748,0),h.p(1.68,5.748,-3.61),h.p(1.68,6.581,-3.582),gray,M.CLAP)
 f.box(-.433,4.667,.15,4.017,2.429,.365,gray,M.CLAP)
 for(let x of [-2.425,1.569])f.box(x,4.717,.281,.098,2.65,.119,tin,M.PLANK)
 casement(f.sub(0,.337),l,-1.073,4.169,1.906,1.472,2)
 casement(f.sub(0,.332),l,.874,4.152,1.24,1.463,1)
 casement(f,l,3.496,3.91,2.109,1.231,2)
 let b=f.sub(-1.113,.418)
 b.box(0,3.954,.232,3.028,.16,.554,trim,M.PLANK)
 b.box(0,5.923,.134,2.383,.169,.462,trim,M.PLANK)
 b.box(0,4.019,.504,3.163,.081,.109,trim,M.PLANK)
 rail(b.sub(0,.525),l,2.977,4.026,4.389,trim)
 if(l){
  for(let j=-2;j<=2;j++)b.beam([j*.596,3.928,.403],[j*.596,3.693,-.095],.083,.075,trim,M.PLANK)
  let ac=b.sub(-.584,.148)
  ac.box(0,4.371,.012,.681,.444,.187,0xd4d2cc,M.METAL)
  for(let j=-2;j<=2;j++)ac.box(0,4.395+j*.053,.122,.58,.032,.051,0x8b8a85,M.METAL)
 }
}
function porch(f,l){
 let a=f.sub(-3.856,-.036)
 a.box(0,.543,-.687,2.481,.872,1.421,gray,M.CLAP)
 a.box(0,1.018,-.639,2.536,.149,1.489,deck,M.PLANK)
 a.box(0,3.156,-.596,2.912,.181,1.789,trim,M.PLANK)
 a.box(0,3.239,-.643,3.112,.06,1.84,tin,M.METAL)
 for(let s of [-1,1]){
  let t=a.sub(s*1.097,-.037)
  t.box(0,1.381,0,.289,.752,.312,gray,M.CLAP)
  t.box(0,1.753,0,.369,.082,.373,trim,M.PLANK)
  t.pole(0,0,1.751,1.273,.135,trim,M.PLANK,.113,14)
  for(let [y,r,c]of [[2.925,.139,mahogany],[2.993,.155,charcoal],[3.034,.179,trim]])t.pole(0,0,y,.071,r,c,M.PLANK,r,13)
  t.box(0,3.077,0,.393,.069,.399,trim,M.PLANK)
  t.box(0,.817,.036,.36,1.379,.424,gray,M.CLAP)
  t.box(0,1.551,.042,.411,.113,.461,trim,M.PLANK)
 }
 let e=a.sub(0,-1.367,0,1.091)
 paintedDoor(e.sub(-.586,.016),l,.973,1.887,0x4f5654,trim,0,.849)
 woodenSash(e,l,.503,.438,.854,1.374,1,0,trim,0xa99e8c)
 lantern(e,-1.067,1.626,.313,l,false,charcoal)
 steps(a.sub(0,.078),l,1.941,1.076,6,.256,deck,trim)
 if(l){
  sign(a,1.3,2.43,.201,.111,.158,'A',charcoal,'Sans',687,0)
  a.box(-.774,1.63,.201,.456,.188,.189,charcoal,M.METAL)
 }
 let s=f.sub(5.127,-.876,east)
 s.box(0,.592,.767,1.768,.903,1.561,gray,M.CLAP)
 s.box(0,1.051,.796,1.924,.128,1.674,deck,M.PLANK)
 s.box(0,3.473,.765,2.172,.149,1.673,trim,M.PLANK)
 s.box(0,3.592,.771,2.243,.115,1.725,tin,M.METAL)
 rail(s.sub(-.839,.789,west),l,1.619,1.108,2.003,trim)
 rail(s.sub(0,1.543),l,1.777,1.107,2.032,trim)
 s.box(-.851,2.257,1.431,.103,2.364,.104,trim,M.PLANK)
 paintedDoor(s.sub(0,0,0,1.133),l,1.03,2.081,0x75463f,trim,0,.801)
 lantern(s,-.753,2.943,.221,l)
 steps(s.sub(.85,.82,east),l,1.568,1.086,6,.275,deck,trim)
}
const ferns=[[-.93,1.722,.367],[.187,1.445,1.043],[3.038,1.463,1.238],[4.754,1.637,.543]]
function gardens(f,l){
 let R=rng(525)
 f.box(-3.99,.07,1.596,2.198,.167,3.099,stone,M.CONCRETE)
 f.box(1.572,.067,1.319,7.582,.163,2.693,0x987758,M.SOIL)
 for(let [x,z,h]of ferns)treeFern(f.sub(x,z),h,l,R)
 if(l)for(let i=0;i<46;i++){
  let x=R.b(-2.229,5.282),z=R.b(.355,2.509)
  if(i%4)f.ball(x,.168,z,R.b(.035,.129),R.pick([0xbca684,0x88694d,0x766551]),M.GRAVEL,.041,.107,5)
  else tuft(f,x,.183,z,.233,.217,0x657942,R)
 }
 for(let i=0;i<12;i++)bush(f,-2.039+i*.622,.133,2.644,.34,R.b(.249,.341),R.pick([0x4f6b38,0x596c31,0x597541]),R,l)
 let p=f.sub(-7.131,-6.397)
 f.box(-1.54,.065,-19.674,13.997,.165,6.46,0xa49c91,M.GRAVEL)
 f.box(-6.934,.067,-15.447,3.596,.157,3.862,0xa59d91,M.GRAVEL)
 p.box(0,.065,0,3.492,.148,18.903,0xaaa398,M.GRAVEL)
 let u=f.sub(-8.674,-3.224,west)
 u.box(0,.738,0,6.81,1.221,.083,0x977353,M.PLANK)
 for(let y of [.368,1.304])u.box(0,y,.005,6.989,.085,.214,umber,M.PLANK)
 if(l)for(let i=-2;i<=2;i++)u.box(i*1.677,.818,.009,.123,1.401,.191,umber,M.PLANK)
}
function house(b,r,l){
 let f=new Frame(b,x0,z0)
 f.box(0,2.938,-(d+1.453)/2,w,5.614,d-1.453,gray,M.CLAP)
 f.box(.007,4.538,-.699,w-.011,2.439,1.511,gray,M.CLAP)
 f.box(1.223,1.778,-.741,w-2.445,3.299,1.511,gray,M.CLAP)
 f.box(0,.576,-(d+1.441)/2,w+.017,.939,d-1.44,warmGray,M.CLAP)
 for(let x of [-w/2,w/2])for(let z of [-d,0]){
  let b=x<0&&z===0?3.229:.18
  f.box(x,(5.759+b)/2,z,.146,5.774-b,.154,trim,M.PLANK)
 }
 f.box(-2.619,1.804,.045,.131,3.123,.151,trim,M.PLANK)
 upper(f,l)
 porch(f,l)
 casement(f.sub(0,.048),l,-.599,1.416,1.969,1.824,2,.47)
 casement(f.sub(0,.048),l,2.908,1.444,2.081,1.805,2,.467)
 sign(f,1.064,2.488,.091,.624,.244,'525',0x4f4439,'Fraunces',703,6)
 for(let s of [-1,1]){
  let v=f.sub(s*w/2,-d/2,-s*pi/2)
  for(let j=-1;j<=1;j++)for(let y of [1.361,4.041])woodenSash(v,l,j*3.741+.202,y,1.407,1.334,2,0,trim)
  if(l){
   v.box(0,5.634,.209,d+.193,.142,.474,trim,M.PLANK)
   v.pole(.424*d,.102,.179,5.466,.061,tin,M.METAL)
  }
 }
 let n=f.sub(0,-d,north)
 for(let x of [-3.742,0,3.742])for(let y of [1.341,4.117])woodenSash(n,l,x,y,1.735,1.366,2,0,trim)
 for(let s of [-1,1]){
  let q=n.sub(s*1.929,.016)
  paintedDoor(q.sub(0,0,0,.846),l,.979,2.182,0x66473f,trim,0,.399)
  steps(q,l,1.079,.818,4,.247,deck,trim)
 }
 gardens(f,l)
}
function garages(b,r,l){
 let f=new Frame(b,574.294,104.467)
 f.box(0,1.391,0,14.919,2.746,5.749,gray,M.CLAP)
 gable(f.sub(7.882,.099,east),l,6.334,15.684,2.513,1.547,roof,gray,trim,M.CLAP)
 for(let x of [-5.459,-1.867,1.78]){
  let v=f.sub(x,2.896)
  v.box(0,1.31,.04,3.402,2.317,.106,trim,M.PLANK)
  v.box(0,1.249,.105,3.167,2.219,.062,warmGray,M.PLANK)
  if(l)for(let i=-2;i<=2;i++)v.box(0,1.271+i*.432,.161,3.112,.035,.061,tin,M.PLANK)
  v.box(0,.71,.189,.269,.045,.069,iron,M.METAL)
 }
 let a=f.sub(5.271,2.894)
 paintedDoor(a.sub(-.656,0,0,.175),l,.963,2.191,0x71695c,trim,0,.467)
 woodenSash(a,l,.848,1.082,1.103,.984,1,0,trim)
 lantern(a,.129,2.09,.201,l)
}
export const hamilton525={57620:house,57621:garages}
export function hamilton525Walls(g,r){
 if(r[0]===57621){
  g.rect(new Frame(null),574.294,104.467,14.949,5.854,.142)
  return true
 }
 if(r[0]!==57620)return false
 let f=new Frame(null,x0,z0)
 g.rect(f,0,-d/2,w,d,.173)
 g.rect(f,-3.845,.891,2.044,1.481,.073)
 g.rect(f,5.946,-1.641,1.596,3.484,.121)
 for(let x of [-1.929,1.929])g.rect(f,x,-d-.492,1.181,1.019,.046)
 for(let [x,z,h]of ferns)g.disc(f.x+x,f.z+z,.182+h*.069)
 g.rect(f,1.387,2.639,7.593,.468,.006)
 g.rect(f,-8.674,-3.224,.173,6.812,.019)
 return true
}
