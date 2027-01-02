// CoHo, Tresidder. As in tableware.js the work surface is in millimetres.
// Plate +Z faces the chair. The negative side of the table is shared.
import {M,TAU,pi,sin,cos,abs,min,max,hypot,sqrt,pow,smooth,rng,blend,tint} from './palette.js'
import {lathe,surface,dish,cutlery,china,toast,brioche,gloss,char,herb,linen} from './tableware.js'
import {rocket,crag,seed} from './garnish.js'

export function coffeeSetting(f,l){
 const napkin=f.sub(-204,-9,.027)
 for(let j=0;j<3;j++)napkin.box(j*.61,1.113+j*1.384,0,69-j,1.91,188-j,0xe3d6be,linen)
 cutlery(napkin.sub(-11,2,-.013,4.87),false,false,l)
 cutlery(napkin.sub(14,2,-.003,4.87),true,false,l)
 // A little brown bottle with flowers, off the server's approach.
 const g=f.sub(217,-339,-.06),amber=0x883619
 lathe(g,[[.3,.6],[28,.5],[33,3],[33,54],[32,72],[26,81],[14,94],[14,118],
  [16,120],[16,125],[11,126],[11,113],[.2,109,0x321616]],amber,gloss,l===2?30:11)
 lathe(g,[[33.53,17],[33.53,53]],0xdec694,linen,l===2?30:11)
 for(let j=0;j<3;j++){
  const q=g.sub(0,0,j*2.45)
  q.pipe([0,113,0],[22,180+j*19,0],2,0x426130,herb,1.52,5)
  rocket(q.sub(12,0,.527,156+j*7),37,8,12,6,0x617837,l,0)
  for(let k=0;k<6;k++)q.sub(22,0,TAU*k/6,178+j*19).ball(7,1,0,7,0xffbb4f,herb,3.1,4.1,l?6:4)
  q.ball(22,181+j*19,0,6.8,0x7f3520,herb,4,6.6,7)
 }
}

function latte(g,l){
 const red=0x922d21,white=0xfff2db,cocoa=0x985120,n=l===2?72:l?34:18
 lathe(g,[[.1,0],[31,.1],[31,2.1],[35,3],[46,10],[52,24],[54,56],[55,68],
  [55,73],[54,75,white],[51,75,white],[50,73,white],[49,62,white],[.1,57,white]],red,china,n)
 lathe(g,[[50.51,69,0x783715],[49,69.4,0xc28140],[47,69.76,0xf4d398],
  [46,69.8,0xddae72],[43,69.9,0xac6429],[37,69.99,0xb56b2c],[.04,70]],cocoa,gloss,n)
 // Sweep a flattened handle around the open space for the fingers.
 surface(g,l?12:6,l?24:10,(u,v)=>{
  const a=pi*v,b=u*TAU
  return [46+sin(a)*(35+6*cos(b)),40+cos(a)*(24+5*cos(b)),sin(b)*9,red]
 },china,false,true)
 if(!l)return
 const tilt=g.sub(0,0,-.355)
 // White microfoam drawn by a series of diminishing swirls and a final
 // pass through the centre. Thin tan gaps between lobes keep the rosetta
 // readable at the default photo focal length.
 for(let j=0;j<8;j++){
  const z=-28+j*7.43,w=sqrt(39*39-z*z)*(.978-j*.045)
  for(let s of [-1,1]){
   surface(tilt,3,l===2?18:8,(u,t)=>{
    const bend=sin(t*pi),d=(u-.5)*bend
    return [s*(1.19+w*sin(t*1.873)+5.68*d),70.136+j*.019,z+8.793*d+10.252*bend-3.49*t,white]
   },china,false,s>0)
  }
 }
 surface(tilt,2,12,(u,t)=>[(u-.5)*(10-6.7*t)+1.73*sin(t*4),70.43,34-71*t,white],china,false,true)
 const R=rng(762)
 for(let i=0;i<(l===2?45:12);i++){
  const a=R()*TAU,r=R.b(41,47)
  tilt.ball(r*cos(a),69.962,r*sin(a),R.b(.27,1.16),R.pick([0xf1cc92,0x8b4b1b]),gloss,.12,.67,4)
 }
}

