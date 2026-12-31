// The low roof over 1929 Bryant has a ridge just 1.18 m above
// the eaves. A smaller ridge points down the drive on each side
// of the shaded entry court. Only the southern wing has a drive.
import {M,pi,cos,sin} from './palette.js'
import {cart} from './eastHomeParts.js'
import {E,W,N,S,both,gableX,gableZ,hipX,chimney} from './bryantNeighborsRoof.js'
import {entry,lights,number,porchLight,white,drain} from './bryantNeighborsTrim.js'
import {strip,slab,grass,row,loam,ribbon,stoop} from './bryantNeighborsYard.js'
import {property,center,walk} from './bryantRinconadaYard.js'
import {lily} from './bryantRinconadaLily.js'

const chalk=0xe6dbca,trim=0xeee5d5
const siding={color:chalk,material:M.STUCCO,trim,roof:0x685c4d,skirt:.203}
const plan=[195.162,2020.788,195.162,2027.691,199.866,2027.691,
 199.866,2031.112,190.186,2031.112,190.186,2038.738,
 190.747,2038.738,190.747,2041.141,195.847,2041.141,195.847,2039.416,
 211.832,2039.416,211.832,2027.253,213.964,2027.253,213.964,2020.787,
 209.952,2020.787,209.952,2021.224,201.191,2021.224,201.191,2020.788]
const top=[2.39,2.489,2.628,2.527,2.478,2.456,2.497,2.475,2.539,
 2.457,2.418,2.466,2.425,2.427,2.451,2.595,2.49,2.448]
const apex=2034.594
function roofs(f,l){
 const spring=2.364
 gableZ(f,l,{...siding,inset:.553,spring},199.295,2020.916,212.464,2039.983,2.352,3.619,
   2021.223,2039.417)
 gableX(f,l,{...siding,inset:.681,spring},194.506,2020.014,205.878,2028.241,2.396,3.133,
   195.161,null)
 gableX(f,l,{...siding,inset:.556,spring},207.301,2020.201,214.517,2027.919,2.359,3.039,
   null,213.969)
 gableX(f,l,{...siding,inset:.561,spring},189.564,2030.438,198.741,2038.75,2.445,3.268,
   190.183,null)
 hipX(f,l,siding,195.778,2030.613,204.713,2039.917,2.387,2.854,1.834,1.484)
 hipX(f,l,siding,190.416,2037.481,196.31,2041.511,2.363,2.732,1.464,1.457)
 chimney(f,l,203.363,2031.838,.683,1.267,4.338,0xba977f,M.BRICK,2.69)
 if(l){
  for(const [x,z,a]of [[190.172,2031.231,W],[195.119,2020.867,W],[213.992,2027.046,E],[211.869,2039.339,E]])
   drain(f.sub(x,z,a),l,0,2.347,trim)
 }
}
// Four shallow fanlights in the upper section of the garage door.
// The separate porthole is set into the wall beyond the right jamb.
function garage(f,l){
 const q=f.sub(190.182,apex,W)
 q.front(0,1.222,.021,5.464,2.192,0x65554b)
 q.box(0,1.218,.046,5.257,2.147,.037,white,M.PLANK,29)
 q.box(0,2.343,.086,5.638,.158,.19,trim,M.PLANK,31)
 for(const d of both)q.box(d*2.748,1.254,.108,.177,2.243,.168,trim,M.PLANK)
 for(let j=-2;j<2;j++){
  const x=(j+.5)*1.289
  for(let k=0;k<4;k++){
   const v=.417+k*.523
   q.front(x,v,.074,1.244,.459,0xc2b9a7,M.PLANK)
   q.front(x,v,.083,1.201,.409,white,M.PLANK)
  }
  const p=t=>[x+.561*cos(t),1.867+.327*sin(t),.094]
  const n=l===2?12:6
  for(let k=0;k<n;k++){
   const a=q.p(...p(pi*k/n)),b=q.p(...p(pi*(k+1)/n))
   q.b.tri(q.p(x,1.867,.094),a,b,0x4b4238,M.GLASS,[-1,0,0])
  }
  if(l)for(let k=1;k<4;k++){
   const [u,y]=p(pi*k/4)
   q.beam([x,1.865,.111],[u,y,.111],.031,.027,white,M.PLANK)
  }
 }
 q.box(0,.162,.085,5.297,.034,.053,0x595249,M.METAL,29)
 q.disk(3.455,1.929,.061,.384,.384,0x605348,M.GLASS,12)
 for(let k=0;k<8;k++){
  const p=t=>[3.455+.389*cos(pi*(t+.5)/4),1.929+.389*sin(pi*(t+.5)/4),.116]
  q.beam(p(k),p(k+1),.09,.133,trim,M.PLANK)
 }
 number(q,l,0,2.667,'1929',0x695344)
 porchLight(q,l,-2.972,1.975)
}
function court(f,l){
 const q=f.sub(199.863,2029.356,W)
 entry(q,l,.263,0x685039,white,.976,2.044,1)
 lights(q,l,-.857,1.503,.419,1.471,1,1,trim)
 porchLight(q,l,1.053,1.792)
 const north=f.sub(195.159,2024.105,W)
 for(const t of [-1,0,1]){
  const x=t*1.554
  lights(north,l,x,1.71,1.265,.824,1,1,trim)
  if(l){
   north.front(x,2.085,.029,1.146,.063,0x536271,M.GLASS)
   north.box(x,2.127,.083,1.292,.068,.126,trim,M.PLANK)
  }
 }
 for(const [x,z,a,n]of [[197.285,2027.696,S,2],[197.113,2031.109,N,2],
  [201.78,2039.418,S,2],[207.46,2039.418,S,3],[211.836,2035.657,E,3],
  [211.836,2029.785,E,2],[213.972,2023.613,E,3],[205.066,2021.22,N,2],
  [198.127,2020.785,N,2]])lights(f.sub(x,z,a),l,0,1.441,n*.806,1.224,n,1,trim)
 entry(f.sub(211.832,2032.411,E),l,.266,0x8e795d,trim,.92,1.912,1)
}
const apron=2032.574
const seam=walk(true,apron)-.022
const track=[seam,apron,180.691,apron,182.154,2032.773,183.453,2033.206,184.729,2033.861,
 186.283,2034.423,187.898,apex,190.212,apex]
