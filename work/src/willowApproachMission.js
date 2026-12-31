// 64 Willow Place. The main courtyard roof, pavilion, lantern tower
// and street wing have different bearings and distinct eave heights.
import {Frame} from './mesh.js'
import {M,pi,tint,rng,abs,hypot,min,max,round} from './palette.js'
import {bush,tuft,gardenTree} from './garden.js'
import {sign} from './atlas.js'
import {span,ring,square,pavement,facet,skirt,panes,officeDoors,planting} from './willowApproachCraft.js'
import {walls,heights,tiles,well,returns,caps} from './willowApproachRidges.js'
import {willowCourt} from './willowApproachAprons.js'
import {clearPlanted} from './willowApproachCanopy.js'
import {row} from './willowApproachParking.js'

const at=b=>new Frame(b,397,-795,-.183)
const tower=q=>q.sub(-14.19,17.43,-.575)
const arcade=q=>q.sub(-31.3,7.64,-.575)
const corner=q=>q.sub(-6.34,17.6,-.311)
const wall=0xdeb582,light=0xeccc99,shadow=0xaf835e,wood=0x704832,trim=0x593828
const tile=0xb07553,ridge=0xcd8960,edge=0x876247,metal=0x4f4439
const f=at(null),a=arcade(f),t=tower(f),c=corner(f)
const plaza=pavement(),drive=pavement()
const walk=0xd6ba92

// In the open courtyard the blade walls stop short of the overhanging roof.
// The tail of the pergola is a way through to the doors on the back wall.
plaza.put(f,[-26.23,7.881,-17.205,17.151,-9.501,14.76,-6.64,12.926,-6.64,4.61,
 -21.196,4.61,-21.196,-1.078,-25.82,-1.078],.166,walk,M.TRAVERTINE)
plaza.put(a,[-3.192,17.157,3.824,17.157,3.824,14.197,7.21,12.518,7.143,-2.707,-3.192,-2.707],.181,walk,M.AGGREGATE)
plaza.put(a,[-18.811,11.727,-15.89,15.263,-2.931,17.016,-2.931,1.102,-19.111,1.06],.153,0xb69a7e,M.TRAVERTINE)
plaza.put(a,[-.3,17.023,.58,26.72,2.951,29.348,6.153,30.021,6.405,29.296,3.806,26.2,3.821,17.023],.162,0xd0bea4)
plaza.put(a,[-13.2,14.83,-12.22,18.963,-11.59,24.66,-10.898,26.491,-8.442,26.943,-2.789,28.084,-3.199,23.132,-3.141,17.143,-3.13,15.25],.132,0x706968,M.ROAD)
plaza.put(a,[-18.267,14.907,-16.729,17.061,-12.189,19.246,-10.622,16.877,-10.332,14.94],.136,0x79716b,M.ROAD)
plaza.put(a,[-10.558,18.047,-4.112,18.047,-4.112,15.236,-10.558,15.236],.152,0xb39a80,M.BRICKWALK)
function prepare(data){
 willowCourt(data)
 clearPlanted(data,[...plaza.slabs.map(s=>s.points),ring(a,square(-6.126,21.479,15.926,11.312))])
}
const address=a.sub(-.98,23.844,-.033),backAddress=f.sub(40.657,-17.817,-1.746)
const columns=[-2.282,2.633],stations=[-2.27,2.264,6.68,11.188,15.457]

