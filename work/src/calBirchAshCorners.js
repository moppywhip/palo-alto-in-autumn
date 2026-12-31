// Four distinct pole designs on Ash. The little panel attached to the
// Sherman mast faces the street, leaving the return path beside 425 free.
import {M,pi,cos,sin} from './palette.js'
import {sign} from './atlas.js'
const metal=0x9f9a8b,dark=0x403b33,white=0xf3ebdb,green=0x336542
function parking(q,l,second){
 q.pole(0,0,.101,2.859,.036,metal,M.METAL,.031,7)
 q.pole(0,0,.125,.078,.074,dark,M.METAL,.07,6)
 for(let [i,x]of (second?[-.165,.165]:[0]).entries()){
  const p=q.sub(x,0)
  const c=second&&i===1?0x473b34:green
  p.box(0,2.727,.059,.304,.532,.035,0xb5b1a4,M.METAL,63)
  p.front(0,2.727,.082,.298,.524,c,M.METAL)
  p.front(0,2.727,.087,.281,.507,white,M.METAL)
  sign(p,0,2.87,.091,.243,.091,i?'LOADING':'2 HR',c,'Sans',700,2)
  sign(p,0,2.779,.093,.224,.051,i?'ZONE':'PARKING',c,'Sans',690,2)
  if(l){
   sign(p,0,2.696,.092,.237,.052,i?'ONLY':'8 AM – 6 PM',c,'Sans',620,2)
   p.front(0,2.556,.091,.216,.014,c,M.METAL)
   p.b.tri(p.p(-.119,2.556,.092),p.p(-.053,2.513,.092),p.p(-.053,2.599,.092),c,M.METAL)
   for(let y of [2.511,2.945])p.disk(0,y,.097,.008,.008,metal,M.METAL,6)
  }
 }
}
function mast(q,l){
 const c=0x827f75
 q.pole(0,0,.104,6.419,.089,metal,M.METAL,.053,9)
 q.pole(0,0,.136,.396,.18,c,M.METAL,.103,8)
 q.pole(0,0,.519,.078,.135,c,M.METAL,.117,8)
 const p=t=>[0,6.475+1.931*sin(t),1.826*(1-cos(t))]
 for(let j=0;j<9;j++)q.pipe(p(pi*j/18),p(pi*(j+1)/18),.056,metal,M.METAL,.054,7,false)
 q.ball(0,8.419,2.118,.151,c,M.METAL,.097,.39,l?13:7)
 q.ball(0,8.371,2.156,.134,0xffe7b9,M.GLOW,.079,.338,8)
 const r=q.sub(0,0,-pi/2)
 for(let s of [-1,1]){
  const a=r.p(-.449,2.589,s*.078),b=r.p(0,2.133,s*.078)
  const d=r.p(.449,2.589,s*.078),e=r.p(0,3.045,s*.078)
  if(s>0)r.b.quad(a,b,d,e,0xd99a31,M.METAL)
  else r.b.quad(e,d,b,a,0x8d8b80,M.METAL)
 }
}
export function globe(q,l){
 const c=0x4e5345
 q.pole(0,0,.117,4.414,.091,c,M.METAL,.066,9)
 for(let [y,h,r,R]of [[.118,.18,.226,.213],[.281,.39,.205,.183],[.643,.152,.197,.094],
  [4.29,.194,.094,.167],[4.455,.121,.158,.21],[5.088,.098,.212,.065],[5.177,.123,.07,.029]]){
  q.pole(0,0,y,h,r,c,M.METAL,R,9)
 }
 q.ball(0,4.816,0,.228,0xffefc6,M.GLOW,.377,.228,l?10:8)
 if(l)for(let i=0;i<4;i++){
  const p=q.sub(0,0,i*pi/2)
  p.pipe([0,4.52,.161],[0,4.816,.228],.018,c,M.METAL,.018,6)
  p.pipe([0,4.814,.228],[0,5.102,.161],.018,c,M.METAL,.018,6)
 }
}
export function stop(q,l){
 const red=0xb33226
 q.pole(0,0,.129,2.676,.034,metal,M.METAL,.031,8)
 q.pole(0,0,.137,.074,.086,0x716b59,M.METAL,.081,8)
 const face=(r,z,i)=>q.p(cos((2*i+1)*pi/8)*r,2.718+sin((2*i+1)*pi/8)*r,z)
 for(let i=0;i<8;i++){
  for(let [r,z,c]of [[.412,.045,red],[.396,.051,white],[.38,.057,red]]){
   q.b.tri(q.p(0,2.718,z),face(r,z,i),face(r,z,i+1),c,M.METAL)
  }
  q.b.tri(q.p(0,2.718,.031),face(.412,.031,i+1),face(.412,.031,i),0x98958a,M.METAL)
  q.b.quad(face(.412,.031,i),face(.412,.031,i+1),face(.412,.045,i+1),face(.412,.045,i),metal,M.METAL)
 }
 sign(q,0,2.712,.064,.576,.247,'STOP',white,'Sans',750,2)
 q.box(0,2.231,.047,.47,.162,.026,white,M.METAL,63)
 q.front(0,2.231,.064,.453,.145,red,M.METAL)
 sign(q,0,2.231,.071,.422,.08,'ALL WAY',white,'Sans',680,3)
 if(l)for(let y of [2.397,3.039,2.229])q.disk(0,y,.072,.011,.011,metal,M.CHROME,6)
}
function plug(q,l){
 const yellow=0xdaa238,lip=0x95754b
 q.pole(0,0,.133,.607,.119,yellow,M.METAL,.109,10)
 for(let y of [.201,.727])q.pole(0,0,y,.044,.147,lip,M.METAL,.143,10)
 q.pole(0,0,.757,.089,.132,yellow,M.METAL,.056,10)
 q.pole(0,0,.839,.056,.043,lip,M.METAL,.041,6)
 for(let a of [-pi/2,0,pi/2]){
  const p=q.sub(0,0,a),r=a?.067:.091,y=a?.599:.433
  p.pipe([0,y,.049],[0,y,.194],r,yellow,M.METAL,r,8)
  p.pipe([0,y,.186],[0,y,.223],r+.018,lip,M.METAL,r+.011,8)
  if(l)p.pipe([0,y,.221],[0,y,.267],.033,yellow,M.METAL,.03,6)
 }
}
export function shermanCorner(f,l,g){
 if(g){
  g.post(f,-36.1,113.53,.18)
  g.post(f,-5.16,133.3,.066)
  return
 }
 mast(f.sub(-36.1,113.53,pi),l)
 parking(f.sub(-5.16,133.3,-pi/2),l,true)
}
function warning(q){
 const yellow=0xe3a837
 q.pole(0,0,.109,2.857,.034,metal,M.METAL,.031,7)
 for(let [z,c,r]of [[.041,0xa67013,.543],[.047,0x30291d,.514],[.053,yellow,.49]]){
  q.b.quad(q.p(-r,2.531,z),q.p(0,2.531-r,z),q.p(r,2.531,z),q.p(0,2.531+r,z),c,M.METAL)
 }
 const back=q.sub(0,0,pi)
 back.b.quad(back.p(-.544,2.531,-.034),back.p(0,1.987,-.034),back.p(.544,2.531,-.034),back.p(0,3.075,-.034),metal,M.METAL)
 sign(q,0,2.605,.062,.466,.115,'SPEED',0x312519,'Sans',720,2)
 sign(q,0,2.449,.062,.431,.122,'HUMP',0x312519,'Sans',720,2)
}
function park(f,l,g){
 if(g){
  g.post(f,6.919,195.094,.073)
  g.post(f,3.987,189.532,.067)
  return
 }
 stop(f.sub(6.919,195.094,-pi*.491),l)
 warning(f.sub(3.987,189.532,-.063))
 // Retain the existing tall street tree and add a shallow curved dirt bed
 // with leaf litter just inside the lawn, clear of the through sidewalk.
 const p=f.sub(9.67,192.64),soil=0x634e36
 p.pole(0,-.273,.126,.023,.629,soil,M.SOIL,.629,16)
 if(l)for(let j=0;j<16;j++){
  const q=p.sub(.503*cos(j*2.399),-.272+.441*sin(j*2.399),j*2.416)
  q.flat(0,.151+j*.00021,0,.121,.057,j%2?0x9d6431:0xb6804a,M.MATTE)
 }
}
export function grantCorner(f,l,g){
 park(f,l,g)
 if(g){
  g.post(f,-6.34,165.4,.197)
  g.post(f,-5.251,180.282,.063)
  g.post(f,-5.694,190.868,.073)
  g.post(f,-8.781,192.748,.214)
  return
 }
 globe(f.sub(-6.34,165.4),l)
 parking(f.sub(-5.251,180.282,-pi/2),l,false)
 stop(f.sub(-5.694,190.868,pi+.111),l)
 plug(f.sub(-8.781,192.748),l)
}
