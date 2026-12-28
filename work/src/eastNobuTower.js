// 180 Hamilton. The guest floors are arranged about the copper core.
// The little side balconies at Emerson are solid, unlike the thin open
// balusters at the front. The upper suite wraps back over the end mural.
import {Frame} from './mesh.js'
import {pic} from './atlas.js'
import {M,pi,sin,cos,rng,tint,clamp} from './palette.js'
import {glazing,glass} from './display.js'
import {pane} from './millwork.js'

const ink=0x332f2d,edge=0x343433,bronze=0x785139,ivory=0xe3dfd5,deck=0xb8b0a1
const glaze=0x70807f,pale=0xece4d5,shine=0xffd5a4,cap=0xaaa49a
const pitch=2.711,H=4.163,span=29.648,w=span/8,D=20.367
export const copper=[0x9e6746,0xc58962,0x81573d,0xa5694a,0xb27c5c,0xb57e54,0x835840,0xa97250]
function railing(f,l,W,n){
 f.box(0,1.031,0,W+.076,.047,.064,edge,M.METAL)
 f.box(0,.116,0,W,.034,.039,edge,M.METAL)
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*W
  f.box(x,.521,0,.042,1.032,.047,edge,M.METAL)
  if(!l||!j)continue
  const a=W/n,m=Math.ceil(a/(l===1?.201:.139))
  for(let i=1;i<m;i++)f.box(x-i*a/m,.569,-.002,.014,.891,.019,edge,M.METAL,15)
 }
}
function curtain(f,left,right,y,c,l){
 const span=right-left
 if(span<.09)return
 f.front((left+right)*.5,y*.5,-.236,span,y,c,M.FABRIC,null,.748)
 if(!l)return
 const n=Math.ceil(span/.175)
 for(let j=0;j<n;j++){
  const x=left+(j+.5)*span/n
  const u=span/n
  f.front(x,y*.499,-.224,u*.41,y*.987,tint(c,.86),M.FABRIC,null,.764)
  if(l===2)f.front(x+u*.24,y*.5,-.219,u*.129,y*.995,tint(c,1.085),M.FABRIC,null,.759)
 }
}
function guest(f,l,k,i,R){
 const t=pitch-.232,N=(i===0&&k!==0?4:3)
 const lite=R()>.747
 const warm=lite?R.pick([0xeddbb4,0xe9d3b6,0xffddb4]):R.pick([0xb3bfc2,0xbcb7a7,0xb2aaa4,0x95a19f])
 if(!l){
  pane(f,0,w-.075,.063,t,N,ink,M.WINDOW,0,.012,0,.048,warm)
  return
 }
 const window=f.sub(0,-.027)
 glass(window,0,w-.051,.039,t,0,lite?.461:.586)
 for(let j=0;j<N;j++){
  const p=(j/N-.5)*w
  window.box(p,t/2,.018,j===0?.121:.057,t+.093,.121,edge,M.METAL)
 }
 if(i===7)window.box(w*.5,t/2,.02,.129,t+.062,.126,ink,M.METAL)
 for(let y of [.029,t-.012])window.box(0,y,.026,w-.061,.071,.147,ink,M.METAL)
 const B=w*.5-.049
 let gap=R()<.474?R.b(.36,1.839):R.b(.015,.117)
 let middle=R.b(-.642,.642)
 curtain(f,-B,middle-gap/2,t,warm,l)
 curtain(f,middle+gap/2,B,t,tint(warm,1.034),l)
 if(gap>.26){
  const x=clamp(middle+R.b(-.78,.78),-1.263,1.263)
  f.box(.039,.319,-1.196,2.317,.412,1.012,0x817068,M.PLANK)
  f.box(.042,.536,-1.177,2.395,.264,1.092,ivory,M.FABRIC)
  f.box(0,.945,-1.751,2.838,.937,.221,bronze,M.PLANK)
  if(l===2){
   f.box(-.3,.764,-1.514,.716,.197,.343,pale,M.FABRIC)
   f.box(.476,.764,-1.514,.724,.179,.358,pale,M.FABRIC)
   f.box(x,1.537,-1.737,.341,.39,.183,lite?shine:deck,lite?M.GLOW:M.FABRIC)
  }
 }
 if(lite)f.box(0,t-.077,-.329,w-.163,.061,.086,shine,M.GLOW)
}
function balcony(f,l,k,R){
 const east=k===6?-.854:-.626,west=span+.11
 const width=west-east,depth=1.863,z=1.841
 if(k>0){
  f.box((east+west)/2,-.135,.11,width,.264,3.714,ivory,M.STONE)
  f.box((east+west)/2,-.257,.661,width-.021,.047,2.61,0xddd8cb,M.STONE)
  f.box((east+west)/2,-.01,z+.131,width+.039,.039,.073,edge,M.METAL)
  if(l)for(let j=1;j<24;j++){
   const x=east+j*width/24
   f.box(x,-.126,z+.143,j%3===0?.03:.014,.228,.04,0x5b554d,M.METAL,29)
  }
 }else{
  f.box(span/2,-.07,.653,span+.297,.131,3.502,cap,M.STONE)
 }
 const depthReturn=k===6?7.682:k===0?4.685:depth
 railing(f.sub((east+west)/2,z),l,width,k===6?15:16)
 railing(f.sub(east,z-depthReturn/2,pi/2),l,depthReturn,Math.ceil(depthReturn/1.947))
 if(k===6){
  f.box(-.577,-.147,-3.877,1.145,.264,7.801,ivory,M.STONE)
  f.box(-.369,-.251,-3.943,1.477,.082,7.795,deck,M.STONE)
 }
 if(k!==6&&l)for(let j=0;j<8;j++){
  const x=w*j+.256
  if(R()<.377)continue
  let s=R()>.5?-1:1
  const q=f.sub(x+.201,.874)
  q.pole(0,0,.05,.389,.166,edge,M.METAL,.226,7)
  for(let a=0;a<(l===2?9:4);a++){
   const angle=2.409*a
   const v=q.b,A=q.p(0,.391,0),u=q.p(s*.189*cos(angle),.605+R()*.261,.15*sin(angle))
   v.tri(q.p(-.038,.394,-.028),u,A,a%3?0x647048:0x535538,M.FABRIC,[0,1,0])
  }
 }
}
function north(f,l){
 const R=rng(620180)
 for(let j=0;j<7;j++){
  const a=f.sub(0,0,0,H+j*pitch)
  balcony(a,l,j,R)
  for(let i=0;i<8;i++){
   guest(a.sub(w*(i+.5),0),l,j,i,R)
   if(!i||i%2&&j===6)continue
   const p=a.sub(w*i,.962)
   p.box(0,1.203,0,.078,2.476,1.988,j?0x48433b:0x615447,M.METAL)
   p.box(0,1.257,1.027,.038,2.606,.074,ink,M.METAL)
   if(l&&j===0)for(let k=0;k<8;k++)p.box(0,1.199,.799-k*.2,.092,2.371,.031,bronze,M.METAL)
  }
  if(j===0||j===6)continue
  const e=a.sub(-.189,-.949,pi/2)
  if(l)glazing(e,0,1.779,.073,pitch-.252,2,edge,l,.078,0,.055,.636)
  else e.front(0,1.232,.071,1.898,2.377,glaze,M.GLASS)
  e.front(0,1.233,-.099,1.943,2.434,0xbdb6a4,M.FABRIC)
 }
}
// An original stippled redwood, constructed from ranks of branches and
// little square leaf clusters. All of the shading is generated here.
function redwood(c,W,H){
 const R=rng(162151)
 c.fillStyle='#8bb6b0'
 c.fillRect(0,0,W,H)
 for(let i=0;i<W*H/52;i++){
  c.fillStyle=R.pick(['#92bcb9','#8eb9b3','#7faaa6','#81ada6','#9cbeb7'])
  c.fillRect(R()*W,R()*H,R.b(1,4),R.b(1,4))
 }
 const trunk=y=>W*.53+2.516*sin(y*.023)
 for(let i=12;i<H;i+=2){
  const width=1.12+i*.008
  c.fillStyle=R.pick(['#453933','#544637','#6b5843','#564d3c'])
  c.fillRect(trunk(i)-width,i,2*width,2.5)
 }
 for(let row=1;row<131;row++){
  const y=13+row*H/138
  const radius=W*.469*Math.pow(y/H,.826)*(row>123?.364:1)
  for(let s of [-1,1]){
   let d=radius*R.b(.132,1.067),start=y+R.b(-3,5),tilt=R.b(-.24,.309)
   const shade=R.pick(['#4e6959','#4f6259','#386455','#426557','#5d735d','#506956'])
   for(let a=0;a<d;a+=1.8){
    let x=trunk(start)+s*a,t=start+Math.sin(a*.109)*2.8+tilt*a
    c.fillStyle=shade
    c.fillRect(x,t,2.6,2.5)
    if(a>3)for(let j=0;j<4;j++){
     const height=R.b(-.021,.121)*d*Math.pow(1.01-a/d,.622)
     c.fillStyle=j?shade:R.pick(['#5e7760','#325747','#78907a','#6f876f','#617562'])
     c.fillRect(x+R.b(-2,2),t+height,R.b(1.7,4.6),R.b(1.52,4.81))
    }
   }
  }
 }
}

