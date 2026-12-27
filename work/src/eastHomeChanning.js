// Channing House. 3DEP picks up the balcony faces individually and gives
// an unusually clear section, including the short penthouse and curved core.
// Each wing turns 15 degrees. Coordinates are local metres.
import {Frame,segment} from './mesh.js'
import {M,pi,cos,sin,round,ceil,rng,tint} from './palette.js'
import {entry,glazing,room} from './display.js'
import {bench} from './props.js'
import {sign} from './atlas.js'
import {side,grille,ceilingLamp} from './eastMasonry.js'
import {pair,skin,border} from './eastHomeParts.js'
import {slider,cooler,rail} from './eastHomeModern.js'
import {pots,bush,tuft} from './garden.js'
import {websterCourt} from './eastHomeParking.js'
const h=pi*.5,a=pi/12
const cream=0xefe6d3,stone=0xddd2bd,trim=0xf2ecdf,soffit=0x577361
const clay=0xb36a3e,terracotta=0xb66b41,bronze=0x584336
const steel=0x544f42,pale=0xb4bab2,iron=0x43423d,sand=0xbdb29e,leaf=0x6b793d
const roof=32.867
const floors=[5.112,8.464,11.374,14.281,17.176,20.081,22.987,25.872,28.768,31.687]
function volume(b,p,B,T,c,m=M.STUCCO,cap=c,omit=[]){
 const k=p.length
 for(let i=0;i<k;i+=2){
  if(omit.includes(i>>1))continue
  let s=segment(b,p[i],p[i+1],p[(i+2)%k],p[(i+3)%k])
  s.front(0,(B+T)*.5,0,s.len,T-B,c,m)
 }
 b.poly([p],T,cap,M.CONCRETE)
}
function ribbon(q,l,w,n,seed){
 // Frame origin on an outer line of posts. Glazing sits 1.7 m behind them.
 const R=rng(seed),step=w/n
 const inner=1.774
 q.box(0,18.416,-inner-.104,w,26.774,.185,clay,M.STUCCO)
 for(let k=0;k<floors.length;k++){
  const y=floors[k],rise=floors[k+1]-y,top=k===floors.length-1
  q.box(0,y-.129,-.762,w+.066,.24,2.166,k?cream:stone,M.CONCRETE,31)
  q.box(0,y-.247,-.783,w+.075,.073,2.191,soffit,M.PLA,33)
  q.box(0,y-.046,.333,w+.058,.074,.061,trim,M.METAL,17)
  if(top)continue
  // A pale narrow rail, sometimes screened in tan. Handrail breaks stop
  // at the column faces. The dark underside remains visible from below.
  q.box(0,y+.967,.126,w,.065,.085,trim,M.METAL,49)
  if(l)q.box(0,y+.118,.138,w,.055,.073,trim,M.METAL,49)
  for(let j=0;j<n;j++){
   const x=(j+.5-n*.5)*step,seed0=seed+113*k+23*j
   const C=tint(0x94a29c,R.b(.871,1.078)),y1=y+.138,y2=y+rise-.721
   const drapes=R(),screen=seed0%11<2
   let width=step-.366,H=y2-y1
   q.front(x,(y1+y2)/2,-1.738,width,H,C,M.WINDOW,[0,0,1,1])
   if(!l){
    q.front(x,y+.533,.153,width,.808,screen?0xc2ac90:0xb0ac94,M.FENCE)
    continue
   }
   if(drapes>.632){
    const p=drapes>.861?.641:.243
    q.front(x-width*(.5-.5*p),y1+.495*H,-1.718,p*width,H*.976,tint(0xc5bb9e,.858+.14*drapes),M.BLINDS)
   }
   for(let v of [y1,y2-.313,y2])q.front(x,v,-1.689,width+.066,.049,trim,M.PLA)
   for(let i of [-.51,-.246,.119,.51])q.front(x+i*width,(y1+y2)*.5,-1.677,.049,H+.048,trim,M.PLA)
   // Square frosted dividers at the apartment lines.
   if((j%2===0||j===n-1)&&l===2){
    let s=q.sub(x-.476*step,-.857,h)
    s.front(0,y+1.274,0,1.753,2.391,0xc8ad73,M.BLINDS)
    for(let v of [.108,.84,1.685,2.454])s.front(0,y+v,.019,1.804,.061,bronze)
    for(let v of [-.876,-.295,.295,.876])s.front(v,y+1.277,.022,.073,2.379,bronze)
   }
   if(screen)q.front(x,y+.542,.089,step-.117,.806,0xc2ab88,M.CLAP)
   if(l===2){
    let m=round(step/.166)
    for(let i=0;i<m;i++)q.front(x+((i+.5)/m-.5)*step,y+.54,.164,.033,.826,cream,M.METAL)
    if(seed0%19===0){
     q.box(x+.691,y+.354,-.256,.767,.588,.417,0xc9af8b,M.STONE)
     q.ball(x+.677,y+.841,-.257,.455,tint(leaf,.858+R()*.282),M.MOSS,.374,.294,6)
    }
   }else if(!screen)q.front(x,y+.521,.102,step-.134,.791,0xb6b094,M.FENCE)
  }
 }
 // The narrow white structural uprights run continuously past each slab.
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w,pairing=j%3===1
  q.box(x,18.535,.151,pairing?.253:.146,26.671,.18,cream,M.CONCRETE)
  if(l)q.box(x+.071,18.535,.254,.059,26.643,.071,trim,M.METAL)
 }
 q.box(0,32.297,-1.488,w+.022,1.139,.281,cream,M.STUCCO)
 q.box(0,32.904,-1.487,w+.105,.095,.393,trim,M.METAL)
 q.box(0,32.681,-.034,w,.049,.102,steel,M.METAL)
 if(l)for(let j=0;j<=2*n;j++)q.box(w*(j/(2*n)-.5),32.194,-.031,.039,1.021,.046,pale,M.METAL)
}
function endWall(f,l,north){
 const u=north?-.737:-.244
 const q=f.sub(u,north?2.387:1.734,north?pi:0)
 // Tall unbroken fins at the ends of both wings, offset from their
 // narrow returns and the last corner light.
 const c=0xebdfc5,shade=0xd2c3a5
 q.box(0,18.978,-1.697,14.288,27.773,3.395,c,M.STUCCO)
 q.box(0,34.313,-1.636,14.341,2.977,3.277,0xe7d7bd,M.STUCCO)
 q.box(0,35.844,-1.626,14.51,.133,3.427,cream,M.METAL)
 q.box(0,31.854,.042,14.543,.213,.211,trim,M.STUCCO)
 q.box(0,5.022,.096,14.642,.227,.26,stone,M.STUCCO)
 for(let s of pair)q.box(7.114*s,20.377,.076,.261,30.564,.237,cream,M.STUCCO)
 for(let x of [-4.728,.127,4.798]){
  q.front(x,18.514,.011,.029,26.149,shade,M.STUCCO)
  if(l)q.box(x,18.553,.075,.056,26.201,.232,0xd2c7b4,M.CONCRETE,29)
 }
 if(l){
  for(let y of floors.slice(1,-1))q.front(0,y,.014,14.136,.025,0xc5b7a2,M.STUCCO)
  q.box(0,34.064,.042,13.967,.043,.147,shade,M.METAL)
  q.box(0,35.321,.027,14.23,.051,.177,shade,M.METAL)
 }
 for(let s of pair){
  let x=s*8.338
  let offset=north?(s>0?.109:2.638):(s>0?5.856:3.523)
  q.box(x,18.61,-offset-1.661,2.366,26.437,3.397,clay,M.STUCCO)
  q.box(x+s*1.161,18.641,-offset+.201,.211,26.136,.309,cream,M.STUCCO)
  for(let j=0;j<9;j++){
   let y=floors[j]+.041
   q.front(x,y+1.217,-offset+.056,1.756,2.108,0x8a9791,M.WINDOW,[0,0,1,1])
   q.box(x,y-.134,-offset+.195,2.475,.177,.643,stone,M.CONCRETE)
   q.box(x,y+.981,-offset+.441,2.264,.056,.063,trim,M.METAL)
   if(l>1)for(let i=-6;i<=6;i++)q.front(x+i*.161,y+.505,-offset+.452,.029,.949,cream)
  }
 }
}
function upperWing(f,l,north){
 const near=north?5.109:-41.638,far=north?42.667:-1.703
 const d=far-near,W=18.313,c=(near+far)*.5
 skin(f,-.362,c,W,d,4.886,roof,terracotta,M.STUCCO)
 f.flat(-.368,32.916,c,W+.462,d+.166,0xdfd9ca,M.AGGREGATE)
 const east=f.sub(north?10.716:10.828,north?24.28:-23.941,-h)
 const west=f.sub(north?-11.599:-11.347,north?20.791:-20.324,h)
 ribbon(east,l,north?38.403:39.871,10,north?851:852)
 ribbon(west,l,north?36.791:37.323,10,north?853:854)
 endWall(f,l,north)
 // White maintenance curb and the service extension on the roof.
 const d0=north?40.977:-39.711
 f.box(-.239,34.331,d0,16.77,2.777,4.661,0xe0d7c8,M.STUCCO)
 f.box(-.239,35.831,d0,16.926,.274,4.797,0xeee8de,M.METAL)
}

