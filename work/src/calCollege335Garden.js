// @ts-check
// The low pickets continue around the corner behind the planting
// strip. The taller tongue-and-groove fence starts behind the dormers.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng,cos,sin} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {span,square} from './willowApproachCraft.js'
import {bush,tuft,gardenTree} from './garden.js'
import {parkingSign} from './calParkCurb.js'
import {parkingTable} from './calCollege335Birch.js'
import {hedge} from './calYaleLots.js'
import {ivory,approach,frame,end,floor,run,riser,path} from './calCollege335Porch.js'

const street=ash(null),deck=frame(street).sub(0,end,pi)
const base=0xc9a270,paint=0xede8d9,mulch=0x97704c,cedar=0x8d6039
const low=[
 [137.723,-180.881,132.479,-180.876],
 [130.793,-180.874,123.419,-180.891],
 [123.393,-180.883,122.765,-180.212],
 [122.748,-180.197,122.603,-157.152]]
const high=[
 [122.592,-157.128,122.53,-144.368],[122.523,-144.359,122.516,-139.709],
 [122.512,-139.691,122.562,-138.102],[122.563,-138.096,137.842,-138.121],
 [137.845,-138.123,137.856,-144.318],[137.926,-170.187,137.885,-180.806]]
const postOne=[119.814,-169.841],postTwo=[119.732,-157.189]
const posts=[-4.473,-1.217,1.364,4.446]
approach.put(street,[122.612,-181.012,137.765,-181.006,137.794,-171.114,136.086,-167.36,
 125.881,-167.546,125.739,-156.159,122.583,-156.116],.144,mulch,M.SOIL)
// The flared Birch cut reaches x=120.412. The gate paving starts
// on the level sidewalk behind it so the .158 slab cannot cover the ramp.
approach.put(street,[120.516,-144.349,131.59,-144.333,132.153,-143.155,132.204,-139.432,
 122.266,-139.743,120.509,-139.653],.158,0xb49f82,M.AGGREGATE)
approach.put(street,[125.494,-154.016,130.55,-155.44,135.834,-155.431,136.231,-152.414,
 134.938,-149.323,131.131,-146.643,130.06,-144.193,127.51,-144.206,128.893,-147.34,
 128.775,-149.937,126.512,-151.008],path,0xc2ac8a,M.AGGREGATE)
