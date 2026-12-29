import {M,pi,rng,tint,TAU,sin,cos} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass,tablet} from '../display.js'
import {sun,pandora,H0} from './ladyPlan.js'
import {fitOut,roomShell} from './lease.js'
import {portal,blade,rowLamps,litShop} from './boutique.js'
import {milk,black,brass,chrome,glow,wall,letters,rail} from './shopfront.js'
import {desk,rounded,globe,casework} from './retail.js'
import {portrait,leafPot,ring,tray,gem,caseRow} from './salon.js'
import {mirror,spots} from './fittings.js'
const P=pi/2,nickel=0x7a7470,white=0xfff7ee,peach=0xf4cece,rose=0xaf5a6a,ash=0xe5caba,enamel=0xeadecd,coal=0x201e1c,ivory=0xe7d1bb

function crown(q,x,y,z,h){
 for(let j=-1;j<=1;j++){
  q.beam([x+j*.169*h,y-.116*h,z],[x+j*.316*h,y+.145*h,z],h*.079,.02,coal,M.METAL)
  q.disk(x+j*.334*h,y+.267*h,z,h*.075,h*.075,coal,M.METAL,8)
 }
 q.box(x,y-.149*h,z,h*.464,h*.065,.018,coal,M.METAL)
}
function charmBar(p,l,w,c,back=false){
 const n=Math.round(w/.556)
 casework(p,w,.853,.681,ivory,M.MAPLE,white)
 for(let j=0;j<n;j++){
  const t=p.sub((j+.5-n*.5)*w/n,0)
  for(let h of [0,1]){
   let y=.863+h*.324
   tray(t.sub(0,h?-.164:.13,0,y),w/n-.034,l,c,(j+h)%3)
  }
  t.box(0,1.153,-.16,w/n-.019,.062,.344,c,M.MATTE)
  if(j<n-1)t.box(w/n*.5,1.187,-.353,.026,.682,.053,chrome,M.CHROME)
 }
 if(back){
  p.box(0,1.849,-.278,w,2.681,.086,tint(c,.91),M.MATTE)
  p.box(0,2.567,-.159,w*.859,.736,.041,white,M.METAL)
  sign(p,0,2.577,-.133,w*.709,.262,'PANDORA',black,'Sans',603,3)
  caseRow(p.sub(0,.027,0,1.689),w-.144,l,c)
  p.box(0,1.659,0,w-.059,.063,.591,c,M.MATTE)
 }
 const y=back?2.122:1.459
 p.box(0,y,-.083,w,.052,.619,white,M.MAPLE)
 p.box(0,y-.047,.176,w-.082,.046,.058,glow,M.GLOW)
 for(let s of [-1,1])p.box((w-.017)*.5*s,.851+(y-.85)*.5,.197,.018,y-.836,.031,chrome,M.CHROME)
 glass(p,0,w-.026,.846,y,.278,.118)
}
const gems=[[1.089,-.902,1.693,.719,0,'window'],[5.651,-.891,1.639,.721,0,'poster'],
 [.57,-4.012,3.089,.889,-P,'shelves'],[6.171,-4.362,3.292,.722,P,'shelves'],
 [3.357,-4.041,1.61,.79,0,'island'],[2.256,-7.868,3.472,.689,0,'counter'],
 [4.826,-7.881,1.541,.749,0,'desk'],[6.158,-10.227,4.012,.787,P,'shelves'],
 [1.167,-11.876,1.44,1.826,0,'rings'],[3.873,-13.224,3.412,.711,0,'shelves']]
