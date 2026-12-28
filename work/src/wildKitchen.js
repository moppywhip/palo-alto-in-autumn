import {M,sin,cos,TAU,pi,smooth,abs,mix,sqrt,rng,tint,blend,max,min} from './palette.js'
import {dish,lathe,surface,brioche,gloss,herb,toast,char,dough} from './tableware.js'
import {rocket,drape,crag,seed} from './garnish.js'

// Wildseed's bao are a folded half round of steamed dough. A single
// swept section gives a continuously rounded hinge behind the filling.
function steamed(f,l){
 const c=0xfff3d6,p=0xf3e2c0
 const section=[
  [40,6,p],[36,3],[28,1],[10,.26],[-12,.67],[-24,3.17],[-33,10],
  [-38,21],[-40,32],[-39,42],[-35,51],[-28,58],[-14,64],[3,70],
  [16,74],[25,74],[30,71],[31,67],[30,63],[25,59,p],[14,55,p],[-1,50,p],
  [-15,43,p],[-22,38,p],[-24,32,p],[-22,25,p],[-19,21,p],[-5,18,p],
  [10,18,p],[32,18,p],[39,16,p],[42,12],[42,9]
 ]
 surface(f,section.length,[12,21,39][l],(u,t,j,k)=>{
  const v=pi*(t-.5),x=58.9*sin(v),h=.5+.5*cos(v),[z,y,d]=section[k]
  const r=.043+.957*Math.pow(max(0,cos(v)),.836)
  const pinch=2.27*sin(3*v+u*3)+1.41*cos(u*15+v*5)
  return [x,7+(y-7)*h+pinch*(1-h)+cos(3*v+2*u),z*r-5*(1-r),d??c,d?.714:.875+.144*smooth(1,55,y)]
 },dough,true,true)
}
function cucumber(f,l){
 const n=l===2?34:14
 lathe(f,[[.1,0],[15,0],[16.13,.82],[16.41,4],[15.93,5],[14.7,5.34,0xbac65a],[12.43,5.63,0xe3e580],[.2,5.84,0xd8e98b]],0x3e6120,gloss,n,
   (a,r,y,c)=>[r*cos(a),y+r*cos(a)*.162,r*sin(a),c])
 if(l)for(let j=0;j<9;j++){
  let a=TAU*j/9,x=8*cos(a)
  seed(f,x,5.89+.162*x,8*sin(a),a,0xf9f3ba,gloss,4.5)
 }
}
function maitake(f,R,l){
 const base=R.pick([0xb26123,0xf69f33,0x9d5123,0xd9762b]),w=R.b(8,14)
 crag(f,0,0,0,w+3.14,8.43,w,base,l,toast,.253)
 // The battered fronds wave up and out from the darker stem.
 for(let i=0;i<5;i++){
  const p=f.sub(0,1,i*1.044,0)
  const y=R.b(3.4,11),r=R.b(8,14.5)
  surface(p,l?7:3,5,(u,v)=>{
   const z=(u-.5)*r*v*1.778
   return [v*12,y*v+1.67*sin(v*7+z*.648),z,blend(base,0xe4a849,v*.921)]
  },toast,false,true)
 }
 if(l===2)for(let j=0;j<19;j++){
  const a=j*2.478,d=R.b(.68,1.158)
  crag(f,w*d*cos(a),R.b(2.7,9.3),w*d*sin(a),R.b(1.1,3),R.b(1,3.9),R.b(1.3,3.31),R.pick([0xf6ce6b,0xd89130,0xb67626,0xe9ab49]),0,toast,.172)
 }
}
function slaw(f,R,l){
 const c=[0x772556,0x752647,0xcb588f,0x9eb354,0xc9d465,0xf79c34,0xce4721,0xf6901c,0xf07222]
 for(let i=0;i<(l?49:23);i++){
  let p=f.sub(R.b(-30,36),R.b(15,37),R.b(.32,2.837),R.b(19,29))
  drape(p,R.b(16,37),R.b(2,5.8),R.b(2,6),R.b(-7.6,5),R.pick(c),l,i%3?gloss:herb)
 }
}
function greens(f,R,l){
 const g=f.sub(0,0,R.b(-.59,.5))
 g.pipe([-11,-3,0],[12,.37,1],.746,0x88a138,herb,.57,5)
 for(let j=0;j<5;j++){
  const a=j*1.28
  rocket(g.sub(10,1,a),R.b(12,18),7,R.b(1,2.36),1.77,R.pick([0x348128,0x338236,0x659635,0x477728]),l,1)
 }
}
function chili(f,U,R,l){
 const a=t=>[t*102-51,42+2*sin(t*24)+3.3*sin(t*10)+U,33+12*sin(t*21)+1.97*cos(t*3)]
 let n=l===2?36:18
 for(let j=0;j<n;j++)f.pipe(a(j/n),a((j+1)/n),1.713,0xe74a15,gloss,1.74,l?7:4)
 if(l)for(let j=0;j<42;j++){
  let [x,y,z]=a(R.b(.067,.942))
  seed(f,x,y+R.b(.61,2.79),z+R.b(-4,3),R()*pi,j%3?0xffe4af:0x393226,toast)
 }
}
export function bao(root,l){
 const g=dish(root,145,true,l),R=rng(9913)
 for(let d of [-1,1]){
  const q=g.sub(d*61,-9+9*d,.119-d*.21)
  steamed(q,l);slaw(q,R,l)
  for(let i=0;i<6;i++)maitake(q.sub(17.5*i-43.5,30+5*cos(i*4),R()*TAU,31.58+3*sin(i*2)),R,l)
  for(let j=0;j<3;j++)cucumber(q.sub((j-1)*30+4,20,R()*TAU,37.24+j*1.56),l)
  chili(q,1.71,R,l)
  for(let j=0;j<7;j++)drape(q.sub(R.b(-41,28),R.b(29,36),R.b(.39,2.431),45),R.b(22,37),R.b(2,3),4.1,-9.23,0xee7822,l)
  greens(q.sub(19,34,.581,48),R,l)
  greens(q.sub(-28,37,1.66,47),R,l)
 }
 // Loose slaw and a few toasted sesame seeds on the rim.
 for(let i=0;i<28;i++){
  let a=R.b(.43,2.96),r=R.b(78,110),x=cos(a)*r,z=sin(a)*r
  seed(g,x,1.26+max(0,r-97)*.12,z,R.b(0,pi),i%2?0xc09747:0x413426,herb)
 }
 greens(g.sub(-30,69,-.24,5),R,l)
}