function core(b,l){
 const f=new Frame(b)
 // The two arcs through the center are not concentric. The back
 // elevation has a short straight stretch facing the planted terraces.
 const east=[[651.871,505.269],[653.057,500.985],[653.866,496.427],[654.183,491.818],[653.828,487.285],[652.891,482.739],[651.553,480.071]]
 const west=[[628.996,475.702],[629.582,480.09],[629.671,485.655],[629.681,491.962],[629.652,498.626],[629.497,503.94],[629.034,508.325]]
 const p=[]
 for(const [u,v] of [...east,...west])p.push(u+(u<640?2.016:-2.12),v)
 volume(b,p,4.922,32.844,terracotta,M.STUCCO,0xddd7c7)
 for(const [i,pts] of [east,west].entries())for(let j=1;j<pts.length;j++){
  const q=segment(b,...pts[j-1],...pts[j])
  ribbon(q,l,q.len+.114,j===3||j===4?2:1,882+i*6+j)
 }
 // Top of the mechanical floor, then the taller T-shaped enclosure.
 const cap=[630.277,480.111,632.715,491.815,630.247,505.346,647.837,509.832,650.841,498.399,651.617,492.971,651.151,487.619,648.41,475.086]
 volume(b,cap,32.611,35.818,0xe2d8c7,M.STUCCO,0xb4ad98)
 volume(b,[630.294,480.234,632.846,492.031,630.175,505.184,638.779,507.206,641.115,498.19,648.491,498.017,649.358,491.881,648.312,486.845,641.074,486.919,639.115,478.143],35.769,41.432,0xdccab3,M.STUCCO,0xd0cabb)
 for(let i=0;i<cap.length;i+=2){
  const q=segment(b,cap[i],cap[i+1],cap[(i+2)%cap.length],cap[(i+3)%cap.length])
  q.box(0,35.802,0,q.len+.111,.195,.189,cream,M.METAL,31)
  if(l&&q.len>5.9)grille(q,0,34.463,.055,q.len*.631,1.274,0xa19e90,1)
 }
 for(let z of [489.9,494.139]){
  cooler(f.sub(645.148,z,h,41.44),l,3.806,3.878,.776)
  f.pole(645.15,z,42.206,.577,1.183,0xb8afa3,M.METAL,1.238,13)
  f.pole(645.15,z,42.788,.018,1.111,0x64645f,M.PLA,1.112,13)
 }
 if(!l)return
 for(let s of pair){
  const q=f.sub(635.147,491.832+12.445*s,s>0?a:pi-a,41.429)
  q.box(0,.107,0,8.941,.238,.186,trim,M.METAL,31)
  for(let j=0;j<3;j++){
   let u=-2.775+j*2.771
   q.pole(u,.046,.091,1.027,.041,steel,M.METAL,.054,7)
   q.box(u,.873,.201,.424,.959,.123,pale,M.METAL,31)
  }
 }
}
function trellis(q,l){
 const r=1.182,iron=0x343735
 for(let i=0;i<=3;i++){
  const z=(i-1.5)*1.295
  for(let s of pair){
   q.pole(r*s,z,.01,2.058,.045,iron,M.METAL,.044,7)
   q.ball(r*s,2.061,z,.093,iron,M.METAL,.126,.091,7)
  }
  let p=[r,1.987,z]
  for(let j=1;j<=10;j++){
   let a=j*pi/10,k=[r*cos(a),1.987+.882*sin(a),z]
   q.pipe(p,k,.031,iron,M.METAL,.031,6,false)
   p=k
  }
 }
 for(let s of pair)q.box(s*r,1.986,0,.048,.059,4.231,iron,M.METAL)
 if(l)bench(q.sub(-.793,0,-h,-.081),1.944,l,0x8f7046,iron)
}
function terrace(q,l,w){
 // Outer rail and urns on the green roof, above the colonnade.
 const r=rng(q.x*6.863)
 q.flat(0,.011,0,w,7.36,0x829356,M.GRASS)
 q.flat(0,.016,.118,w,2.386,0xd8cbb4,M.CONCRETE)
 for(let s of pair){
  q.box(w*.5*s,.04,0,.164,.17,7.576,trim,M.CONCRETE)
  rail(q.sub(w*.5*s,0,h),0,7.423,.113,1.037,steel)
 }
 q.box(0,.089,3.648,w,.168,.196,stone,M.CONCRETE)
 rail(q.sub(0,3.641),l,w,.176,1.061,iron)
 if(!l)return
 trellis(q.sub(w*.061,.087,h),l)
 for(let i=0;i<18;i++){
  let x=(i/17-.5)*(w-1.465),z=(i%3===2?-1:1)*r.b(2.008,2.985)
  let H=r.b(.451,.734),d=H*.56
  q.pole(x,z,.014,H,d*.713,cream,M.STUCCO,d,8)
  q.pole(x,z,H-.056,.086,d*1.034,trim,M.STUCCO,d*1.059,8)
  bush(q,x,H-.021,z,d*1.313,r.b(.471,.976),tint(leaf,r.b(.68,1.245)),r,1,r()>.49?0xdbbc80:0)
 }
}
function roofGarden(b,l){
 const f=new Frame(b)
 const p=[606.681,480.54,604.592,482.711,604.464,502.103,606.269,503.665,611.129,503.889,618.53,505.84,630.743,506.102,631.499,478.49,618.98,478.664,613.365,480.434]
 volume(b,p,4.834,8.226,0xe1d1b8,M.STUCCO,0xb6bd95)
 for(let i of [0,1,2,3,4,5,7,8,9]){
  let q=segment(b,p[2*i],p[2*i+1],p[(2*i+2)%p.length],p[(2*i+3)%p.length])
  q.box(0,8.262,.006,q.len+.195,.346,.285,cream,M.STUCCO)
  if(q.len>4)slider(q,l,0,6.505,.043,q.len-.628,1.883,ceil(q.len/2.084),pale,0,0x889993)
 }
 const path=[625.863,479.023,625.192,482.113,622.034,486.964,621.083,491.136,620.546,495.34,621.692,497.801,626.571,498.269,628.853,499.832,628.561,505.787,630.527,505.651,630.633,499.117,627.643,496.631,622.689,496.23,622.395,492.221,623.513,487.357,626.306,483.454,627.625,479.021]
 b.poly([path],8.246,0xd8c9ae,M.CONCRETE)
 // Both ends have narrower elevated paths beside the balconies.
 terrace(f.sub(620.227,467.631,h-a,4.927),l,19.833)
 terrace(f.sub(620.163,516.146,h+a,4.927),l,19.558)
}
function lobby(q,l){
 // A concave three-part airlock just inside the curved canopy.
 room(q,13.841,4.065,6.673,0xad8861,0xb38d61,0xe4cfac,.172)
 q.front(0,2.16,-6.58,8.213,3.357,0x515047,M.WINDOW,[0,0,1,1])
 q.box(0,3.894,-.371,13.8,.419,.932,stone,M.STUCCO)
 entry(q,0,.041,2.424,3.671,0xbdb7a6,l,'',true,2.742,.177)
 for(let s of pair){
  glazing(q,4.021*s,5.623,.168,3.684,3,pale,l,.033,2.736,.076,.39)
  q.box(6.744*s,2.086,-.174,.197,3.922,.619,cream,M.CONCRETE)
  q.box(2.813*s,1.153,-4.26,2.271,.917,.863,0x845a38,M.PLANK,31)
  q.box(2.813*s,1.663,-4.26,2.332,.082,.923,0xb7a487,M.STONE,31)
  q.box(2.583*s,2.097,-3.195,.165,3.89,.342,0xdfceb6,M.STUCCO)
  if(l){
   for(let x of [.641,2.389,4.386])ceilingLamp(q,x*s,3.976,-2.619,.539,.312)
   pots(q,2.686*s,-.652,rng(859+s),l,1.403)
   q.front(1.758*s,1.305,.101,.534,.165,0xe3dfcc)
   q.front(1.758*s,1.301,.106,.407,.047,0x3c5868)
  }
 }
 q.front(0,3.289,-1.746,3.774,.444,0xffd690,M.GLOW)
 q.box(0,3.295,-1.841,3.909,.592,.154,bronze,M.PLANK)
}
// An elliptical cast-in-place brow. The soffit is visible from street
// level, as are the flared double capitals on the round columns.
function canopy(q,l){
 const n=l?44:24,pts=[]
 for(let i=0;i<n;i++)pts.push([6.413*cos(i*2*pi/n),.613-3.526*sin(i*2*pi/n)])
 for(let i=0;i<n;i++){
  const [x,z]=pts[i],[X,Z]=pts[(i+1)%n]
  const p=(x,y,z)=>q.p(x,y,z)
  q.b.quad(p(x,4.091,z),p(X,4.091,Z),p(X,4.918,Z),p(x,4.918,z),cream,M.STUCCO)
  q.b.tri(p(0,4.091,.613),p(X,4.091,Z),p(x,4.091,z),0xd1baa4,M.STUCCO,[0,-1,0])
  q.b.tri(p(0,4.918,.613),p(x,4.918,z),p(X,4.918,Z),stone,M.CONCRETE,[0,1,0])
  if(l)q.beam([x,4.111,z],[X,4.111,Z],.055,.077,trim,M.METAL)
 }
 q.box(0,.153,1.789,13.525,.074,4.336,0xb49b85,M.TRAVERTINE,31)
 q.box(0,.167,3.94,13.554,.091,.184,0xb3a693,M.CONCRETE,31)
 for(let s of pair){
  for(let [u,z,r] of [[3.583,2.388,.272],[2.524,.315,.201]]){
   let x=u*s
   q.pole(x,z,.157,3.284,r,trim,M.STUCCO,r*.894,l?14:9)
   q.pole(x,z,3.426,.364,r*.894,cream,M.STUCCO,r*2.896,13)
   q.pole(x,z,3.79,.057,r*2.957,stone,M.STONE,r*2.963,13)
   q.pole(x,z,3.855,.217,r*2.441,trim,M.STUCCO,r*4.015,13)
   q.pole(x,z,4.049,.071,r*4.074,trim,M.STONE,r*4.107,13)
   if(l)q.pole(x,z,.154,.146,r*1.056,stone,M.TRAVERTINE,r*1.05,13)
  }
  let x=5.578*s,z=2.897,R=rng(875+s)
  q.box(x,.544,z,2.726,.736,.872,0xbda290,M.AGGREGATE,31)
  q.box(x,.925,z,2.849,.091,.957,0xcebaab,M.STONE,31)
  q.flat(x,.978,z,2.637,.826,0x714b34,M.SOIL)
  if(l)for(let i=-2;i<=2;i++)bush(q,x+.492*i,.944,z,.379,R.b(.366,.641),R.pick([leaf,0x5b7844,0x677a41]),R,l,i%2?0xffe5b6:0)
 }
 // The small blue two-line address stands at the curb, offset from
 // the actual doors so one can walk through on either side.
 const v=q.sub(-.426,3.975)
 v.box(0,.558,0,2.397,.744,.437,trim,M.CONCRETE,31)
 v.box(0,.971,0,2.359,.117,.422,trim,M.CONCRETE,31)
 for(let s of pair)v.pole(1.178*s,0,.185,.818,.185,trim,M.CONCRETE,.199,10)
 sign(v,.401,.785,.228,.828,.283,'850',0x365674,'Sans',760,2)
 sign(v,.429,.451,.228,1.289,.215,'Webster St.',0x345977,'Sans',743,1)
 if(l)for(let x of [-1.173,1.173])v.pole(x,0,1.011,.042,.136,0xfaf5e0,M.STONE,.117,9)
}
function podium(b,r,l){
 volume(b,r[4],.066,4.916,0xe4dac7,M.STUCCO,0xb7ac94,[22,23])
 for(let i=0;i<r[4].length/2;i++){
  if(i===22||i===23)continue
  const q=side(b,r,i),w=q.len
  if(w<.607)continue
  q.box(w*.5,4.499,.089,w+.244,.907,.334,cream,M.CONCRETE,29)
  q.box(w*.5,4.976,.139,w+.313,.091,.372,trim,M.METAL,29)
  q.box(w*.5,3.999,.077,w+.221,.086,.253,0x656052,M.METAL,29)
  if(w<3.46)continue
  const big=i===21||i===24,step=w/ceil(w/(big?4.171:3.673)),n=round(w/step)
  const R=rng(i+8510)
  for(let j=0;j<n;j++){
   const x=(j+.5)*step,shut=R()>.655
   slider(q,l,x,big?2.059:2.241,.039,step-.228,big?3.474:2.601,big?3:2,pale,shut?.95:0,big?0x819393:0x97a09a)
   q.box(x-step*.5,2.098,.109,.214,3.811,.224,cream,M.CONCRETE,29)
   if(l)q.box(x,3.199,.133,step-.201,.082,.075,pale,M.METAL,17)
  }
 }
 const q=new Frame(b,659.248,491.883,-h)
 q.box(0,4.502,-.109,14.776,.996,1.728,cream,M.STUCCO)
 lobby(q,l)
 canopy(q,l)
}
export function channingHouse(b,r,l,nav){
 websterCourt(b,l,nav)
 if(nav){
  const q=new Frame(null,659.248,491.883,-h)
  for(let s of pair){
   for(let [u,z,r] of [[3.583,2.388,.291],[2.524,.315,.216]]){
    let [x,,v]=q.p(u*s,0,z)
    nav.disc(x,v,r)
   }
   nav.rect(q,5.578*s,2.897,2.802,.918,.031)
  }
  nav.rect(q,-.426,3.975,2.651,.456,.028)
  nav.rect(q,0,-.245,13.733,.554,.032)
  return
 }
 podium(b,r,l)
 upperWing(new Frame(b,630.1,441,-a),l,true)
 upperWing(new Frame(b,630.1,544.7,a),l,false)
 core(b,l)
 roofGarden(b,l)
}