// Roll a sheet of butter dough around the chocolate, curling the tips
// towards the near edge. Each wrap has a browned edge and a fine split.
function pastry(g,l){
 const N=[16,26,46][l],length=93,steps=[30,68,146][l]
 const f=(u,t)=>{
  const x=2*t-1,a=u*TAU,k=abs(x)
  const fold=TAU*(k*5.04+.178*cos(a+.87)+.058*sin(x*11))
  const seam=pow(.5+.5*sin(fold),3)
  const bulge=pow(max(0,1-k*k),.44)*(1-.51*pow(k,.75))
  const wave=1.73*sin(a*5+x*11)+.761*sin(a*9+x*34)
  const b=max(1.3,bulge*(36.76+3.1*sin(fold-1.61)-4.98*seam+wave))
  const h=sin(a),top=.841+.159*h
  const color=blend(0xefaf51,0x8e360e,min(1,seam*.734+.483*max(0,h)+.128*cos(fold*2+x*12)))
  return [length*x+cos(a)*k*x*4.9,3.27+25*bulge+h*b*.801,34*x*x+b*cos(a),
   tint(color,top+.197-.064*sin(x*49-a)),.833+.16*h]
 }
 surface(g,N,steps,f,brioche)
 const R=rng(91334)
 for(let s of [-1,1]){
  crag(g,86*s,11,29,9,5,8,0x43251a,l,gloss,.092)
  if(l)for(let k=0;k<5;k++){
   // Exposed laminations following the outer contour of the pastry.
   for(let j=0;j<2;j++){
    let last
    const n=l===2?24:11
    for(let i=0;i<=n;i++){
     const u=-.096+.632*i/n,a=TAU*u
     const t=(k+.353+j*.064-.177*cos(a+.87))/5.04
     const [x,y,z]=f(u,.5+.5*t*s)
     const p=[x,y+.297*sin(a),z+.38*cos(a)]
     if(last)g.pipe(last,p,j?.56:.695,j?0xfad483:0xb86c24,toast,j?.56:.695,4,false)
     last=p
    }
   }
  }
 }
 // Soft chocolate diagonals, each continuous over the curved crown.
 for(let j=-4;j<5;j++){
  let prev
  for(let i=0,n=l===2?40:l?19:9;i<=n;i++){
   const u=.027+.427*i/n,a=TAU*u,t=.5+.09*j+.046*cos(a)+.008*sin(42*u)
   const [x,y,z]=f(u,t)
   const p=[x,y+1.36*sin(a),z+1.33*cos(a)]
   if(prev)g.pipe(prev,p,1.67,0x452015,gloss,1.738,l?7:4,false)
   prev=p
  }
 }
 if(l)for(let i=0;i<(l===2?85:24);i++){
  const x=R.b(-94,94),z=R.b(24,48)
  if(abs(x)>78&&z>41)continue
  seed(g,x,.91+smooth(55,90,abs(x))*5,z,TAU*R(),R.pick([0xc5661e,0xeb9943,0xf7c479]),toast,R.b(1,4),R.b(.5,1.6))
 }
}
export function coffeeBreak(f,l){
 const p=dish(f,153,false,l,(x,z)=>{
  const u=x+17,v=z-41
  const mug=hypot(x-36,z+47)-32
  const pastry=hypot(u*.287,1.28*(v-.21*u-34*(u/93)**2))-25
  return .447+.553*smooth(-3,15,min(mug,pastry))
 })
 latte(p.sub(36,-47,-.171),l)
 pastry(p.sub(-17,41,.22),l)
}

