// The drive to the small carports follows the party fence. The line of
// five cypresses sits just inside the return facing the Birch ramp.
import {unit} from './mesh.js'
import {M,rng,tint,cos,sin,pi} from './palette.js'
import {ring} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {boardFence} from './calGrantSouthPaths.js'
import {guard} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
const lot=[76.415,210.353,91.882,210.365,91.773,238.258,76.471,237.824]
const apron=[76.402,209.376,80.119,209.376,80.068,217.286,84.631,217.327,84.546,225.899,80.281,225.881,80.24,235.163,76.51,235.163]
const path=[80.073,210.391,83.346,210.391,83.533,211.647,87.566,211.647,87.833,210.381,90.198,210.381,90.186,215.832,79.758,215.745]
const slabs=[[lot,.143,0x78543b,M.SOIL],[apron,.147,0xa18c72,M.CONCRETE],[path,.156,0xbd987b,M.HERRINGBONE]]
const trees=[[91.047,221.781,8.998,.657],[91.121,223.278,9.806,.689],[91.032,224.927,10.824,.668],[91.046,226.291,10.978,.657],[91.087,227.812,11.381,.643]]
function column(f,l,i,x,z,h,w){
 const q=f.sub(x,z),r=rng(i+831)
 q.pole(0,0,.104,h*.798,.087,0x5b412d,M.BARK,.046,7)
 const n=l===2?18:l?11:7,m=l===2?12:l?9:7
 const k=t=>w*(.713+.415*t-.995*t*t)
 const c=r.pick([0x354433,0x424c32,0x253a2d,0x384734])
 for(let j=0;j<n;j++){
  const t=j/n,T=(j+1)/n,y=.539+t*(h-.513),H=.539+T*(h-.513)
  const R=k(t)
  q.pole(0,0,y,H-y,R*.641,tint(c,.871+t*.184),M.MOSS,k(T)*.641,7,false)
  for(let i=0;i<m;i++){
   const a=(i+r())*2*pi/m,u=cos(a),v=sin(a)
   const p=q.p(R*u*.598,y+(H-y)*.63,R*v*.598)
   const norm=unit(u*q.u-v*q.v,.189+t*.38,v*q.u+u*q.v)
   q.b.spray(p,a+q.a-pi/2+r.b(-.736,.771),r.b(.065,.374),R*r.b(.572,1.127),(H-y)*r.b(1.44,2.163),r.b(-.296,.319),tint(c,r.b(.897,1.209)),M.PINE,norm,.827+.12*t,i%2)
  }
 }
}
function island(f,g,l){
 const p=f.sub(85.229,213.371,.013),n=21
 const oval=(w,d)=>Array.from({length:n},(_,j)=>[cos(j*2*pi/n)*w,sin(j*2*pi/n)*d]).flat()
 const a=ring(p,oval(2.386,.794)),b=ring(p,oval(2.124,.551))
 if(g)return g.poly(a)
 p.b.poly([a,b],.629,0xbb7b54,M.BRICKWALK)
 p.b.poly([b],.573,0x64422f,M.SOIL)
 for(let j=0;j<a.length;j+=2){
  const k=(j+2)%a.length
  const A=h=>[a[j],h,a[j+1]],B=h=>[a[k],h,a[k+1]]
  p.b.quad(B(.142),A(.142),A(.629),B(.629),0xae643f,M.BRICK)
  p.b.quad([b[j],.573,b[j+1]],[b[k],.573,b[k+1]],[b[k],.629,b[k+1]],[b[j],.629,b[j+1]],0x88492c,M.BRICK)
 }
 const r=rng(693)
 for(let i=-3;i<=3;i++)bush(p,i*.528,.562,r.b(-.124,.099),.377,.313,0x72813e,r,l?1:0)
}
function features(f,l,g){
 island(f,g,l)
 boardFence(f,g,l,91.704,212.254,91.64,236.342,1.845)
 boardFence(f,g,l,90.171,215.512,91.711,215.543,1.835)
 if(g){
  for(let [x,z]of trees)g.post(f,x,z,.168)
  guard(g,f,83.473,210.837,87.453,210.859,.353)
  return
 }
 const r=rng(1234)
 for(let [i,t] of trees.entries())column(f,l,i,...t)
 for(let j=0;j<6;j++)bush(f,83.469+j*.778,.143,210.943,.443,.775,0x686d29,r,l===2?1:0)
 for(let j=0;j<9;j++)tuft(f,90.799,.145,211.369+j*1.121,.527,.465,0x7d7938,r)
 if(!l)return
 for(let i=0;i<7;i++)f.flat(78.235,.151,211.446+i*3.356,3.512,.018,0x746450,M.MATTE)
}
export const court=yard(slabs,features)
