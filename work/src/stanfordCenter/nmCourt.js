// The well and narrow flights share a plan across all three floors.
// Explicit collision on each side prevents entry through a mid-flight
// landing from the shelves underneath.
import {M,pi,sin,cos} from '../palette.js'
import {glass} from '../display.js'
import {slab} from '../stanfordMall/shopfront.js'
import {along,site} from '../stanfordMall/axis.js'
import {galleries} from '../stanfordMall/storeys.js'
import {NM,neiman,nmOutline,nmRoom,NMtoSite,heights,flights,well} from './nmPlan.js'
import {install,block} from './structures.js'

const {r,d,gate}=NM,{w,run,width,dx}=well,stop=run*.5
const rise=heights[1]-heights[0],lid=rise-.481
const brass=0xab9163,pewter=0xa19f95,stainless=0xcdc9c1,bronze=0x6c553b
const ash=0x565550,onyx=0x282629,ivory=0xefede6,gilt=0xd9b478
const rail=width*.5+.089
function stair(q,_,l){
 const n=30,tread=run/n,step=rise/n
 for(let j=0;j<n;j++){
  const h=(j+.51)*step,z=stop-(j+.5)*tread
  q.box(0,h-.115,z,width,.23,tread+.002,ash,M.METAL,55)
  q.flat(0,h+.006,z+tread*.5-.017,width,.027,0xddaa29,M.WHITELINE)
  if(l===2){
   for(let k=-9;k<=9;k++)q.flat(k*.058,h+.004,z-.016,.011,tread-.041,0x272623,M.METAL)
   for(let s of [-1,1])q.flat(s*.565,h+.008,z,.019,tread,0xb5942d,M.WHITELINE)
  }
 }
 // Straight polished skirting with rubber handrail loops at both ends.
 for(let s of [-1,1]){
  const f=q.sub(s*rail,0)
  for(let [h,t,a,c,m]of [[-.208,.511,.193,stainless,M.METAL],[.112,.253,.21,pewter,M.CHROME],
   [.521,.627,.09,bronze,M.METAL],[.869,.143,.195,brass,M.CHROME],[.976,.073,.146,onyx,M.FABRIC]]){
   f.beam([0,h,stop],[0,rise+h,-stop],t,a,c,m)
  }
  if(l)for(let j=0;j<9;j++){
   const t=(j+.5)/9
   f.box(0,.472+t*rise,(.5-t)*run,.123,.774,.021,gilt,M.METAL)
  }
  for(let k of [-1,1]){
   const u=f.sub(0,stop*k,k===1?0:pi,k===1?0:rise)
   u.box(0,.482,.657,.163,.849,1.331,bronze,M.METAL)
   u.box(0,.885,.653,.197,.118,1.329,brass,M.CHROME)
   u.box(0,.976,.659,.144,.069,1.344,onyx,M.FABRIC)
   u.box(0,.052,.659,.171,.081,1.343,pewter,M.METAL)
   for(let b of [-1,1])u.sub(b*.082,1.307,-b*pi*.5).disk(0,.507,0,.433,.437,pewter,M.CHROME,15)
   for(let j=0;j<14;j++){
    const v=i=>[0,.512+.461*cos(i*pi/14),1.307+.461*sin(i*pi/14)]
    u.beam(v(j),v(j+1),.077,.148,onyx,M.FABRIC)
   }
  }
 }
 for(let s of [-1,1]){
  let u=q.sub(0,(stop+.701)*s,0,s===1?0:rise)
  u.flat(0,.011,0,width+.068,1.476,pewter,M.METAL)
  if(l)for(let j=-8;j<=8;j++)u.flat(j*.067,.014,0,.019,1.344,ash,M.METAL)
  u.flat(0,.016,-s*.659,width-.036,.044,gilt,M.METAL)
 }
 q.beam([0,-.433,stop],[0,rise-.433,-stop],.218,width+.261,stainless,M.METAL)
}
function railFace(f,w,l){
 f.box(0,.021,0,w,.082,.144,pewter,M.METAL)
 f.box(0,1.049,0,w,.088,.122,brass,M.METAL)
 f.box(0,1.121,0,w,.066,.129,0x6f5541,M.PLANK)
 f.box(0,-.263,.069,w,.514,.143,0xc7b694,M.LIMESTONE)
 const n=Math.max(1,Math.ceil(w/1.531))
 for(let i=0;i<n;i++){
  const x=w*(i+.5)/n-w/2
  f.box(x-w*.5/n,.574,0,.046,1.085,.087,pewter,M.METAL)
  glass(f,x,w/n-.041,.058,1.026,0,.157)
  if(l)for(let s of [-1,1])f.box(x+s*w*.31/n,.147,0,.061,.097,.059,brass,M.METAL)
 }
}
function grille(plan,k,a,b){
 const f=along(neiman(null,heights[k]),a,b)
 install(plan,f,railFace,f.len,f.len*.5+.236)
 block(plan,f,f.len,.142)
}
function rails(plan,k){
 const q=neiman(null,heights[k])
 for(let s of [-1,1]){
  if(k>0)grille(plan,k,[w*s,-stop],[w*s,stop])
  for(let a of [-1,1])block(plan,q.sub(s*dx+a*rail,0),.167,run+3.28)
  // Glass at the open well. On the bottom floor, casework encloses
  // the head of the flight. On the top floor it encloses the foot.
  const i=dx*s
  if(k===0||k===2){
   const j=s*(k===0?1:-1)
   const p=q.sub(i,j*stop,j===1?0:pi)
   block(plan,p,2*rail,.168)
   install(plan,p,(u,_,l)=>{
    if(k===2)railFace(u,rail*2,l)
    else{
     u.box(0,lid*.5,0,rail*2,lid,.282,ivory,M.STUCCO)
     u.box(0,1.315,.147,rail*1.6,2.237,.084,bronze,M.METAL)
     u.box(0,1.311,.195,rail*1.47,2.076,.041,silver,M.MIRROR)
    }
   },null,1.313)
  }
  for(let [a,b]of [[-w,-dx-rail],[-dx+rail,dx-rail],[dx+rail,w]])
   grille(plan,k,[a,s*stop],[b,s*stop])
 }
 // Continuous rails separate the service openings from the steps.
 if(!k)for(let s of [-1,1])grille(plan,k,[w*s,-stop],[w*s,stop])
}
const silver=0xd9d7cd
function soffit(plan,k,p){
 const q=neiman(null,heights[k])
 const c=k===1?0xeee9df:0xe6ddce
 plan.surface(p.map(NMtoSite),q.y,k===1?M.TERRAZZO:M.TRAVERTINE,c,2)
 install(plan,q,(f)=>slab(f,p,-.491,.483,ivory,M.STUCCO,ivory,ivory),null,r*1.173)
}
function floorplan(plan,k){
 const h=gate,j=r-2.18
 if(!k)plan.surface(nmOutline,heights[0],M.TRAVERTINE,0xe9e6dd,2)
 else{
  // The eight outer walls are shared. No higher floor continues
  // across an entrance recess or over the centre of the well.
  for(let s of [-1,1]){
   const outer=[[w,stop],[w,-stop],[w,-r],[d,-r],[r,-d],[r,-h],[j,-h],[j,h],[r,h],[r,d],[d,r],[h,r],[h,j],[w,j]]
   soffit(plan,k,outer.map(([x,z])=>[x*s,z]))
   let a=s===1?j:r
   soffit(plan,k,[[-w,s*stop],[w,s*stop],[w,s*a],[-w,s*a]])
  }
 }
 rails(plan,k)
}
function ceiling(q,_,l){
 q.box(0,14.517,0,13.613,.24,13.743,0xdcd9c4,M.STUCCO)
 for(let s of [-1,1]){
  q.box(0,14.211,s*4.996,9.168,.426,.426,ivory,M.LIMESTONE)
  q.box(s*4.514,14.211,0,.426,.426,10.061,ivory,M.LIMESTONE)
 }
 for(let i=-3;i<=3;i++)q.box(1.206*i,14.314,0,.088,.117,9.624,brass,M.METAL)
 for(let i=-3;i<=3;i++)q.box(0,14.313,1.304*i,8.78,.103,.078,brass,M.METAL)
 if(!l)return
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)q.flat(1.205*i,14.37,1.304*j,1.084,1.193,0xf0efde,M.GLOW)
 for(let i=-1;i<=1;i++)for(let j=0;j<4;j++){
  const p=q.sub(i*.904,j*1.369-1.834)
  const at=5.783+1.147*(3-i)+j*.696
  p.pole(0,0,at,14.3-at,.009,brass,M.METAL,.009,5)
  p.pole(0,0,at,.38,.126,0xede2c9,M.GLOW,.126,13)
  p.pole(0,0,at+.377,.051,.133,brass,M.CHROME,.133,13)
 }
}
export function storeFloors(plan){
 const decks=galleries(plan,nmRoom,heights,flights)
 for(const [i,deck]of decks.entries()){
  floorplan(deck,i)
  if(i){
   let a=nmOutline
   for(let j=0;j<a.length;j++){
    const q=along(site(null,heights[i]),a[j],a[(j+1)%a.length])
    block(deck,q,q.len,.864)
   }
  }
 }
 for(let f of flights)install(decks[f.from],f.q,stair,null,7.248)
 install(plan,neiman(null),ceiling,null,10.728)
 return decks
}
