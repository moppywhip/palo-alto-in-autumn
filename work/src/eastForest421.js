// 421–425B Forest. The garage wing nearly disappears behind the long
// brick roof at street level. Its upper floor is set on a rectangle
// with a cut in the south-east corner for the short outside stair.
import {Frame,unit} from './mesh.js'
import {pi,M,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash} from './carpentry.js'
import {transomDoor,sconce,downspout} from './woodwork.js'
import {skin,pair} from './eastHomeParts.js'
import {slider,boxDoor,rail} from './eastHomeModern.js'
import {overheadPanels} from './eastHomeEmma.js'
import {drive421,parking425} from './eastForestGardens.js'
import {pots,tuft} from './garden.js'
const h=pi/2,brick=0xd59887,terra=0xbe856b
const roof=0x928574,rake=0xe6d9bb,pine=0x296044,celadon=0x49805f
const stone=0xc1b091,white=0xf6edd8,iron=0x473b32,plaster=0xe7dacc
const center=418.7705,east=422.646,west=414.895,fr=269.497,bk=247.502
const span=east-west,d=fr-bk
function shingle(q,l){
 const X=4.418,H=6.334,h=2.733,k=H-h,D=d+.553
 for(let s of pair){
  const edge=s*X,b=q.b
  const N=unit(k*s,X,0)
  b.quad(q.p(edge,h,.29),q.p(edge,h,-d-.263),q.p(0,H,-d-.263),q.p(0,H,.29),roof,M.ROOF,N,[0,0,D/2.507,2.496])
  b.quad(q.p(edge,h-.133,.283),q.p(edge,h-.133,-d-.258),q.p(0,H-.133,-d-.258),q.p(0,H-.133,.283),stone,M.PLANK,N.map(t=>-t))
  q.box(edge,h-.073,-d*.5,.104,.161,D,rake,M.PLANK)
  if(l){
   q.box(s*(X+.062),h-.061,-d*.5,.133,.123,D+.066,0xe7dfcc,M.METAL)
   for(let i=0;i<31;i++){
    let z=(-d+.774)*(i/30)-.364
    q.beam([edge,h-.157,z],[edge*.856,h+.344,z],.103,.092,rake,M.PLANK)
   }
  }
 }
 for(let s of pair){
  const t=q.sub(0,s===1?0:-d,s===1?0:pi),a=span/2,b=3.093
  t.b.tri(t.p(-a,b,0),t.p(a,b,0),t.p(0,H-.052,0),brick,M.BRICK,[-t.v,0,t.u],[-a/2.1,b/2.1,a/2.1,b/2.1,0,(H-.052)/2.1])
  for(let side of pair){
   t.beam([X*side,h-.086,.259],[0,H-.086,.259],.211,.144,rake,M.PLANK)
   if(l){
    t.beam([X*side,h+.024,.317],[0,H+.024,.317],.086,.073,stone,M.PLANK)
    // Small broken returns on the end of the shake courses.
    for(let j=0;j<17;j++){
     const v=j/17,x=X*side*(1-v),y=h+k*v+.031
     t.beam([x,y,.344],[x-X*side*.051,y+k*.051,.344],.073,.058,tint(roof,1.237+j%3*.054),M.ROOF)
    }
   }
  }
 }
 q.pipe([0,H+.024,.351],[0,H+.024,-d-.319],.081,tint(roof,1.179),M.ROOF,.081,8)
 if(l===2)for(let i=0;i<34;i++)q.box(0,H+.073,.184-i*(D-.349)/33,.102,.075,.022,0xb4a187,M.ROOF)
}
function stack(f,l,z){
 const q=f.sub(422.347,z),col=0xc99071
 q.box(0,4.96,0,.694,3.408,.774,col,M.BRICK,15)
 q.box(0,6.664,0,.747,.126,.836,tint(col,1.113),M.BRICK)
 q.box(0,6.789,0,.712,.125,.804,stone,M.STONE)
 if(l){
  q.box(0,6.875,0,.467,.132,.549,0x645445,M.METAL)
  q.box(0,6.94,0,.628,.071,.687,iron,M.METAL)
  q.box(0,3.555,0,.768,.172,.889,0x775c46,M.METAL,15)
  for(let s of pair){
   let p=q.sub(0,.387*s,s>0?0:pi)
   if(l===2)for(let j=0;j<29;j++){
    let x=(j%2-.5)*.128
    p.front(x,3.959+j*.09,.005,.131,.058,tint(col,j%4?.896:1.14),M.BRICK)
   }
  }
 }
}
function fan(q,l){
 q.box(0,4.195,.102,1.093,.087,.213,rake,M.STONE,31)
 const t=q.sub(0,.071,0,4.206)
 const n=16
 for(let i=0;i<n;i++){
  const a=i*pi/n,b=(i+1)*pi/n
  const P=(u,r,z)=>t.p(cos(u)*r,sin(u)*r,z)
  t.b.tri(t.p(0,0,0),P(a,.455,0),P(b,.455,0),0xb9a083,M.PLANK)
  t.b.quad(P(a,.477,.078),P(a,.633,.072),P(b,.633,.072),P(b,.477,.078),tint(terra,i%3?.871:1.019),M.BRICK)
  t.b.quad(P(a,.444,.039),P(a,.534,.039),P(b,.534,.039),P(b,.444,.039),white,M.PLANK)
  if(l&&i%2===0)t.beam([0,0,.05],[.443*cos(a),.443*sin(a),.05],.041,.067,white,M.PLANK)
 }
 t.disk(0,0,.111,.093,.093,rake,M.PLANK,12)
}
function casements(q,l,w,h,shutter=true){
 const shade=0x69716c
 sash(q,0,0,0,w,h,2,white,l,0,shade)
 q.box(0,-h*.5-.077,.111,w+.243,.098,.213,stone,M.STONE)
 q.box(0,h*.5+.107,.027,w+.345,.182,.083,tint(brick,.861),M.BRICK,31)
 if(l){
  for(let s of pair){
   q.box(0,s*h*.161,.087,w-.071,.042,.056,white,M.PLANK)
   q.box(.012*s,0,.111,.009,h,.029,tint(stone,.911),M.METAL)
  }
  if(l===2)for(let i=0;i<14;i++)q.box((i-6.5)*(w+.285)/14,h*.5+.101,.076,(w+.285)/14-.009,.156,.029,tint(terra,.914+(i%3)*.065),M.BRICK,29)
 }
 if(!shutter)return
 for(let s of pair){
  const W=w*.473,x=(w*.5+W*.5+.096)*s
  const t=q.sub(x,.069)
  t.box(0,.009,0,W,h+.196,.103,pine,M.PLANK,29)
  if(!l)continue
  for(let j of [-1,0,1])t.box(0,j*(h/2+.059),.076,W+.013,.078,.062,celadon,M.PLANK)
  for(let j of pair)t.box((W/2-.034)*j,0,.07,.069,h+.164,.051,celadon,M.PLANK)
  if(l===2){
   for(let j=-10;j<=10;j++)if(j)t.box(0,j*h/21,.058,W-.123,.052,.051,tint(celadon,j%3?.912:.989),M.PLANK,49)
   for(let j of pair)t.disk(s*(W*.5-.035),j*(h*.5-.071),.113,.023,.023,iron,M.METAL,8)
  }
 }
}
function vine(q,l){
 // The climber fans up the brick past both shutters and follows the
 // joints around the white vent. Preserve a large bare middle patch.
 if(!l)return
 const R=rng(421)
 function cane(x,y,v,X,Y,V,t,n){
  const k=Math.hypot(X-x,Y-y),steps=Math.max(2,Math.round(k/.328))
  let last=[x,y,v]
  for(let i=1;i<=steps;i++){
   let r=i/steps,u=x+(X-x)*r+R.b(-.113,.113),w=y+(Y-y)*r+R.b(-.079,.079),a=v+(V-v)*r
   const rad=t*(1-.611*r)
   q.pipe(last,[u,w,a],rad,0x5a3928,M.BARK,.82*rad,5,false)
   if(l===2&&n&&R()>.467){
    let end=Math.max(-3.6,Math.min(3.666,u+R.b(-.918,.823)))
    cane(u,w,a,end,Math.min(5.801-Math.abs(end)*.761,w+R.b(.22,.864)),a+.066,.013,n-1)
   }else if(!n&&l===2&&R()>.42){
    for(let j=0;j<3;j++){
     const point=q.p(u+(j-1)*.051,w+R.b(-.081,.128),a+.018)
     q.b.spray(point,q.a,-.03,.137,.136,R.b(-3,3),R.pick([0x784822,0x995427,0x985629,0xa16b27,0x596339]),M.LEAF,[-q.v,0,q.u])
    }
   }
   last=[u,w,a]
  }
 }
 for(let end of [[-3.37,3.134],[-1.482,4.611],[-.548,5.33],[1.627,4.636],[2.788,3.56],[3.682,2.599],[.577,2.326]]){
  const [x,y]=end
  let a=x*.214
  cane(.413,.167,.279,a+.261,1.971,.169,.031,1)
  cane(a+.261,1.971,.169,x,y,.151,.021,2)
 }
}