const border=0xac694c
const yard=[
 {...slab([seam,2030.396,seam,2034.752,180.913,2034.752,182.217,2035.109,183.853,2035.966,
  185.799,2037.066,187.221,2037.558,190.234,2037.558,190.234,2031.365,
  187.964,2031.365,186.129,2031.378,184.241,2031.109,181.684,2030.446],0xbcae9e,M.CONCRETE),
  crossing:[center(apron)+5.54,apron,W,4.355]},
 ribbon(.259,track,border,M.BRICKWALK,.154),
 ...[[179.199,2030.404,2034.753],[182.822,2030.728,2035.421],[186.27,2031.444,2037.164]]
  .map(([x,z,Z])=>strip(x-.063,z,x+.063,Z,border,M.BRICKWALK,.15)),
 ribbon(1.061,[184.531,2032.29,186.968,2031.113,188.294,2031.026,189.331,2030.792,190.53,2030.183,
  192.743,2029.44,195.31,2029.331,198.573,2029.357],0xc7bba7,M.AGGREGATE,.151),
 ...stoop(199.866,2029.356,W,2.123,1.355,.263,1.884,.274),
 ...stoop(211.832,2032.411,E,1.841,1.142,.266),
 strip(211.842,2027.238,216.902,2038.931,0xb4aa90,M.STONE,.142)
]
const carts=[[176.603,2038.16,0x384235,.951],[176.604,2039.077,0x416e82,1.043]]
export const roundLight=property({
 id:47871,plan,siding,top,extent:[176.033,2019.441,231.941,2042.015],
 grounds:[
  strip(178.829,2019.445,230.79,2041.952,0x799145,M.GRASS,.112),
  strip(178.839,2033.13,192.149,2041.963,0x614936,M.SOIL,.129),
  strip(182.789,2021.307,195.823,2031.617,loam,M.SOIL,.118),
  ...yard
 ],
 fences:[
  [182.179,2019.457,230.749,2019.457,1.775,'cedar',0x93624d],
  [230.798,2019.58,231.322,2041.915,1.844],
  [193.944,2019.552,193.944,2020.787,1.643],
  [190.695,2041.095,190.695,2041.929,1.493]
 ],
 posts:carts.map(([x,z])=>[x,z,.356]),
 beds:[
  ...row(180.316,2020.912,179.917,2029.54,17,.486,.228,0x729933),
  ...row(181.913,2020.373,181.39,2028.868,13,.739,.399,0x729036),
  ...row(183.817,2020.708,183.931,2029.41,11,.937,.688,0x608029),
  ...row(185.211,2021.328,191.807,2020.687,10,.937,1.479,0x475d2d),
  ...row(190.818,2027.115,194.848,2027.015,6,.871,1.089,0x48652c,0xd9baa5),
  ...row(179.582,2041.488,187.109,2041.48,9,.821,.632,0x637838),
  ...row(189.432,2037.832,189.675,2041.126,5,.592,.752,0x68713c),
  [181.436,2039.838,1.035,1.586,0x465d38],[184.51,2038.447,.819,.872,0x597232],
  [188.133,2026.398,1.622,2.391,0x425a31],[194.264,2022.274,1.328,1.064,0x43572c],
  [182.151,2029.331,.726,.483,grass],[184.201,2029.934,.747,.577,0x748736]
 ],
 build(f,l){
  roofs(f,l)
  garage(f,l)
  court(f,l)
  for(const [x,z,c,h]of carts)cart(f.sub(x,z,W,-.021),l,c,h)
  for(const z of [2036.248,2036.864,2037.712,2039.805,2040.581,2041.35])
   lily(f,l,179.467,z,.576,.497,0x638041,z<2037)
  for(const [x,z]of [[182.929,2036.95],[184.876,2037.643],[186.932,2038.311],[180.5,2038.799]])
   lily(f,l,x,z,.366,.415)
 }
})
