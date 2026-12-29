// The overhang follows the diagonal across several lease fronts. Its
// metal fascia and columns are continuous across the change of tenant.
import {M,pi,ceil} from '../palette.js'
import {site,along,point} from '../stanfordMall/axis.js'
import {slab,soffitLamp} from '../stanfordMall/shopfront.js'
import {dado,steel,openRoof,here} from './promenade.js'
import {hermes,wellH,outerN,eavesN,plotN,northPlaza as N} from './nPlan.js'
import {install,block,pavement} from './structures.js'

const zinc=0x383637,bronze=0x51443a,porcelain=0xdad0bd
const F=site(null,.162)

function pier(plan,a,b,t){
 const [x,z]=N[a],[X,Z]=N[b],q=F.sub((1-t)*x+t*X,(1-t)*z+t*Z,Math.atan2(Z-z,X-x))
 const p=q.sub(0,-.247)
 block(plan,p,.424,.428)
 install(plan,p,(f,_,l)=>{
  f.box(0,2.951,0,.394,6.039,.394,zinc,M.METAL)
  f.box(0,.18,0,.437,.391,.437,0x51453f,M.METAL)
  if(!l)return
  for(let j=0;j<4;j++){
   let g=f.sub(0,0,j*pi*.5)
   g.box(.167,3,.197,.019,6.01,.009,0x726254,M.METAL)
   for(let h of [.39,2.92,5.674])g.box(0,h,.198,.383,.012,.009,0x201e20,M.METAL)
  }
 },null,.478)
}
function fascia(plan,path,h=6.053,color=steel){
 for(let i=1;i<path.length;i++){
  let p=along(F,path[i-1],path[i]),w=p.len
  install(plan,p,(q,_,l)=>{
   q.box(0,h+.214,0,w+.066,.594,.173,color,M.METAL)
   if(l){
    q.box(0,h+.525,.002,w+.121,.047,.217,0x82776b,M.METAL)
    q.box(0,h-.071,-.041,w+.052,.047,.099,0x222121,M.METAL)
    const n=ceil(w/2.061)
    for(let i=0;i<n;i++){
     const u=w*((i+.5)/n-.5)
     q.box(u,h+.194,.089,.014,.532,.016,0x1a1918,M.METAL)
     if(i%2===0)soffitLamp(q,u,h+.017,-1.523,l,0x352d2a,.082)
    }
   }
  },null,w*.5+1.65)
 }
}
function canopy(plan){
 const awning=(p,x,z,r)=>{
  install(plan,F.sub(x,z),(q,_,l)=>{
   slab(q,p.map(([u,v])=>[u-x,v-z]),6.053,.427,zinc,M.MAPLE,steel,0xbe8a60)
  },null,r)
  fascia(plan,p.slice(0,p===eavesN?6:4))
 }
 awning(eavesN,-285.983,74.216,20.962)
 const rear=plotN([9,33,34,35])
 awning(rear,-291.642,120.782,10.366)
 // Piers are inside the drip line. The first and last corners return
 // behind the glazing to keep the passage open at the transition.
 for(let [a,b,t]of [[22,23,.038],[22,23,.958],[23,24,.261],[23,24,.498],[23,24,.758],[23,24,.987],[24,25,.508],[24,25,.951],[33,34,.051],[33,34,.496],[33,34,.946]])pier(plan,a,b,t)
}
function corners(plan){
 // Remnant stock rooms frame the back of the Chanel lease. Keep a
 // door for the small service lobby facing the truck court.
 const returns=[[20,28],[28,29],[29,30],[30,31],[31,32],[32,11],[11,10],[10,20]]
 for(let [a,b]of returns){
  let p=along(F,N[a],N[b])
  plan.nav.push(g=>g.wall(...point(F,...N[a]),...point(F,...N[b]),.134))
  install(plan,p,(q,_,l)=>{
   const w=p.len
   q.box(0,3.467,0,w+.123,6.933,.179,porcelain,M.STUCCO)
  },null,p.len*.5+.278)
 }
 for(let [a,b]of [[7,8],[8,9],[11,12],[12,13],[13,14],[14,18],[18,15],[15,16],[16,0]]){
  const p=along(F,N[a],N[b]),w=p.len
  install(plan,p,(q,_,l)=>{
   dado(q,-w/2-.085,w/2+.085,7.218,porcelain,l,2.553,0,.042,M.STUCCO)
   q.box(0,.232,.071,w+.133,.478,.076,0x817b73,M.LIMESTONE)
   if(l&&[13,14,15,16].includes(a)){
    const x=a===16?2.49:0
    q.box(x,1.272,.091,1.581,2.567,.094,steel,M.METAL)
    q.box(x,1.213,.147,1.435,2.431,.046,0x68675e,M.METAL)
    q.box(x,.913,.179,1.318,.073,.069,0x343531,M.METAL)
    q.box(x,2.791,.318,.545,.192,.642,bronze,M.METAL)
    q.box(x,2.693,.369,.504,.027,.475,0xffdeac,M.GLOW)
   }
  },null,w*.5+.513)
 }
}
function crown(plan){
 install(plan,F.sub(-291.2,90.7),(q,_,l)=>{
  openRoof(F,q.b,outerN,wellH.map(p=>here(hermes.q,...p)),6.767,.146,0xbbb7ad,M.ROOF)
 },null,40.459)
 for(let j=0;j<outerN.length;j++){
  const a=outerN[j],b=outerN[(j+1)%outerN.length],p=along(F,a,b),w=p.len
  install(plan,p,(f,_,l)=>{
   const base=j<=6?6.774:6.349,top=[0,1,4,5,6,7,8,9,10].includes(j)?7.752:7.234
   f.box(0,(top+base)/2,-.222,w+.109,top-base,.289,porcelain,M.LIMESTONE)
   f.box(0,top,-.202,w+.099,.083,.419,steel,M.METAL)
  },null,w/2+.309)
 }
 for(let [x,z,w,d,h]of [[-296,87.9,1.827,2.453,1.571],[-287.818,73.342,2.112,1.689,1.31],[-284.672,102.08,4.562,2.266,1.692],[-284.44,106.938,3.596,1.981,1.525],[-297.884,112.499,2.994,2.11,1.564],[-273.4,93.961,1.878,2.421,1.611],[-271.772,106.557,2.083,2.184,1.431]]){
  const p=F.sub(x,z,-.012)
  install(plan,p,(q,_,l)=>{
   q.box(0,6.903+h/2,0,w,h,d,0x948f84,M.METAL)
   if(!l)return
   q.box(0,6.954+h,0,w+.149,.132,d+.107,0xc1bfb7,M.METAL)
   for(let t of [-1,1])for(let j=0;j<6;j++)
    q.box(0,7.133+h*j/9,t*d*.5,w*.86,.068,.073,0x545352,M.METAL)
  },null,w+d)
 }
}
export function buildingN(plan){
 plan.envelope(outerN,'#c9bab1')
 const p=[N[4],N[3],N[2],N[1],N[0],[-261.949,61.152],[-261.514,117.729],[-264.363,120.644],[-309.99,120.662],[-318.589,114.441],N[6],N[5]]
 pavement(plan,p,0xcbbfae,.149,M.AGGREGATE)
 canopy(plan)
 corners(plan)
 crown(plan)
}