// Rounded rectangular bread with a straight cut, soft shoulders and
// press marks that sink into the exact same surface as the crust.
const flat=v=>Math.sign(v)*pow(abs(v),.42)
function sandwich(g,l,k){
 const R=rng(1066+k),slices=[20,44,80][l]
 const top=(x,z)=>{
  const s=.866*x+.5*z+6*k
  const ridge=pow(.5+.5*cos(.383*s+.041*sin(z*.4)),7)
  const h=53.67+4.74*(1-(x/52)**2-(z/44)**2)+sin(x*.22+z*.072)+.61*sin(z*.249-x*.374)-1.265*ridge
  return [h,ridge]
 }
 for(const upper of [false,true]){
  const profile=upper?[[.019,33],[.76,33.7],[.985,35],[1,38],[.998,47],[.974,51]]:[[.02,1],[.82,1],[.987,2],[1,5],[.98,15],[.79,17],[.023,17]]
  surface(g,slices,profile.length-1,(u,t,j)=>{
   const a=TAU*u,[r,h]=profile[j],sign=cos(a)*k
   const edge=sign>.5?0xf3d39a:0xb95f1a
   return [51*r*flat(cos(a)),h+.695*sin(3*a)+.46*cos(a*8.5),44*r*flat(sin(a)),
    tint(j<=1?0xd7a364:edge,R.b(.87,1.103)),j<=1?.73:.934]
  },toast)
  if(!upper)continue
  surface(g,slices,[13,25,45][l],(u,t)=>{
   const a=TAU*u,r=.974*(1-.9991*t),x=51*r*flat(cos(a)),z=44*r*flat(sin(a))
   const [h,ridge]=top(x,z)
   const shade=blend(0xb7601e,0xfcd587,smooth(0,.222,t))
   return [x,h+(1-smooth(0,.132,t))*(51+.695*sin(3*a)+.46*cos(a*8.5)-h),z,
    tint(blend(shade,0x51230b,ridge*.946),R.b(.913,1.068))]
  },toast)
 }
 // Roasted tomato disks, melted fresh mozzarella and basil spilling
 // over the joint where the two pieces of bread meet.
 for(let i=0;i<4;i++){
  const x=i%2===0?-23:23,z=i<2?-21:21
  const s=g.sub(x,z,.13)
  crag(s,0,18,0,33,6,29,0xa32c14,l,gloss,.052)
  crag(s,1,21,2,31,5,30,0xe45121,l,gloss,.062)
  crag(s,-1,29,-1,32,7,30,0xffe8b2,l,gloss,.071)
  for(let j=0;j<2;j++)rocket(g.sub(x,z,Math.atan2(z,x)+R.b(-.625,.635),24),R.b(33,47),12,-5,6,R.pick([0x3b7525,0x63812f,0x31561a]),l,0)
 }
 if(l)for(let i=0;i<(l===2?88:25);i++){
  const x=R.b(-45,45),z=R.b(-36,36),[y,r]=top(x,z)
  if(r>.03)continue
  g.ball(x,y+.08,z,R.b(.41,1.32),R.pick([0xa96628,0xf8dc92,0xd89844]),toast,.28,R.b(.57,1.39),4)
 }
}
export function caprese(f,l){
 const r=dish(f,153,false,l,(x,z)=>{
  const toast=max(abs(x+33)-49,abs(z-1)-86)
  const greens=hypot(x-67,z*.55)
  return min(.315+.685*smooth(-5,13,toast),.538+.462*smooth(15,48,greens))
 })
 sandwich(r.sub(-33,-43,-.138),l,1)
 sandwich(r.sub(-33,46,.099,1.87),l,-1)
 const R=rng(19666)
 for(let j=0;j<[17,28,42][l];j++){
  const x=67+R.b(-11,11),z=R.b(-55,56),a=R.b(-pi,pi)
  const leaf=r.sub(x,z,a,2+R.b(1,20))
  rocket(leaf,R.b(27,49),R.b(12,26),R.b(-.7,20),R.b(6,18),
    R.pick([0x668327,0x8eaa32,0x4b7321,0x376330,0x712d34,0x94af41,0x782734]),l,j%4)
  if(l&&j%5===0){
   // Balsamic, on the rising fold of the salad.
   crag(leaf,12,13,0,4,1.722,2.923,0x6a3214,l,gloss,.055)
  }
 }
}
