// Woody bougainvillea fans meet the open porch on either side, above
// the clipped box hedge. Front foliage follows the long-lived planting
// pattern in archive photographs; individual flowers are illustrative.
import {Frame,unit,segment} from './mesh.js'
import {M,pi,TAU,abs,sin,cos,max,min,hypot,clamp,rng,tint,mix} from './palette.js'
import {bush,tuft,greens} from './garden.js'
import {hoop,bin} from './props.js'
import {house,ox,oz} from './macArthurPlan.js'
import {box,surf,curb} from './macArthurPaving.js'
const stems=0x76553e
const leaves=[0x1e4525,0x396032,0x375432,0x435929,0x30562b,0x425e31]
const bracts=[0xbc2767,0xb41d66,0xcc427d,0x9e226c,0xc42b80,0xdb4288,0xae215a]
const hedge=[0x49622b,0x48572a,0x4f682f,0x516833,0x606d30]
const sideScreen=[
 [-313.828,-64.737,-312.118,-64.423,1.168,.641],
 [-307.019,-64.791,-304.22,-65.041,1.199,.561],
 [-272.26,-66.712,-271.829,-71.773,.611,.627],
 [-268.965,-69.79,-268.444,-87.751,1.11,.562],
 [-268.122,-88.177,-267.913,-96.597,.942,.587],
 [-266.77,-97.37,-266.942,-104.835,.682,.436],
 [-310.191,-105.759,-302.763,-105.672,.816,.663],
 [-300.595,-102.61,-295.171,-102.636,.996,.617],
 [-289.788,-103.216,-282.373,-102.98,1.412,.744],
 [-318.091,-113.839,-315.447,-114.365,.972,.693],
 [-320.684,-115.188,-320.627,-123.362,1.164,.57],
 [-282.243,-131.079,-302.978,-131.078,1.082,.621],
 [-307.174,-44.684,-310.046,-44.496,.766,.483],
 [-290.069,-44.691,-286.051,-44.565,.722,.541],
 [-283.87,-44.4,-273.472,-44.145,.588,.56]
]
function twig(q,R,x,y,z,w,h,a,roll,c,m=M.SHRUB){
 const n=unit(-sin(a),.341,cos(a))
 q.b.spray(q.p(x,y,z),a,R.b(-.482,.308),w,h,roll,c,m,n,R.b(.88,1.03),R()>.5)
}
function blossoms(q,R,p,l){
 const [x,y,z]=p
 const c=R.pick(bracts)
 const a=R.b(-.474,.798)
 if(l<2){twig(q,R,x,y,z,.291,.211,a,R.b(-1,1),c,M.FLOWER);return}
 if(R()<.46)twig(q,R,x,y,z,.2,.131,a,R.b(-1.45,1.45),tint(c,.828),M.FLOWER)
 // The bracts fold around a minute, much paler true flower.
 for(let j=0;j<8;j++){
  let w=R.b(.029,.062),u=x+R.b(-.128,.131),v=y+R.b(-.127,.11),k=z+R.b(.006,.091),A=R.b(-1.491,1.31)
  const pt=(b,h,o)=>q.p(u+w*b*cos(A)-o*sin(A),v+w*h,k+w*b*sin(A)+o*cos(A))
  for(let t=0;t<3;t++){
   const S=2*pi*t/3+R.b(-.318,.284)
   const dx=cos(S),dy=sin(S)
   q.b.quad(pt(0,0,0),pt(.581*dx+.379*dy,.581*dy-.379*dx,.017),pt(dx,dy,.034),pt(.527*dx-.457*dy,.527*dy+.457*dx,.018),tint(c,R.b(.76,1.307)),M.MATTE)
  }
  q.b.tri(pt(.028,-.106,.009),pt(.114,.079,.009),pt(-.095,.088,.009),0xffeda3,M.MATTE)
 }
}
function vines(q,d,l){
 const R=rng(271918+d),side=d===1
 const x=side?6.059:-5.978,z=side?14.145:13.238,H=side?3.917:3.811
 // Keep the ramp clear underneath. The right fan breaks above its top rail.
 const paths=[
  [[x,.132,z],[x-.194*d,.739,z+.077],[x-.338*d,1.514,z-.14],[x-.407*d,2.565,12.332],[x-.287*d,H,12.13]],
  [[x,.343,z],[x+.44*d,1.21,z+.045],[x+1.145*d,1.87,z-.35],[x+1.52*d,2.7,12.431],[x+1.869*d,H+.562,12.031]],
  [[x,.52,z],[x-.67*d,1.202,z+.04],[x-1.298*d,2.118,z-.168],[x-1.731*d,2.78,12.591],[x-2.515*d,H-.245,12.14]],
  [[x,.644,z],[x+1.13*d,1.173,z],[x+2.36*d,1.346,z-.157],[x+3.002*d,2.242,12.71],[x+3.502*d,H-.673,12.339]]
 ]
 if(side)for(let p of paths){
  p[1][2]=14.247
  p[2][2]=14.224;p[2][1]+=.581
  p[3][1]=max(2.96,p[3][1]+.173);p[3][2]=13.866
 }
 for(let s of paths)for(let i=1;i<s.length;i++){
  q.pipe(s[i-1],s[i],.052-.009*(i-1),stems,M.BARK,.052-.009*i,l?7:4)
 }
 if(l)for(let j=0;j<35;j++){
  const s=R.pick(paths),i=j%3+1,t=R()
  const p=s[i].map((a,k)=>mix(a,s[i+1][k],t))
  const c=[R.b(-.252,.327)+p[0],p[1]+R.b(.27,.794),p[2]+R.b(-.307,.257)]
  if(side&&c[1]<2.844)c[2]=max(14.107,c[2])
  q.pipe(p,c,.017,stems,M.BARK,.006,4)
 }
 const crowns=[
  [-1.951,2.936,.169,.796,.819],[-1.307,2.413,.277,.825,1.207],
  [-.737,1.887,.438,.679,1.18],[-.218,2.953,.521,.874,1.157],
  [.252,3.786,.248,.994,.894],[1.171,3.507,.162,1.279,1.197],
  [1.745,4.001,.143,.607,.662],[1.433,2.349,.457,1.17,1.447],
  [2.267,2.79,.105,.785,1.39],[2.842,1.921,.086,.933,1.042]
 ]
 for(let [a,y,s,w,h]of crowns){
  if(side&&y<2.286)y+=.251
  const u=x+a*d,v=12.184+s
  const n=l===2?29:l?16:8
  for(let i=0;i<n;i++){
   let A=2.399*i,r=R.b(.335,.87),dx=w*cos(A)*r,dy=h*sin(A)*r,dz=R.b(-.15,.326)
   let k=R.pick(leaves)
   let plane=side&&y+dy<3.179?max(14.243,v+dz+.88):v+dz
   if(!side&&y+dy<2.92)plane+=.337
   twig(q,R,u+dx,y+dy,plane,.712,.692,R.b(-1,1),R.b(-.8,.8),tint(k,1+dy*.14))
   if(i%3===1&&y+dy>1.296)blossoms(q,R,[u+dx,y+dy+.084,plane+.278],l)
  }
 }
 // Long wild shoots extending over the canopy edge.
 for(let i=0;i<9;i++){
  const A=[x+R.b(-.81,1.55),H-.452,12.267],B=[A[0]+R.b(-.483,.487),R.b(H,H+1.062),R.b(12.148,12.559)]
  q.pipe(A,B,.012,0x634e35,M.BARK,.007,4)
  for(let j=2;j<8;j++){
   const p=A.map((r,k)=>mix(r,B[k],j/7))
   twig(q,R,...p,.198,.312,.4,j%2?.869:-.736,R.pick(leaves))
   if(j>5)blossoms(q,R,p,l)
  }
 }
}
function boxwood(q,l,w,z,d,h,R){
 // Dense hand-clipped sidewall with a looser, sunlit top.
 q.box(0,h*.514,z,w-.078,h-.119,d-.082,0x465226,M.MOSS)
 const n=Math.ceil(w*(l===2?11:6))
 for(let i=0;i<n;i++){
  const x=(i+.5)*w/n-w/2
  for(let j of [-1,1]){
   let a=j<0?pi:0
   for(let k of [.29,.641]){
    twig(q,R,x,k*h,z+j*d*.482,.382,h*.718,a+R.b(-.5,.5),R.b(-.6,.61),R.pick(hedge))
   }
   const A=R.b(-1,1)
   q.b.spray(q.p(x,h+.01,z+j*d*.212),A,-1.419,.478,.559,R.b(-1,1),tint(R.pick(hedge),1.17),M.SHRUB,[0,1,0],1)
  }
 }
}
function frontBeds(b,_,l){
 const q=house(b),R=rng(272007)
 for(let d of [-1,1]){
  vines(q,d,l)
  const u=d<0?-4.016:3.595
  boxwood(q.sub(u,0,0,.126),l,d<0?4.679:3.966,15.531,.811,d<0?.642:.571,R)
  for(let j=0;j<9;j++){
   const x=d*(6.137+j*.52)
   bush(q,x,.132,d===-1?14.647:15.18,R.b(.27,.5),R.b(.332,.814),R.pick(leaves),R,l,j%4===2?0xece7db:0)
  }
  if(l)for(let j=0;j<17;j++){
   const x=d*(1.921+j*.235)
   const h=R.b(.227,.454),z=R.b(14.516,14.985)
   tuft(q,x,.151,z,.26,h,R.pick([0x3e5f2c,0x6b7540,0x2e522c]),R)
   if(j%4===1){
    q.pipe([x,.152,z],[x,h+.353,z+.029],.005,0x46713b,M.MATTE)
    twig(q,R,x,h+.352,z,.222,.162,.01,.331,0xf8ead9,M.FLOWER)
   }
  }
  const g=q.sub(9.306*d,d<0?15.146:15.771,-d*.261)
  g.pole(0,0,.128,.203,.041,0x373d38,M.METAL,.049)
  g.pipe([0,.314,0],[.018,.44,-.116],.108,0x393a33,M.METAL,.119,11)
  g.pipe([.018,.411,-.087],[.011,.461,-.131],.106,0xffdb92,M.GLOW,.097,11)
 }
 for(let j=0;j<7;j++){
  const x=-9.343-j*.69
  bush(q,x,.112,13.916,.546,R.b(.66,1.887),R.pick([0x44663b,0x38512f,0x707c51]),R,l,j%2?0xf4efd9:0)
 }
 // Diagonal rack set back from the western gable.
 for(let i=0;i<4;i++)hoop(q.sub(-16.974+i*.884,15.398,-1.26,.139),l,[0,0x375c5c,0,0][i])
}
function screen(b,p,l){
 const [x,z,X,Z,h,w]=p,q=segment(b,x,z,X,Z),R=rng(Math.round((x+Z)*811))
 let n=Math.ceil(q.len/w)
 for(let i=0;i<n;i++){
  const u=(i+.5)*q.len/n-q.len/2
  bush(q,u,.111,R.b(-.12,.14),w*R.b(.748,1.114),h*R.b(.677,1.18),R.pick(leaves),R,l,R()<.151?0xd9d4c5:0)
  if(l)tuft(q,u,.125,w*.629,.28,.288,R.pick(hedge),R)
 }
}
function mulch(b,_,l){
 const f=new Frame(b,0,0),R=rng(272024)
 for(let [x,z,r,n]of [[-284.815,-62.384,1.297,23],[-305.69,-48.122,.44,11],[-267.924,-117.134,1.471,27]]){
  for(let j=0;j<n;j++){
   const a=j*2.399,rad=r*R.b(.331,.881)
   if(x< -300)tuft(f,x-.061,.169,z+(j-n*.5)*.374,.42,.264,0x96814f,R)
   else{
    const c=R.pick([0x596137,0x485c23,0x674621,0x97512e])
    const u=x+cos(a)*rad,v=z+sin(a)*rad
    bush(f,u,.164,v,.294,R.b(.232,.493),c,R,l,0)
    if(l)tuft(f,u,.152,v,.221,.54,0x786835,R)
   }
  }
 }
}
export function gardenSurvey(data){
 surf(data,2,box(-311.479,-65.356,-307.515,-63.949))
 for(let [x,z,X,Z]of [
  [-314.211,-65.241,-311.749,-64.062],[-307.481,-65.253,-305.779,-63.958],[-305.528,-67.526,-299.803,-64.146],
  [-288.813,-65.917,-283.735,-64.127],
  [-289.213,-105.311,-282.136,-102.111]
 ])surf(data,18,box(x,z,X,Z))
}
export function gardenGrounds(world,insert){
 insert(ox,-65.237,frontBeds,null,22)
 insert(-285,-91,mulch,null,40)
 const g=world.nav
 for(let p of sideScreen){
  let [x,z,X,Z,h,w]=p
  insert((x+X)*.5,(z+Z)*.5,screen,p,hypot(X-x,Z-z)*.5+w)
  if(h>.858)g.wall(x,z,X,Z,w*.481)
 }
 const f=house(null)
 g.rect(f,-4.016,15.531,4.633,.83)
 g.rect(f,3.595,15.531,3.959,.824)
 g.rect(f,-5.678,13.213,2.958,1.549)
 for(let i=0;i<4;i++)g.rect(f.sub(-16.974+i*.884,15.398,-1.26),0,0,1.565,.164)
 for(let s of [-1,1])world.light.add(ox+s*5.265,oz+12.29,3.679,.503)
}

