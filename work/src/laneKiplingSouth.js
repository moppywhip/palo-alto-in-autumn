import {Frame} from './mesh.js'
import {pi,min,max,abs,round,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {pane,door,tiles} from './millwork.js'
import {glass} from './display.js'
import {bush} from './garden.js'
import {arcade} from './ramona.js'
import {balcony,lantern} from './laneDetails.js'

// The blue-green tiled office on the western side of Cowper faces both
// the street and the public car park. The unequal western stair bay and
// the projecting southeast arch both show on the 2022 floor plate.
const plaster=0xf2e6d4,green=0x346e65,teal=0x257566,trim=0x37443f,base=0x94918a,
 ledge=0xc9bfad,edge=0x52655f,stucco=0xe8e0d6,wall=0xd3cbbb,maroon=0x843b37,
 brick=0x995a42,umber=0x4e3d31,tan=0xc59e74,earth=0xa76841,light=0xece7dc,
 claret=0x743135,ochre=0xb38256,slate=0x434246,gray=0xa4aaa7,metal=0x585a58
const focus=b=>new Frame(b,503.484,90.967,pi+.0022)
const spans=[0,10.177,14.29,23.504,32.672]
const frontSpan=[0,7.951,11.718]
function ironwork(q,l,w){
 q.box(0,3.804,.03,w,.127,.137,green,M.PLANK)
 q.box(0,4.954,.018,w,.067,.076,trim,M.METAL)
 if(!l)return
 let n=round(w/(l===2?.151:.246))
 for(let i=0;i<n;i++){
  let x=((i+.5)/n-.5)*w
  if(i%10===0)q.box(x,4.366,.022,.071,1.122,.077,trim,M.METAL)
  else{
   let r=[[3.828,.011],[4.086,.127],[4.354,.164],[4.661,.057],[4.793,.018],[4.931,.014]]
   for(let k=0;k<r.length-1;k++){
    let [y,z]=r[k],[Y,Z]=r[k+1]
    q.beam([x,y,z],[x,Y,Z],.02,.022,trim,M.METAL)
   }
  }
 }
}
function balconyWall(v,l,p,e){
 for(let i=0;i+1<p.length;i++){
  let w=p[i+1]-p[i]-.697
  let a=v.sub((p[i]+p[i+1])*(e?-.5:.5),.347),H=w<4?2.108:2.423,r=w<4?.876:.622
  arcade(a,w,.141,H,r,3.829,.591,l,plaster,true)
  a.ring(0,H,.023,w*.5,r,.078,ledge,M.STONE,l?25:9)
  ironwork(a.sub(0,-.141),l,w)
  if(l){
   for(let j=-1;j<=1;j++){
    if(w<5&&j)continue
    a.box(j*w*.339,3.231,-1.246,.288,.078,.29,0xffdfa4,M.GLOW)
    a.box(j*w*.339,6.467,-1.132,.308,.055,.309,0xffefd2,M.GLOW)
   }
  }
 }
 for(let i=1;i<p.length;i++){
  let vtx=v.sub(p[i]*(e?-1:1),0)
  vtx.box(0,2.593,0,.706,4.974,.699,plaster,M.STUCCO)
  vtx.box(0,3.721,.015,.821,.087,.778,green,M.METAL)
  vtx.box(0,5.041,.013,.842,.099,.793,ledge,M.STONE)
  vtx.pole(0,0,5.084,1.442,.186,plaster,M.STUCCO,.157,10)
  vtx.box(0,6.451,0,.437,.168,.442,stucco,M.STONE)
  if(l)vtx.box(0,.184,0,.807,.146,.786,ledge,M.LIMESTONE)
 }
}
function focusFront(q,l,w){
 for(let [x,width,doorHere]of [[1.139,1.747],[3.172,1.548,true],[5.074,1.559]]){
  let a=q.sub(x,0)
  if(doorHere)door(a,0,.083,width,2.858,trim,l,'540',true)
  else pane(a,0,width,.284,2.957,2,trim,23,l,.042,2.421,.063,0x978c75)
  pane(a,0,width-.139,4.144,6.368,2,trim,23,l,.061,5.772,.056)
  a.box(0,3.047,.091,width+.128,.113,.179,ledge,M.STONE)
 }
 for(let j of [-1,1]){
  let x=3.165+j*.972
  q.box(x,1.672,.069,.343,.461,.1,0x5d4730,M.METAL)
  if(l)sign(q,x,1.661,.129,.253,.113,'540',light,'Fraunces',633,2)
 }
}
function focusOffices(b,r,l){
 let q=focus(b)
 q.box(17.627,3.293,-6.876,29.443,6.44,9.861,plaster,M.STUCCO)
 q.box(31.581,3.372,-5.117,1.596,6.411,6.371,plaster,M.STUCCO)
 q.box(29.645,3.253,-10.05,1.773,6.232,3.56,plaster,M.STUCCO)
 q.box(2.216,3.221,-5.211,1.547,6.336,6.578,plaster,M.STUCCO)
 q.box(16.424,.103,-1.048,33.198,.111,2.187,0xbab09e,M.CONCRETE)
 q.box(.863,.114,-5.837,2.274,.081,11.788,0xb8ad98,M.CONCRETE)
 q.box(16.351,3.507,-5.887,33.147,.424,12.298,plaster,M.STUCCO)
 q.box(16.401,6.636,-5.913,33.498,.329,12.473,plaster,M.STUCCO)
 q.box(0,2.587,.006,.7,5.022,.701,plaster,M.STUCCO)
 q.box(0,3.706,.011,.792,.089,.775,green,M.STONE)
 q.box(0,5.067,.017,.849,.079,.807,ledge,M.STONE)
 q.pole(0,0,5.07,1.536,.199,plaster,M.STUCCO,.161,12)
 q.box(0,6.431,.013,.443,.14,.441,stucco,M.STUCCO)
 balconyWall(q,l,spans,false)
 let east=q.sub(0,0,pi/2)
 balconyWall(east,l,frontSpan,true)
 // Short stair at the side of the balcony.
 let wing=east.sub(-11.703,-2.252)
 wing.box(1.961,3.518,0,3.919,6.439,.361,stucco,M.STUCCO)
 door(wing,1.773,.191,1.48,2.729,trim,l,'548')
 pane(wing,1.774,2.114,4.209,5.955,2,trim,23,l,.199,5.366)
 if(l){
  sign(east,-3.918,3.455,.428,3.682,.311,'FOCUS PARTNERS',0x525242,'Fraunces',609,3)
  sign(q,4.771,3.419,.399,3.699,.29,'FOCUS PARTNERS',0x595444,'Fraunces',609,3)
  lantern(wing,.429,2.183,.351,l)
 }
 focusFront(east.sub(-7.894,-1.436),l,8.994)
 let side=q.sub(0,-1.927)
 for(let y of [0,3.489]){
  for(let x of [2.532,6.167,8.925,16.064,18.683,21.495,24.694,27.21,30.455]){
   let width=x===6.167?2.992:1.781
   pane(side,x,width,.566+y,2.896+y,x===6.167?3:2,trim,23,l,.047,2.282+y,.055,0xb3a58f)
   side.box(x,2.968+y,.068,width+.219,.086,.117,ledge,M.STONE)
  }
 }
 door(side,12.286,.061,1.625,2.887,trim,l,'',true)
 pane(side,12.274,2.187,4.081,6.323,2,trim,23,l,.061,5.728)
 let rear=q.sub(16.523,-11.823,pi)
 for(let i=0;i<8;i++)for(let y of [0,3.461])pane(rear,(i-3.5)*3.597,1.54,.717+y,2.774+y,2,edge,23,l,.041,2.221+y,.049,0x958672)
 // Green barrel tile returns around all four sides only at the edges.
 q.box(16.288,7.027,-6.034,30.976,.639,9.728,0x9b9990,M.GRAVEL)
 let center=q.sub(16.327,-5.893)
 for(let s of [-1,1]){
  let a=center.sub(0,0,s===1?0:pi)
  let w=17.108,d=6.747,r=2.466,H=6.829,T=8.229
  let A=a.p(-w,H,d),B=a.p(w,H,d),C=a.p(w-r,T,d-r),D=a.p(-w+r,T,d-r)
  a.b.quad(A,B,C,D,teal,M.TILE)
  a.b.quad(B,a.p(w,H,-d),a.p(w-r,T,-d+r),C,teal,M.TILE)
  a.box(0,H-.101,d-.137,w*2,.19,.271,green,M.METAL)
  a.box(w-.149,H-.118,0,.301,.17,d*2,green,M.METAL)
  a.box(0,T-.477,d-r,w*2-2*r,.926,.191,0xb7ab96,M.ROOF)
  a.box(w-r,T-.458,0,.176,.889,d*2-2*r,0xb7ab96,M.ROOF)
  if(l)for(let t of [-1,1])a.pipe([w*t,H,d],[t*(w-r),T,d-r],.089,green,M.STUCCO,.094,7)
  if(l===2)for(let k=0;k<2;k++){
   let t=k?a.sub(w,0,-pi/2):a.sub(0,d),N=k?53:137
   for(let j=0;j<N;j++){
    let w0=(k?d:w),x=((j+.5)/N-.5)*w0*2,p=min(1,(w0-abs(x))/r)
    t.pipe([x,H-.008,.027],[x,H+(T-H)*p+.026,-p*r],.058,tint(teal,.922+(j%5)*.042),M.STUCCO,.058,6)
   }
  }
 }
 if(l){
  for(let [x,w]of [[10.813,1.266],[15.174,1.038],[19.122,2.014]])q.box(x,7.931,-5.151,w,1.139,2.789,0x9b9990,M.METAL)
  for(let j=0;j<4;j++){
   let x=(spans[j]+spans[j+1])/2
   q.box(x,1.659,-1.828,.53,.488,.073,0x74634d,M.METAL)
   for(let i=0;i<3;i++)q.box(x,1.79-i*.109,-1.774,.337,.028,.048,0xceb988,M.METAL)
  }
  let west=q.sub(32.396,-5.098,-pi/2)
  for(let i of [-1,1])pane(west,i*1.49,1.549,.422,2.566,2,green,23,l,.025,2.012)
 }
}

// 459 Hamilton. Narrow recessed lights pierce the deep flat soffit.
// The side facing Kipling has a blind ground floor interrupted by a
// single lobby. On Hamilton, the glass lobby continues behind the piers.
const high=b=>new Frame(b,442.354,131.332,-.0061)
function curtain(v,l,w,n,elevation){
 for(let i=0;i<=n;i++){
  let p=w/n,x=i*p,post=v.sub(x,.075)
  post.box(0,5.221,.241,.332,10.219,.495,wall,M.CONCRETE)
  for(let s of [-1,1])post.box(.149*s,5.241,.451,.056,10.197,.099,light,M.CONCRETE)
  post.box(0,5.231,.492,.086,10.202,.024,0xa29781,M.CONCRETE)
  post.box(0,.292,.286,.376,.346,.466,0xb4afa2,M.STONE)
  if(i===n)continue
  let t=v.sub(x+p*.5,0),W=p-.347
  for(let j of [0,1]){
   let y=3.293+j*3.338
   t.box(0,y+.251,.142,W,.721,.146,light,M.PLANK)
   t.box(0,y-.12,.021,W+.036,.083,.278,metal,M.METAL)
   pane(t,0,W,y+.616,y+3.147,3,metal,23,l,.217,0,.044,(i+j)%3?0x807f78:0xafa48e)
   for(let s of [-1,1])t.box(W/6*s,y+.236,.229,.044,.786,.048,metal,M.METAL)
  }
  if(elevation===0&&i===3||elevation===1&&i===1){
   let a=t.sub(0,-.154)
   door(a,0,.242,1.837,2.878,metal,l,'459',true)
   for(let s of [-1,1])pane(a,s*(W/4+.461),W/2-.991,.293,2.831,1,metal,23,l,.292,2.379)
   t.box(0,2.922,.141,W,.129,.316,wall,M.CONCRETE)
   t.front(W/2-.174,1.721,.168,.324,.661,umber,M.METAL)
   if(l)for(let j=0;j<5;j++)t.box(W/2-.17,1.943-j*.097,.19,.281,.022,.044,tan,M.METAL)
  }else if(elevation===0||elevation===2){
   pane(t,0,W,.326,2.916,3,metal,23,l,.108,1.651,.042,0x938a73)
   t.box(0,.856,.179,W-.023,1.218,.121,gray,M.METAL)
   if(l)for(let s of [-1,1])t.box(s*W/6,.832,.246,.043,1.232,.031,metal,M.METAL)
  }else{
   t.box(0,1.472,.075,W-.109,2.889,.149,stucco,M.STUCCO)
   if(l){
    t.box(.069,1.977,.161,.463,.276,.071,ledge,M.METAL)
    t.box(.069,1.946,.222,.327,.139,.092,0xfff0ba,M.GLOW)
   }
  }
  if(l)t.pole(0,.746,10.127,.053,.157,0xfff6d9,M.GLOW,.163,11)
 }
}
function kiplingOffice(b,r,l){
 let q=high(b),R=rng(459)
 q.box(8.329,5.213,-14.002,16.626,10.143,27.863,stucco,M.STUCCO)
 q.box(8.347,10.351,-14.097,18.607,.391,30.194,light,M.CONCRETE)
 q.box(8.352,10.622,-14.084,18.628,.153,30.226,wall,M.CONCRETE)
 q.box(8.333,10.721,-14.025,18.619,.114,30.098,0xbdb7ac,M.GRAVEL)
 q.box(8.412,.106,-14.012,17.771,.081,29.832,0xb9b09d,M.CONCRETE)
 curtain(q,l,16.698,4,0)
 curtain(q.sub(0,-27.887,pi/2),l,27.897,7,1)
 curtain(q.sub(16.681,-27.899,pi),l,16.644,4,2)
 // The shared wall above the low adjoining office remains visible.
 let east=q.sub(16.707,0,-pi/2)
 for(let j=0;j<6;j++)pane(east,2.09+j*4.716,3.718,7.371,9.814,3,metal,23,l,.046)
 if(l){
  q.box(8.007,11.619,-16.939,4.872,1.862,12.518,0xb8b2a1,M.CONCRETE)
  q.box(11.877,11.759,-24.197,5.102,1.983,6.63,0xb2af9e,M.STUCCO)
  q.box(8.138,12.871,-17.841,1.513,1.17,3.78,0x9b9a92,M.METAL)
  for(let i=0;i<14;i++)q.box(3.011,11.057,-6.983-i*.456,3.926,.387,.157,base,M.METAL)
 }
 for(let i=0;i<3;i++){
  let x=2.074+i*4.183
  q.box(x,.221,.567,3.121,.163,.731,0xb3a693,M.CONCRETE)
  q.box(x,.311,.584,3.029,.058,.611,0x6b503c,M.SOIL)
  for(let j=-2;j<=2;j++)bush(q,x+j*.532,.346,.594,.296,R.b(.374,.728),R.pick([0x888443,0xa6a95d,0x696831,0x5d6724]),R,max(l,1))
 }
}
const atrium=b=>new Frame(b,465.799,131.395,-.0004)
function frame467(v,l,w){
 let brown=0x6a4332
 pane(v,0,w,3.481,5.713,3,brown,23,l,.027,5.071,.071,0x887662)
 for(let s of [-1,1])v.box((w*.5+.073)*s,4.566,.11,.097,2.38,.189,light,M.STUCCO)
 v.box(0,3.428,.148,w+.359,.173,.224,0xd3c2ae,M.STONE)
}
function atriumOffice(b,r,l){
 let q=atrium(b),R=rng(467),c=0xf3e8d8
 q.box(.044,3.034,-15.001,13.146,5.847,26.562,c,M.STUCCO)
 q.box(0,4.398,-.891,13.098,3.457,1.787,c,M.STUCCO)
 q.box(.056,6.101,-14.268,13.316,.211,28.496,light,M.ROOF)
 for(let s of [-1,1]){
  q.box(6.603*s,3.113,-14.181,.135,6.137,28.337,c,M.STUCCO)
  q.box(s*4.532,1.468,-.848,4.177,2.693,1.721,c,M.STUCCO)
  q.box(s*2.224,1.566,-.7,.568,2.867,1.657,wall,M.STUCCO)
  frame467(q.sub(s*3.937,.051),l,2.622)
  pane(q,s*3.964,2.17,.614,2.677,2,0x4c3933,23,l,.052,2.254,.055,0x978674)
  q.box(s*3.957,.538,.149,2.461,.177,.311,ledge,M.LIMESTONE)
 }
 frame467(q.sub(0,.071),l,2.247)
 let hood=q.sub(0,.189)
 hood.box(0,2.902,.125,3.975,.545,.359,maroon,M.PLANK)
 hood.arch(0,2.814,.322,2.046,.709,claret,M.PLANK,23)
 hood.arch(0,2.852,.357,1.591,.569,maroon,M.PLANK,16)
 sign(hood,0,3.115,.393,.756,.264,'467',light,'Fraunces',676,2)
 for(let s of [-1,1]){
  let a=hood.sub(1.483*s,0)
  a.box(0,1.43,.127,1.061,2.607,.331,maroon,M.PLANK)
  a.box(0,1.48,.309,.811,2.113,.105,claret,M.PLANK)
  a.box(0,1.528,.388,.62,1.681,.092,0xc7c4b1,M.STONE)
  for(let j of [.311,.472,2.587,2.719])a.box(0,j,.212,1.127,.067,.446,tint(maroon,1.221),M.PLANK)
  if(l)for(let j=0;j<11;j++)a.box(0,2.177-j*.117,.448,.492,.043,.039,tint(umber,.982+j*.011),M.METAL)
  hood.box(s*.939,1.437,-.749,.116,2.719,1.967,maroon,M.PLANK)
 }
 let v=q.sub(0,-1.683)
 door(v,0,.047,1.734,2.681,maroon,l,'467',true,23,true,.404)
 q.box(0,.144,-.332,2.089,.071,3.249,0xc7b8a2,M.STONE)
 q.box(0,2.699,-.609,2.217,.183,2.264,c,M.STUCCO)
 q.pole(0,-.539,2.523,.061,.174,0xffe698,M.GLOW,.181,9)
 for(let j of [-1,0,1]){
  let x=2.323*j
  q.box(x,6.354,-3.892,1.51,.404,8.138,light,M.PLANK)
  for(let s of [-1,1]){
   let v=q.sub(x,-3.766,-pi/2*s)
   v.b.quad(v.p(-4.227,6.439,.897),v.p(4.227,6.439,.897),v.p(4.227,6.934,0),v.p(-4.227,6.934,0),0x86a5aa,M.GLASS)
   v.box(0,6.427,.858,8.563,.084,.088,light,M.METAL)
   for(let i=-4;i<=4;i++)v.beam([i,6.434,.869],[i,6.941,0],.059,.045,base,M.METAL)
   q.beam([x+s*.942,6.292,.481],[x,6.926,.492],.13,.167,wall,M.STUCCO)
  }
  q.b.tri(q.p(x-.916,6.317,.426),q.p(x+.917,6.317,.426),q.p(x,6.951,.426),light,M.STUCCO)
 }
 tiles(q,0,6.109,-2.061,13.306,2.016,.801,0xbe704d,l)
 if(l){
  let back=q.sub(0,-28.367,pi)
  for(let j=-2;j<=2;j++)for(let k of [0,1]){
   if(j===0&&k===0)door(back,0,.037,1.431,2.61,metal,l)
   else pane(back,j*2.591,1.438,.911+2.816*k,2.431+2.816*k,2,metal,23,l,.061,1.84+2.816*k)
  }
  q.box(0,6.35,-14.603,1.711,.226,10.262,0x6c7778,M.GLASS)
  for(let j=0;j<8;j++)q.box(0,6.461,-9.842-1.326*j,1.855,.088,.071,metal,M.METAL)
  for(let x of [-5.597,5.697]){
   q.box(x,6.626,-23.939,1.1,.936,1.609,gray,M.METAL)
   q.pole(x,-23.926,7.075,.133,.354,metal,M.METAL,.366,9)
  }
 }
}
export const kiplingSouth={57622:focusOffices,59722:kiplingOffice,59669:atriumOffice}
export function kiplingSouthWalls(g,r){
 if(r[0]===59722){
  let f=high(null)
  g.rect(f,8.292,-13.878,17.159,28.569)
  for(let i=0;i<3;i++)g.rect(f,2.074+i*4.183,.574,3.121,.737)
  for(let i=0;i<8;i++)g.rect(f,-.366,-27.84+3.983*i,.589,.373)
 }else if(r[0]===59669){
  let q=atrium(null)
  g.rect(q,0,-14.136,13.342,28.292)
  g.rect(q,0,.373,4.091,.503)
 }else if(r[0]===57622){
  let q=focus(null)
  g.rect(q,16.86,-6.842,27.948,9.955)
  g.rect(q,31.581,-5.117,1.59,6.383)
  g.rect(q,2.211,-5.218,1.567,6.572)
  g.rect(q,2.538,-9.943,.987,3.885)
  for(let p of spans)g.rect(q,p,0,.801,.805)
  for(let p of frontSpan.slice(1))g.rect(q,0,-p,.812,.807)
 }else return false
 return true
}