function screen(f,l){
 // Positive along this local face leads back to the corner.
 const q=f.sub(0,-D,pi/2)
 const R=rng(2620)
 q.front(10.183,13.567,-.049,20.378,18.972,0xd6d3c9,M.STUCCO)
 q.box(6.281,14.697,.057,12.621,16.979,.427,0x764934,M.METAL)
 // Copper sheets stagger up each row rather than repeating one panel.
 const boundary=[0,1.606,2.912,4.222,5.197,6.223,7.777,8.902,10.142,11.216,12.577]
 for(let i=1;i<boundary.length;i++){
  let a=boundary[i-1],b=boundary[i]
  for(let j=0;j<7;j++){
   const y=H+j*pitch,gap=j===0&&i>=5&&i<=8
   let low=gap?H+2.08:y
   const h=y+pitch-low
   q.box((a+b)/2,low+h*.5,.298,b-a-.022,h-.021,.083,R.pick(copper),M.METAL,29)
  }
 }
 q.box(6.613,5.197,.089,4.659,2.193,.419,ink,M.METAL)
 pane(q,6.614,4.381,4.242,6.162,2,ink,23,l,.314,0,.082,0x8baaa6)
 // A narrow light wall, four projecting balconies and the full-height mural.
 q.box(13.068,13.704,.087,3.889,18.893,.247,ivory,M.CLAP)
 q.box(16.575,12.193,.096,5.275,15.988,.23,0x93aba0,M.STONE)
 q.front(16.826,12.182,.215,4.883,15.862,0xffffff,M.SIGN,pic('nobu-redwood',224,633,redwood))
 const stack=q.sub(13.424,.209)
 for(let i=1;i<=4;i++){
  const a=stack.sub(0,0,0,H+i*pitch)
  pane(a,0,1.503,.012,2.397,2,ink,23,l,.082,0,.057,0x998d7f)
  a.box(0,.389,.705,1.934,1.121,1.013,ivory,M.STUCCO)
  a.box(0,.969,.719,1.948,.046,1.04,pale,M.STONE)
 }
 q.box(15.777,21.67,.117,5.721,2.71,.247,ivory,M.STUCCO)
 if(l){
  for(let j=0;j<11;j++)q.box(11.838,5.247+j*1.128,.229,1.353,.013,.032,0xb0aa9d,M.STONE)
  q.box(15.337,21.213,.235,.019,1.674,.028,cap,M.METAL)
 }
}
function rear(f,l){
 const q=f.sub(span,-D,pi)
 for(let j=0;j<7;j++){
  const y=H+j*pitch,e=j<6?1.739:.331
  const r=q.sub(span/2,.029,0,y)
  const count=j<6?8:4,N=span/count
  r.front(0,1.291,-.035,span+.05,2.768,0xc9c3b9,M.STUCCO)
  for(let i=0;i<count;i++){
   const p=r.sub(N*(i+.5-count/2),0)
   p.front(0,1.241,.021,N-.19,2.43,i%2?0xb2afa6:0x8d9692,M.WINDOW)
   p.box(0,1.232,.04,.064,2.382,.082,ink,M.METAL)
   if(l||!(i%2))p.box(N/2-.027,1.151,e*.491,.097,2.574,e+.121,j<6?0x90887d:bronze,M.METAL)
   if(l)for(let s of [-1,1])p.box(s*(N/2-.127),1.221,.066,.067,2.372,.079,ink,M.METAL)
  }
  if(j===6)continue
  r.box(0,-.108,e*.493,span+.226,.23,e+.197,pale,M.STONE)
  railing(r.sub(.012,e),l>1?1:0,span,16)
 }
 const stair=q.sub(.668,.68)
 stair.box(0,11.926,-.304,1.412,15.13,2.357,0xb8a99c,M.STUCCO)
 // The stair core drops behind the lot boundary at the neighboring roof.
 const side=f.sub(span,-D/2,-pi/2)
 side.front(0,13.597,.11,D+.046,19.073,0xbea997,M.STUCCO)
 for(let i=0;i<4;i++){
  let x=-7.535+i*4.89
  side.box(x,13.589,.146,4.873,19.076,.061,copper[i+2],M.METAL)
  if(l)for(let j=0;j<6;j++)side.box(x,6.761+j*pitch,.184,4.861,.024,.034,bronze,M.METAL)
 }
}
function cornice(f,l){
 // Soffit of the broad roof folds over the front and returns to Emerson.
 const n=52,wRoof=31.176,a=-1.319,y=23.183
 const r=f.sub(a+wRoof*.5,0)
 r.box(0,y+.089,-8.711,wRoof,.411,24.348,0x75462f,M.PLANK)
 r.box(0,23.413,-8.722,wRoof+.066,.093,24.431,cap,M.METAL)
 r.flat(0,23.465,-8.713,wRoof-.282,24.163,0xb0ac9e,M.GRAVEL)
 const S=rng(2461962)
 if(l)for(let j=0;j<n;j++){
  const u=(j+.5-n*.5)*wRoof/n,p=r.sub(u,0)
  p.box(0,y+.052,3.49,wRoof/n-.012,.387,.086,S.pick(copper),M.METAL,29)
  let z=3.478
  for(let rows=0;rows<3;rows++){
   let depth=rows<2?S.b(1.813,3.133):z+5.721
   const tone=tint(S.pick(copper),1.19)
   p.box(0,y-.147,z-depth/2,wRoof/n-.013,.147,depth-.018,tone,M.PLANK,47)
   z-=depth
  }
 }
 // Only a few plant screens rise above the flat roof.
 for(let [x,z,A,B,h]of [[-12.002,161.426,4.166,2.611,1.725],[-15.717,160.673,3.004,1.804,.817],[-20.616,161.258,1.791,1.068,1.393],[-30.801,158.811,3.154,1.062,.842]]){
  const q=new Frame(f.b,x,z,0,23.449)
  q.box(0,h/2,0,A,h,B,0xb9b6a9,M.TIN)
  q.box(0,h-.012,0,A+.052,.096,B+.049,cap,M.METAL)
  if(l)for(let j=0;j<2;j++){
   let d=(j-.5)*A*.455
   q.pole(d,0,h-.014,.065,B*.249,edge,M.METAL,B*.266,12)
   for(let i=-1;i<=1;i++)q.box(d,h+.071,i*B*.124,.458*B,.028,.032,silverGray,M.METAL)
  }
 }
}
const silverGray=0x8a8d87
export function nobuTower(b,l){
 const f=new Frame(b,-9.713,153.534,pi)
 f.box(span/2,13.524,-10.824,span,19.301,17.731,0x756b63,M.STUCCO)
 north(f,l)
 screen(f,l)
 rear(f,l)
 cornice(f,l)
}
