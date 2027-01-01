// Brick path and the flare visible in the orthophoto. The strip of
// planting on Lowell separates this paving from a second, short apron
// aligned with it. Both joints follow the measured slope in the street.
import {M,pi,rng} from './palette.js'
import {frontage,lap,frontWalk,home,axis,trim,brick,board} from './lowellWestPlan.js'
import {hedge} from './calYaleLots.js'
import {fence} from './calYaleEastBlockDetail.js'
import {bush} from './garden.js'
import {blades} from './calMayfieldGrass.js'

const base=home(null),concrete=0xc6b8a4,paved=0xb8ac99
const surface=(p,y,c,m,b=.059)=>frontWalk.put(base,p,y,c,m,b)
function publicEnd(center,w,y,c,m){
 const x=center-w/2,X=center+w/2
 surface([x,frontage(x)-1.447,x,frontage(x)-2.696,
  X,frontage(X)-2.696,X,frontage(X)-1.447],y,c,m,y>.145?.143:.056)
}
publicEnd(5.125,1.941,.143,concrete,M.CONCRETE)
publicEnd(5.125,1.287,.147,brick,M.BRICKWALK)
const arc=[
 [-6.84,.926],[-5.809,.898],[-4.921,.872],[-4.113,.918],
 [-3.545,1.012],[-3.09,1.218],[-2.701,1.467],[-2.327,1.624],
 [-1.934,1.674],[-1.553,1.618],[-1.228,1.469],[-.904,1.221],
 [-.651,1.021],[-.213,.901],[1.147,.908]]
for(const d of [0,.251]){
 const side=s=>arc.flatMap(([z,r],i)=>{
  const x=axis+s*(r-d)
  return [[x,i?z:lap(x)]]
 })
 surface([...side(-1),...side(1).reverse()].flat(),d?.157:.151,
  d?brick:concrete,d?M.BRICKWALK:M.CONCRETE,d?.151:.057)
}
surface([15.195,lap(15.195),14.963,.215,14.496,4.288,14.463,18.689,
 11.665,20.841,11.724,25.914,17.623,25.938,17.723,23.63,17.328,23.452,
 17.311,22.174,17.757,21.978,17.757,21.064,
 17.955,9.937,18.244,lap(18.244)],.151,paved,M.CONCRETE)
// Garden on both sides of the walk. Add inset beds under the azaleas
// and clips of grass along the drive, without covering the sidewalk.
surface([-4.31,-6.647,-4.307,3.255,15.087,3.252,15.071,-6.635],.117,0x81954f,M.GRASS)
surface([-4.292,-6.641,-4.294,17.779,-1.247,17.826,-1.501,-6.666],.122,0x69543e,M.SOIL)
surface([11.443,-6.741,10.762,1.341,13.031,4.824,14.942,4.932,
 14.978,-6.749],.125,0x644930,M.SOIL)
