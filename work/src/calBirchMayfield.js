// The Mayfield building turns two quite different corners. At Ash the
// deep glass sunscreen wraps onto the side street. On Birch the roof
// ends above four terraces and a garage with an alley alongside.
import {M,pi,tint,rng} from './palette.js'
import {bounds,inside} from './mesh.js'
import {bush,tuft} from './garden.js'
import {cal} from './calBirchPlan.js'
import {ring,span} from './willowApproachCraft.js'
import {site,guard,edge,panel} from './calBirchJoinery.js'
import {ribbon,terraces,entry,fins,skin,trim,board,alum,paving} from './calBirchMayfieldWindows.js'

const west=7.807,east=75.218,front=116.989,joint=40.846,tower=48.207
const north=117.88,back=145.618,returnX=23.991,corner=138.244
const lowEnd=149.136
const pad=[5.976,116.234,7.402,115.58,78.937,115.555,78.937,150.514,5.707,150.657]
const outer=ring(cal(null),pad)
const concrete=0xb8b1a1,white=0xe2dccd
const body=[west+.891,north,joint,north,joint,north+.464,tower,north+.464,tower,north+.296,east,north+.296,
 east,back,73.931,back,73.931,148.774,9.984,148.774,9.984,corner,west+.891,corner]
const grade=(x,z)=>inside(x,z,outer)?paving:null
const facade=f=>f.sub(0,front,pi)
function screen(f,l,g){
 const q=facade(f)
 fins(q.sub(-joint,0),g,l,joint-west,4,true)
 entry(q.sub(-tower,0),g,l,tower-joint)
 terraces(q.sub(-east,0),g,l,east-tower)
 const p=f.sub(west,front+.952,pi*.5)
 fins(p,g,l,13.211,2)
 if(g){
  guard(g,p,13.213,-.429,20.31,-.429)
  guard(g,f,west+.111,corner,west+.121,146.747)
  guard(g,f,west+.133,146.739,10.08,146.749)
  return
 }
 p.box(17.124,6.376,-.573,7.835,12.617,.871,skin,M.STUCCO,31)
 p.front(17.697,3.942,-.124,7.756,.177,concrete,M.STONE)
 if(l)for(let i=0;i<4;i++)p.front(14.275+i*1.844,1.894,-.126,.018,3.823,0x958d81,M.METAL)
 const a=f.sub(east,back,-pi/2)
 a.front(0,4.55,0,.384,8.931,skin,M.STUCCO)
 a.front(13.718,4.527,-.013,27.434,8.991,0xb6a994,M.STUCCO)
 for(const [i,d,w]of [[0,1.611,5.964],[1,10.761,4.693],[2,23.011,4.229]]){
  ribbon(a.sub(d,.024),l,w,1.631,3.858,4,1)
  ribbon(a.sub(d,.026),l,w,4.593,8.543,4,1)
  if(i===1)a.front(16.191,2.019,.032,1.047,3.712,trim,M.FLUTED_METAL)
 }
 a.front(13.915,10.624,-1.553,28.195,4.071,skin,M.STUCCO)
 ribbon(a.sub(13.876,-1.512),l,12.655,9.096,12.476,8,0,1)
 a.box(13.24,8.797,.049,26.563,.307,1.116,white,M.STUCCO,55)
 const r=rng(46003)
 for(let i=0;i<15;i++)tuft(a,1.441+i*1.432,8.832,.137,.674,.661,0x627039,r)
}
function duplex(f,l){
 // Narrow strips of warm tile return over the roof garden at Ash.
 const p=f.sub(7.938,corner+.107,pi/2)
 const c=[0x956c53,0xc69c76,0xe7d3ad,0xa9886b,0xd2af8a]
 p.front(5.275,4.609,-.159,10.637,9.126,skin,M.STUCCO)
 for(let j=0;j<9;j++){
  p.front(.337+j*.688,4.668,-.118,.675,8.738,c[(j*7)%5],M.STUCCO)
  if(l)for(let k=1;k<5;k++)p.front(.337+j*.688,1.712*k+.419,-.108,.671,.017,0x907058,M.STONE)
 }
 for(let y of [.963,5.119]){
  ribbon(p.sub(6.263,-.054),l,4.338,y,y+3.913,3,1,1)
  p.box(8.477,y-.132,-.189,4.77,.278,1.197,0x8d8780,M.STONE,61)
 }
 const n=f.sub(8.012,lowEnd)
 n.front(32.957,4.415,-.362,66.243,8.826,skin,M.STUCCO)
 for(let i=0;i<4;i++){
  const x=.492+i*4.713
  for(let y of [1.117,5.036]){
   ribbon(n.sub(x,-.327),l,3.924,y,y+3.416,3,1,1)
   n.box(x+1.973,y-.116,.047,4.031,.355,1.119,0xa49785,M.STONE,61)
   n.front(x+1.979,y+.524,.579,3.856,1.042,0x70858a,M.WINDOW)
   n.box(x+1.975,y+1.043,.586,3.97,.061,.061,alum,M.METAL,63)
   if(l)for(let j=0;j<4;j++)n.front(x+.111+j*1.233,y+.532,.598,.035,1.007,alum,M.METAL)
  }
  for(let h=0;h<6;h++)n.box(x+2,.206+h*.143,.336-.19*h,3.736,.142,.193,concrete,M.STONE,29)
 }
 for(let i=0;i<9;i++){
  const x=20.013+i*4.951
  ribbon(n.sub(x,-.331),l,4.334,1.827,3.957,4,1)
  ribbon(n.sub(x,-.334),l,4.334,4.926,8.194,3,1)
  n.box(x-.295,4.496,-.312,.329,8.873,.379,white,M.STUCCO,13)
 }
 n.box(32.911,8.93,-.546,66.373,.372,1.312,white,M.STUCCO,61)
 n.box(65.974,4.45,-1.983,.194,8.703,3.122,skin,M.STUCCO,12)
}
function garden(f,l){
 // The planted clerestory garden can be seen from the garage roof.
 const q=f.sub(0,0,0,9.112)
 q.flat(41.51,.009,144.232,66.95,9.823,0x948d86,M.TERRAZZO)
 const p=q.sub(11.684,141.588)
 const steel=0x45433d
 for(let x of [.051,5.996,11.963])for(let z of [0,4.681])p.box(x,1.683,z,.119,3.457,.118,steel,M.METAL,31)
 for(let x of [.064,6,11.953])p.box(x,3.416,2.337,.187,.197,5.185,steel,M.METAL,63)
 for(let z of [-.164,4.882])p.box(6,3.427,z,12.223,.199,.177,steel,M.METAL,31)
 const n=l?49:22
 for(let i=0;i<n;i++)p.box(.162+11.693*i/(n-1),3.495,2.341,10.262/n,.179,4.938,0xac875e,M.PLANK,31)
 const r=rng(25105)
 for(let x of [11.094,19.372,28.454,38.952,53.872,65.149]){
  q.box(x,.219,147.972,5.762,.461,1.017,0x85533f,M.METAL,31)
  for(let j=-2;j<=2;j++)bush(q,x+j*1.081,.361,147.92,.691,r.b(.516,1.047),0x53663b,r,l)
 }
 if(!l)return
 for(let x of [13.285,17.528,22.452]){
  q.box(x,.802,144.356,2.117,.066,.881,white,M.METAL)
  for(let s of [-1,1]){
   q.box(x+.847*s,.382,144.347,.064,.804,.582,trim,M.METAL,13)
   q.box(x,.459,144.366+.762*s,2.035,.084,.349,board,M.PLANK,31)
   q.box(x,.234,144.368+.761*s,.427,.457,.219,trim,M.METAL,13)
  }
 }
}
function roof(f,l){
 const r=f.sub(west,front)
 for(let [a,b]of [[west-.281,41.887],[47.013,73.978]]){
  const w=b-a,x=(a+b)*.5
  f.box(x,12.833,118.396,w,.437,3.027,white,M.STUCCO,61)
  f.box(x,12.574,118.438,w-.044,.127,2.913,board,M.PLANK,45)
  f.box(x,13.096,116.911,w+.004,.132,.221,alum,M.METAL,63)
  if(l)for(let i=a+1;i<b-.711;i+=2.893)f.box(i,12.511,117.542,.141,.025,.137,0xf8dfa8,M.GLOW,49)
 }
 const p=[west,119.73,73.548,119.73,73.548,back,returnX,back,returnX,corner,west,corner]
 f.b.poly([ring(f,p)],13.038,0xd7d1c4,M.TIN)
 edge(f,west,corner,returnX,corner,9.016,13.086,skin)
 edge(f,returnX,corner,returnX,back,9.026,13.033,skin)
 edge(f,returnX,back,73.548,back,9.011,13.011,white)
 ribbon(f.sub(returnX+1.144,back+.017),l,46.942,9.524,12.783,23)
 ribbon(f.sub(12.011,corner+.037),l,11.185,9.232,12.644,6)
 const q=f.sub(42.101,131.876)
 q.box(0,13.793,0,26.704,1.622,11.481,0xb7b3a7,M.FLUTED_METAL,31)
 q.box(4.601,15.369,.441,2.473,1.646,7.927,0xbbbaa9,M.TIN,31)
 for(let x of [-10.754,-6.037,1.164,8.844])q.box(x,14.947,.379,3.275,.823,7.117,0x807d74,M.METAL,31)
}
function approach(f,l,g){
 const p=f.sub(6.807,128.431,pi*.5,paving)
 if(g){
  g.rect(p,0,0,6.283,1.091)
  guard(g,f,75.624,118.28,78.925,118.28)
  return
 }
 const red=0xa74330
 p.box(0,.063,0,6.276,.146,1.085,0x78634a,M.SOIL,31)
 const r=rng(33855)
 for(let j=0;j<12;j++)tuft(p,-2.833+j*.509,.088,.027,.527,.437,0x86804c,r)
 for(let x of [-1.746,-.044,.439]){
  const h=x>0?1.297:.917
  p.pole(x,0,.061,h,.088,red,M.METAL,.088,8)
  p.pole(x,0,h-.214,.126,.149,red,M.METAL,.141,8)
  p.pipe([x,h-.041,-.198],[x,h-.038,.259],.07,red,M.METAL,.072,8)
  p.disk(x,h-.041,.27,.091,.092,0xb4ac8f,M.METAL,9)
 }
 const gate=f.sub(77.261,118.303)
 for(let j=0;j<16;j++)gate.box(0,.196+j*.118,0,3.683,.097,.088,0x73523f,M.PLANK,63)
 for(let x of [-1.787,0,1.787])gate.box(x,1.077,-.062,.122,1.934,.096,trim,M.METAL,31)
 for(let [x,z]of [[13.692,113.94],[22.828,113.98],[31.719,113.972],[39.855,113.987],[48.869,113.991],[56.935,114.011]]){
  f.flat(x,.142,z,1.143,.974,0x4a4036,M.SOIL)
  if(l)for(let j=0;j<8;j++)f.flat(x+r.b(-.437,.437),.145+j*.0006,z+r.b(-.352,.352),.111,.054,0x8f6136,M.MATTE)
 }
}
function walls(g,f){
 g.poly(ring(f,body))
 screen(f,0,g)
 approach(f,0,g)
 guard(g,f,west+.03,148.913,27.388,148.918,.505)
}
function draw(b,r,l){
 const f=cal(b)
 b.poly([ring(f,pad)],paving,concrete,M.CONCRETE)
 screen(f,l)
 duplex(f,l)
 garden(f,l)
 roof(f,l)
 approach(f,l)
}
export const mayfield=site(43236,draw,walls,grade,bounds(outer))
