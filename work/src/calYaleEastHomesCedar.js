// A split gable and wide overhanging porch seen across the covered
// sedan on Yale. A narrower cross-gable breaks the south eaves at rear.
import {pi,M,rng,tint} from './palette.js'
import {ash,apron,site} from './calAshPlan.js'
import {facet,square} from './willowApproachCraft.js'
import {pane,service,downpipe} from './calAshMasonry.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {coveredCar} from './calYaleEastHomesCover.js'

const white=0xedece1,green=0x58635d,dark=0x38403d,oak=0xa97549
const iron=0x41413c,glass=0x465963,sea=0x98c4be,slate=0x57524e
const p=apron(),a=ash(null)
p.put(a,[-309.16,-259.867,-303.28,-259.712,-303.181,-247.714,-309.24,-247.963],.143,0x735737,M.SOIL)
p.put(a,[-309.19,-252.544,-303.064,-252.689,-303.118,-251.071,-309.185,-251.441],.157,0xb7afa4,M.AGGREGATE)
p.put(a,[-311.441,-258.91,-310.662,-258.907,-310.709,-250.459,-311.48,-250.445],.146,0x826548,M.SOIL)
p.slab(-304.557,-303.317,-257.682,-252.316,0x84644b,M.PLANK,.37)
p.slab(-304.834,-304.523,-253.639,-252.349,0x9b7253,M.PLANK,.263)
p.slab(-280.271,-276.814,-257.783,-251.426,0x9e9185,M.AGGREGATE,.152)
p.slab(-276.854,-269.451,-258.982,-248.156,0x896f53,M.GRAVEL,.147)
const house=f=>f.sub(-303.356,-255.373,pi/2)
function peak(q,l,x,z,w,d,h,k,y,paint,front,trim){
 const roof=u=>k-Math.abs(u)*((k-h)/w)
 const r=q.sub(x,z)
 const rise=(x,a)=>k+x*(h-k)/w*a
 r.box(0,(y+h)*.5,-d/2,w*2,h-y,d,paint,M.CLAP,31)
 const edge=w+.337,D=d+.757
 for(let s of [-1,1]){
  const gable=r.sub(0,s>0?.001:-d-.001,s<0?pi:0)
  gable.b.tri(gable.p(-w,h,0),gable.p(w,h,0),gable.p(0,k-.013,0),paint,M.CLAP)
  facet(r,square(s*edge*.5,-d*.5,edge,D),(t)=>rise(t,s)+.097,slate,M.SHAKE,.097,dark)
  const zc=s*.38-d*(s<0?1:0)
  for(let u of [-1,1]){
   r.beam([.024*u,k+.016,zc+u*.003],[edge*u,roof(edge)+.016,zc+u*.003],.16,.118,white,M.PLANK)
   if(l){
    const end=u*edge
    if(s>0)r.box(end,h-.167,-d*.5,.097,.173,D-.065,dark,M.PLANK)
    r.box(u*(w-.054),(h+y)/2,s>0?.01:-d-.01,.1,h-y,.088,trim,M.PLANK,13)
   }
  }
  if(!l||s<0)continue
  for(let i of [-1,0,1]){
   const u=i*w*.626
   gable.box(u,roof(u)-.143,.249,.133,.156,.552,dark,M.PLANK)
  }
  if(front){
   const h0=h-1.518
   pane(gable,l,0,h0,.025,2.173,1.846,white,glass,2,3,true,.067)
   for(let i of [-1,0,1]){
    const u=i*.71
    for(let j=0;j<8;j++)
     gable.front(u,h0-.789+.217*j,.103,.61,.029,white,M.PLANK)
   }
   gable.box(0,h0-1.004,.107,2.351,.152,.256,white,M.PLANK,29)
  }
 }
}
function porch(q,l){
 // Each group of rafters lands on a dropped horizontal beam.
 const roof=(x,z)=>3.696-.407*z
 facet(q,square(-.611,.493,6.564,1.576),roof,slate,M.SHAKE,.085,dark)
 q.box(-.621,3.079,1.256,6.63,.21,.121,white,M.PLANK)
 q.box(-.629,2.816,1.062,6.146,.241,.227,green,M.PLANK)
 for(let x of [-3.302,-.583,2.105]){
  q.box(x,1.473,1.026,.212,2.481,.231,green,M.PLANK,31)
  q.box(x,.641,1.019,.397,.66,.418,dark,M.BRICK,31)
  q.box(x,.961,1.027,.421,.073,.45,white,M.STONE)
  if(l)for(let j of [-1,1])q.beam([x,2.233,1.014],[x+j*.531,2.748,1.021],.108,.117,green,M.PLANK)
 }
 if(!l)return
 for(let i=0;i<14;i++)q.beam([-3.587+.462*i,3.617,.012],[-3.587+.462*i,3.049,1.398],.089,.089,dark,M.PLANK)
 for(let y of [.698,1.391])q.box(-1.109,y,1.043,4.08,.077,.116,white,M.PLANK)
 for(let i=0;i<25;i++)q.box(-3.08+.157*i,1.044,1.051,.043,.634,.047,green,M.PLANK)
 pane(q,l,-1.886,1.824,.024,2.182,1.701,white,glass,2,3,true)
 pane(q,l,.12,1.933,.036,.891,1.577,green,glass,2,2)
 const d=q.sub(1.405,0,0,.319)
 service(d,l,0,.049,0x3a6862,1.018,2.25)
 pane(d,l,0,1.63,.11,.742,.808,green,0x658185,2,3)
 d.box(.781,2.094,.149,.117,.271,.178,0xebc878,M.MATTE)
}
function ridge(f,l){
 const q=house(f)
 q.box(0,1.921,-11.54,7.421,3.722,23.08,green,M.CLAP,15)
 // The front cross-gable is narrower than the main rear gable.
 peak(q,l,-.981,-.035,2.719,9.386,6.067,6.877,3.482,green,false,dark)
 peak(q,l,2.151,.423,1.583,9.846,5.952,6.803,3.715,0x657067,true,white)
 peak(q,l,-.199,-9.417,3.552,13.679,6.401,7.379,3.424,0x768078,false,white)
 const wing=f.sub(-286.957,-249.852)
 peak(wing,l,0,0,2.046,3.39,6.395,7.113,.086,green,false,dark)
 pane(wing,l,0,4.594,.046,2.476,1.537,white,glass,2,3,true)
 pane(wing,l,0,1.673,.031,2.216,1.523,white,glass,2,2,true)
 pane(q,l,-2.129,4.716,.021,2.118,1.644,white,glass,2,3,true)
 // Tall aqua pane with a painted casing and small white return.
 q.box(.107,4.779,.184,1.254,2.518,.528,dark,M.CLAP,29)
 pane(q,l,.108,4.811,.458,1.228,2.302,white,sea,1,1,false,.124)
 if(l)for(let i of [-1,1])q.front(.11+i*.433,4.82,.531,.02,1.821,0xceebe3,M.MATTE)
 q.box(-2.997,5.988,-2.391,.712,2.547,.659,green,M.BRICK,31)
 q.box(-2.997,7.311,-2.391,.796,.127,.729,white,M.STONE)
 porch(q,l)
 if(!l)return
 for(let j of [-1,1]){
  const s=f.sub(-292.198,j>0?-251.663:-259.084,j>0?0:pi)
  for(let k of [-8.337,-5.387,-2.757,.106,3.316,6.328,9.434]){
   if(j>0&&k>2&&k<9)continue
   pane(s,l,k,1.761,.017,1.443,1.275,white,glass,2,2,true)
   if(j===1&&k<0)continue
   const dx=j===1?-.332:k>2?-.016:.081
   pane(s,l,k,4.804,dx,1.4,1.323,white,glass,2,2)
  }
  downpipe(s,l,-9.66,3.431,.073,green)
 }
 const r=f.sub(-280.248,-255.362,-pi/2)
 for(let i of [-1,1]){
  pane(r,l,i*1.93,4.556,.069,1.331,1.557,white,glass,2,2,true)
  pane(r,l,i*2.076,1.812,.039,1.402,1.465,white,glass,2,2)
 }
 service(r,l,.127,.02,oak)
}
function shed(f,l,g){
 const q=f.sub(-274.031,-257.871,-.015)
 if(g){g.rect(q,0,0,2.757,2.948,.041);return}
 q.box(0,1.228,0,2.757,2.394,2.978,0x947a60,M.VERTICAL_SIDING,15)
 for(let j of [-1,1]){
  const r=q.sub(j*1.373,0,j>0?-pi/2:pi/2)
  const t=[r.p(-1.489,2.417,0),r.p(1.489,2.417,0),r.p(j*1.489,2.864,0)]
  q.b.tri(...t,oak,M.PLANK)
 }
 q.box(0,2.629,-1.471,2.738,.44,.042,oak,M.PLANK,2)
 const h=(x,z)=>2.666-z*.145
 facet(q,square(0,0,2.979,3.321),h,slate,M.TIN,.091,dark)
 q.box(0,1.174,1.52,1.485,2.079,.127,oak,M.PLANK,29)
 if(l){
  for(let j of [-1,1])q.box(.748*j,1.173,1.609,.093,2.187,.053,white,M.PLANK)
  q.box(0,2.242,1.609,1.646,.071,.056,white,M.PLANK)
  q.box(0,1.276,1.61,.029,1.926,.027,iron,M.PLANK)
 }
}
function screens(f,l,g){
 const q=f.sub(-309.097,-251.965,pi/2+.014)
 const r=rng(1129)
 for(let [x,X]of [[-3.73,-.667],[.639,4.136]]){
  const n=X-x,u=(x+X)*.5
  if(g){g.rect(q,u,0,n,.119,.05);continue}
  if(!l)q.box(u,.703,0,n,1.166,.101,oak,M.PLANK,31)
  else for(let i=0;i<7;i++){
   const h=.248+.161*i
   q.box(u,h,.004,n,.153,.084,tint(0xc28856,r.b(.913,1.096)),M.PLANK,31)
   if(l===2)for(let y of [x+.106,X-.108])q.disk(y,h,.051,.011,.011,iron,M.METAL,5)
  }
  for(let y of [x+.067,u,X-.064])q.box(y,.698,-.086,.091,1.201,.113,oak,M.PLANK)
  q.box(u,1.316,.009,n+.061,.071,.177,oak,M.PLANK)
 }
 woodFence(f,l,g,[-308.611,-259.678],[-290.857,-259.639],1.611,0xb47f4c,oak)
 woodFence(f,l,g,[-290.783,-259.679],[-269.335,-259.757],1.664)
 woodFence(f,l,g,[-309.081,-247.772],[-303.372,-247.807],1.28,0xbc8e59)
 woodFence(f,l,g,[-303.196,-247.829],[-269.472,-247.765],1.684)
 woodFence(f,l,g,[-269.346,-247.808],[-269.204,-259.467],1.655)
 hedge(f,g,l,-308.612,-258.829,-308.543,-255.457,1.32,2.65,.131)
 hedge(f,g,l,-307.817,-249.145,-304.449,-249.192,.961,1.252,.147)
 if(g||!l)return
 const t=f.sub(-308.313,-257.105,pi/2)
 for(let i=0;i<21;i++){
  const h=r.b(1.761,3.64),x=r.b(-1.853,1.877),z=r.b(-.238,.366)
  t.pipe([x,.156,z],[x*.965,h+.04,z+.103],.022,tint(0x717037,r.b(.894,1.273)),M.BARK,.016,5,false)
  bush(t,x,h-.544,z+.087,.251,.792,r.pick([0x789239,0x496427,0x859447]),r,1)
 }
 for(let i=0;i<6;i++){
  const z=-255.338+i*.458
  bush(f,-307.868,.145,z,.526,r.b(.898,1.478),r.pick([0x577a42,0x546735]),r,1,i%3?0:0xe59975)
  tuft(f,-305.73,.161,z,.383,.742,0x778345,r)
 }
 for(let i=0;i<11;i++){
  const v=-257.962+.624*i
  tuft(f,-311.125,.143,v,.342,.286,0x747c46,r)
  if(i%3===0)bush(f,-311.048,.141,v,.307,.304,0x7f914a,r,1)
 }
 for(let i=0;i<5;i++){
  const u=-282.141+1.62*i
  bush(f,u,.138,-248.434,.617,.977,0x517242,r,1)
  tuft(f,u+.14,.136,-249.042,.641,.484,0x7d8a41,r)
 }
 for(let i=0;i<8;i++)bush(f,-275.609+.751*i,.133,-259.063,.317,.49,0x617044,r,1)
}
function cedar(f,l,g){
 shed(f,l,g)
 screens(f,l,g)
 coveredCar(f,l,g)
 if(g){
  g.rect(house(f),0,-11.54,7.417,23.06,.043)
  g.rect(f,-286.951,-251.256,4.06,2.819,.071)
  g.rect(f,-303.853,-255.08,.973,5.12,.055)
  return
 }
 ridge(f,l)
}
export const cedarHome=site(44466,cedar,(f,g)=>cedar(f,0,g),p)