function bellRoof(q,l,half,eave,high){
 const k=(high-eave)/half
 for(let j=0;j<4;j++){
  const p=q.sub(0,0,j*pi/2)
  facet(p,[-half,half,half,half,0,0],(x,z)=>high-z*k,tile,M.TILE,.172,wood)
  p.front(0,eave-.086,half,half*2,.172,trim,M.PLANK)
  if(!l)continue
  p.pipe([0,high+.043,0],[half,eave+.043,half],.103,ridge,M.TILE,.086,7,false)
  p.box(0,eave-.151,half-.117,half*2-.468,.18,.185,wood,M.PLANK,45)
  p.box(0,eave-.065,half+.018,half*2,.06,.035,0x382c29,M.METAL,49)
  for(let i=-4;i<=4;i++){
   const x=i*(half-.884)/4
   p.beam([x,eave-.038,half-1.151],[x,eave-.237,half-.065],.159,.155,wood,M.PLANK)
  }
  // Curved lower edges on the last course of barrel tiles.
  if(l===2){
   const n=round(2*half/.232)
   for(let i=0;i<n;i++){
    const x=((i+.5)/n-.5)*(2*half-.061)
    p.pipe([x,eave+.062,half-.192],[x,eave-.014,half+.048],.073,
      i%3===1?0x9b603d:ridge,M.TILE,.082,5,'end')
   }
  }
 }
}

function lantern(q,l){
 const p=tower(q)
 p.box(0,3.784,0,6.824,7.51,6.806,0xeccda0,M.STUCCO,15)
 p.box(0,.202,0,6.902,.337,6.884,shadow,M.STUCCO,31)
 p.box(0,7.49,0,7.082,.146,7.056,light,M.STUCCO,63)
 p.box(0,8.196,0,6.23,1.337,6.23,trim,M.PLANK,15)
 p.box(0,8.899,0,6.992,.331,6.971,wood,M.PLANK)
 for(let a of [0,pi/2,pi,-pi/2]){
  const s=p.sub(0,0,a)
  for(let i of [-1,0,1]){
   panes(s.sub(0,3.115),i*2.025,8.144,1.713,1.154,1,l,wood)
  }
  for(let u of [-3.049,-1.016,1.016,3.049]){
   s.box(u,8.136,3.242,.284,1.361,.298,wood,M.PLANK,13)
   if(l){
    s.box(u,8.67,3.376,.341,.233,.285,trim,M.PLANK,61)
    s.box(u,7.681,3.353,.305,.157,.25,0x8c6246,M.PLANK,61)
   }
  }
 }
 const strip=p.sub(-3.412,0,pi/2)
 strip.box(-.757,4.956,.031,1.626,4.949,.133,light,M.STUCCO,61)
 strip.front(-.757,4.936,.114,1.43,4.817,0x556263,M.WINDOW)
 if(l){
  const r=rng(4286)
  for(let i=0;i<7;i++){
   const x=-.757+(i-3)*.199
   if(l===2)for(let j=0;j<24;j++){
    strip.front(x,4.942+(j-11.5)*.199,.129,.185,.183,r.pick([0x747b6e,0x7d897f,0x5c7274,0x9b9a84]),M.GLASS)
   }
   if(i!==6)strip.front(x+.0995,4.942,.14,.018,4.776,0xcdc0a8)
  }
  for(let j=1;j<24;j++)strip.front(-.757,4.942+(j-12)*.199,.145,1.412,.018,0xcdc0a8)
 }
 bellRoof(p,l,4.439,9.079,10.468)
}