function rack(f,l){
 // Two bent wire triangles and an upper hoop support the aluminium pan.
 const p=(k,r,y)=>[r*cos(k*TAU/3+.219),y,r*sin(k*TAU/3+.219)]
 for(let j=0;j<3;j++){
  const a=p(j,108,3),b=p(j+1,108,3),c=p(j+.5,106,94)
  for(let [x,z]of [[a,b],[b,c],[c,a]])f.pipe(x,z,2.823,0xcbd3d6,M.CHROME,2.823,l?9:5)
  f.ball(...a,3.2,0x777268,M.METAL)
 }
 lathe(f,[[102,88.1],[106,88],[109.7,91],[108.13,94],[103.23,94],[102,90]],0xb8bfc1,M.CHROME,l?44:17)
 lathe(f,[[.12,94],[120,94],[143,94.8],[156.5,97.6],[159.5,101.3],[159.21,102.8],[156,103.4],
  [152,101.3],[141,98.92],[117,98.08],[.17,98.01]],0xb6b6b0,M.METAL,[28,56,100][l])
 lathe(f,[[157,101.45],[159.58,101.96],[159.28,103.42],[158,103.94],[155.58,103.61]],0xe3e4e1,M.CHROME,[28,56,100][l])
 return f.sub(0,0,0,98.27)
}
function cap(f,l){
 const shape=[[1,-1.1],[8.2,-1],[10,.1],[9.53,2.13],[8.742,4.584],[6.721,6.891],[3.119,7.961],[.04,8.298]]
 lathe(f,shape,0x936138,gloss,l?14:7,(a,r,y,c,o,j)=>[cos(a)*r,y+sin(a)*r*.39,sin(a)*r*.841,j<3?0x643420:c])
 f.pipe([-.3,1.5,0],[2.64,2.3,13],2.76,0xe0c394,toast,3.637,l?7:4)
}
function broccoli(f,R,l){
 f.pipe([0,0,0],[36,3,0],2.53,0x859333,herb,2.91,l?8:4)
 for(let i=-1;i<=1;i++){
  f.pipe([21,2,0],[40,5,i*6],1.583,0x788329,herb,1.516,5)
  crag(f,40,5,i*6,6.1,4.51,3.81,0x405813,0,herb)
  if(l===2)for(let j=0;j<9;j++){
   let u=R()*TAU
   f.ball(39+4*cos(u),8.75+R(),i*6+2.56*sin(u),R.b(1.312,2.018),R.pick([0x3c580f,0x566610,0x222d0b,0x53741c]),herb,1.57,1.72,4)
  }
 }
}
export function pizza(root,l){
 const b=rack(root,l),R=rng(761),N=[28,56,106][l]
 // Thin oval crust with a raised, leopard-spotted outer lip. The inward
 // return carries the chimichurri under the cream and melted shreds.
 const profile=[[.11,.22],[95,.311],[129,.86],[141,2.21],[144,4.7],[145,7.7],[142,12.84],
  [137,15.31],[131,16.1],[125,13.814],[122,11],[112,8.56],[93,8.12],[64,7.78],[33,7.8],[.1,8]]
 const cols=[0x9a4a13,0xa74f16,0x9e511c,0x79350d,0xb9611d,0xd98d36,0xe9b45e,0xf4c077,0xfad986,
  0xe0b863,0x8b952d,0x6a7b24,0x536624,0x637032,0x909033,0x72772e]
 const edge=a=>1+.016*sin(a*5)+.009*cos(a*11)+.012*sin(a*4)
 lathe(b,profile,0,brioche,N,(a,r,y,c,o,j)=>{
  const crest=smooth(110,137,r),d=crest*(1.9*sin(10*a)+1.2*cos(17*a+.3)+1.63*sin(7*a))
  const spots=(j>2&&j<8&&cos(a*19+.11*y)>.81&&sin(a*4.33)<.51)
  return [cos(a)*r*edge(a),max(.17,y+d+R.b(-.86,.863)),sin(a)*r*edge(a)*.963,
   tint(spots?0x7e3a19:cols[j],R.b(.862,1.061))]
 })
 if(l)for(let j=0;j<86;j++){
  let a=R()*TAU,r=R.b(127,141)*edge(a)
  let y=14.3+(1.9*sin(10*a)+1.2*cos(17*a+.3)+1.63*sin(7*a))
  const q=b.sub(r*cos(a),.964*r*sin(a),a+pi/2,y)
  crag(q,0,-1,0,R.b(1.1,5),R.b(1.78,3.44),R.b(1.16,4),R.pick([0x522108,0x884216,0x9f4a14,0xe9ab58,0xefbe72]),0,toast,.077)
 }
 // Six shallow cuts that stop short of the serving pan.
 for(let j=0;j<6;j++){
  const p=b.sub(0,0,TAU*j/6+.128)
  p.beam([1,8.422,0],[115,9.056,0],.85,1.398,0x49391c,char)
  p.beam([115,9,0],[133,16.738,0],.83,1.4,0x955321,char)
 }
 for(let j=0;j<(l===2?134:74);j++){
  let a=j*2.39996,r=R.b(.671,1)*sqrt((j+.23)/(l===2?134:74))*126
  let q=b.sub(cos(a)*r,sin(a)*r,R()*pi,8.56)
  crag(q,0,1,0,R.b(6,23),R.b(2.76,5.241),R.b(7.61,13.74),
      R.pick([0xf6edc4,0xece0b1,0xe6ce91,0xbcc26a,0x91a133,0x546928,0x99a062]),0,gloss,.107)
 }
 for(let j=0;j<31;j++){
  const a=j*2.4,r=sqrt((j+.27)/31)*110
  let q=b.sub(r*cos(a),r*sin(a),R()*TAU,R.b(12,15.9))
  if(j%3===0)broccoli(q.sub(-17,0),R,l)
  else cap(q,l)
 }
 for(let j=0;j<(l===2?127:l===1?61:44);j++){
  let a=2.3999*j,r=sqrt((j+.25)/(l===2?127:l===1?61:44))*116
  const angle=a+R.b(.47,5.36)
  const g=b.sub(r*cos(a),r*sin(a),angle,R.b(16,25)+6*(1-r/128))
  let c=R.pick([0x395f14,0x40681c,0x617e27,0x537525,0x59752c,0x345216,0x437a1d])
  let L=R.b(37,62)
  g.pipe([-6,0,0],[12,3,0],.842,0x86a238,herb,.623,4,false)
  rocket(g.sub(6,0),L,R.b(5,11),R.b(-3,10.54),R.b(2,10.11),c,l,3+j%3)
 }
 // Fine coconut parmesan and strips of lemon zest.
 if(l)for(let j=0;j<(l===2?521:136);j++){
  const a=R()*TAU,r=R.b(16,146)
  const h=r>125?13.9:r>106?R.b(12,24):R.b(21,35)
  seed(b,cos(a)*r,h,sin(a)*r,R()*TAU,j%19?0xf7edc7:0xffd044,toast,R.b(1.5,5.813),R.b(.536,1.591))
 }
}
