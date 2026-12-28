// 326–338 University. A former stepped shop front under a single incised
// parapet. X increases to the right when looking across from Florence.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,min,tint} from './palette.js'
import {archBand} from './millwork.js'
import {teaShop,malatang} from './universityFitout.js'
import {miishienFront} from './miishienFront.js'
import {miishienDining} from './miishienDining.js'

const butter=0xeeb456,plaster=0xe6d1be,stone=0xf1e4d3
const base=(b)=>new Frame(b,249.38,11.47,pi)
import {shopBack} from './universityLoading.js'

// A segmental arch cut from the stucco. Return the opening plane for
// clerestory framing, without a straight lintel through the glass.
function segmental(q,x,w,at,rise,wall,d,tone,edge,l,recess=d){
 let t=q.sub(x,0),h=w/2,n=l?18:7,r=(rise*rise+h*h)/(2*rise),a=Math.asin(h/r)
 const p=i=>{let u=a*(2*i/n-1);return [r*sin(u),at+rise+r*(cos(u)-1)]}
 for(let i=0;i<n;i++){
  let [u,y]=p(i),[v,z]=p(i+1)
  t.b.quad(t.p(u,y,0),t.p(v,z,0),t.p(v,wall,0),t.p(u,wall,0),tone,M.STUCCO)
  t.b.quad(t.p(v,z,0),t.p(u,y,0),t.p(u,y,-d),t.p(v,z,-d),tint(tone,.799),M.STUCCO)
 }
 let f=t.sub(0,-d)
 for(let s of [-1,1]){
  t.sub(s*w*.5,-recess*.5,s*pi/2).front(0,at*.5,.005,recess+.012,at,tint(tone,.828),M.STUCCO)
  if(l)f.box(s*(h-.021),at*.5,.02,.075,at+.045,.127,edge,M.METAL)
 }
 t.flat(0,.161,-recess/2,w,recess,0xb3aaa1,M.STONE)
 archBand(f,0,at-.066,.054,w,rise,.1,edge,M.METAL,l)
 for(let i=0;i<n;i++){
  const [u,y]=p(i),[v,z]=p(i+1),h=at>4?3.122:2.98
  f.b.quad(f.p(u,h,0),f.p(v,h,0),f.p(v,z,0),f.p(u,y,0),158<<16,78,[-f.v,0,f.u],[0,0,1,1])
 }
 if(recess>d){
  const depth=recess-d
  f.box(0,3.076,-depth*.5,w,.173,depth,edge,M.METAL)
  f.box(0,5.334,-depth*.5,w,.185,depth,tone,M.STUCCO)
  for(let s of [-1,1])f.box(s*(w/2-.038),3.926,-depth*.5,.063,1.798,depth,edge,M.METAL)
 }
 return f
}
function diamonds(f,l){
 // The east section stops abruptly at a documented paint break, leaving
 // the same lines visible through the newer warm ochre finish at 326.
 f.front(5.535,6.68,0,11.07,2.12,plaster,M.STUCCO)
 f.front(15.275,6.68,0,8.41,2.12,butter,M.STUCCO)
 for(let [x,w,c] of [[5.535,11.07,stone],[15.275,8.41,0xe4aa53]]){
  f.box(x,5.651,.022,w,.069,.077,c,M.STONE)
  f.box(x,7.636,.022,w,.216,.087,tint(c,.962),M.STONE)
 }
 f.box(9.74,7.742,-.092,19.48,.055,.265,0x777269,M.METAL)
 if(!l)return
 for(let i=0;i<10;i++){
  let u=i*1.948,v=min(19.48,u+1.948)
  for(let s of [0,1]){
   const y=5.711+s*1.794,k=(s?-1:1)*1.794/1.948
   const stroke=(a,b,c)=>{
    if(b<=a)return
    const start=y+(a-u)*k,end=y+(b-u)*k
    f.beam([a,start,.005],[b,end,.005],.044,.014,c,M.STUCCO)
    f.beam([a,start+.028,.011],[b,end+.028,.011],.029,.032,tint(c,1.254),M.STUCCO)
   }
   stroke(u,min(11.07,v),0xc8ae98)
   stroke(Math.max(11.07,u),v,0xbb8645)
  }
 }
}

export function yunnan(b,rec,l){
 const f=base(b)
 shopBack(b,rec,l)
 diamonds(f,l)
 malatang(f,l)
 teaShop(f,l,segmental)
 miishienFront(f,l,segmental)
 miishienDining(b,l)
}