function chimney(q,l,x,z,top,foot=9.216,w=1.934){
 q.box(x,(foot+top)/2,z,w,top-foot,w-.143,light,M.STUCCO,15)
 q.box(x,top+.019,z,w+.115,.167,w-.037,0xe4c396,M.STUCCO)
 const r=w*.13
 q.pole(x,z,top+.097,.539,r,0x9d5334,M.TILE,r*.887,9,'end')
 if(!l)return
 q.pole(x,z,top+.519,.059,r*.996,0xb77143,M.TILE,r*1.036,9,'end')
 for(const a of [0,pi/2,pi,-pi/2]){
  const s=q.sub(x,z,a)
  for(let j of [-1,0,1])for(let k of [0,1,2]){
   s.front(j*w*.136,top-.248-k*.135,w*.5-(a===0||a===pi?.061:-.011),w*.057,.051,0x624431)
  }
 }
}
function roof(q,l){
 for(let [a,b,c,p]of tiles)facet(q,p,(x,z)=>a*x+b*z+c,tile,M.TILE,.166,wood)
 q.b.poly([ring(q,well)],7.277,0xbdb39a,M.GRAVEL)
 for(let [x,z,y,X,Z,Y,h,H] of returns){
  // Different-height gables make real vertical plaster returns. The
  // continuous thin edges are dark fascia boards at the eaves.
  const broad=max(y-h,Y-H)>.247
  if(abs(y-h)<.001||abs(Y-H)<.001){
   if(abs(y-h)<.001)q.b.tri(q.p(x,y,z),q.p(X,H,Z),q.p(X,Y,Z),wall,M.STUCCO)
   else q.b.tri(q.p(x,h,z),q.p(X,Y,Z),q.p(x,y,z),wall,M.STUCCO)
  }else q.b.quad(q.p(x,h,z),q.p(X,H,Z),q.p(X,Y,Z),q.p(x,y,z),broad?wall:trim,broad?M.STUCCO:M.PLANK)
 }
 for(let [x,z] of [[-13.598,-4.221],[-7.811,-4.221],[14.397,.571],[20.031,.571]])chimney(q,l,x,z,10.798)
 if(!l)return
 for(let [x,y,z,X,Y,Z] of caps)q.pipe([x,y+.038,z],[X,Y+.038,Z],.081,ridge,M.TILE,.083,6,false)
 for(let [x,z,w,d,h]of [[4.495,-5.264,1.621,4.198,1.035],[6.344,1.137,1.727,5.655,1.35],[9.194,1.332,1.938,5.492,.936]]){
  q.box(x,7.254+h/2,z,w,h,d,0xbcb8ad,M.METAL,31)
  q.box(x,7.271+h,z,w-.203,.056,d-.21,0x6b7774,M.FLUTED_METAL,31)
  for(let s of [-1,1])q.pole(x,z+s*1.124,7.311+h,.058,.532,0x414d4c,M.METAL,.489,9,'end')
 }
}
function bay(q,x,w,n,l,shade,upper=true){
 const c=wall
 if(!upper){
  q.box(x,1.886,.061,w+.344,1.981,.126,shadow,M.STUCCO,49)
  const p=q.sub(x,.121)
  panes(p,0,1.913,w,1.68,n,l,0x955d36,shade,.082,.107)
  p.box(0,.994,.078,w+.367,.152,.243,light,M.STUCCO,61)
  return
 }
 panes(q,x,5.514,w,1.867,n,l,wood,shade,.176,.092)
 if(l){
  q.box(x,6.094,.198,w-.035,.061,.069,wood,M.PLANK,61)
  q.box(x,4.522,.092,w+.107,.143,.266,light,M.STUCCO,61)
 }
}
const sections=[
 // contour edge, upper lights, number of lower window groups, reveal
 [0,8,0,.637],[1,2,0,.32],[2,6,0,.52],[4,3,1,.84],[6,3,1,.37],[7,2,1,1],[8,4,2,.14],
 [9,7,0,.519],[10,8,0,.25],[11,3,0,.87],[13,4,1,.54],[15,1,0,.63],
 [16,7,2,.37],[17,3,1,.43],[18,9,3,.69],[19,2,0,.56],[20,0,0,0],[21,4,1,.36],
 [22,10,2,.61],[23,3,0,.27],[24,4,0,.66],[25,8,3,.417]
]
function faces(q,l){
 for(let [x,z,y,X,Z,Y]of heights){
  q.b.quad(q.p(x,.043,z),q.p(X,.043,Z),q.p(X,Y-.125,Z),q.p(x,y-.125,z),wall,M.STUCCO)
 }
 for(let [i,n,k,h]of sections){
  const j=(i*2+2)%walls.length
  const p=span(q,walls[j],walls[j+1],walls[i*2],walls[i*2+1]),w=p.len
  p.box(0,.249,.016,w-.17,.317,.092,shadow,M.STUCCO,29)
  p.box(0,4.355,.091,w-.487,.165,.205,light,M.STUCCO,61)
  if(n){
   const gap=w>7?1.203:.68
   if(i===22){
    bay(p,1.51,10.282,8,l,.53)
    for(let u of [-6.44,-5.109])bay(p,u,.854,1,l,.41)
   }else if(i===21){
    bay(p,1.819,4.621,4,l,.53)
   }else bay(p,0,w-gap,n,l,h)
  }
  if(k){
   const width=w/k
   for(let m=0;m<k;m++){
    const x=(m+.5-k/2)*width
    if(i===22&&m===1){officeDoors(p.sub(x,0),l,trim,2.263,.185,2.914);continue}
    const size=min(2.908,width-.95)
    bay(p,x,size,size>2.35?3:2,l,(i+m)%4===0?.454:0,false)
    if(l)p.box(x,3.347,.092,min(width-.322,size+1.173),.229,.241,light,M.STUCCO,61)
   }
  }
  if(l&&n){
   p.box(0,6.627,.239,w-.964,.199,.471,wood,M.PLANK,61)
   for(let m=1;m<n;m+=3){
    const x=(m/n-.5)*(w-.72)
    p.box(x,6.596,.403,.194,.269,.816,trim,M.PLANK,61)
    if(l===2)p.beam([x,6.19,.145],[x,6.587,.688],.091,.107,wood,M.PLANK)
   }
  }
 }
}