for(let s of [-1,1]){
 const a=axis+s*1.262,b=axis+s*4.972
 surface([a,.499,b,.716,b,3.126,a,3.113],.127,0x73543b,M.SOIL)
}
function joints(f,l){
 const q=f.sub(0,0,0,.153)
 for(let i=0;i<12;i++){
  const z=-5.832+i*2.196
  const x=z<4?14.95-z*.047:14.625
  const X=18.121-(z+1)*.019
  q.flat((x+X)*.5,.001,z,X-x,.017,0x81776e,M.CONCRETE)
 }
 if(!l)return
 for(let i=0;i<=13;i++){
  const z=-5.083+i*.823
  q.flat(15.068-.088*z,.001,z,.011,.801,0x8e7e68,M.CONCRETE)
 }
}
function gate(f,l,g){
 const q=f.sub(16.433,3.499,pi),w=3.471,wood=0x69624a
 if(g)g.rect(q,0,0,w,.096,.04)
 else{
  for(let y of [.439,1.334,1.486])
   q.box(0,y,.006,w,.053,.062,wood,M.METAL)
  for(let s of [-1,1]){
   q.box(s*(w/2-.068),.862,0,.124,1.483,.121,0x685b44,M.PLANK)
   q.box(s*(w/2-.068),1.634,0,.147,.066,.139,0x73644f,M.PLANK)
   q.box(s*.056,.901,.013,.059,1.316,.085,wood,M.METAL)
   if(l)q.box(s*.142,1.093,.076,.151,.032,.063,0x927d54,M.METAL)
  }
  for(let i=-11;i<=11;i++){
   if(!i)continue
   q.box(i*.139,.896,-.026,.034,1.314,.037,wood,M.METAL,31)
  }
 }
 // The closed gate returns to the side rooms behind the second crown.
 fence(f,l,g,14.683,3.48,14.576,4.805,1.346,wood,.127,.038)
 hedge(f,g,l,14.416,1.179,14.422,3.45,.653,.931,.124)
 fence(f,l,g,-4.173,3.018,-.485,3.024,1.787,0x66523d,.128,.008)
}
function picket(q,l,x){
 const f=q.sub(x,.039)
 f.box(0,.653,0,.081,.912,.039,trim,M.PLANK,15)
 const p=(s,t)=>f.p(.0405*s,1.109,.0195*t)
 const tip=t=>f.p(0,1.208,.0195*t)
 f.b.tri(p(-1,1),p(1,1),tip(1),trim,M.PLANK)
 f.b.tri(p(1,-1),p(-1,-1),tip(-1),trim,M.PLANK)
 if(l)for(let s of [-1,1])f.b.quad(p(s,s),p(s,-s),tip(-s),tip(s),board,M.PLANK)
}
function row(f,l,g,a,b){
 const w=b-a,q=f.sub((a+b)*.5,-5.848,pi)
 if(g){g.rect(q,0,0,w,.112,.047);return}
 const n=Math.round(w/2.117)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,.672,.002,.137,1.123,.138,trim,M.PLANK,15)
  q.box(x,1.251,.002,.163,.037,.161,board,M.PLANK,31)
  q.pole(x,.002,1.267,.087,.116,trim,M.PLANK,.016,4)
 }
 for(let y of [.374,.939])q.box(0,y,-.031,w,.083,.062,board,M.PLANK,61)
 const m=Math.round((w/n-.112)/.146)
 for(let j=0;j<n;j++)for(let k=0;k<m;k++){
  const x=w*(j/n-.5)+.067+(k+.5)*(w/n-.134)/m
  picket(q,l,x)
 }
}
export function frontEdge(f,l,g){
 gate(f,l,g)
 row(f,l,g,-4.156,3.865)
 row(f,l,g,6.373,14.888)
 for(let [a,b] of [[-3.973,3.591],[6.446,14.704]]){
  hedge(f,g,l,a,-6.334,b,-6.316,.494,.349,.122)
 }
 hedge(f,g,l,6.655,-5.51,10.78,-5.525,.671,1.127,.124)
 hedge(f,g,l,18.202,-5.986,18.243,1.788,.401,1.638,.111)
 hedge(f,g,l,-3.427,-5.591,-3.391,3.283,1.369,2.419,.109)
 for(let s of [-1,1]){
  hedge(f,g,l,axis+s*1.42,1.286,axis+s*1.491,2.146,.671,2.084,.132)
  hedge(f,g,l,axis+s*2.109,1.184,axis+s*4.615,1.142,.576,.522,.131)
 }
 if(g)return
 joints(f,l)
 const r=rng(49092)
 for(let i=0;i<9;i++)
  bush(f,r.b(6.463,10.129),.792,r.b(-5.844,-5.638),r.b(.37,.566),
   r.b(.419,.712),r.pick([0x695238,0x73472f,0x475a30]),r,l)
 for(let i=0;i<12;i++){
  const x=i<6?axis-1.526-i*.676:axis+1.497+(i-6)*.612
  bush(f,x,.121,r.b(.68,1.109),r.b(.29,.478),r.b(.31,.58),
   r.pick([0x495a2a,0x657431,0x4d652d]),r,l,i===1?0xc38976:0)
 }
 for(let x of [-3.867,-1.425,1.068,3.497])bush(f,x,.136,-5.095,.594,.674,0x577135,r,l)
 // The existing trees supply the tall crowns on both sides of the street.
 // Keep the verge low beside each tree well and both entrances.
 for(let [a,b] of [[-4.266,4.071],[6.273,14.672]]){
  const z=x=>frontage(x)-2.08
  f.box((a+b)/2,.1,z((a+b)/2),b-a,.043,1.193,0x4e532c,M.SOIL,31)
  if(l)for(let x=a+.134;x<b;x+=.36){
   const k=Math.min(x-a,b-x)
   if(Math.min(Math.abs(x-.55),Math.abs(x-10.61))<.412)continue
   bush(f,x,.121,z(x)+r.b(-.156,.177),Math.min(.348,k+.08),
    r.b(.115,.227),r.pick([0x38462a,0x566331,0x424b26]),r,1)
  }
 }
 if(l)for(let [x,z]of [[13.925,-8.947],[14.418,-9.112],[14.447,-8.577],
   [6.613,-8.651],[3.57,-8.738],[-.782,-8.949]])blades(f,x,z,.507,r,l)
}