function threshold(t,l,id){
 const c=0x426f52
 t.box(0,.188,.479,1.48,.132,1.133,stone,M.CONCRETE,31)
 t.box(0,.296,.291,1.303,.116,.73,tint(stone,1.062),M.CONCRETE,31)
 transomDoor(t,0,.354,c,rake,l,2)
 t.box(0,2.649,.214,1.532,.089,.603,white,M.PLANK,31)
 for(let s of pair)t.box(s*.609,1.413,.117,.062,2.24,.214,rake,M.PLANK)
 if(!l)return
 t.box(-.76,1.64,.11,.16,.208,.083,iron,M.METAL)
 t.box(-.76,1.726,.154,.177,.05,.058,stone,M.METAL)
 sconce(t,.84,2.112,.047,l)
 sign(t,0,1.435,.186,.292,.091,id,white,'Sans',712,12)
}
function surround(t,l,w){
 const W=w/2,c=0x684533
 t.box(0,.846,.007,w,1.443,.079,c,M.PLANK,31)
 t.box(0,1.603,.007,w+.039,.08,.118,0x795b48,M.PLANK)
 if(!l)return
 for(let j=0;j<3;j++)t.box(W*(j-1),.886,.014,.135,1.522,.144,0x936742,M.PLANK)
 if(l===2)for(let j=.025;j<w;j+=.126)t.front(j-W,.87,.053,.017,1.448,0x493b2b)
}
function cottages421(b,r,l,g){
 const f=new Frame(b),q=f.sub(center,fr),door=f.sub(east,fr,-h)
 drive421(f,l,g)
 if(g){
  g.rect(f,422.814,267.807,.267,.817,.052)
  for(let z of [264.939,252.217])g.rect(f,423.081,z,.928,1.487,.046)
  for(let z of [258.394,247.682])g.rect(f,423.294,z,1.154,.186,.062)
  g.rect(f,423.637,258.436,.128,4.619,.073)
  return
 }
 skin(q,0,-d/2,span,d,.115,3.093,brick,M.BRICK)
 q.box(0,.294,-d/2,span+.081,.343,d+.087,tint(brick,.961),M.BRICK,29)
 shingle(q,l)
 for(let z of [250.171,266.521])stack(f,l,z)
 for(let s of pair){
  const t=s>0?q:f.sub(center,bk,pi)
  for(let k of pair)casements(t.sub(2.523*k,0,0,1.648),l,1.318,1.408)
  if(s>0)fan(t,l)
  else{
   const v=t.sub(0,.012)
   v.box(0,4.389,0,.869,.573,.127,stone,M.PLANK)
   if(l)for(let j=0;j<7;j++)v.front(0,4.159+j*.073,.067,.716,.031,iron,M.METAL)
  }
  for(let k of pair)downspout(t,k*(span/2-.04),.022,2.539,rake,l,.257)
 }
 vine(q,l)
 const westSide=f.sub(west,bk,h)
 for(let z of [249.002,252.067,255.781,260.954,264.564,268.11]){
  casements(westSide.sub(z-bk,0,0,1.711),l,1.391,1.251,false)
 }
 serviceSide(f,l)
 for(let z of [248.923,256.047,260.303]){
  casements(door.sub(fr-z,0,0,1.746),l,1.281,1.017,false)
 }
 for(let [z,id] of [[264.939,'421'],[252.217,'423']])threshold(f.sub(east,z,-h),l,id)
 const wall=f.sub(423.637,258.436,-h)
 surround(wall,l,4.619)
 for(let z of [258.394,247.682])surround(f.sub(423.294,z),l,1.154)
 if(!l)return
 const R=rng(421423)
 for(let z of [261.482,261.993,255.271,250.851,253.533,263.748]){
  pots(f,423.101,z,R,l,.751,0xd0a651)
  tuft(f,423.432,.14,z+.122,.313,.451,0x657e46,R)
 }
}
function eastStair(f,l){
 const q=f.sub(422.421,235.833)
 const n=16,H=3.077,h=(H-.136)/n,len=4.821,w=1.108
 q.box(0,H-.105,.338,1.36,.241,.907,stone,M.CONCRETE)
 for(let j=0;j<n;j++){
  let y=H-h*(j+.907),z=.78+len*(j+.5)/n
  q.box(0,y-.069,z,w,.139,len/n+.013,0xc2bea8,M.CONCRETE)
 }
 for(let s of pair){
  const x=s*.581
  q.beam([x,H-.155,.647],[x,.115,5.578],.219,.078,white,M.METAL)
  q.beam([x,H+.939,.657],[x,1.064,5.601],.061,.076,iron,M.METAL)
  for(let j=0;j<5;j++){
   let t=j/4
   q.box(x,H-(H-.11)*t+.404,.65+t*4.931,.048,1.062,.047,iron,M.METAL)
  }
  if(l===2)for(let j=0;j<36;j++){
   let t=(j+.5)/36
   q.box(x,H-(H-.11)*t+.409,.65+t*4.931,.023,1.039,.023,iron,M.METAL)
  }
 }
 const top=q.sub(0,0,0,H)
 boxDoor(top,l,0x51725c,true,'425B')
 sconce(top,-.592,1.784,.064,l)
}
function roof425(f,l,x,z,w,d){
 const q=f.sub(x,z)
 q.box(0,5.711,0,w+.097,.161,d+.12,plaster,M.STUCCO,31)
 q.flat(0,5.803,0,w+.063,d+.064,0xe3ddcf,M.CONCRETE)
 if(!l)return
 for(let s of pair){
  q.box(s*w*.5,5.829,0,.082,.069,d+.129,0x9b9183,M.METAL)
  q.box(0,5.837,s*d*.5,w+.123,.077,.096,0xaea598,M.METAL)
 }
}
function duplex425(b,r,l,g){
 const f=new Frame(b),q=f.sub(417.114,241.431)
 parking425(f,l,g)
 if(g){
  g.rect(f,422.399,238.636,1.226,5.643,.081)
  g.rect(f,416.781,242.333,6.992,.085,.031)
  g.rect(f,420.027,242.64,.161,2.944,.056)
  return
 }
 skin(q,0,-5.2795,9.134,10.559,.096,5.742,plaster,M.STUCCO)
 skin(f,422.361,233.3525,1.464,4.961,.107,5.746,tint(plaster,.968),M.STUCCO)
 roof425(f,l,417.114,236.1515,9.134,10.559)
 roof425(f.sub(0,0,0,.021),l,422.435,233.348,1.36,4.996)
 const rear=f.sub(417.811,230.869,pi)
 rear.box(0,2.938,.13,10.495,.262,.411,tint(white,.952),M.STUCCO)
 for(let i=0;i<4;i++){
  const x=2.566*(i-1.5)
  overheadPanels(rear.sub(x,.006),l,2.229,2.184,tint(white,.93+(i%3)*.025),false,5)
  slider(rear,l,x,4.491,.011,1.704,1.109,2,white,[.212,-.399,.586,.114][i])
  if(l===2)sign(rear,x,2.673,.041,.113,.088,String(i+1),iron,'Sans',670,5)
 }
 const eastSide=f.sub(423.093,233.352,-h)
 for(let x of pair)slider(eastSide,l,x*1.133,4.662,.014,1.38,1.008,2,white,.431)
 const westSide=f.sub(412.547,236.132,h)
 for(let x of [-3.234,-.503,2.961])for(let y of [1.815,4.584])slider(westSide,l,x,y,.008,1.518,1.162,2,white,x>0?.449:-.518)
 eastStair(f,l)
 q.box(0,2.927,.147,9.294,.249,.51,white,M.PLANK)
 q.box(0,3.097,.268,9.432,.077,.752,0xaf9771,M.PLANK)
 for(let i=0;i<3;i++){
  const x=(i-1)*2.783
  slider(q,l,x,4.558,.016,2.262,1.231,3,white,[.261,.506,-.391][i])
  if(i<2)slider(q,l,x,1.636,.063,2.211,1.422,2,white,.227+i*.278)
 }
 boxDoor(q.sub(4.016,.014,0,.232),l,pine,true,'425A')
 sconce(q,3.21,1.947,.145,l)
 q.box(3.921,.176,.426,1.188,.118,.932,0xb5a796,M.CONCRETE)
 for(let x of [-4.49,-1.413,1.399,4.518])q.box(x,1.52,.705,.093,2.81,.102,0x926953,M.PLANK)
 if(l){
  downspout(q,-4.27,.073,5.649,white,l,.085)
  const R=rng(425)
  for(let x of [-3.927,-1.083,1.838])pots(q,x,.895,R,l,.923,0xf1b788)
  for(let [x,z] of [[-2.743,-2.362],[.911,-5.713],[-.277,-5.93],[3.863,-7.817]]){
   q.pole(x,z,5.79,.396,.056,0x9b9183,M.METAL,.064,8)
   q.pole(x,z,6.163,.047,.097,0x736f62,M.METAL,.074,8)
  }
 }
 rail(f.sub(416.781,242.333),l,6.992,.164,.939,0x544539,5)
 rail(f.sub(420.027,242.64,h),l,2.944,.159,.915,0x544539,5)
}
export const forest421={51732:cottages421,51733:duplex425}