function annex(q,l,x,z,w,d){
 // Low garden galleries behind the return walls along Willow Road.
 const p=q.sub(x,z)
 p.box(0,1.717,0,w-.968,3.372,d-.901,wall,M.STUCCO,15)
 for(let a of [0,pi/2,pi,-pi/2]){
  const g=p.sub(0,0,a),W=a===0||a===pi?w:d,D=a===0||a===pi?d:w
  const k=min(w,d)*.5
  const plan=D<W?[-W/2,D/2,W/2,D/2,W/2-k,0,-W/2+k,0]:[-W/2,D/2,W/2,D/2,0,D/2-k]
  facet(g,plan,(u,v)=>3.406+.319*(D*.5-v),tile,M.TILE,.19,wood)
  g.front(0,3.309,D/2,W,.192,trim,M.PLANK)
  if(x===-12.775&&a!==pi||x===-17.535&&a!==pi/2||x===22.738&&(a===pi/2||a===0)||x===-23.863&&a===-pi/2)continue
  const n=max(1,round(W/4.328)),s=g.sub(0,D*.5-(a===0||a===pi?.4505:.484))
  for(let j=0;j<n;j++)bay(s,(j+.5-n/2)*(W-.731)/n,min(2.588,(W-1.579)/n),2,l,j===1?.25:0,false)
 }
}
const annexes=[[-12.775,-19.417,17.811,5.291],[-17.535,-15.814,7.495,6.609],[22.738,-12.281,10.851,9.449],[-23.863,2.753,6.774,8.613]]
function connection(q,l){
 const p=corner(q)
 p.box(0,3.232,0,11.91,6.412,6.236,wall,M.STUCCO,15)
 const w=6.684,d=4.242
 for(let s of [-1,1]){
  facet(p,[-w,0,w,0,w,d*s,-w,d*s],(u,v)=>8.022-.328*s*v,tile,M.TILE,.189,wood)
  const m=p.sub(0,0,s>0?0:pi)
  m.front(0,6.534,d,2*w,.193,trim,M.PLANK)
  m.b.tri(m.p(-w,6.583,d),m.p(-w,6.583,-d),m.p(-w,8.013,0),wall,M.STUCCO)
  const g=m.sub(0,3.118)
  bay(g,0,10.288,8,l,.167)
  for(let x of [-4.004,-.893,2.951])bay(g,x,2.446,3,l,.171,false)
  if(l){
   g.box(0,6.419,.436,11.887,.224,.301,wood,M.PLANK,61)
   for(let j=-5;j<=5;j++)g.box(j*1.024,6.437,.629,.148,.182,1.128,wood,M.PLANK,61)
  }
 }
 chimney(p,l,-.383,3.241,7.73,.071,1.687)
 if(l)p.pipe([-w,8.029,0],[w,8.029,0],.102,ridge,M.TILE,.102,7,false)
}

