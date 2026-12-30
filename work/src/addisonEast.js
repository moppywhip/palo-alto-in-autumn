// The shallow roofs at Ramona and the two streetside gables nearer
// Bryant have very different openings even where the setbacks agree.
import {M,pi,round} from './palette.js'
import {dividedLight as light,wood,squarePost,doorLight,oriel} from './porchFrame.js'
import {wall} from './roof.js'
import {skirt,pediment} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {bush,pots,tuft,gardenTree} from './garden.js'
import {cedarFence} from './lincolnDetails.js'
import {agave} from './straps.js'
const chalk=0xe9e7dc,putty=0xa59479,cream=0xebe4cb,iron=0x353932
const sand=0xcabb96,pine=0x334843,umber=0x673f2d

export const addisonEast={
 50517:{color:0xbfb49d,side:M.CLAP,trim:chalk,shingles:0xaca9a1,base:.591,ceiling:2.802,
  inset:[-2.64,.708,1.741],step:[-.813,1.556,3,.317],fit:recessRidge,sideLights:{9:[-.251,1.87,1.367,1.512,1,3,chalk]},detail:slope},
 50518:{color:0xe2ded0,side:M.STUCCO,trim:pine,shingles:0x605954,base:.821,ceiling:3.273,
  inset:[1.119,2.765,1.121],step:[1.958,1.573,4,.313],walk:0xab6950,walkMaterial:M.BRICKWALK,
  fit:recessRidge,treads:0x8b4833,stepMaterial:M.BRICK,panes:-3,sideLights:{2:[-.142,2.079,3.171,1.413,3,-3,pine]},detail:pair},
 50547:{color:sand,side:M.CLAP,trim:chalk,shingles:0x876e60,base:.673,ceiling:2.968,
  inset:[-5.565,-3.213,1.522],step:[-4.388,1.266,3,.326],rail:'wood',railColor:chalk,
  walk:0x9a5945,walkMaterial:M.BRICKWALK,detail:turned},
}

// The roof fit includes the yardside return. At the two short front
// gables the high ridge stops at the wall behind the porch. Trim the
// extension along the survey axis and close the exposed end in detail().
function recessRidge(row){
 const [cx,cz,points,planes,heights,edge]=row[10],p=points.slice()
 const h=heights.slice()
 if(row[0]===50517){
  for(let i of [0,1,15,21])p[i*3]-=1912
  h[7]=[2922]
  h[8]=[2922,97001,2922]
 }else{
  for(let i of [3,4,6])p[i*3+1]-=1156
  h[0]=[3327]
  h[1]=[3327,97603,3327]
 }
 return [cx,cz,p,planes,h,edge]
}

// At Emerson the steps at the end of the drive are tight against the
// enclosed projecting room. Two high lights face into the entry.
export const westEnd={
 51631:{color:0xe4d6bb,side:M.CLAP,trim:0x864733,shingles:0x6a6763,base:.873,ceiling:3.511,lap:.189,
  inset:[-1.477,1.955,1.737],step:[-.401,1.889,5,.317],rail:'iron',railColor:iron,
  casing:0xe5d4ae,detail:sky}
}
function sky({f,left,rear},o,l,nav,r){
 if(nav)return
 doorLight(rear,-.274,o.base,0x653a31,umber,l,3)
 light(rear,1.071,2.572,1.145,.587,1,0,umber,l)
 light(left,.156,2.445,.798,.604,1,0,umber,l)
 light(rear,-1.146,2.264,.482,1.303,1,1,cream,l)
 oriel(f,o,l,-3.71,2.228,1.433,1.967,3.708,.683,2,1,cream)
 for(let x of [-1.436,1.929])squarePost(f,x,-.06,o.base,3.345,.157,o.trim,l)
 if(l){
  for(let i=-1;i<=1;i++){
   const q=f.sub(-.582+1.621*i,-3.422)
   const y=5.841
   for(let j of [-1,0,1]){
    let w=j===0?.812:.042
    q.beam([j*.424,y-.232,.423],[j*.424,y+.239,-.423],.077,w,j?iron:0x929b9d,j?M.METAL:M.GLASS)
   }
   for(let s of [-1,1])wood(q,0,y+s*.238,-s*.433,.889,.091,.088,iron)
  }
  f.flat(-3.924,.127,2.398,3.692,3.994,0xbca582,M.GRAVEL)
  f.flat(3.386,.128,2.296,5.637,4.293,0xbba37e,M.GRAVEL)
  for(let x of [-4.044,-2.47,1.883,4.679])bush(f,x,.144,1.409,.779,r.b(.611,1.321),r.pick([0x577c3b,0x596833,0x586441]),r,l)
  for(let i=0;i<14;i++)agave(f,l,r.b(1.447,5.646),.133,r.b(1.1,3.757),r.b(.213,.383),0x69876b,r)
 }
}

