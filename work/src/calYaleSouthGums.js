// The overhanging blue gums on the Yale side of 550 carry their
// crowns out toward the street. The corner trunk forks below eye level.
// Keep the horizontal offset of each fork at all three detail levels.
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {unit} from './mesh.js'
import {bollard} from './calAshPlan.js'

const bark=0x87624b,sap=0xb6916d,outer=0x5b4035,blue=0x50694e
function stem(q,points,l,seed){
 const rings=[],n=l===2?11:7,R=rng(seed)
 for(let i=0;i<points.length;i++){
  const [x,y,z,r]=points[i],a=.137*sin(i*1.65+seed),ring=[]
  for(let j=0;j<n;j++){
   const t=2*pi*j/n+a,k=r*R.b(.894,1.121)
   ring.push(q.p(x+k*cos(t),y,z+k*sin(t)))
  }
  rings.push(ring)
  if(i)for(let j=0;j<n;j++){
   const p=rings[i-1],k=(j+1)%n
   const c=R.pick(j%4===0?[outer,bark]:[bark,bark,sap,0xa68265])
   q.b.quad(p[j],ring[j],ring[k],p[k],tint(c,R.b(.924,1.056)),M.BARK)
  }
 }
}
function tassel(q,l,seed,[x,y,z],r,h,c){
 const a=rng(seed),n=l===2?14:l?9:5
 for(let j=0;j<n;j++){
  const t=j*2.399+seed,spread=j?Math.sqrt(a())*.635:0
  const w=r*a.b(.85,1.546)*(l?1:1.2),d=h*a.b(.818,1.27)
  const p=q.p(x+cos(t)*spread*r,y+a.b(-.234,.237)*h,z+sin(t)*spread*r)
  const N=unit(cos(t),a.b(.199,.986),sin(t))
  q.b.spray(p,t+pi*.5+a.b(-.48,.48),a.b(-.79,.306),w,d,a.b(-.586,.586),
   tint(c,a.b(.861,1.133)),M.LEAF,N,.785+N[1]*.21,j%2)
  if(l===2&&j>4){
   const end=q.p(x+cos(t)*spread*r*1.38,y-h*a.b(.31,.618),z+sin(t)*spread*r*1.415)
   q.b.spray(end,t+pi*.5,-.127,w*.426,d*.746,a.b(-.183,.167),
    tint(c,a.b(.739,1.074)),M.LEAF,N,.914,j%2)
  }
 }
}
function gum(q,l,seed,paths){
 const R=rng(seed),pipe=(p,v,r,r1)=>q.pipe(p,v,r,0x8e715d,M.BARK,r1,l?6:4,false)
 for(const [i,path]of paths.entries()){
  stem(q,path,l,seed+i*12)
  const [x,y,z,r]=path.at(-1)
  const [,a]=path.at(-2)
  const base=[x,y-.136,z],paint=i%3?0x637654:blue
  // A spreading fan with an open centre and pendant sprays.
  for(let k=0;k<6;k++){
   const t=k*2.399+seed+i*.681,d=R.b(1.287,2.873)
   const u=x+cos(t)*d,v=z+sin(t)*d
   const K=Math.max(a+.76,y+R.b(-1.134,2.342))
   const tip=[K<12.165?Math.min(-.273,u):u,K,v]
   const start=k%2?base:path.at(-2).slice(0,3)
   const fork=[x+(tip[0]-x)*.581,(start[1]+K)*.5+R.b(.234,.781),z+sin(t+.273)*d*.421]
   if(l){
    pipe(start,fork,r*.617,.046)
    pipe(fork,tip,.047,.014)
   }
   const arm=[(fork[0]+tip[0])*.5-.337,(fork[1]+K)*.5-.586,(fork[2]+v)*.5+.323]
   if(l===2)pipe(fork,arm,.028,.014)
   const width=R.b(1.134,1.872),height=R.b(2.274,3.622),c=tint(paint,R.b(.838,1.213))
   tassel(q,l,seed+59*i+3*k,tip,width,height,c)
   if(l)tassel(q,l-1,seed+1237+53*i+7*k,arm,width*.729,height*.79,tint(c,.88))
  }
 }
}
const corner=[
 [[0,.085,0,.479],[.021,.621,.025,.346],[-.155,1.54,.028,.306],[-.047,3.183,.521,.241],
  [-.607,5.744,1.473,.215],[-1.46,8.18,1.837,.167],[-2.512,10.912,2.69,.099]],
 [[-.036,.64,.066,.29],[-.316,1.09,.361,.257],[-.418,2.321,1.48,.23],
  [-.894,4.158,2.441,.192],[-1.953,5.593,3.371,.118],[-2.801,7.01,4.213,.089]],
 [[-.117,1.418,.163,.224],[-.058,2.061,-.392,.216],[-.106,4.817,-1.131,.202],
  [-.938,6.594,-2.065,.141],[-1.038,9.536,-2.521,.119],[-.796,12.173,-1.81,.08]],
 [[-.514,5.617,1.393,.155],[-.271,7.636,1.636,.112],[.311,9.483,2.325,.082]]
]
const side=[
 [[0,.078,0,.379],[-.062,1.333,.031,.321],[.127,3.559,.165,.27],[-.392,6.445,.121,.191],
  [-.119,9.231,-.27,.166],[-.746,12.457,-.405,.11]],
 [[.043,2.502,.1,.195],[-.203,4.498,.946,.188],[-.617,7.16,2.553,.158],[-1.427,8.572,3.999,.109]],
 [[-.159,5.49,-.126,.181],[-1.245,7.244,-1.04,.162],[-2.39,9.082,-1.22,.111],
  [-3.564,10.041,-2.861,.079]],
 [[-.118,9.032,-.231,.138],[-.202,11.387,1.643,.118],[-.118,13.228,3.073,.096]]
]
export function gums(f,l,g){
 for(const [x,z,seed,paths]of [[-310.777,-10.74,557,corner],[-310.734,-23.882,2345,side]]){
  if(g)bollard(g,f,x,z,.436)
  else gum(f.sub(x,z),l,seed,paths)
 }
}