function garden(q,l){
 const r=rng(4586)
 planting(q,l,6.12,13.42,15.481,13.301,13,.738,.757,0x646d3a,312)
 planting(q,l,17.383,9.199,26.258,9.297,11,.722,.598,0x828340,819,0xb68443)
 planting(q,l,-26.574,-13.658,-21.541,-13.716,6,.781,.937,0x536944,5521)
 planting(q,l,6.462,-21.788,-11.832,-23.177,17,.761,1.34,0x425632,624)
 const p=corner(q)
 planting(p,l,-5.965,4.268,4.934,4.414,11,.995,.828,0x44634b,551)
 planting(p,l,-3.295,6.813,4.998,5.796,11,.764,.523,0x768137,482)
 const grouping=[[-4.36,4.791,5.017,2.473,0x66782c],[-1.779,4.989,5.674,2.334,0x577238],
  [1.384,4.897,5.452,2.411,0x688039],[3.986,4.738,5.246,2.248,0x526431]]
 for(let [x,z,h,r,c] of grouping)gardenTree(p,x,z,h,r,c,345+x*11,l)
 gardenTree(tower(q),-3.87,5.925,5.046,1.825,0xb65b32,139,l,0,true)
 gardenTree(q,2.572,17.749,4.49,1.545,0xc77b3b,131,l)
 gardenTree(q,-15.47,-23.669,5.01,2.61,0x82934d,93,l)
 // The low curved stone border is immediately behind the concrete walk.
 const stones=[1.3,22.16,7.72,19.97,11.46,18.308,14.13,16.589,15.05,15.518,15.277,14.328]
 for(let i=0;i<stones.length-2;i+=2){
  const s=span(q,...stones.slice(i,i+4))
  s.box(0,.249,0,s.len-.176,.332,.376,0x937d62,M.STONE,31)
  if(l===2)for(let j=0;j<3;j++){
   const n=round(s.len/.48)+1
   for(let k=0;k<n;k++){
    const w=s.len/n
    s.box(w*(k+.5-n/2),.166+j*.111,.186+r.b(-.027,.021),w-.019,r.b(.089,.108),r.b(.163,.209),
      r.pick([0xb29a7a,0x8c7865,0xa68c6b,0xbba687]),M.STONE,61)
   }
  }
 }
 if(!l)return
 for(let i=0;i<88;i++){
  const u=r.b(3.414,15.215),z=21.455-u*.34-r.b(.678,3.459)
  tuft(q,u,.124,z,r.b(.652,1.202),r.b(.246,.591),r.pick([0xc9ad56,0xa89957,0x7c8944,0x7e8c33]),r)
 }
 for(let i=0;i<27;i++)tuft(p,r.b(-5.813,5.566),.11,r.b(6.22,8.114),.931,r.b(.416,.775),r.pick([0xb4a554,0x918f53]),r)
}
function nameWall(q,span,l){
 q.box(0,.745,0,span,1.332,.334,0xe3c18c,M.STUCCO,31)
 q.box(0,1.411,0,span+.062,.074,.388,light,M.STUCCO)
 sign(q,0,1.148,.178,span*.898,.287,'64 WILLOW PLACE',0x493329,'Sans',720,4)
 if(l===2){
  for(let x of [-.418*span,.418*span]){
   q.box(x,.18,.48,.131,.161,.104,metal,M.METAL,31)
   q.box(x,.262,.482,.155,.073,.195,0x493929,M.METAL)
  }
 }
}
function rearEntry(q,l){
 const p=q.sub(30.552,-4.112,-pi/2)
 officeDoors(p,l,wood,2.57,.159,2.941)
 p.box(0,3.374,1.484,6.649,.217,3.279,wood,M.PLANK)
 for(let x of [-2.891,2.891]){
  p.box(x,1.718,2.686,.353,3.197,.352,0x876042,M.PLANK,15)
  p.box(x,.424,2.686,.616,.716,.617,wall,M.STUCCO,31)
 }
 if(l)for(let i=-5;i<=5;i++)p.box(i*.587,3.227,1.523,.147,.217,3.358,trim,M.PLANK,45)
 nameWall(q.sub(40.657,-17.817,-1.746),6.733,l)
 planting(q,l,41.652,-17.832,42.597,-10.29,8,.493,.591,0x718141,1881)
}
function draw(b,rec,l){
 const q=at(b)
 plaza.draw(b)
 faces(q,l)
 roof(q,l)
 for(let args of annexes)annex(q,l,...args)
 connection(q,l)
 lantern(q,l)
 rearEntry(q,l)
 garden(q,l)
}
function pergola(b,rec,l){
 const p=arcade(at(b)),r=rng(39121)
 // Tall lamp, two parking notices and the small bed on the left
 // distinguish the courtyard entrance from the adjoining cycleway.
 const post=p.sub(-11.936,25.816,.08)
 post.pole(0,0,.073,5.613,.098,metal,M.METAL,.06,8,'end')
 post.pole(0,0,.058,.312,.179,0x998d79,M.CONCRETE,.133,8)
 post.pipe([0,5.426,0],[.519,5.614,.158],.043,metal,M.METAL)
 post.pipe([.493,5.614,.154],[1.002,5.614,.248],.044,metal,M.METAL)
 post.box(.949,5.592,.279,.492,.138,.269,metal,M.METAL)
 post.box(.952,5.519,.279,.429,.057,.247,0xc9bea7,M.GLOW,47)
 const small=p.sub(-10.794,25.232,.10)
 small.box(0,1.039,0,.054,1.972,.053,0x6b6b61,M.METAL,31)
 small.box(0,1.946,0,.715,.835,.074,0xefecdb,M.METAL)
 for(let s of [-1,1]){
  small.front(s*.18,2.133,.044,.339,.412,0x34668b)
  sign(small,s*.18,2.142,.053,.222,.274,'P',0xefe9d5,'Sans',750)
 }
 if(l)sign(small,0,1.751,.05,.559,.195,'VISITORS',0x484336,'Sans',780,1)
 planting(p,l,-12.649,25.704,-10.177,25.713,5,.482,.387,0x60713f,338)
 planting(p,l,-12.478,22.822,-12.94,18.773,6,.634,.674,0x4f693c,594)
 planting(p,l,-2.817,25.548,-2.016,27.015,4,.682,.516,0x707d36,468)
 planting(p,l,-1.397,26.226,1.082,27.825,5,.676,.519,0x607734,784)
 bellRoof(p,l,3.041,2.961,3.954)
 const A=15.917,B=2.728,D=A-B
 p.box(.227,2.86,.5*(A+B),5.877,.184,D,trim,M.PLANK)
 p.box(.227,3.012,.5*(A+B),5.831,.129,D-.072,0x97805d,M.GRAVEL,31)
 for(let x of columns){
  p.box(x,2.653,6.411,.438,.371,18.482,wood,M.PLANK,47)
  for(let z of stations){
   p.box(x,1.385,z,.671,2.482,.694,wall,M.STUCCO,15)
   p.box(x,.331,z,.763,.364,.797,shadow,M.STUCCO,31)
   p.box(x,2.411,z,.801,.227,.844,light,M.STUCCO,61)
   if(l){
    for(let s of [-1,1])p.beam([x,2.243,z+s*.217],[x,2.564,z+s*.713],.136,.19,trim,M.PLANK)
    p.box(x,2.567,z,.531,.19,.837,0x835636,M.PLANK,45)
   }
  }
 }
 if(l)for(let i=0;i<=27;i++){
  const z=B+.158+i*.467
  p.box(.284,2.727,z,6.157,.19,.142,wood,M.PLANK,47)
 }
 // A low garden wall with two breaks into the inner court. The arcade
 // columns, not a blocking footprint, define the playable passage.
 for(let [x,z,w,d] of [[3.161,4.578,.278,3.911],[3.161,13.266,.278,3.707],[4.64,16.904,2.698,.329]]){
  p.box(x,.832,z,w,1.367,d,wall,M.STUCCO,15)
  p.box(x,1.529,z,w+.066,.074,d+.065,light,M.STUCCO)
 }
 nameWall(p.sub(-.98,23.844,-.033),4.251,l)
 for(let z of [3.875,9.132,13.497]){
  p.box(0,2.596,z,.116,.332,.102,0x493734,M.METAL)
  p.box(0,2.363,z,.283,.244,.282,0xffda90,M.GLOW,47)
  p.box(0,2.186,z,.328,.129,.33,metal,M.METAL)
 }
 for(let i=0;i<21;i++){
  const z=2.31+.655*i
  bush(p,-2.701,2.892,z,r.b(.526,.88),r.b(.59,.92),r.pick([0x577338,0x738739,0x8c8e34]),r,1,i%4===0?0xe4d39d:0)
  if(l===2&&i%3!==0){
   p.pipe([-2.84,3.177,z],[-2.879,2.337,z+.134],.012,0x58622e,M.BARK,.007,5,false)
   bush(p,-2.879,2.191,z+.134,.252,.482,0x8b983a,r,1)
  }
 }
 for(let i=0;i<7;i++)bush(p,-2.53+i*.899,2.857,15.862,.686,.732,0x647438,r,1,0xf5e2b9)
 planting(p,l,-2.829,3.236,-2.829,14.677,13,.484,.667,0x8b8242,721,0xd08665,.181)
 planting(p,l,4.281,21.13,6.468,27.978,9,.691,.591,0x496437,814)
 planting(p,l,-3.125,24.345,.455,25.673,6,.551,.617,0x68742f,89)
 planting(p,l,-9.731,15.822,-4.531,16.531,8,.754,.563,0x718049,73,0xb88e71)
 planting(p,l,-18.726,16.166,-10.587,16.641,10,.778,.712,0x59763c,153)
 if(l)for(let i=0;i<28;i++){
  const u=r.b(2.844,4.327),v=r.b(17.428,22.981)
  tuft(p,u,.131,v,.814,r.b(.437,.911),r.pick([0xb69346,0x867e43,0x697a3b]),r)
 }
}
function galleryWalls(g){
 for(let x of columns)for(let z of stations)g.rect(a,x,z,.698,.703)
 for(let [x,z,w,d] of [[3.161,4.578,.278,3.911],[3.161,13.266,.278,3.707],[4.64,16.904,2.698,.329]])g.rect(a,x,z,w,d)
 g.rect(address,0,0,4.29,.388)
 g.post(a,-11.936,25.816,.184)
 g.post(a,-10.794,25.232,.092)
}
function barriers(g){
 g.poly(ring(f,walls))
 g.rect(t,0,0,6.854,6.822)
 g.rect(c,0,0,11.95,6.251)
 for(let [x,z,w,d] of annexes)g.rect(f,x,z,w-.968,d-.901)
 for(let s of [-1,1])g.rect(f,33.238,-4.112+s*2.891,.617,.617)
 g.rect(backAddress,0,0,6.733,.39)
}
export const willowMission=[
 {id:2200677,draw,prepare,walls:barriers,extent:[296,-841,450,-725],grade:(x,z)=>drive.grade(x,z)??plaza.grade(x,z),extra:entrance},
 {id:2208984,draw:pergola,walls:galleryWalls}
]

