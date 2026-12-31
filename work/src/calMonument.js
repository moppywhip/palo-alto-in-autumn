// The California Avenue sign stands on the narrow end of the old median.
// The stone courses are wider at the foot. Both faces carry the lettering.
import {pi,rng,tint,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {ash} from './calAshPlan.js'
import {curb} from './calBirchGardens.js'
import {bush,tuft} from './garden.js'

const island=[-179.704,.871,-179.624,.428,-179.403,.002,-179.028,-.308,
 -178.437,-.443,-151.231,-.473,-147.005,-.502,-146.19,-.438,
 -145.81,-.265,-145.591,.029,-145.549,.352,-145.692,.605,
 -146.038,.785,-151.372,1.317,-159.527,1.956,-172.14,2.157,
 -178.56,2.17,-179.037,2.04,-179.409,1.716,-179.62,1.329]
const iron=0x413c34,edge=0x75604a,sand=0xafa188
function plinth(f,l){
 const r=rng(56522)
 f.box(0,.763,0,1.876,1.263,.687,0x766352,M.STONE,31)
 if(!l)return
 // Dress the two end returns too. Stagger the joints and stone projections.
 for(let j=0;j<9;j++){
  const y=.169+j*.137,half=1.053-.012*j,deep=.46-.011*j
  const color=[0x988977,0xb2a08c,0x8f7763,0x766654,0xbba790,0x847467]
  for(let side=0;side<4;side++){
   const q=f.sub(0,0,side*pi/2),long=!(side&1)
   const d=long?deep:half,b=long?half:deep-.108
   let x=-b
   while(x<b-.01){
    const w=Math.min(b-x,r.b(.146,.389)),w0=w+.16>b-x?b-x:w
    const face=q.sub(x+w0*.5,d-.05,r.b(-.053,.053))
    const shade=tint(r.pick(color),r.b(.93,1.05))
    face.box(0,y+.066,0,w0-.004,r.b(.123,.137),r.b(.096,.163),shade,M.SPLITFACE,31)
    x+=w0
   }
  }
 }
}
function lettering(){
 return pic('Cal/Avenue stone inscription',522,188,c=>{
  for(const [s,y,w,space]of [['CALIFORNIA',53,494,4],['AVENUE',137,394,10]]){
   textFit(c,s,263,y+3,w,71,'Baskerville',600,'#dacbb0',space)
   textFit(c,s,261,y,w,71,'Baskerville',600,'#57463b',space)
  }
 })
}
function sign(f,l){
 plinth(f,l)
 f.box(0,1.411,0,1.972,.105,.81,edge,M.STONE)
 f.box(0,1.506,0,1.812,.087,.57,0xc3b494,M.LIMESTONE)
 f.box(0,1.997,0,1.959,.907,.531,sand,M.LIMESTONE)
 f.box(0,2.49,0,2.084,.085,.643,edge,M.METAL)
 f.box(0,2.55,0,2.049,.053,.615,sand,M.STONE)
 for(const d of [-1,1]){
  const q=f.sub(0,0,d===1?0:pi)
  q.box(0,1.977,.274,1.739,.729,.023,0x927b60,M.LIMESTONE)
  q.front(0,1.989,.29,1.563,.607,0xffffff,M.SIGN,lettering())
  if(!l)continue
  for(const i of [-1,1]){
   q.box(i*.851,1.981,.308,.038,.726,.048,0xc6b99e,M.STONE,31)
   q.box(0,1.981+i*.348,.308,1.668,.032,.048,0xc6b99e,M.STONE)
  }
 }
 for(const i of [-1,1]){
  f.pole(.991*i,0,1.35,1.679,.027,iron,M.IRON,.027,8)
  f.ball(.991*i,3.069,0,.047,iron,M.IRON)
 }
 f.box(0,2.998,0,1.965,.044,.045,iron,M.IRON)
}
function board(f,l){
 const c=0xf0ebe0
 for(const d of [-1,1]){
  const q=f.sub(0,0,d===1?0:pi)
  for(const i of [-1,1]){
   q.beam([i*.274,.121,.326],[i*.274,1.254,.008],.046,.042,c,M.PLA)
   q.box(i*.209,1.14,.067,.101,.172,.064,c,M.PLA)
  }
  q.box(0,.345,.26,.55,.049,.045,c,M.PLA,31)
  q.box(0,1.22,.036,.57,.065,.051,c,M.PLA)
  const p=(x,y,t)=>q.p(x,y,.363-.282*y+t)
  q.b.quad(p(-.284,.437,0),p(.284,.437,0),p(.284,1.102,0),p(-.284,1.102,0),c,M.PLA)
  if(!l)continue
  const uv=pic('Cal/no parking',144,191,ctx=>{
   ctx.strokeStyle='#9b322f';ctx.lineWidth=5;ctx.strokeRect(3,3,138,185)
   for(const [i,t] of ['NO','PARKING','ANY','TIME'].entries())
    textFit(ctx,t,72,28+i*44,i===1?116:82,38,'Helvetica Neue',800,'#962e2b',.5)
  })
  q.b.quad(p(-.218,.48,.009),p(.218,.48,.009),p(.218,1.075,.009),p(-.218,1.075,.009),
   0xffffff,M.SIGN,null,uv)
 }
}
function flowers(q,l){
 for(let i=0;i<58;i++){
  const u=-178.91+i*.57
  const mid=u<-159?.846:.846-.068*(u+159),d=mid+.344
  const cols=u< -153.18?3:u< -148?2:1
  for(let j=0;j<cols;j++){
   const r=rng(62000+131*i+j),v=mid+((j+.5)/cols*2-1)*d
   if(u> -176.362&&u< -175.19&&Math.abs(v-.823)<.925)continue
   const w=(cols===3?.431:cols===2?.401:.333)*r.b(.88,1.122)
   const root=q.sub(u+r.b(-.113,.113),v+r.b(-.085,.085),r()*pi,.116)
   // Low ground cover at the nose, then the taller drifts of yellow
   // and honey-coloured flowers, interspersed with small green gaps.
   const h=(u< -175?.334:.529)*r.b(.65,1.163)
   const c=r.pick([0x89802a,0x98902f,0x6d7a2b,0x949435,0xab973c])
   bush(root,0,0,0,w,h,c,r,l,r()<.92?r.pick([0xffc940,0xedc335,0xf2ce56]):0)
   if(l===2&&j===0&&i%2===0)tuft(root,0,.006,.133,.348,.463,0x7a832b,r)
  }
 }
}
export function westIsland(b,unused,l){
 const f=ash(b)
 curb(f,null,island,0)
 flowers(f,l)
 sign(f.sub(-175.842,.847,pi/2),l)
 if(l)board(f.sub(-178.918,.791,pi/2-.056),l)
}
export function islandKerb(g,f){
 curb(f,g,island,0)
}