function serviceSide(f,l){
 const p=f.sub(east,267.807,-h),enamel=0xdacdbb,brass=0x967654,box=0xc4b9a5
 p.box(0,1.682,.131,.78,1.254,.274,enamel,M.METAL)
 p.box(1.167,1.553,.088,.25,.478,.172,box,M.METAL)
 p.box(1.513,1.567,.089,.234,.466,.17,enamel,M.METAL)
 p.box(-.719,1.76,.121,.191,.362,.231,box,M.METAL)
 if(!l)return
 for(let x of [-.719,-.262,.046,.275,1.173,1.52]){
  let y=x<0?.187:.216
  p.pipe([x,y,.143],[x,1.556,.143],x<0?.025:.03,0x736455,M.METAL)
  for(let k of [.364,.779])p.box(x,k,.14,.089,.037,.099,brass,M.METAL)
 }
 for(let i=0;i<4;i++){
  let x=i%2?.194:-.194,y=i<2?1.983:1.388
  p.box(x,y,.265,.372,.557,.049,tint(enamel,i===2?.89:.958),M.METAL,29)
  p.disk(x,y+.098,.293,.102,.102,0x6a5c4d,M.METAL,10)
  p.disk(x,y+.098,.304,.083,.083,0xb3b19c,M.GLINT,12)
  p.disk(x,y+.098,.312,.059,.059,0x7e8479,M.METAL,10)
  p.front(x+.035,y-.084,.291,.18,.086,0x665644)
  p.front(x+.034,y-.081,.298,.161,.068,white)
  if(l===2)p.front(x+.043,y-.077,.3,.126,.014,iron)
 }
 p.pipe([-.15,2.267,.125],[-.15,3.01,.125],.026,iron,M.METAL)
 const R=rng(4217)
 for(let j=0;j<9;j++)tuft(p,j*.462-1.23,.116,R.b(.379,.589),R.b(.37,.573),R.b(.34,.795),0x506136,R)
 // Two short groups of soil stacks and the little pale satellite dish.
 for(let [x,z,k] of [[422.853,268.523,.307],[420.307,264.628,.211],[420.57,264.331,.277],[420.409,257.047,.287],[420.502,256.649,.268],[421.571,257.516,.243],[421.89,251.49,.241]]){
  const y=6.334-(x-center)*.815
  f.pole(x,z,y-.145,k+.154,.055,rake,M.METAL,.053,8)
  f.pole(x,z,y+k,.062,.082,stone,M.METAL,.084,7)
 }
 const t=f.sub(422.179,255.132,-1.23)
 t.box(0,3.703,0,.235,.143,.221,iron,M.METAL)
 t.pipe([0,3.671,0],[-.196,4.127,.051],.031,stone,M.METAL)
 const disk=t.sub(-.155,.046)
 const v=pi*.19,N=14
 const P=(a,r)=>disk.p(r*.303*cos(a),4.133+r*.338*sin(a)*cos(v),.098*r*r-r*.338*sin(a)*sin(v))
 for(let j=0;j<N;j++){
  const a=j*2*pi/N,b=(j+1)*2*pi/N
  disk.b.tri(P(a,0),P(a,1),P(b,1),plaster,M.METAL)
  disk.b.tube(P(a,1),P(b,1),.013,.013,stone,M.METAL,5,false)
 }
 disk.pipe([0,3.907,.177],[0,4.216,.375],.018,iron,M.METAL)
 disk.box(0,4.225,.384,.092,.109,.095,stone,M.METAL)
}
