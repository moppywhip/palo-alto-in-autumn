// White pierced concrete blocks follow a bent front edge. The water and
// coping share an asymmetric oval, with the shallow end by the office.
import {M,pi,cos,sin,rng} from './palette.js'
import {bush} from './garden.js'
import {guard} from './calBirchJoinery.js'
import {span,ring} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const white=0xf2ebd8,trim=0xd9ceb6,metal=0x6d7c76
const arc=[[-172.895,61.55],[-171.577,62.936],[-167.707,67.191],[-166.174,68.666],
 [-164.529,69.521],[-162.381,70.216],[-159.001,70.428]]
export const poolOutline=[-173.104,59.515,...arc.flat(),-158.777,59.472]
function perforated(q,l){
 const n=Math.round(q.len/.323),w=q.len/n
 // Low-detail views retain the rail silhouette. At the walkway the
 // blocks are open all the way through to the chairs behind the wall.
 q.box(0,.273,0,q.len,.281,.186,trim,M.STUCCO,3)
 q.box(0,1.536,0,q.len-.066,.083,.234,white,M.STUCCO,51)
 if(!l){
  q.box(0,.951,0,q.len,1.092,.181,white,M.FENCE,3)
  return
 }
 const h=.274
 for(let k=0;k<=4;k++){
  const y=.429+k*h
  q.box(0,y,0,q.len-.052,.063,.173,white,M.STUCCO,51)
  if(k===4)break
  for(let j=0;j<n;j++){
   const x=w*(j+.5-n/2)
   q.box(x-w*.5,y+h*.5,0,.066,h-.059,.179,white,M.STUCCO,15)
   if(l===2){
    // Tapered shadows inside the two sides of each concrete opening.
    for(let s of [-1,1]){
     const X=x+s*(w*.5-.035)
     q.b.quad(q.p(X,y+.037,.086),q.p(X-.046*s,y+.09,.008),
      q.p(X-.046*s,y+h-.09,.008),q.p(X,y+h-.037,.086),trim,M.STUCCO)
    }
   }
  }
 }
 q.box((q.len-.046)*.5,.959,0,.063,1.194,.19,white,M.STUCCO,15)
}
function umbrella(f,x,z,c){
 f.pole(x,z,.218,2.071,.023,metal,M.METAL,.021,7)
 f.pole(x,z,.218,.123,.209,trim,M.STONE,.172,9)
 f.pole(x,z,1.062,1.241,.151,c,M.FABRIC,.042,9)
 f.pole(x,z,1.871,.075,.089,white,M.FABRIC,.081,8)
 f.pole(x,z,2.275,.088,.034,chrome,M.METAL,.03,6)
}
const chrome=0xaba998
function recliner(q,l){
 q.box(0,.503,0,.601,.059,1.194,white,M.FABRIC)
 q.beam([0,.511,-.589],[0,.961,-1.092],.055,.611,trim,M.FABRIC)
 for(let s of [-1,1]){
  const x=.283*s
  q.pipe([x,.217,.41],[x,.496,.415],.026,metal,M.METAL,.026,5)
  q.pipe([x,.217,-.606],[x,.496,-.542],.024,metal,M.METAL,.024,5)
  if(l)q.pipe([x,.498,-.549],[x,.949,-1.104],.027,white,M.METAL,.028,5)
 }
}
export function pool(f,l,g){
 if(g){
  guard(g,f,-158.891,59.53,-158.891,70.312)
  guard(g,f,arc.at(-1)[0],arc.at(-1)[1],-158.895,70.324)
 }
 const r=rng(2155)
 for(let i=1;i<arc.length;i++){
  const a=arc[i-1],b=arc[i],q=span(f,...a,...b)
  if(g){guard(g,f,...a,...b,.091);continue}
  perforated(q,l)
  const n=Math.ceil(q.len/.712)
  if(l)for(let j=0;j<n;j++)bush(q,q.len*((j+.5)/n-.5),.126,.443,.233,r.b(.366,.486),r.pick([0x4e642a,0x686f33,0x8e873d]),r,1)
 }
 if(g)return
 // The gate is on the gallery rather than the outer face of the wall.
 const gate=f.sub(-158.891,64.972,-pi/2)
 gate.box(0,.949,0,10.701,1.513,.06,0x38463d,M.FENCE,3)
 for(let x of [-5.297,-3.019,-2.078,.994,3.091,5.334])gate.box(x,.941,.009,.064,1.592,.087,metal,M.METAL,31)
 gate.box(0,1.681,0,10.814,.069,.083,metal,M.METAL)
 gate.front(-2.543,1.211,.069,.412,.262,white,M.METAL)
 sign(gate,-2.542,1.222,.074,.377,.074,'POOL',0x335860,'Sans',612,3)
 const p=f.sub(-164.836,63.432,.502)
 const contour=s=>{
  const polygon=[]
  for(let j=0;j<42;j++){
   const t=j*2*pi/42,u=cos(t),v=sin(t)
   polygon.push(u*4.938*s,v*2.421*s*(1+.078*u)-u*u*.193)
  }
  return ring(p,polygon)
 }
 f.b.poly([contour(1.07)],.246,0xe8dfc8,M.STONE)
 f.b.poly([contour(1.002)],.252,0x629691,M.TILE)
 f.b.poly([contour(.968)],.257,0x4ba7ac,M.WINDOW)
 umbrella(f,-162.113,69.291,0xc74d3d)
 umbrella(f,-159.884,68.877,0x28869f)
 for(let s of [-1,1]){
  const x=-168.896+s*.297
  f.pipe([x,.222,60.254],[x,.918,60.274],.028,chrome,M.CHROME,.027,7)
  f.pipe([x,.918,60.274],[x,.912,60.871],.028,chrome,M.CHROME,.027,7)
  f.pipe([x,.912,60.871],[x,.258,61.243],.028,chrome,M.CHROME,.027,7)
 }
 if(!l)return
 for(let [x,z,a]of [[-161.412,68.354,-.343],[-160.548,68.778,-.157],[-170.819,61.457,-.712],[-162.144,61.095,.13]])
  recliner(f.sub(x,z,a),l)
}