// The lower health care addition on Homer. The flat west strip tops out
// at 7.54 m. The longer pale standing-seam roof falls from 9.05 to
// 8.44 m, with the two boxes in the lidar returns rising through it.
const zinc=0xa4a28f,edge=0x8f8976,copper=0x81654e,warm=0xd8c6ab
function mono(f,l,w,d,y,slope){
 const Y=u=>y+slope*u
 for(let s of pair){
  const a=[-w/2,Y(-w/2),s*d/2],b=[w/2,Y(w/2),s*d/2]
  f.beam(a,b,.18,.197,edge,M.METAL)
  f.beam([a[0],a[1]-.103,a[2]],[b[0],b[1]-.103,b[2]],.055,.15,cream,M.METAL)
  f.box(s*w/2,Y(s*w/2),0,.196,.155,d,edge,M.METAL)
 }
 const p=(x,z)=>f.p(x,Y(x)+.031,z)
 f.b.quad(p(-w/2,d/2),p(w/2,d/2),p(w/2,-d/2),p(-w/2,-d/2),zinc,M.METAL)
 if(l)for(let i=1,n=round(d/.462);i<n;i++){
  let z=(i/n-.5)*d
  f.beam([-w/2,Y(-w/2)+.054,z],[w/2,Y(w/2)+.054,z],.053,.036,edge,M.METAL)
 }
}
function annexRoof(f,l){
 skin(f,589.932,451.941,21.411,29.981,7.112,8.21,warm,M.STUCCO)
 const g=f.sub(589.917,451.971)
 for(let s of pair){
  let z=15.016*s
  g.b.quad(g.p(-10.71,8.165,z),g.p(10.698,8.165,z),g.p(10.698,8.422,z),g.p(-10.71,9.029,z),warm,M.STUCCO)
  let u=10.658*s,t=s>0?8.476:9.016
  g.box(u,(t+8.071)/2,0,.122,t-8.071,30.048,warm,M.STUCCO)
 }
 mono(g,l,22.191,30.72,8.727,-.0268)
 for(let [x,z,w,d,y] of [[583.483,439.384,4.341,4.531,9.94],[585.788,462.697,5.58,4.191,9.809],[599.362,468.65,2.882,16.677,9.517]]){
  const q=f.sub(x,z)
  skin(q,0,0,w,d,7.301,y-.187,0xdbcdb7,M.STUCCO)
  mono(q,l,w+.282,d+.209,y,-.089)
  for(let s of pair){
   q.box(w*s/2,8.896,-d/2,.151,1.04,.192,trim,M.PLA)
   if(l)grille(q.sub(0,s*d/2,s===1?0:pi),0,y-.495,.018,w*.58,.373,edge,1)
  }
 }
 // Screen and compressor bank face the rear.
 for(let [x,z,W,D] of [[581.839,472.367,6.525,9.19],[590.763,474.576,10.864,3.932]]){
  for(let s of pair){
   f.box(x+W*s*.5,8.224,z,.153,1.504,D,0xb9b7a8,M.METAL)
   f.box(x,8.224,z+D*s*.5,W,1.504,.153,0xb9b7a8,M.METAL)
  }
 }
 for(let [x,z] of [[580.824,470.168],[583.59,470.261],[580.75,474.505],[583.311,474.412],[588.867,469.485],[591.394,474.792]]){
  cooler(f.sub(x,z,0,7.529),l,1.979,3.201,1.397)
 }
}
function annexLights(q,l,centers,seed){
 const R=rng(seed)
 for(let [x,w] of centers){
  let pale=0x9e9e93
  for(let k=0;k<2;k++){
   let y=k===0?1.948:5.716,H=k===0?1.776:1.884
   q.box(x,y,.039,w+.198,H+.172,.097,0xad977b,M.TRAVERTINE,29)
   slider(q,l,x,y,.102,w,H,w<1.03?1:w>2.191?3:2,copper,R()>.53?R.b(.18,.783):0,pale)
   q.box(x,y-H/2-.099,.184,w+.233,.111,.339,cream,M.TRAVERTINE,29)
   if(!l)continue
   for(let s of pair)q.box(x+w*.5*s,y,.188,.112,H+.129,.184,trim,M.STUCCO,29)
   q.box(x,y+H/2+.082,.158,w+.279,.135,.291,trim,M.STUCCO,29)
   q.box(x,y+.355,.194,w,.055,.097,copper,M.METAL,29)
   if(l>1)q.box(x,y+H/2+.304,.282,w+.424,.07,.664,zinc,M.METAL)
  }
 }
}
function westLights(q,l,w){
 const n=round(w/3.983),step=w/n,centers=[]
 for(let j=0;j<n;j++)centers.push([(j+.5)*step,step*.537])
 annexLights(q,l,centers,w)
 for(let x of [.124,w-.124])q.box(x,3.836,.037,.191,7.159,.182,trim,M.STUCCO,29)
 q.box(w/2,4.173,.219,w+.294,.344,.54,stone,M.STUCCO)
 q.box(w/2,4.37,.256,w+.345,.072,.662,edge,M.METAL)
}
function coveredWalk(f,l,nav){
 // North-south ambulance canopy in the side court.
 const q=f.sub(607.213,461.929)
 if(nav){
  for(let s of pair)for(let j=-2;j<=2;j++)nav.rect(q,2.253*s,3.714*j,.2,.2,.021)
  return
 }
 const tan=0xcebaa0
 q.box(0,.115,-2.734,6.418,.062,31.994,0xb8ab99,M.CONCRETE,31)
 q.box(0,4.152,0,4.947,.119,16.021,0x8e9c95,M.GLASS)
 for(let s of pair){
  q.box(2.436*s,4.164,0,.137,.259,16.061,tan,M.METAL)
  q.box(0,4.177,8.01*s,4.956,.245,.144,tan,M.METAL)
  for(let j=-2;j<=2;j++){
   q.box(2.253*s,2.142,3.714*j,.205,3.982,.202,cream,M.CONCRETE,31)
   q.box(2.253*s,.347,3.714*j,.286,.452,.313,sand,M.AGGREGATE,31)
  }
 }
 for(let j=-4;j<=4;j++){
  q.box(0,4.244,1.857*j,4.745,.162,.088,trim,M.METAL,31)
  if(l)q.box(0,4.001,1.857*j,4.762,.155,.078,tan,M.METAL,31)
 }
 q.box(0,4.242,0,.157,.22,15.923,tan,M.METAL,31)
 // Path from Homer and the skew return alongside the redwoods.
 f.flat(604.11,.148,441.113,2.673,20.226,0xb9ab93,M.CONCRETE)
 f.sub(607.702,447.861,.784).flat(0,.152,0,11.652,2.216,0xb9ab93,M.CONCRETE)
 f.sub(611.967,452.482,.341).flat(0,.151,0,9.874,2.163,0xb9ab93,M.CONCRETE)
 if(l){
  for(let x of [605.71,610.643])for(let z of [438.683,450.034,475.023]){
   f.pole(x,z,.151,.862,.082,steel,M.METAL,.086,8)
   f.pole(x,z,1.021,.111,.073,0xf1dec2,M.GLOW,.074,8)
   f.pole(x,z,1.131,.069,.087,steel,M.METAL,.073,8)
  }
  border(f.sub(612.116,464.653,h-a),l,16.174,2.489,.863,0x4d6c40,0xf3ded2,8598)
 }
}
export function healthWing(b,r,l,nav){
 const f=new Frame(b)
 coveredWalk(f,l,nav)
 if(nav){
  nav.rect(f,601.986,465.166,2.372,9.103,.067)
  return
 }
 // The city outline on the Homer face is the shade line, a little
 // more than a meter forward of the occupied wall in the point cloud.
 const p=r[4].slice()
 p[1]=436.792
 p[3]=436.713
 volume(b,p,.092,7.438,0xe6d7bd,M.STUCCO,0xd3cfc4)
 for(let i=0;i<p.length/2;i++){
  const q=side(b,[0,0,0,0,p],i)
  q.box(q.len*.5,7.415,.038,q.len+.172,.192,.228,trim,M.STUCCO)
  q.box(q.len*.5,7.561,.061,q.len+.213,.085,.26,zinc,M.METAL)
  q.box(q.len*.5,.451,.064,q.len+.174,.598,.178,sand,M.TRAVERTINE,29)
  if(i!==0&&q.len>5.018)westLights(q,l,q.len)
 }
 const q=new Frame(b,601.125,436.796,pi+.00263)
 const gates=0x766451
 q.box(14.792,4.146,.436,29.763,.276,1.158,cream,M.STUCCO)
 q.box(14.797,4.313,.521,29.821,.076,1.404,zinc,M.METAL)
 q.box(4.712,3.361,.041,9.169,.473,.248,0xd1ae85,M.STUCCO)
 q.box(24.897,3.361,.041,9.316,.471,.248,0xd1ae85,M.STUCCO)
 q.box(9.107,3.884,.054,.375,7.316,.31,cream,M.STUCCO,31)
 q.box(19.834,3.781,.066,.42,7.195,.348,cream,M.STUCCO,31)
 annexLights(q,l,[[2.366,2.345],[6.52,2.331],[11.602,2.134],[14.838,1.772],[17.834,2.184],[22.071,2.383],[26.314,2.548]],8767)
 q.box(17.83,4.235,.394,3.503,7.634,.785,0xc7986a,M.STUCCO,31)
 for(let s of pair)q.box(17.836+s*1.685,4.187,.818,.248,7.744,.266,cream,M.STUCCO,29)
 q.front(17.838,4.263,.807,2.931,6.982,0x82989b,M.WINDOW,[0,0,1,1])
 for(let i=-2;i<=2;i++)q.box(17.838+i*.684,4.263,.873,.079,7.098,.108,gates,M.METAL,29)
 for(let v of [.79,2.414,3.184,4.329,5.775,7.143,7.746])q.box(17.838,v,.878,2.973,.073,.107,gates,M.METAL,29)
 q.box(17.838,8.086,.271,3.812,.278,2.388,cream,M.STUCCO)
 q.box(17.838,8.266,.361,3.946,.099,2.481,zinc,M.METAL)
 q.box(17.837,.537,.938,3.658,.886,.346,sand,M.TRAVERTINE,31)
 for(let x of [.199,8.872,16.101,19.615,29.214]){
  q.box(x,3.815,.185,.085,7.112,.118,edge,M.METAL)
  if(l)for(let y of [.678,2.14,4.659,6.657])q.box(x,y,.229,.139,.039,.093,gates,M.METAL)
 }
 annexRoof(f,l)
 // The east face has a projecting vestibule where it meets the covered walk.
 const t=new Frame(b,603.012,465.166,-h)
 t.box(0,2.121,-1.137,9.111,4.016,2.331,cream,M.STUCCO)
 t.box(0,4.233,-1.11,9.491,.193,2.897,zinc,M.METAL)
 t.front(0,1.914,.068,8.671,3.446,0x93a69f,M.WINDOW,[0,0,1,1])
 entry(t,0,.139,2.272,3.576,pale,l,'')
 for(let s of pair)glazing(t,s*2.815,3.13,.236,3.577,2,pale,l,.131,2.549)
 t.flat(0,.149,1.573,10.218,4.517,0xb8ab99,M.CONCRETE)
 if(!l)return
 border(q.sub(24.43,2.394),l,9.77,2.391,1.31,0x455e3a,0xf5cab4,8535)
 border(q.sub(14.487,2.724),l,8.247,1.84,.65,0x546c3d,0xffde83,8536)
 border(q.sub(5.688,2.318),l,9.24,2.674,.998,0x425d36,0,8537)
 for(let [x,z] of [[8.658,4.079],[12.334,3.19],[21.971,3.583],[29.073,3.643]]){
  let R=rng(x*9.741)
  for(let j=0;j<6;j++)tuft(q,x+R.b(-.811,.684),.109,z+R.b(-.345,.431),.647,R.b(.332,.648),R.pick([0x8c914a,0x718449,0x7e974a]),R)
 }
}

