import {Frame} from './mesh.js'
import {pi,cos,sin,abs,ceil,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {bronze,paper,door} from './millwork.js'
import {glass} from './display.js'
import {tuft} from './garden.js'

import {cx,face,grade,white,wall,stone,ivory,post,ledge,wingZ,crossing,sideWidth,stairWidth,podiumRail,kingPlaza,sideFlights} from './laneKing.js'
// City Hall. The 2020 point cloud and the 2025 overhead view both show
// a square tower, set several metres back from the address polygon.
const W=26.288,H=38.745,glassEdge=1.192,top=grade(ledge)
const austen=0xefebdf,spar=0xeee9dd,alloy=0x434546,spandrel=0x535c62
const charcoal=0x283133,bottleGlass=0x587271,nearBlack=0x31383c,spot=0xffdfaa
const n=16,rib=.566,dx=(W-rib)/n
function fin(q,l,w,base,cap,depth,corner=false){
 let h=cap-base
 q.box(0,cap-h/2,-depth/2,w,h,depth,corner?white:spar,M.LIMESTONE,45)
 if(l){
  q.box(0,cap-h/2,.016,w*.738,h,.037,austen,M.LIMESTONE,13)
  for(let y=cap-2.409;y>base+.318;y-=3.683)q.front(0,y,.042,w*.85,.018,0xb8ae9d,M.STONE)
 }
}
function keyline(f,l,y){
 // The roof rim is relieved between each pair of pilasters.
 let u=dx/2,segments=l?7:3
 for(let i=0;i<segments;i++){
  let x=dx*i/segments-u,X=x+dx/segments
  let h=t=>y+.189*(t*t/(u*u)-1)
  f.b.quad(f.p(x,y-.663,.011),f.p(X,y-.663,.011),f.p(X,h(X),.011),f.p(x,h(x),.011),white,M.LIMESTONE)
  f.b.quad(f.p(x,h(x),.011),f.p(X,h(X),.011),f.p(X,y,-.146),f.p(x,y,-.146),ivory,M.LIMESTONE)
 }
}
function atrium(a,l){
 // Light metal fascia appears almost weightless from the plaza.
 a.box(0,5.254,.484,6.708,.211,3.537,0x8e8877,M.METAL)
 a.box(0,5.279,2.201,6.742,.191,.189,0x493d32,M.METAL)
 a.box(0,5.302,2.297,6.728,.047,.063,0xfdf0cd,M.GLOW)
 for(let s of [-1,1]){
  a.pole(s*3.088,1.838,grade(face-1.824),3.043,.057,metallic,M.METAL,.053,8)
  a.pipe([s*2.953,5.364,1.85],[s*3.107,7.713,-.123],.021,bronze,M.METAL)
 }
 for(let i=0;i<'CITY HALL'.length;i++){
  const c='CITY HALL'[i]
  if(c===' ')continue
  let x=(i-4)*.484
  sign(a,x+.053,5.586,2.167,.465,.632,c,0x756e64,'Sans',476,1)
  sign(a,x,5.601,2.184,.466,.632,c,white,'Sans',478,1)
  if(l)a.box(x,5.405,2.127,.035,.195,.039,post,M.METAL)
 }
 let q=a.sub(0,-1.323,0,grade(face)+.017)
 q.box(0,.043,.428,6.243,.101,3.311,stone,M.STONE)
 let w=5.731
 q.box(0,1.403,-.117,w,2.78,.232,charcoal,M.METAL)
 for(let s of [-1,1]){
  door(q,1.443*s,0,2.685,2.739,alloy,l,0,true,23,false,.136)
 }
 q.box(0,2.849,.232,5.875,.172,.644,white,M.LIMESTONE)
 if(l)for(let x of [-2.34,-.928,.928,2.34])a.pole(x,1.473,5.103,.048,.078,spot,M.GLOW)
}
const metallic=0x858576
function frontTower(f,l,front){
 let g=f.sub(0,-glassEdge)
 let B=grade(face),R=rng(f.x+f.z),H1=8.263,cap=H-2.546
 const S=3.461
 // Continuous, dark warm-gray glass with muted alternating spandrels.
 g.front(0,(B+H1)*.5,-.303,W-.276,H1-B+.055,0x445755,M.GLASS)
 for(let i=0;i<n;i++){
  let x=(i-7.5)*dx
  let a=g.sub(x,0)
  a.front(0,(H1+B)*.5,front&&abs(x)<3.2?-.282:-.032,dx-.023,H1-B,front&&abs(x)<3.2?0x343d3a:bottleGlass,M.GLASS)
  if(l)a.box(0,6.938,-.006,dx,.061,.088,alloy,M.METAL,17)
 }
 for(let i=0;i<7;i++){
  let y=H1+S*i
  g.front(0,y+.55,0,W,1.146,tint(spandrel,R.b(.9,1.132)),M.METAL)
  if(l)g.box(0,y+1.126,.046,W,.061,.093,charcoal,M.METAL,17)
  let cols=l?16:4
  for(let j=0;j<cols;j++){
   let x=(W-.434)*((j+.5)/cols-.5),w=(W-.434)/cols
   let c=R.pick([0x495355,0x414f53,0x52595b,0x455861,0x374549])
   g.front(x,y+2.271,.007,w+.039,2.384,c,M.GLASS)
   if(l&&R()<.229)g.front(x,y+2.811,.023,w-.176,R.b(.417,1.244),0x555c5b,M.BLINDS)
   if(l===2&&R()<.19)g.front(x,y+3.021,.027,w*.381,.026,0xb1b394,M.GLOW)
  }
 }
 // The mechanical floor is dark and recessed again above that glass.
 let line=H1+7*S
 f.box(0,line,-1.176,W,.139,1.133,0x71716a,M.METAL)
 f.box(0,(line+cap)/2,-2.99,W-2.907,cap-line+.047,2.004,charcoal,M.METAL)
 if(l)for(let j=0;j<12;j++)f.front(0,line+(j+.4)*(cap-line)/12,-1.961,W-3.226,.042,0x171b1b)
 f.box(0,cap+.859,-1.272,W,1.761,2.509,white,M.LIMESTONE)
 f.box(0,H-.811,-1.499,W-.066,.693,2.672,white,M.LIMESTONE)
 for(let j=0;j<=n;j++){
  let x=dx*(j-8),q=f.sub(x,0)
  let T=front&&j>=7&&j<=9?5.3:B-.08
  fin(q,l,rib,T,H,glassEdge+.366,j===0||j===n)
  if(j<n)keyline(q.sub(dx/2,0),l,H)
 }
 if(front)atrium(f,l)
}
function tower(b,l){
 let f=new Frame(b,cx,face+W/2)
 for(let i=0;i<4;i++)frontTower(f.sub(W/2*sin(i*pi/2),-W/2*cos(i*pi/2),pi+i*pi/2),l,i===0)
 f.box(0,20.522,0,W-3.18,35.009,W-3.18,0x37383a,M.STONE)
 f.flat(0,H-.822,0,W-.112,W-.112,0x958f82,M.ROOF)
 f.box(-4.016,H-.576,-4.614,6.278,2.623,5.023,0xb2aa9b,M.METAL)
 f.box(4.648,H-.546,-1.866,5.061,2.332,4.646,0x9f9f93,M.METAL)
}
// The shallow bridge has an array of small pyramid lanterns, visible
// obliquely across both lower wings and in elevated views.
function connector(b,l){
 let q=new Frame(b,cx,face+W),w=18.424,D=ledge+5.8-(face+W)
 q.box(0,5.194,D*.5,w,6.157,D,wall,M.LIMESTONE)
 q.box(0,8.264,D*.5,w+.411,.305,D+.426,white,M.LIMESTONE)
 for(let s of [-1,1]){
  let a=q.sub(s*w/2,D/2,-s*pi/2)
  a.front(0,5.274,.031,D-.561,3.651,0x516261,M.GLASS)
  for(let j=0;j<10;j++)fin(a.sub((D-.467)*(j/9-.5),.269),l,.331,3.324,7.971,.329)
 }
 if(!l)return
 for(let i=0;i<4;i++)for(let j=0;j<5;j++){
  let f=q.sub((i-1.5)*3.625,1.539+j*2.978)
  f.box(0,8.484,0,1.472,.19,1.461,0x77766e,M.METAL)
  for(let k=0;k<4;k++){
   let a=f.sub(0,0,k*pi/2)
   b.tri(a.p(-.733,8.563,.733),a.p(.733,8.563,.733),a.p(0,9.112,0),0x859294,M.GLASS)
  }
 }
}

// Coarse recesses below the raised walk. At street level only the
// exterior cuts, curb, piers and wayfinding of the two garages are shown.
function parkingFace(f,l){
 let stone=0xddd5c4,green=0x397844
 for(let s of [-1,1]){
  let x=3.054*s
  f.box(x,1.253,-1.066,5.313,2.414,2.103,0x222424,M.MATTE)
  f.box(x,2.818,.033,5.976,1.066,.256,stone,M.LIMESTONE)
  f.box(x,2.822,.173,4.758,.752,.111,0x444d54,M.METAL)
  f.box(x,.217,.163,5.577,.287,.373,0x504e48,M.CONCRETE)
  f.front(x,.933,.067,4.979,.193,0x514c44,M.MATTE)
  f.front(x,2.111,.064,2.341,.026,0xd6bc8c,M.GLOW)
  if(l){
   sign(f,x,2.878,.245,3.029,.326,s===1?'PUBLIC PARKING':'EXIT ONLY',paper,'Sans',486,6)
   if(s===1)sign(f,x,2.586,.239,1.064,.117,'CITY HALL',paper,'Sans',476,5)
   else for(let i of [-1,1]){
    f.disk(x+i*1.704,2.853,.241,.206,.206,0x982134,M.METAL)
    f.front(x+i*1.704,2.853,.258,.271,.061,white)
   }
   for(let i=0;i<13;i++){
    let u=x+(i-6)*.404
    if(s>0)f.front(u,.292,.361,.24,.137,i%2?0xe4c262:nearBlack,M.MATTE)
    f.front(u,.991,.073,.039,1.201,0x433f3a)
   }
  }
 }
 for(let x of [-6,0,6]){
  f.box(x,1.287,.067,.708,2.579,.276,stone,M.LIMESTONE)
  if(l)f.box(x,1.35,.208,.538,.942,.031,0x3e4d53,M.METAL)
 }
 for(let s of [-1,1]){
  let x=7.318*s
  f.box(x,1.366,-.154,1.933,2.693,.642,s>0?stone:0x46433d,M.LIMESTONE)
  f.box(x,2.823,.031,2.271,1.066,.286,stone,M.LIMESTONE)
  if(s===1)continue
  f.box(x,2.756,.204,2.166,.706,.133,green,M.METAL)
  f.disk(x-.682,2.746,.294,.233,.233,paper,M.MATTE,17)
  sign(f,x-.668,2.729,.307,.295,.332,'P',green,'Sans',747)
  sign(f,x+.181,2.762,.301,1.227,.197,'PALO ALTO',paper,'Sans',560,5)
 }
}
function basePanels(f,l,w,n=0,h=3.281){
 f.box(0,h/2,-.133,w,h,.266,ivory,M.LIMESTONE,29)
 f.box(0,h-.087,.021,w,.182,.175,white,M.LIMESTONE,29)
 let m=n||ceil(w/1.842)
 for(let i=0;i<m;i++){
  let x=(i+.5-m/2)*w/m
  if(n){
   f.box(x,1.211,.022,.935,1.475,.071,0x887866,M.STONE)
   f.front(x,1.217,.065,.82,1.364,charcoal,M.GLASS)
   if(l)f.box(x,.482,.065,.958,.095,.175,stone,M.STONE)
  }
  if(l)f.front(x-w/m/2,1.677,.011,.018,h,0x9f988a,M.MATTE)
 }
}
const E=27.534,entryZ=183.169,bay=29.961
function skirt(b,l,g){
 const R=rng(17)
 for(let s of [-1,1]){
  let x=cx+s*E,garage=cx+s*bay
  let z=s>0?200.128:201.422,half=8.433
  if(g){
   for(let [u,U] of [[entryZ,z-half],[z+half,ledge]])g.wall(x,u,x,U,.118)
   g.rect(new Frame(null,garage,z,-s*pi/2),0,-1.356,2*half,2.947)
   g.wall(x,ledge-.052,cx+s*30.211,ledge-.052,.051)
   g.wall(cx+s*30.211,ledge-.052,cx+s*30.211,crossing-sideWidth/2,.043)
   continue
  }
  let a=new Frame(b,x,z,-s*pi/2)
  parkingFace(new Frame(b,garage,z,-s*pi/2),l)
  a.box(0,1.652,1.156,16.883,3.366,2.219,wall,M.LIMESTONE)
  for(let [z0,z1] of [[entryZ,z-half],[z+half,ledge]]){
   let t=(z1+z0)/2,h=grade(t)+.731,w=z1-z0
   let f=new Frame(b,x,t,-s*pi/2)
   basePanels(f,l,w,s<0&&z0>z?14:0,h)
   podiumRail(f.sub(0,-.031,0,h-.54),l,w,.793)
  }
  podiumRail(a.sub(0,bay-E-.013,0,3.358),l,16.892,.737)
  a.box(0,3.286,1.173,16.941,.196,2.621,white,M.LIMESTONE)
  if(s<0&&l){
   for(let j=0;j<18;j++){
    let t=R.b(-8.061,8.256)
    tuft(a,t,3.368,2.137,.802,R.b(.441,.975),0xac9a5b,R)
   }
  }
  let u=cx+s*(E+30.232)*.5
  let q=new Frame(b,u,ledge,pi)
  basePanels(q,l,30.232-E,0,top)
  podiumRail(q.sub(0,0,0,top),l,30.232-E)
 }
}
// Forest Avenue wing. The surfaces step back behind full-height fins.
// The 2025 move to Sherman means the building no longer has a police
// lobby. Keep the old stair and canopy with the public street number.
const roof=9.27,lowerWing=30.253,upperWing=24.379,frontZ=263.036,backZ=244.933
function flyingFin(f,l){
 f.box(0,(roof+top)/2,0,.701,roof-top,2.113,ivory,M.LIMESTONE)
 let last=roof-.883
 for(let i=0;i<6;i++){
  f.box(0,last+i*.141,.261,.699+i*.241,.109,3.029+i*.433,white,M.LIMESTONE)
 }
}
function wingFacade(f,l,w,n,main=false){
 let width=w/n
 f.box(0,(roof+top)/2,-.914,w,roof-top,.726,wall,M.LIMESTONE)
 for(let j=0;j<n;j++){
  let q=f.sub(width*(j+.5-n/2),0)
  let c=main?0x455454:0x566457
  q.front(0,5.884,-.532,width+.014,5.319,c,M.GLASS)
  q.front(0,7.348,-.518,width+.008,.625,0x555755,M.METAL)
  if(l)q.box(0,6.175,-.493,width+.014,.064,.079,charcoal,M.METAL)
 }
 for(let j=0;j<=n;j++)fin(f.sub((j-n/2)*width,0),l,.644,top-.066,roof,.724,j===0||j===n)
 if(main){
  let a=f.sub(0,.022,0,top)
  a.box(0,1.19,.003,4.543,2.395,.036,0x403b36,M.METAL)
  for(let s of [-1,1])door(a,s*1.118,.084,2.108,2.334,alloy,l,'',true,23,false,.119)
  sign(a,0,2.648,.132,1.422,.328,'275',white,'Sans',548,11)
 }
}
function wing(b,l,g){
 let a=new Frame(b,cx,0)
 if(g){
  g.rect(a,0,(backZ+frontZ)/2,upperWing*2+.743,frontZ-backZ+.654)
  for(let s of [-1,1]){
   let x=cx+s*lowerWing
   g.wall(x,crossing+sideWidth/2,x,wingZ,.104)
   g.wall(x,wingZ,cx+s*stairWidth/2,wingZ,.105)
   for(let z of [249.224,259.773])g.rect(a,s*27.651,z,5.251,.727)
   g.rect(a,19.352*s,265.028,.741,4.417)
  }
  return
 }
 let depth=wingZ-ledge,mid=(wingZ+ledge)/2
 a.box(0,top/2-.042,mid,lowerWing*2-.243,top+.062,depth-.116,wall,M.LIMESTONE)
 a.box(0,top-.052,mid,lowerWing*2,.109,depth,stone,M.TERRAZZO,31)
 let q=a.sub(0,wingZ)
 basePanels(q,l,lowerWing*2,29,top+.062)
 // Upper terrace and the deeply shaded border between columns.
 a.box(0,5.372,(backZ+frontZ)/2,2*upperWing-1.292,5.227,frontZ-backZ-1.213,stone,M.LIMESTONE)
 a.box(0,roof-.187,mid+.967,2*lowerWing+1.293,.418,depth+1.927,white,M.LIMESTONE)
 a.box(0,roof-.481,mid+.467,2*upperWing+1.542,.413,depth-4.789,ivory,M.LIMESTONE)
 a.box(0,roof+.106,(backZ+frontZ)*.5,2*upperWing+.57,.352,frontZ-backZ+.353,0xbcb3a6,M.CONCRETE)
 wingFacade(a.sub(0,frontZ),l,upperWing*2,21,true)
 wingFacade(a.sub(0,backZ,pi),l,upperWing*2,21)
 for(let s of [-1,1]){
  let north=crossing+sideWidth/2
  let f=a.sub(s*lowerWing,(north+wingZ)/2,-s*pi/2)
  basePanels(f,l,wingZ-north,10,top+.018)
  podiumRail(f.sub(0,0,0,top),l,wingZ-north)
  let w=lowerWing-stairWidth/2
  podiumRail(q.sub(s*(lowerWing-w/2),0,0,top),l,w)
  wingFacade(a.sub(s*upperWing,(backZ+frontZ)/2,-s*pi/2),l,frontZ-backZ,8)
  for(let z of [249.224,259.773]){
   let v=a.sub(s*27.651,z,-s*pi/2)
   v.box(0,roof+.203,-1.26,.723,.775,8.215,white,M.LIMESTONE)
   v.box(0,5.849,0,.715,5.582,5.252,ivory,M.LIMESTONE)
   flyingFin(v.sub(0,1.413),l)
  }
  let wing=a.sub(19.352*s,265.028)
  wing.box(0,roof+.14,-10.968,.742,.679,30.101,white,M.LIMESTONE)
  wing.box(0,5.918,0,.731,5.773,4.423,ivory,M.LIMESTONE)
  flyingFin(wing.sub(0,1.763),l)
  q.box(s*(stairWidth/2+.08),2.704,6.517,.313,4.997,.32,0x494847,M.METAL)
 }
 let fascia=q.sub(0,6.515)
 fascia.box(0,5.102,0,7.467,.395,.372,0x57554d,M.METAL)
 sign(fascia,0,5.786,.105,1.673,.816,'275',austen,'Sans',564,7)
}
export function civic(b,r,l){
 kingPlaza(b,l)
 tower(b,l)
 connector(b,l)
 skirt(b,l)
 wing(b,l)
 sideFlights(b,l)
}
export function civicWalls(g){
 let a=new Frame(null,cx,0)
 g.rect(a,0,face+W/2,W+.112,W+.101)
 g.rect(a,0,(face+W+backZ)/2,19.021,backZ-face-W)
 for(let s of [-1,1])g.disc(cx+s*3.088,face-1.838,.068)
 kingPlaza(null,0,g)
 skirt(null,0,g)
 wing(null,0,g)
 sideFlights(null,0,g)
 return true
}