approach.put(deck,square(0,.971,9.317,2.077),floor,cedar,M.PLANK)
for(let i=0;i<4;i++){
 const z=2.0095+run*(3.5-i)
 approach.put(deck,square(.067,z,2.117,run),path+riser*(i+1),0xa87c50,M.PLANK,.038,2)
}
/** @param {Placement} f @param {Obstacles|null} g @param {Detail} l */
function shrubs(f,g,l){
 hedge(f,g,l,123.369,-179.898,123.338,-157.247,1.47,1.82,.148,0xe2c891)
 hedge(f,g,l,124.166,-179.823,126.194,-179.809,1.426,1.541,.146)
 hedge(f,g,l,137.252,-180.03,137.33,-173.751,1.074,1.357,.144)
 hedge(f,g,l,133.594,-173.893,135.611,-173.912,1.394,1.157,.149,0xc84c38)
 hedge(f,g,l,123.253,-154.729,123.251,-147.137,1.113,1.913,.132)
 hedge(f,g,l,137.101,-141.309,132.789,-141.342,1.146,1.228,.128)
}
/** @param {Placement} f @param {Obstacles} g */
export function bounds335(f,g){
 for(const [x,z,X,Z]of low.concat(high))wall(g,f,x,z,X,Z,.063)
 shrubs(f,g,0)
 const d=frame(f).sub(0,end,pi)
 for(const x of posts)g.post(d,x,1.839,.093)
 wall(g,d,-4.508,1.865,-1.221,1.865,.052)
 wall(g,d,1.367,1.865,4.528,1.865,.052)
 for(const x of [-4.58,4.58])wall(g,d,x,.02,x,1.963,.056)
 for(const x of [-1.061,1.194])wall(g,d,x,1.986,x,3.329,.041)
 for(const z of [-179.21,-177.83])g.post(f,125.245,z,.068)
 g.post(f,136.172,-179.684,.124)
 for(const pt of [postOne,postTwo])g.post(f,pt[0],pt[1],.044)
 g.rect(f,119.863,-178.621,.667,1.697,.043)
}
/** @param {Frame} f @param {Detail} l */
function pickets(f,l){
 for(const [x,z,X,Z]of low){
  const p=span(f,x,z,X,Z),n=Math.max(1,Math.round(p.len/.192)),step=p.len/n
  for(const y of [.444,.923])p.box(0,y,-.019,p.len,.089,.064,paint,M.PLANK,31)
  for(let i=0;i<n;i++){
   const u=(i+.5)*step-p.len*.5
   p.box(u,.66,.039,.094,.921,.041,paint,M.PLANK,l?47:3)
   const y=1.111
   for(let s of [-1,1])p.b.tri(p.p(u-s*.05,y,.039+s*.021),p.p(u+s*.05,y,.039+s*.021),p.p(u,1.241,.039+s*.021),paint,M.PLANK)
   if(l===2){
    for(let s of [-1,1])p.beam([u+s*.016,.998,.046],[u+s*.04,1.102,.046],.028,.047,paint,M.PLANK)
    p.box(u,1.013,.048,.108,.032,.053,ivory,M.PLANK)
   }
  }
  const k=Math.max(1,Math.round(p.len/2.787))
  for(let j=0;j<k;j++)post(p,j*p.len/k-p.len/2)
 }
 post(f.sub(132.472,-180.876),0)
 for(const [i,[x,z,X,Z]]of high.entries()){
  const p=span(f,x,z,X,Z),wood=i>2?0xa07551:paint
  p.box(0,1.021,0,p.len-.119,1.804,.094,wood,M.VERTICAL_SIDING,31)
  p.box(0,1.938+i*.002,0,p.len-.145,.064,.139,tint(wood,.91),M.PLANK,31)
  if(!l)continue
  const n=Math.max(1,Math.ceil(p.len/2.361))
  for(let j=0;j<n;j++){
   const x=(j/n-.5)*p.len
   p.box(x,1.053,0,.134,1.883,.141,wood,M.PLANK,31)
   p.box(x,2.005,0,.152,.07,.159,tint(wood,.97),M.PLANK,31)
  }
  if(i===1){
   for(let s of [-1,1]){
    p.beam([s*.114,.249,.064],[s*2.079,1.773,.064],.094,.065,wood,M.PLANK)
    p.box(s*.126,1.017,.121,.046,.249,.034,0x453d32,M.IRON)
   }
  }
 }
}
/** @param {Frame} f @param {number} x */
function post(f,x){
 f.box(x,.689,0,.128,1.199,.127,paint,M.PLANK,31)
 f.box(x,1.217,.004,.148,.037,.149,ivory,M.PLANK,31)
 f.pole(x,0,1.283,.139,.097,paint,M.PLANK,.009,4)
}
/** @param {Frame} q @param {Detail} l */
function pergola(q,l){
 const d=q.sub(0,end,pi)
 for(const x of posts)d.box(x,2.173,1.839,.135,2.422,.151,ivory,M.PLANK)
 for(const z of [.097,1.893])d.box(0,3.411,z,9.614,.19,.146,ivory,M.PLANK)
 for(let j=-10;j<=10;j++)d.box(j*.449,3.537,1.093,.076,.142,2.277,ivory,M.PLANK)
 for(const a of [-1,1]){
  d.box(a*4.58,1.838,.966,.086,.093,1.883,ivory,M.PLANK)
  d.box(a*2.894,1.841,1.833,3.192,.081,.097,ivory,M.PLANK)
  d.beam([a*1.45,3.438,1.84],[a*1.812,3.067,1.84],.092,.109,base,M.PLANK)
  if(!l)continue
  for(let j=0;j<17;j++)d.box(a*(1.467+.174*j),1.387,1.832,.051,.859,.059,ivory,M.PLANK)
  for(let j=0;j<9;j++)d.box(a*4.57,1.392,.19+.191*j,.049,.862,.054,ivory,M.PLANK)
 }
}
/** @param {Frame} f @param {Detail} l */
function roses(f,l){
 const r=rng(335451)
 gardenTree(f,136.172,-179.684,4.632,1.871,0x606b31,375568,l)
 for(const z of [-179.21,-177.83])f.box(125.245,1.202,z,.103,2.177,.11,paint,M.PLANK)
 const p=f.sub(125.245,-178.52,pi/2)
 p.box(0,2.309,.008,1.932,.127,.126,paint,M.PLANK)
 for(let i=-3;i<=3;i++)p.box(i*.242,2.409,.01,.064,.105,.534,paint,M.PLANK)
 for(let s of [-1,1])p.beam([s*.689,1.944,.012],[s*.382,2.305,.012],.062,.081,ivory,M.PLANK)
 if(!l)return
 for(let i=0;i<14;i++){
  const x=i<6?126.577+i*.711:132.983+(i-6)*.592
  bush(f,x,.15,r.b(-180.65,-180.271),r.b(.275,.53),r.b(.731,1.313),
   r.pick([0x335120,0x63722f,0x435321]),r,l,r.pick([0x9a242b,0xcc6b7a,0xb33948,0xfcd3b9]))
 }
 for(const [u,v,w,t]of [[126.662,-174.51,.76,.846],[129.936,-174.41,.701,.724],[133.469,-175.122,.687,.617],
  [127.239,-178.617,.932,.736],[135.791,-176.103,.919,.782],[130.061,-177.726,.563,.254],[133.684,-178.091,.477,.481]]){
  bush(f,u,.159,v,w,t,0x57632c,r,l)
  for(let i=0;i<6;i++){
   const x=u+w*cos(i*1.071),z=v+w*sin(i*1.071)
   tuft(f,x,.143,z,.213,r.b(.157,.431),r.pick([0x737a35,0x956328,0x685822]),r)
  }
 }
 // Dense climber hanging out through the top of the pickets, low
 // clipped groundcover below it. Vary the two rows independently.
 for(let i=0;i<27;i++){
  const v=-157.674-.811*i
  bush(f,122.759,.898,v,r.b(.553,.779),r.b(.86,1.16),r.pick([0x5d742d,0x74823a,0x526b30]),r,1)
  bush(f,122.394,.131,v+.374,r.b(.426,.52),r.b(.268,.441),0x334821,r,1)
 }
 for(let i=0;i<20;i++){
  const left=i<10,j=i%10
  const x=(left?130.198:133.378)+(j%2?-.271:.203),z=-175.058-(j>>1)*.926
  bush(f,x,.142,z,r.b(.416,.644),r.b(.315,.625),r.pick([0x566030,0x364728,0x6c652e]),r,1)
 }
 for(let i=0;i<10;i++){
  const x=r.b(126.901,130.509),z=r.b(-181.033,-180.812)
  tuft(f,x,.145,z,.307,r.b(.403,.601),0x486125,r)
  if(l!==2)continue
  for(let j=0;j<3;j++){
   const h=r.b(.737,1.069),a=r.b(-.191,.164),b=r.b(-.169,.155)
   f.pipe([x,.151,z],[x+a,h,z+b],.009,0x698037,M.LEAF,.005,4)
   f.ball(x+a,h,z+b,.065,0x8977a7,M.FLOWER,.077,.071,5)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
export function garden335(f,l){
 pickets(f,l)
 shrubs(f,null,l)
 pergola(frame(f),l)
 roses(f,l)
 for(const [x,z]of [postOne,postTwo])parkingSign(f.sub(x,z,pi/2+.145),l)
 parkingTable(f,l)
}