function gardenFence(f,a,b,z,l,nav){
 const w=b-a,q=f.sub((a+b)/2,z)
 if(nav){nav.rect(q,0,0,w,.113,.056);return}
 for(let y of [.338,1.064])wood(q,0,y,.016,w,.066,.13,chalk)
 if(!l){q.front(0,.687,0,w,.736,chalk,M.FENCE,[0,0,w*.5,1]);return}
 let n=round(w/.136)
 for(let j=0;j<n;j++)wood(q,w*((j+.5)/n-.5),.642,.041,.071,.827,.048,chalk)
 for(let j=0;j<=2;j++)squarePost(q,(j*.5-.5)*w,0,.142,1.136,.142,chalk,l)
 q.beam([-w/2,.324,-.038],[w/2,1.054,-.038],.105,.073,chalk,M.PLANK)
}

function slope({f,rear},o,l,nav,r){
 gardenFence(f,-5.143,-1.713,4.94,l,nav)
 gardenFence(f,.078,8.073,4.94,l,nav)
 if(nav)return
 doorLight(rear,-1.421,o.base,cream,cream,l,2)
 light(rear,-.041,1.892,1.021,1.263,1,3,chalk,l,.021,0x91302c)
 // A low cross gable intercepts the continuous long sloped roof.
 wall(f.sub(0,-1.914),[[-2.64,2.922],[2.123,4.048],[2.643,3.959]],2.85,o.color,o.side,null)
 pediment(f,-.128,2.886,.369,5.619,.733,2.753,cream,o.color,o.shingles,l)
 f.box(-.128,2.804,-.777,5.613,.143,2.683,cream,M.PLANK,46)
 wood(f,-.128,3.182,.512,.068,.641,.142,chalk)
 for(let x of [-2.519,.611]){
  squarePost(f,x,-.064,.598,2.825,.177,cream,l)
  f.beam([x,2.337,-.003],[x,2.793,.45],.066,.114,cream,M.PLANK)
 }
 wood(f,2.353,3.734,-1.841,1.054,.269,.087,chalk)
 f.front(2.353,3.743,-1.791,.976,.173,iron,M.IRON)
 if(l)for(let i=-1;i<=1;i++)wood(f,2.353+i*.249,3.743,-1.767,.024,.187,.037,chalk)
 wood(f,1.645,1.437,.122,1.922,.092,.372,cream)
 if(l){
  for(let x of [1.462,3.235,6.337,7.38])bush(f,x,.123,r.b(1.252,2.074),.761,r.b(.524,1.278),0x526e32,r,l)
  for(let x of [-3.139,.463,4.57])pots(f,x,1.079,r,l,.817,0xf7dead)
 }
}
function pair({f,rear},o,l,nav,r){
 if(nav)return
 light(f,-.847,2.114,2.957,1.477,3,-3,pine,l)
 doorLight(rear,1.936,o.base,0x593528,pine,l,3)
 for(let s of [-1,1]){
  let x=1.945+s*1.041
  f.box(x,.62,.939,.427,.979,1.483,o.color,M.STUCCO)
  f.box(x,1.162,.963,.452,.084,1.524,0xad6049,M.BRICKWALK)
  f.box(x,1.423,.295,.531,.955,.597,o.color,M.STUCCO)
  f.box(x,1.942,.295,.59,.096,.639,0x9a5542,M.BRICK)
  if(l)pots(f,x,.295,r,l,.788,0xdf776f,1.984)
 }
 // The twin projecting gables sit below the much taller continuous
 // ridge measured across the room behind them.
 wall(f.sub(0,-1.144),[[-2.773,3.443],[1.811,6.05],[2.769,5.507]],3.302,o.color,o.side,null)
 f.box(.536,3.218,-.559,7.18,.126,1.949,pine,M.PLANK,38)
 for(let [x,z,w,h,y] of [[-.313,.41,5.688,1.606,3.276],[4.815,-.742,4.28,1.32,3.171]]){
  const q=f.sub(x,z)
  pediment(q,0,y,0,w,h,2.758,pine,o.color,o.shingles,l,M.STUCCO)
  const depth=z>0?.431:.452
  for(let s of [-1,1])wood(q,s*(w*.5-.069),y-.052,-depth/2,.133,.114,depth,pine)
  if(l&&x<0){
   q.front(0,3.984,.013,.342,.557,iron)
   for(let j=-3;j<=3;j++)wood(q,0,3.974+j*.084,.045,.373,.046,.065,putty)
  }
 }
 f.front(1.811,5.214,-1.106,.352,.658,iron,M.IRON)
 if(l){
  for(let i=-4;i<=4;i++)wood(f,1.811,5.214+i*.071,-1.08,.367,.044,.087,putty)
  for(let x of [-3.152,.224,3.695,6.813])bush(f,x,.131,r.b(1.293,1.916),r.b(.547,.741),r.b(.78,1.45),0x6d883f,r,l,0xd8b1a4)
  for(let j=0;j<5;j++)tuft(f,-2.213+.619*j,.14,1.04,.783,.577,0x6c803b,r)
  gardenTree(f,3.627,1.311,3.479,1.585,0x619435,531,l)
  sconce(rear,1.358,2.504,.024,l)
 }
}
function turned({f,rear},o,l,nav,r){
 cedarFence(f.sub(7.317,-4.183,pi/2),8.146,1.586,l,nav)
 if(nav)return
 light(f,-.647,1.912,1.634,1.437,2,1,chalk,l)
 light(f,-.696,4.291,1.371,1.064,2,1,chalk,l)
 light(f,3.572,1.87,1.24,1.302,1,1,chalk,l)
 doorLight(rear,-4.362,o.base,0x7e2e19,cream,l,2)
 for(let s of [-1,1]){
  const x=-4.374+s*.992
  squarePost(f,x,-.031,o.base,2.816,.135,chalk,l)
  f.beam([x,2.508,.011],[x-s*.338,2.858,.011],.093,.126,chalk,M.PLANK)
  if(l)wood(f,x,1.104,.059,.206,.093,.195,chalk)
 }
 skirt(f,-4.566,2.744,2.587,.471,-1.88,1.889,o.shingles,chalk,l)
 if(l){
  downspout(f,5.362,.078,3.022,cream,l)
  const q=f.sub(0,2.146)
  pots(q,-5.261,-1.34,r,l,.815,0xde5742)
  for(let x of [-5.661,-2.709,-1.607,3.817])bush(q,x,.123,-.412,r.b(.664,.936),r.b(.738,1.335),0x658137,r,l,0xf1eacd)
  gardenTree(f,1.925,2.264,4.711,1.918,0xb55e20,117,l,0,true)
  for(let j=0;j<15;j++)tuft(q,-2.713+j*.444,.133,1.639,.764,r.b(.332,.861),0x73853d,r)
 }
}
