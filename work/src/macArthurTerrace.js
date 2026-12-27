import {M,pi,TAU,abs,sin,cos,tint,rng,max,min} from './palette.js'
import {post,cream,batten,seam,brown,brass,iron,pendant} from './macArthurMillwork.js'
import {macFloor as F,back,deck,deckStep,lower,terrace,gardenFloor as y} from './macArthurPlan.js'
import {bush,tuft,greens} from './garden.js'
const columns=[-11.227,-5.137,1.004,6.749]
const heaters=[[-10.887,-17.011],[-4.418,-20.427],[.775,-16.978],[6.281,-18.922]]
const timber=0x725140,wire=0x4c473e,shale=0x92877d
function patioGrade(q,l){
 const delta=(F-y)/4
 q.box(-.142,(F+.116)/2,(deck+back)/2,23.432,F-.116,back-deck+.023,0x957459,M.PLANK)
 q.flat(-.142,F+.003,(deck+back)/2,23.432,back-deck+.011,0xc3ac95,M.AGGREGATE)
 q.box(-2.267,.11,(terrace+lower)*.5,18.979,.107,lower-terrace+.009,0xc5af96,M.AGGREGATE)
 for(let z of [back-.181,-11.498,deck+.122,lower-.114,terrace+.222]){
  const upper=z>=deck
  q.flat(-2.266,(upper?F:y)+.007,z,19.001,.259,0x954f36,M.BRICKWALK)
 }
 for(let x of [-11.499,-5.136,1.004,6.917]){
  q.flat(x,F+.012,(deck+back)/2,.254,back-deck,0xab6247,M.BRICKWALK)
  q.flat(x,y+.012,(terrace+lower)/2,.253,lower-terrace,0xb76f4e,M.BRICKWALK)
 }
 for(let j=1;j<=3;j++){
  const h=F-j*delta,z=deck-(j-.5)*deckStep
  q.box(-2.263,(h+.091)*.5,z,19.025,h-.091,deckStep+.004,0xa97254,M.BRICK)
  q.flat(-2.263,h+.006,z,19.028,deckStep+.01,0xb38363,M.CONCRETE)
  q.box(-2.262,h-.011,z-deckStep*.5,19.039,.034,.039,0xddd1b9)
 }
 for(let x of columns){
  const a=[x,F+.869,deck+.031],b=[x,y+.869,lower-.021]
  q.pipe(a,b,.022,wire,M.METAL,.023,7)
  q.pole(x,a[2],F,.867,.022,wire,M.METAL)
  q.pole(x,b[2],y,.866,.022,wire,M.METAL)
 }
}
function canopy(q,l){
 // Wide beams and a secondary grid of slim lacquered battens carry
 // separate milky translucent panels over the stepped dining areas.
 const a=-11.626,b=7.118
 for(let x of columns){
  for(let [z,h,u]of [[-13.71,3.348,F],[-16.194,3.276,y],[-21.081,2.884,y]]){
   q.box(x,(h+u)*.5,z,.173,h-u,.186,post,M.PLANK)
   q.box(x,u+.081,z,.223,.153,.227,cream)
   q.box(x,h-.151,z,.202,.154,.214,cream)
   for(let d of [-1,1]){
    if(x+d*.691>=a&&x+d*.691<=b)q.beam([x,h-.523,z],[x+d*.671,h-.104,z],.077,.103,cream)
   }
  }
  q.beam([x,3.482,-11.044],[x,3.27,-16.232],.178,.144,cream,M.PLANK)
  q.beam([x,3.27,-16.231],[x,2.843,-21.243],.139,.161,cream,M.PLANK)
 }
 const top=z=>z< -16.23?3.269+(z+16.23)*.085:3.27+(z+16.23)*.041
 const n=12,w=b-a
 for(let j=0;j<=n;j++){
  const z=-11.487-j*.821,h=top(z)
  q.box((a+b)/2,h+.072,z,w,.093,j%3?.076:.156,post)
  if(j%3===0)q.box((a+b)/2,h-.067,z,w+.061,.117,.155,cream)
 }
 for(let i=0;i<10;i++){
  const x=a+i*w*.1,X=x+w*.1
  for(let [z,Z]of [[-11.467,-16.196],[-16.196,-21.327]]){
   q.b.quad(q.p(x,top(z)+.143,z),q.p(X,top(z)+.143,z),q.p(X,top(Z)+.143,Z),q.p(x,top(Z)+.143,Z),i%3?0xcaffab:0x85ff7c,78)
   q.beam([x,top(z)+.125,z],[x,top(Z)+.125,Z],.051,.076,post)
  }
 }
 // Black radiant heaters on the centre beams.
 for(let x of [-8.175,-2.117,3.931]){
  for(let z of [-15.149,-19.499]){
   const h=top(z)-.2
   q.box(x,h,z,1.479,.136,.238,iron,M.METAL)
   q.box(x,h-.077,z,1.341,.033,.171,0x7e4938,M.METAL)
   for(let d of [-1,1])q.box(x+d*.54,h+.112,z,.052,.159,.055,wire,M.METAL)
   if(l===2)for(let j=-12;j<=12;j++)q.box(x+j*.055,h-.101,z,.014,.013,.19,iron,M.METAL)
  }
 }
 if(l)for(let z of [-13.146,-16.464,-19.866]){
  const y=top(z)-.093
  for(let i=1;i<columns.length;i++){
   const x=columns[i-1],X=columns[i],point=j=>[x+(X-x)*j/7,y-.214*sin(j*pi/7),z]
   for(let j=1;j<=7;j++){
    const p=point(j)
    q.pipe(point(j-1),p,.008,iron,M.METAL,.008,4)
    if(j<7){
     q.pole(p[0],z,p[1]-.057,.057,.023,wire,M.METAL,.019,6)
     q.ball(p[0],p[1]-.081,z,.03,0xffd490,M.GLOW,.047,.031,5)
    }
   }
  }
 }
}
function heater(q,l){
 q.pole(0,0,0,.124,.319,iron,M.METAL,.285,l?14:8)
 q.pole(0,0,.114,.606,.261,wire,M.METAL,.245,l?14:8)
 q.pole(0,0,.723,.053,.269,shale,M.METAL,.269,13)
 q.pole(0,0,.776,1.133,.043,iron,M.METAL,.044,7)
 q.pole(0,0,1.684,.103,.169,wire,M.METAL,.151,13)
 q.pole(0,0,1.796,.214,.133,0x77432f,M.METAL,.143,12)
 q.pole(0,0,2.061,.111,.452,wire,M.METAL,.284,l?19:10)
 q.pole(0,0,2.162,.042,.282,shale,M.METAL,.065,l?16:8)
 if(l>1){
  for(let j=0;j<18;j++){
   const a=TAU*j/18
   q.pole(.153*sin(a),.153*cos(a),1.762,.332,.009,iron,M.METAL,.009,4)
  }
  for(let y of [1.856,1.946])q.pole(0,0,y,.013,.163,iron,M.METAL,.163,13,false)
 }
}
function boundary(f,w,l,seed){
 f.box(0,1.31,0,w,2.397,.081,0x705042,M.PLANK)
 for(let h of [.357,1.398,2.469])f.box(0,h,.067,w+.051,.104,.079,timber,M.PLANK)
 f.box(0,2.557,0,w+.079,.126,.236,0x94694c,M.PLANK)
 f.box(0,2.877,0,w,.532,.043,0x56392b,M.FENCE)
 f.box(0,3.162,0,w+.08,.113,.162,timber,M.PLANK)
 f.box(0,.262,.329,w-.18,.212,.564,timber,M.PLANK)
 f.flat(0,.377,.313,w-.271,.506,0x5e4637,M.SOIL)
 const R=rng(seed)
 const n=Math.ceil(w/.225)
 if(l)for(let j=0;j<n;j++)f.box((j+.5)*w/n-w/2,1.366,.052,.021,2.021,.029,0x4b3328)
 for(let i=0;i<Math.ceil(w/2.2);i++){
  const x=(i+.5)*w/Math.ceil(w/2.2)-w*.5
  f.box(x,1.659,.043,.141,3.009,.146,batten,M.PLANK)
  if(i%2===0)pendant(f,x,2.186,.129,l,.86)
 }
 for(let j=0;j<Math.ceil(w/.638);j++){
  const x=(j+.5)*w/Math.ceil(w/.638)-w*.5
  bush(f,x,.339,.38,.309,R.b(.313,.559),R.pick(greens),R,l||1,j%4===1?0xfef1d3:0)
  if(j%2===0)bush(f,x,2.768,.061,.588,R.b(.531,.878),R.pick(greens),R,l||1)
  if(l===2)tuft(f,x-.134,.371,.522,.228,.33,0x75924d,R)
 }
}
export function terraceWalls(g,q){
 for(let [x,z]of heaters)g.post(q,x,z,.302)
 g.rect(q,-2.279,-21.118,18.874,.579,.053)
 g.rect(q,-11.337,-18.301,.714,6.038,.044)
 g.rect(q,6.838,-18.334,.69,6.145,.048)
}
export function terraceWork(q,l){
 patioGrade(q,l)
 canopy(q,l)
 for(let [x,z]of heaters)heater(q.sub(x,z,0,y),l)
 boundary(q.sub(-2.28,terrace),18.901,l,979)
 boundary(q.sub(-11.723,-18.061,-pi/2),6.786,l,102)
 boundary(q.sub(7.213,-18.034,pi/2),6.743,l,173)
 for(let d of [-1,1])q.box(d*9.407,3.488,-11.622,4.011,.181,.266,cream)
}