// The two landscaped parking islands are visible through the trunks at
// the bridge landing. Keep the north/south crossings at their ends open.
const islands=[-38.717,-18.59]
const bays=[
 row(a.sub(-56.68,-22.599,pi/2),8,2.676,[[1,1,0xf0efe3],[2,2,0xb1b3bb],[7,5,0x304054]],-1,false),
 row(a.sub(islands[0]-1.205,.261,-pi/2),8,2.777,[[1,8,0x313333],[3,9,0xefece9,1],[6,0,0xd2d4d4]]),
 row(a.sub(islands[0]+1.175,-22.17,pi/2),8,2.777,[[0,2,0xf3f4f1,1],[2,6,0x302e32],[5,1,0xc1c0ba],[6,10,0x343947,1]]),
 row(a.sub(islands[1]-1.209,.261,-pi/2),8,2.777,[[1,0,0xe0dbd2],[3,6,0xebe9df],[4,3,0xc3c8be],[6,2,0xcad0d1,1]]),
 row(a.sub(islands[1]+1.243,-22.17,pi/2),8,2.777,[[1,3,0x8b2926,1],[2,1,0x293238],[4,0,0xabaea7,1],[5,3,0x252c32],[6,6,0x304950]]),
 row(a.sub(-25.55,14.611,0),3,2.76,[[0,8,0xc2c0be,1],[1,2,0x262a32]]),
 row(a.sub(-49.348,18.174,-.038),8,2.705,[[1,0,0x373f46],[4,8,0xe9e1ce],[5,6,0x303640,1],[7,2,0xdacac3]]),
 row(a.sub(-31.467,-39.15,pi),8,2.71,[[0,11,0xf8f2e8],[1,4,0x4d4643,1],[4,0,0xe6e6db],[7,10,0xa02624]]),
 row(a.sub(-4.953,-39.157,pi),8,2.723,[[1,10,0x283750],[3,11,0x696b6c],[5,4,0x313234,1]]),
 row(a.sub(22.334,-39.278,pi),8,2.693,[[0,0,0x976b49],[3,1,0xe5dfd6],[4,8,0x384553],[5,10,0xa3a6a2,1]])
]
function capsule(x,z,w,d){
 const p=[]
 for(let s of [-1,1])for(let i=0;i<=10;i++){
  const a=pi*(i/10+(s<0?1:0))
  p.push(x+s*(w-d)/2+Math.sin(a)*d*.5,z+Math.cos(a)*d*.5)
 }
 return p
}
for(let u of islands){
 drive.put(a,square(u,-11.273,2.216,25.28),.221,0xb3a188)
 drive.put(a,square(u,-11.359,1.921,24.202),.231,0x795539,M.SOIL)
 for(let v of [-24.471,2.058]){
  drive.put(a,capsule(u,v,12.297,3.044),.243,0xb7a38a)
  drive.put(a,capsule(u,v,11.942,2.711),.249,0x78563a,M.SOIL)
 }
}
function parking(b,obj,l){
 const p=arcade(at(b)),tones=[0xda7c33,0xdfaa48,0xa5a141,0xa96938,0x7d8b3b]
 drive.draw(b)
 for(let r of bays)r.draw(b,l)
 for(let u of islands){
  planting(p,l,u,-22.859,u,.684,21,.829,.742,0x576338,374+u,0xb6633a,.228)
  for(let v of [-24.471,2.058]){
   planting(p,l,u-5.88,v,u+5.88,v,12,.938,.996,0x647e43,529+v,0xb7854a,.248)
   for(let x of [-4.88,4.88])planting(p,l,u+x,v-.446,u+x,v+.44,2,.637,.675,0x7a8349,219+x,u< -25?0xc49651:0x99432d,.26)
  }
  let i=0
  for(let v of [-24.339,-17.812,-10.965,-4.313,2.075]){
   gardenTree(p.sub(0,0,0,.13),u,v,7.63+i*.47,3.69+.187*i,tones[(i+(u<-30?0:3))%5],-u*139+v,l)
   i++
  }
 }
}
function entrance(w,insert){
 const p=a.sub(-21.378,-10.391)
 insert(p.x,p.z,parking,null,56)
 for(let u of islands)for(let v of [-24.339,-17.812,-10.965,-4.313,2.075])w.nav.post(a,u,v,.198)
 for(let r of bays){
  r.reserve(w.nav)
  w.lotCars.push(...r.list)
 }
}