function jewellery(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,white,M.CUT_STONE,0xbcb2ac,3.125,.299,1,.344,0,-.102,false,1.126)
 q.box(w*.5,3.692,.119,w-.191,.952,.16,0xf9f1e9,M.MATTE)
 letters(q,w*.5,3.636,.222,3.459,.438,'PANDORA',black,'Sans',627,4,false)
 crown(q,w*.5+.534,3.904,.283,.356)
 blade(q,l,w-.284,3.078,.427,peach,'PANDORA',black)
 litShop(q,l,u,3.679,white,M.STUCCO,chrome,3,15,peach)
 if(!l)return
 spots(q,l,gems,(p,w,d,k)=>{
  if(k==='poster'){
   p.box(0,1.532,0,w-.237,2.324,.074,peach,M.MATTE)
   p.front(0,1.591,.047,w-.31,2.021,0xffffff,M.POSTER,portrait(1))
   p.box(0,.584,.059,w,.373,.462,0xeed2cb,M.MAPLE)
   return
  }
  if(k==='desk')return desk(p,l,w,d,ash,M.MAPLE,milk)
  if(k==='rings'){
   rounded(p,.047,.694,w,d,.31,peach,M.FABRIC)
   leafPot(p.sub(.037,-.203,0,.731),l,.847,white)
   return
  }
  if(k==='shelves'||k==='window'||k==='counter')return charmBar(p,l,w,k==='shelves'?white:peach,k==='shelves')
  rounded(p,.041,.873,w,d,.286,peach,M.MAPLE)
  caseRow(p.sub(0,0,0,.923),w-.054,l,enamel)
 })
 for(let x of [1.141,3.28,5.18])globe(q,x,2.311,-7.866,.111,brass,3.673,l)
 for(let x of [.667,1.183,1.778])for(let i=0;i<9;i++){
  const t=q.sub(x,-.863,0,2.333)
  if(i===0){
   t.pole(0,0,.222,.787,.006,brass,M.CHROME,.006,4)
   ring(t,0,0,0,.204,brass,M.CHROME,.008,17)
  }
  let a=i*.384
  t.ball(.203*cos(a),-.203*sin(a),0,.03,[rose,brass,chrome,0xb57b8c][i%4],M.CHROME,.031,.031,5)
 }
}
const lenses=[0x304246,0x342526,0x63513f,0xa38075,0x37575d,0x253842]
export function pair(p,l,c,k=1,gold=false){
 const trim=gold?brass:coal
 for(let s of [-1,1]){
  let x=s*.034*k
  p.disk(x,.037*k,0,.032*k,.027*k,trim,M.METAL,7)
  p.disk(x,.037*k,.003,.028*k,.024*k,c,M.GLASS,7)
  if(l===2){
   p.beam([x+s*.027*k,.047*k,-.074*k],[x+s*.028*k,.053*k,.001],.005*k,.005*k,trim,M.METAL)
   p.beam([x-.019*k,.051*k,.006],[x-.004*k,.047*k,.006],.003*k,.004*k,chrome,M.METAL)
  }
 }
 p.box(0,.041*k,.001,.021*k,.008*k,.018*k,trim,M.METAL)
}
function shades(p,l,w,c,wall=true,n=5){
 casework(p,w,.753,.604,c,M.MAPLE,white)
 if(wall)p.box(0,1.467,-.257,w,1.712,.072,white,M.MATTE)
 const N=Math.round(w/(l===2?.231:.342))
 for(let i=0;i<n;i++){
  let y=.784+i*.227
  p.box(0,y,0,w-.081,.043,.42,nickel,M.METAL,31)
  p.box(0,y+.019,.155,w-.123,.021,.091,glow,M.GLOW)
  for(let j=0;j<N;j++){
   let x=(j+.5-N*.5)*(w-.172)/N,r=p.sub(x,.135,0,y+.027)
   if(l===2||i===0)pair(r,l,lenses[(j+i*n)%6],1.184,i%3===1)
   else r.box(0,.046,.021,.156,.056,.091,lenses[(j+i*n)%6],M.METAL,25)
  }
 }
 if(wall){
  for(let s of [-1,1])p.box(s*(w-.049)*.5,1.52,-.006,.041,1.678,.524,c,M.METAL)
  p.box(0,2.205,.023,w,.256,.56,c,M.METAL)
 }
}
const display=[
 [1.748,-.971,2.764,.638,0,'sunny'],[7.191,-.932,2.741,.753,0,'portrait'],
 [.56,-4.481,4.893,.579,-P,'wall'],[8.589,-4.438,4.527,.572,P,'wall'],
 [2.891,-5.453,3.982,.698,-P,'island'],[6.091,-5.682,3.959,.708,P,'island'],
 [.573,-8.104,1.255,.221,-P,'mirror'],[8.507,-8.265,1.035,.121,P,'mirror'],
 [4.474,-10.081,3.829,.763,0,'counter'],
 [2.501,-14.014,4.166,.599,0,'wall'],[6.591,-13.997,3.75,.651,0,'wall'],
 [.569,-11.105,3.978,.623,-P,'wall'],[8.547,-11.284,3.978,.653,P,'wall']]
function optic(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,0xedeae1,M.STUCCO,coal,3.181,.212,2,.205,0,-.082,false,.986)
 q.box(w*.5,3.709,.071,w-.193,1.011,.242,coal,M.METAL)
 letters(q,w*.5+.327,3.729,.201,4.038,.532,'sunglass hut',white,'Sans',603,2,true)
 ring(q,2.129,3.729,.249,.239,white,M.GLOW,.054,21)
 blade(q,l,.694,3.067,.446,black,'sunglass hut',white)
 litShop(q,l,u,3.641,0xe5e2de,M.STUCCO,coal,4,15,nickel)
 if(!l)return
 spots(q,l,display,(p,w,d,k)=>{
  if(k==='counter')return desk(p,l,w,d,coal,M.METAL,enamel,'sunglass hut',white)
  if(k==='mirror')return mirror(p,l,w,2.426,chrome)
  if(k==='wall')return shades(p,l,w,white)
  if(k==='island')return shades(p,l,w,coal,false,3)
  if(k==='portrait'){
   p.box(0,1.376,0,w,2.291,.14,coal,M.METAL)
   for(let i of [-1,1]){
    p.front(i*.639,1.426,.078,1.218,2.004,0xffffff,M.POSTER,portrait(i+3))
    pair(p.sub(i*.638+.061,.188,0,1.452),l,0x2c2b29,5.078,true)
   }
   return
  }
  shades(p,l,w,0x993f30,false,3)
  pair(p.sub(0,0,0,1.619),l,0x753e32,9.434,true)
 })
 for(let z of [-4.15,-8.828,-11.611])q.box(w*.5,3.256,z,w-.344,.114,.117,glow,M.GLOW)
}
export function charms(plan){
 fitOut(plan,pandora,jewellery,gems,[[3.548,-8.933,.227,23,coal],[3.312,-6.985,pi+.113,32],[1.548,-4.276,1.398,21],[5.235,-3.322,-1.813,35]],rowLamps(pandora,[1.891,4.817]),M.LIMESTONE,0xf1dfc8)
 fitOut(plan,sun,optic,display,[[4.838,-11.083,.081,22,black],[5.228,-9.025,-3.074,30],[1.672,-3.23,1.626,27],[7.41,-5.648,-1.495,24],[7.419,-4.635,2.916,28]],rowLamps(sun,[2.051,6.917]),M.TERRAZZO,0xcabfb4)
}
